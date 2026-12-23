# Games 協作指南

為 2–4 歲孩子製作能自行探索的離線小遊戲。主要裝置是橫向 iPad，其次是 iPhone。維持無廣告、無追蹤、無外部資源依賴。main 合併後會透過 GitHub Pages 上線。

## 從哪裡開始

1. 先看 [STATUS](STATUS.md) 找任務、版本和下一步。若不同分支進度不一致，先比對最新提交與 PR。
2. 規劃時對照 [設計原則](DESIGN.md)、[遊戲盤點](GAME-CATALOG.md)、[候選順序](ROADMAP.md) 和 [點子庫](IDEAS.md)。現有遊戲清單見 [README](../README.md)。
3. 新企劃沿用 [小河工程師](plans/river/DESIGN.md) 的五份文件。DESIGN 說明怎麼玩，DEV 描述實作，ART 列出素材，TEST 保存驗證，NOTES 記錄決定及原因。
4. 實機觀察寫入 [PLAYTEST](PLAYTEST.md)。新遊戲加入主選單時也更新 README 和遊戲盤點。

## 誰負責什麼

|角色|交付內容|
|---|---|
|專案主人|選方向、安排試玩、決定是否發布|
|ChatGPT / Codex|比較玩法、撰寫企劃、驗收與提出修正|
|Claude|開發、整合素材與音效、測試、更新交接|
|Gemini Orchestrator（Carbon）|依 ART 交付圖片與檔名清單，沿用既有只改圖檔的合作方式|

圖片可與程式分開製作。Gemini 只交圖時，由整合者記錄圖片分支和版本。沒有儲存庫權限的協作者可直接取得 ART 單檔。既有 gemini-art6 至 gemini-art11 保留原路徑。
