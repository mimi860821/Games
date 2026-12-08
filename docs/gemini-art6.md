# 給 Gemini 的第六批繪圖清單：擠牛奶、紅綠燈過馬路、嘟嘟車、恐龍樂園

## 共同規格（和之前一樣）
- 風格：跟 `games/town/img/` 現有的圖一致（繪本風、粗深咖啡色外框、扁平上色、可愛）
- 512×512 透明背景 PNG；東西置中、**底部貼齊**畫布下緣（留一點點邊）
- 有方向的東西（動物、車）**一律朝右**
- 檔名全小寫英文，用連字號，照下表
- 請從最新的 `main` 開新分支 `gemini/art6`，**只新增圖片檔**，不要改任何程式碼
- 建議分次畫、分次推送：A → B → C → D

---

## A. 擠牛奶 → 放在 `games/milk/img/`
牛奶頭要讓小朋友用手指「拉長」，所以**母牛的圖不要畫牛奶頭**，程式會自己畫。

| 檔名 | 內容 |
|---|---|
| cow.png | 黑白乳牛，全身側面朝右，四隻腳站著；肚子下面有**粉紅色的乳房（圓圓一團，不要畫奶頭）**，乳房大約在畫面左右正中間、下方 35% 的高度 |
| cow-happy.png | 同一隻乳牛，位置大小完全一樣，眼睛笑瞇瞇（被摸摸時用） |
| calf.png | 小牛，咖啡色花紋，全身側面朝右 |
| calf-drink.png | 同一隻小牛，位置大小一樣，嘴巴張開、開心喝奶的樣子 |
| bucket-empty.png | 空的鐵桶（正面，看得到桶口） |
| bucket-full.png | 同一個鐵桶，裝滿白色牛奶 |
| bottle-empty.png | 空的奶瓶（直立，奶嘴朝上） |
| bottle-full.png | 同一個奶瓶，裝滿牛奶 |

## B. 紅綠燈過馬路 → 放在 `games/traffic/img/`
馬路是從**上往下看**的（俯視），車子在馬路上左右開。

| 檔名 | 內容 |
|---|---|
| car-top-red.png / car-top-blue.png / car-top-yellow.png / car-top-green.png | 從上往下看的小汽車（四種顏色，車頭朝右） |
| bus-top.png | 從上往下看的公車（車頭朝右） |
| truck-top.png | 從上往下看的小貨車（車頭朝右） |
| taxi-top.png | 從上往下看的黃色計程車（車頭朝右） |
| light-red.png / light-yellow.png / light-green.png | 直立的三顆燈紅綠燈（有燈桿），三張位置大小完全一樣，分別只亮紅、黃、綠 |
| walk-red.png | 行人號誌：紅色小人站著（方形燈箱，有燈桿） |
| walk-green-1.png / walk-green-2.png | 同一個行人號誌，綠色小人走路的兩個動作（左腳在前、右腳在前），位置大小和 walk-red 完全一樣 |
| button.png | 過馬路的按鈕盒（黃色盒子、中間一個大圓按鈕） |

過馬路的動物大部分已經有圖，只差這三隻，請放在 `games/town/img/`：

| 檔名 | 內容 |
|---|---|
| fox.png | 狐狸（全身，朝右，走路的樣子） |
| penguin.png | 企鵝（全身，朝右） |
| hamster.png | 倉鼠（全身，朝右） |

## C. 嘟嘟車 → 放在 `games/town/img/`（共用圖庫）
全部都是**側面朝右**、輪子著地。小汽車、公車、消防車、拖拉機已經有了，不用再畫。

**原本就有、要換成新圖的：**

| 檔名 | 內容 |
|---|---|
| police-car.png | 警車（白底藍條紋、車頂紅藍警示燈） |
| ambulance.png | 救護車（白色、紅十字、車頂警示燈） |
| taxi.png | 黃色計程車（車頂有「計程車」燈牌） |
| garbage-truck.png | 垃圾車（綠色或黃色，後面有斗） |
| cement-mixer.png | 水泥車（後面有會轉的條紋水泥桶） |
| excavator.png | 怪手 / 挖土機（黃色、長手臂、履帶） |
| ice-cream-truck.png | 冰淇淋車（粉紅色、車頂有大冰淇淋） |
| motorcycle.png | 摩托車（有人騎，戴安全帽） |

**新增的種類：**

| 檔名 | 內容 |
|---|---|
| school-bus.png | 黃色校車 |
| double-decker.png | 紅色雙層巴士 |
| dump-truck.png | 砂石車（後面的斗裝著沙子） |
| crane-truck.png | 吊車（長長的吊臂、掛鉤） |
| tow-truck.png | 拖吊車（後面有吊鉤） |
| mail-truck.png | 綠色郵務車（有郵局標誌，不要寫字） |
| race-car.png | 賽車（低低扁扁、有尾翼、車身有數字） |
| jeep.png | 吉普車（越野輪胎） |
| camper-van.png | 露營車 |
| tanker-truck.png | 油罐車（後面是圓筒形的罐子） |
| bulldozer.png | 推土機（前面有大鏟子、履帶） |
| road-roller.png | 壓路機（前面一個大滾輪） |
| bicycle.png | 腳踏車（有小朋友騎，戴安全帽） |
| train.png | 小火車頭（側面，有煙囪） |

## D. 恐龍樂園 → 放在 `games/dino/img/`
「孵蛋」會孵出不同的恐龍寶寶，然後恐龍媽媽走過來；「挖化石」會刷出那一種恐龍的化石骨頭，再變成活的恐龍。

**蛋（三張位置大小完全一樣）：**

| 檔名 | 內容 |
|---|---|
| egg.png | 恐龍蛋，**白色或很淺的米色**、有斑點（程式會幫它換顏色） |
| egg-crack.png | 同一顆蛋，上面有裂痕 |
| egg-open.png | 只剩下面一半的蛋殼（上緣是鋸齒狀的破口） |

**恐龍：每一種都要三張。** 寶寶要比媽媽圓、頭大、眼睛大；化石是米白色的骨頭，排成那隻恐龍的形狀，不要有身體顏色。

| 種類 | 寶寶 | 媽媽 / 大恐龍 | 化石 |
|---|---|---|---|
| 長脖子恐龍（雷龍） | baby-brontosaurus.png | brontosaurus.png | fossil-brontosaurus.png |
| 暴龍 | baby-t-rex.png | t-rex.png | fossil-t-rex.png |
| 三角龍 | baby-triceratops.png | triceratops.png | fossil-triceratops.png |
| 劍龍 | baby-stegosaurus.png | stegosaurus.png | fossil-stegosaurus.png |
| 甲龍 | baby-ankylosaurus.png | ankylosaurus.png | fossil-ankylosaurus.png |
| 翼龍 | baby-pterodactyl.png | pterodactyl.png | fossil-pterodactyl.png |
| 副櫛龍（頭上有長冠） | baby-parasaurolophus.png | parasaurolophus.png | fossil-parasaurolophus.png |
| 棘龍（背上有帆） | baby-spinosaurus.png | spinosaurus.png | fossil-spinosaurus.png |

**場景小東西：**

| 檔名 | 內容 |
|---|---|
| nest.png | 草和樹枝做的大鳥巢（扁扁的，從正面稍微往下看） |
| volcano.png | 火山（山頂有一點紅色岩漿） |
| palm-tree.png | 椰子樹 |
| brush.png | 挖化石用的刷子（刷毛朝左下） |
| rock.png | 小石頭 |
| shell.png | 海螺殼 |
