# 四款幼兒遊戲｜R0 企劃包

[工作流程](../WORKFLOW.md) · [即時進度](../STATUS.md) · [美術規範](../ART-STYLE.md) · [素材索引](../ASSET-CATALOG.md)

本批只完成企劃初稿。各款可獨立評估，不共用進度、不要求依序通關。主人指定啟動哪一款後才進入後續階段。下列年齡差異透過操作深度表達，不設年齡門檻。

|遊戲|一開始就能玩|自己再試一個變化|可以留下的結果|
|---|---|---|---|
|[🏠 我的動物小屋](animal-home/DESIGN.md)|點坐墊跳一下|載動物搬家具到窗邊|下次開啟保留佈局|
|[🏖️ 沙灘玩沙](beach/DESIGN.md)|點沙出坑|挖通、築堤再放船|本局保留地形與水池|
|[🎨 顏色實驗室](color-lab/DESIGN.md)|倒一滴染象|改比例、加白再比較|本機保存三種配方|
|[🧲 神奇磁鐵](magnet/DESIGN.md)|靠近吸起鐵片|翻面比較車子方向|本局留住鐵片串與車位|

## 依目的選第一款

想先測新的手感可從磁鐵開始，先確認一鍵翻面。想延續動物小鎮就先做小屋的沙發搬家。偏好車輛與地形實驗可先做沙灘，一筆引水是最大風險。想快速做出親子能比較的作品則先做調色。四款是平行備案，這份排序不派工。

## 共用交付與驗收

- 只需單指即可達成所有主要結果。約八秒無操作時只示範一個可互動位置，操作立即停提示，不自動改作品。無分數、讀字關卡、倒數或廣告。主要觸控區建議至少 56 CSS px，靠近目標吸附，首頁留安全距離。
- 每個物件同時只由一手控制，允許操作不同物件。取消、失焦、旋轉時結束拖曳並回到最後有效位置。依裝置調整配置，維持物件關係，所有物件可找回。收起頁面暫停動畫與聲音。
- 儲存僅限本機，不記身分。失敗時降級為本局狀態。缺素材可用簡圖維持操作，正式驗收須檢查檔案已載入。首頁封面另做壓縮顯示版。
- R4 在 iPad 橫向、iPhone 直向跑各自 TEST。檢查靜音入場、連續二十次快點、雙指搶同物、拖出邊界、取消、旋轉、切背景、返回首頁與重進。記錄 JS 錯誤和失敗請求，核對語音逐句、快速切換不截句、離頁停聲。驗證既有快取升級和全新安裝，斷網重開再操作。未驗證的實機觸感列待測。
- Claude 在 R3 整合時更新玩法盤點與素材索引，獨自管理 sw.js。每款一個遊戲 PR。R5 做家庭觀察，R4 通過且取得主人明確同意才發布。

## 可以直接轉交的 R0 提示

從下列代號選一個替換 GAME。若文件尚未合併，先在 codex/four-game-plans 讀取。

**給 Claude**　請閱讀 docs/plans/FOUR.md 和 docs/plans/GAME/ 五份文件，先評估 DEV 的最小實驗、效能、觸控衝突、素材定位與台詞事件，列出需要調整的規格。這次只回覆 R0 評估，不寫遊戲、不錄音、不合併。

**給 Gemini**　請閱讀 docs/ART-STYLE.md、docs/plans/FOUR.md 和 docs/plans/GAME/ 的 DESIGN、ART。先核對可重用圖、缺圖、錨點與易混淆反例。小屋、沙灘和染坊可在收到概念圖委託後提供構圖，磁鐵先等原型輪廓。這次只回覆 R0 意見，不製作正式素材。

## 快速連結

- animal-home　[玩法](animal-home/DESIGN.md) · [技術](animal-home/DEV.md) · [繪圖](animal-home/ART.md) · [驗收](animal-home/TEST.md) · [決策](animal-home/NOTES.md)
- beach　[玩法](beach/DESIGN.md) · [技術](beach/DEV.md) · [繪圖](beach/ART.md) · [驗收](beach/TEST.md) · [決策](beach/NOTES.md)
- color-lab　[玩法](color-lab/DESIGN.md) · [技術](color-lab/DEV.md) · [繪圖](color-lab/ART.md) · [驗收](color-lab/TEST.md) · [決策](color-lab/NOTES.md)
- magnet　[玩法](magnet/DESIGN.md) · [技術](magnet/DEV.md) · [繪圖](magnet/ART.md) · [驗收](magnet/TEST.md) · [決策](magnet/NOTES.md)
