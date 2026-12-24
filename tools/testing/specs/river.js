// 小河工程師（games/river，PR #97）的互動檢查。用遊戲的測試鉤子 window.__river：
//   __river.st（狀態）、__river.pos(名稱) → 畫面座標（shallow 淺灘、rock 石頭、duck、wheel、flower0~2、branchA/B…）
// 這份是從 R1 開發時的測試整理過來的，也是「怎麼寫一款遊戲的 spec」的完整範例。
'use strict';
const smoke = require('./_smoke');
const { HOME } = require('../kidtest');

module.exports = async t => {
  const pos = n => t.eval(n => __river.pos(n), n);
  const st = f => t.eval(f);
  await smoke(t, { shots: false });
  await t.goto(`games/${t.game}/`);           // 基本檢查玩過一輪，重新開始比較乾淨
  await t.shot('1-開場');

  // 五張圖都解碼成功（canvas 用的圖不在 <img> 裡，要問遊戲）
  const art = await st(() => __river.ART_NAMES.filter(n => !(__river.ART[n] && __river.ART[n].naturalWidth > 0)));
  t.check(art.length === 0, '五張美術圖都載入', art.join(', '));

  // 短點：一個小浪
  let sh = await pos('shallow');
  await t.tap(sh, null, 60); await t.wait(50);
  let s = await st(() => __river.st.waves.map(w => w.str));
  t.check(s.length === 1 && s[0] < .4, '短點淺灘：出現一個小浪', s);
  await t.wait(2500);

  // 長按蓄水 → 放開大浪
  let f = await t.down(sh); await t.wait(2200);
  s = await st(() => ({ ch: __river.st.charge, q: __river.st.q }));
  t.check(s.ch > .95 && s.q < .3, '長按 2 秒：蓄滿水、下游變小', `charge=${s.ch.toFixed(2)} q=${s.q.toFixed(2)}`);
  await f.up(); await t.wait(30);
  s = await st(() => __river.st.waves.map(w => w.str));
  t.check(s.length === 1 && s[0] > .9, '放開：一個大浪', s);
  await t.wait(3000);

  // 雙指：一指蓄水，另一指點石頭改道
  const rk = await pos('rock');
  f = await t.down(sh); await t.wait(700);
  await t.tap(rk); await t.wait(500);
  s = await st(() => ({ gate: __river.st.gate, hold: !!__river.st.hold }));
  t.check(s.gate === 'B' && s.hold, '雙指：蓄水中同時點石頭改道', JSON.stringify(s));
  // 第三指不搶蓄水
  await t.tap(sh.x + 15, sh.y + 5); s = await st(() => ({ hold: !!__river.st.hold, w: __river.st.waves.length }));
  t.check(s.hold && s.w === 0, '多出來的手指不搶控制', JSON.stringify(s));
  await f.up();
  let seenB = false;
  for (let i = 0; i < 40; i++) { await t.wait(100); const w = await st(() => __river.st.waves.map(w => w.p)); if (w.includes('B')) seenB = true; if (!w.length) break; }
  t.check(seenB, '浪在岔口走新的路（花田）');
  await t.wait(800);
  s = await st(() => __river.st.flowers.map(f => +f.o.toFixed(2)));
  t.check(s.every(x => x > .9), '花田開花', s);
  await t.shot('2-改道花開');

  // 拖石頭回去
  const other = await pos('otherMouth'); const rk2 = await pos('rock');
  await t.drag(rk2, other, { ms: 300 }); await t.wait(600);
  t.check(await st(() => __river.st.gate) === 'A', '拖石頭：水改回水車');

  // 點小鴨、水車、花、其他水面都有反應
  const dk = await pos('duck'); await t.tap(dk); await t.wait(40);
  t.check(await st(() => __river.st.duck.nod) > .5, '點小鴨會點頭');
  // 小鴨游過水車前面時，點到的是小鴨（畫在上層），所以等小鴨離開再點
  for (let i = 0; i < 60; i++) { const [d, w] = [await pos('duck'), await pos('wheel')]; if (Math.hypot(d.x - w.x, d.y - w.y) > 150) break; await t.wait(100); }
  const av0 = await st(() => __river.st.wheel.av); await t.tap(await pos('wheel')); await t.wait(30);
  const av1 = await st(() => __river.st.wheel.av);
  t.check(av1 > av0 + 1 || av1 >= 9.9, '點水車會轉快（最快是 10）', `${av0.toFixed(1)} → ${av1.toFixed(1)}`);
  await t.tap(await pos('flower1')); await t.wait(30);
  t.check(await st(() => __river.st.flowers[1].sway) > .8, '點花會搖');
  const rp0 = await st(() => __river.st.ripples.length); await t.tap(await pos('branchA')); await t.wait(30);
  t.check(await st(() => __river.st.ripples.length) > rp0, '點水面有漣漪');

  // 觸控被取消：不發浪、回穩
  sh = await pos('shallow');
  await t.down(sh); await t.wait(600); await t.cancelAll(); await t.wait(50);
  s = await st(() => ({ hold: !!__river.st.hold, w: __river.st.waves.length }));
  await t.wait(1300);
  const q = await st(() => __river.st.q);
  t.check(!s.hold && s.w === 0 && Math.abs(q - 1) < .05, '觸控取消：不發浪且水流回穩', `q=${q.toFixed(2)}`);

  // 連續亂按十次不卡住
  for (let i = 0; i < 10; i++) { await t.tap(sh, null, 120 + i * 30); await t.wait(90); }
  await t.wait(3500);
  s = await st(() => ({ w: __river.st.waves.length, q: __river.st.q, hold: !!__river.st.hold }));
  t.check(s.w === 0 && Math.abs(s.q - 1) < .05 && !s.hold, '連按十次後沒有卡住', JSON.stringify(s));

  // 按著切到背景：蓄水解除
  f = await t.down(sh); await t.wait(300);
  await t.background(300);
  t.check(!(await st(() => __river.st.hold)), '切到背景會放掉蓄水');
  await f.up();

  // 旋轉：保留分流
  const g0 = await st(() => __river.st.gate);
  await t.rotate(); await t.shot('3-旋轉');
  t.check(await st(() => __river.st.gate) === g0, '旋轉後分流不變');
  await t.rotate();

  // 石頭離 🏠 夠遠，不會誤按
  const hb = await (await t.page.$(HOME)).boundingBox(); const r4 = await pos('rock');
  t.check(Math.hypot(r4.x - hb.x, r4.y - hb.y) > 100, '石頭離首頁鍵夠遠');
  t.noErrors();
};

