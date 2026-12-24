#!/usr/bin/env node
// 測試框架自己的檢查：確認 kidtest.js 的觸控、旋轉、背景切換真的有送到頁面。
// 改了 kidtest.js 之後跑一次：node tools/testing/selftest.js
'use strict';
const path = require('path');
const K = require('./kidtest');

const spec = async t => {
  await t.goto('tools/testing/fixtures/touch.html', 300);
  const log = () => t.eval(() => JSON.parse(JSON.stringify(window.__log)));
  const reset = () => t.eval(() => { const L = window.__log; L.touch = []; L.pointer = []; L.max = 0; });
  let L;
  await reset(); await t.tap(100, 200); L = await log();
  t.check(L.touch.map(e => e.k).join() === 'touchstart,touchend' && L.pointer.some(p => p.k === 'pointerdown' && p.x === 100 && p.y === 200 && p.t === 'touch'), '單指點：touchstart/end＋pointerdown 位置正確', L.touch.map(e => e.k).join());
  await reset(); await t.drag({ x: 100, y: 200 }, { x: 300, y: 250 }, { steps: 10, ms: 200 }); L = await log();
  const mv = L.pointer.filter(p => p.k === 'pointermove'); const up = L.pointer.find(p => p.k === 'pointerup');
  t.check(mv.length >= 5 && up && up.x === 300 && up.y === 250, '拖曳：多次 move，停在終點', `${mv.length} 次 move，放開在 ${up && up.x},${up && up.y}`);
  await reset(); const t0 = Date.now(); await t.longPress(150, 150, 800); L = await log();
  t.check(Date.now() - t0 >= 780 && L.touch.length === 2, '長按：按住 0.8 秒才放開', `${Date.now() - t0}ms`);
  await reset(); await t.multiTouch([{ x: 100, y: 300 }, { x: 250, y: 300 }, { x: 400, y: 300 }], { hold: 200, moveBy: { x: 30, y: 0 } }); L = await log();
  const ids = new Set(L.pointer.filter(p => p.k === 'pointerdown').map(p => p.id));
  t.check(L.max === 3 && ids.size === 3 && L.pointer.filter(p => p.k === 'pointerup').length === 3, '三指：同時按住 3 指、各自放開', `最多 ${L.max} 指，pointerId ${ids.size} 個`);
  await reset(); const f1 = await t.down(100, 100); const f2 = await t.down(200, 100); await f2.up(); L = await log();
  t.check(L.touch[2] && L.touch[2].k === 'touchend' && L.touch[2].n === 1, '雙指放開其中一指，另一指還按著', JSON.stringify(L.touch[2]));
  await f1.up();
  await reset(); await t.down(100, 100); await t.down(200, 100); await t.cancelAll(); L = await log();
  t.check(L.touch.some(e => e.k === 'touchcancel' && e.n === 0) && L.pointer.filter(p => p.k === 'pointercancel').length === 2, '觸控取消：兩指都收到 cancel');
  const s0 = t.size; const r0 = (await log()).resize; await t.rotate(200); L = await log();
  t.check(t.size.width === s0.height && L.resize > r0 && L.orient >= 1, '旋轉：寬高互換並觸發 resize / orientationchange', `${s0.width}x${s0.height} → ${t.size.width}x${t.size.height}`);
  await t.rotate(200);
  await t.background(100); L = await log();
  t.check(L.vis.join() === 'hidden,visible', '背景切換：visibilitychange hidden → visible', L.vis.join());
  await t.shot('selftest');
  t.noErrors();
};

// 反向檢查：壞掉的頁面一定要被抓到（確保「全部通過」是真的通過）
const broken = async t => {
  await t.goto('tools/testing/fixtures/broken.html', 400);
  const e = t.r.errors.splice(0);   // 把錯誤取走，這一組才不會被算成失敗
  t.check(e.some(x => /JS 錯誤.*故意的錯誤/.test(x)), '抓得到 JS 錯誤', e.join(' ｜ '));
  t.check(e.some(x => /載入失敗 404.*no-such-image/.test(x)), '抓得到 404 載入失敗');
  const v = t.verbose; t.verbose = false;   // 這一項預期會 FAIL，不印出來免得誤會
  const n = t.r.checks.length; await t.imagesOk(); const c = t.r.checks.pop(); t.verbose = v;
  t.check(n === t.r.checks.length && !c.ok, '抓得到沒解碼的圖片');
};

// 空測試：spec 一項檢查都沒做，終端機、report.md、results.json、結束碼都要一致判定為失敗
function emptySpecCase() {
  const { spawnSync } = require('child_process');
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'kidtest-empty-'));
  const r = spawnSync(process.execPath, [path.join(__dirname, 'run.js'), 'weather', '--devices', 'ipad', '--spec', path.join(__dirname, 'fixtures', 'empty-spec.js'), '--out', tmp], { encoding: 'utf8', env: process.env, timeout: 120000 });
  const dir = path.join(tmp, fs.readFileSync(path.join(tmp, 'LATEST-run.txt'), 'utf8').trim());
  const md = fs.readFileSync(path.join(dir, 'report.md'), 'utf8');
  const js = JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8'));
  const res = [
    ['空測試：結束碼是 1', r.status === 1, `exit ${r.status}`],
    ['空測試：終端機顯示 ❌ 和原因', /❌ weather .*此測試未執行任何檢查/.test(r.stdout) && /失敗 1 組/.test(r.stdout), r.stdout.split('\n').filter(Boolean).slice(-2).join(' ｜ ')],
    ['空測試：report.md 判定失敗', /\| weather \| iPad 橫向 \| ❌ \|/.test(md) && /失敗 1 組/.test(md) && md.includes(K.EMPTY), ''],
    ['空測試：results.json 判定失敗', js.length === 1 && js[0].ok === false && js[0].errors.includes(K.EMPTY), ''],
  ];
  fs.rmSync(tmp, { recursive: true, force: true });   // 自己建立的暫存資料夾
  return res;
}

(async () => {
  const out = K.makeRunDir(path.join(K.ROOT, 'test-output'), 'selftest', 5);
  const rec = new K.Recorder(out); const server = await K.startServer(); const browser = await K.launchBrowser();
  for (const d of ['ipad', 'iphone']) {
    const t = new K.T({ browser, base: server.base, game: 'selftest', device: d, rec, out, verbose: true });
    try { await t.open('tools/testing/fixtures/touch.html'); await spec(t); await broken(t); } catch (e) { t.r.errors.push(e.message); }
    await t.close();
  }
  // 空測試案例（另外開一個 run.js 子行程跑）
  const t = new K.T({ browser, base: server.base, game: 'selftest-empty', device: 'ipad', rec, out, verbose: true });
  for (const [msg, ok, detail] of emptySpecCase()) t.check(ok, msg, detail);
  await t.close();
  await browser.close(); await server.close(); rec.write();
  const short = rec.runs.length !== 3 || rec.runs.slice(0, 2).some(r => r.checks.length < 12) || rec.runs[2].checks.length !== 4;
  console.log(rec.failed.length || short ? `❌ 失敗 ${rec.failed.length} 組${short ? '（檢查數不足）' : ''}，見 ${out}/report.md` : `✅ 測試框架自我檢查全部通過（${rec.runs.map(r => r.checks.length).join('＋')} 項）`);
  process.exit(rec.failed.length || short ? 1 : 0);
})();
