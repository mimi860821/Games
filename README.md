# Games

給平板玩的簡單小遊戲合集。全部是純 HTML 單檔、無廣告、無外部連線、無追蹤，點開就能玩。

- 首頁選單：`index.html`
- 遊戲：`games/<遊戲名稱>/index.html`

| 遊戲 | 玩法 |
| --- | --- |
| 🍉 切切樂 (`games/fruit-slice/`) | 用手指劃過畫面切水果，沒有分數、沒有輸贏 |
| 🫧 泡泡樂 (`games/bubble-pop/`) | 點或劃過泡泡戳破，救出小動物；彩虹泡泡會分裂、星星泡泡會下泡泡雨 |
| 🐕 小寵物 (`games/pet/`) | 選一隻全身的動物，餵食、洗澡（在牠身上搓泡泡）、玩球、睡覺、摸摸頭；狀態存在這台平板上，不會生病或死掉 |
| 🖍️ 塗鴉上色 (`games/coloring/`) | 點一下把線稿的一塊塗滿顏色，或用手指自由畫；有彩虹筆。38 張圖（30 張用 Google Noto Emoji 黑白字型） |
| 🃏 配對圖案 (`games/match/`) | 翻牌找一樣的圖，從 2 對開始，開局會先給小朋友看一下 |
| 🧸 收拾玩具 (`games/tidy-up/`) | 把地上的玩具拖進玩具箱，全部收好會慶祝，玩具再跑出來 |
| 🧹 整理屋子 (`games/tidy-house/`) | 玩具收進玩具箱、垃圾丟垃圾桶、碗盤放水槽、狗狗回狗窩、衣服放洗衣籃、書放書架；放錯會提示該放哪 |
| 🐮 動物叫聲 (`games/animals/`) | 「聽聽看」點動物聽真實叫聲；「猜猜看」聽叫聲找動物。錄音來自 Wikimedia Commons，授權見 `games/animals/sounds/CREDITS.md` |
| 🎈 認識顏色 (`games/colors/`) | 平板唸出顏色（例如「綠色」），點對的氣球會「叮咚」並跳出那個顏色的蔬果或動物；點錯會「登登」並告訴你那是什麼顏色。用平板內建語音，不需網路 |
| 🚗 嘟嘟車 (`games/cars/`) | 按住綠色按鈕開車、按喇叭，收集星星；遇到紅燈停下來等綠燈會有獎勵。12 種車可選（小汽車、公車、消防車、警車、拖拉機、救護車、計程車、垃圾車、水泥車、挖土機、冰淇淋車、摩托車） |

## 新增遊戲

1. 在 `games/` 下建立新資料夾，放一個 `index.html`（不要引用外部腳本、字型或廣告）。
2. 在 `sw.js` 的 `FILES` 加上新遊戲路徑，並把 `CACHE` 版本號加 1（讓平板離線也能玩）。
3. 在根目錄 `index.html` 的選單複製一張卡片，改連結、圖示和名稱。
4. 遊戲左上角可放 `<a href="../../">🏠</a>` 讓小朋友回到選單。

## 安裝到平板

網站是 PWA，可安裝成 App、離線也能玩：

- Android（Chrome）：選單 →「安裝應用程式」
- iPad（Safari）：分享 →「加入主畫面」

## 授權

`games/coloring/fonts/noto-emoji-lines.woff2` 是 Google [Noto Emoji](https://fonts.google.com/noto/specimen/Noto+Emoji) 字型的子集，採 SIL Open Font License 1.1，授權全文見同資料夾 `OFL.txt`。
