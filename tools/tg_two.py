#!/usr/bin/env python3
"""和朋友一起逛島：開幾個互不相干的瀏覽器，假的資料庫放在這支程式裡，實際走邀請 → 進島 → 直接互傳。
用法：python3 tools/tg_two.py [輸出資料夾] [db]   加 db＝假裝直接互傳連不上，走資料庫備援；加 n=4＝四個人
假的資料庫沒有檢查 Firebase 規則，真的雲端要兩個帳號實測。"""
import sys, os, time, json, importlib.util
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, 'tools')
def _load(p, n):
    s = importlib.util.spec_from_file_location(n, p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
OUT = next((a for a in sys.argv[1:] if '=' not in a and a != 'db'), '/tmp/tg'); DBONLY = 'db' in sys.argv; N = int(next((a[2:] for a in sys.argv if a.startswith('n=')), 2))
NAMES = ['小夜', '小美', '阿健', '小葵']; DB = {}; LOG = {'w': 0, 'pos': 0, 'bytes': 0}
def node(path, make=False):
    d = DB; ks = path.split('/')
    for k in ks[:-1]:
        if k not in d:
            if not make: return None, None
            d[k] = {}
        d = d[k]
    return d, ks[-1]
def db(op, path, val=None):
    if op == 'get':
        d, k = node(path); return json.dumps(d.get(k) if d else None)
    d, k = node(path, True); LOG['w'] += 1
    if op == 'del': d.pop(k, None)
    else:
        d[k] = json.loads(val)
        if '"m"' in val: LOG['pos'] += 1; LOG['bytes'] += len(val)
    return 'null'
MOCK = r"""([uid,name,no])=>{
 const g=p=>window.__db('get',p,'').then(JSON.parse),s=(p,v)=>window.__db('set',p,JSON.stringify(v)),d=p=>window.__db('del',p,''),T=()=>Date.now();
 const api={homeGet:async u=>g('home/'+u),homeMsgs:async()=>[],homeSet:async(u,v)=>s('home/'+u,v),homePut:async()=>1,
  coopMake:async(c,h,q,n)=>{await s('rooms/'+c,{host:h,guest:q,state:'lobby',t:T()});await s('coopInv/'+q+'/'+c,{from:h,name:String(n).slice(0,24),t:T()})},
  coopInvList:async u=>(await g('coopInv/'+u))||{},coopInvDel:async(u,c)=>d('coopInv/'+u+'/'+c),coopRoomGet:async c=>g('rooms/'+c),coopState:async(c,v)=>s('rooms/'+c+'/state',v),
  coopSend:async(c,u,t,n,x)=>s('rooms/'+c+'/ev/e'+T()+Math.random().toString(36).slice(2,6),{from:u,type:t,d:n,txt:x,t:T()}),coopEnd:async c=>d('rooms/'+c),
  coopRtcSet:async(c,u,o)=>s('rooms/'+c+'/rtc/'+u,{d:no?o.d.replace(/a=candidate[^\\]*\\r\\n/g,''):o.d,n:o.n,t:T()}),coopPresence:async(c,u)=>{await s('rooms/'+c+'/p/'+u,{on:true,t:T()});return()=>{}},
  coopPresenceOff:async(c,u)=>s('rooms/'+c+'/p/'+u,{on:false,t:T()}),tgPos:async(c,u,m)=>s('rooms/'+c+'/p/'+u,{on:true,t:T(),m}),
  coopWatch:(c,cb)=>{let dead=0,L={},ev={};const f=async()=>{if(dead)return;const r=await g('rooms/'+c);if(dead)return;const j=JSON.stringify(r&&[r.state,r.p]);if(j!==L.r){L.r=j;cb('room',r?{host:r.host,guest:r.guest,state:r.state,p:r.p||{}}:null)}
    if(r){const k=JSON.stringify(r.rtc);if(k!==L.k){L.k=k;cb('rtc',r.rtc||{})}for(const i in r.ev||{})if(!ev[i]){ev[i]=1;cb('ev',Object.assign({id:i},r.ev[i]))}}setTimeout(f,90)};f();return()=>{dead=1}},idle(){}};
 CL.api=new Proxy(api,{get:(o,k)=>k in o?o[k]:k==='then'?undefined:async()=>null});CL.user={email:ADMIN_EMAIL,uid,name,photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;
 const r=loadRec();r.nick=name;saveRec(r);
 const lk=['night','mei','night','mei'][+uid.slice(1)];const hd=homeLocal()||{at:1};hd.av=Object.assign(hd.av||{},{look:lk});if(+uid.slice(1))try{localStorage.setItem(HOME_KEY,JSON.stringify(hd))}catch(e){}
 window.__inv=setInterval(()=>api.coopInvList(uid).then(l=>coopInvGot(uid,l)),400);}"""
DBG = "JSON.stringify({role:TG.role,peers:[...TG.peers].map(([k,v])=>[k,v.buf.length]),links:[...TG.links.values()].map(L=>({u:L.uid,here:L.here,slow:L.slow,n:L.n,dc:L.dc&&L.dc.readyState,pc:L.pc&&[L.pc.connectionState,L.pc.signalingState],rd:!!L.rd,pm:L.pm})),k:HOME3&&HOME3.kind,home:!!document.querySelector('.home3')})"
def wait(pg, js, n=90, why=''):
    for _ in range(n * 4):
        if pg.evaluate(js): return
        pg.wait_for_timeout(250)
    raise AssertionError('等不到：' + (why or js))
ISLE = "!!(HOME3&&HOME3.kind==='island'&&HOME3.loaded!==false&&document.querySelector('.home3 .i3hud button'))"
def boot(b, base, cg, i, hour=16):
    c = cg.Ctx(b, base); c.ctx.add_init_script("Date.prototype.getHours=function(){return %d}" % hour); c.page.expose_function('__db', db)
    c.page.on('console', lambda m: print('  [%d] %s' % (i, m.text[:160])) if m.text.startswith('tg ') else None)
    c.open(); c.dismiss_modals(); c.page.evaluate(MOCK, ['u%d' % i, NAMES[i], DBONLY]); return c
def main():
    P = _load('tools/proof.py', 'proof'); cg = P.load('tools/check_game.py', 'cg'); srv, base = P.serve('.'); os.makedirs(OUT, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=cg.find_chrome(), args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'])
        cs = [boot(b, base, cg, i) for i in range(N)]; h = cs[0].page
        h.evaluate("homeOpen(null)"); wait(h, ISLE, 120, '島主的島'); DB.setdefault('home', {})['u0'] = {'v': h.evaluate("(()=>{const d=homeLocal()||Home3D.freshHome('小夜的小店');if(!d.home)d.home=Home3D.freshHomeInterior();return JSON.stringify(d)})()"), 'at': 1}
        if h.evaluate("!!document.querySelector('.avd [data-av=cancel]')"): h.click('.avd [data-av=cancel]')
        for i in range(1, N):
            h.evaluate("n=>{FR.data={fl:Object.fromEntries(n.map((_,i)=>['u'+(i+1),1])),lbs:Object.fromEntries(n.map((x,i)=>['u'+(i+1),{name:x}])),on:Object.fromEntries(n.map((x,i)=>['u'+(i+1),{t:x==='沒上線'?1:Date.now()}])),gifts:{},pend:[]};FR.t=Date.now()}", NAMES[1:N] + ['沒上線'])
            h.click('.home3 [data-i3=menu]'); h.wait_for_timeout(300); h.click('.home3 [data-i3=invite]'); h.wait_for_timeout(500)
            if i == 1: h.screenshot(path=OUT + '/ask.png')
            h.click('.tgask [data-act=tginvite][data-id=u%d]' % i); g = cs[i].page
            wait(g, "!!document.querySelector('#coopbanner [data-act=tgaccept]')", 30, '邀請通知')
            if i == 1: g.screenshot(path=OUT + '/invite.png')
            g.click('#coopbanner [data-act=tgaccept]'); wait(g, ISLE, 150, '客人進島')
            try: wait(h, "HOME3.tog.info().length===%d" % i, 60, '')
            except AssertionError: print('島主', h.evaluate(DBG), '\n客人', g.evaluate(DBG))
            wait(h, "HOME3.tog.info().length===%d" % i, 1, '島主看到第 %d 位朋友' % i); wait(g, "HOME3.tog.info().length===%d" % i, 40, '客人看到其他人')
        yield_(cs, b, OUT); 
        errs = [e for c in cs for e in c.errors]; print('程式錯誤', errs[:4]); b.close()
def yield_(cs, b, out):
    h, g = cs[0].page, cs[1].page; ok = lambda n, v, x='': (print(('✓ ' if v else '✗ ') + n, x), bad.append(n) if not v else None); bad = []
    print('連線方式', [h.evaluate("[...TG.links.values()].map(L=>tgLive(L)?'直接互傳':'資料庫')"), g.evaluate("[...TG.links.values()].map(L=>tgLive(L)?'直接互傳':'資料庫')")])
    me = lambda q: q.evaluate("(()=>{const p=HOME3.probe().me;return p})()"); see = lambda q, i: q.evaluate("i=>HOME3.tog.info().find(p=>p.id===i)", i)
    h.evaluate("HOME3.teleport(0,12.5)"); g.evaluate("HOME3.teleport(1.6,12.5)"); h.wait_for_timeout(2500)
    a, s = me(g), see(h, 'u1'); ok('島主看到客人站的位置', abs(a['x'] - s['x']) < .3 and abs(a['z'] - s['z']) < .3, [a, s])
    g.keyboard.down('d'); m = {'mv': False}
    for _ in range(40):
        m = see(h, 'u1')
        if m['mv']: break
        h.wait_for_timeout(60)
    h.screenshot(path=out + '/walk-h.png'); g.keyboard.up('d'); h.wait_for_timeout(2000); a2, s2 = me(g), see(h, 'u1')
    ok('走路跟著動', m['mv'] and abs(a2['x'] - a['x']) + abs(a2['z'] - a['z']) > .5 and abs(a2['x'] - s2['x']) < .3 and abs(a2['z'] - s2['z']) < .3 and not s2['mv'], [m, a2, s2])
    g.keyboard.press('Space'); hi = 0
    for _ in range(25): hi = max(hi, see(h, 'u1')['jy']); h.wait_for_timeout(60)
    ok('跳', hi > .2, hi)
    h.evaluate("HOME3.teleport(0,12.5)"); g.evaluate("HOME3.teleport(1.5,12.5)"); h.wait_for_timeout(1500)
    g.click('.tgbar [data-act=tgwave]'); wv = 0
    for _ in range(12): wv = max(wv, see(h, 'u1')['wv']); h.wait_for_timeout(60)
    ok('揮手', wv > .5, wv)
    i = g.evaluate("HOME3.seatIdx('sit')"); t = g.evaluate("i=>HOME3.seatInfo(i)", i); g.evaluate("t=>HOME3.teleport(t.ax,t.az)", t); wait(g, "document.querySelector('.home3 [data-i3=seat]').classList.contains('on')", 20, '坐下按鈕'); g.click('.home3 [data-i3=seat]')
    h.evaluate("t=>HOME3.teleport(t.ax+1,t.az+1.4)", t); h.wait_for_timeout(2500); s = see(h, 'u1'); ok('坐下', s['pose'] == 'sit' and abs(s['x'] - t['x']) < .2, s); h.screenshot(path=out + '/sit-h.png')
    h.evaluate("t=>HOME3.teleport(t.ax,t.az)", t); h.wait_for_timeout(1200); ok('同一張椅子不能再坐', not h.evaluate("(()=>{const p=HOME3.probe();return !!p.seat})()"))
    if N > 2: h.evaluate("HOME3.teleport(0,12.5)"); [cs[k].page.evaluate("k=>HOME3.teleport(k*1.4-2.2,13)", k) for k in range(1, N)]; h.wait_for_timeout(3000); [cs[k].page.screenshot(path=out + '/all-%d.png' % k) for k in range(N)]; ok('四個人都看得到彼此', all(len(c.page.evaluate("HOME3.tog.info()")) == N - 1 for c in cs))
    n0 = LOG['pos']; b0 = LOG['bytes']; h.wait_for_timeout(4000); ok('站著不動不寫資料庫', LOG['pos'] - n0 <= 1, LOG['pos'] - n0)
    g.click('.tgbar [data-act=tgleave]'); wait(h, "HOME3.tog.info().length===%d" % (N - 2), 30, '離開後消失'); ok('離開後消失', True); wait(g, ISLE, 120, '回自己的島'); ok('客人回到自己的島', g.evaluate("!TG.on"))
    print('資料庫寫入', LOG); print('❌ 沒過：' + '、'.join(bad) if bad else '✅ 全部通過'); 
    if bad: sys.exit(1)
if __name__ == '__main__': main()
