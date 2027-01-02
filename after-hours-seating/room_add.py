blk=M['wire']
# ---------- 燈：小燈泡、搪瓷傘，高低不齊，電線從樑上垂下 ----------
def hangbulb(x,y,z,e,shade=0,sw=0):
    top=(x+sw,y,ZC-.02);tube([top,(x+sw*.5+.004,y+.006,(z+ZC)/2),(x,y,z+.13)],.0032,blk)
    cyl((x,y,z+.07),(x,y,z+.135),.0165,mat('sock','#17110d',.5),16)
    b=bpy.data.materials.get('bulbm') or emit('bulbm','#ffc683',20)
    lathe((x,y,z),[(0,-.002),(.014,.001),(.026,.012),(.031,.03),(.026,.05),(.016,.066),(.014,.078)],b,24)
    if shade:
        sm=mat('ename',(shade if isinstance(shade,str) else '#2c3a34'),.25,Coat_Weight=.5)
        lathe((x,y,z+.02),[(.02,.1),(.05,.095),(.085,.07),(.135,.02),(.15,.012),(.152,.008)],sm,48);lathe((x,y,z+.018),[(.152,.008),(.134,.018),(.083,.066),(.02,.094)],mat('enin','#e9e0cb',.35),48)
        light('POINT',(x,y,z-.03),e*.55,'#ffbd80',.05);light('SPOT',(x,y,z-.005),e*3.2,'#ffc48c',.03,spot=2.35)
    else:light('POINT',(x,y,z-.045),e*2.4,'#ffc48c',.03)
hangbulb(.12,.12,1.93,15,1,.03)
hangbulb(-.62,2.85,1.98,11,1,-.05);hangbulb(-.35,5.05,1.9,12,1,.04)
for x,y,z in((3.02,3.45,2.02),(3.05,4.4,1.95),(3.0,5.5,2.05),(3.04,6.4,1.98),(4.98,3.7,2.0),(4.96,5.2,2.03)):hangbulb(x,y,z,3.2,0,Q.uniform(-.06,.06))
hangbulb(1.05,6.72,1.97,4,0,.04);hangbulb(1.72,6.7,2.04,4,0,-.03)
hangbulb(6.8,2.0,1.95,8*1.9,1);hangbulb(6.8,3.75,2.0,9*1.9,1);hangbulb(6.8,5.45,1.95,8*1.9,1);hangbulb(6.75,-1.35,2.0,10*1.9,1);hangbulb(3.3,-.75,2.0,10*1.9,1)
# 廚房裡是白的日光燈：跟客席的黃光分開
for x,y in((4.0,4.0),(4.0,5.9)):
    box((x,y,2.5),(.14,1.25,.05),mat('fxt','#c9c7bd',.5),.01)
    cyl((x,y-.58,2.455),(x,y+.58,2.455),.015,emit('tube','#eaf2e4',9),14);light('AREA',(x,y,2.43),30,'#f2f2df',.5)
light('AREA',(3.5,7.5,2.25),9,'#eaf2ee',1.3,(.5,0,0))
# 酒架上藏一支小燈、提燈、裡間
light('AREA',(1.3,YB-.42,2.25),3.5,'#ffc385',1.7,(-.45,0,0));light('POINT',(.0,6.72,1.5),3.5,'#ff6a30',.1);light('POINT',(XS,3.1,1.66),2.2,'#ffc07a',.06)
light('POINT',(.36,.2,T+.17),1.1,'#ff6a20',.05)
# 很弱的整體底光
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground');bg.inputs[0].default_value=lin('#20242c');bg.inputs[1].default_value=.45
light('AREA',(.6,-1.9,2.3),9,'#ffbf85',1.4,(.6,0,0))
# ---------- 窗外：下雨的小巷，對面的店 ----------
X0=XL-3.2
box((X0,7,1.6),(.1,16,5),mat('owall','#1a1b22',.8),0)
for oy in(7.0,1.9):
    box((X0+.06,oy,1.35),(.02,1.7,1.5),emit('shoji','#f09448',.75),0)
    for k in range(8):box((X0+.08,oy-.85+k*.243,1.35),(.03,.03,1.5),mat('odk','#0a0706',.7),0)
    for z in(.62,1.05,1.48,1.9,2.1):box((X0+.08,oy,z),(.03,1.7,.03),M['odk'],0)
    box((X0+.35,oy,2.3),(.8,2.3,.05),M['odk'],0,(0,.25,0))
    for k in range(3):quad((X0+.2,oy-.45+k*.45,2.0),.42,.42,mat('onor','#23365e',.9),(0,0,math.pi/2),curl=.05)
    box((X0+.25,oy+2.1,1.0),(.45,.85,1.85),mat('vm','#8f9aa3',.4),.02);box((X0+.49,oy+2.1,1.3),(.02,.72,1.05),emit('vml','#cfe4f2',.9),0)
    for z in(1.0,1.3,1.6):
        for k in range(7):box((X0+.505,oy+1.82+k*.093,z),(.01,.05,.14),mat('vc%d'%(k%4),('#a33126','#27518a','#c9b23a','#3d6b43')[k%4],.5),0)
    box((X0+.5,oy+1.3,2.2),(.13,.4,.75),emit('osign','#c42e1a',.45),.02)
    light('POINT',(X0+1.2,oy+.9,3.0),90,'#9fbdec',.15)
