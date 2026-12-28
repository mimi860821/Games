// 跨遊戲共用的 Playwright 測試工具。
// 用法見 tools/testing/README.md；跑法：node tools/testing/run.js
//
// 這個檔案只提供「工具」：伺服器、裝置、觸控、錯誤收集、旋轉、背景切換、離線、截圖、結果記錄。
// 每款遊戲要檢查什麼，寫在 tools/testing/specs/<遊戲>.js。
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..', '..');
// 回首頁按鈕：新遊戲用 #home，舊遊戲是 href="../../" 的圓按鈕
const HOME = '#home, a[href="../../"]';
// 開始畫面：不少遊戲一開始有蓋住整頁的「開始」大按鈕（為了解鎖音訊），它會擋住 🏠
const START = ['#start button', '#start'];

// ───────── 瀏覽器 ─────────
// 預設用 Playwright 自己的 Chromium。沒有的話（例如 Codex 雲端只有 /usr/bin/chromium）可以用環境變數指定：
//   KIDTEST_CHROMIUM=/usr/bin/chromium node tools/testing/run.js
// 也接受 CHROMIUM_PATH。沒設定、預設的又找不到時，會自動試幾個常見路徑。
const CHROMIUM_FALLBACKS = ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/opt/pw-browsers/chromium/chrome-linux/chrome'];
async function launchBrowser(opts = {}) {
  const env = process.env.KIDTEST_CHROMIUM || process.env.CHROMIUM_PATH;
  if (env) {
    if (!fs.existsSync(env)) throw new Error(`KIDTEST_CHROMIUM 指定的瀏覽器不存在：${env}`);
    return chromium.launch({ ...opts, executablePath: env });
  }
  try { return await chromium.launch(opts); }
  catch (e) {
    if (!/Executable doesn't exist|executable doesn't exist|browserType\.launch/i.test(e.message)) throw e;
    for (const f of CHROMIUM_FALLBACKS) if (fs.existsSync(f)) { console.warn(`（Playwright 預設的 Chromium 不在，改用 ${f}；可用 KIDTEST_CHROMIUM 指定）`); return chromium.launch({ ...opts, executablePath: f }); }
    throw new Error('找不到 Chromium。請安裝 Playwright 的瀏覽器（npx playwright install chromium），或用環境變數 KIDTEST_CHROMIUM 指定瀏覽器路徑。\n原始錯誤：' + e.message.split('\n')[0]);
  }
}

// ───────── 輸出資料夾 ─────────
// 每次執行在輸出根目錄底下開一個新的子資料夾 run-<時間>，絕不刪除使用者的既有目錄。
// 清理時只動「本工具建立過、裡面有標記檔」的舊 run-* 資料夾，最多保留 keep 個。
const MARK = '.kidtest-output';
const EMPTY = '此測試未執行任何檢查';
function makeRunDir(root, prefix = 'run', keep = 10) {
  fs.mkdirSync(root, { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
  let dir = path.join(root, `${prefix}-${stamp}`), i = 1;
  while (fs.existsSync(dir)) dir = path.join(root, `${prefix}-${stamp}-${++i}`);
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, MARK), `由 tools/testing 於 ${new Date().toISOString()} 建立。這個資料夾可以整個刪掉。\n`);
  // 只清理自己建立的舊資料夾
  const mine = fs.readdirSync(root, { withFileTypes: true })
    .filter(d => d.isDirectory() && d.name.startsWith(prefix + '-') && path.join(root, d.name) !== dir && fs.existsSync(path.join(root, d.name, MARK)))
    .map(d => d.name).sort();
  for (const n of mine.slice(0, Math.max(0, mine.length - (keep - 1)))) fs.rmSync(path.join(root, n), { recursive: true, force: true });
  // 方便找最新一次的結果
  fs.writeFileSync(path.join(root, `LATEST-${prefix}.txt`), path.basename(dir) + '\n');
  return dir;
}

// 有開始畫面就用觸控點它的中心進入遊戲（比 click 可靠：按鈕有脈動動畫，也不會被判定成被遮住）
async function dismissStart(page, wait = 400) {
  for (const sel of START) {
    const el = await page.$(sel);
    if (!el || !(await el.isVisible().catch(() => false))) continue;
    const b = await el.boundingBox(); if (!b) continue;
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(wait);
    return true;
  }
  return false;
}
// 用觸控點 🏠，回傳是否回到首頁
async function tapHome(page, base, wait = 700) {
  const h = await page.$(HOME); const b = h && await h.boundingBox();
  if (!b) return { ok: false, why: '找不到 🏠' };
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(wait);
  const at = new URL(page.url()).pathname;
  return { ok: at === new URL(base).pathname, why: at };
}

