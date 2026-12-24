# 重畫：python3 dev/xmas/garland.py 輸出.webp 260 0.76（需要 cairocffi、Pillow、numpy）
# 松枝彩帶：真的彩帶＝鐵絲主幹＋一撮撮扇形松枝往外岔，內層深、尖端淺黃綠，邊緣參差；燈串繞著走、球掛在下緣、吊點綁蝴蝶結
import cairocffi as C, math, random, sys
from PIL import Image, ImageFilter
import numpy as np
random.seed(7)
W,H=2532,int(sys.argv[2]) if len(sys.argv)>2 else 420
TH=float(sys.argv[3]) if len(sys.argv)>3 else 1.0
A=[(-40,4),(560,12),(1690,12),(2572,2)]; SAG=[86,46,34]
def path():
    P=[]
    for i,s in enumerate(SAG):
        (x0,y0),(x1,y1)=A[i],A[i+1];n=int((x1-x0)/13)
        for k in range(n):
            t=k/n;P.append((x0+(x1-x0)*t,y0+(y1-y0)*t+s*4*t*(1-t),i,t))
    return P
P=path()
def surf(): 
    s=C.ImageSurface(C.FORMAT_ARGB32,W,H);c=C.Context(s);c.set_line_cap(C.LINE_CAP_ROUND);c.set_line_join(C.LINE_JOIN_ROUND);return s,c
def hexc(h): return tuple(int(h[i:i+2],16)/255 for i in(1,3,5))
# 每一撮松枝：小枝＋兩側針葉
sp=[]
for k,(x,y,i,t) in enumerate(P):
    q=P[min(k+1,len(P)-1)];base=math.atan2(q[1]-y,q[0]-x) if q[2]==i else 0
    for layer in (0,1,2):
        for _ in range((2,2,1)[layer]):
            side=random.choice((-1,1));fwd=random.choice((-1,1,1))
            a=base+(0 if fwd>0 else math.pi)+side*fwd*random.uniform(*((.7,1.35),(.4,1.1),(.1,.7))[layer])
            L=random.uniform(*((34,54),(30,46),(24,38))[layer])*TH
            sp.append((layer,x+random.uniform(-7,7),y+random.uniform(-7,7)*TH,a,L,random.random()))
sp.sort(key=lambda s:(s[0],s[5]))
PAL=[('#1b3620','#243f22','#2d4a26'),('#2c4f27','#3a6130','#4c7337'),('#3f6a30','#587f3a','#86993f')]
def sprig(c,s,mode):
    layer,x,y,a,L,r=s;rr=random.Random(r)
    n=int(L/3.6);cx,sx=math.cos(a),math.sin(a);bend=rr.uniform(-.25,.25)
    for k in range(n+1):
        t=k/n;aa=a+bend*t;px,py=x+math.cos(aa)*L*t*.8,y+math.sin(aa)*L*t*.8
        for sd in((-1,1) if k<n else (0,)):
            na=aa+sd*rr.uniform(.45,.75)*(1-.35*t);l=(17-6*t)*TH*rr.uniform(.8,1.15)*(1 if sd else 1.1)
            ex,ey=px+math.cos(na)*l,py+math.sin(na)*l
            c.move_to(px,py);c.curve_to(px+math.cos(na)*l*.4,py+math.sin(na)*l*.4+.5,ex,ey,ex,ey)
            if mode: c.set_source_rgb(*hexc('#1c2112'));c.set_line_width(7.2)
            else:
                p=PAL[layer];col=p[0] if t<.3 else p[1] if (t<.7 or sd==1 and rr.random()<.4) else p[2]
                c.set_source_rgb(*hexc(col));c.set_line_width(3.3)
            c.stroke()
def outl(c,w=3.4,col='#3b170c'): c.set_source_rgb(*hexc(col));c.set_line_width(w);c.stroke()
def ball(c,x,y,r,cs):
    c.rectangle(x-r*.24,y-r*1.28,r*.48,r*.4);c.set_source_rgb(*hexc('#e0b04a'));c.fill_preserve();outl(c,2.6)
    c.arc(x,y,r,0,7);c.set_source_rgb(*hexc(cs[1]));c.fill()
    c.save();c.arc(x,y,r,0,7);c.clip();c.arc(x-r*.28,y-r*.3,r*.98,0,7);c.set_source_rgb(*hexc(cs[0]));c.fill()
    c.arc(x+r*.1,y+r*.2,r*.95,.5,1.9);c.set_source_rgba(1,.75,.45,.35);c.set_line_width(r*.14);c.stroke();c.restore()
    c.save();c.translate(x-r*.36,y-r*.42);c.rotate(-.7);c.scale(1,.55);c.arc(0,0,r*.27,0,7);c.restore();c.set_source_rgba(1,1,1,.9);c.fill()
    c.arc(x,y,r,0,7);outl(c)
def cone(c,x,y,s,a):
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
    for row in range(6,-1,-1):
        yy=row*6.2;w=[7,12,15,15.5,14,11,6][row];n=[2,3,4,4,4,3,1][row]
        for j in range(n):
            xx=(j-(n-1)/2)*(2*w/max(n,1.6));c.move_to(xx-5.6,yy-3);c.curve_to(xx-6,yy+6,xx+6,yy+6,xx+5.6,yy-3);c.close_path()
            c.set_source_rgb(*hexc('#8a5630' if (j+row)%2 else '#9c6638'));c.fill_preserve();outl(c,1.9)
            c.arc(xx,yy+2,2.4,.4,2.7);c.set_source_rgb(*hexc('#d9a86c'));c.set_line_width(1.5);c.stroke()
    c.restore()
