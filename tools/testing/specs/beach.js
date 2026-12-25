// 沙灘玩沙（games/beach）的互動檢查。測試鉤子 window.__beach：
//   st、L(c,j)/W(c,j)/conn(c,j)（格高、有水、與海相通）、cell(c,j)（格中心座標）、trenchEnd()、gap()、pos('boat'|'truck'|'ex')、water()
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const M = (fn, a) => t.eval(fn, a);
  const cell = (c, j) => M(([c, j]) => __beach.cell(c, j), [c, j]);
  const el = sel => M(s => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, sel);
  const tool = async n => { await t.tap(await el(`.tool[data-tool="${n}"]`)); await t.wait(150); };
  await smoke(t, { shots: false });
  await t.goto(`games/${t.game}/`, 1000);
  await t.shot('1-開場');

  const miss = await M(() => __beach.ART_NAMES.filter(n => !(__beach.ART[n] && __beach.ART[n].naturalWidth > 0)));
  t.check(miss.length === 0, '十二張圖（含沿用的挖土機、砂石車、玩具船）都載入', miss.join(', '));
  const e = await M(() => __beach.trenchEnd());
  let s = await M(e => ({ w: __beach.W(e.c, e.j), boat: __beach.st.boat.float, wet: __beach.water() }), e);
  t.check(!s.w && s.boat && s.wet.w === 0, '開場：淺溝還沒挖通、船在海上浮著', JSON.stringify(s));

  // 一筆挖通：水沿著溝逐段進來，船跟著往上漂
  const sea = await cell(e.c, 25);
  await t.drag(e, { x: e.x, y: sea.y }, { ms: 500, steps: 14 }); await t.wait(250);
  const w1 = (await M(() => __beach.water())).w; await t.wait(1600);
  s = await M(e => ({ w: __beach.water(), top: __beach.W(e.c, 10) || __beach.W(e.c - 1, 10) || __beach.W(e.c + 1, 10) || __beach.W(e.c + 2, 10), said: Object.keys(__beach.st.said), boat: __beach.st.boat.j }), e);
  t.check(s.w.w > 30 && s.said.includes('水流進來了'), '挖通到海：水流進溝裡、說「水流進來了」', JSON.stringify(s));
  t.check(s.boat < 24, '船跟著新進的水漂進溝裡', `船的列 ${s.boat.toFixed(1)}`);
  await t.shot('2-挖通進水');

  // 工程車：空斗點沙地 → 挖土機挖、砂石車裝滿
  await tool('truck');
  const dig = await cell(36, 14);
  await t.tap(dig); await t.wait(4500);
  s = await M(() => ({ load: __beach.st.truck.load, l: __beach.L(36, 14), said: Object.keys(__beach.st.said), job: !!__beach.st.job }));
  t.check(s.load === 1 && s.l < 2 && s.said.includes('滿滿一車沙'), '空斗點沙地：挖起一斗、車斗變滿、說「滿滿一車沙」', JSON.stringify(s));
  // 切工具保留載沙量
  await tool('spade'); await tool('truck');
  t.check(await M(() => __beach.st.truck.load) === 1, '切換工具後車斗還是滿的');
  // 滿斗點溝中段 → 卸沙截斷，上游變成不流動的水坑
  const mid = await M(() => { const b = __beach.st.boat; for (const j of [17, 16, 15, 14, 13, 12]) { if (Math.abs(j - b.j) < 4) continue; for (let c = 0; c < 48; c++) if (__beach.W(c, j) && __beach.conn(c, j)) return { c, j }; } return null; });
  const mp = await cell(mid.c + 1, mid.j);
  await t.tap(mp); await t.wait(5000);
  s = await M(() => ({ load: __beach.st.truck.load, w: __beach.water() }));
  t.check(s.load === 0 && s.w.pool > 0, '滿斗點水溝：卸沙截斷，上游留下不流動的水坑', JSON.stringify(s));
  await t.shot('3-截斷');

  // 城堡桶：乾地翻出沙堡、點同一座插旗
  await tool('bucket');
  const cp = await cell(31, 20);
  await t.tap(cp); await t.wait(300);
  s = await M(() => ({ n: __beach.st.castles.length, said: Object.keys(__beach.st.said), kind: __beach.st.castles.map(q => q.kind) }));
  t.check(s.n === 2 && s.said.includes('沙堡蓋好囉'), '桶子點沙地：翻出沙堡、說「沙堡蓋好囉」', JSON.stringify(s));
  const q = await M(() => { const q = __beach.st.castles[1]; return __beach.cell(q.c - .5, q.j - 1.5); });
  await t.tap(q); await t.wait(200);
  t.check(await M(() => __beach.st.castles[1].flag), '再點同一座沙堡：插上小旗子');
  // 拖著蓋一排，最多八座
  const a = await cell(8, 5), b = await cell(40, 5);
  await t.drag(a, b, { ms: 900, steps: 30 }); await t.wait(300);
  s = await M(() => __beach.st.castles.length);
  t.check(s <= 8 && s >= 5, '拖著蓋一排沙堡，總數不超過八座', String(s));

  // 漲潮：低處沙堡第一波沖圓、第二波變回沙堆，旗子漂到岸邊；連點不疊
  const wave = await el('#wave');
  await t.tap(wave); await t.wait(200); await t.tap(wave); await t.wait(700);
  s = await M(() => ({ tide: !!__beach.st.tide, row: __beach.W(5, 19) }));
  t.check(s.tide && s.row, '點浪花：漲潮淹到下方的沙', JSON.stringify(s));
  // 等這一波退完（機器忙時畫面慢，不用固定秒數）
  const tideDone = async n => { for (let i = 0; i < 40; i++) { if (await M(n => __beach.st.tides >= n && !__beach.st.tide, n)) break; await t.wait(250); } };
  await t.wait(1500); await tideDone(1); await t.wait(300);
  s = await M(() => ({ tides: __beach.st.tides, low: __beach.st.castles.filter(q => q.j > 17).map(q => q.kind) }));
  t.check(s.tides === 1 && s.low.length && s.low.every(k => k === 'worn'), '連點兩下只漲一次潮；低處沙堡被沖圓', JSON.stringify(s));
  await t.tap(wave); await t.wait(1500); await tideDone(2); await t.wait(300);
  s = await M(() => ({ tides: __beach.st.tides, low: __beach.st.castles.filter(q => q.j > 17).length, flags: __beach.st.flags.length, high: __beach.st.castles.filter(q => q.j < 8).length }));
  t.check(s.tides === 2 && s.low === 0 && s.flags >= 1 && s.high >= 1, '第二波：低處沙堡變回沙堆、旗子漂到岸邊，高處的作品還在', JSON.stringify(s));
  await t.shot('4-漲潮後');

  // 螃蟹：挖到冒泡泡的沙點會抱著貝殼鑽出來
  await tool('spade');
  const bub = await M(() => { const b = __beach.st.bubbles[0]; return __beach.cell(b.c - .5, b.j - .5); });
  await t.tap(bub); await t.wait(2000);
  s = await M(() => ({ shells: __beach.st.shells.length, said: Object.keys(__beach.st.said) }));
  t.check(s.shells === 1, '挖到泡泡沙點：螃蟹抱著貝殼鑽出來，留下貝殼', JSON.stringify(s));
  // 貝殼拖到沙堡頂
  const sh = await M(() => { const s = __beach.st.shells[0]; const p = __beach.cell(s.c - .5, s.j - .5); return { x: p.x, y: p.y - 20 }; });
  const top = await M(() => { const q = __beach.st.castles.find(q => !q.shell); return __beach.cell(q.c - .5, q.j - 2); });
  await t.drag(sh, top, { ms: 500 }); await t.wait(300);
  t.check(await M(() => __beach.st.castles.some(q => q.shell)), '把貝殼拖到沙堡上：變成屋頂裝飾');

  // 船拖到乾沙會擱淺，漲潮進水再浮起來
  const bp = await M(() => __beach.pos('boat')), dry = await cell(20, 21);
  await t.drag(bp, dry, { ms: 500 }); await t.wait(300);
  t.check(!(await M(() => __beach.st.boat.float)), '船放在乾沙上會擱淺');
  await t.tap(wave); await t.wait(1500);
  t.check(await M(() => __beach.st.boat.float), '漲潮淹到船：船又浮起來');
  await t.wait(2500);

  // 旋轉：地形保留
  const before = await M(() => { let h = 0; for (let j = 0; j < 24; j++) for (let c = 0; c < 48; c++) h = (h * 31 + __beach.L(c, j) + 2) % 1000003; return h; });
  await t.rotate(); await t.wait(300);
  const after = await M(() => { let h = 0; for (let j = 0; j < 24; j++) for (let c = 0; c < 48; c++) h = (h * 31 + __beach.L(c, j) + 2) % 1000003; return h; });
  t.check(before === after, '旋轉後地形保留');
  await t.rotate();
  // 長按復原圖示 → 確認才重置
  const rs = await el('#reset'); await t.tap(rs); await t.wait(300);
  t.check(!(await M(() => document.getElementById('ok').classList.contains('show'))), '只點一下復原圖示不會出現確認');
  await t.longPress(rs, null, 1200); await t.wait(100);
  await t.tap(await el('#ok')); await t.wait(400);
  s = await M(() => ({ n: __beach.st.castles.length, w: __beach.water().w }));
  t.check(s.n === 1 && s.w === 0, '長按復原圖示再按 ✅：沙灘回到開場', JSON.stringify(s));

  t.noErrors();
  await t.homeButton();
};
