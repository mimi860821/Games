// 神奇磁鐵（games/magnet）的互動檢查。測試鉤子 window.__magnet：
//   st（狀態）、pos(名稱)（bar、barL/barR、car、carRear/carFront、palm、star/ring/tile/wood/duck、lane）、
//   slot(端, i)（第 i 個吸附位置）、chain()（兩端吸住的鐵片 id）
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const M = (fn, a) => t.eval(fn, a);
  const pos = n => M(n => __magnet.pos(n), n);
  const L = () => pos('lane');
  await smoke(t, { shots: false });
  await t.goto(`games/${t.game}/`, 1200);
  await t.shot('1-開場');

  const miss = await M(() => __magnet.ART_NAMES.filter(n => !(__magnet.ART[n] && __magnet.ART[n].naturalWidth > 0)));
  t.check(miss.length === 0, '七張圖（含沿用的小鴨）都載入', miss.join(', '));

  let s = await M(() => ({ c: __magnet.chain(), wob: __magnet.st.pieces[0].wob }));
  t.check(!s.c.R.length && !s.c.L.length && s.wob > 0, '開場：磁棒對著鐵星星，星星微微晃動但還沒吸住', JSON.stringify(s));

  // 點桌面：磁棒滑過去，吸住星星
  const lane = await L(), star = await pos('star');
  await t.tap(star.x - lane.BL / 2 - lane.PS * .42, star.y); await t.wait(1500);
  s = await M(() => __magnet.chain());
  t.check(s.R[0] === 'star', '點桌面：磁棒滑過去，右端吸住鐵星星', JSON.stringify(s));

  // 拖磁棒去吸鐵環、方鐵片，排成一串
  for (const id of ['ring', 'tile']) {
    const p = await pos(id), b = await pos('bar'), n = (await M(() => __magnet.chain())).R.length;
    const sl = await M(n => __magnet.slot('R', n), n);
    const to = { x: b.x + (p.x - sl.x), y: b.y + (p.y - sl.y) };
    await t.drag({ x: b.x - lane.BL * .3, y: b.y }, { x: to.x - lane.BL * .3, y: to.y }, { ms: 600, steps: 20 }); await t.wait(1200);
  }
  s = await M(() => ({ c: __magnet.chain(), said: __magnet.st.said }));
  t.check(s.c.R.length === 3, '拖磁棒：三片鐵片在同一端排成一串', JSON.stringify(s.c));
  t.check(!!s.said['吸住了'], '第一次吸住有觸發台詞「吸住了」', JSON.stringify(s.said));
  await t.shot('2-排成一串');

  // 拉住最外面那片往外拉：上游留在棒上，被拉的那片散開
  const outer = await M(() => { const c = __magnet.st.chain.R; const p = c[c.length - 1]; return { x: p.x, y: p.y }; });
  await t.drag(outer, { x: outer.x - lane.W * .25, y: Math.min(outer.y + lane.H * .25, lane.table - lane.PS) }, { ms: 500 }); await t.wait(300);
  s = await M(() => ({ c: __magnet.chain(), lock: __magnet.st.pieces.filter(p => p.lock).map(p => p.id) }));
  t.check(s.c.R.length === 2 && s.lock.length === 1, '拉斷最外面一片：上游兩片留著、拉走的那片不會馬上被吸回', JSON.stringify(s));

  // 攤開的手掌：全部放回桌上，磁棒不動也不會立刻吸回
  const palm = await pos('palm'); await t.tap(palm); await t.wait(900);
  s = await M(() => ({ c: __magnet.chain(), lock: __magnet.st.pieces.filter(p => p.lock).length }));
  t.check(!s.c.R.length && !s.c.L.length && s.lock === 3, '按手掌：鐵片全部放下，暫時不吸', JSON.stringify(s));
  // 沒有重複或成環
  s = await M(() => { const ids = [...__magnet.st.chain.L, ...__magnet.st.chain.R].map(p => p.id); return { ids, uniq: new Set(ids).size }; });
  t.check(s.ids.length === s.uniq, '鐵片連結沒有重複', JSON.stringify(s));

  // 木頭、小鴨不受磁力影響；點小鴨會搖
  const wood0 = await pos('wood'), duck = await pos('duck');
  await M(([x, y]) => __magnet.place(x, y), [wood0.x + lane.BL * .5 + 10, wood0.y]); await t.wait(800);
  const wood1 = await pos('wood');
  t.check(Math.abs(wood1.x - wood0.x) < 1 && Math.abs(wood1.y - wood0.y) < 1, '磁棒靠近木頭：木頭不會動');
  await t.tap(duck); await t.wait(50);
  t.check(await M(() => __magnet.st.toys[1].wig) > .5, '點小鴨會搖屁股');

  // 車道：磁棒放在車尾左邊，藍對紅 → 車被吸過來
  let rear = await pos('carRear');
  const car0 = await M(() => __magnet.st.car.x);
  await M(([x, y]) => __magnet.place(x, y), [rear.x - lane.BL / 2 - lane.CW * .55, rear.y]);
  await t.wait(1600);
  s = await M(() => ({ x: __magnet.st.car.x, poles: __magnet.st.bar.poles, kind: __magnet.st.car.kind }));
  t.check(s.x < car0 - lane.CW * .2 && s.poles.R === 'blue', '藍端靠近車尾紅點：車被吸過來', `${car0.toFixed(0)} → ${s.x.toFixed(0)}`);
  rear = await pos('carRear'); const barR = await pos('barR');
  t.check(rear.x - barR.x > 2, '吸住後留一條縫，不撞在一起', (rear.x - barR.x).toFixed(1));
  // 翻面：紅對紅 → 推走
  const x1 = s.x, b = await pos('bar');
  await t.tap(b); await t.wait(1400);
  s = await M(() => ({ x: __magnet.st.car.x, poles: __magnet.st.bar.poles }));
  t.check(s.poles.R === 'red' && s.x > x1 + lane.CW * .3, '點磁棒翻面：紅對紅，車被推走', `${x1.toFixed(0)} → ${s.x.toFixed(0)}`);
  await t.shot('3-翻面推走');

  // 一指拖車、另一指翻面：放開前車不受力
  const c = await pos('car'), f = await t.down(c); await t.wait(100);
  await t.tap(await pos('bar')); await t.wait(600);
  s = await M(() => ({ own: __magnet.st.car.own != null, v: __magnet.st.car.v }));
  t.check(s.own && s.v === 0, '一指拖車時另一指翻面：拖著的車不被搶走、不受力', JSON.stringify(s));
  await f.up();

  // 連翻二十次、撞邊後仍能回來
  for (let i = 0; i < 20; i++) { await t.tap(await pos('bar'), null, 30); await t.wait(40); }
  await t.wait(1500);
  s = await M(() => ({ p: __magnet.st.bar.poles, n: __magnet.st.bar.flipped, x: __magnet.st.car.x }));
  t.check(s.p.L !== s.p.R && s.n > 0, '連翻二十次：兩端仍是一紅一藍', JSON.stringify(s));

  // 旋轉：極性保留
  const p0 = await M(() => JSON.stringify(__magnet.st.bar.poles));
  await t.rotate(); await t.wait(400);
  t.check(await M(() => JSON.stringify(__magnet.st.bar.poles)) === p0, '旋轉後極性保留');
  await t.rotate(); await t.wait(400);

  t.noErrors();
  await t.homeButton();
};
