#!/usr/bin/env python3
"""上線證據（2026/12/22 作者同意）：沒有證據就不能上線。

起因：讀過去對話，10 月到 12 月一直重複同樣的錯：沒重現問題就說修好、沒看畫面就上線、新按鈕沒按過就交。
規則寫再多都會被跳過，所以證據由這支程式實際跑出來，不是用文字填。

流程：
  1. python3 tools/proof.py new        產生 .proof/steps.py（照裡面的說明寫操作步驟）
  2. python3 tools/proof.py run        同一套步驟，在「線上版 origin/main」和「改完的版本」各跑一次
       - check() 在線上版必須不成立（問題真的重現／功能真的還沒有），改完必須成立
       - 自動拍改前改後，拼成 .proof/compare.png；改完另外用桌機尺寸再跑一次
       - 這次新增的 data-act 按鈕，每一顆都要在步驟裡真的被點到
  3. 自己打開 compare.png 看，再給作者看
  4. LOOK=True（外觀、位置、大小有變）：作者看過圖點頭後 python3 tools/proof.py ok "作者的原話"
  5. tools/ship.sh --fast "說明"       會檢查證據；run 之後又改了遊戲檔案，證據就失效，要重跑

作者在對話裡明說這次不用證據時（例如緊急退版）：PROOF_SKIP="作者的原話" tools/ship.sh …，會寫進 commit 紀錄。
不准自己決定跳過。
"""
import functools, hashlib, http.server, importlib.util, json, os, re, shutil, socketserver, subprocess, sys, tempfile, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, '.proof')
STEPS, RESULT = os.path.join(DIR, 'steps.py'), os.path.join(DIR, 'result.json')
NOT_GAME = re.compile(r'^(tools/|docs/|\.github/|\.claude/|\.proof/|sw\.js$|\.gitignore$|[^/]+\.md$)')
PHONE = {'viewport': {'width': 844, 'height': 390}}
DESK = {'viewport': {'width': 1366, 'height': 768}}
ACT = re.compile(r'''data-act=\\?["']?([A-Za-z][\w-]*)(?=[\\"'\s>/])''')

TEMPLATE = '''# 這份只留在本機，不會進 repo。寫完跑：python3 tools/proof.py run
ASK = ''          # 作者（或玩家）的原話，照抄
UNDERSTAND = ''   # 我的理解：玩家會看到、摸到什麼
LOOK = None       # 外觀、位置、大小有沒有變：True／False（True 要作者看過圖點頭）
UNDONE = None     # 還沒做、還沒精緻化、沒測到的，一項一行；真的沒有才寫 []
STYLE = None      # 要指定畫風時填 'old' 或 'new'
SAVE = {}         # 要改測試存檔時，填要蓋掉的欄位，例如 {'where': 'sushi'}


def run(c, shot):
    """照回報者的路徑操作。c 是 check_game.py 的 Ctx，用 c.click(選擇器) 真實點擊；c.page 是 Playwright 頁面。
    走到出問題的那個畫面時呼叫 shot('名稱')。"""
    c.dismiss_modals()
    c.click('[data-act=cont]', wait=1200)
    shot('選店畫面')


def check(c):
    """這次要改的事有沒有成立：量真實畫面，回傳 True／False。改之前必須是 False。"""
    return False
'''


def git(*a, check=True):
    r = subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True)
    if check and r.returncode:
        sys.exit('git %s 失敗：%s' % (' '.join(a), r.stderr.strip()))
    return r.stdout


def die(msg):
    print('❌ ' + msg)
    sys.exit(1)


def changed():
    base = git('merge-base', 'HEAD', 'origin/main').strip()
    names = git('-c', 'core.quotepath=off', 'diff', '--name-only', '--no-renames', base).splitlines()
    names += git('-c', 'core.quotepath=off', 'ls-files', '--others', '--exclude-standard').splitlines()
    return sorted({n for n in names if n and not NOT_GAME.match(n)})


def digest(files):
    h = hashlib.sha256()
    for f in files:
        h.update(f.encode() + b'\0')
        p = os.path.join(ROOT, f)
        h.update(open(p, 'rb').read() if os.path.isfile(p) else b'<deleted>')
    return h.hexdigest()


