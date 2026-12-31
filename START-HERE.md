# 乾杯！居酒屋｜打烊後的店內空間

**Claude 接手請從這裡開始。** 先看 [專案規則](AGENTS.md)、[驗收紀錄](REPORT.md) 和下方參考圖。以 Harry 最新交代為準。

[手機橫向試玩現有 3D 樣品](https://raw.githack.com/harrychu0201-web/kanpai-izakaya/after-hours-sample/after-hours-walk/walk.html) · [看原始碼](after-hours-walk/main.js) · [建置說明](after-hours-walk/README.md)

此連結透過第三方讀取公開分支的 walk.html，有短暫快取。現在看到的是 Harry 想換掉的和室版。修改後請重建並將 walk.html 和原始碼一起提交，更新 REPORT.md。若只想看格局提案，請先把圖放在分支給 Harry 確認。

- https://github.com/harrychu0201-web/kanpai-izakaya/tree/after-hours-sample
- 交接版本 178433b6d42858ee20de0684b1daaa9772438934。若遠端有新進度，先比對並保留其他人的變更。不要改 main、合併或上線。
- 作者最新回饋「我不想要和室欸而且不是我想要的感覺」。目前 3D 畫面的座位格局尚未通過。不要照現有榻榻米、坐墊和矮桌繼續細修。
- 作者想要能自由走動、坐下、和朋友自然相處的日式居酒屋。即使什麼都不做也舒服。保留雨夜、暖光和遊戲原本的老伯立繪。不加任務、倒數或分數。
- 待確認的提案是一般高度的木桌椅、靠牆長椅、半開放竹簾和多桌客席。先用一張第一人稱效果圖確認格局和視線，再決定如何重做 3D。桌數、動線及美術還沒定案。

- 2026-12-31 Claude 已出一般桌椅版效果圖，等 Harry 看圖：[提案](after-hours-seating/README.md)。

## 參考

![一般桌椅、竹簾、同桌視角](reference/seating-ref.jpg)
![夜間店內及吧台](reference/roomref.jpg)


- reference/seating-ref.jpg 來自 https://www.bilibili.com/video/BV19eydYAEjA/ 的分段預覽，依序約 00:57、02:35、05:10、09:35。看桌椅高度、人物距離、竹簾與鄰桌的關係。
- reference/roomref.jpg 來自 https://www.bilibili.com/video/BV1XJQPYTE8t/ 的分段預覽，參考晚間的空間深度。兩張僅供討論，未取得完整影片，勿把預覽圖當遊戲素材。
- [reference/walk-preview.mp4](reference/walk-preview.mp4) 是現有 3D 樣品的逐格示範，供辨識需調整的地方，不能用作效能測量。

## 技術入口

- after-hours-walk/walk.html 是可直接用 WebGL 2 瀏覽器開啟的單人試玩檔。修改來源為 main.js、page.html 和 art/。main.js 的 booth、hall、supper 分別建立包廂、店內、桌面。可沿用移動、碰撞與座位控制，改格局要同步處理碰撞和座標。
- 在 after-hours-walk 內執行 npm install 和 npm run build 重建 walk.html。建置依賴同層目錄外的 ../after-hours/sound.js，已附上。不要只改打包後的 HTML。
- after-hours/ 為另一份固定視角的雙人區網樣品。多人與食物互動尚未移入 3D 版。保留舊版供比對。
- REPORT.md 由新到舊，含手機模擬畫面、測試與限制。尚未驗證實機流暢度。