def bow(c,x,y,s):
    c.save();c.translate(x,y);c.scale(s,s);R,D,Li=hexc('#cf2b26'),hexc('#971a1c'),hexc('#ec5a45')
    for m in(-1,1):   # 垂帶
        c.save();c.scale(m,1);c.move_to(2,4);c.curve_to(14,26,16,48,30,74);c.line_to(38,60);c.line_to(53,66);c.curve_to(40,42,32,18,12,0);c.close_path()
        c.set_source_rgb(*(D if m<0 else R));c.fill_preserve();outl(c,3.2)
        c.move_to(12,14);c.curve_to(22,30,26,44,36,58);c.set_source_rgb(*Li);c.set_line_width(2);c.stroke();c.restore()
    for m in(-1,1):   # 蝴蝶圈
        c.save();c.scale(m,1);c.move_to(4,-4);c.curve_to(22,-34,58,-36,62,-12);c.curve_to(65,12,40,22,4,6);c.close_path();c.set_source_rgb(*R);c.fill_preserve();outl(c,3.4)
        c.move_to(20,-6);c.curve_to(32,-19,49,-18,50,-6);c.curve_to(50,5,34,9,20,3);c.close_path();c.set_source_rgb(*D);c.fill()
        c.move_to(16,-19);c.curve_to(30,-31,50,-29,56,-17);c.set_source_rgb(*Li);c.set_line_width(3.4);c.stroke()
        c.move_to(8,-1);c.line_to(24,-5);c.move_to(8,3);c.line_to(22,6);c.set_source_rgb(*D);c.set_line_width(2.2);c.stroke();c.restore()
    c.move_to(-10,-9);c.curve_to(-4,-13,4,-13,10,-9);c.curve_to(13,-2,13,4,10,10);c.curve_to(4,13,-4,13,-10,10);c.curve_to(-13,4,-13,-2,-10,-9);c.close_path()
    c.set_source_rgb(*R);c.fill_preserve();outl(c,3.2);c.arc(-3,-4,3.6,0,7);c.set_source_rgb(*Li);c.fill();c.restore()
g,c=surf()
for m in(1,0):
    for s in sp: sprig(c,s,m) if m else None
for l in(0,1,2):
    if l:   # 每層之間加一圈暗邊，松枝才分得出前後
        for s in sp:
            if s[0]==l: 
                c.save();sprig_mode=1;c.restore()
    for s in sp:
        if s[0]==l: 
            if l==2: sprig(c,s,1)
            sprig(c,s,0)
def at(i,t):
    x0,y0=A[i];x1,y1=A[i+1];return x0+(x1-x0)*t,y0+(y1-y0)*t+SAG[i]*4*t*(1-t)
# 燈串：繞著彩帶上下走
lights=[]
for i,s in enumerate(SAG):
    n=int((A[i+1][0]-A[i][0])/68);prev=None
    for k in range(1,n):
        t=k/n;x,y=at(i,t);yy=y+math.sin(k*1.9+i)*17*TH;lights.append((x,yy,k))
RED,GOLD=('#e2392f','#9c1c1e'),('#f2c04c','#b57a22')
orn=[(0,.2,GOLD,14),(0,.36,RED,17),(0,.84,GOLD,14),(1,.1,GOLD,14),(1,.22,RED,16),(1,.4,GOLD,14),(1,.58,RED,16),(1,.76,GOLD,14),(1,.9,RED,15),(2,.17,GOLD,14),(2,.6,RED,16),(2,.8,GOLD,14)]
for i,t,cs,r in orn:
    x,y=at(i,t);ball(c,x,y+26*TH,r*TH**.5,cs)
for i,t,a in((0,.38,.35),(0,.64,-.3),(1,.33,.3),(1,.67,-.3),(2,.31,.3),(2,.73,-.35)):
    x,y=at(i,t);cone(c,x-5,y+6,.95*TH**.5,a)
for x,y,k in lights:
    c.save();c.translate(x,y);c.rotate(math.sin(k)*.6);c.scale(1,1.3);c.arc(0,0,5.6,0,7);c.restore();c.set_source_rgb(*hexc('#ffe9a0'));c.fill_preserve();outl(c,1.8,'#a8621c')
    c.arc(x-1,y-1,2.4,0,7);c.set_source_rgb(1,1,.95);c.fill()
for i in(1,2): bow(c,A[i][0],A[i][1]+22,1.12*TH**.5)
def pil(s):
    a=np.ndarray((H,W,4),np.uint8,s.get_data()).astype(np.float32);al=a[...,3:];rgb=np.where(al>0,a[...,:3]*255/np.maximum(al,1),0)[...,::-1]
    return Image.fromarray(np.dstack([rgb,al]).clip(0,255).astype(np.uint8))
gar=pil(g)
# 影子＋燈光暈
sh=Image.new('RGBA',(W,H),(25,9,3,0));m=gar.getchannel('A').filter(ImageFilter.GaussianBlur(9)).point(lambda v:int(v*.5));sh.putalpha(m)
base=Image.new('RGBA',(W,H));base.alpha_composite(sh,(0,0));base=base.transform((W,H),Image.AFFINE,(1,0,-4,0,1,-12));base.alpha_composite(gar)
gs,gc=surf()
for x,y,k in lights:
    rg=C.RadialGradient(x,y,2,x,y,32);rg.add_color_stop_rgba(0,1,.86,.45,.6);rg.add_color_stop_rgba(.35,1,.75,.3,.24);rg.add_color_stop_rgba(1,1,.65,.2,0);gc.set_source(rg);gc.arc(x,y,32,0,7);gc.fill()
base.alpha_composite(pil(gs))
base.resize((1920,round(H*1920/W)),Image.LANCZOS).save(sys.argv[1],quality=86,alpha_quality=92,method=6);print(base.size)
