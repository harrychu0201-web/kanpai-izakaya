# 用遊戲原有的手寫字貼圖，換成藍布掛旗、黑板、色紙
from PIL import Image,ImageFilter,ImageDraw,ImageChops
import numpy as np,random,sys
A='../after-hours-walk/art/';random.seed(4);np.random.seed(4)
def ink(f):
    a=np.asarray(Image.open(A+f).convert('RGB')).astype(float)
    m=np.clip((150-a[...,1])/90,0,1);return m
def comp(m,bg,fg,noise=8):
    h,w=m.shape;n=np.random.normal(0,noise,(h,w,1));n=np.asarray(Image.fromarray(np.uint8(np.clip(n[...,0]*4+128,0,255))).filter(ImageFilter.GaussianBlur(1.2))).astype(float)[...,None]-128
    return Image.fromarray(np.uint8(np.clip(np.array(bg)*(1-m[...,None])+np.array(fg)*m[...,None]+n*.35,0,255)))
for i in range(6):
    m=ink(f'strip{i}.webp');m[640:]=0
    m=m[40:680];comp(m,(26,40,78),(232,226,208)).save(f'tex/flag{i}.png')
    s=ink(f'strip{i}.webp')
    for j,(bg,fg) in enumerate([((244,238,222),(40,32,28)),((246,214,96),(120,30,20)),((190,214,150),(40,50,30))]):
        comp(s,bg,fg,5).save(f'tex/note{i}_{j}.png')
# 黑板：菜單的字改成粉筆
m=ink('menu.webp');h,w=m.shape;m=np.clip(m*np.random.uniform(.55,1,(h,w)),0,1)
top=m[70:440];b=np.zeros((560,1080));t=Image.fromarray(np.uint8(top*255))
k=t.resize((int(t.width*500/370),500));b[30:530,60:60+k.width]=np.asarray(k)[:,:1000]/255.
im=comp(np.clip(b,0,1),(30,38,34),(226,222,204),10);im.save('tex/board.png')
# 玻璃雨水
# A4 大小的手寫菜單紙
def rd(m):return Image.fromarray(np.uint8(m*255))
m=ink('menu.webp');h,w=m.shape
ti=m[80:480]
for j,(bg,fg) in enumerate([((246,242,230),(38,32,30)),((247,212,92),(130,28,20)),((186,212,150),(36,50,30)),((243,226,214),(150,30,28))]):
    c=np.zeros((620,470));x0=[270,60,170,40][j];cut=ti[:, x0:min(w,x0+[380,300,330,430][j])]
    t=rd(cut);k=min(410/t.width,560/t.height);t=t.resize((int(t.width*k),int(t.height*k)),3);c[40:40+t.height,(470-t.width)//2:(470-t.width)//2+t.width]=np.asarray(t)/255.
    im=comp(c,bg,fg,5);ImageDraw.Draw(im).rectangle((14,14,455,605),outline=fg,width=3);im.save(f'tex/sheet{j}.png')
