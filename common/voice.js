// 預先錄好的配音（BreezyVoice 台灣腔）：遊戲說某句話時，如果有錄好的檔案就播放，沒有就用平板內建語音。
// 用法：KidVoice.say('對了，是小狗', () => 用內建語音念, () => 念完了)。清單在 voice/list.js（自動產生）。
(() => {
  const me = document.currentScript && document.currentScript.src;
  const base = me ? me.replace(/voice\.js(\?.*)?$/, 'voice/') : '../../common/voice/';
  const norm = t => String(t).replace(/[\s，,。.！!？?～~、…：:]/g, '');
  let map = null, keys = [], cur = null, seq = 0, ready = false, waiting = [];
  function load() {
    if (map) return;
    map = {};
    const s = document.createElement('script'); s.src = base + 'list.js';
    s.onload = () => { const L = window.KID_VOICE_LIST || {}; for (const k in L) map[norm(k)] = L[k]; keys = Object.keys(map).filter(Boolean); ready = true; waiting.splice(0).forEach(f => f()); };
    s.onerror = () => { ready = true; waiting.splice(0).forEach(f => f()); };
    document.head.appendChild(s);
  }
  load();
  // 整句沒有錄音時，試著用錄好的片段拼起來（例如「熊熊」＋「要刷牙了，先擠牙膏」），用最少片段
  function split(t) {
    const n = t.length, best = new Array(n + 1).fill(null); best[0] = [];
    for (let i = 0; i < n; i++) {
      if (!best[i]) continue;
      for (const k of keys) if (t.startsWith(k, i)) { const j = i + k.length, c = best[i].concat(map[k]); if (!best[j] || best[j].length > c.length) best[j] = c; }
    }
    return best[n];
  }
  function ids(text) { const t = norm(text); if (!map || !t) return null; return map[t] ? [map[t]] : split(t); }
  function stop() { seq++; if (cur) { try { cur.pause(); } catch (e) {} cur = null; } }
  // 有錄音就播放並回傳 true；播放失敗時會改用 fallback
  function say(text, fallback, done) {
    if (!ready && norm(text)) { // 清單還沒載入：最多等 1.5 秒
      stop(); const my = seq; let gone = false;
      const go = () => { if (gone) return; gone = true; if (my === seq) say(text, fallback, done); };
      waiting.push(go); setTimeout(go, 1500); return true;
    }
    const list = ids(text);
    if (!list) { stop(); fallback && fallback(); return false; }
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    stop();
    const my = seq, clips = list.map(id => { const a = new Audio(base + id + '.mp3'); a.preload = 'auto'; return a; });
    const play = i => {
      if (my !== seq) return;
      if (i >= clips.length) { cur = null; done && done(); return; }
      const a = clips[i]; cur = a;
      a.onended = () => play(i + 1);
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (my !== seq) return; cur = null; if (i === 0) fallback && fallback(); else done && done(); });
    };
    play(0);
    return true;
  }
  window.KidVoice = { say, stop, has: t => !!ids(t) };
})();
