#!/usr/bin/env python3
"""大阪燒工坊版面與操作檢查（2026/12/14）：用橫向手機尺寸把每一步走一遍、每步截圖，
檢查靜止物件有沒有互相穿插、零件有沒有斷開、介面或畫面邊緣有沒有蓋掉／切掉東西，再用真實手指拖曳加料、淋醬、撒料。
用法：python3 tools/okf_check.py [截圖資料夾]　（改 dev/okonomi3d 後必跑，截圖要自己整張看過）"""
import os, sys, time, subprocess, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/okf-check'); OUT.mkdir(parents=True, exist_ok=True)
PORT = 8766
FAIL = []
DOUGH = """()=>{const F=__okf._dbg.F;for(let z=0;z<60;z++)for(let x=0;x<117;x++){const X=-2.32+x*4.64/116,Z=-1.28+z*2.36/59;F[x+z*117]=Math.hypot(X,Z)<0.85?0.09:0}__okf._dbg.show()}"""
UI = """()=>[...document.querySelectorAll('.hud .step,.gauges .g,.acts .act,.rcard,.lbl')].filter(e=>e.offsetParent!==null||e.classList.contains('rcard')).map(e=>{const r=e.getBoundingClientRect();return{n:e.classList.contains('lbl')?'lbl:'+e.textContent:e.className,r:[r.left,r.top,r.right,r.bottom]}}).filter(e=>e.r[2]>e.r[0])"""

def inter(a, b):
    return max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(0, min(a[3], b[3]) - max(a[1], b[1]))
def area(a):
    return max(1, (a[2] - a[0]) * (a[3] - a[1]))

def check(pg, step, need):
    """need：這一步玩家要用到的東西，必須整個在畫面內、沒被介面蓋住"""
    lay = pg.evaluate('__okf.layout()'); ui = pg.evaluate(UI)
    def bad(msg): FAIL.append(f'{step}: {msg}')
    if not lay.pop('brushJoined'): bad('刷子的柄和刷頭分開了')
    pan = lay.pop('teppan')
    for n, o in lay.items():
        if 'min' not in o or n.startswith('mix:') or n.startswith('spatula'): continue
        if all(o['min'][i] < pan['max'][i] - 0.005 and o['max'][i] > pan['min'][i] + 0.005 for i in range(3)) and not (n == 'lid' and step == 'lid-on'):
            bad(f'{n} 穿進鐵板')
    for n in need:
        if n not in lay: bad(f'{n} 沒出現'); continue
        r = lay[n]['scr']
        if r[0] < -4 or r[1] < -4 or r[2] > 848 or r[3] > 394: bad(f'{n} 被畫面切掉 {[round(v) for v in r]}')
        # 投影框比實際形狀大，縮一點再比
        dx, dy = (r[2] - r[0]) * 0.12, (r[3] - r[1]) * 0.12; core = [r[0] + dx, r[1] + dy, r[2] - dx, r[3] - dy]
        for e in ui:
            if e['n'].startswith('lbl:') and n.startswith('tool:'): pass
            if inter(core, e['r']) / area(core) > 0.12: bad(f'{n} 被 {e["n"]} 蓋住')
    labels = [e for e in ui if e['n'].startswith('lbl:')]
    for e in labels:
        if e['r'][0] < 0 or e['r'][1] < 0 or e['r'][2] > 845 or e['r'][3] > 391: bad(f'{e["n"]} 標籤跑出畫面')
    if step.endswith('cook'):
        for want in ('lbl:豬五花', 'lbl:鍋蓋'):
            if not any(e['n'] == want for e in labels): bad(f'少了 {want}')
    for i, a in enumerate(labels):
        for b in labels[i + 1:]:
            if inter(a['r'], b['r']) > 20: bad(f'標籤重疊 {a["n"]} / {b["n"]}')

