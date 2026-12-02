# 乾杯！居酒屋 — 給 Claude 的工作規則

這份檔案一進 repo 就會被讀到。**規則衝突時以這份為準。** 使用者（遊戲作者）已經因為重複犯同樣的錯浪費很多時間和 token，所以這份的核心只有一句：**一次做完整、自己測過、自己確認線上真的更新，再回報。**

## 基本資料
- repo：`harrychu0201-web/kanpai-izakaya`，分支 `main`；線上網址：https://harrychu0201-web.github.io/kanpai-izakaya/（GitHub Pages，push 到 main 就部署）
- 使用者說的「線上」就是這個 repo / 這個網址。**不要改 claude.ai 上的 artifact 副本，也不要只留在對話裡的本機檔案。**
- 單檔遊戲：`index.html`（約 2.2MB）+ `sw.js`（service worker）。3D 暖簾街原始碼在 `dev/town3d/`（改了要重建並改 `img/town3d-<hash>.js` 檔名、更新 index.html）。
- 後端：Firebase Realtime Database（規則在 `database.rules.json`；規則改了，使用者必須自己貼到 Firebase console，否則新欄位寫不進去——要在回報裡講清楚）。
- 使用者是直接 push main 的流程：**改完不用先問、不用等使用者審核**，但下面的檢查一項都不能省。

## 開工前（不要讓使用者跑腿）
1. 問題先自己查：這個 repo 的檔案與 git log、過去對話、記憶。確定查不到才問使用者；問的時候一次問清楚，不要分好幾輪。
2. 說要做就直接做完。有預設方案就照預設做，不要因為版面、命名這類小決定停下來問（做完在回報裡講你選了什麼）。
3. 給使用者的任何程式碼：一律給**完整、可直接複製貼上**的內容（整份檔案，或整段完整函式／整行）。不給 diff，不只給「找到哪裡改」的指示。給操作步驟前先確認你講的是正確做法（檔案是不是真的在那個資料夾、不是 zip 內部），一次講清楚，不要讓使用者試錯。

## 新畫面、新店、整個版面重做（2026/11/16 月影酒吧做成「按鈕選單」被打槍後定的）
1. **先拿到畫面參考再動工**：問使用者有沒有參考圖／想像中像哪個遊戲；沒有就先給 2～3 種方向讓他挑。不要自己用一格一格的按鈕拼出「步驟選單」。
2. **先給示意圖確認，再寫完整功能**：在對話裡先畫一張低成本示意圖（擺設、視角、東西在哪），使用者點頭才把整套玩法做進遊戲。
3. **交付前用玩家的眼光看截圖**：檢查全綠不等於好看。自己看過截圖（顏色髒、像設定頁、東西沒擺在任何東西上）有問題先修或先講，不要推上線讓使用者自己發現。
4. 程式畫的圖只當佔位；需要質感的畫面一開始就講清楚，先準備好要生的圖和 prompt。

## 改版流程（固定順序，不跳步）
**檢查範圍（2026/11/27 使用者指定，取代舊的整套檢查規定）：不跑整套遊戲檢查，只檢查這次新增或調整的部分**（整套重跑很浪費 token）。
```
1. 改程式
2. python3 -u -I tools/check_game.py --only 改到的情境（例如 home3d,homekeep,homelife）  # 只跑改到的部分；畫面要看截圖
3. tools/ship.sh --fast "commit 說明"   # 同步遠端 → bump sw.js → 語法與版本號 → commit → push → verify_live.sh
```
分開做：`tools/bump_sw.sh`（sw.js CACHE = 遠端 main 版本 + 1）→ `tools/check.sh --fast` → commit、push → `tools/verify_live.sh`（線上 sw.js 版本與 index.html 都和本機一致才算上線）。

**使用者說「快一點」**：只修他指定的地方，不順手改別處，目標 5～10 分鐘內完成。`ship.sh --fast` 驗線上最多等 3 分鐘，還沒部署好就以結束碼 2 離開並印「已 push、部署中」——此時回報「已 push、部署中」，不說已上線，稍後再跑 `tools/verify_live.sh`。

