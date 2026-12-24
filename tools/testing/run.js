#!/usr/bin/env node
// 跨遊戲自動化測試入口。說明見 tools/testing/README.md
//   node tools/testing/run.js                     所有遊戲、iPad 橫向＋iPhone 直向，跑基本檢查
//   node tools/testing/run.js river snake         只跑這兩款（有 specs/<遊戲>.js 就用它）
//   node tools/testing/run.js --offline           另外做 Service Worker 離線測試
//   node tools/testing/run.js --devices ipad --out /tmp/x --verbose
'use strict';
const fs = require('fs');
const path = require('path');
const K = require('./kidtest');

function parse(argv) {
  const o = { games: [], devices: ['ipad', 'iphone'], out: path.join(K.ROOT, 'test-output'), offline: false, offlineOnly: false, smoke: false, verbose: false, scale: 1, port: 0, jobs: 2 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = () => argv[++i];
    if (a === '--devices') o.devices = v().split(',');
    else if (a === '--out') o.out = path.resolve(v());
    else if (a === '--offline') o.offline = true;
    else if (a === '--offline-only') o.offline = o.offlineOnly = true;
    else if (a === '--smoke') o.smoke = true;           // 有 spec 也只跑基本檢查
    else if (a === '--verbose' || a === '-v') o.verbose = true;
    else if (a === '--scale') o.scale = +v();          // 截圖給人看用 2
    else if (a === '--port') o.port = +v();
    else if (a === '--jobs') o.jobs = Math.max(1, +v());
    else if (a === '--help' || a === '-h') { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 7).join('\n')); process.exit(0); }
    else if (a.startsWith('--')) throw new Error('不認識的參數 ' + a);
    else o.games.push(...a.split(','));
  }
  return o;
}

function specFor(game, smokeOnly) {
  const f = path.join(__dirname, 'specs', game + '.js');
  if (!smokeOnly && fs.existsSync(f)) return { name: game + '.js', fn: require(f) };
  return { name: '_smoke.js', fn: require('./specs/_smoke') };
}

(async () => {
  const o = parse(process.argv.slice(2));
  const all = K.listGames();
  const games = o.games.length ? o.games : all;
  const unknown = games.filter(g => !all.includes(g));
  if (unknown.length) { console.error('找不到遊戲：' + unknown.join(', ')); process.exit(2); }
  for (const d of o.devices) if (!K.DEVICES[d]) { console.error('不認識的裝置 ' + d + '（可用：' + Object.keys(K.DEVICES).join(', ') + '）'); process.exit(2); }
  fs.rmSync(o.out, { recursive: true, force: true });
  const rec = new K.Recorder(o.out);
  const server = await K.startServer(o.port);
  const browser = await K.chromium.launch();
  const t0 = Date.now();
  if (!o.offlineOnly) {
    const jobs = []; for (const g of games) for (const d of o.devices) jobs.push([g, d]);
    let next = 0;
    const worker = async () => {
      while (next < jobs.length) {
        const [g, d] = jobs[next++];
        const spec = specFor(g, o.smoke);
        const t = new K.T({ browser, base: server.base, game: g, device: d, rec, out: o.out, verbose: o.verbose, scale: o.scale });
        try { await t.open(); await spec.fn(t); }
        catch (e) { t.r.errors.push(`測試程式中斷（${spec.name}）：${e.message.split('\n')[0]}`); }
        finally { await t.close().catch(() => {}); }
        const bad = t.r.checks.filter(c => !c.ok).length + t.r.errors.length;
        console.log(`${bad ? '❌' : '✅'} ${g.padEnd(14)} ${d.padEnd(8)} ${spec.name.padEnd(12)} ${t.r.checks.length - t.r.checks.filter(c => !c.ok).length}/${t.r.checks.length}${bad ? '  ' + [...t.r.checks.filter(c => !c.ok).map(c => c.msg), ...t.r.errors].slice(0, 2).join(' ｜ ') : ''}`);
      }
    };
    await Promise.all(Array.from({ length: o.jobs }, worker));
    rec.runs.sort((a, b) => a.game.localeCompare(b.game) || o.devices.indexOf(a.device) - o.devices.indexOf(b.device));
  }
  if (o.offline) {
    console.log('… 離線測試（等 Service Worker 存好所有檔案）');
    await K.offlineTest({ browser, base: server.base, rec, out: o.out, games, device: o.devices[0], verbose: o.verbose });
    const r = rec.runs[rec.runs.length - 1];
    const bad = r.checks.filter(c => !c.ok);
    console.log(`${bad.length || r.errors.length ? '❌' : '✅'} 離線 ${r.checks.length - bad.length}/${r.checks.length}` + (bad.length || r.errors.length ? '  ' + [...bad.map(c => c.msg + ' ' + c.detail), ...r.errors].slice(0, 3).join(' ｜ ') : ''));
  }
  await browser.close(); await server.close();
  rec.write();
  console.log(`\n共 ${rec.runs.length} 組，失敗 ${rec.failed.length} 組，${((Date.now() - t0) / 1000).toFixed(0)} 秒。報告：${path.relative(process.cwd(), path.join(o.out, 'report.md'))}`);
  process.exit(rec.failed.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
