import { resident } from './residents.js';
import { makeFish } from './fishmodels.js';
import { EYE_FOV, TURN, roomSteps } from './indoorCamera.js';
import { fkeys } from './fkey.js';
import * as T from 'three';

export function enterRoom({root,renderer,kind,groups,collection,open,busy,leave}) {
  const sea=kind==='museum', scene=new T.Scene(), camera=new T.PerspectiveCamera(EYE_FOV,1,.035,40);
  const hud=document.createElement('div');
  hud.className='isleRoom';
  hud.innerHTML=`<style>
  .home3:has(>.isleRoom)>:not(canvas,.isleRoom,.lf,.h3toast){visibility:hidden!important}
  .isleRoom{position:absolute;inset:0;z-index:6;pointer-events:auto;touch-action:none;user-select:none;color:#fff;font:bold 15px system-ui}
  .isleRoom aside{position:absolute;border-radius:30px;border:2px solid #fff9;padding:10px 17px;background:#283632db;color:white;font:inherit;box-shadow:0 3px 12px #1224}
  .isleRoom aside{top:12px;left:14px}
  @media(min-width:561px){.isleRoom .i3key.use{translate:-118% 0}}
  @media(max-width:560px){.isleRoom .i3key.use{translate:0 -118%}}
  .isleRoom .stick{position:absolute;left:24px;bottom:20px;width:100px;height:100px;border-radius:50%;border:2px solid #fff9;background:#132f3d44;display:grid;place-items:center}
  .isleRoom .stick i{width:43px;height:43px;border-radius:50%;background:#fff9;border:2px solid white}
  .isleRoom small{color:white;position:absolute;bottom:16px;left:50%;transform:translateX(-50%);background:#182933a8;padding:6px 13px;border-radius:20px;white-space:nowrap}
  @media(max-width:560px){.isleRoom small{display:none}}
  </style><aside>${sea?'海洋博物館':'小賣部'}</aside><div class="fkdock"><div class="i3pad"></div></div><div class="stick"><i></i></div><small>搖桿或 WASD 移動 · 拖曳環視</small>`;
  root.append(hud);
  const heading=hud.querySelector('aside'), title=heading.textContent;
  const fk=fkeys(hud.querySelector('.i3pad'),'h3');
  const exit=fk('exit'),use=fk('use');
  exit.classList.add('leave');
  exit.set('door','出門');
  use.classList.add('use');
  const stick=hud.querySelector('.stick'),knob=stick.firstElementChild;
  const mats=new Map(),cube=new T.BoxGeometry(),orb=new T.SphereGeometry(.5,14,10),round=new T.CylinderGeometry(.5,.5,1,18);
  function obj(geom,c,x,y,z,w,h,d,parent=scene){
    if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.77}));
    const m=new T.Mesh(geom,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
  }
  const box=(...a)=>obj(cube,...a),ball=(...a)=>obj(orb,...a),cyl=(...a)=>obj(round,...a);
  function label(text,x,y,z,w,h,color){
    const c=document.createElement('canvas');c.width=768;c.height=160;
    const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,768,160);g.strokeStyle='#f9dc98';g.lineWidth=5;g.strokeRect(10,10,748,140);
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff4d9';g.font='bold 86px sans-serif';g.fillText(text,384,82,700);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));m.position.set(x,y,z);scene.add(m);
  }
  const wood=sea?0x194d58:0x884928,trim=sea?0xc99a55:0xe7ac62,wall=sea?0x86baba:0xffdfab;
  scene.background=new T.Color(wall);
  scene.add(new T.HemisphereLight(0xfff8ea,0xffe0c1,1.78));
  const sun=new T.DirectionalLight(0xfff9e4,1.7);sun.position.set(4,8,4);scene.add(sun);
  box(wall,0,2,-4,13,5,.2);box(wall,0,2,5,13,5,.2);
  box(wood,0,4.36,.5,13,.2,10);
  for(let j=0;j<10;j++)for(let i=0;i<13;i++) box(sea?((i+j)%2?0x9bcac6:0xb7ded5):((i+j)%2?0xcf945b:0xdba970),i-6,-.065,j-4,.996,.12,.996);
  for(const s of [-1,1]){
    box(wall,6.45*s,2,.5,.2,5,10);
    box(wood,6.28*s,.43,.5,.16,.86,9);
    for(let j=-3;j<=5;j+=2) box(wood,6.25*s,2,j,.22,4.4,.18);
    box(wood,.62*s,1.43,4.83,1.2,2.86,.18);
    box(0x94d7df,.62*s,1.82,4.71,.96,1.66,.08);
    ball(trim,.19*s,1.12,4.61,.14,.14,.14);
  }
  label('出  口',0,3.22,4.76,1.75,.38, '#22574b');scene.children.at(-1).rotation.y=Math.PI;
  for(const x of [-4,0,4]){
    box(trim,x,4.14,.5,.17,.2,9);
    for(const z of [-1.4,2.3]){
      cyl(wood,x,3.97,z,.04,.53,.04);
      cyl(trim,x,3.71,z,.75,.18,.75);
      const b=ball(0xffedbb,x,3.59,z,.52,.28,.52);b.material.emissive.setHex(0xffca76);
    }
  }
  const obstacles=[],fish=[],bubbles=[],seen=new Set();
  let owner,closed=false;
  const host={ph:.4,greeting:false};
  function tank(x,i){

    box(wood,x,1.78,-3.55,4,3.56,.55);
    const water=document.createElement('canvas'); water.width=512;water.height=320;
    const ctx=water.getContext('2d'), grad=ctx.createLinearGradient(0,0,0,320);
    grad.addColorStop(0,i===1?'#81d8bc':'#71def2');grad.addColorStop(.43,i===1?'#269a8e':'#1781ae');grad.addColorStop(1,'#073b56');
    ctx.fillStyle=grad;ctx.fillRect(0,0,512,320);
    for(let n=0;n<23;n++){
      const q=(n*73)%620;ctx.fillStyle='rgba(228,255,250,.055)';ctx.beginPath();
      ctx.moveTo(q,0);ctx.lineTo(q+12+n%4*8,0);ctx.lineTo(q-96,300);ctx.fill();
    }
    for(let n=0;n<95;n++){
      const q=n*97%512,r=n*n%55+20;
      ctx.fillStyle=n%2?'#0c505979':'#07455769';ctx.beginPath();
      ctx.moveTo(q,320);ctx.quadraticCurveTo(q-18,320-r,q+10,296-r);ctx.quadraticCurveTo(q,312-r,q+6,320);ctx.fill();
    }
    const tex=new T.CanvasTexture(water);tex.colorSpace=T.SRGBColorSpace;
    const back=new T.Mesh(new T.PlaneGeometry(3.86,2.34),new T.MeshBasicMaterial({map:tex}));
    back.position.set(x,1.82,-3.25);scene.add(back);
    box(0xe8ce91,x,.68,-2.12,3.75,.13,.91);
    for(const s of [-1,1])box(wood,x+s*1.91,1.78,-2.44,.18,3.56,1.67);
    for(const y of [.39,3.22]){
      box(wood,x,y,-2.44,4,.71,1.76);box(trim,x,y+.29,-1.54,3.96,.06,.07);
    }
    label(['海水展區','淡水展區','潮間帶'][i],x,3.19,-1.53,2.24,.46,'#174957');
    const glass=box(0x73ebff,x,1.8,-1.64,3.7,2.2,.02);
    glass.material.color.setHex(0x73ebff);glass.material.transparent=true;glass.material.opacity=.065;glass.material.depthWrite=false;
    // One mesh per planted bed. Curved ribbons with a central fold and lighter tips.
    const pos=[],colors=[],indices=[];
    for(let n=0;n<48;n++){
      const side=n%2?1:-1, baseX=x+side*(.92+.82*((n*37)%47)/47);
      const z=-2.96+(n*7%13)*.031, h=.26+.86*Math.pow(.5+.5*Math.sin(13*n+i),2);
      const tone=new T.Color([0x92cd73,0x23ae87,0x389e7b,0xf59272,0x3ec6a5][n%5]);
      for(let j=0;j<=10;j++){
        const u=j/10, w=.046*Math.pow(Math.sin(Math.PI*u),.64);
        const cx=baseX+.11*Math.sin(6*u+n)*u+.17*Math.sin(n)*u;
        const m=pos.length/3;
        for(const edge of [-1,0,1]){
          pos.push(cx+w*edge,.744+u*h,z+.06*Math.sin(u*4+n)+(edge===0?w*.6:0));
          const v=(.2+.85*u)*(edge<0?.66:1);
          colors.push(tone.r*v,tone.g*v,tone.b*v);
        }
        if(j)indices.push(m-3,m-2,m,m,m-2,m+1,m-2,m-1,m+1,m+1,m-1,m+2);
      }
    }
    const bed=new T.BufferGeometry();
    bed.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    bed.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    bed.setIndex(indices);bed.computeVertexNormals();
    scene.add(new T.Mesh(bed,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
    const pebbles=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:1}),110);
    const stone=new T.Object3D();
    for(let j=0;j<110;j++){
      const a=Math.sin(j*13.543+i*31)*1.72, r=.025+.14*(a/1.8)**4;
      stone.position.set(x+a,.746,-2.44+.59*Math.sin(j*7.4));
      stone.rotation.set(.2,j,.28*Math.sin(j));
      stone.scale.set(1.44*r,r*(.55+.4*Math.sin(j)),r);
      stone.updateMatrix();pebbles.setMatrixAt(j,stone.matrix);
      pebbles.setColorAt(j,new T.Color([0x637b72,0x578785,0xbcae86,0x9d9786,0xf5ce95][j%5]));
    }
    scene.add(pebbles);
    for(let j=0;j<7;j++)bubbles.push(ball(0xa6eff3,x-1.5+j*.47,1,-2.19,.045,.045,.045));
  }
  function populate(){
    const have=collection();
    groups.forEach((list,i)=>list.forEach(([key],j)=>{
      if(!have[key]||seen.has(key))return;
      seen.add(key);
      const x=(i-1)*4;
      if(i===2){
        const a=x-1.42+j*.56;
        for(let k=-2;k<=2;k++)ball([0xffadb2,0xffdf98,0xf18e59,0xffdd76,0xff8e65,0xfff8df][j],a+k*.058,1.13,-1.87,.13,.31,.13).rotation.z=-k*.32;
        cyl(trim,a,.89,-1.88,.36,.29,.36);return;
      }
      const g=makeFish(key);
      // These textures were authored for one full-screen catch.
      g.traverse(part=>{
        const tex=part.material?.map, image=tex?.image;
        if(!image || image.width<=512)return;
        const c=document.createElement('canvas');c.width=512;c.height=Math.round(image.height*512/image.width);
        c.getContext('2d').drawImage(image,0,0,c.width,c.height);
        tex.image=c;tex.anisotropy=1;tex.needsUpdate=true;
      });
      const size=new T.Box3().setFromObject(g).getSize(new T.Vector3());
      const length=({maguro:1.02,kingyo:.63,iwashi:.5,fugu:.57,unagi:1.15,tako:.56})[key]||.82;
      g.scale.setScalar(length/Math.max(size.x,size.y,size.z));
      scene.add(g);
      fish.push({g,x,j,key,phase:j*2.4,speed:.38+(j%3)*.07});
    }));
  }
  if(sea){
    [-4,0,4].forEach(tank);populate();
    for(let i=0;i<3;i++)box(wood,(i-1)*4,.01,-.67,2.45,.025,.84);
  }else{
    label('小 島 商 店',0,3.37,-3.77,4,.82,'#a94931');
    for(const x of [-4.35,4.35]){
      box(wood,x,1.45,-3.65,3.5,2.9,.25);
      for(let j=0;j<4;j++){
        box(trim,x,.47+j*.61,-3.32,3.5,.1,.66);
        for(let k=0;k<9;k++){
          const u=x-1.48+k*.37,y=.73+j*.61;
          cyl([0xca563f,0x739465,0xffc255,0x689caf][(j+Math.floor(k/3))%4],u,y,-3.3,.25,.4,.25);
          cyl(0xffebba,u,y+.21,-3.3,.22,.065,.22);
        }
      }
    }
    box(wood,0,.52,-1.89,5.3,1.04,1.1);box(trim,0,1.08,-1.89,5.58,.16,1.23);
    label('歡迎光臨',0,.58,-1.32,2.2,.46,'#39634f');
    obstacles.push([-2.98,2.98,-3.8,-.96]);
    for(const x of [-4.27,4.27]){
      box(wood,x,.47,.63,1.65,.95,2.8);
      box(trim,x,.94,.63,1.8,.14,2.94);
      obstacles.push([x-1.2,x+1.2,-1.13,2.4]);
      for(let j=0;j<6;j++)for(let k=0;k<4;k++){
        const a=x-.62+k*.41,z=-.52+j*.45;
        ball(j<3?0xffa138:0xa6c844,a,1.17,z,.37,.35,.37);
        ball(0x558045,a+.04,1.35,z,.15,.06,.07);
      }
    }
    // 木紋櫃面、桌鈴與小盆栽
    for(let i=0;i<5;i++)box(0xb2734b,0,1.163,-1.385-i*.25,5.55,.012,.242);
    for(const x of [-2.52,-1.65,1.65,2.52])box(0x633d29,x,.53,-1.325,.064,.98,.044);
    cyl(0x392928,.9,1.204,-1.69,.39,.07,.39);
    ball(0xe6ad42,.9,1.25,-1.69,.33,.24,.33);
    cyl(0x704629,.9,1.38,-1.69,.04,.08,.04);cyl(0xe6ad42,.9,1.43,-1.69,.1,.033,.1);
    cyl(0xede4bf,-1.45,1.34,-1.87,.36,.34,.36);
    cyl(0x427973,-1.45,1.48,-1.87,.38,.057,.38);
    cyl(0x554639,-1.45,1.51,-1.87,.33,.03,.33);
    for(let i=0;i<12;i++){
      const a=i*2.4,h=.3+.14*Math.sin(a*3);
      const leaf=ball(i%2?0x478143:0x7caa55,-1.45+Math.cos(a)*.13,1.52+h*.32,-1.87+Math.sin(a)*.13,.18,h,.075);
      leaf.rotation.set(0,-a,-.85,'YXZ');
    }
    for(let i=0;i<3;i++){
      box(i===1?0xe1ad56:0x256059,1.84,1.223+i*.11,-1.91,.64,.105,.42);
      box(0xffeecb,1.84,1.223+i*.11,-1.894,.59,.063,.41);
    }
    resident('m 593633 267963 224e49 yellow glasses apron gold',host).then(model=>{
      if(closed){model.dispose();return}
      owner=model;owner.root.scale.setScalar(2.28);
      owner.root.position.set(0,0,-2.68);scene.add(owner.root);
    }).catch(()=>label('店長暫離',0,1.47,-1.88,1.15,.39,'#39634f'));
  }
  const steps = roomSteps();
  let x=0,z=3.78,yaw=0,pitch=-.06,dx=0,dz=0,joy=null,look=null,px,py,action=null;
  const keys=new Set();
  function reset(){keys.clear();dx=dz=0;joy=look=null;knob.style.transform='';}
  function interact(){if(action&&!busy()){reset();open(kind,action.tab);}}
  use.onclick=interact;exit.onclick=leave;
  function key(e){
    if(e.type==='keyup'){keys.delete(e.code);return}
    if(busy()||e.repeat)return;
    if(e.code==='Escape')leave();
    else if(e.code==='Space'||e.code==='KeyE'){e.preventDefault();interact()}
    else keys.add(e.code);
  }
  window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',reset);
  hud.onpointerdown=e=>{
    if(e.target.closest('button')||busy())return;
    hud.setPointerCapture(e.pointerId);
    if(stick.contains(e.target)){joy=e.pointerId;hud.onpointermove(e)}
    else{look=e.pointerId;px=e.clientX;py=e.clientY}
  };
  hud.onpointermove=e=>{
    if(e.pointerId===joy){
      const r=stick.getBoundingClientRect(),u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2,l=Math.max(34,Math.hypot(u,v));
      dx=u/l;dz=v/l;knob.style.transform='translate('+dx*30+'px,'+dz*30+'px)';
    }else if(e.pointerId===look){
      yaw-=(e.clientX-px)*TURN;pitch=T.MathUtils.clamp(pitch-(e.clientY-py)*TURN,-1.2,1.2);px=e.clientX;py=e.clientY;
    }
  };
  hud.onpointerup=hud.onpointercancel=hud.onlostpointercapture=e=>{
    if(e.pointerId===joy){joy=null;dx=dz=0;knob.style.transform=''}
    if(e.pointerId===look)look=null;
  };
  const free=(a,b)=>Math.abs(a)<5.83&&b>(sea?-1.07:-2.65)&&b<4.29&&!obstacles.some(([l,r,t,q])=>a>l&&a<r&&b>t&&b<q);
  function tick(dt,t){
    if(busy()){reset();return}
    const held=(a,b)=>Number(keys.has(a)||keys.has(b));
    yaw+=(held('KeyQ','ArrowLeft')-held('KeyR','ArrowRight'))*dt*2;
    const u=dx+held('KeyD')-held('KeyA'),v=dz+held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
    const d=dt*3.35/Math.max(1,Math.hypot(u,v)),a=x+d*(u*Math.cos(yaw)+v*Math.sin(yaw)),b=z+d*(v*Math.cos(yaw)-u*Math.sin(yaw));
    const wasX=x,wasZ=z;
    if(free(a,z))x=a;if(free(x,b))z=b;
    action=null;
    if(sea){
      populate();
      const i=Math.round(x/4)+1;
      if(z<1.04&&Math.abs(x-(i-1)*4)<1.9)action={name:['海水展區','淡水展區','潮間帶'][i]+' · 捐贈',tab:String(i)};
      for(const {g,x:cx,j,key,phase,speed} of fish){
        const p=t*speed+phase, drift=Math.sin(p);
        g.position.set(cx+1.22*drift,1.23+(j%4)*.407+.065*Math.sin(2*p),-2.44+.39*Math.cos(p));
        g.rotation.y=Math.atan2(-.39*drift,-1.22*Math.cos(p));
        g.rotation.z=.055*Math.sin(p*2);
        if(key==='tako')g.rotation.y=.42*Math.sin(p);
        if(t-(g.userData.lastWag??-1) >= 1/30){
          g.userData.wag?.(t*.67+phase);
          g.userData.lastWag=t;
        }
      }
      bubbles.forEach((m,i)=>m.position.y=.88+(i*.47+t*.28)%1.93);
    }else if(z<.94&&Math.abs(x)<2.6)action={name:'和店員說話',tab:'sell'};
    if(owner){
      host.greeting=Math.hypot(x,z+2.68)<4.5;
      owner.root.rotation.y=T.MathUtils.clamp(Math.atan2(x,z+2.68),-.8,.8);
      owner.update(false,0,t,{});
    }
    use.set(action ? (sea ? 'sign' : 'cart') : '', sea ? '捐贈' : '交談');
    const label=sea && action ? action.name : title;
    if(heading.textContent!==label)heading.textContent=label;
    if(action && use.getAttribute('aria-label')!==action.name) {
      use.setAttribute('aria-label',action.name);
      use.title=action.name;
    }
    const cv=renderer.domElement;
    camera.aspect=cv.clientWidth/Math.max(1,cv.clientHeight);camera.updateProjectionMatrix();
    const {side,up}=steps(Math.hypot(x-wasX,z-wasZ),dt);
    camera.position.set(x+side*Math.cos(yaw),1.57+up,z-side*Math.sin(yaw));camera.rotation.set(pitch,yaw,0,'YXZ');
    renderer.setRenderTarget(null);renderer.render(scene,camera);
  }
  return {tick,dispose(){
    window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',reset);hud.remove();
    closed=true;
    if(owner){scene.remove(owner.root);owner.dispose()}
    for(const {g} of fish){scene.remove(g);g.userData.free()}
    const geo=new Set(),materials=new Set();
    scene.traverse(m=>{if(m.isMesh){if(m.isInstancedMesh)m.dispose();geo.add(m.geometry);materials.add(m.material)}});
    geo.forEach(g=>g.dispose());materials.forEach(m=>{m.map?.dispose();m.dispose()});
  }};
}
