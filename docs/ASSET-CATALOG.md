# 素材索引（自動產生）

> ⚠️ 這份檔案由 `python3 tools/assets/catalog.py` 產生，**請不要手動修改**；改了圖片重跑一次就會更新。
> 縮圖總覽在 [`docs/assets/`](assets/)，每個遊戲一張（棋盤格表示透明、圖片底部對齊）；遊戲封面 `icons/covers/` 和共用 `common/` 各自一類。
> 掃描範圍：`games/`、`common/`、`icons/covers/`。

共 **383** 張圖、17 個資料夾、合計 19.7 MB。

## 總覽

| 所屬 | 張數 | 大小 | 縮圖總覽 | 其他遊戲有用到 |
|---|---:|---:|---|---|
| 動物小屋 `animal-home` | 13 | 531 KB | [animal-home.jpg](assets/animal-home.jpg) | — |
| 沙灘玩沙 `beach` | 9 | 401 KB | [beach.jpg](assets/beach.jpg) | — |
| 顏色實驗室 `color-lab` | 8 | 363 KB | [color-lab.jpg](assets/color-lab.jpg) | — |
| 塗鴉上色 `coloring` | 14 | 153 KB | [coloring.jpg](assets/coloring.jpg) | — |
| 恐龍樂園 `dino` | 90 | 5.3 MB | [dino.jpg](assets/dino.jpg) | — |
| 骨牌連鎖 `domino` | 2 | 114 KB | [domino.jpg](assets/domino.jpg) | — |
| 神奇磁鐵 `magnet` | 6 | 186 KB | [magnet.jpg](assets/magnet.jpg) | — |
| 擠牛奶 `milk` | 8 | 522 KB | [milk.jpg](assets/milk.jpg) | — |
| 港口大吊車 `port` | 10 | 209 KB | [port.jpg](assets/port.jpg) | — |
| 小河工程師 `river` | 17 | 916 KB | [river.jpg](assets/river.jpg) | — |
| 小蛇吃水果 `snake` | 8 | 533 KB | [snake.jpg](assets/snake.jpg) | — |
| 歪歪滾球 `tilt` | 4 | 268 KB | [tilt.jpg](assets/tilt.jpg) | — |
| 動物小鎮 `town` | 150 | 8.2 MB | [town.jpg](assets/town.jpg) | airport, animal-home, bath, beach, cars, color-lab, domino, garden, lineup, magnet, mail, pet, river, snake, tidy-house, traffic, tunnel, weather |
| 紅綠燈過馬路 `traffic` | 14 | 563 KB | [traffic.jpg](assets/traffic.jpg) | — |
| 隧道猜猜看 `tunnel` | 1 | 1 KB | [tunnel.jpg](assets/tunnel.jpg) | — |
| 天氣魔法師 `weather` | 9 | 452 KB | [weather.jpg](assets/weather.jpg) | — |
| 遊戲封面 `icons/covers/` | 20 | 1.1 MB | [_covers.jpg](assets/_covers.jpg) | 首頁 |

## 重複的圖片（內容完全相同）

沒有。

## 需要注意

跟 CLAUDE.md 圖片規格不同的地方，只是提醒；有些是刻意的（例如塗鴉上色的著色頁是 1000×1000 白底線稿）。

- `games/coloring/img/page-bus.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-butterfly.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-car.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-cat.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-dinosaur.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-dog.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-excavator.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-fire-truck.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-fish.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-house.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-sun.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-train.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-tulip.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/coloring/img/page-turtle.png`：1000×1000（規格 512×512）；無透明（規格是透明背景）
- `games/port/img/crane-frame.png`：1024×512（規格 512×512）
- `games/port/img/crane-spreader.png`：512×256（規格 512×512）
- `games/port/img/ship.png`：1024×512（規格 512×512）

## 明細

欄位說明：
- **內容範圍**：不透明像素的外框（左,上,右,下），程式裁切、對齊會用到；底部 512 表示貼齊下緣。
- **其他遊戲**：寫死路徑的引用直接列出；後面有「?」的是用檔名字串比對到的（程式動態組檔名），僅供參考。

### 動物小屋（`games/animal-home/`）

