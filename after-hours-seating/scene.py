# 打烊後的店內：一般桌椅版效果圖（Blender 5 / Cycles）
# 構造：桌＝8cm 厚板＋圓木腳＋橫撐；長椅＝厚板＋藍布坐墊；牆＝直徑 20cm 圓木橫疊；
#       竹簾＝不等寬竹片＋直向編線＋上緣布邊；吧台＝檯面、立板、腳踏桿、後方酒架。單位公尺。
import bpy,math,random,sys,os
from mathutils import Vector,Matrix
import bmesh
arg=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
VIEW=arg[0];W=int(arg[1]);SPP=int(arg[2]);OUT=arg[3]
HERE=os.path.dirname(os.path.abspath(__file__));ART=HERE+'/../after-hours-walk/art/';TEX=HERE+'/tex/'
R=random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;C=S.collection
# ---------- 材質 ----------
def lin(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
M={}
def base(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;return m,m.node_tree,m.node_tree.nodes['Principled BSDF']
def mat(n,col,rough=.6,**k):
    if n in M:return M[n]
    m,t,p=base(n);p.inputs['Base Color'].default_value=lin(col);p.inputs['Roughness'].default_value=rough
    for a,b in k.items():p.inputs[a.replace('_',' ')].default_value=b
    M[n]=m;return m
def ramp(t,cols):
    r=t.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(cols):e.new(.5)
    for q,(p,c) in zip(e,cols):q.position=p;q.color=lin(c)
    return r
def wood(kind,axis):
    n=f'w_{kind}_{axis}'
    if n in M:return M[n]
    P={'table':('#6b4325','#94623a','#b07f50',.38),'dark':('#1c0f08','#3a2012','#54301a',.5),'log':('#5b3b22','#85603c','#a5805a',.62),
       'floor':('#23150d','#432a19','#5d3d25',.42),'bar':('#3a160a','#74331a','#964a26',.28),'ceil':('#4a2f1a','#70492a','#8d6239',.5),'panel':('#5f4830','#866a48','#a58a64',.45),'pale':('#7a5230','#b58850','#d3ab72',.55)}[kind]
    m,t,p=base(n);N=t.nodes;L=t.links
    tc=N.new('ShaderNodeTexCoord');oi=N.new('ShaderNodeObjectInfo');mp=N.new('ShaderNodeMapping')
    cm=N.new('ShaderNodeCombineXYZ');mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=37
    L.new(oi.outputs['Random'],mu.inputs[0])
    for i in range(3):L.new(mu.outputs[0],cm.inputs[i])
    L.new(tc.outputs['Object'],mp.inputs['Vector']);L.new(cm.outputs[0],mp.inputs['Location'])
    s=[1,1,1];s['xyz'.index(axis)]=.09;mp.inputs['Scale'].default_value=s
    a=N.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=9;a.inputs['Detail'].default_value=5;a.inputs['Distortion'].default_value=1.1
    b=N.new('ShaderNodeTexNoise');b.inputs['Scale'].default_value=95;b.inputs['Detail'].default_value=4
    for q in(a,b):L.new(mp.outputs[0],q.inputs['Vector'])
    mx=N.new('ShaderNodeMath');mx.operation='MULTIPLY_ADD';mx.inputs[1].default_value=.42
    L.new(b.outputs[0],mx.inputs[0]);
    m2=N.new('ShaderNodeMath');m2.operation='MULTIPLY';m2.inputs[1].default_value=.62;L.new(a.outputs[0],m2.inputs[0]);L.new(m2.outputs[0],mx.inputs[2])
    r=ramp(t,[(.36,P[0]),(.52,P[1]),(.68,P[2])]);L.new(mx.outputs[0],r.inputs[0])
    hs=N.new('ShaderNodeHueSaturation');v=N.new('ShaderNodeMapRange');v.inputs[3].default_value=.72;v.inputs[4].default_value=1.2
    L.new(oi.outputs['Random'],v.inputs[0]);L.new(v.outputs[0],hs.inputs['Value']);L.new(r.outputs[0],hs.inputs['Color']);L.new(hs.outputs[0],p.inputs['Base Color'])
    ro=N.new('ShaderNodeMapRange');ro.inputs[3].default_value=P[3]-.1;ro.inputs[4].default_value=P[3]+.22;L.new(b.outputs[0],ro.inputs[0]);L.new(ro.outputs[0],p.inputs['Roughness'])
    bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.25;bu.inputs['Distance'].default_value=.004;L.new(mx.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],p.inputs['Normal'])
    M[n]=m;return m
def mottled(n,c1,c2,scale,rough,bump=.2,dist=.004):
    if n in M:return M[n]
    m,t,p=base(n);N=t.nodes;L=t.links;tc=N.new('ShaderNodeTexCoord');a=N.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=scale;a.inputs['Detail'].default_value=8
    L.new(tc.outputs['Object'],a.inputs['Vector']);r=ramp(t,[(.35,c1),(.68,c2)]);L.new(a.outputs[0],r.inputs[0]);L.new(r.outputs[0],p.inputs['Base Color'])
    bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=bump;bu.inputs['Distance'].default_value=dist;L.new(a.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],p.inputs['Normal'])
    p.inputs['Roughness'].default_value=rough;M[n]=m;return m
def emit(n,col,st):
    if n in M:return M[n]
    m,t,p=base(n);p.inputs['Base Color'].default_value=lin(col);p.inputs['Emission Color'].default_value=lin(col);p.inputs['Emission Strength'].default_value=st;M[n]=m;return m
