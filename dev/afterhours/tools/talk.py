# 熟客聊天聲：從 Moodist（github.com/remvze/moodist）的 restaurant.mp3 挑人最少的兩段，壓低遠處人聲，接成可循環。
# 授權：Moodist README 註明音檔為 Pixabay Content License 或 CC0。用法：把 restaurant.mp3 放在目前資料夾再執行，產生 talk1.mp3、talk2.mp3
import subprocess,numpy as np
SR=32000
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(float)
def filt(a,lo,hi):
    F=np.fft.rfft(a,axis=0);f=np.fft.rfftfreq(len(a),1/SR);g=1/np.sqrt(1+(lo/np.maximum(f,1))**4)/np.sqrt(1+(f/hi)**4);return np.fft.irfft(F*(g[:,None] if a.ndim>1 else g),len(a),axis=0)
def env(x,ms=40):
    n=int(SR*ms/1000);c=np.cumsum(np.r_[np.zeros(n),x**2]);return np.sqrt(np.maximum((c[n:]-c[:-n])/n,0))
a=load('restaurant.mp3');rng=np.random.default_rng(1)
def clip(x,s,L):
    X=SR;y=x[int(s*SR):int((s+L)*SR)+X];y=filt(y,170,4600)
    e=env(filt(y,300,3000),60);e=np.maximum.accumulate(e[::-1])[::-1]*0+e;ref=np.percentile(e,88)
    k=int(.05*SR);g=np.clip((e/ref)**.9,.1,1);g=np.convolve(g,np.ones(k)/k,'same');y=y*g      # 壓低遠處整片人聲，只留近的幾個人
    w=np.linspace(0,1,X);n=int(L*SR);o=y[:n].copy();o[:X]=o[:X]*np.sqrt(w)+y[n:n+X]*np.sqrt(1-w);return o/np.sqrt((o**2).mean())
A=clip(a[:,1],144,19);B=clip((a[:,0]-a[:,1])/2,96,17)
for n,x in(('talk1',A),('talk2',B)):
    L=len(x);y=np.r_[x,x[:int(.4*SR)]]*.11;y=np.tanh(y*1.1)/1.1
    y.astype(np.float32).tofile('t.raw');subprocess.run(f'ffmpeg -v error -y -f f32le -ar {SR} -ac 1 -i t.raw -b:a 56k {n}.mp3',shell=True,check=True);print(n,L/SR,env(x).std()/env(x).mean())
