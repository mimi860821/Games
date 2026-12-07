# 動物小鎮（`games/town/img/`）全套 44 張圖檔與 Claude 套用說明

全套 **44 張** 統一幼兒繪本風格的 **512×512 透明背景 PNG**（`RGBA`）已完成繪製並驗證（含白晝、夜晚 `#141a48` 深藍底無白邊檢查、多影格位置鎖定檢查），全部存放在：

`games/town/img/`

![動物小鎮 44 張圖片總覽](./town_assets_showcase.png)

---

## 一、檔名與定位基準總表（共 44 張）

### 1. 動物（8 張，全身側面朝右、靠底對齊）
| 檔名 | 說明 | 原程式碼對應 |
| --- | --- | --- |
| `dog.png` | 小狗 | `🐕` |
| `cat.png` | 小貓 | `🐈` |
| `pig.png` | 小豬 | `🐖` |
| `sheep.png` | 綿羊 | `🐑` |
| `cow.png` | 乳牛 | `🐄` |
| `hen.png` | 全身母雞（修正原本無身體的 `🐔`） | `🐔` |
| `duck.png` | 鴨子 | `🦆` |
| `frog.png` | **額外補齊**：全身青蛙（`DEF` 已有 `'🐸'`） | `🐸` |

### 2. 鳥類與池塘魚（8 張，全身側面朝右）
| 檔名 | 說明 | 對齊方式 | 原程式碼對應 |
| --- | --- | --- | --- |
| `bird.png` | 站立小鳥（落地／進屋使用） | 靠底對齊 | `🐦`（地面／屋內） |
| `bird-up.png` | 飛翔小鳥：翅膀往上（與 `bird-down` 同心鎖定） | 置中對齊 | `🐦`（`fly`） |
| `bird-down.png` | 飛翔小鳥：翅膀往下 | 置中對齊 | `🐦`（`fly`） |
| `owl.png` | **額外補齊**：站立貓頭鷹（落地／進屋使用） | 靠底對齊 | `🦉`（地面／屋內） |
| `owl-up.png` | 飛翔貓頭鷹：翅膀往上（與 `owl-down` 同心鎖定） | 置中對齊 | `🦉`（`fly`） |
| `owl-down.png` | 飛翔貓頭鷹：翅膀往下 | 置中對齊 | `🦉`（`fly`） |
| `fish.png` | 藍色小魚 | 置中對齊 | `🐟` |
| `tropical-fish.png` | 橘白條紋熱帶魚 | 置中對齊 | `🐠` |

### 3. 車子（4 張，全身側面朝右、無任何文字、靠底對齊）
| 檔名 | 說明 | 原程式碼對應 |
| --- | --- | --- |
| `car.png` | 紅色小汽車 | `🚗` |
| `bus.png` | 黃色公車 | `🚌` |
| `fire-truck.png` | 紅色消防車 | `🚒` |
| `tractor.png` | **額外補齊**：綠色拖拉機（`DEF` 已有 `'🚜'`） | `🚜` |

### 4. 生的食物（9 張，無表情五官、置中對齊）
| 檔名 | 說明 | 原程式碼對應 |
| --- | --- | --- |
| `apple.png` | 蘋果 | `🍎` |
| `pear.png` | 西洋梨 | `🍐` |
| `peach.png` | 桃子 | `🍑` |
| `orange.png` | 橘子 | `🍊` |
| `strawberry.png` | 草莓 | `🍓` |
| `corn.png` | 玉米 | `🌽` |
| `potato.png` | 馬鈴薯 | `🥔` |
| `carrot.png` | 紅蘿蔔 | `🥕` |
| `egg.png` | 雞蛋 | `🥚` |

### 5. 煮好的食物（5 張，無表情五官、無文字、置中對齊）
| 檔名 | 說明 | 原程式碼對應 |
| --- | --- | --- |
| `pie.png` | 水果派 | `🥧` |
| `fried-egg.png` | 荷包蛋 | `🍳` |
| `popcorn.png` | 爆米花 | `🍿` |
| `fries.png` | 薯條 | `🍟` |
| `carrot-soup.png` | **額外補齊**：紅蘿蔔濃湯（菜園會種出紅蘿蔔） | 建議對應 `🥕` 煮熟後 |

