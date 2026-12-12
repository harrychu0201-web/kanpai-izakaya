#!/usr/bin/env python3
"""樣品台截圖對照（2026/12/12 使用者同意的新 3D 製作流程）

任何新的或重做的 3D 物件，交給使用者之前都要用這支產生「對照圖」：
  左：遊戲裡現在的樣子（玩家鏡頭，844x390 橫向手機）
  右：樣品台上的新版本（同樣的暖燈夜攤光線，玩家視角＋近看）
沒有對照圖不算完成。

用法：
  python3 tools/stage_shot.py game steam  /tmp/old.png        # 遊戲裡某間和果子屋廚房的實際畫面
  python3 tools/stage_shot.py stage steamer player /tmp/new.png # 樣品台（視角 player／close／open／solo）
  python3 tools/stage_shot.py pair  steam steamer /tmp/cmp.png # 兩張拼成一張對照圖
需要：python playwright、Pillow、Google Chrome（/usr/bin/google-chrome）。
"""
import functools, http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 844, 390
ALL = ['kashiwa', 'kurimanju', 'monaka', 'dorayaki', 'taiyaki', 'castella', 'pudding', 'yokan', 'warabi', 'anmitsu', 'icemonaka', 'chocobanana']


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d' % srv.server_address[1]


def browser(p):
    exe = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
    kw = dict(args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    return p.chromium.launch(executable_path=exe, **kw) if exe else p.chromium.launch(**kw)


def shot_game(kit, out):
    """和果子屋：買齊所有廚房、開店、切到指定廚房，截玩家看到的畫面"""
    sv = {'v': 1, 'day': 3, 'wallet': 99999, 'tut': 1, 'up': {'case': 1, 'grill': 0, 'fresh': 2, 'seat': 2, 'sign': 0}, 'own': {k: 1 for k in ALL}}
    srv, base = serve()
    with sync_playwright() as p:
        b = browser(p)
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, locale='zh-TW')
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        ctx.add_init_script("localStorage.setItem('izakaya-wagashi3d-v1',%s);localStorage.setItem('izakaya-wagashi3d-hints','{\"all\":1}')" % json.dumps(json.dumps(sv)))
        pg = ctx.new_page()
        pg.goto(base + '/dev/wagashi3d/wagashi.html?test', wait_until='load', timeout=90000)
        pg.wait_for_function('window.__wg3', timeout=60000); pg.wait_for_timeout(800)
        pg.click('[data-x=go]'); pg.wait_for_timeout(500)
        if kit != 'main':
            pg.click('.wg-kits [data-k=%s]' % kit)
        pg.wait_for_timeout(2500)
        pg.screenshot(path=out)
        b.close()
    srv.shutdown()


def shot_stage(model, out, view='player'):
    srv, base = serve()
    with sync_playwright() as p:
        b = browser(p)
        pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=2)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(base + '/dev/stage/stage.html?m=' + model + '&v=' + view, wait_until='load', timeout=90000)
        pg.wait_for_function('window.__stageReady', timeout=90000)
        pg.wait_for_timeout(500)
        pg.screenshot(path=out)
        print('面數', pg.evaluate('window.__stageInfo'))
        b.close()
    srv.shutdown()
    if errs:
        raise SystemExit('樣品台有錯誤：' + '; '.join(errs))


def font(sz):
    for f in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc']:
        if os.path.exists(f):
            return ImageFont.truetype(f, sz)
    return ImageFont.load_default()


def pair(left, right, out, lt='遊戲裡現在的樣子', rt='樣品台新版本'):
    a, c = Image.open(left).convert('RGB'), Image.open(right).convert('RGB')
    w = max(a.width, c.width); pad = 70
    img = Image.new('RGB', (w, a.height + c.height + pad * 2), (250, 244, 232))
    d = ImageDraw.Draw(img); f = font(40)
    d.text((24, 12), lt, fill=(90, 50, 20), font=f); img.paste(a, (0, pad))
    d.text((24, pad + a.height + 12), rt, fill=(90, 50, 20), font=f); img.paste(c, (0, pad * 2 + a.height))
    img.save(out)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'game':
        shot_game(sys.argv[2], sys.argv[3])
    elif cmd == 'stage':  # stage <模型> <視角 player|close|open|solo> <輸出>
        shot_stage(sys.argv[2], sys.argv[4], sys.argv[3])
    elif cmd == 'pair':
        shot_game(sys.argv[2], '/tmp/_stage_old.png'); shot_stage(sys.argv[3], '/tmp/_stage_new.png')
        pair('/tmp/_stage_old.png', '/tmp/_stage_new.png', sys.argv[4])
    print('ok')