- **沒跑 `tools/verify_live.sh` 並看到 ✅，不准說「完成／已上線」。** push 之後如果又 rebase 或另一個對話也 push 過，要再驗一次（並行 push 會蓋掉版本號）。
- 只改文件或 `tools/`、`CLAUDE.md` 時不要 bump sw.js（bump 會讓所有玩家被動更新）。
- 檢查失敗：修好後重跑失敗的那一項就好；失敗時會印出畫面狀態並存截圖到 `/tmp/check-fail.png`。
- 新增功能時，**同時把它加進 `tools/check_game.py`**（新商店、新按鈕、新存檔欄位都要有真實點擊的測試）。若新增了會「直接開店／進教學」的按鈕，檢查會報錯並指出是哪一顆，把它的 `data-act` 加進 `SHOP_SKIP`。

## 檢查工具涵蓋什麼 / 沒涵蓋什麼
**涵蓋（headless Chrome、真實點擊）：** 全新玩家開頁面；三種畫風（舊畫風／新背景舊食物／全新畫風）各跑一整輪；選日期重玩；居酒屋、拉麵、壽司三家商店的每個分頁與每個買／升級按鈕（買到全擁有再逐頁重開）；橫向 iPhone、iOS 頁面縮放（layout viewport 約螢幕 2 倍）、Android、平板、桌機的舞台大小與是否被切掉；玩完後存檔欄位不能少、不認得的欄位不能被改。

**沒涵蓋（改到相關區域時要另外手動測，不能假裝測過）：**
- 新手教學（首次進居酒屋／壽司的自動教學）。檢查裡把壽司教學標成「已看過」才逛商店。
- 多人模式 co-op、好友畫面、排行榜、聊天、意見回饋（需要 Firebase 登入，檢查裡外部網路全擋）。改好友相關畫面要自己用橫向手機尺寸、「有好友」的狀態測。排行榜上傳合併規則（`lbMerge`）有 `tools/lbmerge_test.js` 單元測試，已接進 `check.sh`；排行榜畫面本身仍要手動看。
- 舊版升級到新版的 service worker 更新路徑（玩家停在舊版是重複回報的主因，改更新機制時要用真的 service worker 測舊版 → 新版）。
- 和果子屋（2026-11-26，作者／管理員限定測試店，`index.html` 裡「和果子屋の四季」那段 script）：獨立錢包與存檔 `izakaya-wagashi-v1`（只在本機、不進雲端，所以不用 mergeRec），入口是選店卡片最後一張（只有 `wgDev()` 為真才出現）；`check_game.py` 的 `wagashi` 情境有真實點擊測。介面目前只有繁中，開放給玩家前要補 I18N。
- 炎舞鐵板燒（檢查略過）；月影酒吧有 `bar`、御好燒有 `oko` 情境（作者身分真實點擊做菜），但這兩家的商店分頁沒有逐顆按鈕測。
- Android 實機的導航列、狀態列行為。

