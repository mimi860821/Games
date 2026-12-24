# 四款新遊戲＋小河工程師擴充｜整批交接

[工作流程](../WORKFLOW.md) · [即時進度](../STATUS.md) · [美術規範](../ART-STYLE.md) · [素材索引](../ASSET-CATALOG.md)

Gemini 先備圖，主人收到整批交付清單後一次通知 Claude 開發五項。各款獨立驗收。下列年齡差異透過操作深度表達，不設年齡門檻。

|遊戲|一開始就能玩|自己再試一個變化|可以留下的結果|
|---|---|---|---|
|[🏠 我的動物小屋](animal-home/DESIGN.md)|點坐墊跳一下|載動物搬家具到窗邊|下次開啟保留佈局|
|[🏖️ 沙灘玩沙](beach/DESIGN.md)|點沙出坑|挖通、築堤再放船|本局保留地形與水池|
|[🎨 顏色實驗室](color-lab/DESIGN.md)|倒一滴染象|改比例、加白再比較|本機保存三種配方|
|[🧲 神奇磁鐵](magnet/DESIGN.md)|靠近吸起鐵片|翻面比較車子方向|本局留住鐵片串與車位|
|[🌊 小河工程師擴充](river/DESIGN.md)|劃開草地引水|移石築壩、放水送船|本局看水路改變動物去向|

## 本批交接順序

1. Gemini 延續手上進度，四款新遊戲依下方 ART 清單備圖與無字封面。小河只做擴充，原版五張圖與封面沿用。先查素材索引，已畫好的圖不用重做。
2. 沒有原型時，先用模擬底色做橫直向預覽，附 64 px 縮圖。磁座和船座先標暫定座標，列為 R1 待校準。這兩項不阻擋交接。
3. Gemini 只推美術分支，不開 PR。一次回報五行，每行填「遊戲｜分支與 commit 或圖包｜已畫與沿用檔名｜預覽｜缺件與待校準錨點」。主人轉交這份清單即可啟動 Claude。
4. Claude 核對各版本，只取對應圖檔。依各款 DEV 先試核心操作，同步處理 DESIGN 台詞。缺圖先用簡圖，回報需補畫的尺寸及截圖。小河在現有遊戲依序完成 A 挖河放石築壩、B 青蛙跳水／蝴蝶停花／蝸牛／點樹落葉漂流、C 動物搭船／漂木／沖葉／鴨母子重逢。每階段回測原有岔口、水車與花田。
5. 企劃進 main 後，各款從最新 main 獨立開發，一款一個 PR。若文件仍在審查，先從 codex/four-game-plans 閱讀與試作。完成一款即可交 Codex 驗收，無須等另外四款。

## 共用交付與驗收

- 只需單指即可達成所有主要結果。約八秒無操作時只示範一個可互動位置，操作立即停提示，不自動改作品。無分數、讀字關卡、倒數或廣告。主要觸控區建議至少 56 CSS px，靠近目標吸附，首頁留安全距離。
- 每個物件同時只由一手控制，允許操作不同物件。取消、失焦、旋轉時結束拖曳並回到最後有效位置。依裝置調整配置，維持物件關係，所有物件可找回。收起頁面暫停動畫與聲音。
- 儲存僅限本機，不記身分。失敗時降級為本局狀態。缺素材可用簡圖維持操作，正式驗收須檢查檔案已載入。首頁封面另做壓縮顯示版。
- R4 在 iPad 橫向、iPhone 直向跑各自 TEST。檢查靜音入場、連續二十次快點、雙指搶同物、拖出邊界、取消、旋轉、切背景、返回首頁與重進。記錄 JS 錯誤和失敗請求，核對語音逐句、快速切換不截句、離頁停聲。驗證既有快取升級和全新安裝，斷網重開再操作。未驗證的實機觸感列待測。
- Claude 在 R3 整合時更新玩法盤點與素材索引，獨自管理 sw.js。每款一個遊戲 PR。R5 做家庭觀察，R4 通過且取得主人明確同意才發布。

## 快速連結

- animal-home　[玩法](animal-home/DESIGN.md) · [技術](animal-home/DEV.md) · [繪圖](animal-home/ART.md) · [驗收](animal-home/TEST.md) · [決策](animal-home/NOTES.md)
- beach　[玩法](beach/DESIGN.md) · [技術](beach/DEV.md) · [繪圖](beach/ART.md) · [驗收](beach/TEST.md) · [決策](beach/NOTES.md)
- color-lab　[玩法](color-lab/DESIGN.md) · [技術](color-lab/DEV.md) · [繪圖](color-lab/ART.md) · [驗收](color-lab/TEST.md) · [決策](color-lab/NOTES.md)
- magnet　[玩法](magnet/DESIGN.md) · [技術](magnet/DEV.md) · [繪圖](magnet/ART.md) · [驗收](magnet/TEST.md) · [決策](magnet/NOTES.md)
- river　[玩法](river/DESIGN.md) · [技術](river/DEV.md) · [繪圖](river/ART.md) · [驗收](river/TEST.md) · [決策](river/NOTES.md)
