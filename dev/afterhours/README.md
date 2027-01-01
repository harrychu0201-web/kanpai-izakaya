# 打烊後的店（只有作者和管理員看得到入口）

2027-01-01 Harry 看過可走動樣品後指定上線。入口是選店那一列的「打烊後的店」卡片（`index.html` 的 `ahCard()`、`openAfterHours()`，身分用 `ahDev()`）。全螢幕 iframe `#ah3`，左上「離開」送 `ahx` 關掉。不讀寫存檔，不連 Firebase。

- `src.js` 走動、碰撞、座位、雨和煙。`sound.js` 合成雨聲與炭火聲，照遊戲的音效開關和音量。
- `data/` 是烘好的場景。光影、擺設、桌椅和碰撞都從 `after-hours-sample` 分支的 `after-hours-seating/scene.py`（Blender）產生，重烘步驟在該分支的 `after-hours-walk/README.md`，**該分支不要刪**。重烘後把它的 `after-hours-walk/data` 複製過來。
- 改了任何一個檔案都要重新打包：`node dev/afterhours/build.mjs /path/to/node_modules`，產生 `img/afterhours-<hash>.js`。
- 約 39.8 萬個三角面、每格 39 次繪製、下載約 3 MB（打開才下載）。
- 檢查：`python3 tools/check_game.py --only afterhours`。
- 介面文字目前只有繁中，開放給所有玩家前要補五種語言。老伯是平面立繪、永遠面向玩家。
