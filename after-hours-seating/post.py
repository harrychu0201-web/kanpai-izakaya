# 燈光暈開、四角略暗、極細顆粒；平面圖加標示
import sys,numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageFont
i,o,mode=sys.argv[1:4]
im=Image.open(i).convert('RGB');a=np.asarray(im).astype(float)/255;h,w=a.shape[:2]
if mode=='photo':
    l=a.max(2,keepdims=True);b=Image.fromarray(np.uint8(a*np.clip((l-.72)/.28,0,1)*255))
    g=sum(np.asarray(b.filter(ImageFilter.GaussianBlur(w*s))).astype(float)/255*k for s,k in((.004,.35),(.014,.3),(.04,.25)))
    a=1-(1-a)*(1-np.clip(g,0,1)*.8)
    y,x=np.mgrid[0:h,0:w];d=((x/w-.5)**2+(y/h-.5)**2)[...,None];a*=1-.42*np.clip(d-.08,0,1)
    a+=np.random.default_rng(1).normal(0,.006,(h,w,1))
im=Image.fromarray(np.uint8(np.clip(a,0,1)*255))
if mode=='plan':
    d=ImageDraw.Draw(im);F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',24,index=3)
    for t,x,y in eval(sys.argv[4]):
        q=d.textbbox((0,0),t,font=F);W=q[2]+22;d.rounded_rectangle((x-W/2,y-20,x+W/2,y+20),9,fill=(24,16,12),outline=(214,160,92),width=2);d.text((x,y-1),t,font=F,fill=(255,236,205),anchor='mm')
im.save(o)