cyl((X0+1.3,8.3,0),(X0+1.3,8.3,4),.05,M['odk'],10)
box((X0+1.6,7,-.3),(3,16,.02),mat('wet','#14181e',.1),0)
quad((XL+.0,yc,zc-.2),ww,hh*.55,mat('fog','#9fb0c4',.9,Alpha=.13),(0,0,math.pi/2))
light('AREA',(XL+.1,yc,zc),6,'#7fa0d8',.9,(0,-math.pi/2,0))
# ---------- 牆：零散的紙，新舊大小不一 ----------
def paper(c,rot,t,w,h,tilt=0,curl=.02,tone=1.,tape=0):
    e=bpy.data.objects.new('pp',None);C.objects.link(e);bf=set(C.objects)
    key=f'pp{t}{tone}'
    if key not in M:
        m,tt,pp=base(key);im=tt.nodes.new('ShaderNodeTexImage');im.image=bpy.data.images.load(t,check_existing=True);im.extension='EXTEND';hs=tt.nodes.new('ShaderNodeMix');hs.data_type='RGBA';hs.blend_type='MULTIPLY';hs.inputs[0].default_value=1
        tt.links.new(im.outputs[0],hs.inputs[6]);hs.inputs[7].default_value=lin('#d2b583') if tone<1 else lin('#f0e4cc');tt.links.new(hs.outputs[2],pp.inputs['Base Color']);pp.inputs['Roughness'].default_value=.9;M[key]=m
    quad((0,0,0),w,h,M[key],(0,tilt,0),curl=curl)
    if tape:
        for s in(-1,1):box((s*w*.38,-.002,h*.48),(.05,.001,.018),mat('tape','#b79a55',.35),0,(0,Q.uniform(-.5,.5),0))
    for o in set(C.objects)-bf:o.parent=e
    e.location=c;e.rotation_euler=(0,0,rot)
LWL=XL+.012;yy=3.5
notes=lambda:TEX+'note%d_%d.png'%(Q.randrange(6),Q.choice((0,0,0,0,1,2)))
# 左牆：後段幾張短冊，掉了幾張；窗邊一張海報
_ns=iter([0,3,1,4,2,5,3,0,4,1,5,2]);notes=lambda:TEX+'note%d_%d.png'%(next(_ns),Q.choice((0,0,0,0,1,2)))
for y in(3.62,3.74,3.87,4.12,4.24,4.62):paper((LWL,y,1.84+Q.uniform(-.015,.015)),Y90,notes(),.095,.5,Q.gauss(0,.025),Q.uniform(.008,.05),Q.choice((.5,1,.5)))
for y in(5.3,5.42,5.7,5.83,5.95,6.3):paper((LWL,y,1.84+Q.uniform(-.015,.015)),Y90,notes(),.095,.5,Q.gauss(0,.025),Q.uniform(.008,.04),Q.choice((.5,1,.5)))
paper((LWL,5.55,1.38),Y90,TEX+'sheet0.png',.21,.29,.05,.03,.5,1)
# 吧台上方：木牌菜單，掛在鐵釘上，有幾塊翻過去（賣完）
tag=wood('pale','z')
def tags(p0_,p1_,n,z,rot,flip=(3,8)):
    for k in range(n):
        if Q.random()<.1:continue
        t=(k+.5)/n;x=p0_[0]+(p1_[0]-p0_[0])*t;y=p0_[1]+(p1_[1]-p0_[1])*t;a=Q.gauss(0,.03)
        e=bpy.data.objects.new('tg',None);C.objects.link(e);bf=set(C.objects)
        box((0,0,0),(.075,.012,.3),tag,.003)
        if k%11 not in flip:quad((0,-.0075,0),.066,.27,TAG[Q.randrange(6)])
        for o in set(C.objects)-bf:o.parent=e
        e.location=(x,y,z+Q.uniform(-.004,.004));e.rotation_euler=(0,a,rot)
