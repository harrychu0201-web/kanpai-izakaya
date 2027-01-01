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
P={'table':('#6b4325','#94623a','#b07f50'),'dark':('#1c0f08','#3a2012','#54301a'),'log':('#5b3b22','#85603c','#a5805a'),'bar':('#3a160a','#74331a','#964a26'),'ceil':('#4a2f1a','#70492a','#8d6239'),'panel':('#5f4830','#866a48','#a58a64'),'pale':('#7a5230','#b58850','#d3ab72')}
for k,c in P.items():
    w,h=1024,256;a=noise(w,h,1.6,4.5,4);b=noise(w,h,7,44,3);f={'dark':.5,'bar':.62,'table':.85,'ceil':.8}.get(k,1);x=.5+f*(.058*a+.045*b)
    y=np.arange(h)[:,None]/h*2*np.pi;x+=.018*np.sin(9*y+2.2*a*.5)
    save(ramp(x,[(.36,c[0]),(.52,c[1]),(.68,c[2])]),'w_'+k)
n=noise(512,512,3,3,6);save(ramp(.5+.042*n,[(.35,'#8d775a'),(.68,'#bfa883')]),'plaster',80)
n=noise(256,256,22,22,3);g=np.indices((256,256)).sum(0)%4<2;save(ramp(.5+.07*n,[(.35,'#1d2c4c'),(.68,'#324a75')])*(.86+.28*g[...,None]),'cloth',80)
# 地磚 4×4 片＝1.2m
N=1024;im=np.zeros((N,N,3));s=N//4;C=[('#29241f','#4a4139'),('#2e2822','#51473d'),('#251f1b','#433a32')];n=noise(N,N,6,6,6)
for i in range(4):
    for j in range(4):
        c=C[rng.integers(3)];sl=(slice(i*s,i*s+s),slice(j*s,j*s+s));im[sl]=ramp(.5+.036*np.roll(n,(37*i,91*j),(0,1))[sl],[(.35,c[0]),(.68,c[1])])*rng.uniform(.9,1.12)
y,x=np.indices((N,N));d=np.minimum(np.minimum(x%s,s-1-x%s),np.minimum(y%s,s-1-y%s));k=np.clip((d-3.2+.5*n)/2.2,0,1)[...,None];save(im*k+lin('#14110f')*(1-k),'floor',80)
