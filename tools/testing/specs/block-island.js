// 砰砰積木島（games/block-island）的互動檢查。測試鉤子 window.__island：
//   st（狀態）、pos(名稱) → 畫面座標（car、sea、leg、topR、flag、boat…）、build()、bodies／meshes（物件數）
// 驗收對照 docs/plans/block-island/TEST.md。headless Chromium 用軟體 WebGL，幀率比真機低很多，只當參考。
'use strict';
const smoke = require('./_smoke');

module.exports = async t => {
  const X = (f, a) => t.eval(f, a);
  const pos = n => X(n => __island.pos(n), n);
  const idle = async (ms = 15000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await X(() => __island.st.phase === 'idle')) return true; await t.wait(200); } return false; };
  const fresh = async () => { await X(() => __island.build(false)); await t.wait(400); };
  const S = () => X(() => { const s = __island.st; return { phase: s.phase, shots: s.shots, first: s.shot && s.shot.first, bridge: s.bridgeDown, flag: s.flagDown, sail: s.sail, boat: s.boat.st, splashes: s.splashes, queue: s.queue }; });

  await smoke(t, { shots: false });
  await t.goto(`games/${t.game}/`, 1500);
  await t.shot('1-開場');
  let s = await X(() => ({ webgl: !!__island, bodies: __island.bodies, blocks: __island.blocks.length }));
  t.check(s.webgl && s.blocks === 12, '3D 場景載入：12 塊積木、橋、船、車', JSON.stringify(s));

  // 靜置不自倒
  const plank0 = await X(() => __island.B('plank').body.position.y);
  await t.wait(4000);
  s = await X(() => ({ y: __island.B('plank').body.position.y, moved: __island.blocks.filter(b => b.body.position.distanceTo(b.home) > .03).map(b => b.id) }));
  t.check(Math.abs(s.y - plank0) < .02 && s.moved.length === 0, '靜置 4 秒：橋和積木都不自己倒', JSON.stringify(s));

  // 1. 輕點車身：預瞄橋腳 → 橋倒、船開出來
  await t.tap(await pos('car')); await t.wait(350);
  s = await S(); t.check(s.phase === 'flight' && s.shots === 1, '輕點車身就發射（不用拖）', JSON.stringify(s));
  const camMoved = await X(() => __island.camera.position.z < 9);
  await t.wait(500); await t.shot('2-跟球飛行');
  t.check(await X(() => __island.st.cam.mode === 'hold' || __island.st.cam.mode === 'follow'), '飛行時鏡頭跟著球（撞擊前停鏡）', String(camMoved));
  await idle(); await t.wait(1500);
  s = await S();
  t.check(s.first === 'leg' && s.bridge, '打中橋腳：橋板掉下去', JSON.stringify(s));
  t.check(s.boat === 'go' || s.boat === 'docked', '橋下空出來：小船開出來', JSON.stringify(s));
  t.check(!s.flag, '只打橋腳時旗子還在（和打塔頂結果不同）', JSON.stringify(s));
  await t.wait(2500);
  const bz = await X(() => __island.st.boat.body.position.z);
  t.check(bz > -3, '小船真的開離橋下（不是只改狀態）', 'z=' + bz.toFixed(2));
  t.check(await X(() => __island.st.said['船開出來了'] === 1), '說「船開出來了」（每局一次）');
  await t.shot('3-橋倒了');
  t.check(await X(() => __island.st.cam.mode === 'base'), '回岸：鏡頭平順回到岸上');
  // 船不穿過積木：船的位置不在任何積木裡
  s = await X(() => { const bo = __island.st.boat.body.position; return __island.blocks.filter(b => { const p = b.body.position; return Math.abs(p.x - bo.x) < .2 && Math.abs(p.z - bo.z) < .3 && p.y > .4; }).map(b => b.id); });
  t.check(s.length === 0, '小船沒有穿過積木', JSON.stringify(s));

  // 2. 重搭：橋、旗、船、球都回來
  await t.tap(await t.page.$('#rebuild').then(e => e.boundingBox()).then(b => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })));
  await t.wait(900);
  s = await X(() => ({ ...{ bridge: __island.st.bridgeDown, boat: __island.st.boat.st, flag: __island.st.flag.st, ball: !!__island.st.ball, moved: __island.blocks.filter(b => b.body.position.distanceTo(b.home) > .03).length } }));
  t.check(!s.bridge && s.boat === 'stuck' && s.flag === 'on' && !s.ball && s.moved === 0, '按 🧱 重搭：橋、旗、船都還原，舊球不回來', JSON.stringify(s));

  // 3. 同樣的局面改打塔頂：旗子掉下來變船帆、橋還在
  await t.tap(await pos('topR')); await idle(); await t.wait(2500);
  s = await S();
  t.check(s.flag && s.sail && !s.bridge && s.boat === 'stuck', '打右塔頂：旗子變成船帆、橋還在', JSON.stringify(s));
  await t.shot('4-旗子變船帆');
  // 回岸保留缺口，再打橋腳：兩種順序都成立
  await t.tap(await pos('car')); await idle(); await t.wait(1500);
  s = await S();
  t.check(s.bridge && s.sail && s.boat !== 'stuck', '接著打橋腳：橋倒、掛著新帆的船開出來', JSON.stringify(s));

  // 4. 拖曳瞄準：往左拖打到海裡 → 大水花、浮標翻身；拖的時候有預覽點和落點圈，放開才發射
  await fresh();
  const c = await pos('car'), W = Math.min(t.size.width, t.size.height) * 1.5;   // 左右靈敏度以短邊計
  let f = await t.down(c); await f.move({ x: c.x - W * .3, y: c.y }, { steps: 10, ms: 300 });
  s = await X(() => ({ phase: __island.st.phase, shots: __island.st.shots, ring: __island.scene.children.some(o => o.geometry && o.geometry.type === 'RingGeometry' && o.visible && o.renderOrder === 5) }));
  t.check(s.phase === 'aim' && s.ring, '拖著：只調角度、顯示預覽點和落點圈，還沒發射', JSON.stringify(s));
  await t.shot('5-瞄準');
  await f.up(); await idle(); await t.wait(800);
  s = await S();
  t.check(s.first === 'water' && s.splashes >= 1, '打到海裡：大水花', JSON.stringify(s));
  t.check(await X(() => __island.st.said['噗通'] === 1), '說「噗通」');
  // 往上拖：高拋
  f = await t.down(c); await f.move({ x: c.x, y: c.y - t.size.height * .45 }, { steps: 10, ms: 300 });
  const lob = await X(() => __island.st.phase === 'aim');
  await f.up(); await t.wait(300);
  s = await X(() => ({ T: __island.st.shot.T, high: __island.st.shot.high }));
  t.check(lob && s.high && s.T > 1.2, '往上拖：高拋（飛行時間變長）', JSON.stringify(s));
  await idle();

  // 5. 飛行中連點 20 次：最多補一球
  await fresh();
  const shots0 = await X(() => __island.st.shots);
  await t.tap(c); await t.wait(120);
  let extra = 0;   // 只在球還在飛時連點（回到 idle 後再點就是新的一球，本來就該發射）
  let qmax = 0;
  for (let i = 0; i < 20; i++) { const q = await X(() => (__island.st.phase === 'flight' || __island.st.phase === 'watch') ? __island.st.queue : -1); if (q < 0) break;   /* 快回岸時就停手，避免剛好在回到 idle 的瞬間點下去 */ qmax = Math.max(qmax, q); await t.tap(c, null, 15); extra++; }
  qmax = Math.max(qmax, await X(() => __island.st.queue));
  t.check(qmax === 1 && extra >= 10, '飛行中快點 20 次：只記一球', JSON.stringify({ qmax, taps: extra }));
  await idle(); await t.wait(1200); await idle(); await t.wait(400);
  s = await X(() => ({ shots: __island.st.shots, phase: __island.st.phase }));
  t.check(s.shots - shots0 === 2, '回岸後至多補一球（共兩球）', JSON.stringify(s));
  await idle();

  // 6. 瞄準時轉向／被系統取消：不發射
  await fresh();
  const n0 = await X(() => __island.st.shots);
  f = await t.down(c); await f.move({ x: c.x + 60, y: c.y - 40 }, { steps: 5, ms: 150 });
  await t.rotate(); await t.wait(400); await f.up(); await t.wait(300);
  t.check(await X(n => __island.st.shots === n && __island.st.phase === 'idle', n0), '瞄準中轉向：不誤射');
  await t.shot('6-轉向後');
  await t.rotate(); await t.wait(400);
  await t.down(c); await t.wait(200); await t.cancelAll(); await t.wait(300);
  t.check(await X(n => __island.st.shots === n, n0), '按著被系統取消：不發射');
  // 第二指不搶球
  const two = await t.down(c); const second = await t.down({ x: c.x + 100, y: c.y - 100 }); await second.up(); await two.up(); await t.wait(300);
  t.check(await X(n => __island.st.shots === n + 1, n0), '兩指：只有第一指發射一球');
  await idle();

  // 7. 切背景：不發射、回來局面還在
  await fresh(); await t.tap(c); await t.wait(1500);
  await t.background(); await t.wait(500); await idle();
  t.check(await X(() => __island.st.bridgeDown), '切背景再回來：局面保留');

  // 8. 固定鏡頭：飛行時鏡頭不動
  await t.tap(await t.page.$('#cam').then(e => e.boundingBox()).then(b => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 })));
  await fresh(); await t.wait(800);
  const cam0 = await X(() => __island.camera.position.toArray());
  await t.tap(c); await t.wait(500);
  const cam1 = await X(() => __island.camera.position.toArray());
  t.check(Math.hypot(cam1[0] - cam0[0], cam1[1] - cam0[1], cam1[2] - cam0[2]) < .05, '🖼️ 固定遠景：飛行時鏡頭不動', JSON.stringify({ cam0, cam1 }));
  await idle();

  // 9. 連續重搭 20 次：物件數不累積
  const before = await X(() => ({ bodies: __island.bodies, meshes: __island.meshes }));
  for (let i = 0; i < 20; i++) { await X(() => __island.build(true)); }
  await t.wait(600);
  const after = await X(() => ({ bodies: __island.bodies, meshes: __island.meshes }));
  t.check(after.bodies === before.bodies && after.meshes === before.meshes, '連續重搭 20 次：剛體和物件數不變', JSON.stringify({ before, after }));
  t.check(await X(() => __island.st.said['再蓋一次'] === 1), '第一次手動重搭說「再蓋一次」');

  // 10. 跨幀重搭（Codex R4）：每次重搭後等畫面真的畫出一格，GPU 幾何／貼圖數要穩定
  //     先打一球讓旗子、水花、球都出現過，再重搭；記錄第 0、5、10、15、20 次
  await t.tap(await pos('topR')); await idle(); await t.wait(800);
  const frameWait = () => X(() => new Promise(ok => { const r0 = __island.st.renders; const chk = () => (__island.st.renders > r0 ? ok() : requestAnimationFrame(chk)); requestAnimationFrame(chk); }));
  for (let i = 0; i < 2; i++) { await X(() => __island.build(false)); await frameWait(); }   // 暖機
  const gl = [];
  for (let i = 0; i <= 20; i++) { if (i % 5 === 0) gl.push(await X(() => __island.gl)); await X(() => __island.build(false)); await frameWait(); }
  t.check(gl.every(g => g.geometries === gl[0].geometries && g.textures === gl[0].textures), '跨幀重搭 20 次：GPU 幾何與貼圖數不變', JSON.stringify(gl));
  // 重搭後旗子還在塔頂、可以再打掉變帆
  await t.tap(await pos('topR')); await idle(); await t.wait(2500);
  s = await S(); t.check(s.flag && s.sail, '重搭多次後：旗子照樣能變成船帆', JSON.stringify(s));
  // 靜止時降頻畫面（長時間玩省電）
  await X(() => __island.build(false)); await t.wait(3500);
  const r1 = await X(() => __island.st.renders); await t.wait(1000); const r2 = await X(() => __island.st.renders);
  t.check(r2 - r1 < 30, '畫面靜止時降低重畫頻率（省電）', `${r2 - r1} 次/秒`);
  await t.tap(c); await t.wait(400);
  t.check(await X(() => __island.st.phase === 'flight'), '降頻後一點就恢復正常');
  await idle();

  s = await X(() => ({ fps: Math.round(__island.st.fps), dpr: devicePixelRatio }));
  t.check(true, `幀率（headless 軟體 WebGL，只供參考）：${s.fps} fps`, JSON.stringify(s));
  t.noErrors();
};