def img(path,em=0,rough=.85,alpha=False,emcol=None):
    n=f'i_{path}_{em}'
    if n in M:return M[n]
    m,t,p=base(n);i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(path);i.extension='EXTEND'
    t.links.new(i.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=rough
    if em:t.links.new(i.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=em
    if alpha:t.links.new(i.outputs[1],p.inputs['Alpha'])
    M[n]=m;return m
def glass(n,col='#ffffff',rough=.02,ior=1.45):
    if n in M:return M[n]
    m,t,p=base(n);p.inputs['Base Color'].default_value=lin(col);p.inputs['Transmission Weight'].default_value=1;p.inputs['Roughness'].default_value=rough;p.inputs['IOR'].default_value=ior;M[n]=m;return m
# ---------- 造型 ----------
def obj(me,m,loc=(0,0,0),rot=(0,0,0),smooth=False):
    o=bpy.data.objects.new(me.name,me);C.objects.link(o);o.location=loc;o.rotation_euler=rot
    if m:me.materials.append(m)
    if smooth:
        for f in me.polygons:f.use_smooth=True
    return o
def box(c,s,m,bev=.006,rot=(0,0,0),seg=2):
    me=bpy.data.meshes.new('box');b=bmesh.new();bmesh.ops.create_cube(b,size=1)
    for v in b.verts:v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    if bev:bmesh.ops.bevel(b,geom=b.edges[:],offset=min(bev,min(s)*.45),segments=seg,affect='EDGES',profile=.5)
    b.to_mesh(me);b.free();return obj(me,m,c,rot)
def lathe(c,prof,m,n=40,wob=0,rot=(0,0,0)):
    vs=[];fs=[]
    for r,z in prof:
        for i in range(n):
            a=2*math.pi*i/n;k=1+wob*(math.sin(a*2+z*31)+.6*math.sin(a*3+1+z*17));vs.append((r*k*math.cos(a),r*k*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(n):fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=bpy.data.meshes.new('lathe');me.from_pydata(vs,[],fs);me.validate();o=obj(me,m,c,rot,True);return o
def cyl(a,b,r,m,n=16,wob=0,r2=None):
    a=Vector(a);b=Vector(b);d=b-a;h=d.length;k=9 if wob else 1;r2=r if r2 is None else r2
    pr=[(0,0)]+[((r+(r2-r)*i/k)*(1+wob*R.uniform(-1,1)),h*i/k) for i in range(k+1)]+[(0,h)]
    o=lathe((0,0,0),pr,m,n,wob*.6);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.location=a
    mod=o.modifiers.new('e','EDGE_SPLIT');mod.split_angle=1;return o
def tube(pts,r,m,cyclic=False):
    cu=bpy.data.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=4;s=cu.splines.new('NURBS');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    s.use_endpoint_u=not cyclic;s.use_cyclic_u=cyclic;s.order_u=3
    o=bpy.data.objects.new('t',cu);C.objects.link(o);cu.materials.append(m);return o
def quad(c,w,h,m,rot=(0,0,0),curl=0,nx=10):
    """直立平面，法線朝 -y；rot 後置"""
    vs=[];fs=[];uv=[]
    for j in range(nx+1):
        for i in range(nx+1):
            u=i/nx;v=j/nx;vs.append(((u-.5)*w,-curl*((1-v)**2)*(.6+.8*u),(v-.5)*h));uv.append((u,v))
    for j in range(nx):
        for i in range(nx):a=j*(nx+1)+i;fs.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('q');me.from_pydata(vs,[],fs);l=me.uv_layers.new()
    for f in me.polygons:
        for li in f.loop_indices:l.data[li].uv=uv[me.loops[li].vertex_index]
    return obj(me,m,c,rot,True)
def blob(c,s,m,amp=.15,freq=3,sub=3,rot=(0,0,0)):
    from mathutils import noise
    me=bpy.data.meshes.new('b');b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1);o=Vector((R.random()*50,R.random()*50,3))
    for v in b.verts:
        k=1+amp*noise.noise(v.co*freq*.5+o)*2;v.co=Vector((v.co.x*s[0]*k,v.co.y*s[1]*k,v.co.z*s[2]*k))
    b.to_mesh(me);b.free();return obj(me,m,c,rot,True)
def light(kind,c,e,col,size=.1,rot=(0,0,0),spot=None):
    l=bpy.data.lights.new('l',kind);l.energy=e;l.color=lin(col)[:3]
    if kind=='AREA':l.size=size
    else:l.shadow_soft_size=size
    if spot:l.spot_size=spot;l.spot_blend=.9
    o=bpy.data.objects.new('l',l);C.objects.link(o);o.location=c;o.rotation_euler=rot;o.visible_camera=False;return o
WARM='#ffcc92';AMB='#ffbd7c'
# ---------- 房間 ----------
XL,XR,YF,YB,ZC=-1.62,7.4,-2.7,8.6,2.74
y=YF
i=0
x=XL-.1
while x<XR:   # 地板：30cm 舊地磚
    y=YF
    while y<YB:
        box((x+.15,y+.15,-.015+R.uniform(-.0012,.0012)),(.296,.296,.03),mottled('tile%d'%R.randrange(4),*R.choice([('#29241f','#4a4139'),('#2e2822','#51473d'),('#251f1b','#433a32')]),7,.42,.25,.003),.003,seg=1);y+=.3
    x+=.3
box(((XL+XR)/2,(YF+YB)/2,-.022),(XR-XL+.2,YB-YF,.03),mat('grout','#14110f',.9),0)
plaster=mottled('plaster','#8d775a','#bfa883',1.3,.88,.3,.004)
LW=(1.25,2.95,1.12,2.08)  # 左牆窗 y0 y1 z0 z1
def sidewall(x0,face,holes=()):
    seg=[(YF,YB,0,ZC)]
    if holes:
        a,b,c,d=holes;seg=[(YF,a,0,ZC),(b,YB,0,ZC),(a,b,0,c),(a,b,d,ZC)]
    for a,b,c,d in seg:box((x0-face*.05,(a+b)/2,(c+d)/2),(.1,b-a,d-c),plaster,0)
    yy=YF
    while yy<YB:box((x0+face*.012,yy+.055,.5),(.024,.107,1.0),wood('panel','z'),.004,seg=1);yy+=.11
    box((x0+face*.03,(YF+YB)/2,1.015),(.06,YB-YF,.05),wood('dark','y'),.006);box((x0+face*.02,(YF+YB)/2,.05),(.04,YB-YF,.1),wood('dark','y'),.004)
    box((x0+face*.02,(YF+YB)/2,2.16),(.035,YB-YF,.05),wood('dark','y'),.005)
sidewall(XL,1,LW)
for yy in(-.35,3.35,5.0,6.9):box((XL+.045,yy,ZC/2),(.11,.12,ZC),wood('dark','z'),.008)
# 窗：外夜景、玻璃、水珠、木框格
yc=(LW[0]+LW[1])/2;zc=(LW[2]+LW[3])/2;ww=LW[1]-LW[0];hh=LW[3]-LW[2]
if VIEW!='plan':quad((XL-.75,yc+.5,zc+.1),3.4,2.3,img(ART+'night.webp',1.7),(0,0,math.pi/2))
g=box((XL-.05,yc,zc),(.006,ww,hh),glass('pane','#dfeaf2',.03,1.1),0)
for zz in(LW[2]-.02,LW[3]+.02):box((XL+.0,yc,zz),(.26,ww+.14,.07),wood('dark','y'))
for yy in(LW[0]-.02,LW[1]+.02):box((XL+.0,yy,zc),(.24,.07,hh+.1),wood('dark','z'))
for f in(.5,):box((XL-.02,LW[0]+ww*f,zc),(.05,.045,hh),wood('dark','z'))
box((XL-.02,yc,LW[2]+hh*.62),(.04,ww,.03),wood('dark','y'))
dr=glass('drop','#ffffff',.0,1.33)
for i in range(230):
    r=R.uniform(.002,.0065);blob((XL-.045,R.uniform(LW[0],LW[1]),R.uniform(LW[2],LW[3])),(r*.5,r,r*R.uniform(1,1.7)),dr,.1,2,1)
for i in range(22):
    yy=R.uniform(LW[0]+.05,LW[1]-.05);z1=R.uniform(LW[2]+.3,LW[3]);tube([(XL-.044,yy+R.uniform(-.006,.006),z1-q*R.uniform(.05,.09)) for q in range(6)],.0018,dr)
# 後牆與右牆、前牆
def wallx(y0,face,x0,x1):
    box(((x0+x1)/2,y0,ZC/2),(x1-x0,.1,ZC),plaster,0)
    xx=x0
    while xx<x1:
        w=min(.11,x1-xx);box((xx+w/2,y0+face*.06,.5),(w-.006,.03,1.0),wood('panel','z'),.004,seg=1);xx+=.11
    box(((x0+x1)/2,y0+face*.075,1.02),(x1-x0,.06,.07),wood('dark','x'))
wallx(YB,-1,XL,XR);wallx(YF,1,XL,XR)
sidewall(XR,-1)
for yy in(-1,1,3,5,7):box((XR-.045,yy,ZC/2),(.11,.12,ZC),wood('dark','z'))
CEIL=[]
if VIEW!='plan':
    yy=YF
    while yy<YB:CEIL.append(box(((XL+XR)/2,yy+.225,ZC+.02),(XR-XL,.446,.02),wood('ceil','x'),.002,seg=1));yy+=.45
    xx=XL+.3
    while xx<XR:box((xx,(YF+YB)/2,ZC-.012),(.035,YB-YF,.04),wood('dark','y'),.004,seg=1);xx+=.45
    for yy in(1.755,3.45,6.35):box(((XL+XR)/2,yy,ZC-.08),(XR-XL,.12,.16),wood('dark','x'),.01)
# ---------- 桌椅 ----------
CUSH=['#2c3f66','#33496f','#27385a']
def cushion(c,s,rot=0):
    m=mottled('cush'+str(R.randrange(3)),*R.choice([('#1d2c4c','#324a75'),('#22314f','#3a5078')]),60,.95,.5,.003)
    me=bpy.data.meshes.new('cu');b=bmesh.new();bmesh.ops.create_cube(b,size=1);bmesh.ops.subdivide_edges(b,edges=b.edges[:],cuts=9,use_grid_fill=True)
    for v in b.verts:
        x,y,z=v.co;e=(1-(abs(2*x))**4)*(1-(abs(2*y))**4);v.co=Vector((x*s[0],y*s[1],z*s[2]*(.45+.75*e)))
    b.to_mesh(me);b.free();return obj(me,m,c,(0,0,rot),True)
def table(cx,cy,w,d,h=.72):
    n=3;pw=d/n
    for i in range(n):box((cx,cy-d/2+pw*(i+.5),h-.024),(w,pw-.0025,.048),wood('table','x'),.01,seg=3)
    for sx in(-1,1):
        for sy in(-1,1):box((cx+sx*(w/2-.09),cy+sy*(d/2-.09),(h-.05)/2),(.062,.062,h-.05),wood('table','z'),.006)
        box((cx+sx*(w/2-.09),cy,h-.095),(.025,d-.2,.075),wood('table','y'),.004)
    for sy in(-1,1):box((cx,cy+sy*(d/2-.09),h-.095),(w-.2,.025,.075),wood('table','x'),.004)
def bench(cx,cy,w,back=0):
    box((cx,cy,.4),(w,.36,.05),wood('table','x'),.012)
    for sx in(-1,1):
        for sy in(-1,1):box((cx+sx*(w/2-.08),cy+sy*.13,.19),(.05,.05,.38),wood('table','z'),.005)
    n=max(1,round(w/.55))
    for i in range(n):cushion((cx-w/2+w/n*(i+.5),cy,.452),(w/n-.05,.35,.055))
    if back:
        for sx in(-1,0,1):box((cx+sx*(w/2-.05),cy+back*.215,.62),(.045,.035,.5),wood('table','z'),.005,(-back*.06,0,0))
        for z in(.6,.8):box((cx,cy+back*.225,z),(w,.03,.1),wood('table','x'),.012)
def chair(cx,cy,a=0,flip=None):
    before=set(C.objects)
    W2=wood('table','z')
    for sx in(-1,1):
        cyl((sx*.17,-.17,0),(sx*.165,-.16,.42),.019,W2,12);cyl((sx*.17,.18,0),(sx*.17,.2,.86),.02,W2,12)
        cyl((sx*.17,-.16,.2),(sx*.17,.18,.2),.012,W2,10)
    box((0,0,.43),(.4,.4,.035),wood('table','x'),.012);cushion((0,0,.465),(.37,.36,.045))
    for z in(.62,.79):box((0,.195,z),(.38,.022,.075),wood('table','x'),.01)
    e=bpy.data.objects.new('ch',None);C.objects.link(e)
    for o in set(C.objects)-before-{e}:o.parent=e
    e.location=(cx,cy,0);e.rotation_euler=(0,0,a)
    if flip:e.location=(cx,cy,flip+.455);e.rotation_euler=(math.pi,0,a)
    return e
TX,TW=-.33,2.2
table(TX,.0,TW,.92)
bench(TX,.80,2.1,back=1);bench(TX,-.86,2.1)
for q,yy in((.06,2.75),(-.05,5.05)):
    table(-.5,yy,1.95,.8);bench(-.5,yy+.67,1.9)
    for k,xx in enumerate((-1.13,-.5,.13)):chair(xx,yy-.63-.02*(k%2),math.pi+q*(1,-1.6,-2.2)[k])
# 右牆邊：四人、二人桌交錯；入口前一張四人桌
R4,R2=(-1.35,3.75),(.35,2.0,5.45);X4,X2=6.78,7.03
def t4(x,y,up=0):
    table(x,y,1.15,.75)
    if up:
        for a,b,q in((x-.27,y-.08,.1),(x+.27,y,-.12)):chair(a,b,q,flip=.72)
    else:
        for q in(-1,1):chair(x+q*.28,y-.6,math.pi+q*.07)
    for q in(-1,1):chair(x+q*.28,y+.62,-q*.07)
def t2(x,y):table(x,y,.64,.68);chair(x,y-.58,math.pi+.08);chair(x-.01,y+.58,-.1)
t4(X4,R4[0]);t4(X4,R4[1],1);t4(3.25,-.75)
for yy in R2:t2(X2,yy)
# ---------- 竹簾 ----------
XS=1.85
def sudare(y0,y1,z0,z1,roll=0):
    m=[mottled('bam%d'%i,a,b,30,.5,.1,.001) for i,(a,b) in enumerate([('#6b441f','#a8773b'),('#7d5427','#c39550'),('#4d2f16','#80552a'),('#8f6430','#d0a762')])]
    z=z1
    while z>z0:
        w=R.uniform(.006,.013);xx=XS+R.uniform(-.0025,.0025);a=R.uniform(-.0035,.0035)
        o=box((xx,(y0+y1)/2+R.uniform(-.006,.006),z),(.003,y1-y0,w),R.choice(m),0);o.rotation_euler=(a*.7,0,0);z-=w+R.uniform(.002,.0055)
    st=mat('string','#2a1a10',.9);yy=y0+.12
    while yy<y1:
        for s in(-1,1):cyl((XS+s*.004,yy,z0),(XS+s*.004,yy,z1),.0018,st,6)
        yy+=.27
    box((XS,(y0+y1)/2,z1+.02),(.02,y1-y0+.02,.05),mat('hem','#1f2b46',.95),.004)
    if roll:
        cyl((XS,y0,z0-.05),(XS,y1,z0-.05),.062,m[1],24,.02)
        for yy in(y0+.25,y1-.25):lathe((XS,yy,z0-.05),[(.066,-.006),(.068,0),(.066,.006)],st,24,rot=(math.pi/2,0,0))
sudare(-1.35,1.0,.86,2.42);sudare(1.22,3.36,2.08,2.42,1)
for yy in(-1.45,1.11,3.45):box((XS,yy,ZC/2),(.13,.13,ZC),wood('dark','z'),.014)
box((XS,.9,2.52),(.09,4.9,.12),wood('dark','y'),.01)
# ---------- 吧台 ----------
BY=7.0
def group(fn,loc,rot):
    e=bpy.data.objects.new('grp',None);C.objects.link(e);bf=set(C.objects);fn()
    for o in set(C.objects)-bf:
        if o.parent is None:o.parent=e
    e.location=loc;e.rotation_euler=(0,0,rot)
COUNTERS=[]   # (x,y,轉角,長度,上層架左右內縮)；本地 -y 是客人側
COUNTERS+=[(.2,BY,0,2.85,0,0),(3.3,7.25,-math.pi/2,4.15,.45,-.2),(3.05,2.85,0,1.9,.57,.57),(4.7,3.1,math.pi/2,4.15,-.2,.45),(4.95,BY,0,1.25,0,0)]
def counter(L,i0,i1):
    box((L/2,0,1.0),(L,.5,.06),wood('bar','x'),.014,seg=3)
    m=(i0+L-i1)/2;w=L-i0-i1
    box((m,.2,1.17),(w,.24,.035),wood('bar','x'),.01);box((m,.2,1.09),(w,.03,.14),wood('dark','x'),.004)
    n=round(L/.119)
    for q in range(n):box((L/n*(q+.5),.02,.48),(L/n-.005,.03,.93),wood('bar','z'),.006,seg=1)
    box((L/2,.05,.48),(L,.02,.96),mat('bback','#120906',.9),0)
    cyl((0,-.17,.22),(L,-.17,.22),.02,mat('brass','#a0713a',.3,Metallic=1),14)
    if L>1.5:   # 店員側：兩層架、隔板
        a=max(i0,.05);w2=L-a-max(i1,.05);mx=a+w2/2
        for z in(.12,.55):box((mx,.2,z),(w2,.27,.03),wood('table','x'),.004)
        k=max(2,round(w2/1.0))
        for q in range(k+1):box((a+w2*q/k,.2,.5),(.03,.27,.94),wood('table','z'),.004)
for c in COUNTERS:group(lambda:counter(*c[3:]),(c[0],c[1],0),c[2])
def stool(x,y):
    cyl((x,y,.66),(x,y,.7),.165,wood('table','x'),28);lathe((x,y,.7),[(.0,.045),(.1,.044),(.15,.035),(.162,.015),(.158,0),(0,0)],mottled('cush0','#1d2c4c','#324a75',60,.95,.5,.003),32)
    for a in range(4):
        t=a*math.pi/2+.78;cyl((x+.19*math.cos(t),y+.19*math.sin(t),0),(x+.11*math.cos(t),y+.11*math.sin(t),.67),.018,wood('table','z'),12)
    tube([(x+.165*math.cos(q*math.pi/6),y+.165*math.sin(q*math.pi/6),.24) for q in range(12)],.009,wood('table','z'),True)
for x in(.75,1.35,1.95):stool(x,6.48)
for q in range(5):stool(2.73+R.uniform(-.03,.03),3.15+q*.62);stool(5.27+R.uniform(-.03,.03),3.15+q*.62)
for q in range(3):stool(3.4+q*.6,2.27+R.uniform(-.03,.03))
stool(4.72,.35);stool(5.5,1.0)

# 酒架
SX0,SX1=.3,2.3;UP=[.3,1.3,2.3]
box(((SX0+SX1)/2,YB-.1,1.55),(SX1-SX0,.03,1.5),wood('dark','x'),0)
for x in UP:box((x,YB-.21,1.55),(.045,.26,1.55),wood('dark','z'))
SZ=(.86,1.27,1.68,2.05)
for z in SZ+(2.32,):box(((SX0+SX1)/2,YB-.21,z),(SX1-SX0,.26,.035),wood('dark','x'))
def wrap(c,r,h,m,rot=0,n=24,span=1.0,bul=None):
    vs=[];fs=[];uv=[];K=8
    for j in range(K+1):
        rr=bul(j/K) if bul else r
        for i in range(n+1):a=rot-math.pi/2+span*2*math.pi*(i/n-.5);vs.append((rr*math.cos(a),rr*math.sin(a),h*j/K));uv.append((i/n*span+(1-span)/2,j/K))
    for j in range(K):
        for i in range(n):q=j*(n+1)+i;fs.append((q,q+1,q+n+2,q+n+1))
    me=bpy.data.meshes.new('wr');me.from_pydata(vs,[],fs);l=me.uv_layers.new()
    for f in me.polygons:
        for li in f.loop_indices:l.data[li].uv=uv[me.loops[li].vertex_index]
    return obj(me,m,c,(0,0,0),True)
BG=[mat('bg%d'%i,c,.08,**{'Coat_Weight':.6}) for i,c in enumerate(('#1c0f08','#123022','#0f1f33','#2b1509','#c9c6b4'))]
LB=[img(ART+'lab%d.webp'%i) for i in range(3)]
def bottle(x,y,z,h=.29,r=.037):
    g=R.choice(BG);lathe((x,y,z),[(0,0),(r*.95,0),(r,.006),(r,h*.58),(r*.85,h*.67),(r*.42,h*.77),(r*.36,h*.92),(r*.42,h*.925),(r*.42,h*.955)],g,20)
    lathe((x,y,z+h*.95),[(r*.44,0),(r*.44,.018),(0,.02)],mat('cap%d'%R.randrange(2),R.choice(('#b98a3a','#8d1d16')),.35,Metallic=.5),16)
    wrap((x,y,z+h*.14),r*1.02,h*.36,R.choice(LB),R.uniform(-.3,.3)+math.pi/2*0)
for z in SZ[1:]:
    x=SX0+.09
    while x<SX1-.07:
        if min(abs(x-u) for u in UP)>.065 and R.random()>.1:bottle(x,YB-.22+R.uniform(-.02,.02),z+.018,R.uniform(.22,.31) if z<2 else .22,R.uniform(.03,.039))
        x+=R.uniform(.083,.1)
CER=[mat('cer%d'%i,c,.35,Coat_Weight=.4) for i,c in enumerate(('#e6dcc6','#2c3c56','#5e3a22','#8a9a84'))]
x=SX0+.12
while x<SX1-.1:
    m=R.choice(CER)
    for j in range(R.randint(2,5)):lathe((x,YB-.22,SZ[0]+.018+j*.022),[(0,0),(.03,0),(.05,.035),(.052,.045),(.048,.044),(.03,.01),(0,.008)],m,24)
    x+=.135
# 冷藏櫃
for fx in(2.72,3.36,4.0,4.64):
  for a in(-1,1):box((fx+a*.3,YB-.35,.95),(.03,.55,1.75),mat('fr','#8f9296',.35,Metallic=.6),.005)
  for z in(.1,1.8):box((fx,YB-.35,z),(.63,.55,.08),M['fr'],.005)
  box((fx,YB-.09,.95),(.6,.02,1.7),emit('frl','#eaf3f6',1.1),0)
  for z in(.45,.85,1.25):
      box((fx,YB-.33,z),(.57,.42,.012),mat('sh','#c9ced2',.3),0)
      for j in range(6):bottle(fx-.23+j*.09,YB-.42,z+.008,.24,.032)
  box((fx,YB-.63,.95),(.57,.008,1.65),glass('fglass','#eef6ff',.02,1.05),0)
# 內場門口暖簾
nx=-.62
box((nx,YB-.1,1.0),(.86,.06,2.0),emit('door','#c57a34',.35),0)
for a in(-1,1):box((nx+a*.46,YB-.1,1.02),(.09,.12,2.05),wood('dark','z'))
box((nx,YB-.1,2.07),(1.02,.13,.09),wood('dark','x'))
nm=img(ART+'noren.webp',.05)
quad((nx,YB-.18,1.8),.86,.44,nm,curl=.05);cyl((nx-.47,YB-.17,2.02),(nx+.47,YB-.17,2.02),.011,wood('pale','x'),10)
# 吧台上方木簷、藍布掛旗、小燈泡
SOF=2.1
def hangboard(L,i0,i1):
    if i0>.5:i0=i1=.41
    m=(i0+L-i1)/2;w=L-i0-i1
    box((m,.16,2.31),(w,.03,.4),wood('ceil','x'),.004)
    for z in(2.11,2.51):box((m,.16,z),(w+.04,.06,.045),wood('dark','x'),.005)
    for q in(.06,.94):box((i0+w*q,.16,(2.53+ZC)/2),(.035,.035,ZC-2.53),wood('dark','z'),.003)
for c in COUNTERS:group(lambda:hangboard(*c[3:]),(c[0],c[1],0),c[2])
bul=emit('bulb','#ffcf8a',22)
def fest(p,q,n,sag=.07):
    P=[]
    for i in range(n*4+1):
        t=i/(n*4);P.append(tuple(Vector(p).lerp(Vector(q),t)+Vector((0,0,-sag*abs(math.sin(t*math.pi*max(1,n/4)))))))
    tube(P,.0035,mat('wire','#0d0a08'))
    for i in range(n):
        c=P[i*4+2];cyl((c[0],c[1],c[2]-.025),c,.009,M['wire'],10);lathe((c[0],c[1],c[2]-.066),[(0,0),(.011,.004),(.017,.016),(.016,.028),(.009,.042)],bul,14)

ATL=img(TEX+'strips.png')
def strips(p,rot,n,w,h,rows=1,gap=.006,rg=.012,skip=.0):
    '''p=左上角；rot=繞 z；一整面短冊合成一個網格，每張微歪、下緣微翹'''
    vs=[];fs=[];uv=[];K=4;last=-1
    for j in range(rows):
        for i in range(n):
            if R.random()<skip:continue
            d=R.randrange(40)
            while d==last:d=R.randrange(40)
            last=d;t=R.gauss(0,.016);x0=i*(w+gap)+R.uniform(-.002,.002);z0=-j*(h+rg)+R.uniform(-.006,.004);cu=R.uniform(.002,.016);hh2=h*R.uniform(.96,1.03);b=len(vs)
            for k in range(K+1):
                v=k/K
                for u in(0,1):vs.append((x0+u*w+math.sin(t)*v*hh2,-.004-cu*v*v,z0-v*hh2));uv.append(((d%10+.012+u*.976)/10,1-(d//10+.004+v*.992)/4))
            for k in range(K):q=b+k*2;fs.append((q+2,q+3,q+1,q))
    me=bpy.data.meshes.new('st');me.from_pydata(vs,[],fs);l=me.uv_layers.new()
    for f in me.polygons:
        for li in f.loop_indices:l.data[li].uv=uv[me.loops[li].vertex_index]
    return obj(me,ATL,p,(0,0,rot),True)
Y90=math.pi/2
for c in COUNTERS:group(lambda:strips((c[4]+.02,.14,2.49),0,int((c[3]-c[4]-c[5]-.03)/.094),.088,.35),(c[0],c[1],0),c[2])
strips((2.45,YB-.055,2.69),0,52,.088,.33,2)
strips((XL+.045,3.47,2.12),Y90,13,.105,.44,2,skip=.03)                # 左牆窗後
strips((XL+.045,5.12,2.12),Y90,15,.105,.44,2,skip=.03)
strips((XL+.045,1.2,2.66),Y90,18,.105,.44,1)                          # 窗上
strips((XL+.045,3.47,2.66),Y90,13,.105,.44,1);strips((XL+.045,5.12,2.66),Y90,15,.105,.44,1)
strips((XR-.045,4.9,2.12),-Y90,16,.105,.44,2,skip=.05);strips((XR-.045,2.9,2.12),-Y90,8,.105,.44,2)
strips((7.25,YF+.062,2.62),math.pi,45,.105,.44,2)
def globe(x,y,z,e,r=.105):
    lathe((x,y,z),[(r*math.sin(q*math.pi/26),-r*math.cos(q*math.pi/26)) for q in range(24)],emit('globe','#ffe0b0',5.5),48)
    cyl((x,y,z+r*.88),(x,y,z+r*1.16),r*.4,M['brass'],20);cyl((x,y,z+r*1.1),(x,y,ZC),.004,mat('wire','#0d0a08'),6)
    light('POINT',(x,y,z-r-.11),e,'#ffd09a',.1)
for x,y in((1.2,6.7),(3.02,3.5),(3.02,4.95),(3.02,6.3),(4.98,3.5),(4.98,4.95),(4.98,6.3),(4.0,2.58)):globe(x,y,2.0,10,.095)
def frame(c,rot,t,w=.3,h=.38):
    e=bpy.data.objects.new('fr',None);C.objects.link(e);bf=set(C.objects)
    quad((0,-.012,0),w-.03,h-.03,img(t))
    for a in(-1,1):box((a*(w/2-.008),-.008,0),(.02,.024,h),wood('dark','z'),.003);box((0,-.008,a*(h/2-.008)),(w,.024,.02),wood('dark','x'),.003)
    box((0,-.003,0),(w,.006,h),wood('dark','z'),0)
    for o in set(C.objects)-bf:o.parent=e
    e.location=c;e.rotation_euler=(.2,0,rot)
for i in range(6):frame((XR-.09,-.65+i*.42,2.42),-Y90,TEX+'frame%d.png'%i)
for i in range(7):frame((-1.3+i*.4,YF+.1,2.44),math.pi,TEX+'frame%d.png'%((i*2+1)%6))
for i,x in enumerate((-1.3,-.97)):frame((x,YB-.1,2.45),0,TEX+'frame%d.png'%(i+2),.28,.36)
cx0,cz0=.02,2.45
cyl((cx0,YB-.06,cz0),(cx0,YB-.12,cz0),.19,wood('dark','z'),8);quad((cx0,YB-.124,cz0),.27,.27,img(TEX+'clock.png'))

def lantern(x,y,z,tex,r=.125,h=.36):
    b=lambda v:r*(.62+.38*math.sin(math.pi*(.06+.88*v))**.6)+.0022*math.cos(v*math.pi*22)
    n=60;K=66;vs=[];fs=[];uv=[]
    for j in range(K+1):
        for i in range(n+1):a=-math.pi/2+2*math.pi*(i/n-.25);rr=b(j/K);vs.append((rr*math.cos(a),rr*math.sin(a),h*(j/K-.5)));uv.append((i/n,j/K))
    for j in range(K):
        for i in range(n):q=j*(n+1)+i;fs.append((q,q+1,q+n+2,q+n+1))
    me=bpy.data.meshes.new('la');me.from_pydata(vs,[],fs);l=me.uv_layers.new()
    for f in me.polygons:
        for li in f.loop_indices:l.data[li].uv=uv[me.loops[li].vertex_index]
    obj(me,img(ART+tex,1.5),(x,y,z),smooth=True)
    for s in(-1,1):cyl((x,y,z+s*h/2-.012),(x,y,z+s*h/2+.012),r*.62,M['wire'],24)
    cyl((x,y,z+h/2),(x,y,ZC),.003,M['wire'],6);light('POINT',(x,y-.02,z-h/2-.05),5,'#ff7a3a',.08)
lantern(.0,6.75,1.79,'lan_sake.webp',.17,.46);
# 方形紙燈
def andon(x,y,z,s=.15,h=.26,e=6):
    box((x,y,z),(s,s,h),emit('paper','#ffd79a',3.2),.002)
    for a in(-1,1):
        for b in(-1,1):box((x+a*s/2,y+b*s/2,z),(.014,.014,h+.03),wood('dark','z'),.002)
        for q in(-.5,-.17,.17,.5):
            box((x,y+a*s/2,z+q*h),(s+.01,.009,.009),wood('dark','x'),0);box((x+a*s/2,y,z+q*h),(.009,s+.01,.009),wood('dark','y'),0)
    light('POINT',(x,y-.16,z),e,WARM,.1)
andon(XS,3.45-.15,1.72,.13,.24,5);
def pendant(x,y,z,e):
    lathe((x,y,z),[(.045,.12),(.06,.115),(.15,.03),(.175,0),(.172,0),(.146,.028),(.056,.108)],mat('shade','#20160f',.45,Metallic=.5),40)
    lathe((x,y,z+.0),[(0,0),(.022,.006),(.032,.03),(.022,.06),(.012,.09)],emit('bulb2','#ffd193',14),18);cyl((x,y,z+.11),(x,y,ZC),.004,M['wire'],6)
    light('SPOT',(x,y,z-.02),e,WARM,.05,spot=2.5)
globe(-.5,2.75,2.1,17);globe(-.5,5.05,2.1,17);globe(X4,R4[0],2.1,18);globe(X4,R4[1],2.1,9);globe(3.25,-.75,2.1,18);globe(5.0,.7,2.2,12);[globe(6.95,q,2.1,11) for q in R2];globe(1.0,3.9,2.2,14);globe(TX+.1,.02,2.12,24)
# ---------- 牆上手寫紙 ----------
def wallnote(y,z,t,w,h,a=0,dx=-.055):
    quad((XL+.082+dx,y,z),w,h,img(t),(0,a,math.pi/2),curl=.014)
    for q in(-1,1):blob((XL+.088+dx,y+q*w*.4,z+h*.46),(.003,.005,.005),mat('pin','#a32a1c',.3),0,1,1)
wallnote(.72,1.6,ART+'poster.webp',.42,.6,.02)
quad((XR-.03,1.5,1.55),.5,.72,img(ART+'poster.webp'),(0,0,-math.pi/2))
quad((2.1,YF+.062,1.42),.5,.72,img(ART+'poster.webp'),(0,0,math.pi))
for i in range(3):quad((-.62-i*.27,YF+.062,1.5+(i%2)*.03),.2,.265,img(TEX+'sheet%d.png'%(0,1,3)[i]),(0,R.uniform(-.04,.04),math.pi),curl=.012)
andon(4.7,YF+.2,1.75,.13,.24,2);light('POINT',(3.2,YF+1.0,2.5),22,WARM,.3)
def hanger(y):
    x=XL+.17;tube([(x,y,1.98),(x,y+.02,2.01),(x,y,2.035),(x,y-.02,2.01)],.003,M['brass']);tube([(x,y-.19,1.86),(x,y-.1,1.92),(x,y,1.965),(x,y+.1,1.92),(x,y+.19,1.86)],.011,wood('pale','y'))

# 窗台小盆栽和招財小物
def pot(x,y,z,s=1):
    lathe((x,y,z),[(0,0),(.035*s,0),(.048*s,.06*s),(.052*s,.07*s),(.045*s,.068*s),(.04*s,.055*s),(0,.055*s)],CER[1],28,.01)
    lf=mottled('leaf','#1f3d1c','#4c7a35',20,.5)
    for i in range(26):
        a=R.random()*6.28;r=R.uniform(.02,.075)*s;zz=z+.07*s+R.uniform(.0,.09)*s;q=quad((x+r*math.cos(a),y+r*math.sin(a),zz),.026*s,.045*s,lf,(R.uniform(-1,1),R.uniform(-.6,.6),a),curl=.01,nx=3)
pot(XL+.06,1.5,LW[2]+.02,1.0)
# ---------- 桌上 ----------
T=.72
def dish(x,y,prof,m,n=56):return lathe((x,y,T),prof,m,n,.004)
bowlm=mat('bowl','#22344f',.22,Coat_Weight=.6)
ex,ey=-.42,-.02
dish(ex,ey,[(0,.004),(.045,.0),(.047,.008),(.075,.03),(.1,.062),(.104,.07),(.1,.07),(.094,.062),(.07,.034),(.0,.022)],bowlm)
lathe((ex,ey,T),[(.1005,.0695),(.1045,.0705),(.1045,.068)],CER[0],56)
pod=[mat('pod%d'%i,c,.38,Subsurface_Weight=.12,Coat_Weight=.25) for i,c in enumerate(('#6f9a35','#82ab42','#5d8a2e','#90b552'))]
def podm(c,rot,L=.068):
    n=14;K=26;vs=[];fs=[];bn=R.uniform(.004,.013);bean=R.choice((2,3,3))
    for j in range(K+1):
        t=j/K;e=math.sin(math.pi*min(1,max(0,t)))**.45;b=.0062*e*(1+.2*math.cos((t-.5)*2*math.pi*bean*.86+(math.pi if bean==2 else 0)));b=max(b,.0008)
        for i in range(n):a=2*math.pi*i/n;vs.append(((t-.5)*L,1.75*b*math.cos(a)+bn*(1-(2*t-1)**2),1.0*b*math.sin(a)))
    for j in range(K):
        for i in range(n):fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=bpy.data.meshes.new('pod');me.from_pydata(vs,[],fs);return obj(me,R.choice(pod),c,rot,True)
for i in range(38):
    a=R.random()*6.28;lv=i/46;r=.066*math.sqrt(R.random())*(1.05-.55*lv);podm((ex+r*math.cos(a),ey+r*math.sin(a),T+.05+lv*.052),(R.uniform(-.5,.5),R.uniform(-.4,.4),R.random()*6.28))
podm((ex+.15,ey-.1,T+.007),(.2,0,.5));podm((ex+.17,ey-.075,T+.006),(-.1,0,2.2))
# 烤串盤
pm=mottled('plate','#cfc3a6','#e9e0c8',14,.3,.1,.002);px,py=.06,-.12
lathe((px,py,T),[(0,.006),(.08,.004),(.085,.0),(.09,.005),(.125,.017),(.14,.022),(.141,.025),(.137,.026),(.12,.021),(.085,.012),(0,.011)],pm,64,.006)
meat=mottled('meat','#5a2008','#b05a1c',38,.2,.7,.003);meat.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.8
neg=[mat('neg0','#c9d28a',.35),mat('neg1','#6c8f3a',.35)];stk=wood('pale','x')
def skewer(cx,cy,z,a,L=.2,mt=meat):
    d=Vector((math.cos(a),math.sin(a),0));p=Vector((cx,cy,z));cyl(p-d*L*.5,p+d*L*.62,.0016,stk,8)
    for i in range(7):
        c=p+d*(-L*.44+i*.0245)
        if i%2==0:blob(c,(.0145,.0165,.0135),mt,.2,3.2,3,(R.uniform(-.4,.4),0,a+R.uniform(-.3,.3)))
        else:
            u=Vector((-d.y,d.x,0));cyl(c-u*.016-d*.001,c+u*.016,.0075,neg[(i//2)%2],14);blob(c+Vector((0,0,.006)),(.006,.009,.003),mat('char','#3a2208',.5),.3,4,2,(0,0,a))
skewer(px-.01,py+.045,T+.027,.10);skewer(px,py+.005,T+.027,.02);skewer(px+.01,py-.036,T+.027,-.06);skewer(px,py+.02,T+.05,.16)
lem=mat('lemon','#e8c53a',.35,Subsurface_Weight=.2)

# 七輪
sx,sy=.36,.2
sh=mottled('shichi','#8a5a3a','#b98359',16,.8,.4,.004)
box((sx,sy,T+.009),(.3,.3,.018),mat('slate','#1b1a1a',.6),.006)
lathe((sx,sy,T+.018),[(0,0),(.098,0),(.104,.01),(.118,.075),(.126,.105),(.126,.125),(.112,.128),(.104,.12),(.098,.07),(0,.06)],sh,64,.003)
for z,r in((.034,.111),(.098,.1275)):lathe((sx,sy,T+.018),[(r-.004,z-.006),(r+.002,z-.005),(r+.003,z+.005),(r-.004,z+.006)],mat('iron','#1a1817',.45,Metallic=.8),64)
box((sx-.02,sy-.114,T+.045),(.05,.012,.024),mat('hole','#070504',.9),.003)
coal,t,p=base('coal');nn=t.nodes.new('ShaderNodeTexNoise');nn.inputs['Scale'].default_value=30;rr=ramp(t,[(.42,'#160a06'),(.55,'#ff4a10'),(.72,'#ffb24a')]);t.links.new(nn.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=5;p.inputs['Base Color'].default_value=lin('#1a0e08')
for i in range(22):a=R.random()*6.28;r=.082*math.sqrt(R.random());blob((sx+r*math.cos(a),sy+r*math.sin(a),T+.093),(.02,.015,.013),coal,.3,3,2,(0,0,a))
gr=mat('grill','#6d6a66',.35,Metallic=1);gz=T+.149
for i in range(-9,10):
    q=i*.0125;h=math.sqrt(max(0,.119**2-q*q))
    cyl((sx-h,sy+q,gz),(sx+h,sy+q,gz),.0011,gr,6);cyl((sx+q,sy-h,gz+.001),(sx+q,sy+h,gz+.001),.0011,gr,6)
tube([(sx+.12*math.cos(q*math.pi/12),sy+.12*math.sin(q*math.pi/12),gz) for q in range(24)],.0026,gr,True)
skewer(sx-.02,sy+.035,gz+.014,.25,.19);skewer(sx-.01,sy-.02,gz+.014,.18,.19)
light('POINT',(sx,sy,T+.13),1.4,'#ff6a20',.05)
# 啤酒杯
def mug(x,y,fill=.8,a=0,z0=T):
    H=.135;r=.041;gl=glass('mugg','#ffffff',.015,1.13)
    if 'thin' not in M:
        m,t,p=base('thin');N=t.nodes;tr=N.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.97,.97,.95,1);gs=N.new('ShaderNodeBsdfGlossy');gs.inputs['Roughness'].default_value=.04
        lw=N.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.22;mx=N.new('ShaderNodeMixShader');t.links.new(lw.outputs['Facing'],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(gs.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],N['Material Output'].inputs[0]);M['thin']=m
    lathe((x,y,z0),[(0,.001),(r-.004,.001),(r,.005),(r,H-.004),(r-.0015,H),(r-.003,H-.001)],M['thin'],56);gl=M['thin']
    lv=.0145+(H-.02)*fill;foam=.027
    if fill>.3:
        bm=mat('beer','#e8920c',.08,Emission_Color=lin('#f09a14'),Emission_Strength=.28,Coat_Weight=.5);lathe((x,y,z0),[(0,.0135),(r-.006,.0145),(r-.0012,.02),(r-.0012,lv-foam),(0,lv-foam)],bm,48)
        lathe((x,y,z0+lv-foam),[(0,-.001),(r-.0012,-.001),(r-.0012,foam*.75),(r-.004,foam*1.05),(r-.016,foam*1.3),(0,foam*1.35)],mat('foam','#fff3d8',.75,Subsurface_Weight=.25),48,.004);blob((x,y,z0+lv-foam*.42),(r-.006,r-.006,foam*.62),mat('foam','#fff3d8',.75,Subsurface_Weight=.25),.05,5,5)
        for i in range(26):b=R.random()*6.28;q=(r-.007)*math.sqrt(R.random());rr=R.uniform(.002,.004);blob((x+q*math.cos(b),y+q*math.sin(b),z0+lv+.005*(1-(q/r)**2)+.001),(rr,rr,rr*.55),M['foam'],.05,2,2)
        for i in range(50):b=R.random()*6.28;blob((x+(r-.0046)*math.cos(b),y+(r-.0046)*math.sin(b),z0+R.uniform(.02,lv-foam)),(.0007,.0007,.0007),mat('bub','#ffe2a0',.3),0,1,1)
    tube([(x+q*math.cos(a),y+q*math.sin(a),z0+zz) for q,zz in((r-.002,.112),(r+.02,.115),(r+.034,.098),(r+.035,.06),(r+.026,.032),(r-.002,.028))],.0062,gl)
mug(.40,-.13,.99,-.25);mug(-.12,.24,.62,2.9)
# 酒壺、豬口、醬料、濕巾、筷、菜單
bz=mottled('bizen','#1f1713','#3c2a20',18,.38,.2,.002)
lathe((.72,.16,T),[(0,0),(.034,0),(.04,.012),(.045,.05),(.04,.085),(.02,.115),(.0145,.135),(.021,.155),(.017,.155),(.011,.137),(0,.136)],bz,48,.012)
for x,y in((.655,.075),(.71,.045)):lathe((x,y,T),[(0,0),(.013,0),(.021,.03),(.023,.036),(.021,.036),(.012,.008),(0,.007)],bz,36,.015)
quad((-1.17,.42,T+.12),.15,.21,img(ART+'menu.webp'),(-.18,0,.35))
def chop(x,y,a):
    lm=mat('lacq','#4a1410',.2,Coat_Weight=.7);d=Vector((math.cos(a),math.sin(a),0));u=Vector((-d.y,d.x,0));p=Vector((x,y,T))
    for s in(-1,1):cyl(p-d*.105+u*s*.004+Vector((0,0,.013)),p+d*.115+u*s*.0065+Vector((0,0,.0045)),.0021,lm,10,0,.0036)
    blob(p-d*.075+Vector((0,0,.005)),(.01,.022,.0055),CER[1],.03,2,3,(0,0,a))
chop(.07,-.3,.02);chop(-.5,.33,.06)
def oshi(x,y,a):
    m=mottled('towel','#d9d4c6','#f1ede2',120,.95,.6,.002);cyl(Vector((x,y,T+.022))-Vector((math.cos(a),math.sin(a),0))*.075,Vector((x,y,T+.022))+Vector((math.cos(a),math.sin(a),0))*.075,.018,m,22,.03)
    lathe((x,y,T),[(0,.003),(.05,.0),(.095,.006),(.093,.008),(.05,.004),(0,.004)],mat('bamt','#8a5f30',.5),40).scale=(1.05,.42,1)
oshi(-.36,-.27,.06)
def smallplate(x,y):lathe((x,y,T),[(0,.004),(.04,.0),(.062,.012),(.063,.014),(.04,.005),(0,.006)],CER[0],44)
smallplate(-.62,-.2);smallplate(-.72,.32);smallplate(.62,-.2)
cuc=mat('cuc','#4c7a34',.3,Coat_Weight=.5);cuf=mat('cuf','#bcd08a',.3,Coat_Weight=.4)
lathe((.62,-.06,T),[(0,.002),(.035,0),(.055,.02),(.063,.03),(.06,.031),(.035,.01),(0,.008)],CER[3],44)
for i in range(13):
    a=R.random()*6.28;r=.034*math.sqrt(R.random());c=Vector((.62+r*math.cos(a),-.06+r*math.sin(a),T+.018+i*.0018));n=Vector((R.uniform(-.8,.8),R.uniform(-.8,.8),1)).normalized()
    cyl(c,c+n*.007,.0135,cuc,20);cyl(c+n*.0071,c+n*.0075,.0118,cuf,20)
# 酒樽立飲桌：杉木桶板 22 片、竹箍三圈、厚圓桌面
for qx,qy in((5.12,.62),):
  for i in range(22):
    a=i*2*math.pi/22;box((qx+.262*math.cos(a),qy+.262*math.sin(a),.44),(.022,.0725,.84),wood('pale','z'),.004,(0,0,a),1)
  for z in(.12,.2,.68,.76):tube([(qx+.281*math.cos(q*math.pi/12),qy+.281*math.sin(q*math.pi/12),z) for q in range(24)],.013,wood('table','x'),True)
  cyl((qx,qy,.87),(qx,qy,.925),.37,wood('table','x'),48)
# 別桌小物
def setd(x,y):
    box((x,y,T+.006),(.17,.09,.012),wood('dark','x'),.004)
    for q,c in((-.045,'#2a0f07'),(.0,'#7a1e0e')):lathe((x+q,y,T+.012),[(0,0),(.02,0),(.022,.06),(.012,.078),(.013,.1),(0,.104)],mat('s'+c,c,.12),24)
    for q in range(8):cyl((x+.055+R.uniform(-.008,.008),y+R.uniform(-.008,.008),T+.01),(x+.055+R.uniform(-.02,.02),y+R.uniform(-.02,.02),T+.17),.002,wood('pale','z'),6)
    lathe((x+.055,y,T+.01),[(.018,0),(.021,0),(.022,.09),(.019,.09),(.018,.005)],wood('pale','z'),24)
mug(-.45,2.7,0,1);mug(-.3,2.85,0,2.2)
def soy(x,y,z,c='#b3261c'):
    lathe((x,y,z),[(0,0),(.027,0),(.03,.008),(.03,.075),(.02,.098),(.017,.105)],mat('soyb','#1c0906',.12,Coat_Weight=.8),24);lathe((x,y,z+.103),[(.019,0),(.021,.004),(.018,.028),(.007,.04),(.006,.055),(0,.056)],mat('soy'+c,c,.35),20)
def tin(x,y,z):
    q=R.randrange(3);lathe((x,y,z),[(.03,0),(.034,.002),(.034,.105),(.031,.105),(.031,.006),(0,.006)],mat('tin%d'%q,('#7c2a1c','#3b2a1e','#a08a5c')[q],.4),24)
    for q in range(22):
        a=R.random()*6.28;k=.024*math.sqrt(R.random());cyl((x+k*math.cos(a),y+k*math.sin(a),z+.01),(x+1.15*k*math.cos(a),y+1.15*k*math.sin(a),z+R.uniform(.19,.205)),.0026,wood('pale','z'),6)
def stack(x,y,z,n,rr=.06):
    m=R.choice(CER)
    for j in range(n):lathe((x+R.uniform(-.002,.002),y+R.uniform(-.002,.002),z+j*.0095),[(0,.003),(rr*.6,0),(rr,.013),(rr*1.02,.016),(rr*.62,.006),(0,.006)],m,32)
def glassup(x,y,z):lathe((x,y,z),[(.03,0),(.031,.002),(.026,.1),(0,.101)],glass('gup','#f2f6f4',.05,1.15),20)
def cond(x,y,z=T):
    soy(x,y,z);soy(x+.07,y+.012,z,'#2c5d8f' if R.random()<.35 else '#b3261c');tin(x+.15,y,z);stack(x+.03,y-.105,z,R.randint(4,8),.045)
    lathe((x+.15,y-.1,z),[(0,.004),(.045,0),(.048,.022),(.041,.022),(.04,.007),(0,.007)],mat('ash','#8d9296',.3,Metallic=.7),28)
for p in((-1.3,2.83),(-1.3,5.13),(X4+.3,R4[0]+.05),(3.5,-.7),(5.05,.68,.925),(-.99,.3)):cond(*p)
for yy in R2:soy(X2+.2,yy+.06,T);tin(X2+.2,yy-.04,T)
def under(L,i0,i1):
    if L<1.5:return
    x=max(i0,.05)+.14
    while x<L-max(i1,.05)-.12:
        q=R.random()
        if q<.45:stack(x,.2,.565,R.randint(5,11),.06)
        elif q<.75:bottle(x,.2,.565,.27,.034);bottle(x+.085,.21,.565,.27,.034)
        elif q<.9:glassup(x,.19,.565);glassup(x+.07,.21,.565)
        if R.random()<.5:bottle(x,.2,.135,.3,.04)
        x+=.235
def clutter(L,i0,i1):
    x=.35
    while x<L-.35:soy(x,-.0,1.03);tin(x+.085,.01,1.03);stack(x+.2,0,1.03,R.randint(4,8),.05);x+=1.2
    x=i0+.1
    while x<L-i1-.12:
        q=R.random()
        if q<.38:stack(x,.2,1.19,R.randint(5,12),.06);x+=.16
        elif q<.66:
            for k in range(3):glassup(x+k*.066,.2+(k%2)*.03,1.19)
            x+=.24
        elif q<.86:bottle(x,.2,1.19,.38,.05);x+=.13
        else:x+=.25
for c in COUNTERS:group(lambda:clutter(*c[3:]),(c[0],c[1],0),c[2])
for c in COUNTERS:group(lambda:under(*c[3:]),(c[0],c[1],0),c[2])
def crate(x,y,z,c,rot=0):
    m=mat('cr'+c,c,.5);e=bpy.data.objects.new('cr',None);C.objects.link(e);bf=set(C.objects)
    for a in(-1,1):
        for zz,h3 in((.03,.06),(.16,.05),(.285,.05)):box((0,a*.18,zz),(.45,.014,h3),m,.004);box((a*.22,0,zz),(.014,.36,h3),m,.004)
        for q in range(5):box((-.22+q*.11,a*.18,.155),(.022,.016,.3),m,.003)
        for q in range(4):box((a*.22,-.18+q*.12,.155),(.016,.022,.3),m,.003)
    box((0,0,.01),(.44,.35,.012),m,0)
    for i in range(5):
        for j in range(4):bottle(-.172+i*.086,-.132+j*.088,.016,.27,.03)
    for o in set(C.objects)-bf:o.parent=e
    e.location=(x,y,z);e.rotation_euler=(0,0,rot)
for k in range(3):crate(-1.3,7.35,k*.315,('#c9a21a','#a8261e','#c9a21a')[k],Y90+R.uniform(-.05,.05))
for k in range(2):crate(-1.3,7.86,k*.315,('#a8261e','#c9a21a')[k],Y90+R.uniform(-.05,.05))
# 擺飾架：不倒翁、招財貓（自己捏的形狀）
def daruma(x,y,z,s=1,rot=0):
    lathe((x,y,z),[(0,0),(.05*s,.002),(.075*s,.03*s),(.08*s,.065*s),(.066*s,.11*s),(.04*s,.14*s),(0,.148*s)],mat('dar','#b0221a',.3,Coat_Weight=.5),32)
    d=lambda a,q,zz:(x+q*s*math.cos(a+rot),y+q*s*math.sin(a+rot),z+zz*s)
    blob(d(0,.05,.09),(.026*s,.036*s,.03*s),mat('darf','#eadfc8',.6),.02,2,3,(0,0,rot))
    for q in(-1,1):blob(d(q*.23,.075,.096),(.004*s,.011*s,.011*s),mat('ink','#120c0a',.4),0,1,2,(0,0,rot));blob(d(q*.26,.074,.115),(.004*s,.017*s,.004*s),M['ink'],0,1,2,(q*.35,0,rot))
def neko(x,y,z,s=1,rot=0):
    w=mat('nek','#f0e8da',.3,Coat_Weight=.5);e=bpy.data.objects.new('nk',None);C.objects.link(e);bf=set(C.objects)
    blob((0,0,.06),(.05,.055,.065),w,.02);blob((.008,0,.145),(.044,.05,.042),w,.02)
    for q in(-1,1):
        lathe((0,q*.03,.17),[(.017,0),(.01,.018),(0,.032)],w,12);blob((.05,q*.018,.15),(.003,.006,.008),mat('ink','#120c0a',.4),0,1,2);blob((.045,q*.02,.012),(.02,.014,.012),w,.02)
    cyl((.02,.05,.08),(.032,.06,.185),.012,w,12);blob((.036,.06,.19),(.016,.014,.018),w,.02);tube([(.04*math.cos(t*.52),.044*math.sin(t*.52),.108) for t in range(12)],.005,mat('col','#b0221a',.4),True)
    blob((.052,0,.147),(.004,.005,.003),mat('nose','#c0605a',.5),0,1,2);blob((.047,0,.095),(.009,.01,.01),M['brass'],0,1,2)
    for o in set(C.objects)-bf:o.parent=e
    e.location=(x,y,z);e.scale=(s,s,s);e.rotation_euler=(0,0,rot)
box((nx,YB-.2,2.17),(1.1,.24,.025),wood('dark','x'),.004)
neko(nx-.32,YB-.2,2.183,1.25,-Y90);daruma(nx,YB-.2,2.183,1.1,-Y90);daruma(nx+.26,YB-.2,2.183,.8,-Y90)
quad((-1.38,YB-.09,1.6),.34,.44,img(TEX+'sheet0.png'))
# ---------- 老伯（遊戲原立繪） ----------
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co
VW={'seat':((.17,-1.2,1.36),(.12+math.sin(-.02),1,1.04),84,1688/780),
    'bar':((2.15,-2.4,1.82),(4.35,4.2,1.02),80,1688/780),
    'plan':((2.89,-4.4,16.6),(2.89,3.0,.3),49,1.24)}
p0,p1,fv,asp=VW[VIEW]
if VIEW=='seat':p1=(.30,.9,.985)
co.location=p0;co.rotation_euler=(Vector(p1)-Vector(p0)).to_track_quat('-Z','Y').to_euler();cam.angle=math.radians(fv);cam.clip_start=.02
if VIEW=='seat':
    H=1.22;px,py=-.45,.74
    a=math.atan2(p0[0]-px,-(p0[1]-py)) if VIEW=='seat' else 0
    e=quad((px,py,.02+H*960/960*.5+.0),H*652/960,H,img(ART+'elder.webp',.05,.95,True),(0,0,a if VIEW=='seat' else 0))
    e.location.z=.385+H/2
if VIEW=='seat':
    cam.dof.use_dof=True;cam.dof.focus_distance=1.5;cam.dof.aperture_fstop=7
# ---------- 入口：木格拉門、門簾、傘桶 ----------
DX,DW,DH=.75,1.76,2.0;dy=YF+.12
box((DX,dy-.04,DH/2),(DW,.02,DH),emit('street','#28406e',.5),0)
if VIEW!='plan':
    quad((DX,dy-.028,1.15),DW,1.5,img(ART+'night.webp',1.3),(0,0,math.pi))
box((DX,dy-.015,DH/2),(DW,.006,DH),glass('frost','#eef2f5',.45,1.1),0)
for a in(-1,1):box((DX+a*(DW/2+.05),dy,DH/2+.03),(.1,.13,DH+.1),wood('dark','z'))
box((DX,dy,DH+.07),(DW+.3,.14,.13),wood('dark','x'));box((DX,dy,.03),(DW,.1,.05),wood('dark','x'))
for h in(0,1):
    c=DX+(h-.5)*DW/2;yy=dy+.012+h*.03;w=DW/2
    for a in(-1,1):box((c+a*(w/2-.03),yy,DH/2),(.06,.028,DH),wood('table','z'),.004)
    for z in(.06,.5,DH-.05):box((c,yy,z),(w,.026,.09),wood('table','x'),.004)
    box((c,yy-.004,.28),(w-.1,.014,.4),wood('table','z'),0)
    for q in range(1,7):box((c-w/2+w*q/7,yy,1.25),(.016,.02,1.45),wood('table','z'),0)
    for q in(.95,1.5):box((c,yy,q),(w,.018,.018),wood('table','x'),0)
    box((c+(1-2*h)*(w/2-.03),yy+.018,1.02),(.022,.006,.14),mat('pull','#0c0806',.4),.002)
lathe((-.55,YF+.32,0),[(0,0),(.12,0),(.135,.03),(.15,.42),(.155,.45),(.14,.45),(.12,.05),(0,.04)],mottled('jar','#2c3a44','#566874',6,.3),40,.008)
for c,x,a in(('#8d2320',-.6,.12),('#20365c',-.5,-.1)):
    cyl((x,YF+.32,.06),(x+a,YF+.27,.78),.034,mat('u'+c,c,.6),14,.05,.045);cyl((x+a,YF+.27,.78),(x+a*1.3,YF+.255,.98),.011,wood('pale','z'),10)
light('POINT',(DX-.2,YF+.8,2.25),14,WARM,.15);light('AREA',(.6,1.6,2.5),14,WARM,.8)
# ---------- 光 ----------
light('AREA',(3.4,7.85,2.0),50,'#ffd9ac',1.6,(0,0,0));light('AREA',(XL+.12,yc,zc),7,'#5f86d8',.9,(0,math.pi/2*-1,0))
light('AREA',(TX+.2,-1.5,2.3),9,WARM,1.2,(.5,0,0))
light('POINT',(.6,2.9,2.35),18,WARM,.3);light('AREA',(.75,.6,2.35),16,AMB,.7,(0,.75,0))
light('POINT',(4.0,5.0,2.6),12,WARM,.2);light('POINT',(4.0,3.9,2.0),7,WARM,.15);light('POINT',(4.0,6.2,2.0),7,WARM,.15);light('POINT',(5.9,-1.5,2.5),16,WARM,.3)
light('POINT',(.7,5.0,2.55),22,WARM,.3);light('POINT',(3.0,3.4,2.55),20,WARM,.3);light('AREA',(1.85,YB-.45,2.28),13,WARM,2.2,(-.5,0,0))
wd=bpy.data.worlds.new('w');S.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground');bg.inputs[0].default_value=lin('#2a2230');bg.inputs[1].default_value=.3
if VIEW=='plan':light('AREA',(2.9,3,8),560,'#ffe2bd',5)
S.render.engine='CYCLES';cy=S.cycles;cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE'
cy.max_bounces=8;cy.transmission_bounces=8;cy.transparent_max_bounces=8;cy.sample_clamp_indirect=4;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.use_light_tree=True
S.render.resolution_x=W;S.render.resolution_y=round(W/asp);S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=float(arg[4]) if len(arg)>4 else 0
if len(arg)>5:
    q=[float(v) for v in arg[5].split(',')];S.render.use_border=S.render.use_crop_to_border=True;S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=q
S.render.filepath=OUT;S.render.image_settings.file_format='PNG'
bpy.ops.render.render(write_still=True)
