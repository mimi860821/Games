# 目前進度與交接

[開發流程 V2.0](WORKFLOW.md) · [分工與文件索引](PROJECT.md) · [候選順序](ROADMAP.md) · [試玩紀錄](PLAYTEST.md)

|任務|狀態|已交付或依據|下一位與動作|
|---|---|---|---|
|協作制度|V2.0 定案|[工作流程](WORKFLOW.md) · [美術規範](ART-STYLE.md)|新任務採 V2，以下小河紀錄保留首輪 PR 編號|
|animal-home 🏠 我的動物小屋|R0 初稿，未開工|[企劃](plans/animal-home/DESIGN.md) · [共用條件](plans/FOUR.md)|主人選定後再通知 Claude 和 Gemini 評估|
|beach 🏖️ 沙灘玩沙|R0 初稿，未開工|[企劃](plans/beach/DESIGN.md) · [共用條件](plans/FOUR.md)|主人選定後再通知 Claude 和 Gemini 評估|
|color-lab 🎨 顏色實驗室|R0 初稿，未開工|[企劃](plans/color-lab/DESIGN.md) · [共用條件](plans/FOUR.md)|主人選定後再通知 Claude 和 Gemini 評估|
|magnet 🧲 神奇磁鐵|R0 初稿，未開工|[企劃](plans/magnet/DESIGN.md) · [共用條件](plans/FOUR.md)|主人選定後再通知 Claude 和 Gemini 評估|
|river R1 開發|已交付|[PR #97](https://github.com/mimi860821/Games/pull/97)|已整合美術|
|river R2 繪圖|已交付|[PR #98](https://github.com/mimi860821/Games/pull/98) 745d737|新版水車已核對|
|river R3 整合|已交付|claude/river c113077|五句語音已接入|
|river R4 驗收|核心玩法與五句離線播放通過|[驗收紀錄](plans/river/TEST.md)|待評估快速切換截句與實機聽感|
|river R6 發布|已上線（main 4f016f7，CACHE v94）|[PR #97](https://github.com/mimi860821/Games/pull/97) 發布版本 1a6f3fd，主人同意發布。全站 128 組＋離線 131/131、v91→v94 升級實測通過；Pages 上 iPad／iPhone 進入、五圖、放水、離線重開、回首頁皆正常|主人已試玩並回報功能正常；Claude 待改：快速改道只播最後方向的台詞、斷流後小鴨漂回加快（R4 建議）|
|river R5 試玩|主人回報功能正常|[紀錄](PLAYTEST.md)|未提供孩子操作細節，保留為後續觀察|
|river 擴充 R0|已納入規劃，未開工|[玩法與分期](plans/river/DESIGN.md) · [驗收](plans/river/TEST.md)|主人啟動後先驗證挖河、放石與築壩，再依原型決定美術位置|
|共用工具（測試框架＋素材索引）|已上線（main 5ab57cc）|[PR #100](https://github.com/mimi860821/Games/pull/100) 驗收版本 3c54e84，Codex 第三輪 55/55 通過，主人同意發布。`tools/testing/`、`tools/assets/`、`docs/ASSET-CATALOG.md`|Codex 擴充 `specs/_monkey.js` 幼兒亂按壓力測試；加圖後跑 `python3 tools/assets/catalog.py`|

以上只列本輪協作。舊待辦見 [Claude 筆記](../CLAUDE.md)，接手前確認是否已有其他分支處理。

## 如何交棒

- 開始前核對共享版本、任務代號與使用者指示。有人處理同一項時先協調。認領後把該列改為「進行中」，附負責人和分支。
- 完成一段工作就把產物與交接一起提交。狀態可用「待整合」「待驗收」「需修正」「已驗收」。寫明來源分支或 PR、已跑與未跑的檢查，以及下一位要做的一件事。卡住時寫「受阻」和解除條件。
- 驗收者核對實際版本，在 TEST 記錄結果。失敗附重現步驟交回開發者。發布後再記錄上線版本。只更新自己的任務列，合併衝突時保留雙方進度。

交接範例（示意）：「river｜待驗收｜Claude，分支 claude/river，已測放水，未測離線｜Codex 依 TEST 驗證離線重開。」

## 通知與自動接續

目前由下一位啟動時讀取本頁。GitHub 上的檔案更新不會主動喚醒聊天。若要接上自動通知，可用 GitHub Actions 監聽 main 上本檔的變更，比對前後任務列，僅在進入待接手狀態時更新對應 Issue。用任務代號和來源提交去重，避免通知循環。尚未啟用。

若要自動執行下一步，需另接能啟動任務的服務或 API，設定授權與費用上限。建議先只自動跑測試，保留人工合併，因為 main 會直接上線。
