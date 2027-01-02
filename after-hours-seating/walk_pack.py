# walk.npz → 手機載入的壓縮檔。用法：python3 walk_pack.py <烘光資料夾> <輸出資料夾>
import numpy as np,json,gzip,sys,os,glob,shutil
from PIL import Image
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True)
z=np.load(D+'/walk.npz');J=json.load(open(D+'/walk.json'));P,N,UV,C,B,G,E,I=[z[k] for k in('P','N','UV','C','B','G','E','I')]
# 圖片併成一張
S=2048;at=Image.new('RGB',(S,S),(60,44,32));big={**{'tagw%d'%q:(72,290) for q in range(6)},**{f'note{i}_{j}':(150,640) for i in range(6) for j in range(3)},'alley':(1000,500),'night':(700,470),'lan_sake':(420,210),'noren':(560,300),'poster':(360,520),'menu':(360,500),'clock':(300,300)}
it=[]
for p,i in J['img'].items():
    n=os.path.basename(p).split('.')[0];im=Image.open(p).convert('RGB');lim=big.get(n,(230,300));k=min(lim[0]/im.width,lim[1]/im.height,1);it.append((i,im.resize((max(4,round(im.width*k)),max(4,round(im.height*k))),1)))
it.sort(key=lambda a:-a[1].height);x=y=8;rh=0;rect={}
for i,im in it:
    if x+im.width+8>S:x=8;y+=rh+14;rh=0
    a=np.pad(np.asarray(im),((6,6),(6,6),(0,0)),'edge');at.paste(Image.fromarray(a),(x-6,y-6));rect[i]=(x,y,*im.size);x+=im.width+14;rh=max(rh,im.height)
assert y+rh<S,(y,rh)
H=int(np.ceil((y+rh+8)/256)*256);at.crop((0,0,S,H)).save(O+'/atlas.webp',quality=84,method=6)
st=Image.open(os.path.dirname(os.path.abspath(__file__))+'/tex/strips.png').convert('RGB');st.resize((1200,2048),1).save(O+'/strips.webp',quality=80,method=6)
for f in glob.glob(D+'/*.webp'):shutil.copy(f,O)
# 被其他東西貼住的點會烘成全黑，往外暈出髒污：改用相鄰亮點補上
k=J['keys'];L=E.mean(1);bad=L<.0035;ed=np.concatenate([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]);ed=np.concatenate([ed,ed[:,::-1]])
for _ in range(4):
    e=ed[bad[ed[:,0]]&~bad[ed[:,1]]];w=np.bincount(e[:,0],minlength=len(E));su=np.stack([np.bincount(e[:,0],E[e[:,1],j],len(E)) for j in range(3)],1);f=bad&(w>0);E[f]=su[f]/w[f,None]*.62;bad&=~f
