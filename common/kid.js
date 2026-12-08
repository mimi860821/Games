// 小遊戲共用工具：音效、語音、震動、特效、防止誤觸縮放。
// 用法：<script src="../../common/kid.js"></script>，之後用全域的 Kid.xxx
(() => {
  ['contextmenu', 'gesturestart', 'selectstart', 'dragstart'].forEach(e => addEventListener(e, v => v.preventDefault()));
  // 有 data-scroll 的區塊可以滑動，其他地方擋掉，避免整頁被拖動
  // iPad 快速連點兩下會放大畫面（小朋友常常連點），擋掉；萬一已經放大了，自動縮回原本大小
  let lastEnd = 0;
  document.addEventListener('touchend', e => { const n = Date.now(); if (n - lastEnd < 350 && e.cancelable && !(e.target.closest && e.target.closest('a,button,[data-scroll]'))) e.preventDefault(); lastEnd = n; }, { passive: false });
  addEventListener('dblclick', e => e.preventDefault(), { passive: false });
  if (window.visualViewport) visualViewport.addEventListener('resize', () => {
    if (visualViewport.scale <= 1.01) return;
    const m = document.querySelector('meta[name=viewport]'); if (!m) return;
    const c = m.content; m.content = c.replace(/,?\s*maximum-scale=[\d.]+/, '') + ',maximum-scale=1.0001'; setTimeout(() => { m.content = c; }, 60);
  });
  document.addEventListener('touchmove', e => { if (!(e.target.closest && e.target.closest('[data-scroll]'))) e.preventDefault(); }, { passive: false });

  let AC = null, M = null, NB = null;
  function audio() {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      AC = new C(); M = AC.createGain(); M.gain.value = 1.2;
      const k = AC.createDynamicsCompressor(); k.threshold.value = -12; k.ratio.value = 6; M.connect(k); k.connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  addEventListener('pointerdown', audio, { capture: true });

  // 單音：頻率、長度、波形、音量、滑音倍率、延遲
  function tone(f, d, ty = 'sine', v = .15, sl = 0, dl = 0, out) {
    if (!AC) return; const t = AC.currentTime + dl, o = AC.createOscillator(), g = AC.createGain();
    o.type = ty; o.frequency.setValueAtTime(f, t); if (sl) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * sl), t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(out || M); o.start(t); o.stop(t + d + .05);
  }
  // 雜音：長度、濾波頻率、Q、音量、延遲、濾波器種類、結束頻率
  function noise(d, f, q, v, dl = 0, ty = 'bandpass', f2 = 0) {
    if (!AC) return;
    if (!NB) { NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = NB.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const t = AC.currentTime + dl, s = AC.createBufferSource(); s.buffer = NB; s.loop = true;
    const fl = AC.createBiquadFilter(); fl.type = ty; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
    const g = AC.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(M); s.start(t); s.stop(t + d + .05);
  }
  // 敲擊樂器音色（鋼琴、木琴…）
  function pluck(f, kind = 'piano', v = .3, dl = 0) {
    if (!AC) return; const t = AC.currentTime + dl;
    const parts = kind === 'xylo' ? [[1, 1, .5], [3.98, .35, .12], [9.1, .12, .05]]
      : kind === 'bell' ? [[1, 1, 1.6], [2.76, .4, .8], [5.4, .2, .4]]
      : kind === 'music' ? [[1, 1, .9], [2, .3, .5], [4, .1, .25]]
      : [[1, 1, 1.4], [2, .45, .9], [3, .22, .6], [4, .12, .4], [5, .06, .3]];
    for (const [h, a, dur] of parts) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = kind === 'piano' && h === 1 ? 'triangle' : 'sine'; o.frequency.value = f * h;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * a, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(M); o.start(t); o.stop(t + dur + .05);
    }
  }
  const bingo = () => [[1319, 0], [1047, .28]].forEach(([f, d]) => { tone(f, .7, 'sine', .22, 0, d); tone(f * 2, .45, 'sine', .06, 0, d); });
  const buzz = () => { tone(196, .32, 'square', .09); tone(147, .5, 'square', .09, 0, .34); };
  const cheer = (dl = 0) => [523, 659, 784, 1047].forEach((f, i) => tone(f, .35, 'triangle', .18, 0, dl + i * .12));
  const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  // 語音：平板內建語音，優先台灣中文
  let voice = null;
  function pickVoice() { const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || []; voice = vs.find(v => /zh[-_]TW/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null; }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  // 有錄好的配音（common/voice.js）就播放，沒有才用平板內建語音
  let vPending = null; // 配音程式還在載入時，先把要說的話排隊（最多等 1.5 秒）
  if (!window.KidVoice) { const me = document.currentScript && document.currentScript.src; if (me) { const v = document.createElement('script'); v.src = me.replace(/kid\.js(\?.*)?$/, 'voice.js'); vPending = []; const go = () => { const q = vPending || []; vPending = null; q.forEach(f => f()); }; v.onload = v.onerror = go; setTimeout(go, 1500); document.head.appendChild(v); } }
  function say(text, opts) {
    if (vPending) { vPending.length = 0; vPending.push(() => say(text, opts)); return; }
    if (window.KidVoice) return window.KidVoice.say(text, () => tts(text, opts));
    tts(text, opts);
  }
  function tts(text, { rate = .9, pitch = 1.15 } = {}) {
    if (!window.speechSynthesis) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = voice ? voice.lang : 'zh-TW'; if (voice) u.voice = voice; u.rate = rate; u.pitch = pitch; speechSynthesis.speak(u); } catch (e) {}
  }

  // 飛出去的小圖案（星星、愛心…），座標是畫面座標
  function fx(e, x, y, { vx = 0, vy = -150, g = 500, life = 1.2, size = 36, spin = 3 } = {}) {
    const el = document.createElement('div'); el.className = 'kid-fx'; if (/\.png$/.test(e)) el.innerHTML = `<img src="${e}" alt="" style="width:1em;height:1em;display:block">`; else el.textContent = e; el.style.fontSize = size + 'px';
    document.body.appendChild(el);
    const t0 = performance.now();
    (function step(now) {
      const t = (now - t0) / 1000; if (t > life) { el.remove(); return; }
      el.style.transform = `translate(${x + vx * t - size / 2}px,${y + vy * t + g * t * t / 2 - size / 2}px) rotate(${t * spin}rad)`;
      el.style.opacity = Math.min(1, (life - t) * 2.5);
      requestAnimationFrame(step);
    })(t0);
  }
  function burst(x, y, list = ['⭐', '✨', '💖'], n = 6, size = 36) {
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, s = 220 + Math.random() * 200; fx(list[i % list.length], x, y, { vx: Math.cos(a) * s, vy: Math.sin(a) * s, size }); }
  }
  function party() {
    for (let i = 0; i < 28; i++) setTimeout(() => fx(['🎉', '⭐', '🎈', '💖'][i % 4], Math.random() * innerWidth, innerHeight + 20,
      { vx: (Math.random() - .5) * 200, vy: -800 - Math.random() * 400, g: 700, life: 2.2, size: 40 + Math.random() * 30 }), i * 45);
    vib([20, 40, 20, 40, 60]);
  }
  const style = document.createElement('style');
  style.textContent = '.kid-fx{position:fixed;left:0;top:0;pointer-events:none;z-index:50;line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif}';
  document.head.appendChild(style);

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[(Math.random() * arr.length) | 0];
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  window.Kid = { audio, get ctx() { return AC; }, get out() { return M; }, tone, noise, pluck, bingo, buzz, cheer, vib, say, fx, burst, party, rand, pick, shuffle, store };
})();
