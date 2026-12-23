"""真的 Android + Chrome 量「滑出系統列時遊戲有沒有動」。用法：fs.py <網站資料夾，內有 cur/ new/> <輸出資料夾>"""
import sys,os,subprocess,time,json,threading,http.server,socketserver,urllib.request,re
import cv2,numpy as np,websocket
SITE,OUT=sys.argv[1:3];PKG=sys.argv[3] if len(sys.argv)>3 else 'com.android.chrome';os.makedirs(OUT,exist_ok=True);LOG=open(OUT+'/log.txt','w')
def log(*a):
    s=' '.join(str(x) for x in a);print(s,flush=True);LOG.write(s+'\n');LOG.flush()
def adb(*a,b=False,t=90):
    r=subprocess.run(['adb',*a],capture_output=True,timeout=t);return r.stdout if b else (r.stdout+r.stderr).decode('utf8','replace').strip()
def sh(c,**k):return adb('shell',c,**k)
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=SITE,**k)
    def log_message(s,*a):pass
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
H.extensions_map['.webmanifest']='application/manifest+json'
threading.Thread(target=S(('127.0.0.1',8080),H).serve_forever,daemon=True).start()
def shot(n=None):
    im=cv2.imdecode(np.frombuffer(adb('exec-out','screencap','-p',b=True),np.uint8),1)
    if n:cv2.imwrite(f'{OUT}/{n}.png',im)
    return im
def ui():
    r=sh('uiautomator dump /sdcard/u.xml')
    if 'dumped' not in r:log('dump:',r[:120])
    return adb('exec-out','cat','/sdcard/u.xml')
def tapui(*pats,tries=8):
    for _ in range(tries):
        x=ui()
        for p in pats:
            for n in re.findall(r'<node [^>]*>',x):
                if re.search(r'(?:text|content-desc)="(?:%s)"'%p,n):
                    a=list(map(int,re.findall(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n)[0]))
                    sh(f'input tap {(a[0]+a[2])//2} {(a[1]+a[3])//2}');log('tap',p);time.sleep(2);return True
        time.sleep(1.5)
    log('NOT FOUND',pats);return False
def texts(tag):
    x=ui();log(tag,[t for t in dict.fromkeys(re.findall(r'(?:text|content-desc)="([^"]+)"',x))][:45])
def install(v):
    """新版 Chromium 的安裝選單"""
    w,h=map(int,re.findall(r'(\d+)x(\d+)',sh('wm size'))[-1])
    if not tapui('.*[Mm]ore options.*','.*Customize.*',tries=2):sh(f'input tap {int(w*.9)} {int(h*.917)}');time.sleep(2)
    texts('menu');shot(v+'-m1')
    for i in range(4):
        if tapui('Install and create shortcut','Install page as app.*','Install app.*','Add to [Hh]ome screen.*',tries=1):break
        if not tapui('Cast, save.*','Save and share.*','Save, share.*','Apps','More tools',tries=1):sh(f'input swipe {w//2} {int(h*.8)} {w//2} {int(h*.4)} 300');time.sleep(1)
        texts('menu%d'%i);shot(f'{v}-m2{i}')
    texts('dlg');shot(v+'-m3')
def tabs():
    adb('forward','tcp:9222','localabstract:chrome_devtools_remote')
    for _ in range(20):
        try:return json.load(urllib.request.urlopen('http://127.0.0.1:9222/json',timeout=5))
        except Exception:time.sleep(1.5)
    return []
def ev(js,key):
    for t in tabs():
        if t.get('type')=='page' and key in t.get('url',''):
            w=websocket.create_connection(t['webSocketDebuggerUrl'],timeout=30,suppress_origin=True)
            w.send(json.dumps({'id':1,'method':'Runtime.evaluate','params':{'expression':js,'returnByValue':True,'awaitPromise':True}}))
            while 1:
                m=json.loads(w.recv())
                if m.get('id')==1:w.close();return m['result'].get('result',{}).get('value',m['result'])
    return 'NO TAB '+key