# 餐點在房間外打光，調到跟主桌一樣亮
up=N[:,2]>.8;ta=up&(G==0)&(np.abs(P[:,2]-.72)<.06)&(np.abs(P[:,0]+.33)<1.0)&(np.abs(P[:,1])<.4);pr=up&(G>0);f=np.median(E[ta],0)/np.median(E[pr],0);print('prop light',f);E[G>0]*=f*1.08
# 食物拿走後會露出原本被壓住的地方，太黑的補亮
g=G>0;l=E[g].mean(1);mi=np.median(E[ta].mean(1))*.42;t=np.median(E[ta],0)/np.median(E[ta].mean(1));E[g]+=t*np.maximum(0,mi-l)[:,None]*.9
m=B==k['atlas'];i=np.floor(UV[m,0]/10+.05).astype(int);u=UV[m]-np.stack([i*10,0*i],1);R=np.array([rect[q] for q in range(len(rect))])[i]
nt=[q for p_,q in J['img'].items() if 'night' in p_][0];w=(i==nt)&(P[m,0]<J['room'][0]-.4);u[w,1]=.5+(u[w,1]-.5)*.72  # 窗外夜景不拉寬
# 窗外雨巷：壓暗；上下裁到牆的範圍，才不會從天花板縫看到
al=[q for p_,q in J['img'].items() if 'alley' in p_][0];w=i==al;ix_=np.where(m)[0][w];C[ix_,3:6]*=.3;z0,z1=P[ix_,2].min(),P[ix_,2].max();zn=.55+(P[ix_,2]-z0)/(z1-z0)*(2.66-.55);u[w,1]=(zn-z0)/(z1-z0);P[ix_,2]=zn
UV[m]=np.stack([(R[:,0]+u[:,0]*R[:,2])/S,1-(R[:,1]+(1-u[:,1])*R[:,3])/H],1)
lin=lambda h:np.array([(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in(1,3,5))])
bq=np.abs(C[:,3:6]-lin('#f09a14')*.28*.8).max(1)<2e-3;print('beer',bq.sum());C[bq,:3]*=np.array([.55,.34,.1]);C[bq,3:6]*=.8
fb=np.abs(C[:,:3]-lin('#6d93a6')).max(1)<2e-3;print('fan',fb.sum());C[fb,:3]*=np.array([.42,.36,.34])
E=E*np.array([.97,1,1.05])
# 暗處提亮：越暗補越多，亮處不動（作者 2027-01-03 說有些地方太黑）
rm=G==0;l=np.maximum(E.mean(1),1e-4);pv=.55;g_=np.where(l<pv,(l/pv)**(.52-1),1)*1.;g_=np.minimum(g_,6)
E[rm]=E[rm]*g_[rm,None]+np.array([.021,.018,.0155])*np.clip(1-l[rm]/.3,0,1)[:,None]
dr=np.abs(C[:,:3]-lin('#1a0f08')).max(1)<1.5e-3;print('door',dr.sum());C[dr,:3]=lin('#4a3424')
bb=np.abs(C[:,:3]-lin('#120906')).max(1)<1e-3;print('bback',bb.sum());C[bb,:3]=lin('#4a2c1c')
col=C[:,:3]*E+C[:,3:6];mx=col.max(1,keepdims=True);col=col*np.minimum(1,4/np.maximum(mx,1e-6));cb=np.round(np.sqrt(np.clip(col/4,0,1))*255).astype(np.uint8);gl=np.round(np.clip(C[:,6:7],0,1)*255).astype(np.uint8)
lo=P.min(0)-.01;sc=(P.max(0)+.01-lo).max();blob=[];off=0;bat=[]
def put(a,comp=True):
    global off
    b=a.tobytes();p=(-len(b))%4;blob.append(b+b'\0'*p);o=off;off+=len(b)+p;return o
def delta(a):  # 逐欄差分，壓得更小
    d=a.copy();d[1:]=a[1:]-a[:-1];return d.T.copy()
for gi,name,bi in [(g,n,b) for g in range(len(J['groups'])) for n,b in k.items()]:
    t=I[(B[I[:,0]]==bi)&(G[I[:,0]]==gi)].ravel()
    if not len(t):continue
    u_,fi,inv=np.unique(t,return_index=True,return_inverse=True);od=np.argsort(fi);rk=np.empty_like(od);rk[od]=np.arange(len(od));v=u_[od];ix=rk[inv.ravel()].astype(np.uint32)
    p=np.round((P[v]-lo)/sc*65535).astype(np.uint16);uv=UV[v];b0=np.floor(uv.min(0));us=max((uv-b0).max(),1e-6);uq=np.round((uv-b0)/us*65535).astype(np.uint16)
    n=np.round(N[v]*127).astype(np.int8);c=np.concatenate([cb[v],gl[v]],1)
    bat.append(dict(k=name,n=len(v),t=len(ix),p=put(delta(p)),u=put(delta(uq)),no=put(delta(n)),c=put(delta(c)),i=put(np.diff(ix,prepend=np.uint32(0)).astype(np.int32)),us=float(us),b0=[float(q)%1. for q in b0],**({'g':J['groups'][gi]} if gi else {})))
J2=dict(origin=J['origin'],stuff=J['stuff'],lo=lo.tolist(),sc=float(sc),batches=bat,seats=J['seats'],rects=J['rects'],bulbs=J['bulbs'],posts=J['posts'],room=J['room'],win=J['win'])
json.dump(J2,open(O+'/scene.json','w'),separators=(',',':'))
d=gzip.compress(b''.join(blob),9);open(O+'/scene.bin.gz','wb').write(d);print('bin',len(d)/1e6,'raw',off/1e6,'atlas H',H)
