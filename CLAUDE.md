# 專案說明（給 Claude 的快速上手筆記）

給一位 2 歲多、很愛車子的小朋友玩的**無廣告**網頁小遊戲合集。
- 網站：https://mimi860821.github.io/Games/ （GitHub Pages，main 分支直接上線）
- 主要裝置：**iPad 橫向**，其次 iPhone；加到主畫面當 App 用（PWA，可離線）
- 目前 63 個遊戲，清單和玩法在 `README.md`，首頁卡片在 `index.html`

## 使用者偏好（一定要遵守）
- **一律用繁體中文回覆**（使用者看不懂英文）；遊戲文字、語音也都是台灣用語
- 自己開 PR、自己 squash merge 到 main，**不用先問**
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
- `sw.js`：離線快取。**FILES 要逐一列出每個檔案（含每張 png、mp3）**，少列會離線缺圖；列了不存在的檔案會讓整個快取安裝失敗。**每次改任何檔案都要把 `CACHE = 'games-vNN'` 加一**（目前 v91）
- 首頁 🔄 按鈕可以強制更新快取（使用者看到舊版時請他按）

## 新增遊戲的清單
1. `games/<name>/index.html`（參考現有遊戲的開頭：viewport、kid.css、kid.js、🏠 回首頁按鈕）
2. `index.html` 加卡片
3. `sw.js` 的 FILES 加 `./games/<name>/` 和所有圖片，CACHE +1
4. `README.md` 表格加一列
5. 台詞錄音（可以之後補）

## 圖片規格（請 Gemini 畫）
- 512×512 透明 PNG、繪本風、粗深咖啡色外框、扁平上色、可愛
- 東西置中、**底部貼齊**畫布下緣；有方向的（動物、車）**一律朝右**
- 程式裡常用 bbox 裁切來 drawImage（每張圖留白不同）

### Gemini 合作流程
- Gemini **讀不到 Claude 的暫存資料夾**。繪圖清單要寫成 `docs/gemini-artN.md` 推到 main，**同時把清單貼在對話裡**
- Gemini 會開 `gemini/artN` 分支、只加圖片。使用者說「推送好了」→ `git checkout origin/gemini/artN -- <路徑>` 把圖拿進來，先拼成縮圖總覽看一遍品質，再接進遊戲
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
- PR：`gh api repos/mimi860821/games/pulls -f title=… -f head=<分支> -f base=main -F body=@pr.md`，等 `mergeable_state` 變 `clean` 後 `gh api -X PUT …/pulls/N/merge -f merge_method=squash`
- 合併後同步分支：`git fetch origin main && git merge --no-edit -X ours origin/main && git push`
- 容量：`gh api repos/mimi860821/games --jq .size`（KB）、`du -sh --exclude=.git .`

## 目前狀態與待辦（2026-12）
- 最近完成：擠牛奶／紅綠燈／嘟嘟車（26 種車）／恐龍樂園（27 種）換成 Gemini 圖；吹蠟燭麥克風調靈敏；動物小鎮修煮東西閃爍、果實摘了馬上補
- 🚇 隧道猜猜看（`games/tunnel/`）已上線；隧道山目前是暫代的 `img/tunnel.svg`，Gemini 畫好 `tunnel.png` 後把程式裡的 src 換掉、sw.js 改列 png
- 🏗️ 港口大吊車（`games/port/`）、🐍 小蛇吃水果（`games/snake/`，簡單版貪吃蛇）已上線，已換成 Gemini 圖（art10）
- 其他還沒做的新遊戲點子：
  1. 🚀 火箭上太空：加燃料、倒數發射、太空探險（要畫圖）
  2. 🚜 拖吊車救援：把卡在泥巴的車拉出來
  3. 🍦 冰淇淋車：照動物要的口味疊冰淇淋
  4. ☔ 下雨天踩水窪
- 還在用程式畫的：fire、carwash、road、construction、buzz 的車子；嘟嘟車路上的紅綠燈
- 穿衣服（`games/dress/`）還在等新繪圖
