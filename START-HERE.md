# 乾杯！居酒屋｜打烊後的店內空間

**Claude 接手請從這裡開始。** 先看 [專案規則](AGENTS.md)、[驗收紀錄](REPORT.md) 和下方參考圖。以 Harry 最新交代為準。

[手機橫向試玩現有 3D 樣品](https://raw.githack.com/harrychu0201-web/kanpai-izakaya/after-hours-sample/after-hours-walk/walk.html) · [看原始碼](after-hours-walk/main.js) · [建置說明](after-hours-walk/README.md)

此連結透過第三方讀取公開分支的 walk.html，有短暫快取。修改後請重建並將 walk.html 和原始碼一起提交，更新 REPORT.md。若只想看格局提案，請先把圖放在分支給 Harry 確認。

- https://github.com/harrychu0201-web/kanpai-izakaya/tree/after-hours-sample
- 交接版本 178433b6d42858ee20de0684b1daaa9772438934。若遠端有新進度，先比對並保留其他人的變更。不要改 main、合併或上線。
- 2027-01-01 Harry 看過中央吧台版效果圖後說「試試看吧」，Claude 已把可走動樣品整個重做成這一版（和室版只留在 git 紀錄）。等 Harry 用手機試玩回報。
- 已同意的方向：一般高度桌椅、參考真實老酒場、中央コ字吧台、二／四／六人桌都要有。保留雨夜、暖光和老伯立繪。不加任務、倒數或分數。
- 作者想要能自由走動、坐下、和朋友自然相處的日式居酒屋。即使什麼都不做也舒服。
- 效果圖與歷次調整：[提案](after-hours-seating/README.md)。

## 參考

![一般桌椅、竹簾、同桌視角](reference/seating-ref.jpg)
![夜間店內及吧台](reference/roomref.jpg)


- reference/seating-ref.jpg 來自 https://www.bilibili.com/video/BV19eydYAEjA/ 的分段預覽，依序約 00:57、02:35、05:10、09:35。看桌椅高度、人物距離、竹簾與鄰桌的關係。
- reference/roomref.jpg 來自 https://www.bilibili.com/video/BV1XJQPYTE8t/ 的分段預覽，參考晚間的空間深度。兩張僅供討論，未取得完整影片，勿把預覽圖當遊戲素材。
- [reference/walk-preview.mp4](reference/walk-preview.mp4) 是舊和室版樣品的逐格示範，供辨識需調整的地方，不能用作效能測量。

## 技術入口

- after-hours-walk/walk.html 是可直接開啟的單人試玩檔。場景來源是 after-hours-seating/scene.py，經 walk_bake.py 烘光後打包，步驟見 [建置說明](after-hours-walk/README.md)。main.js 只管操作、碰撞、座位與雨、煙。不要只改打包後的 HTML。
- after-hours/ 為另一份固定視角的雙人區網樣品。多人與食物互動尚未移入 3D 版。保留舊版供比對。
- REPORT.md 由新到舊，含手機模擬畫面、測試與限制。尚未驗證實機流暢度。


## 2027-01-02 更新

可走動版已接進正式遊戲（main 的 `dev/afterhours/`，限作者／管理員），之後的玩法、人物、聲音都在那邊改。這個分支只留**場景來源**：`after-hours-seating/scene.py`（房間）、`props.py`（能吃喝的餐點、熟客桌上的東西）、`walk_bake.py`、`walk_pack.py`。重烘後把輸出複製到 main 的 `dev/afterhours/data/`。這個分支的 `after-hours-walk/` 是舊樣品，不再更新。
