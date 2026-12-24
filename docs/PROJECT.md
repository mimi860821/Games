# Games 協作指南

為 2–4 歲孩子製作能自行探索的離線小遊戲。主要裝置是橫向 iPad，其次是 iPhone。維持無廣告、無追蹤、無外部資源依賴。main 合併後會透過 GitHub Pages 上線。

## 從哪裡開始

以 [V2 開發流程](WORKFLOW.md) 為準，先區分完整開發與輕量修改。繪圖參考 [美術規範](ART-STYLE.md)。

1. 先看 [STATUS](STATUS.md) 找任務、版本和下一步。若不同分支進度不一致，先比對最新提交與 PR。
2. 規劃時對照 [設計原則](DESIGN.md)、[遊戲盤點](GAME-CATALOG.md)、[候選順序](ROADMAP.md) 和 [點子庫](IDEAS.md)。現有遊戲清單見 [README](../README.md)。
3. 新企劃沿用 [小河工程師](plans/river/DESIGN.md) 的五份文件。DESIGN 說明怎麼玩，DEV 描述實作，ART 列出素材，TEST 保存驗證，NOTES 記錄決定及原因。
4. 實機觀察寫入 [PLAYTEST](PLAYTEST.md)。新遊戲加入主選單時也更新 README 和遊戲盤點。

## 誰負責什麼

|角色|交付內容|
|---|---|
|專案主人|選方向、安排試玩、決定是否發布|
|ChatGPT / Codex|維護協作文件、規劃玩法與台詞、寫繪圖初稿、審查程式碼、擴充壓測及整理試玩結果|
|Claude|技術審查、開發與配音、整合素材、共用測試和索引工具、快取及經授權的發布|
|Gemini Orchestrator（Carbon）|視需要畫概念圖，交付固定造型素材、封面與套圖自檢預覽，僅推圖片分支|

圖片可與程式分開製作。Gemini 只交圖時，由整合者記錄圖片分支和版本。沒有儲存庫權限的協作者可直接取得 ART 單檔。既有 gemini-art6 至 gemini-art11 保留原路徑。
