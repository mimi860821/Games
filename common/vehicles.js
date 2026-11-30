// 嘟嘟車的車子（自己畫的，車頭朝右），給洗車場等遊戲共用。
// 每台車以 (0,0) 為車身前後中心、地面為 y=0，寬約 120 單位。draw(ctx, 輪子轉角, 時間秒)
(() => {
const tone = (...a) => Kid.tone(...a);
function wheel(c, x, y, r, rot) {
  c.fillStyle = '#2b2b2b'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
  c.fillStyle = '#cfd6dd'; c.beginPath(); c.arc(x, y, r * .5, 0, 6.283); c.fill();
  c.strokeStyle = '#8a949e'; c.lineWidth = r * .12;
  for (let i = 0; i < 3; i++) { const a = rot + i * 2.094; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5); c.stroke(); }
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); }
// 每台車以 (0,0) 為前後中心、地面為 y=0，寬度約 100 單位
const VEHICLES = [
  { id: 'car', name: '小汽車', horn: () => { tone(420, .18, 'square', .1); tone(530, .18, 'square', .08); tone(420, .25, 'square', .1, 0, .25); tone(530, .25, 'square', .08, 0, .25); },
    draw(c, rot) { c.fillStyle = '#ff4b4b'; rr(c, -50, -38, 100, 26, 10); c.beginPath(); c.moveTo(-30, -36); c.lineTo(-18, -60); c.lineTo(20, -60); c.lineTo(36, -36); c.fill();
      c.fillStyle = '#bfe8ff'; c.beginPath(); c.moveTo(-24, -38); c.lineTo(-15, -55); c.lineTo(-2, -55); c.lineTo(-2, -38); c.fill(); c.beginPath(); c.moveTo(3, -38); c.lineTo(3, -55); c.lineTo(17, -55); c.lineTo(29, -38); c.fill();
      c.fillStyle = '#ffe066'; rr(c, 42, -32, 8, 7, 3); wheel(c, -28, -10, 12, rot); wheel(c, 28, -10, 12, rot); } },
  { id: 'bus', name: '公車', horn: () => { tone(230, .5, 'sawtooth', .1); tone(290, .5, 'sawtooth', .08); },
    draw(c, rot) { c.fillStyle = '#ffc928'; rr(c, -60, -72, 120, 60, 10); c.fillStyle = '#bfe8ff'; for (let i = 0; i < 4; i++) rr(c, -52 + i * 24, -64, 19, 20, 4); rr(c, 46, -64, 10, 28, 3);
      c.fillStyle = '#e09a12'; rr(c, -60, -34, 120, 6, 2); c.fillStyle = '#fff'; rr(c, 50, -24, 8, 6, 2); wheel(c, -36, -10, 13, rot); wheel(c, 38, -10, 13, rot); } },
  { id: 'fire', name: '消防車', siren: true, horn: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 660 : 880, .35, 'sawtooth', .07, 0, i * .35); },
    draw(c, rot, t) { c.fillStyle = '#e8262b'; rr(c, -60, -50, 82, 38, 6); rr(c, 22, -62, 38, 50, 8); c.fillStyle = '#bfe8ff'; rr(c, 34, -56, 20, 18, 4);
      c.strokeStyle = '#d9d9d9'; c.lineWidth = 4; c.beginPath(); c.moveTo(-56, -58); c.lineTo(18, -58); c.moveTo(-56, -66); c.lineTo(18, -66); c.stroke();
      for (let x = -52; x <= 14; x += 11) { c.beginPath(); c.moveTo(x, -58); c.lineTo(x, -66); c.stroke(); }
      c.fillStyle = Math.sin(t * 12) > 0 ? '#3aa0ff' : '#ff3030'; rr(c, 30, -70, 14, 8, 3);
      c.fillStyle = '#fff'; rr(c, -56, -36, 74, 4, 2); wheel(c, -38, -10, 13, rot); wheel(c, 38, -10, 13, rot); } },
  { id: 'police', name: '警車', siren: true, horn: () => { tone(700, .7, 'sine', .14, 1.6); tone(1120, .7, 'sine', .14, .62, .7); },
    draw(c, rot, t) { c.fillStyle = '#f4f6fb'; rr(c, -50, -38, 100, 26, 10); c.beginPath(); c.moveTo(-30, -36); c.lineTo(-18, -58); c.lineTo(20, -58); c.lineTo(36, -36); c.fill();
      c.fillStyle = '#1d3f9e'; rr(c, -50, -30, 100, 8, 3); c.fillStyle = '#bfe8ff'; c.beginPath(); c.moveTo(-24, -38); c.lineTo(-15, -53); c.lineTo(-2, -53); c.lineTo(-2, -38); c.fill(); c.beginPath(); c.moveTo(3, -38); c.lineTo(3, -53); c.lineTo(17, -53); c.lineTo(29, -38); c.fill();
      const on = Math.sin(t * 12) > 0; c.fillStyle = on ? '#ff3030' : '#7a1010'; rr(c, -10, -66, 9, 8, 3); c.fillStyle = on ? '#2255aa' : '#3aa0ff'; rr(c, 1, -66, 9, 8, 3);
      wheel(c, -28, -10, 12, rot); wheel(c, 28, -10, 12, rot); } },
  { id: 'tractor', name: '拖拉機', horn: () => { for (let i = 0; i < 3; i++) tone(150, .15, 'square', .12, .8, i * .18); },
    draw(c, rot) { c.fillStyle = '#3ca23c'; rr(c, -30, -48, 74, 26, 6); c.fillStyle = '#2f7f2f'; rr(c, -34, -82, 36, 36, 5); c.fillStyle = '#bfe8ff'; rr(c, -28, -76, 24, 20, 4);
      c.fillStyle = '#555'; rr(c, 26, -66, 6, 20, 2); wheel(c, -22, -24, 24, rot); wheel(c, 34, -12, 12, rot); } },
  { id: 'ambulance', name: '救護車', siren: true, horn: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 770 : 960, .4, 'sine', .14, 0, i * .4); },
    draw(c, rot, t) { c.fillStyle = '#fbfbfb'; rr(c, -56, -66, 80, 54, 8); rr(c, 20, -50, 38, 38, 8); c.fillStyle = '#bfe8ff'; c.beginPath(); c.moveTo(26, -48); c.lineTo(42, -48); c.lineTo(54, -32); c.lineTo(26, -32); c.fill();
      c.fillStyle = '#e8262b'; rr(c, -56, -36, 114, 7, 2); rr(c, -26, -60, 8, 22, 2); rr(c, -33, -53, 22, 8, 2);
      const on = Math.sin(t * 14) > 0; c.fillStyle = on ? '#ff3030' : '#3aa0ff'; rr(c, -2, -74, 16, 8, 3);
      c.strokeStyle = '#d0d0d0'; c.lineWidth = 2; c.strokeRect(-56, -66, 80, 54); wheel(c, -34, -10, 12, rot); wheel(c, 36, -10, 12, rot); } },
  { id: 'taxi', name: '計程車', horn: () => { tone(480, .15, 'square', .1); tone(480, .15, 'square', .1, 0, .2); },
    draw(c, rot) { c.fillStyle = '#ffd21f'; rr(c, -50, -38, 100, 26, 10); c.beginPath(); c.moveTo(-30, -36); c.lineTo(-18, -58); c.lineTo(20, -58); c.lineTo(36, -36); c.fill();
      c.fillStyle = '#bfe8ff'; c.beginPath(); c.moveTo(-24, -38); c.lineTo(-15, -53); c.lineTo(-2, -53); c.lineTo(-2, -38); c.fill(); c.beginPath(); c.moveTo(3, -38); c.lineTo(3, -53); c.lineTo(17, -53); c.lineTo(29, -38); c.fill();
      c.fillStyle = '#222'; for (let i = 0; i < 10; i++) if (i % 2) rr(c, -50 + i * 10, -28, 10, 5, 0);
      c.fillStyle = '#fff'; rr(c, -12, -68, 26, 10, 3); c.fillStyle = '#222'; c.font = 'bold 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAXI', 1, -63);
      wheel(c, -28, -10, 12, rot); wheel(c, 28, -10, 12, rot); } },
  { id: 'garbage', name: '垃圾車', horn: () => { [659, 622, 659, 622, 659, 494, 587, 523, 440].forEach((f, i) => tone(f, .26, 'triangle', .14, 0, i * .22)); }, // 給愛麗絲
    draw(c, rot) { c.fillStyle = '#ffd21f'; rr(c, -62, -70, 74, 58, 8); c.fillStyle = '#2f8f4a'; rr(c, -62, -44, 74, 10, 2); c.fillStyle = '#e0e0e0'; rr(c, -70, -66, 10, 50, 4);
      c.fillStyle = '#2f8f4a'; rr(c, 14, -56, 44, 44, 8); c.fillStyle = '#bfe8ff'; rr(c, 28, -50, 24, 18, 4);
      c.fillStyle = '#fff'; c.font = '18px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♻️', -26, -56);
      wheel(c, -40, -10, 13, rot); wheel(c, 38, -10, 13, rot); } },
  { id: 'mixer', name: '水泥車', horn: () => { tone(200, .5, 'sawtooth', .1); tone(250, .5, 'sawtooth', .08); },
    draw(c, rot) { c.fillStyle = '#7a7f87'; rr(c, -64, -24, 84, 12, 3);
      c.save(); c.translate(-22, -48); c.rotate(-.18); c.fillStyle = '#ff8c1a'; c.beginPath(); c.ellipse(0, 0, 42, 24, 0, 0, 6.283); c.fill();
      c.strokeStyle = '#c96a10'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const k = ((rot * 3 + i * 21) % 84) - 42; c.beginPath(); c.moveTo(k, -22); c.lineTo(k + 10, 22); c.stroke(); } c.restore();
      c.fillStyle = '#2f6fd1'; rr(c, 22, -56, 38, 44, 8); c.fillStyle = '#bfe8ff'; rr(c, 34, -50, 20, 18, 4);
      wheel(c, -48, -10, 12, rot); wheel(c, -20, -10, 12, rot); wheel(c, 40, -10, 12, rot); } },
  { id: 'digger', name: '挖土機', horn: () => { for (let i = 0; i < 3; i++) tone(1000, .2, 'square', .07, 0, i * .35); },
    draw(c, rot, t) { c.fillStyle = '#333'; rr(c, -50, -24, 84, 22, 11); for (let i = 0; i < 5; i++) wheel(c, -40 + i * 16, -13, 7, rot);
      c.fillStyle = '#ffc21a'; rr(c, -46, -48, 70, 24, 6); rr(c, -42, -78, 34, 32, 6); c.fillStyle = '#bfe8ff'; rr(c, -36, -73, 22, 18, 4);
      const a = Math.sin(t * 1.6) * .35; c.save(); c.translate(18, -44); c.rotate(-.7 + a); c.fillStyle = '#e0a800'; rr(c, 0, -6, 50, 12, 5);
      c.translate(48, 0); c.rotate(1.4 - a * 1.5); rr(c, 0, -5, 38, 10, 4); c.translate(38, 0); c.rotate(.3); c.fillStyle = '#555'; c.beginPath(); c.moveTo(-4, -8); c.lineTo(14, -6); c.lineTo(10, 14); c.lineTo(-6, 8); c.fill(); c.restore(); } },
  { id: 'icecream', name: '冰淇淋車', horn: () => { [784, 659, 784, 880, 784, 659, 523].forEach((f, i) => tone(f, .18, 'sine', .16, 0, i * .17)); },
    draw(c, rot) { c.fillStyle = '#ffd6ec'; rr(c, -58, -68, 96, 56, 10); c.fillStyle = '#8fd8ff'; rr(c, 38, -50, 20, 38, 8); c.fillStyle = '#bfe8ff'; rr(c, 42, -46, 12, 14, 3);
      c.fillStyle = '#fff'; rr(c, -48, -58, 56, 22, 5); c.fillStyle = '#ff7ac8'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-50 + i * 18, -68, 9, Math.PI, 0); c.fill(); }
      c.font = '30px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom'; c.fillText('🍦', -10, -70);
      wheel(c, -36, -10, 12, rot); wheel(c, 30, -10, 12, rot); } },
  { id: 'moto', name: '摩托車', horn: () => { tone(620, .12, 'square', .08); tone(620, .12, 'square', .08, 0, .16); },
    draw(c, rot) { wheel(c, -30, -14, 14, rot); wheel(c, 32, -14, 14, rot);
      c.fillStyle = '#3aa0ff'; c.beginPath(); c.moveTo(-34, -26); c.lineTo(10, -26); c.lineTo(26, -44); c.lineTo(34, -44); c.lineTo(24, -20); c.lineTo(-20, -18); c.fill();
      c.fillStyle = '#222'; rr(c, -26, -34, 26, 8, 4); c.strokeStyle = '#555'; c.lineWidth = 4; c.beginPath(); c.moveTo(26, -44); c.lineTo(32, -14); c.moveTo(28, -50); c.lineTo(20, -56); c.stroke();
      c.fillStyle = '#ffe066'; rr(c, 34, -40, 6, 6, 2); } },
];
window.VEHICLES = VEHICLES;
})();