M='''(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round).join()};const p=document.createElement('div');p.style.cssText='position:fixed;visibility:hidden;width:env(safe-area-inset-right);height:env(safe-area-inset-top)';document.body.appendChild(p);const r=JSON.stringify({in:innerWidth+'x'+innerHeight,envTR:p.offsetHeight+','+p.offsetWidth,fsEl:!!document.fullscreenElement,dm:['fullscreen','standalone','browser'].find(d=>matchMedia('(display-mode:'+d+')').matches),home:q('.home'),btn:q('.home [data-act=cont]'),box:q('#box')});p.remove();return r})()'''
SEED="localStorage.setItem('izakaya-lang','zh-Hant');localStorage.setItem('izakaya-cook-v1',JSON.stringify(%s));localStorage.setItem('izakaya-rec-v1',JSON.stringify(%s));1"
def seed():
    return SEED%(json.dumps({'day':5,'coins':900000,'debt':0,'loans':0,'dues':[],'dec':{},'up':{'seats':3,'grill':3,'fryer':2,'warmN':3},'stars':{}}),'{}')
def shift(a,b,n):
    """在畫面中間取三塊，量滑出系統列前後在螢幕上移動了幾像素。"""
    h,w=a.shape[:2];o=[]
    for cx,cy in((.35,.3),(.5,.55),(.3,.75)):
        x,y=int(w*cx),int(h*cy);d=int(h*.09);T=a[y-d:y+d,x-2*d:x+2*d];r=cv2.matchTemplate(b,T,cv2.TM_CCOEFF_NORMED);_,m,_,l=cv2.minMaxLoc(r)
        o.append((l[0]-(x-2*d),l[1]-(y-d),round(float(m),2)))
    log('SHIFT',n,o);return o
def measure(tag,key):
    sz=sh('wm size');w,h=sorted(map(int,re.findall(r'(\d+)x(\d+)',sz)[-1]),reverse=True)
    log('---',tag,sh("dumpsys window | grep -m1 mCurrentFocus"));log('before tap',ev(M,key));shot(tag+'-0-open')
    sh(f'input tap {w//2} {int(h*.5)}');time.sleep(7)
    log('after tap ',ev(M,key));a=shot(tag+'-1-rest')
    for nm,sw in(('top',f'{w//2} 2 {w//2} {h//3} 250'),('right',f'{w-2} {h//2} {int(w*.7)} {h//2} 250')):
        sh('input swipe '+sw);time.sleep(.5);b=shot(f'{tag}-2-{nm}-a');log(nm,'now  ',ev(M,key));c=shot(f'{tag}-2-{nm}-b')
        shift(a,b,f'{tag} {nm} +0.5s');shift(a,c,f'{tag} {nm} later');time.sleep(6);log(nm,'after',ev(M,key));d=shot(f'{tag}-3-{nm}-after');shift(a,d,f'{tag} {nm} recovered')
def measure2(tag,key):
    """作者影片裡的順序：還沒全螢幕就先滑一次 → 點一下進全螢幕 → 再滑；以及拉過通知欄之後再滑。"""
    w,h=sorted(map(int,re.findall(r'(\d+)x(\d+)',sh('wm size'))[-1]),reverse=True)
    top=f'input swipe {w//2} 2 {w//2} {h//3} 250'
    log('env',ev('JSON.stringify([navigator.userAgent,matchMedia("(pointer:coarse)").matches,TOUCH,IOS,FSPREF()])',key))
    for nm in('nofs','early','shade'):
        if nm=='nofs':
            if 'icon' not in tag:continue
            ev("localStorage.setItem('izakaya-fs','0');document.fullscreenElement&&document.exitFullscreen();setTimeout(()=>location.reload(),1500);1",key);time.sleep(16)
        elif nm=='early':
            if 'icon' in tag:ev("localStorage.removeItem('izakaya-fs');location.reload();1",key);time.sleep(14)
            ev('document.fullscreenElement&&document.exitFullscreen()',key);time.sleep(4);ev("(()=>{const e=document.documentElement,f=e.requestFullscreen;window.__fe=[];e.requestFullscreen=function(o){__fe.push('call '+JSON.stringify(o));const p=f.call(e,o);p.then(()=>__fe.push('ok'),x=>__fe.push(String(x)));return p}})()",key);sh(top);time.sleep(.8);sh(f'input tap {w//2} {h//2}');time.sleep(5)
            if '"fsEl":true' not in str(ev(M,key)):log('no fs',ev('JSON.stringify(__fe)',key),ev('document.querySelector(".modal")?document.querySelector(".modal").innerText.slice(0,80):0',key));sh(f'input tap {w//2} {int(h*.45)}');time.sleep(5);log('retry',ev('JSON.stringify(__fe)',key))
            time.sleep(3)
        else:
            sh('cmd statusbar expand-notifications');time.sleep(2);sh('cmd statusbar collapse');time.sleep(5)
        log(nm,'rest ',ev(M,key));a=shot(f'{tag}-{nm}-1');sh(top);time.sleep(.6);b=shot(f'{tag}-{nm}-2');log(nm,'bars ',ev(M,key));time.sleep(.5);c=shot(f'{tag}-{nm}-3')
        shift(a,b,f'{tag} {nm} +0.6s');shift(a,c,f'{tag} {nm} +1.5s');time.sleep(7);log(nm,'after',ev(M,key));shift(a,shot(f'{tag}-{nm}-4'),f'{tag} {nm} recovered')
