// 增量更新實測：模擬手機網路（每個請求延遲 LAT 毫秒、總頻寬 BW），可切換網站版本與斷網
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const S = require('path').resolve(process.env.SITES || 'test-output/offline-bench/sites') + '/';
const LAT = +(process.env.LAT || 150), BW = +(process.env.BW || 3e6);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.json': 'application/json' };
let site = 'new', offline = false, log = [], nextFree = 0;
const etags = new Map();
const srv = http.createServer((req, res) => {
  if (req.url.startsWith('/__ctl')) { const q = new URL(req.url, 'http://x').searchParams; if (q.has('site')) site = q.get('site'); if (q.has('offline')) offline = q.get('offline') === '1'; const out = JSON.stringify(log); if (q.has('reset')) log = []; res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(out); }
  if (offline) return req.socket.destroy();
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.join(S, site, p);
  try { if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); } catch (e) {}
  fs.readFile(f, (err, buf) => {
    const now = Date.now();
    if (err) { log.push({ u: req.url, s: 404, b: 0 }); setTimeout(() => { res.writeHead(404); res.end(); }, LAT); return; }
    const et = '"' + crypto.createHash('md5').update(buf).digest('hex') + '"';
    if (req.headers['if-none-match'] === et) { log.push({ u: req.url, s: 304, b: 0 }); setTimeout(() => { if (offline) return req.socket.destroy(); res.writeHead(304, { ETag: et }); res.end(); }, LAT); return; }
    nextFree = Math.max(now, nextFree) + buf.length / BW * 1000;
    const at = Math.max(now + LAT, nextFree);
    log.push({ u: req.url, s: 200, b: buf.length });
    setTimeout(() => { if (offline) return req.socket.destroy(); res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', ETag: et, 'Cache-Control': 'max-age=600' }); res.end(buf); }, at - now);
  });
});
// 用法：SERVE=8790 node tools/offline/bench/server.js
// 控制：/__ctl?site=new|old|img|game|big&offline=0|1&reset=1（回傳並清空請求紀錄）
srv.listen(+(process.env.SERVE || 8790), () => console.log('實測伺服器 http://localhost:' + srv.address().port + '/，延遲', LAT, 'ms，頻寬', BW / 1e6, 'MB/s'));