TAG=[]
for k in range(6):
    m,tt,pp=base('tag%d'%k);im=tt.nodes.new('ShaderNodeTexImage');im.image=bpy.data.images.load(TEX+'tag%d.png'%k);tt.links.new(im.outputs[1],pp.inputs['Alpha']);pp.inputs['Base Color'].default_value=lin('#120a06');pp.inputs['Roughness'].default_value=.6;TAG.append(m)
hb=-.02
tags((3.10,6.75),(3.10,3.35),24,2.33,-Y90);tags((3.35,2.97),(4.65,2.97),10,2.33,0);tags((4.9,3.3),(4.9,6.9),24,2.33,Y90)
# 後牆高處：匾額一塊、幾張黃掉的紙
paper((1.05,YB-.24,2.5),0,ART+'menu.webp',.62,.28,.01,.012,.5,1);paper((1.72,YB-.24,2.49),0,TEX+'sheet1.png',.2,.27,-.04,.03,1,1)
# ---------- 冷氣、壁扇、管線、月曆、外套 ----------
def ac(x,y,z,rot):
    e=bpy.data.objects.new('ac',None);C.objects.link(e);bf=set(C.objects);b=mat('acb','#cfc3a4',.42)
    box((0,-.1,0),(.82,.2,.28),b,.03,seg=4);box((0,-.2,-.085),(.76,.02,.012),blk,.002);box((0,-.196,-.115),(.76,.03,.03),mat('acv','#a99d80',.5),.006,(.5,0,0))
    for q in range(9):box((0,-.2,.09-q*.013),(.72,.006,.004),M['acv'],0)
    box((.3,-.203,-.05),(.06,.003,.012),emit('led','#58d06a',1.2),0)
    for o in set(C.objects)-bf:o.parent=e
    e.location=(x,y,z);e.rotation_euler=(0,0,rot)
ac(XL+.02,4.2,2.42,Y90)
tube([(XL+.1,4.64,2.34),(XL+.1,4.78,2.33),(XL+.07,4.86,2.2),(XL+.06,4.87,1.6),(XL+.06,4.87,1.02)],.022,mat('hose','#b9ab8a',.6))
def fan(x,y,z,rot,tilt=.35):
    e=bpy.data.objects.new('fn',None);C.objects.link(e);bf=set(C.objects);g=mat('fang','#9c9a92',.35,Metallic=.6);bl=mat('fanb','#6d93a6',.25,Alpha=.8)
    box((0,-.02,-.05),(.11,.05,.2),mat('fanw','#d6cfbb',.5),.02);cyl((0,-.05,0),(0,-.19,0),.045,M['fanw'],24)
    for r in(.05,.09,.125,.155,.18):tube([(r*math.cos(k*math.pi/8),-.27+.05*(r/.18)**2,r*math.sin(k*math.pi/8)) for k in range(16)],.0016,g,True)
    for k in range(40):a=k*math.pi/20;tube([(.03*math.cos(a),-.272,.03*math.sin(a)),(.1*math.cos(a),-.258,.1*math.sin(a)),(.18*math.cos(a),-.22,.18*math.sin(a)),(.16*math.cos(a),-.17,.16*math.sin(a)),(.05*math.cos(a),-.155,.05*math.sin(a))],.001,g)
    for k in range(3):
        a=k*2*math.pi/3+.4;vs=[(.02*math.cos(a),-.2,.02*math.sin(a))]+[(.155*math.cos(a+q*.17),-.215+q*.007,.155*math.sin(a+q*.17)) for q in range(6)];me=bpy.data.meshes.new('bl');me.from_pydata(vs,[],[(0,q,q+1) for q in range(1,6)]);obj(me,bl)
    cyl((0,-.18,0),(0,-.275,0),.028,M['fanw'],20);tube([(.03,-.03,-.15),(.035,-.03,-.4),(.02,-.03,-.62)],.0035,M['fanw'])
    for o in set(C.objects)-bf:o.parent=e
    e.location=(x,y,z);e.rotation_euler=(tilt,0,rot)
