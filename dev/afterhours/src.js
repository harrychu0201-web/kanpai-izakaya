import * as T from 'three'
import {gunzipSync} from 'fflate'
import {service,GUESTS} from './service.js'
// 場景座標：x 向右、y 往吧台、z 離地高度（公尺），與 after-hours-sample 分支的 after-hours-seating/scene.py 相同（做法見 README.md）。
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas')
const message=$('message'),act=$('act'),pad=$('pad'),knob=$('knob')
const {PI,sin,cos,abs,min,max,hypot,atan2}=Math,clamp=(v,a,b)=>max(a,min(v,b))
const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
if(!gl)message.textContent='需要支援 WebGL 2 的瀏覽器'
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.autoClear=true
const scene=new T.Scene(),world=new T.Group(),camera=new T.PerspectiveCamera(50,2,.03,30)
scene.background=new T.Color(0x060304);scene.add(world);world.rotation.x=-PI/2
let quality=1
function resize(){
  camera.aspect=innerWidth/innerHeight
  camera.fov=clamp(2*Math.atan(Math.tan(41*PI/180)/camera.aspect)*180/PI,42,74)
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(min(devicePixelRatio,2,Math.sqrt(1900000/innerWidth/innerHeight))*quality)
  renderer.setSize(innerWidth,innerHeight,false)
}
addEventListener('resize',resize);resize()
// ---- 材質：烘好的光 × 重複貼圖＋房間反光，色調查 Blender AgX 對照表（lut.py） ----
const S=data.scene,[XL,XR,YF,YB,ZC]=S.room
const shared={env:{value:null},raw:{value:0},lo:{value:new T.Vector3(XL,YF,0)},hi:{value:new T.Vector3(XR,YB,ZC)},eye:{value:new T.Vector3()},probe:{value:new T.Vector3(2.6,1.9,1.35)},time:{value:0}}
const vertex=`
attribute vec4 tone;varying vec4 c;varying vec2 st;varying vec3 wp,wn;uniform vec3 uvm;
void main(){c=tone;st=uv*uvm.x+uvm.yz;vec4 p=modelMatrix*vec4(position,1.);
wp=vec3(p.x,-p.z,p.y);vec3 n=mat3(modelMatrix)*normal;wn=vec3(n.x,-n.z,n.y);gl_Position=projectionMatrix*viewMatrix*p;}`
const fragment=`
precision highp float;varying vec4 c;varying vec2 st;varying vec3 wp,wn;
uniform sampler2D map;uniform samplerCube env;uniform mediump sampler3D lut;uniform float raw,time;uniform vec3 lo,hi,eye,probe;
vec3 film(vec3 v){return texture(lut,(clamp((log2(max(v,1e-6))+10.)/14.,0.,1.)*31.+.5)/32.).rgb;}
void main(){
  vec4 t=vec4(1.);
  #ifdef TEX
  t=texture2D(map,st);
  #endif
  #ifdef CUT
  if(t.a<.5||wp.z<.47)discard;
  #endif
  float cover=1.;
  #ifdef FIG
  cover=clamp((t.a-.5)/max(fwidth(t.a),.001)+.5,0.,1.);if(cover<.02)discard;
  #endif
  vec3 col=t.rgb*c.rgb*c.rgb*4.;float alpha=1.;
  #ifdef COAL
  float f=sin(wp.x*190.+sin(wp.y*230.)*2.+time*1.3)*sin(wp.y*170.-time*.9);col=mix(vec3(.05,.01,.004),vec3(4.,.85,.12),smoothstep(-.35,.75,f));
  #endif
  if(raw>.5){gl_FragColor=vec4(sqrt(clamp(col/4.,0.,1.)),1.);return;}
  #ifndef FLAT
  vec3 v=normalize(wp-eye),n=normalize(wn);if(dot(n,v)>0.)n=-n;
  vec3 r=reflect(v,n);vec3 k=max((hi-wp)/r,(lo-wp)/r);float d=min(min(k.x,k.y),k.z);
  vec3 q=wp+r*d-probe;q=vec3(q.x,q.z,-q.y);vec3 e=textureLod(env,vec3(-q.x,q.yz),mix(4.6,1.2,c.a*c.a)).rgb;e*=e*4.;
  float fr=pow(1.-abs(dot(n,v)),5.);
  #ifdef GLASS
  float g=.05+.8*pow(1.-abs(dot(n,v)),2.5);col=e*g+.012;alpha=.05+.45*g;
  #else
  float g=c.a*(.06+.45*fr);
  #ifdef TEX
  g*=.55+1.4*dot(t.rgb,vec3(.5));
  #endif
  col=col*(1.-g)+e*g;
  #endif
  #endif
  gl_FragColor=vec4(film(col*1.2),alpha*cover);}`