// ───────── 裝置 ─────────
// 主要裝置是 iPad 橫向，其次 iPhone 直向。要加別的裝置就在這裡加一行。
const DEVICES = {
  ipad: { label: 'iPad 橫向', ...devices['iPad (gen 7) landscape'] },
  iphone: { label: 'iPhone 直向', ...devices['iPhone 13'] },
  'ipad-portrait': { label: 'iPad 直向', ...devices['iPad (gen 7)'] },
  'iphone-landscape': { label: 'iPhone 橫向', ...devices['iPhone 13 landscape'] },
};

// ───────── 靜態伺服器（不用 python，也不連外） ─────────
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.gif': 'image/gif', '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
};
function startServer(port = 0, root = ROOT) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(root, p);
    if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
    try { if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); } catch (e) { /* 下面處理 404 */ }
    fs.readFile(f, (err, buf) => {
      if (err) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(buf);
    });
  });
  return new Promise(ok => srv.listen(port, '127.0.0.1', () => ok({ srv, base: `http://localhost:${srv.address().port}/`, close: () => new Promise(r => srv.close(r)) })));
}

// ───────── 遊戲清單 ─────────
function listGames() {
  return fs.readdirSync(path.join(ROOT, 'games'), { withFileTypes: true })
    .filter(d => d.isDirectory() && fs.existsSync(path.join(ROOT, 'games', d.name, 'index.html')))
    .map(d => d.name).sort();
}

// sw.js 的版本與 FILES 清單（離線測試用）。FILES 由 tools/offline/build_sw.py 產生：{ 路徑: [雜湊, 大小] }
function readSW() {
  const s = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const version = (s.match(/const VERSION\s*=\s*'([^']+)'/) || [])[1];
  const block = (s.match(/const FILES\s*=\s*\{([\s\S]*?)\};/) || [])[1] || '';
  const entries = [...block.matchAll(/'([^']+)':\s*\['([0-9a-f]+)',\s*(\d+)\]/g)].map(m => ({ path: m[1], hash: m[2], size: +m[3] }));
  return { version, cache: version, files: entries.map(e => e.path), entries, unique: new Set(entries.map(e => e.hash)).size };
}

// ───────── 結果記錄 ─────────
class Recorder {
  constructor(out) { this.out = out; this.runs = []; fs.mkdirSync(out, { recursive: true }); }
  begin(game, device) { const r = { game, device, checks: [], errors: [], warnings: [], shots: [], ms: Date.now() }; this.runs.push(r); return r; }
  // 結束一組。一項檢查都沒跑、也沒有錯誤的「空測試」一律算失敗（終端機、report.md、results.json 都一致）
  end(r) {
    if (r.done) return; r.done = true;
    r.ms = Date.now() - r.ms;
    if (!r.checks.length && !r.errors.length) r.errors.push(EMPTY);
  }
  get failed() { return this.runs.filter(r => r.checks.some(c => !c.ok) || r.errors.length); }
  write() {
    fs.writeFileSync(path.join(this.out, 'results.json'), JSON.stringify(this.runs.map(({ done, ...r }) => ({ ...r, ok: !r.checks.some(c => !c.ok) && !r.errors.length })), null, 1));
    const L = ['# 自動化測試結果', '', `時間：${new Date().toISOString()}　共 ${this.runs.length} 組（遊戲×裝置），失敗 ${this.failed.length} 組`, '',
      '| 遊戲 | 裝置 | 結果 | 檢查 | 錯誤 | 秒 |', '|---|---|---|---|---|---|'];
    for (const r of this.runs) {
      const bad = r.checks.filter(c => !c.ok).length;
      L.push(`| ${r.game} | ${DEVICES[r.device] ? DEVICES[r.device].label : r.device} | ${bad || r.errors.length ? '❌' : '✅'} | ${r.checks.length - bad}/${r.checks.length} | ${r.errors.length} | ${(r.ms / 1000).toFixed(1)} |`);
    }
    for (const r of this.runs) {
      const bad = r.checks.filter(c => !c.ok); if (!bad.length && !r.errors.length && !r.warnings.length) continue;
      L.push('', `## ${r.game}／${r.device}`);
      bad.forEach(c => L.push(`- ❌ ${c.msg}${c.detail ? '：' + c.detail : ''}`));
      r.errors.forEach(e => L.push(`- 🛑 ${e}`));
      r.warnings.forEach(e => L.push(`- ⚠️ ${e}`));
    }
    L.push('', '截圖在同一個資料夾的 `<遊戲>/` 底下。');
    fs.writeFileSync(path.join(this.out, 'report.md'), L.join('\n') + '\n');
  }
}

