from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=False)
 p=b.new_page(locale='zh-TW',viewport={'width':844,'height':390},is_mobile=True,has_touch=True,service_workers='block',ignore_https_errors=False)
 base='https://harrychu0201-web.github.io/kanpai-izakaya/'
 p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) and r.request.method=='GET' else r.abort())
 p.route_web_socket('**/*',lambda ws:ws.close())
 p.on('pageerror',lambda e:print(str(e)[:100]))
 p.route(base+'index.html',lambda r:r.fulfill(path='index.html',content_type='text/html; charset=utf-8'))
 p.route(base+'img/home3d-*.js',lambda r:r.fulfill(path='img/home3d-d7825df8.js',content_type='text/javascript'))
 p.route(base+'img/nature-*.glb',lambda r:r.fulfill(path='img/nature-ac561786.glb',content_type='model/gltf-binary'))
 p.goto(base+'index.html',wait_until='domcontentloaded')
 p.wait_for_timeout(700)
 p.get_by_text('繁體中文',exact=True).first.click(timeout=15000)
 p.on('console',lambda m:print(m.text[:110]) if m.type=='error' else None)
 p.evaluate('loadHome3D()')
 p.evaluate("""()=>{modal('<div class="town home3"><canvas class="twcv"></canvas><div class="twtop"><b>我的島</b><span class="twhint"></span><button class="btn twlist">回首頁</button></div></div>');const tw=document.querySelector('.modal .town');tw.closest('.card').classList.add('towncard');tw.closest('.modal').classList.add('townm','h3m');const data=Home3D.freshHome('小店');data.av={};data.home=Home3D.freshHomeInterior();window.ctl=Home3D.island({cv:tw.querySelector('canvas'),root:tw,test:true,own:true,data,me:{name:'訪客',src:TOWN_ME},walk:town3dWalk(),css:Home3D.H3CSS,spawn:'',houseName:'訪客的家',cb:{save:()=>{},coins:()=>3000,today:frDay,visit:()=>{},enter:()=>{}}})}""")
 print(p.locator('.town').inner_text()[:350])
 p.evaluate("""async()=>{await ctl.ready;document.querySelector('[data-i3=time]').click();document.querySelector('[data-i3=time]').click()}""")

 print(p.evaluate("ctl.audit()"))
 print("請在預覽視窗操作，關閉視窗即可離開。")
 p.wait_for_event("close",timeout=0)
