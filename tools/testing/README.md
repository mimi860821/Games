# 共用自動化測試（tools/testing/）

用 Playwright 在 **iPad 橫向**、**iPhone 直向** 自動打開遊戲並操作：單指、多指、拖曳、長按、觸控取消、旋轉、切背景。過程中會收集 JS 錯誤和載入失敗，留下截圖，最後輸出報告。也可以做 Service Worker 離線測試。

不需要 python 伺服器，也不連外網：`run.js` 會自己在本機開一個靜態伺服器。

## 快速開始

在 repo 根目錄執行：

```bash
node tools/testing/run.js
```
上面這行會測所有遊戲 × iPad 橫向＋iPhone 直向，每款約 10 秒。

```bash
node tools/testing/run.js river snake
```
只測指定的遊戲。

```bash
node tools/testing/run.js --offline
```
另外做離線測試。

```bash
node tools/testing/selftest.js
```
改了 `kidtest.js` 之後，先跑這個確認觸控等工具本身正常。

需要 Playwright 和 Chromium。Claude 的雲端容器已經裝好了；其他電腦請先執行 `npm i -D playwright && npx playwright install chromium`。

### 指定瀏覽器路徑

如果環境裡沒有 Playwright 下載的瀏覽器，可以用環境變數指定 Chromium 的路徑。例如 Codex 雲端環境只有 `/usr/bin/chromium`：

```bash
KIDTEST_CHROMIUM=/usr/bin/chromium node tools/testing/run.js
```

- `run.js` 和 `selftest.js` 都支援，也接受 `CHROMIUM_PATH` 這個名稱。
- 指定的路徑不存在時會直接報錯，結束碼是 2。
- 沒有設定環境變數、Playwright 預設的瀏覽器又找不到時，會自動試 `/usr/bin/chromium` 等常見路徑，並印出改用了哪一個。

### 參數

| 參數 | 說明 |
|---|---|
| `遊戲名…` | 資料夾名稱，可以用空白或逗號分開；不寫就是全部 |
| `--devices ipad,iphone` | 要測的裝置，另外還有 `ipad-portrait`、`iphone-landscape`（定義在 `kidtest.js` 的 `DEVICES`） |
| `--offline` | 加做離線測試，用第一個裝置 |
| `--offline-only` | 只做離線測試 |
| `--smoke` | 就算有遊戲專屬 spec，也只跑基本檢查 |
| `--spec 檔案` | 所有指定的遊戲都改用這個 spec 檔，適合試寫新 spec |
| `--out 資料夾` | 輸出根目錄，預設 `test-output/`（已列入 `.gitignore`，不會被提交）。每次執行都會在裡面開一個新的子資料夾，**不會刪除既有內容** |
| `--keep 10` | 只保留最近幾次的結果，預設 10。只清理本工具建立過的資料夾 |
| `--scale 2` | 截圖解析度，1～3；要給人看的截圖用 2 |
| `--jobs 3` | 同時測幾組，1～16，預設 2 |

參數不合理時（例如 `--jobs bad`、`--jobs 0`、不認識的參數、找不到的遊戲或裝置），會直接報錯，結束碼是 2，不會變成「跑了 0 組卻回報成功」。
| `-v`、`--verbose` | 每一項檢查都印出來 |

### 輸出

```text
test-output/                       輸出根目錄（--out）
├── LATEST-run.txt                 最新一次的子資料夾名稱
└── run-20261224-035551/           每次執行一個子資料夾
    ├── .kidtest-output            標記檔：本工具建立的（清理時只認這個）
    ├── report.md                  給人看的結果表＋失敗明細
    ├── results.json               給程式讀的完整結果（每項檢查、錯誤、警告、截圖路徑）
    └── <遊戲>/<裝置>-<名稱>.png    截圖
```

`selftest.js` 的結果放在 `test-output/selftest-<時間>/`。

**清理規則**：只會刪除輸出根目錄底下、名稱是 `run-*`（或 `selftest-*`）而且裡面有 `.kidtest-output` 標記檔的舊資料夾，最多保留 `--keep` 個。你自己放的檔案、別的資料夾，就算名字也叫 `run-…`，沒有標記檔就不會被動到。

**結束碼**：
- 0：全部通過。
- 1：有任何檢查失敗、有錯誤，或實際跑的組數少於預期。
  - 一組測試結束時如果一項檢查都沒做、也沒有錯誤（空測試），會自動記一筆錯誤「此測試未執行任何檢查」。終端機、`report.md`、`results.json` 都會一致顯示 ❌。`results.json` 每組另有 `ok` 欄位。
- 2：參數錯誤或找不到瀏覽器。

## 會測什麼

### 每款遊戲都會跑的基本檢查（`specs/_smoke.js`）
1. 有 🏠 回首頁按鈕。新遊戲是 `#home`，舊遊戲是 `href="../../"` 的圓按鈕。
2. 頁面上的 `<img>` 都有解碼成功。
3. 如果有「開始」大按鈕，先按掉。接著在畫面各處單指點擊，避開左上角的 🏠。
4. 拖曳、長按 1.2 秒。
5. 雙指同時按住再放開，雙指一起拖。
6. 兩指按著時被系統取消（touchcancel）。
7. 旋轉後再轉回來，切到背景再回來。
8. 一連串操作後頁面還正常，而且整個過程沒有 JS 錯誤或載入失敗。

console.error 只會記成「警告」，不算失敗。

