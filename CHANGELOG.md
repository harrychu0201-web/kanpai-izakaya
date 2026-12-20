# 協作變更紀錄

每筆記日期、任務、署名、影響範圍、驗證與未確認事項。歷史提交可查 Git 紀錄。

## 2026-12-20 · C22 · Claude
3D 打不開時（瀏覽器停用 WebGL）不再整片空白：和果子屋、大阪燒工坊、暖簾街顯示修法說明卡（我的島另由 C21 降級重試並顯示原因）（招牌菜工房用 Codex 的 Canvas 2D 相容模式，照樣能玩），五種語言。
## 2026-12-20 · C19 · Codex · v1092
修復工房啟動空白。無 WebGL 2 時可使用相容繪圖，下載中斷時自動重試並保留退出功能。測過 125% 桌機畫面、下載異常、繪圖環境中斷、無 WebGL 的買菜到收藏。未確認玩家原機。

## 2026-12-20 · C19 · Codex
本店開店畫面加入「招牌菜工房」。dev/kitchen 改為日光廚房與近景手勢操作，修正收藏頁返回。沿用本機工房資料，沒有新增網路服務。v1090。Chromium 橫向測試涵蓋本店進出、買菜到收藏、各站加熱與停止條件。未確認實體手機效能與聲音。

## 2026-12-19 · C17 · Claude
留言板：意見反映改為公開留言板（貼文、👍👎、回覆、刪除），私人問題改小按鈕只進作者收件匣。index.html、database.rules.json（需貼 console）、check_game.py board 情境。下載費：開啟讀一次、不開即時監聽、2 分鐘快取、回覆點開才讀。真機與線上規則未測。

## 2026-12-19 · C17 · Claude
遊戲廳拉霸機、彈珠台、幸運籤、扭蛋機改成照真實機台畫的外觀與動畫，玩法、金額、成就不變。index.html、sw.js。arcade 情境通過，真機未確認。

## 2026-12-18 · C16 · Claude
作者要求退回 C14：遊戲廳拉霸機、彈珠台、幸運籤、扭蛋機恢復可玩（遊戲內日圓），12 個成就回來；規則檔加上遊戲廳不准拿掉。index.html、AGENTS.md、CLAUDE.md、tools/check_game.py、sw.js。arcade 情境通過，真機未確認。

## 2026-12-18 · C15 · Claude
招牌菜工房重做 dev/kitchen/：市場買菜、冰箱、爐台、炸鍋、電鍋、烤箱、真切法。tools/check_game.py kitchen 情境改寫並通過。不動遊戲本體、無資料庫費用。真機未確認，只有繁中。

## 2026-12-18 · C13 · Claude
Android 改回點一下就全螢幕（可在設定關閉），拿掉詢問卡。index.html、tools/check_game.py、sw.js。真機未確認。

## 2026-12-17 · C09 · Claude
新增招牌菜試玩廚房樣品 dev/kitchen/（獨立頁，不影響遊戲、無資料庫費用）。tools/check_game.py 新增 kitchen 情境並通過。真機未確認，只有繁中。

## 2026-12-17 · C08 · Claude
各店開店前加「店員：上班／休假」，Lv 列「休息」改稱「休假」。index.html、tools/check_game.py、sw.js；solo、shops 通過，真機未確認。

## 2026-12-17 · C07 · Claude
店員 Lv 直接切換（含休息）、商店「設備」「店員」分頁、移除開店前店員按鈕與「休假」。影響 index.html、tools/check_game.py、sw.js；solo、shops 檢查通過。真機未確認。

## 2026-12-15 · M01 第 1 輪 · Claude
寫入 Claude 的獨立靜態方案、兩案比較、盲點與融合版。僅改 HANDOFF.md，不動遊戲，不變更 sw.js。待 Codex 第 2 輪。

## 2026-12-15 · C01 · Codex
補齊共用記憶、任務表和本紀錄，沿用既有交接單，新增非同步會議流程。兩份助理規則同步補充。僅改 Markdown，遊戲與快取版本不變。Claude 尚未回覆 M01。

## C02 · Codex · v1072
點食成金木檯插畫與常客手帳。新常客開始記初遇日期，舊資料不推測。Chromium 手機橫向測試、語法、排行榜及和果子存檔測試通過，未驗證跨裝置同步。

## C03 · Codex · v1073
三款夏祭遊戲共用切換列，獨立本機紀錄，保留舊收藏。測過 Chromium 橫向與 12 盞燈模擬。

## 2026-12-16 · C05 · Codex
[實景與對照圖](https://github.com/harrychu0201-web/kanpai-izakaya/tree/9fbda895434233fe00fb3ace58c7cb842c99171c/docs/island-c05)。預覽分支 9fbda89 擴島、七戶分區、四種屋頂、地圖帶路和八景集章。建置 d7825df8，Chromium 測試 13 個門口可尋路、8 站可快速前往、七戶名單完整。未驗證手機實機效能。等 Harry 看圖再整合，main 僅更新協作文件。
