# 能吃喝的餐點、熟客桌上的東西（walk_bake.py 在場景建好後執行）。
# 每一樣都拆開標名字（餐點/零件），走動版才能一口一口少掉。放在房間外另外打光，烘好再搬到桌上。
DET[0]=1;PROP={}
def boxof(o):
    b=np.array([o.matrix_world@Vector(v) for v in o.bound_box]);return b.min(0),b.max(0)
bpy.context.view_layer.update()
# 騰出主座面前的桌面；拿掉會擋住廚師臉的高酒瓶（連瓶蓋、酒標）
allb=[(o,*boxof(o)) for o in C.objects if o.type in('MESH','CURVE')]
tall=[((a+b)/2) for o,a,b in allb if 1.15<a[2]<1.23 and b[2]-a[2]>.24 and (b-a)[:2].max()<.14 and 2.9<(a+b)[0]/2<5.1 and 2.5<(a+b)[1]/2<6.3]
gone=0
for o,a,b in allb:
    c=(a+b)/2
    if -.12<c[0]<.56 and -.46<c[1]<-.065 and a[2]>.715 and c[2]<1 or a[2]>1.15 and c[2]<1.9 and any(np.hypot(*(c-t)[:2])<.05 for t in tall):
        for ch in list(o.children):bpy.data.objects.remove(ch)
        bpy.data.objects.remove(o);gone+=1
print('removed',gone,'bottles',len(tall))
# 熟客桌上
def yplate(x,y,a=0):
    lathe((x,y,T),[(0,.006),(.07,.004),(.078,0),(.083,.005),(.112,.016),(.125,.023),(.121,.025),(.105,.019),(.078,.012),(0,.011)],pm,56,.006)
    for q,d in enumerate((-.036,.002,.038)):skewer(x+.01*q-.01,y+d,T+.027,a+.05*q,.18)
def ebowl(x,y):
    dish(x,y,[(0,.004),(.045,.0),(.047,.008),(.072,.03),(.09,.055),(.093,.06),(.089,.06),(.07,.034),(0,.022)],bowlm)
    for i in range(20):a=R.random()*6.28;lv=i/24;r=.055*math.sqrt(R.random())*(1.05-.5*lv);podm((x+r*math.cos(a),y+r*math.sin(a),T+.045+lv*.045),(R.uniform(-.5,.5),R.uniform(-.4,.4),R.random()*6.28))
for x,y,f,a in((-1.02,3.0,.75,.4),(-.38,3.02,.5,.2),(.26,2.99,.9,-.3),(-1.0,5.3,.6,.3),(-.37,5.32,.85,.1),(6.62,3.98,.7,2.5),(7.18,3.97,.5,.5),(6.9,2.14,.8,2.4)):mug(x,y,f,a)
mug(3.17,4.55,.7,-2,1.03);mug(4.83,3.62,.55,1.2,1.03)
yplate(-.72,2.93,.2);ebowl(-.02,2.86);yplate(-.7,5.15,-.1);ebowl(6.9,3.72);yplate(7.06,1.94,.4)
# 光影打在房間外（x 8.1～8.9），底下墊一塊木板讓反光像在桌上
PX=8.5
def tag(name,fn):
    bf=set(C.objects);fn()
    for o in set(C.objects)-bf:PROP[o.name]=name
bd=set(C.objects);box((PX,1.1,T-.02),(.7,3.6,.04),wood('table','y'),0)
for o in set(C.objects)-bd:PROP[o.name]='-'
for y in(-.4,.5,1.4,2.3):light('AREA',(PX-.15,y,2.1),9,WARM,.45)
def at(i):return PX,-.35+i*.55
# 生啤酒
x,y=at(0);bf=set(C.objects);mug(x,y,.97,-.5)
for o in set(C.objects)-bf:
    n=re.sub(r'\.\d+$','',o.data.materials[0].name);PROP[o.name]='beer/'+({'beer':'liquid','foam':'foam'}.get(n,'glass'))
