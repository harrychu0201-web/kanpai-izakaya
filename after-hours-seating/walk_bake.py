# 把效果圖場景（scene.py）做成手機可走動版：精簡面數 → Cycles 烘出每個頂點的光 → 輸出壓縮檔
# 用法：python3 walk_bake.py <輸出資料夾> <取樣數>（先跑 walktex.py 到同一個資料夾）
import sys,os,json,gzip,re,time
import numpy as np
OUTD=sys.argv[1];NS=int(sys.argv[2]);HERE=os.path.dirname(os.path.abspath(__file__))
src=open(HERE+'/scene.py').read()
def r(a,b,n=1):
    global src
    assert src.count(a)==n,(src.count(a),a);src=src.replace(a,b)
def cut(a,b,new=''):
    global src
    assert src.count(a)==1,(src.count(a),a);i=src.index(a);j=src.index(b,i);src=src[:i]+new+src[j:]
r("# ---------- 房間 ----------","""DET=[0];SEATS=[];RECTS=[]
_box,_lathe,_quad,_blob,_tube=box,lathe,quad,blob,tube
def box(c,s,m,bev=.006,rot=(0,0,0),seg=2):
    if DET[0]:return _box(c,s,m,bev,rot,1)
    return _box(c,s,m,bev if bev>=.01 else 0,rot,1)
def lathe(c,prof,m,n=40,wob=0,rot=(0,0,0)):
    if prof[0][0]==0 and prof[-1][0]==0 and prof[0][1]>prof[-1][1]:prof=prof[::-1]
    k=.62 if DET[0] else .42;rm=max(p[0] for p in prof);hh=max(p[1] for p in prof)-min(p[1] for p in prof)
    if not DET[0] and (rm>.045 and hh>.3 or .045<rm<.07 and hh<.03):k=.8 if hh>.3 else .6
    return _lathe(c,prof,m,max(6,round(min(n,44)*k)),wob,rot)
def quad(c,w,h,m,rot=(0,0,0),curl=0,nx=10):return _quad(c,w,h,m,rot,curl,min(nx,4))
def blob(c,s,m,amp=.15,freq=3,sub=3,rot=(0,0,0)):return _blob(c,s,m,amp,freq,max(1,min(sub,2) if DET[0] else sub-1),rot)
def tube(pts,r,m,cyclic=False):o=_tube(pts,r,m,cyclic);o.data.bevel_resolution=2 if DET[0] else 1;o.data.resolution_u=2;return o
# ---------- 房間 ----------""")
cut("x=XL-.1\nwhile x<XR:   # 地板","plaster=","""
me=bpy.data.meshes.new('floor');NX,NY=112,140;me.from_pydata([(XL+(XR-XL)*i/NX,YF+(YB-YF)*j/NY,0) for j in range(NY+1) for i in range(NX+1)],[],[(j*(NX+1)+i,j*(NX+1)+i+1,(j+1)*(NX+1)+i+1,(j+1)*(NX+1)+i) for j in range(NY) for i in range(NX)]);obj(me,mottled('floor','#29241f','#4a4139',7,.42))
""") if "x=XL-.1\nwhile x<XR:   # 地板" in src else cut("while x<XR:   # 地板","plaster=","""pass
me=bpy.data.meshes.new('floor');NX,NY=112,140;me.from_pydata([(XL+(XR-XL)*i/NX,YF+(YB-YF)*j/NY,0) for j in range(NY+1) for i in range(NX+1)],[],[(j*(NX+1)+i,j*(NX+1)+i+1,(j+1)*(NX+1)+i+1,(j+1)*(NX+1)+i) for j in range(NY) for i in range(NX)]);obj(me,mottled('floor','#29241f','#4a4139',7,.42))
""")
r("if VIEW!='plan':quad((XL-.75,yc+.5,zc+.1),3.4,2.3,img(ART+'night.webp',1.7)","if 1:quad((XL-.75,yc+.75,zc+.1),6.4,3.2,img(TEX+'alley.png',.8)")
r("for i in range(230):","for i in range(0):");r("for i in range(22):\n    yy=","for i in range(0):\n    yy=")
r("TX,TW=-.33,2.2","""_table,_bench,_chair=table,bench,chair
def table(cx,cy,w,d,h=.72):RECTS.append((cx,cy,w,d));return _table(cx,cy,w,d,h)
def bench(cx,cy,w,back=0):
    RECTS.append((cx,cy,w,.34));n=max(1,round(w/.55))
    for i in range(n):SEATS.append((cx-w/2+w/n*(i+.5),cy,1.24,0 if cy<-.5 else math.pi,'b'))
    return _bench(cx,cy,w,back)
def chair(cx,cy,a=0,flip=None):
    if not flip:RECTS.append((cx,cy,.36,.36));SEATS.append((cx,cy,1.24,math.pi-a,'c'))
    return _chair(cx,cy,a,flip)
TX,TW=-.33,2.2""")
r("for x in(.75,1.35,1.95):stool","""_stool=stool
def stool(x,y):RECTS.append((x,y,.3,.3));SEATS.append((x,y,1.4,None,'s'));return _stool(x,y)
for x in(.75,1.35,1.95):stool""")
r("# ---------- 桌上 ----------","DET[0]=1\n# ---------- 桌上 ----------")
r("# 酒樽立飲桌","DET[0]=0\n# 酒樽立飲桌")
r("for i in range(50):b=R.random()","for i in range(0):b=R.random()")
cut("cam=bpy.data.cameras.new('c')","# ---------- 入口","")
cut("S.render.engine='CYCLES'","cy.max_bounces","S.render.engine='CYCLES';cy=S.cycles\n")
src=src[:src.index("S.render.resolution_x=W")]
r("cuts=9,use_grid_fill","cuts=4,use_grid_fill");r("def wrap(c,r,h,m,rot=0,n=24","def wrap(c,r,h,m,rot=0,n=8");r("vs=[];fs=[];uv=[];K=8","vs=[];fs=[];uv=[];K=2;n=16 if r>.045 else 8")
r("z+j*.0095),[(0,.003),(rr*.6,0),(rr,.013),(rr*1.02,.016),(rr*.62,.006),(0,.006)],m,32)","z+j*.0095),[(0,.003),(rr*.6,0),(rr,.013),(rr*1.02,.016),(rr*.62,.006),(0,.006)] if j==n-1 else [(rr*.6,0),(rr,.013),(rr*1.02,.016),(rr*.9,.0125)],m,32)")
if 'lantern(' in src:src=src.replace("n=60;K=66","n=30;K=24")
src=src.replace("me=bpy.data.meshes.new('st')","me=bpy.data.meshes.new('st')").replace("vs=[];fs=[];uv=[];K=4;last=-1","vs=[];fs=[];uv=[];K=2;last=-1")
src=src.replace("n=14;K=26;vs=[]","n=8;K=14;vs=[]")
sys.argv=['x','walk','10','1','x'];__file__=HERE+'/scene.py'
head=src;exec(compile(open(HERE+'/roomify.py').read().replace("rep(\"if VIEW!='plan':quad((XL-.75,yc+.5,zc+.1)","0 and rep(\""),'roomify','exec'));src=head
T0=time.time();exec(compile(src,'scene','exec'))
# 燈、牆上和桌上的新東西：room_add.py；窗外改貼 alley.png（window.py）
for o in list(C.objects):
    if o.type=='LIGHT':bpy.data.objects.remove(o)
