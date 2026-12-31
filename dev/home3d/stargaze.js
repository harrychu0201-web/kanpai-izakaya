/* 山頂觀星（2026/12/31 Harry：「全都可以做 做完上線」）
   晚上看望遠鏡：拖曳找星座，對準停一下就連成線，收進旅行手帳，四季各三個。白天看望遠鏡：看整個鎮，找自己家。
   躺野餐墊：鏡頭轉向天空，看到流星點一下許願。流星照時鐘算，一起躺著的朋友看到同一顆。
   星座位置用真的赤經（小時）、赤緯（度）投影，形狀和實際天空一樣。 */
import * as T from 'three';
import {HUT} from './summit.js';
import {TOWER} from './startower.js';
import {villages} from './highlands.js';
export const SKY=[
  // 春
  [['dipper','北斗七星','勺口兩顆星的連線，一直指向北極星',[[11.062,61.75],[11.031,56.38],[11.897,53.69],[12.257,57.03],[12.9,55.96],[13.399,54.93],[13.792,49.31]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]],
   ['leo','獅子座','像反過來的問號，是獅子的鬃毛',[[10.139,11.97],[10.122,16.76],[10.333,19.84],[10.278,23.42],[9.879,26.01],[9.764,23.77],[11.235,20.52],[11.818,14.57],[11.237,15.43]],[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,7],[7,8],[8,0],[6,8]]],
   ['bootes','牧夫座','最亮的大角星，是春天的橘色燈籠',[[14.261,19.18],[14.75,27.07],[15.258,33.31],[15.032,40.39],[14.535,38.31],[14.531,30.37],[13.911,18.4]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6]]]],
  // 夏
  [['scorpius','天蠍座','紅紅的心宿二，是蠍子的心臟',[[16.091,-19.81],[16.006,-22.62],[15.981,-26.11],[16.353,-25.59],[16.49,-26.43],[16.598,-28.22],[16.836,-34.29],[16.864,-38.05],[16.91,-42.36],[17.203,-43.24],[17.622,-43],[17.793,-40.13],[17.708,-39.03],[17.56,-37.1]],[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13]]],
   ['cygnus','天鵝座','張開翅膀，沿著銀河往南飛',[[20.69,45.28],[20.37,40.26],[19.938,35.08],[19.512,27.96],[20.77,33.97],[19.75,45.13]],[[0,1],[1,2],[2,3],[1,4],[1,5]]],
   ['lyra','天琴座','最亮的那顆就是織女星',[[18.616,38.78],[18.746,37.61],[18.908,36.9],[18.982,32.69],[18.835,33.36]],[[0,1],[1,2],[2,3],[3,4],[4,1]]]],
  // 秋
  [['pegasus','飛馬座','秋天的大方塊，是飛馬的身體',[[23.079,15.21],[23.063,28.08],[24.14,29.09],[24.221,15.18],[22.691,10.83],[22.17,6.2],[21.736,9.88],[22.717,30.22]],[[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,6],[1,7]]],
   ['cassiopeia','仙后座','五顆星排成 W，也能幫忙找北極星',[[24.153,59.15],[24.675,56.54],[24.945,60.72],[25.43,60.24],[25.906,63.67]],[[0,1],[1,2],[2,3],[3,4]]],
   ['andromeda','仙女座','腰邊有一小團光，是另一個星系',[[24.14,29.09],[24.655,30.86],[25.162,35.62],[26.065,42.33],[24.946,38.5],[24.83,41.08]],[[0,1],[1,2],[2,3],[2,4],[4,5]]]],
  // 冬
  [['orion','獵戶座','先找中間排成一列的三顆星',[[5.919,7.41],[5.418,6.35],[5.533,-.3],[5.604,-1.2],[5.679,-1.94],[5.796,-9.67],[5.242,-8.2],[5.585,9.93]],[[7,0],[7,1],[0,4],[1,2],[2,3],[3,4],[4,5],[5,6],[6,2]]],
   ['canis','大犬座','天狼星是夜空裡最亮的恆星',[[6.752,-16.72],[6.378,-17.96],[7.063,-15.63],[7.05,-23.83],[7.14,-26.39],[7.402,-29.3],[6.977,-28.97]],[[1,0],[0,2],[0,3],[3,4],[4,5],[4,6]]],
   ['gemini','雙子座','兩顆亮星並排，像一對兄弟',[[7.577,31.89],[7.755,28.03],[7.185,30.25],[6.732,25.13],[6.383,22.51],[7.335,21.98],[7.068,20.57],[6.629,16.4]],[[0,1],[0,2],[2,3],[3,4],[1,5],[5,6],[6,7]]]]
];
export const NAMES=Object.fromEntries(SKY.flat().map(c=>[c[0],c[1]]));
const WISH=['願望收到了','星星幫你記著','今天會睡得很好','你想的那件事，會慢慢變好','願望飛到海的那一邊了'];
const VIEW=.066,SPOT=[[-2.05,.42],[.1,-.62],[2.1,.36]],pi=Math.PI;
// 真的比較亮、真的偏紅的星
const BIG={dipper:[0,4],leo:[0],bootes:[0],scorpius:[4],cygnus:[0],lyra:[0],pegasus:[6],cassiopeia:[1,2],andromeda:[0,2],orion:[0,6],canis:[0],gemini:[0,1]},RED={bootes:0,scorpius:4,orion:0,gemini:1};
const SEEN={'自己的家':'找到了，家在這裡','廣場噴水池':'大家都在這裡碰面','星燈塔':'頂上那顆星，晚上會亮','店街':'好多店排成一排','山間村':'紅果樹在那裡','田園村':'水車慢慢轉','漁村':'再過去就是海'};
const ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),hash=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
function flat(stars){   // 把天空那一塊攤平，縮放到同樣大小
  const rad=stars.map(([r,d])=>[r*pi/12,d*pi/180]);let x=0,y=0,z=0;
  for(const [a,d] of rad){x+=Math.cos(d)*Math.cos(a);y+=Math.cos(d)*Math.sin(a);z+=Math.sin(d)}
  const a0=Math.atan2(y,x),d0=Math.atan2(z,Math.hypot(x,y));
  const p=rad.map(([a,d])=>{const c=Math.sin(d0)*Math.sin(d)+Math.cos(d0)*Math.cos(d)*Math.cos(a-a0);return [-Math.cos(d)*Math.sin(a-a0)/c,-(Math.cos(d0)*Math.sin(d)-Math.sin(d0)*Math.cos(d)*Math.cos(a-a0))/c]});
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const s=.56/Math.max(...p.map(q=>Math.hypot(q[0]-cx,q[1]-cy)));return p.map(q=>[(q[0]-cx)*s,(q[1]-cy)*s]);
}
export function stargaze({root,S,me,camera,H,home,hour,life,save,toast,sound}){
  const snd=f=>{let s=null;try{s=sound&&sound()}catch{}if(s)try{f(s.ctx,s.out,s.ctx.currentTime+.01)}catch{}};
  const tone=(hz,d,v,at=0)=>snd((x,o,t)=>{const n=x.createOscillator(),g=x.createGain();n.type='sine';n.frequency.value=hz;g.gain.setValueAtTime(.0002,t+at);g.gain.exponentialRampToValueAtTime(v,t+at+.02);g.gain.exponentialRampToValueAtTime(.0002,t+at+d);n.connect(g);g.connect(o);n.start(t+at);n.stop(t+at+d+.03)});
  const scale=[523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5,1568,1760],chime=()=>[784,1046.5,1318.5].forEach((f,i)=>tone(f,.9,.05,i*.11));
  life.stars=Array.isArray(life.stars)?life.stars.filter(k=>NAMES[k]):[];life.sights=Array.isArray(life.sights)?life.sights:[];life.wishes=life.wishes|0;
  const isNight=()=>{const h=hour();return h>=18||h<6};

  /* ── 望遠鏡：鏡筒外框、拖曳、鍵盤共用，裡面看到什麼分日夜 ── */
  const eye=V3(HUT[0],H(...HUT)+7.4,HUT[1]+4.6);let scope=null;
  function V3(...p){return new T.Vector3(...p)}
  function open(season){
    if(scope)return;
    const night=isNight(),hud=document.createElement('div'),cv=document.createElement('canvas'),off=document.createElement('button'),cap=document.createElement('div'),css=document.createElement('style');
    hud.className='tripHud starHud';off.type='button';off.className='walkAction';off.textContent='離開望遠鏡';
    css.textContent=`.islandTrip > :not(canvas):not(.tripHud):not(:has(canvas)){visibility:hidden!important}.starHud{position:absolute;inset:0;z-index:91;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}.starHud canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .starHud .walkAction{left:auto;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));transform:none;min-height:46px}
    .starHud .cap{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));width:min(23%,250px);color:#fff3d6;font:15px/1.55 system-ui;pointer-events:none;text-shadow:0 1px 4px #000a}.starHud .cap b{display:block;font-size:21px;color:#ffe09a}.starHud .cap small{display:block;margin-top:5px;font-size:14px;color:#c9d3df}`;
    cap.className='cap';hud.append(css,cv,cap,off);root.classList.add('islandTrip');root.append(hud);
    const g=cv.getContext('2d'),keys=new Set();
    scope={night,hud,g,cv,x:0,y:0,tx:0,ty:0,vx:0,vy:0,t:0,last:0,idle:0,hold:0,cap:'',keys,season,line:null};
    const q=scope;
    if(night){
      q.sets=SKY[season].map((c,i)=>({k:c[0],n:c[1],d:c[2],p:flat(c[3]).map(([u,v])=>[u+SPOT[i][0],v+SPOT[i][1]]),e:c[4],at:SPOT[i],on:life.stars.includes(c[0])?9:0}));
      q.dots=Array.from({length:620},(_,i)=>[(hash(i)*2-1)*4.4,(hash(i+999)*2-1)*2.7,.55+hash(i*3+7)**4*1.7,hash(i*7)*6,hash(i*5)>.8?'#ffd9b0':hash(i*5)>.55?'#cfe0ff':'#fff']);
      const m=q.mist=document.createElement('canvas');m.width=704;m.height=432;const c=m.getContext('2d');
      const bg=c.createLinearGradient(0,0,0,432);bg.addColorStop(0,'#0c1636');bg.addColorStop(1,'#26315f');c.fillStyle=bg;c.fillRect(0,0,704,432);c.globalCompositeOperation='lighter';
      for(let i=0;i<120;i++){const u=hash(i+50),x=u*760-30,y=330-u*250+(hash(i+70)-.5)*(90+70*hash(i)),r=26+hash(i+20)*62,w=c.createRadialGradient(x,y,0,x,y,r);w.addColorStop(0,['#4a5a9a30','#8a6fa526','#5f8fae24'][i%3]);w.addColorStop(1,'#00000000');c.fillStyle=w;c.fillRect(x-r,y-r,r*2,r*2)}
      say(season,'');
    }else{
      // 睡蓮池被岩石擋住、牧場村被近處的雲杉擋住，不放進清單
      const aim=(x,z,up=2)=>{const dx=x-eye.x,dz=z-eye.z,dy=Math.max(H(x,z),0)+up-eye.y,d=Math.hypot(dx,dz);return [Math.atan2(dx,dz),Math.atan2(dy,d),d]};
      const clear=(x,z,up)=>{const y1=Math.max(H(x,z),0)+up;for(let i=3;i<60;i++){const k=i/60;if(H(eye.x+(x-eye.x)*k,eye.z+(z-eye.z)*k)>eye.y+(y1-eye.y)*k-.3)return false}return true};
      q.spots=[['自己的家',home.x,home.z,3],['廣場噴水池',0,0,1.5],['星燈塔',...TOWER,7],['店街',-8,-24,3],...villages.map((v,i)=>[['牧場村','山間村','田園村','漁村'][i],...v,3]).slice(1)].filter((s,i)=>!i||clear(s[1],s[2],s[3])).map(s=>({n:s[0],a:aim(s[1],s[2],s[3])}));
      q.x=q.tx=q.spots[0].a[0]+(home.x>0?-.21:.21);q.y=q.ty=q.spots[0].a[1]+.045;say(0,'');
    }
    let p=null;
    hud.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();e.stopPropagation();p=[e.pointerId,e.clientX,e.clientY];try{hud.setPointerCapture(e.pointerId)}catch{}hud.style.cursor='grabbing';q.vx=q.vy=0});
    hud.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p[0])return;const dx=e.clientX-p[1],dy=e.clientY-p[2];p[1]=e.clientX;p[2]=e.clientY;move(dx,dy);q.vx=T.MathUtils.clamp(q.vx*.6+dx*.4,-14,14);q.vy=T.MathUtils.clamp(q.vy*.6+dy*.4,-14,14)});
    const end=e=>{if(p&&e.pointerId===p[0]){p=null;hud.style.cursor=''}};hud.addEventListener('pointerup',end);hud.addEventListener('pointercancel',end);
    for(const k of ['wheel','touchstart'])hud.addEventListener(k,e=>e.stopPropagation(),{passive:true});
    off.onclick=close;q.down=()=>!!p;
    q.key=e=>{const k=e.key.toLowerCase();if(e.type==='keydown'&&k==='escape'){e.stopImmediatePropagation();close();return}if(/^(arrow|[wasd]$)/.test(k)){e.preventDefault();e.type==='keydown'?keys.add(k):keys.delete(k)}if(k!=='tab'&&k!=='enter'&&k!==' ')e.stopImmediatePropagation()};
    q.blur=()=>keys.clear();window.addEventListener('keydown',q.key,true);window.addEventListener('keyup',q.key,true);window.addEventListener('blur',q.blur);
    tone(330,.25,.04);tone(495,.4,.04,.12);
  }
  function radius(){return Math.min(scope.hud.clientWidth*.31,scope.hud.clientHeight*.47)}
  function move(dx,dy){const q=scope,k=1/radius();q.idle=0;
    if(q.night){q.tx=T.MathUtils.clamp(q.tx-dx*k,-3,3);q.ty=T.MathUtils.clamp(q.ty-dy*k,-1.45,1.45)}
    else{const f=k*VIEW;q.tx=T.MathUtils.clamp(q.tx+dx*f,-1.15,1.15);q.ty=T.MathUtils.clamp(q.ty+dy*f,-.42,.06)}}
  function say(title,text){const q=scope,n=q.night?q.sets.filter(s=>s.on).length:q.spots.filter(s=>life.sights.includes(s.n)).length,all=q.night?3:q.spots.length;
    const head=text?title:q.night?['春天','夏天','秋天','冬天'][q.season]+'的星空':'星燈鎮',body=text||(q.night?n===3?'這個季節的星座都找到了':'拖曳移動，找比較亮的星星':life.sights.includes('自己的家')?'拖曳移動，看看鎮上':'拖曳移動，找找看自己的家');
    const key=head+body+n;if(q.cap===key)return;q.cap=key;const c=q.hud.querySelector('.cap');c.innerHTML='<b></b><span></span><small></small>';c.children[0].textContent=head;c.children[1].textContent=body;c.children[2].textContent='找到 '+n+'／'+all}
  function close(){const q=scope;if(!q)return;scope=null;window.removeEventListener('keydown',q.key,true);window.removeEventListener('keyup',q.key,true);window.removeEventListener('blur',q.blur);root.classList.remove('islandTrip');q.hud.remove();S.last=performance.now()}
  function drift(q,dt){
    const h=(a,b)=>Number(q.keys.has(a)||q.keys.has(b)),kx=h('d','arrowright')-h('a','arrowleft'),ky=h('s','arrowdown')-h('w','arrowup');
    if(kx||ky)move(-kx*dt*radius()*1.1,-ky*dt*radius()*1.1);
    if(!q.down()&&Math.abs(q.vx)+Math.abs(q.vy)>.2){move(q.vx,q.vy);const f=Math.exp(-dt*10);q.vx*=f;q.vy*=f}
    q.x+=(q.tx-q.x)*Math.min(1,dt*11);q.y+=(q.ty-q.y)*Math.min(1,dt*11);q.t+=dt;q.idle+=dt;
  }
  function frame(q){const w=q.hud.clientWidth,h=q.hud.clientHeight,d=Math.min(2,devicePixelRatio||1);if(q.cv.width!==Math.round(w*d)||q.cv.height!==Math.round(h*d)){q.cv.width=Math.round(w*d);q.cv.height=Math.round(h*d)}const g=q.g;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return [g,w,h,w/2,h/2,radius()]}
  function tube(g,w,h,cx,cy,R,k){   // 鏡筒：黑邊、銅圈、對準時銅圈慢慢亮一圈
    g.beginPath();g.rect(0,0,w,h);g.arc(cx,cy,R,0,pi*2,true);g.fillStyle='#0a0f1c';g.fill();
    let s=g.createRadialGradient(cx,cy,R*.8,cx,cy,R);s.addColorStop(0,'#0a0f1c00');s.addColorStop(1,'#0a0f1ccc');g.fillStyle=s;g.beginPath();g.arc(cx,cy,R,0,pi*2);g.fill();
    s=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R);s.addColorStop(0,'#f2d08a');s.addColorStop(.5,'#8d6532');s.addColorStop(1,'#d9ab5d');g.lineWidth=R*.05;g.strokeStyle=s;g.beginPath();g.arc(cx,cy,R*1.02,0,pi*2);g.stroke();
    if(k>0){g.lineCap='round';g.lineWidth=R*.028;g.strokeStyle='#fff3c4';g.beginPath();g.arc(cx,cy,R*1.02,-pi/2,-pi/2+pi*2*Math.min(1,k));g.stroke()}
  }
  function pointer(g,cx,cy,R,dx,dy,t){const a=Math.atan2(dy,dx),r=R*(.88+.015*Math.sin(t*4));g.save();g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.rotate(a);g.globalAlpha=.55+.3*Math.sin(t*3);g.fillStyle='#ffe09a';g.beginPath();g.moveTo(R*.045,0);g.lineTo(-R*.03,-R*.035);g.lineTo(-R*.012,0);g.lineTo(-R*.03,R*.035);g.closePath();g.lineWidth=R*.012;g.strokeStyle='#5a3a1c';g.stroke();g.fill();g.restore()}
  function glint(g,x,y,r,c,a){const s=g.createRadialGradient(x,y,0,x,y,r*4.2);s.addColorStop(0,c);s.addColorStop(.18,c+'aa');s.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=s;g.fillRect(x-r*4.2,y-r*4.2,r*8.4,r*8.4);g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,pi*2);g.fill();g.globalAlpha=1}
  function nightFrame(now){
    const q=scope,dt=Math.min(.05,(now-(q.last||now))/1000);q.last=now;drift(q,dt);
    let best=null,bd=9;for(const s of q.sets){const d=Math.hypot(s.at[0]-q.x,s.at[1]-q.y);if(!s.on&&d<bd){bd=d;best=s}}
    if(best&&bd<.5){q.hold+=dt;if(!q.down()){q.tx+=(best.at[0]-q.tx)*Math.min(1,dt*2.4);q.ty+=(best.at[1]-q.ty)*Math.min(1,dt*2.4)}
      if(q.hold>1){q.hold=0;best.on=.001;best.snd=0;q.vx=q.vy=0;if(!life.stars.includes(best.k)){life.stars.push(best.k);save()}}}
    else q.hold=Math.max(0,q.hold-dt*2);
    const [g,w,h,cx,cy,R]=frame(q);g.save();g.beginPath();g.arc(cx,cy,R*1.01,0,pi*2);g.clip();
    g.drawImage(q.mist,cx+(-4.4-q.x*.8)*R,cy+(-2.7-q.y*.8)*R,8.8*R,5.4*R);
    for(const [x,y,r,p,c] of q.dots){const X=(x-q.x)*R,Y=(y-q.y)*R;if(X*X+Y*Y>R*R*1.05)continue;g.globalAlpha=.5+.38*Math.sin(q.t*(1.2+p*.3)+p);g.fillStyle=c;g.beginPath();g.arc(cx+X,cy+Y,r*R/210,0,pi*2);g.fill()}g.globalAlpha=1;
    let shown=null;
    for(const s of q.sets){
      if(Math.hypot(s.at[0]-q.x,s.at[1]-q.y)>1.75)continue;
      if(s.on&&s.on<8.9)s.on+=dt*5;const P=s.p.map(([x,y])=>[cx+(x-q.x)*R,cy+(y-q.y)*R]);
      if(s.on){const n=s.on>=8.9?s.e.length:s.on*s.e.length/7;g.lineCap='round';
        if(s.snd!=null)while(s.snd<Math.min(n,s.e.length)){tone(scale[s.snd%10],.7,.045);s.snd++;if(s.snd===s.e.length){chime();s.snd=null;break}}
        s.e.forEach(([a,b],i)=>{const k=Math.min(1,Math.max(0,n-i));if(!k)return;const A=P[a],B=P[b],x=A[0]+(B[0]-A[0])*k,y=A[1]+(B[1]-A[1])*k;for(const [lw,c] of [[R*.022,'#ffe09a2e'],[R*.0068,'#ffe9b6d9']]){g.lineWidth=lw;g.strokeStyle=c;g.beginPath();g.moveTo(...A);g.lineTo(x,y);g.stroke()}});
        if(Math.hypot(s.at[0]-q.x,s.at[1]-q.y)<.6)shown=s}
      if(s.k==='andromeda'){const [x,y]=P[5],r=R*.05,z=g.createRadialGradient(x+R*.05,y-R*.02,0,x+R*.05,y-R*.02,r);z.addColorStop(0,'#e9e4ffb0');z.addColorStop(1,'#e9e4ff00');g.fillStyle=z;g.fillRect(x-R*.01,y-R*.08,R*.12,R*.12)}
      P.forEach(([x,y],i)=>glint(g,x,y,R*(BIG[s.k]?.includes(i)?.021:.0125)*(s.on?1.2:1),RED[s.k]===i?'#ff9d6b':'#d6e4ff',.82+.18*Math.sin(q.t*3+i*2)));
    }
    if(q.sets.every(s=>s.on>=8.9)){const k=(q.t*.55)%1,n=Math.floor(q.t*.55),x=cx+(hash(n)-.7)*R*1.3+k*R*1.1,y=cy-R*.8*hash(n+5)+k*R*.55,z=g.createLinearGradient(x-R*.4,y-R*.2,x,y);z.addColorStop(0,'#fff0');z.addColorStop(1,'#fffbe2');g.globalAlpha=Math.sin(k*pi);g.strokeStyle=z;g.lineWidth=R*.012;g.beginPath();g.moveTo(x-R*.4,y-R*.2);g.lineTo(x,y);g.stroke();g.globalAlpha=1}
    if(best&&bd>.62&&q.idle>1.2)pointer(g,cx,cy,R,best.at[0]-q.x,best.at[1]-q.y,q.t);
    g.restore();tube(g,w,h,cx,cy,R,q.hold);
    if(shown)say(shown.n,shown.d);else say(0,'');
  }
  function dayFrame(dt){
    const q=scope;drift(q,dt);let best=null,bd=9,far=null,fd=9;
    for(const s of q.spots){const d=Math.hypot(s.a[0]-q.x,s.a[1]-q.y);if(d<bd){bd=d;best=s}if(!life.sights.includes(s.n)&&d<fd){fd=d;far=s}}
    if(!life.sights.includes('自己的家')){far=q.spots[0];fd=Math.hypot(far.a[0]-q.x,far.a[1]-q.y)}
    const hit=bd<.018,got=best&&life.sights.includes(best.n);
    if(hit&&!got){q.hold+=dt*1.5;if(q.hold>1){q.hold=0;life.sights.push(best.n);save();chime()}}else q.hold=Math.max(0,q.hold-dt*2);
    const [g,w,h,cx,cy,R]=frame(q);
    g.font='700 '+Math.round(R*.085)+'px system-ui';g.textAlign='center';
    for(const s of q.spots){if(!life.sights.includes(s.n))continue;const X=(s.a[0]-q.x)/VIEW*R,Y=(s.a[1]-q.y)/VIEW*R;if(X*X+Y*Y>R*R*.62)continue;const x=cx-X,y=cy-Y-R*.17,mine=s.n==='自己的家',w2=g.measureText(s.n).width/2+R*.05;
      g.fillStyle=mine?'#c4694c':'#fff6e0';g.beginPath();g.roundRect(x-w2,y-R*.075,w2*2,R*.135,R*.06);g.fill();g.beginPath();g.moveTo(x-R*.035,y+R*.055);g.lineTo(x+R*.035,y+R*.055);g.lineTo(x,y+R*.1);g.fill();g.fillStyle=mine?'#fff6e0':'#5a4030';g.fillText(s.n,x,y+R*.024)}
    if(far&&fd>.03)pointer(g,cx,cy,R,-(far.a[0]-q.x),-(far.a[1]-q.y),q.t);tube(g,w,h,cx,cy,R,q.hold);
    if(hit&&got)say(best.n,SEEN[best.n]);else say(0,'');
  }
  const vp=V3(),va=V3(),vd=V3();
  function dayView(){
    const q=scope,cp=Math.cos(q.y);vd.set(Math.sin(q.x)*cp,Math.sin(q.y),Math.cos(q.x)*cp);vp.copy(eye);va.copy(eye).addScaledVector(vd,60);
    let d=40;for(;d<460;d+=8)if(eye.y+vd.y*d<Math.max(H(eye.x+vd.x*d,eye.z+vd.z*d),0))break;
    return {pos:vp,at:va,fov:2*Math.atan(VIEW*q.hud.clientHeight/(2*radius()))*180/pi,fog:.22,fx:eye.x+vd.x*d,fz:eye.z+vd.z*d};
  }

  /* ── 野餐墊：躺下、流星、許願 ── */
  let lie=null;const mc=document.createElement('canvas'),mg=mc.getContext('2d');mc.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4';
  const P=8200,dir=(a,b,o)=>o.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b));
  function meteor(){const n=Date.now(),k=Math.floor(n/P)%100000,s=n%P-hash(k)*4200,d=1300+hash(k+3)*600;if(hash(k+9)<.1)return null;const f=s/d;return f<0||f>1.5?null:{k,f:Math.min(1,f),u:f}}
  function lying(dt,t){
    const st=S.seat?.stars?S.seat:null;
    if(!st){if(lie){S.distT=lie.dist;S.pitchT=lie.pitch;S.fp=lie.fp;S.yawT=S.yaw;lie=null;mc.remove()}return}
    if(!lie){lie={st,t:0,yaw:S.yaw,pitch:S.pitchT,dist:S.distT,fp:S.fp,p0:camera.position.clone(),d0:camera.getWorldDirection(V3()).clone(),spark:[],done:-1};S.fp=false;S.pitch=S.pitchT=.72;S.yawT=S.yaw;lie.yaw=S.yaw;root.append(mc);toast(isNight()?'看到流星就點一下，可以許願':'白天適合看雲，晚上會有流星')}
    lie.t+=dt;const y=T.MathUtils.clamp(S.yaw-lie.yaw,-1.25,1.25);if(y!==S.yaw-lie.yaw)S.yaw=S.yawT=lie.yaw+y;
    lie.a=y;lie.b=.03-(S.pitch-.72)*1.25;
    const w=root.clientWidth,h=root.clientHeight,d=Math.min(2,devicePixelRatio||1);if(mc.width!==Math.round(w*d)||mc.height!==Math.round(h*d)){mc.width=Math.round(w*d);mc.height=Math.round(h*d)}
    mg.setTransform(d,0,0,d,0,0);mg.clearRect(0,0,w,h);if(!isNight()||lie.t<1.4)return;
    const m=meteor(),pt=(a,b)=>{dir(a,b,vd).multiplyScalar(200).add(camera.position).project(camera);return vd.z<1?[(vd.x+1)/2*w,(1-vd.y)/2*h]:null};
    if(m){const a=(hash(m.k+1)-.5)*1.1,b=.31+hash(m.k+2)*.2,s=hash(m.k+4)>.5?1:-1,at=f=>pt(a+s*f*.52,b-f*.17),A=at(Math.max(0,m.f-.34)),B=at(m.f);
      if(A&&B){lie.head=B;const o=m.u>1?Math.max(0,1-(m.u-1)*3):Math.min(1,m.u*6),z=mg.createLinearGradient(...A,...B);z.addColorStop(0,'#fff6d800');z.addColorStop(1,'#fffdf0');mg.globalAlpha=o;mg.strokeStyle=z;mg.lineCap='round';mg.lineWidth=h/150;mg.beginPath();mg.moveTo(...A);mg.lineTo(...B);mg.stroke();glint(mg,B[0],B[1],h/170,'#ffeeb8',o)}}
    lie.spark=lie.spark.filter(q=>(q[4]+=dt)<1.5);for(const q of lie.spark){q[0]+=q[2]*dt;q[1]+=q[3]*dt;q[3]+=h*.16*dt;glint(mg,q[0],q[1],h/330*(1+q[5]),q[5]>.5?'#ffe09a':'#ffc2b0',Math.max(0,1-q[4]/1.5))}
  }
  function lieView(){
    const st=lie.st,k=ease(lie.t/1.9),mid=st.mid;dir(lie.a,lie.b,vd);vp.set(mid[0],st.y+1.75,mid[1]);vp.lerpVectors(lie.p0,vp,k);vd.lerpVectors(lie.d0,vd,k).normalize();va.copy(vp).addScaledVector(vd,10);
    return {pos:vp,at:va,fov:38+26*k};
  }
  function wish(){
    if(!lie||!isNight()||lie.t<1.4)return false;const m=meteor();if(!m||lie.done===m.k||!lie.head)return true;
    lie.done=m.k;life.wishes++;save();const h=root.clientHeight;for(let i=0;i<22;i++){const a=i/22*pi*2,v=h*(.06+hash(i+m.k)*.2);lie.spark.push([...lie.head,Math.cos(a)*v,Math.sin(a)*v-h*.03,-hash(i)*.15,hash(i*3)])}
    chime();toast(WISH[m.k%WISH.length]);return true;
  }
  return {open,close,wish,isNight,
    get night(){return !!scope&&scope.night},get on(){return !!scope},
    render(now){if(scope?.night)nightFrame(now)},
    tick(dt,t){if(scope&&!scope.night)dayFrame(dt);lying(dt,t)},
    view(){return scope&&!scope.night?dayView():lie?lieView():null},
    probe(){return {on:!!scope,night:scope?.night,x:scope?.x,y:scope?.y,sets:scope?.sets?.map(s=>[s.k,s.at,s.on]),spots:scope?.spots?.map(s=>[s.n,...s.a]),R:scope?radius():0,lie:!!lie,meteor:meteor(),head:lie?.head,stars:life.stars,sights:life.sights,wishes:life.wishes}},
    aim(x,y){if(scope){scope.tx=x;scope.ty=y}},
    dispose(){close();mc.remove()}};
}
