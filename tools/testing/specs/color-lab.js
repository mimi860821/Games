// 顏色實驗室（games/color-lab）的互動檢查。測試鉤子 window.__colorlab：
//   st（狀態）、mixColor(滴陣列, 白量)、pos(名稱)（R/Y/B/W 瓶、bowl、tap、toy、spout、undo、unwhite、slot0–2、eraser）
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const M = (fn, a) => t.eval(fn, a);
  const pos = n => M(n => __colorlab.pos(n), n);
  const tap = async (n, w = 160) => { const p = await pos(n); await t.tap(p); await t.wait(w); };
  const S = () => M(() => { const s = __colorlab.st; return { d: s.drops.join(''), w: s.white, c: s.color, m: s.m, toy: s.toy.shown, pr: s.prints, said: Object.keys(s.said), er: s.erase }; });
  await smoke(t, { shots: false });
  await t.eval(() => localStorage.removeItem('kid:color-lab.prints.v1'));
  await t.goto(`games/${t.game}/`, 1000);
  await t.shot('1-開場');

  const miss = await M(() => __colorlab.ART_NAMES.filter(n => !(__colorlab.ART[n] && __colorlab.ART[n].naturalWidth > 0)));
  t.check(miss.length === 0, '十張圖（含沿用的草莓、香蕉）都載入', miss.join(', '));

  // 查表：基本色、間色、咖啡色，以及紅藍不會混成暗灰
  const tab = await M(() => { const m = (s, w = 0) => __colorlab.mixColor(s.split(''), w); return { RY: m('RY'), YB: m('YB'), RB: m('RB'), RYB: m('RYB'), RRB: m('RRB'), RYBB: m('RYBB'), RYw: m('RY', 1) }; });
  t.check(tab.RY === '#FF9028' && tab.YB === '#48AD54' && tab.RB === '#9256CD' && tab.RYB === '#99613F', '紅黃＝橘、黃藍＝綠、紅藍＝紫、三色＝咖啡色', JSON.stringify(tab));
  const chroma = await M(() => { const out = []; const L = ['R', 'Y', 'B']; const rec = (a) => { if (a.length) out.push(a.join('')); if (a.length < 6) for (const k of L) if (!a.length || L.indexOf(k) >= L.indexOf(a[a.length - 1])) rec([...a, k]); }; rec([]);
    const sat = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return (Math.max(...c) - Math.min(...c)) / 255; };
    let worst = 1, wr = ''; for (const r of out) { const s = sat(__colorlab.mixColor(r.split(''), 0)); if (s < worst) { worst = s; wr = r; } } return { n: out.length, worst: worst.toFixed(2), wr }; });
  t.check(+chroma.worst >= .2, `所有 ${chroma.n} 種配方都不會混成灰色`, `最灰：${chroma.wr} ${chroma.worst}`);

  // 空碗：點象不染色、點白泡泡沒反應、點印章不存
  await tap('toy'); await tap('W'); await tap('slot0');
  let s = await S();
  t.check(!s.toy && s.w === 0 && !s.pr[0], '空碗：點象、白泡泡、印章都不會改變東西', JSON.stringify(s));

  // 紅＋黃：先有色帶，靜置後混勻成橘色並說一次
  await tap('R'); await tap('Y'); await t.wait(500);
  s = await S(); t.check(s.d === 'RY' && s.m < 1, '滴紅、黃：碗裡先有色帶', JSON.stringify(s));
  await t.shot('2-色帶');
  await t.wait(2200); s = await S();
  t.check(s.m === 1 && s.c === '#FF9028' && s.said.includes('紅色加黃色，變橘色'), '靜置後混勻成橘色、說「紅色加黃色，變橘色」', JSON.stringify(s));

  // 攪拌：再加藍，用手指在碗裡畫圈就會混勻
  await tap('B', 50);
  const bw = await pos('bowl'); await t.wait(500);
  const f = await t.down({ x: bw.x - bw.s * .15, y: bw.y });
  for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 4; await f.move({ x: bw.x + Math.cos(a) * bw.s * .15, y: bw.y + Math.sin(a) * bw.s * .1 }, { steps: 1, ms: 15 }); }
  await f.up(); s = await S();
  t.check(s.m === 1 && s.d === 'RYB' && s.c === '#99613F', '攪一攪：紅黃藍混成咖啡色', JSON.stringify(s));

  // 退一滴、加白變淺
  await tap('undo'); await t.wait(200); s = await S();
  t.check(s.d === 'RY', '點碗下最後一顆點：退掉一滴', JSON.stringify(s));
  await tap('W'); await t.wait(1800); s = await S();
  t.check(s.w === 1 && s.c === '#FFB174' && s.said.includes('顏色變淺了'), '加白泡泡：橘色變淺、說「顏色變淺了」', JSON.stringify(s));
  await tap('W'); await tap('W'); s = await S();
  t.check(s.w === 2, '白泡泡最多兩次', JSON.stringify(s));
  await tap('unwhite'); s = await S(); t.check(s.w === 1, '點碗邊的白泡泡：拿掉一次白', JSON.stringify(s));

  // 染象（不整張濾色：眼睛還是深色）
  await tap('toy', 900); s = await S();
  t.check(s.toy === s.c, '點象：象染成碗裡的顏色', JSON.stringify({ toy: s.toy, c: s.c }));
  // 存色票、清碗、再讀回
  await tap('slot0', 300); s = await S();
  t.check(s.pr[0] && s.pr[0].d.join('') === 'RY' && s.pr[0].w === 1, '點空格：存成彩色腳印（台詞「留下小腳印」與上一句相隔不到 4 秒時略過）', JSON.stringify(s.pr[0]));
  await t.shot('3-染象與色票');
  await tap('tap', 300); s = await S();
  t.check(!s.d && s.w === 0 && s.pr[0], '點水龍頭：清空碗，色票還在', JSON.stringify(s));
  await tap('slot0', 300); s = await S();
  t.check(s.d === 'RY' && s.w === 1, '點色票：把那一杯讀回碗裡', JSON.stringify(s));

  // 重開頁面：色票還在、象和碗回到白色
  await t.goto(`games/${t.game}/`, 900); s = await S();
  t.check(s.pr[0] && s.pr[0].d.join('') === 'RY' && !s.d && !s.toy, '重開：色票保留，碗和象重新開始', JSON.stringify(s));
  // 長按色票出現海綿，點海綿刪除
  const sl = await pos('slot0'); await t.longPress(sl, null, 1100); s = await S();
  t.check(s.er === 0, '長按色票：出現海綿', JSON.stringify(s));
  await tap('eraser', 200); s = await S();
  t.check(!s.pr[0], '點海綿：刪掉這張色票', JSON.stringify(s.pr));

  // 最多六滴
  for (let i = 0; i < 8; i++) await tap('R', 60);
  await t.wait(600); s = await S(); t.check(s.d.length === 6, '最多六滴', s.d);
  // 拖象到水龍頭下洗白
  await tap('toy', 700);
  const toy = await pos('toy'), sp = await pos('spout');
  await t.drag(toy, { x: sp.x, y: sp.y + 140 }, { ms: 500 }); await t.wait(900); s = await S();
  t.check(s.toy === '#FFFFFF' || !s.toy, '把象拖到水龍頭下：洗回白色', JSON.stringify(s.toy));

  await t.rotate(); await t.wait(300); s = await S(); t.check(s.d.length === 6, '旋轉後碗裡的顏料保留');
  await t.rotate();
  t.noErrors();
  await t.homeButton();
};