# 熱清酒：備前燒酒壺、豬口
x,y=at(1)
tag('sake/bottle',lambda:_lathe((x-.055,y+.02,T),[(0,0),(.034,0),(.04,.012),(.045,.05),(.04,.085),(.02,.115),(.0145,.135),(.021,.155),(.017,.155),(.011,.137),(0,.136)],bz,40,.012))
tag('sake/cup',lambda:_lathe((x+.045,y-.03,T),[(0,0),(.014,0),(.0145,.004),(.024,.03),(.026,.038),(.0235,.038),(.014,.009),(0,.008)],bz,36,.012))
tag('sake/liquid',lambda:_lathe((x+.045,y-.03,T),[(0,.0315),(.0222,.0315)],mat('sakeliq','#d9cfa6',.05,Coat_Weight=.6),28))
# 烤雞串：三串
x,y=at(2)
def spec(c):return _lathe(*c)
tag('yakitori/plate',lambda:_lathe((x,y,T),[(0,.006),(.08,.004),(.085,0),(.09,.005),(.118,.017),(.131,.024),(.127,.026),(.11,.02),(.085,.012),(0,.011)],pm,52,.006))
def sk(s,cy,a,L=.19):
    d=Vector((math.cos(a),math.sin(a),0));u=Vector((-d.y,d.x,0));p=Vector((x,cy,T+.027))
    tag(f'yakitori/s{s}',lambda:cyl(p-d*L*.5,p+d*L*.66,.0017,stk,8))
    for i in range(7):
        c=p+d*(-L*.44+i*.0248);g=f'yakitori/s{s}{"a" if i<4 else "b"}'
        if i%2==0:tag(g,lambda:_blob(c,(.0155,.0175,.0142),meat,.22,3.2,3,(R.uniform(-.4,.4),0,a+R.uniform(-.3,.3))))
        else:tag(g,lambda:(_cylh(c-u*.0165,c+u*.0165,.0078,neg[(i//2)%2],16),_blob(c+Vector((0,0,.0065)),(.006,.01,.003),mat('char','#3a2208',.5),.3,4,2,(0,0,a))))
_cylh=cyl
sk(0,y+.042,.06);sk(1,y,-.02);sk(2,y-.042,-.1)
# 毛豆
x,y=at(3)
tag('edamame/bowl',lambda:_lathe((x,y,T),[(0,.004),(.045,0),(.047,.008),(.07,.028),(.088,.052),(.092,.058),(.088,.058),(.07,.033),(0,.02)],bowlm,48,.004))
for i in range(24):
    a=R.random()*6.28;lv=i/28;r=.054*math.sqrt(R.random())*(1.05-.5*lv)
    tag(f'edamame/{(23-i)//4}',lambda:podm((x+r*math.cos(a),y+r*math.sin(a),T+.042+lv*.05),(R.uniform(-.5,.5),R.uniform(-.4,.4),R.random()*6.28)))
# 炸雞塊：麵衣凹凸、檸檬角、高麗菜絲
x,y=at(4);kara=mottled('kara','#7a3c10','#d39a46',30,.55,.6,.003)
tag('karaage/plate',lambda:_lathe((x,y,T),[(0,.005),(.07,.003),(.075,0),(.08,.005),(.108,.018),(.118,.025),(.114,.027),(.098,.02),(.075,.011),(0,.01)],CER[0],52,.004))
for i,(a,b,c) in enumerate(((-.036,.022,.03),(.022,.034,.03),(.036,-.022,.03),(-.018,-.032,.03),(.0,.004,.058))):
    def f():
        _blob((x+a,y+b,T+c),(.031,.0255,.0225),kara,.13,3.4,4,(R.uniform(-.4,.4),R.uniform(-.3,.3),R.random()*6))
        for q in range(16):
            v=Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.3,1))).normalized();_blob((x+a+v.x*.028,y+b+v.y*.023,T+c+v.z*.02),(.0075,.006,.0045),kara,.3,4,2,(R.random()*3,0,R.random()*6))
    tag(f'karaage/{4-i}',f)
def side():
    for i in range(34):
        a=R.uniform(1.9,3.5);r=R.uniform(.062,.09);tube([(x+r*math.cos(a)+R.uniform(-.018,.018),y+r*math.sin(a)+R.uniform(-.018,.018),T+.02+R.uniform(0,.018)) for _ in range(4)],.0012,mat('kyab%d'%(i%2),('#cfe0a0','#e8efcf')[i%2],.5))
    w=bpy.data.meshes.new('lem');n=14;r=.026;vs=[(0,-.0,0)];V_=[(0,-r,0),(0,r,0)]
    for k in range(n+1):
        t=math.pi*k/n
        for q in(-.5,0,.5):V_.append((r*math.sin(t)*math.sin(q*1.1),-r*math.cos(t),r*math.sin(t)*math.cos(q*1.1)))
    F=[]
    for k in range(n):
        i=2+k*3
        for q in(0,1):F.append((i+q,i+q+1,i+q+4,i+q+3))
        F.append((0 if k<1 else i,i+3,1)) if 0 else None
    w.from_pydata(V_,[],F);obj(w,lem,(x+.07,y+.052,T+.016),(.5,1.2,.9),True)
    for s_ in(-.55,.55):
        m3=bpy.data.meshes.new('lemf');m3.from_pydata([(0,-r,0),(0,r,0)]+[(r*math.sin(math.pi*k/n)*math.sin(s_),-r*math.cos(math.pi*k/n),r*math.sin(math.pi*k/n)*math.cos(s_)) for k in range(n+1)],[],[(0,2+k,3+k) if k<n else (0,1,2) for k in range(n)]);obj(m3,mat('lemflesh','#f6e27a',.25,Coat_Weight=.5),(x+.07,y+.052,T+.016),(.5,1.2,.9))
tag('karaage/plate',side)
# 玉子燒：四片，切面看得到一層一層
x,y=at(5);egg=mottled('egg','#e0a32a','#f4cf5c',22,.4,.3,.002)
tag('tamago/plate',lambda:(box((x,y,T+.008),(.25,.125,.012),mat('tplate','#26302f',.3,Coat_Weight=.4),.005),box((x,y,T+.002),(.2,.08,.006),mat('tplate','#26302f',.3),0)))
for i in range(4):
    cx=x-.072+i*.036;a=(.0,.02,-.03,.28)[i]
    def f():
        _box((cx,y,T+.034),(.0285,.072,.038),egg,.011,(0,0,a),4)
        for sd in(-1,1):
            pts=[];
            for k in range(34):
                t=k/33;ang=t*4.4*math.pi;ry=.031*(1-.82*t);rz=.0145*(1-.82*t);p=Vector((sd*.01445,ry*math.cos(ang),rz*math.sin(ang)));pts.append((cx+p.x*math.cos(a)-p.y*math.sin(a),y+p.x*math.sin(a)+p.y*math.cos(a),T+.034+p.z))
            o=_tube(pts,.0006,mat('eggline','#a86a1a',.5));o.data.bevel_resolution=0;o.data.resolution_u=1
    tag(f'tamago/{3-i}',f)
def oro():
    _blob((x+.1,y-.032,T+.024),(.018,.017,.014),mat('daikon','#f1efe6',.6),.3,5,4);_blob((x+.1,y-.032,T+.036),(.005,.005,.003),mat('soyd','#3a1c0c',.2),.2,3,2)
tag('tamago/plate',oro)
ORIGIN={n:[PX,-.35+i*.55,T] for i,n in enumerate(('beer','sake','yakitori','edamame','karaage','tamago'))}
DET[0]=0
# 桌面上已經有東西的地方，上菜時要避開
bpy.context.view_layer.update();STUFF=[]
for o in C.objects:
    if o.type not in('MESH','CURVE') or o.name in PROP:continue
    a,b=boxof(o);w=(b-a)[:2].max()
    for h in(.72,.925,1.03):
        if abs(a[2]-h)<.022 and w<.34 and b[2]-h>.008:STUFF.append([round(float((a+b)[0]/2),3),round(float((a+b)[1]/2),3),round(float(w/2),3)])
