// 我的動物小屋（games/animal-home）的互動檢查。測試鉤子 window.__home：
//   st、pos(名稱)（家具 sofa/bed/rug、動物 dog/cat、物品 ball/teddy-bear/…、tub、fridge、lamp、win:房間、slot:房間:n、floor:房間:比例）、
//   loc(名稱)、floor／setFloor(n)（直向一次一層：0 樓下、1 樓上）
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const M = (fn, a) => t.eval(fn, a);
  const pos = n => M(n => __home.pos(n), n);
  const loc = n => M(n => JSON.parse(JSON.stringify(__home.loc(n))), n);
  const port = t.device === 'iphone';
  const floor = async f => { if (port) { await M(f => __home.setFloor(f), f); await t.wait(150); } };
  const drag = async (a, b, o = {}) => { const p = await pos(a), q = typeof b === 'string' ? await pos(b) : b; await t.drag(p, q, { ms: 500, steps: 14, ...o }); await t.wait(300); };
  await smoke(t, { shots: false });
  await t.eval(() => localStorage.removeItem('animal-home.v1'));
  await t.goto(`games/${t.game}/`, 1000);
  await t.shot('1-開場');

  const miss = await M(() => __home.ART_NAMES.filter(n => !(__home.ART[n] && __home.ART[n].naturalWidth > 0)));
  t.check(miss.length === 0, '十八張圖（九張新圖＋沿用動物小鎮九張）都載入', miss.join(', '));

  // R1 最小實驗：狗上沙發、球交給狗，連續搬三次沙發，狗和球都跟著走
  await floor(0);
  await drag('ball', 'dog'); let s = await loc('ball');
  t.check(s.t === 'held' && s.a === 'dog', '把窗台的球交給小狗：小狗叼著', JSON.stringify(s));
  await drag('dog', 'sofa'); s = await loc('dog');
  t.check(s.t === 'seat' && s.f === 'sofa', '把小狗拖到沙發上，球也跟著上去', JSON.stringify(s));
  const moves = [['living', 0], ['living', 2], ['living', 0]];
  for (const [k, n] of moves) { await drag('sofa', `slot:${k}:${n}`); }
  s = await M(() => { const h = __home, d = h.pos('dog'), so = h.pos('sofa'), b = h.pos('ball'); return { sofa: h.loc('sofa'), dog: h.loc('dog'), ball: h.loc('ball'), dx: Math.abs(d.x - so.x), bx: Math.abs(b.x - d.x) }; });
  t.check(s.sofa.room === 'living' && s.sofa.slot === 0 && s.dog.f === 'sofa' && s.ball.a === 'dog' && s.dx < 120 && s.bx < 100, '連搬三次沙發：狗和球都在沙發上正確的位置', JSON.stringify(s));
  s = await M(() => ({ said: Object.keys(__home.st.said), nose: __home.st.nose.living }));
  t.check(s.said.includes('一起看雨吧') && s.nose, '下雨天載著小狗的沙發靠窗：一起看雨、玻璃有鼻印', JSON.stringify(s));
  // 家具交換：沙發搬到地毯的位置
  const rug0 = await loc('rug');
  await drag('sofa', `slot:${rug0.room}:${rug0.slot}`);
  s = await M(() => ({ sofa: __home.loc('sofa'), rug: __home.loc('rug') }));
  t.check(s.sofa.slot === rug0.slot && s.rug.slot === 0, '沙發放到地毯的位置：兩件家具交換', JSON.stringify(s));
  // 貓從廚房搬上沙發：兩隻一起坐
  await drag('cat', 'sofa'); s = await M(() => ({ cat: __home.loc('cat'), said: Object.keys(__home.st.said) }));
  t.check(s.cat.t === 'seat' && s.cat.f === 'sofa', '把貓從廚房拖到客廳沙發上', JSON.stringify(s.cat));
  await t.wait(4200); await drag('sofa', 'slot:living:0'); await t.wait(200);
  s = await M(() => Object.keys(__home.st.said));
  t.check(s.includes('一起坐'), '兩隻同坐沙發：說「一起坐」', JSON.stringify(s));
  await t.shot('2-一起坐沙發');

  // 點選再點落點：點沙發出現大圓點，再點另一格
  await t.tap(await pos('sofa')); await t.wait(150);
  t.check(await M(() => __home.st.sel && __home.st.sel.id === 'sofa'), '點沙發：選取並顯示可放的大圓點');
  await t.tap(await pos('slot:living:1')); await t.wait(250);
  t.check((await loc('sofa')).slot === 1, '再點落點：沙發搬過去');

  // 廚房：開冰箱拿蘋果給貓吃，吃完冰箱再補
  await t.tap(await pos('fridge')); await t.wait(200);
  t.check(await M(() => __home.st.fridge.open), '點冰箱：打開');
  await drag('apple', 'cat'); await t.wait(1800);
  s = await M(() => ({ apple: __home.loc('apple') }));
  t.check(s.apple.t === 'fridge', '蘋果交給清醒的貓：吃掉，冰箱再補一顆', JSON.stringify(s));
  await t.tap(await pos('fridge'));

  // 浴室：小熊丟進有水的浴缸會濕，吹風機吹乾
  await floor(1);
  await drag('teddy-bear', 'tub'); s = await M(() => ({ wet: __home.st.items['teddy-bear'].wet, said: Object.keys(__home.st.said) }));
  t.check(s.wet, '小熊放進浴缸：濕答答（會滴水）', JSON.stringify(s));
  await drag('teddy-bear', 'floor:bath:.35'); await t.wait(4200);
  await drag('hair-dryer', 'teddy-bear'); s = await M(() => ({ wet: __home.st.items['teddy-bear'].wet, said: Object.keys(__home.st.said) }));
  t.check(!s.wet && s.said.includes('吹乾了'), '吹風機吹濕小熊：吹乾了', JSON.stringify(s));
  // 點龍頭：放掉水；沒水時放進去不會濕
  await t.tap(await pos('faucet')); await t.wait(1800);
  t.check(await M(() => __home.st.tub.fill) === 0, '點浴缸龍頭：水放掉（自己停）');
  await drag('teddy-bear', 'tub'); t.check(!(await M(() => __home.st.items['teddy-bear'].wet)), '沒水的浴缸：小熊不會濕');
  await drag('teddy-bear', 'floor:bath:.3');

  // 臥室：狗上床、蓋被、關燈睡著；開燈醒來
  await floor(0);
  if (port) {
    // 直向：拖著小狗停在「樓上」縮圖半秒就換層，再放到床上
    const d = await pos('dog'), h = t.page.viewportSize().height, f = await t.down(d);
    await f.move({ x: 90, y: h - 50 }, { steps: 10, ms: 300 }); await t.wait(800);
    t.check(await M(() => __home.floor) === 1, '直向：拖著東西停在樓上縮圖半秒就換到樓上');
    await f.move(await pos('bed'), { steps: 10, ms: 300 }); await f.up(); await t.wait(300);
  } else await drag('dog', 'bed');
  s = await loc('dog');
  t.check(s.t === 'seat' && s.f === 'bed', '小狗拖到床上', JSON.stringify(s));
  await t.tap(await pos('bed')); await t.wait(100);
  await t.tap(await pos('lamp')); await t.wait(1500);
  s = await M(() => ({ q: __home.st.furn.bed.quilt, lamp: __home.st.furn.bed.lamp, sleep: __home.st.animals.dog.sleep > 0, said: Object.keys(__home.st.said) }));
  t.check(s.q && !s.lamp && s.sleep && s.said.includes('晚安，做個好夢'), '點床蓋被、點燈關燈：小狗睡著、說「晚安，做個好夢」', JSON.stringify(s));
  await t.shot('3-睡覺');
  await t.tap(await pos('lamp')); await t.wait(200);
  t.check(!(await M(() => __home.st.animals.dog.sleep)), '開燈：小狗醒來');

  // 重新整理：家具佈局、角色歸屬、天氣都保留
  const before = await M(() => JSON.stringify({ s: __home.loc('sofa'), r: __home.loc('rug'), d: __home.loc('dog'), c: __home.loc('cat') }));
  await t.goto(`games/${t.game}/`, 800);
  const after = await M(() => JSON.stringify({ s: __home.loc('sofa'), r: __home.loc('rug'), d: __home.loc('dog'), c: __home.loc('cat') }));
  t.check(before === after, '重開頁面：家具佈局和角色位置保留', after);
  // 點窗切換晴雨
  await floor(1); const w0 = await M(() => __home.st.weather); await t.tap(await pos('win:bed')); await t.wait(100);
  t.check(await M(() => __home.st.weather) !== w0, '點窗戶：切換晴天／雨天');
  if (port) { const h = t.page.viewportSize().height; await t.tap({ x: 300, y: h - 50 }); await t.wait(150); t.check(await M(() => __home.floor) === 0, '直向：點下方縮圖換到樓下'); }
  // 成人：長按屋頂兩秒再按 ✅ 才復原
  await t.longPress({ x: t.page.viewportSize().width / 2, y: 30 }, null, 2300); await t.wait(100);
  await t.tap(await M(() => { const r = document.getElementById('ok').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })); await t.wait(300);
  s = await M(() => ({ sofa: __home.loc('sofa'), dog: __home.loc('dog') }));
  t.check(s.sofa.slot === 1 && s.sofa.room === 'living' && s.dog.f === 'rug', '長按屋頂再按 ✅：佈局回到開場', JSON.stringify(s));

  await t.rotate(); await t.wait(300); await t.rotate();
  t.noErrors();
  await t.homeButton();
};