T=.72;Q=random.Random(5);BULBS=[];DET[0]=1
ra=open(HERE+'/room_add.py').read();i=ra.index('# ---------- 窗外');j=ra.index('# ---------- 牆：');ra=ra[:i]+"light('AREA',(XL+.1,yc,zc),6,'#7fa0d8',.9,(0,-math.pi/2,0))\n"+ra[j:]
os.environ.setdefault('BR','1.35');exec(compile(ra,'room_add','exec'));DET[0]=0
exec(compile(open(HERE+'/props.py').read(),'props','exec'));print('built',len(C.objects),time.time()-T0,flush=True)
bpy.context.view_layer.update()
# ---------- 蒐集網格 ----------
dg=bpy.context.evaluated_depsgraph_get()
SKIP={'fog','pane','fglass','frost','drop','bub','grout'};hidden=[]
PN=['']+sorted({v for v in PROP.values() if v!='-'});G=[]
P,Nn,UV,CO,SAM,BK=[],[],[],[],[],[]   # 每個三角形角
Gl=[]
keys={};IMG={}
def key(k):return keys.setdefault(k,len(keys))
lum=lambda c:np.array(lin(c)[:3])
MOT={'plaster':'plaster','cush':'cloth'}
rs=np.random.default_rng(3);srcR=re
def info(m):
    n=m.name;p=m.node_tree.nodes['Principled BSDF'] if 'Principled BSDF' in m.node_tree.nodes else None
    return n,p
