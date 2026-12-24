// 每款遊戲都會跑的基本檢查（不需要知道遊戲內部）。
// 遊戲自己的 spec 可以先呼叫這個，再加自己的檢查：
//   const smoke = require('./_smoke'); module.exports = async t => { await smoke(t); ... };
'use strict';
const { HOME } = require('../kidtest');
module.exports = async function smoke(t, { shots = true } = {}) {
  await t.homeButton();
  await t.imagesOk();
  if (shots) await t.shot('1-開場');
  const { width: w, height: h } = t.size;
  // 有些遊戲一開始有「開始」大按鈕：先按掉
  const start = await t.page.$('#start button, #start');
  if (start && await start.isVisible()) { const b = await start.boundingBox(); if (b) await t.tap(b.x + b.width / 2, b.y + b.height / 2); await t.wait(400); }
  // 單指：在畫面各處點一點（避開左上角 🏠）
  for (const [fx, fy] of [[.5, .5], [.3, .7], [.75, .35], [.6, .85], [.2, .4]]) { await t.tap(w * fx, h * fy); await t.wait(150); }
  // 拖曳
  await t.drag({ x: w * .25, y: h * .6 }, { x: w * .75, y: h * .45 }, { ms: 500 });
  // 長按
  await t.longPress(w * .55, h * .55, 1200);
  // 雙指同時按住再放開、雙指一起拖
  await t.multiTouch([{ x: w * .35, y: h * .5 }, { x: w * .65, y: h * .5 }], { hold: 400 });
  await t.multiTouch([{ x: w * .4, y: h * .4 }, { x: w * .6, y: h * .6 }], { hold: 400, moveBy: { x: w * .1, y: 0 } });
  // 按著的時候被系統取消
  await t.down(w * .5, h * .6); await t.down(w * .6, h * .4); await t.wait(300); await t.cancelAll();
  await t.wait(300);
  // 旋轉再轉回來、切背景再回來
  await t.rotate(); if (shots) await t.shot('2-旋轉');
  await t.rotate();
  await t.background();
  await t.wait(500);
  if (shots) await t.shot('3-操作後');
  // 頁面還活著：🏠 還在（沒有被拖走、沒有整頁跳掉）
  t.check(await t.page.$(HOME) !== null, '一連串操作後頁面還正常');
  t.noErrors();
};
