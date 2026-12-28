// 小河工程師測試用：在頁面裡試出一組可行的「築壩＋繞道」位置（橫直向河道不同，固定座標放不下）
module.exports = () => {
  const R = __river, out = [];
  const snap = q => { const p = R.pos(q); return R.snapStone(p.x, p.y); };
  for (const k of ['A', 'main', 'B']) for (const u of [.3, .45, .6, .7]) for (const sd of [1, -1]) for (const o of [1.25, 1.5, 1.8]) {
    if (k === 'main' && u < .45) continue;
    const save = { st: R.X.stones.slice(), sk: R.X.strokes.slice(), rock: R.st.rock.at, gate: R.st.gate };
    if (k === 'B') { R.st.rock.at = 'A'; R.st.gate = 'B'; } else { R.st.rock.at = 'B'; R.st.gate = 'A'; }
    const offs = k === 'main' ? [-.3, 0, .3] : [-.33, .33], stones = [];
    for (const of of offs) { const s = snap(`${k}@${u},${of}`); if (s) { stones.push(s); R.X.stones.push({ id: 800 + stones.length, a: R.anchor(s.x, s.y), x: s.x, y: s.y, pop: 0 }); } }
    R.topo(); let ok = R.X.dam[k] < 1e9 || R.X.wall[k] < 1e9;
    let pts = null, res = null;
    if (ok) {
      const len = R.PATH[k].len, ds = (R.X.dam[k] < 1e9 ? R.X.dam[k] : R.X.wall[k]) / len, u0 = ds - .14, u1 = ds + .16;
      if (u0 > (k === 'main' ? .35 : .08) && u1 < .9) {
        pts = [`${k}@${u0},${.62 * sd}`, `${k}@${u0},${o * sd}`, `${k}@${ds},${(o + .15) * sd}`, `${k}@${u1},${o * sd}`, `${k}@${u1},${.62 * sd}`].map(q => R.pos(q));
        R.X.strokes.push({ pts: pts.map(p => R.anchor(p.x, p.y)), r: .42 }); R.topo();
        const up = R.X.dam[k] < 1e9 ? R.X.dam[k] : len * u0;
        const route = R.boatRoute(k, Math.max(5, up - R.sizes.WB * .6));
        res = { cap: R.X.cap[k], flow: R.X.flow[k], dam: R.X.dam[k], route: !!route };
        ok = !!route && R.X.flow[k] > .2;
      } else ok = false;
    }
    R.X.stones.length = 0; R.X.stones.push(...save.st); R.X.strokes.length = 0; R.X.strokes.push(...save.sk); R.st.rock.at = save.rock; R.st.gate = save.gate; R.topo();
    if (ok) return { k, u, sd, o, stones, pts, res, offs };
  }
  return null;
};
