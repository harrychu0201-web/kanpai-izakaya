# 手機版用的重複貼圖：木紋（長 2m × 寬 0.5m）、灰泥、布、舊地磚。輸出資料夾為參數
import numpy as np,sys
from PIL import Image
out=sys.argv[1];rng=np.random.default_rng(5)
lin=lambda h:np.array([(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in(1,3,5))])
def srgb(a):a=np.clip(a,0,1);return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def noise(w,h,fx,fy,oct=5):
    """週期雜訊；fx、fy＝每張貼圖的週期數"""
    t=np.zeros((h,w));amp=1;KX,KY=np.meshgrid(np.fft.fftfreq(w)*w,np.fft.fftfreq(h)*h)
    for o in range(oct):
        g=np.exp(-((np.hypot(KX/(fx*2**o),KY/(fy*2**o))-1)**2)/.18);n=np.real(np.fft.ifft2(np.fft.fft2(rng.normal(size=(h,w)))*g));t+=amp*n/n.std();amp*=.5
    return t/t.std()
def ramp(x,cols):
    p=[c[0] for c in cols];v=np.array([lin(c[1]) for c in cols]);return np.stack([np.interp(x,p,v[:,i]) for i in range(3)],-1)
def save(a,n,q=82):Image.fromarray(np.uint8(srgb(a)*255+.5)).save(f'{out}/{n}.webp',quality=q,method=6)
# 木頭：年輪切面（一圈 8mm 左右，硬的晚材是細深線）＋細纖維；顏色跟 roomify.py 的 _PW 一樣
P={'table':('#9a6a42','#80522f','#4f2c17',60),'dark':('#3f281a','#2e1b10','#170b06',54),'log':('#6b4526','#4c2e18','#22110a',30),'bar':('#6f3a20','#572914','#31130a',58),'ceil':('#4a2e1a','#33200f','#130a05',46),'panel':('#765437','#5c3e26','#3a2314',44),'pale':('#c09a62','#a27a46','#6e4c28',36)}
def tuple_mix(a,b):return '#'+''.join('%02x'%round(int(a[i:i+2],16)*.5+int(b[i:i+2],16)*.5) for i in(1,3,5))
for k,c in P.items():
    w,h=2048,512;y=np.arange(h)[:,None]/h
    warp=.042*noise(w,h,1.1,2.2,2)+.006*noise(w,h,9,9,2);ring=np.mod(c[3]*(y+warp),1.)
    fib=noise(w,h,10,90,3);big=noise(w,h,2.5,3,3)
    v=np.clip(1+.17*fib+.16*big,.45,1.6)
    a=ramp(ring,[(0,c[0]),(.3,c[0]),(.78,c[1]),(.93,tuple_mix(c[1],c[2])),(1,c[0])])*v[...,None];g=a.mean(2,keepdims=True);save((g+(a-g)*.74)*{'table':.62,'panel':.84,'pale':.72,'bar':1.05,'dark':1.3,'ceil':1.35}.get(k,.95),'w_'+k,80)
n=noise(512,512,3,3,6);save(ramp(.5+.042*n,[(.35,'#857767'),(.68,'#b5a892')]),'plaster',80)
n=noise(256,256,22,22,3);g=np.indices((256,256)).sum(0)%4<2;save(ramp(.5+.07*n,[(.35,'#1d2c4c'),(.68,'#324a75')])*(.86+.28*g[...,None])*.62+.004,'cloth',80)
# 地磚 4×4 片＝1.2m
N=1024;im=np.zeros((N,N,3));s=N//4;C=[('#29241f','#4a4139'),('#2e2822','#51473d'),('#251f1b','#433a32')];n=noise(N,N,6,6,6)
for i in range(4):
    for j in range(4):
        c=C[rng.integers(3)];sl=(slice(i*s,i*s+s),slice(j*s,j*s+s));im[sl]=ramp(.5+.036*np.roll(n,(37*i,91*j),(0,1))[sl],[(.35,c[0]),(.68,c[1])])*rng.uniform(.62,1.2)
y,x=np.indices((N,N));d=np.minimum(np.minimum(x%s,s-1-x%s),np.minimum(y%s,s-1-y%s));k=np.clip((d-3.2+.5*n)/2.2,0,1)[...,None];save((im*k+lin('#14110f')*(1-k))*1.4,'floor',80)