// ───────── 測試情境 t：每個「遊戲×裝置」一個 ─────────
// spec 只會用到 t，不用直接碰 Playwright（需要時 t.page、t.context 也拿得到）。
class T {
  constructor({ browser, base, game, device, rec, out, verbose, scale }) {
    Object.assign(this, { browser, base, game, device, rec, out, verbose, scale: scale || 1 });
    this.r = rec.begin(game, device);
    this.fingers = new Map();   // id → {x,y}，目前按著的手指
    this.nextId = 1;
  }
  async open(url) {
    const dev = DEVICES[this.device];
    if (!dev) throw new Error('不認識的裝置 ' + this.device);
    const { label, ...opt } = dev;
    this.context = await this.browser.newContext({ ...opt, deviceScaleFactor: this.scale, serviceWorkers: 'block' });
    this.page = await this.context.newPage();
    this._watch(this.page);
    this.cdp = await this.context.newCDPSession(this.page);
    await this.goto(url || `games/${this.game}/`);
  }
  _watch(p) {
    p.on('pageerror', e => this.r.errors.push('JS 錯誤：' + e.message));
    p.on('response', res => { if (res.status() >= 400) this.r.errors.push(`載入失敗 ${res.status()}：${this._rel(res.url())}`); });
    p.on('requestfailed', q => { const f = q.failure(); if (f && /ERR_ABORTED/.test(f.errorText) && /\.mp3/.test(q.url())) return; this.r.errors.push(`請求失敗 ${f ? f.errorText : ''}：${this._rel(q.url())}`); });
    p.on('console', m => { if (m.type() === 'error') this.r.warnings.push('console.error：' + m.text().slice(0, 200)); });
  }
  _rel(u) { return u.startsWith(this.base) ? u.slice(this.base.length) : u; }
  async goto(rel, wait = 800) { await this.page.goto(this.base + rel.replace(/^\//, '')); await this.wait(wait); }
  wait(ms) { return this.page.waitForTimeout(ms); }
  eval(fn, arg) { return this.page.evaluate(fn, arg); }
  get size() { return this.page.viewportSize(); }
  get center() { const s = this.size; return { x: s.width / 2, y: s.height / 2 }; }
  log(...a) { if (this.verbose) console.log(`  [${this.game}/${this.device}]`, ...a); }

  // ── 檢查與截圖 ──
  check(ok, msg, detail) {
    this.r.checks.push({ ok: !!ok, msg, detail: detail === undefined ? '' : String(detail) });
    this.log((ok ? 'PASS ' : 'FAIL ') + msg + (detail !== undefined ? '  ' + detail : ''));
    return !!ok;
  }
  noErrors(msg = '沒有 JS 錯誤或載入失敗') { return this.check(this.r.errors.length === 0, msg, this.r.errors.slice(0, 3).join(' ｜ ')); }
  async shot(name) {
    const dir = path.join(this.out, this.game); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `${this.device}-${name}.png`);
    await this.page.screenshot({ path: f });
    this.r.shots.push(path.relative(this.out, f));
    return f;
  }

  // ── 觸控（CDP 真的多指觸控事件，會觸發 touch* 和 pointer*） ──
  // 注意：touchEnd 要列「放開的那幾隻手指」，touchStart / touchMove 列「全部按著的手指」，touchCancel 不列（全部取消）。
  _pts(list) { return list.map(([id, p]) => ({ x: p.x, y: p.y, id, radiusX: 8, radiusY: 8, force: 1 })); }
  async _send(type, pts) { await this.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts }); }
  // 按下一隻手指，回傳可以 move / up / cancel 的物件
  async down(x, y) {
    if (typeof x === 'object') ({ x, y } = x);
    const id = this.nextId++;
    this.fingers.set(id, { x, y });
    await this._send('touchStart', this._pts([...this.fingers]));
    const t = this;
    return {
      id,
      get pos() { return t.fingers.get(id); },
      async move(x2, y2, { steps = 8, ms = 120 } = {}) {
        if (typeof x2 === 'object') ({ x: x2, y: y2 } = x2);
        const a = t.fingers.get(id); if (!a) return;
        const x0 = a.x, y0 = a.y;
        for (let i = 1; i <= steps; i++) {
          t.fingers.set(id, { x: x0 + (x2 - x0) * i / steps, y: y0 + (y2 - y0) * i / steps });
          await t._send('touchMove', t._pts([...t.fingers]));
          if (ms) await t.wait(ms / steps);
        }
      },
      async up() { const a = t.fingers.get(id); if (!a) return; t.fingers.delete(id); await t._send('touchEnd', t._pts([[id, a]])); },
      // CDP 的 touchCancel 只能「全部取消」（跟真的 iOS 一樣，系統打斷時所有手指一起取消）
      async cancel() { await t.cancelAll(); },
    };
  }
  // 點一下；也可以傳 {x,y}：t.tap(p) 或 t.tap(p, null, 毫秒)
  async tap(x, y, ms = 60) { const f = await this.down(x, y); await this.wait(ms); await f.up(); }
  // 有開始畫面就點掉（共用：smoke、離線測試都用這個）
  dismissStart(wait) { return dismissStart(this.page, wait); }
  tapHome() { return tapHome(this.page, this.base); }
  async longPress(x, y, ms = 1500) { const f = await this.down(x, y); await this.wait(ms); await f.up(); }
  async drag(from, to, { ms = 400, steps = 12, hold = 0 } = {}) { const f = await this.down(from); if (hold) await this.wait(hold); await f.move(to, { steps, ms }); await f.up(); }
  // 幾隻手指同時按下、（選擇性）一起移動、再一起放開
  async multiTouch(points, { hold = 300, moveBy = null, steps = 8 } = {}) {
    const fs_ = [];
    for (const p of points) fs_.push(await this.down(p));
    if (moveBy) for (let i = 1; i <= steps; i++) {
      fs_.forEach((f, k) => this.fingers.set(f.id, { x: points[k].x + moveBy.x * i / steps, y: points[k].y + moveBy.y * i / steps }));
      await this._send('touchMove', this._pts([...this.fingers])); await this.wait(hold / steps);
    } else await this.wait(hold);
    for (const f of fs_) await f.up();
  }
  // 系統把觸控取消（例如來電、控制中心下拉）
  async cancelAll() {
    const n = this.fingers.size; this.fingers.clear();
    if (n) await this._send('touchCancel', []);
  }