const look=new URLSearchParams(location.search)
const lut=new T.Data3DTexture(bytes(data.lut).reduce((o,v,i)=>{o[(i/3|0)*4+i%3]=v;return o},new Uint8Array(32**3*4).fill(255)),32,32,32)
lut.minFilter=lut.magFilter=T.LinearFilter;lut.unpackAlignment=1;lut.needsUpdate=true;shared.lut={value:lut}
function material(defines={},map=null,uvm=[1,0,0],more={}){
  return new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,defines,side:T.DoubleSide,
    uniforms:{...shared,map:{value:map},uvm:{value:new T.Vector3(...uvm)}},...more})
}
const textures={},loader=new T.TextureLoader()
const pictures=Object.entries(data.art).map(async([k,url])=>{
  const t=await loader.loadAsync(url)
  t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=min(k==='strips'||k==='floor'||k==='atlas'?8:4,renderer.capabilities.getMaxAnisotropy())
  textures[k]=t
})
// ---- 解開場景 ----
function bytes(s){const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function undelta(Type,buffer,offset,n,width){
  const a=new Type(buffer,offset,n*width),out=new Type(n*width)
  for(let j=0;j<width;j++){let v=0;for(let i=0;i<n;i++){v+=a[j*n+i];out[i*width+j]=v;v=out[i*width+j]}}
  return out
}
function pad4(a,n){const o=new a.constructor(n*4);for(let i=0;i<n;i++){o[i*4]=a[i*3];o[i*4+1]=a[i*3+1];o[i*4+2]=a[i*3+2]}return o}
function makeScene(){
  const buffer=gunzipSync(bytes(data.bin)).buffer;data.bin=''
  const root=new T.Group();root.position.set(...S.lo);root.scale.setScalar(S.sc);world.add(root)
  for(const b of S.batches){
    const g=new T.BufferGeometry()
    const attribute=(a,w)=>{const i=new T.InterleavedBuffer(a,4);return new T.InterleavedBufferAttribute(i,w,0,true)}
    g.setAttribute('position',attribute(pad4(undelta(Uint16Array,buffer,b.p,b.n,3),b.n),3))
    g.setAttribute('normal',attribute(pad4(undelta(Int8Array,buffer,b.no,b.n,3),b.n),3))
    g.setAttribute('uv',new T.BufferAttribute(undelta(Uint16Array,buffer,b.u,b.n,2),2,true))
    g.setAttribute('tone',new T.BufferAttribute(undelta(Uint8Array,buffer,b.c,b.n,4),4,true))
    const d=new Int32Array(buffer,b.i,b.t),index=b.n>65535?new Uint32Array(b.t):new Uint16Array(b.t)
    for(let i=0,v=0;i<b.t;i++)index[i]=v+=d[i]
    g.setIndex(new T.BufferAttribute(index,1))
    const map=textures[b.k]||null,glass=b.k==='glass',defines=map?{TEX:1}:glass?{GLASS:1}:b.k==='coal'?{COAL:1,FLAT:1}:{}
    const mesh=new T.Mesh(g,material(defines,map,[b.us,...b.b0],glass?{transparent:true,depthWrite:false}:{}))
    if(b.g){(groups[b.g]=groups[b.g]||[]).push([g,mesh.material,glass?3:0]);continue}
    mesh.frustumCulled=false;mesh.renderOrder=glass?3:b.k==='floor'?1:0;root.add(mesh)
  }
}
const groups={},effects=[],P=(x,y,z)=>new T.Vector3(x,z,-y)
function glow(inner,outer){
  const c=document.createElement('canvas');c.width=c.height=128;const p=c.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,64)
  for(const[n,a]of[[0,1],[.2,.55],[.45,.2],[.72,.05],[1,0]])g.addColorStop(n,`rgba(${inner},${a*outer})`)
  p.fillStyle=g;p.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
function sprite(map,x,y,z,w,o=1){
  const s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:o,blending:T.AdditiveBlending}))
  s.position.copy(P(x,y,z));s.scale.setScalar(w);s.renderOrder=4;scene.add(s);return s
}
function rain(count,at,length,height){
  const v=new Float32Array(count*6),g=new T.BufferGeometry(),r=Array.from({length:count},()=>[Math.random(),Math.random(),.35+Math.random()*.9,.02+Math.random()*.05])
  g.setAttribute('position',new T.BufferAttribute(v,3))
  const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xa9c8f2,transparent:true,opacity:.3,depthWrite:false}));m.frustumCulled=false;scene.add(m)
  effects.push(t=>{
    for(let i=0;i<count;i++){const[a,b,s,l]=r[i],z=height[1]-((b+t*s)%1)*(height[1]-height[0]),p=at(a*length),j=i*6
      v[j]=v[j+3]=p[0];v[j+2]=v[j+5]=-p[1];v[j+1]=z;v[j+4]=max(height[0],z-l)}
    g.attributes.position.needsUpdate=true
  })
}
const LIT=[.9,.72,.5],ELDER={x:-.45,y:.74,z:.385},red0=()=>glow('255,150,60',.9)
const LAMPS=[[1.2,6.7,2],[3.02,3.5,2],[3.02,4.95,2],[3.02,6.3,2],[4.98,3.5,2],[4.98,4.95,2],[4.98,6.3,2],[4,2.58,2],[-.5,2.75,2.1],[-.5,5.05,2.1],[6.78,-1.35,2.1],[6.78,3.75,2.1],[3.25,-.75,2.1],[5,.7,2.2],[6.95,.35,2.1],[6.95,2,2.1],[6.95,5.45,2.1],[1,3.9,2.2],[-.23,.02,2.12]]
function life(){
  const warm=glow('255,190,110',.34),red=glow('255,92,48',.3),puff=glow('255,233,205',.2)
  // 圓燈泡近看要圓，另外用細一點的球蓋住烘光用的粗球
  const ball=new T.SphereGeometry(1,40,26),count=ball.attributes.position.count,hot=new Float32Array(count*4)
  for(let i=0;i<count;i++){const k=.9+.1*ball.attributes.position.getY(i);hot[i*4]=1;hot[i*4+1]=.93*k;hot[i*4+2]=.72*k}
  ball.setAttribute('tone',new T.BufferAttribute(hot,4));const shine=material({FLAT:1})
  for(const[x,y,z]of LAMPS){const m=new T.Mesh(ball,shine);m.position.copy(P(x,y,z));m.scale.setScalar(z===2?.0975:.1075);scene.add(m);sprite(warm,x,y,z,1.05)}
  sprite(red,0,6.75,1.79,1.1)
  const ember=sprite(red,.36,.2,.87,.42)
  effects.push(t=>{ember.material.opacity=.75+.16*sin(t*2.1)+.09*sin(t*5.3)})
  for(let i=0;i<12;i++){
    const s=sprite(puff,.36,.2,.9,.1)
    effects.push(t=>{const k=(t*.11+i/12)%1;s.position.set(.36+.03*sin(t*.8+i)+k*.09*sin(k*6-t*.6),.9+k*.62,-.2-.03*sin(i*2));s.scale.setScalar(.07+k*.26);s.material.opacity=.5*sin(k*PI)})
  }
  const[a,b,c,d]=S.win
  rain(90,q=>[XL-.09,a+q],b-a,[c,d]);rain(70,q=>[-.05+q,YF+.075],1.6,[.55,1.95])
  // 老伯：遊戲原立繪，永遠面向玩家
  const H=1.22,g=new T.PlaneGeometry(H*652/960,H),n=4,tone=new Float32Array(n*4)
  for(let i=0;i<n;i++){for(let j=0;j<3;j++)tone[i*4+j]=Math.sqrt(LIT[j]/4)}
  g.setAttribute('tone',new T.BufferAttribute(tone,4))
  const elder=new T.Mesh(g,material({TEX:1,CUT:1,FLAT:1},textures.elder));elder.position.copy(P(-.45,.74,.995));scene.add(elder)
  effects.push(()=>{elder.rotation.y=atan2(camera.position.x+.45,camera.position.z+.74)})
}
function reflections(){
  const target=new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,colorSpace:T.NoColorSpace})
  const cube=new T.CubeCamera(.05,30,target);cube.position.copy(P(...shared.probe.value.toArray()))
  shared.env.value=new T.WebGLCubeRenderTarget(4).texture;shared.raw.value=1
  const off=[];scene.traverse(o=>{if(o.isSprite||o.isLine||o.renderOrder===3){if(o.visible){o.visible=false;off.push(o)}}})
  cube.update(renderer,scene);off.forEach(o=>o.visible=true)
  shared.raw.value=0;shared.env.value=target.texture
}
// ---- 座位與走動 ----
const FIRST={base:{x:.17,y:-.86,yaw:0},elder:true,x:.17,y:-1.1,h:1.34,yaw:.07,pitch:-.175,stand:{x:1.28,y:-.85}}
const seats=[FIRST]
for(const[x,y,h,yaw,kind]of S.seats){
  if(abs(y-.8)<.08&&x<0&&x>-.9)continue           // 老伯坐的位子
  if(abs(y+.86)<.05&&abs(x-.17)<.35)continue      // 換成主座的鏡頭
  if(GUESTS.some(g=>hypot(g[0]-x,g[1]-y)<.16))continue  // 熟客坐著
  seats.push({x,y,h,yaw,pitch:kind==='s'?-.16:-.2,bar:kind==='s'&&abs(x-4)<1.5&&y>2&&y<6})
}
const walls=[...S.rects,...S.posts,[1.85,-.22,.05,2.5],[-1.3,7.6,.5,1.05],[1.3,8.35,2.1,.55],[3.68,8.3,2.6,.66],[-.55,-2.38,.32,.32]].map(([x,y,w,l])=>[x-w/2,x+w/2,y-l/2,y+l/2])
const radius=.15
function canWalk(x,y){
  if(x<XL+.08+radius||x>XR-.08-radius||y<YF+.15+radius||y>YB-.2-radius)return false
  for(const[a,b,c,d]of walls)if((x-clamp(x,a,b))**2+(y-clamp(y,c,d))**2<radius**2)return false
  return true
}
const player={x:FIRST.x,y:FIRST.y,h:FIRST.h,yaw:FIRST.yaw,pitch:FIRST.pitch}
const keys=new Set()
let stick=null,look2=null,side=0,forward=0,seat=FIRST,transition=null,returnPose={...FIRST.stand,h:1.56,yaw:.35,pitch:-.06}
let crew=null,down=null,hint=true,ears=0
let active=0,step=0,last=0,clock=0,ready=false
function nearest(){
  let best=null,score=.95
  for(const s of seats){
    const dx=s.x-player.x,dy=s.y-player.y,d=hypot(dx,dy);if(d>.95)continue
    const v=d-.28*(dx*sin(player.yaw)+dy*cos(player.yaw))/max(d,.01)
    if(v<score){score=v;best=s}
  }
  return best
}
function wake(){active=performance.now();document.body.classList.remove('rest');if(ready)message.style.opacity=0}
function release(){keys.clear();stick=look2=null;side=forward=0;knob.style.transform=''}
function sit(){
  if(!ready||transition)return
  wake();const target=seat?returnPose:nearest();if(!target)return
  release();if(!seat)returnPose={...player,pitch:-.06}
  seat=seat?null:target
  const angle=target.yaw-player.yaw;crew?.cancel()
  transition={start:{...player},target:{...target,yaw:player.yaw+atan2(sin(angle),cos(angle))},age:0}
  act.hidden=pad.hidden=true
}
function move(dt){
  if(transition){
    const{start,target}=transition,u=min(1,(transition.age+=dt)/.95),s=u*u*(3-2*u)
    for(const k in player)player[k]=start[k]+(target[k]-start[k])*s
    player.h+=.05*sin(u*PI)
    if(u===1){transition=null;if(seat&&!seat.greeted)setTimeout(()=>{if(seat&&!transition)crew.summon()},700)}
    return
  }
  const key=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  player.yaw+=key('ArrowRight','ArrowLeft')*1.7*dt
  player.pitch=clamp(player.pitch+key('ArrowUp','ArrowDown')*dt,-1.2,1.1)
  if(!seat){
    const a=side+key('KeyD','KeyA'),b=forward+key('KeyW','KeyS'),speed=1.5*dt/max(1,hypot(a,b))
    const x=player.x+speed*(cos(player.yaw)*a+sin(player.yaw)*b),y=player.y+speed*(cos(player.yaw)*b-sin(player.yaw)*a)
    if(canWalk(x,player.y))player.x=x
    if(canWalk(player.x,y))player.y=y
    step+=hypot(a,b)*speed*5.6
    player.h=1.56+.013*sin(step)*min(1,hypot(a,b))
  }
  const option=seat?'起身':nearest()?'坐下':''
  if(act.hidden===!!option)act.hidden=!option
  if(pad.hidden!==!!seat)pad.hidden=!!seat
  if(option&&act.textContent!==option)act.textContent=option
}
function enableAudio(){if(sfx.on&&!audio&&(window.AudioContext||window.webkitAudioContext))toggleSound()}
// 遊戲裡用 iframe 開：左上角「離開」一下就回選店畫面
const leave=$('leave'),inGame=look.has('ingame')&&parent!==window
leave.hidden=!inGame
leave.onclick=()=>parent.postMessage('ahx',location.origin)
$('sound').onclick=()=>{wake();toggleSound()}
act.onclick=()=>{enableAudio();sit()}
canvas.onpointerdown=e=>{
  if(!ready||transition)return
  wake();enableAudio();canvas.setPointerCapture(e.pointerId)
  down={x:e.clientX,y:e.clientY,t:e.timeStamp}
  const r=pad.getBoundingClientRect(),entry={id:e.pointerId,x:e.clientX,y:e.clientY}
  if(!seat&&!stick&&e.clientX<innerWidth*.42&&e.clientY>innerHeight*.3){
    stick=entry
    if(hypot(entry.x-r.x-r.width/2,entry.y-r.y-r.height/2)<r.width*.65){stick.x=r.x+r.width/2;stick.y=r.y+r.height/2;canvas.onpointermove(e)}
  }else if(!look2)look2=entry
}
canvas.onpointermove=e=>{
  if(e.pointerId===stick?.id){
    const dx=e.clientX-stick.x,dy=e.clientY-stick.y,r=pad.offsetWidth*.34,dist=max(r,hypot(dx,dy))
    side=dx/dist;forward=-dy/dist
    if(hypot(side,forward)<.09)side=forward=0
    knob.style.transform=`translate(${side*r}px,${-forward*r}px)`
  }
  if(e.pointerId===look2?.id){
    const gain=2.95/innerWidth
    player.yaw+=(e.clientX-look2.x)*gain;player.pitch=clamp(player.pitch-(e.clientY-look2.y)*gain,-1.2,1.1)
    look2.x=e.clientX;look2.y=e.clientY
  }
}
canvas.addEventListener('pointerup',e=>{ // 點一下桌上的東西就吃喝
  if(down&&seat&&e.timeStamp-down.t<500&&hypot(e.clientX-down.x,e.clientY-down.y)<14)crew.tap(e.clientX,e.clientY)
  down=null
})
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
  if(e.pointerId===stick?.id){stick=null;side=forward=0;knob.style.transform=''}
  if(e.pointerId===look2?.id)look2=null
}
addEventListener('keydown',e=>{
  if(!ready||e.ctrlKey||e.metaKey||e.altKey||!/^(Key[WASDE]|Arrow(Up|Down|Left|Right))$/.test(e.code))return
  wake();enableAudio();keys.add(e.code);if(e.code==='KeyE'&&!e.repeat)sit()
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',release)
document.addEventListener('visibilitychange',()=>{release();last=0})
let cost=0,samples=0
function frame(ms){
  if(last&&ms-last<800&&samples<60){
    cost+=ms-last
    if(++samples===60&&cost/60>40){quality=.85;resize()}
  }
  const dt=last?min(.18,(ms-last)/1000):0;last=ms;clock+=dt
  const slices=max(1,Math.ceil(dt/.033));for(let i=0;i<slices;i++)move(dt/slices)
  camera.position.set(player.x,player.h,-player.y);camera.rotation.set(player.pitch,-player.yaw,0,'YXZ')
  shared.eye.value.set(player.x,player.y,player.h);shared.time.value=clock
  for(const f of effects)f(clock,dt)
  if((ears-=dt)<0){ears=.12;hearing(player)}
  renderer.render(scene,camera)
  if(ms-active>5200&&!stick&&!look2&&!keys.size&&!document.body.classList.contains('ordering')&&!document.body.classList.contains('rest')){document.body.classList.add('rest');message.style.opacity=0}
  if(!look.has('manual'))requestAnimationFrame(frame)
}
Promise.all(pictures).then(()=>new Promise(r=>setTimeout(r,30))).then(()=>{
  makeScene();life();reflections()
  const nudge=()=>{if(hint&&crew.dishes.some(d=>d.seat===seat&&d.left&&!d.busy)){message.textContent='點桌上的東西就能吃喝';message.style.opacity=1}}
  crew=service({P,scene,world,textures,material,groups,S,player,camera,canWalk,effects,renderer,fx,lit:LIT,sprite,spark:red0(),sight:[[1.8,1.9,-1.47,1.03]],elder:ELDER,seat:()=>transition?null:seat,turning:()=>!!look2,wake,audio:enableAudio,ate:()=>{hint=false;message.style.opacity=0}})
  setInterval(nudge,1500)
  setTimeout(()=>{if(seat===FIRST&&!FIRST.greeted&&!look.has('manual'))crew.summon()},2600)
  if(look.has('dev'))window.walk={crew,cam:camera,player,frame,seats,walls,canWalk,sit,nearest,stand:()=>{seat=null;transition=null},renderer,get seat(){return seat}}
  ready=true;active=performance.now();document.body.classList.add('ready')
  message.textContent=matchMedia('(pointer:coarse)').matches?'拖曳轉頭，按「起身」走走看':'拖曳轉頭，按 E 起身，WASD 走動'
  requestAnimationFrame(frame)
}).catch(e=>{message.textContent='場景載入失敗，請重新整理';console.error(e)})
