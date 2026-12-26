import cv2,numpy as np,json,hashlib,glob,os,random
from PIL import Image
D='/home/claude/repo/img/';OW,OH=1440,734;N=18
def load(t,k):return cv2.resize(cv2.imread(f'{t}{k:02d}.png'),(OW,OH),interpolation=cv2.INTER_AREA)
def save(name,im,**kw):
    im.save('t.webp',method=6,**kw);h=hashlib.sha1(open('t.webp','rb').read()).hexdigest()[:8];n=f'isl-{name}-{h}.webp'
    for f in glob.glob(D+f'isl-{name}-*'):os.remove(f)
    os.replace('t.webp',D+n);print(n,os.path.getsize(D+n)//1024,'KB',im.size);return n
out={}
for tag,nm in(('t_','town'),('u_','townn')):
    S=[load(tag,k) for k in range(N)];cur=S[0].copy();P=[]
    for k in range(1,N):
        B=S[k];m=(cv2.absdiff(cur,B).max(2)>(13 if tag=='t_' else 15)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8));m=cv2.dilate(m,np.ones((5,5),np.uint8))
        # 太小的雜點不要
        c,l,st,ce=cv2.connectedComponentsWithStats(m)
        for j in range(1,c):
            if st[j][4]<70:m[l==j]=0
        # 相近的併成一塊，左到右排
        c,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((25,25),np.uint8)))
        # 離得近的小零件合成一組，一個階段最多 9 組
        G=[[j] for j in range(1,c)];bx=lambda g:(min(st[j][0] for j in g),min(st[j][1] for j in g),max(st[j][0]+st[j][2] for j in g),max(st[j][1]+st[j][3] for j in g));ar=lambda b:(b[2]-b[0])*(b[3]-b[1])
        while len(G)>9 or (k<=2 and len(G)>1):
            best=min(((ar(bx(G[a]+G[b]))-ar(bx(G[a]))-ar(bx(G[b])),a,b) for a in range(len(G)) for b in range(a+1,len(G))));G[best[1]]+=G.pop(best[2])
        lut=np.zeros(c,int)
        for gi,g in enumerate(G,1):
            for j in g:lut[j]=gi
        l=lut[l];c=len(G)+1;bs=[]
        for j in range(1,c):
            q=(l==j)&(m>0)
            if not q.any():continue
            ys,xs=np.where(q);bs.append((xs.min(),ys.min(),xs.max()+1,ys.max()+1,q))
        for x0,y0,x1,y1,q in sorted(bs,key=lambda b:b[0]):
            x0=max(0,x0-2);y0=max(0,y0-2);x1=min(OW,x1+2);y1=min(OH,y1+2);a=cv2.GaussianBlur(q[y0:y1,x0:x1].astype(np.float32),(0,0),.8)
            rgb=B[y0:y1,x0:x1,::-1];P.append((k,x0,y0,np.dstack([rgb,(a*255).astype(np.uint8)])))
            A=a[...,None];cur[y0:y1,x0:x1]=(cur[y0:y1,x0:x1]*(1-A)+B[y0:y1,x0:x1]*A).astype(np.uint8)
    err=cv2.absdiff(cur,S[-1]).mean()
    # 排進一張大圖
    AW=2048;order=sorted(range(len(P)),key=lambda i:-P[i][3].shape[0]);x=y=rowh=0;pos={}
    for i in order:
        h,w=P[i][3].shape[:2]
        if x+w>AW:x=0;y+=rowh+2;rowh=0
        pos[i]=(x,y);x+=w+2;rowh=max(rowh,h)
    AH=y+rowh;at=np.zeros((AH,AW,4),np.uint8)
    for i,(ax,ay) in pos.items():
        p=P[i][3];at[ay:ay+p.shape[0],ax:ax+p.shape[1]]=p
    print(nm,'pieces',len(P),'atlas',AW,AH,'err',round(float(err),2))
    b=save(nm+'0',Image.fromarray(S[0][:,:,::-1]),quality=66);a=save(nm+'p',Image.fromarray(at),quality=66,alpha_quality=60)
    out[nm]={'b':b,'a':a,'w':AW,'h':AH,'p':[[k,int(x0),int(y0),p.shape[1],p.shape[0],*pos[i]] for i,(k,x0,y0,p) in enumerate(P)]}
json.dump(out,open('town.json','w'),separators=(',',':'));print(os.path.getsize('town.json'))
