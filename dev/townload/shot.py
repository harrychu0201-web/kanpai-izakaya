import sys,json
sys.path.insert(0,'/home/claude/repo/tools')
import check_game as g
from playwright.sync_api import sync_playwright
hr=float(sys.argv[1]);tag=sys.argv[2];ks=sys.argv[3]
V=json.load(open('/tmp/w/tv.json'))
srv,base=g.start_server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=g.find_chrome(),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    c=g.Ctx(b,base,profile={'viewport':{'width':1600,'height':816}})
    c.ctx.route('**/home3d-*.js',lambda r:r.fulfill(path='/tmp/w/h3.js',content_type='text/javascript'))
    c.open();c.dismiss_modals();pg=c.page
    pg.evaluate("CL.user={email:ADMIN_EMAIL,uid:'h3-admin',name:'t',photo:''};if(!FB_CONFIG)window.FB_CONFIG=true;const r=loadRec();r.nick='我';saveRec(r);FR.data={fl:{},on:{}};FR.t=Date.now();coopPanel()")
    pg.wait_for_timeout(400);c.click('.modal [data-act=h3open]',wait=300);g.i3_wait(c,'x',limit=400000)
    pg.add_style_tag(content='.home3 *:not(canvas):not(:has(canvas)){visibility:hidden!important}')
    pg.evaluate("([h,v])=>{HOME3.hideMe(1);HOME3.setHour(h);window.__v=v;HOME3.env.setTier(2,1)}",[hr,V]);pg.wait_for_timeout(9000)
    n=pg.evaluate("__town(0,-4)");print(n,json.dumps(pg.evaluate("__info"),ensure_ascii=False)[:1500])
    pg.evaluate("__stage(0)");pg.wait_for_timeout(4000);print('fix',pg.evaluate("__fixp()"));pg.evaluate("__stage(0)");pg.wait_for_timeout(5000);pg.evaluate("window.__fz=1")
    for k in (range(n) if ks=='all' else map(int,ks.split(','))):
        pg.evaluate("k=>__stage(k)",k);pg.wait_for_timeout(3500);pg.screenshot(path=f'/tmp/w/{tag}{k:02d}.png',timeout=180000)
    print(c.errors[:3]);b.close()
srv.shutdown()
