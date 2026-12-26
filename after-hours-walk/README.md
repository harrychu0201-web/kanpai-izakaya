# 雨夜散步

用支援 WebGL 2 的 Safari 或 Chrome 開啟 `walk.html`。全部素材與程式在單一檔案內。若手機的檔案預覽不執行 JavaScript，可從電腦在本資料夾啟動僅供本機的測試伺服器。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

在同一台電腦開啟 http://127.0.0.1:8080/walk.html 。

- 橫向手機左下拖動走路，右側拖動看四周。站在坐墊或凳子旁，點右下角的座位提示。坐著可以轉頭，點「起身」回到剛才的站位。
- 電腦用 WASD 走動，滑鼠拖動或方向鍵轉頭，E 入座或起身。
- 第一次接觸場景會開啟雨聲和炭火聲，右上角可靜音。
- 想找原本的視角，走進包廂，沿桌旁的空位走到桌子另一端的藍坐墊，點「坐下」。入口處的「窗邊坐下」是另一個座位。

## 建置

在此目錄執行 `npm install` 和 `npm run build`。需要 Node.js 18 以上。建置會讀取前版的 `../after-hours/sound.js`，將 Three.js、聲音、場景和貼圖內嵌到 `walk.html`。不需要 Firebase 或外部 CDN。

場景座標依原交接包 room.py、table.py、guest.py，以公尺表示。幾何函式參數依序為水平位置、朝吧台的距離、離地高度，轉成 Three.js 的 X、負 Z、Y。立繪與圖案使用交接包 t/ 的 WebP 轉檔。Three.js 授權見 LICENSE-three.txt。
