# 🏠 我的動物小屋｜Gemini 美術委託草案

[R0 總覽](../FOUR.md) · [進度](../../STATUS.md) · [玩法](DESIGN.md) · [開發](DEV.md) · [美術](ART.md) · [驗收](TEST.md) · [決策](NOTES.md)

收到主人通知後才開始。依 [美術規範](../../ART-STYLE.md)，預計只推 `gemini/animal-home-art`。物件放 `games/animal-home/img/`，預設 512×512 透明 PNG、深咖啡粗線、底部中央錨點 (256,512)。特殊定位見下文。

**先檢查可重用素材**　[dog](../../../games/town/img/dog.png)、[cat](../../../games/town/img/cat.png)、[teddy-bear](../../../games/town/img/teddy-bear.png)、[ball](../../../games/town/img/ball.png)、[bathtub](../../../games/town/img/bathtub.png)、[hair-dryer](../../../games/town/img/hair-dryer.png)、[apple](../../../games/town/img/apple.png)、[milk](../../../games/town/img/milk.png)、[rubber-duck](../../../games/town/img/rubber-duck.png)。以原路徑引用，若輪廓或視角不合，先註記原因再增圖。

## 先交構圖

請畫兩層剖面概念圖，清楚留出每房地板、窗邊與跨房移動路徑，另附直向單層裁切示意。牆地與窗雨由程式組合，避免把活動家具烘進背景。狗、貓、床和沙發縮小後仍要看出誰坐在哪裡。

|新增檔案|要求|
|---|---|
|sofa.png、sofa-front.png|雙座薄荷綠沙發，靠背和前緣分層，同一畫布，角色中心約在寬度 32% 和 68%|
|bed.png、quilt.png|蜂蜜色低床和可掀被子，共用床沿，角色頭部露出。避免像第二張沙發|
|fridge-open.png、fridge-closed.png|相同白色機身，門朝內側開，空層架由程式擺食品|
|rug.png、lamp.png|橢圓餐墊與床頭小燈，燈光交給程式|

浴缸先檢查既有圖能否遮住角色下半身，必要時補同畫布 tub-front.png。

**無文字封面**　`icons/covers/animal-home.png`，512×512 方圖。掀開屋頂露出貓狗同坐綠沙發，省略小鎮的街道與外牆。

附實際底色、64 px 並排縮圖和檔名清單。有原型時套圖檢查橫直畫面，沒有時註記模擬。若無分支權限，交付保留目錄的圖檔包。
