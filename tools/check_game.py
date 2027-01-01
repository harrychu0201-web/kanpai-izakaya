#!/usr/bin/env python3
"""乾杯！居酒屋 上線前自動檢查（headless Chrome，全部用真實點擊）。

用法：python3 tools/check_game.py [--only 名稱,名稱] [--quick]
結束碼 0 = 全部通過，1 = 有失敗。失敗時會列出是哪個情境、哪一步、什麼錯誤。

涵蓋（對應 CLAUDE.md 的「踩過的坑」）：
  boot      全新玩家開頁面不能有任何 JS 錯誤
  styles    三種畫風（舊畫風 / 新背景舊食物 / 全新畫風）各跑一次：繼續 → 開店 → 營業 → 暫停 → 回主頁
  replay    選日期重玩：選一天 → 開始重玩 → 營業 → 回主頁（放棄重玩）；重玩中買月影酒吧 → 放棄／重新整理後真正存檔要保留
  shops     每家店的商店：每個分頁、每個買／升級按鈕都真的點過，買到全部擁有後再逐頁重開
  layout    橫向手機、iOS 縮放（layout viewport 約螢幕 2 倍）、Android、平板、桌機：舞台不能縮成一小塊、不能被切掉
  pick      選店橫向卡片、說明預設收合、設定「進遊戲後先到哪」（店家選單／暖簾街）
  bar       月影酒吧（含倒酒的 3D 水柱：出現、蓋掉 CSS 直線、不支援 WebGL 時退回）：右邊卡片的步驟清單（不蓋到手邊酒瓶、做酒時標出目前這步）、教學三杯用真實按住／畫圈／來回滑做完（含轉身到酒櫃拿酒）、打烊結算；第二天在商店買酒和配料、
            故意做錯 → 重做、再做曼哈頓（抖苦精、馬丁尼杯、手邊滿三瓶要換）和瑪格麗特（配料 B 頁的鹽口）；第三天暫停回主頁
  tut       新手教學（小夜對話框）：居酒屋真實點擊進入並點完、上一步、海風壽司教學點完、製作教學跳過；立繪載入、對話框不超出、按鈕 44px
  sit     我的島／家裡：長椅、躺椅、椅子、沙發、床可以坐下／躺下、起來
  islandnight 我的島晚上：draw call 不爆量、站在路燈旁光暈要淡掉、NPC 不比玩家小一截
  islandatlas 擴島地圖與八景
  islandbig 新版大島：模型載入、自動找路走到沙灘／碼頭／小丘頂腳踩地面、?oldisland 退回舊版
  home3d    我的島（3D，作者限定）：一般玩家看不到入口；島上拖曳轉鏡頭、改房子外觀並存檔、走回家進屋；布置買家具扣錢、拖曳、存檔；收銀台收錢；出門回島；重開還在；示範島、好友的島進屋留言送禮
  homelife  島上生活：小販部（限定、福袋、收購）、撿貝殼、走到碼頭釣魚、睡蓮池釣淡水魚、背包帶回家、鄰居在不在家與進屋坐坐、別人的島不做生意
  oko       大阪燒店（作者限定）：從麵糊開始真實點擊加料做完四道菜、順序錯加不進去、空手連點倒掉、放太久會焦、做好放保溫台、📖 做法暫停
  wagashi   和果子屋（作者限定）：一般玩家看不到入口；一天 6 位客人跑三檔難度、完美／普通品／超時、打烊隔夜食材、型拔成功與碎掉、裝飾、圖鑑、返回、存檔
  tepfix    炎舞鐵板燒：下架／上架、對話框上的提示看得到、燒焦時間
  keys      電腦鍵盤出餐：1～6 鐵板、Q／W 啤酒、同鍵再按送給等最久的客人、暫停時無效
  shopgun   每家店的商店都有武器分頁、買得到、營業時槍架拿得起來
  morph     工作台局部更新（setHTML）和整塊重建結果一致；營業中啤酒機不會每 0.1 秒整塊重建
  wagashi3dk 和果子屋 新廚房（蒸籠／燒烤／烤箱／冷菓／糖飴）12 種新商品真實點擊做完、商店買與上下架、新手教學、招財貓退款
  wagashi3d 和果子屋 3D 試作（dev/wagashi3d）：真實點擊做出四種和菓子、自由創作、丟掉、交給客人收錢；打烊存檔、商店買升級與店員、隔天生效（店員自動做與送、招財貓）、英文介面
  lblfit    營業畫面的字不能互相蓋住、不能被切掉；淨利不壓星星；晚上天色不蓋窗格和燈籠
  corner    街角試作（dev/corner）：開得起來、搖桿／點地面走路、白天傍晚夜晚切換、draw call 上限
  afterhours 打烊後的店：只有作者和管理員看得到卡片、進出、點餐上菜喝一口、起身、離開鈕、不動存檔
  kitchen   招牌菜工房：本店進出、買菜、切割、旋鈕、淋醬、評分及收藏
  lbedit    排行榜單筆成績編輯（作者限定）：✏️ 改值／清掉／擋上傳、一般玩家看不到
  fcsync    點食成金雲端同步：較新的操作勝過離線收益、買完 2.5 秒內上傳、切背景立刻上傳
  saves     玩完整條路徑後，玩家原本的存檔欄位一個都不能少、不認得的欄位原封不動
"""
import math
import argparse, functools, http.server, json, os, shutil, socketserver, sys, threading, time, traceback
from playwright.sync_api import sync_playwright

ROOT = os.environ.get('CHECK_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # CHECK_ROOT：測試用，指到別的資料夾

UA_IOS = ('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 '
          '(KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
UA_ANDROID = ('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 '
              '(KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36')

# 有錢、有進度的存檔（key 與遊戲 fresh() 一致）。zz_ 開頭是遊戲不認得的欄位，用來驗證「不會被改掉或刪掉」
SAVE_KEY, REC_KEY = 'izakaya-cook-v1', 'izakaya-rec-v1'
SEED_SAVE = {
    'day': 5, 'coins': 900000000, 'debt': 0, 'loans': 0, 'dues': [], 'dec': {},
    'up': {'seats': 3, 'grill': 3, 'fryer': 2, 'warmN': 3, 'tap': False, 'warm': False, 'decor': False, 'cat': False},
    'stars': {}, 'zz_future_field': {'a': 1, 'b': [1, 2, 3]},
}
SEED_REC = {'zz_future_rec': {'keep': 'me'}, 'zz_counter': 42}


class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def do_GET(self):
        # 線上 GitHub Pages 會把 .glb 用 gzip 傳（content-length 是壓縮後大小）；本機照樣壓，才抓得到只在線上壞的下載程式（2026/12/10 島上花草樹木載入失敗）
        p = self.translate_path(self.path.split('?')[0])
        if p.endswith('.glb') and os.path.isfile(p) and 'gzip' in self.headers.get('Accept-Encoding', ''):
            import gzip
            d = gzip.compress(open(p, 'rb').read(), 6)
            self.send_response(200); self.send_header('Content-Type', 'model/gltf-binary'); self.send_header('Content-Encoding', 'gzip')
            self.send_header('Content-Length', str(len(d))); self.end_headers(); self.wfile.write(d); return
        return super().do_GET()


def start_server():
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', 0), Quiet)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % srv.server_address[1]


class Ctx:
    """一個獨立瀏覽器環境 + 一個頁面 + 錯誤收集。外部網路全部擋掉，只放行本機。"""

    def __init__(self, browser, base, seed=True, style=None, profile=None, locale='zh-TW', fsask=False):
        self.base, self.errors = base, []
        prof = dict(viewport={'width': 844, 'height': 390})
        prof.update(profile or {})
        self.profile = prof
        self.ctx = browser.new_context(locale=locale, **prof)
        self.ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        ls = {}
        if seed:
            ls[SAVE_KEY] = json.dumps(SEED_SAVE)
            ls[REC_KEY] = json.dumps(SEED_REC)
        if style:
            ls['izakaya-style'] = style
        if not fsask:  # 第一次開店的全螢幕詢問（2026-12-11）只在 sc_fsask 測，其他情境當作已回答過
            ls['izakaya-fs'] = '0'
        # 只在第一次載入時種入，之後重新整理不能蓋掉遊戲自己存的進度
        self.ctx.add_init_script(
            "if(!localStorage.getItem('__seeded')){const d=%s;for(const k in d)localStorage.setItem(k,d[k]);"
            "localStorage.setItem('__seeded','1')}" % json.dumps(ls))
        self.ctx.add_init_script('window.__h3scale=.6')   # 我的島只有一種畫質（2026/12/26），這裡沒有顯示卡，用小畫布跑才不會慢到超時
        self.page = self.ctx.new_page()
        self.page.on('pageerror', lambda e: self.errors.append('pageerror: %s' % e))
        self.page.on('console', self._console)
        self.page.on('dialog', lambda d: d.accept())

    def _console(self, m):
        if m.type != 'error':
            return
        t = m.text
        if 'Failed to load resource' in t or 'net::ERR' in t:  # 外部網路被擋造成的，不是遊戲的錯
            return
        self.errors.append('console.error: %s' % t[:300])

    def open(self, wait=2200, q=''):
        self.page.goto(self.base + '/index.html' + q, wait_until='domcontentloaded', timeout=60000)
        self.page.wait_for_timeout(wait)
        return self

    def close(self):
        self.ctx.close()

    # ---- 真實點擊 ----
    def click(self, sel, timeout=8000, wait=500):
        try:
            self.page.click(sel, timeout=timeout)
        except Exception as e:
            raise AssertionError('點不到 %s\n%s' % (sel, self.diag(str(e).splitlines()[0][:140])))
        self.page.wait_for_timeout(wait)

    def diag(self, why=''):
        """失敗時印出當下畫面狀態，並存一張截圖到 /tmp/check-fail.png"""
        try:
            self.page.screenshot(path='/tmp/check-fail.png')
            acts = self.page.eval_on_selector_all('[data-act]', 'e=>[...new Set(e.map(x=>x.dataset.act+(x.dataset.id?":"+x.dataset.id:"")))]')
            modal = self.page.evaluate("(document.querySelector('.modal')||{innerText:''}).innerText.slice(0,90).replace(/\\n/g,' / ')")
            st = self.page.evaluate("typeof HOME==='undefined'?'?':('HOME='+HOME+' R='+(typeof R!=='undefined'&&!!R))")
        except Exception:
            return '  （連畫面狀態都讀不到）' + why
        return '  原因：%s\n  畫面狀態：%s\n  目前 modal：%s\n  畫面上的按鈕：%s\n  截圖：/tmp/check-fail.png' % (why, st, modal or '（無）', acts)

    def has(self, sel):
        return self.page.locator(sel).count() > 0

    def dismiss_modals(self, rounds=4):
        """真人看到公告會點空白處關掉；有 modal 就點它的背景。"""
        for _ in range(rounds):
            if not self.has('.modal'):
                return
            self.page.mouse.click(3, 3)
            self.page.wait_for_timeout(350)

    def expect_clean(self, where):
        if self.errors:
            raise AssertionError('%s 之後出現 JS 錯誤：\n  - %s' % (where, '\n  - '.join(self.errors[:6])))


# ------------------------------------------------------------------ 情境
def to_day(c, run_ms=4500):
    """主頁 → 繼續營業 → 開始營業 → 營業一小段時間（全部真實點擊）。"""
    c.dismiss_modals()
    c.click('[data-act=cont]', wait=900)
    c.expect_clean('按「繼續營業」')
    c.click('[data-act=start]', wait=run_ms)
    c.expect_clean('按「開始營業」並營業 %.1f 秒' % (run_ms / 1000))
    if not c.page.evaluate('typeof R!=="undefined"&&!!R&&!HOME'):
        raise AssertionError('按了開始營業，但遊戲沒有進入營業狀態')


def day_to_home(c):
    c.click('[data-act=pause]', wait=500)
    c.click('.modal [data-act=home]', wait=1000)
    c.expect_clean('暫停 → 回到主頁')
    c.dismiss_modals()


def sc_boot(b, base):
    c = Ctx(b, base, seed=False).open(3000)
    try:
        c.expect_clean('全新玩家開啟頁面')
        if not c.has('[data-act=newgame], [data-act=cont], [data-act=chopen]'):
            raise AssertionError('主畫面沒有出現任何開始按鈕')
    finally:
        c.close()


def sc_styles(b, base):
    for style, label in (('old', '舊畫風'), ('mix', '新背景舊食物'), ('new', '全新畫風')):
        c = Ctx(b, base, style=style).open()
        try:
            got = c.page.evaluate('ARTSTYLE')
            if got != style:
                raise AssertionError('%s：畫風設定沒有生效（ARTSTYLE=%s）' % (label, got))
            to_day(c)
            day_to_home(c)
            c.expect_clean('%s 完整一輪' % label)
        except AssertionError as e:
            raise AssertionError('[%s] %s' % (label, e))
        finally:
            c.close()


def sc_replay(b, base):
    for style in ('old', 'mix', 'new'):
        c = Ctx(b, base, style=style).open()
        try:
            c.dismiss_modals()
            c.click('[data-act=replay]', wait=800)
            c.expect_clean('開啟選日期重玩')
            opts = c.page.eval_on_selector_all('#rpday option', 'e=>e.map(x=>x.value)')
            if not opts:
                raise AssertionError('選日期重玩：下拉選單沒有任何日期')
            # 第一個與最後一個日期都要能開始
            for v in (opts[0], opts[-1]):
                c.page.select_option('#rpday', v)
                c.click('[data-act=replayok]', wait=900)
                c.expect_clean('選日期重玩（日期 %s）按下開始重玩' % v)
                if not c.page.evaluate('RP.on'):
                    raise AssertionError('按了開始重玩但 RP.on 不是 true（日期 %s）' % v)
                c.click('[data-act=start]', wait=4000)  # 重玩也要在選店畫面按「開始營業」
                c.expect_clean('選日期重玩（日期 %s）營業' % v)
                if not c.page.evaluate('typeof R!=="undefined"&&!!R&&!HOME'):
                    raise AssertionError('重玩按了開始營業，但遊戲沒有進入營業狀態（日期 %s）' % v)
                day_to_home(c)
                c.dismiss_modals()
                c.click('[data-act=replay]', wait=800)
            if style == 'new':
                # 2026-11-20 玩家回報：重玩時開的月影酒吧，放棄重玩（或重新整理）後整個不見，要再買一次
                c.page.select_option('#rpday', opts[-1])
                c.click('[data-act=replayok]', wait=900)
                before = c.page.evaluate("JSON.parse(localStorage.getItem('izakaya-cook-v1')).coins")
                c.page.locator('[data-act=barhome]:visible').first.click()
                c.page.wait_for_timeout(600)
                c.click('[data-act=buybar]', wait=600)
                c.expect_clean('重玩中買月影酒吧')
                real = c.page.evaluate("JSON.parse(localStorage.getItem('izakaya-cook-v1'))")
                if not real.get('bar'):
                    raise AssertionError('重玩中買的月影酒吧沒有寫回真正的存檔')
                if real.get('coins') != before - c.page.evaluate('BAR_PRICE'):
                    raise AssertionError('重玩中買月影酒吧，真正存檔的錢沒有正確扣掉')
                if real.get('day') != SEED_SAVE['day']:
                    raise AssertionError('重玩中買東西把真正存檔的天數改掉了（%s）' % real.get('day'))
                c.dismiss_modals()
                c.page.reload(); c.page.wait_for_timeout(2500); c.dismiss_modals()
                real = c.page.evaluate("JSON.parse(localStorage.getItem('izakaya-cook-v1'))")
                if not real.get('bar') or real.get('day') != SEED_SAVE['day']:
                    raise AssertionError('重玩中途重新整理後，月影酒吧或天數不對')
        except AssertionError as e:
            raise AssertionError('[畫風 %s] %s' % (style, e))
        finally:
            c.close()


# 商店頁面中「不能亂點」的按鈕（會離開商店、重開存檔或需要外部登入）
SHOP_SKIP = {'kitchen', 'afterhours', 'yuya', 'back', 'shopback', 'closem', 'home', 'quit', 'asknew', 'newgame', 'restart', 'login', 'logout',
             'start', 'retut', 'chat', 'fb', 'social', 'share', 'mp', 'town', 'branch', 'where', 'dayshop', 'preprops',
             # 各分店的「開店／教學」按鈕：點了會直接開始營業或進教學，不是商店本身
             'susopen', 'sugopen', 'baropen', 'okoopen', 'tpopen', 'chopen', 'gomatog', 'tstgrantgo', 'tstlookgo'}


def crawl_modal(c, label, per_key=2, cap=260):
    """在目前開著的 modal 裡，把每一種按鈕都真的點過（買／升級／切分頁…）。每種按鈕最多點 per_key 次。"""
    seen, steps = {}, 0
    while steps < cap:
        if not c.has('.modal'):
            return steps
        keys = c.page.eval_on_selector_all(
            '.modal [data-act]',
            "e=>e.filter(x=>!x.disabled).map(x=>x.dataset.act+'\\u0001'+(x.dataset.id||''))")
        todo = [k for k in keys if k.split('\u0001')[0] not in SHOP_SKIP and seen.get(k, 0) < per_key]
        if not todo:
            return steps
        k = todo[0]
        seen[k] = seen.get(k, 0) + 1
        act, _, ident = k.partition('\u0001')
        sel = '.modal [data-act="%s"]' % act + ('[data-id="%s"]' % ident if ident else '')
        try:
            c.page.locator(sel).first.click(timeout=4000)
        except Exception as e:
            raise AssertionError('%s：點不到 %s（%s）' % (label, k.replace('\u0001', ':'), str(e).splitlines()[0][:100]))
        c.page.wait_for_timeout(120)
        steps += 1
        c.expect_clean('%s：點了 %s' % (label, k.replace('\u0001', ':')))
        if c.page.evaluate('typeof R!=="undefined"&&!!R&&!HOME'):
            raise AssertionError('%s：點了「%s」之後遊戲直接開店了。這顆是「開店」類按鈕，'
                                 '請把它的 data-act 加進 tools/check_game.py 的 SHOP_SKIP' % (label, k.replace('\u0001', ':')))
    return steps


def shop_btn(c):
    """選店畫面上「進商店」的按鈕。居酒屋是 dayshop，壽司是 sushishop…：找名字以 shop 結尾的（不含 buyshop）。"""
    acts = c.page.eval_on_selector_all('.modal [data-act]', 'e=>e.map(x=>x.dataset.act)')
    for a in acts:
        if a.endswith('shop') and a != 'buyshop':
            return '[data-act=%s]' % a
    return None


def ensure_where(c):
    """回到「選店畫面」（有各分店 where 按鈕的那個）。買下分店後有的會直接跳進該店商店，要按返回才回得來。"""
    for _ in range(6):
        if c.has('[data-act=where]'):
            return
        if c.page.evaluate('typeof R!=="undefined"&&!!R&&!HOME'):  # 按「返回」有時會直接開店，跟真人一樣：暫停 → 回主頁
            day_to_home(c)
        elif c.has('.modal [data-act=back]'):
            c.click('.modal [data-act=back]', wait=600)
        elif c.has('[data-act=cont]'):
            c.click('[data-act=cont]', wait=800)
        else:
            c.dismiss_modals()
    if not c.has('[data-act=where]'):
        raise AssertionError('回不到選店畫面\n' + c.diag())


def sc_shops(b, base):
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        # 先把玩家看得到的分店都買下來（存檔有錢），之後每家店都是「已擁有」狀態
        for home_act, buy_act in (('rmhome', 'buyrm'), ('sushihome', 'buysushi'), ('tephome', 'buytep')):
            ensure_where(c)
            if c.has('[data-act=%s]' % home_act):
                c.click('[data-act=%s]' % home_act, wait=600)
                if c.has('.modal [data-act=%s]' % buy_act):
                    c.click('.modal [data-act=%s]' % buy_act, wait=900)
                elif c.has('.modal [data-act=back]'):
                    c.click('.modal [data-act=back]', wait=500)
                c.expect_clean('買下分店 %s' % home_act)
        ensure_where(c)
        # 首次進壽司／拉麵會自動播新手教學（那是「新手路徑」，不是商店檢查），所以先標成看過
        c.page.evaluate("if(ST){if(ST.sushi){ST.sushi.seen=true;ST.sushi.tutAsk=true}if(ST.rm)ST.rm.seen=true;save()}")
        shops = list(dict.fromkeys(c.page.eval_on_selector_all('[data-act=where]', 'e=>e.map(x=>x.dataset.id)')))
        if not shops:
            raise AssertionError('選店畫面找不到任何分店按鈕（where）\n' + c.diag())
        total, tested, skipped = 0, [], []
        for rnd in (1, 2):  # 第 1 輪：把東西買下；第 2 輪：全部「擁有」的狀態下每個分頁再開一次
            for sid in shops:
                ensure_where(c)
                c.click('[data-act=where][data-id="%s"]' % sid, wait=500)
                sb = shop_btn(c)
                if not sb:  # 未解鎖／需要作者權限才能買的分店（例如炎舞鐵板燒）：玩家看不到商店，略過
                    if sid not in skipped:
                        skipped.append(sid)
                    continue
                if sid not in tested:
                    tested.append(sid)
                c.click(sb, wait=800)
                total += crawl_modal(c, '第%d輪・%s 商店' % (rnd, sid), per_key=2 if rnd == 1 else 1)
        ensure_where(c)
        c.expect_clean('逛完全部商店')
        if total < 10:
            raise AssertionError('商店檢查只點了 %d 下，太少，可能是商店畫面改版導致找不到按鈕' % total)
        missing = [x for x in ('iz', 'rm', 'sushi') if x not in tested]
        if missing:
            raise AssertionError('這幾家主要商店沒有測到：%s（測到：%s）' % (missing, tested))
        print('      （商店共真實點擊 %d 次；測到：%s；略過：%s）' % (total, ', '.join(tested), ', '.join(skipped) or '無'))
    finally:
        c.close()


PROFILES = {
    'iPhone 橫向 844x390': dict(viewport={'width': 844, 'height': 390}, screen={'width': 844, 'height': 390},
                              has_touch=True, is_mobile=True, user_agent=UA_IOS, device_scale_factor=3),
    'iPhone 全螢幕 874x402': dict(viewport={'width': 874, 'height': 402}, screen={'width': 874, 'height': 402},
                                has_touch=True, is_mobile=True, user_agent=UA_IOS, device_scale_factor=3),
    'iOS 頁面縮放（layout viewport 約螢幕 2 倍）': dict(viewport={'width': 1748, 'height': 804},
                                      screen={'width': 874, 'height': 402}, has_touch=True, is_mobile=False,
                                      user_agent=UA_IOS, device_scale_factor=3),
    'Android 橫向 915x412': dict(viewport={'width': 915, 'height': 412}, screen={'width': 915, 'height': 412},
                               has_touch=True, is_mobile=True, user_agent=UA_ANDROID, device_scale_factor=2.6),
    '平板 1024x768': dict(viewport={'width': 1024, 'height': 768}, has_touch=True, is_mobile=False),
    '桌機 1366x768': dict(viewport={'width': 1366, 'height': 768}),
}


def stage_rect(c):
    return c.page.evaluate("""()=>{const e=document.getElementById('game');if(!e)return null;
      const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height,
      vw:innerWidth,vh:innerHeight}}""")


def assert_stage(c, where, name):
    r = stage_rect(c)
    if not r:
        raise AssertionError('[%s] %s：找不到舞台元素 #game' % (name, where))
    small = r['w'] < 0.8 * r['vw'] and r['h'] < 0.8 * r['vh']
    clipped = r['r'] > r['vw'] + 2 or r['b'] > r['vh'] + 2 or r['l'] < -2 or r['t'] < -2
    desc = '舞台 %dx%d，視窗 %dx%d' % (r['w'], r['h'], r['vw'], r['vh'])
    if small:
        raise AssertionError('[%s] %s：舞台縮成一小塊（%s）' % (name, where, desc))
    if clipped:
        raise AssertionError('[%s] %s：舞台超出視窗被切掉（%s，位置 %d,%d → %d,%d）'
                             % (name, where, desc, r['l'], r['t'], r['r'], r['b']))


def sc_pick(b, base):
    """選店：橫向卡片（同一列、可橫向捲動）、說明文字預設收合、設定的「進遊戲後先到哪」兩種模式都要真的點過"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        cards = c.page.evaluate("[...document.querySelectorAll('.modal .shopcar .shopc')].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.act,Math.round(r.top),Math.round(r.width),Math.round(r.height)]})")
        if len(cards) < 3:
            raise AssertionError('選店畫面的橫向卡片少於 3 張：%r' % cards)
        if max(x[1] for x in cards) - min(x[1] for x in cards) > 3:
            raise AssertionError('選店卡片沒有排成同一列（不是橫向）：%r' % cards)
        small = [x for x in cards if x[2] < 44 or x[3] < 44]
        if small:
            raise AssertionError('選店卡片實際大小小於 44px：%r' % small)
        if c.page.evaluate("document.querySelector('.modal .shopcar .shopc').dataset.act")!='town':
            raise AssertionError('選店卡片第一張應該是暖簾街')
        if c.has('.modal .infowrap'):
            raise AssertionError('還沒選店就先出現了說明文字')
        c.click('[data-act=where][data-id=iz]', wait=700)
        if not c.has('.modal .infowrap'):
            raise AssertionError('選了店之後沒有「營業說明」區塊')
        if c.page.evaluate("document.querySelector('.modal .infowrap').open"):
            raise AssertionError('第 5 天的營業說明應該預設收合')
        c.click('.modal .infowrap > summary', wait=400)
        if '營業時間' not in c.page.evaluate("document.querySelector('.modal .infowrap').innerText"):
            raise AssertionError('展開營業說明後看不到營業時間')
        c.click('.modal [data-act=start]', wait=2500)  # 卡片選完之後照樣能開店
        if not c.page.evaluate('typeof R!=="undefined"&&!!R&&!HOME'):
            raise AssertionError('卡片選店後按開店營業，沒有進入營業')
        day_to_home(c)
        # 設定：進遊戲後先到哪 → 暖簾街，繼續就直接在街上
        c.click('[data-act=snd]', wait=600)
        c.click('.modal [data-act=entrymode][data-id=town]', wait=500)
        if c.page.evaluate("localStorage.getItem('izakaya-entry')") != 'town':
            raise AssertionError('設定選了暖簾街，但沒有存起來')
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=1500)
        if not c.has('.modal .town'):
            raise AssertionError('設定成暖簾街模式，按繼續卻沒有直接進暖簾街')
        c.click('.modal .town [data-act=home]', wait=800)
        c.dismiss_modals()
        # 改回店家選單，繼續就看到卡片
        c.click('[data-act=snd]', wait=600)
        c.click('.modal [data-act=entrymode][data-id=list]', wait=500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        if not c.has('.modal .shopcar .shopc'):
            raise AssertionError('改回店家選單後，按繼續沒有看到選店卡片')
        c.expect_clean('橫向選店與進入模式')
    finally:
        c.close()


def sc_layout(b, base):
    for name, prof in PROFILES.items():
        c = Ctx(b, base, profile=prof).open(2600)
        try:
            c.dismiss_modals()
            assert_stage(c, '主畫面', name)
            c.click('[data-act=cont]', wait=1200)
            assert_stage(c, '選店畫面', name)
            c.click('[data-act=dayshop]', wait=1000)
            assert_stage(c, '商店', name)
            c.click('.modal [data-act=back]', wait=600)
            c.click('[data-act=start]', wait=3500)
            assert_stage(c, '營業中', name)
            c.expect_clean('[%s] 版面檢查' % name)
        finally:
            c.close()


def sc_rel(b, base):
    """位置關係測試（2026/12/22 使用者：垃圾桶說了三次「保溫台同一水平面的右側」還是擺錯；保溫台升級後蓋住垃圾桶）。
    把使用者說過的位置寫成會失敗的斷言：營業畫面裡
      1. 垃圾桶（trash／trash2）要和保溫台同一水平、在保溫台右邊，不重疊
      2. 營業畫面上看得到的站台之間不能互相蓋住（點得到才算在）
    跑：每家有保溫台的店 × 手機橫向／Android／桌機 × 保溫台 3、5、7、9、12 格。新增「X 要在 Y 的哪裡」的指示時，在 REL_RULES 補一行。"""
    shops = [('sushi', None, None), ('iz', None, None)]
    profs = [k for k in PROFILES if k.startswith(('iPhone 橫向', 'Android', '桌機'))]
    bad = []
    for sid, setter, _ in shops:
        for pname in profs:
            for wn in (3, 5, 7, 9, 12):
                c = Ctx(b, base, profile=PROFILES[pname]).open(1500)
                try:
                    c.page.evaluate("""([w,n])=>{const s=JSON.parse(localStorage.getItem('izakaya-cook-v1'));s.menu=s.menu||{};s.where=w;
                      if(w==='sushi'){s.sushi={up:{warm:n},seen:true,tutAsk:true,nv:1,tut:true,tutAsk:true};s.menu.tamagonigiri=1}
                      else{s.up=s.up||{};s.up.warmN=n}
                      localStorage.setItem('izakaya-cook-v1',JSON.stringify(s))}""", [sid, wn])
                    c.page.reload(); c.page.wait_for_timeout(2500); c.dismiss_modals(8)
                    c.click('[data-act=cont]', wait=900)
                    c.click('[data-act=start]', wait=2500)
                    c.dismiss_modals(2)
                    info = c.page.evaluate("""()=>{const out={wn:warmN(),st:{}};
                      document.querySelectorAll('[id^=st-]').forEach(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);
                        if(r.width>2&&r.height>2&&cs.display!=='none'&&cs.visibility!=='hidden')out.st[e.id.slice(3)]=[r.x,r.y,r.width,r.height]});return out}""")
                    st = info['st']
                    tag = '%s／%s／保溫台%s格' % (sid, pname.split(' ')[0], info['wn'])
                    w = st.get('warmT')
                    for tk in ('trash2',):  # 居酒屋本店的 trash 是另一個站台（不在保溫台旁），只有壽司、鐵板、御好燒、酒吧的 trash2 才指定在保溫台右邊
                        t = st.get(tk)
                        if w and t:
                            if t[0] < w[0] + w[2] - 2:
                                bad.append('%s：%s 不在保溫台右邊（垃圾桶左緣 %.0f，保溫台右緣 %.0f）' % (tag, tk, t[0], w[0] + w[2]))
                            if abs((t[1] + t[3] / 2) - (w[1] + w[3] / 2)) > max(t[3], w[3]) * 0.6:
                                bad.append('%s：%s 和保溫台不在同一水平（中心高差 %.0f）' % (tag, tk, abs((t[1] + t[3] / 2) - (w[1] + w[3] / 2))))
                    keys = list(st)
                    for i in range(len(keys)):
                        for j in range(i + 1, len(keys)):
                            a, d = st[keys[i]], st[keys[j]]
                            ox = min(a[0] + a[2], d[0] + d[2]) - max(a[0], d[0])
                            oy = min(a[1] + a[3], d[1] + d[3]) - max(a[1], d[1])
                            if ox > 6 and oy > 6 and not ({keys[i], keys[j]} & {'pgbtn', 'gunT'}):
                                bad.append('%s：%s 和 %s 互相蓋住（重疊 %.0f×%.0f）' % (tag, keys[i], keys[j], ox, oy))
                    c.expect_clean(tag)
                finally:
                    c.close()
    if bad:
        raise AssertionError('位置關係不對（共 %d 處）：\n  ' % len(bad) + '\n  '.join(sorted(set(bad))[:40]))


def sc_saves(b, base):
    c = Ctx(b, base, style='old').open()
    try:
        to_day(c, run_ms=3000)
        day_to_home(c)
        c.dismiss_modals()
        c.page.reload()
        c.page.wait_for_timeout(2200)
        save = json.loads(c.page.evaluate('localStorage.getItem(%r)' % SAVE_KEY) or 'null')
        rec = json.loads(c.page.evaluate('localStorage.getItem(%r)' % REC_KEY) or 'null')
        if not isinstance(save, dict):
            raise AssertionError('玩完後讀不到存檔（%s）' % SAVE_KEY)
        miss = [k for k in SEED_SAVE if k not in save]
        if miss:
            raise AssertionError('存檔欄位被刪掉了：%s' % miss)
        if save.get('zz_future_field') != SEED_SAVE['zz_future_field']:
            raise AssertionError('存檔裡遊戲不認得的欄位被改掉了：%r' % save.get('zz_future_field'))
        if save.get('day', 0) < SEED_SAVE['day']:
            raise AssertionError('天數倒退：%s → %s' % (SEED_SAVE['day'], save.get('day')))
        if isinstance(rec, dict):
            miss = [k for k in SEED_REC if k not in rec]
            if miss:
                raise AssertionError('個人紀錄欄位被刪掉了：%s' % miss)
            if rec.get('zz_future_rec') != SEED_REC['zz_future_rec']:
                raise AssertionError('個人紀錄裡不認得的欄位被改掉了')
            if rec.get('zz_counter', 0) < SEED_REC['zz_counter']:
                raise AssertionError('個人紀錄計數倒退：%s → %s' % (SEED_REC['zz_counter'], rec.get('zz_counter')))
        elif rec is None:
            raise AssertionError('個人紀錄（%s）整份消失了' % REC_KEY)
        c.expect_clean('存檔檢查')
    finally:
        c.close()


def sc_keepbak(b, base):
    """2026-11-21 玩家開新局蓋掉 200 多天的存檔，之後備份被擠掉找不回來：真實點擊「新的一局」→ 再發生 4 次備份 → 存檔欄位裡要還有「天數最多的備份」→ 真實點擊還原，天數要回來"""
    c = Ctx(b, base, style='old').open()
    try:
        c.dismiss_modals()
        day0 = SEED_SAVE['day']
        c.click('[data-act=asknew]', wait=700)
        c.click('[data-act=newgame]', wait=1200)
        if c.page.evaluate("JSON.parse(localStorage.getItem(%r)).day" % SAVE_KEY) != 1:
            raise AssertionError('按新的一局後天數不是 1')
        # 新的一局玩了一陣子，期間又發生 4 次會備份的事（重玩、同步…）
        c.page.evaluate("""()=>{for(let i=1;i<5;i++){const o=JSON.parse(localStorage.getItem(%r));o.day=i;o.coins=i*111;slBackup(JSON.stringify(o),'replay')}}""" % SAVE_KEY)
        o = c.page.evaluate("slLoad()")
        if any(x and json.loads(x['game']).get('day') == day0 for x in o['b']):
            raise AssertionError("測試前提不對：最近 3 份備份裡還有舊存檔 %s" % [json.loads(x["game"]).get("day") for x in o["b"] if x])
        if not o.get('k') or json.loads(o['k']['game']).get('day') != day0:
            raise AssertionError('天數最多的備份沒有被永久保留（第 %s 天那份不見了）' % day0)
        c.page.evaluate("showSlots()")
        c.page.wait_for_timeout(500)
        c.click('[data-act=bakload][data-i=k]', wait=500)
        c.click('[data-act=bakload][data-ok]', wait=1200)
        c.dismiss_modals()
        d = c.page.evaluate("JSON.parse(localStorage.getItem(%r)).day" % SAVE_KEY)
        if d != day0:
            raise AssertionError('還原「天數最多的備份」後天數是 %s，不是 %s' % (d, day0))
        c.expect_clean('永久保留備份')
    finally:
        c.close()


def sc_lyed(b, base):
    """📐 排版編輯（作者工具）：真實觸控點擊。選取不會觸發遊戲；👆進入才會真的按下去；進到成就／排行榜／設定等每個畫面都要能選、能移動；玩家端沒有按鈕。"""
    prof = dict(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, device_scale_factor=2)
    pl = Ctx(b, base, profile=prof).open()          # 一般玩家：沒有排版按鈕，也不載入觀察器
    try:
        pl.dismiss_modals()
        if pl.has('[data-lyed]'):
            raise AssertionError('一般玩家不該看到排版工具')
    finally:
        pl.close()
    c = Ctx(b, base, profile=prof).open()
    pg = c.page
    try:
        c.dismiss_modals(8)
        pg.evaluate("CL.user={email:ADMIN_EMAIL,uid:'t',name:'t',photo:''};acctRefresh()")
        pg.wait_for_timeout(1800)
        for _ in range(6):   # 登入後公告會自己彈出來，先關乾淨
            if not pg.evaluate("!!document.querySelector('#homeModal .modal,#modalLayer .modal')"):
                break
            pg.evaluate("try{closeModal()}catch(e){}")
            pg.wait_for_timeout(400)
        pg.tap('[data-lyed]')
        pg.wait_for_timeout(300)
        pg.tap('#lyBar [data-ly="pos"]')   # 工具列換到上面，不要蓋住下方按鈕

        def center(sel):
            r = pg.locator(sel).first.bounding_box()
            return r['x'] + r['width'] / 2, r['y'] + r['height'] / 2

        def modal_open():
            return pg.evaluate("!!document.querySelector('#homeModal .modal,#modalLayer .modal')")

        for act in ('ach', 'lb', 'social', 'dex', 'snd', 'fb', 'acct', 'chat'):
            pg.evaluate("try{closeModal()}catch(e){}")
            pg.wait_for_timeout(250)
            if not pg.evaluate("!!document.querySelector('#lyBar [data-ly=\"go\"]')"):
                pg.tap('#lyBar [data-ly="max"]')
            x, y = center('[data-act="%s"]' % act)
            pg.touchscreen.tap(x, y)
            pg.wait_for_timeout(250)
            if modal_open():
                raise AssertionError('排版中點 %s 不該直接開畫面（只能選取）' % act)
            pg.tap('#lyBar [data-ly="go"]')
            pg.wait_for_timeout(900)
            if not modal_open():
                raise AssertionError('選了 %s 按 👆進入 沒有打開畫面' % act)
            tgt = pg.evaluate("""(()=>{const c=document.querySelector('#homeModal .card,#modalLayer .card');
              const bs=[...c.querySelectorAll('button,[data-act],h2,h3,img')].filter(e=>{const r=e.getBoundingClientRect();
              return r.width>10&&r.height>10&&r.top>60&&r.bottom<innerHeight-10&&r.left>0&&r.right<innerWidth});
              const e=bs[Math.min(2,bs.length-1)];if(!e)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()""")
            if not tgt:
                raise AssertionError('%s 畫面裡找不到可選的東西' % act)
            pg.touchscreen.tap(*tgt)
            pg.wait_for_timeout(250)
            l0 = pg.evaluate('LY.el.getBoundingClientRect().left')
            for _ in range(3):
                pg.tap('#lyBar [data-ly="mv"][data-d="1,0"]')
            if pg.evaluate('LY.el.getBoundingClientRect().left') - l0 < 1:
                raise AssertionError('%s 畫面裡的東西移不動' % act)
        pg.evaluate("closeModal()")
        # 進遊戲：選開始營業 → 👆進入 → 選教學跳過/開店
        c.expect_clean('排版編輯')
        pg.evaluate("lyClose()")
        # 營業中從暫停選單／設定進入排版（不必先在首頁開）
        to_day(c, run_ms=1500)
        pg.evaluate("CL.user={email:ADMIN_EMAIL,uid:'t',name:'t',photo:''}")
        for how in ('pause', 'sndg'):
            c.click('[data-act=pause]', wait=500)
            if how == 'sndg':
                c.click('.modal [data-act=sndg]', wait=500)
            c.click('.modal [data-lyed]', wait=700)
            if not pg.evaluate("!!$('lyBar')&&LY.sel"):
                raise AssertionError('營業中從 %s 進排版，沒有出現工具列' % how)
            if pg.evaluate("!!document.querySelector('#modalLayer .modal')"):
                raise AssertionError('進排版後對話框沒關')
            if pg.evaluate("R.paused"):
                raise AssertionError('進排版後遊戲還停在暫停')
            saved0 = pg.evaluate("localStorage.getItem(LYKEY)")
            x, y = center('#st-edamame')
            pg.touchscreen.tap(x, y)
            pg.wait_for_timeout(250)
            l0 = pg.evaluate('LY.el.getBoundingClientRect().left')
            for _ in range(3):
                pg.tap('#lyBar [data-ly="mv"][data-d="1,0"]')
            if pg.evaluate('LY.el.getBoundingClientRect().left') - l0 < 1:
                raise AssertionError('營業中的排版移不動')
            # 2026/11/18：移動不能自動存；回去玩（⏸操作）或關掉（✕）時要問要不要儲存
            if pg.evaluate("localStorage.getItem(LYKEY)") != saved0:
                raise AssertionError('排版一移動就自動存了（應該等離開時問）')
            pg.tap('#lyBar [data-ly="%s"]' % ('close' if how == 'pause' else 'min'))
            pg.wait_for_timeout(300)
            if not c.has('#lyOut.lyask [data-lyo=save]') or not c.has('#lyOut.lyask [data-lyo=nosave]'):
                raise AssertionError('排版改過後按%s，沒有問要不要儲存' % ('✕' if how == 'pause' else '⏸操作'))
            bx_shot(c, 'ly-ask')
            pg.tap('#lyOut.lyask [data-lyo=stay]')
            pg.wait_for_timeout(200)
            if c.has('#lyOut.lyask') or not pg.evaluate("LY.on&&LY.sel"):
                raise AssertionError('按「繼續排版」沒有回到排版')
            pg.tap('#lyBar [data-ly="%s"]' % ('close' if how == 'pause' else 'min'))
            pg.wait_for_timeout(300)
            if how == 'pause':
                pg.tap('#lyOut.lyask [data-lyo=nosave]')
                pg.wait_for_timeout(300)
                if pg.evaluate("localStorage.getItem(LYKEY)") != saved0 or pg.evaluate("LY.on"):
                    raise AssertionError('選「不儲存」後還是存了，或排版沒關')
                if abs(pg.evaluate("$('st-edamame').getBoundingClientRect().left") - l0) > 1:
                    raise AssertionError('選「不儲存」後毛豆沒有回到原位')
            else:
                pg.tap('#lyOut.lyask [data-lyo=save]')
                pg.wait_for_timeout(300)
                if not pg.evaluate("(()=>{const v=JSON.parse(localStorage.getItem(LYKEY)||'null');return !!v&&v.r.some(r=>(r.x||0)>0)})()") or pg.evaluate("LY.sel"):
                    raise AssertionError('選「儲存」後沒有存到，或沒有回到遊戲')
                # 2026/11/18：⏸操作 收起後不能留左上角浮動的 📐 鈕（設定裡已有入口）
                if pg.evaluate("LY.on||!!$('lyBar')||!!document.querySelector('[data-ly=\"max\"]')"):
                    raise AssertionError('按 ⏸操作 後還留著浮動的 📐 排版鈕')
                # 從暫停選單重新打開；沒改東西時按 ✕ 不用問
                c.click('[data-act=pause]', wait=500)
                c.click('.modal [data-lyed]', wait=700)
                if not pg.evaluate("!!$('lyBar')&&LY.sel"):
                    raise AssertionError('收起後從暫停選單重開排版失敗')
                pg.tap('#lyBar [data-ly="close"]')
                pg.wait_for_timeout(300)
                if c.has('#lyOut.lyask') or pg.evaluate("LY.on"):
                    raise AssertionError('沒改東西按 ✕ 也跳出儲存詢問，或沒關掉')
            pg.evaluate("lyClose()")
        # 背景裡的獨立圖形（菜單木牌）要能選、能移動；畫在背景圖裡的燈籠不能選，要有提示
        c.click('[data-act=pause]', wait=500)
        c.click('.modal [data-lyed]', wait=700)
        pg.tap('#lyBar [data-ly="pos"]')   # 木牌在上方，工具列換到下面
        bb = pg.evaluate("(()=>{const r=document.querySelector('#bg > g:nth-of-type(4)').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
        pg.touchscreen.tap(*bb)
        pg.wait_for_timeout(250)
        if not pg.evaluate("!!LY.el&&!!LY.el.closest('#bg')&&LY.rule.st===ARTSTYLE"):
            raise AssertionError('點不到背景裡的菜單木牌')
        l0 = pg.evaluate('LY.el.getBoundingClientRect().left')
        for _ in range(3):
            pg.tap('#lyBar [data-ly="mv"][data-d="1,0"]')
        pg.tap('#lyBar [data-ly="sc"][data-d="1"]')
        if pg.evaluate('LY.el.getBoundingClientRect().left') - l0 < 1:
            raise AssertionError('背景裡的木牌移不動')
        cx0 = pg.evaluate("(()=>{const r=LY.el.getBoundingClientRect();return r.left+r.width/2})()")
        pg.tap('#lyBar [data-ly="sc"][data-d="1"]')
        if abs(pg.evaluate("(()=>{const r=LY.el.getBoundingClientRect();return r.left+r.width/2})()") - cx0) > 1.5:
            raise AssertionError('背景木牌縮放時中心飄走')
        r = pg.evaluate("(()=>{const r=document.getElementById('bg').getBoundingClientRect();return [r.left+r.width*0.676,r.top+r.height*0.21]})()")
        pg.evaluate("$('custLayer').style.visibility='hidden'")  # 客人走到那個位置時點單泡泡會蓋住燈籠（會偶發選到泡泡）
        pg.touchscreen.tap(*r)
        pg.wait_for_timeout(250)
        pg.evaluate("$('custLayer').style.visibility=''")
        if pg.evaluate("!!LY.el"):
            raise AssertionError('畫在背景圖裡的燈籠不該被選到（選到：%s）' % pg.evaluate("LY.el.outerHTML.slice(0,160)"))
        pg.evaluate("lyClose()")
        c.expect_clean('營業中進排版')
        # 草稿清掉後（玩家視角），營業畫面不該再有被排版移動過的元素
        pg.evaluate("localStorage.removeItem(LYKEY);lyApply()")
        if pg.evaluate("LY.styled.size") and pg.evaluate("[...LY.styled.keys()].some(e=>e.closest('#stations'))"):
            raise AssertionError('清掉草稿後營業畫面還有元素留著位移')
    finally:
        c.close()


def sc_lbedit(b, base):
    """排行榜單筆成績編輯（作者限定）：每列有 ✏️（手動登錄那列沒有）、改值寫進 lb/<uid>/<欄位>、清掉＝刪除（best／earned 歸 0）、擋上傳可開關；一般玩家看不到。"""
    c = Ctx(b, base, style='old').open()
    try:
        c.page.evaluate("""()=>{window.__w=[];window.__ban={};
          CL.user={email:ADMIN_EMAIL,uid:'adm',name:'A',photo:''};
          CL.api=new Proxy({top:async(f)=>[{uid:'u1',name:'甲',[f]:99999,at:1},{uid:'u2',name:'乙',[f]:5000,at:1}],
            lbMan:async()=>({m1:{name:'手動',chal:7000,best:7000,earned:7000,days:7000}}),lbGetOne:async()=>null,
            setLbField:async(u,f,v)=>{window.__w.push([u,f,v])},
            lbBanGet:async(u)=>!!window.__ban[u],setLbBan:async(u,d)=>{if(d)window.__ban[u]=d;else delete window.__ban[u]}},
            {get:(o,k)=>k in o?o[k]:(async()=>null)});LB.cache={};LB.tab='chal';showLB()}""")
        c.page.wait_for_timeout(1500)
        n = c.page.locator('.lbrow .lbed').count()
        if n != 2:
            raise AssertionError('作者應該看到 2 個 ✏️（手動登錄那列不給），實際 %d' % n)
        c.click('.lbrow .lbed >> nth=0', wait=700)
        c.page.fill('#lbem', '60'); c.page.fill('#lbes', '5')
        c.click('[data-act=lbedsave]', wait=900)
        w = c.page.evaluate('window.__w')
        if w != [['u1', 'chal', 3605]]:
            raise AssertionError('改值沒有寫成 lb/u1/chal=3605：%s' % w)
        c.page.wait_for_timeout(1200)
        c.click('.lbrow .lbed >> nth=0', wait=700)
        c.click('[data-act=lbedclr]', wait=900)
        w = c.page.evaluate('window.__w')
        if w[-1] != ['u1', 'chal', None]:
            raise AssertionError('清掉無限挑戰應該是刪除欄位：%s' % w)
        c.page.evaluate("LB.cache={};LB.tab='best';showLB()")
        c.page.wait_for_timeout(1200)
        c.click('.lbrow .lbed >> nth=1', wait=700)
        c.click('[data-act=lbedclr]', wait=900)
        w = c.page.evaluate('window.__w')
        if w[-1] != ['u2', 'best', 0]:
            raise AssertionError('清掉單日淨利應該歸 0（必填欄位不能刪）：%s' % w)
        c.page.wait_for_timeout(1200)
        c.click('.lbrow .lbed >> nth=0', wait=700)
        c.click('[data-act=lbedban]', wait=900)
        if not c.page.evaluate("!!window.__ban.u1"):
            raise AssertionError('按「擋他上傳排行榜」沒有寫進 lbbans/u1')
        if '解除擋上傳' not in c.page.evaluate("document.querySelector('.modal').innerText"):
            raise AssertionError('擋上傳後按鈕沒有變成「解除擋上傳」')
        c.page.screenshot(path='/tmp/lbedit.png')
        c.click('[data-act=lbedban]', wait=900)
        if c.page.evaluate("!!window.__ban.u1"):
            raise AssertionError('解除擋上傳沒有刪掉 lbbans/u1')
        c.click('[data-act=lbedback]', wait=900)
        c.page.evaluate("CL.user={email:'player@example.com',uid:'p1',name:'P',photo:''};LB.cache={};showLB()")
        c.page.wait_for_timeout(1200)
        if c.page.locator('.lbed').count():
            raise AssertionError('一般玩家看得到 ✏️')
        c.expect_clean('排行榜編輯')
    finally:
        c.close()


def sc_fcnew(b, base):
    """點食成金開新局：歸零（含圖鑑成就）、舊局備份、雲端不被舊進度蓋回、排行榜保留最高分。"""
    c = Ctx(b, base, style='old').open()
    try:
        c.page.evaluate("""()=>{const old={e:5e6,c:1e5,tp:900,h:[5],t:[3],col:{0:2},ach:{tp1:1},u:{},g:{},cl:{tp1:1},ts:Date.now(),la:Date.now()};
          localStorage.setItem('izakaya-fc-v1',JSON.stringify(old));window.__cloud=JSON.stringify(old);CL.user={uid:'u_test'};
          CL.api=new Proxy({fcGet:async()=>window.__cloud,get:async()=>({fc:window.__cloud}),
            fcPut:async(uid,str,keep)=>{if(keep(window.__cloud))return{ok:false,cur:window.__cloud};window.__cloud=str;return{ok:true,cur:str}}},
            {get:(o,k)=>k in o?o[k]:(async()=>null)})}""")
        c.page.evaluate('showArcade()')
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=fc]', wait=1200)
        c.click('[data-act=fcnew]')
        c.page.screenshot(path='/tmp/fcnew-ask.png')
        c.click('.modal [data-act=fc]', wait=800)
        if c.page.evaluate('FC.s.tp') != 900:
            raise AssertionError('按取消後進度變了')
        c.click('[data-act=fcnew]')
        c.click('[data-act=fcnewok]', wait=1500)
        c.page.screenshot(path='/tmp/fcnew-after.png')
        s, cl, n = c.page.evaluate("[FC.s,JSON.parse(window.__cloud),JSON.parse(localStorage.getItem('izakaya-fc-rounds')).length]")
        for x in (s, cl):
            if x['e'] >= 5e6 or x['tp'] or sum(x['h']) or x['col'] or x['ach'] or x['cl'] or x['rd'] != 1 or x['best'] < 5e6:
                raise AssertionError('沒有歸零或沒記最高分：%s' % {k: x.get(k) for k in ('e', 'tp', 'col', 'ach', 'rd', 'best')})
        if n != 1:
            raise AssertionError('舊局沒有備份')
        c.page.evaluate("window.fcCloud.sync(JSON.stringify({e:6e6,tp:999,h:[9],la:Date.now()+999}),'u_test')")
        c.page.wait_for_timeout(800)
        r = c.page.evaluate("[FC.s.tp,FC.s.best,window.fcBest(FC.s)]")
        if r[0] or r[1] < 6e6:
            raise AssertionError('舊局雲端資料把新局蓋掉或最高分沒保留：%s' % r)
        c.expect_clean('點食成金開新局')
    finally:
        c.close()


def sc_fcsync(b, base):
    """點食成金雲端同步（2026-12-02 手機買的東西電腦沒有）：較新的親手操作勝過電腦的離線收益；買東西 2.5 秒內上傳；切到背景立刻上傳；舊存檔（沒有 la）照舊比累計賺取；很久沒開的舊裝置不能蓋掉進度。"""
    c = Ctx(b, base, style='old').open()
    try:
        now = c.page.evaluate('Date.now()')
        h = [0] * 200
        hp = list(h); hp[0] = 7
        pc = {'e': 1e6, 'c': 5e5, 'tp': 300, 'h': h, 't': [0] * 200, 'col': {}, 'ach': {}, 'u': {}, 'g': {}, 'cl': {}, 'ts': now - 9 * 3600e3, 'la': now - 10 * 3600e3}
        phone = dict(pc, e=9e5, c=4e5, h=hp, ts=now - 3600e3, la=now - 3600e3)
        c.page.evaluate("""([pc,phone])=>{localStorage.setItem('izakaya-fc-v1',JSON.stringify(pc));
          window.__cloud=JSON.stringify(phone);window.__puts=0;
          CL.user={uid:'u_test'};
          CL.api=new Proxy({fcGet:async()=>window.__cloud,get:async()=>({fc:window.__cloud}),
            fcPut:async(uid,str,keep)=>{if(keep(window.__cloud))return{ok:false,cur:window.__cloud};window.__cloud=str;window.__puts++;return{ok:true,cur:str}}},
            {get:(o,k)=>k in o?o[k]:(async()=>null)})}""", [pc, phone])
        c.page.evaluate('showArcade()')
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=fc]', wait=1500)
        got = c.page.evaluate('FC.s.h[0]')
        if got != 7:
            raise AssertionError('打開點食成金時，雲端較新的手機進度（第一個幫手 7 個）沒有蓋過電腦的舊進度＋離線收益：h[0]=%s' % got)
        c.page.evaluate('FC.s.c=1e12;FC.s.e=Math.max(FC.s.e,1e12)')
        c.page.wait_for_timeout(300)
        c.click('#fcbh0', wait=300)
        if c.page.evaluate('window.__puts') != 0:
            pass
        c.page.wait_for_timeout(3200)
        cl = json.loads(c.page.evaluate('window.__cloud'))
        if (cl.get('h') or [0])[0] < 8 or not cl.get('la') or cl['la'] < now:
            raise AssertionError('買了幫手 3 秒後雲端還沒更新：h[0]=%s la=%s' % ((cl.get('h') or [0])[0], cl.get('la')))
        c.click('#fcbh0', wait=200)
        c.page.evaluate("Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))")
        c.page.wait_for_timeout(500)
        cl = json.loads(c.page.evaluate('window.__cloud'))
        if (cl.get('h') or [0])[0] < 9:
            raise AssertionError('切到背景時沒有立刻上傳（雲端 h[0]=%s）' % (cl.get('h') or [0])[0])
        c.page.evaluate("Object.defineProperty(document,'hidden',{configurable:true,get:()=>false})")
        r = c.page.evaluate("""(()=>{const W=window.fcWins;return[
          W({e:100,tp:1},{e:50,tp:1}), W({e:50,tp:1},{e:100,tp:1}),
          W({e:90,tp:1,la:200},{e:100,tp:1,la:100}), W({e:10,tp:1,la:200},{e:100,tp:1,la:100}),
          W({e:0,tp:0,la:999},{e:5,tp:1,la:1}), W({e:5,tp:1},null)]})()""")
        if r != [True, False, True, False, False, True]:
            raise AssertionError('合併規則不對：%s' % r)
        c.expect_clean('點食成金雲端同步')
    finally:
        c.close()


def sc_arcade(b, base):
    """遊戲廳（2026-12-16）：舊的扭蛋機（每抽花日圓、連抽）、拉霸機、彈珠台、幸運籤要和夏祭並存；每個入口都用真實點擊開得起來、花錢真的扣、夏祭三頁可切換、能回到遊戲廳。"""
    c = Ctx(b, base, style='old').open()
    try:
        c.page.evaluate('arcWallet(100000)')
        w0 = c.page.evaluate('arcWallet(0)')
        if w0 < 50000:
            raise AssertionError('測試錢包設不進去：%s' % w0)
        for act in ('arcslot', 'arcpin', 'omk', 'gacha', 'fair'):
            c.page.evaluate('showArcade()')
            c.page.wait_for_timeout(300)
            if not c.page.query_selector('.modal [data-act=%s]' % act):
                raise AssertionError('遊戲廳沒有 %s 的按鈕' % act)
        # 扭蛋機：單抽扣 ¥300、連抽 10
        c.page.evaluate('showArcade()'); c.page.wait_for_timeout(300)
        c.click('.modal [data-act=gacha]', wait=600)
        # 一般扭蛋機像彩票：沒中獎＝只扣 ¥300（重複不退錢）；中獎＝加上獎金；整個流程用真實點擊
        c.page.evaluate('window.gachaPrize=()=>null')
        before = c.page.evaluate('arcWallet(0)')
        c.click('.modal [data-act=gachapull]', wait=3500)
        after = c.page.evaluate('arcWallet(0)')
        if before - after != 300:
            raise AssertionError('沒中獎時單抽應該剛好扣 ¥300（重複也不退錢）：前 %s 後 %s' % (before, after))
        c.page.evaluate('window.gachaPrize=()=>({v:1000,n:"中獎"})')
        before = c.page.evaluate('arcWallet(0)')
        c.click('.modal [data-act=gachapull]', wait=3500)
        after = c.page.evaluate('arcWallet(0)')
        if after - before != 700:
            raise AssertionError('中獎 ¥1,000 的單抽應該淨賺 ¥700：前 %s 後 %s' % (before, after))
        if '中獎' not in c.page.evaluate("document.getElementById('arcMsg').textContent"):
            raise AssertionError('中獎時訊息沒有顯示中獎')
        c.page.evaluate('window.gachaPrize=()=>({v:500,n:"小獎"})')
        before = c.page.evaluate('arcWallet(0)')
        c.click('.modal [data-act=gachamulti][data-n="10"]', wait=4000)
        after = c.page.evaluate('arcWallet(0)')
        if after - before != 10 * (500 - 300):
            raise AssertionError('連抽 10 顆每顆小獎 ¥500 應該淨賺 ¥2,000：前 %s 後 %s' % (before, after))
        if not c.page.query_selector('.modal [data-act=gachamulti]'):
            raise AssertionError('扭蛋機沒有連抽按鈕')
        c.click('.modal [data-act=arcade]', wait=500)
        # 2026-12-18：Codex C14 曾把四台改成只能看的裝飾畫、刪掉 12 個成就，被作者退回。下面確認四台都真的能玩、花錢、成就都在
        c.click('.modal [data-act=gacha]', wait=600)
        if not c.page.evaluate("document.querySelectorAll('.gacha-cell').length"):
            raise AssertionError('扭蛋機沒有圖鑑格子（玩家看不到自己的收藏）：%s' % c.page.evaluate("[...document.querySelectorAll('.modal h2')].map(e=>e.textContent)"))
        if c.page.query_selector('#ornStage'):
            raise AssertionError('遊戲廳又變成觀賞擺設了')
        c.page.screenshot(path='/tmp/arc-gacha.png')
        c.click('.modal [data-act=arcade]', wait=500)
        missing = c.page.evaluate("['gp1','gp30','gp100','dx10','dxAll','sl50','sl300','pb50','pb300','e_jp','e_arc','e_pin'].filter(id=>!ACHS.some(a=>a.id===id))")
        if missing:
            raise AssertionError('遊戲廳成就不見了：%s' % missing)
        # 彈珠台下注：投一顆要扣錢、有結果
        c.click('.modal [data-act=arcpin]', wait=600)
        for sel in ('#arcBetAmt', '.modal [data-act=arcmulti]', '#arcCv'):
            if not c.page.query_selector(sel):
                raise AssertionError('彈珠台少了 %s' % sel)
        c.page.evaluate("localStorage.removeItem('izakaya-arc-egg')")
        c.click('.modal [data-act=arcdrop]', wait=3500)
        if not any(k in c.page.evaluate("document.getElementById('arcMsg').textContent") for k in ('落在', '只拿回')):
            raise AssertionError('彈珠台投一顆沒有結果')
        c.page.screenshot(path='/tmp/arc-pin.png')
        c.click('.modal [data-act=arcade]', wait=500)
        # 幸運籤：抽得到籤
        c.click('.modal [data-act=omk]', wait=600)
        c.click('.modal [data-act=omkdraw]', wait=2500)
        if c.page.evaluate("document.getElementById('omkRes').textContent").startswith('搖一搖'):
            raise AssertionError('幸運籤抽了沒有結果')
        c.page.screenshot(path='/tmp/arc-omk.png')
        c.page.evaluate('showArcade()'); c.page.wait_for_timeout(300)
        # 拉霸機：轉一次扣下注、有結果
        c.click('.modal [data-act=arcslot]', wait=600)
        for sel in ('#arcBetAmt', '.modal [data-act=arcmulti]', '#arcReels'):
            if not c.page.query_selector(sel):
                raise AssertionError('拉霸機少了 %s' % sel)
        before = c.page.evaluate('arcWallet(0)')
        c.page.evaluate('Math.__r=Math.random;Math.random=()=>0.99')
        c.page.evaluate("localStorage.setItem('izakaya-arc-egg',JSON.stringify({c:0,next:999}))")
        c.click('.modal [data-act=arcspin]', wait=3500)
        c.page.evaluate('Math.random=Math.__r')
        after = c.page.evaluate('arcWallet(0)')
        if before - after <= 0 and '三個' not in c.page.evaluate("document.getElementById('arcMsg').textContent"):
            raise AssertionError('拉霸機轉一次沒扣下注：前 %s 後 %s' % (before, after))
        c.page.screenshot(path='/tmp/arc-slot.png')
        c.click('.modal [data-act=arcade]', wait=500)
        c.page.screenshot(path='/tmp/arc-menu.png')
        # 夏祭：三頁切換、回遊戲廳
        c.click('.modal [data-act=fair]', wait=800)
        for i in (1, 2, 0):
            c.click('#matsu [data-page="%d"]' % i, wait=800)
            if c.page.evaluate("document.querySelector('#matsu [aria-current=true]').dataset.page") != str(i):
                raise AssertionError('夏祭沒切到第 %d 頁' % i)
        c.click('#matsu [data-act=arcade]', wait=500)
        if not c.page.query_selector('.modal [data-act=fair]'):
            raise AssertionError('夏祭按返回沒有回到遊戲廳')
        c.expect_clean('遊戲廳')
    finally:
        c.close()


def sc_ach_backfill(b, base):
    """舊存檔（成就還沒推出時就已經達成條件）：重新載入後，能從存檔推回來的成就要自動補記錄並通知，不能要玩家重玩。"""
    c = Ctx(b, base, style='old').open()
    try:
        c.page.evaluate("""(()=>{const k=%s;const r=JSON.parse(localStorage.getItem(k)||'{}');
            r.maxDay=50;r.gacha={c:{a:2,b:1}};r.ci={last:'2020-01-03',streak:2,hd:['2020-01-01','2020-01-02','2020-01-03']};
            r.frG={u1:'2020-01-03',u2:'2020-01-03'};delete r.eg;delete r.ax;delete r.ul;r.achV=1;localStorage.setItem(k,JSON.stringify(r))})()""" % json.dumps(REC_KEY))
        c.page.reload()
        c.page.wait_for_timeout(2500)
        rec = json.loads(c.page.evaluate('localStorage.getItem(%r)' % REC_KEY) or 'null') or {}
        ax, eg, ul = rec.get('ax') or {}, rec.get('eg') or {}, rec.get('ul') or {}
        want = {'gp': 3, 'ck': 3, 'cs': 2, 'fg': 2}
        bad = [k for k, v in want.items() if (ax.get(k) or 0) < v]
        if bad:
            raise AssertionError('舊存檔沒有補上成就計數：%s（ax=%s）' % (bad, ax))
        if not (eg.get('hl') or {}).get('valentine'):
            raise AssertionError('已經走過的情人節沒有補記錄（eg.hl=%s）' % eg.get('hl'))
        if not ul.get('hl1'):
            raise AssertionError('補上的「節日開張」沒有解鎖通知（ul=%s）' % ul)
        c.expect_clean('成就回溯補記錄')
    finally:
        c.close()


def sc_sponsor(b, base):
    """捐貓糧（贊助頁）：2026-12-10 開放給所有玩家：一般玩家首頁標題旁有入口，真實點擊打開；測試面板仍只有作者；
    四個方案都連到綠界網址、開新分頁；作者從測試面板進去可返回測試面板；文字不用句號。"""
    c = Ctx(b, base).open(3000)
    try:
        c.dismiss_modals()
        if c.has('[data-act=tstpanel]') or c.has('[data-act=tstspon]'):
            raise AssertionError('一般玩家的畫面上出現了作者專用的測試入口')
        if not c.has('.sponttl [data-act=spon]'):
            raise AssertionError('一般玩家首頁標題旁沒有「支持」入口')
        c.click('.sponttl [data-act=spon]')
        txt = c.page.evaluate("(document.querySelector('.modal')||{innerText:''}).innerText")
        for need in ('支持', '贊助一串烤串', 'NT$50', '贊助一碗味噌拉麵', 'NT$100', '贊助一份和牛', 'NT$300',
                     '自訂金額', 'NT$30 起', '付款前先知道', '為什麼開設斗內功能', '爸媽和幾位熱心的朋友', '多人連線、排行榜、聊天室、多人模式和美術', '超過 1000 次', '謝謝每一位玩家', '半個創作者', '更新、之後的素材授權、嘗試製作更有趣好玩的遊戲', '想收到我手寫的感謝卡', '付款頁的留言欄', '就能領卡', '感謝名單', '一藍拉麵', '王柚心', '要顯示的名字', '想退款怎麼辦', '7 天內'):
            if need not in txt:
                raise AssertionError('贊助頁缺少內容：%s' % need)
        if '。' in txt.replace('謝謝各位。', ''):
            raise AssertionError('贊助頁出現句號「。」（遊戲文字規則：句末用～或！）')
        links = c.page.evaluate("[...document.querySelectorAll('.modal .sponB')].map(a=>[a.href,a.target,a.rel])")
        if len(links) != 4 or any(l[0] != 'https://p.ecpay.com.tw/581FF2F' or l[1] != '_blank' or 'noopener' not in l[2] for l in links):
            raise AssertionError('贊助方案按鈕沒有正確連到綠界付款網址：%r' % links)
        c.click('.modal [data-act=closem]')
        if c.has('.spon'):
            raise AssertionError('贊助頁的「關閉」沒有關掉')
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(600)
        c.dismiss_modals()
        c.click('[data-act=tstpanel]')
        c.click('[data-act=tstspon]')
        c.click('.modal [data-act=tstpanel]')
        if not c.has('[data-act=tstspon]'):
            raise AssertionError('贊助頁的「返回測試面板」沒有回到測試面板')
        c.click('.modal [data-act=closem]')
        c.expect_clean('贊助頁')
    finally:
        c.close()


def sc_board(b, base):
    """留言板（2026-12-19）：首頁按鈕改叫留言板；公開貼文、👍👎（再按取消）、互相回覆、發文限速、刪除（自己的／管理員全部）、
    私人問題入口（只進收件匣）、沒登入只能看；假的 CL.api，真實點擊，並量 844x390 的觸控目標。"""
    c = Ctx(b, base).open(2500)
    try:
        c.dismiss_modals()
        c.page.evaluate("""(()=>{
          window.__bd={posts:[{id:'p1',uid:'other-1',name:'路人甲',cat:'idea',text:'希望可以加更多悠閒的東西',t:Date.now()-3600000,v:{a:1,b:1,c:-1}},
                               {id:'p2',uid:'bd-player',name:'測試員',cat:'bug',text:'我自己的貼文',t:Date.now()-7200000}],
                       cm:{p1:[{id:'c1',uid:'other-2',name:'路人乙',text:'我也這樣覺得',t:Date.now()-1800000}]},calls:[]};
          const B=window.__bd;
          CL.api={boardList:async n=>B.posts.slice(),
            boardPost:async(u,n,cat,t,a)=>{const id='n'+B.calls.length;B.calls.push(['post',cat,t]);B.posts.unshift({id,uid:u,name:n,cat,text:t,t:Date.now()});return id},
            boardCmts:async p=>(B.cm[p]||[]).slice(),
            boardCmt:async(p,u,n,t,a)=>{const id='c'+B.calls.length;B.calls.push(['cmt',p,t]);(B.cm[p]=B.cm[p]||[]).push({id,uid:u,name:n,text:t,t:Date.now()});return id},
            boardVote:async(p,u,v)=>{B.calls.push(['vote',p,v])},
            boardDel:async p=>{B.calls.push(['del',p]);B.posts=B.posts.filter(x=>x.id!==p)},
            boardCmtDel:async(p,cid)=>{B.calls.push(['cdel',p,cid])},
            banned:async()=>false};
          CL.user={email:'player@example.com',uid:'bd-player',name:'P',photo:''};CL.isStaff=false;
          const r=loadRec();r.nick='測試員';saveRec(r);showHome()})()""")
        c.page.wait_for_timeout(600)
        c.dismiss_modals()
        lab = c.page.evaluate("(document.querySelector('.sideb[data-act=fb]')||{innerText:''}).innerText.trim()")
        if lab != '留言板':
            raise AssertionError('首頁右側按鈕應叫「留言板」，實際是「%s」' % lab)
        c.click('.sideb[data-act=fb]', wait=900)
        txt = c.page.evaluate("document.querySelector('.modal').innerText")
        for need in ('留言板', '大家都看得到', '私訊作者', '希望可以加更多悠閒的東西', '我自己的貼文', '路人甲'):
            if need not in txt:
                raise AssertionError('留言板畫面少了「%s」：%s' % (need, txt[:120].replace('\n', ' / ')))
        c.page.screenshot(path='/tmp/board-1.png')
        # 讚／倒讚：按了亮起來、再按取消；按讚會傳給後端
        c.click('.bdpost:nth-child(1) [data-act=bdvote][data-v="1"]')
        if not c.page.evaluate("document.querySelector('.bdpost:nth-child(1) [data-act=bdvote][data-v=\"1\"]').classList.contains('on')"):
            raise AssertionError('按 👍 之後按鈕沒有亮起來')
        if c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='vote').pop()") != ['vote', 'p1', 1]:
            raise AssertionError('按 👍 沒有傳給後端：%s' % c.page.evaluate("JSON.stringify(window.__bd.calls)"))
        c.click('.bdpost:nth-child(1) [data-act=bdvote][data-v="1"]')
        if c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='vote').pop()") != ['vote', 'p1', 0]:
            raise AssertionError('再按一次 👍 應該取消（傳 0）')
        c.click('.bdpost:nth-child(1) [data-act=bdvote][data-v="-1"]')
        n = c.page.evaluate("document.querySelector('.bdpost:nth-child(1) [data-act=bdvote][data-v=\"-1\"]').innerText")
        if '2' not in n:
            raise AssertionError('倒讚數應從 1 變 2，畫面是「%s」' % n)
        # 回覆數：沒點開就看得到；0 則不顯示數字
        num = lambda i: c.page.evaluate("i=>document.querySelector('.bdpost:nth-child('+i+') [data-act=bdopen]').innerText.trim()", i)
        if num(1) != '💬 回覆 1' or num(2) != '💬 回覆':
            raise AssertionError('回覆數不對：%s／%s' % (num(1), num(2)))
        # 回覆：展開看到舊回覆、送出一則新的
        c.click('.bdpost:nth-child(1) [data-act=bdopen]', wait=800)
        if '我也這樣覺得' not in c.page.evaluate("document.querySelector('.bdlist').innerText"):
            raise AssertionError('展開回覆後看不到既有的回覆')
        c.page.fill('#bdcin', '我贊成')
        c.click('[data-act=bdcsend]', wait=800)
        if '我贊成' not in c.page.evaluate("document.querySelector('.bdlist').innerText") or c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='cmt').length") != 1:
            raise AssertionError('送出回覆後畫面或後端沒有這則')
        if num(1) != '💬 回覆 2':
            raise AssertionError('送出回覆後數字應變 2，實際「%s」' % num(1))
        c.click('[data-act=bdcdel][data-id=p1]', wait=200)
        c.click('[data-act=bdcdel][data-id=p1]', wait=500)
        if num(1) != '💬 回覆 1':
            raise AssertionError('刪掉回覆後數字應變回 1，實際「%s」' % num(1))
        # 發文：選分類、寫字、發佈 → 出現在最上面；一分鐘內第二則被擋
        c.click('[data-act=bdcat][data-id=item]', wait=200)
        c.page.fill('#bdtext', '想要新菜：玉子燒')
        c.click('[data-act=bdsend]', wait=900)
        top = c.page.evaluate("document.querySelector('.bdpost .bdtx').innerText")
        if top != '想要新菜：玉子燒' or c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='post')[0][1]") != 'item':
            raise AssertionError('發文後最上面不是新貼文或分類沒傳對：%s' % top)
        c.page.fill('#bdtext', '第二則馬上發')
        c.click('[data-act=bdsend]', wait=500)
        if c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='post').length") != 1:
            raise AssertionError('10 秒內連發第二則應該被擋')
        # 刪除：別人的貼文沒有 🗑；自己的要按兩次
        dels = c.page.evaluate("[...document.querySelectorAll('.bdpost')].map(p=>[p.querySelector('.bdtx').innerText,!!p.querySelector('[data-act=bddel]')])")
        for t, has in dels:
            if (t == '希望可以加更多悠閒的東西') == has:
                raise AssertionError('🗑 顯示不對：別人的貼文不該有、自己的該有：%s' % dels)
        c.click('.bdpost:nth-child(3) [data-act=bddel]', wait=200)
        if c.page.evaluate("window.__bd.calls.some(x=>x[0]==='del')"):
            raise AssertionError('第一下只該進入「再按一次刪除」，不能直接刪')
        c.click('.bdpost:nth-child(3) [data-act=bddel]', wait=700)
        if c.page.evaluate("window.__bd.calls.filter(x=>x[0]==='del').pop()") != ['del', 'p2']:
            raise AssertionError('第二下應該刪掉自己的貼文 p2：%s' % c.page.evaluate("JSON.stringify(window.__bd.calls)"))
        # 觸控目標：844x390 量實際高度
        hs = c.page.evaluate("[...document.querySelectorAll('.modal [data-act=bdvote],.modal [data-act=bdopen],.modal [data-act=bdsend],.modal [data-act=bdcat],.modal [data-act=fbpriv]')].map(e=>Math.round(e.getBoundingClientRect().height))")
        c.page.screenshot(path='/tmp/board-2.png')
        print('      留言板按鈕實際高度(px)：', sorted(set(hs)), c.page.evaluate("[...document.querySelectorAll('.modal [data-act]')].map(e=>e.dataset.act+':'+Math.round(e.getBoundingClientRect().height)).join(' ')"))
        # 私人問題入口：進舊表單（送出、返回），返回回到留言板
        c.click('[data-act=fbpriv]', wait=700)
        t2 = c.page.evaluate("document.querySelector('.modal').innerText")
        if '只有作者看得到' not in t2 or not c.has('[data-act=fbsend]'):
            raise AssertionError('私人問題入口沒進到私人表單：%s' % t2[:100])
        c.page.screenshot(path='/tmp/board-3.png')
        c.click('.modal [data-act=fb]', wait=700)
        if not c.has('#bdlist'):
            raise AssertionError('私人表單按返回，沒有回到留言板')
        # 管理員：每則都有 🗑，作者徽章
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'bd-admin',name:'A',photo:''};showBoard()")
        c.page.wait_for_timeout(700)
        a = c.page.evaluate("[document.querySelectorAll('.bdpost').length,document.querySelectorAll('.bdpost [data-act=bddel]').length]")
        if a[0] < 2 or a[0] != a[1]:
            raise AssertionError('管理員應能刪每一則貼文：%s' % a)
        # 沒登入：只能看，有登入鈕、沒有輸入框
        c.page.evaluate("CL.user=null;showBoard()")
        c.page.wait_for_timeout(700)
        if c.has('#bdtext') or not c.has('.modal [data-act=login]') or not c.has('.bdpost'):
            raise AssertionError('沒登入時應該只能看（有登入鈕、沒有輸入框、仍看得到貼文）')
        c.page.screenshot(path='/tmp/board-4.png')
        c.expect_clean('留言板')
    finally:
        c.close()


def sc_fblogin(b, base):
    """登入方式：沒開 Facebook 時只有 Google（直接走 Google）；開了（?fb=1）按登入先出選單，選 Google／Facebook 各自傳對的 provider；
    同 Email 已用 Google 註冊時的錯誤要指回 Google；真實點擊。"""
    # 1) 沒開旗標：不出現 Facebook
    c = Ctx(b, base).open(3000)
    try:
        c.dismiss_modals()
        c.page.evaluate("localStorage.removeItem('izakaya-fb')")
        c.page.evaluate("showHome()")
        c.page.wait_for_timeout(500)
        if 'Facebook' in (c.page.evaluate("document.body.innerText") or ''):
            raise AssertionError('沒開 Facebook 登入，畫面上卻出現 Facebook 字樣')
        c.page.evaluate("CL.api={signIn:async k=>{window.__k=k}};CL.ready=true;acctRefresh()")
        c.dismiss_modals()
        c.click('#acct')
        if c.page.evaluate("window.__k") != 'g' or c.has('[data-act=loginfb]'):
            raise AssertionError('沒開 Facebook 登入時，按登入應該直接走 Google（實際 provider=%s）' % c.page.evaluate("window.__k"))
        c.expect_clean('沒開 Facebook 時的登入')
    finally:
        c.close()
    # 2) 開旗標
    c = Ctx(b, base)
    try:
        c.page.goto(base + '/index.html?fb=1', wait_until='domcontentloaded', timeout=60000)
        c.page.wait_for_timeout(3000)
        c.dismiss_modals()
        c.page.evaluate("CL.api={signIn:async k=>{window.__k=k}};CL.ready=true;acctRefresh()")
        c.page.wait_for_timeout(300)
        c.dismiss_modals()
        lab = c.page.evaluate("document.getElementById('acct').innerText.trim()")
        if lab != '登入':
            raise AssertionError('開了 Facebook 登入，帳號鈕文字應是「登入」，實際是「%s」' % lab)
        c.click('#acct')
        if not (c.has('.modal [data-act=loging]') and c.has('.modal [data-act=loginfb]')):
            raise AssertionError('按登入沒有出現 Google／Facebook 選單')
        c.click('.modal [data-act=loginfb]')
        if c.page.evaluate("window.__k") != 'fb':
            raise AssertionError('按「用 Facebook 登入」，傳給登入的 provider 不是 fb（%s）' % c.page.evaluate("window.__k"))
        c.page.evaluate("window.__k=null")
        c.click('#acct')
        c.click('.modal [data-act=loging]')
        if c.page.evaluate("window.__k") != 'g':
            raise AssertionError('按「用 Google 登入」，傳給登入的 provider 不是 g（%s）' % c.page.evaluate("window.__k"))
        # 同 Email 已用 Google 註冊：錯誤訊息要指回 Google，「再試一次」沿用上次的方式
        c.page.evaluate("window.__k=null;CL.api={signIn:async k=>{window.__k=k;const e=new Error('x');e.code='auth/account-exists-with-different-credential';throw e}}")
        c.click('#acct')
        c.click('.modal [data-act=loginfb]')
        txt = c.page.evaluate("(document.querySelector('.modal')||{innerText:''}).innerText")
        if '用 Google 登入' not in txt:
            raise AssertionError('Facebook 登入遇到「同 Email 已用 Google」，沒有指回 Google：%s' % txt[:80])
        c.page.evaluate("window.__k=null")
        c.click('.modal [data-act=loginretry]')
        if c.page.evaluate("window.__k") != 'fb':
            raise AssertionError('「再試一次」沒有沿用上次選的 Facebook（%s）' % c.page.evaluate("window.__k"))
        # 手機寬度：選單按鈕觸控目標至少 44px
        c.page.evaluate("CL.api={signIn:async k=>{}}")
        c.dismiss_modals()
        c.click('#acct')
        hs = c.page.evaluate("[...document.querySelectorAll('.modal [data-act=loging],.modal [data-act=loginfb]')].map(e=>e.getBoundingClientRect().height)")
        if not hs or min(hs) < 44 * 0.9:
            raise AssertionError('登入選單按鈕太小：%s' % hs)
        c.expect_clean('Facebook 登入選單')
    finally:
        c.close()


def sc_coopcpu(b, base):
    """多人模式「與電腦配對」：先選店家（居酒屋／屋台／壽司店）三顆按鈕，點進去才選廚房／外場；真實點擊。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:'x@y.z',uid:'cpu-check',name:'cpu',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(500)
        sel = '.modal [data-act=coopbotv]'
        if c.page.locator(sel).count() != 3:
            raise AssertionError('與電腦配對第一層應該只有三顆店家按鈕，實際 %d 顆\n%s' % (c.page.locator(sel).count(), c.diag()))
        if c.has('.modal [data-act=coopbot]'):
            raise AssertionError('第一層就出現廚房／外場按鈕（應該點進店家才出現）')
        txt = c.page.evaluate("document.querySelector('.modal').innerText")
        for need in ('居酒屋', '屋台', '壽司店'):
            if need not in txt:
                raise AssertionError('第一層缺少店家按鈕：%s' % need)
        for vid, suffix in (('iz', ''), ('ya', 'y'), ('su', 's')):
            c.click('.modal [data-act=coopbotv][data-id=%s]' % vid)
            ids = c.page.eval_on_selector_all('.modal [data-act=coopbot]', 'e=>e.map(x=>x.dataset.id)')
            if sorted(ids) != sorted(['k' + suffix, 'f' + suffix]):
                raise AssertionError('點進 %s 之後的廚房／外場按鈕不對：%s' % (vid, ids))
            for bt in c.page.locator('.modal [data-act=coopbot], .modal [data-act=coopbotv]').all():
                bb = bt.bounding_box()
                if not bb or bb['height'] < 28 or bb['width'] < 60:
                    raise AssertionError('二層按鈕太小或看不見：%s' % bb)
            c.click('.modal [data-act=coopbotv][data-id=""]')  # 返回
            if c.page.locator(sel).count() != 3:
                raise AssertionError('二層的「返回」沒有回到三顆店家按鈕')
        # 真的點「壽司店 → 我當外場」要進得了房間
        c.page.evaluate("if(!CL.api)CL.api={}")  # 檢查環境擋掉了 Firebase，電腦搭檔不需要連線
        c.click('.modal [data-act=coopbotv][data-id=su]')
        c.click('.modal [data-act=coopbot][data-id=fs]', wait=1500)
        ok = c.page.evaluate("!!(typeof CO!=='undefined'&&CO.bot)")
        if not ok:
            raise AssertionError('壽司店・我當外場 沒有開出電腦搭檔的房間\n' + c.diag())
        # 2026-11-19 玩家回報：跟電腦店員玩到一半被踢回主頁。原因：遊戲中偵測到新版本時 autoUpd 整頁 reload。
        # 模擬「玩到一半作者推了新版」，遊戲畫面不能被 reload 掉；離開電腦店員回主頁後才套用更新。
        c.page.evaluate("window.__alive=1;closeModal();VER0='old-version-for-check';verCheck()")
        c.page.wait_for_timeout(7000)
        try:
            alive = c.page.evaluate("window.__alive===1&&!!document.getElementById('cogame')&&CO.open")
        except Exception:
            alive = False
        if not alive:
            raise AssertionError('跟電腦店員玩到一半偵測到新版本，整個畫面被 reload 踢回主頁了（autoUpd 不能在 co-op 遊戲中觸發）')
        c.page.evaluate("coClose(false)")
        c.page.wait_for_timeout(700)   # coClose 150ms 後會自己開出配對面板（modal），玩家關掉它之後才會套用更新
        c.page.evaluate("closeModal()")
        c.page.wait_for_timeout(7000)
        try:
            still = c.page.evaluate("window.__alive===1")
        except Exception:
            still = False
        if still:
            raise AssertionError('離開電腦店員回到主頁後，新版本沒有自動套用')
        c.errors.clear()
        c.expect_clean('與電腦配對')
    finally:
        c.close()


def sc_coopay(b, base):
    """2026-11-30 玩家回報：多人模式結算寫「已存進錢包」，錢包卻沒加。多人模式從首頁開（ST 是 null），
    舊版 coPayout 直接 return。從首頁真實點擊進電腦搭檔，結算後主存檔的錢要加上平分的錢，而且不能重複加。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("const o=load()||fresh();o.coins=5000;localStorage.setItem(KEY,JSON.stringify(o));")
        c.page.evaluate("CL.user={email:'x@y.z',uid:'pay-check',name:'cpu',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();if(!CL.api)CL.api={};coopPanel()")
        c.page.wait_for_timeout(500)
        if c.page.evaluate("ST!==null"):
            raise AssertionError('前提不成立：首頁時 ST 應該是 null')
        c.click('.modal [data-act=coopbotv][data-id=iz]')
        c.click('.modal [data-act=coopbot][data-id=f]', wait=1500)
        if not c.page.evaluate("!!(CO.bot&&CO.S)"):
            raise AssertionError('沒有開出電腦搭檔房間\n' + c.diag())
        c.page.evaluate("CO.S.w.k=10000;CO.S.w.f=6000;CO.S.over=1;CO.S.why='close';CO.S.endAt=Date.now();coPaint()")
        c.page.wait_for_timeout(600)
        coins = c.page.evaluate("JSON.parse(localStorage.getItem(KEY)).coins")
        if coins != 13000:
            raise AssertionError('結算後錢包應該是 5000+8000=13000，實際 %s' % coins)
        txt = c.page.evaluate("document.getElementById('cogame').innerText")
        if '已經存進你的錢包' not in txt:
            raise AssertionError('結算畫面沒有寫存進錢包')
        c.page.evaluate("CO.resRid=0;coPaint();coPaint()")
        c.page.wait_for_timeout(300)
        coins2 = c.page.evaluate("JSON.parse(localStorage.getItem(KEY)).coins")
        if coins2 != 13000:
            raise AssertionError('同一局重複入帳：%s' % coins2)
        c.page.evaluate("coClose(false)"); c.page.wait_for_timeout(700); c.page.evaluate("closeModal()")
        c.errors.clear()
        c.expect_clean('多人模式入帳')
    finally:
        c.close()


def sc_cotap(b, base):
    """2026-11-30 玩家回報：多人模式滑下面的選單（點餐／快速回話）會被當成點到，多點一道餐。
    用真的觸控事件（CDP）：在點餐鈕、喊話鈕上滑不能觸發；原地點一下要觸發一次。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.set_viewport_size({'width': 740, 'height': 360})
        c.page.evaluate("CL.user={email:'x@y.z',uid:'tap-check',name:'cpu',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);if(!CL.api)CL.api={};coBotStart('f','iz')")
        c.page.wait_for_timeout(5500)
        cdp = c.page.context.new_cdp_session(c.page)
        cdp.send('Emulation.setTouchEmulationEnabled', {'enabled': True, 'maxTouchPoints': 5})
        # 記下所有 coTap 指令
        c.page.evaluate("window.__taps=[];const f=coTap;coTap=function(x){__taps.push(x);return f.apply(this,arguments)};0")

        def touch(sel, dx=0, dy=0):
            bb = c.page.locator(sel).first.bounding_box()
            x, y = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
            c.page.evaluate("__taps.length=0")
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
            if dx or dy:
                for i in range(1, 9):
                    cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x + dx * i / 8, 'y': y + dy * i / 8}]})
                    c.page.wait_for_timeout(16)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            c.page.wait_for_timeout(700)
            return c.page.evaluate("__taps.slice()")

        add, say = '#cosh .co-add', '#cosh [data-co^="sh:"]'
        sw = c.page.evaluate("(()=>{const e=document.getElementById('cosh');return [e.scrollWidth,e.clientWidth]})()")
        if sw[0] <= sw[1]:
            raise AssertionError('前提不成立：下面選單在這個尺寸不能左右滑 %s' % sw)
        for sel in (add, say):
            c.page.evaluate("document.getElementById('cosh').scrollLeft=0")
            c.page.wait_for_timeout(300)
            if sel == say:
                c.page.evaluate("const e=document.getElementById('cosh'),b=e.querySelector('[data-co^=\"sh:\"]');e.scrollLeft=b.offsetLeft-e.offsetLeft-40")
                c.page.wait_for_timeout(300)
            for dx, dy in ((-160, 0), (90, 0), (0, -40)):
                got = touch(sel, dx, dy)
                if got:
                    raise AssertionError('在 %s 上滑動 (%s,%s) 還是被當成點擊：%s' % (sel, dx, dy, got))
            # 滑完選單位置變了（還可能有慣性），先捲回原位、等停下來再點
            c.page.wait_for_timeout(800)
            c.page.evaluate("s=>{const e=document.getElementById('cosh'),b=document.querySelector(s);e.scrollLeft=b.offsetLeft-e.offsetLeft-40}", sel)
            c.page.wait_for_timeout(400)
            got = touch(sel)
            if len(got) != 1:
                raise AssertionError('在 %s 上點一下應該觸發一次，實際 %s' % (sel, got))
        c.page.evaluate("document.getElementById('cosh').scrollLeft=0;CO.S.ol={}")
        c.page.wait_for_timeout(300)
        touch(add)
        n = c.page.evaluate("Object.values(CO.S.ol||{}).reduce((a,b)=>a+b,0)")
        if n != 1:
            raise AssertionError('點一下點餐鈕，點單應該是 1 份，實際 %s' % n)
        got = touch('#cool [data-co^="o-:"]')
        if len(got) != 1:
            raise AssertionError('點單欄的 − 點一下沒有作用：%s' % got)
        got = touch('#comain [data-co="pr:beer"]')
        if got != ['pr:beer']:
            raise AssertionError('遊戲區的啤酒按鈕沒有作用：%s' % got)
        c.page.evaluate("coClose(false)")
        c.page.wait_for_timeout(700)
        c.page.evaluate("closeModal()")
        c.errors.clear()
        c.expect_clean('多人模式滑選單')
    finally:
        c.close()


def sc_artstatic(b, base):
    """美術工坊發布的圖只能從網站靜態檔（img/ov/）拿，絕不能讀資料庫 artov/d（2026/12 帳單 98% 是它）。"""
    c = Ctx(b, base).open()
    try:
        files = sorted(os.listdir(os.path.join(ROOT, 'img/ov')))[:3]
        idx = {}
        for f in files:
            i, v = f[:-4].rsplit('-', 1)
            idx[i] = {'v': int(v), 'k': 'img', 'p': 'img/zz-test-%s.webp' % len(idx)}
        idx['i_not_exported'] = {'v': 1, 'k': 'img', 'p': 'img/zz-none.webp'}
        r = c.page.evaluate("""async idx=>{const reads=[];localStorage.removeItem('izakaya-artov');
            CL.api={rtx:f=>Promise.resolve(f({ref:(d,p)=>p,get:async p=>{reads.push(p);return {val:()=>p==='artov/i'?idx:null}}},null))};
            await artSync();const L=JSON.parse(localStorage.getItem('izakaya-artov')||'{}'),c=await caches.open('izakaya-img'),sizes=[];
            for(const id in L){const m=await c.match(new Request(new URL(L[id].p,location.href).href));const bl=await m.blob();const im=await createImageBitmap(bl);sizes.push(im.width)}
            return {reads,done:Object.keys(L),sizes}}""", idx)
        if any(p.startswith('artov/d') for p in r['reads']):
            raise AssertionError('還在從資料庫下載圖片：%s' % r['reads'])
        if len(r['done']) != 3 or not all(w > 0 for w in r['sizes']):
            raise AssertionError('靜態圖沒有套用：%s' % r)
        if 'i_not_exported' in r['done']:
            raise AssertionError('沒匯出的圖不該標記成已下載')
    finally:
        c.ctx.close()


def sc_homedog(b, base):
    """首頁的狗：遇過 3 位神祕訪客只有貓；全部遇過才出現狗狗；兩隻不能重疊；點狗狗真的有叫聲（真實點擊）。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        ids = c.page.evaluate('SGUESTS.map(g=>g.id)')

        def set_sg(keys):
            c.page.evaluate("""(keys)=>{const k=%s;const r=JSON.parse(localStorage.getItem(k)||'{}');
                r.sg=Object.fromEntries(keys.map(x=>[x,1]));localStorage.setItem(k,JSON.stringify(r))}""" % json.dumps(REC_KEY), keys)
            c.page.reload()
            c.page.wait_for_timeout(2200)
            c.dismiss_modals()

        set_sg(ids[:3])
        if not c.has('.homecat.pl'):
            raise AssertionError('遇過 3 位神祕訪客，首頁的貓應該出現')
        if c.has('.homedog'):
            raise AssertionError('只遇過 3 位，首頁就出現狗狗了（應該要全部遇過）')
        set_sg(ids)
        if not c.has('.homedog.pl'):
            raise AssertionError('神祕訪客全部遇過，首頁沒有出現狗狗')
        cat, dog = c.page.evaluate("""['.homecat.pl','.homedog.pl'].map(s=>{const e=document.querySelector(s).getBoundingClientRect();return [e.left,e.top,e.right,e.bottom]})""")
        if cat[0] < dog[2] and dog[0] < cat[2] and cat[1] < dog[3] and dog[1] < cat[3]:
            raise AssertionError('狗狗和貓重疊了：貓 %r 狗 %r' % (cat, dog))
        c.click('.homedog', wait=400)
        if not c.has('.catsay.on'):
            raise AssertionError('點狗狗之後沒有出現叫聲的小對話框')
        if not c.page.evaluate("(document.querySelector('.catsay')||{}).textContent||''").strip():
            raise AssertionError('狗狗的小對話框是空的')
        c.expect_clean('首頁的狗')
    finally:
        c.close()


# ------------------------------------------------------------------ 月影酒吧（作者／管理員限定，用作者身分真實點擊、真實手勢）
HAND_CLICKED = []
BACK_TESTED = []
SPACE_TESTED = []
BAR_KEYS = ['brhigh', 'brume', 'brcha', 'brmizu', 'bryuzu', 'bratsu', 'brgimlet', 'brmatcha']


def bx_box(c, sel):
    b = c.page.locator(sel).first.bounding_box()
    if not b:
        raise AssertionError('月影酒吧：找不到 %s\n%s' % (sel, c.diag()))
    return b


def bx_hold_until(c, sel, js_done, at=(0.5, 0.5), limit=20000, during=None):
    """在元素上按住，邊看畫面數值邊等，到了就放開（跟真人看刻度一樣）。during：按住約 0.35 秒時（放開前一定會）檢查一次。"""
    b = bx_box(c, sel)
    c.page.mouse.move(b['x'] + b['width'] * at[0], b['y'] + b['height'] * at[1])
    c.page.mouse.down()
    t0 = time.time()
    while not c.page.evaluate(js_done):
        if during and time.time() - t0 > 0.35:
            during(); during = None
        if (time.time() - t0) * 1000 > limit:
            c.page.mouse.up()
            raise AssertionError('月影酒吧：按住 %s 超過 %d 秒還沒到 (%s)' % (sel, limit // 1000, js_done))
        c.page.wait_for_timeout(16)
    if during:
        during()
    c.page.mouse.up()
    c.page.wait_for_timeout(250)


def bx_l3d_check(c):
    """2026/11/23 倒酒的水柱改成 three.js 3D（img/liquid3d-*.js）：按住倒的時候 3D 水柱要真的出現、蓋掉原本的 CSS 直線；
    不支援 WebGL 的裝置要退回原本的 CSS 水柱（不能兩個都不見）。"""
    r = c.page.evaluate("""(()=>{const e=document.querySelector('#barx .bxs-stream')||document.querySelector('#barx .bxs-mstream'),css=e?+getComputedStyle(e).opacity:null;
      if(!e)return {nostream:true,src:bxPourSrc(),step:bxCur()[0]};if(!window.Liquid3D)return {loaded:false,css};const s=Liquid3D.state(),cv=document.querySelector('#barx canvas.l3dcv');
      return {loaded:true,gl:Liquid3D.supported(),s,css,cv:cv?{w:cv.width,h:cv.height,vis:getComputedStyle(cv).visibility,inHost:!!e&&cv.parentElement===e.parentElement}:null}})()""")
    if r.get('nostream'):
        return
    if not r['loaded']:
        raise AssertionError('月影酒吧：倒酒時 3D 水柱（img/liquid3d-*.js）沒有載入：%s\n%s' % (r, c.diag()))
    if r['gl']:
        s, cv = r['s'] or {}, r['cv']
        if not (s.get('on') and s.get('active') and cv and cv['vis'] == 'visible' and cv['inHost'] and cv['w'] > 10 and cv['h'] > 10):
            raise AssertionError('月影酒吧：按住倒酒時 3D 水柱沒有出現：%s\n%s' % (r, c.diag()))
        if r['css'] is not None and r['css'] > 0.05:
            raise AssertionError('月影酒吧：3D 水柱出現了，原本的 CSS 直線卻沒有藏起來（opacity %s）' % r['css'])
    elif not r['css'] or r['css'] < 0.5:
        raise AssertionError('月影酒吧：不支援 WebGL 時，原本的 CSS 水柱也不見了：%s' % r)
    bx_shot(c, 'l3d-pour-%d' % int(time.time() * 1000))


def bx_circles(c, n, release=True, ccw=False):
    import math
    b = bx_box(c, '#bxpad')
    cx, cy, r = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2, b['width'] * 0.32
    c.page.mouse.move(cx + r, cy)
    c.page.mouse.down()
    steps = int(24 * n)
    for i in range(1, steps + 1):
        a = 2 * math.pi * i / 24 * (-1 if ccw else 1)
        c.page.mouse.move(cx + r * math.cos(a), cy + r * math.sin(a))
        c.page.wait_for_timeout(12)
    if release:
        c.page.mouse.up()
    c.page.wait_for_timeout(200)


def bx_shake(c, strokes):
    b = bx_box(c, '#bxpad')
    cx, cy, w = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2, b['width'] * 0.3
    c.page.mouse.move(cx - w, cy)
    c.page.mouse.down()
    for i in range(strokes + 1):
        x0, x1 = (cx - w, cx + w) if i % 2 == 0 else (cx + w, cx - w)
        for k in range(1, 9):
            c.page.mouse.move(x0 + (x1 - x0) * k / 8, cy)
            c.page.wait_for_timeout(28)
    c.page.mouse.up()
    c.page.wait_for_timeout(200)


VN_CLICKS = [0]


def bx_vn(c, limit=12):
    """月影酒吧教學的小夜對話框：真實點擊對話框一句一句點完（對話框擋住時其他按鈕點不到）。"""
    c.page.wait_for_timeout(120)
    for _ in range(limit):
        if not c.has('#tut .vn'):
            return
        if not c.page.evaluate("(()=>{const i=document.querySelector('#tut .vn img');return !i||i.complete&&i.naturalWidth>0})()"):
            raise AssertionError('月影酒吧：教學對話框的立繪圖片載不出來')
        if SHOTS:
            c.page.screenshot(path=os.path.join(SHOTS, 'vn-%02d.png' % VN_CLICKS[0]))
        box = c.page.locator('#tut .vn-tx').bounding_box()
        c.page.mouse.click(box['x'] + box['width'] * 0.5, box['y'] + box['height'] * 0.5)
        VN_CLICKS[0] += 1
        c.page.wait_for_timeout(260)
    raise AssertionError('月影酒吧：教學對話框點了 %d 下還關不掉\n%s' % (limit, c.diag()))


def bx_stage(c):
    bx_vn(c)
    return c.page.evaluate("BX?(BX.stage==='make'?bxCur()[0]:BX.stage):'none'")


SHOTS = os.environ.get('BAR_SHOTS')


def bx_shot(c, name):
    if SHOTS:
        c.page.wait_for_timeout(400)
        c.page.screenshot(path=os.path.join(SHOTS, name + '.png'))


def bx_fetch(c, l):
    """轉身到酒櫃拿酒，再轉回吧台（拿到這一步要用的酒會自己轉回來）。"""
    bx_vn(c)
    c.click('[data-bx=turn]', wait=500)
    if c.page.evaluate("BX.view") != 'cab':
        raise AssertionError('月影酒吧：按了轉身沒有看到酒櫃\n%s' % c.diag())
    bx_vn(c)
    bx_shot(c, 'cab-' + l)
    c.click('[data-bx=take][data-v=%s]' % l, wait=1100)
    if l not in c.page.evaluate("BX.hand"):
        raise AssertionError('月影酒吧：在酒櫃點了 %s 但沒拿到手邊（手邊：%s）' % (l, c.page.evaluate("BX.hand")))
    if c.page.evaluate("BX.view") == 'cab':
        bx_vn(c)
        c.click('[data-bx=turn]', wait=500)
    if c.page.evaluate("BX.view") != 'bar':
        raise AssertionError('月影酒吧：拿完酒轉不回吧台\n%s' % c.diag())


def bx_pick_src(c, l):
    """量酒時換成材料 l：手邊的酒直接點酒瓶；吧台下的按「加料」再點（真實點擊）。"""
    if c.page.evaluate("BX.src") == l:
        return
    if c.page.evaluate("BXCABS.includes('%s')" % l):
        if l not in c.page.evaluate("BX.hand"):
            bx_fetch(c, l)
        if c.page.evaluate("BX.src") != l:
            bx_vn(c)
            c.click('#barx [data-bx=src][data-v=%s]' % l, wait=250)
    else:
        bx_vn(c)
        c.click('#barx [data-bx=under]', wait=300)
        if not c.has('#barx .bxc-free [data-bx=pick][data-v=%s]' % l):
            raise AssertionError('月影酒吧：按「加料」沒有看到吧台下的 %s\n%s' % (l, c.diag()))
        bx_shot(c, 'under-panel')
        if not SPACE_TESTED:
            # 按空白鍵要能關掉加料面板（不用往下滑找「關閉」）
            SPACE_TESTED.append(1)
            c.page.keyboard.press('Space')
            c.page.wait_for_timeout(300)
            if c.has('#barx .bxc-free') or c.page.evaluate("BX.free"):
                raise AssertionError('月影酒吧：加料面板開著時按空白鍵沒有關掉\n%s' % c.diag())
            c.click('#barx [data-bx=under]', wait=300)
            if not c.has('#barx .bxc-free [data-bx=pick][data-v=%s]' % l):
                raise AssertionError('月影酒吧：空白鍵關掉後再按「加料」打不開')
        small = c.page.evaluate("[...document.querySelectorAll('#barx .bxc-free button')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.height<43.5||r.width<43.5)).length")
        if small:
            raise AssertionError('月影酒吧：加料面板有 %d 顆按鈕小於 44px' % small)
        c.click('#barx .bxc-free [data-bx=pick][data-v=%s]' % l, wait=300)
        if c.has('#barx .bxc-free'):
            raise AssertionError('月影酒吧：從吧台下拿了材料，面板沒有收起來')
    if c.page.evaluate("bxCur()[0]") in ('top', 'pour'):  # 加汽水這類步驟拿的料記在 BX.tsrc（bxPourSrc），不是 BX.src
        if c.page.evaluate("bxPourSrc()") != l:
            raise AssertionError('月影酒吧：加料拿 %s 失敗（現在是 %s）' % (l, c.page.evaluate("bxPourSrc()")))
        return
    if c.page.evaluate("BX.src") != l:
        raise AssertionError('月影酒吧：換成 %s 失敗（現在是 %s）' % (l, c.page.evaluate("BX.src")))


def bx_pour(c, l, goal):
    """把材料 l 倒到 goal（ml；苦精是下數）：一般按住倒、糖漿用湯匙挖、苦精抖。"""
    bx_pick_src(c, l)
    bx_vn(c)
    tool = c.page.evaluate("bxTool('%s')" % l)
    if tool == 'spoon':
        for _ in range(int(round(goal / 5))):
            c.click('#barx [data-bx=scoop]', wait=120)
    elif tool == 'dash':
        for _ in range(int(goal)):
            c.click('#barx [data-bx=dash]', wait=120)
    else:
        bx_hold_until(c, '#bxhold', "(BX.d.ml['%s']||0)>=%f" % (l, goal - 0.6))
        c.page.wait_for_timeout(300)
        # 倒了酒以後「倒掉」不能是灰的（2026/11/18 使用者說按不了：進這一步時是灰的、按住倒酒不會重畫，就一直灰）
        rb = c.page.evaluate("(()=>{const b=document.querySelector('#barx [data-bx=redo]');return b?{dis:b.disabled,t:b.innerText.trim()}:null})()")
        if not rb or rb['dis'] or rb['t'] != '倒掉':
            raise AssertionError('月影酒吧：倒完 %s 後「倒掉」鈕不能按或字不對（%s）' % (l, rb))


def bx_make(c, wrong=False, started=False, adds=None, swap=None):
    """照客人的單把這杯做完（wrong=True 故意選錯杯、量錯；adds=[(材料, 量)] 量酒時多加；swap=(酒譜的酒, 換成的酒)）。"""
    o = c.page.evaluate("(()=>{const o=bxOrder(),r=BXR[o.k];return {k:o.k,c:o.c,g:r.g,t:r.t,ice:r.ice}})()")
    if not started:
        bx_vn(c)
        c.click('[data-bx=start]', wait=300)
    for _ in range(22):
        st = bx_stage(c)
        bx_shot(c, 'st-%s-%s' % (o['k'], st))
        if not c.page.evaluate("BX.stage!=='make'||document.querySelectorAll('#barx .bxc-st li.on').length===1"):
            raise AssertionError('月影酒吧：做酒時右邊步驟清單沒有標出目前這一步（%s）' % st)
        say = c.page.evaluate("(()=>{const e=document.querySelector('#barx .bxc-say');return e?{t:e.innerText,small:!!e.querySelector('small')}:{t:'',small:false}})()")
        if any('\u3040' <= ch <= '\u30ff' for ch in say['t']):
            raise AssertionError('月影酒吧：客人說的話還有日文：%r' % say['t'])
        if say['small']:
            raise AssertionError('月影酒吧：客人說的框裡不該再顯示客人名字（佔空間）')
        if st == 'glass':
            if c.has('[data-bx=back]'):
                raise AssertionError('月影酒吧：第一步（選杯）不該有「返回上一步」')
            wg = 'coupe' if wrong and o['g'] != 'coupe' else 'high' if wrong else o['g']
            c.click('[data-bx=g][data-v=%s]' % wg, wait=150)
            c.click('[data-bx=t][data-v=%s]' % o['t'], wait=650)
            if wrong and not BACK_TESTED:
                # 測試員選錯杯：下一步一定要有「返回上一步」，按了回到選杯、杯子和溫度都清掉，可以重選
                BACK_TESTED.append(1)
                if bx_stage(c) == 'glass':
                    raise AssertionError('月影酒吧：選完杯子和溫度沒有進到下一步')
                bx_vn(c)
                if not c.has('#barx [data-bx=back]'):
                    raise AssertionError('月影酒吧：選錯杯後下一步沒有「返回上一步」按鈕\n%s' % c.diag())
                bx_shot(c, 'back-btn')
                c.click('#barx [data-bx=back]', wait=300)
                if bx_stage(c) != 'glass' or c.page.evaluate("BX.d.g") is not None or c.page.evaluate("BX.d.tp") is not None:
                    raise AssertionError('月影酒吧：按「返回上一步」沒有回到選杯（%s）\n%s' % (bx_stage(c), c.diag()))
                if c.has('#barx [data-bx=back]'):
                    raise AssertionError('月影酒吧：回到第一步後還有「返回上一步」')
                c.click('[data-bx=g][data-v=%s]' % wg, wait=150)
                c.click('[data-bx=t][data-v=%s]' % o['t'], wait=650)
        elif st == 'ice':
            c.click('[data-bx=i][data-v=%s]' % o['ice'], wait=350)
        elif st == 'mix':
            specs = c.page.evaluate("bxCur()[1].map(x=>[x[0],x[1],x[2]])")
            # 手邊有兩瓶以上時，每一瓶都要能真實點擊切換（手邊酒瓶曾經被 pointer-events:none 蓋住，只能靠轉身去酒櫃拿才換得了）
            hand = c.page.evaluate("BX.hand")
            if len(hand) >= 2 and not HAND_CLICKED:
                HAND_CLICKED.append(1)
                for i, hl in list(enumerate(hand))[::-1]:
                    bx_vn(c)
                    c.click('#barx [data-lyk=hand%d]' % i, wait=250)
                    if c.page.evaluate("BX.src") != hl:
                        raise AssertionError('月影酒吧：點手邊第 %d 瓶（%s）沒有換成那瓶（現在是 %s）' % (i + 1, hl, c.page.evaluate("BX.src")))
            for n, (kind, l, amt) in enumerate(specs):
                if swap and l == swap[0]:
                    l = swap[1]
                if kind == 'dash':
                    bx_pour(c, l, amt + (2 if wrong else 0))
                    continue
                sp = c.page.evaluate("(()=>{const sp=bxMSpec(bxOrder(),'%s',%s);return {lo:sp.lo,hi:sp.hi,plo:sp.plo,phi:sp.phi,cap:sp.cap}})()" % (specs[n][1], amt))
                goal = min(sp['hi'] * 1.6, sp['cap'] * 0.95) if (wrong and n == 0) else (sp['plo'] + sp['phi']) / 2
                if c.page.evaluate("bxTool('%s')" % l) == 'spoon':
                    goal = 5 * max(1, round(goal / 5))
                bx_pour(c, l, goal)
            for l, amt in (adds or []):
                bx_pour(c, l, amt)
            adds = None
            bx_shot(c, 'mixed-%s' % o['k'])
            ut = c.page.evaluate("(document.querySelector('#barx [data-lyk=under]')||{innerText:''}).innerText.trim()")
            if ut and ut != '加料':  # 加料鈕只在要加吧台下配料的步驟才出現（v847/v850），沒出現不算錯
                raise AssertionError('月影酒吧：加料按鈕上只能寫「加料」（現在是 %r）' % ut)
            # 「下一步」按鈕、加料按鈕不能蓋到吧台上的東西
            ov = c.page.evaluate("""(()=>{const out=[];['[data-lyk=under]','[data-lyk=turn]','.bxc-btn'].forEach(q=>{const f=document.querySelector('#barx '+q);if(!f)return;const r=f.getBoundingClientRect();
              [...document.querySelectorAll('#barx .bxs-hand,#barx .bxz button,#barx .bxz-gauge,#barx .bxs-src,#barx .bxs-mat,#barx .bxz-jig')].forEach(e=>{const p=e.getBoundingClientRect();if(p.width&&p.left<r.right-2&&p.right>r.left+2&&p.top<r.bottom-2&&p.bottom>r.top+2)out.push(q+'×'+(e.className||e.id))})});return out.join(',')})()""")
            if ov:
                raise AssertionError('月影酒吧：右邊按鈕蓋到吧台上的東西：%s' % ov)
            bx_vn(c)
            c.click('#barx [data-bx=next]', wait=350)
        elif st == 'stir':
            z = c.page.evaluate("bxCur()[1]")
            tot = ((z[0] + z[1]) / 2) / 3.6
            # 吧勺的匙要在攪拌杯裡（杯子圖片的中間、下半部），不能跑到杯子外面
            sp = c.page.evaluate("""(()=>{const g=document.querySelector('#bxpad .bxz-mg').getBoundingClientRect(),p=document.querySelector('#bxpad').getBoundingClientRect(),b=(document.querySelector('#bxspn').dataset.bowl||'').split(',').map(Number);
              if(b.length<2)return {ok:false,g:[],s:'沒有位置'};const x=p.left+p.width*b[0]/100,y=p.top+p.height*b[1]/100;
              return {ok:y>g.top+g.height*.55&&y<g.bottom-g.height*.08&&x>g.left+g.width*.15&&x<g.right-g.width*.15,g:[g.left,g.top,g.right,g.bottom].map(Math.round),s:[x,y].map(Math.round)}})()""")
            if not sp['ok']:
                raise AssertionError('月影酒吧：攪拌時吧勺的匙不在攪拌杯裡（杯 %s，匙 %s）\n%s' % (sp['g'], sp['s'], c.diag()))
            # 順時針畫一半、逆時針畫一半，兩個方向都要算圈數
            bx_circles(c, tot / 2)
            d1 = c.page.evaluate("BX.d.dil")
            bx_circles(c, tot / 2, release=False, ccw=True)
            # 2026/11/28 3D 攪拌：畫布要在、手指在轉時漩渦要起來、冰要被推著走（不支援 WebGL 時退回圖片版）
            s3 = c.page.evaluate("(()=>({gl:!!document.createElement('canvas').getContext('webgl2'),s:window.Stir3D?Stir3D.state():null}))()")
            if s3['gl']:
                st3 = s3['s']
                if not (st3 and st3['inPad'] and st3['frames'] > 2 and st3['w'] > 50 and abs(st3['phase']) > 0.1 and st3['ice']):
                    raise AssertionError('月影酒吧：3D 攪拌沒有動起來：%s\n%s' % (s3, c.diag()))
            bx_shot(c, 'stirring-%s' % o['k'])
            c.page.mouse.up()
            c.page.wait_for_timeout(200)
            d2 = c.page.evaluate("BX.d.dil")
            if not d1 > 0 or not d2 > d1 + (tot / 2) * 3.6 * 0.6:
                raise AssertionError('月影酒吧：逆時針畫圈沒有算進攪拌（順時針後 %.1f，逆時針後 %.1f）' % (d1, d2))
            c.click('[data-bx=done]', wait=300)
        elif st == 'lift':
            bx_circles(c, 1.05)
            c.page.wait_for_timeout(700)
            if bx_stage(c) == 'lift':
                c.click('[data-bx=done]', wait=300)
        elif st == 'shake':
            bx_shake(c, 18)
            c.click('[data-bx=done]', wait=300)
        elif st == 'heat':
            tg = c.page.evaluate("bxHeatT(bxOrder())")
            bx_hold_until(c, '#bxhold', "BX.d.temp>=%f" % (tg - 1.4))
            c.page.wait_for_timeout(700)
            c.click('[data-bx=done]', wait=300)
        elif st in ('top', 'pour'):
            tg = c.page.evaluate("(()=>{const s=bxCur();return s[0]==='pour'?s[1]:s[2]})()")
            # 倒酒長條旁邊要有刻度管（黃線＝滿），小杯子（熱燗）看不到液面也知道什麼時候滿
            gv = c.page.evaluate("(()=>{const g=document.querySelector('#bxv[data-lyk=pourgauge]');if(!g)return null;const r=g.getBoundingClientRect(),p=document.querySelector('#bxpad').getBoundingClientRect();return {h:r.height,w:r.width,line:!!g.querySelector('path[stroke=\"#ffd23a\"]'),side:r.left>=p.right-2}})()")
            if not gv or not gv['line'] or gv['h'] < 80 or not gv['side']:
                raise AssertionError('月影酒吧：倒酒時長條旁邊沒有看得到的刻度管和黃線（%s）\n%s' % (gv, c.diag()))
            if st == 'top' and not c.page.evaluate("!!bxPourSrc()"):
                # v851：吧台下的料（汽水、果汁等）要玩家自己按「加料」拿，沒拿就按住倒是不會倒的
                bx_pick_src(c, c.page.evaluate("bxCur()[1]"))
            bx_hold_until(c, '#bxpad', "BX.d.lv>=%f" % (tg - 0.012), at=(0.5, 0.78), during=lambda: bx_l3d_check(c))
            # 杯子裡的酒要照「選的杯子」畫（選錯杯時曾照酒譜的杯型畫，看起來像杯子後面還有另一個杯子、酒沒倒進去）
            if not c.page.evaluate("(()=>{const p=document.querySelector('#bxmatl clipPath path'),r=document.querySelector('#bxmatl rect[fill-opacity=\".9\"]');return !!p&&!!r&&p.getAttribute('d')===BXG2[BX.d.g].p})()"):
                raise AssertionError('月影酒吧：倒酒時杯子裡的酒不是畫在選的杯子裡（杯型不對或沒有酒）\n%s' % c.diag())
            fy = c.page.evaluate("(()=>{const r=document.querySelector('#bxv rect[fill-opacity=\".9\"]');return r?+r.getAttribute('y'):-1})()")
            want = 262 - tg * 236
            if abs(fy - want) > 12:
                raise AssertionError('月影酒吧：倒到黃線了，刻度管的液面卻沒跟著到黃線（液面 %.0f，黃線 %.0f）' % (fy, want))
            bx_shot(c, 'poured-%s-%s' % (o['k'], st))
            c.click('[data-bx=done]', wait=300)
        elif st == 'gar':
            need = [x[2:] for x in o['c'] if x.startswith('g:')]
            for g in need:
                if not c.has('[data-bx=gar][data-v=%s]' % g):
                    c.click('[data-bx=garpg][data-v="%d"]' % (1 - c.page.evaluate("BX.d.garPg||0")), wait=200)
                c.click('[data-bx=gar][data-v=%s]' % g, wait=150)
            c.click('[data-bx=serve]', wait=500)
        elif st == 'res':
            return c.page.evaluate("BX.passed")
        else:
            raise AssertionError('月影酒吧：做酒時卡在奇怪的階段 %s\n%s' % (st, c.diag()))
        c.expect_clean('月影酒吧做 %s 的 %s 階段' % (o['k'], st))
    raise AssertionError('月影酒吧：%s 做了 22 步還沒出酒\n%s' % (o['k'], c.diag()))


def bx_finish_cust(c):
    """過關後：繼續 → 回應客人 → 下一位。"""
    bx_vn(c)
    c.click('[data-bx=totalk]', wait=300)
    bx_vn(c)
    v = c.page.evaluate("BX.sc.o.findIndex(x=>x[1]===2)")
    c.click('[data-bx=say][data-v="%s"]' % v, wait=300)
    bx_vn(c)
    c.click('[data-bx=nextc]', wait=700)


def sc_bar(b, base):
    seed = dict(SEED_SAVE)
    seed.update({'bar': {'up': {}}, 'where': 'bar', 'menu': {k: 1 for k in BAR_KEYS}})
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__barseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__barseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open()
    try:
        c.dismiss_modals()
        # 冰杯不能再畫一圈白色虛線（2026/11/18 使用者說杯子旁邊都有虛線）
        if 'dasharray' in c.page.evaluate("Object.keys(BXG).map(g=>bxTopArt(g,{cold:true})).join('')"):
            raise AssertionError('月影酒吧：冰杯旁邊還有虛線')
        # 碎冰要像一堆碎冰（2026/11/18 使用者說原本畫成斜線排列的菱形）：片數夠多、位置散開、不是整齊的斜線
        ci = c.page.evaluate("(()=>{const pts=[];for(const g of ['high','rock']){const m=[...bxLiq(g,{ice:'crush',lv:.5}).matchAll(/<polygon points=\"([^\"]+)\"/g)].map(x=>x[1].split(' ').slice(0,2).map(Number));pts.push(m)}return pts.map(m=>({n:m.length,xs:new Set(m.map(p=>Math.round(p[0]/4))).size,ys:new Set(m.map(p=>Math.round(p[1]/4))).size}))})()")
        for g, v in zip(['高球杯', '威士忌杯'], ci):
            if v['n'] < 30 or v['xs'] < 10 or v['ys'] < 8:
                raise AssertionError('月影酒吧：%s的碎冰不像一堆碎冰（%s）' % (g, v))
        if '配方手帳' in c.page.evaluate("String(bxBook)+String(bxRender)+String(bxServe)"):
            raise AssertionError('月影酒吧：還有「配方手帳」字樣，已改名為「酒譜」')
        # 隱藏配方的材料不能本來就在酒譜裡（不然永遠加不了）
        bad = c.page.evaluate("Object.entries(BXSURP).flatMap(([k,h])=>Object.keys(h).filter(l=>!BXR[k]||bxInRec(k,l)||!BXL[l]).map(l=>k+':'+l))")
        if bad:
            raise AssertionError('月影酒吧：隱藏配方的材料已經在酒譜裡或不存在：%s' % bad)
        # 2026/11/23 玩家回報：做一做都只有那幾樣 → 酒譜至少 60 款；每一款的資料都要完整、畫得出圖、客人條件要做得到
        rc = c.page.evaluate("""()=>{const o=[];if(BRKEYS.length<60)o.push('酒譜只有'+BRKEYS.length+'款');
          for(const k of BRKEYS){const r=BXR[k],it=ITEMS[k];if(!r||!it){o.push(k+':缺 BXR/ITEMS');continue}
            if(!BXJP[k])o.push(k+':缺日文點酒短句');if(!BXG[r.g]||!BXTP[r.t]||(r.ice&&!BXI[r.ice]))o.push(k+':杯子／冰／溫度不存在');
            const ml=r.st.filter(x=>x[0]==='m'||x[0]==='top'||x[0]==='dash');if(!ml.length)o.push(k+':沒有任何材料');
            for(const x of ml){if(!BXL[x[1]])o.push(k+':材料不存在 '+x[1]);else if(!BXA[x[1]]&&x[0]!=='dash')o.push(k+':材料沒有圖 '+x[1])}
            for(const g of r.opt)if(!BXGAR[g])o.push(k+':配料不存在 '+g);
            for(const cd of r.cond){if(cd.startsWith('g:')){if(!BXGAR[cd.slice(2)]||!BXCZ[cd]||!BXC[cd])o.push(k+':客人條件沒有對應 '+cd)}
              else if(!BXC[cd])o.push(k+':未知客人條件 '+cd);
              if(cd==='sour'&&!bxAcid(k))o.push(k+':條件「酸一點」但酒譜沒有酸味材料');if(cd==='sweet'&&!bxSweet(k))o.push(k+':條件「甜一點」但酒譜沒有甜味材料');
              if(cd==='fizz'&&!r.st.some(x=>x[0]==='top'&&BXFIZZ.includes(x[1])))o.push(k+':條件「氣泡」但酒譜沒有氣泡飲');
              if((cd==='strong'||cd==='light')&&!bxFirst(k))o.push(k+':條件濃淡但沒有基酒')}
            if(!BXL[bxFirst(k)||'x'])o.push(k+':第一個量酒材料不存在');
            let h='';try{h=brIcon(k)||''}catch(e){h=''}if(h.length<200)o.push(k+':畫不出圖示');
            if(!bxStepsText(k).trim())o.push(k+':步驟文字是空的');
            if(it.shop!=='bar'||!it.buy)o.push(k+':ITEMS 欄位不對')}
          const dup=BRKEYS.filter((k,i)=>BRKEYS.indexOf(k)!==i);if(dup.length)o.push('酒款重複 '+dup);
          return o}""")
        if rc:
            raise AssertionError('月影酒吧：酒譜資料有問題：%s' % rc)
        # 2026/11/23 玩家回報：酒吧單價太低賺不到錢 → 每款酒售價至少 1 萬，而且比材料費高很多
        low = c.page.evaluate("BRKEYS.filter(k=>ITEMS[k].price<10000||ITEMS[k].price<ITEMS[k].cost*15).map(k=>k+':'+ITEMS[k].price)")
        if low:
            raise AssertionError('月影酒吧：這些酒的售價太低（要 >=10000 且 >=材料費 15 倍）：%s' % low)
        # 2026/11/23 玩家回報：客人聊的內容重複、答案猜得到 → 每位客人至少 4 段話題，每段 2~3 個回應、剛好有一個最佳回應，
        # 而且「安靜地喝」不能在所有話題都是最佳／最差（不然又猜得到）
        sc = c.page.evaluate("""()=>{const o=[];for(const w of Object.keys(BXCH)){const L=bxScenes(w);if(L.length<3)o.push(w+':話題只有'+L.length+'段');
          let q2=0,q0=0;for(const s of L){const b=s.o.filter(x=>x[1]===2).length;if(b!==1)o.push(w+':「'+s.l.slice(0,10)+'」最佳回應有'+b+'個');if(s.o.length<2||s.o.length>3)o.push(w+':選項數'+s.o.length);
            const q=s.o.find(x=>x[0]===BXQ);if(q){if(q[1]===2)q2++;if(q[1]===0)q0++}}
          if(L.length>=4&&(q2===L.length||q0===L.length))o.push(w+':安靜的分數每段都一樣，還是猜得到')}
          const seen=new Set(),w='misaki';for(let i=0;i<bxScenes(w).length;i++)seen.add(bxPickScene(w,false).hid);if(seen.size!==bxScenes(w).length)o.push('同一輪話題有重複');
          if(bxPickScene('ren',true).hid!=='0')o.push('教學的聊天要固定第一段');return o}""")
        if sc:
            raise AssertionError('月影酒吧：客人聊天資料有問題：%s' % sc)
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        if c.page.evaluate("CUR") != 'bar':
            raise AssertionError('月影酒吧：作者繼續營業後沒有進到酒吧（CUR=%s）' % c.page.evaluate("CUR"))
        c.click('[data-act=start]', wait=900)
        c.expect_clean('月影酒吧開店')
        if not c.has('#barx'):
            raise AssertionError('月影酒吧：開店後沒有出現調酒畫面\n%s' % c.diag())
        q = c.page.evaluate("BX.q.map(o=>o.k)")
        if q != ['brhigh', 'bratsu', 'brgimlet']:
            raise AssertionError('月影酒吧：第一天教學的客人不對：%s' % q)
        # 酒譜要有搭配提示（還沒發現的隱藏配方往哪一類材料試）
        hint = c.page.evaluate("bxHints('brhigh')")
        if '隱藏配方' not in hint or '甜味' not in hint:
            raise AssertionError('月影酒吧：酒譜沒有搭配提示（%s）' % hint)
        c.page.wait_for_timeout(300)
        if not c.has('#tut .vn img.vn-por') or '月影酒吧' not in c.page.evaluate("document.querySelector('#tut .vn').innerText"):
            raise AssertionError('月影酒吧：第一天教學一開始沒有出現小夜的對話框\n%s' % c.diag())
        bx_shot(c, 'vn-arr0')
        # 觸控目標：844x390 橫向手機實際大小至少 44px
        small = c.page.evaluate("[...document.querySelectorAll('#barx button')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height<43.5).length")
        if small:
            which = c.page.evaluate("[...document.querySelectorAll('#barx button')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<43.5}).map(e=>(e.dataset.bx||e.className)+':'+e.getBoundingClientRect().height.toFixed(1)).join(', ')")
            raise AssertionError('月影酒吧：有 %d 顆按鈕在手機上不到 44px 高（%s）' % (small, which))
        bx_vn(c)
        # 右邊卡片、說明框可以收起和展開（真實點擊），收起狀態記住
        c.click('[data-bx=fold][data-v=card]', wait=300)
        if not c.page.evaluate("document.querySelector('#barx .bxc-card').classList.contains('fold')&&!document.querySelector('#barx .bxc-st').offsetParent"):
            raise AssertionError('月影酒吧：按了收起，卡片沒有收起來')
        c.click('[data-bx=fold][data-v=card]', wait=300)
        if not c.page.evaluate("!!document.querySelector('#barx .bxc-st').offsetParent"):
            raise AssertionError('月影酒吧：卡片收起後展不開')
        c.click('[data-bx=book]', wait=400)
        if '酒譜' not in c.page.evaluate("(document.querySelector('.modal')||{innerText:''}).innerText"):
            raise AssertionError('月影酒吧：酒譜打不開')
        c.click('.modal [data-act=closem]', wait=400)
        if c.has('.modal') or not c.has('[data-bx=start]'):
            raise AssertionError('月影酒吧：關掉酒譜後回不到調酒畫面\n%s' % c.diag())
        bx_shot(c, 'arrive')
        sv = c.page.evaluate("""(()=>{const li=document.querySelectorAll('#barx .bxc-card .bxc-st li'),cd=document.querySelector('#barx .bxc-card').getBoundingClientRect(),h=document.querySelector('#barx [data-lyk=hand0]').getBoundingClientRect();
          return {n:li.length,want:bxStages({k:bxOrder().k,c:['none']}).length,old:document.querySelectorAll('#barx .bxc-left .bx-steps').length,over:cd.bottom>h.top+2}})()""")
        if sv['n'] != sv['want'] or sv['old'] or sv['over']:
            raise AssertionError('月影酒吧：右邊卡片的步驟清單不對或蓋到手邊酒瓶 %s' % sv)
        ly = c.page.evaluate("""(()=>{const bg=document.querySelector('#barx .bxs-bg'),r=bg.getBoundingClientRect();
          const a=lyPick(bg,r.left+5,r.top+5),say=document.querySelector('#barx [data-lyk=say]'),h=document.querySelector('#barx [data-lyk=hand0]');
          return {bg:a===null,say:lyPick(say)===say&&lyQ(say).q,hand:lyPick(h)===h&&lyQ(h).q,up:lyUp(say)&&lyUp(say).dataset.lyk||''}})()""")
        if not ly['bg'] or ly['say'] != 'div[data-lyk="say"]' or ly['hand'] != 'div[data-lyk="hand0"]' or ly['up'] != 'left':
            raise AssertionError('月影酒吧：排版工具選取不對（背景圖要選不到、文字框和手邊酒瓶要各自能選）%s' % ly)
        hid = c.page.evaluate("['bg','custLayer','counter','stations'].map(id=>getComputedStyle($(id)).display).join(',')")
        if hid != 'none,none,none,none':
            raise AssertionError('月影酒吧：營業時底下的舊舞台沒有藏起來（%s），會跟著重畫、變卡' % hid)
        c.click('[data-bx=turn]', wait=500)
        bx_vn(c)
        small = c.page.evaluate("[...document.querySelectorAll('#barx button')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&(r.height<43.5||r.width<43.5)).length")
        n_bot = c.page.evaluate("document.querySelectorAll('#barx [data-bx=take]').length")
        if small or n_bot != 27:
            raise AssertionError('月影酒吧：酒櫃有 %d 顆按鈕不到 44px，酒瓶 %d 瓶（應該 27）\n%s' % (small, n_bot, c.diag()))
        c.click('[data-bx=take][data-v=vodka]', wait=400)
        if 'vodka' in c.page.evaluate("BX.hand"):
            raise AssertionError('月影酒吧：還沒買的伏特加居然拿得到')
        c.click('[data-bx=turn]', wait=500)
        for i in range(3):
            if i == 0:
                bx_vn(c)
                c.click('[data-bx=start]', wait=400)
                bx_vn(c)
                if c.page.evaluate("BX.stage") != 'make' or not c.has('#barx .bxc-box'):
                    raise AssertionError('月影酒吧：開始調酒後沒有說明框\n%s' % c.diag())
                c.click('[data-bx=fold][data-v=ins]', wait=300)
                if not c.page.evaluate("document.querySelector('#barx .bxc-box').classList.contains('fold')&&!document.querySelector('#barx .bxc-ins').offsetParent&&JSON.parse(localStorage.getItem('izakaya-bxfold')).ins"):
                    raise AssertionError('月影酒吧：說明框收不起來或沒記住')
                c.click('[data-bx=fold][data-v=ins]', wait=300)
                if not c.page.evaluate("!!document.querySelector('#barx .bxc-ins').offsetParent"):
                    raise AssertionError('月影酒吧：說明框收起後展不開')
            if not bx_make(c, started=(i == 0)):
                sc = c.page.evaluate("BX.d.comps.map(x=>x.key+':'+x.q.toFixed(2)).join(' ')+' | '+BX.d.pref.map(x=>x.key+':'+x.q).join(' ')")
                raise AssertionError('月影酒吧：照做的第 %d 杯沒過關（%s）\n%s' % (i + 1, sc, c.diag()))
            if i == 2:
                # 時間要會走（不再卡在 16:00），而且不能還沒到 00:20 就打烊
                if not c.page.evaluate("R.t>0&&hourNow()>16"):
                    raise AssertionError('月影酒吧：營業時間沒有在走（R.t=%s）' % c.page.evaluate("R.t"))
                # 時間跟居酒屋一樣快：酒吧每秒走的量要等於 1（BXTS=1）
                if c.page.evaluate("BXTS") != 1:
                    raise AssertionError('月影酒吧：時間速度不是跟居酒屋一樣（BXTS=%s）' % c.page.evaluate("BXTS"))
                c.page.evaluate("BX.q.splice(BX.i+1,BX.q.length,{k:'brhigh',c:['none'],who:'misaki'})")
            if i == 1:
                # 教學三杯就算時間過了 00:20 也要讓教學做完（第三杯不能被打烊切掉）
                c.page.evaluate("R.t=DAYLEN*.99")
                c.page.wait_for_timeout(300)
            bx_finish_cust(c)
            if i == 1:
                if not c.has('#barx') or c.page.evaluate("BX.i") != 2:
                    raise AssertionError('月影酒吧：時間到了，教學第三杯被打烊切掉\n%s' % c.diag())
                c.page.evaluate("R.t=DAYLEN*.3;R.lastCall=false")
        # 客人不限 3 位：教學三杯後還在營業，第 4 位客人進來
        if not c.has('#barx') or c.page.evaluate("BX.i") != 3 or c.page.evaluate("R.settled"):
            raise AssertionError('月影酒吧：教學三杯做完就打烊了，客人應該不限人數\n%s' % c.diag())
        if '第 4 位客人' not in c.page.evaluate("document.querySelector('#barx').innerText"):
            raise AssertionError('月影酒吧：畫面上沒有顯示第 4 位客人')
        # 有日文的客人對話框可以收起／展開（真實點擊）
        c.click('[data-bx=fold][data-v=say]', wait=300)
        if not c.page.evaluate("(()=>{const e=document.querySelector('#barx .bxc-say');return e.classList.contains('fold')&&e.querySelector('b').offsetParent===null})()"):
            raise AssertionError('月影酒吧：日文對話框按了收起沒有收起來')
        c.click('[data-bx=fold][data-v=say]', wait=300)
        if c.page.evaluate("document.querySelector('#barx .bxc-say').classList.contains('fold')"):
            raise AssertionError('月影酒吧：日文對話框收起後按不回來')
        # 客人沒有耐心限制：時間走過去也不會走掉
        c.page.wait_for_timeout(1500)
        if c.page.evaluate("BX.stage") != 'arrive' or c.page.evaluate("BX.i") != 3:
            raise AssertionError('月影酒吧：客人等一下就走了（應該沒有耐心限制）')
        # 時間快轉到最後點餐之後：手上這位送走就打烊
        c.page.evaluate("R.t=DAYLEN*.99")
        c.page.wait_for_timeout(400)
        if not c.page.evaluate("R.lastCall") or c.page.evaluate("clockStr()") not in ('00:20', '00:25', '00:30'):
            raise AssertionError('月影酒吧：過了 00:20 沒有最後點餐（%s）' % c.page.evaluate("clockStr()"))
        if not bx_make(c):
            raise AssertionError('月影酒吧：第 4 位的嗨棒照做沒過關\n%s' % c.diag())
        bx_vn(c)
        c.click('[data-bx=totalk]', wait=300)
        bx_vn(c)
        # 2026/11/23：第 4 位（非教學）的聊天是隨機話題；故意選一個「不是最好」的回應，確認畫面照樣走得下去、小費規則對
        wr = c.page.evaluate("(()=>{const o=BX.sc.o;let i=o.findIndex(x=>x[1]===0);if(i<0)i=o.findIndex(x=>x[1]===1);return i})()")
        if wr < 0 or not c.has('[data-bx=say][data-v="%s"]' % wr):
            raise AssertionError('月影酒吧：聊天選項畫面缺少非最佳回應的按鈕\n%s' % c.diag())
        n_opt = c.page.evaluate("document.querySelectorAll('#barx [data-bx=say]').length")
        if n_opt != c.page.evaluate("BX.sc.o.length") or n_opt < 2:
            raise AssertionError('月影酒吧：聊天選項按鈕數量不對（%s）' % n_opt)
        c.click('[data-bx=say][data-v="%s"]' % wr, wait=300)
        if not c.has('[data-bx=nextc]'):
            raise AssertionError('月影酒吧：選了非最佳回應後沒有「下一位／打烊」按鈕\n%s' % c.diag())
        if '打烊' not in c.page.evaluate("(document.querySelector('[data-bx=nextc]')||{innerText:''}).innerText"):
            raise AssertionError('月影酒吧：最後點餐後的最後一位，按鈕應該是「打烊」')
        bx_vn(c)
        c.click('[data-bx=nextc]', wait=700)
        c.page.wait_for_timeout(900)
        c.expect_clean('月影酒吧教學三杯＋第四位')
        if VN_CLICKS[0] < 12:
            raise AssertionError('月影酒吧：教學三杯只點了 %d 下小夜的對話框，教學台詞好像沒出來' % VN_CLICKS[0])
        if c.has('#tut .vn'):
            raise AssertionError('月影酒吧：打烊後小夜的對話框還留在畫面上')
        if c.has('#barx') or not c.page.evaluate("R&&R.settled"):
            raise AssertionError('月影酒吧：最後一位客人送走後沒有打烊結算\n%s' % c.diag())
        st = c.page.evaluate("({tut:ST.bar.tut,xp:ST.bar.xp,served:R.served,earned:R.earned,zz:!!ST.zz_future_field,old:ST.menu.brmojito===undefined})")
        if st['tut'] != 1 or st['served'] != 4 or st['earned'] <= 0 or not st['zz']:
            raise AssertionError('月影酒吧：打烊後的紀錄不對 %s' % st)
        # 第二天：開店前先到商店（真實點擊）買伏特加和薄荷葉，酒譜要自動解鎖
        c.click('.modal [data-act=next]', wait=900)
        c.dismiss_modals(1)
        c.click('.modal [data-act=barhome]', wait=600)
        c.click('.modal [data-act=brtab][data-id=bot]', wait=400)
        bx_shot(c, 'shop-bot')
        coins = c.page.evaluate("ST.coins")
        c.click('.modal [data-act=brbot][data-id=vodka]', wait=500)
        r = c.page.evaluate("({v:!!ST.bar.bot.vodka,m:!!ST.menu.brmoscow,c:ST.coins})")
        if not r['v'] or not r['m'] or coins - r['c'] != 80000:
            raise AssertionError('月影酒吧：買伏特加後狀態不對 %s（買前 %s）' % (r, coins))
        c.click('.modal [data-act=brtab][data-id=gar]', wait=400)
        c.click('.modal [data-act=brgar][data-id=mint]', wait=500)
        if not c.page.evaluate("!!ST.bar.gar.mint"):
            raise AssertionError('月影酒吧：買薄荷葉沒有記到存檔')
        c.click('.modal [data-act=brtab][data-id=rec]', wait=400)
        txt = c.page.evaluate("document.querySelector('.modal').innerText")
        if '莫斯科騾子' not in txt or '還缺' not in txt:
            raise AssertionError('月影酒吧：酒單分頁沒有顯示解鎖狀態')
        bx_shot(c, 'shop-rec')
        c.click('.modal [data-act=back], .modal [data-act=closem]', wait=600)
        c.dismiss_modals(1)
        c.click('[data-act=start]', wait=900)
        if c.page.evaluate("BX.q.length") != 1 or c.page.evaluate("BX.tut") or c.page.evaluate("clockStr()") != '16:00':
            raise AssertionError('月影酒吧：第二天開店狀態不對（客人 %s、時間 %s）' % (c.page.evaluate("BX.q.length"), c.page.evaluate("clockStr()")))
        if bx_make(c, wrong=True):
            raise AssertionError('月影酒吧：故意選錯杯、量錯酒居然過關')
        if not c.has('[data-bx=retry]'):
            raise AssertionError('月影酒吧：第一次沒過關沒有「重做一杯」\n%s' % c.diag())
        # 評分面板要一次看完：不能出現捲軸，「重做一杯」「抱歉，就這樣」要整顆在面板裡（2026/11/18 使用者說還要上下滑）
        pn = c.page.evaluate("(()=>{const p=document.querySelector('#barx .bxc-panel'),r=p.getBoundingClientRect();return {over:p.scrollHeight-p.clientHeight,bad:[...p.querySelectorAll('button')].filter(b=>{const q=b.getBoundingClientRect();return q.top<r.top-1||q.bottom>r.bottom+1}).length}})()")
        if pn['over'] > 1 or pn['bad']:
            raise AssertionError('月影酒吧：評分面板要上下滑才看得到按鈕（多出 %spx、%s 顆按鈕在面板外）' % (pn['over'], pn['bad']))
        c.click('[data-bx=retry]', wait=300)
        if not bx_make(c, started=True):
            raise AssertionError('月影酒吧：重做照做還是沒過關\n%s' % c.diag())
        # 接下來兩位指定曼哈頓（三瓶酒、抖苦精、馬丁尼杯）和瑪格麗特（鹽口在配料 B 頁）；酒和配料用存檔補上
        c.page.evaluate("Object.assign(ST.bar.bot,{vermr:1,bitters:1,tequila:1,triple:1});Object.assign(ST.bar.gar,{cherry:1,salt:1});bxMig(ST);"
                        "BX.q.splice(BX.i+1,BX.q.length,{k:'brmanhattan',c:['g:cherry'],who:'kuroda'},{k:'brmarg',c:['g:salt'],who:'emily'},{k:'brhigh',c:['none'],who:'ren'},{k:'brhigh',c:['none'],who:'misaki'})")
        bx_finish_cust(c)
        for k in ('brmanhattan', 'brmarg'):
            if c.page.evaluate("bxOrder().k") != k:
                raise AssertionError('月影酒吧：客人順序不對（%s）' % c.page.evaluate("bxOrder().k"))
            if not bx_make(c):
                sc = c.page.evaluate("BX.d.comps.map(x=>x.key+':'+x.q.toFixed(2)).join(' ')+' | '+BX.d.pref.map(x=>x.key+':'+x.q).join(' ')")
                raise AssertionError('月影酒吧：照做 %s 沒過關（%s）\n%s' % (k, sc, c.diag()))
            if k == 'brmarg':
                h = c.page.evaluate("BX.hand")
                if len(h) != 3 or 'whisky' in h or 'tequila' not in h:
                    raise AssertionError('月影酒吧：手邊滿三瓶時沒有把最早拿的放回去（%s）' % h)
            bx_shot(c, 'res-' + k)
            c.page.evaluate("R.t=DAYLEN*.3;R.lastCall=false")
            bx_finish_cust(c)
        # 自由加料（2026/11/18）：亂加兩種 → 客人生氣走掉、不付錢、不能重做
        lost0, earn0 = c.page.evaluate("R.lost"), c.page.evaluate("R.earned")
        if bx_make(c, adds=[('tomato', 10), ('grenadine', 10), ('vodka', 10)]):
            raise AssertionError('月影酒吧：嗨棒亂加番茄汁、紅石榴糖漿、伏特加，客人居然滿意')
        if c.has('[data-bx=retry]') or not c.has('[data-bx=leave]') or c.page.evaluate("R.lost") != lost0 + 1 or c.page.evaluate("R.earned") != earn0 or c.page.evaluate("BX.mood") != 'angry':
            raise AssertionError('月影酒吧：亂加料後客人應該生氣走掉、不付錢、不能重做\n%s' % c.diag())
        bx_shot(c, 'free-angry')
        bx_vn(c)
        c.click('[data-bx=leave]', wait=700)
        # 隱藏配方：嗨棒加一點蜂蜜 → 驚喜、付錢＋小費、記進酒譜
        if bx_make(c, adds=[('honey', 5)]) is not True:
            raise AssertionError('月影酒吧：嗨棒加蜂蜜（隱藏配方）客人沒有驚喜\n%s' % c.diag())
        if not c.page.evaluate("ST.bar.disc['brhigh:honey']===1") or '隱藏配方' not in c.page.evaluate("document.querySelector('#barx .bxc-panel').innerText") or c.page.evaluate("R.earned") <= earn0:
            raise AssertionError('月影酒吧：發現隱藏配方後沒有記到存檔／沒顯示／沒付錢\n%s' % c.diag())
        bx_shot(c, 'free-surprise')
        # 換基酒的隱藏配方：嗨棒把調和威士忌換成白蘭地
        c.page.evaluate("ST.bar.bot.brandy=1;BX.q.splice(BX.i+1,BX.q.length,{k:'brhigh',c:['none'],who:'ryuji'})")
        c.page.evaluate("R.t=DAYLEN*.3;R.lastCall=false")
        bx_finish_cust(c)
        if bx_make(c, swap=('whisky', 'brandy')) is not True:
            raise AssertionError('月影酒吧：嗨棒換成白蘭地（隱藏配方）客人沒有驚喜\n%s' % c.diag())
        if not c.page.evaluate("ST.bar.disc['brhigh:whisky>brandy']===1"):
            raise AssertionError('月影酒吧：換基酒的隱藏配方沒有記到存檔（%s）' % c.page.evaluate("JSON.stringify(ST.bar.disc)"))
        c.page.evaluate("R.t=DAYLEN*.99")
        c.page.wait_for_timeout(300)
        bx_finish_cust(c)
        c.page.wait_for_timeout(900)
        c.expect_clean('月影酒吧第二天')
        if c.has('#barx') or not c.page.evaluate("R&&R.settled"):
            raise AssertionError('月影酒吧：第二天最後一位送走後沒有打烊\n%s' % c.diag())
        # 第三天：開店後暫停回主頁，調酒畫面要收掉
        c.click('.modal [data-act=next]', wait=900)
        c.dismiss_modals(1)
        c.click('[data-act=start]', wait=900)
        c.click('[data-act=pause]', wait=500)
        c.click('.modal [data-act=home]', wait=1000)
        if c.has('#barx'):
            raise AssertionError('月影酒吧：暫停回主頁後調酒畫面沒有收掉')
        if c.page.evaluate("$('game').classList.contains('barmode')||getComputedStyle($('stations')).display==='none'"):
            raise AssertionError('月影酒吧：離開酒吧後底下的舞台還被藏著（barmode 沒拿掉）')
        c.expect_clean('月影酒吧第三天')
    finally:
        c.close()




def sc_pausewalk(b, base):
    """回歸測試：客人還在走進來時按暫停 → 滑動要定住、不能在暫停中滑到定點後原地踏步；繼續營業後要接著走完。"""
    c = Ctx(b, base).open()
    try:
        to_day(c, run_ms=800)
        try:
            c.page.wait_for_function("R && R.seats.some(x=>x&&x.st==='in'&&x.t<x.walkT-0.4)", timeout=20000)
        except Exception:
            raise AssertionError('等不到走進來的客人（還在走路中）' + c.diag('沒有客人在走路'))
        c.click('[data-act=pause]', wait=0)
        res = c.page.evaluate("""async()=>{
            const x=R.seats.find(y=>y&&y.st==='in'&&y.t<y.walkT-0.4);
            if(!x)return {err:'暫停前客人已經走到定點'};
            window.__pzX=x;
            const raf=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            await raf();
            const t0=getComputedStyle(x.el).transform;
            await new Promise(r=>setTimeout(r,1500));
            const t1=getComputedStyle(x.el).transform;
            const sp=x.el.querySelector('.spr')||x.el.querySelector('.fig');
            return {body:document.body.classList.contains('cust-pz'),same:t0===t1,
                    aps:sp?getComputedStyle(sp).animationPlayState:'paused',st:x.st,t0,t1};
        }""")
        c.expect_clean('暫停時客人走路中')
        if res.get('err'):
            raise AssertionError(res['err'])
        if not res['body']:
            raise AssertionError('暫停時沒有套上 cust-pz（客人走路的同步沒有啟動）')
        if not res['same']:
            raise AssertionError('暫停中客人還在滑動（%s → %s），會滑到定點後原地踏步' % (res['t0'], res['t1']))
        if res['aps'] != 'paused':
            raise AssertionError('暫停中客人還在原地踏步（animation-play-state=%s）' % res['aps'])
        c.click('.modal [data-act=resume]', wait=0)
        try:
            c.page.wait_for_function("!document.body.classList.contains('cust-pz') && window.__pzX && window.__pzX.st!=='in'", timeout=6000)
        except Exception:
            raise AssertionError('繼續營業後客人沒有走到定點' + c.diag('繼續營業後客人卡在走路中'))
        c.expect_clean('繼續營業後客人走到定點')
        day_to_home(c)
    finally:
        c.close()


def sc_breath(b, base):
    """2026/12/12 客人等餐要有呼吸：有在起伏、每位錯開、急了變快、暫停會停、泡泡不跟著動。"""
    c = Ctx(b, base).open()
    try:
        to_day(c, run_ms=800)
        c.page.wait_for_function("R&&R.seats.some(x=>x&&x.st==='wait'&&!x.el.classList.contains('walk'))", timeout=30000)
        js = """async()=>{const x=R.seats.find(y=>y&&y.st==='wait'&&!y.el.classList.contains('walk'));const s=x.el.querySelector('.spr')||x.el.querySelector('.fig'),bb=x.el.querySelector('.bubble');
          await new Promise(r=>setTimeout(r,900));
          const v=[],by=[];for(let i=0;i<8;i++){v.push(getComputedStyle(s).scale);by.push(Math.round(bb.getBoundingClientRect().top));await new Promise(r=>setTimeout(r,230))}
          const d=()=>getComputedStyle(s).animationDuration,m=x.el.dataset.m,a=d();x.el.dataset.m='worry';const w=d();x.el.dataset.m=m;
          return {v:[...new Set(v)].length,by:[...new Set(by)].length,a,w,delay:x.el.style.getPropertyValue('--bd')}}"""
        r = c.page.evaluate(js)
        if r['v'] < 3 or r['by'] != 1 or r['a'] != '3s' or r['w'] != '2s' or not r['delay']:
            raise AssertionError('客人呼吸不對：%s' % r)
        c.page.screenshot(path='/tmp/breath-iz.png')
        c.click('[data-act=pause]', wait=300)
        p = c.page.evaluate("[...document.querySelectorAll('.cust .spr,.cust .fig')].map(e=>getComputedStyle(e).animationPlayState)")
        if not p or any(x != 'paused' for x in p):
            raise AssertionError('暫停時客人還在呼吸：%s' % p)
        c.click('.modal [data-act=resume]', wait=300)
        c.expect_clean('客人呼吸')
        day_to_home(c)
    finally:
        c.close()


def sc_iframeclip(b, base):
    """內嵌在入口網站（iframe）：iframe 比外層看得到的範圍高時，舞台不能被切掉（2026/11/16 PlayStalls iPad 玩家：下面料理點不到）；
    外層恢復高度後舞台要長回來。外層裁切用 overflow:hidden 的容器模擬。"""
    ua = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) '
          'Version/18.0 Safari/605.1.15')
    for vis, ih, ipad in ((450, 700, True), (400, 640, True), (380, 800, False), (450, 700, False)):  # ipad=True：iPadOS 用桌面版 UA，靠 platform+觸控點數判斷
        ctx = b.new_context(viewport={'width': 820, 'height': 1180}, has_touch=True, user_agent=ua, locale='zh-TW')
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        ctx.add_init_script("if(!localStorage.getItem('__s')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__s','1')}"
                            % (SAVE_KEY, json.dumps(json.dumps(SEED_SAVE)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
        if ipad:
            ctx.add_init_script("Object.defineProperty(navigator,'platform',{get:()=>'MacIntel'});Object.defineProperty(navigator,'maxTouchPoints',{get:()=>5})")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('**/wrap.html', lambda r: r.fulfill(
            body='<body style="margin:0"><div id=c style="height:%dpx;overflow:hidden;width:620px"><iframe src="%s/index.html" '
                 'style="width:620px;height:%dpx;border:0"></iframe></div></body>' % (vis, base, ih), content_type='text/html'))
        try:
            pg.goto(base + '/wrap.html')
            pg.wait_for_timeout(3000)
            f = pg.frames[1]
            jc = lambda sel: f.evaluate('s=>document.querySelector(s).click()', sel)
            for _ in range(3):
                if f.locator('.modal').count():
                    pg.mouse.click(616, 4)
                    pg.wait_for_timeout(300)
            jc('[data-act=cont]'); pg.wait_for_timeout(900)
            if f.locator('[data-act=start]').count() == 0 and f.locator('.modal [data-act=back]').count():
                jc('.modal [data-act=back]'); pg.wait_for_timeout(600)
            jc('[data-act=start]'); pg.wait_for_timeout(2500)
            for _ in range(3):
                if f.locator('[data-act=iostipok]').count():
                    jc('[data-act=iostipok]'); pg.wait_for_timeout(400)
            pg.wait_for_timeout(2500)
            bot = lambda: f.evaluate("document.getElementById('box').getBoundingClientRect().bottom")
            b1 = bot()
            if b1 > vis + 1:
                raise AssertionError('iframe 高 %d、外層只看得到 %d：舞台底部 %.0f，被切掉了（下面的料理點不到）' % (ih, vis, b1))
            pg.evaluate("document.getElementById('c').style.height='%dpx'" % ih)
            pg.wait_for_timeout(2600)
            b2 = bot()
            if b2 < b1 + 20:
                raise AssertionError('外層恢復到 %d 後舞台沒有長回來（%.0f → %.0f）' % (ih, b1, b2))
            if errs:
                raise AssertionError('JS 錯誤：%s' % errs[:3])
        finally:
            ctx.close()


def find_chrome():
    for p in (os.environ.get('CHROME'), shutil.which('google-chrome'), shutil.which('chromium'),
              shutil.which('chromium-browser'), '/usr/bin/google-chrome'):
        if p and os.path.exists(p):
            return p
    return None


def sc_gun(b, base):
    """回歸測試：拿起槍（瞄準）後，要能用大的「點這裡放回」按鈕放回去；槍架本身很小，不能只靠它。"""
    c = Ctx(b, base).open()
    try:
        to_day(c, run_ms=600)
        c.page.evaluate("()=>{ST.weapon=1;save();buildStations();renderStations();renderHUD()}")
        c.page.evaluate("()=>{robIn()}")
        c.page.wait_for_timeout(1000)

        def tap(sel):
            bb = c.page.locator(sel).first.bounding_box()
            c.page.mouse.click(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
            c.page.wait_for_timeout(400)

        tap('#st-gunT')
        if not c.page.evaluate('R.aim'):
            raise AssertionError('點槍架拿不起槍' + c.diag('槍架點了沒反應'))
        bb = c.page.locator('#hand.putback').first.bounding_box()
        if bb['height'] < 44 or bb['width'] < 44:
            raise AssertionError('放回按鈕太小：%.0fx%.0f' % (bb['width'], bb['height']))
        tap('#hand.putback')
        if c.page.evaluate('R.aim'):
            raise AssertionError('按「點這裡放回」沒有放回槍' + c.diag('瞄準中'))
        if 'aim' in c.page.evaluate("document.getElementById('game').className"):
            raise AssertionError('放回後畫面還留著瞄準狀態')
        c.expect_clean('放回槍')
    finally:
        c.close()


def vn_click_text(c):
    box = c.page.locator('#tut .vn-tx').bounding_box()
    c.page.mouse.click(box['x'] + box['width'] * 0.5, box['y'] + box['height'] * 0.5)
    c.page.wait_for_timeout(300)


def sc_tut(b, base):
    """新手教學（小夜的對話框）：居酒屋從「說明 → 新手教學」真實點擊進去、點完每一句回主頁；
    上一步、跳過教學按鈕；海風壽司教學與「📖 製作教學」也要能點完／跳過；立繪圖片要載得出來。"""
    for prof in ({}, {'viewport': {'width': 1280, 'height': 720}}):
        c = Ctx(b, base, profile=prof or None)
        c.open()
        try:
            c.dismiss_modals()
            c.page.evaluate("showHowto('tut')")
            c.page.wait_for_timeout(300)
            c.click('.modal [data-act=tut]', wait=900)
            if not c.has('#tut .vn img.vn-por') or not c.page.evaluate("TUT&&TUT.i===0"):
                raise AssertionError('新手教學：按了新手教學沒有出現小夜的對話框\n%s' % c.diag())
            if not c.page.evaluate("[...document.querySelectorAll('#tut .vn img')].every(i=>i.complete&&i.naturalWidth>0)"):
                raise AssertionError('新手教學：小夜的立繪圖片載不出來')
            n = c.page.evaluate("TUTS.length")
            vn_click_text(c)
            vn_click_text(c)
            c.click('#tut [data-tut=prev]', wait=300)
            if c.page.evaluate("TUT.i") != 1:
                raise AssertionError('新手教學：上一步沒有回到上一句（現在第 %s 句）' % c.page.evaluate("TUT.i"))
            # 每一句：對話框不能超出畫面、按鈕實際至少 44px 高
            for i in range(n + 3):
                if not c.page.evaluate("!!TUT"):
                    break
                bad = c.page.evaluate("""(()=>{const v=document.querySelector('#tut .vn'),r=[...v.querySelectorAll('.vn-box')].map(e=>e.getBoundingClientRect())[0];
                  const sm=[...v.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().height<43.5).length;
                  return (r.top<-1||r.bottom>innerHeight+1?'對話框超出畫面 ':'')+(sm?sm+' 顆按鈕不到 44px':'')})()""")
                if bad:
                    raise AssertionError('新手教學第 %d 句：%s' % (c.page.evaluate("TUT.i") + 1, bad))
                vn_click_text(c)
            if c.page.evaluate("!!TUT") or not c.page.evaluate("HOME"):
                raise AssertionError('新手教學：點完最後一句沒有回到主頁\n%s' % c.diag())
            c.expect_clean('居酒屋新手教學')
            # 海風壽司新手教學：點完；製作教學：按跳過
            c.page.evaluate("startSushiTut(false)")
            c.page.wait_for_timeout(900)
            for i in range(20):
                if not c.page.evaluate("!!TUT"):
                    break
                vn_click_text(c)
            if c.page.evaluate("!!TUT") or not c.page.evaluate("HOME"):
                raise AssertionError('海風壽司教學：點完沒有回到主頁\n%s' % c.diag())
            c.page.evaluate("startSushiLesson(false)")
            c.page.wait_for_timeout(900)
            vn_click_text(c)
            c.click('#tut [data-tut=skip]', wait=700)
            if c.page.evaluate("!!TUT") or c.has('#tut .vn'):
                raise AssertionError('海風壽司製作教學：按跳過教學沒有結束\n%s' % c.diag())
            c.expect_clean('海風壽司教學')
        finally:
            c.close()


def sc_retut(b, base):
    """開店前畫面「🎓 新手教學」重看按鈕（居酒屋／海風壽司／月影酒吧）：真實點擊進去、做完／點完回到開店畫面、存檔一個字都不能變；
    拉麵、鐵板、御好燒沒有這顆按鈕。"""
    def mk(extra):
        seed = dict(SEED_SAVE)
        seed.update(extra)
        c = Ctx(b, base, seed=False)
        c.ctx.add_init_script("if(!localStorage.getItem('__rtseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__rtseed','1')}"
                              % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(dict(SEED_REC, tut=True)))))
        c.open()
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        return c
    cases = [('居酒屋', {}), ('海風壽司', {'where': 'sushi', 'sushi': {'up': {}, 'seen': True, 'nv': 1, 'tut': True, 'tutAsk': True},
                                           'menu': {'tamagonigiri': 1, 'salmonnigiri': 1, 'tunanigiri': 1}}),
             ('月影酒吧', {'where': 'bar', 'bar': {'up': {}, 'tut': 1}, 'menu': {k: 1 for k in BAR_KEYS}})]
    for name, extra in cases:
        c = mk(extra)
        try:
            if not c.has('.modal [data-act=retut]'):
                raise AssertionError('%s：開店前畫面沒有「新手教學」按鈕\n%s' % (name, c.diag()))
            r = c.page.evaluate("document.querySelector('.modal [data-act=retut]').getBoundingClientRect().height")
            before = c.page.evaluate("localStorage.getItem('%s')" % SAVE_KEY)
            c.click('.modal [data-act=retut]', wait=1000)
            if not c.page.evaluate("!!DEMO"):
                raise AssertionError('%s：按了新手教學沒有進到示範\n%s' % (name, c.diag()))
            if name == '月影酒吧':
                if c.page.evaluate("BX.q.map(o=>o.k)") != ['brhigh', 'bratsu', 'brgimlet']:
                    raise AssertionError('月影酒吧：重看教學的客人不對')
                bx_vn(c)
                c.click('[data-bx=start]', wait=400)
                bx_vn(c)
                for i in range(3):
                    if not bx_make(c, started=(i == 0)):
                        raise AssertionError('月影酒吧：重看教學第 %d 杯沒過關\n%s' % (i + 1, c.diag()))
                    bx_finish_cust(c)
            else:
                for i in range(40):
                    if not c.page.evaluate("!!TUT"):
                        break
                    vn_click_text(c)
            c.page.wait_for_timeout(800)
            if c.page.evaluate("!!DEMO||!!TUT||BARDEMO") or not c.has('.modal [data-act=start]') or c.has('#barx'):
                raise AssertionError('%s：教學結束後沒有回到開店前畫面\n%s' % (name, c.diag()))
            after = c.page.evaluate("localStorage.getItem('%s')" % SAVE_KEY)
            if before != after:
                raise AssertionError('%s：重看教學動到了存檔' % name)
            c.expect_clean(name + '重看教學')
        finally:
            c.close()
    # 拉麵、鐵板、御好燒沒有教學，不能出現按鈕
    for where in ('rm', 'tep', 'oko'):
        c = Ctx(b, base)
        c.open()
        try:
            c.dismiss_modals()
            got = c.page.evaluate("(()=>{CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};ST=load();ST.%s=ST.%s||{up:{}};ST.where='%s';HOME=false;showDayIntro();return [CUR,!!document.querySelector('.modal [data-act=retut]')]})()" % (where, where, where))
            if got[0] != where:
                raise AssertionError('測試沒切到 %s 店（CUR=%s）' % (where, got[0]))
            if got[1]:
                raise AssertionError('%s 不該有新手教學按鈕' % where)
        finally:
            c.close()


def sc_barbuy(b, base):
    """月影酒吧解鎖（2026-11-18 開放給所有玩家）：一般玩家的選店對話框真實點擊 → 看得到酒吧 → 買下 ¥5,000,000 → 商店有「去月影酒吧營業」；公告也要在。"""
    c = Ctx(b, base)
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:'player@example.com',uid:'check-player',name:'Player',photo:''};CL.isStaff=false;showHome()")
        c.page.wait_for_timeout(300)
        c.click('[data-act=cont]', wait=900)
        if not c.has('.modal [data-act=barhome]'):
            raise AssertionError('月影酒吧：一般玩家的選店畫面看不到月影酒吧')
        c.click('.modal [data-act=barhome]', wait=600)
        if '測試中' in c.page.evaluate("document.querySelector('.modal').innerText"):
            raise AssertionError('月影酒吧：還顯示「測試中」鎖頭提示')
        coins = c.page.evaluate("load().coins")
        c.click('.modal [data-act=buybar]', wait=600)
        r = c.page.evaluate("(()=>{const o=load();return {bar:!!o.bar,spent:%d-o.coins}})()" % coins)
        if not r['bar'] or r['spent'] != 5000000:
            raise AssertionError('月影酒吧：一般玩家買酒吧後狀態不對 %s（應該花 ¥5,000,000）' % r)
        if not c.has('.modal [data-act=baropen]'):
            raise AssertionError('月影酒吧：買完後商店沒有「去月影酒吧營業」')
        if not c.page.evaluate("NOTICES[0].id==='2026-11-18-bar'&&!/。/.test(NOTICES[0].text)&&/不要緊張/.test(NOTICES[0].text)&&/考試/.test(NOTICES[0].text)"):
            raise AssertionError('月影酒吧：公告不在最前面或內容不對')
        c.expect_clean('一般玩家買月影酒吧')
    finally:
        c.close()


# ------------------------------------------------------------------ 大阪燒店（作者／管理員限定）：從麵糊開始自己加料
OK_KEYS = ['okosaka', 'okhiro', 'okmoji', 'okmoder']
OK_TILE = {'bat': 'okBat', 'cab': 'okCab', 'spr': 'okSpr', 'pork': 'okPork', 'nood': 'okNood', 'egg': 'okEgg',
           'mc': 'okMc', 'spat': 'okSpat', 'sauce': 'okSauce', 'mayo': 'okMayo', 'top': 'okTop'}


def ok_shot(c, name):
    try:
        c.page.screenshot(path='/tmp/check-oko-%s.png' % name)
    except Exception:
        pass


def ok_make(c, slot, k, shots=False):
    """真實點擊：一步一步拿食材 → 點鐵板，要煎的步驟等到可以做（金色）再點；刷醬點三下。"""
    steps = c.page.evaluate("OKR[%s]" % json.dumps(k))
    for n, st in enumerate(steps):
        ing = st[0]
        if c.page.evaluate("R.okHand") != ing:
            c.click('#st-%s' % OK_TILE[ing], wait=120)
            if c.page.evaluate("R.okHand") != ing:
                raise AssertionError('御好燒：點了 %s 沒有拿起來（手上：%s）' % (ing, c.page.evaluate("R.okHand")))
        if n > 0:
            for _ in range(80):
                if c.page.evaluate("(()=>{const g=R.tpn[%d];return !!g&&g.ct>=okCook(g)})()" % slot):
                    break
                c.page.wait_for_timeout(100)
        taps = 3 if ing == 'sauce' else 1
        for _ in range(taps):
            c.click('[data-tpn="%d"]' % slot, wait=120)
        g = c.page.evaluate("(()=>{const g=R.tpn[%d];return g?{n:g.n,fin:!!g.fin,bad:!!g.bad,kind:g.kind,br:g.br}:null})()" % slot)
        if not g or g['bad'] or g['n'] != n + 1:
            raise AssertionError('御好燒：做 %s 第 %d 步（%s）後狀態不對：%s\n%s' % (k, n + 1, st[1], g, c.diag()))
        if shots and n in (0, 2, 4):
            ok_shot(c, '%s-%d' % (k, n + 1))
    g = c.page.evaluate("(()=>{const g=R.tpn[%d];return {fin:!!g.fin,kind:g.kind,st:cookState(g.t,g.kind)}})()" % slot)
    if not g['fin'] or g['kind'] != k or g['st'] != 'done':
        raise AssertionError('御好燒：%s 全部步驟做完卻不是做好的狀態 %s' % (k, g))
    if not c.page.evaluate("!!R.tpn[%d].star" % slot):
        raise AssertionError('御好燒：%s 每一步都在金色時做，卻沒有變成職人之作' % k)


def sc_oko(b, base):
    seed = dict(SEED_SAVE)
    seed.update({'oko': {'up': {}}, 'where': 'oko', 'menu': {k: 1 for k in OK_KEYS}})
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__okseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('izakaya-oko-old','1');localStorage.setItem('__okseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        if c.page.evaluate("CUR") != 'oko':
            raise AssertionError('御好燒：作者繼續營業後沒有進到大阪燒店（CUR=%s）' % c.page.evaluate("CUR"))
        c.click('[data-act=start]', wait=1200)
        c.dismiss_modals()
        c.expect_clean('御好燒開店')
        # 食材盤 12 格都在、都在舞台裡、實際大小至少 44px
        tiles = list(OK_TILE.values()) + ['okBook']
        bad = c.page.evaluate("""(ts=>{const W=innerWidth,H=innerHeight;return ts.filter(t=>{const e=document.getElementById('st-'+t);if(!e||e.hidden)return true;const r=e.getBoundingClientRect();return r.width<44||r.height<44||r.right>W+1||r.bottom>H+1||r.left<-1})})(%s)""" % json.dumps(tiles))
        if bad:
            raise AssertionError('御好燒：食材盤這些格子不見、太小或超出畫面：%s\n%s' % (bad, c.diag()))
        ok_shot(c, 'open')
        # 沒拿東西點空鐵板：不能下料；拿豬五花點空鐵板：不能（要先倒麵糊）
        c.click('[data-tpn="0"]', wait=150)
        c.click('#st-okPork', wait=150)
        c.click('[data-tpn="0"]', wait=150)
        if c.page.evaluate("!!R.tpn[0]"):
            raise AssertionError('御好燒：沒倒麵糊就能直接放豬五花')
        # 順序錯的料加不進去
        c.click('#st-okBat', wait=150)
        c.click('[data-tpn="0"]', wait=150)
        c.click('#st-okPork', wait=150)
        c.click('[data-tpn="0"]', wait=150)
        if c.page.evaluate("R.tpn[0].n") != 1:
            raise AssertionError('御好燒：倒完麵糊直接放豬五花居然加得進去（大阪燒要先加高麗菜、拌勻）')
        # 點兩下空手 = 倒掉重來
        c.click('#st-okPork', wait=150)  # 放下手上的
        c.click('[data-tpn="0"]', wait=150)
        c.click('[data-tpn="0"]', wait=150)
        if c.page.evaluate("!!R.tpn[0]"):
            raise AssertionError('御好燒：空手連點兩下做到一半的餅沒有倒掉')
        c.expect_clean('御好燒順序檢查')
        # 四道菜各做一次（真實點擊），第一道留截圖
        ok_make(c, 0, 'okosaka', shots=True)
        ok_shot(c, 'osaka-done')
        # 職人之作直接送給點大阪燒的客人：多拿三成（真實點擊菜和客人）
        seat = c.page.evaluate("(()=>{const i=R.seats.findIndex(x=>x&&x.st==='wait');if(i<0)return -1;const q=R.seats[i];q.order=['okosaka'];q.filled=[false];q.taken=true;q.extra=null;return i})()")
        if seat >= 0:
            e0 = c.page.evaluate("R.earned")
            c.click('[data-tpn="0"]', wait=200)
            c.click('.cust[data-seat="%d"]' % seat, wait=500)
            got = c.page.evaluate("R.earned") - e0
            want = c.page.evaluate("Math.round(ITEMS.okosaka.price*.3/10)*10")
            if got < want:
                raise AssertionError('御好燒：職人之作送給客人，收入只多了 %s（至少要 %s）\n%s' % (got, want, c.diag()))
            c.expect_clean('御好燒送職人之作')
            ok_make(c, 0, 'okosaka')
        c.click('[data-tpn="0"]', wait=200)
        if c.page.evaluate("R.held&&R.held.key") != 'okosaka':
            raise AssertionError('御好燒：做好的大阪燒點不起來')
        c.click('#st-warmT [data-warm="0"]', wait=200)
        if c.page.evaluate("!!R.tpn[0]||!(R.warm[0]&&R.warm[0].key==='okosaka')"):
            raise AssertionError('御好燒：大阪燒放不上保溫台\n%s' % c.diag())
        ok_make(c, 1, 'okhiro', shots=True)
        ok_shot(c, 'hiro-done')
        ok_make(c, 2, 'okmoji', shots=True)
        ok_make(c, 0, 'okmoder', shots=True)
        ok_shot(c, 'all-done')
        c.expect_clean('御好燒四道菜')
        # 放太久會焦：倒麵糊、加高麗菜、拌勻、鋪肉後不翻面
        c.click('[data-tpn="1"]', wait=150)
        c.click('[data-tpn="2"]', wait=150)
        c.page.evaluate("R.held=null;R.tpn[1]=R.tpn[2]=null")
        for ing in ['bat', 'cab', 'spat', 'pork']:
            c.click('#st-%s' % OK_TILE[ing], wait=100)
            c.click('[data-tpn="1"]', wait=100)
        c.page.wait_for_timeout(int((3.5 + 7 + 1) * 1000))
        if not c.page.evaluate("!!(R.tpn[1]&&R.tpn[1].bad)"):
            raise AssertionError('御好燒：鋪肉後放著不翻面，過很久也沒焦')
        c.click('[data-tpn="1"]', wait=200)
        if c.page.evaluate("!!R.tpn[1]"):
            raise AssertionError('御好燒：焦掉的點了丟不掉')
        # 📖 做法：營業中打開會暫停，按繼續營業回來
        c.click('#st-okBook', wait=400)
        if not c.page.evaluate("R.paused") or '大阪燒' not in c.page.evaluate("(document.querySelector('.modal')||{innerText:''}).innerText"):
            raise AssertionError('御好燒：📖 做法打不開或沒暫停\n%s' % c.diag())
        ok_shot(c, 'book')
        c.click('.modal [data-act=resume]', wait=400)
        if c.page.evaluate("R.paused") or c.has('.modal'):
            raise AssertionError('御好燒：做法關掉後沒有繼續營業')
        c.expect_clean('御好燒做法')
        day_to_home(c)
    finally:
        c.close()


def sc_barext(b, base):
    """月影酒吧打烊後用延長營業券（2026/11/20 玩家回報：打烊時延長營業會卡住、沒有畫面）：要重新蓋回調酒畫面、有下一位客人，能再打烊再延長。"""
    seed = dict(SEED_SAVE)
    seed.update({'bar': {'up': {}, 'tut': 1}, 'where': 'bar', 'menu': {k: 1 for k in BAR_KEYS}})
    rec = dict(SEED_REC)
    rec['inv'] = {'ext': 3}
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__barseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__barseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(rec))))
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        c.click('[data-act=start]', wait=900)
        if not c.has('#barx'):
            raise AssertionError('月影酒吧延長：開店後沒有調酒畫面')
        for rnd in (1, 2):
            c.page.evaluate("(()=>{R.t=DAYLEN;R.lastCall=true;barFinish()})()")
            c.page.wait_for_timeout(1200)
            if not c.has('[data-act=extend]'):
                raise AssertionError('月影酒吧延長：第 %d 次打烊後沒有「延長營業券」按鈕\n%s' % (rnd, c.diag()))
            c.click('[data-act=extend]', wait=900)
            if not c.has('#barx') or not c.has('#barx [data-bx=start]'):
                raise AssertionError('月影酒吧延長：第 %d 次延長營業後沒有調酒畫面／客人（卡住）\n%s' % (rnd, c.diag()))
            if not c.page.evaluate("!!BX&&!!BX.q[BX.i]&&!R.over&&!R.settled&&$('game').classList.contains('barmode')"):
                raise AssertionError('月影酒吧延長：第 %d 次延長營業後狀態不對' % rnd)
            if not c.page.evaluate("document.querySelector('#barx').innerText.trim().length>0&&document.querySelector('#barx').getBoundingClientRect().height>100"):
                raise AssertionError('月影酒吧延長：延長營業後調酒畫面是空的')
            bx_shot(c, 'barext-%d' % rnd)
            c.page.wait_for_timeout(600)
        c.expect_clean('月影酒吧延長營業')
    finally:
        c.close()


def sc_barnew(b, base):
    """2026/11/23 新增的酒譜（玩家回報做一做只有那幾樣）：每一種做法（搖盪雞尾酒杯、高球加蘇打、威士忌杯大冰球、枡酒、加熱外的各步驟）
    各挑新酒真實點擊做一杯，要過關；酒櫃全買後酒單頁每一頁要打得開。"""
    seed = dict(SEED_SAVE)
    allb = ['whisky','smalt','ume','yuzushu','shochu','imo','awamori','sake','daiginjo','gin','vodka','rum','darkrum','tequila','brandy','vermr','vermd','nigori','triple','bitter','coffee','bitters','peach','lychee','matchal','sakural','shisol']
    seed.update({'bar': {'up': {}, 'tut': 1, 'bot': {l: 1 for l in allb}, 'gar': {g: 1 for g in ['yuzupeel','lime','lemon','orangepeel','sudachi','ume','shiso','mint','ginger','sakura','sansho','matsu','kuro','cherry','olive','cucumber','salt','gold']}},
                 'where': 'bar', 'menu': {k: 1 for k in BAR_KEYS}})
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__barseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__barseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        # 舊存檔（只有開店送的酒）升級後，新酒譜裡用得到的要自動解鎖
        starter = c.page.evaluate("(()=>{const SV={bar:{up:{},bot:{whisky:1,shochu:1,sake:1,gin:1},gar:{}},menu:{}};return BRKEYS.filter(k=>bxReady(SV,k)).length})()")
        if starter < 18:
            raise AssertionError('月影酒吧：只有開店送的四瓶酒時，能做的酒只有 %s 款（要至少 18 款，才不會「玩一玩只有那幾樣」）' % starter)
        c.click('[data-act=start]', wait=900)
        if not c.has('#barx'):
            raise AssertionError('月影酒吧（新酒譜）：開店後沒有調酒畫面\n%s' % c.diag())
        n = c.page.evaluate("BRKEYS.filter(k=>ST.menu[k]).length")
        if n < 60:
            raise AssertionError('月影酒吧：酒全買了，開店後酒單只解鎖 %s 款（應該全部解鎖）' % n)
        c.page.evaluate("BX.vnOff=true;BX.tut=false;BX.q=[{k:'brhigh',c:['none'],who:'ren'}];BX.i=0;bxArrive()")
        c.page.wait_for_timeout(300)
        picks = [('brwsour', ['sour']), ('brtomcol', ['fizz']), ('brkuro', ['sweet']), ('brhiya', ['none']),
                 ('brpaloma', ['g:salt']), ('brgari', ['light']), ('brwlady', ['none']), ('brrickey', ['g:lime'])]
        for k, cd in picks:
            c.page.evaluate("R.t=DAYLEN*.3;R.lastCall=false")
            c.page.evaluate("(a)=>{BX.vnOff=true;BX.q.splice(BX.i,BX.q.length,{k:a[0],c:a[1],who:'misaki'});bxArrive()}", [k, cd])
            c.page.wait_for_timeout(300)
            if not bx_make(c):
                raise AssertionError('月影酒吧（新酒譜）：%s（客人要求 %s）照做沒過關\n%s' % (k, cd, c.diag()))
            c.page.evaluate("R.t=DAYLEN*.3;R.lastCall=false")
            bx_finish_cust(c)
        c.expect_clean('月影酒吧新酒譜')
    finally:
        c.close()


def sc_baroff(b, base):
    """2026/12/14 玩家回報：酒吧只上架抹茶雞尾酒、芋燒酎熱水割、柚子酒熱水割時，客人卻點下架的酒（當時熱水、抹茶沒有圖，這 3 款被排除在點單外）。"""
    only = ['brmatcha', 'brimo', 'bryuzuhot']
    seed = dict(SEED_SAVE)
    seed.update({'bar': {'up': {}, 'tut': 1}, 'where': 'bar', 'menu': {k: 1 for k in BAR_KEYS}})
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__barseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__barseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        c.page.evaluate("(o)=>{BRKEYS.forEach(k=>ST.menu[k]=1);ST.bar.bot=ST.bar.bot||{};BXCABS.forEach(l=>ST.bar.bot[l]=1);ST.soff={};BRKEYS.filter(k=>!o.includes(k)).forEach(k=>ST.soff[k]=1);save()}", only)
        c.click('[data-act=start]', wait=900)
        got = c.page.evaluate("(()=>{const n=new Set(BX.q.map(o=>o.k)),q=[];for(let i=0;i<600;i++){const o=bxGen(q);n.add(o.k);q.push(o);if(q.length>6)q.shift()}return [...n].sort()})()")
        if got != sorted(only):
            raise AssertionError('月影酒吧：只上架 3 款時，客人點到的是 %s' % got)
        for k in only:
            c.page.evaluate("(k)=>{R.t=DAYLEN*.3;R.lastCall=false;BX.vnOff=true;BX.tut=false;BX.q.splice(BX.i,BX.q.length,{k,c:['none'],who:'ren'});bxArrive()}", k)
            c.page.wait_for_timeout(300)
            if not bx_make(c):
                raise AssertionError('月影酒吧：%s 照做沒過關\n%s' % (k, c.diag()))
            bx_finish_cust(c)
        c.expect_clean('月影酒吧只上架熱水割與抹茶')
    finally:
        c.close()


def sc_coicons(b, base):
    """多人模式：每道菜（生／熟／焦）都要畫得出圖。2026-11-22 熟的味噌拉麵、擔擔麵在保溫台是空白（走到 newIcon 沒有對應）。"""
    c = Ctx(b, base, seed=False).open(3000)
    try:
        bad = c.page.evaluate("""()=>{const o=[];for(const k of Object.keys(CO_FOOD))for(const st of ['raw','done','burnt']){let h='';try{h=cxIcon(k,st)||''}catch(e){}
          if(h.length<200)o.push(k+':'+st+'='+h.length)}return o}""")
        if bad:
            raise AssertionError('多人模式有菜色畫不出圖：%s' % ', '.join(bad))
        # 2026-11-22 玩家回報：多人模式拉麵屋台，客人點的是檸檬沙瓦，點餐泡泡卻畫清酒。
        # 第二種飲料內部代號都叫 sake，屋台版要畫檸檬沙瓦（泡泡、菜色圖示、下方按鈕都一樣）。真的把泡泡畫出來比對。
        r = c.page.evaluate("""()=>{const o={},sk=icon('sake'),ls=icon('lsour');if(sk===ls)return {err:'sake 與 lsour 圖示相同，無法比對'};
          const S0=CO.S;try{
          for(const v of ['iz','ya','su']){CO.S={v};
            const cu={o:['sake','beer'],s:[0,0],c:0,f:1,d:Date.now()+30000,p:40000,e:0,dirty:0};
            const L={W:600,sw:90,st:20,sh:200,cy:150,bt:[0,0,0],bs:1,oi:46};
            let h='';try{h=cfSeat(cu,0,L,Date.now())}catch(e){h='ERR '+e}
            o[v]={bub:h.includes(v==='ya'?ls:sk)&&(v==='ya'?!h.includes(sk):true),dish:cfDish('sake').includes(v==='ya'?ls:sk),ico:coIco('sake')===(v==='ya'?ls:sk),btn:cxAny('sake').length>100}}}
          finally{CO.S=S0}return o}""")
        if 'err' in r:
            raise AssertionError(r['err'])
        for v, want in (('iz', '清酒'), ('ya', '檸檬沙瓦'), ('su', '清酒')):
            for k, ok in r[v].items():
                if not ok:
                    raise AssertionError('多人模式 %s 店的第二種飲料（%s）圖示不對：%s 檢查沒過（客人點餐泡泡／菜色圖示／按鈕）' % (v, want, k))
    finally:
        c.close()


# ------------------------------------------------------------------ 我的店（3D，作者／管理員限定，真實點擊）
def h3_probe(c):
    return c.page.evaluate("(()=>{if(!HOME3)return null;const p=HOME3.probe();delete p.cellPx;return p})()")


def h3_wait(c, why, limit=20000):
    t0 = time.time()
    while (time.time() - t0) * 1000 < limit:
        if c.page.evaluate("!!(HOME3&&document.querySelector('.home3 .h3hud button'))"):
            c.page.wait_for_timeout(1200)
            return h3_probe(c)
        c.page.wait_for_timeout(300)
    raise AssertionError('%s：我的店 3D 沒有開起來\n%s' % (why, c.diag()))


def i3_wait(c, why, limit=60000):
    t0 = time.time()
    while (time.time() - t0) * 1000 < limit:
        if c.page.evaluate("!!(HOME3&&HOME3.kind==='island'&&HOME3.loaded!==false&&document.querySelector('.home3 .i3hud button'))"):
            c.page.wait_for_timeout(1000)
            # 第一次進島會先跳出捏角色畫面（2026/11/29）；別的情境不測它，直接真實點「先用這樣」關掉
            if c.page.evaluate("!!document.querySelector('.avd [data-av=cancel]')"):
                c.page.click('.avd [data-av=cancel]'); c.page.wait_for_timeout(400)
            return c.page.evaluate("(()=>{const p=HOME3.probe();delete p.npcs;return p})()")
        c.page.wait_for_timeout(300)
    raise AssertionError('%s：3D 島沒有開起來\n%s' % (why, c.diag()))


def i3m(c, act, wait=400):
    """常用的（地圖、回家、我的店、背包、時間、布置）直接在畫面上；其他的先真實點開右上「選單」再點（2026/12/26）"""
    if act in ('atlas', 'home', 'shopin', 'bag', 'time', 'edit', 'fp'):
        c.click('.home3 .czk[data-i3=%s]' % act, wait=wait)
        return
    if not c.has('.home3 .czm.on'):
        c.click('.home3 [data-i3=menu]', wait=250)
    c.click('.home3 .czm [data-i3=%s]' % act, wait=wait)
    if act == 'qual' and c.has('.home3 .czm.on'):
        c.click('.home3 [data-i3=menu]', wait=150)


def i3_hud(c, own=True):
    """島上平常的按鈕：哪幾顆、實際大小、按得到、不蓋住島名／走路搖桿／跳"""
    r = c.page.evaluate("""()=>{const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]},q=s=>document.querySelector('.home3 '+s);
      const bs=[...document.querySelectorAll('.home3 .czk')].map(e=>{const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {n:e.dataset.i3,r:R(e),hit:e.contains(t)}});
      const j=q('.i3joy'),cv=q('canvas').getBoundingClientRect(),o={'島名':R(q('.i3info')),...(q('.i3dia.has')?{'日記':R(q('.i3dia'))}:{}),'搖桿':[50,cv.bottom-170,170,cv.bottom-50],'跳':R(q('.i3jump'))};return {bs,o,w:innerWidth,h:innerHeight}}""")
    want = {'atlas', 'home', 'shopin', 'menu', 'time', 'fp'} | ({'bag', 'edit'} if own else set())
    if {x['n'] for x in r['bs']} != want:
        raise AssertionError('島上的按鈕不對：%s' % [x['n'] for x in r['bs']])
    cross = lambda a, b: min(a[2], b[2]) - max(a[0], b[0]) > 1 and min(a[3], b[3]) - max(a[1], b[1]) > 1
    if ('日記' in r['o']) != own or (own and cross(r['o']['日記'], r['o']['島名'])):
        raise AssertionError('日記拉板不對或蓋到島名：%s' % r['o'])
    for i, x in enumerate(r['bs']):
        a = x['r']
        if not x['hit'] or a[2] - a[0] < 44 or a[3] - a[1] < 44 or a[0] < 0 or a[2] > r['w'] or a[3] > r['h']:
            raise AssertionError('島上的「%s」按不到或太小：%s' % (x['n'], x))
        for n, o in list(r['o'].items()) + [(y['n'], y['r']) for y in r['bs'][i + 1:]]:
            if cross(a, o):
                raise AssertionError('島上的「%s」蓋到「%s」：%s %s（%sx%s）' % (x['n'], n, a, o, r['w'], r['h']))


def i3back(c, wait=600):
    """回首頁：島上在選單裡，屋裡在右上角"""
    if c.has('.home3.czi'):
        if not c.has('.home3 .czm.on'):
            c.click('.home3 [data-i3=menu]', wait=250)
        c.click('.home3 .czm [data-act=h3back]', wait=wait)
    else:
        c.click('.home3 [data-act=h3back]:visible', wait=wait)


def i3_enter(c, why, where='shopin'):
    """在島上按「🏮 我的店／他的店」（where='home' 是「🏠 回家」）→ 自己走到門口進去 → 等室內開起來"""
    i3m(c, where, wait=300)
    return h3_wait(c, why, limit=90000)   # 電腦模擬很慢，走到門口要 25～40 秒以上（2026/12/26 線上版量到 40.5）


def h3_tap(c, x, y):
    c.page.mouse.move(x, y); c.page.mouse.down(); c.page.mouse.up(); c.page.wait_for_timeout(400)


H3SM_HOOK = """(()=>{const R=requestAnimationFrame.bind(window);window.__rs=[];const s=document.createElement('canvas');s.width=s.height=16;const x=s.getContext('2d',{willReadFrequently:true});
window.requestAnimationFrame=f=>R(t=>{const cv=document.querySelector(window.__cvsel||'.home3 canvas.twcv'),w0=cv&&cv.width;f(t);if(cv&&w0>1&&cv.width!==w0){x.clearRect(0,0,16,16);x.drawImage(cv,0,0,16,16);
const d=x.getImageData(0,0,16,16).data;let a=0;for(let i=3;i<d.length;i+=4)a+=d[i];__rs.push(Math.round(a/256))}})})()"""


def h3sm_walkoff(c, why, key='w'):
    """按住方向鍵走路 → 視窗失去焦點（點到別的視窗，收不到放開）→ 角色要停下。回傳 (按住時走了多遠, 失去焦點後又走了多遠)"""
    pos = lambda: c.page.evaluate("(()=>{const h=typeof HOME3!=='undefined'&&HOME3&&document.querySelector('.home3')?HOME3:TOWN,m=h.probe().me;return [m.x,m.z!=null?m.z:m.y]})()")
    far = lambda a, b: ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** .5
    c.page.evaluate("document.activeElement&&document.activeElement.blur()")
    p0 = pos(); c.page.keyboard.down(key); c.page.wait_for_timeout(700); p1 = pos()
    c.page.evaluate("window.dispatchEvent(new Event('blur'))"); c.page.wait_for_timeout(700); p2 = pos()
    c.page.wait_for_timeout(1500); p3 = pos(); c.page.keyboard.up(key)
    if far(p0, p1) < .2:
        raise AssertionError('%s：按住方向鍵沒有走路，測不到' % why)
    return round(far(p0, p1), 2), round(far(p2, p3), 2)


def sc_h3smooth(b, base):
    """我的島順不順（2026/12/23 作者錄影：很卡、畫面閃一下、人物自己一直走）：只有一種畫質，再慢也不會自己變糊；街景要合在一起畫；
    按住方向鍵時視窗失去焦點，島上和家裡的人物都要停下"""
    c = Ctx(b, base); c.ctx.add_init_script(H3SM_HOOK); c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
        # 2026/12/26 Harry「可以不要做低畫質嗎」：只有一種畫質，再慢也不能自己變糊，選單裡沒有畫質按鈕
        w0 = c.page.evaluate("document.querySelector('.home3 canvas.twcv').width"); c.page.wait_for_timeout(9000)
        if c.page.evaluate("document.querySelector('.home3 canvas.twcv').width") != w0 or c.page.evaluate("__rs.length"):
            raise AssertionError('跑得慢的時候解析度自己變了，畫面會變糊')
        c.click('.home3 [data-i3=menu]', wait=300)
        if c.page.locator('.home3 [data-i3=qual]').count():
            raise AssertionError('選單裡還有畫質按鈕')
        c.click('.home3 [data-i3=menu]', wait=300)
        n = c.page.evaluate("[HOME3.lean.F.length,HOME3.dbgR.info.render.calls]")
        if n[0] < 20 or n[1] > 230:
            raise AssertionError('零碎的門窗沒有併在一起畫，一格畫了 %s 次（併了 %s 個）' % (n[1], n[0]))
        go, after = h3sm_walkoff(c, '我的島')
        if after > .1:
            raise AssertionError('我的島：視窗失去焦點後人物還在自己走（又走了 %s）' % after)
        i3_enter(c, '回家', where='home')
        go, after = h3sm_walkoff(c, '家裡')
        if after > .1:
            raise AssertionError('家裡：視窗失去焦點後人物還在自己走（又走了 %s）' % after)
        if c.errors:
            raise AssertionError('程式錯誤：%s' % c.errors[:3])
    except Exception:
        c.page.screenshot(path='/tmp/check-fail.png'); raise
    finally:
        c.close()


def sc_shopname(b, base):
    """店名（2026/12/26）：「XX的小店」一律只顯示「居酒屋」（舊存檔、好友的店都算），左上角仍是「XX的島」；玩家自己取的名字不能被改掉"""
    c = Ctx(b, base).open()
    try:
        ev = c.page.evaluate

        isl = []

        def shop(label):
            i3_wait(c, label); isl.append(ev("document.querySelector('.home3').innerText"))
            if c.page.locator('.avd [data-av=cancel]').count():
                ev("document.querySelector('.avd [data-av=cancel]').click()"); c.page.wait_for_timeout(500)
            ev("window.__old=HOME3")
            c.page.evaluate("[...document.querySelectorAll('.home3 button')].find(b=>b.offsetParent&&/的店|進店/.test(b.textContent)).click()")
            c.page.wait_for_function("HOME3&&HOME3!==__old", timeout=60000); c.page.wait_for_timeout(2500)
            return ev("document.querySelector('.home3').innerText")
        c.dismiss_modals()
        ev("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r)")
        ev("async()=>{await loadHome3D();const d=Home3D.freshHome('測試員的小店');d.at=Date.now();localStorage.setItem(HOME_KEY,JSON.stringify(d));homeOpen()}")
        t = shop('自己的島')
        if '測試員的島' not in isl[0]:
            raise AssertionError('左上角不是「測試員的島」：%r' % isl[0][:80])
        if '居酒屋' not in t or '的居酒屋' in t or '的小店' in t:
            raise AssertionError('舊存檔的店名沒有變成居酒屋：%r' % t[:120])
        c.click('.home3 [data-h3=rename]', wait=400); c.page.fill('#h3name', '老王的小店'); c.click('.home3 [data-h3=nameok]', wait=1500)
        ev("homeOpen()"); c.page.wait_for_timeout(1500); t = shop('改名後再進島')
        if '老王的小店' not in t:
            raise AssertionError('玩家自己取的店名被改掉了：%r' % t[:120])
        ev("CL.api=Object.assign({},CL.api||{},{homeGet:()=>Promise.resolve({at:1,name:'Nabi的小店',v:JSON.stringify(Object.assign(Home3D.demoHome(),{name:'Nabi的小店'}))}),homeMsgs:()=>Promise.resolve([])});FR.data={fl:{u2:1},lbs:{u2:{name:'Nabi'}},gifts:{},pend:[],on:{}};FR.t=Date.now();homeOpen('u2')")
        c.page.wait_for_timeout(1500); t = shop('好友的島')
        if '居酒屋' not in t or '的居酒屋' in t or '的小店' in t:
            raise AssertionError('好友的店名沒有變成居酒屋：%r' % t[:120])
        c.expect_clean('店名')
    finally:
        c.close()


def sc_h3load(b, base):
    """我的島（2026/12/23）：最花時間的準備要在載入畫面裡做完，再進一次也開得起來"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("Date.prototype.getHours=()=>22;CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.evaluate("window.__ld=[];(function f(){const e=document.querySelector('.islld');if(e)__ld.push([e.classList.contains('n'),e.querySelectorAll('.ilmap>i').length,e.querySelector('.ilbar b').style.transform]);requestAnimationFrame(f)})()")
        c.page.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
        ld = c.page.evaluate("__ld")   # 2026/12/26 載入畫面：自己的島是線稿上色、晚上用夜景；進度只往前；進島後要收掉
        ps = [float(x[2].split('(')[1].split('%')[0]) for x in ld if '%' in x[2]]
        if not ld or not ld[-1][0] or ld[-1][1] < 20 or ps != sorted(ps) or c.page.evaluate("!!document.querySelector('.islld')"):
            raise AssertionError('島的載入畫面不對：%s 進度 %s' % (ld[-1:], sorted(set(ps))))
        if c.page.evaluate("!(HOME3.env.QS.warm>0)"):
            raise AssertionError('載入畫面收掉時，整座島還沒先畫過一次（會在玩家看到島之後才頓）')
        i3back(c, 1200)
        c.page.evaluate("coopPanel()"); c.page.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '再進我的島')
        if c.errors:
            raise AssertionError('程式錯誤：%s' % c.errors[:3])
    except Exception:
        c.page.screenshot(path='/tmp/check-fail.png'); raise
    finally:
        c.close()


def sc_garden(b, base):
    """家門口種朝顏（2026/12/25）：真實點「種花」→ 選顏色 → 種下並存檔；隔天來會長大；第 6 天開花、有鄰居站在旁邊；下午收起來；
    兩個月沒來也不會枯；澆水一天一次；兩台裝置合併不會弄丟；種花時不能走開"""
    c = Ctx(b, base)
    c.ctx.add_init_script("{const D=Date;window.__off=0;window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+window.__off)}static now(){return D.now()+window.__off}}}")
    c.open(); J = c.page.evaluate
    def enter(day, h):
        J("([d,h])=>{const n=new Date();window.__d0=window.__d0||(Date.now()-n.getHours()*36e5-n.getMinutes()*6e4);window.__off+=window.__d0+d*864e5+h*36e5-Date.now();if(HOME3)HOME3.dead=1;HOME3=null;showHome()}", [day, h])
        c.page.wait_for_timeout(300); c.dismiss_modals()
        J("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(300); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
        J("()=>{const G=HOME3.garden;HOME3.teleport(G.x+1.3,G.z+.5)}"); c.page.wait_for_timeout(3500)
        return J("HOME3.garden.probe()")
    def act(t):
        for _ in range(60):   # 慢的機器按鈕晚一點才浮出來
            s = c.page.text_content(ACT) if c.has(ACT) else ''
            if t in s: break
            c.page.wait_for_timeout(250)
        if t not in s: raise AssertionError('按鈕應該是「%s」，現在是「%s」' % (t, s))
        c.click(ACT, wait=300)
    def done():
        for _ in range(90):
            if not J("HOME3.garden.busy"): c.page.wait_for_timeout(700); return
            c.page.wait_for_timeout(500)
        raise AssertionError('種花的動畫沒有結束')
    try:
        r = enter(0, 9)
        if r['st'] != -1: raise AssertionError('還沒種應該是空盆：%s' % r)
        act('種花'); hs = J("[...document.querySelectorAll('.home3 [data-seed]')].map(e=>e.getBoundingClientRect().height)")
        if len(hs) != 3 or min(hs) < 40: raise AssertionError('種子按鈕要 3 顆、夠大：%s' % hs)
        c.click('.home3 [data-seed=momo]', wait=300)
        if not J("HOME3.garden.busy"): raise AssertionError('選了種子沒有開始種')
        done(); sv = J("JSON.parse(localStorage.getItem(HOME_KEY)).pot")
        if not sv or sv['c'] != 'momo' or sv['s'] != 0: raise AssertionError('種下後沒有存檔：%s' % sv)
        r = enter(1, 9)
        if r['pot']['s'] != 1 or not r['shown'].startswith('1'): raise AssertionError('隔天應該發芽：%s' % r)
        act('澆水'); done()
        if c.has(ACT) and '澆水' in c.page.text_content(ACT): raise AssertionError('一天只能澆一次水')
        r = enter(5, 21)
        if r['st'] != 3: raise AssertionError('第一次開花那天，晚上來也要看得到花：%s' % r)
        ok = 0
        for d in (6, 7, 8):
            r = enter(d, 10)
            if r['st'] != 3: raise AssertionError('早上應該開著：%s' % r)
            if r['guest']:
                ok = 1; w = J("HOME3.garden.who()")
                if not w or w['d'] > 2 or not w['vis'] or w['gone']: raise AssertionError('說有鄰居來看花，花旁邊卻沒有人：%s' % w)
                break
        if not ok: raise AssertionError('連續三天早上都沒有鄰居來看花')
        r = enter(9, 17)
        if r['st'] != 4: raise AssertionError('下午應該收起來：%s' % r)
        r = enter(70, 9)
        if r['st'] != 3: raise AssertionError('兩個月沒來也不能枯：%s' % r)
        m = J("()=>{const a=homeLifeMerge({},{pot:{p:5,c:'ai',w:6,s:2}}).pot,b=homeLifeMerge({pot:{p:5,c:'ai',w:7,s:1}},{pot:{p:5,c:'ai',w:6,s:3,b:10}}).pot,d=homeLifeMerge({pot:{p:9,c:'momo',w:9,s:0}},{pot:{p:5,c:'ai',w:6,s:3,b:10}}).pot;return [a.p===5,b.w===7&&b.s===3&&b.b===10,d.c==='momo'&&d.s===0]}")
        if not all(m): raise AssertionError('兩台裝置合併花盆有問題：%s' % m)
        if c.errors: raise AssertionError('種花有錯誤：%s' % c.errors[:3])
    finally:
        c.close()


def sc_walkers(b, base):
    """我的島的路人（2026/12/23）：進島就有人；不會在眼前冒出來或消失；路人之間不撞臉；深夜也有一個；點路人會冒一句話、不開人物卡；玩家一直看得到人"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("window.__h=16;const G=Date.prototype.getHours;Date.prototype.getHours=function(){return window.__h!=null?window.__h:G.call(this)};CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
        if len(c.page.evaluate("HOME3.walkers.info()")) < 2:
            raise AssertionError('剛進島附近沒有路人')
        r = c.page.evaluate("""()=>{const W=HOME3.walkers,me=HOME3.walkState();let pv=new Set(W.live.map(p=>p.wd.id)),pop=[],dup=0,mx=0,v=0,n=0,big=0,acts={},at={};
          for(let i=0;i<12000;i++){W.update(.04);mx=Math.max(mx,W.live.length);n++;if(W.live.some(p=>W.seen(p.x,p.z,0)))v++;const nw=new Set(W.live.map(p=>p.wd.id));
            for(const p of W.live){if(!pv.has(p.wd.id)&&W.seen(p.x,p.z,0)&&Math.hypot(p.x-me.x,p.z-me.z)<55)pop.push(p.wd.id);acts[p.act]=1;const q=at[p.wd.id];if(q&&pv.has(p.wd.id)&&Math.hypot(p.x-q[0],p.z-q[1])>.6)big++;at[p.wd.id]=[p.x,p.z]}
            const f=W.live.map(p=>p.wd.face);if(new Set(f).size<f.length)dup++;pv=nw}
          return {pop,dup,mx,see:v/n,big,acts:Object.keys(acts),max:matchMedia('(pointer:coarse)').matches}}""")
        if r['pop']: raise AssertionError('路人在玩家眼前憑空出現：%s' % r['pop'][:5])
        if r['big']: raise AssertionError('路人瞬間移動 %s 次' % r['big'])
        if r['see'] < .6: raise AssertionError('站在廣場旁，看得到路人的時間只有 %d%%' % (r['see'] * 100))
        for a in ('chat', 'look'):
            if a not in r['acts']: raise AssertionError('8 分鐘內沒有人做 %s：%s' % (a, r['acts']))
        c.page.evaluate("()=>{const W=HOME3.walkers;for(let i=0;i<20000&&!HOME3.walkerAt();i++)W.update(.04)}")   # 等到有人停在按鈕沒蓋住的地方
        q = None
        for _ in range(20):
            c.page.wait_for_timeout(300); q = c.page.evaluate("HOME3.walkerAt()")
            if q: break
            c.page.evaluate("()=>{const W=HOME3.walkers;for(let i=0;i<20000&&!HOME3.walkerAt();i++)W.update(.04)}")
        if not q: raise AssertionError('畫面裡找不到可以點的路人：%s' % c.page.evaluate("HOME3.walkers.info()"))
        c.page.mouse.click(q['x'], q['y']); c.page.wait_for_timeout(500)
        s = c.page.evaluate("[HOME3.walkers.saying(),!!document.querySelector('.home3 .h3card.on')]")
        if not s[0] or s[1]: raise AssertionError('點路人應該冒一句話、不開人物卡：%s' % s)
        n = c.page.evaluate("()=>{window.__h=1;const W=HOME3.walkers;let a=0;for(let i=0;i<9000;i++){W.update(.04);if(i>4000&&W.live.length)a++}return a/5000}")
        if n < .5: raise AssertionError('深夜幾乎沒有人（%d%%）' % (n * 100))
        if c.errors:
            raise AssertionError('程式錯誤：%s' % c.errors[:3])
    except Exception:
        c.page.screenshot(path='/tmp/check-fail.png'); raise
    finally:
        c.close()


def sc_townkeys(b, base):
    """暖簾街：按住方向鍵時視窗失去焦點，人物要停下（2026/12/23）"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals(); c.page.evaluate("localStorage.setItem('izakaya-entry','town')")
        c.click('[data-act=cont]', wait=1500)
        c.page.wait_for_function("typeof TOWN!=='undefined'&&TOWN&&!!TOWN.probe", timeout=60000); c.page.wait_for_timeout(1500)
        go, after = h3sm_walkoff(c, '暖簾街', 'd')   # 沿著街走；往前走會撞到店面，本來就會停，測不出來
        if after > .1:
            raise AssertionError('暖簾街：視窗失去焦點後人物還在自己走（又走了 %s）' % after)
    finally:
        c.close()


def fv_probe(pg):
    return pg.evaluate("HOME3.fv.probe()")


def fv_wait(pg, *st, lim=60):
    t0 = time.time()
    while time.time() - t0 < lim:
        q = fv_probe(pg)
        if q and q['st'] in st:
            return q
        pg.wait_for_timeout(25)
    raise AssertionError('釣魚等不到 %s：%s' % (st, fv_probe(pg)))


def fv_hook(pg, kind=None, far=.5):
    """第一人稱釣魚：真的按住甩竿、等咬餌、按下去，停在收線的狀態（滑鼠還按著）。"""
    m = pg.mouse
    pg.locator('.fvb').wait_for(state='visible', timeout=20000)   # 鏡頭還在往前移時按鈕還沒出來
    bb = pg.locator('.fvb').bounding_box(); m.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
    if fv_probe(pg)['st'] == 'lost':
        m.down(); m.up()
    fv_wait(pg, 'ready')
    if kind:
        pg.evaluate("k=>HOME3.life.force(k)", kind)
    m.down(); t0 = time.time()
    while fv_probe(pg).get('p', 1) < far and time.time() - t0 < 20:
        pg.wait_for_timeout(20)
    m.up(); fv_wait(pg, 'bite'); m.down(); return fv_wait(pg, 'reel')


def fv_catch(pg, kind='', keep=True):
    """釣到一條收進魚簍；kind='' 是照遊戲機率，但釣到靴子酒瓶不算。"""
    for _ in range(6):
        fv_hook(pg, kind); held = True; t0 = time.time()
        while time.time() - t0 < 150:
            f = fv_probe(pg)
            if f['st'] != 'reel':
                break
            want = f['m'] < f['c']
            if want != held:
                (pg.mouse.down if want else pg.mouse.up)(); held = want
            pg.wait_for_timeout(15)
        pg.mouse.up(); f = fv_wait(pg, 'catch', 'lost')
        if f['st'] == 'catch':
            pg.wait_for_timeout(400)
            if not f['msg'].startswith('釣到'):
                raise AssertionError('釣到了卻沒有說釣到什麼：%s' % f)
            if keep:
                pg.click('.fvk'); fv_wait(pg, 'ready')
            if not f['junk'] or kind:
                return f
    return None


ACT = '.home3 .i3key.on[data-i3=act]'   # 釣魚、種花、任務、聊聊


def fv_start(c):
    """等按鈕真的是「釣魚」才按：路人或小故事靠近時，同一顆按鈕會先變成別的事。"""
    c.page.wait_for_function("(document.querySelector('.i3key.on[data-i3=act]')||{textContent:''}).textContent.includes('釣魚')", timeout=30000)
    c.page.click(ACT, timeout=30000); fv_wait(c.page, 'ready')


def fv_quit(pg):
    pg.click('.fvq'); pg.wait_for_timeout(1200)
    if fv_probe(pg) or not pg.is_visible('.home3 .i3hud'):
        raise AssertionError('收竿之後沒有回到島上：%s' % fv_probe(pg))


def fv_ears(pg):
    """接在遊戲音效總線上聽：回傳函式，給出上次問之後最大的音量。"""
    pg.evaluate("""()=>{const a=SND.ctx.createAnalyser();a.fftSize=16384;SND.sfx.connect(a);const d=new Float32Array(16384);window.__pk=0;setInterval(()=>{a.getFloatTimeDomainData(d);for(const v of d)if(Math.abs(v)>window.__pk)window.__pk=Math.abs(v)},15)}""")
    return lambda: pg.evaluate("()=>{const v=window.__pk;window.__pk=0;return v}")


def sc_fishsound(b, base):
    """釣魚的聲音（2026/12/26）：開著音效時甩竿、落水、咬餌、收線、釣到、收進魚簍都真的有聲音；關掉音效就一點聲音都沒有，也不會建新的聲音。"""
    c = Ctx(b, base).open()
    try:
        pg, E, W = c.page, c.page.evaluate, c.page.wait_for_timeout; c.dismiss_modals()
        E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();bgmSet(false);sfxSet(true);coopPanel()")
        W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島'); E("HOME3.setHour(14)"); E("HOME3.teleport(10,51.5)"); W(1500); fv_start(c)
        if E("SND.ctx.state") != 'running':
            raise AssertionError('音效沒有啟動：%s' % E("SND.ctx.state"))
        ears = fv_ears(pg); W(400); ears(); got = {}; m = pg.mouse
        bb = pg.locator('.fvb').bounding_box(); m.move(bb['x'] + 60, bb['y'] + 60); E("HOME3.life.force('tai')")
        m.down(); W(500); got['集力'] = ears(); W(700); m.up(); W(500); got['甩竿'] = ears(); fv_wait(pg, 'wait'); W(350); got['落水'] = ears()
        fv_wait(pg, 'bite'); W(300); got['咬餌'] = ears(); m.down(); fv_wait(pg, 'reel'); W(700); got['收線'] = ears()
        m.up(); held = False; t0 = time.time()
        while time.time() - t0 < 150:
            f = fv_probe(pg)
            if f['st'] != 'reel': break
            want = f['m'] < f['c']
            if want != held: (m.down if want else m.up)(); held = want
            W(15)
        if held: m.up()
        ears(); f = fv_wait(pg, 'catch', 'lost'); W(500); got['釣到' if f['st'] == 'catch' else '跑掉'] = ears(); W(1200); ears()
        if f['st'] == 'catch':
            W(800); ears(); pg.click('.fvk'); W(350); got['收進魚簍'] = ears()
        print('      ' + '、'.join('%s %.3f' % q for q in got.items()))
        bad = [k for k, v in got.items() if v < .004]
        if bad:
            raise AssertionError('這幾步沒有聲音：%s' % bad)
        E("()=>{sfxSet(false);window.__n=0;for(const k of ['createOscillator','createBufferSource']){const p=BaseAudioContext.prototype[k];BaseAudioContext.prototype[k]=function(){window.__n++;return p.call(this)}}}")
        W(600); fv_hook(pg); W(500); m.up(); fv_wait(pg, 'lost', lim=90)
        if E("window.__n"):
            raise AssertionError('關掉音效還在建聲音：%s 個' % E("window.__n"))
        c.expect_clean('釣魚的聲音')
    finally:
        c.close()


def sc_fishing(b, base):
    """第一人稱釣魚（2026/12/26 Harry 貼影片「釣魚的話我希望可以像這樣」）：手指滑視角不轉、太早拉會跑、線鬆會跑、放棄與放回都不進背包、
    收進魚簍才進背包、記最大的一條（雲端合併取大）、靴子不進圖鑑、收竿回到原本視角、背包看得到最大公分。"""
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True}).open()
    try:
        pg, E, W = c.page, c.page.evaluate, c.page.wait_for_timeout; c.dismiss_modals()
        E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島'); E("HOME3.setHour(14)"); E("HOME3.teleport(10,51.5)"); W(1500)
        life = lambda: E("JSON.parse(localStorage.getItem('izakaya-home-v1')||'{}').life||{}")

        def must(ok, why):
            if not ok: raise AssertionError(why)
        y0 = E("HOME3.moveState().yaw"); pg.locator(ACT).tap(); fv_wait(pg, 'ready'); W(1200); a = E("HOME3.camInfo()")
        must(not pg.is_visible('.home3 .i3hud'), '釣魚時背包和選單應該收起來')
        must(not E("[...document.querySelectorAll('.home3 button')].filter(q=>q.offsetWidth&&getComputedStyle(q).visibility!=='hidden'&&!q.closest('.fv')).length"), '釣魚時還有別的按鈕沒收起來')
        cd = c.ctx.new_cdp_session(pg); T = lambda k, *p: cd.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': x, 'y': y} for x, y in p]})
        for x0, x1 in ((420, 620), (120, 300)):
            T('touchStart', (x0, 150)); T('touchMove', ((x0 + x1) / 2, 170)); T('touchMove', (x1, 200)); T('touchEnd'); W(300)
        z = E("HOME3.camInfo()"); must(max(abs(p - q) for p, q in zip(a[3], z[3])) < .004 and E("HOME3.moveState().yaw") == y0, '手指滑了視角會轉：%s → %s' % (a, z))
        for sel in ('.fvb', '.fvq'):
            q = pg.locator(sel).bounding_box(); must(min(q['width'], q['height']) >= 44 and q['x'] >= 0 and q['x'] + q['width'] <= 844 and q['y'] + q['height'] <= 390, '%s 太小或超出畫面：%s' % (sel, q))
        # 太早拉
        bb = pg.locator('.fvb').bounding_box(); pg.mouse.move(bb['x'] + 60, bb['y'] + 60); pg.mouse.down(); W(300); pg.mouse.up(); fv_wait(pg, 'wait'); pg.mouse.down(); pg.mouse.up(); must('太早' in fv_wait(pg, 'lost')['msg'], '太早拉沒有說原因')
        # 放開不管，線太鬆會跑
        fv_hook(pg, 'tai'); pg.mouse.up(); must('鬆' in fv_wait(pg, 'lost', lim=90)['msg'], '一直不收線，魚應該跑掉')
        # 放棄
        fv_hook(pg, 'tai'); pg.mouse.up(); pg.click('.fvq'); fv_wait(pg, 'lost'); must(not life().get('bag'), '沒釣到卻有東西：%s' % life())
        # 放回海裡：圖鑑有、背包沒有
        f = fv_catch(pg, 'saba', keep=False); must(f, '鯖魚釣不到'); pg.screenshot(path='/tmp/check-fishing.png'); pg.click('.fvq'); fv_wait(pg, 'ready', lim=20)
        l = life(); must(l['dex'].get('saba') == 1 and not l['bag'].get('saba') and l['big']['saba'] == f['cm'], '放回去的魚記錯了：%s' % l)
        f2 = fv_catch(pg, 'saba'); l = life(); must(l['bag'].get('saba') == 1 and l['big']['saba'] == max(f['cm'], f2['cm']), '收進魚簍記錯了：%s' % l)
        must(('新紀錄' in f2['msg']) == (f2['cm'] > f['cm']), '新紀錄的提示不對：%s 之後 %s' % (f, f2))
        fv_catch(pg, 'boot'); must(life()['bag'] == l['bag'] and 'boot' not in life()['dex'], '靴子不該進背包或圖鑑')
        fv_quit(pg); must(abs(E("HOME3.moveState().yaw") - y0) < .02, '收竿後視角沒有回到原本的方向')
        c.click('.home3 [data-i3=bag]'); must('最大 %d 公分' % l['big']['saba'] in pg.inner_text('.lf'), '圖鑑沒有最大公分'); c.click('.lf [data-lf=close]')
        must(E("(()=>{const a={at:2,life:{big:{aji:20}}},b={at:1,life:{big:{aji:33,tai:50}}};homeLifeMerge(a,b);return a.life.big.aji===33&&a.life.big.tai===50})()"), '最大紀錄雲端合併掉資料')
        c.expect_clean('第一人稱釣魚')
    finally:
        c.close()


def sc_homelife(b, base):
    """我的島生活玩法（真實點擊）：小販部限定／福袋扣錢、撿貝殼、走到碼頭甩竿按住收線、背包帶回家、收購進錢包、按鄰居門鈴與進屋坐坐、示範島不做生意、圖鑑雲端合併不掉資料。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals(); pg = c.page; ev = pg.evaluate; W = pg.wait_for_timeout
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        ev("if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'A',photo:''};ST=load()||ST||fresh();ST.coins=100000;save();coopPanel()")
        W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
        tp = lambda x, z: (ev("HOME3.teleport(%s,%s);HOME3.setYaw(0)" % (x, z)), W(1200))
        door = lambda: (pg.click('.home3 .i3key[data-i3=door]'), W(700))
        life = lambda: ev("JSON.parse(localStorage.getItem('izakaya-home-v1')).life||{}")
        coins = lambda: ev("load().coins")
        tp(15, -3.5); door()
        c.click('.lf [data-lf=tab][data-k=lim]')
        n = coins(); c.click('.lf [data-lf=buy]:not([disabled]) >> nth=0')
        if coins() >= n:
            raise AssertionError('小販部買限定品沒有扣錢')
        c.click('.lf [data-lf=tab][data-k=bag]'); n = coins(); c.click('.lf [data-lf=luck]')
        if coins() == n:
            raise AssertionError('開福袋錢包沒有變化')
        pg.screenshot(path='/tmp/check-island-stall.png'); c.click('.lf [data-lf=close]')
        sh = [s for s in ev("HOME3.life.shellList()") if s['k'] != 'bottle'][0]
        tp(sh['x'], sh['z'] - .9); c.click('.home3 [data-i3=pick].on')
        if not life().get('bag', {}).get(sh['k']):
            raise AssertionError('撿貝殼沒有進背包：%s' % life())
        # 用走的走到碼頭盡頭
        tp(10, 40); pg.keyboard.down('s'); W(7000); pg.keyboard.up('s'); W(600)
        if not pg.is_visible(ACT):
            raise AssertionError('走到碼頭沒有出現釣魚按鈕：%s' % ev("HOME3.probe().me"))
        tp(10.4, 52.2); W(500)   # 走到底會剛好站進「看看壞掉的棧橋」那一小圈，往旁邊一步
        fv_start(c)
        fish = lambda: fv_probe(pg)
        reel_one = lambda: fv_catch(pg)
        got = reel_one()
        if not got:
            raise AssertionError('照著放放收收釣了 5 次都沒釣到：%s' % fish())
        fv_quit(pg)
        # 睡蓮池：走到池邊甩竿，釣到的一定是淡水魚
        tp(49, 1); pg.keyboard.down('s'); W(1500); pg.keyboard.up('s'); W(900)
        if not pg.is_visible(ACT) or '池邊' not in pg.get_attribute(ACT, 'aria-label'):
            raise AssertionError('走到睡蓮池邊沒有出現釣魚按鈕：%s' % ev("HOME3.probe().me"))
        c.click(ACT)
        before = set(life().get('dex', {}))
        if not reel_one():
            raise AssertionError('睡蓮池釣了 5 次都沒釣到：%s' % fish())
        pg.screenshot(path='/tmp/check-island-pond.png')
        new = set(life().get('dex', {})) - before
        if not new or not new <= {'kingyo', 'funa', 'koi', 'unagi', 'nishiki', 'kinkoi'}:
            raise AssertionError('睡蓮池應該只釣到淡水魚：%s' % new)
        fv_quit(pg)
        c.click('.home3 [data-i3=bag]'); c.click('.lf [data-lf=deco] >> nth=0'); c.click('.lf [data-lf=close]')
        inv = ev("JSON.parse(localStorage.getItem('izakaya-home-v1')).home.inv")
        if not any(k.startswith(('f_', 's_')) for k in inv):
            raise AssertionError('「帶回家布置」沒有放進家裡的背包：%s' % inv)
        tp(15, -3.5); door(); n = coins(); c.click('.lf [data-lf=sell][data-n="999"] >> nth=0')
        if coins() <= n or not life().get('sold', {}).get('v'):
            raise AssertionError('收購沒有收到錢或沒記今天額度')
        c.click('.lf [data-lf=close]')
        ok = ev("(()=>{const a={at:2,life:{bag:{},dex:{aji:1}}},b={at:1,life:{bag:{aji:1},dex:{aji:3,tai:1}}};homeLifeMerge(a,b);const n={at:2};homeLifeMerge(n,b);return a.life.dex.aji===3&&a.life.dex.tai===1&&n.life===b.life})()")
        if not ok:
            raise AssertionError('島上收藏的雲端合併掉資料')
        # 鄰居：在家會開門、可以聊；不在家要說去哪裡
        pos = {'chiyo': (-63, -3.3), 'hinata': (74, -3.3), 'taizo': (-65, -38.3), 'misaki': (-24, -38.3), 'kazuo': (-48, 3.3), 'riko': (23, 3.3), 'ren': (48, -38.3)}   # 擴島 C05 之後的門口
        st = {i: ev("HOME3.nbState('%s')" % i) for i in pos}
        away = [i for i in pos if not st[i]['home']]
        if away:
            tp(*pos[away[0]]); door()
            if st[away[0]]['spot'][0] not in pg.inner_text('.home3 .h3card'):
                raise AssertionError('鄰居不在家沒有說去哪裡')
            c.click('.home3 .h3card [data-i3=close]')
        inv_ = [i for i in pos if st[i]['home'] and st[i]['invite']]
        if inv_:
            tp(*pos[inv_[0]]); door(); c.click('.home3 [data-i3=nchat]'); c.click('.home3 [data-i3=nin]', wait=300)
            p = h3_wait(c, '進鄰居家')
            if not any(q['kind'] == 'owner' for q in p['npcs']) or c.has('.home3 [data-h3=board]'):
                raise AssertionError('鄰居家要有主人、不能有留言按鈕')
            c.click('.home3 [data-h3=exit]', wait=300); i3_wait(c, '從鄰居家出來')
        i3back(c, 600); ev("coopPanel()"); W(400)
        c.click('.modal [data-act=h3demo]', wait=300); i3_wait(c, '逛示範島')
        tp(15, -3.5); door()
        if c.has('.lf.on') or c.has('.home3 [data-i3=bag]'):
            raise AssertionError('別人的島上不應該能開背包或做生意')
        if errs:
            raise AssertionError('島上生活玩法有 JS 錯誤：%s' % errs[:3])
    finally:
        c.close()


SEAT_POS = """()=>{const b=[...document.querySelectorAll('.home3 [data-h3=seat],.home3 [data-i3=seat]')].find(e=>e.offsetWidth);if(!b)return null;
  const q=b.getBoundingClientRect(),r=document.querySelector('.home3').getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;
  return {t:b.textContent,cx:(x-r.left)/r.width,cy:(y-r.top)/r.height,h:q.height,hit:b.contains(document.elementFromPoint(x,y))}}"""


def sc_sit(b, base):
    """坐下／躺下（2026/12/02 使用者：椅子都不能坐、床不能躺）：島上長椅走過去浮出「🪑 坐下」→ 真實點擊坐下、角色降到座面；
    按 W 起來；海邊躺椅「🛏 躺下」；進家裡真實點擊椅子 → 走過去坐下；點床 → 躺下。截圖要自己看姿勢。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        i3_wait(c, '坐下測試')
        def seat_try(kind, word, shot):
            i = c.page.evaluate("HOME3.seatIdx('%s')" % kind); si = c.page.evaluate("HOME3.seatInfo(%d)" % i)
            c.page.evaluate("HOME3.teleport(%f,%f);HOME3.setYaw(%f)" % (si['ax'], si['az'], 0.8)); c.page.wait_for_timeout(2500)   # 鏡頭跟到位、按鈕不再移動才點得到
            p = c.page.evaluate("HOME3.probe()")
            if word not in p['seatBtn']:
                raise AssertionError('走到%s旁邊沒有浮出「%s」：%s' % (kind, word, p['seatBtn']))
            c.page.locator('.home3 [data-i3=seat]').click(force=True); c.page.wait_for_timeout(900)   # 按鈕有上下浮動動畫，等不到「靜止」
            p = c.page.evaluate("HOME3.probe()")
            if not p['seat'] or p['seat']['k'] != kind:
                raise AssertionError('按了「%s」沒有%s：%s' % (word, word, p['seat']))
            c.page.screenshot(path=shot)
            return p
        p = seat_try('sit', '坐下', '/tmp/check-sit-bench.png')
        if p['seat']['y'] > .3:
            raise AssertionError('坐在長椅上角色沒有降下來（me.y=%s），會像站在椅子上' % p['seat']['y'])
        if '起來' not in p['seatBtn']:
            raise AssertionError('坐下後沒有「起來」：%s' % p['seatBtn'])
        q = c.page.evaluate(SEAT_POS)
        if not q or not q['hit'] or q['cx'] < .75 or q['cy'] < .55:   # 2026/12/25 島上改到右手拇指旁；2026/12/27 家裡、店裡也一樣
            raise AssertionError('島上坐著「起來」沒有在右下：%s' % q)
        c.page.keyboard.down('w'); c.page.wait_for_timeout(400); c.page.keyboard.up('w'); c.page.wait_for_timeout(300)
        if c.page.evaluate("HOME3.probe().seat"):
            raise AssertionError('坐著按 W 沒有站起來')
        seat_try('lie', '躺下', '/tmp/check-lie-lounger.png')
        c.page.locator('.home3 [data-i3=seat]').click(force=True); c.page.wait_for_timeout(500)
        if c.page.evaluate("HOME3.probe().seat"):
            raise AssertionError('按「起來」沒有站起來')
        # 進家裡
        c.page.evaluate("HOME3.goHomeDoor()"); c.page.wait_for_timeout(700)
        c.page.locator('.home3 [data-i3=door]').click(force=True); c.page.wait_for_timeout(300)
        t0 = time.time()
        while time.time() - t0 < 20 and not c.page.evaluate("!!(HOME3&&HOME3.kind==='home')"):
            c.page.wait_for_timeout(300)
        if not c.page.evaluate("!!(HOME3&&HOME3.kind==='home')"):
            raise AssertionError('進不了家裡\n%s' % c.diag())
        c.page.wait_for_timeout(1500)
        for k, kind in (('chair', 'sit'), ('bed', 'lie'), ('sofa', 'sit')):
            its = [i for i in c.page.evaluate("HOME3.seatItems()") if i['k'] == k]
            if not its:
                raise AssertionError('家裡找不到 %s' % k)
            c.page.mouse.click(its[0]['x'], its[0]['y'] - 6)
            t0 = time.time()
            while time.time() - t0 < 8 and not c.page.evaluate("HOME3.probe().seat"):
                c.page.wait_for_timeout(250)
            p = c.page.evaluate("HOME3.probe()")
            if not p['seat'] or p['seat']['k'] != kind:
                c.page.screenshot(path='/tmp/check-fail.png')
                raise AssertionError('家裡點 %s 沒有%s：%s' % (k, '坐下' if kind == 'sit' else '躺下', p['seat']))
            c.page.wait_for_timeout(600); c.page.screenshot(path='/tmp/check-home-%s.png' % k)
            # 2026/12/24 作者：第一人稱坐著躺著時「起來」跑到最上面找不到。兩種視角、轉來轉去都要在右下功能鍵（2026/12/27 跟島上統一）
            for fp in (0, 1):
                if fp:
                    c.page.click('[data-h3=fp]'); c.page.wait_for_timeout(1800)
                for dx, dy in (((0, 0), (0, -170), (0, 170), (160, 0), (-160, 0)) if fp else ((0, 0),)):
                    if dx or dy:
                        c.page.mouse.move(420, 200); c.page.mouse.down(); c.page.mouse.move(420 + dx / 2, 200 + dy / 2, steps=3); c.page.mouse.move(420 + dx, 200 + dy, steps=3); c.page.mouse.up(); c.page.wait_for_timeout(500)
                    q = c.page.evaluate(SEAT_POS)
                    if not q or not q['hit'] or q['cx'] < .75 or q['cy'] < .55 or q['h'] < 44:
                        c.page.screenshot(path='/tmp/check-fail.png')
                        raise AssertionError('家裡%s（第一人稱=%s，視角 %s）「起來」沒有固定在右下：%s' % (k, fp, (dx, dy), q))
                c.page.screenshot(path='/tmp/check-home-%s-fp%d.png' % (k, fp))
            c.page.click('[data-h3=fp]'); c.page.wait_for_timeout(1500)
            c.page.locator('.home3 [data-h3=seat]').click(force=True); c.page.wait_for_timeout(500)
            if c.page.evaluate("HOME3.probe().seat"):
                raise AssertionError('家裡按「起來」沒有站起來')
    finally:
        c.close()


def sc_islandatlas(b, base):
    """從地圖驗證八景、七戶、門口路線、紀念章與帶路。"""
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True}).open(q='?isq=0')
    try:
        p = c.page
        p.set_default_timeout(150000)
        c.dismiss_modals()
        p.evaluate("CL.user={email:ADMIN_EMAIL,uid:'island-admin',name:'Author Check',photo:''};CL.isStaff=false;if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        p.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', timeout=60000)
        p.wait_for_function("()=>typeof HOME3!=='undefined' && HOME3?.probe?.().avEd?.ok")
        p.click('[data-av=cancel]')
        p.wait_for_function("()=>HOME3.loaded && HOME3.probe().activeLook")
        p.evaluate('HOME3.setQ(0,.6);HOME3.setHour(14)')
        p.evaluate('HOME3.setHour(14)')   # 路人數看時段，固定在白天量
        routes = p.evaluate("HOME3.atlasRoutes()")
        assert len(routes['doors']) == 13 and all(routes['doors']), routes
        assert len(routes['stops']) == 8 and all(routes['stops']), routes
        # 房子搬家後，故事裡的人要跟著站到新家門口，而且不能站在花圃、長椅裡（2026/12/26 千代站在花圃裡）
        bad = p.evaluate("""(()=>{const w=HOME3.quests.P.where,o=[];
          for(const [id,x,z] of [['chiyo',-63,-7.6],['taizo',-65,-42.6]]){const a=w(id);if(!a||Math.hypot(a[0]-x,a[1]-z)>8)o.push(id+' 不在家門口 '+a)}
          for(const id of ['chiyo','taizo','prof','naka','ren','shota','kid','gard','angl','trav']){const a=w(id);if(a&&HOME3.blockedAt(a[0],a[1],.1))o.push(id+' 站在東西裡 '+a)}
          return o})()""")
        assert not bad, bad

        def atlas():
            p.click('.czk[data-i3=atlas]')
            p.wait_for_selector('.townBook:not([hidden])')

        atlas()
        houses = []
        for i in range(4):
            p.click('button[data-dest="%d"]' % i)
            houses += p.locator('.townBook [data-house]').all_text_contents()
        assert len(set(houses)) == 7, houses
        p.click('.townBook [data-x]')
        for i, (x, z) in enumerate([(0,12), (-63,0), (-24,-35), (74,0), (10,43), (-60,35), (-17,-124), (46,-168)]):
            atlas()
            p.click('button[data-dest="%d"]' % i)
            p.click('.townBook [data-jump]')
            pos = p.evaluate('HOME3.probe().me')
            assert (pos['x']-x)**2+(pos['z']-z)**2 <= 16.1, (i,pos)
            if i in (1, 2, 3):   # 快速前往新街區，一到就要有人，不能空蕩蕩
                near = p.evaluate("HOME3.walkers.info().filter(w=>Math.hypot(w.x-HOME3.probe().me.x,w.z-HOME3.probe().me.z)<10).length")
                assert near >= 2, '第 %d 景一到只有 %d 個路人' % (i + 1, near)
        assert p.evaluate("localStorage.getItem('island-postmarks-1')") == '255'
        atlas()
        p.click('button[data-dest="6"]')
        p.click('.townBook [data-walk]')
        p.wait_for_function('()=>Math.hypot(HOME3.probe().me.x-46,HOME3.probe().me.z+168)>.15')
        assert not c.errors, c.errors[:3]
    finally:
        c.close()


def sc_islandnight(b, base):
    """我的島晚上（2026/12/01 手機卡卡、路燈一動鏡頭就閃、別人太小）：晚上一幀 draw call 不能爆量（星星不能一顆一次）；
    鏡頭站在路燈旁邊時光暈要淡掉（不會一大片忽然出現）；NPC 立牌比玩家高一點點，不會小一截。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        i3_wait(c, '晚上的島')
        c.page.evaluate("HOME3.setHour(21.5)"); c.page.wait_for_timeout(800)
        p = c.page.evaluate("HOME3.probe()")
        if p['night'] < .9:
            raise AssertionError('切不到晚上：night=%s' % p['night'])
        calls = min(c.page.evaluate("HOME3.probe().calls") for _ in range(12) if c.page.wait_for_timeout(90) or True)
        print('      晚上 draw call：%s' % calls)
        if calls > 330:
            raise AssertionError('晚上一幀畫了 %s 次（draw call），手機會卡' % calls)
        # 第一人稱站在路燈 (6.2,6.2) 旁邊：近的光暈要淡掉
        i3m(c, 'fp', wait=900)
        c.page.evaluate("HOME3.teleport(6.2,7.4);HOME3.setYaw(0)"); c.page.wait_for_timeout(900)
        g = c.page.evaluate("HOME3.probe().glowNear")
        if g is None or g > .05:
            raise AssertionError('站在路燈旁邊，光暈還是整片亮著（opacity %s），鏡頭一動就會閃' % g)
        c.page.screenshot(path='/tmp/check-island-night-fp.png')
        h = c.page.evaluate("HOME3.probe().npcH")
        if not h or h['npc'] < h['me'] * .94:   # 2026/12/24 起大家同一張身高表，老人矮一點
            raise AssertionError('NPC 比玩家矮一截：%s' % h)
        i3m(c, 'fp', wait=900)
        c.page.screenshot(path='/tmp/check-island-night.png')
    finally:
        c.close()


def sc_islandmove(b, base):
    """我的島的操作（2026/12/25 Harry：轉頭好像會延遲、走路像企鵝、按鈕都在底下、刪掉點一下就走路、想要快走或跳）。
    全部用真的觸控：手指滑多少鏡頭馬上轉多少；點地面房子椅子都不會走；搖桿推到底才快走；跳得起來也會落地；
    聊聊、釣魚、起來、營火的按鈕都在右手邊、彼此不重疊、夠大。"""
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True}).open()
    try:
        pg, E, W = c.page, c.page.evaluate, c.page.wait_for_timeout
        c.dismiss_modals()
        E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島'); E("HOME3.setHour(14)"); W(500)
        cd = c.ctx.new_cdp_session(pg)
        T = lambda k, *pts: cd.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]})
        st, ws = (lambda: E("HOME3.moveState()")), (lambda: E("HOME3.walkState()"))

        def must(ok, why):
            if not ok: raise AssertionError(why)

        def box(sel, why):
            q = pg.locator(sel).bounding_box() if pg.is_visible(sel) else None
            must(q, why + '：看不到 ' + sel)
            must(q['x'] + q['width'] / 2 > 844 * .6 and q['x'] + q['width'] <= 844 and q['y'] >= 0 and q['y'] + q['height'] <= 390 and min(q['width'], q['height']) >= 44, '%s 沒有放好：%s' % (why, q))
            return q

        def apart(a, b, why):
            must(a['x'] + a['width'] <= b['x'] or b['x'] + b['width'] <= a['x'] or a['y'] + a['height'] <= b['y'] or b['y'] + b['height'] <= a['y'], why + ' 疊在一起')
        E("HOME3.teleport(0,9.5)"); W(500)
        y0 = st()['yaw']; T('touchStart', (600, 200)); T('touchMove', (597, 200)); a = st()['yaw'] - y0; T('touchMove', (540, 200)); d = st()['yaw'] - y0
        must(a > .015 and d > .4, '手指滑了鏡頭沒有馬上跟上：滑 3px %.3f、滑 60px %.3f（要 .021、.42）' % (a, d))
        W(200); T('touchEnd'); W(500); must(abs(st()['yaw'] - y0 - .42) < .03, '停住才放開，鏡頭不該再滑')
        p = ws()
        for x, y in ((500, 250), (640, 130), (430, 330), (420, 120), (700, 260)):
            T('touchStart', (x, y)); T('touchEnd'); W(500)
        q = ws(); must((p['x'], p['z']) == (q['x'], q['z']) and not q['tgt'], '點一下還是會自己走：%s → %s' % (p, q))
        for dist, lo, hi in ((25, 1, 2), (60, 5.5, 6.5)):
            E("HOME3.teleport(0,14)"); T('touchStart', (110, 280)); T('touchMove', (110, 280 + dist)); W(1300); s = st(); T('touchEnd'); W(500)
            must(lo < s['spd'] < hi and (s['fast'] > .5) == (dist == 60), '搖桿推 %d 的速度不對：%s' % (dist, s)); must(st()['spd'] == 0, '放開搖桿沒有停')
            if dist == 60: must(s['puffs'] > 0, '快走沒有灰塵')
        E("HOME3.teleport(0,9.5)"); E("[HOME3.npcAt(0,1.6,9.6),HOME3.npcAt(1,-1.6,9.4)]"); W(500)
        j = box('.i3jump', '跳'); T('touchStart', (j['x'] + 30, j['y'] + 30)); T('touchEnd'); hi = 0
        for _ in range(25): hi = max(hi, st()['jy']); W(40)
        W(600); s = st(); must(hi > .1 and s['jy'] == 0, '跳不起來或沒有落地：最高 %s、最後 %s' % (hi, s['jy'])); must(len(s['react']) == 1, '跳一下應該只有一個人反應：%s' % s['react'])
        for _ in range(3): T('touchStart', (j['x'] + 30, j['y'] + 30)); T('touchEnd'); W(1100)   # 2026/12/26 Harry：次數不要太多
        must(len(st()['react']) == 1, '連續跳，旁邊的人反應太多次：%s' % st()['react'])
        E("HOME3.teleport(9.2,50.4)"); W(1200); k = box(ACT, '釣魚'); j = box('.i3jump', '跳'); must(((k['x'] + k['width'] / 2 - j['x'] - j['width'] / 2) ** 2 + (k['y'] + k['height'] / 2 - j['y'] - j['height'] / 2) ** 2) ** .5 >= (k['width'] + j['width']) / 2 + 6, '釣魚和跳兩顆圓鈕疊在一起')
        E("HOME3.teleport(0,5.7)"); W(900); k = box('.i3key[data-i3=seat]', '坐下'); j = box('.i3jump', '跳'); must(((k['x'] + k['width'] / 2 - j['x'] - j['width'] / 2) ** 2 + (k['y'] + k['height'] / 2 - j['y'] - j['height'] / 2) ** 2) ** .5 >= (k['width'] + j['width']) / 2 + 6, '坐下和跳兩顆圓鈕疊在一起'); must('坐下' in pg.inner_text('.i3key.on') and k['x'] < j['x'] and k['y'] < j['y'], '「坐下」沒有在跳的左上角：%s %s' % (k, j)); must(not pg.is_visible('.i3door'), '頭上還有舊的氣泡'); pg.click('.i3key.on'); W(700)
        must(E("!!HOME3.probe().seat"), '沒坐下'); box('.i3key.on[data-i3=seat]', '起來'); must(not pg.is_visible('.i3jump'), '坐著時不該有「跳」'); pg.click('.i3key.on[data-i3=seat]'); W(500); must(not E("!!HOME3.probe().seat"), '按「起來」站不起來')
        E("HOME3.setHour(21)"); W(500); E("([x,z])=>HOME3.teleport(x,z)", [-60, 37.5]); W(1500); bs = [q for q in pg.locator('.i3camp.on button').all() if q.is_visible()]; must(len(bs) >= 2, '營火旁沒有按鈕')
        rs = [q.bounding_box() for q in bs] + [box('.i3jump', '跳')] + ([box(ACT, '聊聊')] if pg.is_visible(ACT) else [])
        for i, r in enumerate(rs):
            must(r['y'] >= 64 and r['x'] > 844 * .5, '營火按鈕蓋到上面或左邊：%s' % r)
            for r2 in rs[:i]: apart(r, r2, '營火按鈕')
        pg.screenshot(path='/tmp/check-islandmove.png')
        if c.errors: raise AssertionError('程式錯誤：%s' % c.errors[:3])
    finally:
        c.close()


def sc_islandcam(b, base):
    """鏡頭放低看得到臉（2026/12/26 Harry「視角有點太高」）：進島的角度、壓到最低時整個人還在畫面裡、房子在中間不擋、站著會轉過來、視角按鈕在畫面上。"""
    for prof in ({'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True, 'device_scale_factor': 1}, {'viewport': {'width': 1280, 'height': 640}}):
        c = Ctx(b, base, profile=prof); pg = c.page; E = pg.evaluate; W = pg.wait_for_timeout

        def must(ok, why):
            if not ok:
                raise AssertionError(why)
        try:
            c.open(); c.dismiss_modals()
            E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='Harry';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();localStorage.setItem('izakaya-home-guests',JSON.stringify({d:frDay(),a:[]}));coopPanel()")
            W(400); c.click('.modal [data-act=h3open]', wait=300); p = i3_wait(c, '鏡頭'); i3_hud(c)
            must(.15 < p['pitch'] < .35, '進島的鏡頭又變高了：%s' % p['pitch'])
            for a, d in ((.25, 9), (.04, 7), (.04, 14)):
                E("([a,d])=>{HOME3.teleport(3,14);HOME3.camSet(a,d,.16)}", [a, d]); W(2500)
                q = E("(()=>{const m=HOME3.probe().me,h=HOME3.heights().me;return [HOME3.px(m.x,.1,m.z).y,HOME3.px(m.x,h,m.z).y,innerHeight]})()")
                must(0 < q[1] < q[0] < q[2], '鏡頭 %s／%s 時人沒有整個在畫面裡：腳 %s 頭 %s（高 %s）' % (a, d, *q))
            pg.keyboard.down('w'); W(1200); pg.keyboard.up('w')
            for _ in range(80):
                W(400); m = E("HOME3.moveState()")
                if m['look'] and abs(math.atan2(math.sin(m['hd'] - m['yaw']), math.cos(m['hd'] - m['yaw']))) < .3:
                    break
            else:
                raise AssertionError('站著很久沒有轉過來看鏡頭：%s' % m)
            pg.keyboard.down('d'); W(900); must(not E("HOME3.moveState().look"), '走路了還在看鏡頭'); pg.keyboard.up('d')
            # 站在每一扇門口往八個方向看，鏡頭和人中間不能有房子（2026/12/27）；轉一圈鏡頭不能一格跳一大段
            bad = []
            for d in E("HOME3.doors()"):
                for y in (0, .8, 1.57, 2.36, 3.14, 3.93, 4.71, 5.5):
                    E("([x,z,y])=>{HOME3.teleport(x,z);HOME3.camSet(.25,9,y)}", [d['x'], d['z'], y]); W(700); h = E("HOME3.camHit()")
                    if [q for q in h['hit'] if q[0] < h['L'] - .02]: W(1500); h = E("HOME3.camHit()")   # 機器慢時鏡頭還沒靠到位
                    if [q for q in h['hit'] if q[0] < h['L'] - .02]: bad.append((d['name'] or '家', y, h['hit'][:1]))
            must(not bad, '鏡頭卡進房子：%s' % bad[:5]); must(E("HOME3.camCost()") < .5, '鏡頭擋牆算太久')
            E("()=>{HOME3.teleport(-8,-28);HOME3.camSet(.25,9,0)}"); W(3500); z = E("HOME3.camInfo()[0][2]")
            must(z < -25, '拉麵屋擋在鏡頭和人中間，鏡頭沒有拉近：%s' % z)
            if c.errors:
                raise AssertionError('JS 錯誤：%s' % c.errors[:3])
        finally:
            c.close()


def sc_islandkeys(b, base):
    """日記拉板、功能鍵、時間和角色對調（2026/12/26 Harry 看示意圖後「把時間和角色替換好了 做完就直接上線」）。真觸控，七種螢幕量不互相蓋住。"""
    seed = {'at': 1, 'q': {'s': {'pier': 4, 'candy': 3, 'lamp': 1}, 'f': {'pw': 1, 'l0': 1, 'l1': 1}}}
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True, 'device_scale_factor': 1})
    c.ctx.add_init_script("if(!localStorage.getItem('__hs')){localStorage.setItem('izakaya-home-v1',%s);localStorage.setItem('__hs','1')}" % json.dumps(json.dumps(seed)))
    pg = c.page; E = pg.evaluate; W = pg.wait_for_timeout

    def must(ok, why):
        if not ok:
            raise AssertionError(why)
    try:
        c.open(); c.dismiss_modals()
        E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='Harry';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();localStorage.setItem('izakaya-home-guests',JSON.stringify({d:frDay(),a:[]}));coopPanel()")
        W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '拉板和功能鍵'); E("HOME3.setHour(14)"); W(2500)
        opened = lambda: E("(()=>{const r=document.querySelector('.i3dia').getBoundingClientRect();return r.height>80})()")
        i3_hud(c); must(not opened(), '日記一上島就打開了')
        pg.screenshot(path='/tmp/check-keys-1.png')
        pg.locator('.i3dia .hd').tap(); W(700); must(opened(), '點日記沒有拉開'); t = pg.inner_text('.i3dia .ls')
        must('靠不了岸的貨船' in t and '已經扶好 2 盞' in t and '三天沒講話' not in t, '拉板要只列進行中的小故事：%s' % t)
        i3_hud(c); pg.screenshot(path='/tmp/check-keys-2.png')
        pg.locator('.i3dia .all').tap(); W(500); must('三天沒講話' in pg.inner_text('.lf.on'), '看整本沒有打開島日記'); pg.locator('.lf [data-lf=close]').tap(); W(300)
        pg.locator('.i3dia .hd').tap(); W(700); must(not opened(), '再點一次沒有收回去')
        r = pg.locator('.i3dia .hd').bounding_box(); x, y = r['x'] + 30, r['y'] + 20; cdp = c.ctx.new_cdp_session(pg)
        T = lambda k, *q: cdp.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': a, 'y': d} for a, d in q]})
        for d, want in ((60, True), (-30, False)):
            T('touchStart', (x, y)); T('touchMove', (x, y + d / 2)); T('touchMove', (x, y + d)); T('touchEnd'); W(800); must(opened() == want, '往%s拉沒有%s' % ('下' if want else '上', '打開' if want else '收起'))
        # 時間在左邊、角色在選單
        h0 = pg.inner_text('.i3info'); pg.locator('.i3side [data-i3=time]').tap(); W(400); must(pg.inner_text('.i3info') != h0 or '早上' in pg.inner_text('.i3side'), '時間按了沒反應'); must('早上' in pg.inner_text('.i3side'), '時間按鈕沒有寫現在預覽的時段')
        for _ in range(4): pg.locator('.i3side [data-i3=time]').tap(); W(200)
        must('時間' in pg.inner_text('.i3side'), '時間沒有回到現在')
        # 功能鍵：貝殼、信、帽子都是「拾取」；長椅、躺椅
        jump = pg.locator('.i3jump').bounding_box()

        def key(x, z, word, want):
            E("([x,z])=>{HOME3.teleport(x,z);HOME3.setYaw(0)}", [x, z])
            for _ in range(80):
                W(150)
                if pg.locator('.i3key.on').count() and word in pg.inner_text('.i3key.on'):
                    break
            else:
                raise AssertionError('%s旁邊沒有「%s」：%s' % (want, word, E("HOME3.probe().me")))
            W(350); must(pg.locator('.i3key.on').count() == 1, '功能鍵同時亮兩顆'); k = pg.locator('.i3key.on').bounding_box()
            must(min(k['width'], k['height']) >= 44 and k['x'] < jump['x'] and k['y'] < jump['y'] and (k['x'] + k['width'] <= jump['x'] + 6 or k['y'] + k['height'] <= jump['y'] + 6), '「%s」不在跳的左上角：%s %s' % (word, k, jump))
            must(E("([x,y])=>!!document.elementFromPoint(x,y).closest('.i3key')", [k['x'] + k['width'] / 2, k['y'] + k['height'] / 2]), '功能鍵被蓋住'); must('撿' not in (pg.inner_text(ACT) if pg.is_visible(ACT) else ''), '舊的撿起來按鈕還在')
        sh = [q for q in E("HOME3.life.shellList()") if q['k'] != 'bottle'][0]
        key(sh['x'], sh['z'] - .9, '拾取', '貝殼'); pg.screenshot(path='/tmp/check-keys-3.png'); pg.locator('.i3key.on').tap(); W(600)
        must(not any(q['i'] == sh['i'] for q in E("HOME3.life.shellList()")), '按拾取沒有撿到貝殼')
        for f, (x, z) in E("HOME3.quests.picks()").items():
            key(x, z, '拾取', f); pg.locator('.i3key.on').tap(); W(500); must(E("HOME3.quests.talking"), '撿%s沒有反應' % f)
            for _ in range(20):
                if not E("HOME3.quests.talking"): break
                pg.locator('.h3card .qopt, .h3card [data-k=next]').first.tap(); W(200)
            W(300)
        for kind, word in (('sit', '坐下'), ('lie', '躺下')):
            q = E("HOME3.seatInfo(HOME3.seatIdx('%s'))" % kind); key(q['ax'], q['az'], word, kind); pg.screenshot(path='/tmp/check-keys-%s.png' % kind); must(not pg.locator('.i3door').count(), '頭上還有氣泡')
            pg.locator('.i3key.on').tap(); W(700); must(E("HOME3.probe().seat.k") == kind and '起來' in pg.inner_text('.i3key.on'), '沒有%s或沒有「起來」' % word); pg.screenshot(path='/tmp/check-keys-%s2.png' % kind); pg.locator('.i3key.on').tap(); W(500); must(not E("!!HOME3.probe().seat"), '沒有起來')
        E("HOME3.teleport(0,14)"); W(900); must(not pg.locator('.i3key.on').count(), '走開後功能鍵還在')
        pg.locator('.home3 [data-i3=menu]').tap(); W(300); pg.locator('.czm [data-i3=avatar]').tap(); W(1500); must(c.has('.avd'), '選單的角色打不開'); pg.locator('.avd [data-av=cancel]').tap(); W(700)
        for w, h in ((740, 360), (667, 375), (568, 320)):   # 由大到小：從 568 拉大會跳回首頁，是另外的舊問題
            pg.set_viewport_size({'width': w, 'height': h}); W(1500)
            for k in range(2):
                if w > 600 or not k:   # 568 寬的小手機拉開時會暫時蓋到「地圖」，收起來就好
                    i3_hud(c)
                pg.screenshot(path='/tmp/check-keys-%d-%d.png' % (w, k)); pg.locator('.i3dia .hd').tap(); W(600)
        if c.errors:
            raise AssertionError('程式錯誤：%s' % c.errors[:3])
    finally:
        c.close()


def sc_islanddoors(b, base):
    """門口的按鈕（2026/12/27 Harry「太小又太高會注意不到」）：島上每一扇門、每一家店、小販部，第三和第一人稱，手機和電腦，
    按鈕都要在右下同一個位置、夠大、沒被蓋住；按下去有反應；屋裡的「出門」也一樣。最後掃一遍：不准再有貼在 3D 物件上的按鈕。"""
    for prof in ({'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True, 'device_scale_factor': 1}, {'viewport': {'width': 1371, 'height': 700}}):
        phone = prof['viewport']['width'] == 844
        c = Ctx(b, base, profile=prof); pg = c.page; E = pg.evaluate; W = pg.wait_for_timeout; seen = []

        def must(ok, why):
            if not ok:
                pg.screenshot(path='/tmp/check-fail.png'); raise AssertionError('%s：%s' % ('手機' if phone else '電腦', why))

        def key(sel, word, where):
            for _ in range(60):
                if pg.locator(sel + '.on').count(): break
                W(150)
            else:
                must(False, '%s沒有浮出「%s」' % (where, word))
            W(300); k = pg.locator(sel).bounding_box(); w, h = prof['viewport']['width'], prof['viewport']['height']
            must(word in pg.inner_text(sel) and pg.locator('.home3 .i3key.on:visible').count() == 1, '%s字不對或同時亮兩顆：%s' % (where, pg.inner_text(sel)))
            must(k['width'] >= (60 if phone else 90), '%s太小：%s' % (where, k)); must(k['x'] + k['width'] <= w and k['x'] > w * .75 and k['y'] > h * .45 and k['y'] + k['height'] < h - (60 if phone else 120), '%s位置不對：%s' % (where, k))
            must(E("([x,y])=>!!document.elementFromPoint(x,y).closest('.i3key')", [k['x'] + k['width'] / 2, k['y'] + k['height'] / 2]), '%s被蓋住' % where)
            seen.append((round(k['x']), round(k['y'])))
        try:
            c.open(); c.dismiss_modals()
            E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='Harry';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
            W(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '門口按鈕'); E("HOME3.setHour(14)")
            E("HOME3.teleport(5.4,-2)")
            pg.click('.home3 [data-i3=board].on')
            pg.fill('.townNotes input','廣場見！')
            pg.click('.townNotes [type=submit]')
            note = pg.locator('.townNotes .bulletin', has_text='廣場見！')
            must(note.count()==1, '便條沒有貼上')
            note.locator('button').click()
            note.locator('button').click()
            must(note.count()==0, '便條沒有撤下')
            pg.click('.townNotes [aria-label=關閉]')
            ds = E("HOME3.doors()"); must(len(ds) >= 12, '門太少：%d' % len(ds)); D = '.home3 .i3key[data-i3=door]'
            for fp in (0, 1):
                if fp: c.click('.home3 [data-i3=fp]', wait=1200)
                for d in (ds if not fp else {q['label']: q for q in ds}.values()):   # 第一人稱每一種看一扇
                    E("([x,z,y])=>{HOME3.teleport(x,z);HOME3.setYaw(y)}", [d['x'], d['z'] - d['inw'] * .4, 0 if d['inw'] < 0 else 3.1416]); key(D, d['label'], '%s（%s）' % (d['name'] or '家', '第一人稱' if fp else '第三人稱'))
            # 館內和小賣部由 enterRoom 接管，別只驗到門口。
            for name in ('海洋博物館', '小賣部'):
                d = next(q for q in ds if q['name'] == name)
                E("([x,z])=>{HOME3.teleport(x,z);HOME3.setYaw(0)}", [d['x'], d['z'] - d['inw'] * .4])
                key(D, d['label'], name + '門口')
                pg.click(D)
                leave = '.isleRoom [data-h3=exit]'
                key(leave, '出門', name)
                pg.keyboard.down('w')
                try:
                    pg.wait_for_selector('.isleRoom .use.on')
                finally:
                    pg.keyboard.up('w')
                W(300)
                a, b2 = [pg.locator(sel).bounding_box() for sel in (leave, '.isleRoom .use.on')]
                must(abs(a['x'] - seen[-1][0]) < 1 and abs(a['y'] - seen[-1][1]) < 1, name + '互動時出門換位置')
                must(abs(a['x'] - b2['x']) >= a['width'] or abs(a['y'] - b2['y']) >= a['height'], name + '互動鍵與出門重疊')
                pg.click(leave)
                pg.wait_for_selector('.isleRoom', state='detached')
            bell = [d for d in ds if d['label'] == '按門鈴'][0]; E("([x,z])=>HOME3.teleport(x,z)", [bell['x'], bell['z']]); key(D, '按門鈴', '鄰居家'); pg.click(D); W(700); must(pg.is_visible('.home3 .h3card'), '按門鈴沒有反應'); c.click('.home3 .h3card [data-i3=close]')
            c.click('.home3 [data-i3=fp]', wait=1000); E("HOME3.goHomeDoor()"); key(D, '開門', '自己家'); pg.click(D); h3_wait(c, '開門進家裡')
            X = '.home3 .i3key[data-h3=exit]'; key(X, '出門', '家裡')
            c.click('.home3 [data-h3=fp]', wait=1200); key(X, '出門', '家裡第一人稱')
            must(max(a[0] for a in seen) - min(a[0] for a in seen) <= 4 and max(a[1] for a in seen) - min(a[1] for a in seen) <= 4, '每個地方的位置不一樣：%s' % sorted(set(seen)))
            pg.click(X); i3_wait(c, '按出門回到島上')
            c.expect_clean('門口按鈕')
        finally:
            c.close()


def sc_islandquest(b, base):
    """我的島的小故事（2026/12/23 作者：初衷是跟動物森友會一樣放鬆，不解任務沒關係）。
    1. 完全不理：不跳視窗、存檔裡是空的、棧橋前端照樣能釣魚。
    2. 理的話：棧橋從頭修到貨船靠岸，每一步真的點按鈕；重開還在；舊存檔合併只會往前。"""
    seed = {'at': 1, 'q': {'s': {'pier': 5, 'candy': 0}, 'f': {'pw': 1, 'stone': 1}}}
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}})
    c.ctx.add_init_script("if(window.name==='q'&&!localStorage.getItem('__hs')){localStorage.setItem('izakaya-home-v1',%s);localStorage.setItem('__hs','1')}" % json.dumps(json.dumps(seed)))
    act = "(()=>{const b=document.querySelector('.i3key.on[data-i3=act]');return b?b.getAttribute('aria-label'):''})()"

    def island(why):
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, why)
        c.page.evaluate("HOME3.setHour(14)"); c.page.wait_for_timeout(600)

    def go(x, z, want):
        c.page.evaluate("([x,z])=>HOME3.teleport(x,z)", [x, z])
        for _ in range(60):
            c.page.wait_for_timeout(150)
            if want in c.page.evaluate(act):
                r = c.page.evaluate("(()=>{const r=document.querySelector('.i3key.on[data-i3=act]');return Math.min(r.offsetWidth,r.offsetHeight)})()")
                if r < 44:
                    raise AssertionError('「%s」按鈕只有 %spx，手機按不到' % (want, r))
                return
        raise AssertionError('走到 (%s,%s) 沒有出現「%s」，只看到「%s」' % (x, z, want, c.page.evaluate(act)))

    def talk():
        for _ in range(40):
            if not c.page.evaluate("HOME3.quests.talking"):
                return
            c.click('.h3card .qopt, .h3card [data-k=next]', wait=120)
        raise AssertionError('對話一直沒結束')
    try:
        c.open(); c.dismiss_modals(); island('不理任務')
        if c.page.evaluate("HOME3.quests.talking||!!document.querySelector('.h3card.on')"):
            raise AssertionError('一上島就跳視窗，作者要的是放鬆')
        go(10, 52.4, '釣')
        q = c.page.evaluate("HOME3.quests.info()")
        if q['s'] or q['f']:
            raise AssertionError('什麼都沒做，任務卻自己往前了：%s' % q)
        c.page.evaluate("window.name='q'"); c.page.reload(); c.page.wait_for_timeout(1500); c.dismiss_modals(); island('修棧橋')
        tz = c.page.evaluate("HOME3.quests.P.where('taizo')"); go(tz[0] - .4, tz[1] + 1.6, '大造');   # 跟著他家走，不寫死
        c.click(ACT, wait=300); talk()
        for i in range(6):
            go(9.2, 49.4, '棧橋' if i == 0 else '再敲'); c.click(ACT, wait=900)
        for _ in range(40):
            if c.page.evaluate("HOME3.quests.talking"):
                break
            c.page.wait_for_timeout(250)
        talk()
        if c.page.evaluate("HOME3.quests.info().s.pier") != 7:
            raise AssertionError('棧橋敲完六下沒有修好')
        c.page.wait_for_timeout(1200); c.page.evaluate("HOME3.teleport(1.5,51.9)"); c.page.wait_for_timeout(500)
        if abs(c.page.evaluate("HOME3.probe().me.x") - 1.5) > .3:
            raise AssertionError('修好的棧橋走不上去')
        c.page.screenshot(path='/tmp/check-island-quest.png')
        c.page.reload(); c.page.wait_for_timeout(1500); c.dismiss_modals(); island('重開')
        if c.page.evaluate("HOME3.quests.info().s.pier") != 7:
            raise AssertionError('重開之後任務進度不見了')
        m = c.page.evaluate("()=>{const a={q:{s:{pier:7},f:{pw:1}}};homeLifeMerge(a,{q:{s:{pier:3,hat:1},f:{hat:1}}});return a.q}")
        if m != {'s': {'pier': 7, 'hat': 1}, 'f': {'pw': 1, 'hat': 1}}:
            raise AssertionError('兩支手機的任務進度合併錯了：%s' % m)
    finally:
        c.close()


def sc_islandbig(b, base):
    """新版大島（2026/12/10）：花草樹木模型載得進來、自動找路走到沙灘／碼頭／北邊小丘頂（腳踩在地上、碼頭站在木板上）、
    網址加 ?oldisland 退回舊版島也開得起來。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        i3_wait(c, '新版大島')
        if not c.page.evaluate("!!(HOME3.env&&HOME3.env.stats&&Object.keys(HOME3.env.stats).length>20)"):
            raise AssertionError('新版大島的花草樹木模型沒有載進來')
        villages = c.page.evaluate("""() => {
          const t = HOME3.env.terrain;
          const houses = t.children.filter(g => /^village-/.test(g.name));
          const detailed = houses.filter(g => g.children.some(m =>
            m.isMesh && m.geometry.index?.count > 3000 && m.material.vertexColors));
          return {count: houses.length, detail: detailed.length,
            walls: houses.filter(g=>g.children.some(m=>m.material?.map && m.isMesh)).length,
            blocked: houses.filter(g=>!HOME3.blockedAt(g.position.x,g.position.z)).map(g=>g.name),
            routes: [[-169,-68],[-148,-211],[164,-123],[159,4],[0,-305]]
              .map(([x,z])=>HOME3.H(x,z)>0 && HOME3.walkTo(x,z))};
        }""")
        if villages != dict(count=16, detail=16, walls=16, blocked=[], routes=[True]*5):
            raise AssertionError('村屋外觀、碰撞或路線異常 %s' % villages)
        c.page.evaluate("HOME3.setQ(0)")
        for name, x, z, floor in [('沙灘', -4, 34, None), ('碼頭', 10, 51, .3), ('小丘頂', -17, -124, None)]:
            c.page.evaluate("HOME3.walkTo(%s,%s)" % (x, z)); t0 = time.time(); worst = 0
            while time.time() - t0 < 150:
                st = c.page.evaluate("HOME3.walkState()")
                if not st['tgt']: break
                c.page.wait_for_timeout(500)
            st = c.page.evaluate("HOME3.walkState()")
            if st['tgt'] or ((st['x'] - x) ** 2 + (st['z'] - z) ** 2) ** .5 > 2.5:
                raise AssertionError('自動找路走不到%s：停在 %s' % (name, st))
            want = floor if floor is not None else st['g']
            if abs(st['y'] - want) > .02:
                raise AssertionError('走到%s後腳沒有踩在地上：y=%s 應該 %s' % (name, st['y'], want))
            if st['npcFloat'] > .05:
                raise AssertionError('島上有人浮在半空或陷進地裡：%s' % st['npcFloat'])
            c.page.screenshot(path='/tmp/check-islandbig-%s.png' % name)
    finally:
        c.close()
    c = Ctx(b, base).open(q='?oldisland')
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        i3_wait(c, '舊版島（不支援新畫質的裝置）')
        if c.page.evaluate("!!HOME3.env"):
            raise AssertionError('?oldisland 沒有退回舊版島')
    finally:
        c.close()


CROWD = {'phone': {3: (6, 7), 13: (8, 10), 18: (11, 13)}, 'desk': {3: (9, 10), 13: (12, 14), 18: (17, 19)}}


def sc_crowd(b, base):
    """島上的人數（2026/12/26 Harry「人太多了」→「浮動的範圍」）：清晨、白天、傍晚各上島兩次，合計要在範圍內；廣場的來訪玩家最多 2 位；釣魚最多 1 位"""
    for kind, prof in (('phone', None), ('desk', {'viewport': {'width': 1366, 'height': 768}})):
        c = Ctx(b, base, profile=prof)
        c.ctx.add_init_script("window.__h=13;const G=Date.prototype.getHours;Date.prototype.getHours=function(){return window.__h!=null?window.__h:G.call(this)}")
        try:
            c.open(); c.dismiss_modals()
            c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now()")
            c.page.evaluate("localStorage.setItem('izakaya-home-guests',JSON.stringify({d:frDay(),a:[...Array(20)].map((_,i)=>({id:'g'+i,name:'店長'+i,days:i+1,best:1000*i,dex:i}))}))")
            for h, (lo, hi) in CROWD[kind].items():
                for _ in range(2):
                    c.page.evaluate("h=>{window.__h=h;closeModal();coopPanel()}", h); c.page.wait_for_timeout(400)
                    c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, '去我的島')
                    q = c.page.evaluate("HOME3.crowdInfo()"); n = q['guests'] + q['regulars'] + q['want']
                    print('   ', kind, h, '點', n, q)
                    if not lo <= n <= hi: raise AssertionError('%s %d 點應該有 %d～%d 個人，現在 %d：%s' % (kind, h, lo, hi, n, q))
                    if q['plaza'] > 2 or q['fish'] > 1: raise AssertionError('來訪玩家擠在一起：%s' % q)
                    mx = c.page.evaluate("()=>{const W=HOME3.walkers,w=W.want();let m=0;for(let i=0;i<6000;i++){W.update(.04);m=Math.max(m,W.live.length)}return [w,W.want(),m]}")
                    if mx[2] > mx[0] or mx[0] != mx[1]: raise AssertionError('同一時段路人人數不該一直變或超過：%s' % mx)
                    c.page.click('.home3 [data-i3=menu]'); c.page.wait_for_timeout(300); c.page.click('.home3 .czm [data-act=h3back]'); c.page.wait_for_timeout(600)
            if c.errors: raise AssertionError('程式錯誤：%s' % c.errors[:3])
        except Exception:
            c.page.screenshot(path='/tmp/check-fail.png'); raise
        finally:
            c.close()


def sc_townbuttons(b, base):
    """星燈鎮每個能做事的地方，浮出來的都要是同一種圓鈕（2027/1/1 Harry「有些功能性按鈕沒有一樣的規格」）。真的走到、量大小位置、並排不重疊。"""
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}, 'has_touch': True, 'is_mobile': True}); P = c.page; E = P.evaluate
    c.open(); c.dismiss_modals()
    E("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
    P.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, 'townbuttons', 240000)
    odd = """[...document.querySelectorAll('.home3 button')].filter(e=>e.offsetParent&&!e.closest('.i3hud,.i3side,.i3dia,.czm,.h3card,.walkSheet')&&getComputedStyle(e).visibility!='hidden'&&!/\\b(i3key|fkb|i3jump)\\b/.test(e.className)).map(e=>e.className+' '+e.textContent)"""
    keys = "[...document.querySelectorAll('.i3key.on')].map(e=>{const r=e.getBoundingClientRect();return [e.textContent,r.x,r.y,r.width,r.height]})"
    sites = E("HOME3.walkSites")
    want = ['餵羊', '搖樹', '收稻', '讀信', '看螢火', '泡腳', '添柴', '拍鳥', '躺下', '滑翔']
    spots = [(x, z, w) for (x, z), w in zip(sites, want)] + [(165, 35, '划船'), (0, -322.4, '望遠鏡'), (9.2, 50.4, '釣魚'), (49, 2.6, '釣魚')]
    for x, z, w in spots:
        E("([x,z])=>HOME3.teleport(x,z)", [x, z])
        try: P.wait_for_function("w=>[...document.querySelectorAll('.i3key.on')].some(e=>e.textContent===w)", arg=w, timeout=40000)
        except Exception: raise AssertionError('走到「%s」沒有圓鈕，只有 %s' % (w, E(keys)))
        P.wait_for_timeout(700)   # 等浮出的動畫放完再量
        ks = E(keys); assert not E(odd), '「%s」旁邊有不照規格的按鈕：%s' % (w, E(odd))
        assert len(ks) <= 2 and all(k[3] >= 60 and k[1] > 400 and k[2] > 80 and k[2] + k[4] < 390 for k in ks), '圓鈕大小或位置不對：%s' % ks
        if len(ks) == 2: assert abs(ks[0][1] - ks[1][1]) >= 64, '兩顆圓鈕疊在一起：%s' % ks
    assert not c.errors, c.errors[:3]


def sc_summit(b, base):
    """山頂觀星（2026/12/31）：真的點「看望遠鏡」「躺下」；白天找到家、晚上連成星座、流星許願、離開後都還原。"""
    c = Ctx(b, base, profile={'viewport': {'width': 844, 'height': 390}}); P = c.page
    c.open(); c.dismiss_modals()
    P.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
    P.wait_for_timeout(400); c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, 'summit', 240000)
    pr = lambda: P.evaluate('HOME3.stars.probe()'); aim = lambda q: P.evaluate('([x,y])=>HOME3.stars.aim(x,y)', q)
    door = lambda: P.locator('.i3key.on[data-i3=walk]').click()
    P.evaluate('HOME3.setHour(14);HOME3.teleport(0,-322.4)'); P.wait_for_timeout(3000); door(); P.wait_for_timeout(1500)
    q = pr(); assert q['on'] and not q['night'], '白天的望遠鏡沒打開'
    aim(q['spots'][0][1:3]); P.wait_for_function("HOME3.stars.probe().sights.includes('自己的家')", timeout=40000)
    P.locator('.starHud button').click(); P.wait_for_timeout(800); assert not pr()['on'] and not P.locator('.islandTrip').count(), '離開望遠鏡後畫面沒還原'
    P.evaluate('HOME3.setHour(21)'); P.wait_for_timeout(2000); door(); P.wait_for_timeout(1200)
    q = pr(); assert q['night'] and len(q['sets']) == 3, '晚上的望遠鏡沒有星座'
    aim(q['sets'][0][1]); P.wait_for_function('HOME3.stars.probe().stars.length===1', timeout=40000)
    P.keyboard.press('Escape'); P.wait_for_timeout(800); assert not pr()['on'], 'Esc 離不開望遠鏡'
    P.evaluate('HOME3.teleport(-5.9,-321.9)'); P.wait_for_timeout(2500); P.locator('button:visible', has_text='躺下').first.click(); P.wait_for_timeout(3500)
    assert pr()['lie'], '野餐墊躺不下去'
    for _ in range(300):
        m = pr()['meteor']
        if m and .2 < m['f'] < .8: P.mouse.click(420, 150)
        if pr()['wishes']: break
        P.wait_for_timeout(90)
    assert pr()['wishes'] == 1, '流星點了沒有許到願'
    P.locator('button:visible', has_text='起來').first.click(); P.wait_for_timeout(1200); assert not pr()['lie'], '起不來'


def sc_home3d(b, base):
    """我的店（3D）：一般玩家看不到入口；作者從多人模式真實點擊進去 → 布置（買行燈、拖曳、放好）→ 錢包扣錢、本機存檔有記到；
    點收銀台收錢；關掉再打開布置還在；逛示範店：點店長、去留言板。按鈕實際大小至少 44px。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:'player@example.com',uid:'h3-player',name:'p',photo:''};CL.isStaff=false;if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        if c.has('.modal [data-act=h3open]'):
            raise AssertionError('一般玩家在多人模式看到了「我的店」入口（應該只有作者和管理員）')
        c.page.evaluate("closeModal();CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};coopPanel()")
        c.page.wait_for_timeout(400)
        # 來訪的玩家（2026/12/23）：名單當天已存在本機就不再讀資料庫；要真的站在島上，自己不能出現
        c.page.evaluate("localStorage.setItem('izakaya-home-guests',JSON.stringify({d:frDay(),a:[{id:'h3-admin',name:'自己'}].concat([...Array(12)].map((_,i)=>({id:'g'+i,name:'店長'+i,days:i+1,best:1000*i,dex:i})))}))")
        c.click('.modal [data-act=h3open]', wait=300)
        ip = i3_wait(c, '去我的島')
        gs = c.page.evaluate("HOME3.guestInfo().map(g=>g.n)")
        if not 3 <= len(gs) <= 6 or '自己' in gs:
            raise AssertionError('來訪的玩家應該有 3～6 位（手機，crowd.js）且不含自己：%s' % gs)
        fire = min(5, len(gs) - c.page.evaluate("HOME3.crowdInfo().fish"))   # 釣魚的那位不去營火
        # 西灘營火（2026/12/23）：晚上訪客（最多 5 位）過去圍坐、留位子給玩家；天亮全部回原位
        c.page.evaluate("HOME3.setHour(13)"); c.page.wait_for_timeout(2500)
        c.page.evaluate("HOME3.teleport(-60,37.2);HOME3.setHour(21)")   # 玩家先站到營火旁，訪客從附近走進來，不用從鎮上走一分鐘
        for _ in range(60):
            c.page.wait_for_timeout(1000); cp = c.page.evaluate("HOME3.camp()")
            if len(cp['crew']) == fire and all(q['act'] == 'sit' for q in cp['crew']): break
        else: raise AssertionError('晚上營火旁應該坐 %d 位訪客：%s' % (fire, cp))
        if cp['free'] < 4: raise AssertionError('營火旁沒有留位子給玩家：%s' % cp)
        # 營火旁自己動手（2026/12/23）：烤糰子、丟木柴、拍合照，三顆按鈕都要真的按得動
        c.page.evaluate("HOME3.teleport(-60,37.2)"); c.page.wait_for_timeout(1500)
        def camp_btn(k):
            r = c.page.evaluate("k=>{const b=document.querySelector('[data-i3='+k+']').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2,b.height]}", k)
            if r[2] < 44: raise AssertionError('營火按鈕 %s 看不到或太小：%s' % (k, r))
            c.page.mouse.click(r[0], r[1])
        def camp_wait(js, msg, n=40):
            for _ in range(n):
                c.page.wait_for_timeout(500)
                if c.page.evaluate(js): return
            raise AssertionError('%s：%s' % (msg, c.page.evaluate("HOME3.fun()")))
        camp_btn('cfdango'); camp_wait("HOME3.fun().k>.12", '坐下後糰子沒有開始烤')
        c.page.evaluate("HOME3.funTest.k(1.4)"); camp_btn('cfdango'); camp_wait("HOME3.fun().k===null", '糰子吃不掉')
        camp_btn('cfwood'); camp_wait("HOME3.fun().logs>=1&&HOME3.fun().size>1.05", '丟木柴後火沒有變大')
        camp_btn('cfphoto'); camp_wait("!!window.__campPhoto&&!!document.querySelector('#shcOv.ready .shcpic img')", '合照沒有拍出來', 80)
        c.page.evaluate("document.querySelector('#shcOv [data-shc=x]').click();document.querySelector('[data-i3=cfup]').click()")
        c.page.evaluate("HOME3.teleport(0,11.5);HOME3.setYaw(.35);HOME3.setHour(13)")
        for _ in range(40):
            c.page.wait_for_timeout(1000); cp = c.page.evaluate("HOME3.camp()")
            if not cp['crew']: break
        else: raise AssertionError('天亮後訪客沒有離開營火：%s' % cp)
        # 效能（2026/11/26 島上很卡：一幀畫一千多次）：不會動的零件要合併，一幀的 draw call 不能爆量
        # 陰影每 0.5 秒重畫一次（那一幀 draw call 會多一倍），所以取樣 12 幀取最少的，量的是一般幀
        calls = min(c.page.evaluate("HOME3.probe().calls") for _ in range(12) if c.page.wait_for_timeout(90) or True)
        if calls > 400:
            raise AssertionError('我的島一幀畫了 %s 次（draw call），手機會卡；新加的零件要經過 mergeStatic 合併' % calls)
        # 風格標準（docs/ISLAND_STYLE.md）：常用的六樣不用開選單；每顆按得到、夠大、互不蓋住
        i3_hud(c)
        c.click('.home3 [data-i3=menu]', wait=300)
        acts = c.page.evaluate("[...document.querySelectorAll('.czm button')].map(b=>{const r=b.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [b.dataset.i3||b.dataset.act,r.height>=44&&r.width>=44&&r.bottom<=innerHeight&&r.right<=innerWidth&&b.contains(t)]})")
        if [k for k, ok in acts if not ok] or {'invite', 'avatar', 'h3back'} != {k for k, _ in acts}:
            raise AssertionError('選單的功能不對或有按鈕按不到：%s' % acts)
        # 好友很多時「邀朋友」視窗要整個在畫面裡、關得掉（2026/12/26 作者的視窗長出畫面，只能關遊戲）
        bad = c.page.evaluate('''async()=>{const o=[FR.data,FR.t,CL.user];CL.user=CL.user||{uid:'u0'};FR.data={fl:{},lbs:{},on:{},gifts:{},pend:[]};for(let i=0;i<25;i++){FR.data.fl['f'+i]=1;FR.data.lbs['f'+i]={name:'好友'+i};FR.data.on['f'+i]={t:Date.now()}}FR.data.fl.off=1;FR.data.lbs.off={name:'不在'};FR.t=Date.now();
          await tgAsk();const r=document.querySelector('.tgbox').getBoundingClientRect(),n=document.querySelectorAll('.tgls>div').length;tgClose();[FR.data,FR.t,CL.user]=o;return n===25&&r.top>=0&&r.bottom<=innerHeight?'':[n,r.top,r.bottom,innerHeight].join()}''')
        if bad: raise AssertionError('邀朋友視窗超出畫面：%s' % bad)
        c.click('.home3 [data-i3=menu]', wait=200)
        c.page.screenshot(path='/tmp/check-island-hud.png')
        # 拖曳畫面要轉鏡頭（不是走路）
        ip = c.page.evaluate("(()=>{const p=HOME3.probe();delete p.npcs;return p})()")   # 拖曳前那一刻（前面有傳送過，不能拿出生點比）
        y0 = ip['yaw']; cvb = c.page.locator('.home3 canvas.twcv').bounding_box()
        c.page.mouse.move(cvb['x'] + cvb['width'] * .5, cvb['y'] + cvb['height'] * .6); c.page.mouse.down()
        for k in range(1, 9):
            c.page.mouse.move(cvb['x'] + cvb['width'] * .5 + k * 25, cvb['y'] + cvb['height'] * .6); c.page.wait_for_timeout(30)
        c.page.mouse.up(); c.page.wait_for_timeout(500)
        ip2 = c.page.evaluate("(()=>{const p=HOME3.probe();delete p.npcs;return p})()")
        if abs(ip2['yaw'] - y0) < .3 or ip2['me'] != ip['me']:
            raise AssertionError('島上拖曳沒有轉鏡頭（或角色跑掉了）：yaw %s→%s me %s→%s' % (y0, ip2['yaw'], ip['me'], ip2['me']))
        # 第三人稱往下拖要能把鏡頭壓低、抬頭看遠方（2026/11/26 原本最低只到 .22）
        c.page.mouse.move(cvb['x'] + cvb['width'] * .5, cvb['y'] + cvb['height'] * .8); c.page.mouse.down()
        for k in range(1, 13):
            c.page.mouse.move(cvb['x'] + cvb['width'] * .5, cvb['y'] + cvb['height'] * .8 - k * 15); c.page.wait_for_timeout(30)
        c.page.mouse.up(); c.page.wait_for_timeout(900)
        pt = c.page.evaluate("HOME3.probe().pitch")
        if pt > .12:
            raise AssertionError('第三人稱沒辦法把鏡頭壓低抬頭：pitch=%s' % pt)
        c.page.screenshot(path='/tmp/check-island-lowpitch.png')
        c.page.evaluate("HOME3.setPitch(.6)"); c.page.wait_for_timeout(300)
        # 第一人稱／第三人稱切換：真實點擊「👁 第一人稱」→ 鏡頭進到眼睛高度；再點一次切回來
        i3m(c, 'fp', wait=900)
        p = c.page.evaluate("HOME3.probe()")
        if not p.get('fp') or p.get('fpK', 0) < .9:
            raise AssertionError('按「第一人稱」後沒有切換：fp=%s fpK=%s' % (p.get('fp'), p.get('fpK')))
        c.page.screenshot(path='/tmp/check-island-fp.png')
        # 第一人稱看別人：紙片人要正面對著鏡頭，不能轉成側面變一條線（2026/11/26 使用者回報人不見了）
        for yy in (0, 1.57, 3.14, 4.71):
            c.page.evaluate("HOME3.setYaw(%s)" % yy); c.page.wait_for_timeout(500)
            w = c.page.evaluate("HOME3.probe().npcW")
            if w is not None and w < 12:
                raise AssertionError('第一人稱看到的人變成一條線（寬 %s px），紙片人沒轉向鏡頭' % w)
        i3m(c, 'fp', wait=900)
        p = c.page.evaluate("HOME3.probe()")
        if p.get('fp') or p.get('fpK', 1) > .1:
            raise AssertionError('再按一次沒有切回第三人稱：fp=%s fpK=%s' % (p.get('fp'), p.get('fpK')))
        # 廣場中間：沿著噴水池斜角繞圈（真實按鍵）不能卡住（2026/11/24 噴水池用方形碰撞，斜角處走不動）
        for sx, sz, keys in [(-3.2, -3.2, ['w', 'd']), (3.2, 3.2, ['s', 'a']), (3.2, -3.2, ['s', 'd'])]:
            c.page.evaluate("HOME3.teleport(%s,%s);HOME3.setYaw(0)" % (sx, sz)); c.page.wait_for_timeout(300)
            p0 = c.page.evaluate("HOME3.probe().me")
            for k in keys: c.page.keyboard.down(k)
            c.page.wait_for_timeout(900)
            for _ in range(8):   # 3D 角色讓無頭瀏覽器畫得慢、一樣時間走得比較短：多給一點時間，量的是「卡不卡住」不是速度（2026/11/29）
                p1 = c.page.evaluate("HOME3.probe().me")
                if ((p1['x'] - p0['x']) ** 2 + (p1['z'] - p0['z']) ** 2) ** .5 >= 1.5: break
                c.page.wait_for_timeout(250)
            for k in keys: c.page.keyboard.up(k)
            c.page.wait_for_timeout(200)
            p1 = c.page.evaluate("HOME3.probe().me")
            if ((p1['x'] - p0['x']) ** 2 + (p1['z'] - p0['z']) ** 2) ** .5 < 1.5:
                raise AssertionError('廣場噴水池旁按 %s 走不動（卡住）：%s → %s' % ('+'.join(keys), p0, p1))
        # 側邊長椅（轉 90 度）旁邊要能沿著長椅走過去，不能被看不見的牆擋住
        c.page.evaluate("HOME3.teleport(-5.5,1.6);HOME3.setYaw(0)"); c.page.wait_for_timeout(300)
        p0 = c.page.evaluate("HOME3.probe().me"); c.page.keyboard.down('a'); c.page.wait_for_timeout(500)
        for _ in range(8):   # 同上：等走夠遠，量的是有沒有被擋住
            if p0['x'] - c.page.evaluate("HOME3.probe().me")['x'] >= 1.2: break
            c.page.wait_for_timeout(200)
        c.page.keyboard.up('a'); c.page.wait_for_timeout(200)
        p1 = c.page.evaluate("HOME3.probe().me")
        if p0['x'] - p1['x'] < 1.2:
            raise AssertionError('廣場左側長椅後面有看不見的牆（往左走不過去）：%s → %s' % (p0, p1))
        c.page.evaluate("HOME3.teleport(0,11.5)"); c.page.wait_for_timeout(300)
        # 房子外觀：換成圓拱屋頂、藍色牆
        i3m(c, 'edit', wait=600)
        c.click('.home3 [data-i3=tab][data-k=roof]', wait=200)
        c.click('.home3 [data-i3=opt][data-v=round]', wait=200)
        c.click('.home3 [data-i3=tab][data-k=wall]', wait=200)
        c.click('.home3 [data-i3=opt][data-v="#6fb6ea"]', wait=200)
        c.click('.home3 [data-i3=done]', wait=1200)
        ex = c.page.evaluate("(JSON.parse(localStorage.getItem('izakaya-home-v1')||'{}').ex)||null")
        if not ex or ex.get('roof') != 'round' or ex.get('wall') != '#6fb6ea':
            raise AssertionError('房子外觀改了之後沒有存到：%s' % ex)
        # 自己的家：家具目錄是住家用的（客廳分頁），買一盞立燈、放好，存在 data.home
        # 走到自家門前：門上方浮出「🚪 開門」，真實點擊它 → 開門進屋
        c.page.evaluate("HOME3.teleport(-15,-4.2);HOME3.setYaw(0)"); c.page.wait_for_timeout(1200)
        ip = c.page.evaluate("(()=>{const p=HOME3.probe();delete p.npcs;return p})()")
        if '開門' not in ip.get('door', '') or not ip.get('doorXY'):
            raise AssertionError('走到自己家門前沒有出現「🚪 開門」：%s' % ip.get('door'))
        c.page.mouse.click(ip['doorXY']['x'], ip['doorXY']['y'])
        p = h3_wait(c, '點「開門」進屋', limit=30000)
        if not any(i['k'] == 'sofa' for i in p['items']) or any(i['k'] == 'register' for i in p['items']):
            raise AssertionError('家裡的預設家具不對（應該有沙發、沒有收銀台）：%s' % [i['k'] for i in p['items']])
        # 家具 3D 模型（Kenney，打包在 home3d 裡）：沙發、床、冰箱這些要真的換成模型，不是退回程式畫的方塊
        km = {i['k'] for i in p['items'] if i.get('km')}
        for k in ('sofa', 'bed', 'fridge'):
            if any(i['k'] == k for i in p['items']) and k not in km:
                raise AssertionError('家裡的「%s」沒有用 3D 模型（模型沒載入？）：%s' % (k, sorted(km)))
        # 第一人稱在家裡：要有天花板（不能看到天空）、門口有門板，人走近門會打開、走遠會關上
        c.click('.home3 [data-h3=fp]', wait=1500)
        c.page.evaluate("HOME3.teleport(5,2);HOME3.setYaw(3.14)"); c.page.wait_for_timeout(1500)
        q = h3_probe(c)
        if not q.get('ceil') or q.get('door') is None or q['door'] > .2:
            raise AssertionError('第一人稱在家裡：天花板沒出現或門沒關好：ceil=%s door=%s' % (q.get('ceil'), q.get('door')))
        c.page.evaluate("HOME3.teleport(5,6.8)"); c.page.wait_for_timeout(1500)
        q = h3_probe(c)
        if (q.get('door') or 0) < 1.2:
            raise AssertionError('第一人稱走到門口，門沒有打開：door=%s' % q.get('door'))
        c.click('.home3 [data-h3=fp]', wait=1200)
        c.page.evaluate("HOME3.teleport(5,4)"); c.page.wait_for_timeout(800)
        if h3_probe(c).get('ceil'):
            raise AssertionError('切回第三人稱後天花板沒有拿掉（會擋住俯視畫面）')
        c.click('.home3 [data-h3=build]', wait=1200)
        if not c.has('.home3 [data-h3=cat][data-k=liv]') or c.has('.home3 [data-h3=cat][data-k=tbl]'):
            raise AssertionError('家裡的布置分頁應該是住家家具（客廳、臥室…），不是店裡的')
        c.click('.home3 [data-h3=cat][data-k=liv]', wait=500)
        c.click('.home3 [data-h3=item][data-k=flamp]', wait=300)
        c.click('.home3 [data-h3=buyok]', wait=600)
        if c.has('.home3 [data-h3=ok]:disabled'):
            c.click('.home3 [data-h3=rot]', wait=200)
        c.click('.home3 [data-h3=ok]', wait=300)
        # 擴建：改裝分頁 → 📐 擴建到 12×9 → 買下 → 室內重開、變大、扣錢
        c.page.evaluate("(()=>{const g=load();if((g.coins||0)<80000){g.coins=200000;lsSet(KEY,JSON.stringify(g))}})()")
        c0 = c.page.evaluate("load().coins")
        c.click('.home3 [data-h3=cat][data-k=reno]', wait=500)
        c.click('.home3 [data-h3=expand]', wait=300)
        c.click('.home3 [data-h3=buyok]', wait=2500)
        h3_wait(c, '擴建後重開')
        hz = c.page.evaluate("(JSON.parse(localStorage.getItem('izakaya-home-v1')||'{}').home||{}).sz")
        if hz != 1 or c.page.evaluate("load().coins") != c0 - 50000:
            raise AssertionError('擴建沒有存到或沒扣 ¥50,000：sz=%s coins %s→%s' % (hz, c0, c.page.evaluate("load().coins")))
        hs = c.page.evaluate("(JSON.parse(localStorage.getItem('izakaya-home-v1')||'{}').home)||null")
        if not hs or sum(1 for e in hs['it'] if e[0] == 'flamp') < 2:
            raise AssertionError('家裡買的立燈沒有存到 data.home：%s' % (hs and [e[0] for e in hs['it']]))
        # 家裡也能切第一人稱／第三人稱：頂部 👁 按鈕真實點擊 → 鏡頭進到眼睛高度、看不到自己；再點一次切回來
        c.click('.home3 [data-h3=fp]', wait=1000)
        p = h3_probe(c)
        if not p.get('fp') or p.get('fpK', 0) < .9:
            raise AssertionError('家裡按 👁 沒有切到第一人稱：fp=%s fpK=%s' % (p.get('fp'), p.get('fpK')))
        c.page.screenshot(path='/tmp/check-house-fp.png')
        c.click('.home3 [data-h3=fp]', wait=1000)
        p = h3_probe(c)
        if p.get('fp') or p.get('fpK', 1) > .1:
            raise AssertionError('家裡再按一次沒有切回第三人稱：fp=%s fpK=%s' % (p.get('fp'), p.get('fpK')))
        c.click('.home3 [data-h3=exit]', wait=300)
        i3_wait(c, '從家裡出門')
        p = i3_enter(c, '走進島上的居酒屋（我的店）')
        if not p['items'] or not any(i['k'] == 'register' for i in p['items']):
            raise AssertionError('新開的店沒有預設家具／收銀台：%s' % p['items'])
        for bt in c.page.locator('.home3 .h3hud button').all():
            bb = bt.bounding_box()
            if not bb or bb['height'] < 44 or bb['width'] < 44:
                raise AssertionError('我的店的按鈕太小（實際 px）：%s' % bb)
        coins0 = c.page.evaluate("load().coins")
        # 布置：買一個行燈，拖到 (8,6)，放好
        c.click('.home3 [data-h3=build]', wait=1200)
        c.click('.home3 [data-h3=cat][data-k=lit]', wait=600)
        c.click('.home3 [data-h3=item][data-k=andon]', wait=300)
        c.click('.home3 [data-h3=buyok]', wait=600)
        p = h3_probe(c)
        if not p['sel'] or p['sel']['k'] != 'andon':
            raise AssertionError('買了行燈之後沒有拿出來擺（沒有選取）：%s' % p['sel'])
        if c.page.evaluate("load().coins") != coins0 - 6000:
            raise AssertionError('買行燈沒有從遊戲錢包扣 ¥6,000（%s → %s）' % (coins0, c.page.evaluate("load().coins")))
        it = [i for i in p['items'] if i['k'] == 'andon'][0]
        # 買完的家具要在畫面裡（2026/11/26 使用者回報買完要到處找）：鏡頭會移過去，等它到位後要在家具面板上方的可見區域
        c.page.wait_for_timeout(1200)
        p = h3_probe(c); it = [i for i in p['items'] if i['k'] == 'andon'][0]
        cvb = c.page.locator('.home3 canvas.twcv').bounding_box(); bpb = c.page.locator('.home3 .h3bp').bounding_box()
        if not (cvb['x'] + 20 < it['x'] < cvb['x'] + cvb['width'] - 20 and cvb['y'] + 20 < it['y'] < bpb['y'] - 10):
            c.page.screenshot(path='/tmp/check-fail.png')
            raise AssertionError('買完的行燈不在畫面可見區域（被面板蓋住或在畫面外）：%s 面板頂 %s' % (it, bpb['y']))
        # 快速拖（沒有長按）家具＝移動視角（2026/11/27 原本是轉鏡頭），家具不能被移動（2026/11/26 改成長按才拖）
        if not c.page.locator('.home3 [data-h3=ok]').is_disabled():
            c.click('.home3 [data-h3=ok]', wait=300)
        grid = "HOME3.data().it.filter(e=>e[0]==='andon').map(e=>[e[1],e[2]])"
        g0 = c.page.evaluate(grid); p = h3_probe(c); y0 = p['yaw']
        it = [i for i in p['items'] if i['k'] == 'andon'][0]
        c.page.mouse.move(it['x'], it['y']); c.page.mouse.down()
        for k in range(1, 9):
            c.page.mouse.move(it['x'] + k * 20, it['y']); c.page.wait_for_timeout(20)
        c.page.mouse.up(); c.page.wait_for_timeout(600)
        cam0 = p['cam']; c.page.wait_for_timeout(600); p = h3_probe(c)
        if p['cam']['x'] > cam0['x'] - .8 or abs(p['yaw'] - y0) > .05 or c.page.evaluate(grid) != g0:
            raise AssertionError('布置時在家具上快速往右拖（沒長按）應該移動視角、不轉向、不移動家具：cam %s→%s yaw %s→%s 位置 %s→%s' % (cam0, p['cam'], y0, p['yaw'], g0, c.page.evaluate(grid)))
        # 往下拖空地：視角往房間深處移
        cvb = c.page.locator('.home3 canvas.twcv').bounding_box(); cam0 = p['cam']
        sx, sy_ = cvb['x'] + cvb['width'] * .72, cvb['y'] + cvb['height'] * .2
        # 起點要真的是空地：離每件家具都遠一點（畫面很忙時，按在家具上拖得慢會被當成長按拿起來）
        its = [(i['x'], i['y']) for i in h3_probe(c)['items']]
        for fx in (.72, .6, .84, .5, .9, .4):
            for fy in (.2, .3, .12, .4):
                x_, y_ = cvb['x'] + cvb['width'] * fx, cvb['y'] + cvb['height'] * fy
                if all(((x_ - a) ** 2 + (y_ - b2) ** 2) ** .5 > 70 for a, b2 in its): sx, sy_ = x_, y_; break
            else: continue
            break
        c.page.mouse.move(sx, sy_); c.page.mouse.down()
        for k in range(1, 9):
            c.page.mouse.move(sx, sy_ + k * 10); c.page.wait_for_timeout(20)
        c.page.mouse.up(); c.page.wait_for_timeout(900); p = h3_probe(c)
        for _ in range(10):   # 3D 角色（2026/11/29）讓無頭瀏覽器的軟體繪圖變慢，鏡頭滑過去要多等幾幀；量的是方向，不是速度
            if p['cam']['z'] <= cam0['z'] - .5: break
            c.page.wait_for_timeout(400); p = h3_probe(c)
        if p['cam']['z'] > cam0['z'] - .5:
            raise AssertionError('布置時往下拖空地，視角沒有往房間深處移：%s→%s' % (cam0, p['cam']))
        # 轉方向直接用兩指（2026/11/27 使用者要求不要 ⟲⟳ 按鈕）：真實雙指觸控，畫面要跟著手指同方向轉，跨過 180° 也不能多轉一圈
        if c.page.locator('.home3 [data-h3=camL], .home3 [data-h3=camR], .home3 .h3cam').count():
            raise AssertionError('⟲⟳ 轉向按鈕應該已經刪掉')
        cdp = c.page.context.new_cdp_session(c.page)
        mx, my = cvb['x'] + cvb['width'] * .5, cvb['y'] + cvb['height'] * .3
        def pts(deg):
            a = math.radians(deg); dx, dy = 70 * math.cos(a), 70 * math.sin(a)
            return [{'x': mx - dx, 'y': my - dy, 'id': 1}, {'x': mx + dx, 'y': my + dy, 'id': 2}]
        ang = "(()=>{const c=HOME3.probe().cam,a=HOME3.px(c.x,0,c.z),b=HOME3.px(c.x+1,0,c.z);return Math.atan2(b.y-a.y,b.x-a.x)})()"
        for start, turn in ((0, 45), (170, 30), (0, -45)):
            c.page.wait_for_timeout(700); y1 = h3_probe(c)['yaw']; s0 = c.page.evaluate(ang)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': pts(start)})
            for k in range(1, 9):
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': pts(start + turn * k / 8)}); c.page.wait_for_timeout(30)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
            c.page.wait_for_timeout(900)
            dyaw = h3_probe(c)['yaw'] - y1; d = c.page.evaluate(ang) - s0
            d = math.atan2(math.sin(d), math.cos(d))
            if not .3 < abs(dyaw) < 1.2 or d * turn <= 0:
                raise AssertionError('兩指轉 %s°（起點 %s°）畫面沒有跟著同方向轉：yaw 變 %.2f、畫面轉 %.2f' % (turn, start, dyaw, d))
        c.page.screenshot(path='/tmp/check-home3d-pan.png')
        # 拿著行燈停在畫面左邊緣：視角要自己跟過去
        c.click('.home3 [data-h3=done]', wait=300); c.click('.home3 [data-h3=build]', wait=1200)
        c.page.evaluate("HOME3.setYaw(%s)" % y0); c.page.wait_for_timeout(700)
        p = h3_probe(c); it = [i for i in p['items'] if i['k'] == 'andon'][0]; cam0 = p['cam']
        c.page.mouse.move(it['x'], it['y']); c.page.mouse.down(); c.page.wait_for_timeout(600)
        for k in range(1, 9):
            c.page.mouse.move(it['x'] + (cvb['x'] + 12 - it['x']) * k / 8, it['y']); c.page.wait_for_timeout(20)
        c.page.wait_for_timeout(900); p = h3_probe(c)
        c.page.mouse.up(); c.page.wait_for_timeout(300)
        if p['cam']['x'] > cam0['x'] - .5:
            raise AssertionError('拿著家具停在左邊緣，視角沒有跟著移：%s→%s' % (cam0, p['cam']))
        c.click('.home3 [data-h3=done]', wait=300); c.click('.home3 [data-h3=build]', wait=1200)
        c.page.evaluate("HOME3.setYaw(%s)" % y0); c.page.wait_for_timeout(700)
        g0 = c.page.evaluate(grid)
        # 長按 0.35 秒後才拖得動：按住 0.6 秒再拖到 (8.5,6.5)
        p = h3_probe(c); it = [i for i in p['items'] if i['k'] == 'andon'][0]
        tg = c.page.evaluate("HOME3.px(8.5,0,6.5)")
        c.page.mouse.move(it['x'], it['y']); c.page.mouse.down(); c.page.wait_for_timeout(600)
        for k in range(1, 13):
            c.page.mouse.move(it['x'] + (tg['x'] - it['x']) * k / 12, it['y'] + (tg['y'] - it['y']) * k / 12); c.page.wait_for_timeout(30)
        c.page.mouse.up(); c.page.wait_for_timeout(400)
        p = h3_probe(c)
        if not p['sel'] or p['sel']['k'] != 'andon' or abs(p['sel']['x'] - 8) > 1 or abs(p['sel']['z'] - 6) > 1:
            c.page.screenshot(path='/tmp/check-fail.png')
            raise AssertionError('長按後拖曳行燈沒有拖到 (8,6) 附近（或選取不見了）：%s' % p['sel'])
        moved = p['sel']
        # 已選取（綠框）的家具不用長按，直接拖就要跟著走、鏡頭不能轉（2026/11/26 管理員回報拖不動）
        # 家具剛好在「旋轉／收起來」按鈕底下時，先轉一下鏡頭讓它露出來
        for yw in (0, .35, -.35, .7, -.7):
            c.page.evaluate("HOME3.setYaw(%s)" % yw); c.page.wait_for_timeout(700)
            p = h3_probe(c); it = [i for i in p['items'] if i['k'] == 'andon'][0]
            if c.page.evaluate("document.elementFromPoint(%s,%s).tagName" % (it['x'], it['y'])) == 'CANVAS':
                break
        y1 = p['yaw']
        tg = c.page.evaluate("HOME3.px(%s,0,%s)" % (moved['x'] - .5, moved['z'] + .5))
        c.page.mouse.move(it['x'], it['y']); c.page.mouse.down()
        for k in range(1, 9):
            c.page.mouse.move(it['x'] + (tg['x'] - it['x']) * k / 8, it['y'] + (tg['y'] - it['y']) * k / 8); c.page.wait_for_timeout(20)
        c.page.mouse.up(); c.page.wait_for_timeout(400)
        p = h3_probe(c)
        if not p['sel'] or p['sel']['x'] == moved['x'] or abs(p['yaw'] - y1) > .05:
            c.page.screenshot(path='/tmp/check-fail.png')
            raise AssertionError('已選取的行燈直接拖沒有移動：%s → %s yaw %s→%s' % (moved, p['sel'], y1, p['yaw']))
        moved = p['sel']
        c.click('.home3 [data-h3=rot]', wait=200)
        if c.page.locator('.home3 [data-h3=ok]').is_disabled():
            c.click('.home3 [data-h3=rot]', wait=200)
        c.click('.home3 [data-h3=ok]', wait=300)
        # 桌上的料理：點一下選取，再直接拖到隔壁那格桌面（用桌面高度算位置，不能掉到地板）
        beers = [i for i in h3_probe(c)['items'] if i['k'] == 'beer']
        if beers:
            b0 = beers[0]; c.page.evaluate("HOME3.setYaw(0)"); c.page.wait_for_timeout(600)
            b0 = [i for i in h3_probe(c)['items'] if i['k'] == 'beer' and i['x'] and i['z'] == b0['z'] and i['x'] == i['x']][0]
            h3_tap(c, b0['x'], b0['y']); c.page.wait_for_timeout(900)
            sel = h3_probe(c)['sel']
            if sel and sel['k'] == 'beer':
                it = [i for i in h3_probe(c)['items'] if i['k'] == 'beer' and i['x'] is not None and i['z'] == sel['z']][0]
                p0 = c.page.evaluate("HOME3.px(%s,.74,%s)" % (sel['x'] + .5, sel['z'] + .5))
                p1 = c.page.evaluate("HOME3.px(%s,.74,%s)" % (sel['x'] + 1.5, sel['z'] + .5))
                c.page.mouse.move(p0['x'], p0['y']); c.page.mouse.down()
                for k in range(1, 9):
                    c.page.mouse.move(p0['x'] + (p1['x'] - p0['x']) * k / 8, p0['y'] + (p1['y'] - p0['y']) * k / 8); c.page.wait_for_timeout(20)
                c.page.screenshot(path='/tmp/check-beer.png')
                c.page.mouse.up(); c.page.wait_for_timeout(400)
                s2 = h3_probe(c)['sel']
                if not s2 or s2['k'] != 'beer' or s2['x'] != sel['x'] + 1 or s2['z'] != sel['z']:
                    raise AssertionError('桌上的啤酒直接拖沒有移到隔壁格：%s → %s' % (sel, s2))
                if c.page.locator('.home3 [data-h3=ok]').is_disabled():
                    c.page.mouse.move(p1['x'], p1['y']); c.page.mouse.down()
                    for k in range(1, 9):
                        c.page.mouse.move(p1['x'] + (p0['x'] - p1['x']) * k / 8, p1['y'] + (p0['y'] - p1['y']) * k / 8); c.page.wait_for_timeout(20)
                    c.page.mouse.up(); c.page.wait_for_timeout(300)
                c.click('.home3 [data-h3=ok]', wait=300)
        c.click('.home3 [data-h3=done]', wait=1500)
        saved = c.page.evaluate("JSON.parse(localStorage.getItem('izakaya-home-v1')||'null')")
        if not saved or not any(e[0] == 'andon' for e in saved['it']):
            raise AssertionError('布置完成後，本機存檔沒有記到行燈：%s' % (saved and saved.get('it')))
        # 收銀台收錢
        p = h3_probe(c)
        rg = [i for i in p['items'] if i['k'] == 'register'][0]
        c1 = c.page.evaluate("load().coins")
        h3_tap(c, rg['x'], rg['y'])
        for _ in range(5):   # 剛好有客人走過擋住，關掉對話、等他走開再點
            if not c.page.evaluate("document.querySelector('.home3 .h3card.on')!==null"):
                break
            c.click('.home3 .h3card [data-h3=close]', wait=2500)
            rg = [i for i in h3_probe(c)['items'] if i['k'] == 'register'][0]
            h3_tap(c, rg['x'], rg['y'])
        for _ in range(30):
            if c.page.evaluate("load().coins") > c1:
                break
            c.page.wait_for_timeout(300)
        if c.page.evaluate("load().coins") <= c1:
            raise AssertionError('點收銀台沒有收到錢\n%s' % c.diag())
        # 走出門回到島上
        # 店裡的客人：都是立體的、有人坐著、沒有兩個人坐同一張（2026/12/26）
        for _ in range(40):
            np = c.page.evaluate("HOME3.probe().npcs.filter(p=>p.kind==='npc')")
            if np and all(q['res'] for q in np) and any(q['seat'] for q in np): break
            c.page.wait_for_timeout(1000)
        seats = [q['seat'] for q in np if q['seat']]
        if not np or not all(q['res'] for q in np): raise AssertionError('店裡的客人不是立體的：%s' % np)
        if not seats or len(seats) != len(set(seats)): raise AssertionError('店裡沒有客人坐下，或兩個人坐同一張：%s' % np)
        # 新樣子的店／家：右上角沒有「出門」，走到門口才浮出來
        c.page.evaluate("HOME3.probe().inside&&HOME3.teleport(HOME3.probe().cam&&(HOME3.data().sz?6:5),(HOME3.data().sz?9:8)-1)"); c.page.wait_for_timeout(1200)
        c.click('.home3 [data-h3=exit]', wait=300)
        i3_wait(c, '從屋裡出門')
        # 關掉再打開：布置、外觀都還在
        c.click('.home3 [data-i3=menu]', wait=300)
        bb = c.page.locator('.home3 .czm [data-act=h3back]').bounding_box()
        if not bb or bb['height'] < 44 or bb['width'] < 44 or '回首頁' not in c.page.locator('.home3 .czm [data-act=h3back]').inner_text():
            raise AssertionError('選單裡應該有「回首頁」按鈕（實際 px 至少 44）：%s' % bb)
        i3back(c, 600)
        if c.has('.home3') or not c.page.evaluate("HOME===true&&!document.querySelector('#modalLayer .modal')"):
            raise AssertionError('按選單的「回首頁」之後沒有回到遊戲首頁')
        c.page.evaluate("coopPanel()"); c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        ip = i3_wait(c, '再打開我的島')
        if ip['ex'].get('roof') != 'round':
            raise AssertionError('重開之後房子外觀沒有保留：%s' % ip['ex'])
        p = i3_enter(c, '再進店')
        if not any(i['k'] == 'andon' for i in p['items']):
            raise AssertionError('關掉再打開，剛剛擺的行燈不見了')
        c.page.screenshot(path='/tmp/check-home3d.png')
        i3back(c, 600)
        c.page.evaluate("coopPanel()"); c.page.wait_for_timeout(400)
        # 示範店：點店長 → 去留言
        c.click('.modal [data-act=h3demo]', wait=300)
        i3_wait(c, '逛示範島')
        p = i3_enter(c, '走進示範店')
        c.page.evaluate("HOME3.teleport(5,6);HOME3.setYaw(0)"); c.page.wait_for_timeout(1500)
        p = h3_probe(c)
        ow = [n for n in p['npcs'] if n['kind'] == 'owner']
        if not ow:
            raise AssertionError('示範店沒有店長')
        h3_tap(c, ow[0]['x'], ow[0]['y'])
        p = h3_probe(c)
        if '店長' not in p['card']:
            raise AssertionError('點店長沒有出現對話卡：%r' % p['card'][:60])
        c.click('.home3 .h3card [data-h3=board]', wait=300)
        for _ in range(40):
            p = h3_probe(c)
            if '留言板' in p['pan'] and '送出留言' in p['pan']:
                break
            c.page.wait_for_timeout(300)
        else:
            raise AssertionError('示範店的留言板沒有打開：%r\n%s' % (p['pan'][:80], c.diag()))
        c.click('.home3 [data-h3=pclose]', wait=300)
        i3back(c, 600)
        # 好友（雲端用假的 CL.api）：排行榜「好友」分頁的「參觀」→ 直接到他的島、站在他家門前 → 開門進他家／進他的店留言送禮
        c.page.evaluate("closeModal();window.__post=null;CL.api=Object.assign({},CL.api||{},{homeGet:()=>Promise.resolve({at:1,name:'Nabi的小店',v:JSON.stringify(Object.assign(Home3D.demoHome(),{name:'Nabi的小店'}))}),homeMsgs:()=>Promise.resolve([]),homePost:(o,d)=>{window.__post=[o,d];return Promise.resolve()}});FR.data={fl:{u2:1},lbs:{u2:{name:'Nabi'}},gifts:{},pend:[],on:{}};FR.t=Date.now()")
        c.click('[data-act=lb]', wait=800)
        c.click('.modal [data-act=lbtab][data-id=fr]', wait=800)
        c.click('.modal [data-act=frvisit][data-id=u2]', wait=300)
        ip = i3_wait(c, '參觀好友的島')
        if '拜訪' not in ip.get('door', ''):
            raise AssertionError('參觀好友應該直接站在他家門前（門上有「🚪 拜訪」）：%r me=%s' % (ip.get('door'), ip.get('me')))
        i3_hud(c, own=False)
        c.click('.home3 [data-i3=menu]', wait=300)
        if not c.has('.home3 .czm [data-i3=stats]'):
            raise AssertionError('好友的島上沒有「📋 店況」按鈕')
        p = i3_enter(c, '走進好友的店')
        if 'Nabi' not in c.page.evaluate("document.querySelector('.home3 .h3info').textContent"):
            raise AssertionError('好友的店上方資訊沒有店長名字')
        c.click('.home3 [data-h3=board]', wait=300)
        for _ in range(40):
            if c.has('.home3 #h3msg'):
                break
            c.page.wait_for_timeout(300)
        c.page.fill('.home3 #h3msg', '好溫馨的店！')
        c.click('.home3 [data-h3=gpick][data-k=maneki]', wait=100)
        c.click('.home3 [data-h3=post]', wait=600)
        post = c.page.evaluate("window.__post")
        if not post or post[0] != 'u2' or post[1].get('msg') != '好溫馨的店！' or post[1].get('gift') != 'maneki' or post[1].get('from') != 'h3-admin':
            raise AssertionError('留言送出的資料不對：%s' % post)
        if not c.page.evaluate("homeGiftSent('u2')"):
            raise AssertionError('送過禮物後沒有記住今天已送')
        i3back(c, 600)
        c.expect_clean('我的店')
    finally:
        c.close()


def sc_chrestart(b, base):
    """回歸測試（2026/11/24 玩家回報）：無限挑戰失誤 1/3 後，暫停選單按「重新開始」，失誤數、時間、天數、錢包都要歸零。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.click('[data-act=chopen]', wait=500)
        c.click('.modal [data-act=chstart]', wait=3000)
        c.expect_clean('開始無限挑戰')
        # 2026/11/25：開始無限挑戰先到選店對話框，要按「開店營業」才真正進營業
        if c.page.evaluate("!!document.querySelector('.modal [data-act=start]')"):
            c.click('.modal [data-act=start]', wait=1000)
        if not c.page.evaluate('chOn()&&!!R'):
            raise AssertionError('按了標準挑戰，但沒有進入無限挑戰營業' + c.diag())
        c.page.evaluate("chStrike('測試失誤')")
        c.page.wait_for_timeout(400)
        if c.page.evaluate('CHG.strikes') != 1 or '1/3' not in c.page.evaluate("document.querySelector('.pill.ch').textContent"):
            raise AssertionError('製造一次失誤後，畫面沒有顯示 1/3' + c.diag())
        c.click('[data-act=pause]', wait=500)
        c.click('.modal [data-act=quit]', wait=3000)
        c.expect_clean('無限挑戰暫停 → 重新開始')
        # 2026/11/25 玩家回報：重新開始後不能選其它店家。現在應該先到選店對話框（和打烊後一樣），不是直接開居酒屋
        res = c.page.evaluate("({on:chOn(),strikes:CHG&&CHG.strikes,day:ST.day,coins:ST.coins,sec:CHG&&CHG.sec,hasR:!!R,hasStart:!!document.querySelector('.modal [data-act=start]'),shops:document.querySelectorAll('.modal .shopc').length,pill:(document.querySelector('.pill.ch')||{}).textContent||''})")
        if not res['on'] or res['strikes'] != 0 or res['day'] != 1 or res['coins'] != 3000 or res['sec'] > 5 or not res['hasStart'] or res['shops'] < 1:
            raise AssertionError('無限挑戰「重新開始」後沒有回到選店對話框：%s' % res)
        # 能真的換店：挑一家不是居酒屋、可以點的店，點了之後目前店要跟著換
        other = c.page.evaluate("(()=>{const b=[...document.querySelectorAll('.modal .shopc[data-act=where]:not(.lock)')].map(x=>x.dataset.id).find(i=>i!=='iz');return b||null})()")
        if other:
            c.click('.modal .shopc[data-act=where][data-id="%s"]' % other, wait=600)
            cur = c.page.evaluate("CUR")
            if cur != other:
                raise AssertionError('無限挑戰重新開始後點了其它店（%s），目前店沒有換：CUR=%s' % (other, cur) + c.diag())
            c.click('.modal [data-act=start]', wait=800)
        else:
            c.click('.modal [data-act=start]', wait=800)
        res2 = c.page.evaluate("({on:chOn(),strikes:CHG&&CHG.strikes,day:ST.day,coins:ST.coins,sec:CHG&&CHG.sec,hasR:!!R,modal:!!document.querySelector('.modal'),pill:(document.querySelector('.pill.ch')||{}).textContent||'',dl:DAYLEN})")
        if not res2['on'] or res2['strikes'] != 0 or res2['day'] != 1 or res2['coins'] != 3000 or res2['sec'] > 5 or not res2['hasR'] or res2['modal'] or '0/3' not in res2['pill'] or abs(res2['dl'] - 159*24/8.5) > 0.01:
            raise AssertionError('無限挑戰「開店營業」後狀態不對（應該歸零、營業時間為無限挑戰長度）：%s' % res2)
        c.page.evaluate("chQuit()")
    finally:
        c.close()


def sc_chbar(b, base):
    """回歸測試（2026/12/02 玩家回報：無限挑戰好像不能玩酒館）：挑戰裡選月影酒吧，計時要走、過午夜進下一天（不會打烊卡死）、
    客人不滿意走掉算失誤、滿 3 次顯示結束畫面並收掉調酒畫面。"""
    seed = dict(SEED_SAVE)
    seed.update({'bar': {'up': {}, 'tut': 1}, 'where': 'bar', 'menu': {k: 1 for k in BAR_KEYS}})
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__chbarseed')){localStorage.setItem('%s',%s);localStorage.setItem('__chbarseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed))))
    c.open()
    try:
        c.dismiss_modals()
        c.click('[data-act=chopen]', wait=500)
        c.click('.modal [data-act=chstart]', wait=3000)
        c.click('.modal .shopc[data-act=where][data-id=bar]', wait=600)
        c.click('.modal [data-act=start]', wait=1500)
        if not c.has('#barx') or not c.page.evaluate('chOn()&&CUR==="bar"'):
            raise AssertionError('無限挑戰選月影酒吧後沒有進調酒畫面' + c.diag())
        s0 = c.page.evaluate('CHG.sec')
        c.page.wait_for_timeout(2500)
        s1 = c.page.evaluate('CHG.sec')
        if s1 - s0 < 1.5:
            raise AssertionError('酒吧挑戰計時沒有在走：%s → %s' % (s0, s1))
        # 過午夜：進下一天，不能打烊卡死
        c.page.evaluate("R.t=DAYLEN*(24-CHG.h0)/24-0.2")
        c.page.wait_for_timeout(1500)
        r = c.page.evaluate("({day:ST.day,over:!!R.over,barx:!!document.querySelector('#barx'),on:chOn()})")
        if r['day'] != 2 or r['over'] or not r['barx'] or not r['on']:
            raise AssertionError('酒吧挑戰過午夜沒有進第 2 天或卡住：%s' % r + c.diag())
        # 失誤：三次
        for i in range(3):
            c.page.evaluate("bxStrike()")
            c.page.wait_for_timeout(300)
        st = c.page.evaluate("({on:chOn(),barx:!!document.querySelector('#barx'),end:!!document.querySelector('.modal [data-act=chstart]')})")
        if st['on'] or st['barx'] or not st['end']:
            raise AssertionError('酒吧挑戰三次失誤後沒有結束畫面／沒收掉調酒畫面：%s' % st + c.diag())
        c.expect_clean('無限挑戰酒吧')
    finally:
        c.close()


def sc_residents(b, base):
    """實點兩套預設造型，存下小美並確認戶外居民已載入。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'av-admin',name:'Author Check',photo:''};CL.isStaff=false;if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        p = c.page
        p.set_default_timeout(120000)
        p.wait_for_function("()=>(typeof HOME3!=='undefined' && HOME3?.probe?.().avEd?.ok)")
        p.click('[data-av=tab][data-k=look]')
        for key in ('night', 'mei'):
            p.click('[data-av=look][data-v='+key+']')
            p.wait_for_function("key=>{const e=HOME3.probe().avEd;return e?.ok && e.av.look===key}", arg=key)
        p.click('[data-av=save]')
        p.wait_for_function("()=>{const q=HOME3.probe();return q.activeLook==='mei' && q.npcs.length>0 && q.npcs.every(n=>n.model3D)}")
        # 走路（2026/12/24 恐怖谷）：往前跨的那隻腳才彎膝，踩在地上的不彎；以前寫反，看起來像倒著走
        g = p.evaluate("""()=>{const out=[];for(const p of HOME3.walkers.live){const ch=p.ch;if(!ch?.resident)continue;const n=k=>ch.root.getObjectByName(k),L=['left','right'];let sum=0,pf=null,t=1000;
          for(let i=0;i<150;i++){t+=1/60;ch.update(true,0,t,{d:p.sp/60/(p.h*.9)});const f=L.map(s=>-n(s+'UpperLeg').rotation.x);if(pf&&i>50)for(const k of [0,1])sum+=(f[k]-pf[k])*n(L[k]+'LowerLeg').rotation.x;pf=f}
          out.push([p.wd.id,sum])}return out}""")
        if not g or any(v <= 0 for _, v in g):
            raise AssertionError('走路膝蓋彎的時機反了（或腳沒在動）：%s' % g)
        # 身高（2026/12/24 作者：忽大忽小；不要做小孩）：最高和最矮不能差超過一成二，玩家要在中間
        hs = p.evaluate("HOME3.heights()")
        if max(hs['all']) / min(hs['all']) > 1.12 or not min(hs['all']) <= hs['me'] <= max(hs['all']):
            raise AssertionError('島上的人身高不一致：%s' % hs)
        # 走路不卡（2026/12/24 搖桿會卡住）：正面推向路燈、花圃、長椅、噴水池，3 秒內都要繞得過去
        bad = p.evaluate("HOME3.slideTest()")
        if bad:
            raise AssertionError('正面走過去會卡住的東西：%s' % bad[:6])
        # 花圃和公告板的夾角（2027/01/01）：上面那項只測一種速度會剛好過，這裡四種速度都要走得出去
        stuck = p.evaluate("()=>[.06,.12,1/6,.28].map(s=>[s,...HOME3.walkFrom(4.3,-1.65,0,-1,s,14)]).filter(r=>r[2]>-6)")
        if stuck:
            raise AssertionError('廣場花圃和公告板的夾角走不出去：%s' % stuck)
        # 效能（2026/12/24 島上卡卡）：一位居民只能畫兩次（身體、臉），不可以又拆成很多塊
        pt = p.evaluate("HOME3.resParts()")
        if not pt or max(pt) > 2:
            raise AssertionError('居民一個人要畫 %s 次，應該最多 2 次（residents.js 要併成一個網格）' % (max(pt) if pt else '?'))
        if c.errors:
            raise AssertionError('居民或造型載入出錯：%s' % c.errors[:3])
    finally:
        c.close()


def sc_avatar(b, base):
    """捏角色（2026/11/29，我的島，作者／管理員限定）：第一次進島自動跳出捏角色畫面；真實點擊換髮型、髮色、上衣、下身、儲存；
    存檔有 av、島上自己變成 3D 角色；按 👤 角色 再打開 → 取消不會改；重開島不會再自動跳出；
    按鈕實際大小至少 44px。"""
    c = Ctx(b, base).open()
    c.page.set_default_timeout(120000)
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'av-admin',name:'Author Check',photo:''};CL.isStaff=false;if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
        c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        t0 = time.time()
        while time.time() - t0 < 60:
            st = c.page.evaluate("(()=>{try{const p=HOME3&&HOME3.probe();return p&&p.avEd}catch(e){return null}})()")
            if st and st.get('ok'): break
            c.page.wait_for_timeout(400)
        else:
            raise AssertionError('第一次進島沒有跳出捏角色畫面（或角色載入不出來）\n%s' % c.diag())
        for bt in c.page.locator('.avd button:not([disabled])').all():
            bb = bt.bounding_box()
            if bb and bb['height'] > 0 and (bb['height'] < 44 or bb['width'] < 44) and bb['y'] < 390 and bb['y'] + bb['height'] > 0:
                raise AssertionError('捏角色的按鈕太小（實際 px）：%s %s' % (bt.inner_text(), bb))
        av0 = c.page.evaluate("HOME3.probe().avEd.av")
        if av0.get('look') != 'night':   # 2026/12/24 作者：主角預設先用小夜
            raise AssertionError('沒選過造型的人應該預設是小夜：%s' % av0.get('look'))
        if c.has('.avd [data-av=look][data-v=custom]'): raise AssertionError('仍有自訂角色')
        c.page.click('.avd [data-av=tab][data-k=hair]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=c][data-k=hair][data-v="#f6a6c6"]'); c.page.wait_for_timeout(300)
        if c.has('.avd [data-av=hl]'): raise AssertionError('不開放改髮長')
        c.page.click('.avd [data-av=p][data-k=hair][data-v=mei]')
        for k, v in [('face','mei'), ('bot','cargo'), ('top','hood')]:
            c.page.click(f'.avd [data-av=tab][data-k={k}]')
            c.page.click(f'.avd [data-av=p][data-v={v}]')
        # 捏臉、身材（2026/12/01）：五官分頁點眼睛大小 +2、眼角 -1，身材分頁點胖瘦 +2、身高 -2；按鈕實際大小至少 44px
        c.page.click('.avd [data-av=tab][data-k=fine]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=f][data-k=es][data-v="2"]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=f][data-k=ea][data-v="-1"]'); c.page.wait_for_timeout(900)
        small = c.page.evaluate("[...document.querySelectorAll('.avd .avs')].map(b=>b.getBoundingClientRect()).filter(r=>r.height<44||r.width<30).length")
        if small: raise AssertionError(f'捏臉按鈕太小（{small} 顆實際小於 44px 高／30px 寬）')
        c.page.screenshot(path='/tmp/check-avatar-fine.png')
        c.page.click('.avd [data-av=tab][data-k=body]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=f][data-k=bw][data-v="2"]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=f][data-k=ht][data-v="-2"]'); c.page.wait_for_timeout(300)
        c.page.click('.avd [data-av=tab][data-k=top]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=c][data-k=top][data-v="#5a9ad8"]'); c.page.wait_for_timeout(300)
        c.page.click('.avd [data-av=tab][data-k=skin]'); c.page.wait_for_timeout(200)
        c.page.click('.avd [data-av=c][data-k=skin][data-v="#f0c8a6"]'); c.page.wait_for_timeout(2500)
        c.page.screenshot(path='/tmp/check-avatar-editor.png')
        st = c.page.evaluate("HOME3.probe().avEd")
        if st['av']['wear']['c']['hair'] != '#f6a6c6' or st['av']['wear']['c']['top'] != '#5a9ad8' or st['av']['wear']['c']['skin'] != '#f0c8a6':
            raise AssertionError('點了顏色沒有改到：%s' % st['av'])
        c.page.click('.avd [data-av=save]'); c.page.wait_for_timeout(500)
        if c.has('.avd'):
            raise AssertionError('按儲存後捏角色畫面沒有關掉')
        saved = c.page.evaluate("(JSON.parse(localStorage.getItem(HOME_KEY)||'{}').av)||null")
        w = (saved or {}).get('wear', {})
        if (not saved or saved['look'] != 'night' or w['c']['hair'] != '#f6a6c6'
                or w['p'] != dict(hair='mei', face='mei', bot='cargo', top='hood')
                or any(w['f'][k] != n for k, n in dict(es=2, ea=-1, bw=2, ht=-2).items())):
            raise AssertionError('捏好的角色沒有存進本機存檔：%s' % saved)
        t0 = time.time()
        while time.time() - t0 < 30:
            p = c.page.evaluate("HOME3.probe()")
            if p['meAv']: break
            c.page.wait_for_timeout(400)
        else:
            raise AssertionError('自己沒有變成 3D 角色：%s' % {k: p.get(k) for k in ('meAv', 'avOk')})
        # 2026/12/24 R38F：居民也換成 3D（自己的造型 residents.js），不再要求只有自己是 3D；居民有沒有載入由 residents 情境檢查
        c.page.wait_for_timeout(800)
        c.page.screenshot(path='/tmp/check-avatar-island.png')
        calls = min(c.page.evaluate("HOME3.probe().calls") for _ in range(12) if c.page.wait_for_timeout(90) or True)
        print('    avatar island draw calls:', calls, 'tris:', c.page.evaluate("HOME3.probe().tris"))
        # 再按 👤 角色打開，改了再取消 → 不能存
        c.click('.home3 [data-i3=menu]', timeout=60000, wait=250)
        c.click('.home3 .czm [data-i3=avatar]', timeout=60000, wait=600)
        if not c.has('.avd'):
            raise AssertionError('按「👤 角色」沒有打開捏角色畫面')
        c.page.click('.avd [data-av=look][data-v=mei]'); c.page.wait_for_timeout(300)
        c.page.click('.avd [data-av=cancel]'); c.page.wait_for_timeout(400)
        if c.has('.avd') or c.page.evaluate("HOME3.probe().myAv.wear.c.hair") != '#f6a6c6':
            raise AssertionError('取消後角色被改掉了（或畫面沒關）')
        # 關掉重開：已經捏過就不會再自動跳出
        c.page.evaluate("closeModal&&closeModal()"); c.page.wait_for_timeout(500)
        c.page.evaluate("coopPanel()"); c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300)
        i3_wait(c, '重開我的島')
        c.page.wait_for_timeout(1200)
        if c.has('.avd'):
            raise AssertionError('已經捏過角色，重開島又跳出捏角色畫面')
        if c.errors:
            raise AssertionError('捏角色過程有 JS 錯誤：%s' % c.errors[:3])
    finally:
        c.close()


def sc_homekeep(b, base):
    """家（我的島）的存檔保險：①舊存檔（本機）重新整理／再開一次，件數一件都不能少；②覆蓋前會自動備份，
    被「變少」的存檔蓋掉後，備份還在、能真實點擊「還原備份」救回來。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='測試員';saveRec(r)")
        # 種一份有 30 件的舊存檔（用 Home3D 的預設再多放幾件）
        c.page.evaluate("FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()"); c.page.wait_for_timeout(400)
        c.click('.modal [data-act=h3open]', wait=300); i3_wait(c, 'island')
        i3back(c, 800)
        n0 = c.page.evaluate("""(()=>{const d=JSON.parse(localStorage.getItem('izakaya-home-v1'));d.home=Home3D.freshHomeInterior();d.home.it.push(['books',2,6,0],['laptop',5,3,0],['armchair',3,5,0]);d.at=Date.now();
          localStorage.setItem('izakaya-home-v1',JSON.stringify(d));return homeCount(d)})()""")
        c.page.reload(); c.page.wait_for_timeout(1500); c.dismiss_modals()
        n1 = c.page.evaluate("homeCount(homeLocal())")
        if n1 != n0:
            raise AssertionError('重新整理後家的存檔件數變了：%s → %s' % (n0, n1))
        # 用「變少」的存檔蓋掉（模擬壞更新／空白存檔）
        c.page.evaluate("homeSave({v:1,name:'x',it:[],inv:{},home:{v:1,it:[['tv',1,0,0]],inv:{}}},true)")
        if c.page.evaluate("homeCount(homeLocal())") >= n0:
            raise AssertionError('測試前提錯誤：存檔沒有變少')
        bak = c.page.evaluate("homeBakList().map(x=>homeCount(x.d))")
        if n0 not in bak:
            raise AssertionError('覆蓋後找不到完整備份：%s（原本 %s 件）' % (bak, n0))
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'Author Check',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()"); c.page.wait_for_timeout(400)
        if not c.has('.modal [data-act=h3bak]'):
            raise AssertionError('有備份但看不到「還原備份」按鈕')
        c.click('.modal [data-act=h3bak]', wait=300)
        c.click('.modal [data-act=h3bakgo][data-i="0"]', wait=600)
        n2 = c.page.evaluate("homeCount(homeLocal())")
        if n2 != n0:
            raise AssertionError('按「還原備份」後件數不對：%s（應該 %s）' % (n2, n0))
        # 兩台裝置同步：本機較新 → 開島就補傳；雲端較新 → 換成雲端且本機那份留備份；讀不到雲端 → 不上傳
        r = c.page.evaluate("""(async()=>{const me={uid:'h3-admin'};CL.user=Object.assign({email:ADMIN_EMAIL,name:'a',photo:''},me);const put=[];
          const mk=(at,n)=>({v:1,name:n,it:[],inv:{},home:{v:1,it:[['tv',1,0,0]],inv:{}},at});
          const run=async(loc,get)=>{put.length=0;if(loc)localStorage.setItem('izakaya-home-v1',JSON.stringify(loc));else localStorage.removeItem('izakaya-home-v1');
            CL.api=Object.assign({},CL.api||{},{homeGet:get,homePut:(u,d)=>{put.push(JSON.parse(d.v).name);return Promise.resolve()}});
            const d=await homeSync(me);return {use:d&&d.name,put:put.slice(),nc:HOME_NOCLOUD,bak:homeBakList().map(x=>x.d.name)}};
          const cl=(at,n)=>()=>Promise.resolve({at,v:JSON.stringify(mk(at,n))});
          const out={newerLocal:await run(mk(200,'L'),cl(100,'C')),noCloud:await run(mk(200,'L'),()=>Promise.resolve(null)),newerCloud:await run(mk(100,'L'),cl(200,'C')),fail:await run(mk(200,'L'),()=>Promise.reject(new Error('x')))};
          put.length=0;homeSave(mk(0,'L'),true);out.failPut=put.length;HOME_NOCLOUD=false;return out})()""")
        ok = (r['newerLocal']['put'] == ['L'] and 'C' in r['newerLocal']['bak'] and r['noCloud']['put'] == ['L']
              and r['newerCloud']['use'] == 'C' and r['newerCloud']['put'] == [] and 'L' in r['newerCloud']['bak']
              and r['fail']['nc'] and r['fail']['put'] == [] and r['failPut'] == 0)
        if not ok:
            raise AssertionError('我的島兩台裝置同步結果不對：%s' % r)
        if c.errors:
            raise AssertionError('頁面錯誤：%s' % c.errors[:3])
    finally:
        c.close()


def sc_okf(b, base):
    """大阪燒工坊（2026-12-10，取代大阪燒店入口）：一般玩家（沒登入、還沒開店）花 ¥4,000,000 解鎖大阪燒店，再點「進大阪燒店」 → 全螢幕 iframe
    dev/okonomi3d/okonomi.html?ingame 載入 → 點「開始做一份」→ 真實點擊麵粉盒舀一匙進碗 → 圖鑑進度寫進主存檔 okf 欄位、
    其他欄位不動 → 暫停選單「離開」關掉 iframe、回到開店前畫面。完整做一份的流程太久，另外手動實玩。"""
    seed = dict(SEED_SAVE)
    seed.pop('oko', None); seed['coins'] = 5000000
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__okseed')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__okseed','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open()
    try:
        c.dismiss_modals()
        c.page.evaluate("ST=load();showDayIntro()")
        c.page.wait_for_timeout(600)
        if not c.has('.modal [data-town=oko][data-act=okohome]'):
            raise AssertionError('大阪燒店：一般玩家在開店前畫面看不到解鎖按鈕\n%s' % c.diag())
        c.click('.modal [data-town=oko][data-act=okohome]', wait=700)
        c.click('.modal [data-act=buyoko]', wait=900)
        got = c.page.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('%s'));return [s.coins,!!s.oko]})()" % SAVE_KEY)
        if got != [1000000, True]:
            raise AssertionError('大阪燒店：花 400 萬解鎖後存檔不對 %s' % got)
        coins0 = got[0]
        c.click('.modal [data-act=okfree]', wait=800)
        if not c.has('#okf3 iframe'):
            raise AssertionError('大阪燒工坊：按「進大阪燒店」沒有出現 3D 畫面（#okf3 iframe）\n%s' % c.diag())
        t0 = time.time(); f = None
        while f is None or not f.evaluate("!!window.__okfOK"):
            if time.time() - t0 > 40:
                raise AssertionError('大阪燒工坊：40 秒內沒有載入（或出現「無法顯示 3D 畫面」）')
            c.page.wait_for_timeout(300); f = next((x for x in c.page.frames if 'okonomi.html' in x.url), None)
        if f.evaluate("!!document.querySelector('.err')"):
            raise AssertionError('大阪燒工坊：顯示「無法顯示 3D 畫面」')
        fr = c.page.frame_locator('#okf3 iframe')
        fr.locator('button[data-a=start]').click(); c.page.wait_for_timeout(1500)
        if f.evaluate("__okf.step") != 'batter':
            raise AssertionError('大阪燒工坊：按「開始做一份」沒有進到調麵糊（%s）' % f.evaluate("__okf.step"))
        x, y = f.evaluate("__okf.pos('flour')")
        c.page.mouse.click(x, y); t0 = time.time()
        while f.evaluate("__okf.G.flour") < 1:
            if time.time() - t0 > 15:
                raise AssertionError('大阪燒工坊：真實點擊麵粉盒沒有舀到麵粉')
            c.page.wait_for_timeout(300)
        c.page.screenshot(path='/tmp/check-okf.png')
        # 爆滿彩蛋（2026/12/14）：料加到爆點會跳過煎、直接出料山，再做一份回得去
        f.evaluate("__okf._dbg.go('mix')"); c.page.wait_for_timeout(1500)
        for _ in range(f.evaluate("__okf.G.lim")):
            x, y = f.evaluate("__okf.pos('mix:cab')")
            box = c.page.locator('#okf3 iframe').bounding_box()
            c.page.mouse.click(box['x'] + x, box['y'] + y); c.page.wait_for_timeout(200)
        fr.locator('.ov.boom').wait_for(timeout=60000)
        fr.locator('.ov.boom [data-a=again]').click()
        if f.evaluate("__okf.step") != 'batter':
            raise AssertionError('大阪燒工坊：爆滿後按「再做一份」沒有回到調麵糊')
        # 存檔橋：寫進主存檔的 okf，錢不能被動到
        f.evaluate("parent.okfStore.put(JSON.stringify({n:3,best:77,e:{classic:2}}))")
        sv = c.page.evaluate("JSON.parse(localStorage.getItem('%s'))" % SAVE_KEY)
        if (sv.get('okf') or {}).get('best') != 77 or sv.get('coins') != coins0:
            raise AssertionError('大阪燒工坊：圖鑑進度沒寫進主存檔 okf，或錢被動到（%s）' % sv.get('okf'))
        if f.evaluate("JSON.parse(parent.okfStore.get()).e.classic") != 2:
            raise AssertionError('大阪燒工坊：讀回主存檔的 okf 不對')
        # 接客模式（2026-12-13）：回標題 → 開門接客 → 點單 → 開始做 → 收入寫進錢包
        fr.locator('.ctl button[data-a=pause]').click(); c.page.wait_for_timeout(500)
        fr.locator('button[data-a=totitle]').click(); c.page.wait_for_timeout(700)
        fr.locator('button[data-a=shop]').click(); c.page.wait_for_timeout(900)
        fr.locator('button[data-a=scook]').click(); c.page.wait_for_timeout(1200)
        if f.evaluate("__okf.step") != 'batter' or not f.evaluate("!!document.querySelector('.tkt').offsetHeight"):
            raise AssertionError('大阪燒工坊：接客「開始做」沒有進到調麵糊或沒有顯示點單')
        f.evaluate("parent.okfStore.pay(100)")
        if c.page.evaluate("JSON.parse(localStorage.getItem('%s')).coins" % SAVE_KEY) != coins0 + 100:
            raise AssertionError('大阪燒工坊：接客收入沒有進錢包')
        # 出錯防護（2026/12/22）：3D 畫面掛掉 → 跳出可重新開始的卡，下次改「流暢」畫質
        f.evaluate("document.getElementById('cv').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()"); c.page.wait_for_timeout(1000)
        if not f.evaluate("!!document.querySelector('.crash') && localStorage.getItem('izakaya-okf-hq')==='0'"):
            raise AssertionError('大阪燒工坊：3D 畫面掛掉沒有跳出重新開始的卡，或沒改成流暢畫質')
        fr.locator('.crash button[data-c=re]').click(); c.page.wait_for_timeout(1500); t0 = time.time()
        while True:
            f = next((x for x in c.page.frames if 'okonomi.html' in x.url), None)
            if f and f.evaluate("!!window.__okfOK && !document.querySelector('.crash')"):
                break
            if time.time() - t0 > 40:
                raise AssertionError('大阪燒工坊：按「重新開始」後沒有重新載入')
            c.page.wait_for_timeout(300)
        fr.locator('button[data-a=start]').click(); c.page.wait_for_timeout(1200)
        fr.locator('.ctl button[data-a=pause]').click(); c.page.wait_for_timeout(500)
        fr.locator('button[data-a=exit]').click(); c.page.wait_for_timeout(900)
        if c.has('#okf3') or not c.has('.modal [data-act=okfree]'):
            raise AssertionError('大阪燒工坊：「離開」沒有關掉 3D 畫面回到進店前的視窗\n%s' % c.diag())
        c.expect_clean('大阪燒工坊')
    finally:
        c.close()

def sc_wagashi(b, base):
    """和果子屋（2026-12-06 開放給所有玩家）：一般玩家花 500 萬解鎖後進開店前畫面；
    作者點卡片會疊出全螢幕 iframe（dev/wagashi3d/wagashi.html?ingame），裡面真實點擊做一串三色糰子進展示櫃；
    暫停選單按「回到主頁」要關掉 iframe、回到主頁；居酒屋存檔不能被動到。3D 店本身的玩法由 wagashi3d 情境測。"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        # 2026-12-06 500 萬解鎖：沒買＝上鎖；錢不夠不能買；買了扣剛好 500 萬；玩過的免費保留；開新的一局要重買
        if c.has('.modal [data-act=wg]') or not c.has('.modal [data-act=wghome]'):
            raise AssertionError('和果子屋：沒買的玩家卡片應該是上鎖的')
        card = c.page.locator('.modal [data-act=wghome]').inner_text()
        if '花錢解鎖' not in card or '測試' in card or '試營業' in card:
            raise AssertionError('和果子屋：上鎖卡片文字不對（%s）' % card)
        c.page.evaluate("ST.coins=4999999;save()")
        c.click('.modal [data-act=wghome]', wait=600)
        if not c.page.locator('.modal [data-act=wgbuy]').is_disabled() or c.has('.modal [data-act=wgopen]'):
            raise AssertionError('和果子屋：錢不夠時應該不能買、也不能開店')
        c.page.evaluate("ST.coins=5000001;save()")
        c.click('.modal [data-act=back]', wait=900)
        c.click('.modal [data-act=wghome]', wait=600)
        c.page.screenshot(path='/tmp/wg-buy.png')
        c.click('.modal [data-act=wgbuy]', wait=900)
        o = c.page.evaluate("({c:ST.coins,w:ST.wgown,s:JSON.parse(localStorage.getItem('%s'))})" % SAVE_KEY)
        if o['c'] != 1 or o['w'] != 1 or o['s'].get('wgown') != 1 or not c.has('.modal [data-act=wgopen]'):
            raise AssertionError('和果子屋：購買結果不對（%s %s）' % (o['c'], o['w']))
        c.page.screenshot(path='/tmp/wg-player.png')
        r = c.page.evaluate("[wgOwned({wg:{v:1,day:2,tut:1}}),wgOwned(fresh()),wgOwned({wg:{},wgown:1})]")
        if r != [True, False, True]:
            raise AssertionError('和果子屋：已玩過保留／開新局重買的判斷不對 %s' % r)
        c.page.evaluate("ST.coins=%d;save()" % SEED_SAVE['coins'])
        c.page.evaluate("CL.user={email:ADMIN_EMAIL,uid:'check-admin',name:'Author Check',photo:''};showHome()")
        c.page.wait_for_timeout(500)
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        c.click('.modal [data-act=wg]', wait=600)
        if c.has('#wg3'):
            raise AssertionError('和果子屋：點選店卡片就直接進店了（要先出「開店營業」畫面，跟其他店一樣）')
        for sel in ('[data-act=wgopen]', '[data-act=wgshop]', '[data-act=wgbook]', '[data-act=wgtut]', '[data-act=home]'):
            if not c.has('.modal ' + sel):
                raise AssertionError('和果子屋：開店前畫面缺少按鈕 %s\n%s' % (sel, c.diag()))
        # 新手教學：開店前畫面的 🎓 按鈕 → iframe 帶 tut=1 → 教學跑起來 → 「跳過教學」關掉 iframe 回選店畫面（重播不影響存檔的「已看過」）
        c.click('.modal [data-act=wgtut]', wait=800)
        t0 = time.time(); ft = None
        while ft is None or not ft.evaluate("!!window.__wg3"):
            if time.time() - t0 > 30:
                raise AssertionError('和果子屋：🎓 新手教學 30 秒內沒有載入')
            c.page.wait_for_timeout(300); ft = next((x for x in c.page.frames if 'wagashi.html' in x.url), None)
        c.page.wait_for_timeout(600)
        if 'tut=1' not in ft.url or not ft.evaluate("!!__wg3.tut"):
            raise AssertionError('和果子屋：🎓 新手教學沒有啟動（%s）' % ft.url)
        c.page.frame_locator('#wg3 iframe').locator('[data-x=tutskip]').click(); c.page.wait_for_timeout(900)
        if c.has('#wg3') or not c.has('.modal [data-act=wgopen]'):
            raise AssertionError('和果子屋：跳過教學後沒有回到選店畫面\n%s' % c.diag())
        # 之後的測試用「教學已看過」的存檔，不要每次開店都跑教學
        c.page.evaluate("localStorage.setItem('izakaya-wagashi3d-v1',JSON.stringify({v:1,day:1,wallet:0,tut:1}))")
        c.click('.modal [data-act=wgopen]', wait=600)
        if not c.has('#wg3 iframe'):
            raise AssertionError('和果子屋：點卡片後沒有出現 3D 店（#wg3 iframe）\n%s' % c.diag())
        fr = c.page.frame_locator('#wg3 iframe')
        f = next((x for x in c.page.frames if 'wagashi.html' in x.url), None)
        t0 = time.time()
        while f is None or not f.evaluate("!!window.__wg3"):
            if time.time() - t0 > 30:
                raise AssertionError('和果子屋：3D 店 30 秒內沒有載入')
            c.page.wait_for_timeout(300)
            f = next((x for x in c.page.frames if 'wagashi.html' in x.url), None)
        c.page.wait_for_timeout(600)
        if not f.evaluate("__wg3.started"):
            raise AssertionError('和果子屋：按「開店營業」後 3D 店沒有直接開始營業')
        if f.evaluate("getComputedStyle(document.querySelector('.cback')).display") != 'none':
            raise AssertionError('和果子屋：營業畫面上方不該有「回遊戲」按鈕（要放在暫停選單）')
        box = c.page.locator('#wg3 iframe').bounding_box()
        def tap(k):
            x, y = f.evaluate("k=>__wg3pos(k)", k); c.page.mouse.click(box['x'] + x, box['y'] + y); c.page.wait_for_timeout(260)
        for k in ('skewer', 'pink', 'white', 'green'):
            tap(k)
        tap('board'); c.page.wait_for_timeout(500)
        if f.evaluate("__wg3._case()") != ['sanshoku']:
            raise AssertionError('和果子屋：在遊戲裡的 3D 店做不出三色糰子（%s）' % f.evaluate("__wg3._case()"))
        def pause():
            fr.locator('[data-x=pause]').click(); c.page.wait_for_timeout(500)
        def hit(act, w=500):
            c.page.locator('.modal [data-act=%s]:visible' % act).first.click(); c.page.wait_for_timeout(w)
        def hidden():
            return c.page.evaluate("getComputedStyle(document.getElementById('wg3')).visibility") == 'hidden'
        def at_pause(msg):
            if not (c.has('.modal [data-act=wgpresume]') and c.has('.modal [data-act=wgpset]') and hidden() and f.evaluate("__wg3.paused")):
                raise AssertionError('和果子屋：%s\n%s' % (msg, c.diag()))
        def running(msg):
            if c.has('.modal') or hidden() or f.evaluate("__wg3.paused"):
                raise AssertionError('和果子屋：%s\n%s' % (msg, c.diag()))
        pause(); at_pause('按暫停沒有出現遊戲本體的暫停卡')
        got = [t.strip() for t in c.page.locator('.modal .btns .btn').all_inner_texts()]
        if got[:5] != ['繼續營業', '⚙️ 設定', '🏦 銀行窗口', '重新開始', '回到主頁']:
            raise AssertionError('和果子屋：暫停卡按鈕不對 %s' % got)
        c.page.screenshot(path='/tmp/wg-pause.png')
        # 介面編輯面板（作者）：拉滑桿生效、完成回暫停卡
        sc = lambda: f.evaluate("__wg3._caseScale()")
        base_s = sc()
        hit('wgptune')
        fr.locator('.tn [data-t=case]').click()
        fr.locator('.tn input[data-f=s]').evaluate("e=>{e.value=1.3;e.dispatchEvent(new Event('input',{bubbles:true}))}")
        c.page.wait_for_timeout(300)
        if abs(sc() - 1.3) > 1e-6 or not f.evaluate("__wg3.paused"):
            raise AssertionError('和果子屋：介面編輯面板拉滑桿沒有生效或解除了暫停')
        fr.locator('.tn [data-a=done]').click(); c.page.wait_for_timeout(500); at_pause('編輯面板按「完成」沒有回到暫停卡')
        hit('wgptune'); fr.locator('.tn [data-a=reset]').click(); c.page.wait_for_timeout(200)
        if abs(sc() - base_s) > 1e-6:
            raise AssertionError('和果子屋：重設沒有回到正式數值')
        fr.locator('.tn [data-a=done]').click(); c.page.wait_for_timeout(500)
        # 繼續營業、點空白處
        hit('wgpresume'); running('「繼續營業」沒有回到營業畫面')
        pause(); c.page.mouse.click(8, 200); c.page.wait_for_timeout(500); running('暫停卡點空白處沒有繼續營業')
        # 設定：開關後仍在設定、按確定／點空白回暫停卡
        pause(); hit('wgpset'); c.page.screenshot(path='/tmp/wg-set.png')
        if c.has('.modal [data-lyed]'):
            raise AssertionError('和果子屋：設定裡不該出現居酒屋的排版按鈕')
        for act in ('togsfx', 'togsfx', 'togbgm', 'togbgm', 'bgmnext'):
            hit(act, 300)
            if not (c.has('.modal [data-act=wgpsetok]') and hidden() and f.evaluate("__wg3.paused")):
                raise AssertionError('和果子屋：設定裡按 %s 後狀態不對\n%s' % (act, c.diag()))
        hit('wgpsetok'); at_pause('設定按「確定」沒有回暫停卡')
        hit('wgpset'); c.page.mouse.click(8, 200); c.page.wait_for_timeout(500); at_pause('設定點空白處沒有回暫停卡')
        # 銀行：先不用／點空白／借款
        hit('wgpbank'); c.page.screenshot(path='/tmp/wg-bank.png')
        hit('wgpresume'); running('銀行「先不用」沒有繼續營業')
        pause(); hit('wgpbank'); c.page.mouse.click(8, 200); c.page.wait_for_timeout(500); at_pause('銀行點空白處沒有回暫停卡')
        hit('wgpbank'); c.page.fill('#wgLoanAmt', '500'); hit('wgploanok', 300)
        if not c.has('.modal [data-act=wgploanok]'):
            raise AssertionError('和果子屋：金額低於下限也借到了')
        coins = c.page.evaluate("ST.coins"); debt = c.page.evaluate("ST.debt||0")
        hit('wgploanpick', 200); hit('wgploanok', 700)
        o = c.page.evaluate("({c:ST.coins,d:ST.debt,due:ST.dues[ST.dues.length-1]})")
        if o['c'] != coins + 5000 or not (5250 <= o['d'] - debt <= 6250) or o['due']['left'] != 4:
            raise AssertionError('和果子屋：借款金額或欠款不對 %s' % o)
        running('借款後沒有繼續營業'); c.page.screenshot(path='/tmp/wg-loaned.png')
        pause()
        if c.has('.modal [data-act=wgpbank]'):
            raise AssertionError('和果子屋：今天借過了還能再開銀行')
        # 沒有權限看不到編輯面板
        hit('wgpresume'); c.page.evaluate("window._ly=lyCan;window.lyCan=()=>false"); pause()
        if c.has('.modal [data-act=wgptune]'):
            raise AssertionError('和果子屋：沒有權限也看得到介面編輯面板按鈕')
        c.page.evaluate("window.lyCan=window._ly")
        # 重新開始 → 開店前畫面
        hit('wgprestart', 800)
        if c.has('#wg3') or not c.has('.modal [data-act=wgopen]'):
            raise AssertionError('和果子屋：「重新開始」沒有回到開店前畫面\n%s' % c.diag())
        # 打烊還款：到期那天從共用錢包扣
        c.page.evaluate("ST.coins=20000;ST.debt=6000;ST.dues=[{amt:6000,left:1}];save()")
        c.click('.modal [data-act=wgopen]', wait=2500)
        f = next(x for x in c.page.frames if 'wagashi.html' in x.url)
        f.evaluate("__wg3.money=1000;__wg3._end()"); c.page.wait_for_timeout(800)
        o = c.page.evaluate("({c:ST.coins,d:ST.debt,n:ST.dues.length})")
        if o != {'c': 15000, 'd': 0, 'n': 0} or '6,000' not in f.evaluate("document.body.innerText"):
            raise AssertionError('和果子屋：打烊還款不對 %s' % o)
        c.page.screenshot(path='/tmp/wg-end.png')
        c.page.evaluate("ST.coins=%d;ST.debt=0;ST.dues=[];save();wgClose()" % SEED_SAVE['coins']); c.page.wait_for_timeout(500)
        c.click('.modal [data-act=wgopen]', wait=2500)
        f = next(x for x in c.page.frames if 'wagashi.html' in x.url)
        pause(); hit('wgphome', 800)
        if c.has('#wg3') or c.has('.modal') or not c.has('.home [data-act=cont]'):
            raise AssertionError('和果子屋：「回到主頁」沒有回到主頁\n%s' % c.diag())
        c.click('[data-act=cont]', wait=900)
        c.click('.modal [data-act=wg]', wait=600)
        if c.page.locator('.modal').inner_text().count('💰') != 0:
            raise AssertionError('和果子屋：開店前畫面不該另外顯示錢包（錢包已共用、由遊戲本體顯示）')
        # 2026-12-02 使用者問「為什麼錢包是分開的」：和果子屋跟其他店共用錢包（居酒屋存檔的 coins）
        c.click('.modal [data-act=wgopen]', wait=2500)
        f = next(x for x in c.page.frames if 'wagashi.html' in x.url)
        f.evaluate("__wg3.money=1234;__wg3._end()"); c.page.wait_for_timeout(800)
        c0 = c.page.evaluate("ST.coins")
        if c0 != SEED_SAVE['coins'] + 1234:
            raise AssertionError('和果子屋：打烊收入沒有進共用錢包（coins=%s，應為 %s）' % (c0, SEED_SAVE['coins'] + 1234))
        fr.locator('.wg-end a[href]:visible').first.click(); c.page.wait_for_timeout(800)
        c.dismiss_modals(); c.click('[data-act=cont]', wait=900); c.click('.modal [data-act=wg]', wait=600)
        c.click('.modal [data-act=wgshop]', wait=2500)
        f = next(x for x in c.page.frames if 'wagashi.html' in x.url)
        fr.locator('[data-x=stab][data-t=up]').click(); c.page.wait_for_timeout(200)
        fr.locator('[data-x=buy][data-k=case]').click(); c.page.wait_for_timeout(500)
        c1 = c.page.evaluate("ST.coins")
        if c1 != c0 - 2500:
            raise AssertionError('和果子屋：商店買東西沒有從共用錢包扣錢（%s → %s）' % (c0, c1))
        fr.locator('[data-x=shopx]').click(); c.page.wait_for_timeout(700)
        main = c.page.evaluate("JSON.parse(localStorage.getItem('%s'))" % SAVE_KEY)
        if main.get('zz_future_field') != SEED_SAVE['zz_future_field'] or main.get('coins') != c1:
            raise AssertionError('和果子屋：居酒屋的存檔被動到了或錢包沒存到')
        c.expect_clean('和果子屋整條路徑')
    finally:
        c.close()


def sc_tepfix(b, base):
    """炎舞鐵板燒（2026/11/26 玩家回報）：商店下架／重新上架（真實點擊）；只剩 3 道時提示要看得到；
    營業中下料後提示等 6 秒不能失敗，煎好後至少多放 20 秒才焦"""
    c = Ctx(b, base).open()
    try:
        c.page.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('izakaya-cook-v1'));s.tep={up:{}};s.menu=s.menu||{};['tpgarlic','tpcabbage','tpchicken','tpshrimp'].forEach(k=>s.menu[k]=1);s.where='tep';localStorage.setItem('izakaya-cook-v1',JSON.stringify(s))})()")
        c.page.reload(); c.page.wait_for_timeout(3500); c.dismiss_modals(8)
        c.click('[data-act=cont]', wait=1000)
        c.click('.modal [data-act=tephome]', wait=800)
        c.click('.modal [data-act=offtog][data-id=tpshrimp]', wait=600)
        if not c.page.evaluate("!!(ST.soff&&ST.soff.tpshrimp)"):
            raise AssertionError('按「暫時下架」沒有下架')
        c.click('.modal [data-act=offtog][data-id=tpchicken]', wait=500)
        t = c.page.evaluate("(()=>{const e=document.getElementById('toastTop');if(!e)return null;const r=e.getBoundingClientRect();return {o:getComputedStyle(e).opacity,z:+getComputedStyle(e).zIndex,h:r.height,b:r.bottom,vh:innerHeight,t:e.textContent}})()")
        if not t or float(t['o']) < .5 or t['z'] < 100 or not t['h'] or t['b'] > t['vh'] or '3' not in t['t']:
            raise AssertionError('只剩 3 道時下架，提示沒有顯示在最上層：%s' % t)
        c.click('.modal [data-act=offtog][data-id=tpshrimp]', wait=600)
        if c.page.evaluate("!!(ST.soff&&ST.soff.tpshrimp)"):
            raise AssertionError('按「重新上架」沒有上架')
        keep = c.page.evaluate("burnAt('tpchicken')-COOK.tpchicken")
        if keep < 20:
            raise AssertionError('鐵板燒煎好後只放 %s 秒就焦' % keep)
        c.click('.modal [data-act=back]', wait=900)
        c.click('[data-act=start]', wait=2000)
        c.page.click('[data-st=rawTpChicken]'); c.page.wait_for_timeout(400)
        c.page.wait_for_function("R.tpn.some(g=>g&&needTp(g))", timeout=20000)
        c.page.wait_for_timeout(6000)
        if c.page.evaluate("R.tpn.some(g=>g&&g.bad)"):
            raise AssertionError('翻面提示等 6 秒就失敗了')
        c.expect_clean('鐵板燒下架與燒焦時間')
    finally:
        c.close()


def sc_keys(b, base):
    """2026/11/28 鍵盤出餐：1～6 操作鐵板、Q／W 拿啤酒，同一鍵再按一次送給點這道、等最久的客人；沒人點就留在手上；暫停時不作用"""
    c = Ctx(b, base).open()
    try:
        c.page.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('izakaya-cook-v1'));s.tep={up:{}};s.menu=s.menu||{};['tpgarlic','tpcabbage','tpchicken','tpshrimp'].forEach(k=>s.menu[k]=1);s.up.taps=2;s.where='tep';localStorage.setItem('izakaya-cook-v1',JSON.stringify(s))})()")
        c.page.reload(); c.page.wait_for_timeout(3500); c.dismiss_modals(8)
        c.click('[data-act=cont]', wait=1000)
        c.click('.modal [data-act=tephome]', wait=800)
        c.click('.modal [data-act=back]', wait=900)
        c.click('[data-act=start]', wait=2000)
        ev, key, wait = c.page.evaluate, c.page.keyboard.press, c.page.wait_for_timeout
        def need(js, msg):
            if not ev(js):
                raise AssertionError(msg + c.diag(msg))
        # 固定兩位客人：1 號比較早坐下。營業時鐘照跑，只擋掉新客人
        def seat(order):
            c.page.wait_for_function("R.seats.filter(x=>x&&x.st==='wait').length>=2", timeout=60000)
            ev("""(o)=>{R.spawnT=R.nextSpawn=1e9;const w=R.seats.filter(x=>x&&x.st==='wait');w.forEach((x,n)=>{x.order=n<2?[o]:['zz'];x.filled=[false];x.extra=null;x.taken=true;x.pat=x.max=999;x.critic=false;x.tr={};x.sitAt=n===0?5:n===1?1:9});renderCust()}""", order)
        seat('tpchicken')
        c.page.click('[data-st=rawTpChicken]'); wait(400)
        c.page.wait_for_function("R.tpn[0]&&needTp(R.tpn[0])", timeout=30000)
        key('Digit1')
        need("R.tpn[0].s===1", '按 1 沒有翻面')
        c.page.wait_for_function("R.tpn[0]&&cookState(R.tpn[0].t,R.tpn[0].kind)==='done'", timeout=60000)
        key('Digit1')
        need("!!R.held&&R.held.src==='tpn'&&R.held.i===0", '按 1 沒有起鍋')
        key('Digit1'); wait(300)
        need("!R.tpn[0]&&!R.held", '再按 1 沒有送出')
        need("(()=>{const w=R.seats.filter(x=>x);return w.some(x=>x.sitAt===1&&x.filled[0])||!w.some(x=>x.sitAt===1&&x.st==='wait')})()", '沒有先送給等最久的客人')
        need("R.seats.some(x=>x&&x.sitAt===5&&!x.filled[0])", '送錯人（較晚坐下的先拿到）')
        for k, i in (('KeyQ', 0), ('KeyW', 1)):
            c.page.wait_for_function("R.taps[%d].st==='full'" % i, timeout=30000)
            ev("R.seats.forEach(x=>{if(x){x.order=['zz'];x.filled=[false]}})")
            key(k); wait(100)
            need("!!R.held&&R.held.src==='tap'&&R.held.i===%d" % i, '%s 沒有拿起啤酒' % k)
            key(k); wait(200)
            need("!!R.held&&R.taps[%d].st==='full'" % i, '沒人點啤酒時應該留在手上')
            ev("(()=>{const x=R.seats.find(x=>x&&x.st==='wait');x.order=['beer'];x.filled=[false];x.taken=true;renderCust()})()")
            key(k); wait(200)
            need("R.taps[%d].st!=='full'&&!R.held" % i, '%s 再按一次沒有送出啤酒' % k)
        c.page.wait_for_function("R.taps[0].st==='full'", timeout=30000)
        need("!document.querySelector('[data-tap] .kbk')", '啤酒機上不應該有按鍵標籤')
        c.page.screenshot(path='/tmp/keys.png')
        ev("pause()"); key('KeyQ'); wait(200)
        need("!R.held", '暫停時按鍵不該有作用')
        c.expect_clean('鍵盤出餐')
    finally:
        c.close()


def sc_shopgun(b, base):
    """2026/11/27 玩家回報找不到武器：每一家店的商店都要有「🔫 武器」分頁，真實點擊買得到，營業時槍架拿得起來"""
    shops = [('iz', 'dayshop', 'stab', 'gun'), ('rm', 'dayshop', 'stab', 'rgun'), ('sushi', 'sushishop', 'sutab', 'gun'),
             ('tep', 'tephome', 'tptab', 'gun'), ('bar', 'barhome', 'brtab', 'gun'), ('oko', 'okohome', 'okstab', 'gun')]
    for sid, shop_act, tab_act, tab_id in shops:
        c = Ctx(b, base).open()
        try:
            c.page.evaluate("""(w)=>{const s=JSON.parse(localStorage.getItem('izakaya-cook-v1'));s.menu=s.menu||{};
              s.rm={up:{},dec:{},seen:true};s.sushi={up:{},seen:true,tutAsk:true,nv:1};s.tep={up:{}};s.oko={up:{}};s.bar={up:{},seen:true,tutAsk:true};
              ['tamagonigiri','tpgarlic','okosaka'].forEach(k=>s.menu[k]=1);s.where=w;localStorage.setItem('izakaya-cook-v1',JSON.stringify(s))}""", sid)
            c.page.reload(); c.page.wait_for_timeout(3000); c.dismiss_modals(8)
            if sid == 'oko':
                c.page.evaluate("window.okoDev=()=>true")
            c.click('[data-act=cont]', wait=1000)
            c.click('.modal [data-act=%s]' % shop_act, wait=800)
            c.click('.modal [data-act=%s][data-id=%s]' % (tab_act, tab_id), wait=700)
            coins = c.page.evaluate('ST.coins')
            c.click('.modal [data-act=buygun][data-id="0"]', wait=800)
            if c.page.evaluate('ST.weapon') != 1 or c.page.evaluate('ST.coins') != coins - 3000:
                raise AssertionError('%s 商店買 BB 槍失敗' % sid + c.diag('買槍'))
            if not c.has('.modal [data-act=buygun][data-id="1"]'):
                raise AssertionError('%s 買完槍後沒有留在武器分頁' % sid + c.diag('買槍後'))
            c.page.screenshot(path='/tmp/gunshop-%s.png' % sid)
            if sid == 'bar':  # 月影酒吧的營業畫面沒有劫匪也沒有槍架，只驗商店買得到
                c.expect_clean('bar 武器')
                continue
            c.click('.modal [data-act=back]', wait=900)
            c.click('[data-act=start]', wait=2000)
            c.dismiss_modals(2)
            if not c.has('#st-gunT'):
                raise AssertionError('%s 營業時看不到槍架 %s' % (sid, c.page.evaluate("[typeof CUR!=='undefined'&&CUR,!!R,ST&&ST.weapon,Object.keys(L)]")) + c.diag('槍架'))
            bb = c.page.locator('#st-gunT').first.bounding_box()
            c.page.screenshot(path='/tmp/gunday-%s.png' % sid)
            c.page.mouse.click(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
            c.page.wait_for_timeout(500)
            if not c.page.evaluate('R.aim'):
                raise AssertionError('%s 槍架點了拿不起槍' % sid + c.diag('槍架'))
            c.expect_clean('%s 武器' % sid)
        finally:
            c.close()


def sc_morph(b, base):
    """工作台只改有變的部分（2026/11/27 手機卡卡）：setHTML 要和整塊重建的結果一模一樣，而且沒變的圖片節點不能被換掉；
    營業中工作台不能每 0.1 秒都整塊重建（啤酒杯的 clipPath id 以前每次都不同）。"""
    c = Ctx(b, base, style='new').open()
    try:
        r = c.page.evaluate("""(()=>{const out=[];const a=document.createElement('div'),z=document.createElement('div');document.body.append(a,z);
          const cases=['<b class="x">1</b><img src="img/art-beermug-1.webp"><i style="width:10%"></i>',
            '<b class="y">2</b><img src="img/art-beermug-1.webp"><i style="width:55%"></i>',
            '<b class="y">2</b><img src="img/art-beertap-1.webp"><i style="width:55%"></i><u>new</u>',
            '<svg viewBox="0 0 10 10"><clipPath id="q1"><rect x="0" y="3" width="10" height="7"/></clipPath><image href="img/art-beermug-1.webp" clip-path="url(#q1)"/></svg>',
            '<svg viewBox="0 0 10 10"><clipPath id="q1"><rect x="0" y="5" width="10" height="5"/></clipPath><image href="img/art-beermug-1.webp" clip-path="url(#q1)"/></svg>',
            'text only','<span>a</span><span>b</span>',''];
          let keep=null;
          cases.forEach((h,i)=>{if(i===1)keep=a.querySelector('img');setHTML(a,h);z.innerHTML=h;
            if(a.innerHTML!==z.innerHTML)out.push('case '+i+': '+a.innerHTML+' != '+z.innerHTML);
            if(i===1&&a.querySelector('img')!==keep)out.push('沒變的圖片被整個換掉了');
            if(i===4&&a.querySelector('rect').namespaceURI!=='http://www.w3.org/2000/svg')out.push('svg 命名空間錯了')});
          a.remove();z.remove();return out})()""")
        if r:
            raise AssertionError('setHTML 局部更新和整塊重建結果不同：\n  ' + '\n  '.join(r))
        to_day(c, 2500)
        n = c.page.evaluate("""new Promise(ok=>{const el=document.getElementById('st-tap');if(!el)return ok(-1);let n=0;
          const mo=new MutationObserver(m=>{n+=m.filter(x=>x.type==='childList').length});mo.observe(el,{childList:true,subtree:true});
          setTimeout(()=>{mo.disconnect();ok(n)},2000)})""")
        if n > 3:
            raise AssertionError('營業中啤酒機的畫面 2 秒內整塊重建了 %s 次（沒有變化也在重建，手機會卡）' % n)
        c.expect_clean('工作台局部更新')
    finally:
        c.close()


def sc_wagashi3d(b, base):
    """和果子屋 3D 試作（dev/wagashi3d/wagashi.html，不在遊戲裡）：開得起來沒錯誤；真實點擊做出三色糰子、醬油糰子（烤＋沾醬）、
    草莓大福（點三下包）、抹茶（手指左右刷到起泡），都進展示櫃；點展示櫃交給點單的客人會收錢；順序錯的糰子不會變成商品；按鈕至少 44px。"""
    ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_IOS)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    def tap(k, i=None, w=260):
        x, y = pg.evaluate("([k,i])=>__wg3pos(k,i)", [k, i]); pg.mouse.click(x, y); pg.wait_for_timeout(w)
    def cased():
        return pg.evaluate("__wg3._case()")
    try:
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        if errs:
            raise AssertionError('和果子屋 3D 試作開啟時有 JS 錯誤：%s' % errs[:3])
        pg.click('[data-x=go]'); pg.wait_for_timeout(300)
        for sel in ('.wg-ctl button',):
            for bt in pg.locator(sel).all():
                bb = bt.bounding_box()
                if not bb or bb['height'] < 44 or bb['width'] < 44:
                    raise AssertionError('和果子屋 3D 試作的按鈕太小：%s %s' % (sel, bb))
        if pg.evaluate("getComputedStyle(document.querySelector('.cback')).display") != 'none':
            raise AssertionError('和果子屋 3D：營業畫面上方不該有「回遊戲」按鈕')
        # 桌面上的標籤（炭火、作業板…）不能沉進桌面被切掉一半
        if pg.evaluate("__wg3._lblN()") < 5 or pg.evaluate("__wg3._lblMinY()") < 0.999:
            raise AssertionError('和果子屋 3D：桌面標籤沉進桌面（最低 y=%s）' % pg.evaluate("__wg3._lblMinY()"))
        # 時鐘跟其他店一樣是營業時間 16:00 往 00:30 走，不是倒數
        t0 = pg.evaluate("document.getElementById('wgT').textContent")
        pg.evaluate("__wg3.t=75"); pg.wait_for_timeout(300)
        t1 = pg.evaluate("document.getElementById('wgT').textContent")
        import re as _re
        m0, m1 = _re.search(r'(\d\d):(\d\d)', t0), _re.search(r'(\d\d):(\d\d)', t1)
        if not m0 or not m1 or m0.group(1) != '16' or not (int(m1.group(1)) * 60 + int(m1.group(2)) > 19 * 60):
            raise AssertionError('和果子屋 3D：時鐘不是 16:00 往後走的營業時間（%s → %s）' % (t0, t1))
        # 窗外天色跟著營業時鐘（2026/12/05）：16:00 白天，過 17:30 傍晚，過 19:00 晚上
        for gt, want in ((0, (0, 0)), (36, (1, 0)), (75, (1, 1))):
            pg.evaluate("__wg3.t=%d" % gt); pg.wait_for_timeout(350)
            sk = pg.evaluate("__wg3._sky()")
            if abs(sk['dusk'] - want[0]) > .05 or abs(sk['night'] - want[1]) > .05:
                raise AssertionError('和果子屋 3D：營業時間第 %d 秒的天色不對（%s，應該是 %s）' % (gt, sk, want))
        pg.evaluate("__wg3.t=0")
        # 客人走進來只能是側面走路圖，不能正面側面一直換
        pg.wait_for_function("__wg3.cust.some(c=>c&&c.st==='walk')", timeout=15000)
        faces = set()
        for _ in range(8):
            faces.update(pg.evaluate("__wg3.cust.filter(c=>c&&c.st==='walk').map(c=>c.face)")); pg.wait_for_timeout(120)
        if faces - {'walk'}:
            raise AssertionError('和果子屋 3D：客人走路時一直換正面／側面（%s）' % faces)
        # 自由創作：順序不對的串＝創作串；隨便疊＝創作塔；餅皮包別的＝神秘大福；丟掉會清空作業板
        tap('skewer'); tap('green'); tap('white'); tap('pink'); tap('berry'); tap('board', w=600)
        tap('anko'); tap('berry'); tap('white'); tap('board', w=600)
        tap('skin'); tap('pink'); tap('board'); tap('board'); tap('board', w=900)
        if sorted(cased()) != ['nazo', 'sozo', 'sozo']:
            raise AssertionError('和果子屋 3D：自由創作沒有變成創作串／創作塔／神秘大福（%s）' % cased())
        tap('white'); tap('trash', w=500)
        if pg.evaluate("!!__wg3.board"):
            raise AssertionError('和果子屋 3D：點「丟掉」沒有清空作業板')
        pg.evaluate("__wg3._clearCase()")
        tap('skewer'); tap('pink'); tap('white'); tap('green'); tap('board', w=700)
        if cased() != ['sanshoku']:
            raise AssertionError('和果子屋 3D：三色糰子沒有進展示櫃（%s）' % cased())
        tap('skewer'); tap('white'); tap('white'); tap('white'); tap('board', w=600)
        if not pg.evaluate("!!__wg3.grill[0]"):
            raise AssertionError('和果子屋 3D：白白白沒有放上炭火')
        tap('skin'); tap('anko'); tap('berry'); tap('board'); tap('board'); tap('board', w=900)
        if 'daifuku' not in cased():
            raise AssertionError('和果子屋 3D：點三下沒有包成草莓大福（%s）' % cased())
        pg.evaluate("__wg3.grill[0]&&(__wg3.grill[0].t=Math.max(__wg3.grill[0].t,4.2))")  # headless 軟體繪圖很慢，直接把烤的時間推到好了
        pg.wait_for_function("__wg3.grill[0]&&__wg3.grill[0].t>=4.2", timeout=15000)
        tap('grillitem', 0, w=300)
        # 沾醬飛過去的動畫跟著畫面幀數走；軟體繪圖（headless）幀數低，等它最多 6 秒，不用固定秒數
        try: pg.wait_for_function("__wg3._case().indexOf('mitarashi')>=0", timeout=6000)
        except Exception: pass
        if 'mitarashi' not in cased():
            raise AssertionError('和果子屋 3D：烤好的醬油糰子點了沒有沾醬進展示櫃（%s）' % cased())
        tap('tea'); tap('tin', w=300)
        if not pg.evaluate("(()=>{const s=__wg3.tea.o.userData.surf;return s.visible&&s.scale.x*0.33<0.27})()"):
            raise AssertionError('和果子屋 3D：抹茶粉比碗還大，跑到碗外面')
        tap('kettle', w=300)
        x, y = pg.evaluate("__wg3pos('teabowl')")
        pg.mouse.move(x - 40, y); pg.mouse.down()
        for k in range(16):
            pg.mouse.move(x + 40, y, steps=3); pg.mouse.move(x - 40, y, steps=3)
            if 'matcha' in cased():
                break
        pg.mouse.up(); pg.wait_for_timeout(700)
        if 'matcha' not in cased():
            raise AssertionError('和果子屋 3D：左右刷了沒有變成抹茶（%s）' % cased())
        # 「隨便做！」的客人什麼菓子都收；有人指名時先給指名的（2026/12/08 玩家回報正規菓子送不出去）
        pg.wait_for_function("__wg3.cust.filter(c=>c&&c.st==='wait').length>=1", timeout=20000)
        pg.evaluate("__wg3.cust.forEach(c=>{if(c&&c.st==='wait'){c.want=['omakase'];c.got=[];c.pat=999}})")
        k0, n0, m1 = cased()[0], len(cased()), pg.evaluate("__wg3.money")
        tap('case', 0, w=400)
        if len(cased()) != n0 - 1 or not pg.evaluate("__wg3.money") > m1:
            raise AssertionError('和果子屋 3D：「隨便做！」的客人不收正規菓子（%s）' % k0)
        m0 = pg.evaluate("__wg3.money")
        for i in range(6):
            pg.evaluate("__wg3.cust.forEach(c=>{if(c&&c.st==='wait'){c.want=['omakase'];c.got=[]}})")
            tap('case', i, w=250)
        if not pg.evaluate("__wg3.money") > m0:
            raise AssertionError('和果子屋 3D：點展示櫃交給客人沒有收到錢（客人：%s，櫃：%s）' % (pg.evaluate("__wg3.cust.map(c=>c&&c.want)"), cased()))
        # 打烊存檔 → 商店真實點擊買升級與店員 → 開下一天生效（展示櫃 8 格、炭火 3 格、店員上班）
        pg.evaluate("__wg3.money=20000;__wg3._end()"); pg.wait_for_timeout(700)
        sv = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if not sv or sv['day'] != 2 or sv['wallet'] < 20000:
            raise AssertionError('和果子屋 3D：打烊後沒有存到第 2 天與錢包（%s）' % sv)
        pg.click('[data-x=shop]'); pg.wait_for_timeout(300)
        pg.click('[data-x=stab][data-t=up]'); pg.wait_for_timeout(200)
        if pg.locator('[data-k=maneki]').count():
            raise AssertionError('和果子屋 3D：招財貓（貓咪）應該已經移除')
        for k in ('case', 'grill'):
            pg.click('[data-x=buy][data-k=%s]' % k); pg.wait_for_timeout(150)
        pg.click('[data-x=stab][data-t=st]'); pg.wait_for_timeout(200)
        for k in ('girl', 'boy'):
            pg.click('[data-x=buy][data-k=%s]' % k); pg.wait_for_timeout(150)
        for bt in pg.locator('.wg-end button').all():
            if bt.is_visible():
                bb = bt.bounding_box()
                if bb['height'] < 44:
                    raise AssertionError('和果子屋 3D：商店按鈕太小 %s' % bb)
        sv = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if sv['up']['case'] != 1 or sv['up']['grill'] != 1 or sv['staff']['girl'] != 1 or sv['staff']['boy'] != 1:
            raise AssertionError('和果子屋 3D：商店買了沒有存進存檔（%s）' % sv)
        for v in (1, 0):  # 店員休假／上班
            pg.click('[data-x=duty][data-k=boy][data-v="%d"]' % v); pg.wait_for_timeout(150)
            if pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1')).rest.boy") != v:
                raise AssertionError('和果子屋 3D：店員休假切換沒有存檔')
        pg.click('[data-x=shopx]'); pg.wait_for_timeout(300)
        pg.click('[data-x=again]'); pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        pg.click('[data-x=go]'); pg.wait_for_timeout(300)
        n = pg.evaluate("[__wg3._nslots(),__wg3.grill.length]")
        if n != [8, 3]:
            raise AssertionError('和果子屋 3D：升級沒生效（展示櫃格數、炭火格數 = %s）' % n)
        pg.wait_for_function("__wg3.served>0", timeout=40000)  # 阿誠做、小春送，玩家沒動手也有客人滿意
        if errs:
            raise AssertionError('和果子屋 3D 營業第 2 天有 JS 錯誤：%s' % errs[:3])
        # 多國語言：英文介面
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test&lang=en', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(500)
        txt = pg.evaluate("[...document.querySelectorAll('.wg-end')].map(e=>e.innerText).join(' ')")
        if 'Wagashi Shop' not in txt or 'Open shop' not in txt or '開店' in txt:
            raise AssertionError('和果子屋 3D：英文介面沒有翻譯（%s）' % txt[:120])
        if errs:
            raise AssertionError('和果子屋 3D 試作操作時有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()


def sc_wagashi3dk(b, base):
    """和果子屋新廚房：存檔給足錢、全部商品買過 → 左邊切 5 間廚房；每間用真實點擊做出商品（小遊戲：控溫／切塊／連點／按住浸入都真的按），
    確認進展示櫃；商店菜單買商品、上架下架（至少留一道）、下架的不會被客人點；新手教學真實點擊走完；舊存檔的招財貓退款一次；沒有貓。"""
    import json as _json
    ALL = ['kashiwa', 'kurimanju', 'monaka', 'dorayaki', 'taiyaki', 'castella', 'pudding', 'yokan', 'warabi', 'anmitsu', 'icemonaka', 'chocobanana']
    def mk(sv):
        ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_IOS)
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        ctx.add_init_script("if(!localStorage.getItem('izakaya-wagashi3d-v1'))localStorage.setItem('izakaya-wagashi3d-v1',%s)" % _json.dumps(_json.dumps(sv)))
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        return ctx, pg, errs
    def tap(pg, kit, key, i=None, w=220):
        x, y = pg.evaluate("([a,k,i])=>__wg3kpos(a,k,i)", [kit, key, i]); pg.mouse.click(x, y); pg.wait_for_timeout(w)
    def ctap(pg, n=0, t=None, w=300):
        pg.wait_for_function("__wg3tw()===0", timeout=30000)  # 東西搬到定位（提起、平移、放下）之後再點
        if t is not None:
            pg.evaluate("t=>{__wg3._KT.dbg.cooks[%d].t=t}" % n, t)
        x, y = pg.evaluate("__wg3cpos(%d)" % n); pg.mouse.click(x, y); pg.wait_for_timeout(w)
    def solve(pg):
        """把正在跑的小遊戲真實做完（控溫拖火力桿／畫圈，噴槍、浸入用拖曳）"""
        lever = 0.5
        for _ in range(400):
            g = pg.evaluate("(()=>{const g=__wg3._KT.dbg.getBusy();return g?{type:g.type,input:g.input,t:g.t,v:g.v,L:g.L,band:g.o.band,zone:g.zone,n:g.o.n,need:g.o.need}:null})()")
            if not g:
                pg.mouse.up(); return
            if g.get('input') in ('torch', 'dip', 'stir'):
                c = pg.evaluate("(()=>{const g=__wg3._KT.dbg.getBusy(),p=g.target(),r=document.querySelector('canvas').getBoundingClientRect();return[p[0]+r.left,p[1]+r.top]})()")
                pg.mouse.move(c[0] + 34, c[1]); pg.mouse.down()
                for i in range(600):
                    if g['input'] == 'stir':
                        t = pg.evaluate("(__wg3._KT.dbg.getBusy()||{}).t")
                        if t is None: break
                        step = 0.55 if t > 0.51 else 0.2
                        ang = (ang + step) if i else 0.0
                        pg.mouse.move(c[0] + 34 * math.cos(ang), c[1] + 22 * math.sin(ang))
                    else:
                        v = pg.evaluate("(__wg3._KT.dbg.getBusy()||{}).v")
                        if v is None or v >= (g['zone'][0] + g['zone'][1]) / 2: break
                        pg.mouse.move(c[0] + (20 if i % 2 else -20), c[1])
                    pg.wait_for_timeout(50)
                pg.mouse.up(); pg.wait_for_timeout(300); continue
            if g.get('input') == 'lever':
                r = pg.evaluate("(()=>{const r=document.querySelector('.wg-game .glever').getBoundingClientRect();return[r.x+r.width/2,r.y,r.height]})()")
                mid = (g['band'][0] + g['band'][1]) / 2
                lever = max(0.0, min(1.0, mid + (mid - g['t']) * 1.5))
                y0 = r[1] + r[2] / 2
                pg.mouse.move(r[0], y0); pg.mouse.down(); pg.mouse.move(r[0], y0 - 10); pg.mouse.move(r[0], y0 - (lever - g['L']) * r[2], steps=2); pg.mouse.up()
                pg.wait_for_timeout(120); continue
            bb = pg.evaluate("(()=>{const e=document.querySelector('.wg-game .gbtn');if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}})()")
            if not bb:
                pg.mouse.up(); continue
            cx, cy = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
            if g['type'] == 'gauge':
                pg.mouse.click(cx, cy); pg.wait_for_timeout(200)
            elif g['type'] == 'cut':
                for _k in range(g['n'] - 1):
                    pg.mouse.click(cx, cy); pg.wait_for_timeout(260)
            elif g['type'] == 'rush':
                for _k in range(g['need'] + 2):
                    pg.mouse.click(cx, cy); pg.wait_for_timeout(40)
        pg.mouse.up()
        raise AssertionError('和果子屋：小遊戲沒有結束 %s' % pg.evaluate("__wg3._KT.dbg.getBusy()&&__wg3._KT.dbg.getBusy().type"))
    def cased(pg):
        return pg.evaluate("__wg3._case()")
    # 2026/12/06：直接動手的操作（拖進烤箱、砧板上劃刀、鍋裡畫圈、噴槍、浸糖衣）都用真的手指動作測
    def mode(pg):
        return pg.evaluate("(()=>{const m=__wg3._KT.dbg.getMode();return m?{type:m.type,v:m.v||0,ready:!!m.ready,cuts:m.cuts?m.cuts.length:0}:null})()")
    def nomode(pg, what, t=40000):
        try: pg.wait_for_function("!__wg3._KT.dbg.getMode()", timeout=t)
        except Exception: raise AssertionError('和果子屋：%s 沒有完成（%s）' % (what, mode(pg)))
    def to_oven(pg, i=None):
        x, y = pg.evaluate("([i])=>__wg3kpos('oven','prep',i)", [i]); tx, ty = pg.evaluate("__wg3kpos('oven','oven')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 20, y - 10, steps=3); pg.mouse.move(tx, ty, steps=10); pg.mouse.up()
        try: pg.wait_for_function("__wg3._KT.dbg.cooks.some(c=>c.key==='oven')", timeout=40000)
        except Exception: raise AssertionError('和果子屋：拖到烤箱沒有開始烤')
    def oven_out(pg):
        pg.evaluate("__wg3._KT.dbg.cooks.find(c=>c.key==='oven').t=11"); pg.wait_for_timeout(200)
        tap(pg, 'oven', 'oven')
        try: pg.wait_for_function("!__wg3._KT.dbg.ovenJob()&&__wg3._KT.dbg.K.oven.tr&&__wg3._KT.dbg.K.oven.tr.stage===1", timeout=40000)
        except Exception: raise AssertionError('和果子屋：點烤箱沒有把烤好的拿出來')
    def chops(pg, what):
        pg.wait_for_function("__wg3tw()===0", timeout=30000)  # 食材還在搬的時候量到的是半路位置，等放好再劃
        m = pg.evaluate("(()=>{const m=__wg3._KT.dbg.getMode();return m&&m.type==='cut'?{x0:m.x0,x1:m.x1,top:m.top,zc:m.zc,n:m.n}:null})()")
        if not m: raise AssertionError('和果子屋：%s 點刀子沒有進入切的動作' % what)
        for i in range(1, m['n']):
            if i > 1: m = pg.evaluate("(()=>{const m=__wg3._KT.dbg.getMode();return m&&m.type==='cut'?{x0:m.x0,x1:m.x1,top:m.top,zc:m.zc,n:m.n}:null})()") or m  # 第一刀會重新量東西的位置，之後用新的
            x = m['x0'] + (m['x1'] - m['x0']) * i / m['n']
            sx, sy = pg.evaluate("([x,y,z])=>__wg3screen(x,y,z)", [x, m['top'], m['zc']])
            pg.mouse.move(sx, sy - 25); pg.mouse.down(); pg.mouse.move(sx, sy + 25, steps=4); pg.mouse.up()
            if i < m['n'] - 1:
                try: pg.wait_for_function("(n=>{const m=__wg3._KT.dbg.getMode();return m&&m.cuts.length>=n&&!m.chopping})(%d)" % i, timeout=30000)
                except Exception: raise AssertionError('和果子屋：%s 劃第 %d 刀沒有切下去（%s）' % (what, i, mode(pg)))
        nomode(pg, what + '切塊')
    def stir(pg):
        pts = pg.evaluate("(()=>{const p=__wg3._KT.dbg.K.cold.S.pot.position;const o=[];for(let i=0;i<=24*5;i++){const a=i/24*Math.PI*2;o.push(__wg3screen(p.x+Math.cos(a)*0.22,p.y+0.1,p.z+Math.sin(a)*0.22))}return o})()")
        pg.mouse.move(*pts[0]); pg.mouse.down()
        for x, y in pts[1:]:
            pg.mouse.move(x, y); pg.wait_for_timeout(30)
            if not mode(pg): break
        pg.mouse.up(); nomode(pg, '蕨餅攪拌')
    def swipe_until(pg, sx, sy, v, what):
        """拖著噴槍在布丁上左右來回，直到焦糖進到綠區再放手"""
        pg.mouse.move(sx, sy); pg.mouse.down()
        for k in range(400):
            pg.mouse.move(sx + (30 if k % 2 else -30), sy, steps=3)
            if pg.evaluate("(v=>{const m=__wg3._KT.dbg.getMode();return !m||m.v>=v})(%s)" % v): break
        pg.mouse.up(); nomode(pg, what)
    def dip_until(pg, sx, sy, v, what):
        """把水果往下拖進鍋，裹到綠區再往上拉起來"""
        pg.mouse.move(sx, sy); pg.mouse.down(); pg.mouse.move(sx, sy + 60, steps=5)
        try: pg.wait_for_function("(v=>{const m=__wg3._KT.dbg.getMode();return !m||m.v>=v})(%s)" % v, timeout=40000)
        finally: pg.mouse.move(sx, sy - 60, steps=6); pg.mouse.up()
        nomode(pg, what)
    def hold_until(pg, sx, sy, v, what):
        pg.mouse.move(sx, sy); pg.mouse.down()
        try: pg.wait_for_function("(v=>{const m=__wg3._KT.dbg.getMode();return !m||m.v>=v})(%s)" % v, timeout=40000)
        finally: pg.mouse.up()
        nomode(pg, what)
    def sprinkle(pg):
        """按住黃豆粉拖到三塊蕨餅上撒"""
        x, y = pg.evaluate("__wg3kpos('cold','kinako')"); pg.mouse.move(x, y); pg.mouse.down()
        for dx in (-0.3, 0, 0.3):
            px, py = pg.evaluate("d=>{const t=__wg3._KT.dbg.K.cold.trayPos;return __wg3screen(t.x+d,1.1,t.z)}", dx)
            pg.mouse.move(px, py, steps=8); pg.wait_for_timeout(1300)
        pg.mouse.up(); pg.wait_for_timeout(300)
    def need(pg, kind, what):
        pg.wait_for_timeout(500)
        try: pg.wait_for_function("k=>__wg3._case().includes(k)", arg=kind, timeout=30000)  # 蒸籠是掀蓋、拿起、再搬進櫃
        except Exception: pass
        if kind not in cased(pg):
            raise AssertionError('和果子屋新廚房：%s 沒有進展示櫃（櫃：%s）' % (what, cased(pg)))
        pg.evaluate("__wg3._clearCase();__wg3.t=0"); pg.wait_for_timeout(100)
    def kit(pg, name):
        pg.wait_for_function("!__wg3._KT.dbg.utBusy()&&!__wg3._KT.dbg.getMode()", timeout=30000)
        pg.click('.wg-kits [data-k=%s]' % name); pg.wait_for_timeout(250)
        if pg.evaluate("__wg3._KT.cur()") != name:
            raise AssertionError('和果子屋：點廚房按鈕沒有切到 %s' % name)
    sv = {'v': 1, 'day': 3, 'wallet': 99999, 'tut': 1, 'up': {'case': 1, 'grill': 0, 'fresh': 2, 'seat': 2, 'sign': 0}, 'own': {k: 1 for k in ALL}}
    ctx, pg, errs = mk(sv)
    try:
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        pg.click('[data-x=go]'); pg.wait_for_timeout(400)
        pg.evaluate("__wg3.cust.forEach(c=>{if(c)c.pat=9999})")
        ks = pg.locator('.wg-kits button')
        if ks.count() != 6:
            raise AssertionError('和果子屋：買齊後左邊應有 6 顆廚房按鈕（主＋5），實際 %s' % ks.count())
        for bt in ks.all():
            bb = bt.bounding_box()
            if not bb or bb['height'] < 44 or bb['width'] < 44:
                raise AssertionError('和果子屋：廚房按鈕太小 %s' % bb)
        pg.screenshot(path='/tmp/wg-main.png')
        # 蒸籠
        kit(pg, 'steam'); pg.screenshot(path='/tmp/wg-steam.png')
        def wrap(want):  # 2026/12/06：對折、包葉、收口＝在作業台上由下往上滑
            pg.wait_for_function("__wg3tw()===0&&!__wg3._KT.dbg.utBusy()", timeout=40000)
            x, y = pg.evaluate("__wg3kpos('steam','prep')")
            pg.mouse.move(x, y + 22); pg.mouse.down(); pg.mouse.move(x, y - 90, steps=8); pg.mouse.up()
            try: pg.wait_for_function("s=>{const t=__wg3._KT.dbg.K.steam.tr;return t&&t.stage===s}", arg=want, timeout=40000)
            except Exception: raise AssertionError('和果子屋：蒸籠往上滑沒有包起來（要到第 %d 步）' % want)
        tap(pg, 'steam', 'rice'); tap(pg, 'steam', 'anko'); wrap(1)
        tap(pg, 'steam', 'steamer', 0)  # 還沒包葉就點蒸籠：只提示下一步，不能進蒸籠
        if pg.evaluate("__wg3._KT.dbg.cooks.length"): raise AssertionError('和果子屋：柏餅還沒包好就進了蒸籠')
        tap(pg, 'steam', 'leaf'); wrap(3)
        tap(pg, 'steam', 'steamer', 0); ctap(pg, 0, 8); need(pg, 'kashiwa', '柏餅')
        tap(pg, 'steam', 'flour'); tap(pg, 'steam', 'teapow')
        for _ in range(3): tap(pg, 'steam', 'prep')
        tap(pg, 'steam', 'anko'); wrap(1); tap(pg, 'steam', 'steamer', 0); ctap(pg, 0, 9); need(pg, 'kurimanju', '茶饅頭')
        # 燒烤
        kit(pg, 'yaki'); pg.screenshot(path='/tmp/wg-yaki.png')
        tap(pg, 'yaki', 'batter'); ctap(pg, 0, 8); tap(pg, 'yaki', 'batter'); ctap(pg, 0, 8)
        tap(pg, 'yaki', 'anko'); tap(pg, 'yaki', 'plate'); need(pg, 'dorayaki', '銅鑼燒')
        tap(pg, 'yaki', 'shell'); ctap(pg, 0, 5); tap(pg, 'yaki', 'anko'); tap(pg, 'yaki', 'plate'); need(pg, 'monaka', '最中')
        tap(pg, 'yaki', 'fmold', 0); tap(pg, 'yaki', 'tbatter'); tap(pg, 'yaki', 'tanko'); tap(pg, 'yaki', 'tbatter'); ctap(pg, 0, 10); need(pg, 'taiyaki', '鯛魚燒')
        # 烤箱
        kit(pg, 'oven'); pg.screenshot(path='/tmp/wg-oven.png')
        tap(pg, 'oven', 'egg'); to_oven(pg); oven_out(pg); tap(pg, 'oven', 'knife'); chops(pg, '卡斯特拉'); need(pg, 'castella', '卡斯特拉')
        tap(pg, 'oven', 'pmix'); to_oven(pg); oven_out(pg); tap(pg, 'oven', 'caramel'); tap(pg, 'oven', 'cherry'); tap(pg, 'oven', 'torch')
        if not mode(pg) or mode(pg)['type'] != 'torch': raise AssertionError('和果子屋：點噴槍沒有拿起噴槍')
        sx, sy = pg.evaluate("(()=>{const t=__wg3._KT.dbg.getMode().tg.position;return __wg3screen(t.x,t.y+0.1,t.z)})()")
        swipe_until(pg, sx, sy, 0.66, '噴槍炙燒'); need(pg, 'pudding', '硬布丁')
        # 冷菓
        kit(pg, 'cold'); pg.screenshot(path='/tmp/wg-cold.png')
        tap(pg, 'cold', 'agar'); tap(pg, 'cold', 'matcha'); tap(pg, 'cold', 'an'); tap(pg, 'cold', 'mould'); ctap(pg, 0, 8.5); chops(pg, '羊羹'); need(pg, 'yokan', '抹茶羊羹')
        tap(pg, 'cold', 'warabip'); tap(pg, 'cold', 'pot'); stir(pg); tap(pg, 'cold', 'knife'); chops(pg, '蕨餅'); sprinkle(pg); need(pg, 'warabi', '蕨餅')
        tap(pg, 'cold', 'glass')
        for k in ('agar', 'beans', 'fruit', 'an'): tap(pg, 'cold', k)
        tap(pg, 'cold', 'glass'); need(pg, 'anmitsu', '餡蜜')
        tap(pg, 'cold', 'shells'); tap(pg, 'cold', 'ice'); tap(pg, 'cold', 'plate'); need(pg, 'icemonaka', '冰淇淋最中')
        # 糖飴
        kit(pg, 'candy'); pg.screenshot(path='/tmp/wg-candy.png')
        # 2026/12/08 下一步提示：作業台空著要告訴你先點竹籤，每一步都講下一步（發光圈在下一個站台）
        hintTxt = lambda: pg.evaluate("document.querySelector('.wg-hint').textContent")
        pg.wait_for_timeout(300)
        h0 = hintTxt()
        if not h0.startswith('👉'): raise AssertionError('和果子屋糖飴廚房：作業台空著沒有「下一步」提示（實際：%s）' % h0)
        tap(pg, 'candy', 'stick')
        h1 = hintTxt()
        if not h1.startswith('👉') or h1 == h0: raise AssertionError('糖飴廚房：拿了竹籤沒有換成下一步提示（實際：%s）' % h1)
        tap(pg, 'candy', 'banana')
        h2 = hintTxt()
        if not h2.startswith('👉') or h2 in (h0, h1): raise AssertionError('糖飴廚房：串好水果沒有換成下一步提示（實際：%s）' % h2)
        tap(pg, 'candy', 'choco')
        try: pg.wait_for_function("(()=>{const m=__wg3._KT.dbg.getMode();return m&&m.ready})()", timeout=30000)
        except Exception: raise AssertionError('和果子屋：點巧克力沒有把水果拿到鍋子上方')
        # 2026/12/08 浸太久（裹太厚）水果要放回作業台、不算裹好，可以再點鍋子重浸
        sx, sy = pg.evaluate("__wg3kpos('candy','choco')")
        pg.mouse.move(sx, sy); pg.mouse.down(); pg.mouse.move(sx, sy + 60, steps=5)
        try: pg.wait_for_function("!__wg3._KT.dbg.getMode()", timeout=40000)
        finally: pg.mouse.move(sx, sy - 60, steps=6); pg.mouse.up()
        pg.wait_for_timeout(300)
        if pg.evaluate("!!__wg3._KT.dbg.K.candy.tr.coat"): raise AssertionError('糖飴廚房：浸太久垮了還是算裹好，不能重浸')
        if not pg.evaluate("!!__wg3._KT.dbg.K.candy.tr.fruit"): raise AssertionError('糖飴廚房：垮了之後水果不見了')
        pg.wait_for_function("__wg3tw()===0", timeout=30000)
        tap(pg, 'candy', 'choco')
        try: pg.wait_for_function("(()=>{const m=__wg3._KT.dbg.getMode();return m&&m.ready})()", timeout=30000)
        except Exception: raise AssertionError('和果子屋：垮了之後再點巧克力沒有重新浸')
        sx, sy = pg.evaluate("__wg3kpos('candy','choco')"); dip_until(pg, sx, sy, 0.62, '浸巧克力'); tap(pg, 'candy', 'sprinkle')
        tap(pg, 'candy', 'rackbase'); ctap(pg, 0, 6); need(pg, 'chocobanana', '巧克力香蕉')
        # 回主廚房：還能做三色糰子，且主廚房物件看得到
        kit(pg, 'main')
        tap_main = lambda k, i=None: (lambda xy: (pg.mouse.click(xy[0], xy[1]), pg.wait_for_timeout(220)))(pg.evaluate("([k,i])=>__wg3pos(k,i)", [k, i]))
        for k in ('skewer', 'pink', 'white', 'green', 'board'): tap_main(k)
        need(pg, 'sanshoku', '回主廚房做三色糰子')
        if pg.evaluate("document.querySelector('.wg-cat,.cat')"):
            raise AssertionError('和果子屋：還有貓咪元素')
        if errs:
            raise AssertionError('和果子屋新廚房有 JS 錯誤：%s' % errs[:3])
        # 2026/12/08 阿誠（職人）也幫忙做新廚房的菜：只留糖衣水果上架，客人只點它，買了阿誠就會自己做進展示櫃（品質普通）
        ctx.close()
        sv2 = dict(sv, staff={'boy': 1}, off={'sanshoku': 1, 'mitarashi': 1, 'daifuku': 1}, own={'chocobanana': 1})
        ctx, pg, errs = mk(sv2)
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        pg.click('[data-x=go]'); pg.wait_for_timeout(400)
        pg.evaluate("__wg3.cust.forEach(c=>{if(c)c.pat=9999})")
        try:
            for _ in range(60):
                pg.evaluate("__wg3.cust.forEach(c=>{if(c)c.pat=9999})")
                if 'chocobanana' in pg.evaluate("__wg3._case()"): break
                pg.wait_for_timeout(1000)
        except Exception: pass
        if 'chocobanana' not in pg.evaluate("__wg3._case()"):
            raise AssertionError('和果子屋：阿誠沒有幫忙做糖衣水果（櫃：%s）' % pg.evaluate("__wg3._case()"))
        if errs: raise AssertionError('阿誠代做新廚房有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()
    # ---- 商店菜單：買商品、上下架、至少留一道、客人不點下架的 ----
    ctx, pg, errs = mk({'v': 1, 'day': 2, 'wallet': 20000, 'tut': 1, 'up': {'maneki': 1}})
    try:
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        sv0 = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if sv0['up'].get('maneki') != 0 or sv0.get('mrf') != 1 or sv0['wallet'] != 22000:
            raise AssertionError('和果子屋：舊存檔的招財貓沒有退款一次（%s）' % sv0)
        pg.click('[data-x=shop]'); pg.wait_for_timeout(300)
        if pg.locator('[data-x=stab][data-t=menu].on').count() != 1:
            raise AssertionError('和果子屋：商店預設不是菜單分頁')
        for bt in pg.locator('.shop .row button').all():
            bb = bt.bounding_box()
            if bb and bb['height'] < 44:
                raise AssertionError('和果子屋：商店菜單按鈕太小 %s' % bb)
        pg.screenshot(path='/tmp/wg-shopmenu.png')
        # 商店按完按鈕不能跳回最上面（2026/12/03 使用者回報每按一次就要重新滑）
        pg.evaluate("document.querySelector('.card.shop').scrollTop=240")
        before = pg.evaluate("document.querySelector('.card.shop').scrollTop")
        if before < 50:
            raise AssertionError('和果子屋：商店菜單清單捲不動（scrollTop=%s）' % before)
        pos = pg.evaluate("(()=>{const l=document.querySelector('.card.shop').getBoundingClientRect();for(const b of document.querySelectorAll('.card.shop [data-x=offt]')){const r=b.getBoundingClientRect();if(r.top>l.top+4&&r.bottom<l.bottom-4)return [r.x+r.width/2,r.y+r.height/2]}return null})()")
        if not pos:
            raise AssertionError('和果子屋：捲動後找不到可點的上下架按鈕')
        pg.mouse.click(pos[0], pos[1]); pg.wait_for_timeout(300)
        after = pg.evaluate("document.querySelector('.card.shop').scrollTop")
        if abs(after - before) > 2:
            raise AssertionError('和果子屋：商店按完按鈕清單跳回去了（%s → %s）' % (before, after))
        pg.mouse.click(pos[0], pos[1]); pg.wait_for_timeout(300)  # 再按一次還原
        pg.click('[data-x=buyp][data-k=dorayaki]'); pg.wait_for_timeout(250)
        sv1 = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if not sv1['own'].get('dorayaki') or sv1['wallet'] >= 22000:
            raise AssertionError('和果子屋：買銅鑼燒沒有存檔或沒扣錢（%s）' % sv1)
        for k in ('sanshoku', 'mitarashi', 'daifuku', 'dorayaki'):
            pg.click('[data-x=offt][data-k=%s]' % k); pg.wait_for_timeout(150)
        pg.click('[data-x=offt][data-k=matcha]'); pg.wait_for_timeout(150)
        sv2 = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if sorted(sv2['off']) != ['dorayaki', 'daifuku', 'mitarashi', 'sanshoku'][::-1] and sorted(sv2['off']) != sorted(['sanshoku', 'mitarashi', 'daifuku', 'dorayaki']):
            raise AssertionError('和果子屋：最後一道菜不該能下架（off=%s）' % sv2['off'])
        pg.click('[data-x=shopx]'); pg.wait_for_timeout(2500)  # 開店前買的：關閉商店會重新整理，下一次開店生效
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(600)
        pg.click('[data-x=go]'); pg.wait_for_timeout(300)
        seen = set()
        for _ in range(60):
            seen.update(pg.evaluate("__wg3.cust.filter(c=>c).flatMap(c=>c.want)")); pg.wait_for_timeout(400)
            if len(seen) and pg.evaluate("__wg3.cust.filter(c=>c).length") >= 2 and _ > 12:
                break
        if not seen or seen - {'matcha', 'omakase'}:
            raise AssertionError('和果子屋：下架的商品還是被客人點了（%s）' % seen)
        if errs:
            raise AssertionError('和果子屋商店有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()
    # ---- 新手教學：真實點擊走完（重播），再確認首次開店會自動跑 ----
    ctx, pg, errs = mk({'v': 1, 'day': 1, 'wallet': 0})
    try:
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test&tutauto', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(800)
        pg.click('[data-x=go]'); pg.wait_for_timeout(500)
        if not pg.evaluate("!!__wg3.tut") or pg.locator('.wg-tut .vn').count() == 0:
            raise AssertionError('和果子屋：第一次開店沒有自動跑新手教學')
        pg.screenshot(path='/tmp/wg-tut1.png')
        tb = pg.locator('.vn-nm button').bounding_box()
        if not tb or tb['height'] < 44:
            raise AssertionError('和果子屋：教學「跳過教學」按鈕太小 %s' % tb)
        if pg.locator('.vn-por').count() != 1 or pg.locator('.vn-box.bot').count() != 1:
            raise AssertionError('和果子屋：教學畫面要跟居酒屋一樣（大立繪＋底部對話框）')
        t0 = pg.evaluate("__wg3.t"); pg.wait_for_timeout(600)
        if pg.evaluate("__wg3.t") != t0:
            raise AssertionError('和果子屋：教學中時間還在走')
        pg.click('.vn.vsay'); pg.wait_for_timeout(300); pg.screenshot(path='/tmp/wg-tut2.png')
        pg.click('.vn.vsay'); pg.wait_for_timeout(300)
        # 動手做三色糰子（教學會停在要你做的那一步）
        for k in ('skewer', 'pink', 'white', 'green', 'board'):
            x, y = pg.evaluate("([k,i])=>__wg3pos(k,i)", [k, None]); pg.mouse.click(x, y); pg.wait_for_timeout(260)
            if k == 'white': pg.screenshot(path='/tmp/wg-tut3.png')
        pg.wait_for_timeout(500)
        if 'sanshoku' not in cased(pg):
            raise AssertionError('和果子屋教學：沒有做出三色糰子（櫃：%s）' % cased(pg))
        pg.screenshot(path='/tmp/wg-tut4.png')
        x, y = pg.evaluate("([k,i])=>__wg3pos(k,i)", ['case', pg.evaluate("__wg3._case().indexOf('sanshoku')")]); pg.mouse.click(x, y + 9); pg.wait_for_timeout(900)  # 點盤面：正中心剛好是糰子和盤子中間的空隙
        for _ in range(4):
            if pg.locator('.vn.vsay').count():
                pg.click('.vn.vsay'); pg.wait_for_timeout(250)
        pg.wait_for_timeout(300)
        if pg.evaluate("!!__wg3.tut"):
            raise AssertionError('和果子屋：教學走完後還卡在教學')
        svt = pg.evaluate("JSON.parse(localStorage.getItem('izakaya-wagashi3d-v1'))")
        if svt.get('tut') != 1:
            raise AssertionError('和果子屋：教學走完沒有記下已看過（%s）' % svt)
        if pg.evaluate("__wg3.money") != 0 or cased(pg):
            raise AssertionError('和果子屋：教學的錢和展示櫃沒有清掉')
        if errs:
            raise AssertionError('和果子屋教學有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()



def sc_corner(b, base):
    """街角試作（dev/corner/corner.html，我的島改畫風的試水溫）：開得起來、沒有錯誤；
    搖桿真實拖曳會走路、點地面會走過去、白天／傍晚／夜晚按鈕真實點擊會切換；一幀 draw call 不能爆量；按鈕至少 44px。"""
    ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_IOS)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    try:
        pg.goto(base + '/dev/corner/corner.html?test', wait_until='load', timeout=60000)
        pg.wait_for_function('window.CORNER&&CORNER.probe().calls>0', timeout=30000)
        pg.wait_for_timeout(800)
        if errs:
            raise AssertionError('街角試作開啟時有 JS 錯誤：%s' % errs[:3])
        calls = min(pg.evaluate('CORNER.probe().calls') for _ in range(6) if pg.wait_for_timeout(100) or True)
        if calls > 320:
            raise AssertionError('街角試作一幀畫了 %s 次（draw call），手機會卡；新零件要經過 mergeStatic 合併' % calls)
        for sel in ('.cjoy', '.cbar button', '.cback'):
            for bt in pg.locator(sel).all():
                bb = bt.bounding_box()
                if not bb or bb['height'] < 44 or bb['width'] < 44:
                    raise AssertionError('街角試作的按鈕太小：%s %s' % (sel, bb))
        j = pg.locator('.cjoy').bounding_box(); cx, cy = j['x'] + j['width'] / 2, j['y'] + j['height'] / 2
        a = pg.evaluate('CORNER.probe().me'); pg.mouse.move(cx, cy); pg.mouse.down()
        for k in range(10):
            pg.mouse.move(cx, cy - k * 6); pg.wait_for_timeout(30)
        pg.wait_for_timeout(1500); pg.mouse.up()
        z = pg.evaluate('CORNER.probe().me')
        if not z[1] < a[1] - 2:
            raise AssertionError('街角試作：搖桿往上推，角色沒有往前走（%s → %s）' % (a, z))
        pg.mouse.click(700, 330); pg.wait_for_timeout(2500)
        z2 = pg.evaluate('CORNER.probe().me')
        if not z2[0] > z[0] + 1:
            raise AssertionError('街角試作：點右邊地面，角色沒有走過去（%s → %s）' % (z, z2))
        for t in ('night', 'eve', 'day'):
            pg.click('.cbar [data-t=%s]' % t); pg.wait_for_timeout(250)
            if pg.evaluate('CORNER.time') != t:
                raise AssertionError('街角試作：按「%s」沒有切換時間' % t)
        if errs:
            raise AssertionError('街角試作操作時有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()


KT_POS = """([s,i])=>(__kt.ST[s].batches[i]?.meshes||[]).map(m=>{m.geometry.computeBoundingBox();
  const p=m.localToWorld(m.geometry.boundingBox.getCenter(__kt.camera.position.clone()));return __kt.proj(p.x,p.y,p.z)})"""


def kt_hold(pg, a, c):
    """長按食材，等整份浮起來再拖到 c。"""
    pg.evaluate("document.querySelector('#hint').textContent=''")
    pg.mouse.move(*a); pg.mouse.down()
    pg.wait_for_function("document.querySelector('#hint').textContent.startsWith('整份拿起來')", timeout=9000)
    pg.mouse.move((a[0]+c[0])/2, (a[1]+c[1])/2, steps=4); pg.mouse.move(*c, steps=4); pg.mouse.up(); pg.wait_for_timeout(350)


def kt_knife(pg, u=0, side=0):
    """直接點刀子（2026/12/26 Harry：不要按鈕）。u：-1 一端～1 另一端；side：往旁邊偏幾 px。"""
    q = "([u])=>{const k=__kt.ST.board.knife,B=__kt.knifeBox,c=B.min.clone().add(B.max).multiplyScalar(.5),p=k.localToWorld(c.set(c.x+(B.max.x-B.min.x)/2*u,0,c.z));return __kt.proj(p.x,p.y,p.z)}"
    a, b = pg.evaluate(q, [u]), pg.evaluate(q, [u+.2]); L = math.hypot(b[0]-a[0], b[1]-a[1])
    x, y = a[0]-(b[1]-a[1])/L*side, a[1]+(b[0]-a[0])/L*side
    pg.touchscreen.tap(x, y) if pg.evaluate("'ontouchstart' in window") else pg.mouse.click(x, y); pg.wait_for_timeout(450)
    return x, y


def kt_store(pg, st, i=0):
    """長按整份拖進備料盤。"""
    pg.wait_for_timeout(400)
    kt_hold(pg, pg.evaluate(KT_POS, [st, i])[0], (420, 362))
    if pg.evaluate("s=>__kt.ST[s].batches.length", st): raise AssertionError('長按拖到備料盤，沒有整份收起來')


def sc_kitchen_steak(b, base):
    """切蘆筍、手轉旋鈕、翻牛排、落盤、醬料與照片。"""
    ctx = b.new_context(viewport=dict(width=844,height=390), has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page()
    errors = []
    pg.on('pageerror', lambda exc: errors.append(str(exc)))
    try:
        pg.goto(base+'/dev/kitchen/kitchen.html')
        pg.wait_for_function('window.__kt')
        pg.tap('[data-a=helpx]')
        def btn(t):
            pg.locator('#ctx button',has_text=t).first.tap()
        def chip(t):
            pg.locator('.chip',has_text=t).first.tap()
            pg.wait_for_timeout(450)
        def swipe(x,y,u,v):
            pg.mouse.move(x,y)
            pg.mouse.down()
            pg.mouse.move(u,v,steps=4)
            pg.mouse.up()
        btn('牛排時蔬')
        pg.wait_for_function("document.body.dataset.rapier==='0.17.3'")
        pg.wait_for_timeout(850)
        chip('蘆筍')
        swipe(422,128,422,251)
        assert pg.evaluate('__kt.ST.board.batches[0].meshes.length')==1, '沒拿刀就切到了'
        kt_knife(pg)
        swipe(422,128,422,251)
        assert pg.evaluate('__kt.ST.board.batches[0].meshes.length')==2, '蘆筍應切成兩段'
        kt_knife(pg)
        kt_store(pg,'board')
        pg.evaluate("__kt.view('stove',true)")
        pg.wait_for_timeout(750)
        chip('沙朗')
        x,y=pg.evaluate("()=>{let k=__kt,p=k.HITS.find(o=>o.userData.tag==='knob0').getWorldPosition(k.camera.position.clone());return k.proj(p.x,p.y,p.z)}")
        swipe(x,y,x+107,y)
        pg.wait_for_function('__kt.ST.pan.batches[0].d>.38',timeout=45000)
        x1,y1=pg.evaluate("()=>{const s=__kt.ST.pan;return __kt.proj(s.x,s.y+.06,s.z)}")
        swipe(x1,y1,x1,y1-66)
        pg.wait_for_function('__kt.ST.pan.batches[0].flipped && __kt.ST.pan.batches[0].d>.95',timeout=50000)
        swipe(x,y,x-110,y)
        btn('盛起')
        pg.evaluate("__kt.view('table',true)")
        pg.wait_for_timeout(550)
        chip('沙朗')
        pg.locator('.chip',has_text='蘆筍').filter(has_text='切好了').tap()
        pg.wait_for_timeout(1800)
        assert pg.evaluate('document.body.dataset.bodies')=='3', '牛排和兩段蘆筍應有三個剛體'
        for label in ['黑胡椒','照燒醬']:
            btn(label)
            swipe(378,182,452,201)
            pg.tap('[data-a=drop]')
        btn('成品特寫')
        pg.wait_for_selector('dialog canvas')
        pg.tap('dialog button')
        pg.tap('#done')
        assert pg.locator('.dn').input_value()=='香煎牛排佐時蔬'
        assert not errors,errors
    finally:
        ctx.close()

def sc_kitchen_plate(b, base):
    """高解析相容模式及切片從備料盤拖放、單獨移動。"""
    ctx = b.new_context(viewport=dict(width=844, height=390), device_scale_factor=2, has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page()
    errors = []
    pg.on('pageerror', lambda exc: errors.append(str(exc)))
    try:
        pg.goto(base+'/dev/kitchen/kitchen.html?compat=1')
        pg.wait_for_function('window.__kt')
        pg.tap('[data-a=helpx]')
        ev = pg.evaluate
        wait = pg.wait_for_timeout
        assert ev('document.querySelector("#cv").width') == 1688
        def drag(x,y,u,v):
            pg.mouse.move(x,y)
            pg.mouse.down()
            pg.mouse.move(u,v,steps=4)
            pg.mouse.up()
            wait(400)
        def shot(name):
            wait(500)
            pg.screenshot(path='/tmp/k24-'+name+'.png')
            print(name)
        ev("__kt.view('cut',true)")
        wait(750)
        for food in ['lettuce','carrot','cucumber']:
            ev("__kt.toHand(__kt.makeBatch(__kt.BY['%s']))" % food)
            pg.locator('.chip').last.tap()
            shot(food)
            if food=='cucumber':
                kt_knife(pg)
                for x in [350,396,443,488]:
                    drag(x,115,x,276)
                shot('cut')
                kt_knife(pg)
            kt_store(pg,'board')
        pg.wait_for_function('document.body.dataset.rapier', timeout=30000)
        ev("__kt.view('table',true)")
        wait(800)
        box = pg.locator('.chip',has_text='小黃瓜').first.bounding_box()
        drag(box['x']+30,box['y']+20,422,190)
        wait(2500)
        shot('plate')
        positions="""()=>__kt.ST.plate.batches[0].meshes.map(m=>{
          const p=m.localToWorld(m.geometry.boundingBox.getCenter(__kt.camera.position.clone()));
          return __kt.proj(p.x,p.y,p.z)})"""
        before = ev(positions)
        heights = ev('()=>__kt.ST.plate.batches[0].meshes.map(m=>m.localToWorld(m.geometry.boundingBox.getCenter(__kt.camera.position.clone())).y)')
        print(before)
        assert len(before)>=4
        x,y = min(before)
        drag(x,y,339,220)
        wait(2500)
        shot('move')
        after = ev(positions)
        assert len(before)==len(after), '拖一塊之後塊數變了'
        k=before.index([x,y])
        assert abs(after[k][0]-339)<60 and abs(after[k][1]-220)<60, '拖的那一塊沒有落在放手的地方：%s' % after[k]
        # 重力與堆疊（2026/12/23）：整批落在手指附近一堆，不會自動散成一圈；至少一塊疊在別塊上面
        assert all(abs(u-422)<110 and abs(v-190)<95 for u,v in before), '沒有落在放手的地方：%s' % before
        assert max(heights)-min(heights)>.02, '每一塊都貼在同一個高度，沒有疊起來：%s' % heights
        assert not errors, errors
    finally:
        ctx.close()

def sc_kitchen_mix(b, base):
    """橫向手機手勢，敲蛋、切蔥、移動、炒飯和裝盤。"""
    ctx = b.new_context(viewport=dict(width=844, height=390), has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page()
    try:
        pg.goto(base + '/dev/kitchen/kitchen.html?compat=1')
        pg.wait_for_function('window.__kt')
        pg.tap('[data-a=helpx]')
        ev = pg.evaluate
        wait = pg.wait_for_timeout

        def shot(n):
            wait(500)
            pg.screenshot(path='/tmp/check-kitchen-' + n + '.png')
            print('captured', n)

        def view(v):
            print(v)
            ev("__kt.view('%s',true)" % v)
            wait(550)

        def pos(tag):
            a = ev("(()=>{let k=__kt,p=k.HITS.find(o=>o.userData.tag==='%s').getWorldPosition(k.camera.position.clone());return k.proj(p.x,p.y,p.z)})()" % tag)
            print(tag, a)
            return a

        def drag(a, dx=0, dy=0):
            pg.mouse.move(*a)
            pg.mouse.down()
            pg.mouse.move(a[0] + dx, a[1] + dy, steps=3)
            pg.mouse.up()
            wait(200)

        def check(e):
            print(e, ev(e))
            assert ev(e)
        pg.set_default_timeout(5000)

        def btn(t):
            pg.locator('#ctx button', has_text=t).first.click()
            wait(300)

        def chip(t):
            pg.locator('.chip', has_text=t).first.click()
            wait(300)
        btn('蛋炒飯試玩')
        wait(1200)
        shot('start')
        chip('雞蛋')
        pg.mouse.click(422, 190)
        wait(250)
        drag((422, 193), 68, 5)
        drag((469, 195), -98, 0)
        drag((380, 195), 100, 10)
        drag((460, 195), -100, 0)
        shot('egg')
        check('__kt.ST.board.batches[0].loose')
        kt_store(pg,'board')
        chip('青蔥')
        shot('green')
        kt_knife(pg)
        for x in [355, 411, 474]:
            drag((x, 114), 0, 180)
        shot('slices')
        check('__kt.ST.board.batches[0].meshes.length>=3')
        kt_knife(pg)
        centers = '__kt.ST.board.batches[0].meshes.map(m=>m.geometry.boundingBox.min.z)'
        before = ev(centers)
        drag((385, 195), -40, 58)
        after = ev(centers)
        assert len(before) == len(after) and sum((abs(x - y) > 0.001 for x, y in zip(before, after))) == 1
        shot('moved')
        kt_store(pg,'board')
        view('stove')
        btn('倒油')
        drag((253, 190), 110, 0)
        for t in ['雞蛋', '白飯', '青蔥']:
            chip(t)
        drag(pos('knob0'), 90)
        drag((258, 175), 92, 20)
        drag((339, 201), -90, 13)
        shot('mixed')
        check('__kt.ST.pan.batches.some(b=>b.I.id==="rice"&&b.stirred)')
        btn('盛起')
        view('table')
        assert pg.locator('.chip').count() == 1, '一起炒的應該盛成一份'
        chip('蛋炒飯')
        check('__kt.ST.plate.batches.length===3&&__kt.ST.plate.batches.every(b=>b.mix&&b.mix===__kt.ST.plate.batches[0].mix)')
        shot('dish')
        pg.click('#done')
        shot('graded')
        assert '蛋炒飯' in pg.locator('.dn').input_value()
    finally:
        ctx.close()

def sc_kitchen_stir(b, base):
    """炒在一起的菜（2026/12/26 Harry：要考慮玩家會做的各種情況）：盛起一份、沒炒不合、回鍋加料、進烤箱、拖一半取消、牛排不被混進去、荷包蛋不破。"""
    ctx = b.new_context(viewport=dict(width=844, height=390), has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page(); errors = []; pg.on('pageerror', lambda exc: errors.append(str(exc)))
    ev, wait = pg.evaluate, pg.wait_for_timeout
    chips = lambda: [t.split('\n')[0] for t in pg.locator('.chip').all_inner_texts()]
    at = lambda st: [tuple(x) for x in ev("s=>__kt.ST[s].batches.map(b=>[b.I.id,b.mix?b.mix.name:'',!!b.loose])", st)]
    # 測試機畫 3D 很慢：操作時先不畫，換畫面才畫幾格
    quiet = "()=>{window.__hid=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__hid})}"
    def view(v): ev("v=>{__hid=false;__kt.view(v,true);const f=n=>new Promise(r=>requestAnimationFrame(r)).then(()=>n?f(n-1):__hid=true);return f(3)}", v)
    def tap(i=0): pg.locator('.chip').nth(i).tap(); wait(60)
    def drag(a, c):
        pg.mouse.move(*a); pg.mouse.down(); pg.mouse.move((a[0]+c[0])/2, (a[1]+c[1])/2, steps=4); pg.mouse.move(*c, steps=4); pg.mouse.up(); wait(30)
    def stir():
        for a, c in [((250,170),(360,200)),((350,215),(240,205)),((300,150),(305,240)),((345,160),(250,190))]: drag(a, c)
    def take(id, cuts=0, crack=0):
        ev("""([id,n,crack])=>{const k=__kt,b=k.makeBatch(k.BY[id]);b.d=.95;k.toHand(b);if(!n)return;
          k.view('cut',true);k.put(b,k.ST.board,null,null);for(let i=0;i<n;i++){const x=-.5+(i+.5)/n;k.cut(x,-.36,x+.01,.4)}k.toHand(b)}""", [id, cuts, crack])
    def egg(): # 真的敲開，不打散
        take('egg'); view('cut'); tap(pg.locator('.chip').count()-1); pg.mouse.click(422, 190); wait(300)
        assert ev('__kt.ST.board.batches[0].cracked'); kt_store(pg, 'board')
    def store(): pg.locator('#ctx button', has_text='盛起').tap(); wait(300)
    def clear(): ev("()=>{for(const b of [...__kt.batches]){__kt.toHand(b)}}"); pg.reload(); pg.wait_for_function('window.__kt'); pg.wait_for_function("document.body.dataset.rapier==='0.17.3'"); ev(quiet)
    try:
        pg.goto(base+'/dev/kitchen/kitchen.html'); pg.wait_for_function('window.__kt'); pg.tap('[data-a=helpx]'); pg.wait_for_function("document.body.dataset.rapier==='0.17.3'"); ev(quiet)
        # 荷包蛋單獨推不會破；加了飯再炒就散開
        egg(); view('stove'); tap(); stir(); assert at('pan') == [('egg','',False)], at('pan')
        take('scallion', 9); take('rice'); view('stove')
        store(); assert len(chips()) == 3 and '一起炒' not in pg.locator('#hint').inner_text(), '沒翻炒過不該合成一份：%s' % chips()
        for _ in range(3): tap()
        stir(); assert all(x[2] for x in at('pan') if x[0] != 'scallion'), '飯和蛋沒有炒散'
        # 長按後放回鍋裡：還在鍋裡、沒有合起來
        kt_hold(pg, (300,185), (320,150)); assert len(at('pan')) == 3
        store(); assert chips() == ['蛋炒飯'], chips()
        # 上盤：拖到一半放在盤子外面要回備料盤
        view('table'); b0 = pg.locator('.chip').bounding_box(); p0 = (b0['x']+25, b0['y']+20)
        drag(p0, (760, 150)); assert chips() == ['蛋炒飯'] and not at('plate'), '沒放到盤子上應該還在備料盤'
        drag(p0, (422, 195)); assert [x[1] for x in at('plate')] == ['蛋炒飯']*3 and not chips()
        c = "()=>{const b=__kt.ST.plate.batches[0];return __kt.proj(b.g.position.x,b.g.position.y+.1,b.g.position.z)}"
        a = ev(c); drag(a, (a[0]+45, a[1]+10)); z = ev(c); assert z[0]-a[0] > 15, '盤子上拖不動整份'
        assert ev("()=>new Set(__kt.ST.plate.batches.map(b=>b.g.position.x.toFixed(4)+b.g.position.z.toFixed(4))).size") == 1, '一份裡的東西散開了'
        drag(z, (420, 364)); assert chips() == ['蛋炒飯'], '收不回備料盤'
        # 烤箱門關著、砧板都放不進去，東西不能不見
        for v in ('oven','cut'): view(v); tap(); assert chips() == ['蛋炒飯'], v
        # 回鍋加蝦再炒，還是一份
        take('prawn', 3); view('stove'); tap(); tap(); stir(); stir(); store(); assert chips() == ['蝦仁蛋炒飯'], chips()
        clear()
        # 麵、豆子這類散料；切好的肉和菜（沒有飯麵）
        for ids, name in (((('ramen',0),('cabbage',8),('pork_belly',7)), '豬肉炒麵'), ((('bell_green',8),('beef_sirloin',8)), '青椒炒牛肉')):
            for i, n in ids: take(i, n)
            view('stove')
            for _ in ids: tap()
            stir(); stir(); store(); assert chips() == [name], chips()
            clear()
        # 牛排時蔬：推來推去也不會被混成一份
        pg.locator('#ctx button', has_text='牛排時蔬').tap(); wait(1500); n = len(chips()); view('stove')
        for _ in range(n): tap()
        stir(); store(); assert len(chips()) == n and not any('炒' in t for t in chips()), chips()
        assert not errors, errors
    finally:
        ctx.close()

def sc_kitchen_hands(b, base):
    """拿菜、拿刀、翻炒、旋鈕（2026/12/24 Harry 定案）：拖＝一塊，長按＝整份，點刀才切，鍋裡拖＝翻炒，旋鈕點一下換火力。"""
    ctx = b.new_context(viewport=dict(width=844, height=390), has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page(); errors = []
    pg.on('pageerror', lambda exc: errors.append(str(exc)))
    ev, wait = pg.evaluate, pg.wait_for_timeout
    cdp = ctx.new_cdp_session(pg)
    def drag(a, c):
        # 帶著真手指的時間送出：測試機畫一格可能要半秒，照送出的時間算會變成長按
        t = time.time(); f = lambda k, x, y, at, **o: cdp.send('Input.dispatchMouseEvent', dict(type=k, x=x, y=y, button='left', timestamp=at, **o))
        f('mousePressed', *a, t, buttons=1, clickCount=1)
        for i in range(1, 9): f('mouseMoved', a[0]+(c[0]-a[0])*i/8, a[1]+(c[1]-a[1])*i/8, t+i*.03, buttons=1)
        f('mouseReleased', *c, time.time(), clickCount=1); wait(400)
    n = lambda st: [x for x in ev("s=>__kt.ST[s].batches.map(b=>b.meshes.length)", st)]
    pos = lambda st: ev(KT_POS, [st, 0])
    far = lambda p, q: abs(p[0]-q[0]) + abs(p[1]-q[1])
    try:
        pg.goto(base+'/dev/kitchen/kitchen.html'); pg.wait_for_function('window.__kt'); pg.tap('[data-a=helpx]')
        pg.wait_for_function("document.body.dataset.rapier==='0.17.3'")
        ev("()=>{__kt.view('cut',true);__kt.toHand(__kt.makeBatch(__kt.BY.carrot))}"); wait(700)
        pg.locator('.chip').first.tap(); wait(500)
        held = lambda: '再點刀子' in pg.locator('#hint').text_content()
        assert not pg.locator('#knifetag').count(), '拿刀按鈕應該拿掉了'
        for u, side in ((-.9,0),(0,0),(.9,0),(0,22),(.4,-22)):   # 刀柄、刀身、刀尖、旁邊 22px 都要點得到，再點放回去
            kt_knife(pg, u, side); assert held(), '點刀子拿不起來：%s %s' % (u, side)
            kt_knife(pg, u); assert not held(), '再點刀子沒放回去'
        drag((422,125),(422,245)); assert n('board') == [1], '沒拿刀就切到了'
        kt_knife(pg)
        for x in (350,390,430,470): drag((x,110),(x,285))
        k = n('board')[0]; assert k >= 4, '拿刀切四下只有 %s 塊' % k
        kt_knife(pg)
        a = pos('board'); m = sorted(a)[1]; i = a.index(m); drag(m, (m[0]-10, m[1]+45)); z = pos('board')
        assert n('board') == [k] and far(a[i], z[i]) > 20 and all(far(p,q) < 3 for t,(p,q) in enumerate(zip(a,z)) if t != i), '直接拖應該只動一塊：%s → %s，%s' % (a, z, ev('document.querySelector("#hint").textContent'))
        for _ in range(2): drag(sorted(pos('board'))[-2], (300,360))
        assert n('board') == [k-2] and ev("__kt.hand().map(b=>b.meshes.length)") == [2], '一塊一塊收，應該併成同一份'
        a = pos('board'); kt_hold(pg, a[0], (a[0][0]+30, a[0][1]+20)); z = pos('board')
        assert n('board') == [k-2] and all(far(p,q) > 8 for p,q in zip(a,z)), '長按應該整份一起移動'
        # 手機卡住 1.2 秒：手指其實馬上就動了，不能被當成長按
        wait(600); a = pos('board'); m = sorted(a)[0]; i = a.index(m); pg.mouse.move(*m); pg.mouse.down()
        ev("()=>{setTimeout(()=>{const t=performance.now();while(performance.now()-t<1200);},40)}")
        pg.mouse.move(m[0]+15, m[1]+25); wait(1500); pg.mouse.move(m[0]+25, m[1]+40); pg.mouse.up(); wait(500); z = pos('board')
        assert far(a[i], z[i]) > 15 and all(far(p,q) < 3 for t,(p,q) in enumerate(zip(a,z)) if t != i), '畫面卡住時，直接拖被當成長按'
        kt_store(pg, 'board')
        ev("__kt.view('stove',true)"); wait(700); pg.locator('.chip').first.tap(); wait(1500)
        knob = ev("()=>{const k=__kt,p=k.HITS.find(o=>o.userData.tag==='knob0').getWorldPosition(k.camera.position.clone());return k.proj(p.x,p.y,p.z)}")
        fire = []
        for _ in range(4): pg.mouse.click(*knob); wait(150); fire.append(ev('__kt.HE.pan.on'))
        assert 0 < fire[0] < fire[1] < fire[2] and fire[3] == 0, '點旋鈕應該是小、中、大、關：%s' % fire
        drag((knob[0]-25, knob[1]+15), (knob[0]+75, knob[1]+15)); assert ev('__kt.HE.pan.on') > .9, '按在旋鈕旁邊往右滑沒有變大火'
        a, had = pos('pan'), n('pan'); drag(a[0], (a[0][0]+60, a[0][1]+30)); wait(900)
        assert n('pan') == had and ev('__kt.ST.pan.batches[0].stirred') and sum(far(p,q) > 4 for p,q in zip(a, pos('pan'))) >= 1, '在鍋裡拖應該是翻炒'
        kt_store(pg, 'pan')
        assert not errors, errors
    finally:
        ctx.close()


def sc_kitchen_guide(b, base):
    """示範擺盤（2026/12/25 Harry 選 C）：一次教一樣、放好換下一樣、不照著擺也能上菜；拖得出來、抓得到、放好的不滑走。"""
    ctx = b.new_context(viewport=dict(width=844, height=390), has_touch=True, is_mobile=True, user_agent=UA_IOS)
    pg = ctx.new_page(); errors = []; pg.on('pageerror', lambda exc: errors.append(str(exc)))
    ev, wait = pg.evaluate, pg.wait_for_timeout
    cdp = ctx.new_cdp_session(pg)
    def drag(a, c):
        t = time.time(); f = lambda k, x, y, at, **o: cdp.send('Input.dispatchMouseEvent', dict(type=k, x=x, y=y, button='left', timestamp=at, **o))
        f('mousePressed', *a, t, buttons=1, clickCount=1)
        for i in range(1, 9): f('mouseMoved', a[0]+(c[0]-a[0])*i/8, a[1]+(c[1]-a[1])*i/8, t+i*.03, buttons=1)
        wait(150); f('mouseReleased', *c, time.time(), clickCount=1); settle()
    def settle():
        wait(300); pg.wait_for_function("!__kt.physicsBusy()", timeout=40000); wait(700)
    at = lambda p: ev("([x,z])=>{const s=__kt.ST.plate;return __kt.proj(s.x+x,s.y,s.z+z)}", list(p[:2]))
    chip = lambda n: ev("n=>{const c=[...document.querySelectorAll('.chip')].find(c=>c.textContent.includes(n));c.scrollIntoView();const q=c.getBoundingClientRect();return [q.x+q.width/2,q.y+20]}", n)
    step = lambda: ev('__kt.guide.step')
    where = lambda: ev("()=>__kt.ST.plate.batches.map(b=>{const v=b.meshes[0].geometry.boundingBox.getCenter(__kt.camera.position.clone());b.g.localToWorld(v);return [b.I.id,v.x,v.z]})")
    try:
        pg.goto(base+'/dev/kitchen/kitchen.html'); pg.wait_for_function('window.__kt'); pg.tap('[data-a=helpx]')
        pg.wait_for_function("document.body.dataset.rapier==='0.17.3'"); wait(500)
        pg.locator('#ctx button', has_text='牛排時蔬').tap(); pg.wait_for_function("document.querySelectorAll('.chip').length===8")
        assert not pg.locator('#guide').is_visible(), '示範只在餐桌出現'
        pg.locator('#scenes button', has_text='餐桌').tap(); wait(1200)
        g, tray = pg.locator('#guide button').bounding_box(), pg.locator('#tray').bounding_box()
        assert g['y']+g['height'] <= tray['y'] and ev("document.querySelector('#guide img').naturalWidth") > 0, '示範卡片被蓋住或沒有照片'
        steps = ev('__kt.guide.plan.steps')
        assert step() == 0 and pg.locator('.chip.want').count() == 1, '一開始應該教牛排'
        drag(chip('牛排'), at(steps[0]['at'][0])); assert step() == 1, '牛排拖不出來，或放好沒換下一樣（最左邊的食材曾被當成滑備料盤）'
        assert pg.locator('.chip.want').count() == 3, '該放的蘆筍沒框起來'
        drag(chip('蘆筍'), at(steps[1]['at'][0])); assert '轉斜' in pg.inner_text('#hint'), '方向不對沒有提示：' + pg.inner_text('#hint')
        q = ev("()=>{const v=__kt.ST.plate.batches[1].meshes[0].geometry.boundingBox.getCenter(__kt.camera.position.clone());__kt.ST.plate.batches[1].g.localToWorld(v);return __kt.proj(v.x,v.y,v.z)}")
        pg.mouse.click(q[0]+3, q[1]+8); settle(); assert '1 個' in pg.inner_text('#hint'), '偏 8px 點蘆筍，沒有轉到蘆筍：' + pg.inner_text('#hint')
        steak = where()[0]
        for p in steps[1]['at'][1:]: drag(chip('蘆筍'), at(p))
        assert step() == 2, '下一根蘆筍應該已經是同方向：' + pg.inner_text('#hint')
        assert max(abs(a-c) for a, c in zip(steak[1:], where()[0][1:])) < .04, '後放的蘆筍把牛排推走了'
        for p in steps[2]['at']: drag(chip('番茄'), at(p))
        assert step() == 3 and pg.locator('#ctx button.want').inner_text() == '照燒醬', '番茄放好應該教醬汁：%s %s %s' % (step(), pg.inner_text('#hint'), [[i, round(x-.7,2), round(z-.75,2)] for i,x,z in where()])
        pg.locator('#ctx button', has_text='照燒醬').tap(); wait(400)
        r, a0, a1 = steps[3]['arc']; import math
        arc = [at((r*math.cos(math.radians(a0+(a1-a0)*i/9)), r*math.sin(math.radians(a0+(a1-a0)*i/9)))) for i in range(10)]
        pg.mouse.move(*arc[0]); pg.mouse.down()
        for p in arc: pg.mouse.move(*p, steps=4); wait(90)
        pg.mouse.up(); wait(900); assert step() == 4 and '擺好了' in pg.inner_text('#hint'), '醬汁畫完沒有結束'
        # 收起來會記住；清空重來後亂擺也能上菜
        pg.locator('#guide button').tap(); wait(300); assert not ev('__kt.guide.on') and pg.inner_text('#guide') == '看示範'
        assert pg.locator('#guide button').bounding_box()['height'] >= 44
        pg.locator('#guide button').tap(); wait(300); assert ev('__kt.guide.on')
        pg.locator('#done').tap(); pg.wait_for_function("__kt.judge.open()", timeout=20000)
        assert not errors, errors
    finally:
        ctx.close()


def sc_kitchen_boot(b, base):
    """桌機版工房啟動失敗不能只剩分頁。無 WebGL 時確認有畫出模型、能進入砧板，下載中斷能重試。"""
    ctx = b.new_context(viewport=dict(width=1536, height=743), device_scale_factor=1.25)
    ctx.add_init_script("""{
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type,...args){
        return type === 'webgl2' ? null : get.call(this,type,...args);
      }
    }""")
    pg = ctx.new_page()
    errors = []
    pg.on('pageerror', lambda exc: errors.append(str(exc)))
    path = base + '/dev/kitchen/kitchen.html?ingame'
    attempts = []
    def block_script(route):
        attempts.append(route.request.url)
        route.abort()
    try:
        pg.route('**/kitchen-*.js*', block_script)
        pg.goto(path)
        pg.wait_for_selector('#bootRetry')
        if len(set(attempts)) != 2 or not pg.is_visible('#bootExit'):
            raise AssertionError('程式中斷後未自動重試或不能回本店')
        pg.unroute('**/kitchen-*.js*', block_script)
        pg.click('#bootRetry')
        pg.wait_for_function("window.__kt && !document.querySelector('#boot')")
        pg.click('#help [data-a=helpx]')
        if pg.locator('.menu').count() != 7 or not pg.evaluate("""()=>{
          if(document.body.dataset.renderer!=='canvas')return false;
          const c=document.querySelector('#cv'),data=c.getContext('2d').getImageData(0,0,c.width,c.height);
          const colors=new Set(),rgb=new Uint32Array(data.data.buffer);
          for(let i=0;i<rgb.length;i+=503)colors.add(rgb[i]);
          return colors.size>40;
        }"""):
            raise AssertionError('WebGL 2 不可用時，廚房總覽仍是空的')
        pg.screenshot(path='/tmp/check-kitchen-desktop.png')
        pg.click('.menu[data-v=cut]')
        pg.wait_for_function("document.body.dataset.view==='cut' && Math.abs(__kt.camera.position.x+1.3)<.01")
        pg.click('#scenes [data-v=market]')
        pg.wait_for_selector('#market .gd.ok img')
        if errors: raise AssertionError('工房相容模式有錯誤 %s' % errors[:3])
    finally:
        ctx.close()
def sc_nogl(b, base):
    """瀏覽器停用 3D（WebGL）時（2026/12/20 作者電腦的 Chrome 這樣，工房整片空白）：
    和果子屋、大阪燒工坊都要蓋上修法說明卡，按「回去」要離開。"""
    for path in ('/dev/wagashi3d/wagashi.html', '/dev/okonomi3d/okonomi.html'):  # 工房有 Canvas 2D 相容模式（C19），不蓋說明卡
        ctx = b.new_context(viewport={'width': 844, 'height': 390})
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        ctx.add_init_script("(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:g.call(this,t,...a)}})()")
        pg = ctx.new_page()
        try:
            pg.goto(base + path, wait_until='load', timeout=60000); pg.wait_for_timeout(1500)
            if not pg.locator('.glh button').count(): raise AssertionError('沒有 3D 時 %s 沒有出現修法說明卡' % path)
            bb = pg.locator('.glh button').bounding_box()
            if bb['height'] < 44: raise AssertionError('說明卡按鈕太小')
            pg.click('.glh button'); pg.wait_for_timeout(800)
            if '/index.html' not in pg.url: raise AssertionError('%s 說明卡的「回去」沒有離開' % path)
        finally:
            ctx.close()


def yu_slide(pg, f, js):
    """真的觸控事件：手指按住紅色大按鈕、滑 20px 再放開，也要算有按到（2026/12/24 作者：按鈕要點很多次）。只用座標，不呼叫函式。"""
    r = f.frame_element().bounding_box(); b = f.evaluate("(()=>{const r=document.querySelector('#go').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,innerWidth]})()")
    k = r['width'] / b[2]; x, y = r['x'] + b[0] * k, r['y'] + b[1] * k; s = pg.context.new_cdp_session(pg)
    s.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
    for d in (8, 14, 20): s.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x - d, 'y': y}]}); pg.wait_for_timeout(30)
    s.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); s.detach()
    for _ in range(25):
        if f.evaluate(js): return True
        f.evaluate('__yu.tick(6)'); pg.wait_for_timeout(60)
    return False


def yu_to_shoes(pg, f, fr, T=120000):
    """湯屋：從結局出現一路用真實點擊玩到結算（起來 → 搥肩 → 挑牛奶 → 撕紙蓋 → 喝 → 開鞋櫃還鞋 → 結算卡）。
    2026/12/23 v1121 翻譯函式撞名，還鞋必卡，因為檢查只走到下水。"""
    m = pg.mouse
    def until(js, act=None, what=''):
        t0 = time.time()
        while not f.evaluate(js):
            if time.time() - t0 > T / 1000: raise AssertionError('湯屋：卡在「%s」' % what)
            if act: act()
            f.evaluate('__yu.tick(6)'); pg.wait_for_timeout(60)
    def pull(x, y, dy):
        m.move(x, y); m.down()
        for k in range(1, 6): m.move(x, y - dy * k / 5); pg.wait_for_timeout(30)
    until("document.querySelector('#go').classList.contains('on')||__yu.G.step==='lounge'", what='起來'); fr.locator('#go.on').click()
    def knock():
        if f.evaluate("__yu.G.step==='lounge'"):
            k = f.evaluate('__yu.knots()')
            if k: m.click(*k[0][:2])
    until("__yu.G.step==='pick'&&!!__yu.G.pick", knock, '搥肩')
    until("__yu.G.step!=='pick'", lambda: m.click(*f.evaluate('__yu.bottles()[0].slice(1,3)')), '挑牛奶')
    until("__yu.G.step==='cap'&&!!__yu.G.capUp", what='拿牛奶')
    vw, vh = pg.evaluate('[innerWidth,innerHeight]'); pull(vw * .6, vh * .7, 130); m.up()
    until("__yu.G.step==='drink'", what='撕紙蓋'); pull(vw * .6, vh * .8, 180)
    until("__yu.G.step!=='drink'", what='喝牛奶'); m.up()
    assert f.evaluate('__yu.guest.props.children.length') == 1, '湯屋：喝完牛奶臉上多了東西'
    until("__yu.G.step==='shoes'&&!!__yu.G.lk", what='還鞋：客人問鞋子在哪')
    i = f.evaluate('__yu.DAY.lk.findIndex(e=>e&&e.g===__yu.G.g.id)'); m.click(*f.evaluate('i=>__yu.lkAt(i)', i))
    until("document.querySelector('#go').classList.contains('on')", what='還鞋：打開鞋櫃'); fr.locator('#go.on').click()
    until("!!document.querySelector('#ov.on .res')", what='還鞋：穿鞋走出門')
    assert f.evaluate('__yu.G.shoe[0].good'), '湯屋：還對了鞋卻算還錯'


def tslide(s, pg, x, y, d, ms=30):
    """真的觸控：在 (x,y) 按下，往左滑 d px 再放開。"""
    s.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
    for k in (.35, .7, 1):
        if d: s.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x - d * k, 'y': y}]}); pg.wait_for_timeout(ms)
    s.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); pg.wait_for_timeout(330)


def sc_tapfix(b, base):
    """按鈕手指滑一點也要有反應（2026/12/24 作者：按鈕要點很多次）：居酒屋、月見湯、和果子屋、大阪燒、招牌菜工房都載入共用的 dev/tapfix.js；
    滑 0／12／20px＝剛好一次，滑 90px（換頁、拖東西）＝不補。居酒屋再用滑 20px 的手指真的開店、按暫停、按繼續。"""
    ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_ANDROID)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) or r.request.url.startswith('data:') or r.request.url.startswith('blob:') else r.abort())
    PICK = """()=>{const v=[...document.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();if(r.width<40||r.width>500||r.left<100&&r.width<90||!b.checkVisibility()||b.disabled||b.closest('.chip'))return 0;const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e&&b.contains(e)});if(!v.length)return null;
      const r=v[0].getBoundingClientRect();window.__c=0;if(!window.__cl){__cl=1;document.addEventListener('click',e=>{__c++;e.stopImmediatePropagation();e.preventDefault()},true)}return [r.x+r.width/2,r.y+r.height/2,v[0].innerText]}"""
    try:
        for name, u in (('居酒屋', '/index.html'), ('月見湯', '/dev/yuya/yuya.html'), ('和果子屋', '/dev/wagashi3d/wagashi.html'), ('大阪燒工坊', '/dev/okonomi3d/okonomi.html'), ('招牌菜工房', '/dev/kitchen/kitchen.html?compat=1')):
            pg = ctx.new_page(); pg.goto(base + u); t0 = time.time(); q = None
            while not q and time.time() - t0 < 45: pg.wait_for_timeout(1500); q = pg.evaluate(PICK)
            if not q: pg.screenshot(path='/tmp/check-fail.png'); print(pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.checkVisibility()).map(b=>{const r=b.getBoundingClientRect();return [b.innerText,r.x|0,r.y|0,r.width|0]})"))
            assert q, name + '：找不到按鈕可以測'
            assert pg.evaluate('window.TAPFIX===1'), name + '：沒有載入 tapfix.js'
            s = ctx.new_cdp_session(pg); got = {}
            for d in (0, 12, 20, 90): pg.evaluate('__c=0'); tslide(s, pg, q[0], q[1], d); got[d] = pg.evaluate('__c')
            print('     ', name, q[2][:10].replace(chr(10), ' '), got)
            assert got == {0: 1, 12: 1, 20: 1, 90: 0}, '%s：滑動後的按下次數不對 %s' % (name, got)
            pg.close()
    finally: ctx.close()


def sc_yuya(b, base):
    """湯屋「月見湯」（2026/12/23，作者／管理員限定）：一般玩家看不到卡片 → 作者點卡片開 iframe → 開門 → 請進 → 拖木柴進火裡水溫會升
    → 開湯 → 拖小鴨進池子 → 請客人下水出現結局 → 回選店；主存檔只多 yuya 欄位，其他欄位不動。"""
    c = Ctx(b, base).open()
    try:
        pg = c.page; c.dismiss_modals(); c.click('[data-act=cont]', wait=1000)
        # 沒買時是鎖頭卡；錢不夠買不了；花 1 萬買下直接開店，之後變成「湯屋」卡
        pg.evaluate("ST.coins=9999;delete ST.yuya;delete ST.yuown;save();showDayIntro()"); pg.wait_for_timeout(500)
        assert not c.has('[data-act=yuya]'), '沒買月見湯卻看得到入口'
        c.click('.shopcar [data-act=yuhome]'); assert pg.locator('.modal [data-act=yubuy]').is_disabled(), '錢不夠也能買月見湯'
        pg.evaluate("ST.coins=60000;save();yuHome()"); c.click('.modal [data-act=yubuy]'); pg.wait_for_selector('#yu3 iframe')
        o = json.loads(pg.evaluate("localStorage.getItem('%s')" % SAVE_KEY)); assert o['coins'] == 50000 and o.get('yuown') == 1, '買月見湯扣錢不對 %s' % o['coins']
        pg.evaluate("document.getElementById('yu3').remove();showDayIntro()"); pg.wait_for_timeout(700)
        old = json.loads(pg.evaluate("localStorage.getItem('%s')" % SAVE_KEY))
        c.click('.shopcar [data-act=yuya]'); f = None; t0 = time.time()
        while f is None or not f.evaluate("!!document.body&&!!document.body.dataset.ready"):
            if time.time() - t0 > 90: raise AssertionError('湯屋 90 秒內沒有載入')
            pg.wait_for_timeout(300); f = next((x for x in pg.frames if 'yuya.html' in x.url), None)
        fr = pg.frame_locator('#yu3 iframe'); T = 120000
        def drag(i, x, y):
            fr.locator('.chip[data-id=%s]' % i).scroll_into_view_if_needed(); r = fr.locator('.chip[data-id=%s]' % i).bounding_box(); m = pg.mouse
            m.move(r['x'] + 35, r['y'] + 30); m.down()
            for k in range(1, 7): m.move(r['x'] + 35 + (x - r['x'] - 35) * k / 6, r['y'] + 30 + (y - r['y'] - 30) * k / 6); pg.wait_for_timeout(120)
            pg.wait_for_timeout(500); m.up()
        vw, vh = pg.evaluate('[innerWidth,innerHeight]')
        # 首頁是櫃台：四個玩法都在畫面裡、按鈕不出界不互蓋；門口站的就是今天第一位客人；點相簿和木箱也打得開；☰ 有選單
        f.wait_for_function("__yu.cur==='lobby'&&__yu.guest.g.visible", timeout=T); g0 = f.evaluate('__yu.guest.id')
        lb = f.evaluate("[...document.querySelectorAll('#ov.lob .lb')].map(b=>{const r=b.getBoundingClientRect();return [b.dataset.k,r.left,r.top,r.right,r.bottom]})")
        assert sorted(a[0] for a in lb) == ['book', 'gd', 'go', 'map', 'shop'], '湯屋櫃台：按鈕不齊 %s' % lb
        for i, a in enumerate(lb):
            assert a[1] >= 0 and a[2] >= 0 and a[3] <= vw and a[4] <= vh and a[4] - a[2] >= 44, '湯屋櫃台：按鈕出界或太小 %s' % a
            for b2 in lb[i + 1:]: assert a[3] <= b2[1] or b2[3] <= a[1] or a[4] <= b2[2] or b2[4] <= a[2], '湯屋櫃台：按鈕互蓋 %s %s' % (a, b2)
        for at, word in (([-.93, .74, 1.2], '圖鑑'), ([1.5, .8, 1.3], '草本')):
            pg.mouse.click(*f.evaluate('a=>__yu.proj(...a)', at)); fr.locator('#ov .card').wait_for(timeout=T); assert word in fr.locator('#ov').inner_text() or word == '圖鑑'; fr.locator('#ov [data-a=x]').click()
            f.wait_for_function("document.querySelector('#ov').classList.contains('lob')", timeout=T)
        fr.locator('#pz').click(); fr.locator('#ov [data-a=out]').wait_for(timeout=T); fr.locator('#ov [data-a=x]').click()
        # 退出要看得到字（2026/12/27 作者：連自己都不知道怎麼退出）：首頁直接有「回選店」、☰ 旁邊有「選單」，不蓋到招牌以外的按鈕
        assert fr.locator('#out').is_visible() and '回選店' in fr.locator('#out').inner_text() and '選單' in fr.locator('#pz').inner_text(), '湯屋：退出或選單按鈕沒有字'
        # 鞋子真的穿在腳上、走路時兩隻腳會動、進門脫掉變光腳
        fr.locator('[data-a=go]').click(); f.wait_for_function("(()=>{const l=__yu.guest.legs.legs;if(!__yu.guest.g.visible||!l[0].shoe||!l[1].shoe)return 0;const d=l[0].f.position.y-l[1].f.position.y;window.__up=Math.max(window.__up||0,d);window.__dn=Math.min(window.__dn||0,d);return __up>.045&&__dn<-.045})()", timeout=T, polling=30)
        assert f.evaluate('__yu.guest.id') == g0, '湯屋：門口站的和進來的不是同一位'
        fr.locator('#go.on').wait_for(timeout=T); assert f.evaluate("__yu.guest.legs.legs.every(l=>!l.shoe&&l.bare.visible)"), '湯屋：進門後鞋子沒脫掉'
        assert yu_slide(pg, f, "__yu.cur==='boiler'"), '湯屋：手指在按鈕上滑 20px 就沒反應'
        fr.locator('.chip[data-id=log]').wait_for(timeout=T); pg.wait_for_timeout(1500)
        t1 = f.evaluate('__yu.G.T'); drag('log', vw * .5, vh * .5); f.wait_for_function('t=>__yu.fire.list.length&&__yu.G.T>t+1', arg=t1, timeout=T)
        for _ in range(3): fr.locator('.chip[data-id=log]').click()
        f.wait_for_function('__yu.G.fuel.log>=4', timeout=T)
        fr.locator('#go.on').click(); fr.locator('.chip[data-id=duck]').wait_for(timeout=T); pg.wait_for_timeout(1500)
        drag('duck', vw * .5, vh * .45); f.wait_for_function('__yu.G.items.duck===1', timeout=T)
        # 丟料後沒攪：手指示範畫圈；真的攪過就收掉。料沒有份數上限，漂著的東西不會無限變多
        f.wait_for_function("getComputedStyle(document.querySelector('#hand')).display==='block'&&!__yu.SV.seen.stir", timeout=T)
        ps = [f.evaluate('a=>__yu.proj(Math.cos(a)*.8,0,.05+Math.sin(a)*.5)', k * .5) for k in range(20)]
        pg.mouse.move(*ps[0]); pg.mouse.down()
        for q in ps: pg.mouse.move(*q); pg.wait_for_timeout(60)
        pg.mouse.up(); assert f.evaluate("!!__yu.SV.seen.stir&&getComputedStyle(document.querySelector('#hand')).display==='none'"), '湯屋：攪過水之後手指示範沒收掉'
        for _ in range(24): fr.locator('.chip[data-id=duck]').click()
        assert f.evaluate('__yu.G.items.duck') == 25, '湯屋：料還有份數上限'
        f.evaluate("()=>{for(let i=0;i<40;i++)__yu.drop('yuzu',(i%9-4)*.4,(i%5-3)*.3)}"); f.wait_for_function('__yu.G.n===65&&__yu.FL.length<=42', timeout=T)
        fr.locator('#go.on').click()
        fr.locator('#ban.on').wait_for(timeout=T)
        if not f.evaluate('!!__yu.G.end.id'): raise AssertionError('湯屋：沒有結局')
        yu_to_shoes(pg, f, fr)
        # 浴池地圖：錢不夠買不了；錢夠要按兩次才買；買了露天風呂點進去是岩石池，旁邊有一起泡的客人；室內壁畫不受影響
        pg.evaluate("ST.coins=1000;save()"); f.evaluate('__yu.title()'); fr.locator('.lb[data-a=map]').click(); fr.locator('.mt[data-i=open]').click(); assert not f.evaluate("__yu.SV.own.includes('open')"), '湯屋：錢不夠也買得到露天風呂'
        mt = f.evaluate("[...document.querySelectorAll('.mt,.mbk')].map(b=>{const r=b.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})")
        for i, a in enumerate(mt):
            assert a[0] >= 0 and a[1] >= 0 and a[2] <= vw and a[3] <= vh and a[3] - a[1] >= 44, '浴池地圖：按鈕出界或太小 %s' % a
            for q in mt[i + 1:]: assert a[2] <= q[0] or q[2] <= a[0] or a[3] <= q[1] or q[3] <= a[1], '浴池地圖：按鈕互蓋'
        fr.locator('.mbk').click(); pg.evaluate("ST.coins=1000000;save()"); fr.locator('.lb[data-a=map]').click(); fr.locator('.mt[data-i=open]').click(); assert not f.evaluate("__yu.SV.own.includes('open')"), '露天風呂按一下就買了，沒有再確認'
        fr.locator('.mt[data-i=open]').click(); assert f.evaluate("__yu.SV.own.includes('open')") and pg.evaluate('ST.coins') == 100000, '露天風呂沒買到或扣錢不對'
        f.evaluate("__yu.skip('bath')"); pg.wait_for_timeout(1300); fr.locator('.mt[data-i=open]').click(); fr.locator('.chip[data-id=duck]').wait_for(timeout=T); assert f.evaluate("__yu.SV.view==='open'&&__yu.SV.wall!=='open'&&__yu.G.pals.length>0"), '露天風呂：不是在岩石池，或沒有一起泡的客人'
        fr.locator('.chip[data-id=duck]').click(); fr.locator('#go.on').click(); fr.locator('#ban.on').wait_for(timeout=T); assert f.evaluate("__yu.G.pals.every(a=>a.pay>=0)"), '露天風呂：一起泡的客人沒有反應'
        f.evaluate("__yu.skip('');__yu.title()"); fr.locator('.lb[data-a=shop]').click(); assert not f.evaluate("!!document.querySelector('[data-s=open]')"), '商店還在賣露天風呂'; fr.locator('#ov [data-a=x]').click()
        # 大浴場：點柴再點池子要變熱；拖客人進池子要坐進去
        f.evaluate('__yu.title()'); fr.locator('[data-a=gd]').click(); f.wait_for_function("__yu.GR.on&&__yu.cur==='grand'&&__yu.GR.N.list.some(q=>q.st==='wait')", timeout=T)
        assert not f.evaluate('__yu.guest.g.visible'), '湯屋：首頁門口的客人跑進大浴場站在池子裡'
        t1 = f.evaluate('__yu.GR.pools[1].T'); fr.locator('.chip.fuel').click(); q = f.evaluate('__yu.proj(0,.2,-.78)'); pg.mouse.click(*q); f.wait_for_function('t=>__yu.GR.pools[1].T>t', arg=t1, timeout=T); fr.locator('.chip.fuel').click()
        q = f.evaluate("(()=>{const q=__yu.GR.N.list.find(q=>q.st==='wait');return [__yu.proj(q.gr.position.x,.8,q.gr.position.z),__yu.proj(-2.45,.2,-.78)]})()"); pg.mouse.move(*q[0]); pg.mouse.down()
        for k in range(1, 6): pg.mouse.move(q[0][0] + (q[1][0] - q[0][0]) * k / 5, q[0][1] + (q[1][1] - q[0][1]) * k / 5); pg.wait_for_timeout(80)
        pg.mouse.up(); f.wait_for_function('__yu.GR.pools[0].q.length>0', timeout=T)
        # 自由玩法：泡著的人拉去別池、兩種湯混成隱藏湯、怪東西丟進池子、牛奶倒進池子
        def dg(a, z):
            pg.mouse.move(*a); pg.mouse.down()
            for k in range(1, 7): pg.mouse.move(a[0] + (z[0] - a[0]) * k / 6, a[1] + (z[1] - a[1]) * k / 6); pg.wait_for_timeout(90)
            pg.mouse.up()
        at = lambda i: f.evaluate('i=>__yu.proj(__yu.GR.pools[i].x,.2,-.78)', i)
        chip = lambda s: (lambda r: [r['x'] + 30, r['y'] + 30])(fr.locator(s).bounding_box())
        f.evaluate("()=>{const R=__yu.GR;R.pools[0].q.forEach(q=>q.pr=-9);R.pools[1].mix=[];R.addMix(R.pools[1],'duck')}")
        dg(f.evaluate("(()=>{const q=__yu.GR.pools[0].q[0];return __yu.proj(q.x,.58,q.z)})()"), at(1)); f.wait_for_function('__yu.GR.pools[1].q.length>0', timeout=T)
        # 有人排在池子正前方時，按池子裡的臉要抓到池子裡那位
        assert f.evaluate("(()=>{const R=__yu.GR,p=R.pools[0],m=p.mix.slice();p.mix=[];['duck','yuzu','rose'].forEach(k=>R.addMix(p,k));const a=p.stew;R.addMix(p,'mint');const b=p.stew&&p.mix.length===4;p.mix=m;return !a&&b})()"), '大浴場：超過三種沒有變大雜燴湯'
        g = f.evaluate("""()=>{const R=__yu.GR,N=R.N,s=R.pools[1].q[0],w=N.list.find(q=>q.st==='wait'||q.st==='in')||null;s.pr=-9;if(!w)return 0;w.st='wait';const tx=__yu.proj(s.x,.62,s.z)[0],X=[0,1,2,3,4,5,6].map(i=>-3.12+i*.78).sort((a,b)=>Math.abs(__yu.proj(a,.6,1.3)[0]-tx)-Math.abs(__yu.proj(b,.6,1.3)[0]-tx))[0];w.x=w.tx=X;w.z=w.tz=1.3;w.gr.position.set(X,0,1.3);const p=__yu.proj(s.x,.62,s.z);R.down(p[0],p[1]);R.move(p[0]+30,p[1]-30);const ok=s.st==='lift';R.up(p[0],p[1]);return ok?1:2}""")
        assert g != 2, '湯屋：想拉池子裡的人卻抓到排隊的人'
        dg(chip('.chip[data-id=yuzu]'), at(1)); f.wait_for_function("__yu.GR.pools[1].cb&&__yu.GR.pools[1].cb.id==='gold'&&__yu.GR.gd.mx.gold>0", timeout=T)
        o = fr.locator('.chip.odd').get_attribute('data-id'); dg(chip('.chip.odd'), at(0)); f.wait_for_function('o=>__yu.GR.pools[0].mix.some(m=>m.id===o)', arg=o, timeout=T)
        dg(chip('.chip.dr[data-id=milk]'), at(0)); f.wait_for_function("__yu.GR.pools[0].mix.some(m=>m.id==='milk')", timeout=T)
        # 刷池子：按住拖，髒污要真的變少；鞋櫃門點了要打開
        f.evaluate("__yu.title();__yu.closeOn({cols:['#c0504a'],sum:4000,log:[{g:__yu.GBY.reiko,e:{n:'x'},tot:70,pay:4000}]});0"); f.wait_for_function("__yu.SCR&&document.querySelector('#go').classList.contains('on')", timeout=T); pg.wait_for_timeout(1200)
        m = pg.mouse; m.move(vw * .3, vh * .5); m.down()
        for k in range(1, 9): m.move(vw * (.3 + .05 * k), vh * .5); pg.wait_for_timeout(60)
        m.up()
        if f.evaluate('__yu.SCR.k') < .03: f.wait_for_function('__yu.SCR.k>.03', timeout=T)
        fr.locator('#go.on').click(); fr.locator('#ov .pay').wait_for(timeout=T); fr.locator('#ov [data-a=t]').click(timeout=T)
        fr.locator('#out').click(); pg.wait_for_selector('#yu3', state='detached')
        new = json.loads(pg.evaluate("localStorage.getItem('%s')" % SAVE_KEY))
        assert new['coins'] > old['coins'], '湯屋：結算後錢沒有進錢包'
        bad = [k for k in old if k not in new or (k not in ('savedAt', 'coins') and old[k] != new[k])]
        if bad: raise AssertionError('湯屋改到主存檔其他欄位：%s' % bad)
        c.expect_clean('湯屋')
    finally:
        c.close()


def sc_afterhours(b, base):
    """打烊後的店：一般玩家看不到卡片；作者、管理員看得到，點進去能起身、走動、離開，存檔不變。"""
    c = Ctx(b, base, profile=dict(has_touch=True, is_mobile=True, user_agent=UA_IOS)).open()
    try:
        c.dismiss_modals(8)
        c.click('[data-act=cont]', wait=1000)
        pg = c.page
        who = "([e,s])=>{CL.user={email:e||ADMIN_EMAIL,uid:'t',name:'t',photo:''};CL.isStaff=s;showDayIntro()}"
        seen = lambda: pg.locator('[data-act=afterhours]').count()
        if seen(): raise AssertionError('沒登入不該看到打烊後的店')
        pg.evaluate(who, ['player@example.com', False]); pg.wait_for_timeout(500)
        if seen(): raise AssertionError('一般玩家不該看到打烊後的店')
        pg.evaluate('openAfterHours()')
        if c.has('#ah3'): raise AssertionError('一般玩家不該打得開')
        pg.evaluate(who, ['staff@example.com', True]); pg.wait_for_timeout(500)
        if seen() != 1: raise AssertionError('管理員應該看到一張卡片')
        pg.evaluate(who, ['', False]); pg.wait_for_timeout(500)
        if seen() != 1: raise AssertionError('作者應該看到一張卡片')
        before = pg.evaluate("localStorage.getItem('izakaya-cook-v1')")
        c.click('[data-act=afterhours]')
        pg.wait_for_selector('#ah3', state='attached')
        f = pg.frame_locator('#ah3')
        f.locator('body.ready').wait_for(state='attached', timeout=120000)
        for q in ('#leave', '#act', '#sound'):
            r = f.locator(q).bounding_box()
            if min(r['width'], r['height']) < 44: raise AssertionError('%s 不足 44px' % q)
        pg.wait_for_timeout(800); pg.screenshot(path='/tmp/check-afterhours.png')
        f.locator('#order').wait_for(state='visible', timeout=150000)   # 服務員自己走過來點餐
        f.locator('[data-k=beer]').tap(); f.locator('[data-k=tamago]').tap()
        if min(f.locator('[data-k=beer]').bounding_box()[k] for k in ('width', 'height')) < 44: raise AssertionError('菜單按鈕不足 44px')
        f.locator('#order').tap()
        fr = [x for x in pg.frames if 'afterhours.html' in x.url][0]
        fr.wait_for_function('window.AH.dishes.length===2&&window.AH.dishes.every(d=>!d.busy)', timeout=240000)
        pg.wait_for_timeout(3000)
        for _ in range(4):                                                        # 點桌上的啤酒喝一口
            x, y = fr.evaluate("AH.where('beer')"); pg.touchscreen.tap(x, y); pg.wait_for_timeout(1500)
            if fr.evaluate("AH.dishes.find(d=>d.k==='beer').left") < 5: break
        else: raise AssertionError('點啤酒沒有喝到')
        f.locator('#act').tap()                       # 起身
        f.locator('#pad').wait_for(state='visible', timeout=30000)
        f.locator('#leave').tap()
        pg.wait_for_selector('#ah3', state='detached')
        if not c.has('[data-act=afterhours]') or pg.evaluate("localStorage.getItem('izakaya-cook-v1')") != before:
            raise AssertionError('離開後沒回選店畫面，或存檔被改')
        c.assert_clean() if hasattr(c, 'assert_clean') else None
    finally:
        c.close()


def sc_kitchen(b, base):
    """招牌菜工房：本店進出與存檔隔離，另在 844×390 下固定機位驗證手勢——
    開頁有玩法說明 → 市場買菜結帳（預算 600）→ 冰箱拿出來 → 砧板上手指劃線真的切開（不自動切）→ 爐子開火、拖進鍋煎熟
    → 餐桌拖到盤子、淋醬油 → 完成上菜出現三位客人評語 → 存成招牌菜；電鍋要開蓋才放得進去；按鈕至少 44px。"""
    c = Ctx(b, base, profile=dict(has_touch=True, is_mobile=True, user_agent=UA_IOS)).open()
    try:
        # 多則開店公告可能連續出現，依畫面點「知道了」。
        for _ in range(32):
            if not c.has('[data-act=noticeok]'):
                break
            c.click('[data-act=noticeok]', wait=180)
        c.dismiss_modals(8)
        c.click('[data-act=cont]', wait=1000)
        pg = c.page
        if pg.locator('[data-act=kitchen]').bounding_box()['height'] < 44:
            raise AssertionError('本店入口高度不足 44px')
        before = pg.evaluate("localStorage.getItem('izakaya-cook-v1')")
        c.click('[data-act=kitchen]')
        frame = pg.frame_locator('#kt3')
        frame.locator('[data-a=helpx]').tap(timeout=80000)
        frame.locator('[data-a=home]').tap()
        pg.wait_for_selector('#kt3', state='detached')
        if not c.has('[data-act=start]') or pg.evaluate("localStorage.getItem('izakaya-cook-v1')") != before:
            raise AssertionError('進出工房後本店存檔或開店畫面改變')
        # 作者／管理員：入口是選店那一列、暖簾街右邊的卡片（2026/12/23），選別家店時也在；一般玩家維持右上角
        if c.has('.shopcar [data-act=kitchen]'): raise AssertionError('一般玩家不該看到工房卡片')
        for where in ('iz', 'rm'):
            pg.evaluate("w=>{CL.user={email:ADMIN_EMAIL,uid:'t',name:'t',photo:''};ST.rm=ST.rm||{};ST.where=w;showDayIntro()}", where)
            pg.wait_for_timeout(700)
            pos = pg.evaluate("[...document.querySelectorAll('.shopcar .shopc')].map(e=>e.dataset.act)")
            if pos[:2] != ['town', 'kitchen'] or pg.locator('[data-act=kitchen]').count() != 1:
                raise AssertionError('工房卡片沒有在暖簾街右邊，或入口重複：%s' % pos)
            pg.evaluate("document.querySelector('.shopcar').scrollLeft=0")
            c.click('.shopcar [data-act=kitchen]')
            frame.locator('[data-a=home]').wait_for(timeout=80000)
            if frame.locator('[data-a=helpx]').is_visible(): frame.locator('[data-a=helpx]').tap()
            frame.locator('[data-a=home]').tap(); pg.wait_for_selector('#kt3', state='detached')
        c.expect_clean('本店進出工房')
    finally:
        c.close()
    ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_IOS)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    ev = pg.evaluate
    def drag(a, c, n=14):
        pg.mouse.move(a[0], a[1]); pg.mouse.down()
        for k in range(1, n + 1):
            pg.mouse.move(a[0] + (c[0] - a[0]) * k / n, a[1] + (c[1] - a[1]) * k / n); pg.wait_for_timeout(20)
        pg.mouse.up(); pg.wait_for_timeout(250)
    def add(name):
        pg.locator('.gd', has_text=name).first.locator('button[data-d="1"]').click()
    try:
        pg.goto(base + '/dev/kitchen/kitchen.html', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__kt', timeout=30000); pg.wait_for_timeout(800)
        if errs: raise AssertionError('工房開啟時有 JS 錯誤：%s' % errs[:3])
        if not pg.locator('#help.on').count(): raise AssertionError('工房：第一次開沒有出現玩法說明')
        pg.click('#help [data-a=helpx]'); pg.wait_for_timeout(200)
        pg.screenshot(path='/tmp/check-kitchen-over.png')
        for sel in ('#top button', '#scenes button'):
            for bt in pg.locator(sel).all():
                bb = bt.bounding_box()
                if bb and min(bb['height'], bb['width']) < 44: raise AssertionError('工房的按鈕太小：%s %s' % (sel, bb))
        pg.click('#scenes [data-v=market]'); pg.wait_for_timeout(1200)
        pg.locator('.stalls button', has_text='肉').click(); pg.wait_for_timeout(300); add('五花肉')
        pg.locator('.stalls button', has_text='調味').click(); pg.wait_for_timeout(300); add('醬油')
        pg.click('.pay'); pg.wait_for_timeout(500)
        if ev('(__kt.PAN.pork_belly||0)') != 1: raise AssertionError('工房：結帳後冰箱裡沒有五花肉')
        pg.click('[data-a=shopx]'); pg.wait_for_timeout(400)
        pg.click('#scenes [data-v=fridge]'); pg.wait_for_timeout(1800)
        pg.locator('#fridge .gd', has_text='五花肉').first.click(); pg.wait_for_timeout(300)
        if ev('__kt.hand().length') != 1: raise AssertionError('工房：從冰箱拿不出五花肉')
        ev("__kt.view('cut',true)")
        pg.wait_for_timeout(1200)
        pg.locator('#tray .chip').first.click(); pg.wait_for_timeout(500)
        if ev('__kt.ST.board.batches.length') != 1: raise AssertionError('工房：點手上的食材放不到砧板')
        if ev('__kt.pcs(__kt.ST.board.batches[0])') != 1: raise AssertionError('工房：還沒切就已經是碎的（不能自動切）')
        c = ev('(()=>{const b=__kt.ST.board.batches[0];return [b.g.position.x,b.g.position.y,b.g.position.z,b.rad]})()')
        kt_knife(pg); pg.wait_for_timeout(300)
        for k in range(3):
            x = c[0] - c[3] * 0.5 + k * c[3] * 0.5
            a = ev('__kt.proj(%f,%f,%f)' % (x, c[1], c[2] - 0.35)); e = ev('__kt.proj(%f,%f,%f)' % (x, c[1], c[2] + 0.35))
            drag(a, e, 6)
        pg.screenshot(path='/tmp/check-kitchen-cut.png')
        if ev('__kt.pcs(__kt.ST.board.batches[0])') < 4: raise AssertionError('工房：用手指劃了三刀，沒有切成至少四塊')
        ev("__kt.view('stove',true)"); pg.wait_for_timeout(800)
        ev('__kt.toHand(__kt.ST.board.batches[0])'); pg.wait_for_timeout(200)
        pg.locator('#tray .chip').first.click(); pg.wait_for_timeout(500)
        if ev('__kt.ST.pan.batches.length') != 1: raise AssertionError('工房：點手上的食材放不進平底鍋')
        d0 = ev('__kt.ST.pan.batches[0].d')
        if d0 > 0.02: raise AssertionError('工房：沒開火就在煎')
        a = ev("(()=>{const k=__kt,p=k.HITS.find(o=>o.userData.tag==='knob0').getWorldPosition(k.camera.position.clone());return k.proj(p.x,p.y,p.z)})()")
        pg.touchscreen.tap(*a)
        if not 0 < ev('__kt.HE.pan.on') < .5: raise AssertionError('工房：點一下旋鈕應該是小火')
        drag(a, (a[0]+110, a[1]), 5)
        if ev('__kt.HE.pan.on') < .9: raise AssertionError('工房：旋鈕開火失敗')
        pg.wait_for_function('__kt.ST.pan.batches[0].d>=0.9', timeout=80000)
        ev("__kt.view('table',true)"); pg.wait_for_timeout(800)
        ev('__kt.toHand(__kt.ST.pan.batches[0])'); pg.wait_for_timeout(200)
        pg.locator('#tray .chip').first.click(); pg.wait_for_timeout(500)
        if ev('__kt.ST.plate.batches.length') != 1: raise AssertionError('工房：食材放不到盤子')
        ev("__kt.view('rice',true)"); pg.wait_for_timeout(600)
        ev('__kt.toHand(__kt.ST.plate.batches[0])'); pg.wait_for_timeout(200)
        pg.locator('#tray .chip').first.click(); pg.wait_for_timeout(400)
        if ev('__kt.ST.steam.batches.length'): raise AssertionError('工房：電鍋沒開蓋就能把東西放進去')
        ev("__kt.view('table',true)"); pg.wait_for_timeout(600)
        if not ev('__kt.hand().length') and not ev('__kt.ST.plate.batches.length'): raise AssertionError('工房：被電鍋拒絕的食材不見了')
        if ev('__kt.hand().length'):
            pg.locator('#tray .chip').first.click(); pg.wait_for_timeout(400)
        pg.click('#scenes [data-v=fridge]')
        pg.locator('#fridge .stalls button', has_text='調味').click()
        pg.locator('#fridge .gd', has_text='醬油').first.click()
        pg.wait_for_function("Math.abs(__kt.camera.position.x-.7)<.001", timeout=45000)
        drag((341, 189), (498, 218), 8)
        pg.screenshot(path='/tmp/check-kitchen-plate.png')
        pg.click('#done'); pg.wait_for_timeout(1000)
        pg.screenshot(path='/tmp/check-kitchen-score.png')
        if pg.locator('#judge.on .gc').count() != 3: raise AssertionError('工房：完成上菜沒有出現三位客人的評語')
        pg.locator('#judge .dn').fill('小夜的煎五花')
        pg.click('#judge [data-a=save]'); pg.wait_for_timeout(200)
        if ev("JSON.parse(localStorage.getItem('izakaya-kitchen-v1')||'[]').length") != 1: raise AssertionError('工房：存成招牌菜沒有存到')
        if not ev("JSON.parse(localStorage.getItem('izakaya-kitchen-v1'))[0].s.soy"): raise AssertionError('淋醬沒有效果')
        pg.click('#judge [data-a=back_]')
        pg.click('[data-a=book]')
        pg.locator('#judge .bi', has_text='小夜的煎五花').wait_for()
        pg.click('#judge [data-a=back_]')
        if pg.locator('#judge.on').count(): raise AssertionError('關不掉食譜')
        if errs: raise AssertionError('工房操作時有 JS 錯誤：%s' % errs[:3])
    finally:
        ctx.close()


def sc_catfix(b, base):
    """招財貓（2026/11/30 玩家回報）：買了招財貓後，拉麵台、壽司、炎舞鐵板燒的畫面都要畫出貓；沒買時不畫（真實切換店面）"""
    c = Ctx(b, base).open()
    try:
        c.page.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('izakaya-cook-v1'));s.up=s.up||{};s.up.cat=true;s.rm=s.rm||{};s.sushi=s.sushi||{};s.tep={up:{}};localStorage.setItem('izakaya-cook-v1',JSON.stringify(s))})()")
        c.page.reload(); c.page.wait_for_timeout(3500); c.dismiss_modals(8)
        if c.has('[data-act=cont]'):
            c.click('[data-act=cont]', wait=1000)
        if c.has('[data-act=start]'):
            c.click('[data-act=start]', wait=2000)
        for w in ['rm', 'sushi', 'tep']:
            c.page.evaluate("(w)=>{setCur(w);drawBg()}", w)
            c.page.wait_for_timeout(600)
            if c.page.evaluate("CUR") != w:
                raise AssertionError('切不到 %s 店（CUR=%s）' % (w, c.page.evaluate("CUR")))
            if not c.page.evaluate("document.querySelector('#bg').innerHTML.includes('id=\\\"dk-cg\\\"')"):
                raise AssertionError('買了招財貓，%s 店的畫面卻沒有貓' % w)
            c.page.screenshot(path='/tmp/check-catfix-%s.png' % w)
        # 沒買貓：拉麵台不能畫貓
        c.page.evaluate("(()=>{ST.up.cat=false;setCur('rm');drawBg()})()")
        c.page.wait_for_timeout(400)
        if c.page.evaluate("document.querySelector('#bg').innerHTML.includes('id=\\\"dk-cg\\\"')"):
            raise AssertionError('沒買招財貓，拉麵台卻畫出了貓')
        c.expect_clean('招財貓在各店的畫面')
    finally:
        c.close()


def sc_achquiet(b, base):
    """營業中成就通知不能跳出來遮到點餐：營業中排隊不顯示，回首頁後才顯示。"""
    c = Ctx(b, base, style='old').open()
    try:
        ev = c.page.evaluate
        on = "!!document.querySelector('#achBar.on')"
        c.page.wait_for_timeout(5000)
        to_day(c, 2000)
        ev("achNotify(ACHS[0])")
        c.page.wait_for_timeout(1500)
        if not ev("achBusy()"):
            raise AssertionError('營業中卻沒有判定為營業中')
        if ev(on):
            raise AssertionError('營業中成就通知跳出來了')
        ev("showHome()")
        c.page.wait_for_timeout(1200)
        if not ev(on):
            raise AssertionError('回首頁後沒有補跳成就通知')
        c.expect_clean('成就通知延後')
    finally:
        c.close()


def sc_egghint(b, base):
    """隱藏成就：未解開時顯示提示、不洩漏名稱與條件；六種語言都有翻譯。真實點擊開成就頁彩蛋分類。"""
    c = Ctx(b, base, style='old').open()
    try:
        ev = c.page.evaluate
        c.page.wait_for_timeout(2000)
        if ev("!!document.querySelector('#homeModal .modal')"):
            c.page.mouse.click(5, 5)  # 首頁開場彈窗：點空白處關閉
            c.page.wait_for_timeout(600)
        c.page.click('.sideb[data-act="ach"]')
        c.page.click('.achtab[data-id="egg"]')
        c.page.wait_for_timeout(500)
        n, h = ev("[ACHS.filter(a=>a.hid).length,document.querySelectorAll('.achhint').length]")
        if not n or n != h:
            raise AssertionError('彩蛋 %s 個，但提示只有 %s 個' % (n, h))
        ev("document.querySelector('.achhint').scrollIntoView({block:'center'})")
        c.page.screenshot(path='/tmp/egghint.png')
        bad = ev("""(()=>{const o=[];for(const l of ['zh-Hans','en','ja','ko','id'])for(const a of ACHS.filter(a=>a.hid))if(!(I18N[l]||{})[a.h])o.push(l+':'+a.id);return o})()""")
        if bad:
            raise AssertionError('缺翻譯：%s' % bad)
        ev("achEgg('logo')")
        c.page.wait_for_timeout(600)
        ev("showAch('egg')")
        if ev("document.querySelectorAll('.achhint').length") != n - 1:
            raise AssertionError('解開後的彩蛋還在顯示提示')
        c.expect_clean('隱藏成就提示')
    finally:
        c.close()


def sc_ext(b, base):
    """居酒屋延長營業券（2026/12/04 玩家回報：有時要用兩張才有效，第一張接不到客人）。
    原因：最後的客人拖過打烊時間才走，R.t 超過打烊點；延長只把終點往後推 1 小時，第一張就被吃掉。
    測法：讓時間超過打烊點很多才打烊 → 真實點擊「延長營業券」→ 新的 1 小時內要真的有客人進來；
    營業中（最後點餐後客人還沒走）從背包用一張也一樣。"""
    rec = dict(SEED_REC)
    rec['inv'] = {'ext': 3}
    c = Ctx(b, base, style='old')
    c.ctx.add_init_script("if(!localStorage.getItem('__extseed')){localStorage.setItem('%s',%s);localStorage.setItem('__extseed','1')}"
                          % (REC_KEY, json.dumps(json.dumps(rec))))
    c.open()
    try:
        ev = c.page.evaluate
        to_day(c, 1500)
        # 打烊點過了 60 秒最後一位客人才走（比延長的 1 小時≈18.7 秒還久）
        ev("R.seats.forEach((x,i)=>{if(x){x.el&&x.el.remove();R.seats[i]=null}});R.t=DAYLEN+60")
        c.page.wait_for_timeout(2500)
        if not c.has('.modal [data-act=extend]'):
            raise AssertionError('延長營業：打烊後沒有「延長營業券」按鈕\n%s' % c.diag())
        sp0 = ev("R.spawned")
        c.click('.modal [data-act=extend]', wait=600)
        if ev("R.over||R.settled"):
            raise AssertionError('延長營業：用了第一張券馬上又打烊（R.t=%s DAYLEN=%s）' % (ev("R.t"), ev("DAYLEN")))
        clk = ev("clockStr()")
        if clk != '00:30':
            raise AssertionError('延長營業：用券後時鐘應從 00:30 繼續，實際 %s' % clk)
        for _ in range(30):
            if ev("R.spawned") > sp0:
                break
            c.page.wait_for_timeout(500)
        else:
            raise AssertionError('延長營業：第一張券用完 15 秒都沒有新客人\n%s' % c.diag())
        if ev("((loadRec().inv||{}).ext||0)") != 2 or ev("R.extH") != 1:
            raise AssertionError('延長營業：第一張用完後券數或延長次數不對')
        c.page.screenshot(path='/tmp/ext-1.png')
        # 營業中：已過新的打烊點、客人還在座（時間超過 40 秒），從背包用第二張
        ev("R.t=DAYLEN+40")
        c.page.wait_for_timeout(400)
        if not ev("R.seats.some(x=>x)"):
            ev("spawn()")
        c.page.wait_for_timeout(300)
        if not ev("R.lastCall"):
            raise AssertionError('延長營業：超過打烊點卻沒有進入最後點餐')
        c.click('#hud [data-act=rewards]', wait=600)
        c.click('.modal [data-act=useprop][data-id=ext]', wait=600)
        c.click('.modal [data-act=resume]', wait=600)
        if ev("R.over||R.settled"):
            raise AssertionError('延長營業：營業中用券後就打烊了')
        if ev("R.lastCall") or ev("R.extH") != 2:
            raise AssertionError('延長營業：營業中用券後最後點餐沒有解除或延長次數不對')
        sp1 = ev("R.spawned")
        ev("R.seats.forEach((x,i)=>{if(x){x.el&&x.el.remove();R.seats[i]=null}});R.cool=0")
        for _ in range(20):
            if ev("R.spawned") > sp1:
                break
            c.page.wait_for_timeout(500)
        else:
            raise AssertionError('延長營業：營業中用券後 10 秒都沒有新客人\n%s' % c.diag())
        c.page.screenshot(path='/tmp/ext-2.png')
        c.expect_clean('延長營業券')
    finally:
        c.close()


def sc_chatfull(b, base):
    """聊天室全畫面（2026-12-10）：844x390 打開就看得到輸入框、外框不捲動、訊息區吃滿中間；
    新訊息進來只加新的那則（舊的節點不重建）；滑到中間時新訊息不讓畫面跳；滑動中不重畫。假的登入與假資料，真實點擊。"""
    c = Ctx(b, base, style='old').open()
    try:
        pg, ev = c.page, c.page.evaluate
        pg.wait_for_timeout(1500)
        ev("""localStorage.setItem('izakaya-rec-v1',JSON.stringify(Object.assign(loadRec(),{nick:'測試'})));CL.user={uid:'u1'};window.SENT=[];
          window.MK=n=>Array.from({length:n},(_,i)=>({id:'m'+i,uid:'p'+(i%5),name:'玩家'+(i%5),text:i%17==3?'[stk:1]':'第 '+i+' 則訊息，今天的串燒烤得剛剛好',t:Date.now()-(n-i)*60000})).reverse();
          window.FEED=null;CL.api={chatSub:cb=>{FEED=cb;setTimeout(()=>cb(MK(100)),50);return()=>{}},chatOff:()=>Promise.resolve(),banned:()=>Promise.resolve(false),onlineNow:()=>Promise.resolve({}),chatSend:(u,n,t)=>{SENT.push(t);return Promise.resolve()},chatLike:()=>Promise.resolve()}""")
        ev("closeModal()")
        pg.wait_for_timeout(200)
        pg.click('.chatfab[data-act=chat]')
        pg.wait_for_timeout(800)
        g = ev("""(()=>{const c=document.querySelector('.card.chatcard'),i=document.querySelector('#cin').getBoundingClientRect(),l=document.querySelector('#chatlist').getBoundingClientRect(),cr=c.getBoundingClientRect();
          return {cardScroll:c.scrollHeight-c.clientHeight,inTop:i.top,inBot:i.bottom,vh:innerHeight,listH:l.height,cardH:cr.height,n:document.querySelectorAll('#chatlist .cmsg').length}})()""")
        pg.screenshot(path='/tmp/chatfull.png')
        if g['n'] != 100:
            raise AssertionError('訊息數不對 %s' % g)
        if g['inTop'] < 0 or g['inBot'] > g['vh']:
            raise AssertionError('輸入框不在畫面內 %s' % g)
        if g['cardScroll'] > 1:
            raise AssertionError('外框還會捲動 %s' % g)
        if g['listH'] < g['cardH'] * .45:
            raise AssertionError('訊息區太小 %s' % g)
        pg.click('#cin')
        # 新訊息：舊節點不重建
        ev("window.KEEP=document.querySelector('#chatlist .citem[data-k=m50]');FEED([{id:'new1',uid:'p1',name:'玩家1',text:'新的',t:Date.now()}].concat(MK(100)).slice(0,100).reverse().reverse())")
        pg.wait_for_timeout(300)
        if not ev("document.querySelector('#chatlist .citem[data-k=m50]')===KEEP"):
            raise AssertionError('新訊息進來時舊訊息被整個重畫')
        if not ev("!!document.querySelector('#chatlist .citem[data-k=new1]')"):
            raise AssertionError('新訊息沒出現')
        # 滑到中間，新訊息進來畫面不跳
        ev("const l=document.querySelector('#chatlist');l.scrollTop=l.scrollHeight/3")
        pg.wait_for_timeout(600)
        top = "(()=>{const l=document.querySelector('#chatlist'),lt=l.getBoundingClientRect().top;const a=[...l.children].find(c=>c.getBoundingClientRect().bottom>lt+1);return [a.dataset.k,Math.round(a.getBoundingClientRect().top-lt)]})()"
        t0 = ev(top)
        ev("FEED([{id:'new2',uid:'p2',name:'玩家2',text:'又一則',t:Date.now()},{id:'new1',uid:'p1',name:'玩家1',text:'新的',t:Date.now()-1}].concat(MK(100)).slice(0,100))")
        pg.wait_for_timeout(300)
        t1 = ev(top)
        if t0 != t1:
            raise AssertionError('滑到中間時新訊息讓畫面跳了 %s → %s' % (t0, t1))
        # 滑動中不重畫，停下來才補上
        ev("document.querySelector('#chatlist').dispatchEvent(new Event('scroll'));window.KEEP2=document.querySelector('#chatlist .citem[data-k=m60]');FEED([{id:'new3',uid:'p3',name:'玩家3',text:'滑動中',t:Date.now()}].concat([{id:'new2',uid:'p2',name:'玩家2',text:'又一則',t:Date.now()-1}],MK(100)).slice(0,100))")
        pg.wait_for_timeout(50)
        if ev("!!document.querySelector('#chatlist .citem[data-k=new3]')"):
            raise AssertionError('滑動中就重畫了')
        pg.wait_for_timeout(700)
        if not ev("!!document.querySelector('#chatlist .citem[data-k=new3]')"):
            raise AssertionError('停下來後沒補上新訊息')
        # 點訊息開選單、點返回
        pg.click('#chatlist .citem[data-k=m60] .cmsg')
        pg.wait_for_timeout(200)
        if not ev("!!document.querySelector('#chatlist .citem[data-k=m60] .cmenu')"):
            raise AssertionError('點訊息沒打開選單')
        pg.fill('#cin', '哈囉')
        pg.click('[data-act=csend]')
        pg.wait_for_timeout(400)
        if ev('SENT') != ['哈囉']:
            raise AssertionError('送出失敗 %s' % ev('SENT'))
        pg.click('.chhead [data-act=closem]')
        pg.wait_for_timeout(300)
        if ev("!!document.querySelector('#chatlist')"):
            raise AssertionError('返回沒關掉聊天室')
        c.expect_clean('聊天室全畫面')
    finally:
        c.close()


def sc_chatemo(b, base):
    """聊天室 emoji 按鈕（2026-12-10）：舊的一排 emoji 收進「😀 Emoji」面板；5 個分頁、點了加進輸入框不送出、
    跟貼圖面板互斥、再點關閉、切分頁面板高度不變、打開後送出按鈕在畫面內；用過的出現在「最近用過」分頁。用假的登入狀態，真實點擊。"""
    c = Ctx(b, base, style='old').open()
    try:
        pg, ev = c.page, c.page.evaluate
        pg.wait_for_timeout(1500)
        ev("""localStorage.setItem('izakaya-rec-v1',JSON.stringify(Object.assign(loadRec(),{nick:'測試'})));CL.user={uid:'u1'};window.SENT=[];
          CL.api={chatSub:()=>()=>{},banned:()=>Promise.resolve(false),onlineNow:()=>Promise.resolve({}),chatSend:(u,n,t)=>{SENT.push(t);return Promise.resolve()},chatLike:()=>Promise.resolve()};showChat()""")
        pg.wait_for_timeout(500)
        if ev("document.querySelectorAll('.cemo [data-act=cemo]').length"):
            raise AssertionError('舊的 emoji 列還在')
        pg.click('[data-act=cemot]')
        pg.wait_for_timeout(200)
        if not pg.is_visible('#cemop'):
            raise AssertionError('點 Emoji 沒打開面板')
        H = "Math.round(document.querySelector('#cemop').getBoundingClientRect().height)"
        h0 = ev(H)
        for k in ('fav', 'face', 'hand', 'food', 'misc'):
            pg.click('.cemotabs [data-id=%s]' % k)
            if ev("document.querySelectorAll('.cemog button').length") < 20:
                raise AssertionError('分頁 %s 的 emoji 太少' % k)
            if ev(H) != h0:
                raise AssertionError('切到分頁 %s 面板高度變了' % k)
        pg.click('.cemotabs [data-id=food]')
        pg.click('.cemog [data-id="🍺"]')
        pg.click('.cemog [data-id="🍢"]')
        if pg.input_value('#cin') != '🍺🍢' or ev('SENT.length'):
            raise AssertionError('點 emoji 應該加進輸入框、不直接送出')
        r = ev("(()=>{const b=document.querySelector('[data-act=csend]').getBoundingClientRect();return [b.top,b.bottom,innerHeight]})()")
        if r[0] < 0 or r[1] > r[2]:
            raise AssertionError('面板打開後送出按鈕在畫面外 %s' % r)
        pg.click('[data-act=cstkt]')
        pg.wait_for_timeout(200)
        if pg.is_visible('#cemop') or not pg.is_visible('#cstkp'):
            raise AssertionError('開貼圖時 emoji 面板沒收起來')
        pg.click('[data-act=cemot]')
        pg.wait_for_timeout(200)
        if not pg.is_visible('#cemop') or pg.is_visible('#cstkp'):
            raise AssertionError('開 emoji 時貼圖面板沒收起來')
        pg.click('[data-act=cemot]')
        pg.wait_for_timeout(200)
        if pg.is_visible('#cemop'):
            raise AssertionError('再點 Emoji 沒關掉面板')
        pg.click('[data-act=cemot]')
        pg.wait_for_timeout(200)
        pg.click('.cemotabs [data-id=rc]')
        rc = ev("[document.querySelector('.cemotabs button').dataset.id,[...document.querySelectorAll('.cemog button')].map(x=>x.dataset.id).slice(0,2)]")
        if rc != ['rc', ['🍢', '🍺']]:
            raise AssertionError('重開面板第一個分頁應該是「最近用過」🍢🍺：%s' % rc)
        if ev(H) != h0:
            raise AssertionError('最近用過分頁面板高度不一樣')
        pg.click('[data-act=cemot]')
        pg.wait_for_timeout(200)
        pg.click('[data-act=csend]')
        pg.wait_for_timeout(400)
        if ev('SENT') != ['🍺🍢']:
            raise AssertionError('送出的內容不對：%s' % ev('SENT'))
        c.expect_clean('聊天室 emoji')
    finally:
        c.close()


def sc_fsask(b, base):
    """點一下就全螢幕（2026-12-18）：Android 觸控預設開，第一下點擊呼叫 requestFullscreen，不再跳詢問卡；
    只有設定裡自己關掉的維持關閉（舊詢問卡選過「不用」的也改回開，2026-12-26）；沒成功的話之後每一下點擊都再試；
    iPhone、桌機不呼叫。全部真實點擊。"""
    A = PROFILES['Android 橫向 915x412']
    spy = ("window.__fsc=0;const o=Element.prototype.requestFullscreen;Element.prototype.requestFullscreen="
           "function(){__fsc++;return o?o.apply(this,arguments).catch(()=>{}):Promise.resolve()}")
    cases = [('Android 全新', A, {}, True), ('Android 自己關掉', A, {'izakaya-fs': '0'}, False),
             ('Android 舊詢問卡選過不用', A, {'izakaya-fsask': '1'}, True),
             ('iPhone', PROFILES['iPhone 橫向 844x390'], {}, False), ('桌機', PROFILES['桌機 1366x768'], {}, False)]
    for name, prof, ls, want in cases:
        c = Ctx(b, base, style='new', profile=prof, fsask=True)
        c.ctx.add_init_script(spy + ';const d=%s;for(const k in d)localStorage.setItem(k,d[k])' % json.dumps(ls))
        c.page.close()
        c.page = c.ctx.new_page()
        c.page.on('pageerror', lambda e, c=c: c.errors.append('pageerror: %s' % e))
        try:
            c.open()
            c.dismiss_modals()
            c.click('[data-act=cont]', wait=900)
            c.click('[data-act=start]', wait=2000)
            if c.page.is_visible('#fsAskCard'):
                raise AssertionError('%s：不該再跳全螢幕詢問卡' % name)
            if (c.page.evaluate('__fsc') > 0) != want:
                raise AssertionError('%s：requestFullscreen 次數不對 %s' % (name, c.page.evaluate('__fsc')))
            if not c.page.evaluate("typeof R!=='undefined'&&!!R&&!HOME"):
                raise AssertionError('%s：沒有開店' % name)
            # 一直沒進全螢幕（這裡讓它永遠失敗）時，之後每一下點擊都要再試
            c.page.evaluate("Element.prototype.requestFullscreen=function(){__fsc++;return Promise.reject(new Error('no'))};"
                            "document.exitFullscreen&&document.fullscreenElement&&document.exitFullscreen()")
            c.page.wait_for_timeout(600)
            n = c.page.evaluate('__fsc')
            for _ in range(4):
                c.page.mouse.click(5, 200); c.page.wait_for_timeout(150)
            got = c.page.evaluate('__fsc') - n
            if got != (4 if want else 0):
                raise AssertionError('%s：點 4 下應該試 %d 次，實際 %d' % (name, 4 if want else 0, got))
            c.expect_clean('點一下全螢幕：' + name)
        finally:
            c.close()


def fsl_rects(c, frame=None):
    """量畫面上所有按鈕和主要版面的位置（四捨五入到 0.5px），fslock 用來比「系統列出現前後有沒有動」。"""
    js = """(f)=>{const d=f?document.querySelector(f).contentDocument:document,o={};let i=0;
      d.querySelectorAll(f?'button':'#wrap,#box,#hud,.home,.home button,#hud button,.modal .card').forEach(e=>{const r=e.getBoundingClientRect();
        if(r.width&&r.height)o[(e.id||e.dataset.act||e.className||e.tagName)+'#'+(i++)]=[r.left,r.top,r.width,r.height].map(v=>Math.round(v*2)/2)});return o}"""
    return c.page.evaluate(js, frame)


def sc_fslock(b, base):
    """Android 全螢幕時滑出狀態列／導覽列，畫面不能動（2026-12-23 作者用排球遊戲影片對照）：
    首頁、營業中、和果子屋、大阪燒量所有按鈕位置，安全區變大（0→36/48px）前後要完全一樣，視窗縮小 48x36 舞台也不動；
    而且一定要能恢復：挖孔留白保留、大幅改變立刻採用、變小 8 秒沒回來就採用、離開全螢幕解除。iPhone 完全不走這套。"""
    seed = dict(SEED_SAVE); seed.update(wgown=1, oko=seed.get('oko') or {'v': 1})
    c = Ctx(b, base, seed=False, style='new', profile=PROFILES['Android 橫向 915x412'], fsask=True)
    c.ctx.add_init_script("if(!localStorage.getItem('__fl')){localStorage.setItem('%s',%s);localStorage.setItem('%s',%s);localStorage.setItem('__fl','1')}"
                          % (SAVE_KEY, json.dumps(json.dumps(seed)), REC_KEY, json.dumps(json.dumps(SEED_REC))))
    c.open(2600)
    cdp = c.ctx.new_cdp_session(c.page)

    def bars(top, right, left=30):  # left=30：鏡頭挖孔，一直都在
        cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets': {'top': top, 'right': right, 'left': left, 'bottom': 0}})
        c.page.wait_for_timeout(900)

    def size(w, h, wait=1100):
        cdp.send('Emulation.setDeviceMetricsOverride', {'width': w, 'height': h, 'deviceScaleFactor': 2, 'mobile': True, 'screenWidth': 915, 'screenHeight': 412})
        c.page.wait_for_timeout(wait)

    def box():
        return c.page.evaluate("(()=>{const r=$('box').getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)})()")

    def same(where, frame=None):
        a = fsl_rects(c, frame)
        if len(a) < 2:
            raise AssertionError('%s：量不到按鈕，測試沒有效' % where)
        bars(36, 48)
        z = fsl_rects(c, frame)
        bad = ['%s %s→%s' % (k, a[k], z.get(k)) for k in a if z.get(k) != a[k]]
        bars(0, 0)
        if bad:
            raise AssertionError('%s：系統列滑出來時畫面會動（%d 個）：%s' % (where, len(bad), '；'.join(bad[:4])))
    try:
        size(915, 412); bars(0, 0)
        if c.has('[data-act=noticeok]'):
            c.click('[data-act=noticeok]', wait=500)
        c.dismiss_modals()
        c.page.mouse.click(5, 200); c.page.wait_for_timeout(3500)
        if not c.page.evaluate('!!document.fullscreenElement'):
            raise AssertionError('點一下沒有進全螢幕，後面測的不算')
        same('首頁')
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=1500); same('開店前畫面')
        for act, sel, ready, name in (('okfree', '#okf3 iframe', '__okfOK', '大阪燒'), ('wghome', '#wg3 iframe', '__wg3', '和果子屋')):
            if act == 'wghome':
                c.click('.modal [data-act=wg]', wait=900); c.click('.modal [data-act=wgopen]', wait=900)
            else:
                c.click('.modal [data-act=okfree]', wait=900)
            c.page.wait_for_function("([s,r])=>{const f=document.querySelector(s);return f&&f.contentWindow&&f.contentWindow[r]}", arg=[sel, ready], timeout=60000)
            c.page.wait_for_timeout(1500); same(name, sel)
            c.page.evaluate("m=>postMessage({type:m},location.origin)", 'okfx' if act == 'okfree' else 'wg3x'); c.page.wait_for_timeout(1200)
            if act == 'okfree' and not c.has('.modal [data-act=wg]'):
                c.page.evaluate('showDayIntro()'); c.page.wait_for_timeout(600)
        c.page.evaluate('closeModal();showDayIntro()'); c.page.wait_for_timeout(600)
        c.click('[data-act=start]', wait=4500); same('營業中')
        a = box()
        if a[0] < 30:
            raise AssertionError('鏡頭挖孔的留白不見了：%s' % a)
        size(867, 376)
        if box() != a:
            raise AssertionError('視窗被系統列擠小時舞台會動：%s→%s' % (a, box()))
        size(915, 412)
        if box() != a:
            raise AssertionError('系統列收起後舞台沒回到原位：%s→%s' % (a, box()))
        size(867, 376, 9800)  # 一直沒回來：要採用新的大小，不能被切掉
        r = box()
        if r[0] + r[2] > 868 or r[1] + r[3] > 377:
            raise AssertionError('視窗真的變小 8 秒後，舞台還是被切掉：%s' % r)
        size(915, 412, 1800)
        if box() != a:
            raise AssertionError('變大後舞台沒有長回來：%s→%s' % (a, box()))
        size(700, 412, 1800)  # 大幅改變（分割視窗／摺疊）立刻採用
        r = box()
        if r[0] + r[2] > 701:
            raise AssertionError('大幅縮小時舞台被切掉：%s' % r)
        size(915, 412, 1800)
        c.page.evaluate('document.exitFullscreen()'); c.page.wait_for_timeout(1500)
        if c.page.evaluate("LK.on||!!document.documentElement.style.getPropertyValue('--sa-top')"):
            raise AssertionError('離開全螢幕後鎖定沒有解除')
        c.expect_clean('全螢幕鎖定')
    finally:
        c.close()
    # 還沒更新安裝設定的舊圖示（一開就全螢幕）：系統列會真的把視窗擠小，舞台要跟著縮，按鈕不能被切掉
    if json.load(open(os.path.join(ROOT, 'manifest.webmanifest'), encoding='utf-8'))['display'] != 'standalone':
        raise AssertionError('manifest 的 display 要是 standalone，寫 fullscreen 會讓圖示開啟時整個視窗被系統列推動')
    c = Ctx(b, base, profile=PROFILES['Android 橫向 915x412'], fsask=True)
    try:
        cdp = c.ctx.new_cdp_session(c.page)
        c.page.add_init_script("(()=>{const m=window.matchMedia.bind(window);window.matchMedia=q=>q==='(display-mode: fullscreen)'?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:m(q)})()")
        c.open(2600)
        if not c.page.evaluate("matchMedia('(display-mode: fullscreen)').matches"):
            raise AssertionError('沒有模擬到圖示開啟的模式，後面測的不算')
        c.page.wait_for_timeout(1500)
        if c.has('[data-act=noticeok]'):
            c.click('[data-act=noticeok]', wait=500)
        c.dismiss_modals()
        cdp.send('Emulation.setDeviceMetricsOverride', {'width': 867, 'height': 376, 'deviceScaleFactor': 2, 'mobile': True})
        c.page.wait_for_timeout(1200)
        bad = c.page.evaluate("[...document.querySelectorAll('.home button')].map(e=>[e.dataset.act||e.className,e.getBoundingClientRect()]).filter(([n,r])=>r.width&&(r.right>innerWidth+1||r.bottom>innerHeight+1)).map(([n,r])=>n+' '+Math.round(r.right)+','+Math.round(r.bottom))")
        if bad:
            raise AssertionError('舊圖示開啟時，系統列滑出會切掉按鈕：%s' % bad[:5])
    finally:
        c.close()
    c = Ctx(b, base, profile=PROFILES['iPhone 橫向 844x390']).open()
    try:
        if c.page.evaluate('LK.on'):
            raise AssertionError('iPhone 不該走 Android 的全螢幕鎖定')
    finally:
        c.close()


def sc_solo(b, base):
    """店員 Lv 直接切換（2026-12-17）：四家店「店員」分頁真實點擊；休息＝薪水 0、店員不動、記得住；切 Lv.1 薪水跟著變；開店前不再有按鈕"""
    c = Ctx(b, base).open()
    try:
        c.dismiss_modals()
        c.click('[data-act=cont]', wait=900)
        c.page.evaluate("""ST.coins=9e6;ST.up.waiter=1;ST.up.helper=1;ST.up.chef=1;ST.up.waiterLv=3;ST.up.helperLv=3;ST.up.chefLv=3;
          ST.rm={up:{staff:3,staff2:3,staff3:3},seen:true,menu:{}};ST.sushi={up:{staff:3},seen:true,nv:1,tut:true,tutAsk:true,menu:{}};ST.tep={up:{staff:3},menu:{}};ST.solo={rm:1};save()""")
        if c.page.evaluate("rmWages()") != 0:
            raise AssertionError('舊存檔「店員：休息」沒有沿用')
        c.page.evaluate("ST.solo={};save()")
        shops = (('iz', 'wages()', ('waiter', 'helper', 'chef'), "SHOPTAB='staff';showShop()"),
                 ('rm', 'rmWages()', ('rmstaff', 'rmstaff2', 'rmstaff3'), "SHOPTAB='rstaff';showShop()"),
                 ('sushi', 'suWages()', ('sushistaff',), "SUTAB='staff';sushiHome()"),
                 ('tep', 'tpWages()', ('tepstaff',), "TPTAB='staff';tepHome()"))
        def pick(k, n):
            c.click('.modal [data-act=lvsel][data-id=%s][data-n="%d"]' % (k, n), wait=500)
        for shop, pay, keys, openshop in shops:
            c.page.evaluate("ST.where='%s';showDayIntro()" % shop)
            c.page.wait_for_timeout(500)
            label = lambda: c.page.evaluate("document.querySelector('.modal [data-act=solo]').textContent")
            before = c.page.evaluate(pay)
            c.click('.modal [data-act=solo]', wait=500)
            if '休假' not in label() or c.page.evaluate(pay) != 0:
                raise AssertionError('%s 開店前按休假沒生效' % shop)
            c.click('.modal [data-act=solo]', wait=500)
            if '上班' not in label() or c.page.evaluate(pay) != before:
                raise AssertionError('%s 按回上班沒有回到原本的 Lv' % shop)
            c.page.evaluate(openshop)
            c.page.wait_for_timeout(400)
            for k in keys:
                pick(k, 3)
            full = c.page.evaluate(pay)
            for k in keys:
                pick(k, 1)
            low = c.page.evaluate(pay)
            if not 0 < low < full:
                raise AssertionError('%s 切 Lv.1 薪水沒變：%s -> %s' % (shop, full, low))
            for k in keys:
                pick(k, 0)
            if not c.page.evaluate("soloOn()") or c.page.evaluate(pay) != 0 or c.page.evaluate("shopHasStaff()"):
                raise AssertionError('%s 全部休息後店員還在上班或領薪水' % shop)
            if not c.page.evaluate("JSON.parse(localStorage.getItem('%s')).lvsel" % SAVE_KEY):
                raise AssertionError('切換沒有存檔')
            c.page.screenshot(path='/tmp/solo-%s.png' % shop)
            c.page.evaluate("showDayIntro()")
            c.page.wait_for_timeout(500)
            c.click('.modal [data-act=start]', wait=900)
            if c.has('#fsAskCard'):
                c.click('[data-act=fsno]', wait=900)
            c.page.wait_for_timeout(9000)
            if c.page.evaluate("R.wage") != 0 or c.page.evaluate("[...document.querySelectorAll('.pill.staff')].filter(e=>e.textContent.startsWith('店員')).length"):
                raise AssertionError('%s 營業中店員仍在' % shop)
            if c.page.evaluate("[...(R.grill||[]),...(R.tpn||[]),...(R.mpot||[]),...(R.maki||[]),...(R.sal||[])].filter(Boolean).length"):
                raise AssertionError('%s 店員休息卻自己下料了' % shop)
            c.expect_clean('店員休息 %s' % shop)
            c.page.evaluate("R=null")
        c.page.evaluate("ST.wgown=1;ST.wg={staff:{girl:1,boy:0},rest:{girl:0,boy:0}};save();wgAct('wg')")
        c.page.wait_for_timeout(500)
        for want in (1, 0):
            c.click('.modal [data-act=wgduty]', wait=500)
            got = c.page.evaluate("JSON.parse(localStorage.getItem('%s')).wg.rest.girl" % SAVE_KEY)
            if got != want:
                raise AssertionError('和果子屋開店前按鈕沒存到：%s' % got)
        c.page.screenshot(path='/tmp/solo-wg.png')
    finally:
        c.close()


def sc_sharecard(b, base):
    """打烊分享圖（2026-12-12）：打烊畫面真實點擊「📸 分享今天的成績」→ 出現預覽（1080x1920 的圖、分享／存圖片／複製連結／返回），
    按鈕在 844x390 實際至少 44px，返回後打烊畫面還在；和果子屋 iframe 傳來的成績也能出圖。"""
    c = Ctx(b, base).open()
    try:
        to_day(c, 2500)
        c.page.evaluate("R.t=DAYLEN;R.seats=R.seats.map(()=>null)")
        c.page.wait_for_selector('.modal [data-act=shareday]', timeout=8000)
        if not c.has('.modal [data-act=retry]'):
            raise AssertionError('分享圖：打烊畫面原本的按鈕不見了')
        # 打烊直接先跳分享圖（2026-12-12 使用者要求），返回才看到結算；結算畫面的按鈕可以再叫出來
        c.page.wait_for_selector('#shcOv.ready', timeout=15000)
        c.page.screenshot(path='/tmp/share-auto.png')
        c.click('#shcOv [data-shc=x]', wait=400)
        if c.has('#shcOv') or not c.has('.modal [data-act=retry]'):
            raise AssertionError('分享圖：自動跳出的分享圖按返回後沒有回到結算畫面')
        c.page.screenshot(path='/tmp/share-endday.png')
        c.click('.modal [data-act=shareday]', wait=300)
        c.page.wait_for_selector('#shcOv.ready', timeout=15000)
        o = c.page.evaluate("window.__shcLast")
        if not o or o['w'] != 1080 or o['h'] != 1920 or o['bytes'] < 60000:
            raise AssertionError('分享圖：圖片大小不對 %s' % o)
        for k in ('share', 'save', 'link', 'x'):
            r = c.page.evaluate("(()=>{const e=document.querySelector('#shcOv [data-shc=%s]');if(!e)return null;const b=e.getBoundingClientRect();return [b.width,b.height,b.right<=innerWidth&&b.bottom<=innerHeight&&b.top>=0]})()" % k)
            if not r or r[1] < 44 or not r[2]:
                raise AssertionError('分享圖：按鈕 %s 太小或跑出畫面 %s' % (k, r))
        r = c.page.evaluate("(()=>{const b=document.querySelector('#shcOv .shcpic').getBoundingClientRect();return [b.top>=0,b.bottom<=innerHeight,b.width>120]})()")
        if not all(r):
            raise AssertionError('分享圖：預覽圖被切到 %s' % r)
        if not c.page.evaluate("/^blob:/.test(document.querySelector('#shcOv [data-shc=save]').href)"):
            raise AssertionError('分享圖：存圖片沒有接上圖片')
        h = c.page.evaluate("document.querySelector('#shcOv .shcwhyb').getBoundingClientRect().height")
        if h < 44:
            raise AssertionError('分享圖：查看原因按得到的範圍太小 %s' % h)
        c.click('#shcOv .shcwhyb', wait=300)
        t = c.page.evaluate("(document.querySelector('#shcOv .shcwhy')||{}).textContent||''")
        if len(t) < 4:
            raise AssertionError('分享圖：點「查看原因」沒有出現原因')
        c.page.screenshot(path='/tmp/share-overlay.png')
        c.click('#shcOv .shcwhy', wait=200)
        if c.has('#shcOv .shcwhy') or not c.has('#shcOv'):
            raise AssertionError('分享圖：點原因框應該收起來、預覽還在')
        c.click('#shcOv [data-shc=x]', wait=400)
        if c.has('#shcOv') or not c.has('.modal [data-act=retry]'):
            raise AssertionError('分享圖：按返回後沒有回到打烊畫面')
        # 和果子屋：iframe 打烊卡按分享會 postMessage wg3share，由遊戲本體出圖
        c.page.evaluate("postMessage({type:'wg3share',d:{day:3,net:1800,served:7,lost:0}},location.origin)")
        c.page.wait_for_selector('#shcOv.ready', timeout=15000)
        if c.page.evaluate("window.__shcLast.w") != 1080:
            raise AssertionError('分享圖：和果子屋的成績沒有出圖')
        c.click('#shcOv [data-shc=x]', wait=300)
        c.expect_clean('打烊分享圖')
    finally:
        c.close()


def sc_sharewg(b, base):
    """和果子屋 3D 打烊卡（遊戲裡開的 ?ingame）有「📸 分享今天的成績」，真實點擊會把成績 postMessage 給遊戲本體（wg3share）。"""
    ctx = b.new_context(viewport={'width': 844, 'height': 390}, has_touch=True, is_mobile=True, user_agent=UA_IOS)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    try:
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test&ingame&go=1', wait_until='load', timeout=60000)
        pg.wait_for_function('window.__wg3', timeout=30000); pg.wait_for_timeout(1200)
        pg.evaluate("window.__m=[];addEventListener('message',e=>__m.push(e.data))")
        pg.evaluate("__wg3.started=true;__wg3.t=1e9;(__wg3.cust||[]).forEach(c=>{if(c&&c.st==='wait')c.st='leave'})")
        pg.wait_for_selector('[data-x=share]', timeout=15000); pg.wait_for_timeout(600)
        m = pg.evaluate("__m")
        if not m or m[-1].get('type') != 'wg3share' or not m[-1].get('auto'):
            raise AssertionError('和果子屋打烊沒有自動叫出分享圖 %s' % m)
        bx = pg.locator('[data-x=share]').bounding_box()
        if bx['height'] < 44:
            raise AssertionError('和果子屋分享鈕太小 %s' % bx)
        pg.click('[data-x=share]'); pg.wait_for_timeout(400)
        m = pg.evaluate("__m")
        if not m or m[-1].get('type') != 'wg3share' or 'served' not in m[-1].get('d', {}):
            raise AssertionError('和果子屋分享鈕沒有把成績傳給遊戲 %s' % m)
        if errs:
            raise AssertionError('和果子屋分享：%s' % errs)
    finally:
        ctx.close()


def sc_day1(b, base):
    """第 1 天節奏（2026/12/14）：居酒屋本店第 1 天一天 2 分鐘、開場與收尾客人約 4.5 秒一位；第 2 天維持原樣。"""
    c = Ctx(b, base, seed=False)
    c.ctx.add_init_script("if(!localStorage.getItem('__d1')){localStorage.setItem('%s',JSON.stringify({tut:1}));localStorage.setItem('__d1','1')}" % REC_KEY)
    c.open()
    try:
        ev = c.page.evaluate
        c.dismiss_modals()
        c.click('[data-act=newgame]', wait=900)
        for _ in range(4):
            if c.has('[data-act=start]'):
                break
            c.page.locator('.modal .btn').first.click()
            c.page.wait_for_timeout(700)
        c.click('[data-act=start]', wait=1200)
        if ev("[ST.day,CUR,DAYLEN,R.quota]") != [1, 'iz', 120, 12]:
            raise AssertionError('第 1 天長度或客數不對：%s' % ev("[ST.day,CUR,DAYLEN,R.quota]"))
        if not ev("R.cool>3&&R.cool<5.7"):
            raise AssertionError('第 1 天開場客人間隔不是約 4.5 秒（R.cool=%s）' % ev("R.cool"))
        c.page.screenshot(path='/tmp/day1.png')
        ev("R.t=DAYLEN*.9;R.cool=0;R.seats.forEach((x,i)=>{if(x){x.el&&x.el.remove();R.seats[i]=null}})")
        c.page.wait_for_timeout(400)
        if not ev("R.cool>2.9&&R.cool<5.7"):
            raise AssertionError('第 1 天收尾客人間隔不是約 4.5 秒（R.cool=%s）' % ev("R.cool"))
        ev("closeModal();ST.day=2;startDay()")
        c.page.wait_for_timeout(1000)
        if ev("DAYLEN") != 159 or not ev("R.cool>5.5"):
            raise AssertionError('第 2 天不該變：DAYLEN=%s cool=%s' % (ev("DAYLEN"), ev("R.cool")))
        c.expect_clean('第 1 天節奏')
    finally:
        c.close()


LBLFIT_JS = """()=>{const o=[];const vis=e=>e.offsetParent&&!e.closest('[hidden]')&&getComputedStyle(e).visibility!=='hidden';
const L=[...document.querySelectorAll('#stations .lbl')].filter(vis).filter(e=>e.textContent.trim()).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>r.width&&r.left<innerWidth&&r.right>0);
const S=document.querySelector('#stations').getBoundingClientRect();
for(let i=0;i<L.length;i++){const a=L[i][1];if(a.left<-1||a.right>innerWidth+1||a.bottom>innerHeight+1)o.push('超出 '+L[i][0].textContent);
for(let j=i+1;j<L.length;j++){const b=L[j][1],x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>1.5&&y>2)o.push('疊 '+L[i][0].textContent+' × '+L[j][0].textContent+' '+x.toFixed(0))}}
document.querySelectorAll('#stations .locked').forEach(k=>{const st=k.parentElement,l=st.querySelector('.lbl');if(!l||!vis(k))return;const a=l.getBoundingClientRect(),b=k.getBoundingClientRect();if(b.width<st.getBoundingClientRect().width*.8)return;if(a.left<b.left-1.5||a.right>b.right+1.5)o.push('鎖住被切 '+l.textContent)});
const em=document.querySelector('.goal em');if(em){const r=document.createRange();r.selectNodeContents(em);const a=r.getBoundingClientRect(),g=document.querySelector('.goal').getBoundingClientRect();if(a.right>g.right)o.push('淨利超出');[...document.querySelectorAll('.goal span')].forEach((s,i)=>{const b=s.getBoundingClientRect();if(b.left<a.right-1&&b.right>a.left)o.push('淨利壓第'+(i+1)+'顆星');if(b.right>g.right+1)o.push('星超出')})}
return o}"""


def sc_firstgo(b, base):
    """第一次來的玩家（2026/12/26）：按「開始營業」直接進居酒屋並開始教學，不先看選店；玩過的人按「新的一局」照舊先到選店；第 2 天有選店。"""
    c = Ctx(b, base, seed=False).open()
    try:
        ev = c.page.evaluate
        c.dismiss_modals()
        c.click('[data-act=newgame]', wait=1200)
        if c.has('[data-act=start]') or not ev("!!R&&ST.day===1&&CUR==='iz'&&!!TUT"):
            raise AssertionError('新玩家按開始營業沒有直接進店：%s' % ev("[!!R,CUR,!!TUT]"))
        c.click('[data-tut=skip]', wait=700)
        if not ev("!TUT&&!!R&&!R.paused&&loadRec().tut===true"):
            raise AssertionError('跳過教學後沒有開始營業')
        ev("ST.day=2;save();showDayIntro()")
        c.page.wait_for_timeout(400)
        if not c.has('[data-act=start]'):
            raise AssertionError('第 2 天沒有選店畫面')
        ev("R=null;closeModal();showHome()")
        c.page.wait_for_timeout(600)
        c.dismiss_modals()
        c.click('[data-act=asknew]', wait=700)
        c.click('[data-act=newgame]', wait=1000)
        if not c.has('[data-act=start]') or ev("!!R"):
            raise AssertionError('玩過的人按新的一局，應該照舊先到選店')
        c.expect_clean('新玩家直接進店')
    finally:
        c.close()


def sc_lblfit(b, base):
    """營業畫面的字不能互相蓋住、不能被切掉（2026/12/23 作者：「我之前生氣你的就是這些小地方」）。
    四家 2D 店 × 每一頁 × 第 1 天與第 60 天 × 六種語言裡最長的幾種：食材標籤不互相蓋住、不超出畫面、鎖住的格子不露出半截字；
    淨利從負的到七位數都不能壓到星星；晚上的天色只能塗在窗紙上，窗前的燈籠要在天色前面。"""
    seed = dict(SEED_SAVE)
    seed.update({'coins': 30000000, 'up': {'seats': 6, 'grill': 5, 'fryer': 3, 'warmN': 6, 'taps': 2, 'tap': True, 'warm': True, 'decor': True, 'cat': False}})
    bad = []
    for lang in ('zh-Hant', 'en', 'id'):
        for day in (60, 1):
            c = Ctx(b, base, seed=False)
            c.ctx.add_init_script("if(!localStorage.getItem('__lf')){localStorage.setItem('%s',%s);localStorage.setItem('%s',JSON.stringify({tut:1}));localStorage.setItem('izakaya-lang','%s');localStorage.setItem('__lf','1')}"
                                  % (SAVE_KEY, json.dumps(json.dumps(dict(seed, day=day))), REC_KEY, lang))
            c.open()
            try:
                ev = c.page.evaluate
                c.dismiss_modals(8)
                ev("CL.user={email:ADMIN_EMAIL,uid:'lf',name:'lf',photo:''}")
                c.click('[data-act=cont]', wait=900)
                ev("(()=>{ST.menu=ST.menu||{};for(const k in ITEMS)ST.menu[k]=1;ST.rm={up:{staff:0},seen:true,menu:{}};ST.sushi={up:{},seen:true,nv:1,tut:true,tutAsk:true,menu:{}};ST.tep={up:{},menu:{}};save()})()")
                for w in (('iz', 'rm', 'sushi', 'tep') if day == 60 else ('iz',)):
                    ev("w=>{closeModal();ST.where=w;showDayIntro()}", w)
                    c.page.wait_for_timeout(300)
                    c.click('.modal [data-act=start]', wait=900)
                    for pg in (1, 2, 3):
                        if pg > 1:
                            q = c.page.locator('[data-pgk="%d"]' % pg)
                            if not q.count():
                                continue
                            q.first.click(); c.page.wait_for_timeout(250)
                        for n in ((20190,) if pg > 1 else (0, -13300, 1234567, 20190)):
                            ev("n=>{R.earned=n>0?n:0;R.cost=n<0?-n:0;renderHUD()}", n); c.page.wait_for_timeout(60)
                            bad += ['%s 第%d天 %s 第%d頁：%s' % (lang, day, w, pg, x) for x in ev(LBLFIT_JS)]
                    if w == 'iz':
                        ok = ev("(()=>{const s=document.getElementById('artsky');if(!s)return true;const g=s.closest('[clip-path]');return !!g&&!!g.nextElementSibling&&g.nextElementSibling.localName==='image'&&(g.nextElementSibling.getAttribute('href')||'').includes('art-kitchen')})()")
                        if not ok:
                            bad.append('居酒屋：晚上的天色蓋住窗格或燈籠')
                    ev("()=>{R=null}")
                c.expect_clean('標籤檢查 %s' % lang)
            finally:
                c.close()
    if bad:
        raise AssertionError('畫面上的字互相蓋住或被切掉（共 %d 處）：\n  ' % len(set(bad)) + '\n  '.join(sorted(set(bad))[:40]))


def guests_shop(c, hol='xmas'):
    """進無限挑戰標準模式開店，把所有座位坐滿：前面放指定節日的特殊客人（真的走 spawn 的挑選）。"""
    c.dismiss_modals()
    c.click('[data-act=chopen]', wait=500)
    c.click('.modal [data-act=chstart]', wait=1200)
    c.click('.modal [data-act=start]', wait=1000)
    c.page.evaluate("""h=>{ST.today=Object.assign({},ST.today,{day:ST.day,hol:h});const r=Math.random;R.cool=1e9;
      for(let i=0;i<R.seats.length;i++){if(R.seats[i])continue;let n=0;Math.random=()=>n++>500?r():r()*.44;try{spawn()}finally{Math.random=r}}
      R.seats.forEach(c=>{if(c){c.pat=c.max=9999}})}""", hol)
    c.page.wait_for_timeout(4500)


def three_strikes(c):
    """三種失誤各一次：烤焦、等太久、上錯客人（真的點客人）。"""
    pg = c.page
    pg.evaluate("R.grill[0]={kind:'tsukune',t:999}")
    pg.wait_for_timeout(700)
    pg.evaluate("(()=>{const c=R.seats.find(x=>x&&x.st==='wait');c.order=['beer','karaage'];c.filled=[false,false];c.extra=null;c.pat=0})()")
    pg.wait_for_timeout(2600)
    i = pg.evaluate("(()=>{const c=R.seats.find(x=>x&&x.st==='wait');c.order=['tsukune','edamame'];c.filled=[false,false];c.extra=null;c.pat=c.max=9999;R.taps[0]={st:'full',t:9};R.held={src:'tap',i:0,key:'beer'};renderCust();return c.seat})()")
    r = pg.evaluate("i=>{const b=R.seats[i].el.querySelector('.spr').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height*.35]}", i)
    pg.mouse.click(*r)
    pg.wait_for_timeout(1200)


def sc_guests(b, base):
    """特殊客人立繪、三次失誤清單、合成一本的圖鑑（2026-12-23）。"""
    for hol in ('valentine', 'halloween', 'xmas'):
        c = Ctx(b, base).open()
        try:
            guests_shop(c, hol)
            r = c.page.evaluate("""()=>{const cs=R.seats.filter(Boolean),sp=cs.filter(c=>c.hg),bases=sp.map(c=>c.look.base).filter(Boolean),all=cs.map(c=>c.look.spr);
              return {badge:document.querySelectorAll('.hg-badge').length,n:sp.length,uniq:new Set(all).size===all.length,twin:bases.some(x=>all.includes(x)),
                img:sp.every(c=>[...c.el.querySelectorAll('.spr img')].every(i=>i.complete&&i.naturalWidth>0)&&[...c.el.querySelectorAll('.spr img')].filter(i=>getComputedStyle(i).display!=='none').length===1)}}""")
            if r['badge'] or not r['n'] or not r['uniq'] or r['twin'] or not r['img']:
                raise AssertionError('%s 的特殊客人不對：%s' % (hol, r))
            if hol == 'xmas':
                three_strikes(c)
                rows = c.page.evaluate("[...document.querySelectorAll('.modal .chlog>div')].map(d=>d.querySelector('b').textContent+'|'+d.querySelectorAll('i').length)")
                if rows != ['食物燒焦|1', '客人等太久生氣走了|2', '上錯客人|3']:
                    raise AssertionError('三次失誤清單不對：%s\n%s' % (rows, c.diag()))
                if c.page.evaluate("CHEND.split('<small>').length-1") != 3:  # 看完排行榜按返回時用的是 CHEND；排行榜要連線，這裡測不到按鈕
                    raise AssertionError('返回用的結束畫面沒有失誤清單')
            c.expect_clean('特殊客人／失誤清單 ' + hol)
        finally:
            c.close()
    for w, h in ((844, 390), (667, 375), (1366, 768)):
        c = Ctx(b, base, profile={'viewport': {'width': w, 'height': h}}).open()
        try:
            c.dismiss_modals()
            c.click('.sideb[data-act=dex]', wait=400)
            if c.has('.dxtabs [data-tab=s]'):
                raise AssertionError('還沒遇過神祕訪客，分頁不該出現')
            c.page.evaluate("(()=>{const r=loadRec();r.dxs={};r.met={misaki:1,kazuo:1};r.metDates={misaki:'2026-12-01'};r.hg={x1:2,h3:1};r.sg={fox:3};r.mishap={charcoal:4};saveRec(r)})()")
            c.click('.modal [data-act=closem]', wait=300)
            before = c.page.evaluate("(()=>{const r=loadRec();return JSON.stringify([r.met,r.metDates,r.hg,r.sg,r.mishap])})()")
            c.click('.sideb[data-act=dex]', wait=400)
            for tab, on, tot in (('c', 2, None), ('h', 2, 7), ('s', 1, 6)):
                c.click('.dxtabs [data-tab=%s]' % tab, wait=400)
                r = c.page.evaluate("({n:document.querySelectorAll('.dxl button').length,on:document.querySelectorAll('.dxl button:not(.lock)').length,t:Math.min(...[...document.querySelectorAll('.dxtabs button,.dxl button')].map(e=>Math.min(e.getBoundingClientRect().height,e.getBoundingClientRect().width))),name:document.querySelector('.dxi b').textContent})")
                if r['on'] != on or (tot and r['n'] != tot) or r['t'] < 44 or r['name'] == '？？？':
                    raise AssertionError('圖鑑 %s 分頁不對（%dx%d）：%s' % (tab, w, h, r))
                c.click('.dxl button.lock >> nth=0', wait=300)
                if c.page.evaluate("document.querySelector('.dxi b').textContent") != '？？？' or not c.has('.dxp.lock'):
                    raise AssertionError('點沒遇過的客人，應該只顯示黑影')
                low = c.page.evaluate("(()=>{const k=document.querySelector('.modal .card').getBoundingClientRect();return Math.max(...[...document.querySelectorAll('.dxl button,.dxtabs .btn')].map(e=>e.getBoundingClientRect().bottom))-k.bottom})()")
                if low > 0 and tab != 'c':
                    raise AssertionError('圖鑑 %s 分頁有東西被切掉 %dpx（%dx%d）' % (tab, low, w, h))
            c.click('.dxtabs [data-tab=m]', wait=300)
            if not c.has('.modal .mdx-c'):
                raise AssertionError('事故分頁沒有內容')
            c.click('.modal [data-act=calendar]', wait=300)
            c.click('.modal [data-act=closem]', wait=300)
            if c.page.evaluate("(()=>{const r=loadRec();return JSON.stringify([r.met,r.metDates,r.hg,r.sg,r.mishap])})()") != before:
                raise AssertionError('看圖鑑把玩家的收集紀錄改掉了')
            c.expect_clean('圖鑑')
        finally:
            c.close()


SCENARIOS = [('firstgo', sc_firstgo), ('guests', sc_guests), ('lblfit', sc_lblfit), ('day1', sc_day1), ('yuya', sc_yuya), ('tapfix', sc_tapfix), ('sharecard', sc_sharecard), ('sharewg', sc_sharewg), ('egghint', sc_egghint), ('catfix', sc_catfix), ('chrestart', sc_chrestart), ('chbar', sc_chbar), ('fblogin', sc_fblogin), ('board', sc_board), ('coicons', sc_coicons), ('coopcpu', sc_coopcpu), ('coopay', sc_coopay), ('cotap', sc_cotap), ('boot', sc_boot), ('styles', sc_styles), ('replay', sc_replay), ('shops', sc_shops),
             ('pick', sc_pick), ('layout', sc_layout), ('rel', sc_rel), ('lyed', sc_lyed), ('saves', sc_saves), ('keepbak', sc_keepbak),
             ('ach_backfill', sc_ach_backfill), ('fcsync', sc_fcsync), ('fcnew', sc_fcnew), ('lbedit', sc_lbedit), ('arcade', sc_arcade), ('achquiet', sc_achquiet), ('sponsor', sc_sponsor), ('homedog', sc_homedog), ('artstatic', sc_artstatic), ('bar', sc_bar), ('barnew', sc_barnew), ('baroff', sc_baroff), ('barext', sc_barext), ('ext', sc_ext), ('barbuy', sc_barbuy), ('oko', sc_oko),
             ('summit', sc_summit), ('townbuttons', sc_townbuttons), ('tut', sc_tut), ('retut', sc_retut), ('pausewalk', sc_pausewalk), ('breath', sc_breath), ('solo', sc_solo), ('iframeclip', sc_iframeclip), ('gun', sc_gun), ('home3d', sc_home3d), ('crowd', sc_crowd), ('h3smooth', sc_h3smooth), ('h3load', sc_h3load), ('shopname', sc_shopname), ('garden', sc_garden), ('walkers', sc_walkers), ('townkeys', sc_townkeys), ('islandnight', sc_islandnight), ('islandatlas', sc_islandatlas), ('islandbig', sc_islandbig), ('islandquest', sc_islandquest), ('islandmove', sc_islandmove), ('islandkeys', sc_islandkeys), ('islanddoors', sc_islanddoors), ('islandcam', sc_islandcam), ('sit', sc_sit), ('avatar', sc_avatar), ('residents', sc_residents), ('homekeep', sc_homekeep), ('homelife', sc_homelife), ('fishing', sc_fishing), ('fishsound', sc_fishsound), ('wagashi', sc_wagashi), ('tepfix', sc_tepfix), ('keys', sc_keys), ('shopgun', sc_shopgun), ('morph', sc_morph), ('corner', sc_corner), ('afterhours', sc_afterhours), ('kitchen', sc_kitchen), ('nogl', sc_nogl), ('kitchen_boot', sc_kitchen_boot), ('kitchen_mix', sc_kitchen_mix), ('kitchen_stir', sc_kitchen_stir), ('kitchen_plate', sc_kitchen_plate), ('kitchen_steak', sc_kitchen_steak), ('kitchen_hands', sc_kitchen_hands), ('kitchen_guide', sc_kitchen_guide), ('wagashi3d', sc_wagashi3d), ('wagashi3dk', sc_wagashi3dk), ('okf', sc_okf), ('chatemo', sc_chatemo), ('chatfull', sc_chatfull), ('fsask', sc_fsask), ('fslock', sc_fslock)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', default='')
    args = ap.parse_args()
    only = {x for x in args.only.split(',') if x}
    srv, base = start_server()
    fails = []
    with sync_playwright() as p:
        exe = find_chrome()
        # swiftshader：讓 headless 也有 WebGL，3D 水柱、暖簾街才測得到（跟玩家手機一樣真的畫出來）
        kw = dict(args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
        b = p.chromium.launch(executable_path=exe, **kw) if exe else p.chromium.launch(**kw)
        for name, fn in SCENARIOS:
            if only and name not in only:
                continue
            t0 = time.time()
            try:
                fn(b, base)
                print('  ✓ %-7s (%.0fs)' % (name, time.time() - t0))
            except Exception as e:
                fails.append(name)
                msg = str(e) if isinstance(e, AssertionError) else ''.join(traceback.format_exception_only(type(e), e))
                print('  ✗ %-7s (%.0fs)\n      %s' % (name, time.time() - t0, msg.replace('\n', '\n      ')))
        b.close()
    srv.shutdown()
    if fails:
        print('\n❌ 檢查失敗：%s。修好之後重跑失敗的那一項。' % ', '.join(fails))
        sys.exit(1)
    print('\n✅ 遊戲檢查全部通過')


if __name__ == '__main__':
    main()