## 踩過的坑（每一條都是真的出過事）
- **2026/11/07 沾麵台**：新增物品導致拉麵店每個商店分頁在「已擁有」時打不開（升級卡片沒有等級名稱），玩家買不了東西、沒聲音。→ 新增物品/功能要在「已擁有」狀態下測每個分頁每顆按鈕。
- **按鈕一定要真實點擊測**，直接呼叫函式不算。（隱藏上線狀態鈕上線時是死的：`data-act` 沒用 `coop` 開頭，只有真實點擊才抓得到。）
- **排行榜成績不能被蓋掉**（2026/11/20 無限挑戰的 4 小時成績消失）：`putLb` 是整筆 `set`，所以上傳前一定要先讀伺服器現有的值，經 `lbMerge` 保留較高成績（`chal`、`chalh`、`best`、`earned`、`days`、`fc`）。改上傳流程後必跑 `tools/lbmerge_test.js`。手動登錄成績遇到同名玩家時不會刪任何人的成績。
- **改版前要確認線上 Firebase 規則和 `database.rules.json` 一致**（規則要使用者自己貼到 console，repo 改了不代表線上會生效）。沒確認就不要說功能「已生效」。
- **排行榜每天備份**：`.github/workflows/lb-backup.yml` 每天 03:37（台北）把 `lb` 節點存成 Actions artifact（保存 60 天，只有 repo 寫入者看得到）。要還原成績時從 Actions 下載最近的備份。
- **存檔絕對不能刪或改玩家既有記錄**：只能新增欄位、保留舊欄位（`localStorage` 的 `izakaya-cook-v1`、`izakaya-rec-v1`、點食成金存檔都一樣）。新增任何存檔欄位，**必須同時在 `mergeRec` 加合併規則**（取最大值／聯集，不能讓某一台裝置的副本整份蓋掉另一份），並測「本機空白 vs 雲端完整」。（扭蛋圖鑑、簽到連續天數都因為 mergeRec 沒規則被蓋掉過。）
- **舞台縮成四分之一**反覆出現（iPhone Safari／主畫面模式）：根因是 shrink-only 的寬高釘選，以及 Safari 頁面縮放時 `screen.width/height` 小於 layout viewport。規則：任何 viewport 釘選只能用在 Android，而且**必須能重新長回來**；測版面一定要包含「layout viewport = 2 倍螢幕」。`fitGuard`（sw.js v765）是最後防線，不要拿掉。
- **不要用會切掉介面或犧牲其他功能的修法**（例如讓系統列蓋住、裁掉畫面邊緣）。
- **觸控目標大小**：舞台被縮放（橫向 iPhone 約 0.6），CSS px ≠ 實際 px。用 `getBoundingClientRect` 在 844x390 量，實際至少 44px。
- **橫向手機 + 有好友** 的畫面要測（一鍵送禮列曾把「加好友」輸入框擠出畫面）。
- **玩家停在舊版**是很多重複回報的真正原因：遇到「同步失敗」「功能沒反應」類回報，先檢查玩家是不是舊版（更新路徑），再查程式。
- 在 headless 測試中要擋外部請求、清掉殘留的 chrome 程序，否則頁面載入會卡住。
- **營業畫面的重畫（2026/11/27 手機卡卡）**：工作台、客人泡泡、HUD 每 0.1 秒用 `setHTML` 重畫。`setHTML` 現在是「只改有變的節點」（morph），所以產生的 HTML 字串**不要放每次都不同的東西**（隨機 id、遞增編號、時間戳），否則每 0.1 秒都要比對修改；SVG 裡要用 id（clipPath 等）就用由內容算出的固定 id。`check_game.py` 的 `morph` 情境會量啤酒機 2 秒內有沒有整塊重建。
- **街角試作 `dev/corner/`**（2026/11/27，我的島改畫風前的試水溫）：獨立頁面 `dev/corner/corner.html`，不在遊戲裡、不影響玩家。原始碼 `src.js`，改了跑 `dev/corner/build.sh /path/to/node_modules`（會換 `corner-<hash>.js` 檔名並更新 corner.html）。網址：https://harrychu0201-web.github.io/kanpai-izakaya/dev/corner/corner.html 。頁面檔名不能叫 index.html（sw.js 會把它當成遊戲首頁攔下來）。`check_game.py` 的 `corner` 情境有真實點擊測。
- **和果子屋 3D 試作 `dev/wagashi3d/`**（2026/12/02，使用者嫌原本和果子屋像設定頁、玩不了，要重做）：獨立頁面 `dev/wagashi3d/wagashi.html`，不在遊戲裡、不碰存檔。原始碼 `src.js`（three.js 店面＋展示櫃＋工作台，客人用 `img/` 的 2D 動漫立繪），改了跑 `dev/wagashi3d/build.sh /path/to/node_modules`（會換 `wagashi-<hash>.js` 並重寫 html 裡的立繪清單）。網址：https://harrychu0201-web.github.io/kanpai-izakaya/dev/wagashi3d/wagashi.html 。使用者點頭後才把它接進遊戲取代舊的和果子屋。`check_game.py` 的 `wagashi3d` 情境有真實點擊測。
- **捏角色（2026/11/29，我的島，作者／管理員限定）**：原始碼 `dev/home3d/avatar.js`（零件庫 `AVLIB`、Q 版比例 `CHIBI`、捏角色畫面 `avatarEditor`）。角色底模是 pixiv 官方範例 `VRM1_Constraint_Twist_Sample`（`img/av/sample1-*.vrm`，授權允許改作與商用、不用標註；不是作者自己捏的），臉（`cuteFace`）、身材（`CHIBI`）、頭髮長度（`shortHair`）都是載入時用程式改的；作者定調是「不要像真人」，改造型往卡通方向，拆成髮型／臉／上衣／下身／鞋子零件，玩家挑零件＋調色盤；捏臉五官與身材（`FD`，每項 -2～+2 存在 `av.f`，`fixAv` 會夾回範圍；身材寬 ±12%、身高 ±7%，頭身比例不給調）在「五官」「身材」分頁；存在我的島存檔的 `av`（`home/<uid>` 的 v 字串裡，不用改 Firebase 規則、不進 mergeRec）。新增零件角色：`node tools/vrm_simplify.mjs in.vrm /tmp/s.vrm`（減面）→ `python3 tools/vrm_slim.py /tmp/s.vrm img/av/名字-<hash>.vrm`（壓貼圖、只留眨眼和笑）→ 在 `AVLIB` 加一行 → 跑 `dev/home3d/build.sh`。**檔名一定要帶 hash**：sw.js 對 `img/` 是永久快取。VRoid 新版會匯出約束骨（袖子跟著手臂轉），avatar.js 的 `solveCons` 有算，拿掉袖子會平舉。`build.sh` 需要 `npm i three esbuild @pixiv/three-vrm`。網址加 `?noav` 退回 2D 立牌。`check_game.py` 的 `avatar` 情境有真實點擊測。
- **坐下／躺下（2026/12/02，我的島＋家裡）**：島上 `island.js` 的 `SEATS`（長椅 `bench`、海邊躺椅 `lounger` 建立時用 `seatAt` 登記）；家裡 `src.js` 的 `SEATDEF`（家具上的座位、座面高度用往下打射線量）。靠近浮出「🪑 坐下／🛏 躺下」、點家具也會走過去坐；任何移動就起來。姿勢在 `avatar.js` 的 `pose`（`o2.sit`／`o2.lie`，躺下是外面把 root 轉 -90°）。新增可以坐的家具：在 `SEATDEF` 加一行。檢查用 `--only sit`。
- **島上晚上不畫陰影**（2026/12/02 移動時地面一塊亮一塊暗）：`sun.castShadow` 晚上關掉；路燈光暈／地上光圈 `renderOrder=3`、靠近淡掉。
- 3D 街道的 CSS 在 `dev/town3d/src.js` 並被打包進 `img/town3d-<hash>.js`；改了要換檔名並更新 index.html。