  // ── 環境變化 ──
  async rotate(wait = 600) {
    const s = this.size;
    await this.page.setViewportSize({ width: s.height, height: s.width });
    await this.eval(() => { try { window.dispatchEvent(new Event('orientationchange')); } catch (e) {} });
    await this.wait(wait);
  }
  // 切到背景再回來（模擬按 Home 鍵、切 App）
  async background(ms = 800) {
    await this.eval(() => {
      Object.defineProperty(document, 'hidden', { value: true, configurable: true });
      Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event('blur')); window.dispatchEvent(new Event('pagehide'));
    });
    await this.wait(ms);
    await this.eval(() => {
      Object.defineProperty(document, 'hidden', { value: false, configurable: true });
      Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event('focus')); window.dispatchEvent(new Event('pageshow'));
    });
    await this.wait(200);
  }
  // 頁面上所有 <img> 都有解出來（canvas 用的 new Image() 不在這裡，請在 spec 用遊戲自己的鉤子查）
  async imagesOk() {
    const bad = await this.eval(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')));
    return this.check(bad.length === 0, '頁面圖片都解碼成功', bad.join(', '));
  }
  // 首頁按鈕在不在、可不可以按
  async homeButton() {
    const h = await this.page.$(HOME);
    const box = h && await h.boundingBox();
    return this.check(!!box && box.width >= 40, '有 🏠 回首頁按鈕且夠大', box ? `${Math.round(box.width)}px` : '找不到 #home');
  }
  async close() { this.rec.end(this.r); if (this.context) await this.context.close(); }
}

