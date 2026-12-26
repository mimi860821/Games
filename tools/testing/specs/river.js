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
  // ==== 擴充 A：挖河、石頭、築壩、落葉（重新開始一局） ====
  await t.goto(`games/${t.game}/`); await t.wait(600);
  const LAND = await st(() => innerWidth > innerHeight);
  const X = f => t.eval(f);
  const hb2 = await (await t.page.$(HOME)).boundingBox();
  const tl = await X(() => Object.values(__river.TOOLS).map(p => ({ x: p.x, y: p.y })));
  t.check(tl.every(p => Math.hypot(p.x - hb2.x - hb2.width / 2, p.y - hb2.y - hb2.height / 2) > 80), '擴充工具離首頁鍵夠遠');
  // 挖河：選鏟子，從河岸往草地挖一條溝
  await t.tap(await pos('shovel')); await t.wait(100);
  t.check(await X(() => __river.X.tool) === 'shovel', '點鏟子：選到挖河');
  const o1 = LAND ? .62 : -.62, o2 = LAND ? 1.6 : -1.25;
  await t.drag(await pos(`main@.55,${o1}`), await pos(`main@.55,${o2}`), { ms: 500, steps: 12 }); await t.wait(1500);
  s = await X(() => { const g = __river.grid(); let d = 0, r = 0; for (let c = 0; c < g.dug.length; c++) if (g.dug[c]) { d++; if (g.reach[c]) r++; } return { n: __river.X.strokes.length, d, r, tool: __river.X.tool, said: Object.keys(__river.st.said) }; });
  t.check(s.n === 1 && s.d > 4 && s.r === s.d && !s.tool, '挖一條溝：接到河、水流進去、鏟子放回', JSON.stringify(s));
  t.check(s.said.includes('小河通了'), '說「小河通了」', s.said);
  await t.shot('4-挖河');
  // 築壩：兩顆石頭擋住水車支流，水車那邊沒水
  t.check(await X(() => __river.X.fed.A), '開場水流到水車');
  for (const o of [-.33, .33]) { await t.tap(await pos('basket')); await t.wait(80); await t.tap(await pos(`A@.3,${o}`)); await t.wait(150); }
  s = await X(() => ({ n: __river.X.stones.length, left: __river.stonesLeft(), fedA: __river.X.fed.A }));
  t.check(s.n === 2 && s.left === 4 && !s.fedA, '兩顆石頭築壩：水車支流斷水', JSON.stringify(s));
  await t.wait(5200);
  t.check(await X(() => __river.st.br.A.front < .5 && __river.st.wheel.av < .6), '壩後面變乾、水車慢下來');
  await t.shot('5-築壩');
  // 拿走一顆：衝出一陣浪
  await t.tap(await pos('stone0')); await t.wait(80);
  s = await X(() => ({ n: __river.X.stones.length, fedA: __river.X.fed.A, w: __river.st.waves.filter(w => w.p === 'A').length }));
  t.check(s.n === 1 && s.fedA && s.w >= 1, '點石頭收回：壩打開、衝出一陣浪', JSON.stringify(s));
  await t.wait(900);
  t.check((await X(() => Object.keys(__river.st.said))).includes('嘩，水衝出來了'), '說「嘩，水衝出來了」');
  // 回上一步：石頭回來
  await t.tap(await pos('undo')); await t.wait(100);
  t.check(await X(() => __river.X.stones.length === 2 && !__river.X.fed.A), '↩️ 回上一步：石頭回到原位、又擋住');
  await t.tap(await pos('undo')); await t.tap(await pos('undo')); await t.wait(100);
  t.check(await X(() => __river.X.stones.length === 0 && __river.X.fed.A && __river.X.strokes.length === 1), '再回兩步：石頭都收回、溝還在');
  // 從石籃直接拖一顆到主河；拖到草地上就回石籃
  await t.drag(await pos('basket'), await pos('main@.7,0'), { ms: 400, steps: 10 }); await t.wait(150);
  t.check(await X(() => __river.X.stones.length === 1 && __river.X.stones[0].a.k === 'main'), '從石籃拖一顆放進主河');
  const sp = await pos('stone0'), gr = await pos(`main@.7,${LAND ? -2.2 : 2.2}`);
  await t.drag(sp, gr, { ms: 400, steps: 10 }); await t.wait(150);
  t.check(await X(() => __river.X.stones.length === 0), '把石頭拖到草地：回石籃');
  // 最多六顆
  // 主河比較寬：三顆排成一排才擋得住
  for (const q of ['main@.7,-.3', 'main@.7,0']) { await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos(q)); await t.wait(100); }
  t.check(await X(() => __river.X.fed.A && __river.X.wall.main === Infinity), '主河只放兩顆：水還從旁邊流過');
  for (const q of ['main@.7,.3', 'A@.6,0', 'A@.8,0', 'main@.3,0', 'main@.4,0']) { await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos(q)); await t.wait(100); }
  s = await X(() => ({ n: __river.X.stones.length, tool: __river.X.tool, fedA: __river.X.fed.A, fedB: __river.X.fed.B, wall: __river.X.wall.main }));
  t.check(s.n === 6 && !s.tool, '石頭最多六顆，籃子空了點不到', JSON.stringify(s));
  t.check(!s.fedA && !s.fedB && s.wall < Infinity, '主河三顆排滿：壩後兩邊都斷水', JSON.stringify(s));
  await t.wait(2200);
  for (let i = 0; i < 4; i++) await t.tap(await pos('undo'));   // 收回 A 路兩顆、主河上游兩顆、壩的一顆
  await t.wait(50);
  s = await X(() => ({ n: __river.X.stones.length, w: __river.st.waves.filter(w => w.p === 'main').length, fedA: __river.X.fed.A }));
  t.check(s.n === 2 && s.fedA && s.w >= 1, '主河壩打開：一陣浪衝下去', JSON.stringify(s));
  // 落葉：點樹，葉子掉進水裡漂
  for (let i = 0; i < 2; i++) await t.tap(await pos('undo'));
  await t.tap(await pos('tree')); await t.wait(1300);
  const l0 = await X(() => __river.X.leaves.map(l => ({ x: l.x, y: l.y, f: l.fall })));
  await t.wait(1500);
  const l1 = await X(() => __river.X.leaves.map(l => ({ x: l.x, y: l.y })));
  t.check(l0.length >= 1 && l0.length <= 2 && l0.every(l => l.f >= 1) && Math.hypot(l1[0].x - l0[0].x, l1[0].y - l0[0].y) > 20, '點樹：一兩片葉子掉進水裡往下漂', JSON.stringify([l0, l1]));
  for (let i = 0; i < 6; i++) { await t.tap(await pos('tree')); await t.wait(60); }
  t.check(await X(() => __river.X.leaves.length <= 8), '葉子最多八片');
  // 旋轉：溝和石頭都在、水還接得到
  await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos('B@.6,.33')); await t.wait(150);
  const before = await X(() => ({ s: __river.X.strokes.length, n: __river.X.stones.length }));
  await t.rotate(); await t.wait(400);
  s = await X(() => { const g = __river.grid(); let d = 0, r = 0; for (let c = 0; c < g.dug.length; c++) if (g.dug[c]) { d++; if (g.reach[c]) r++; } return { s: __river.X.strokes.length, n: __river.X.stones.length, d, r }; });
  t.check(s.s === before.s && s.n === before.n && s.d > 4 && s.r > s.d * .8, '旋轉後溝和石頭保留、水還接得到', JSON.stringify(s));
  await t.shot('6-旋轉擴充');
  await t.rotate(); await t.wait(400);
  // 原本的岔口石頭照樣能改道、花田開花
  await t.tap(await pos('rock')); await t.wait(3500);
  s = await X(() => ({ gate: __river.st.gate, fedB: __river.X.fed.B, o: __river.st.flowers.map(f => +f.o.toFixed(2)) }));
  t.check(s.gate === 'B' && s.fedB && s.o.every(o => o > .9), '擴充後原本的改道、花田照常', JSON.stringify(s));
  // 長按重來：按住 1 秒出現 ✅，按下才清空
  await t.longPress(await pos('reset'), null, 1200); await t.wait(100);
  t.check(await X(() => __river.X.confirm > 0 && __river.X.strokes.length > 0), '長按 🌱 出現確認、還沒清空');
  await t.tap(await pos('ok')); await t.wait(100);
  t.check(await X(() => __river.X.strokes.length === 0 && __river.X.stones.length === 0 && __river.X.hist.length === 0), '按 ✅ 清空溝和石頭');
  // ==== 擴充 B：青蛙、蝸牛、蝴蝶（重新開始一局） ====
  await t.goto(`games/${t.game}/`); await t.wait(700);
  const art2 = await st(() => __river.ART_NAMES.filter(n => !(__river.ART[n] && __river.ART[n].naturalWidth > 0)));
  t.check(art2.length === 0, '擴充的圖都載入', art2.join(', '));
  let fp = await pos('frog');
  const onDry = await X(() => { const f = __river.BX.frog, c = __river.cellAt(f.x, f.y - __river.grid().GC * .4); return __river.grid().kind[c] === 0 && !__river.grid().dug[c]; });
  t.check(onDry, '青蛙開場蹲在草地上', JSON.stringify(fp));
  await t.tap(fp); await t.wait(700);
  s = await X(() => ({ st: __river.BX.frog.st, n: __river.BX.frog.splashes }));
  t.check(s.st === 'swim' && s.n === 1, '點青蛙：跳進最近的水', JSON.stringify(s));
  await t.wait(600);
  t.check((await X(() => Object.keys(__river.st.said))).includes('青蛙跳下去囉'), '說「青蛙跳下去囉」');
  await t.wait(1800);
  s = await X(() => { const f = __river.BX.frog, c = __river.cellAt(f.x, f.y - __river.grid().GC * .4); return { st: f.st, dry: __river.grid().kind[c] === 0 && !__river.grid().dug[c] }; });
  t.check(s.st === 'sit' && s.dry, '青蛙探頭後爬回岸上', JSON.stringify(s));
  await t.shot('7-青蛙');
  // 在青蛙腳下挖：牠換到別的岸
  fp = await pos('frog'); const h0 = await X(() => ({ ...__river.BX.frog.home }));
  await t.tap(await pos('shovel')); await t.wait(80); await t.tap({ x: fp.x, y: fp.y + 10 }); await t.wait(1200);
  s = await X(() => ({ st: __river.BX.frog.st, h: __river.BX.frog.home }));
  t.check(s.st === 'sit' && Math.hypot(s.h.x - h0.x, s.h.y - h0.y) > 15, '腳下被挖空：青蛙換位置', JSON.stringify([h0, s]));
  // 蝸牛：慢慢爬，點一下縮殼
  const n0 = await X(() => ({ x: __river.BX.snail.x, y: __river.BX.snail.y }));
  await t.wait(1500);
  const n1 = await X(() => ({ x: __river.BX.snail.x, y: __river.BX.snail.y }));
  t.check(Math.hypot(n1.x - n0.x, n1.y - n0.y) > 3, '蝸牛會慢慢爬', JSON.stringify([n0, n1]));
  await t.tap(await pos('snail')); await t.wait(200);
  t.check(await X(() => __river.BX.snail.hide > 1.5), '點蝸牛：縮進殼裡');
  await t.wait(2400);
  t.check(await X(() => __river.BX.snail.hide <= 0), '過一會兒探頭出來');
  // 蝸牛前面有水溝：轉頭，不會走進水裡
  const sp2 = await X(() => { const n = __river.BX.snail, d = (n.way[1].x - n.way[0].x) * n.dir > 0 ? 1 : -1; return { x: n.x + d * __river.sizes.WB * 1.2, y: n.y - 4 }; });
  const d0 = await X(() => __river.BX.snail.dir);
  await t.tap(await pos('shovel')); await t.wait(80); await t.drag({ x: sp2.x, y: sp2.y - 60 }, { x: sp2.x, y: sp2.y + 40 }, { ms: 300, steps: 8 }); await t.wait(6000);
  s = await X(() => { const n = __river.BX.snail, c = __river.cellAt(n.x, n.y - __river.grid().GC * .3); return { dir: n.dir, dug: !!__river.grid().dug[c] }; });
  t.check(s.dir !== d0 && !s.dug, '蝸牛遇到水溝會轉頭', JSON.stringify(s));
  // 蝴蝶：花全開時停在花上，點牠飛到下一朵
  await t.tap(await pos('rock')); await t.wait(4500);
  s = await X(() => ({ a: __river.st.butterfly.a, p: __river.st.butterfly.perch }));
  t.check(s.a > .9, '花全開：蝴蝶飛來', JSON.stringify(s));
  await t.tap(await pos('butterfly')); await t.wait(900);
  const p2 = await X(() => __river.st.butterfly.perch);
  t.check(p2 === (s.p + 1) % 3, '點蝴蝶：飛到下一朵花', `${s.p}→${p2}`);
  await t.shot('8-蝴蝶蝸牛');
  await t.tap(await pos('rock')); await t.wait(4500);
  t.check(await X(() => __river.st.butterfly.a < .1), '花合起來：蝴蝶飛走');
  // ==== 擴充 C：小船送客、漂木、鴨媽媽（重新開始一局） ====
  await t.goto(`games/${t.game}/`); await t.wait(700);
  const until = async (f, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await X(f)) return true; await t.wait(200); } return false; };
  await t.tap(await pos('rabbit')); await t.wait(300);
  t.check(await X(() => __river.CX.boat.rider.join() === 'rabbit'), '點碼頭的兔子：跳上船');
  // 把青蛙拖上船
  await t.drag(await pos('frog'), await pos('boat'), { ms: 500, steps: 12 }); await t.wait(300);
  s = await X(() => ({ r: __river.CX.boat.rider, f: __river.BX.frog.st }));
  t.check(s.r.length === 2 && s.r.includes('frog') && s.f === 'boat', '把青蛙拖到船上：一起坐船', JSON.stringify(s));
  await t.shot('9-上船');
  await t.tap(await pos('boat')); await t.wait(800);
  t.check(await X(() => __river.CX.boat.st === 'go'), '點船：出發');
  t.check((await X(() => Object.keys(__river.st.said))).includes('坐好，出發囉'), '說「坐好，出發囉」');
  t.check(await until(() => __river.CX.boat.st === 'arrive', 15000), '船跟著水到岸');
  await t.wait(1200);
  s = await X(() => ({ r: __river.CX.boat.rider.length, rb: __river.CX.rabbit.st, f: __river.BX.frog.st }));
  t.check(s.r === 0 && s.rb === 'play' && s.f === 'sit', '到岸：兔子和青蛙跳上岸玩', JSON.stringify(s));
  await t.tap(await pos('boat')); await t.wait(900);
  s = await X(() => ({ b: __river.CX.boat.st, rb: __river.CX.rabbit.st }));
  t.check(s.b === 'dock' && s.rb === 'dock', '點空船：回到碼頭，兔子跟著回來', JSON.stringify(s));
  // 漂木：拖下水會漂；一顆石頭擋在中間會卡住，點一下推過去
  await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos('main@.82,0')); await t.wait(150);
  await t.drag(await pos('log0'), await pos('main@.62,0'), { ms: 400, steps: 10 }); await t.wait(200);
  t.check(await X(() => __river.CX.logs[0].st === 'float'), '把漂木拖下水：浮起來漂');
  t.check(await until(() => __river.CX.logs[0].stuck === 1, 8000), '漂木被石頭卡住');
  const lg = await X(() => ({ s: __river.CX.logs[0].s, k: __river.CX.logs[0].k }));
  await t.tap(await pos('log0')); await t.wait(1500);
  s = await X(() => ({ s: __river.CX.logs[0].s, k: __river.CX.logs[0].k, st: __river.CX.logs[0].st }));
  t.check(s.k !== lg.k || s.s > lg.s + 20 || s.st === 'gone', '點漂木：推過窄口繼續漂', JSON.stringify([lg, s]));
  // 鴨媽媽：在花田那邊的池塘；拖到水車那邊，小鴨游過去就相遇
  t.check(await X(() => __river.CX.mama.pond === 'B'), '鴨媽媽在花田池塘');
  await t.drag(await pos('mama'), await pos('spotA'), { ms: 500, steps: 12 }); await t.wait(200);
  t.check(await X(() => __river.CX.mama.pond === 'A'), '把鴨媽媽拖到水車池塘');
  await X(() => { const d = __river.st.duck; d.p = 'A'; d.u = .9; d.gone = 0; });
  t.check(await until(() => __river.CX.mama.meets === 1, 6000), '小鴨游到媽媽身邊：相遇');
  await t.shot('10-相遇');
  await t.wait(900);
  t.check((await X(() => Object.keys(__river.st.said))).includes('找到媽媽了'), '說「找到媽媽了」');
  // ==== 擴充：依剩餘寬度分水、船走自挖的繞道（重新開始一局） ====
  await t.goto(`games/${t.game}/`); await t.wait(700);
  await t.wait(2500);
  const avOpen = await X(() => __river.st.wheel.av);
  s = await X(() => ({ ...__river.X.flow }));
  t.check(s.main > .95 && s.A > .95 && s.B === 0, '開場：主河和水車支流全寬通水', JSON.stringify(s));
  await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos('A@.3,-.33')); await t.wait(150);
  s = await X(() => ({ f: __river.X.flow.A, fed: __river.X.fed.A }));
  t.check(s.f > .15 && s.f < .8 && s.fed, '支流擋一顆：還有水但變少（依剩下的寬度）', JSON.stringify(s));
  await t.wait(4000);
  s = await X(() => ({ av: __river.st.wheel.av, lvl: __river.st.br.A.lvl }));
  t.check(s.av < avOpen * .85 && s.lvl < .85, '水變少：水車轉慢、支流變淺', JSON.stringify({ avOpen, ...s }));
  await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos('A@.3,.33')); await t.wait(150);
  t.check(await X(() => __river.X.flow.A === 0 && !__river.X.fed.A), '再擋一顆：整條擋住，水量 0');
  await t.tap(await pos('undo')); await t.tap(await pos('undo')); await t.wait(150);
  t.check(await X(() => __river.X.flow.A > .95), '石頭收回：恢復全寬');
  await t.tap(await pos('basket')); await t.wait(60); await t.tap(await pos('main@.6,0')); await t.wait(150);
  s = await X(() => ({ ...__river.X.flow }));
  t.check(s.main < .8 && s.main > .15 && Math.abs(s.A - s.main) < .02, '主河擋一顆：主河變少，支流分到的不會比主河多', JSON.stringify(s));
  await t.tap(await pos('undo')); await t.wait(150);
  // 繞道：先在頁面裡試出這個方向放得下的「築壩＋繞道」，再用手指真的放石頭、挖溝
  const by = await t.eval(require('./_river-bypass'));
  t.check(!!by, '找得到可以繞過壩的位置', JSON.stringify(by && { k: by.k, u: by.u }));
  if (by) {
    for (const p of by.stones) { await t.tap(await pos('basket')); await t.wait(60); await t.tap(p); await t.wait(120); }
    s = await t.eval(k => ({ dam: __river.X.dam[k], fed: __river.X.fed.A, flow: __river.X.flow[k] }), by.k);
    t.check(s.dam < 1e9 && s.flow === 0, `築壩：${by.k} 整條擋住`, JSON.stringify(s));
    await t.eval(k => { const b = __river.CX.boat; b.st = 'go'; b.k = k; b.s = Math.max(5, __river.X.dam[k] - __river.sizes.WB * 1.2); b.grid = null; }, by.k);
    await t.wait(2500);
    s = await t.eval(k => ({ s: __river.CX.boat.s, dam: __river.X.dam[k], det: __river.CX.boat.detours, grid: !!__river.CX.boat.grid }), by.k);
    t.check(s.s < s.dam && s.det === 0 && !s.grid, '沒有繞道：船停在壩前', JSON.stringify(s));
    await t.tap(await pos('shovel')); await t.wait(80);
    const f = await t.down(by.pts[0]); for (const q of by.pts.slice(1)) await f.move(q, { steps: 8, ms: 120 }); await f.up(); await t.wait(1200);
    s = await t.eval(k => ({ cap: __river.X.cap[k], flow: __river.X.flow[k], dam: __river.X.dam[k], fedA: __river.X.fed.A }), by.k);
    t.check(s.cap === 1 && s.flow > .2 && s.dam < 1e9, '挖出繞道：水從溝繞過壩，下游又有水（水量看溝寬）', JSON.stringify(s));
    t.check(await until(() => __river.CX.boat.detours >= 1, 10000), '船自己走進挖的溝，繞過壩');
    s = await t.eval(k => ({ k: __river.CX.boat.k, s: __river.CX.boat.s, dam: __river.X.dam[k] }), by.k);
    t.check(s.k !== by.k || s.s > s.dam, '繞完回到壩下游的河上繼續走', JSON.stringify(s));
    await t.shot('11-繞道');
  }
  // ==== 船在繞道途中地形改變：復原挖溝、放石堵溝、旋轉畫面（各自重新開始一局） ====
  // 每 100 ms 檢查一次船有沒有離開水面（擱淺靠岸不算），回傳不安全的次數
  const watch = () => t.eval(() => { const R = __river; R._bad = 0; clearInterval(R._w); R._w = setInterval(() => { if (!R.boatSafe()) R._bad++; }, 100); });
  const bad = () => t.eval(() => __river._bad);
  const setup = async () => {
    await t.goto(`games/${t.game}/`); await t.wait(900);
    const by = await t.eval(require('./_river-bypass'));
    if (!by) return null;
    for (const p of by.stones) { await t.tap(await pos('basket')); await t.wait(60); await t.tap(p); await t.wait(120); }
    await t.eval(k => { const R = __river, b = R.CX.boat, r = R.CX.rabbit; b.st = 'go'; b.k = k; b.s = Math.max(5, R.X.dam[k] - R.sizes.WB * 1.2); b.grid = null; r.st = 'boat'; b.rider = ['rabbit']; }, by.k);
    await t.wait(1500);
    await t.tap(await pos('shovel')); await t.wait(80);
    const f = await t.down(by.pts[0]); for (const q of by.pts.slice(1)) await f.move(q, { steps: 8, ms: 120 }); await f.up();
    // 等船走進溝、走到一半左右
    await until(() => { const g = __river.CX.boat.grid; return g && !g.rescue && g.i >= 2 && g.i < g.pts.length * .7; }, 8000);
    return by;
  };
  const midway = async () => X(() => { const g = __river.CX.boat.grid; return !!g && !g.rescue && g.i < g.pts.length - 1; });

  // 1. 途中復原挖溝
  let by2 = await setup();
  t.check(by2 && await midway(), '中斷測試 1：船正在自挖的溝裡繞行');
  if (by2) {
    await watch();
    await t.tap(await pos('undo')); await t.wait(250);
    s = await X(() => ({ strokes: __river.X.strokes.length, flowA: __river.X.flow.A, grid: __river.CX.boat.grid ? (__river.CX.boat.grid.rescue ? 'rescue' : 'detour') : null, st: __river.CX.boat.st }));
    t.check(s.strokes === 0 && s.grid !== 'detour', '復原後 0.25 秒內：船不再照舊路繞行（回到最近的河面或靠岸）', JSON.stringify(s));
    await t.wait(6500);
    s = await t.eval(k => { const R = __river, b = R.CX.boat, p = R.pos('boat'), r = R.pos('rabbit'); return { det: b.detours, ab: b.aborts, st: b.st, k: b.k, s: Math.round(b.s), dam: Math.round(R.X.dam[k]), grid: !!b.grid, rab: R.CX.rabbit.st, rx: Math.round(r.x), ry: Math.round(r.y), W: innerWidth, H: innerHeight }; }, by2.k);
    t.check(s.det === 0 && s.ab >= 1 && (await bad()) === 0, '復原後：沒有穿越草地或石壩，不算繞道成功', JSON.stringify({ ...s, bad: await bad() }));
    t.check(s.st === 'arrive' || (s.k === by2.k && s.s < s.dam), '復原後：船停在壩的上游河面，或安全靠岸', JSON.stringify(s));
    t.check(s.rab !== 'gone' && s.rx > 0 && s.ry > 0 && s.rx < s.W && s.ry < s.H, '乘客（兔子）沒有消失', JSON.stringify(s));
    // 重挖後可再出發
    if (s.st === 'arrive') { await t.tap(await pos('boat')); await t.wait(500); await t.eval(k => { const R = __river, b = R.CX.boat; b.st = 'go'; b.k = k; b.s = Math.max(5, R.X.dam[k] - R.sizes.WB * 1.2); }, by2.k); }
    await t.tap(await pos('shovel')); await t.wait(80);
    const f = await t.down(by2.pts[0]); for (const q of by2.pts.slice(1)) await f.move(q, { steps: 8, ms: 120 }); await f.up();
    t.check(await until(() => __river.CX.boat.detours >= 1, 12000) && (await bad()) === 0, '重挖同一條溝：船可以再出發、繞過壩');
  }

  // 2. 途中放石頭堵住溝
  by2 = await setup();
  t.check(by2 && await midway(), '中斷測試 2：船正在自挖的溝裡繞行');
  if (by2) {
    await watch();
    const g = await X(() => { const g = __river.CX.boat.grid, j = Math.min(g.pts.length - 2, g.i + Math.max(3, Math.round((g.pts.length - g.i) / 2))); return g.pts[j]; });
    await t.tap(await pos('basket')); await t.wait(60); await t.tap(g); await t.wait(250);
    s = await X(() => ({ stones: __river.X.stones.length, grid: __river.CX.boat.grid ? (__river.CX.boat.grid.rescue ? 'rescue' : 'detour') : null }));
    const blocked = await X(() => { const g = __river.CX.boat.grid; return !g || g.rescue || g.cells.slice(g.i).every(c => __river.grid().reach[c] && !__river.grid().blk[c]); });
    t.check(blocked, '溝裡放石頭：船改走還通的路、回河面或靠岸，不照舊路', JSON.stringify(s));
    await t.wait(6000);
    s = await X(() => ({ det: __river.CX.boat.detours, st: __river.CX.boat.st, bad: __river._bad }));
    t.check(s.bad === 0, '放石堵溝後：船沒有穿過石頭或草地', JSON.stringify(s));
  }

  // 3. 途中旋轉畫面（溝和石頭會跟著河道換位置）
  by2 = await setup();
  t.check(by2 && await midway(), '中斷測試 3：船正在自挖的溝裡繞行');
  if (by2) {
    await t.rotate(); await t.wait(300); await watch();
    t.check(await X(() => __river.boatSafe()), '旋轉後：船還在水面上（換算到新畫面的溝裡）');
    // 換方向後溝若仍接得上就繼續繞；接不上（這個方向的河道形狀不同）就回到壩上游的河面，或靠岸
    const ok3 = await until(() => { const b = __river.CX.boat; return b.detours >= 1 || b.st === 'arrive' || (b.aborts >= 1 && !b.grid && b.s < __river.stopS(b.k)); }, 12000);
    s = await X(() => { const R = __river, b = R.CX.boat, g = b.grid; return { det: b.detours, ab: b.aborts, st: b.st, k: b.k, s: Math.round(b.s), grid: g ? { i: g.i, n: g.pts.length, rescue: !!g.rescue, x: Math.round(g.x), y: Math.round(g.y) } : null, bad: R._bad, strokes: R.X.strokes.length, cap: R.X.cap, dam: R.X.dam }; });
    t.check(ok3 && s.bad === 0, '旋轉後：溝還通就繼續繞過壩，不通就回壩上游河面或靠岸，途中沒有離開水面', JSON.stringify(s));
    await t.shot('12-旋轉後繞道');
    await t.rotate(); await t.wait(300);
    t.check(await X(() => __river.boatSafe()), '轉回來：船仍在水面上');
  }
  await t.eval(() => clearInterval(__river._w));
  t.noErrors();
};
