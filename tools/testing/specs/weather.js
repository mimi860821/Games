// 範例：天氣魔法師。先跑共用基本檢查，再用遊戲的測試鉤子 window.__weather 檢查玩法。
'use strict';
const smoke = require('./_smoke');
module.exports = async t => {
  await smoke(t);
  const W = ['sun', 'rain', 'snow', 'wind', 'rainbow', 'night'];
  for (const k of W) {
    // 點下面那排天氣按鈕。用真的觸控點，不直接呼叫 setWeather
    const btn = await t.page.$(`#bar [data-w="${k}"]`);
    if (btn) { const b = await btn.boundingBox(); await t.tap(b.x + b.width / 2, b.y + b.height / 2); }
    else await t.eval(k => __weather.setWeather(k), k);
    await t.wait(k === 'snow' ? 2500 : 900);
    t.check(await t.eval(() => __weather.cur) === k, `切換到 ${k}`);
    if (k === 'snow' || k === 'night') await t.shot('天氣-' + k);
  }
  t.noErrors('切換六種天氣都沒有錯誤');
};