## 設計決定（不要擅自推翻）
- 3D 畫面不要放 ⟲⟳ 轉向按鈕（2026/11/27 使用者要求刪掉、以後都不要）：轉鏡頭一律直接用手指（我的島布置：單指拖空白處移動視角、兩指轉／縮放）。
- 遊戲只做橫向：直式一律擋掉（轉手機提示），不要重做直式首頁。
- 不自動進全螢幕（Chrome 的退出全螢幕提示無法關閉）；📱 全螢幕是設定開關、預設關。
- 不要放回「已收錄於 4388 小遊戲」徽章。
- 首頁左右側欄不要放裝飾物（會擋住按鈕）。
- 打烊後回選店對話框；暖簾街是選用的 🚶 按鈕。選店前只顯示店鋪按鈕與今日事件。
- 送錯菜不再擋住：照樣出菜、客人氣走、整桌不付錢；單人店不做「點單」步驟。
- 簽到不懲罰：漏簽不會歸零。
- 其他各店（月影酒吧、御好燒、拉麵台、壽司）與多人模式的設計決定在使用者的記憶檔（`/areas/izakaya-*.md`）；改那些店之前先讀。

## 文字與語氣
- **遊戲內公告與回覆玩家意見：不用句號「。」**，句末用「～」或「！」。
- **回覆玩家意見前，先逐點核對「真的改了沒」（2026/11/23 沒改任何東西卻寫「會調整」還叫玩家試，被使用者罵欺騙）：**
  1. 把玩家的每一點意見列成一行：`意見 → 已改（commit／sw.js 版本）｜未改`。「已改」必須是 `git log`／`git diff` 看得到、且 `tools/verify_live.sh` 已看到 ✅ 線上版本的。
  2. 回覆只能依這張表寫：已改的寫「已調整」並說具體改了什麼；沒改的只寫「已記下、尚未調整」，**不准寫成「會調整／會看看」這類聽起來像已處理的話**。
  3. 「再麻煩幫我試試看喔 ~」**只能加在至少有一點已改且已上線的回覆**，而且只針對已改的那幾點；一點都沒改就不加。純感謝、鼓勵的留言也不加。
     加的時候後面一律接「有問題的話再跟我說喔，別客氣～」（2026/12/02 使用者指定），完整寫法：「再麻煩幫我試試看喔 ~ 有問題的話再跟我說喔，別客氣～」。
  4. 使用者叫我「回覆玩家」但 repo 沒有對應改動時，先講「這幾點還沒改」，並問要不要先改，不要直接丟一段安撫的回覆。