def main():
    srv = subprocess.Popen([sys.executable, '-I', '-m', 'http.server', str(PORT), '-d', str(ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            pg = b.new_page(viewport={'width': 844, 'height': 390}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://localhost:{PORT}/dev/okonomi3d/okonomi.html?ts=4'); pg.wait_for_function('window.__okfOK', timeout=90000)
            def wait(ms=3000): pg.wait_for_timeout(ms)
            def snap(n): pg.screenshot(path=str(OUT / f'{n}.png')); print('截圖', n, flush=True)
            def pos(n): return pg.evaluate(f"__okf.pos('{n}')")
            def drag(a, b_, shot=None):
                pg.mouse.move(*a); pg.mouse.down(); wait(500)
                for i in range(1, 9): pg.mouse.move(a[0] + (b_[0] - a[0]) * i / 8, a[1] + (b_[1] - a[1]) * i / 8); wait(350)
                for dx in (-60, 60, -40, 40, 0): pg.mouse.move(b_[0] + dx, b_[1]); wait(400)
                if shot: snap(shot)
                pg.mouse.up(); wait(800)
            mixes = [f'mix:{k}' for k in ('cab', 'ten', 'gin', 'oni', 'ebi', 'ika', 'tako', 'corn', 'chz', 'mochi', 'kim', 'mnt')]
            pg.click('button[data-a=start]'); wait(); snap('1-batter'); check(pg, 'batter', ['flour', 'pitcher', 'basket', 'bowl'])
            finger = lambda: pg.evaluate("getComputedStyle(document.querySelector('.finger')).display")
            if finger() == 'none': FAIL.append('第一次玩沒有手指示範')
            pg.evaluate("__okf._dbg.go('mix')"); wait(); snap('2-mix'); check(pg, 'mix', ['bowl'] + mixes)
            drag(pos('mix:cab'), pos('bowl'), '2b-mix-drag')
            if pg.evaluate('__okf.G.mix.cab||0') != 1: FAIL.append('拖料進碗沒有加到')
            pg.mouse.click(*pos('mix:ebi')); wait(1500)
            if pg.evaluate('__okf.G.mix.ebi||0') != 1: FAIL.append('點料沒有加到')
            for k in ('ika', 'tako', 'corn', 'chz', 'mochi', 'kim', 'mnt'): pg.mouse.click(*pos('mix:' + k)); wait(900)
            wait(1500); snap('2c-mix-many'); check(pg, 'mix-many', ['bowl'] + mixes)
            pg.evaluate("__okf._dbg.go('pour')"); wait(); snap('3-pour'); check(pg, 'pour', ['bowl'])
            pg.evaluate(DOUGH); pg.evaluate("__okf._dbg.go('cook')"); wait(); snap('4-cook'); check(pg, 'cook', ['porkPlate', 'lid', 'dough'])
            pg.evaluate("__okf.flip('ok')"); wait(4000)
            pg.evaluate("__okf._dbg.go('sauce')"); wait(); snap('5-sauce'); check(pg, 'sauce', ['tool:sauce', 'tool:mayo', 'tool:hot', 'dough'])
            drag(pos('tool:sauce'), pos('dough'), '5b-sauce-drag')
            if pg.evaluate('__okf.G.sauceCov') <= 0: FAIL.append('從醬瓶拖過去沒有刷到醬')
            drag(pos('tool:mayo'), pos('dough'), '5c-mayo-drag')
            if pg.evaluate('__okf.G.mayoCov') <= 0: FAIL.append('從美乃滋拖過去沒有擠到')
            wait(); check(pg, 'sauce-after', ['tool:sauce', 'tool:mayo', 'tool:hot'])
            pg.evaluate("__okf._dbg.go('top')"); wait(); snap('6-top'); check(pg, 'top', ['tool:nori', 'tool:kat', 'tool:tgin', 'dough'])
            for k, v in (('nori', 'nori'), ('kat', 'kat'), ('tgin', 'tgin')):
                drag(pos(f'tool:{k}'), pos('dough'), f'6b-{k}-drag')
                if pg.evaluate(f'__okf.G.{v}') <= 0: FAIL.append(f'拖 {k} 過去沒有撒到')
            pg.evaluate("__okf._dbg.go('plate')"); wait(9000); snap('7-result'); check(pg, 'result', ['dish', 'dough'])
            pg.click('button[data-a=card]'); wait(1500); snap('7b-card'); pg.click('button[data-a=cardx]')
            pg.click('button[data-a=again]'); wait()
            if finger() != 'none': FAIL.append('做完一份之後手指示範還在')
            # 接客模式：點單 → 做 → 客人拿到的照片
            pg.click('.ctl button[data-a=pause]'); pg.click('button[data-a=totitle]'); wait(1500); pg.click('button[data-a=shop]'); wait(1500); snap('8-order')
            pg.click('button[data-a=scook]'); wait(1500); pg.evaluate(DOUGH); pg.evaluate("__okf._dbg.go('cook')"); wait(); snap('8b-shop-cook'); check(pg, 'shop-cook', ['porkPlate', 'lid', 'dough'])
            pg.evaluate("__okf.flip('ok')"); wait(4000); pg.evaluate("__okf._dbg.go('sauce')"); wait(); snap('8c-shop-sauce'); check(pg, 'shop-sauce', ['tool:sauce', 'tool:mayo', 'tool:hot', 'dough'])
            pg.evaluate("__okf._dbg.go('plate')"); wait(9000); snap('8d-served')
            for e in errs: FAIL.append('頁面錯誤 ' + e)
            b.close()
    finally:
        srv.kill()
    print('\n'.join(FAIL) if FAIL else '✅ 版面與拖曳檢查通過'); print('截圖在', OUT)
    sys.exit(1 if FAIL else 0)

main()
