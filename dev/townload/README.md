# 我的島載入畫面「小鎮蓋起來」的重拍工具

島上房子、店、路的位置或外觀大改後要重拍，不然載入圖跟真的島對不上。這些檔案不會進遊戲。

1. `mkdir -p /tmp/w && cp dev/townload/* /tmp/w/ && cp dev/townload/view.json /tmp/w/tv.json && cp dev/townload/shot.py /tmp/w/ts.py && cp -r dev /tmp/w/devcopy`
2. `python3 hook.py`：在 island.js 的副本加上分階段顯示（木架、鷹架是這裡畫的）；`sh mkjs.sh` 打包。套件裝法同 `dev/home3d/build.sh`。
3. `python3 ts.py 15 t_ all`（白天）、`python3 ts.py 20.5 u_ all`（晚上）：各拍 18 張。
4. `python3 atlas.py`：拆成零件大圖寫進 `img/isl-town*`，座標在 `/tmp/w/town.json`，貼回 `index.html` 的 `ISL_TOWN`。

拍完先看最後幾張有沒有路人走進畫面，有就用前面乾淨的張數補掉再跑 atlas.py。