fan(XS-.02,1.03,1.77,-.42,.2)
# 天花板下露在外面的管子和電線
pv=mat('pipe','#7d756a',.3,Metallic=.7)
cyl((XL+.05,1.62,ZC-.2),(3.0,1.62,ZC-.2),.021,pv,18)
for x in(-.9,.5,1.7):cyl((x-.02,1.62,ZC-.2),(x+.02,1.62,ZC-.2),.029,mat('clamp','#4b453d',.4,Metallic=.7),18);box((x,1.68,ZC-.2),(.02,.1,.012),M['clamp'],0)
tube([(-1.5,3.38,2.5),(-.9,3.37,2.45),(-.62,3.38,2.47),(.2,3.37,2.43),(1.1,3.38,2.48),(1.8,3.38,2.46)],.005,blk);tube([(.12,.12,ZC-.03),(.3,.8,ZC-.06),(.6,1.68,ZC-.17)],.0035,blk)
# 掛勾上的外套、毛巾（後牆柱子）
def cloth(c,w,h,m,rot,folds=5,bulge=.07):
    vs=[];fs=[];nx_,nz=36,24
    for j in range(nz+1):
        v=j/nz
        for k in range(nx_+1):
            u=k/nx_*2-1;ww_=w*(.18+.82*min(1,v*3.2)**.6)*(1+.06*math.sin(v*5));d=bulge*(1-u*u)*(.5+.5*v)+.016*math.cos(u*folds*3.1+v*1.3)*(.25+v);vs.append((u*ww_/2,-d,-v*h-.02*math.cos(u*6)*v))
    for j in range(nz):
        for k in range(nx_):q=j*(nx_+1)+k;fs.append((q,q+1,q+nx_+2,q+nx_+1))
    me=bpy.data.meshes.new('cl');me.from_pydata(vs,[],fs);o=obj(me,m,c,(0,0,rot),True);so=o.modifiers.new('s','SOLIDIFY');so.thickness=.006;return o
# ---------- 桌上：有人吃到一半 ----------
def bbottle(x,y,z=T,rot=0,lev=.5):
    """大瓶啤酒：直身、圓肩、長頸、瓶蓋已開"""
    g=mat('amber','#3a1704',.05,Transmission_Weight=.55,Coat_Weight=.6)
    lathe((x,y,z),[(0,.003),(.03,0),(.037,.006),(.0375,.16),(.035,.182),(.022,.212),(.0145,.235),(.0135,.28),(.0155,.283),(.0155,.292),(.012,.293)],g,40)
    wrap((x,y,z+.045),.0379,.085,img(ART+'lab1.webp'),rot,32,.62);wrap((x,y,z+.222),.0188,.03,mat('neckl','#b79a4a',.4),rot,24,1,lambda v:.0192-.0042*v)
def glassb(x,y,lev=.5,z=T):
    lathe((x,y,z),[(0,.004),(.024,.004),(.027,0),(.0335,.1),(.0325,.1),(.0255,.008)],M['thin'],40)
    h=.008+.088*lev;r=.0255+.007*lev
    if lev>.05:lathe((x,y,z),[(0,.007),(.0245,.008),(r,h),(0,h)],M['beer'],36);lathe((x,y,z+h),[(r,0),(r,.006),(r-.006,.004),(0,.0025)],M['foam'],36,.02)
mug(.43,-.12,.72,-.5);bbottle(.1,.37,rot=.5);glassb(.02,.31,.5)
bbottle(-.2,2.95,rot=.2);glassb(-.05,2.8,.3);bbottle(-.75,5.1);glassb(-.6,5.0,.6)
def crumple(x,y,s=1,z=T):
    from mathutils import noise
    m=mottled('towel','#d9d4c6','#f1ede2',120,.95,.6,.002);vs=[];fs=[];n=46
    for j in range(n+1):
        for k in range(n+1):
            u,v=k/n-.5,j/n-.5;q=Vector((u*2.3,v*2.3,3.1+x));h=abs(noise.noise(q))*.06+abs(noise.noise(q*2.2))*.008;f=max(0,1-(2*max(abs(u),abs(v)))**3)
            vs.append(((u*.17+noise.noise(q*1.3)*.03)*s,(v*.12+noise.noise(q*1.3+Vector((9,0,0)))*.03)*s,(.002+h*f)*s))
    for j in range(n):
        for k in range(n):q=j*(n+1)+k;fs.append((q,q+1,q+n+2,q+n+1))
    me=bpy.data.meshes.new('cr');me.from_pydata(vs,[],fs);obj(me,m,(x,y,z),(0,0,.5+x*9),True)
