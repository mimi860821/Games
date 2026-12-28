// 增量更新實測（客戶端）。先跑 prepare.sh、開 server.js，再：node tools/offline/bench/client.js（ONLY=old,new,cut,kill,v94 可只跑部分）
const fs = require('fs');
const { chromium, devices } = require('playwright');
const path = require('path'); const S = path.resolve(process.env.SITES || 'test-output/offline-bench/sites', '..') + '/';
const base = 'http://localhost:' + (process.env.PORT || 8790) + '/';
const ctl = async (q = {}) => JSON.parse(await (await fetch(base + '__ctl?' + new URLSearchParams(q))).text());
const sum = l => ({ 請求: l.length, 下載MB: +(l.reduce((a, x) => a + x.b, 0) / 1e6).toFixed(2), 完整下載: l.filter(x => x.s === 200).length, 未變304: l.filter(x => x.s === 304).length });
const take = async () => sum(await ctl({ reset: 1 }));
const dev = devices['iPhone 13'];
const R = {}; const put = (k, v) => { R[k] = v; console.error('●', k, JSON.stringify(v)); };
async function open(dir) {
  const c = await chromium.launchPersistentContext(dir, { ...dev });
  const p = c.pages()[0] || await c.newPage(); c.errs = []; p.on('pageerror', e => c.errs.push(e.message)); c.p = p; return c;
}
const prof = n => { const d = S + 'prof-' + n; fs.rmSync(d, { recursive: true, force: true }); return d; };
const status = p => p.evaluate(() => new Promise(async ok => {
  const r = await navigator.serviceWorker.getRegistration(); const x = r && (r.installing || r.waiting || r.active); if (!x) return ok(null);
  const t = setTimeout(() => ok(null), 1500);
  navigator.serviceWorker.addEventListener('message', function on(e) { if (e.data && e.data.type === 'status') { clearTimeout(t); navigator.serviceWorker.removeEventListener('message', on); ok({ ...e.data, active: !!r.active, inst: !!r.installing }); } });
  x.postMessage('status');
})).catch(() => null);
async function waitReady(p, ms = 600000) { const t0 = Date.now(); for (;;) { const s = await status(p); if (s && s.active && !s.inst && !s.syncing && s.total && s.have >= s.total) return { s, ms: Date.now() - t0 }; if (Date.now() - t0 > ms) return { s, timeout: true }; await p.waitForTimeout(300); } }
const toast = p => p.$eval('#toast', e => e.classList.contains('on') ? e.textContent : '').catch(() => '');
async function clickRefresh(p, ms = 600000, during) {
  await ctl({ reset: 1 }); const t0 = Date.now(); let reloaded = false; const seen = [];
  const onNav = fr => { if (fr === p.mainFrame()) reloaded = true; }; p.on('framenavigated', onNav);
  await p.tap('#refresh');
  for (;;) {
    await p.waitForTimeout(150); if (during) await during();
    const t = await toast(p); if (t && seen[seen.length - 1] !== t) seen.push(t);
    if (reloaded) break;
    const spin = await p.$eval('#refresh', b => b.classList.contains('spin')).catch(() => true);
    if (!spin && Date.now() - t0 > 400) break;
    if (Date.now() - t0 > ms) { seen.push('（逾時）'); break; }
  }
  p.off('framenavigated', onNav);
  const pct = seen.filter(x => /%/.test(x));
  return { 秒: +((Date.now() - t0) / 1000).toFixed(1), 重新載入: reloaded, 畫面訊息: seen.filter(x => !/%/.test(x)).concat(pct.length ? ['最後進度：' + pct[pct.length - 1]] : []), ...await take() };
}
async function offlineGames(c, games) {
  await ctl({ offline: 1 }); const p = c.p, bad = [], fails = []; const onf = q => fails.push(q.url().replace(base, '')); p.on('requestfailed', onf);
  for (const g of games) {
    try { await p.goto(base + 'games/' + g + '/', { timeout: 15000 }); } catch (e) { bad.push(g + ' 打不開'); continue; }
    await p.waitForTimeout(400);
    const broken = await p.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length).catch(() => -1); if (broken) bad.push(g + ' 壞圖 ' + broken);
  }
  try { await p.goto(base, { timeout: 15000 }); } catch (e) { bad.push('首頁打不開'); }
  p.off('requestfailed', onf); await ctl({ offline: 0 });
  return { 遊戲數: games.length, 問題: bad, 缺檔請求: fails.slice(0, 5), 缺檔數: fails.length };
}
const games = fs.readdirSync(S + 'sites/new/games').filter(g => fs.existsSync(S + 'sites/new/games/' + g + '/index.html'));
const only = (process.env.ONLY || '').split(',').filter(Boolean), run = n => !only.length || only.includes(n);
const sec = t0 => +((Date.now() - t0) / 1000).toFixed(1);
(async () => {
  await ctl({ site: 'new', offline: 0, reset: 1 });
  if (run('old')) {
    await ctl({ site: 'old', reset: 1 }); const c = await open(prof('old')); const t0 = Date.now(); await c.p.goto(base);
    const w = await waitReady(c.p); put('0a 舊版 v94 首次安裝', { 秒: sec(t0), ...await take(), 逾時: !!w.timeout });
    await c.p.reload(); await c.p.waitForTimeout(1000);
    put('0b 舊版 v94 沒有新版時按 🔄', await clickRefresh(c.p)); await c.close();
  }
  if (run('new')) {
    await ctl({ site: 'new', reset: 1 }); const c = await open(prof('new')); const t0 = Date.now(); await c.p.goto(base);
    const w = await waitReady(c.p); put('1 新版首次安裝', { 秒: sec(t0), ...await take(), 份數: w.s && w.s.have + '/' + w.s.total, 逾時: !!w.timeout });
    await c.p.reload(); await c.p.waitForTimeout(1000); await take();
    put('2 沒有新版時按 🔄', await clickRefresh(c.p));
    await take(); const t1 = Date.now(); for (let i = 0; i < 5; i++) await c.p.tap('#refresh', { force: true }).catch(() => {});
    await c.p.waitForTimeout(4000); put('2b 連按 🔄 五次', { 秒: sec(t1), ...await take() });
    await ctl({ site: 'img' });
    put('3 只改一張圖後按 🔄', await clickRefresh(c.p)); await c.p.waitForTimeout(1000);
    put('3 更新後版本', (await status(c.p) || {}).version);
    await ctl({ site: 'game' });
    put('4 新增一款遊戲後按 🔄', await clickRefresh(c.p)); await c.p.waitForTimeout(1000);
    put('4 首頁出現新遊戲卡片', await c.p.$('a[href="games/river2/"]') !== null);
    put('5 更新後完全離線玩全部遊戲', await offlineGames(c, games.concat('river2')));
    put('5 JS 錯誤', c.errs.slice(0, 5)); await c.close();
  }
  if (run('cut')) {
    await ctl({ site: 'new' }); const c = await open(prof('cut')); await c.p.goto(base); await waitReady(c.p); await c.p.reload(); await c.p.waitForTimeout(800);
    const v0 = (await status(c.p)).version; await ctl({ site: 'big' }); let cutAt = null;
    const r1 = await clickRefresh(c.p, 200000, async () => { if (cutAt) return; const s = await status(c.p); if (s && s.syncing && s.version !== v0 && s.have / s.total > 0.95) { cutAt = s.have + '/' + s.total; await ctl({ offline: 1 }); } });
    put('6a 更新途中斷網', { 斷網時進度: cutAt, ...r1 });
    const v1 = (await status(c.p) || {}).version; put('6b 斷網後仍是舊版', { 舊版: v0, 現在: v1, 相同: v0 === v1 });
    put('6c 斷網中舊版照常可玩', await offlineGames(c, ['river', 'town', 'snake', 'carwash']));
    await ctl({ offline: 0 }); await c.p.goto(base); await c.p.waitForTimeout(800); await take();
    put('6d 重新連線後按 🔄（續傳）', await clickRefresh(c.p)); await c.p.waitForTimeout(1000);
    put('6e 續傳後版本', (await status(c.p) || {}).version); await c.close();
  }
  if (run('kill')) {
    await ctl({ site: 'new' }); const d = prof('kill'); let c = await open(d); await c.p.goto(base); await waitReady(c.p); await c.p.reload(); await c.p.waitForTimeout(800);
    const v0 = (await status(c.p)).version; await ctl({ site: 'big', reset: 1 }); c.p.tap('#refresh').catch(() => {}); let at = null;
    for (let i = 0; i < 600 && !at; i++) { const s = await status(c.p); if (s && s.syncing && s.version !== v0 && s.have / s.total > 0.95) at = s.have + '/' + s.total; else await c.p.waitForTimeout(100); }
    const before = await take(); await c.close();
    c = await open(d); await ctl({ offline: 1 });
    let homeOk = true; try { await c.p.goto(base, { timeout: 15000 }); } catch (e) { homeOk = false; } await c.p.waitForTimeout(800);
    put('7a 更新到一半關掉 App，離線重開', { 關閉時進度: at, 關閉前: before, 首頁打得開: homeOk, 有遊戲卡片: await c.p.$('a[href^="games/"]') !== null, 版本: ((await status(c.p)) || {}).version, 舊版: v0 });
    put('7b 離線重開後可玩', await offlineGames(c, ['river', 'town']));
    await ctl({ offline: 0, reset: 1 }); const t0 = Date.now(); await c.p.goto(base);
    let v = null; for (let i = 0; i < 400; i++) { const s = await status(c.p); if (s && s.active && !s.inst && !s.syncing && s.version !== v0 && s.have >= s.total) { v = s.version; break; } await c.p.waitForTimeout(300); }
    put('7c 連線重開首頁後自動續傳（不按 🔄）', { 秒: sec(t0), ...await take(), 新版本: v, 舊版: v0 }); await c.close();
  }
  if (run('v94')) {
    await ctl({ site: 'old' }); const c = await open(prof('v94')); await c.p.goto(base); await waitReady(c.p); await c.p.reload(); await c.p.waitForTimeout(1000);
    await ctl({ site: 'new', reset: 1 });
    put('8a v94 升級（舊首頁按 🔄）', await clickRefresh(c.p)); await c.p.waitForTimeout(1500);
    const s = await status(c.p); put('8b 升級後', { 版本: s && s.version, 份數: s && s.have + '/' + s.total, 快取: await c.p.evaluate(() => caches.keys()) });
    put('8c 升級後離線玩全部遊戲', await offlineGames(c, games)); put('8d JS 錯誤', c.errs.slice(0, 5)); await c.close();
  }
  fs.writeFileSync(S + 'bench-result.json', JSON.stringify(R, null, 1)); process.exit(0);
})().catch(e => { console.error(e); fs.writeFileSync(S + 'bench-result.json', JSON.stringify(R, null, 1)); process.exit(1); });
