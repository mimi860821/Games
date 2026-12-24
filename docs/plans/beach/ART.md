# 🏖️ 沙灘玩沙｜Gemini 美術委託草案

[R0 總覽](../FOUR.md) · [進度](../../STATUS.md) · [玩法](DESIGN.md) · [開發](DEV.md) · [美術](ART.md) · [驗收](TEST.md) · [決策](NOTES.md)

收到主人通知後才開始。依 [美術規範](../../ART-STYLE.md)，預計只推 `gemini/beach-art`。物件放 `games/beach/img/`，預設 512×512 透明 PNG、深咖啡粗線、底部中央錨點 (256,512)。特殊定位見下文。

**先檢查可重用素材**　[excavator](../../../games/town/img/excavator.png)、[dump-truck](../../../games/town/img/dump-truck.png)、[toy-boat](../../../games/town/img/toy-boat.png)、[turtle](../../../games/town/img/turtle.png)。以原路徑引用，若輪廓或視角不合，先註記原因再增圖。

## 先定海岸位置

先給四分之一畫面是海的沙灘構圖，中央保留連續空白沙面。Claude 提供筆刷、潮線、車斗位置後再定細節。既有挖土機與砂石車先以整車平移，若需活動鏟斗請先確認拆件，不要預畫沙或路線。

|新增檔案|要求|
|---|---|
|spade.png、bucket.png|粗柄圓鏟和倒扣時能看懂的城堡模具，桶口寬，避免像垃圾桶|
|castle.png、castle-wet.png、castle-worn.png|同基座三態，乾塔、濕沙城牆、沖圓矮塔。塔頂位置另附，旗獨立|
|flag.png、shell.png|小三角旗與粉紅扇貝，能辨認是裝飾物，別像按鈕|
|crab.png|俯視微側、兩隻大螯，避免尖銳寫實感，腳不裁切|

程式負責水頭、潮痕、車斗填色、沙堆和坑洞。避免整張固定海岸圖阻礙自由挖掘。

**無文字封面**　`icons/covers/beach.png`，512×512 方圖。挖斗正把沙堆在海邊小城堡旁，留一條藍色水溝。避免只有工程車而與工地重複。

附實際底色、64 px 並排縮圖和檔名清單。有原型時套圖檢查橫直畫面，沒有時註記模擬。若無分支權限，交付保留目錄的圖檔包。