crumple(-.1,2.62)
# 吃完的竹籤丟在小盤
lathe((-.29,.17,T),[(0,.004),(.06,.003),(.064,0),(.07,.005),(.09,.013),(.087,.015),(.066,.009),(0,.008)],CER[1],44,.006)
for k in range(6):
    a=Q.uniform(-.5,.4);x,y=-.29+Q.uniform(-.02,.02),.17+Q.uniform(-.02,.02);cyl((x-.08*math.cos(a),y-.08*math.sin(a),T+.016+k*.002),(x+.09*math.cos(a),y+.09*math.sin(a),T+.02+k*.002),.0015,wood('pale','x'),8)
for k in range(9):podm((-.6+Q.uniform(-.05,.05),-.2+Q.uniform(-.04,.04),T+.014+.005*(k%3)),(Q.uniform(-.4,.4),Q.uniform(-.3,.3),Q.random()*6.28))

# 披在椅背上的外套
ct=mottled('coat','#39424a','#5a6670',70,.95,.5,.002)
0 and cloth((-.30,.72,.875),.46,.5,ct,.22,4,.035)
# 高處木牌和天花板的淡光
light('AREA',(2.2,4.6,1.5),9,'#ffcf9f',1.2,(0,math.pi*.72,0));light('AREA',(-.4,1.2,1.0),5,'#ffc793',1.4,(math.pi,0,0))

# 地磚：有踩舊的、有補過的、走道中間磨亮
for m in bpy.data.materials:
    if m.name.startswith('tile'):
        tt=m.node_tree;N=tt.nodes;L=tt.links;pp=N['Principled BSDF'];s=pp.inputs['Base Color'].links[0].from_socket
        oi=N.new('ShaderNodeObjectInfo');gp=N.new('ShaderNodeNewGeometry');nz=N.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.1;nz.inputs['Detail'].default_value=6;L.new(gp.outputs['Position'],nz.inputs['Vector'])
        a=N.new('ShaderNodeMapRange');a.inputs[3].default_value=.55;a.inputs[4].default_value=1.25;L.new(oi.outputs['Random'],a.inputs[0]);b=N.new('ShaderNodeMapRange');b.inputs[1].default_value=.35;b.inputs[2].default_value=.65;b.inputs[3].default_value=.5;b.inputs[4].default_value=1.15;L.new(nz.outputs[0],b.inputs[0])
        c=N.new('ShaderNodeMath');c.operation='MULTIPLY';L.new(a.outputs[0],c.inputs[0]);L.new(b.outputs[0],c.inputs[1]);h=N.new('ShaderNodeHueSaturation');L.new(c.outputs[0],h.inputs['Value']);L.new(s,h.inputs['Color']);grime(tt,h.outputs[0],pp,.12,.25)
        d=N.new('ShaderNodeMapRange');d.inputs[1].default_value=.35;d.inputs[2].default_value=.65;d.inputs[3].default_value=.62;d.inputs[4].default_value=.28;L.new(nz.outputs[0],d.inputs[0]);L.new(d.outputs[0],pp.inputs['Roughness'])
# 補光：BR=0 原本；角落、走道、右邊桌區都看得清楚
BR=float(os.environ.get('BR','0'))
if BR:
    bg.inputs[0].default_value=lin('#3a3430');bg.inputs[1].default_value=.45+.5*BR
    for x,y,e,s in((.3,.9,26,1.8),(-.3,4.2,26,2.0),(1.9,2.6,20,1.6),(1.3,6.0,20,1.6),(6.2,1.2,34,2.4),(6.2,4.6,34,2.4),(3.6,.6,24,2.0)):light('AREA',(x,y,ZC-.2),e*BR,'#ffd9b0',s)
    for x,y in((.6,2.6),(5.9,2.8)):light('AREA',(x,y,.9),7*BR,'#ffd2a4',2.2,(math.pi,0,0))
