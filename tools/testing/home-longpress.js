// 首頁「長按標題開關隱藏區」的快速連續長按測試（PR #114 Codex R4 回報：iPhone 連續長按兩次會誤開神奇磁鐵）。
// 用法：node tools/testing/home-longpress.js
// 在 iPhone 直向（390×844）和 iPad 橫向，用同一個座標連續長按標題兩次（各 1.15 秒），中間間隔 0～1.2 秒，
// 檢查：不會因為解鎖後自動捲動而點進任何遊戲；間隔很短時第二次長按會把隱藏區收起來。
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { startServer } = require('./kidtest');
const ROOT = path.resolve(__dirname, '../..'), PORT = 8790;
let pass = 0, fail = 0; const ck = (ok, name, info = '') => { ok ? pass++ : fail++; console.log(ok ? '✅' : '❌', name, info); };
(async () => {
  const srv = await startServer(PORT, ROOT), b = await chromium.launch();
  for (const [vp, label] of [[{ width: 390, height: 844 }, 'iPhone 390×844'], [{ width: 1194, height: 834 }, 'iPad 1194×834']]) {
    for (const gap of [0, 150, 300, 500, 800, 1200]) {
      const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true});
      const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(`http://localhost:${PORT}/`); await p.waitForTimeout(500);
      const cdp = await ctx.newCDPSession(p), bb = await (await p.$('h1')).boundingBox(), pt = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 };
      const press = async () => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] }); await p.waitForTimeout(1150); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
      await press(); await p.waitForTimeout(gap); await press(); await p.waitForTimeout(1500);
      const r = await p.evaluate(() => ({ url: location.pathname, on: (document.getElementById('hidden') || { classList: { contains: () => null } }).classList.contains('on') }));
      ck(r.url === '/' && errs.length === 0, `${label} 間隔 ${gap} ms：沒有誤開遊戲`, JSON.stringify({ ...r, errs }));
      if (gap <= 300) ck(r.on === false, `${label} 間隔 ${gap} ms：第二次長按收起隱藏區`, JSON.stringify(r));
      await ctx.close();
    }
  }
  // 正常點卡片仍然會進遊戲：剛打開首頁點一下；解鎖、捲完 3 秒後點隱藏區的卡片
  for (const [vp, label] of [[{ width: 390, height: 844 }, 'iPhone'], [{ width: 1194, height: 834 }, 'iPad']]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
    await p.goto(`http://localhost:${PORT}/`); await p.waitForTimeout(500);
    const c = await (await p.$('main > .grid a.card')).boundingBox(); await p.touchscreen.tap(c.x + c.width / 2, c.y + c.height / 2); await p.waitForTimeout(800);
    ck(p.url() !== `http://localhost:${PORT}/`, `${label} 一般點卡片：進得去遊戲`, p.url());
    await p.goto(`http://localhost:${PORT}/`); await p.waitForTimeout(500);
    const cdp = await ctx.newCDPSession(p), bb = await (await p.$('h1')).boundingBox(), pt = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] }); await p.waitForTimeout(1150); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await p.waitForTimeout(3000);
    const h = await (await p.$('#hidden a.card')).boundingBox(); await p.touchscreen.tap(h.x + h.width / 2, h.y + h.height / 2); await p.waitForTimeout(800);
    ck(/\/games\//.test(p.url()), `${label} 解鎖捲完後點隱藏卡片：進得去`, p.url());
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(`\n${pass} 通過、${fail} 失敗`); process.exit(fail ? 1 : 0);
})();