def patch_id():
    """自己這次改的內容（不管行號）：只是同步到別人的改動而重跑時，作者的同意可以沿用"""
    d = subprocess.run(['git', 'diff', '--binary', 'origin/main', '--', *changed()], cwd=ROOT, capture_output=True).stdout
    pid = subprocess.run(['git', 'patch-id', '--stable'], cwd=ROOT, input=d, capture_output=True).stdout.decode().split(' ')[0]
    new = [f for f in git('-c', 'core.quotepath=off', 'ls-files', '--others', '--exclude-standard').splitlines() if not NOT_GAME.match(f)]
    return pid + digest(new)


def new_acts(files):
    """這次才出現的按鈕代號（打包過的 js 不看，看原始碼）"""
    acts = set()
    for f in files:
        if not re.search(r'\.(html|js)$', f) or re.search(r'-[0-9a-f]{8,}\.js$', f):
            continue
        p = os.path.join(ROOT, f)
        now = open(p, encoding='utf-8', errors='ignore').read() if os.path.isfile(p) else ''
        old = subprocess.run(['git', 'show', 'origin/main:' + f], cwd=ROOT, capture_output=True).stdout.decode('utf-8', 'ignore')
        acts |= set(ACT.findall(now)) - set(ACT.findall(old))
    return sorted(acts)


def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = daemon_threads = True

    def handle_error(self, *a):
        pass


def serve(d):
    s = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=d))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, 'http://127.0.0.1:%d' % s.server_address[1]


def play(cg, st, browser, base, tag, profile):
    out = {'ok': False, 'error': '', 'page_errors': [], 'acts': [], 'shots': []}
    c = cg.Ctx(browser, base, style=st.STYLE, profile=profile)
    seen = set()
    c.ctx.expose_binding('__proofAct', lambda src, a: seen.add(a))
    # 只認真的點擊（isTrusted），直接呼叫函式不算
    c.ctx.add_init_script("addEventListener('click',e=>{const t=e.isTrusted&&e.target.closest&&e.target.closest('[data-act]');"
                          "if(t&&window.__proofAct)__proofAct(t.dataset.act)},true)")
    if st.SAVE:
        c.ctx.add_init_script("if(!localStorage.getItem('__proofsave')){const k=%s,s=JSON.parse(localStorage.getItem(k)||'{}');"
                              "Object.assign(s,%s);localStorage.setItem(k,JSON.stringify(s));localStorage.setItem('__proofsave','1')}"
                              % (json.dumps(cg.SAVE_KEY), json.dumps(st.SAVE)))

    def shot(name):
        p = os.path.join(DIR, '%s-%d.png' % (tag, len(out['shots']) + 1))
        c.page.screenshot(path=p)
        out['shots'].append([name, p])
    try:
        c.open()
        st.run(c, shot)
        r = st.check(c)
        if not isinstance(r, bool):
            raise TypeError('check() 要回傳 True 或 False，拿到 %r' % (r,))
        out['ok'] = r
    except Exception as e:
        out['error'] = '%s: %s' % (type(e).__name__, str(e)[:500])
        try:
            shot('中斷時的畫面')
        except Exception:
            pass
    c.page.wait_for_timeout(100)
    out['page_errors'], out['acts'] = list(c.errors), sorted(seen)
    c.close()
    return out


def compare(before, after):
    from PIL import Image, ImageDraw, ImageFont
    font = None
    for p in ('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', '/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc',
              '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc', '/System/Library/Fonts/PingFang.ttc'):
        if os.path.exists(p):
            font = ImageFont.truetype(p, 20)
            break
    names = ('改之前（線上）', '改之後') if font else ('BEFORE', 'AFTER')
    n, (w, h), lab = max(len(before), len(after)), (844, 390), 30
    im = Image.new('RGB', (w * 2 + 10, n * (h + lab)), (30, 30, 30))
    d = ImageDraw.Draw(im)
    for col, shots in enumerate((before, after)):
        for i, (name, p) in enumerate(shots):
            x, y = col * (w + 10), i * (h + lab)
            d.text((x + 6, y + 3), '%s %d%s' % (names[col], i + 1, ' ' + name if font else ''), fill=(255, 255, 255), font=font)
            im.paste(Image.open(p).convert('RGB').resize((w, h)), (x, y + lab))
    out = os.path.join(DIR, 'compare.png')
    im.save(out)
    return out


