# 給 Gemini 的第九批繪圖清單：恐龍樂園再新增 10 種

## 共同規格（和第七批一樣）
- 風格：跟 `games/dino/img/` 現有的恐龍一致（繪本風、粗深咖啡色外框、扁平上色、可愛、圓圓的眼睛和腮紅）
- 512×512 透明背景 PNG；東西置中、**底部貼齊**畫布下緣（留一點點邊）
- 一律**側面朝右**
- 檔名全小寫英文，照下表（**程式是照檔名找圖的，請一定用這些檔名**）
- 全部放在 `games/dino/img/`
- 請從最新的 `main` 開新分支 `gemini/art9`，**只新增圖片檔**，不要改任何程式碼
- 建議分兩次畫、分次推送：前 5 種 → 後 5 種

## 每一種都要三張
- **寶寶**：比媽媽圓、頭大、眼睛大，像剛從蛋裡出來的樣子
- **媽媽 / 大恐龍**：全身站著（蛇頸龍可以在淺水裡、用鰭撐著）
- **化石**：米白色的骨頭，排成那隻恐龍的形狀，**不要有身體顏色**（跟 `fossil-t-rex.png` 一樣的畫法）
- 每一種用**不同的主色**，和現有的 18 種盡量不要撞色

| 種類 | 外觀重點 | 寶寶 | 媽媽 / 大恐龍 | 化石 |
|---|---|---|---|---|
| 蛇頸龍 | 海裡的爬蟲類：脖子超長、小小的頭、圓胖身體、四片大鰭、短尾巴 | baby-plesiosaurus.png | plesiosaurus.png | fossil-plesiosaurus.png |
| 雷龍 | 四腳站、身體又大又壯、脖子粗粗的**斜斜往前上方**伸、長尾巴 | baby-apatosaurus.png | apatosaurus.png | fossil-apatosaurus.png |
| 鸚鵡龍 | 小小的、兩腳站、像鸚鵡的彎嘴巴、臉頰兩邊有小尖角、尾巴上有一排毛 | baby-psittacosaurus.png | psittacosaurus.png | fossil-psittacosaurus.png |
| 冠龍 | 兩腳站、像小暴龍、頭頂有一片**大大的橘色冠** | baby-guanlong.png | guanlong.png | fossil-guanlong.png |
| 沱江龍 | 四腳站、像劍龍、背上兩排**尖尖的骨板**、尾巴末端有尖刺 | baby-tuojiangosaurus.png | tuojiangosaurus.png | fossil-tuojiangosaurus.png |
| 異齒龍 | 四腳**趴著**、像大蜥蜴、背上有一片**大帆**（像扇子） | baby-dimetrodon.png | dimetrodon.png | fossil-dimetrodon.png |
| 異特龍 | 兩腳站的大肉食恐龍、眼睛上面有兩個小角、前手三根爪子 | baby-allosaurus.png | allosaurus.png | fossil-allosaurus.png |
| 巨大龍 | 超大的兩腳肉食恐龍，比暴龍更大更長、頭長長的、背上有一排小疙瘩 | baby-giganotosaurus.png | giganotosaurus.png | fossil-giganotosaurus.png |
| 牛角龍 | 四腳站、像三角龍、但頭後面的**頸盾超大**、上面有兩個洞 | baby-torosaurus.png | torosaurus.png | fossil-torosaurus.png |
| 原角龍 | 小小的、四腳站、鸚鵡嘴、頭後面有**小小的頸盾**、**沒有角** | baby-protoceratops.png | protoceratops.png | fossil-protoceratops.png |

共 30 張。

## 注意
- 雷龍的檔名是 `apatosaurus`（因為 `brontosaurus.png` 已經是遊戲裡的「腕龍」了），不要覆蓋 `brontosaurus.png`
- 雷龍要和腕龍（`brontosaurus.png`，脖子往上抬）、梁龍（`diplodocus.png`，脖子水平）看得出不一樣：雷龍身體最壯、脖子粗、斜斜往前
- 異特龍、巨大龍要和暴龍（`t-rex.png`）看得出不一樣：異特龍眼睛上有小角；巨大龍更長、頭更長
- 牛角龍、原角龍要和三角龍、戟龍看得出不一樣：牛角龍頸盾最大；原角龍沒有角、體型小
- 恐龍媽媽會從畫面右邊「走」過來，所以腳要畫清楚、站在畫布底部
