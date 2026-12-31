# 專案說明（給 Claude 的快速上手筆記）

每完成一項工作，請依[交接規則](docs/WORKFLOW.md#每次完成都提供轉交提示詞)，在回覆末尾主動附上可直接轉貼給下一位的提示詞。

開始前先讀 [V2 開發流程](docs/WORKFLOW.md)、[目前進度](docs/STATUS.md) 與該任務的企劃。完成後記錄測試、未完成事項與接手者。下方舊待辦只供參考。

給一位 2 歲多、很愛車子的小朋友玩的**無廣告**網頁小遊戲合集。
- 網站：https://mimi860821.github.io/Games/ （GitHub Pages，main 分支直接上線）
- 主要裝置：**iPad 橫向**，其次 iPhone；加到主畫面當 App 用（PWA，可離線）
- 目前 69 個遊戲，清單和玩法在 `README.md`，首頁卡片在 `index.html`

## 使用者偏好（一定要遵守）
- **一律用繁體中文回覆**（使用者看不懂英文）；遊戲文字、語音也都是台灣用語
- 一般小修在既有授權內自行處理。新遊戲必須 R4 通過且主人明確同意後才可合併。使用者要求暫緩時不得合併。
- 不要廣告、不要任何外部連線（不用 CDN、字型、統計），全部檔案放 repo 裡
- 語音用 BreezyVoice 台灣腔預錄（見 `tools/voice/README.md`），沒錄到的才用內建 TTS
- 注意 GitHub 容量（repo 1 GB 上限、Pages 網站 1 GB）：**接近 500 MB 就要提醒**。目前約 25 MB
- 回報時說清楚做了什麼、怎麼測的、還有什麼沒做

## 架構
- 每個遊戲是一個資料夾 `games/<name>/index.html`（單一檔案，HTML+CSS+JS 都在裡面），可以有 `img/`
- 共用：
  - `common/kid.js`：全域 `Kid`（`audio tone noise pluck bingo buzz cheer vib say fx burst party rand pick shuffle store`），也處理防止 iPad 雙擊縮放、拖動整頁
  - `common/kid.css`：共用樣式（`.round` 圓按鈕、`.emoji` 等）
  - `common/voice.js` + `common/voice/list.js` + `common/voice/*.mp3`：預錄配音，`Kid.say(字串)` 會自動找
  - `common/vehicles.js`：舊的程式畫車子（fire、carwash、road、construction、buzz 還在用）
- 共用圖庫 `games/town/img/`（約 150 張：動物、車子、食物…），其他遊戲用 `../town/img/xxx.png` 引用
- 只有 Claude 更新 `sw.js`。離線清單（每個檔案的內容雜湊）由 `python3 tools/offline/build_sw.py` 自動產生，加圖、加遊戲、改程式後跑一次即可，不用手動改版本號（見 `tools/offline/README.md`）。最終驗收前同步 main 再跑一次，測試快取升級和離線重開。純文件變更不需要重新產生。
- 首頁 🔄 按鈕可以強制更新快取（使用者看到舊版時請他按）

## 新增遊戲的清單
1. `games/<name>/index.html`（參考現有遊戲的開頭：viewport、kid.css、kid.js、🏠 回首頁按鈕）
2. `index.html` 加卡片
3. 跑 `python3 tools/offline/build_sw.py` 更新 sw.js 離線清單（遊戲和圖片會自動收錄）
4. `README.md` 表格加一列
5. 台詞錄音（可以之後補）

## 圖片規格（請 Gemini 畫）
- 512×512 透明 PNG、繪本風、粗深咖啡色外框、扁平上色、可愛
- 東西置中、**底部貼齊**畫布下緣；有方向的（動物、車）**一律朝右**
- 程式裡常用 bbox 裁切來 drawImage（每張圖留白不同）

### Gemini 合作流程
- 新遊戲讀 `docs/plans/<game>/ART.md` 和 [美術規範](docs/ART-STYLE.md)。Codex 寫初稿，Claude 補錨點、尺寸和原型截圖，舊批次清單保留。
- Gemini 只推 `gemini/<game>-art` 素材分支，附情境和 64 px 預覽。Claude 核對提交、只取指定圖檔，整合到同一個遊戲 PR。
- 已完成到 art7（`docs/gemini-art6.md`、`gemini-art7.md` 可當範本）；art9 恐龍已收 9 種（Gemini 放在 `gemini/art8` 分支），只剩牛角龍 torosaurus（`games/dino/` 的 `WAITING`）；隧道山 `games/tunnel/img/tunnel.png`（art8）還沒畫；art10（港口大吊車＋小蛇）、art11（歪歪滾球＋天氣魔法師＋骨牌連鎖）已收圖並接進遊戲；小河工程師的圖在 `gemini/river-art`（三方協作流程，見 PR #96 的 docs/），下一批是 **art12**

## 測試方式
- **共用測試框架 `tools/testing/`**（見其 README）：`node tools/testing/run.js [遊戲…] [--offline]` 會自己開伺服器、跑 iPad 橫向＋iPhone 直向的基本操作與錯誤收集，輸出 `test-output/report.md`＋截圖；遊戲專屬檢查寫在 `tools/testing/specs/<遊戲>.js`（範例 weather、river）
- **素材索引**：加圖/換圖後跑 `python3 tools/assets/catalog.py` 更新 `docs/ASSET-CATALOG.md` 和 `docs/assets/*.jpg` 縮圖總覽；找可重用的圖先看這裡
- 本機：`python3 -m http.server 8765`（在 repo 根目錄），Playwright（容器已裝好，`require('playwright')`）
- 裝置：`devices['iPad (gen 7) landscape']` 和 `devices['iPhone 13']`，收集 `pageerror` 和 4xx 回應
- 截圖自己看用 `deviceScaleFactor: 1`
- 很多遊戲有 `window.__xxx` 測試鉤子（例如 `__town`、`__blow`）；遊戲程式包在 IIFE 裡，要拿內部函式可以用 `page.route` 改寫 HTML 暴露
- 有脈動動畫的按鈕要 `click({force:true})`
- 麥克風可用 Chromium `--use-fake-device-for-media-stream --use-file-for-fake-audio-capture=xxx.wav` 測

## Git / PR 流程
- 開發分支依 session 指示；commit 和 PR 用中文寫
- R1 先做原型、截圖和配音，R3 維護唯一的遊戲 PR。合併前依 V2 確認審查、驗收版本及發布授權，再 squash merge。
- 同步 main 時逐項處理衝突，保留雙方更新。若快取或資源改動，重新測試。發布後核對 Pages。
- 容量：`gh api repos/mimi860821/games --jq .size`（KB）、`du -sh --exclude=.git .`

## 目前狀態與待辦（2026-12）
- 最近完成：擠牛奶／紅綠燈／嘟嘟車（26 種車）／恐龍樂園（27 種）換成 Gemini 圖；吹蠟燭麥克風調靈敏；動物小鎮修煮東西閃爍、果實摘了馬上補
- 🚇 隧道猜猜看（`games/tunnel/`）已上線；隧道山目前是暫代的 `img/tunnel.svg`，Gemini 畫好 `tunnel.png` 後把程式裡的 src 換掉、sw.js 改列 png
- 2026-12 上線：🧲 神奇磁鐵、🎨 顏色實驗室、🏖️ 沙灘玩沙、🏡 動物小屋（含坐姿／睡姿圖）、💧 小河工程師擴充（挖河築壩、繞道通船、依河寬分水、青蛙蝸牛蝴蝶、小船漂木鴨媽媽）；首頁九款換繪本封面（`icons/covers/home/*.jpg`），sw.js 改增量更新
- 🏗️ 港口大吊車（`games/port/`）、🐍 小蛇吃水果（`games/snake/`，簡單版貪吃蛇）已上線，已換成 Gemini 圖（art10）
- 其他還沒做的新遊戲點子：
  1. 🚀 火箭上太空：加燃料、倒數發射、太空探險（要畫圖）
  2. 🚜 拖吊車救援：把卡在泥巴的車拉出來
  3. 🍦 冰淇淋車：照動物要的口味疊冰淇淋
  4. ☔ 下雨天踩水窪
- 還在用程式畫的：fire、carwash、road、construction、buzz 的車子；嘟嘟車路上的紅綠燈
- 穿衣服（`games/dress/`）還在等新繪圖