<!-- sheet animal-home 1a8cbe66692a8e92 -->
縮圖總覽：[assets/animal-home.jpg](assets/animal-home.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/animal-home/img/bed.png" width="48"> | bed.png | `games/animal-home/img/bed.png` | 512×512 | 21 KB | 透明（65% 透明） | 22,176,492,512 | — |  |
| <img src="../games/animal-home/img/cat-sit.png" width="48"> | cat-sit.png | `games/animal-home/img/cat-sit.png` | 512×512 | 63 KB | 透明（66% 透明） | 85,55,450,511 | — |  |
| <img src="../games/animal-home/img/cat-sleep.png" width="48"> | cat-sleep.png | `games/animal-home/img/cat-sleep.png` | 512×512 | 56 KB | 透明（68% 透明） | 50,248,465,512 | — |  |
| <img src="../games/animal-home/img/dog-sit.png" width="48"> | dog-sit.png | `games/animal-home/img/dog-sit.png` | 512×512 | 64 KB | 透明（65% 透明） | 64,77,451,512 | — |  |
| <img src="../games/animal-home/img/dog-sleep.png" width="48"> | dog-sleep.png | `games/animal-home/img/dog-sleep.png` | 512×512 | 54 KB | 透明（69% 透明） | 35,258,478,512 | — |  |
| <img src="../games/animal-home/img/fridge-closed.png" width="48"> | fridge-closed.png | `games/animal-home/img/fridge-closed.png` | 512×512 | 20 KB | 透明（51% 透明） | 108,54,404,511 | — |  |
| <img src="../games/animal-home/img/fridge-open.png" width="48"> | fridge-open.png | `games/animal-home/img/fridge-open.png` | 512×512 | 26 KB | 透明（36% 透明） | 108,54,500,511 | — |  |
| <img src="../games/animal-home/img/lamp.png" width="48"> | lamp.png | `games/animal-home/img/lamp.png` | 512×512 | 45 KB | 透明（71% 透明） | 112,76,400,512 | — |  |
| <img src="../games/animal-home/img/quilt.png" width="48"> | quilt.png | `games/animal-home/img/quilt.png` | 512×512 | 20 KB | 透明（83% 透明） | 60,311,352,470 | — |  |
| <img src="../games/animal-home/img/rug.png" width="48"> | rug.png | `games/animal-home/img/rug.png` | 512×512 | 62 KB | 透明（74% 透明） | 15,324,497,512 | — |  |
| <img src="../games/animal-home/img/sofa-front.png" width="48"> | sofa-front.png | `games/animal-home/img/sofa-front.png` | 512×512 | 19 KB | 透明（76% 透明） | 16,286,496,512 | — |  |
| <img src="../games/animal-home/img/sofa.png" width="48"> | sofa.png | `games/animal-home/img/sofa.png` | 512×512 | 38 KB | 透明（46% 透明） | 16,126,496,511 | — |  |
| <img src="../games/animal-home/img/tub-front.png" width="48"> | tub-front.png | `games/animal-home/img/tub-front.png` | 512×512 | 44 KB | 透明（68% 透明） | 24,218,488,493 | — |  |

### 沙灘玩沙（`games/beach/`）

<!-- sheet beach 1534d7441cfe107d -->
縮圖總覽：[assets/beach.jpg](assets/beach.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/beach/img/bucket.png" width="48"> | bucket.png | `games/beach/img/bucket.png` | 512×512 | 57 KB | 透明（58% 透明） | 76,48,436,512 | — |  |
| <img src="../games/beach/img/castle-wet.png" width="48"> | castle-wet.png | `games/beach/img/castle-wet.png` | 512×512 | 35 KB | 透明（54% 透明） | 36,126,476,512 | — |  |
| <img src="../games/beach/img/castle-worn.png" width="48"> | castle-worn.png | `games/beach/img/castle-worn.png` | 512×512 | 28 KB | 透明（69% 透明） | 40,224,472,512 | — |  |
| <img src="../games/beach/img/castle.png" width="48"> | castle.png | `games/beach/img/castle.png` | 512×512 | 30 KB | 透明（54% 透明） | 52,126,460,512 | — |  |
| <img src="../games/beach/img/crab.png" width="48"> | crab.png | `games/beach/img/crab.png` | 512×512 | 84 KB | 透明（55% 透明） | 35,87,477,507 | — |  |
| <img src="../games/beach/img/dump-truck-empty.png" width="48"> | dump-truck-empty.png | `games/beach/img/dump-truck-empty.png` | 512×512 | 51 KB | 透明（58% 透明） | 25,206,487,493 | — |  |
| <img src="../games/beach/img/flag.png" width="48"> | flag.png | `games/beach/img/flag.png` | 512×512 | 17 KB | 透明（86% 透明） | 228,54,466,512 | — |  |
| <img src="../games/beach/img/shell.png" width="48"> | shell.png | `games/beach/img/shell.png` | 512×512 | 62 KB | 透明（54% 透明） | 50,96,462,512 | — |  |
| <img src="../games/beach/img/spade.png" width="48"> | spade.png | `games/beach/img/spade.png` | 512×512 | 37 KB | 透明（70% 透明） | 134,54,378,512 | — |  |

### 顏色實驗室（`games/color-lab/`）

<!-- sheet color-lab b23eb64f4facd3a4 -->
縮圖總覽：[assets/color-lab.jpg](assets/color-lab.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/color-lab/img/berry.png" width="48"> | berry.png | `games/color-lab/img/berry.png` | 512×512 | 69 KB | 透明（48% 透明） | 38,108,464,512 | — |  |
| <img src="../games/color-lab/img/bottle.png" width="48"> | bottle.png | `games/color-lab/img/bottle.png` | 512×512 | 22 KB | 透明（60% 透明） | 112,45,400,512 | — |  |
| <img src="../games/color-lab/img/bowl.png" width="48"> | bowl.png | `games/color-lab/img/bowl.png` | 512×512 | 71 KB | 透明（54% 透明） | 34,166,478,509 | — |  |
| <img src="../games/color-lab/img/foam.png" width="48"> | foam.png | `games/color-lab/img/foam.png` | 512×512 | 47 KB | 透明（56% 透明） | 42,97,470,512 | — |  |
| <img src="../games/color-lab/img/print-mask.png" width="48"> | print-mask.png | `games/color-lab/img/print-mask.png` | 512×512 | 15 KB | 透明（73% 透明） | 74,89,438,441 | — |  |
| <img src="../games/color-lab/img/tap.png" width="48"> | tap.png | `games/color-lab/img/tap.png` | 512×512 | 43 KB | 透明（68% 透明） | 90,87,454,512 | — |  |
| <img src="../games/color-lab/img/toy-mask.png" width="48"> | toy-mask.png | `games/color-lab/img/toy-mask.png` | 512×512 | 14 KB | 透明（58% 透明） | 39,97,481,501 | — |  |
| <img src="../games/color-lab/img/toy-outline.png" width="48"> | toy-outline.png | `games/color-lab/img/toy-outline.png` | 512×512 | 81 KB | 透明（72% 透明） | 33,90,489,508 | — |  |

### 塗鴉上色（`games/coloring/`）

<!-- sheet coloring e34f89ad7999047e -->
縮圖總覽：[assets/coloring.jpg](assets/coloring.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/coloring/img/page-bus.png" width="48"> | page-bus.png | `games/coloring/img/page-bus.png` | 1000×1000 | 9 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-butterfly.png" width="48"> | page-butterfly.png | `games/coloring/img/page-butterfly.png` | 1000×1000 | 14 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-car.png" width="48"> | page-car.png | `games/coloring/img/page-car.png` | 1000×1000 | 10 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-cat.png" width="48"> | page-cat.png | `games/coloring/img/page-cat.png` | 1000×1000 | 11 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-dinosaur.png" width="48"> | page-dinosaur.png | `games/coloring/img/page-dinosaur.png` | 1000×1000 | 11 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-dog.png" width="48"> | page-dog.png | `games/coloring/img/page-dog.png` | 1000×1000 | 11 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-excavator.png" width="48"> | page-excavator.png | `games/coloring/img/page-excavator.png` | 1000×1000 | 10 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-fire-truck.png" width="48"> | page-fire-truck.png | `games/coloring/img/page-fire-truck.png` | 1000×1000 | 9 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-fish.png" width="48"> | page-fish.png | `games/coloring/img/page-fish.png` | 1000×1000 | 12 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-house.png" width="48"> | page-house.png | `games/coloring/img/page-house.png` | 1000×1000 | 10 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-sun.png" width="48"> | page-sun.png | `games/coloring/img/page-sun.png` | 1000×1000 | 14 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-train.png" width="48"> | page-train.png | `games/coloring/img/page-train.png` | 1000×1000 | 11 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-tulip.png" width="48"> | page-tulip.png | `games/coloring/img/page-tulip.png` | 1000×1000 | 11 KB | 無透明 | — | — |  |
| <img src="../games/coloring/img/page-turtle.png" width="48"> | page-turtle.png | `games/coloring/img/page-turtle.png` | 1000×1000 | 9 KB | 無透明 | — | — |  |

### 恐龍樂園（`games/dino/`）

<!-- sheet dino 3b437a6e14e589c4 -->
縮圖總覽：[assets/dino.jpg](assets/dino.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/dino/img/allosaurus.png" width="48"> | allosaurus.png | `games/dino/img/allosaurus.png` | 512×512 | 58 KB | 透明（75% 透明） | 20,75,492,492 | — |  |
| <img src="../games/dino/img/ankylosaurus.png" width="48"> | ankylosaurus.png | `games/dino/img/ankylosaurus.png` | 512×512 | 58 KB | 透明（80% 透明） | 20,277,492,492 | — |  |
| <img src="../games/dino/img/apatosaurus.png" width="48"> | apatosaurus.png | `games/dino/img/apatosaurus.png` | 512×512 | 49 KB | 透明（81% 透明） | 20,152,492,492 | — |  |
| <img src="../games/dino/img/baby-allosaurus.png" width="48"> | baby-allosaurus.png | `games/dino/img/baby-allosaurus.png` | 512×512 | 47 KB | 透明（79% 透明） | 57,87,455,492 | — |  |
| <img src="../games/dino/img/baby-ankylosaurus.png" width="48"> | baby-ankylosaurus.png | `games/dino/img/baby-ankylosaurus.png` | 512×512 | 57 KB | 透明（79% 透明） | 54,204,459,492 | — |  |
| <img src="../games/dino/img/baby-apatosaurus.png" width="48"> | baby-apatosaurus.png | `games/dino/img/baby-apatosaurus.png` | 512×512 | 42 KB | 透明（82% 透明） | 49,161,464,492 | — |  |
| <img src="../games/dino/img/baby-brontosaurus.png" width="48"> | baby-brontosaurus.png | `games/dino/img/baby-brontosaurus.png` | 512×512 | 46 KB | 透明（80% 透明） | 54,117,458,492 | — |  |
| <img src="../games/dino/img/baby-dilophosaurus.png" width="48"> | baby-dilophosaurus.png | `games/dino/img/baby-dilophosaurus.png` | 512×512 | 49 KB | 透明（79% 透明） | 61,88,451,492 | — |  |
| <img src="../games/dino/img/baby-dimetrodon.png" width="48"> | baby-dimetrodon.png | `games/dino/img/baby-dimetrodon.png` | 512×512 | 56 KB | 透明（74% 透明） | 54,170,458,492 | — |  |
| <img src="../games/dino/img/baby-diplodocus.png" width="48"> | baby-diplodocus.png | `games/dino/img/baby-diplodocus.png` | 512×512 | 38 KB | 透明（86% 透明） | 54,235,458,492 | — |  |
| <img src="../games/dino/img/baby-gallimimus.png" width="48"> | baby-gallimimus.png | `games/dino/img/baby-gallimimus.png` | 512×512 | 45 KB | 透明（86% 透明） | 70,88,443,492 | — |  |
| <img src="../games/dino/img/baby-giganotosaurus.png" width="48"> | baby-giganotosaurus.png | `games/dino/img/baby-giganotosaurus.png` | 512×512 | 51 KB | 透明（79% 透明） | 53,106,459,492 | — |  |
| <img src="../games/dino/img/baby-guanlong.png" width="48"> | baby-guanlong.png | `games/dino/img/baby-guanlong.png` | 512×512 | 49 KB | 透明（81% 透明） | 84,88,428,492 | — |  |
| <img src="../games/dino/img/baby-iguanodon.png" width="48"> | baby-iguanodon.png | `games/dino/img/baby-iguanodon.png` | 512×512 | 53 KB | 透明（76% 透明） | 53,98,459,492 | — |  |
| <img src="../games/dino/img/baby-maiasaura.png" width="48"> | baby-maiasaura.png | `games/dino/img/baby-maiasaura.png` | 512×512 | 47 KB | 透明（79% 透明） | 46,222,466,492 | — |  |
| <img src="../games/dino/img/baby-oviraptor.png" width="48"> | baby-oviraptor.png | `games/dino/img/baby-oviraptor.png` | 512×512 | 57 KB | 透明（78% 透明） | 54,87,459,492 | — |  |
| <img src="../games/dino/img/baby-pachycephalosaurus.png" width="48"> | baby-pachycephalosaurus.png | `games/dino/img/baby-pachycephalosaurus.png` | 512×512 | 49 KB | 透明（78% 透明） | 53,95,459,492 | — |  |
| <img src="../games/dino/img/baby-parasaurolophus.png" width="48"> | baby-parasaurolophus.png | `games/dino/img/baby-parasaurolophus.png` | 512×512 | 47 KB | 透明（80% 透明） | 86,88,426,492 | — |  |
| <img src="../games/dino/img/baby-plesiosaurus.png" width="48"> | baby-plesiosaurus.png | `games/dino/img/baby-plesiosaurus.png` | 512×512 | 46 KB | 透明（80% 透明） | 49,85,463,492 | — |  |
| <img src="../games/dino/img/baby-protoceratops.png" width="48"> | baby-protoceratops.png | `games/dino/img/baby-protoceratops.png` | 512×512 | 44 KB | 透明（80% 透明） | 64,240,448,492 | — |  |
| <img src="../games/dino/img/baby-psittacosaurus.png" width="48"> | baby-psittacosaurus.png | `games/dino/img/baby-psittacosaurus.png` | 512×512 | 50 KB | 透明（79% 透明） | 60,131,452,492 | — |  |
| <img src="../games/dino/img/baby-pterodactyl.png" width="48"> | baby-pterodactyl.png | `games/dino/img/baby-pterodactyl.png` | 512×512 | 59 KB | 透明（81% 透明） | 53,125,459,492 | — |  |
| <img src="../games/dino/img/baby-spinosaurus.png" width="48"> | baby-spinosaurus.png | `games/dino/img/baby-spinosaurus.png` | 512×512 | 52 KB | 透明（79% 透明） | 54,182,458,492 | — |  |
| <img src="../games/dino/img/baby-stegosaurus.png" width="48"> | baby-stegosaurus.png | `games/dino/img/baby-stegosaurus.png` | 512×512 | 57 KB | 透明（77% 透明） | 54,198,458,492 | — |  |
| <img src="../games/dino/img/baby-styracosaurus.png" width="48"> | baby-styracosaurus.png | `games/dino/img/baby-styracosaurus.png` | 512×512 | 64 KB | 透明（74% 透明） | 53,132,459,492 | — |  |
| <img src="../games/dino/img/baby-t-rex.png" width="48"> | baby-t-rex.png | `games/dino/img/baby-t-rex.png` | 512×512 | 50 KB | 透明（80% 透明） | 53,100,459,492 | — |  |
| <img src="../games/dino/img/baby-therizinosaurus.png" width="48"> | baby-therizinosaurus.png | `games/dino/img/baby-therizinosaurus.png` | 512×512 | 54 KB | 透明（80% 透明） | 58,88,454,492 | — |  |
| <img src="../games/dino/img/baby-triceratops.png" width="48"> | baby-triceratops.png | `games/dino/img/baby-triceratops.png` | 512×512 | 54 KB | 透明（76% 透明） | 54,200,458,492 | — |  |
| <img src="../games/dino/img/baby-tuojiangosaurus.png" width="48"> | baby-tuojiangosaurus.png | `games/dino/img/baby-tuojiangosaurus.png` | 512×512 | 60 KB | 透明（79% 透明） | 54,193,458,492 | — |  |
| <img src="../games/dino/img/baby-velociraptor.png" width="48"> | baby-velociraptor.png | `games/dino/img/baby-velociraptor.png` | 512×512 | 52 KB | 透明（83% 透明） | 54,141,458,492 | — |  |
| <img src="../games/dino/img/brontosaurus.png" width="48"> | brontosaurus.png | `games/dino/img/brontosaurus.png` | 512×512 | 57 KB | 透明（76% 透明） | 19,25,493,492 | — |  |
| <img src="../games/dino/img/brush.png" width="48"> | brush.png | `games/dino/img/brush.png` | 512×512 | 57 KB | 透明（79% 透明） | 41,55,471,494 | — |  |
| <img src="../games/dino/img/dilophosaurus.png" width="48"> | dilophosaurus.png | `games/dino/img/dilophosaurus.png` | 512×512 | 59 KB | 透明（76% 透明） | 20,69,492,492 | — |  |
| <img src="../games/dino/img/dimetrodon.png" width="48"> | dimetrodon.png | `games/dino/img/dimetrodon.png` | 512×512 | 68 KB | 透明（68% 透明） | 20,138,492,492 | — |  |
| <img src="../games/dino/img/diplodocus.png" width="48"> | diplodocus.png | `games/dino/img/diplodocus.png` | 512×512 | 37 KB | 透明（86% 透明） | 18,305,494,492 | — |  |
| <img src="../games/dino/img/egg-crack.png" width="48"> | egg-crack.png | `games/dino/img/egg-crack.png` | 512×512 | 56 KB | 透明（62% 透明） | 107,70,405,494 | — |  |
| <img src="../games/dino/img/egg-open.png" width="48"> | egg-open.png | `games/dino/img/egg-open.png` | 512×512 | 32 KB | 透明（79% 透明） | 107,258,405,494 | — |  |
| <img src="../games/dino/img/egg.png" width="48"> | egg.png | `games/dino/img/egg.png` | 512×512 | 42 KB | 透明（62% 透明） | 107,70,405,494 | — |  |
| <img src="../games/dino/img/fossil-allosaurus.png" width="48"> | fossil-allosaurus.png | `games/dino/img/fossil-allosaurus.png` | 512×512 | 78 KB | 透明（90% 透明） | 20,74,492,493 | — |  |
| <img src="../games/dino/img/fossil-ankylosaurus.png" width="48"> | fossil-ankylosaurus.png | `games/dino/img/fossil-ankylosaurus.png` | 512×512 | 69 KB | 透明（89% 透明） | 20,278,493,493 | — |  |
| <img src="../games/dino/img/fossil-apatosaurus.png" width="48"> | fossil-apatosaurus.png | `games/dino/img/fossil-apatosaurus.png` | 512×512 | 64 KB | 透明（91% 透明） | 20,154,492,493 | — |  |
| <img src="../games/dino/img/fossil-brontosaurus.png" width="48"> | fossil-brontosaurus.png | `games/dino/img/fossil-brontosaurus.png` | 512×512 | 77 KB | 透明（88% 透明） | 20,20,493,493 | — |  |
| <img src="../games/dino/img/fossil-dilophosaurus.png" width="48"> | fossil-dilophosaurus.png | `games/dino/img/fossil-dilophosaurus.png` | 512×512 | 71 KB | 透明（89% 透明） | 20,70,493,493 | — |  |
| <img src="../games/dino/img/fossil-dimetrodon.png" width="48"> | fossil-dimetrodon.png | `games/dino/img/fossil-dimetrodon.png` | 512×512 | 88 KB | 透明（87% 透明） | 20,137,493,493 | — |  |
| <img src="../games/dino/img/fossil-diplodocus.png" width="48"> | fossil-diplodocus.png | `games/dino/img/fossil-diplodocus.png` | 512×512 | 49 KB | 透明（93% 透明） | 18,318,494,492 | — |  |
| <img src="../games/dino/img/fossil-gallimimus.png" width="48"> | fossil-gallimimus.png | `games/dino/img/fossil-gallimimus.png` | 512×512 | 59 KB | 透明（92% 透明） | 20,41,492,493 | — |  |
| <img src="../games/dino/img/fossil-giganotosaurus.png" width="48"> | fossil-giganotosaurus.png | `games/dino/img/fossil-giganotosaurus.png` | 512×512 | 72 KB | 透明（89% 透明） | 16,90,496,493 | — |  |
| <img src="../games/dino/img/fossil-guanlong.png" width="48"> | fossil-guanlong.png | `games/dino/img/fossil-guanlong.png` | 512×512 | 81 KB | 透明（87% 透明） | 27,19,485,493 | — |  |
| <img src="../games/dino/img/fossil-iguanodon.png" width="48"> | fossil-iguanodon.png | `games/dino/img/fossil-iguanodon.png` | 512×512 | 77 KB | 透明（89% 透明） | 20,102,493,493 | — |  |
| <img src="../games/dino/img/fossil-maiasaura.png" width="48"> | fossil-maiasaura.png | `games/dino/img/fossil-maiasaura.png` | 512×512 | 60 KB | 透明（91% 透明） | 20,264,492,493 | — |  |
| <img src="../games/dino/img/fossil-oviraptor.png" width="48"> | fossil-oviraptor.png | `games/dino/img/fossil-oviraptor.png` | 512×512 | 78 KB | 透明（88% 透明） | 33,19,479,493 | — |  |
| <img src="../games/dino/img/fossil-pachycephalosaurus.png" width="48"> | fossil-pachycephalosaurus.png | `games/dino/img/fossil-pachycephalosaurus.png` | 512×512 | 70 KB | 透明（89% 透明） | 20,99,493,493 | — |  |
| <img src="../games/dino/img/fossil-parasaurolophus.png" width="48"> | fossil-parasaurolophus.png | `games/dino/img/fossil-parasaurolophus.png` | 512×512 | 84 KB | 透明（88% 透明） | 36,19,476,493 | — |  |
| <img src="../games/dino/img/fossil-plesiosaurus.png" width="48"> | fossil-plesiosaurus.png | `games/dino/img/fossil-plesiosaurus.png` | 512×512 | 67 KB | 透明（92% 透明） | 19,55,492,492 | — |  |
| <img src="../games/dino/img/fossil-protoceratops.png" width="48"> | fossil-protoceratops.png | `games/dino/img/fossil-protoceratops.png` | 512×512 | 61 KB | 透明（89% 透明） | 38,255,474,492 | — |  |
| <img src="../games/dino/img/fossil-psittacosaurus.png" width="48"> | fossil-psittacosaurus.png | `games/dino/img/fossil-psittacosaurus.png` | 512×512 | 70 KB | 透明（89% 透明） | 32,115,481,493 | — |  |
| <img src="../games/dino/img/fossil-pterodactyl.png" width="48"> | fossil-pterodactyl.png | `games/dino/img/fossil-pterodactyl.png` | 512×512 | 67 KB | 透明（90% 透明） | 20,87,492,492 | — |  |
| <img src="../games/dino/img/fossil-spinosaurus.png" width="48"> | fossil-spinosaurus.png | `games/dino/img/fossil-spinosaurus.png` | 512×512 | 73 KB | 透明（89% 透明） | 20,157,492,493 | — |  |
| <img src="../games/dino/img/fossil-stegosaurus.png" width="48"> | fossil-stegosaurus.png | `games/dino/img/fossil-stegosaurus.png` | 512×512 | 91 KB | 透明（85% 透明） | 20,194,492,493 | — |  |
| <img src="../games/dino/img/fossil-styracosaurus.png" width="48"> | fossil-styracosaurus.png | `games/dino/img/fossil-styracosaurus.png` | 512×512 | 95 KB | 透明（82% 透明） | 20,112,493,493 | — |  |
| <img src="../games/dino/img/fossil-t-rex.png" width="48"> | fossil-t-rex.png | `games/dino/img/fossil-t-rex.png` | 512×512 | 72 KB | 透明（88% 透明） | 20,81,493,493 | — |  |
| <img src="../games/dino/img/fossil-therizinosaurus.png" width="48"> | fossil-therizinosaurus.png | `games/dino/img/fossil-therizinosaurus.png` | 512×512 | 88 KB | 透明（89% 透明） | 20,48,493,493 | — |  |
| <img src="../games/dino/img/fossil-triceratops.png" width="48"> | fossil-triceratops.png | `games/dino/img/fossil-triceratops.png` | 512×512 | 82 KB | 透明（83% 透明） | 20,174,493,493 | — |  |
| <img src="../games/dino/img/fossil-tuojiangosaurus.png" width="48"> | fossil-tuojiangosaurus.png | `games/dino/img/fossil-tuojiangosaurus.png` | 512×512 | 96 KB | 透明（87% 透明） | 20,186,492,493 | — |  |
| <img src="../games/dino/img/fossil-velociraptor.png" width="48"> | fossil-velociraptor.png | `games/dino/img/fossil-velociraptor.png` | 512×512 | 71 KB | 透明（90% 透明） | 19,125,493,493 | — |  |
| <img src="../games/dino/img/gallimimus.png" width="48"> | gallimimus.png | `games/dino/img/gallimimus.png` | 512×512 | 54 KB | 透明（83% 透明） | 20,37,492,492 | — |  |
| <img src="../games/dino/img/giganotosaurus.png" width="48"> | giganotosaurus.png | `games/dino/img/giganotosaurus.png` | 512×512 | 56 KB | 透明（75% 透明） | 16,93,496,492 | — |  |
| <img src="../games/dino/img/guanlong.png" width="48"> | guanlong.png | `games/dino/img/guanlong.png` | 512×512 | 68 KB | 透明（74% 透明） | 29,19,483,492 | — |  |
| <img src="../games/dino/img/iguanodon.png" width="48"> | iguanodon.png | `games/dino/img/iguanodon.png` | 512×512 | 60 KB | 透明（75% 透明） | 19,102,493,492 | — |  |
| <img src="../games/dino/img/maiasaura.png" width="48"> | maiasaura.png | `games/dino/img/maiasaura.png` | 512×512 | 47 KB | 透明（79% 透明） | 20,258,492,492 | — |  |
| <img src="../games/dino/img/nest.png" width="48"> | nest.png | `games/dino/img/nest.png` | 512×512 | 60 KB | 透明（69% 透明） | 26,258,486,493 | — |  |
| <img src="../games/dino/img/oviraptor.png" width="48"> | oviraptor.png | `games/dino/img/oviraptor.png` | 512×512 | 67 KB | 透明（76% 透明） | 20,50,493,492 | — |  |
| <img src="../games/dino/img/pachycephalosaurus.png" width="48"> | pachycephalosaurus.png | `games/dino/img/pachycephalosaurus.png` | 512×512 | 56 KB | 透明（78% 透明） | 19,98,493,492 | — |  |
| <img src="../games/dino/img/palm-tree.png" width="48"> | palm-tree.png | `games/dino/img/palm-tree.png` | 512×512 | 65 KB | 透明（68% 透明） | 29,30,483,494 | — |  |
| <img src="../games/dino/img/parasaurolophus.png" width="48"> | parasaurolophus.png | `games/dino/img/parasaurolophus.png` | 512×512 | 65 KB | 透明（74% 透明） | 35,19,477,492 | — |  |
| <img src="../games/dino/img/plesiosaurus.png" width="48"> | plesiosaurus.png | `games/dino/img/plesiosaurus.png` | 512×512 | 56 KB | 透明（77% 透明） | 20,48,492,492 | — |  |
| <img src="../games/dino/img/protoceratops.png" width="48"> | protoceratops.png | `games/dino/img/protoceratops.png` | 512×512 | 48 KB | 透明（79% 透明） | 38,253,474,492 | — |  |
| <img src="../games/dino/img/psittacosaurus.png" width="48"> | psittacosaurus.png | `games/dino/img/psittacosaurus.png` | 512×512 | 59 KB | 透明（77% 透明） | 32,115,481,492 | — |  |
| <img src="../games/dino/img/pterodactyl.png" width="48"> | pterodactyl.png | `games/dino/img/pterodactyl.png` | 512×512 | 65 KB | 透明（79% 透明） | 20,100,492,492 | — |  |
| <img src="../games/dino/img/rock.png" width="48"> | rock.png | `games/dino/img/rock.png` | 512×512 | 35 KB | 透明（70% 透明） | 76,228,437,493 | — |  |
| <img src="../games/dino/img/shell.png" width="48"> | shell.png | `games/dino/img/shell.png` | 512×512 | 56 KB | 透明（71% 透明） | 65,189,447,493 | — |  |
| <img src="../games/dino/img/spinosaurus.png" width="48"> | spinosaurus.png | `games/dino/img/spinosaurus.png` | 512×512 | 64 KB | 透明（76% 透明） | 20,153,492,492 | — |  |
| <img src="../games/dino/img/stegosaurus.png" width="48"> | stegosaurus.png | `games/dino/img/stegosaurus.png` | 512×512 | 65 KB | 透明（73% 透明） | 20,192,492,492 | — |  |
| <img src="../games/dino/img/styracosaurus.png" width="48"> | styracosaurus.png | `games/dino/img/styracosaurus.png` | 512×512 | 78 KB | 透明（70% 透明） | 20,110,493,492 | — |  |
| <img src="../games/dino/img/t-rex.png" width="48"> | t-rex.png | `games/dino/img/t-rex.png` | 512×512 | 61 KB | 透明（77% 透明） | 20,82,492,492 | — |  |
| <img src="../games/dino/img/therizinosaurus.png" width="48"> | therizinosaurus.png | `games/dino/img/therizinosaurus.png` | 512×512 | 70 KB | 透明（76% 透明） | 19,56,492,492 | — |  |
| <img src="../games/dino/img/triceratops.png" width="48"> | triceratops.png | `games/dino/img/triceratops.png` | 512×512 | 66 KB | 透明（72% 透明） | 20,172,492,492 | — |  |
| <img src="../games/dino/img/tuojiangosaurus.png" width="48"> | tuojiangosaurus.png | `games/dino/img/tuojiangosaurus.png` | 512×512 | 69 KB | 透明（74% 透明） | 20,184,492,492 | — |  |
| <img src="../games/dino/img/velociraptor.png" width="48"> | velociraptor.png | `games/dino/img/velociraptor.png` | 512×512 | 60 KB | 透明（83% 透明） | 20,141,492,492 | — |  |
| <img src="../games/dino/img/volcano.png" width="48"> | volcano.png | `games/dino/img/volcano.png` | 512×512 | 47 KB | 透明（60% 透明） | 33,35,479,493 | — |  |

### 骨牌連鎖（`games/domino/`）

<!-- sheet domino dae547741939fbbc -->
縮圖總覽：[assets/domino.jpg](assets/domino.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/domino/img/balloon.png" width="48"> | balloon.png | `games/domino/img/balloon.png` | 512×512 | 41 KB | 透明（59% 透明） | 86,36,426,476 | — |  |
| <img src="../games/domino/img/rocket.png" width="48"> | rocket.png | `games/domino/img/rocket.png` | 512×512 | 74 KB | 透明（65% 透明） | 91,33,421,498 | — |  |

### 神奇磁鐵（`games/magnet/`）

<!-- sheet magnet e4a965043571e560 -->
縮圖總覽：[assets/magnet.jpg](assets/magnet.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/magnet/img/bar-frame.png" width="48"> | bar-frame.png | `games/magnet/img/bar-frame.png` | 512×512 | 19 KB | 透明（83% 透明） | 28,164,484,348 | — |  |
| <img src="../games/magnet/img/cart.png" width="48"> | cart.png | `games/magnet/img/cart.png` | 512×512 | 37 KB | 透明（67% 透明） | 22,230,490,512 | — |  |
| <img src="../games/magnet/img/iron-ring.png" width="48"> | iron-ring.png | `games/magnet/img/iron-ring.png` | 512×512 | 46 KB | 透明（64% 透明） | 70,70,442,442 | — |  |
| <img src="../games/magnet/img/iron-star.png" width="48"> | iron-star.png | `games/magnet/img/iron-star.png` | 512×512 | 32 KB | 透明（73% 透明） | 76,68,436,412 | — |  |
| <img src="../games/magnet/img/iron-tile.png" width="48"> | iron-tile.png | `games/magnet/img/iron-tile.png` | 512×512 | 23 KB | 透明（56% 透明） | 84,84,428,428 | — |  |
| <img src="../games/magnet/img/wood.png" width="48"> | wood.png | `games/magnet/img/wood.png` | 512×512 | 29 KB | 透明（55% 透明） | 56,190,456,512 | — |  |

### 擠牛奶（`games/milk/`）

<!-- sheet milk 36ecf2c9fb0e27fe -->
縮圖總覽：[assets/milk.jpg](assets/milk.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/milk/img/bottle-empty.png" width="48"> | bottle-empty.png | `games/milk/img/bottle-empty.png` | 512×512 | 22 KB | 透明（70% 透明） | 152,55,360,493 | — |  |
| <img src="../games/milk/img/bottle-full.png" width="48"> | bottle-full.png | `games/milk/img/bottle-full.png` | 512×512 | 25 KB | 透明（70% 透明） | 152,55,360,493 | — |  |
| <img src="../games/milk/img/bucket-empty.png" width="48"> | bucket-empty.png | `games/milk/img/bucket-empty.png` | 512×512 | 83 KB | 透明（48% 透明） | 55,79,457,495 | — |  |
| <img src="../games/milk/img/bucket-full.png" width="48"> | bucket-full.png | `games/milk/img/bucket-full.png` | 512×512 | 83 KB | 透明（48% 透明） | 55,79,457,495 | — |  |
| <img src="../games/milk/img/calf-drink.png" width="48"> | calf-drink.png | `games/milk/img/calf-drink.png` | 512×512 | 71 KB | 透明（70% 透明） | 61,142,451,493 | — |  |
| <img src="../games/milk/img/calf.png" width="48"> | calf.png | `games/milk/img/calf.png` | 512×512 | 70 KB | 透明（70% 透明） | 61,142,451,493 | — |  |
| <img src="../games/milk/img/cow-happy.png" width="48"> | cow-happy.png | `games/milk/img/cow-happy.png` | 512×512 | 84 KB | 透明（56% 透明） | 46,69,489,493 | — |  |
| <img src="../games/milk/img/cow.png" width="48"> | cow.png | `games/milk/img/cow.png` | 512×512 | 83 KB | 透明（56% 透明） | 46,69,489,493 | — |  |

### 港口大吊車（`games/port/`）

<!-- sheet port 1b3074ad7b7239df -->
縮圖總覽：[assets/port.jpg](assets/port.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/port/img/container-blue.png" width="48"> | container-blue.png | `games/port/img/container-blue.png` | 512×512 | 13 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/container-green.png" width="48"> | container-green.png | `games/port/img/container-green.png` | 512×512 | 12 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/container-orange.png" width="48"> | container-orange.png | `games/port/img/container-orange.png` | 512×512 | 13 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/container-purple.png" width="48"> | container-purple.png | `games/port/img/container-purple.png` | 512×512 | 13 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/container-red.png" width="48"> | container-red.png | `games/port/img/container-red.png` | 512×512 | 12 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/container-yellow.png" width="48"> | container-yellow.png | `games/port/img/container-yellow.png` | 512×512 | 13 KB | 透明（52% 透明） | 9,255,503,509 | — |  |
| <img src="../games/port/img/crane-frame.png" width="48"> | crane-frame.png | `games/port/img/crane-frame.png` | 1024×512 | 24 KB | 透明（76% 透明） | 5,6,1019,509 | — |  |
| <img src="../games/port/img/crane-spreader.png" width="48"> | crane-spreader.png | `games/port/img/crane-spreader.png` | 512×256 | 16 KB | 透明（49% 透明） | 7,14,505,253 | — |  |
| <img src="../games/port/img/crane-trolley.png" width="48"> | crane-trolley.png | `games/port/img/crane-trolley.png` | 512×512 | 49 KB | 透明（45% 透明） | 70,37,442,503 | — |  |
| <img src="../games/port/img/ship.png" width="48"> | ship.png | `games/port/img/ship.png` | 1024×512 | 45 KB | 透明（60% 透明） | 44,85,981,509 | — |  |

### 小河工程師（`games/river/`）

<!-- sheet river f1ed56540dfc624c -->
縮圖總覽：[assets/river.jpg](assets/river.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/river/img/bloom.png" width="48"> | bloom.png | `games/river/img/bloom.png` | 512×512 | 75 KB | 透明（69% 透明） | 95,32,417,512 | — |  |
| <img src="../games/river/img/boat-back.png" width="48"> | boat-back.png | `games/river/img/boat-back.png` | 512×512 | 27 KB | 透明（67% 透明） | 26,273,486,494 | — |  |
| <img src="../games/river/img/boat-front.png" width="48"> | boat-front.png | `games/river/img/boat-front.png` | 512×512 | 40 KB | 透明（71% 透明） | 17,293,495,510 | — |  |
| <img src="../games/river/img/bud.png" width="48"> | bud.png | `games/river/img/bud.png` | 512×512 | 53 KB | 透明（79% 透明） | 95,88,417,512 | — |  |
| <img src="../games/river/img/dock.png" width="48"> | dock.png | `games/river/img/dock.png` | 512×512 | 17 KB | 透明（73% 透明） | 37,215,476,512 | — |  |
| <img src="../games/river/img/duck-mama.png" width="48"> | duck-mama.png | `games/river/img/duck-mama.png` | 512×512 | 73 KB | 透明（49% 透明） | 15,40,502,512 | — |  |
| <img src="../games/river/img/duck.png" width="48"> | duck.png | `games/river/img/duck.png` | 512×512 | 66 KB | 透明（58% 透明） | 30,85,482,512 | — |  |
| <img src="../games/river/img/frog-jump.png" width="48"> | frog-jump.png | `games/river/img/frog-jump.png` | 512×512 | 58 KB | 透明（72% 透明） | 23,104,478,504 | — |  |
| <img src="../games/river/img/leaf.png" width="48"> | leaf.png | `games/river/img/leaf.png` | 512×512 | 36 KB | 透明（73% 透明） | 55,124,460,390 | — |  |
| <img src="../games/river/img/log.png" width="48"> | log.png | `games/river/img/log.png` | 512×512 | 30 KB | 透明（74% 透明） | 30,128,480,336 | — |  |
| <img src="../games/river/img/rock.png" width="48"> | rock.png | `games/river/img/rock.png` | 512×512 | 45 KB | 透明（48% 透明） | 31,130,482,512 | — |  |
| <img src="../games/river/img/shovel.png" width="48"> | shovel.png | `games/river/img/shovel.png` | 512×512 | 38 KB | 透明（62% 透明） | 98,48,414,512 | — |  |
| <img src="../games/river/img/snail-hide.png" width="48"> | snail-hide.png | `games/river/img/snail-hide.png` | 512×512 | 46 KB | 透明（68% 透明） | 74,180,378,512 | — |  |
| <img src="../games/river/img/snail.png" width="48"> | snail.png | `games/river/img/snail.png` | 512×512 | 67 KB | 透明（54% 透明） | 39,173,485,512 | — |  |
| <img src="../games/river/img/stone-basket.png" width="48"> | stone-basket.png | `games/river/img/stone-basket.png` | 512×512 | 66 KB | 透明（57% 透明） | 53,142,459,512 | — |  |
| <img src="../games/river/img/stone.png" width="48"> | stone.png | `games/river/img/stone.png` | 512×512 | 29 KB | 透明（71% 透明） | 78,244,434,512 | — |  |
| <img src="../games/river/img/wheel.png" width="48"> | wheel.png | `games/river/img/wheel.png` | 512×512 | 148 KB | 透明（52% 透明） | 32,32,480,480 | — |  |

### 小蛇吃水果（`games/snake/`）

<!-- sheet snake 47fa798ca305c621 -->
縮圖總覽：[assets/snake.jpg](assets/snake.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/snake/img/blueberry.png" width="48"> | blueberry.png | `games/snake/img/blueberry.png` | 512×512 | 77 KB | 透明（50% 透明） | 32,106,480,495 | — |  |
| <img src="../games/snake/img/cherry.png" width="48"> | cherry.png | `games/snake/img/cherry.png` | 512×512 | 52 KB | 透明（66% 透明） | 44,47,468,495 | — |  |
| <img src="../games/snake/img/grapes.png" width="48"> | grapes.png | `games/snake/img/grapes.png` | 512×512 | 71 KB | 透明（69% 透明） | 104,45,408,495 | — |  |
| <img src="../games/snake/img/kiwi.png" width="48"> | kiwi.png | `games/snake/img/kiwi.png` | 512×512 | 77 KB | 透明（56% 透明） | 31,138,480,494 | — |  |
| <img src="../games/snake/img/lemon.png" width="48"> | lemon.png | `games/snake/img/lemon.png` | 512×512 | 44 KB | 透明（65% 透明） | 32,164,480,496 | — |  |
| <img src="../games/snake/img/pineapple.png" width="48"> | pineapple.png | `games/snake/img/pineapple.png` | 512×512 | 88 KB | 透明（66% 透明） | 95,37,417,495 | — |  |
| <img src="../games/snake/img/snake-head-eat.png" width="48"> | snake-head-eat.png | `games/snake/img/snake-head-eat.png` | 512×512 | 65 KB | 透明（59% 透明） | 69,75,443,437 | — |  |
| <img src="../games/snake/img/snake-head.png" width="48"> | snake-head.png | `games/snake/img/snake-head.png` | 512×512 | 60 KB | 透明（58% 透明） | 69,75,501,437 | — |  |

### 歪歪滾球（`games/tilt/`）

<!-- sheet tilt 2c4adc192ecea634 -->
縮圖總覽：[assets/tilt.jpg](assets/tilt.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/tilt/img/ball.png" width="48"> | ball.png | `games/tilt/img/ball.png` | 512×512 | 68 KB | 透明（49% 透明） | 49,49,463,463 | — |  |
| <img src="../games/tilt/img/hole-closed.png" width="48"> | hole-closed.png | `games/tilt/img/hole-closed.png` | 512×512 | 63 KB | 透明（70% 透明） | 97,97,415,415 | — |  |
| <img src="../games/tilt/img/hole-open.png" width="48"> | hole-open.png | `games/tilt/img/hole-open.png` | 512×512 | 85 KB | 透明（53% 透明） | 66,20,478,446 | — |  |
| <img src="../games/tilt/img/star.png" width="48"> | star.png | `games/tilt/img/star.png` | 512×512 | 52 KB | 透明（59% 透明） | 36,45,476,467 | — |  |

### 動物小鎮（`games/town/`）

<!-- sheet town d3ee3cb74fb0f6f8 -->
縮圖總覽：[assets/town.jpg](assets/town.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/town/img/ambulance.png" width="48"> | ambulance.png | `games/town/img/ambulance.png` | 512×512 | 51 KB | 透明（55% 透明） | 25,137,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/apple.png" width="48"> | apple.png | `games/town/img/apple.png` | 512×512 | 53 KB | 透明（53% 透明） | 69,38,443,474 | animal-home?, pet?, snake? |  |
| <img src="../games/town/img/ball.png" width="48"> | ball.png | `games/town/img/ball.png` | 512×512 | 59 KB | 透明（40% 透明） | 31,46,480,495 | animal-home?, domino?, pet?, tidy-house? |  |
| <img src="../games/town/img/banana.png" width="48"> | banana.png | `games/town/img/banana.png` | 512×512 | 57 KB | 透明（63% 透明） | 31,70,482,494 | color-lab, pet?, snake?, tidy-house? |  |
| <img src="../games/town/img/barn-closed.png" width="48"> | barn-closed.png | `games/town/img/barn-closed.png` | 512×512 | 62 KB | 透明（41% 透明） | 23,52,489,492 | — |  |
| <img src="../games/town/img/barn-open.png" width="48"> | barn-open.png | `games/town/img/barn-open.png` | 512×512 | 64 KB | 透明（39% 透明） | 23,52,489,492 | — |  |
| <img src="../games/town/img/bathtub.png" width="48"> | bathtub.png | `games/town/img/bathtub.png` | 512×512 | 55 KB | 透明（61% 透明） | 24,134,488,493 | animal-home?, pet? |  |
| <img src="../games/town/img/beans.png" width="48"> | beans.png | `games/town/img/beans.png` | 512×512 | 59 KB | 透明（65% 透明） | 31,181,481,495 | garden, pet? |  |
| <img src="../games/town/img/bear.png" width="48"> | bear.png | `games/town/img/bear.png` | 512×512 | 71 KB | 透明（55% 透明） | 41,46,470,494 | bath?, traffic? |  |
| <img src="../games/town/img/bicycle.png" width="48"> | bicycle.png | `games/town/img/bicycle.png` | 512×512 | 128 KB | 透明（73% 透明） | 26,40,486,492 | cars?, tunnel? |  |
| <img src="../games/town/img/bird-down.png" width="48"> | bird-down.png | `games/town/img/bird-down.png` | 512×512 | 54 KB | 透明（73% 透明） | 39,125,473,446 | — |  |
| <img src="../games/town/img/bird-up.png" width="48"> | bird-up.png | `games/town/img/bird-up.png` | 512×512 | 57 KB | 透明（70% 透明） | 39,66,473,394 | — |  |
| <img src="../games/town/img/bird.png" width="48"> | bird.png | `games/town/img/bird.png` | 512×512 | 58 KB | 透明（73% 透明） | 35,136,477,490 | — |  |
| <img src="../games/town/img/bone.png" width="48"> | bone.png | `games/town/img/bone.png` | 512×512 | 30 KB | 透明（82% 透明） | 33,242,479,492 | pet? |  |
| <img src="../games/town/img/book-blue.png" width="48"> | book-blue.png | `games/town/img/book-blue.png` | 512×512 | 19 KB | 透明（52% 透明） | 102,46,410,494 | tidy-house? |  |
| <img src="../games/town/img/book-green.png" width="48"> | book-green.png | `games/town/img/book-green.png` | 512×512 | 18 KB | 透明（52% 透明） | 102,46,410,494 | tidy-house? |  |
| <img src="../games/town/img/book-orange.png" width="48"> | book-orange.png | `games/town/img/book-orange.png` | 512×512 | 19 KB | 透明（52% 透明） | 102,46,410,494 | tidy-house? |  |
| <img src="../games/town/img/book-red.png" width="48"> | book-red.png | `games/town/img/book-red.png` | 512×512 | 18 KB | 透明（52% 透明） | 102,46,410,494 | tidy-house? |  |
| <img src="../games/town/img/bookshelf.png" width="48"> | bookshelf.png | `games/town/img/bookshelf.png` | 512×512 | 6 KB | 透明（26% 透明） | 26,26,486,494 | tidy-house |  |
| <img src="../games/town/img/bowl.png" width="48"> | bowl.png | `games/town/img/bowl.png` | 512×512 | 59 KB | 透明（54% 透明） | 31,143,481,495 | color-lab?, tidy-house? |  |
| <img src="../games/town/img/bread.png" width="48"> | bread.png | `games/town/img/bread.png` | 512×512 | 42 KB | 透明（39% 透明） | 38,49,474,463 | pet? |  |
| <img src="../games/town/img/bubbles.png" width="48"> | bubbles.png | `games/town/img/bubbles.png` | 512×512 | 72 KB | 透明（55% 透明） | 32,94,480,495 | pet? |  |
| <img src="../games/town/img/bulldozer.png" width="48"> | bulldozer.png | `games/town/img/bulldozer.png` | 512×512 | 41 KB | 透明（55% 透明） | 24,135,487,494 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/bus.png" width="48"> | bus.png | `games/town/img/bus.png` | 512×512 | 49 KB | 透明（61% 透明） | 36,208,477,491 | cars?, lineup?, traffic?, tunnel? |  |
| <img src="../games/town/img/cabbage.png" width="48"> | cabbage.png | `games/town/img/cabbage.png` | 512×512 | 66 KB | 透明（55% 透明） | 38,76,474,436 | pet? |  |
| <img src="../games/town/img/cake.png" width="48"> | cake.png | `games/town/img/cake.png` | 512×512 | 52 KB | 透明（56% 透明） | 38,56,474,456 | — |  |
| <img src="../games/town/img/camper-van.png" width="48"> | camper-van.png | `games/town/img/camper-van.png` | 512×512 | 56 KB | 透明（54% 透明） | 25,135,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/campfire-1.png" width="48"> | campfire-1.png | `games/town/img/campfire-1.png` | 512×512 | 64 KB | 透明（66% 透明） | 60,65,452,491 | — |  |
| <img src="../games/town/img/campfire-2.png" width="48"> | campfire-2.png | `games/town/img/campfire-2.png` | 512×512 | 64 KB | 透明（68% 透明） | 60,48,452,491 | — |  |
| <img src="../games/town/img/campfire-3.png" width="48"> | campfire-3.png | `games/town/img/campfire-3.png` | 512×512 | 64 KB | 透明（66% 透明） | 60,65,452,491 | — |  |
| <img src="../games/town/img/car.png" width="48"> | car.png | `games/town/img/car.png` | 512×512 | 49 KB | 透明（69% 透明） | 36,212,477,491 | cars?, domino?, lineup?, magnet?, tidy-house?, traffic?, tunnel?, weather? |  |
| <img src="../games/town/img/carrot-soup.png" width="48"> | carrot-soup.png | `games/town/img/carrot-soup.png` | 512×512 | 69 KB | 透明（57% 透明） | 37,88,475,424 | — |  |
| <img src="../games/town/img/carrot.png" width="48"> | carrot.png | `games/town/img/carrot.png` | 512×512 | 49 KB | 透明（73% 透明） | 38,41,473,471 | pet? |  |
| <img src="../games/town/img/cat.png" width="48"> | cat.png | `games/town/img/cat.png` | 512×512 | 76 KB | 透明（64% 透明） | 35,98,476,491 | airport?, animal-home?, bath?, mail?, pet?, traffic?, weather? |  |
| <img src="../games/town/img/cement-mixer.png" width="48"> | cement-mixer.png | `games/town/img/cement-mixer.png` | 512×512 | 71 KB | 透明（56% 透明） | 25,166,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/cheese.png" width="48"> | cheese.png | `games/town/img/cheese.png` | 512×512 | 46 KB | 透明（53% 透明） | 38,69,474,443 | — |  |
| <img src="../games/town/img/chick.png" width="48"> | chick.png | `games/town/img/chick.png` | 512×512 | 62 KB | 透明（63% 透明） | 59,45,453,492 | pet? |  |
| <img src="../games/town/img/chocolate.png" width="48"> | chocolate.png | `games/town/img/chocolate.png` | 512×512 | 56 KB | 透明（61% 透明） | 88,39,424,473 | — |  |
| <img src="../games/town/img/cloud.png" width="48"> | cloud.png | `games/town/img/cloud.png` | 512×512 | 29 KB | 透明（65% 透明） | 27,129,485,383 | garden?, tunnel?, weather? |  |
| <img src="../games/town/img/cocoa.png" width="48"> | cocoa.png | `games/town/img/cocoa.png` | 512×512 | 59 KB | 透明（67% 透明） | 89,40,422,473 | — |  |
| <img src="../games/town/img/cookie.png" width="48"> | cookie.png | `games/town/img/cookie.png` | 512×512 | 71 KB | 透明（42% 透明） | 40,37,472,475 | — |  |
| <img src="../games/town/img/corn.png" width="48"> | corn.png | `games/town/img/corn.png` | 512×512 | 59 KB | 透明（66% 透明） | 95,38,417,474 | pet? |  |
| <img src="../games/town/img/cow.png" width="48"> | cow.png | `games/town/img/cow.png` | 512×512 | 69 KB | 透明（68% 透明） | 35,118,477,491 | airport?, bath? |  |
| <img src="../games/town/img/crane-truck.png" width="48"> | crane-truck.png | `games/town/img/crane-truck.png` | 512×512 | 74 KB | 透明（63% 透明） | 25,108,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/cup.png" width="48"> | cup.png | `games/town/img/cup.png` | 512×512 | 36 KB | 透明（65% 透明） | 93,47,419,494 | tidy-house? |  |
| <img src="../games/town/img/dice.png" width="48"> | dice.png | `games/town/img/dice.png` | 512×512 | 49 KB | 透明（46% 透明） | 50,45,462,495 | tidy-house? |  |
| <img src="../games/town/img/dog-bed.png" width="48"> | dog-bed.png | `games/town/img/dog-bed.png` | 512×512 | 54 KB | 透明（60% 透明） | 33,209,479,493 | tidy-house |  |
| <img src="../games/town/img/dog.png" width="48"> | dog.png | `games/town/img/dog.png` | 512×512 | 69 KB | 透明（62% 透明） | 35,109,477,491 | airport?, animal-home?, bath?, mail?, pet?, tidy-house?, traffic?, weather? |  |
| <img src="../games/town/img/double-decker.png" width="48"> | double-decker.png | `games/town/img/double-decker.png` | 512×512 | 48 KB | 透明（42% 透明） | 25,104,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/drumstick.png" width="48"> | drumstick.png | `games/town/img/drumstick.png` | 512×512 | 43 KB | 透明（68% 透明） | 38,66,474,446 | — |  |
| <img src="../games/town/img/duck.png" width="48"> | duck.png | `games/town/img/duck.png` | 512×512 | 62 KB | 透明（68% 透明） | 35,82,477,492 | airport?, magnet?, river?, traffic? |  |
| <img src="../games/town/img/dump-truck.png" width="48"> | dump-truck.png | `games/town/img/dump-truck.png` | 512×512 | 61 KB | 透明（54% 透明） | 25,171,487,493 | beach?, cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/egg.png" width="48"> | egg.png | `games/town/img/egg.png` | 512×512 | 41 KB | 透明（58% 透明） | 93,38,419,474 | — |  |
| <img src="../games/town/img/elephant.png" width="48"> | elephant.png | `games/town/img/elephant.png` | 512×512 | 69 KB | 透明（65% 透明） | 33,149,479,493 | pet? |  |
| <img src="../games/town/img/excavator.png" width="48"> | excavator.png | `games/town/img/excavator.png` | 512×512 | 56 KB | 透明（61% 透明） | 24,119,487,494 | beach, cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/fire-truck.png" width="48"> | fire-truck.png | `games/town/img/fire-truck.png` | 512×512 | 42 KB | 透明（63% 透明） | 36,195,477,491 | cars?, domino?, lineup?, tunnel? |  |
| <img src="../games/town/img/fish-basket.png" width="48"> | fish-basket.png | `games/town/img/fish-basket.png` | 512×512 | 69 KB | 透明（42% 透明） | 36,76,476,494 | — |  |
| <img src="../games/town/img/fish.png" width="48"> | fish.png | `games/town/img/fish.png` | 512×512 | 54 KB | 透明（72% 透明） | 39,123,473,389 | pet? |  |
| <img src="../games/town/img/fishing-net.png" width="48"> | fishing-net.png | `games/town/img/fishing-net.png` | 512×512 | 53 KB | 透明（87% 透明） | 22,22,492,470 | — |  |
| <img src="../games/town/img/fishing-rod.png" width="48"> | fishing-rod.png | `games/town/img/fishing-rod.png` | 512×512 | 41 KB | 透明（90% 透明） | 38,50,478,492 | — |  |
| <img src="../games/town/img/fox.png" width="48"> | fox.png | `games/town/img/fox.png` | 512×512 | 66 KB | 透明（68% 透明） | 37,94,475,493 | traffic? |  |
| <img src="../games/town/img/fried-egg.png" width="48"> | fried-egg.png | `games/town/img/fried-egg.png` | 512×512 | 57 KB | 透明（55% 透明） | 38,70,474,442 | — |  |
| <img src="../games/town/img/fries.png" width="48"> | fries.png | `games/town/img/fries.png` | 512×512 | 64 KB | 透明（52% 透明） | 75,40,439,474 | — |  |
| <img src="../games/town/img/frog.png" width="48"> | frog.png | `games/town/img/frog.png` | 512×512 | 70 KB | 透明（55% 透明） | 33,94,478,492 | airport?, bath?, river, traffic? |  |
| <img src="../games/town/img/garbage-truck.png" width="48"> | garbage-truck.png | `games/town/img/garbage-truck.png` | 512×512 | 53 KB | 透明（51% 透明） | 25,148,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/goat.png" width="48"> | goat.png | `games/town/img/goat.png` | 512×512 | 71 KB | 透明（59% 透明） | 34,48,477,492 | airport? |  |
| <img src="../games/town/img/green-apple.png" width="48"> | green-apple.png | `games/town/img/green-apple.png` | 512×512 | 58 KB | 透明（50% 透明） | 64,46,448,494 | pet?, snake? |  |
| <img src="../games/town/img/grilled-fish.png" width="48"> | grilled-fish.png | `games/town/img/grilled-fish.png` | 512×512 | 55 KB | 透明（71% 透明） | 33,227,479,493 | — |  |
| <img src="../games/town/img/grilled-shrimp.png" width="48"> | grilled-shrimp.png | `games/town/img/grilled-shrimp.png` | 512×512 | 60 KB | 透明（71% 透明） | 31,148,481,493 | pet? |  |
| <img src="../games/town/img/hair-dryer.png" width="48"> | hair-dryer.png | `games/town/img/hair-dryer.png` | 512×512 | 53 KB | 透明（65% 透明） | 32,114,480,493 | animal-home?, bath? |  |
| <img src="../games/town/img/hamster.png" width="48"> | hamster.png | `games/town/img/hamster.png` | 512×512 | 70 KB | 透明（56% 透明） | 63,83,449,494 | traffic? |  |
| <img src="../games/town/img/hen.png" width="48"> | hen.png | `games/town/img/hen.png` | 512×512 | 77 KB | 透明（63% 透明） | 38,48,474,490 | airport?, traffic? |  |
| <img src="../games/town/img/horse.png" width="48"> | horse.png | `games/town/img/horse.png` | 512×512 | 57 KB | 透明（63% 透明） | 35,83,477,491 | — |  |
| <img src="../games/town/img/house-closed.png" width="48"> | house-closed.png | `games/town/img/house-closed.png` | 512×512 | 41 KB | 透明（41% 透明） | 25,42,487,494 | mail? |  |
| <img src="../games/town/img/house-open.png" width="48"> | house-open.png | `games/town/img/house-open.png` | 512×512 | 40 KB | 透明（39% 透明） | 25,42,487,494 | mail? |  |
| <img src="../games/town/img/ice-cream-truck.png" width="48"> | ice-cream-truck.png | `games/town/img/ice-cream-truck.png` | 512×512 | 65 KB | 透明（51% 透明） | 31,31,481,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/jeep.png" width="48"> | jeep.png | `games/town/img/jeep.png` | 512×512 | 51 KB | 透明（65% 透明） | 25,169,487,493 | cars?, domino?, lineup?, tunnel? |  |
| <img src="../games/town/img/juice-box.png" width="48"> | juice-box.png | `games/town/img/juice-box.png` | 512×512 | 28 KB | 透明（59% 透明） | 115,46,397,494 | tidy-house? |  |
| <img src="../games/town/img/koala.png" width="48"> | koala.png | `games/town/img/koala.png` | 512×512 | 76 KB | 透明（49% 透明） | 31,51,481,495 | bath?, traffic? |  |
| <img src="../games/town/img/laundry-basket.png" width="48"> | laundry-basket.png | `games/town/img/laundry-basket.png` | 512×512 | 64 KB | 透明（54% 透明） | 33,137,479,493 | tidy-house |  |
| <img src="../games/town/img/leaves.png" width="48"> | leaves.png | `games/town/img/leaves.png` | 512×512 | 54 KB | 透明（72% 透明） | 59,46,453,492 | pet? |  |
| <img src="../games/town/img/lion.png" width="48"> | lion.png | `games/town/img/lion.png` | 512×512 | 69 KB | 透明（62% 透明） | 33,101,479,493 | bath? |  |
| <img src="../games/town/img/mail-truck.png" width="48"> | mail-truck.png | `games/town/img/mail-truck.png` | 512×512 | 50 KB | 透明（56% 透明） | 25,165,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/market-stall.png" width="48"> | market-stall.png | `games/town/img/market-stall.png` | 512×512 | 26 KB | 透明（49% 透明） | 23,91,489,493 | — |  |
| <img src="../games/town/img/meat.png" width="48"> | meat.png | `games/town/img/meat.png` | 512×512 | 53 KB | 透明（72% 透明） | 40,128,472,384 | pet? |  |
| <img src="../games/town/img/milk.png" width="48"> | milk.png | `games/town/img/milk.png` | 512×512 | 26 KB | 透明（69% 透明） | 141,39,371,473 | animal-home?, pet? |  |
| <img src="../games/town/img/monkey.png" width="48"> | monkey.png | `games/town/img/monkey.png` | 512×512 | 74 KB | 透明（63% 透明） | 34,120,480,494 | bath?, traffic? |  |
| <img src="../games/town/img/moon.png" width="48"> | moon.png | `games/town/img/moon.png` | 512×512 | 44 KB | 透明（64% 透明） | 59,38,453,474 | pet?, weather? |  |
| <img src="../games/town/img/motorcycle.png" width="48"> | motorcycle.png | `games/town/img/motorcycle.png` | 512×512 | 89 KB | 透明（63% 透明） | 24,35,487,493 | cars?, tunnel? |  |
| <img src="../games/town/img/newspaper.png" width="48"> | newspaper.png | `games/town/img/newspaper.png` | 512×512 | 15 KB | 透明（28% 透明） | 42,45,470,495 | tidy-house? |  |
| <img src="../games/town/img/octopus.png" width="48"> | octopus.png | `games/town/img/octopus.png` | 512×512 | 69 KB | 透明（50% 透明） | 60,45,452,495 | bath? |  |
| <img src="../games/town/img/orange.png" width="48"> | orange.png | `games/town/img/orange.png` | 512×512 | 54 KB | 透明（51% 透明） | 65,38,447,474 | snake? |  |
| <img src="../games/town/img/owl-down.png" width="48"> | owl-down.png | `games/town/img/owl-down.png` | 512×512 | 65 KB | 透明（65% 透明） | 52,88,460,474 | — |  |
| <img src="../games/town/img/owl-up.png" width="48"> | owl-up.png | `games/town/img/owl-up.png` | 512×512 | 66 KB | 透明（62% 透明） | 52,38,460,427 | — |  |
| <img src="../games/town/img/owl.png" width="48"> | owl.png | `games/town/img/owl.png` | 512×512 | 76 KB | 透明（60% 透明） | 34,49,478,490 | — |  |
| <img src="../games/town/img/pancakes.png" width="48"> | pancakes.png | `games/town/img/pancakes.png` | 512×512 | 65 KB | 透明（68% 透明） | 39,115,473,397 | — |  |
| <img src="../games/town/img/panda.png" width="48"> | panda.png | `games/town/img/panda.png` | 512×512 | 61 KB | 透明（55% 透明） | 48,46,464,494 | bath?, traffic? |  |
| <img src="../games/town/img/pants.png" width="48"> | pants.png | `games/town/img/pants.png` | 512×512 | 34 KB | 透明（39% 透明） | 66,45,446,495 | tidy-house? |  |
| <img src="../games/town/img/peach.png" width="48"> | peach.png | `games/town/img/peach.png` | 512×512 | 57 KB | 透明（52% 透明） | 72,38,440,474 | snake? |  |
| <img src="../games/town/img/peanuts.png" width="48"> | peanuts.png | `games/town/img/peanuts.png` | 512×512 | 80 KB | 透明（48% 透明） | 32,42,481,497 | pet? |  |
| <img src="../games/town/img/pear.png" width="48"> | pear.png | `games/town/img/pear.png` | 512×512 | 48 KB | 透明（66% 透明） | 106,38,406,474 | snake? |  |
| <img src="../games/town/img/penguin.png" width="48"> | penguin.png | `games/town/img/penguin.png` | 512×512 | 55 KB | 透明（60% 透明） | 84,62,428,494 | traffic? |  |
| <img src="../games/town/img/pie.png" width="48"> | pie.png | `games/town/img/pie.png` | 512×512 | 93 KB | 透明（58% 透明） | 40,92,472,422 | — |  |
| <img src="../games/town/img/pig.png" width="48"> | pig.png | `games/town/img/pig.png` | 512×512 | 61 KB | 透明（64% 透明） | 36,137,477,491 | airport?, bath?, mail?, pet?, traffic? |  |
| <img src="../games/town/img/plate.png" width="48"> | plate.png | `games/town/img/plate.png` | 512×512 | 60 KB | 透明（56% 透明） | 33,163,479,494 | tidy-house? |  |
| <img src="../games/town/img/police-car.png" width="48"> | police-car.png | `games/town/img/police-car.png` | 512×512 | 59 KB | 透明（63% 透明） | 29,173,483,493 | cars?, domino?, lineup?, tunnel? |  |
| <img src="../games/town/img/pond.png" width="48"> | pond.png | `games/town/img/pond.png` | 512×512 | 62 KB | 透明（62% 透明） | 23,110,489,403 | — |  |
| <img src="../games/town/img/popcorn.png" width="48"> | popcorn.png | `games/town/img/popcorn.png` | 512×512 | 54 KB | 透明（54% 透明） | 74,37,438,475 | — |  |
| <img src="../games/town/img/potato.png" width="48"> | potato.png | `games/town/img/potato.png` | 512×512 | 44 KB | 透明（51% 透明） | 37,73,475,439 | pet? |  |
| <img src="../games/town/img/puzzle.png" width="48"> | puzzle.png | `games/town/img/puzzle.png` | 512×512 | 30 KB | 透明（48% 透明） | 31,45,481,495 | tidy-house? |  |
| <img src="../games/town/img/rabbit.png" width="48"> | rabbit.png | `games/town/img/rabbit.png` | 512×512 | 66 KB | 透明（64% 透明） | 68,49,444,491 | airport?, bath?, mail?, pet?, river, traffic? |  |
| <img src="../games/town/img/race-car.png" width="48"> | race-car.png | `games/town/img/race-car.png` | 512×512 | 52 KB | 透明（75% 透明） | 30,250,482,493 | cars?, domino?, lineup?, tunnel? |  |
| <img src="../games/town/img/road-roller.png" width="48"> | road-roller.png | `games/town/img/road-roller.png` | 512×512 | 61 KB | 透明（65% 透明） | 25,145,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/rubber-duck.png" width="48"> | rubber-duck.png | `games/town/img/rubber-duck.png` | 512×512 | 58 KB | 透明（64% 透明） | 33,129,479,494 | animal-home?, bath?, magnet, tidy-house? |  |
| <img src="../games/town/img/sandwich.png" width="48"> | sandwich.png | `games/town/img/sandwich.png` | 512×512 | 61 KB | 透明（56% 透明） | 39,72,474,440 | — |  |
| <img src="../games/town/img/school-bus.png" width="48"> | school-bus.png | `games/town/img/school-bus.png` | 512×512 | 48 KB | 透明（54% 透明） | 25,149,487,493 | cars?, domino?, lineup?, tunnel? |  |
| <img src="../games/town/img/seed.png" width="48"> | seed.png | `games/town/img/seed.png` | 512×512 | 47 KB | 透明（63% 透明） | 87,39,425,474 | — |  |
| <img src="../games/town/img/shampoo.png" width="48"> | shampoo.png | `games/town/img/shampoo.png` | 512×512 | 36 KB | 透明（58% 透明） | 103,46,409,494 | bath? |  |
| <img src="../games/town/img/sheep.png" width="48"> | sheep.png | `games/town/img/sheep.png` | 512×512 | 59 KB | 透明（63% 透明） | 35,137,477,492 | airport?, mail?, pet? |  |
| <img src="../games/town/img/shower-head.png" width="48"> | shower-head.png | `games/town/img/shower-head.png` | 512×512 | 60 KB | 透明（71% 透明） | 40,46,471,495 | bath? |  |
| <img src="../games/town/img/shrimp.png" width="48"> | shrimp.png | `games/town/img/shrimp.png` | 512×512 | 52 KB | 透明（76% 透明） | 33,218,479,493 | — |  |
| <img src="../games/town/img/smoothie.png" width="48"> | smoothie.png | `games/town/img/smoothie.png` | 512×512 | 44 KB | 透明（71% 透明） | 110,39,402,473 | — |  |
| <img src="../games/town/img/soap.png" width="48"> | soap.png | `games/town/img/soap.png` | 512×512 | 61 KB | 透明（52% 透明） | 32,116,479,494 | bath?, pet? |  |
| <img src="../games/town/img/sock.png" width="48"> | sock.png | `games/town/img/sock.png` | 512×512 | 35 KB | 透明（59% 透明） | 73,45,439,494 | tidy-house? |  |
| <img src="../games/town/img/stew.png" width="48"> | stew.png | `games/town/img/stew.png` | 512×512 | 66 KB | 透明（67% 透明） | 39,113,473,399 | — |  |
| <img src="../games/town/img/stove-cart-off.png" width="48"> | stove-cart-off.png | `games/town/img/stove-cart-off.png` | 512×512 | 39 KB | 透明（56% 透明） | 29,96,482,493 | — |  |
| <img src="../games/town/img/stove-cart-on.png" width="48"> | stove-cart-on.png | `games/town/img/stove-cart-on.png` | 512×512 | 52 KB | 透明（56% 透明） | 29,96,482,493 | — |  |
| <img src="../games/town/img/strawberry.png" width="48"> | strawberry.png | `games/town/img/strawberry.png` | 512×512 | 57 KB | 透明（62% 透明） | 92,39,420,474 | color-lab, pet?, snake? |  |
| <img src="../games/town/img/sun.png" width="48"> | sun.png | `games/town/img/sun.png` | 512×512 | 54 KB | 透明（63% 透明） | 39,39,473,473 | animal-home?, garden?, tunnel?, weather? |  |
| <img src="../games/town/img/t-shirt.png" width="48"> | t-shirt.png | `games/town/img/t-shirt.png` | 512×512 | 41 KB | 透明（55% 透明） | 32,94,480,494 | tidy-house? |  |
| <img src="../games/town/img/takeout-box.png" width="48"> | takeout-box.png | `games/town/img/takeout-box.png` | 512×512 | 34 KB | 透明（46% 透明） | 60,48,452,495 | tidy-house? |  |
| <img src="../games/town/img/tanker-truck.png" width="48"> | tanker-truck.png | `games/town/img/tanker-truck.png` | 512×512 | 57 KB | 透明（52% 透明） | 25,134,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/taxi.png" width="48"> | taxi.png | `games/town/img/taxi.png` | 512×512 | 58 KB | 透明（62% 透明） | 29,152,483,493 | cars?, domino?, lineup?, traffic?, tunnel? |  |
| <img src="../games/town/img/teddy-bear.png" width="48"> | teddy-bear.png | `games/town/img/teddy-bear.png` | 512×512 | 88 KB | 透明（47% 透明） | 56,46,456,493 | animal-home?, tidy-house? |  |
| <img src="../games/town/img/tiger.png" width="48"> | tiger.png | `games/town/img/tiger.png` | 512×512 | 68 KB | 透明（59% 透明） | 32,77,479,494 | bath?, traffic? |  |
| <img src="../games/town/img/tomato.png" width="48"> | tomato.png | `games/town/img/tomato.png` | 512×512 | 55 KB | 透明（50% 透明） | 54,38,458,474 | pet? |  |
| <img src="../games/town/img/tow-truck.png" width="48"> | tow-truck.png | `games/town/img/tow-truck.png` | 512×512 | 61 KB | 透明（60% 透明） | 26,145,487,493 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/toy-boat.png" width="48"> | toy-boat.png | `games/town/img/toy-boat.png` | 512×512 | 39 KB | 透明（61% 透明） | 32,112,480,494 | bath?, beach? |  |
| <img src="../games/town/img/toy-box.png" width="48"> | toy-box.png | `games/town/img/toy-box.png` | 512×512 | 31 KB | 透明（36% 透明） | 23,81,489,493 | tidy-house |  |
| <img src="../games/town/img/tractor.png" width="48"> | tractor.png | `games/town/img/tractor.png` | 512×512 | 51 KB | 透明（47% 透明） | 35,83,478,491 | cars?, lineup?, tunnel? |  |
| <img src="../games/town/img/train.png" width="48"> | train.png | `games/town/img/train.png` | 512×512 | 61 KB | 透明（49% 透明） | 25,55,487,493 | cars?, tunnel? |  |
| <img src="../games/town/img/trash-can.png" width="48"> | trash-can.png | `games/town/img/trash-can.png` | 512×512 | 34 KB | 透明（55% 透明） | 82,46,430,494 | tidy-house |  |
| <img src="../games/town/img/tree.png" width="48"> | tree.png | `games/town/img/tree.png` | 512×512 | 51 KB | 透明（53% 透明） | 52,30,460,494 | river, weather? |  |
| <img src="../games/town/img/tropical-fish.png" width="48"> | tropical-fish.png | `games/town/img/tropical-fish.png` | 512×512 | 63 KB | 透明（68% 透明） | 39,103,473,409 | — |  |
| <img src="../games/town/img/turtle.png" width="48"> | turtle.png | `games/town/img/turtle.png` | 512×512 | 51 KB | 透明（69% 透明） | 33,201,479,493 | pet? |  |
| <img src="../games/town/img/watermelon.png" width="48"> | watermelon.png | `games/town/img/watermelon.png` | 512×512 | 49 KB | 透明（70% 透明） | 32,216,480,494 | pet?, snake? |  |
| <img src="../games/town/img/whale.png" width="48"> | whale.png | `games/town/img/whale.png` | 512×512 | 58 KB | 透明（66% 透明） | 33,152,479,493 | bath? |  |
| <img src="../games/town/img/wheat.png" width="48"> | wheat.png | `games/town/img/wheat.png` | 512×512 | 97 KB | 透明（77% 透明） | 84,39,428,472 | — |  |
| <img src="../games/town/img/wool.png" width="48"> | wool.png | `games/town/img/wool.png` | 512×512 | 101 KB | 透明（56% 透明） | 38,57,472,452 | — |  |
| <img src="../games/town/img/yoyo.png" width="48"> | yoyo.png | `games/town/img/yoyo.png` | 512×512 | 76 KB | 透明（61% 透明） | 67,48,443,494 | tidy-house? |  |

### 紅綠燈過馬路（`games/traffic/`）

<!-- sheet traffic e21eb8c8223707e9 -->
縮圖總覽：[assets/traffic.jpg](assets/traffic.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/traffic/img/bus-top.png" width="48"> | bus-top.png | `games/traffic/img/bus-top.png` | 512×512 | 43 KB | 透明（58% 透明） | 21,205,491,493 | — |  |
| <img src="../games/traffic/img/button.png" width="48"> | button.png | `games/traffic/img/button.png` | 512×512 | 52 KB | 透明（60% 透明） | 123,72,389,492 | — |  |
| <img src="../games/traffic/img/car-top-blue.png" width="48"> | car-top-blue.png | `games/traffic/img/car-top-blue.png` | 512×512 | 51 KB | 透明（61% 透明） | 36,211,477,493 | — |  |
| <img src="../games/traffic/img/car-top-green.png" width="48"> | car-top-green.png | `games/traffic/img/car-top-green.png` | 512×512 | 49 KB | 透明（61% 透明） | 36,211,477,493 | — |  |
| <img src="../games/traffic/img/car-top-red.png" width="48"> | car-top-red.png | `games/traffic/img/car-top-red.png` | 512×512 | 48 KB | 透明（61% 透明） | 36,211,477,493 | — |  |
| <img src="../games/traffic/img/car-top-yellow.png" width="48"> | car-top-yellow.png | `games/traffic/img/car-top-yellow.png` | 512×512 | 50 KB | 透明（61% 透明） | 36,211,477,493 | — |  |
| <img src="../games/traffic/img/light-green.png" width="48"> | light-green.png | `games/traffic/img/light-green.png` | 512×512 | 37 KB | 透明（74% 透明） | 170,35,342,493 | — |  |
| <img src="../games/traffic/img/light-red.png" width="48"> | light-red.png | `games/traffic/img/light-red.png` | 512×512 | 36 KB | 透明（74% 透明） | 170,35,342,493 | — |  |
| <img src="../games/traffic/img/light-yellow.png" width="48"> | light-yellow.png | `games/traffic/img/light-yellow.png` | 512×512 | 38 KB | 透明（74% 透明） | 170,35,342,493 | — |  |
| <img src="../games/traffic/img/taxi-top.png" width="48"> | taxi-top.png | `games/traffic/img/taxi-top.png` | 512×512 | 53 KB | 透明（61% 透明） | 36,211,477,493 | — |  |
| <img src="../games/traffic/img/truck-top.png" width="48"> | truck-top.png | `games/traffic/img/truck-top.png` | 512×512 | 33 KB | 透明（60% 透明） | 27,214,485,493 | — |  |
| <img src="../games/traffic/img/walk-green-1.png" width="48"> | walk-green-1.png | `games/traffic/img/walk-green-1.png` | 512×512 | 27 KB | 透明（61% 透明） | 114,35,398,493 | — |  |
| <img src="../games/traffic/img/walk-green-2.png" width="48"> | walk-green-2.png | `games/traffic/img/walk-green-2.png` | 512×512 | 26 KB | 透明（61% 透明） | 114,35,398,493 | — |  |
| <img src="../games/traffic/img/walk-red.png" width="48"> | walk-red.png | `games/traffic/img/walk-red.png` | 512×512 | 21 KB | 透明（61% 透明） | 114,35,398,493 | — |  |

### 隧道猜猜看（`games/tunnel/`）

<!-- sheet tunnel 64f715cd6a825fcd -->
縮圖總覽：[assets/tunnel.jpg](assets/tunnel.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/tunnel/img/tunnel.svg" width="48"> | tunnel.svg | `games/tunnel/img/tunnel.svg` | 1024×512 | 1 KB | 向量圖 | — | — |  |

### 天氣魔法師（`games/weather/`）

<!-- sheet weather 25458a7286b35ed4 -->
縮圖總覽：[assets/weather.jpg](assets/weather.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../games/weather/img/cloud-rain.png" width="48"> | cloud-rain.png | `games/weather/img/cloud-rain.png` | 512×512 | 39 KB | 透明（60% 透明） | 11,105,501,383 | — |  |
| <img src="../games/weather/img/cloud.png" width="48"> | cloud.png | `games/weather/img/cloud.png` | 512×512 | 29 KB | 透明（60% 透明） | 11,105,501,383 | — |  |
| <img src="../games/weather/img/house-blue.png" width="48"> | house-blue.png | `games/weather/img/house-blue.png` | 512×512 | 47 KB | 透明（60% 透明） | 59,138,453,503 | — |  |
| <img src="../games/weather/img/house-red.png" width="48"> | house-red.png | `games/weather/img/house-red.png` | 512×512 | 27 KB | 透明（57% 透明） | 51,124,461,503 | — |  |
| <img src="../games/weather/img/house-yellow.png" width="48"> | house-yellow.png | `games/weather/img/house-yellow.png` | 512×512 | 38 KB | 透明（47% 透明） | 45,52,467,503 | — |  |
| <img src="../games/weather/img/moon.png" width="48"> | moon.png | `games/weather/img/moon.png` | 512×512 | 65 KB | 透明（62% 透明） | 41,36,471,476 | — |  |
| <img src="../games/weather/img/snowman.png" width="48"> | snowman.png | `games/weather/img/snowman.png` | 512×512 | 78 KB | 透明（57% 透明） | 28,37,484,499 | — |  |
| <img src="../games/weather/img/sun.png" width="48"> | sun.png | `games/weather/img/sun.png` | 512×512 | 79 KB | 透明（63% 透明） | 46,46,466,466 | — |  |
| <img src="../games/weather/img/umbrella.png" width="48"> | umbrella.png | `games/weather/img/umbrella.png` | 512×512 | 49 KB | 透明（71% 透明） | 34,38,478,498 | — |  |

### 遊戲封面 `icons/covers/`

<!-- sheet _covers 76ec5c2e8504bb22 -->
縮圖總覽：[assets/_covers.jpg](assets/_covers.jpg)

| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |
|---|---|---|---|---:|---|---|---|---|
| <img src="../icons/covers/animal-home.png" width="48"> | animal-home.png | `icons/covers/animal-home.png` | 512×512 | 99 KB | 有 alpha 但全不透明 | — | — |  |
| <img src="../icons/covers/aquarium.png" width="48"> | aquarium.png | `icons/covers/aquarium.png` | 512×512 | 93 KB | 無透明 | — | — |  |
| <img src="../icons/covers/beach.png" width="48"> | beach.png | `icons/covers/beach.png` | 512×512 | 69 KB | 有 alpha 但全不透明 | — | — |  |
| <img src="../icons/covers/block-island.png" width="48"> | block-island.png | `icons/covers/block-island.png` | 512×512 | 77 KB | 無透明 | — | — |  |
| <img src="../icons/covers/carwash.png" width="48"> | carwash.png | `icons/covers/carwash.png` | 512×512 | 81 KB | 無透明 | — | — |  |
| <img src="../icons/covers/color-lab.png" width="48"> | color-lab.png | `icons/covers/color-lab.png` | 512×512 | 88 KB | 有 alpha 但全不透明 | — | — |  |
| <img src="../icons/covers/magnet.png" width="48"> | magnet.png | `icons/covers/magnet.png` | 512×512 | 54 KB | 有 alpha 但全不透明 | — | — |  |
| <img src="../icons/covers/river.png" width="48"> | river.png | `icons/covers/river.png` | 512×512 | 115 KB | 無透明 | — | — |  |
| <img src="../icons/covers/road.png" width="48"> | road.png | `icons/covers/road.png` | 512×512 | 79 KB | 無透明 | — | — |  |
| <img src="../icons/covers/town.png" width="48"> | town.png | `icons/covers/town.png` | 512×512 | 77 KB | 無透明 | — | — |  |
| <img src="../icons/covers/home/animal-home.jpg" width="48"> | animal-home.jpg | `icons/covers/home/animal-home.jpg` | 512×512 | 41 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/aquarium.jpg" width="48"> | aquarium.jpg | `icons/covers/home/aquarium.jpg` | 512×512 | 32 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/beach.jpg" width="48"> | beach.jpg | `icons/covers/home/beach.jpg` | 512×512 | 29 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/block-island.jpg" width="48"> | block-island.jpg | `icons/covers/home/block-island.jpg` | 512×512 | 32 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/carwash.jpg" width="48"> | carwash.jpg | `icons/covers/home/carwash.jpg` | 512×512 | 33 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/color-lab.jpg" width="48"> | color-lab.jpg | `icons/covers/home/color-lab.jpg` | 512×512 | 31 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/magnet.jpg" width="48"> | magnet.jpg | `icons/covers/home/magnet.jpg` | 512×512 | 20 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/river.jpg" width="48"> | river.jpg | `icons/covers/home/river.jpg` | 512×512 | 38 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/road.jpg" width="48"> | road.jpg | `icons/covers/home/road.jpg` | 512×512 | 30 KB | 無透明 | — | 首頁 |  |
| <img src="../icons/covers/home/town.jpg" width="48"> | town.jpg | `icons/covers/home/town.jpg` | 512×512 | 30 KB | 無透明 | — | 首頁 |  |

