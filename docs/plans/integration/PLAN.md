# #105～#111 整合順序與衝突處理

這份是七個 PR 一起上線的整合計畫。整合分支 `claude/integration-105-111` 已照這個順序實際合併過一次，並跑完測試，**只供複驗，不直接合併**。
正式上線時仍然逐一 squash merge 各 PR，每合併一個就把下一個同步 main，衝突照下表處理。

## 順序

| 順序 | PR | 內容 | 為什麼排這裡 |
|---|---|---|---|
| 1 | #105 首頁封面 | 5 張封面＋`card cover` 樣式 | 只動首頁，最小、最早驗收完 |
| 2 | #106 增量更新 | `sw.js` 改由 `tools/offline/build_sw.py` 自動產生 | 之後每個 PR 的 sw.js 衝突都直接重新產生即可，不必再手動加 CACHE |
| 3 | #107 神奇磁鐵 | 新遊戲 | 新遊戲依開發完成順序 |
| 4 | #110 顏色實驗室 | 新遊戲 | |
| 5 | #108 沙灘玩沙 | 新遊戲 | |
| 6 | #109 動物小屋 | 新遊戲（坐姿／睡姿圖可之後補） | |
| 7 | #111 小河擴充 | 改既有遊戲，檔案最多 | 放最後，只跟自己的 river 檔案和共用清單衝突 |

## 共用檔案衝突怎麼處理

| 檔案 | 處理方式 |
|---|---|
| `sw.js` | 不手改。取任一邊後跑 `python3 tools/offline/build_sw.py`，再 `--check` 確認。舊的 `CACHE='games-v9x'` 全部由自動版本號取代 |
| `index.html` | 保留 #105 的封面卡片寫法；新遊戲卡片一律改成 `card cover`，用 `icons/covers/home/<遊戲>.jpg`（由各 PR 的 `icons/covers/<遊戲>.png` 轉 JPEG 畫質 84，同 #105 做法）。**九張封面都要在**：洗車場、海底世界、動物小鎮、蓋馬路、小河工程師、神奇磁鐵、顏色實驗室、沙灘玩沙、動物小屋 |
| `common/voice/list.js` | 兩邊都保留，補逗號；整合後 759 句、無重複 |
| `README.md` | 兩邊的遊戲列都保留；小河那一列用 #111 的新說明，刪掉舊的那列 |
| `docs/ASSET-CATALOG.md`、`docs/assets/_covers.jpg` | 不手改，跑 `python3 tools/assets/catalog.py` 重新產生 |
| `CLAUDE.md` | 以 #106 的版本為準（sw.js 改自動產生的說明） |

## 整合分支的測試結果

- `node tools/testing/run.js magnet color-lab beach animal-home river town carwash road aquarium --offline`
  - 18 組（9 款 × iPad 橫向、iPhone 直向）全部通過，共 457 項（第三輪：小河 98/98，含繞道途中復原、放石、旋轉；動物小屋已換上坐姿／睡姿圖）
  - 第一次跑時沙灘 iPad 有 2 項因機器忙、漲潮比固定等待時間慢而失敗；已在 #108 改成等漲潮結束再檢查（不放寬條件），重跑全部通過
  - 離線 21/21（增量更新的 Service Worker 存好全部檔案、清單是最新的）
- 首頁：iPad、iPhone 九張封面都載入（512 px），沒有 JS 錯誤或 4xx

| iPad 橫向 | iPhone 直向 |
|---|---|
| ![iPad](home-ipad.jpg) | ![iPhone](home-iphone.jpg) |

## 上線前還要做的

- 每合併一個 PR 後，下一個同步 main、照上表處理衝突、重跑該遊戲測試＋`--offline`
- 全部合併後在 Pages 上核對首頁九張封面、🔄 增量更新，以及從 v94 舊版升級
- iOS Safari 實機還沒看過
