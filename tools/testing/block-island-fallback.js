// 砰砰積木島：沒有 WebGL2 時的 2D 側視簡版測試（PR #115 Codex R4：只有 WebGL1 會白畫面）
// 用法：node tools/testing/block-island-fallback.js
// 模擬「只有 WebGL1（webgl2 回傳 null）」與「完全沒有 WebGL」，在 iPad 1194×834、iPhone 390×844 檢查：
// 進入 2D 簡版、點車打橋腳 → 橋倒船開出來、打塔頂 → 旗子變船帆、打海面有水花、🧱 重搭、🏠 回得去首頁、沒有錯誤。
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { startServer } = require('./kidtest');
const ROOT = path.resolve(__dirname, '../..'), PORT = 8791;
let pass = 0, fail = 0; const ck = (ok, name, info = '') => { ok ? pass++ : fail++; console.log(ok ? '✅' : '❌', name, info); };
(async () => {
  const srv = await startServer(PORT, ROOT), b = await chromium.launch();
  for (const mode of ['webgl1', 'none']) for (const [vp, n] of [[{ width: 1194, height: 834 }, 'iPad'], [{ width: 390, height: 844 }, 'iPhone']]) {
    const L = `${mode === 'none' ? '沒有 WebGL' : '只有 WebGL1'} ${n}`;
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await ctx.addInitScript(m => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (t === 'webgl2' || (m === 'none' && /webgl/.test(t))) return null; return o.call(this, t, ...a); }; if (m === 'none') delete window.WebGL2RenderingContext; }, mode);
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`http://localhost:${PORT}/games/block-island/`); await p.waitForTimeout(1200);
    ck(await p.evaluate(() => !!window.__island && __island.mode === '2d' && !!document.getElementById('cv2')), `${L}：進入 2D 側視簡版`);
    const pos = k => p.evaluate(k => __island.pos(k), k), st = () => p.evaluate(() => { const F = __island.st; return { first: F.shot && F.shot.first, bridge: F.bridgeDown, boat: F.boat, flag: F.flagDown, sail: F.sail, sp: F.splashes }; });
    let c = await pos('car'); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(4000);
    let s = await st(); ck(s.first === 'leg' && s.bridge && s.boat === 'docked', `${L}：點車打橋腳，橋倒、船開出來`, JSON.stringify(s));
    await p.click('#rebuild'); await p.waitForTimeout(300);
    s = await st(); ck(!s.bridge && s.boat === 'stuck' && !s.flag, `${L}：🧱 重搭還原`, JSON.stringify(s));
    c = await pos('topR'); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(3500);
    s = await st(); ck(s.first === 'topR' && s.sail && !s.bridge, `${L}：打塔頂，旗子變船帆、橋還在`, JSON.stringify(s));
    await p.click('#rebuild'); c = await pos('sea'); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(2500);
    s = await st(); ck(s.first === 'water' && s.sp >= 1, `${L}：打海面有水花`, JSON.stringify(s));
    const h = await (await p.$('#home')).boundingBox(); await p.touchscreen.tap(h.x + h.width / 2, h.y + h.height / 2); await p.waitForTimeout(800);
    ck(new URL(p.url()).pathname === '/', `${L}：🏠 回得去首頁`, p.url());
    ck(errs.length === 0, `${L}：沒有錯誤`, errs.join(' | '));
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(`\n${pass} 通過、${fail} 失敗`); process.exit(fail ? 1 : 0);
})();
