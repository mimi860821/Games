// 預先錄好的配音（BreezyVoice 台灣腔）：遊戲說某句話時，如果有錄好的檔案就播放，沒有就用平板內建語音。
// 用法：KidVoice.say('對了，是小狗', () => 用內建語音念, () => 念完了)。清單在 voice/list.js（自動產生）。
(() => {
  const me = document.currentScript && document.currentScript.src;
  const base = me ? me.replace(/voice\.js(\?.*)?$/, 'voice/') : '../../common/voice/';
  const norm = t => String(t).replace(/[\s，,。.！!？?～~、…]/g, '');
  let map = null, cur = null;
  function load() {
    if (map) return;
    map = {};
    const s = document.createElement('script'); s.src = base + 'list.js';
    s.onload = () => { const L = window.KID_VOICE_LIST || {}; for (const k in L) map[norm(k)] = L[k]; };
    document.head.appendChild(s);
  }
  load();
  function stop() { if (cur) { try { cur.pause(); } catch (e) {} cur = null; } }
  // 有錄音就播放並回傳 true；播放失敗時會改用 fallback
  function say(text, fallback, done) {
    const id = map && map[norm(text)];
    if (!id) { stop(); fallback && fallback(); return false; }
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    stop();
    const a = new Audio(base + id + '.mp3'); cur = a;
    if (done) a.onended = () => { if (cur === a) cur = null; done(); };
    const p = a.play();
    if (p && p.catch) p.catch(() => { if (cur === a) { cur = null; fallback && fallback(); } });
    return true;
  }
  window.KidVoice = { say, stop, has: t => !!(map && map[norm(t)]) };
})();
