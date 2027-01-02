// 小火車送貨（games/train，改版：自由裝貨、撥桿選路、兩種送達結果）的互動檢查。
// 測試鉤子 window.__train：st（route 這班路線／next 下一班預選／locked／departs／results／last）、phase、wagons、loaded、pos(名稱)
//   pos：engine、lever、apple（月台上的蘋果）、cargo0..、wagon0..2
// 對照 docs/plans/train/TEST.md。一趟約 15 秒。
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const X = (f, a) => t.eval(f, a);
  const pos = n => X(n => __train.pos(n), n);
  const until = async (f, ms = 25000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await X(f)) return true; await t.wait(150); } return false; };
  const phase = () => X(() => __train.phase);
  const load = async (name, wagon = 0) => { const a = await pos(name), w = await pos('wagon' + wagon); const f = await t.down(a); await f.move({ x: (a.x + w.x) / 2, y: (a.y + w.y) / 2 }); await f.move(w); await f.up(); await t.wait(150); };

  await smoke(t, { shots: false });
  await t.goto(`games/${t.game}/`, 600);
  t.check(await until(() => __train.phase === 'load'), '小火車進站可以裝貨');
  await t.shot('1-進站');
  t.check(!!(await pos('apple')), '月台上一定有蘋果');

  // 1. 蘋果放進「不同顏色」的車廂也收（同色仍會亮）
  const wag = await X(() => __train.wagons);
  const other = wag.findIndex(w => w.color !== '紅色');
  await load('apple', other);
  let s = await X(() => __train.wagons);
  t.check(s[other].items.includes('🍎'), '蘋果放進別的顏色車廂也收', JSON.stringify(s));
  // 連點車頭只發一班
  const e = await pos('engine');
  for (let i = 0; i < 8; i++) { await t.tap(e, null, 20); await t.wait(15); }
  await t.wait(300);
  s = await X(() => ({ departs: __train.st.departs, phase: __train.phase, route: __train.st.route }));
  t.check(s.departs === 1 && s.phase === 'go' && s.route === 'orchard', '只裝一件也能走；連點車頭只發一班；預設去果園', JSON.stringify(s));
  // 岔口前撥一次：這班改去野餐站
  await until(() => __train.phase === 'journey');
  await t.wait(500);
  await t.tap(await pos('lever')); await t.wait(200);
  s = await X(() => ({ route: __train.st.route, next: __train.st.next, locked: __train.st.locked }));
  t.check(!s.locked && s.route === 'picnic', '過岔口前撥桿：這班改去野餐站', JSON.stringify(s));
  await t.shot('2-撥桿選路');
  // 岔口後再撥：這班不變，只改下一班
  await until(() => __train.st.locked, 8000);
  await t.tap(await pos('lever')); await t.wait(200);
  s = await X(() => ({ route: __train.st.route, next: __train.st.next, phase: __train.phase }));
  t.check(s.route === 'picnic' && s.next === 'orchard' && s.phase !== 'load', '過岔口後撥桿：這班不跳軌，只預選下一班', JSON.stringify(s));
  await t.rotate(); await t.wait(300); await t.rotate();   // 旅途中轉向
  t.check(await until(() => __train.phase === 'arrive'), '旅途中轉向後照樣到站');
  await t.wait(1600); await t.shot('3-野餐站');
  await until(() => __train.st.results.length > 0, 5000);
  s = await X(() => __train.st.results);
  t.check(s[0] === 'bite', '蘋果送野餐站：小熊咬一口', JSON.stringify(s));

  // 2. 下一班沿用預選（果園），同樣一顆蘋果 → 果汁；全部裝滿不碰車頭也自動出發、自動到站
  t.check(await until(() => __train.phase === 'load'), '下一班進站');
  s = await X(() => ({ route: __train.st.route, last: __train.st.last, keep: document.getElementById('keep').className }));
  t.check(s.route === 'orchard' && s.last === 'plate' && s.keep === 'show', '下一班沿用預選路線，月台留著上次的野餐盤', JSON.stringify(s));
  await t.shot('4-留下盤子');
  await load('apple', 0);
  // 轉向不掉貨
  await t.rotate(); await t.wait(400);
  s = await X(() => __train.loaded);
  t.check(s === 1, '裝貨中轉向：車上的貨還在', String(s));
  await t.rotate(); await t.wait(400);
  // 拖到一半被系統取消：貨物回月台
  let a = await pos('cargo0'); const f = await t.down(a); await f.move({ x: a.x, y: a.y - 80 }); await t.cancelAll(); await t.wait(200);
  s = await X(() => ({ n: __train.loaded, used: document.querySelectorAll('.cargo.used').length, ghost: document.querySelectorAll('.cargo.drag').length }));
  t.check(s.n === 1 && s.used === 1 && s.ghost === 0, '拖曳被取消：貨物回月台、不複製', JSON.stringify(s));
  for (let i = 0; i < 5; i++) { if (await phase() !== 'load') break; await load('cargo0', i % 3); }
  s = await X(() => ({ n: __train.loaded, phase: __train.phase, departs: __train.st.departs }));
  t.check(s.n === 6 && s.phase !== 'load' && s.departs === 2, '六件裝滿：不碰車頭也自動出發', JSON.stringify(s));
  // 切背景：回來繼續
  await t.background(600);
  t.check(await until(() => __train.phase === 'arrive'), '不操作也會到站（切背景回來後繼續）');
  await t.wait(1500); await t.shot('5-果園');
  await until(() => __train.st.results.length >= 6, 9000);
  s = await X(() => __train.st.results);
  t.check(s.filter(r => r === 'juice').length === 1 && s.filter(r => r === 'drop').length === 5, '蘋果送果園：壓出果汁；其他貨物一般卸貨', JSON.stringify(s));
  t.check(await X(() => document.querySelectorAll('.flyer').length === 0), '飛行中的貨物都收掉了');
  t.check(await until(() => __train.phase === 'load'), '再下一班進站');
  s = await X(() => ({ last: __train.st.last, keep: !!document.querySelector('#keep .juice') }));
  t.check(s.last === 'juice' && s.keep, '月台留著上次的果汁杯', JSON.stringify(s));
  t.noErrors();
};