RAMP={}
for m in bpy.data.materials:
    for nd in m.node_tree.nodes:
        if nd.type=='VALTORGB':RAMP[m.name]=[np.array(e.color[:3]) for e in nd.color_ramp.elements]
LEN={'plaster':.17,'ceil':.28,'bar':.14,'table':.16,'panel':.3,'dark':.3}
tot=0
for o in list(C.objects):
    if o.type not in('MESH','CURVE') or not o.data.materials:continue
    m=o.data.materials[0];n,p=info(m);bn=re.sub(r'\.\d+$','',n)
    if bn in SKIP:o.hide_render=True;continue
    if PROP.get(o.name)=='-':continue
    ev=o.evaluated_get(dg);me=ev.to_mesh();mw=np.array(o.matrix_world)
    isw=n.startswith('w_');kind=n.split('_')[1] if isw else bn
    L=LEN.get('plaster' if bn=='plaster' else kind,.4)
    if isw and kind=='table' and o.location.z>.6 and abs(o.location.y)<.5 and o.location.x<.8 and not o.parent:L=.07
    smooth=len(me.polygons)>0 and me.polygons[0].use_smooth
    bm=bmesh.new();bm.from_mesh(me)
    if bn!='floor' and not smooth:
        for _ in range(8):
            e=[q for q in bm.edges if q.calc_length()>L]
            if not e:break
            bmesh.ops.subdivide_edges(bm,edges=e,cuts=1,use_grid_fill=True)
    bmesh.ops.triangulate(bm,faces=bm.faces[:]);m2=bpy.data.meshes.new('x');bm.to_mesh(m2);bm.free();ev.to_mesh_clear()
    nl=len(m2.loops)
    if not nl:continue
    vi=np.empty(nl,np.int32);m2.loops.foreach_get('vertex_index',vi);co=np.empty(len(m2.vertices)*3,np.float32);m2.vertices.foreach_get('co',co);co=co.reshape(-1,3)[vi]
    no=np.empty(nl*3,np.float32);m2.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3)
    R3=mw[:3,:3];pw=co@R3.T+mw[:3,3];nw=no@np.linalg.inv(R3);nw/=np.linalg.norm(nw,axis=1,keepdims=True)+1e-9
    uv=np.zeros((nl,2),np.float32)
    tint=np.ones(3);em=np.zeros(3);gloss=0.;alb=None
    rough=p.inputs['Roughness'].default_value if p else .1;coat=p.inputs['Coat Weight'].default_value if p else 0
    if isw:
        ax=2 if o.data.name.startswith('lathe') else 'xyz'.index(n[-1]);a,b=[q for q in range(3) if q!=ax];an=np.abs(no)
        end=an[:,ax]>.7;uv[:,0]=np.where(end,co[:,a],co[:,ax]);uv[:,1]=np.where(end,co[:,b],np.where(an[:,a]>an[:,b],co[:,b],co[:,a]))
        uv=uv/np.array([2.,.5])+rs.random(2);tint=np.ones(3)*rs.uniform(.78,1.16);k='w_'+kind;gloss={'table':.5,'bar':.75,'dark':.3,'ceil':.2,'panel':.35}.get(kind,.25)
    elif bn=='plaster':
        an=np.abs(nw);uv[:,0]=np.where(an[:,0]>.6,pw[:,1],pw[:,0])/2.4;uv[:,1]=pw[:,2]/2.4;k='plaster';gloss=.05;wv=sum(np.sin(pw@np.array(f)+h) for f,h in(((2.1,1.7,.6),0),((1.1,-3.3,1.9),2),((5.2,4.1,3.),4)))/3;h_=np.clip((pw[:,2]+.45*wv-1.1)/1.9,0,1)[:,None];alb=(1-h_)*np.array(lin('#f0ebe4')[:3])+h_*np.array(lin('#75624a')[:3])
    elif bn=='floor':uv=pw[:,:2]/1.2;k='floor';wv=sum(np.sin(pw@np.array(f)+h) for f,h in(((1.3,.9,0),0),((-.8,2.2,0),2),((3.1,1.7,0),4),((2.3,-3.6,0),1)))/4;gloss=.55;alb=np.repeat((.82+.3*wv)[:,None],3,1)
    elif bn.startswith('cush'):
        uv=co[:,:2]/.22+rs.random(2);k='cloth';tint=np.ones(3)*rs.uniform(.85,1.15)
    elif n.startswith(('i_','pp')) and any(x.type=='TEX_IMAGE' for x in m.node_tree.nodes):
        q=np.empty(nl*2,np.float32);m2.uv_layers[0].data.foreach_get('uv',q);uv=q.reshape(-1,2)
        ip=[x for x in m.node_tree.nodes if x.type=='TEX_IMAGE'][0].image.filepath;ip=os.path.realpath(ip);k='strips' if ip.endswith('strips.png') else 'atlas'
        if k=='atlas':IMG.setdefault(ip,len(IMG));uv=uv+np.array([IMG[ip]*10,0])
        em=np.ones(3)*p.inputs['Emission Strength'].default_value*(p.inputs['Emission Color'].is_linked)
        for nd in m.node_tree.nodes:
            if nd.type=='MIX' and nd.blend_type=='MULTIPLY':tint=np.array(nd.inputs[7].default_value[:3])
        if 'lan_sake' in ip:lz=(co[:,2]-co[:,2].min())/np.ptp(co[:,2]);em=em*(.38+1.05*np.exp(-((lz-.42)/.3)**2))[:,None]
    elif bn=='thin' or bn.startswith('g') and p and p.inputs['Transmission Weight'].default_value>.5:k='glass';gloss=1
    elif bn=='coal':k='coal';em=np.ones(3)
    else:
        k='solid'
        if n in RAMP:
            c=RAMP[n];t=rs.random((nl//3,1)) if bn in('meat','leaf','kara','egg') else np.full((nl//3,1),rs.uniform(.3,.7));alb=np.repeat(c[0]*(1-t)+c[-1]*t,3,0)
            if bn in('meat','kara'):h=np.sin(pw*np.array([410,370,520])).sum(1,keepdims=True)*.5;alb=c[0]+(c[-1]-c[0])*np.clip(.5+.4*h,0,1)
        else:tint=np.array(p.inputs['Base Color'].default_value[:3])
        s=p.inputs['Emission Strength'].default_value
        if s>0:em=np.array(p.inputs['Emission Color'].default_value[:3])*s
        if bn=='beer':tint=tint*.5;em=em*.8
        gloss=max(0,min(1,(.75-rough)*1.3+coat*.4))
        if p.inputs['Metallic'].default_value>.3:gloss=1
    keep=np.ones(nl//3,bool);cen=pw.reshape(-1,3,3).mean(1);fn=np.cross(pw[1::3]-pw[0::3],pw[2::3]-pw[0::3]);ar=np.linalg.norm(fn,axis=1);fn/=ar[:,None]+1e-12
    keep&=ar>1e-9;keep&=~((cen[:,2]<.012)&(fn[:,2]<-.5))
    if bn=='plaster':
        for ax_,lo,hi in((0,XL,XR),(1,YF,YB)):keep&=~((cen[:,ax_]<lo-.03)&(fn[:,ax_]<-.5));keep&=~((cen[:,ax_]>hi+.03)&(fn[:,ax_]>.5))
        keep&=np.abs(fn[:,2])<.5
    if kind=='ceil' and isw and o.location.z>2.7:keep&=fn[:,2]<-.5
    K=np.repeat(keep,3)
    if not K.any():continue
    d=np.repeat(cen,3,0)-pw;ln=np.linalg.norm(d,axis=1,keepdims=True)+1e-9;sm=pw+d/ln*np.minimum(ln*.22,.018)+nw*.0025
    albf=np.broadcast_to(tint,(nl,3)) if alb is None else alb
    P.append(pw[K]);Nn.append(nw[K]);UV.append(uv[K]);SAM.append(sm[K]);CO.append(np.concatenate([albf,np.broadcast_to(em,(nl,3)),np.full((nl,1),gloss)],1)[K]);BK.append(np.full(K.sum(),key(k)));tot+=K.sum()//3;G.append(np.full(K.sum(),PN.index(PROP.get(o.name,''))))
    bpy.data.meshes.remove(m2)
P,Nn,UV,SAM,CO,BK,G=[np.concatenate(a) for a in(P,Nn,UV,SAM,CO,BK,G)]
q=np.concatenate([np.round(P*4000),np.round(Nn*40),np.round(UV*4096),np.round(CO*200),BK[:,None],G[:,None]],1).astype(np.int32)
q=np.ascontiguousarray(q);vw=q.view(np.dtype((np.void,q.dtype.itemsize*q.shape[1]))).ravel()
_,first,inv=np.unique(vw,return_index=True,return_inverse=True);inv=inv.ravel()
V=len(first);print('tris',tot,'verts',V,'batches',{k:int((BK==i).sum()//3) for k,i in keys.items()},'seats',len(SEATS),'rects',len(RECTS),flush=True)
# ---------- 烘光 ----------
E=np.ones((V,3),np.float32)
if NS>0:
    W_=int(np.ceil(np.sqrt(V)));H_=int(np.ceil(V/W_));s=SAM[first];n=Nn[first];a=np.where(np.abs(n[:,2:3])<.9,[[0,0,1.]],[[1.,0,0]]);t=np.cross(a,n);t/=np.linalg.norm(t,axis=1,keepdims=True);b=np.cross(n,t);e=.0008
    co=np.stack([s-t*e-b*e,s+t*e-b*e,s+t*e+b*e,s-t*e+b*e],1).reshape(-1,3).astype(np.float32)
    me=bpy.data.meshes.new('probe');me.vertices.add(V*4);me.vertices.foreach_set('co',co.ravel());me.loops.add(V*4);me.loops.foreach_set('vertex_index',np.arange(V*4,dtype=np.int32));me.polygons.add(V);me.polygons.foreach_set('loop_start',np.arange(0,V*4,4,dtype=np.int32));me.update(calc_edges=True)
    ix=np.arange(V);px,py=ix%W_,ix//W_;u=np.stack([np.stack([(px+dx)/W_,(py+dy)/H_],1) for dx,dy in((0,0),(1,0),(1,1),(0,1))],1).reshape(-1,2).astype(np.float32)
    ul=me.uv_layers.new(name='p');ul.data.foreach_set('uv',u.ravel());po=bpy.data.objects.new('probe',me);C.objects.link(po)
    for v in('camera','diffuse','glossy','transmission','volume_scatter','shadow'):setattr(po,'visible_'+v,False)
    bm_=bpy.data.materials.new('pm');bm_.use_nodes=True;im=bpy.data.images.new('bk',W_,H_,float_buffer=True,alpha=False);im.colorspace_settings.name='Non-Color';nd=bm_.node_tree.nodes.new('ShaderNodeTexImage');nd.image=im;bm_.node_tree.nodes.active=nd;me.materials.append(bm_)
    for g in bpy.data.objects:
        if g.type=='MESH' and g.data.materials and re.sub(r'\.\d+$','',g.data.materials[0].name) in('thin','gup'):g.hide_render=True
    cy.samples=NS;cy.use_adaptive_sampling=False;cy.sample_clamp_indirect=3;cy.sample_clamp_direct=0;cy.max_bounces=6
    bpy.context.view_layer.objects.active=po;po.select_set(True);S.render.bake.margin=0
    T0=time.time();bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=0,use_clear=True);print('bake',time.time()-T0,flush=True)
    bf=np.empty(W_*H_*4,np.float32);im.pixels.foreach_get(bf);E=bf.reshape(-1,4)[:V,:3]
    print('irr pct',np.percentile(E,[1,10,50,90,99]))
SE=[]
CR=[]
for x,y,rot,L_,i0,i1 in COUNTERS:
    c_,s_=math.cos(rot),math.sin(rot);a=(x+.25*s_,y-.25*c_);b=(x+L_*c_-.33*s_,y+L_*s_+.33*c_);x0,x1=sorted((a[0],b[0]));y0,y1=sorted((a[1],b[1]));CR.append(((x0+x1)/2,(y0+y1)/2,x1-x0,y1-y0))
CR.append((5.12,.62,.72,.72));RECTS+=CR
for x,y,h,yaw,k in SEATS:
    if yaw is None:
        g=min(((min(max(x,c[0]-c[2]/2),c[0]+c[2]/2),min(max(y,c[1]-c[3]/2),c[1]+c[3]/2)) for c in CR),key=lambda g:math.hypot(g[0]-x,g[1]-y));yaw=math.atan2(g[0]-x,g[1]-y)
    SE.append([round(v,3) for v in(x,y,h,yaw)]+[k])
np.savez(OUTD+'/walk.npz',P=P[first],N=Nn[first],UV=UV[first],C=CO[first],B=BK[first],G=G[first],E=E,I=inv.astype(np.uint32).reshape(-1,3))
json.dump(dict(groups=PN,origin=ORIGIN,stuff=STUFF,keys=keys,img=IMG,seats=SE,rects=[[round(float(v),3) for v in c] for c in RECTS],room=[XL,XR,YF,YB,ZC],bulbs=BULBS,posts=[[XS,y,.13,.13] for y in(-1.45,1.11,3.45)],win=LW),open(OUTD+'/walk.json','w'),ensure_ascii=False)
