# 手寫短冊圖集：毛筆字型 Yuji Boku（SIL OFL，npm @fontsource/yuji-boku），缺的字用 Noto Serif 補
# 用法：python3 strips.py <fontsource 解壓後的 files 資料夾>
import sys,glob,io,random,numpy as np
from fontTools.ttLib import TTFont
from PIL import Image,ImageDraw,ImageFont,ImageFilter
random.seed(3);np.random.seed(3)
SUB=[]
for f in glob.glob(sys.argv[1]+'/*.woff2'):
    t=TTFont(f);cm=set(t.getBestCmap());t.flavor=None;b=io.BytesIO();t.save(b);SUB.append((cm,b.getvalue()))
C={}
MISS=set()
def font(ch,s):
    if (ch,s) not in C:
        for cm,b in SUB:
            if ord(ch) in cm:C[ch,s]=ImageFont.truetype(io.BytesIO(b),s);break
        else:
            MISS.add(ch);C[ch,s]=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',s,index=3)
    return C[ch,s]
DISH='''毛豆:三〇〇 烤雞蔥串:一二〇 唐揚雞:四八〇 生啤酒:五〇〇 玉子燒:四二〇 炸豆腐:三八〇 關東煮:六〇〇 醃小黃瓜:二八〇 鮭魚茶泡飯:四五〇 月見雞肉丸:二二〇
鹽烤秋刀魚:六八〇 馬鈴薯沙拉:三五〇 炒麵:五八〇 燉內臟:四五〇 生魚片拼盤:九八〇 烤飯糰:二四〇 味噌湯:二〇〇 涼拌豆腐:二八〇 炸軟骨:三九〇 烤香菇:三三〇
酒蒸蛤蜊:五五〇 煎餃:四〇〇 明太子:四八〇 檸檬沙瓦:三八〇 梅子沙瓦:三八〇 清酒:四〇〇 熱酒:四二〇 燒酎:四〇〇 可樂餅:三〇〇 炸蝦:五八〇
烤花枝:六二〇 奶油玉米:三五〇 牛舌:七八〇 雞皮串:一二〇 豬五花串:一五〇 番茄:二八〇 泡菜:三〇〇 納豆:二〇〇 烤魚下巴:七二〇 竹輪:二五〇'''.split()
N=len(DISH);w,h=150,640;A=Image.new('RGB',(w*10,h*(N//10)))
for i,d in enumerate(DISH):
    n,p=d.split(':');k=random.uniform(0,1)**1.5
    bg=np.array((240,230,204))*(1-k)+np.array((214,186,136))*k
    if i%17==5:bg=np.array((238,205,96))
    y,x=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(x,w-x)/14,np.minimum(y,h-y)/18);sh=1-.13*np.exp(-e)
    no=np.asarray(Image.fromarray(np.uint8(np.random.uniform(0,255,(h//20,w//20)))).resize((w,h),3)).astype(float)/255-.5
    im=Image.fromarray(np.uint8(np.clip(bg*(sh+no*.07)[...,None],0,255)));D=ImageDraw.Draw(im)
    s=min(112,int(430/len(n)));y0=22+(430-s*len(n))*.25;ink=(30,24,24) if i%9 else (150,28,22)
    for c in n:
        D.text((w/2+random.uniform(-4,4),y0+s/2),c,font=font(c,int(s*1.0)),fill=ink,anchor='mm');y0+=s*1.0
    y0=490
    for c in p:D.text((w/2+random.uniform(-2,2),y0+20),c,font=font(c,42),fill=(152,30,24),anchor='mm');y0+=44
    A.paste(im,((i%10)*w,(i//10)*h))
A.save('tex/strips.png')
# 相框：書法、老照片風色塊、色紙
def frame(t,name,bg=(222,200,150)):
    im=Image.new('RGB',(300,380),bg);D=ImageDraw.Draw(im);D.rectangle((22,22,278,358),outline=(150,120,80),width=3);s=min(110,300//len(t))
    y=190-s*len(t)/2+s/2
    for c in t:D.text((150,y),c,font=font(c,s),fill=(34,26,22),anchor='mm');y+=s
    im.save(f'tex/{name}.png')
for i,t in enumerate(('乾杯','一期一會','大入','誠一心','福','千客萬來')):frame(t,f'frame{i}')
im=Image.new('RGB',(420,420),(238,230,210));D=ImageDraw.Draw(im)
import math
for i in range(60):
    a=i*math.pi/30;r=188;q=172 if i%5 else 158;D.line((210+q*math.sin(a),210-q*math.cos(a),210+r*math.sin(a),210-r*math.cos(a)),fill=(30,26,24),width=3 if i%5 else 8)
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',42)
for i in range(1,13):a=i*math.pi/6;D.text((210+126*math.sin(a),210-126*math.cos(a)),str(i),font=F,fill=(30,26,24),anchor='mm')
for a,l,q in((math.radians(5),95,12),(math.radians(60),150,8)):D.line((210,210,210+l*math.sin(a),210-l*math.cos(a)),fill=(24,20,20),width=q)
D.ellipse((198,198,222,222),fill=(24,20,20));im.save('tex/clock.png')
im=Image.new('RGB',(900,260),(96,52,26));D=ImageDraw.Draw(im);D.rectangle((14,14,886,246),outline=(196,150,70),width=6)
for i,c in enumerate('千客萬來'):D.text((130+i*213,128),c,font=font(c,170),fill=(232,190,96),anchor='mm')
im.save('tex/plaque.png');print('missing',MISS)
