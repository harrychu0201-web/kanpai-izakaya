# 打烊後的包廂｜雙人互動試玩版

接續 `830fff7`，僅在 `after-hours-sample`。沒有接入遊戲、上線、讀取帳號或使用 Firebase。未改 main。操作與區網開房方式見 [README](after-hours/README.md)。直接從 repo 試單人可在電腦開啟 `after-hours/index.html`。

## 本輪變更

- `after-hours/index.html`、`scene.js`、`sound.js` 保留已選定的 1688 × 780 底圖和老伯，新增互動層。首次觸碰啟音，避免每次拿菜都把雨聲關掉。
- `after-hours/play.js` 處理拖曳近看、拿取、剝豆、吃烤串、喝綠茶、放回、打招呼、老伯閒聊和接食物。朋友在場時可互遞食物。
- `after-hours/friend.webp` 和 `skewer.webp` 分別沿用 repo 的 `img/sg-cat-happy-d060e65c.webp` 和 `img/art-negima-done-1.webp`。貓咪僅在另一位玩家入座時出現。
- `after-hours/host.cjs`、`table.js` 在記憶體維護兩個座位和持有狀態，主機依序判定動作並用 SSE 通知兩人。單人版共用判定。另有 `table.test.cjs`、`README.md`、本報告及下方三張 `review/` 截圖。

## 驗收紀錄

- 兩個獨立 Chromium 瀏覽器環境連本機主機，確認甲拿串 → 遞給乙 → 乙給老伯 → 乙拿豆 → 回遞給甲 → 甲吃豆、喝茶。逐步比對甲端兩人的持有狀態。第三人看到滿座，乙離桌後可換另一人加入。沒有 JS 錯誤。
- 手機橫向 844 × 390 和單檔 667 × 375 模擬。修正操作提示遮食物、朋友的手碰到桌上物件、老伯接烤串時竹籤靠眼睛太近。
- 在 after-hours 下執行 `node --test table.test.cjs`，三項通過。涵蓋重複點擊、雙方手滿、朋友離開、同時分給老伯等情況。
- 未實測兩支手機和 Wi-Fi、實體 Safari、長時間斷線重連及耗電。區網明文 HTTP，僅適合可信任的私人網路。尚無跨網配對、語音或帳號。關閉頁面可能遺失手持物，房間不保存。
- 此版是兩位玩家和一位老伯。兩人視角都用同一張底圖，左右看是局部放大平移，沒有做 360 度房間。餐盤份量固定，手上持有物和分享事件同步，閒聊、雨聲和背景動畫由各端播放，沒有逐幀同步。喝茶與進食沿用原立繪的笑臉。

| 拿起烤串 | 老伯接過烤串 |
|---|---|
|![同桌](after-hours/review/share.png)|![分享](after-hours/review/offer.png)|

![單人橫向](after-hours/review/solo.png)

---

以下是之前版本的測試紀錄，最新操作以本輪 README 為準。

# 打烊後的包廂｜獨立樣品

分支 `after-hours-sample`，起點 `578669a`。供 Claude 驗收，未接入遊戲、未部署、未改 main。沒有任務、分數、倒數、存檔或外部請求。

## 怎麼看

在分支根目錄執行 `python3 -m http.server 8080 --bind 127.0.0.1 --directory after-hours`，用瀏覽器開啟 `http://127.0.0.1:8080/`，設為 844 × 390。輕觸畫面切換環境音。約 3.5 秒看笑眼收細，5 至 11.3 秒看舉杯與放下，之後會再出現。

## 休閒版更新

本次由 `9887d36` 接續，只改獨立樣品。原始 JPG 保留供比對，頁面只載入新版 PNG。

- `after-hours/room.png` 採用確認過的 1688 × 780 靜態試圖，已逐位元比對。桌面木紋和爐沿磨損減淡，毛豆、碗盤及烤串改成柔和的材質。
- `after-hours/index.html` 換底圖，調整袖子陰影、杯身和手部邊緣。
- `after-hours/scene.js` 在手機橫向尺寸複查後，調整三處動作。杯口隨手腕傾斜變窄，放下比抬起慢。雨線速度錯開，加入玻璃上緩慢滑落的水珠。炭火縮在新爐沿內，煙的濃淡隨上升變化。另調整笑眼停頓，切至背景後回來會接續原動作。
- `after-hours/sound.js` 三層雨聲緩慢起伏，窗邊雨滴稍偏左，炭火以短促的高低頻雜音疊合。輕觸首次開聲，再觸靜音。
- `after-hours/review/previous.png` 保存前次樣品，`sip.png`、`blink.png`、`small.png` 更新為本版。截圖取自 Chromium，舉杯及眨眼用固定時間抓取，另測即時播放。
- `REPORT.md` 更新測試結果和限制。

| 前次動態樣品 7.7 秒 | 休閒版 7.95 秒 |
|---|---|
|![前次樣品](after-hours/review/previous.png)|![休閒版](after-hours/review/sip.png)|

## 初版檔案與紀錄

- `after-hours/room.jpg` 是交接包「老伯坐對面」成品，已用 cmp 確認逐位元相同。保留構圖、光色、立繪與原本淡煙。
- `after-hours/index.html` 等比例顯示，疊上手、袖子及茶杯。原圖沒有握杯姿勢，使用另畫的 SVG 局部動作，桌上原杯留在原處。
- `after-hours/scene.js` 控制窗雨、上飄的薄煙、炭火局部明暗、笑眼與舉杯。
- `after-hours/sound.js` 用 Web Audio 合成雨聲和不規則炭火聲，切到背景時暫停。
- `after-hours/review/` 下列 PNG 為 Chromium 手機視窗截圖。本文為根目錄 `REPORT.md`。

## 同鏡頭三輪修正

1. 雨線太白且穿過窗框。逐格限制範圍，降低亮度，讓長短和速度有差異。
2. 煙頂截斷，炭火像一片橘色。煙隨高度散開淡出，炭火分成五處錯開明暗。
3. 袖口像硬方塊。移除方形袖口，讓袖線跟隨手腕旋轉，杯子靠近嘴邊才傾斜。

| 第一版 7.7 秒 | 前次修正版 7.7 秒 |
|---|---|
|![第一版](after-hours/review/first.png)|![前次修正版](after-hours/review/previous.png)|

![844 × 390 眨眼](after-hours/review/blink.png)
![667 × 375 全景](after-hours/review/small.png)

## 驗證與限制

- 另外測試單檔版，模擬頁面進入背景與恢復，音訊依序暫停與恢復。輕觸關閉後確認音訊已暫停，沒有對外連線。

- Chromium 模擬觸控，確認舉杯後收回、啟音有非零訊號、再次輕觸暫停，未見 JS 錯誤。直向轉橫向、667 × 375、1688 × 780、844 × 390 量測均等比完整顯示。寬高比不同時留邊。
- 老伯原圖是笑眼，眨眼只有短暫收細。嘴型沿用原畫，未另做吞嚥。手與茶杯是樣品新增圖層，是否搭配原畫待驗收。
- 未測實機 iOS Safari、Android Chrome、長時間耗電或手機喇叭聽感。未做正式遊戲回歸、其他角色或其他店面測試。未改打烊牌、牆上衣物或其他場景。