def same_pixels(a, b):
    from PIL import Image, ImageChops
    if len(a) != len(b):
        return False
    return all(ImageChops.difference(Image.open(x[1]).convert('RGB'), Image.open(y[1]).convert('RGB')).getbbox() is None for x, y in zip(a, b))


def cmd_new():
    os.makedirs(DIR, exist_ok=True)
    for f in os.listdir(DIR):
        os.remove(os.path.join(DIR, f))
    open(STEPS, 'w', encoding='utf-8').write(TEMPLATE)
    print('已建立 .proof/steps.py，寫好步驟後跑 python3 tools/proof.py run')


def cmd_run():
    if not os.path.exists(STEPS):
        die('還沒有步驟，先跑 python3 tools/proof.py new')
    prev = json.load(open(RESULT, encoding='utf-8')) if os.path.exists(RESULT) else {}
    if prev:
        os.remove(RESULT)
    git('config', 'core.hooksPath', 'tools/hooks')
    git('fetch', '-q', 'origin', 'main')
    files = changed()
    if not files:
        die('沒有改到遊戲檔案，不需要證據')
    st = load(STEPS, 'proof_steps')
    for k in ('ASK', 'UNDERSTAND'):
        if not str(getattr(st, k, '') or '').strip():
            die('steps.py 的 %s 沒填' % k)
    if st.LOOK not in (True, False):
        die('steps.py 的 LOOK 要填 True 或 False')
    if not isinstance(st.UNDONE, list):
        die('steps.py 的 UNDONE 沒填：還沒做完或沒測到的要列出來，真的沒有才寫 []')
    from playwright.sync_api import sync_playwright
    cg = load(os.path.join(ROOT, 'tools', 'check_game.py'), 'check_game')
    tmp = tempfile.mkdtemp(prefix='proof-')
    old = os.path.join(tmp, 'live')
    acts, sig = new_acts(files), digest(files)
    try:
        git('worktree', 'add', '-q', '--detach', old, 'origin/main')
        s1, b1 = serve(old)
        s2, b2 = serve(ROOT)
        with sync_playwright() as p:
            exe = cg.find_chrome()
            kw = dict(args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
            b = p.chromium.launch(executable_path=exe, **kw) if exe else p.chromium.launch(**kw)
            before = play(cg, st, b, b1, 'before', PHONE)
            after = play(cg, st, b, b2, 'after', PHONE)
            desk = play(cg, st, b, b2, 'desk', DESK)
            b.close()
        s1.shutdown()
        s2.shutdown()
    finally:
        git('worktree', 'remove', '--force', old, check=False)
        shutil.rmtree(tmp, ignore_errors=True)
    bad = []
    if before['ok']:
        bad.append('線上版跑同樣步驟，check() 就已經成立：代表問題沒有重現（或 check 量錯東西），不能說修好')
    for name, r in (('手機尺寸', after), ('桌機尺寸', desk)):
        if r['error']:
            bad.append('改完的版本（%s）跑到一半中斷：%s' % (name, r['error']))
        elif not r['ok']:
            bad.append('改完的版本（%s）check() 不成立：還沒修好' % name)
        if r['page_errors']:
            bad.append('改完的版本（%s）有程式錯誤：%s' % (name, r['page_errors'][:3]))
    if not after['shots']:
        bad.append('run() 沒有呼叫 shot()，沒有畫面可以看')
    missed = [a for a in acts if a not in after['acts']]
    if missed:
        bad.append('新按鈕沒有真的按過：%s' % '、'.join(missed))
    if st.LOOK and before['shots'] and after['shots'] and not before['error'] and same_pixels(before['shots'], after['shots']):
        bad.append('LOOK=True，但改前改後的畫面一模一樣：不是沒改到，就是沒拍到改的地方')
    pic = compare(before['shots'], after['shots'])
    if before['error']:
        print('⚠️ 線上版跑到一半中斷（%s）\n   如果不是因為「問題本身」或「功能還沒有」，就是步驟寫錯，要改步驟重跑。' % before['error'][:200])
    if bad:
        print('\n'.join('✗ ' + x for x in bad))
        print('對照圖：' + pic)
        die('證據不成立，不能上線')
    pid = patch_id()
    ok = prev.get('ok', '') if prev.get('patch') == pid else ''
    json.dump({'digest': sig, 'patch': pid, 'files': files, 'ask': st.ASK.strip(), 'understand': st.UNDERSTAND.strip(), 'look': st.LOOK, 'undone': st.UNDONE,
               'before_error': before['error'][:200], 'clicked': after['acts'], 'new_acts': acts, 'ok': ok, 'at': int(time.time())},
              open(RESULT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('✅ 線上版重現、改完後成立；點過的按鈕：%s' % ('、'.join(after['acts']) or '無'))
    print('對照圖：%s ← 自己先打開看，再給作者看' % pic)
    print('還沒做／沒測：%s' % ('；'.join(map(str, st.UNDONE)) or '無'))
    if st.LOOK and ok:
        print('自己改的內容沒變，沿用作者的同意：' + ok)
    elif st.LOOK:
        print('外觀有變：作者看過圖點頭後，跑 python3 tools/proof.py ok "他的原話"')


def problem():
    """回傳 (不能上線的原因或 None, 證據內容)"""
    files = changed()
    if not files:
        return None, None
    if os.environ.get('PROOF_SKIP', '').strip():
        return None, {'skip': os.environ['PROOF_SKIP'].strip()}
    if not os.path.exists(RESULT):
        return '改了遊戲檔案（%s）但沒有證據。先跑 python3 tools/proof.py new，寫步驟，再跑 run' % '、'.join(files[:4]), None
    r = json.load(open(RESULT, encoding='utf-8'))
    if r['digest'] != digest(files):
        return '跑完證據之後遊戲檔案又變了（自己又改，或同步到別人的改動），重跑 python3 tools/proof.py run', None
    if r['look'] and not r['ok']:
        return '外觀有變，作者還沒看過對照圖點頭。給他看 .proof/compare.png，他同意後跑 python3 tools/proof.py ok "他的原話"', None
    return None, r


def one(s):
    return ' '.join(str(s).split())[:160]


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'new':
        cmd_new()
    elif cmd == 'run':
        cmd_run()
    elif cmd == 'ok':
        said = ' '.join(sys.argv[2:]).strip()
        if not said or not os.path.exists(RESULT):
            die('用法：先 run 成功，再 python3 tools/proof.py ok "作者的原話"')
        r = json.load(open(RESULT, encoding='utf-8'))
        r['ok'] = said
        json.dump(r, open(RESULT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('已記下作者同意：' + said)
    elif cmd == 'gate':
        why, r = problem()
        if why:
            die('上線證據：' + why)
        print('✓ 上線證據：' + ('沒有改到遊戲檔案' if r is None else '作者說這次不用（%s）' % one(r['skip']) if 'skip' in r else '有效'))
    elif cmd == 'trailer':   # 給 ship.sh 寫進 commit
        why, r = problem()
        if why:
            die(why)
        if r and 'skip' in r:
            print('Proof: 作者說不用／' + one(r['skip']))
        elif r:
            print('Proof: 線上版重現、改完成立（手機＋桌機）；外觀%s；點過 %s' % ('作者已看圖同意' if r['look'] else '沒變', one(','.join(r['clicked']) or '無')))
            print('Undone: ' + (one('；'.join(map(str, r['undone']))) or '無'))
    elif cmd == 'last':      # 給 verify_live.sh：最近一次動到遊戲的 commit 有沒有證據
        for line in git('-c', 'core.quotepath=off', 'log', '-30', '--format=%H').split():
            if any(n and not NOT_GAME.match(n) for n in git('-c', 'core.quotepath=off', 'show', '--name-only', '--format=', line).splitlines()):
                body = git('log', '-1', '--format=%B', line)
                m = re.search(r'^Proof: (.+)$', body, re.M)
                if not m:
                    die('最近一次改遊戲的 commit %s 沒有上線證據（沒走 tools/ship.sh）。不能說完成。' % line[:7])
                print('✓ ' + m.group(0))
                return
    else:
        print(__doc__)
        sys.exit(2)


if __name__ == '__main__':
    main()
