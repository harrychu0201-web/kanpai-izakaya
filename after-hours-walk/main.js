import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas')
const message=$('message'),act=$('act'),pad=$('pad'),knob=$('knob')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,2,.018,26)
const {PI,sin,cos,abs,min,max,hypot}=Math
let seed=331
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
const clamp=(v,a,b)=>max(a,min(v,b))
const gl=canvas.getContext('webgl2',{alpha:false,antialias:true})
if(!gl)message.textContent='需要支援 WebGL 2 的瀏覽器'
const renderer=new T.WebGLRenderer({canvas,context:gl})
scene.background=new T.Color(0x120a08)
scene.fog=new T.FogExp2(0x25130d,.049)
let quality=1
function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.fov=clamp(2*Math.atan((18/21)/camera.aspect)*180/PI,39,76)
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(min(devicePixelRatio,1.8,Math.sqrt(1550000/innerWidth/innerHeight))*quality)
  renderer.setSize(innerWidth,innerHeight,false)
}
addEventListener('resize',resize)
resize()
const textures={},loader=new T.TextureLoader()
function painted(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2
  return t
}
textures.wood=painted(512,512,(p,w,h)=>{
  p.fillStyle='#efdbc3';p.fillRect(0,0,w,h)
  for(let i=0;i<2300;i++){
    let y=rnd()*h,x=rnd()*w,len=30+400*rnd()
    p.strokeStyle=i%4?'rgba(94,44,12,.064)':'rgba(255,243,207,.27)'
    p.lineWidth=.25+1.55*rnd()
    p.beginPath()
    for(let j=0;j<=len;j+=8)p.lineTo(x+j,y+2*sin((x+j)*.019+y*.04)+sin(j*.043))
    p.stroke()
  }
})
textures.mat=painted(256,256,p=>{
  p.fillStyle='#fff0bb';p.fillRect(0,0,256,256)
  for(let i=0;i<256;i+=4){p.fillStyle='#a97f5260';p.fillRect(i,0,1,256)}
  for(let i=0;i<256;i+=32){p.fillStyle='#96704960';p.fillRect(0,i,256,1)}
})
function radial(rgb,opacity){
  return painted(128,128,p=>{
    let g=p.createRadialGradient(64,64,0,64,64,64)
    for(const [n,a] of [[0,1],[.23,.66],[.55,.25],[1,0]])g.addColorStop(n,'rgba('+rgb+','+a*opacity+')')
    p.fillStyle=g;p.fillRect(0,0,128,128)
  })
}
textures.shadow=radial('20,5,1',.74)
textures.halo=radial('255,151,48',.35)
textures.smoke=radial('255,231,196',.23)
const pending=Object.entries(art).map(async ([k,url])=>{
  const t=await loader.loadAsync(url)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=2
  textures[k]=t
})
// Coordinates follow room.py: east, distance toward the counter, elevation.
const batch=new Map(),walls=[],lamps=[],seats=[]
const dark=0x512b1b,oak=0xab6634,honey=0xe9a060,plaster=0xdeb47c,ink=0x231514
function add(g,x,d,h,c,texture='',yaw=0,full=false){
  if(g.index)g=g.toNonIndexed()
  g.rotateY(-yaw);g.translate(x,h,-d)
  const pos=g.attributes.position,n=g.attributes.normal,colors=new Float32Array(pos.count*3)
  const tone=new T.Color(c)
  for(let i=0;i<pos.count;i++){
    const X=pos.getX(i),Y=pos.getY(i),Z=-pos.getZ(i)
    let light=.145+.09*n.getY(i)
    for(const [lx,ld,lh,power] of lamps){
      const a=lx-X,b=lh-Y,e=Z-ld,r=a*a+b*b+e*e
      const facing=max(0,(a*n.getX(i)+b*n.getY(i)+e*n.getZ(i))/Math.sqrt(.01+r))
      light+=power*(.11+.89*facing)/(.4+r)
    }
    const floor=Z>1.92?-.35:0
    light*=.68+.32*clamp((Y-floor)*3,0,1)
    const edge=Z<1.95?min(1.5-abs(X),Z+1.5,1.95-Z):min(4.6-X,X+1.8,6-Z)
    const ao=.72+.28*clamp(edge*2,0,1)
    const v=full?1:min(light*ao,1.42)
    colors[i*3]=tone.r*v;colors[i*3+1]=tone.g*v*(full?1:.73);colors[i*3+2]=tone.b*v*(full?1:.46)
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  const zone=d>1.96?(d>4.84?'shelf':d>3.45?'counter':'hall'):(abs(x)<.81&&d>-.60&&d<.81&&h<.75?'meal':'booth')
  const id=texture+':'+zone
  if(!batch.has(id))batch.set(id,[])
  batch.get(id).push(g)
}
function box(x,d,h,w,l,t,c=dark,tex='wood',radius=0,yaw=0){
  const cut=min(w,t,l)<.05?.55:.38
  const g=radius?new RoundedBoxGeometry(w,t,l,1,radius):new T.BoxGeometry(w,t,l,Math.ceil(w/cut),Math.ceil(t/cut),Math.ceil(l/cut))
  const uv=g.attributes.uv
  if(tex==='wood'&&t>w&&t>l)for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i),uv.getX(i))
  add(g,x,d,h,c,tex,yaw)
}
function panel(x,d,h,w,t,tex,yaw=0,c=0xffffff,full=false){
  add(new T.PlaneGeometry(w,t,4,4),x,d,h,c,tex,yaw,full)
}
function flat(x,d,h,w,l,tex,yaw=0,c=0xffffff){
  add(new T.PlaneGeometry(w,l,4,4).rotateX(-PI/2),x,d,h,c,tex,yaw,tex==='shadow')
}
const shadow=(x,d,h,w,l)=>flat(x,d,h+.0016,w,l,'shadow')
function cylinder(x,d,h,r,t,c,r2=r,full=false){
  add(new T.CylinderGeometry(r2,r,t,r>.07?28:r<.033?9:12),x,d,h,c,'',0,full)
}
function ball(x,d,h,w,l,t,c,angle=0,full=false){
  add(new T.SphereGeometry(1,w<.01?5:10,w<.01?3:6).scale(w,t,l),x,d,h,c,'',angle,full)
}
function rail(x,d,h,w,l,t,c=dark){box(x,d,h,w,l,t,c)}
function sprite(tex,x,d,h,w,opacity=1){
  const s=new T.Sprite(new T.SpriteMaterial({map:textures[tex],transparent:true,depthWrite:false,opacity,blending:T.AdditiveBlending}))
  s.position.set(x,h,-d);s.scale.setScalar(w);scene.add(s);return s
}
function lantern(x,d,h,r,roof,label){
  cylinder(x,d,(roof+h)/2,.004,roof-h,ink)
  const key=label||'paper'
  if(!textures[key+'Glow']){
    const source=textures[key]?.image
    textures[key+'Glow']=painted(512,256,(p,w,t)=>{
      p.fillStyle='#ffdfaa';p.fillRect(0,0,w,t)
      if(source){
        p.drawImage(source,0,0,w,t)
        p.globalCompositeOperation='screen'
        p.fillStyle='#602008';p.fillRect(0,0,w,t)
        p.globalCompositeOperation='source-over'
      }
      const grad=p.createLinearGradient(0,0,0,t)
      grad.addColorStop(0,'#622700b0');grad.addColorStop(.4,'#fffde108')
      grad.addColorStop(.63,source?'#ff802243':'#fffde19f');grad.addColorStop(1,'#783a0270')
      p.fillStyle=grad;p.fillRect(0,0,w,t)
      p.fillStyle='#6f1b001e'
      for(let i=0;i<t;i+=8)p.fillRect(0,i,w,1.6)
    })
  }
  const shape=[]
  for(let i=0;i<=24;i++){
    const u=i/24
    shape.push(new T.Vector2(r*(.12+.88*sin((.065+.87*u)*PI)**.6),r*(u-.5)*2.36))
  }
  add(new T.LatheGeometry(shape,28),x,d,h,0xffffff,key+'Glow',PI/2,true)
  for(const s of [-1,1])cylinder(x,d,h+s*r*1.19,r*.456,.018,ink)
  sprite('halo',x,d-.025,h,r*7,.94)
}
const block=(x,d,w,l)=>walls.push([x-w/2,x+w/2,d-l/2,d+l/2])
function bake(){
  for(const [id,geos] of batch){
    const tex=id.split(":")[0]
    const g=mergeGeometries(geos)
    const mat=new T.MeshBasicMaterial({map:textures[tex]||null,vertexColors:true,side:T.FrontSide,transparent:tex==='shadow',depthWrite:tex!=='shadow'})
    scene.add(new T.Mesh(g,mat))
    for(const geo of geos)geo.dispose()
  }
  batch.clear()
}
function windowFrame(x,d,h,w,t){
  panel(x,d+.042,h,w,t,'night',0,0xbacfff,true)
  for(const s of [-1,1]){
    rail(x+s*w/2,d,h,.044,.095,t+.08)
    rail(x,d,h+s*t/2,w+.10,.095,.045)
  }
  for(let i=1;i<8;i++)rail(x+(i/8-.5)*w,d,h,.013,.024,t)
  for(let i of [-1,1])rail(x,d,h+i*t/6,w,.024,.013)
  const v=new Float32Array(114*6)
  for(let i=0;i<v.length;i+=6){
    v[i]=x+(rnd()-.5)*(w-.04);v[i+3]=v[i]-.003
    v[i+2]=v[i+5]=-d-.026;v[i+1]=rnd()*t
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(v,3))
  const rain=new T.LineSegments(g,new T.LineBasicMaterial({color:0xb8d6ff,transparent:true,opacity:.36}))
  rain.frustumCulled=false;scene.add(rain)
  effects.push((time,dt)=>{
    for(let i=0;i<v.length;i+=6){
      v[i+1]=h-t/2+((i*.213+time*(.56+(i%13)*.06))%t)
      v[i+4]=max(h-t/2,v[i+1]-.027-i%5*.005)
    }
    g.attributes.position.needsUpdate=true
  })
}
function cushion(x,d,c){
  shadow(x,d,0,.84,.81)
  box(x,d,.043,.51,.51,.083,c,'',.039)
  box(x,d,.041,.514,.514,.009,0xb68749,'',.004)
  ball(x,d,.079,.232,.232,.023,c)
}
function booth(){
  for(const x of [-.75,.75])box(x,.2,-.04,1.494,3.4,.08,0xc9ad6c,'mat')
  for(const x of [-1.47,0,1.47])rail(x,.2,0,.046,3.4,.005,0x333639)
  for(const x of [-1.53,1.53]){
    box(x,.2,1.17,.06,3.4,2.36,plaster,'')
    for(let i=0;i<20;i++)rail(x*.982,-1.415+.17*i,.39,.045,.167,.78,i%3?dark:0x764024)
    for(const h of [.06,.8,1.85,2.26])rail(x*.98,.2,h,.075,3.4,.066)
    for(const d of [-1.46,.1,1.88])rail(x*.976,d,1.16,.092,.1,2.32)
  }
  for(const d of [-1.39,-1.21])for(const x of [-1.42,1.42])shadow(x,d,.002,1.3,1.4)
  rail(0,.2,2.39,3.1,3.44,.08)
  for(const d of [-1.43,-.6,.35,1.3,1.88])rail(0,d,2.29,3,.083,.12)
  // The original camera never saw this rear wall. Timber lattice and woven paper.
  box(0,-1.54,1.16,3.05,.075,2.38,0xa96836,'')
  for(let i=0;i<25;i++)rail(-1.44+i*.12,-1.48,1.14,i%6?.016:.059,.044,2.31)
  for(let i=0;i<=8;i++)rail(0,-1.47,.05+i*.28,3,.052,.023)
  for(const x of [-1,1]){
    rail(x,-1.403,1.08,.47,.042,1.6,dark)
    box(x,-1.374,1.08,.414,.022,1.53,0xd09659,'mat')
    panel(x,-1.353,1.08,.29,1.21,x>0?'strip4':'strip1',PI)
  }
  for(const h of [.15,2.08])rail(0,-1.44,h,3,.05,.25)
  for(let i=0;i<3;i++)panel(-1.469,-.23-i*.29,1.28,.13,.52,'strip'+(5-i),-PI/2)
  panel(-1.469,1.30,1.09,.4,.57,'poster',-PI/2)
  for(let i=0;i<5;i++)panel(1.465,1.5-i*.21,1.28,.144,.58,'strip'+i,PI/2)
  // Leave a clear view through the window from any height.
  rail(-.84,1.99,1.07,1.33,.055,.7)
  rail(-.84,2.026,1.07,1.16,.022,.55,oak)
  for(let i=0;i<6;i++)panel(-1.31+i*.182,2.04,1.07,.118,.459,'strip'+i,PI)
  box(-.825,1.935,.38,1.35,.07,.76,dark)
  box(-.825,1.935,1.835,1.35,.07,1.03,plaster,'')
  box(-1.45,1.935,1.04,.1,.07,.6,dark)
  box(-.445,1.935,1.04,.59,.07,.6,plaster,'')
  rail(-.825,1.9,.741,1.35,.09,.065)
  windowFrame(-1.07,1.896,1.045,.66,.56)
  for(let i=0;i<3;i++)panel(-.50+.115*i,1.89,1,.088,.385,'strip'+[0,2,3][i])
  for(const x of [-.11,1.48])rail(x,1.9,1.17,.115,.13,2.36)
  rail(.68,1.9,1.83,1.54,.11,.11)
  box(.68,1.94,2.16,1.5,.09,.57,plaster,'')
  rail(.47,1.9,0,1.1,.15,.018)
  box(-.11,1.82,1.03,.1,.017,.204,honey)
  panel(-.11,1.81,1.03,.096,.2,'closed',0,0xffecce,true)
  box(1.235,1.92,.885,.51,.045,1.77,0xffc172,'')
  for(let i=0;i<=3;i++)rail(.98+.17*i,1.885,.89,.024,.05,1.78,oak)
  for(let i=0;i<=7;i++)rail(1.235,1.88,.36+i*.2,.52,.034,.018,oak)
  rail(1.235,1.88,.175,.52,.052,.35,oak)
  ball(1.06,1.84,.61,.021,.009,.035,ink)
  box(0,1.88,-.185,3,.08,.37,dark)
  box(.46,2.045,-.265,1.09,.28,.18,oak)
  block(-.81,1.9,1.53,.135);block(1.25,1.9,.54,.135)
  block(-.03,.08,1.66,1.4)
  block(-.47,1.12,.49,.385)
  for(const x of [-.74,.68])for(const d of [-.5,.64])rail(x,d,.18,.072,.072,.36)
  shadow(-.03,.08,.003,2.65,2.2)
  for(const x of [-.74,.68])for(const d of [-.5,.64])shadow(x,d,.003,.52,.5)
  for(const d of [-.395,.07,.545])box(-.03,d,.379,1.66,d<0?.447:d>.3?.467:.477,.042,0xca8043,'wood',.006)
  cushion(-.47,1.18,0x92382b);cushion(.38,1.2,0x394262);cushion(.08,-.99,0x394262)
  seats.push({x:.08,d:-.8,h:.94,yaw:-.0555,pitch:-.186,label:'坐下',range:.85},
    {x:.38,d:1.14,h:.94,yaw:-2.72,pitch:-.28,label:'窗邊坐下',range:.47})
  lantern(-.26,.72,1.215,.135,2.35)
  const elder=new T.Mesh(new T.PlaneGeometry(.91,1.34),new T.MeshBasicMaterial({map:textures.elder,alphaTest:.55,color:0xffcb96,side:T.DoubleSide}))
  elder.position.set(-.47,.54,-1.08);scene.add(elder)
  effects.push(()=>{elder.rotation.y=Math.atan2(camera.position.x+.47,camera.position.z+1.08)})
  supper()
}
function dish(x,d,r,t,color){
  shadow(x,d,.4,r*3.1,r*2.9)
  cylinder(x,d,.4+t/2,r*.53,t,color,r)
  cylinder(x,d,.4+t,r,.0025,0xf5c985)
  cylinder(x,d,.402+t,r*.95,.002,color)
}
function supper(){
  const d=.44
  shadow(0,d,.4,.56,.54)
  box(0,d,.407,.3,.3,.014,dark)
  cylinder(0,d,.456,.103,.085,0x7c4629,.128)
  cylinder(0,d,.502,.13,.018,0xc77338)
  box(0,.322,.445,.054,.01,.027,ink,'')
  const coals=new T.Mesh(new T.CylinderGeometry(.12,.10,.008,40),new T.MeshBasicMaterial({color:0xff8a2e}))
  coals.position.set(0,.514,-d);scene.add(coals)
  effects.push(t=>coals.material.color.setRGB(1,.25+.11*sin(t*1.9)+.07*sin(t*2.6),.042))
  for(let i=-9;i<=9;i++){
    const length=2*Math.sqrt(.125**2-(i*.013)**2)
    box(i*.013,d,.52,.0017,length,.0017,0x59402c,'')
    box(0,d+i*.013,.521,length,.0017,.0017,0x59402c,'')
  }
  for(const [x,y,w,l] of [[-.55,.57,.37,.25],[.5,.56,.2,.25],[-.57,.16,.18,.25],[.49,.24,.33,.41],[.27,.22,.13,.23],[0,.44,.56,.54]])shadow(x+.026,y-.025,.4,w,l)
  for(let i=0;i<5;i++){
    const on=i<3,x=on?(i-1)*.048:-.095,y=on?d:.14+(i-3)*.04,h=on?.541:.437
    box(x,y,h,on?.003:.19,on?.19:.003,.003,0xf0c581,'')
    for(let j=-2;j<=2;j++){
      const green=j%2&&i%2===0
      const a=x+(on?0:j*.029),b=y+(on?j*.028:0)
      ball(a,b,h,.017,.017,.015,green?0x96b041:0xbd5520,rnd())
      for(let k=0;k<3;k++)ball(a+rnd()*.016-.008,b+rnd()*.016-.008,h+.012,.004,.003,.003,0x7b3417)
    }
  }
  for(let i=0;i<12;i++){
    const s=sprite('smoke',0,d,.55,.1)
    effects.push(t=>{
      const k=(t*.125+i/12)%1
      s.position.set(.028*sin(t+i)+k*.085*sin(k*7-t*.65),.56+k*.58,-d+.03*sin(i))
      s.scale.setScalar(.06+k*.24);s.material.opacity=.38*sin(k*PI)
    })
  }
  dish(-.09,.16,.1,.015,0xf9d39b)
  shadow(-.092,.151,.42,.18,.103)
  box(.073,.108,.407,.043,.014,.013,ink,'',.003)
  dish(-.37,.24,.082,.05,0x34312b)
  for(let i=0;i<38;i++){
    const a=i*2.4,r=.058*Math.sqrt(i/38)
    ball(-.37+r*cos(a),.24+r*sin(a),.482-.4*r,.024,.009,.008,i%3?0x759633:0x53711c,i*.71)
  }
  for(let i=0;i<2;i++)box(.07+i*.014,.183,.416,.005,.215,.005,0x742213)
  flat(.485,.273,.403,.174,.234,'menu',.32)
  box(-.57,.16,.412,.078,.13,.023,0xffeacc,'',.007)
  box(-.55,.57,.406,.145,.1,.012,ink)
  for(let i=0;i<2;i++){
    cylinder(-.58+i*.06,.57,.443,.021,.063,i?0xdd8f39:ink)
    cylinder(-.58+i*.06,.57,.48,.017,.015,0xb6250c)
  }
  for(const [x,y,r,t] of [[.27,.22,.041,.123],[-.15,.73,.033,.092],[.42,.45,.023,.032],[.57,.45,.023,.032]]){
    dish(x,y,r,t,x===.27?0xe29734:0x43352a)
    cylinder(x,y,.405+t,r*.87,.003,x===.27?0xffe2ad:0x905d2d)
  }
  const handle=new T.TorusGeometry(.033,.005,7,24).scale(.83,1.23,1)
  add(handle,.313,.22,.46,0xd9a05e)
  for(const x of [.27,-.15]){
    const y=x>0?.22:.73,r=x>0?.041:.033,h=x>0?.123:.092
    cylinder(x,y,.41,r*.61,.009,0xf1c187)
    cylinder(x,y,.40+h,r*1.02,.006,0xffd9a2)
  }
  cylinder(.50,.56,.441,.035,.082,ink,.029)
  cylinder(.50,.56,.502,.029,.04,ink,.014)
  cylinder(.50,.56,.534,.015,.028,ink)
  cylinder(.50,.56,.45,.034,.009,0xf3c287)
}
function hall(){
  for(let i=0;i<40;i++){
    const x=-1.72+i*.16
    box(x,3.93,-.38,4.16,.158,.06,i%3?oak:0x975932,'wood',0,PI/2)
  }
  rail(1.4,3.95,2.55,6.44,4.14,.10)
  for(const d of [2,3,4.2,5.4,5.91])rail(1.4,d,2.435,6.45,.097,.13)
  for(const x of [-1.81,4.61]){
    box(x,3.94,1.1,.05,4.1,2.9,plaster,'')
    for(let i=0;i<25;i++)rail(x-.025*Math.sign(x),2+i*.16,.08,.07,.157,.88,i%3?dark:0x713719)
    for(const h of [-.28,.54,1.95])rail(x,3.96,h,.17,4,.084)
    for(const d of [2,3.8,5.91])rail(x-.04*Math.sign(x),d,1.08,.13,.13,2.84)
  }
  box(1.4,6.01,1,6.42,.12,3,plaster,'')
  for(let i=0;i<41;i++)rail(-1.72+i*.157,5.92,.28,.153,.052,1.26)
  // Front of the booth and shop entrance.
  box(3.06,1.914,1.04,3.08,.09,2.93,plaster,'')
  box(-1.65,1.914,1.04,.31,.11,2.93,dark)
  rail(.04,1.90,2.412,3.14,.125,.18)
  for(let i=0;i<19;i++)rail(1.63+i*.16,1.98,.12,.156,.05,.96)
  for(const h of [.6,1.99])rail(3.05,1.99,h,3.12,.085,.08)
  for(const x of [1.53,2.69,4.15])rail(x,2,1.07,.115,.13,2.83)
  rail(3.42,2.00,.73,1.33,.085,2.14)
  box(3.42,2.052,.83,1.19,.025,1.73,0xe8a357,'')
  for(let i=0;i<14;i++)rail(2.85+i*.087,2.08,.81,.03,.03,1.77)
  for(const h of [0,.49,1,1.53])rail(3.42,2.09,h,1.25,.047,.03)
  panel(3.42,2.12,1.48,1.31,.58,'noren',PI)
  panel(2.10,2.04,1.27,.43,.62,'poster',PI)
  panel(-.11,2.01,1.14,.18,.37,'closed',PI,0xffe6bc,true)
  for(let i=0;i<5;i++)panel(-1.71,2.44+i*.22,1.28,.151,.65,'strip'+i,-PI/2)
  for(let i=0;i<4;i++)panel(4.50,3.45-i*.22,1.25,.15,.61,'strip'+(5-i),PI/2)
  // Counter, kitchen pass, open shelving and stools
  block(1.5,4.67,5,.65);block(1.86,5.75,3.67,.36)
  for(const x of [-.95,.03,1.34,2.83,3.95])shadow(x,4.27,-.35,2.4,1.1)
  rail(1.5,4.57,.68,5,.47,.067,honey)
  rail(1.5,4.87,.81,5,.19,.052,oak)
  rail(1.5,4.81,.74,5,.04,.14)
  for(let i=0;i<31;i++)rail(-.92+i*.161,4.44,.151,.158,.11,1.01,i%3?dark:0x734427)
  rail(1.5,4.36,-.23,5,.12,.12)
  rail(1.5,4.38,.56,5,.095,.07,oak)
  for(let i=0;i<6;i++){
    const x=-.54+i*.803
    const d=4.01+(i%2)*.043
    shadow(x,d,-.35,.85,.81)
    for(const a of [-1,1])for(const b of [-1,1])rail(x+a*.143,d+b*.143,-.09,.038,.038,.52,oak)
    for(const a of [-1,1]){
      rail(x,d+a*.143,-.1,.27,.022,.027,oak)
      rail(x+a*.143,d,-.1,.022,.27,.027,oak)
    }
    box(x,d,.18,.373,.37,.06,oak,'wood',.018)
    box(x,d,.24,.36,.35,.072,0x646335,'',.034)
    block(x,d,.37,.37)
    seats.push({x,d,h:1.07,yaw:0,pitch:-.19,label:'吧台坐下',range:.74})
    flat(x,4.55,.716,.35,.24,'mat')
    box(x,4.54,.723,.23,.013,.013,0x632315)
    cylinder(x+.13,4.61,.757,.041,.084,0x47574b,.047)
    cylinder(x+.13,4.61,.8,.04,.002,0x713918)
    shadow(x+.13,4.61,.717,.17,.15)
  }
  rail(1.86,5.89,1.04,3.65,.08,2.08,0x4c281c)
  for(const z of [.64,.99,1.35,1.71,2.07])rail(1.86,5.75,z,3.67,.36,.04,oak)
  for(const x of [.04,1.24,2.46,3.67])rail(x,5.75,1.35,.06,.36,1.48)
  for(let row=0;row<3;row++)for(let j=0;j<24;j++){
    if(rnd()<.14)continue
    const x=.154+j*.148,h=1.014+row*.36
    if(j%8===0&&j!==0)continue
    const c=[0x21442f,0x4b2414,0x1c222d,0xe6d4b0][Math.floor(rnd()*4)]
    if(row===2){cylinder(x,5.7,h+.05,.042,.1,c,.051);continue}
    cylinder(x,5.7,h+.09,.042,.18,c)
    cylinder(x,5.7,h+.202,.042,.044,c,.017)
    cylinder(x,5.7,h+.25,.017,.055,c)
    cylinder(x,5.7,h+.281,.019,.014,0xce9751)
    panel(x,5.653,h+.095,.061,.092,'lab'+j%3)
  }
  rail(-.69,5.86,.67,1.17,.06,2.03,ink)
  panel(-.69,5.8,1.43,1.16,.55,'noren')
  for(let i=0;i<4;i++)lantern(.36+i*.62,3.55,1.50-(i%2)*.02,.126,2.5,i%2?'lan_kan':'lan_sake')
  lantern(3.62,3.14,1.95,.18,2.49)
  lantern(-1.13,2.57,1.9,.15,2.5)
  // A low bench at the door and a ceramic planter.
  rail(4.29,3.09,.07,.42,1.42,.09,oak);block(4.29,3.09,.42,1.42)
  for(const d of [2.52,3.65])rail(4.29,d,-.14,.31,.09,.42)
  shadow(4.24,3.06,-.35,.84,2.3)
  seats.push({x:4.24,d:3.09,h:.91,yaw:-1.68,pitch:-.06,label:'長椅坐下',range:.79})
  cylinder(4.26,4.38,-.11,.16,.48,0x4b5046,.25)
  block(4.26,4.38,.55,.55)
  for(let i=0;i<23;i++){
    const a=i*2.4
    const g=new T.SphereGeometry(1,10,6).scale(.052,.26+rnd()*.2,.014).rotateZ(.25+.72*rnd())
    add(g,4.26-.14*cos(a),4.38-.14*sin(a),.33+rnd()*.23,i%2?0x697236:0x526332,'',a)
  }
}
const effects=[]
function makeScene(){
  lamps.push([-.26,.72,1.215,1.15],[.42,-1,1.84,.46],[.3,2.74,1.96,.72],
    [1.58,4.64,2.04,1.46],[3.6,3.12,1.95,1.06],[-1.13,2.57,1.9,.82],
    [0,.44,.56,.076],[-.36,1.37,1.6,.15])
  booth();hall();bake()
}
// Player motion is resolved separately along each axis for sliding along furniture.
const player={x:.95,d:2.94,h:1.21,yaw:-2.60,pitch:-.245}
const keys=new Set()
let stick=null,look=null,side=0,forward=0,seat=null,transition=null,returnPose
let active=0,step=0,last=0,clock=0,ready=false
function canWalk(x,d){
  const radius=.158
  if(d< -1.5+radius||d>5.77-radius)return false
  if(d<2.07?abs(x)>1.5-radius:x< -1.77+radius||x>4.55-radius)return false
  if((x<-.12 || x>.85) && d>=2.07 && d<2.26)return false
  for(const [a,b,c,e] of walls){
    if((x-clamp(x,a,b))**2+(d-clamp(d,c,e))**2<radius**2)return false
  }
  return true
}
function nearest(){
  return seats.filter(s=>{
    if(hypot(s.x-player.x,s.d-player.d)>=s.range)return false
    if(s.x>4)return player.x<4.06
    if(s.d>3)return player.d>3.38&&player.d<4.2
    return s.d<0?player.d<-.73:player.d<1.75
  })
    .sort((a,b)=>hypot(a.x-player.x,a.d-player.d)-hypot(b.x-player.x,b.d-player.d))[0]
}
function wake(){
  active=performance.now()
  document.body.classList.remove('rest')
  if(ready)message.style.opacity=0
}
function release(){
  keys.clear();stick=look=null;side=forward=0;knob.style.transform=''
}
function sit(){
  if(!ready||transition)return
  wake()
  const target=seat?returnPose:nearest()
  if(!target)return
  release()
  if(!seat)returnPose={...player}
  seat=seat?null:target
  const angle=target.yaw-player.yaw
  transition={start:{...player},target:{...target,yaw:player.yaw+Math.atan2(sin(angle),cos(angle))},age:0}
  act.hidden=pad.hidden=true
}
function move(dt){
  if(transition){
    const {start,target}=transition
    const u=min(1,(transition.age+=dt)/.83),s=u*u*(3-2*u)
    for(const k in player)player[k]=start[k]+(target[k]-start[k])*s
    if(u===1)transition=null
    return
  }
  const key=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  player.yaw+=key('ArrowRight','ArrowLeft')*1.7*dt
  player.pitch=clamp(player.pitch+key('ArrowUp','ArrowDown')*dt,-1.25,1.15)
  if(!seat){
    const a=side+key('KeyD','KeyA'),b=forward+key('KeyW','KeyS')
    const speed=1.24*dt/max(1,hypot(a,b))
    const x=player.x+speed*(cos(player.yaw)*a+sin(player.yaw)*b)
    const d=player.d+speed*(cos(player.yaw)*b-sin(player.yaw)*a)
    if(canWalk(x,player.d))player.x=x
    if(canWalk(player.x,d))player.d=d
    step+=hypot(a,b)*speed*6
    player.h=1.56-.35*clamp((player.d-1.87)/.40,0,1)+.012*sin(step)*min(1,hypot(a,b))
  }
  const option=seat?'起身':nearest()?.label
  if(act.hidden===!!option)act.hidden=!option
  if(pad.hidden!==!!seat)pad.hidden=!!seat
  if(option&&act.textContent!==option)act.textContent=option
}
function enableAudio(){if(!audio && (window.AudioContext||window.webkitAudioContext))toggleSound()}
$('sound').onclick=()=>{wake();toggleSound()}
act.onclick=()=>{enableAudio();sit()}
canvas.onpointerdown=e=>{
  if(!ready||transition)return
  wake();enableAudio()
  canvas.setPointerCapture(e.pointerId)
  const r=pad.getBoundingClientRect()
  const entry={id:e.pointerId,x:e.clientX,y:e.clientY}
  if(!seat&&!stick&&e.clientX<innerWidth*.42&&e.clientY>innerHeight*.34){
    stick=entry
    if(hypot(entry.x-r.x-r.width/2,entry.y-r.y-r.height/2)<r.width*.65){
      stick.x=r.x+r.width/2;stick.y=r.y+r.height/2
      canvas.onpointermove(e)
    }
  }else if(!look)look=entry
}
canvas.onpointermove=e=>{
  if(e.pointerId===stick?.id){
    const dx=e.clientX-stick.x,dy=e.clientY-stick.y,r=pad.offsetWidth*.34
    const dist=max(r,hypot(dx,dy))
    side=dx/dist;forward=-dy/dist
    if(hypot(side,forward)<.09)side=forward=0
    knob.style.transform='translate('+side*r+'px,'+(-forward*r)+'px)'
  }
  if(e.pointerId===look?.id){
    const gain=2.95/innerWidth
    player.yaw+=(e.clientX-look.x)*gain
    player.pitch=clamp(player.pitch-(e.clientY-look.y)*gain,-1.25,1.15)
    look.x=e.clientX;look.y=e.clientY
  }
}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
  if(e.pointerId===stick?.id){stick=null;side=forward=0;knob.style.transform=''}
  if(e.pointerId===look?.id)look=null
}
addEventListener('keydown',e=>{
  if(!ready||e.ctrlKey||e.metaKey||e.altKey)return
  if(!/^(Key[WASDE]|Arrow(Up|Down|Left|Right))$/.test(e.code))return
  wake();enableAudio();keys.add(e.code)
  if(e.code==='KeyE'&&!e.repeat)sit()
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',release)
document.addEventListener('visibilitychange',()=>{release();last=0})
// Adapt the drawing buffer only at the start of a frame. Keep CSS and input in CSS pixels.
let cost=0,samples=0
function frame(ms){
  if(last&&ms-last<800&&samples<36){
    cost+=ms-last
    if(++samples===36 && cost/36>38){
      quality=cost/36>95?.72:.86
      resize()
    }
  }
  const dt=last?min(.18,(ms-last)/1000):0
  last=ms;clock+=dt
  const slices=max(1,Math.ceil(dt/.033))
  for(let i=0;i<slices;i++)move(dt/slices)
  camera.position.set(player.x,player.h,-player.d)
  camera.rotation.set(player.pitch,-player.yaw,0,'YXZ')
  for(const f of effects)f(clock,dt)
  renderer.render(scene,camera)
  if(ms-active>5200&&!stick&&!look&&!keys.size&&!document.body.classList.contains("rest")){
    document.body.classList.add('rest')
    message.style.opacity=0
  }
  requestAnimationFrame(frame)
}
Promise.all(pending).then(()=>{
  makeScene()
  ready=true;active=performance.now()
  message.textContent=matchMedia('(pointer:coarse)').matches?'左側移動　右側轉頭　走近坐墊或凳子入座':'WASD 移動　拖曳轉頭　E 坐下或起身'
  requestAnimationFrame(frame)
}).catch(e=>{message.textContent='場景載入失敗，請重新整理';console.error(e)})
