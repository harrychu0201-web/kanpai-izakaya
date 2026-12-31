# 一般桌椅版格局提案（2026-12-31，Claude）

狀態：等 Harry 看圖。只有效果圖，還沒做成可走動版。未改 main、未上線、未改 after-hours-walk。

![座位視角](seat.png)
![從吧台走回座位](aisle.png)
![平面](plan.png)
![新舊對照](compare.png)

- 桌高 72 cm、椅面約 45 cm。長椅、椅子、高腳凳，沒有榻榻米、坐墊席地和障子。
- 參考影片只借格局和氣氛：圓木牆與手寫紙、厚木桌、竹簾、深處吧台與小燈泡。保留雨窗、老伯立繪、紅燈籠和原本手寫字。
- scene.py 用 Blender 5（pip 的 bpy）算圖，尺寸單位公尺，重做 3D 時可沿用座標。
- 重算：`python3 textures.py`，再 `python3 scene.py seat 1688 90 out.png .5`（seat、aisle、plan）。後製用 post.py。
- 算圖的光影比手機即時 3D 細，實作後會有落差。桌數和動線未定案。