### 6. 場景物件（10 張）
| 檔名 | 說明 | 對齊方式 |
| --- | --- | --- |
| `tree.png` | 綠樹（樹冠刻意不畫固定水果，以配合點樹隨機掉落四種水果） | 靠底對齊 |
| `campfire-1.png` / `campfire-2.png` / `campfire-3.png` | 營火 3 張（石頭圈與木柴像素完全鎖定，僅火焰搖曳） | 靠底對齊 |
| `pond.png` | 池塘（含草邊、鵝卵石與蘆葦） | 置中對齊 |
| `garden.png` | 菜園（木框土床與 3 株小芽） | 置中對齊 |
| `sun.png` | 太陽 | 置中對齊 |
| `moon.png` | 月亮 | 置中對齊 |
| `house-closed.png` / `house-open.png` | 房子正面（左方白框藍窗、右方木門；屋頂煙囪牆窗像素鎖定） | 靠底對齊 |

---

## 二、給 Claude 的套用說明與技術注意事項

> 可直接將以下重點貼給 Claude 參考套用：

1. **左右翻轉方向需反轉（[`games/town/index.html`](games/town/index.html#L309-L310)）**
   - 原本 Emoji 預設朝左，所以寫成 `it.dir > 0 ? -1 : 1`。
   - 新圖檔（動物、鳥、魚、車子）**全部統一朝右**，請改為 **`it.dir < 0 ? -1 : 1`**（往左走時水平翻轉）。

2. **小鳥與貓頭鷹的飛行／地面姿勢切換（[`games/town/index.html`](games/town/index.html#L56-L59)）**
   - 請移除 `.it.fly::before, .it.fly::after` 與 `@keyframes flap` 的 CSS 假橢圓翅膀。
   - `mode === 'fly'` 時，每約 `140–180ms`（或依 `Math.floor(it.t * 7) % 2`）輪流切換 `bird-up.png` / `bird-down.png` 與 `owl-up.png` / `owl-down.png`。
   - `mode === 'ground'`、`arc` 或在屋內（`house`）時，改顯示站姿 `bird.png` / `owl.png`。

3. **營火動畫（[`games/town/index.html`](games/town/index.html#L38-L41)）**
   - 可直接用單一張 `<img>` 每 `150ms` 輪流切換 `campfire-1.png` → `campfire-2.png` → `campfire-3.png`。底部的石頭圈與木柴位置已 100% 像素鎖定，切換時不會晃動。

4. **房子窗戶探頭（`.peek`）與開門位置實測座標**
   - `house-closed.png` 與 `house-open.png` 的屋頂、煙囪、牆面、左窗完全像素對齊。
   - **左方透明玻璃窗區**（供 `.peek` 放探頭動物圖片及 `.night` 夜間亮燈濾鏡／光暈）：
     - `left: 23.6%; top: 56.6%; width: 18.7%; height: 16.0%;`
     - 建議設定 `overflow: hidden` 讓小動物從窗底探頭。
   - **右方門口開門區域**（供 `mode === 'house'` 小動物站在門口）：
     - `left: 54.1%; top: 52.5%; width: 23.2%; height: 42.4%;`（門檻底部約在 `94.9%`，門口水平中心約 `65.7%`）。

5. **底對齊與置中對齊、禁止原生圖片拖曳**
   - 地面動物、站立鳥、車子、`tree`、`campfire-*`、`house-*` 皆為靠底對齊（底部留約 4% 邊距），`transform-origin: 50% 96%` 即可貼齊地面／馬路；飛翔鳥、魚、食物、太陽、月亮、池塘、菜園為正置中對齊。
   - 建議在圖片元素加上 `draggable="false"` 或對內部 `<img>` 設定 `pointer-events: none`，避免觸控或滑鼠拖曳時跳出瀏覽器預設圖片殘影。

6. **四個額外補齊元素的串接建議**
   - `owl.png`：直接配合貓頭鷹落地／進屋狀態使用。
   - `frog.png` / `tractor.png`：這兩個原本就已在 `DEF` 中定義，可直接加入初始生成或互動中（青蛙 `swim: 1` 可在池塘旁與水裡玩，拖拉機可在馬路上開）。
   - `carrot-soup.png`：菜園（`#garden`）會長出紅蘿蔔 `'🥕'`，若在 `COOK` 加上 `carrot -> carrot-soup` 即可讓小朋友烤紅蘿蔔變成濃湯（若加上新語音台詞，記得 [`common/voice/list.js`](common/voice/list.js) 目前無「紅蘿蔔濃湯好了」錄音，會自動改用平板 TTS 語音）。

7. **PWA 離線快取更新（[`sw.js`](sw.js)）**
   - 套用完成後，請把 `./games/town/img/*.png` 共 44 個路徑全部加進 `sw.js` 的 `FILES` 陣列，並將 `CACHE` 版本號從 `'games-v35'` 遞增（例如 `'games-v36'`），確保平板離線模式也能載入全部新圖。
