# 目前進度與交接

[開發流程 V2.0](WORKFLOW.md) · [分工與文件索引](PROJECT.md) · [候選順序](ROADMAP.md) · [試玩紀錄](PLAYTEST.md)

|任務|狀態|已交付或依據|下一位與動作|
|---|---|---|---|
|三方交接|已寫入 [PR #113](https://github.com/mimi860821/Games/pull/113)|[每次完成都提供轉交提示詞](WORKFLOW.md#每次完成都提供轉交提示詞)|由使用者手動轉交|
|砰砰積木島|[PR #115](https://github.com/mimi860821/Games/pull/115) bbba20a 原型需修正|[模擬 69/69 及額外缺陷](plans/block-island/TEST.md)|Claude 修 WebGL 回退及重搭資源累積，Gemini 已完成評估，可依雙尺寸截圖做封面。待真機與聽辨|
|舊作精進|Gemini 已完成 R0 評估，無新圖|[火車](plans/train/DESIGN.md) · [停車場](plans/parking/DESIGN.md) · [收拾玩具](plans/tidy-up/DESIGN.md)|待 Claude 原型，首版沿用素材。車子排排站、吹蠟燭、公車保留原樣|
|首頁精簡|[PR #114](https://github.com/mimi860821/Games/pull/114) 93189d4|兩尺寸從 11f282d5a906 升至 59ca093da17b，1232/1232，順序、一般開關、離線首頁及七款直開通過|Claude 檢查 390×844 連續長按標題兩次各 1.15 秒，首次解鎖後 400 ms 捲動可能誤開磁鐵。第二次按下時取消待執行捲動並回測|
|協作制度|V2.0 定案|[工作流程](WORKFLOW.md) · [美術規範](ART-STYLE.md)|新任務採 V2，以下小河紀錄保留首輪 PR 編號|
|animal-home 🏠 我的動物小屋|R4 模擬通過 [#109](https://github.com/mimi860821/Games/pull/109) 17c9550 操作 58/58|[企劃](plans/animal-home/DESIGN.md) · [共用條件](plans/FOUR.md)|四姿勢已驗，待家庭試玩|
|beach 🏖️ 沙灘玩沙|R4 初測 [#108](https://github.com/mimi860821/Games/pull/108) f589d64 操作 52/52，離線 5/5|[企劃](plans/beach/DESIGN.md) · [共用條件](plans/FOUR.md)|人工聽辨 beach-03|
|color-lab 🎨 顏色實驗室|R4 初測 [#110](https://github.com/mimi860821/Games/pull/110) 68d4eb2 操作 54/54，離線 5/5|[企劃](plans/color-lab/DESIGN.md) · [共用條件](plans/FOUR.md)|確認混色觀感與攪拌手感|
|magnet 🧲 神奇磁鐵|R4 初測 [#107](https://github.com/mimi860821/Games/pull/107) 6282077 操作 44/44，離線 5/5|[企劃](plans/magnet/DESIGN.md) · [共用條件](plans/FOUR.md)|確認吸力與翻面手感|
|river R1 開發|已交付|[PR #97](https://github.com/mimi860821/Games/pull/97)|已整合美術|
|river R2 繪圖|已交付|[PR #98](https://github.com/mimi860821/Games/pull/98) 745d737|新版水車已核對|
|river R3 整合|已交付|claude/river c113077|五句語音已接入|
|river R4 驗收|核心玩法與五句離線播放通過|[驗收紀錄](plans/river/TEST.md)|待評估快速切換截句與實機聽感|
|river R6 發布|已上線（main 4f016f7，CACHE v94）|[PR #97](https://github.com/mimi860821/Games/pull/97) 發布版本 1a6f3fd，主人同意發布。全站 128 組＋離線 131/131、v91→v94 升級實測通過；Pages 上 iPad／iPhone 進入、五圖、放水、離線重開、回首頁皆正常|主人已試玩並回報功能正常；Claude 待改：快速改道只播最後方向的台詞、斷流後小鴨漂回加快（R4 建議）|
|river R5 試玩|主人回報功能正常|[紀錄](PLAYTEST.md)|未提供孩子操作細節，保留為後續觀察|
|river 擴充|R4 模擬通過 [#111](https://github.com/mimi860821/Games/pull/111) 3e0de04 操作 196/196|[玩法與分期](plans/river/DESIGN.md) · [驗收](plans/river/TEST.md)|中途復原問題已修正，待家庭試玩|
|共用工具（測試框架＋素材索引）|已上線（main 5ab57cc）|[PR #100](https://github.com/mimi860821/Games/pull/100) 驗收版本 3c54e84，Codex 第三輪 55/55 通過，主人同意發布。`tools/testing/`、`tools/assets/`、`docs/ASSET-CATALOG.md`|Codex 擴充 `specs/_monkey.js` 幼兒亂按壓力測試；加圖後跑 `python3 tools/assets/catalog.py`|

### R4 第三輪｜[整合草稿 #112](https://github.com/mimi860821/Games/pull/112) 5bee3db 模擬驗收通過

Chromium 模擬 iPad 橫向和 iPhone 直向，19 組 457/457。五款專項 404 項，四款基本檢查 32 項，全新安裝離線 21 項。sw.js 清單 212dd8578d32 核對通過。小河中斷問題已結案，見 [TEST](plans/river/TEST.md)。小屋圖檔與 Gemini 8ec07ea 相同，另在平板尺寸拖曳貓狗坐沙發及上床關燈，查驗四張圖的實際繪製與畫面。

下方為歷史紀錄。這輪未重跑 v94 升級，未測 iOS 真機與 beach-03 人耳聽辨。#112 保留演練用，正式整合須主人同意，解完衝突再回測。

### R4 整合複驗｜[草稿 #112](https://github.com/mimi860821/Games/pull/112) b96f3d0

包含 #105～#111 七個提交。九款雙尺寸加離線共 19 組通過（五款專項 378、四款基本檢查 32、離線 21），另測復原未計入。草稿僅供演練，不合併。小河半堵減流、全堵停船、挖溝繞壩皆通過，新增復原案例兩種尺寸均失敗。修正後須再驗。
首頁 390×844 與 1194×834 均載入 9 張封面。beach-03 已換檔、可解碼，台詞表「滿滿一車沙子！」沿用事件鍵「滿滿一車沙」，待人耳確認。小屋四姿勢尚未加入。

本機 Chromium 模擬 150 ms 延遲、3 MB/s。首次安裝 64.1 秒，v94 升級 22.5 秒（3.58 MB，1228/1228），無新版 0.4 秒，只換一圖 1.3 秒，模擬新增一款 2.3 秒。v94 升級後離線開啟 68 款無缺檔或 JS 錯誤。尚未測 iOS 主畫面真機。

### 本批 R4 初測

Codex 已比對五個 Gemini 美術分支，48 個 PNG 與對應 Claude PR 一致。各自獨立使用 Chromium 模擬 iPad 橫向、iPhone 直向，離線測試使用 iPad 尺寸。未驗證 iOS 真機、全部語音聽感或合併後快取升級。初測不代表核准發布。

Claude 整合時逐款同步最新 main。試算 #107 與 #108 會衝突，須保留 README、首頁、語音表與 sw.js 的雙方項目，再重建素材索引和封面總覽。對照 #105 封面與 #106 增量更新，合併前複跑全部五款並測舊快取升級。

以上只列本輪協作。舊待辦見 [Claude 筆記](../CLAUDE.md)，接手前確認是否已有其他分支處理。

## 如何交棒

- 開始前核對共享版本、任務代號與使用者指示。有人處理同一項時先協調。認領後把該列改為「進行中」，附負責人和分支。
- 完成一段工作就把產物與交接一起提交。狀態可用「待整合」「待驗收」「需修正」「已驗收」。寫明來源分支或 PR、已跑與未跑的檢查，以及下一位要做的一件事。卡住時寫「受阻」和解除條件。
- 驗收者核對實際版本，在 TEST 記錄結果。失敗附重現步驟交回開發者。發布後再記錄上線版本。只更新自己的任務列，合併衝突時保留雙方進度。

交接範例（示意）：「river｜待驗收｜Claude，分支 claude/river，已測放水，未測離線｜Codex 依 TEST 驗證離線重開。」

## 通知與自動接續

目前由下一位啟動時讀取本頁。GitHub 上的檔案更新不會主動喚醒聊天。若要接上自動通知，可用 GitHub Actions 監聽 main 上本檔的變更，比對前後任務列，僅在進入待接手狀態時更新對應 Issue。用任務代號和來源提交去重，避免通知循環。尚未啟用。

若要自動執行下一步，需另接能啟動任務的服務或 API，設定授權與費用上限。建議先只自動跑測試，保留人工合併，因為 main 會直接上線。
