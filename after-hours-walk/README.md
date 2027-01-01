# 打烊後的店內｜可走動版

用支援 WebGL 2 的 Safari 或 Chrome 開啟 `walk.html`（單一檔案，約 3 MB，不連外部網路）。

- 一開始坐在老伯對面。手機橫向：拖曳畫面轉頭，按「起身」後左下搖桿走路，靠近椅子按「坐下」。
- 電腦：拖曳或方向鍵轉頭，WASD 走路，E 坐下／起身。
- 第一次碰畫面會開雨聲和炭火聲，右上角可靜音。
- 51 個位子能坐，店員側的缺口可走進中央吧台。

## 做法

場景只有一份：`../after-hours-seating/scene.py`（效果圖用的 Blender 場景）。光影先用 Cycles 算好存進每個頂點，手機端不算燈光，只做貼圖、房間反光和色調查表。要改擺設就改 scene.py，再依序重跑：

```sh
pip install bpy pillow numpy
cd after-hours-seating
mkdir -p /tmp/walk
python3 walktex.py /tmp/walk            # 木紋、灰泥、地磚貼圖
python3 walk_bake.py /tmp/walk 420      # 精簡面數＋烘光（2 核心約 11 分鐘）
python3 walk_pack.py /tmp/walk ../after-hours-walk/data
python3 lut.py ../after-hours-walk/data # 色調表，改曝光才要重跑
cd ../after-hours-walk && npm install && npm run build
```

`main.js` 是操作、碰撞、座位、雨和煙；`data/` 是烘好的場景；`page.html` 是介面。網址加 `?dev` 會開放 `window.walk` 供測試。座位和碰撞由 walk_bake.py 從桌椅位置自動產生。Three.js 授權見 LICENSE-three.txt，短冊字型 Yuji Boku 為 SIL OFL。