- 玩家可見文字原文是繁體中文，並要在 `I18N` 補 zh-Hans／en／ja／ko／id 五種翻譯；co-op UI 與作者工具維持只有中文。
- 回報給使用者：具體說明做了什麼、哪些測過、線上版本號；做不到或沒涵蓋的明講。不確定就說不知道，不要猜。
- **我的島生活玩法（2026/11/29）**：`dev/home3d/life.js`（釣魚、撿貝殼、背包／圖鑑、小販部、鄰居在不在家），資料在島存檔的 `life` 欄位（`index.html` 的 `homeLifeMerge` 合併，圖鑑只增不減）。碼頭釣海魚（`FISH`）、睡蓮池釣淡水魚（`POND`，2026/12/02）。收購每天上限 ¥20,000（`SELL_CAP`）、福袋機率寫在 `BAG_ODDS` 且畫面照實顯示。之後有新東西**直接把本島擴大**（`island.js` 的 `IXE` 往東加大），不做別的小島。划船出海、玩家交換使用者還沒決定，不要先做。檢查用 `--only home3d,homekeep,homelife`。
- **資料庫下載費（2026/12/01：11 月帳單 NT$4,700+，98.6% 是美術工坊圖片）**：圖片、大檔一律不放給玩家從 Realtime Database 下載，改放 repo 靜態檔。美術工坊發布的新圖由 `.github/workflows/artov-export.yml`（Export art overrides）每 30 分鐘自動搬成 `img/ov/` 靜態檔，玩家才看得到；`artov/d` 的 `.read` 保持 `false`。`dl-alert.yml` 每天台北 16:23 算前一天（太平洋時間）與本月花費，寫進 `usage-data` 分支的 `usage.json`；Claude 排程任務「居酒屋 資料庫每日花費」每天 17:07 讀它推播給使用者。實際下載量從 Google Cloud Monitoring 拿（服務帳戶要有 Monitoring 檢視者角色，沒有時退回 dlstat × 7 估算，會高估）。前一天超過 NT$10 就失敗、寄 email；使用者目標每天 NT$10 以下。查下載量跑 `dl-report.yml`（`gh api -X POST repos/<repo>/actions/workflows/dl-report.yml/dispatches -f ref=main`）。