// ───────── 離線（Service Worker）測試 ─────────
// 打開首頁 → 等 sw.js 把 FILES 全部存好 → 拔網路 → 重開首頁 → 逐一打開指定遊戲，看有沒有缺檔。
async function offlineTest({ browser, base, rec, out, games, device = 'ipad', verbose, timeout = 120000 }) {
  const r = rec.begin('（離線）', device);
  const { label, ...opt } = DEVICES[device];
  const context = await browser.newContext({ ...opt, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const check = (ok, msg, detail = '') => { r.checks.push({ ok: !!ok, msg, detail: String(detail) }); if (verbose) console.log('  [離線]', ok ? 'PASS' : 'FAIL', msg, detail); };
  let offline = false;
  page.on('pageerror', e => r.errors.push(`JS 錯誤（${offline ? '離線' : '連線'}）：${e.message}`));
  page.on('requestfailed', q => { if (offline) r.errors.push('離線時缺檔：' + q.url().replace(base, '')); });
  const sw = readSW();
  try {
    await page.goto(base);
    // 等新版 Service Worker 接手，且回報這一版的檔案全部存好
    const got = await page.evaluate(async ({ version, timeout }) => {
      const reg = await navigator.serviceWorker.ready; const t0 = Date.now(); let last = null;
      const ask = w => new Promise(ok => { const t = setTimeout(() => ok(null), 2000);
        navigator.serviceWorker.addEventListener('message', function on(e) { if (e.data && e.data.type === 'status') { clearTimeout(t); navigator.serviceWorker.removeEventListener('message', on); ok(e.data); } });
        w.postMessage('status'); });
      while (Date.now() - t0 < timeout) {
        const w = reg.active; last = w && !reg.installing ? await ask(w) : last;
        if (last && last.version === version && !last.syncing && last.have >= last.total) return last;
        await new Promise(r => setTimeout(r, 500));
      }
      return { ...(last || {}), timeout: true };
    }, { version: sw.version, timeout });
    check(!got.timeout && got.version === sw.version && got.have === sw.unique, `Service Worker ${sw.version} 存好全部 ${sw.unique} 份檔案（${sw.files.length} 個路徑）`, got.timeout ? `逾時：${got.have}/${got.total}，版本 ${got.version}` : `${got.have} 份`);
    // 離線清單要是最新的（檔案改了沒重新產生，新版會因雜湊對不上而裝不起來）
    let fresh = true, why = '';
    try { require('child_process').execFileSync('python3', [path.join(ROOT, 'tools/offline/build_sw.py'), '--check'], { cwd: ROOT, stdio: 'pipe' }); } catch (e) { fresh = false; why = String(e.stdout || e.message).trim(); }
    check(fresh, 'sw.js 離線清單是最新的（tools/offline/build_sw.py --check）', why);
    await page.reload(); await page.waitForTimeout(500);
    await context.setOffline(true); offline = true;
    await page.reload(); await page.waitForTimeout(500);
    check(await page.$('a[href^="games/"]') !== null, '離線打開首頁有遊戲卡片');
    for (const g of games) {
      const n0 = r.errors.length;
      let ok = true;
      try { await page.goto(base + `games/${g}/`); await page.waitForTimeout(900); } catch (e) { ok = false; r.errors.push(`離線打不開 ${g}：${e.message.split('\n')[0]}`); }
      const imgs = ok ? await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length) : -1;
      check(ok && imgs === 0 && r.errors.length === n0, `離線打開 ${g}`, ok ? (imgs ? `${imgs} 張圖沒載到` : '') : '打不開');
      if (!ok) continue;
      // 先進入遊戲（開始畫面會擋住 🏠），再按 🏠 回首頁
      await dismissStart(page);
      const n1 = r.errors.length;
      const home = await tapHome(page, base);
      check(home.ok && r.errors.length === n1, `離線時 ${g} 按 🏠 回得去首頁`, home.ok ? '' : home.why);
      if (!home.ok) await page.goto(base).catch(() => {});
    }
  } catch (e) { r.errors.push('離線測試中斷：' + e.message.split('\n')[0]); }
  rec.end(r);
  await context.close();
}

module.exports = { ROOT, HOME, START, MARK, EMPTY, DEVICES, launchBrowser, makeRunDir, dismissStart, tapHome, startServer, listGames, readSW, Recorder, T, offlineTest, chromium };
