# 只看空間：沒有人。python3 room.py W SPP OUT [seat|bar|...] 依照片改燈、木紋、牆、雜物
import sys,os
HERE='/home/claude/game/after-hours-seating';W_,SPP_,OUT_=sys.argv[1:4];CAM=sys.argv[4] if len(sys.argv)>4 else 'seat'
src=open(HERE+'/scene.py').read();i=src.index('# ---------- 光 ----------');j=src.index("S.render.engine='CYCLES'")
head=src[:i];TAIL_=src[j:]
def rep(a,b,n=1):
    global head
    assert head.count(a)>=1,a;head=head.replace(a,b) if n==0 else head.replace(a,b,n)
def kill(prefix):
    global head
    assert '\n'+prefix in head,prefix;head=head.replace('\n'+prefix,'\n0 and '+prefix)
# ---- 木頭：年輪切面＋纖維＋縫裡積垢＋手摸出來的油亮
rep('def mottled(','''
def grime(t,col_socket,p,dist=.16,low=.3,wl=None):
    """縫隙、牆角積垢發黑"""
    N=t.nodes;L=t.links;ao=N.new('ShaderNodeAmbientOcclusion');ao.samples=6;ao.inputs['Distance'].default_value=dist
    mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=.25;mr.inputs[2].default_value=.95;mr.inputs[3].default_value=low;mr.inputs[4].default_value=1
    L.new(ao.outputs['AO'],mr.inputs[0]);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1
    L.new(col_socket,mx.inputs[6]);L.new(mr.outputs[0],mx.inputs[7]);L.new(mx.outputs[2],p.inputs['Base Color'])
_PW={'table':('#9a6a42','#80522f','#4f2c17',.26,125),'dark':('#3f281a','#2e1b10','#170b06',.38,110),'log':('#6b4526','#4c2e18','#22110a',.5,60),
     'bar':('#6f3a20','#572914','#31130a',.2,120),'ceil':('#4a2e1a','#33200f','#130a05',.5,95),'panel':('#765437','#5c3e26','#3a2314',.38,90),'pale':('#c09a62','#a27a46','#6e4c28',.55,70),'floor':('#432a19','#2c1a0e','#120a05',.4,50)}
def wood(kind,axis):
    n=f'w_{kind}_{axis}'
    if n in M:return M[n]
    P=_PW[kind];m,t,p=base(n);N=t.nodes;L=t.links
    def ma(op,a,b=None,c=None):
        q=N.new('ShaderNodeMath');q.operation=op
        for k,v in enumerate((a,b,c)):
            if v is None:continue
            if isinstance(v,(int,float)):q.inputs[k].default_value=v
            else:L.new(v,q.inputs[k])
        return q.outputs[0]
    tc=N.new('ShaderNodeTexCoord');oi=N.new('ShaderNodeObjectInfo');sp=N.new('ShaderNodeSeparateXYZ');L.new(tc.outputs['Object'],sp.inputs[0])
    k='xyz'.index(axis);al=sp.outputs[k];u=sp.outputs[(k+1)%3];v=sp.outputs[(k+2)%3];rnd=oi.outputs['Random']
    r1=ma('FRACT',ma('MULTIPLY',rnd,17.3));r2=ma('FRACT',ma('MULTIPLY',rnd,53.7));r3=ma('MULTIPLY',rnd,41.)
    def nz(scale,stretch,det,off=0.):
        c=N.new('ShaderNodeCombineXYZ');L.new(ma('MULTIPLY_ADD',al,stretch,r3),c.inputs[0]);L.new(ma('ADD',u,off),c.inputs[1]);L.new(ma('ADD',v,r3),c.inputs[2])
        q=N.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=scale;q.inputs['Detail'].default_value=det;L.new(c.outputs[0],q.inputs['Vector']);return q.outputs[0]
    warp=nz(5,.22,2);warp2=nz(22,.12,2,3.)
    uu=ma('ADD',u,ma('MULTIPLY_ADD',r1,.16,-.08));vv=ma('ADD',v,ma('MULTIPLY_ADD',r2,.10,.035))
    rr=ma('SQRT',ma('ADD',ma('MULTIPLY',uu,uu),ma('MULTIPLY',vv,vv)))
    rr=ma('ADD',rr,ma('MULTIPLY',ma('SUBTRACT',warp,.5),.11));rr=ma('ADD',rr,ma('MULTIPLY',ma('SUBTRACT',warp2,.5),.012));rr=ma('ADD',rr,ma('MULTIPLY',al,.012))
    ring=ma('FRACT',ma('MULTIPLY',rr,P[4]))
    g=ramp(t,[(0,P[0]),(.45,P[0]),(.8,P[1]),(.93,P[2]),(1,P[0])]);L.new(ring,g.inputs[0])
    fib=nz(150,.03,3,7.);big=nz(3.2,.35,4,11.)
    hs=N.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.84
    val=ma('MULTIPLY',ma('MULTIPLY_ADD',fib,.9,.52),ma('MULTIPLY_ADD',big,1.15,.38));val=ma('MULTIPLY',val,ma('MULTIPLY_ADD',r2,.5,.72));L.new(val,hs.inputs['Value']);L.new(g.outputs[0],hs.inputs['Color'])
    grime(t,hs.outputs[0],p,.1,.28)
    smu=nz(7,1.,5,19.);L.new(ma('MULTIPLY_ADD',ma('SUBTRACT',smu,.5),.55,P[3]+.06),p.inputs['Roughness'])
    bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.35;bu.inputs['Distance'].default_value=.0022;L.new(ma('SUBTRACT',ma('MULTIPLY',fib,.7),ma('MULTIPLY',ring,.35)),bu.inputs['Height']);L.new(bu.outputs[0],p.inputs['Normal'])
    M[n]=m;return m
def mottled(''')
# ---- 灰泥：抽菸、油煙燻黃，越高越深，牆角髒
rep("LW=(1.25,",'''def _pl():
    m=plaster;t=m.node_tree;N=t.nodes;L=t.links;p=N['Principled BSDF'];s=p.inputs['Base Color'].links[0].from_socket
    gp=N.new('ShaderNodeNewGeometry');sp=N.new('ShaderNodeSeparateXYZ');L.new(gp.outputs['Position'],sp.inputs[0])
    nz=N.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.7;nz.inputs['Detail'].default_value=7;L.new(gp.outputs['Position'],nz.inputs['Vector'])
    a=N.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=1.5;L.new(nz.outputs[0],a.inputs[0]);L.new(sp.outputs[2],a.inputs[2])
    r=ramp(t,[(0,'#f2eeea'),(.45,'#cfc0ab'),(1,'#62503c')]);mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=1.6;mr.inputs[2].default_value=3.7;L.new(a.outputs[0],mr.inputs[0]);L.new(mr.outputs[0],r.inputs[0])
    mx=N.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;L.new(s,mx.inputs[6]);L.new(r.outputs[0],mx.inputs[7]);grime(t,mx.outputs[2],p,.3,.35)
_pl()
LW=(1.25,''')
# ---- 椅子都被人拉過
rep('R4,R2=(-1.35','''_ch=chair;_J=random.Random(23)
def chair(cx,cy,a=0,flip=None):
    if flip:return _ch(cx,cy,a,flip)
    return _ch(cx+_J.uniform(-.05,.05),cy+_J.uniform(-.16,.05)*(1 if abs(a)>1.5 else -1),a+_J.gauss(0,.27),None)
R4,R2=(-1.35''')
rep("bench(-.5,yy+.67,1.9)\n    for k,xx in enumerate((-1.13,-.5,.13)):","bench(-.5,yy+.67,1.9)\n    for k,xx in enumerate((-1.13,-.5,.13)):",1)
# 大圓球 -> 先全部不掛，後面自己掛小燈泡
rep("def globe(x,y,z,e,r=.105):","def globe(x,y,z,e,r=.105):return\ndef globe_(x,y,z,e,r=.105):")
# 整片短冊拿掉，後面自己貼
rep("for c in COUNTERS:group(lambda:strips(","for c in ():group(lambda:strips(")
kill("strips((2.45,YB-.055,2.69)")
for k in("strips((XL+.045,3.47,2.12)","strips((XL+.045,5.12,2.12)","strips((XL+.045,1.2,2.66)","strips((XL+.045,3.47,2.66)","strips((XR-.045,4.9,2.12)"):kill(k)
# 窗外光點球 -> 後面放真的對街
rep("if VIEW!='plan':quad((XL-.75,yc+.5,zc+.1)","if 0:quad((XL-.75,yc+.5,zc+.1)")
# 門口亮黃板 -> 暗的裡間，暖簾放長
rep("emit('door','#c57a34',.35)","mat('door','#1a0f08',.8)")
rep("quad((nx,YB-.18,1.8),.86,.44,nm,curl=.05)","quad((nx,YB-.18,1.8),.86,.44,nm,curl=.03);[quad((nx-.43+.215*(q+.5),YB-.185+.004*(q%2),1.335),.205,.5,mottled('indigo','#16233f','#22345a',30,.95,.4,.002),(.04*(q%2),0,0),curl=.05) for q in range(4)]")
rep("def sudare(y0,y1,z0,z1,roll=0):","def sudare(y0,y1,z0,z1,roll=0):\n    roll=1;z0=max(z0,1.96 if y0<0 else 2.12)")
for a,b in(("('#6b441f','#a8773b')","('#2f1c0d','#5a3b1c')"),("('#7d5427','#c39550')","('#3a2411','#6b4823')"),("('#4d2f16','#80552a')","('#22140a','#452b14')"),("('#8f6430','#d0a762')","('#4a3017','#7d5a30')")):rep(a,b)
rep("WARM='#ffcc92'","mat('wire','#0d0a08');WARM='#ffcc92'")
kill('mug(.40,-.13');kill('oshi(-.36');kill('bench(TX,.80');rep('strips((XL+.045,5.12,2.66)','0 and strips((XL+.045,5.12,2.66)');rep('foam=.027','foam=.019')
rep('chop(.07,-.3,.02)','chop(.0,-.31,-.16)')
rep('# ---------- 竹簾 ----------','''_ch(-1.05,.84,-.16);_ch(-.28,.93,.22);_ch(.5,1.16,-.62)
# ---------- 竹簾 ----------''')
rep("plaster=mottled('plaster','#8d775a','#bfa883'","plaster=mottled('plaster','#857767','#b5a892'")
rep('for x in(.75,1.35,1.95):stool','''_st=stool
def stool(x,y):_st(x+_J.uniform(-.07,.07),y+_J.uniform(-.09,.09))
for x in(.75,1.35,1.95):stool''')
rep("glass('pane','#dfeaf2',.03,1.1)","glass('pane','#dfeaf2',.11,1.1)");rep('img(ART+tex,1.5)','img(ART+tex,.75)')
sys.argv=['scene.py','seat',W_,SPP_,OUT_];__file__=HERE+'/scene.py'
exec(compile(head,'h','exec'))
for o in list(C.objects):
    if o.type=='LIGHT':bpy.data.objects.remove(o)
bpy.data.objects.remove(e)
import numpy as np
T=.72;Q=random.Random(5)
p=open(HERE+'/props.py').read();DET=[0]
exec(compile(open(HERE+'/room_add.py').read(),'add','exec'))
if CAM!='seat':
    a,b,f={'bar':((1.35,1.9,1.5),(1.5,8,1.15),74),'walk':((1.3,-1.9,1.55),(.9,4,1.15),80),'wall':((1.2,2.4,1.45),(-1.6,4.4,1.45),74),'right':((1.2,-.9,1.55),(6.9,3.4,1.15),78)}[CAM]
    co.location=a;co.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler();cam.angle=math.radians(f);cam.dof.use_dof=False
W,SPP,OUT=int(W_),int(SPP_),OUT_;arg=['seat',W_,SPP_,OUT_,os.environ.get('EV','.5')]
exec(compile(TAIL_,'r','exec'))