### 離線測試（`--offline`）
1. 打開首頁，等 Service Worker 回報這一版 `FILES` 的內容全部存好，檢查有沒有漏存。
2. `sw.js` 的離線清單要是最新的（`tools/offline/build_sw.py --check`）。檔案改了沒重新產生，新版會因為雜湊對不上而裝不起來。
3. 拔掉網路後重開首頁，逐一打開要測的遊戲，看有沒有缺檔、缺圖。
4. 每款遊戲：如果有開始畫面，先用觸控點中心進入遊戲，再點 🏠，要回得去首頁。開始畫面會擋住 🏠，用的是跟基本檢查同一個 `dismissStart()`。

## 幫遊戲寫專屬檢查（spec）

在 `specs/<遊戲資料夾名>.js` 匯出一個 async 函式，`run.js` 會自動改用它，而不是基本檢查。範例：

- `specs/weather.js`：最短的範例。先跑基本檢查，再點六種天氣按鈕，確認有切換。
- `specs/river.js`：完整範例，小河工程師的 23 項互動檢查，包括雙指蓄水加改道、觸控取消、連續亂按、背景、旋轉。這款遊戲目前在 PR #97，還沒進 main，所以 main 上執行 `run.js river` 會顯示找不到遊戲。

```js
const smoke = require('./_smoke');
module.exports = async t => {
  await smoke(t);                                  // 先跑基本檢查（不想要就拿掉）
  const p = await t.eval(() => __mygame.pos('ball'));  // 遊戲的測試鉤子
  await t.drag(p, { x: p.x + 200, y: p.y });
  t.check(await t.eval(() => __mygame.st.score) === 1, '拖球進洞會得分');
  await t.shot('進洞');
  t.noErrors();
};
```

### `t` 可以用的東西（`kidtest.js` 的 `class T`）

| 類別 | 方法 | 說明 |
|---|---|---|
| 頁面 | `t.goto(相對路徑, 等待ms)`、`t.wait(ms)`、`t.eval(fn, 參數)` | `t.page`、`t.context` 是原本的 Playwright 物件 |
| 尺寸 | `t.size`、`t.center` | 目前畫面大小、中心點 |
| 單指 | `t.tap(x, y)` 或 `t.tap({x,y})` | 點一下 |
| | `t.longPress(x, y, ms)` | 長按 |
| | `t.drag(起點, 終點, {ms, steps, hold})` | 拖曳；`hold` 是按住多久才開始拖 |
| 多指 | `const f = await t.down(x, y)` → `f.move(x, y, {steps, ms})`、`f.up()` | 每隻手指各自控制，可以一指按著、另一指去點 |
| | `t.multiTouch([點…], {hold, moveBy})` | 幾隻手指同時按、一起移動、一起放開 |
| 取消 | `t.cancelAll()` | 系統取消所有觸控（例如來電、下拉控制中心） |
| 開始畫面 | `t.dismissStart()` | 有 `#start` 開始畫面就用觸控點它的中心，回傳有沒有點到。離線測試也用同一個 |
| | `t.tapHome()` | 用觸控點 🏠，回傳 `{ok}` 表示有沒有回到首頁 |
| 環境 | `t.rotate()` | 寬高互換，並觸發 resize 和 orientationchange |
| | `t.background(ms)` | 模擬切到背景再回來：visibilitychange、blur、pagehide 之後，再 focus、pageshow |
| 檢查 | `t.check(條件, 說明, 細節)` | 記一筆 PASS 或 FAIL |
| | `t.noErrors()` | 到目前為止沒有 JS 錯誤或載入失敗 |
| | `t.imagesOk()`、`t.homeButton()` | |
| 截圖 | `t.shot(名稱)` | 存成 `<遊戲>/<裝置>-<名稱>.png` |

觸控是用 Chrome DevTools Protocol 送真的多點觸控事件，遊戲會同時收到 `touch*` 和 `pointer*` 事件（`pointerType` 是 `touch`），跟 iPad 上一樣。

### 寫 spec 的小提醒
- **遊戲狀態用測試鉤子讀。** 例如 `window.__river`、`__weather`、`__tilt`。canvas 遊戲的圖片不在 `<img>` 裡，圖有沒有載入也要問鉤子。
- **會動的東西先確認位置再點。** 例如小鴨游過水車前面時，點到的是小鴨，可以參考 `specs/river.js` 的寫法。
- **有脈動動畫的按鈕。** 用 `t.tap(座標)` 就不會被動畫影響；直接用 Playwright 的 `click` 要加 `{force:true}`。
- **遊戲程式包在 IIFE 裡、沒有鉤子時。** 可以用 `t.page.route` 改寫 HTML 把內部函式暴露出來，或請 Claude 在遊戲裡加 `window.__遊戲名` 鉤子。

## 擴充

- **加裝置**：在 `kidtest.js` 的 `DEVICES` 加一行。
- **加所有遊戲共用的情境**：例如「幼兒亂玩壓力測試」，可以新增 `specs/_monkey.js`，在 `run.js` 加一個參數來選用。`T` 提供的觸控工具已經足夠模擬亂按、多指亂拖、狂按同一點。
- **加新的檢查工具**：在 `class T` 加方法，記得同步更新本頁的表格，並在 `selftest.js` 加一項自我檢查。

## 已知限制

- 這是 Chromium 模擬的 iPad 和 iPhone，不是 Safari：
  - 不會出現 Safari 特有的問題，例如音訊解鎖、100vh、橡皮筋捲動。
  - 陀螺儀、麥克風這些實機才有的功能要另外處理，例如歪歪滾球用 `__tilt.setTilt`，吹蠟燭用 Chromium 的假麥克風參數。
- **「切到背景」是模擬事件**，不是真的暫停頁面，計時器會照跑。
- **離線測試會等 Service Worker 存好全部檔案**，大約需要 10 到 60 秒。
- **截圖預設 1 倍**，給自己看夠用；給人看的截圖用 `--scale 2`。
