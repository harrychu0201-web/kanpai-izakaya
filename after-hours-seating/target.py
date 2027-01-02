# 目標圖：同一間店，只改光、牆面、木頭顏色、人物受光。python3 target.py W SPP OUT
import sys,os
MODE=os.environ.get('MODE','')
HERE='/home/claude/game/after-hours-seating';W_,SPP_,OUT_=sys.argv[1:4]
src=open(HERE+'/scene.py').read();i=src.index('# ---------- 光 ----------');j=src.index("S.render.engine='CYCLES'")
head=src[:i];TAIL_=src[j:]
# 牆上短冊：只留吧台上方和高處一排，讓牆空下來
for k in ("strips((XL+.045,3.47,2.12)","strips((XL+.045,5.12,2.12)","strips((XR-.045,4.9,2.12)"):
    head=head.replace('\n'+k,'\n0 and '+k)
head=head.replace("WARM='#ffcc92'","WARM='#ffc58a'")
sys.argv=['scene.py','seat',W_,SPP_,OUT_];__file__=HERE+'/scene.py'
exec(compile(head,'h','exec'))
for o in C.objects: # 原本的燈先降到剩一點點，只當燈泡本身的亮
    if o.type=='LIGHT':o.data.energy*=.42
T=.72;DET=[0];import numpy as np,re
p=open(HERE+'/props.py').read();exec(compile(p[:p.index('# 光影打在房間外')],'p','exec'))
# 主桌上的菜
mug(.46,-.06,.9,-.4);yplate(.13,-.1,.05)
# 木頭壓深、降飽和
for m in bpy.data.materials:
    if not m.use_nodes:continue
    n=m.name.split('.')[0]
    if n.startswith(('w_','wood','table','dark','ceil','panel','bar')) or 'wood' in n:
        t=m.node_tree;b=next((x for x in t.nodes if x.type=='BSDF_PRINCIPLED'),None)
        if b and b.inputs['Base Color'].links:
            s=b.inputs['Base Color'].links[0].from_socket;h=t.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=.78;h.inputs['Value'].default_value=.72;t.links.new(s,h.inputs['Color']);t.links.new(h.outputs[0],b.inputs['Base Color'])
# 人：跟桌椅吃同一組光
def man(n,x,y,z,h,em=.1):
    a=math.atan2(p0[0]-x,-(p0[1]-y));quad((x,y,z+h/2),h*.8,h,img('/home/claude/w/tgt/'+n+'.png',em,.95,True),(0,0,a))
if not MODE:
    man('waiter',1.22,1.5,0,1.42,.13);man('chef',4.0,4.4,.48,1.42)
    for n,x,y,z in(('g0',-1.1,3.4,.4),('g1',-.47,3.42,.4),('g2',.16,3.4,.4),('g3',-1.1,5.7,.4),('g4',-.47,5.72,.4),('g5',2.72,4.39,.45)):man(n,x,y,z,1.15)
else:
    bpy.data.objects.remove(e)            # 對面的老伯先離席
if MODE=='life':
    # 熟客只在遠處、側著坐、不看鏡頭
    for n,x,y in(('s0',-.95,3.4),('s1',-.1,3.42),('s3',-1.0,5.7),('s4',-.3,5.72)):man(n,x,y,.4,1.12,0)
    man('g5',2.72,4.39,.45,1.12,0)
    import random;Q=random.Random(7)
    # 對面剛離席：喝剩的酒、吃完的竹籤、豆莢、揉過的濕巾、帳單
    mug(-.3,.34,.35,2.2)
    for k in range(5):
        a=Q.uniform(-.25,.25);x,y=-.1+Q.uniform(-.03,.03),.3+k*.012-.03;cyl((x-.08,y,T+.018+k*.002),(x+.08*math.cos(a),y+.08*math.sin(a),T+.02+k*.002),.0015,wood('pale','x'),8)
    lathe((-.1,.3,T),[(0,.004),(.06,.003),(.064,0),(.07,.005),(.09,.013),(.087,.015),(.066,.009),(0,.008)],CER[0],44,.006)
    for k in range(11):podm((-.56+Q.uniform(-.055,.055),.1+Q.uniform(-.045,.045),T+.012+.006*(k%3)),(Q.uniform(-.4,.4),Q.uniform(-.3,.3),Q.random()*6.28))
    lathe((-.56,.1,T),[(0,.004),(.06,.003),(.064,0),(.07,.005),(.086,.012),(.083,.014),(.064,.009),(0,.008)],CER[0],44,.006)
    blob((.36,-.3,T+.018),(.06,.036,.017),mat('towel','#e9e4d8',.9),.35,18,4)
    for x,y,rr in(): # 杯子留下的水漬
        lathe((x,y,T+.0008),[(rr-.003,0),(rr-.0015,.0006),(rr+.0015,.0006),(rr+.003,0)],mat('ring','#2a1408',.15),60)
    quad((-.72,-.12,T+.002),.1,.17,img(TEX+'sheet1.png'),(-math.pi/2,0,.35))
# 光：一桌一盞，亮的只有桌面和人，四周暗下來
def pool(x,y,z,e,w=1.15):light('SPOT',(x,y,z),e,'#ffc078',.05,spot=w)
pool(.0,.1,2.35,150,1.3);pool(-.5,2.9,2.3,120);pool(-.8,5.2,2.3,70);pool(3.1,4.6,2.3,110);pool(4.0,4.2,2.5,80)
light('AREA',(1.0,.1,1.9),9,'#ffcd98',.5,(1.1,0,0));light('AREA',(-.35,-.15,1.5),3.5,'#ffcd98',.4,(1.2,0,0))
light('POINT',(.2,.2,1.75),7,'#ffb878',.12);light('AREA',(1.85,YB-.45,2.28),9,'#ffc58a',2.2,(-.5,0,0))
light('AREA',(3.4,7.85,2.0),26,'#ffcf9a',1.6,(0,0,0))
light('AREA',(XL+.12,yc,zc),16,'#5f86d8',1.0,(0,math.pi/2*-1,0))
light('AREA',(1.3,-.6,2.2),5,'#ffd2a0',.8,(.6,0,.3))
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground');bg.inputs[0].default_value=lin('#1c2036');bg.inputs[1].default_value=.22
W,SPP,OUT=int(W_),int(SPP_),OUT_;arg=['seat',W_,SPP_,OUT_]
exec(compile(TAIL_,'r','exec'))