def land(on):
    sh('settings put system accelerometer_rotation 0');sh('settings put system user_rotation %d'%(1 if on else 0));time.sleep(2)
def main():
    log('api',sh('getprop ro.build.version.release'),PKG,sh(f'dumpsys package {PKG} | grep -m1 versionName'))
    adb('root');time.sleep(4);adb('wait-for-device')
    sh('cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton');sh('settings put secure immersive_mode_confirmations confirmed')
    sh('settings put global hide_error_dialogs 1');sh(f'pm grant {PKG} android.permission.POST_NOTIFICATIONS');sh('cmd overlay enable com.android.internal.display.cutout.emulation.corner');time.sleep(6)
    adb('reverse','tcp:8080','tcp:8080')
    sh("echo 'chrome --disable-fre --no-default-browser-check --no-first-run --disable-notifications --disable-features=WebAppShortEdgesCutoutMode' > /data/local/tmp/chrome-command-line");sh(f'am set-debug-app --persistent {PKG}');sh(f'am force-stop {PKG}')
    for v in('cur','mid','new'):
        url=f'http://localhost:8080/{v}/index.html';key=f'/{v}/'
        land(0);log(sh(f'am start -W -p {PKG} -a android.intent.action.VIEW -d {url}')[-300:]);time.sleep(20)
        if not tabs():log(sh('logcat -d -b crash | tail -40'));log(sh(f'logcat -d | grep -iE "chromium|AndroidRuntime|linker|DEBUG" | tail -40'));shot('notabs');return
        time.sleep(1);shot(v+'-00-first')
        log('seed',ev(seed(),key));ev('location.reload()',key);time.sleep(12)
        land(1);time.sleep(4);0
        ev('document.exitFullscreen&&document.exitFullscreen()',key);land(0);time.sleep(2)
        open(f'{SITE}/{v}/inst.html','w').write('<!doctype html><meta name=viewport content="width=device-width"><link rel=manifest href=manifest.webmanifest><title>inst</title><h1>install page')
        sh(f'am force-stop {PKG}');sh(f'am start -p {PKG} -a android.intent.action.VIEW -d http://localhost:8080/{v}/inst.html');time.sleep(8);tapui('Wait','No thanks',tries=1)
        if 'chromium' in PKG:install(v)
        else:
            sh('input keyevent 82');time.sleep(2);shot(v+'-06-menu')
            A2H=('Add to Home screen','Add to home screen','Install app')
            if not tapui(*A2H,tries=2):
                sh('input swipe 700 1500 700 500 300');time.sleep(1);shot(v+'-06b-menu');tapui(*A2H,tries=2)
        shot(v+'-07-add');tapui('Install','Add','Create shortcut',tries=3);time.sleep(2);shot(v+'-08-add');'chromium' in PKG and texts('after');tapui('Install','Add','Add to home screen','Add automatically','ADD AUTOMATICALLY',tries=3);time.sleep(3);shot(v+'-09-add');tapui('Add automatically','Add to home screen','Add',tries=2);time.sleep(8)
        sh(f'am force-stop {PKG}');sh('input keyevent 3');time.sleep(3);shot(v+'-10-home')
        nm=v.upper()+'FS'
        if tapui(nm,tries=4) or (sh('input swipe 900 1200 100 1200 200') or tapui(nm,tries=4)):
            time.sleep(14);land(1);time.sleep(3);measure(v+'-icon',key);measure2(v+'-icon',key)
        sh(f'am force-stop {PKG}')
        ic=sh("pm list packages | grep webapk");log('webapk',ic)
        for p in re.findall(r'package:(\S+)',ic):adb('uninstall',p)
        land(0)
try:main()
except Exception as e:
    import traceback;log(traceback.format_exc());shot('crash')
