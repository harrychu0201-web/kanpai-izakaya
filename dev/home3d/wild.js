import { fkdock } from './fkey.js';
import * as T from 'three';
import {shape} from './walkScenery.js';
// 從島上轉入側視小徑，沿用同一個 WebGL context。離開後保留出發點和相機。
export function wild({sea,root,renderer,life,save,exit}){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(51,1,.1,90);
  const bg=sea?'#247e97':'#ffd9ad';
  scene.background=new T.Color(bg);scene.fog=new T.FogExp2(bg,sea?.052:.034);
  scene.add(new T.HemisphereLight(sea?'#cfffff':'#fff7da',sea?'#407caa':'#976080',2));
  const light=new T.DirectionalLight('#fff3cc',2);light.position.set(-5,12,6);scene.add(light);
  const rnd=i=>.5+.5*Math.sin(i*176.47+Math.sin(i*78.2)*98);
  function put(m,x=0,y=0,z=0){scene.add(m);m.position.set(x,y,z);return m}
  const lo=sea?-15:0,hi=lo+15;
  const points=sea?[[-4,-4,'珊瑚花園'],[5,-9,'沉船的舊鐘'],[-2,-14,'月光貝']]:[[4,4,'燕子巢'],[-5,9,'瀑布後的晶洞'],[2,14,'雲上花田']];
  const rocks=sea?['#233c5c','#226477','#245269']:['#875c4f','#ad785d','#775654'];
  put(shape((B,E,C,R)=>{
    B(rocks[0],0,lo+7,-5,52,52,2);
    for(let i=-10;i<=10;i++)for(let j=-3;j<=9;j++){
      const x=i*2+rnd(i*j),y=lo+j*2.2;
      const cave=!sea&&Math.hypot(x+5,y-9)<3;
      E(rocks[Math.abs(i+j)%3],x,y,cave?-4:-2.6,1.98,1.5,cave?.4:1+rnd(i+j),0,.23*i,j*.12);
      if(!sea&&!cave&&rnd(j-i)>.35)E('#76864a',x,y+1.16,-2.11,1.74,.49,1.27);
    }
    for(let i=-21;i<=21;i++){
      const x=i*.6,y=lo-.74+.28*rnd(i);
      E(sea?'#e4c789':'#9cad59',x,y,0,1.18,.57,2.4);
      if(sea){
        for(let j=-1;j<=1;j++){
          const c=i%3?'#de7265':'#e0aa48',h=.45+rnd(i)*1.28;
          R(c,[x,y,-.42],[x+j*.32,y+h-.25*Math.abs(j),-.4],.068);
          E(c,x+j*.32,y+h-.25*Math.abs(j),-.4,.1,.16,.1);
        }
        E('#307a67',x,y+.39,.74,.12,.72,.1,0,0,.48*Math.sin(i));
      }else{
        E('#88ae57',x,13.14,-1,1.04,.54,1.26);
        E(i%2?'#ffe984':'#fffdd9',x,13.76,-.5,.14,.19,.14);
      }
    }
    if(sea){
      B('#764336',5,-10.4,-.7,5,.88,1,0,0,.19);
      R('#aa7149',[4,-10,-.7],[3,-6,-.7],.12);
      R('#aa7149',[1.64,-7,-.7],[5.3,-6.1,-.7],.083);
      C('#f5ad47',5,-9,-.52,.43,.65,.43);
      C('#ffce7c',5,-9.35,-.52,.55,.1,.55);
      for(let j=-3;j<=3;j++)E('#ffa8a3',-2+j*.16,-14.41,-.35,.19,.63,.24,0,0,-j*.34);
    }else{
      E('#322c46',-5,9,-2.29,2.4,1.95,.55);
      for(let j=-4;j<=4;j++){
        E('#a7fff6',-5+j*.42,7.75,-1.53,.2,.35+rnd(j),.28,0,0,-j*.12);
        E('#745037',4+j*.14,3.52,-.56,.22,.18,.27);
      }
      for(let j=0;j<3;j++)E('#ffefcc',3.7+j*.3,3.78,-.56,.15,.22,.16);
    }
  }));
  if(!sea){
    const falls=put(shape((B,E)=>{
      for(let j=0;j<13;j++)B(j%2?'#90f2ff':'#a3d8ec',-6.5+j*.27,9,-.78,.32,22,.13);
      for(let i=0;i<28;i++)E('#edfdff',-7+i*.16,.24+.25*Math.sin(i),-.5,.48,.45,.52);
    },true));
    falls.material.transparent=true;falls.material.opacity=.54;falls.material.depthWrite=false;
  }
  // 岩縫植被與潮間帶，讓三個高度有各自的線索。
  put(shape((B,E,C,R)=>{
    for(let i=0;i<62;i++){
      const x=rnd(7*i)*28-14,y=lo+15*rnd(i+81),z=-.83;
      if(!sea){
        if(x>-7&&x<-3.1)continue;
        E(i%2?'#dba06d':'#b7825b',x,y,z,.36+rnd(i)*.37,.18,.34);
        if(i%3)continue;
        for(let d=-2;d<=2;d++){
          E('#709443',x+.092*d,y+.24,z,.085,.24,.07,0,0,-.42*d);
          if(d%2)E('#fff0a5',x+.19*d,y+.4,z,.092,.084,.083);
        }
      }else if(i%3===0||Math.hypot(x+4,y+4)<2.5){
        E('#193f53',x,y,z,1.08,.36,.53);
        for(let d=-3;d<=3;d++){
          const c=i%2?'#66bb99':'#f27a6c',u=x+.155*d,h=.43+.52*rnd(i+d);
          R(c,[u,y,z],[u+d*.12,y+h,z],.051);
          E(i%2?'#83dfbb':'#ffb284',u+d*.12,y+h,z,.075,.14,.08);
          R(c,[u,y+.25,z],[u+.15,y+.49,z],.04);
        }
      }
    }
  }));
  if(sea){
    const rays=put(shape(B=>{for(let i=-4;i<=4;i++)B('#a4fef1',i*3,-4,1.4,.26+rnd(i)*.54,32,.02,0,0,-.32)},true));
    rays.material.transparent=true;rays.material.opacity=.055;rays.material.depthWrite=false;
  }
  const fish=Array.from({length:sea?14:4},(_,i)=>put(shape((B,E)=>{
    const c=sea?(i%2?'#ffae42':'#6fe1e9'):'#293f56';
    E(c,0,0,0,.31,.135,.12);E(c,-.3,0,0,.092,.17,.05);
    E('#132e48',.19,.041,.093,.036,.038,.034);
    if(sea)E('#fff3ce',0,0,0,.058,.14,.13);
    else E(c,-.05,.14,0,.094,.32,.07,0,0,.67);
  }),0,lo+1+rnd(i)*13,-.38));
  const dots=points.map(([x,y])=>put(shape((B,E)=>{
    E('#fff1a4',0,0,0,.167,.167,.167);
    for(let i=0;i<12;i++)E('#ffdf89',.45*Math.sin(i*.524),.45*Math.cos(i*.524),0,.037,.037,.037);
  },true),x,y,.4));
  const hero=put(shape((B,E,C,R)=>{
    E('#e6793c',0,0,0,.31,.43,.26);
    E('#33465a',0,.41,0,.397,.371,.35);
    E('#ffe1b7',0,.37,.17,.316,.27,.227);
    E(sea?'#55cccd':'#ffbb40',0,.64,0,.42,.21,.4);
    if(sea)E('#225870',0,.415,.35,.33,.154,.075);
    for(const d of [-1,1]){
      E(sea?'#abffff':'#37282c',d*.134,.41,.42,.036,.064,.025);
      E('#293b58',d*.14,-.43,0,.114,.27,.12,0,0,d*.19);
      E('#ffd063',d*.19,-.64,0,.14,.11,sea?.36:.18);
      E('#ffcc94',d*.37,.14,0,.11,.246,.12,0,0,-d*.54);
    }
  }),0,sea?-1:1,.52);
  const dust=new Float32Array(600);
  for(let j=0;j<200;j++)dust.set([sea?rnd(j)*25-12:-6.5+rnd(j)*3.3,lo+rnd(j+4)*18,rnd(j+9)*1.8],3*j);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(dust,3));
  put(new T.Points(geo,new T.PointsMaterial({color:'#efffff',size:.064,transparent:true,opacity:.7})));
  const hud=document.createElement('div');
  hud.style.cssText='position:absolute;inset:0;z-index:91;touch-action:none;cursor:crosshair;color:white;text-shadow:0 2px 4px #152940;text-align:center;font:bold 15px system-ui';
  hud.innerHTML='<div style="padding:16px 4px 36px;background:linear-gradient(#092534bf,transparent);pointer-events:none"></div>';
  const curtain=document.createElement('style');
  curtain.textContent='.islandTrip > :not(canvas):not(.tripHud):not(:has(canvas)){visibility:hidden!important}';
  hud.className='tripHud';root.classList.add('islandTrip');root.append(curtain,hud);{const leave=fkdock(hud)('leave');leave.set('door','離開','回到島上');leave.onclick=exit}
  let goal=null,last=0,t=0;
  const keys=new Set(),heroPos=hero.position;
  function key(e){
    if(e.key==='Escape'){exit();return}
    const k=e.key.toLowerCase();
    if(['w','s','a','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){
      e.preventDefault();if(e.type==='keydown'){keys.add(k);goal=null}else keys.delete(k);
    }
  }
  const blur=()=>keys.clear();
  window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',blur);
  function point(e){
    if(e.target!==hud)return;
    const rect=hud.getBoundingClientRect(),v=2*(cam.position.z-heroPos.z)*Math.tan(cam.fov*Math.PI/360);
    goal=[cam.position.x+((e.clientX-rect.left)/rect.width-.5)*cam.aspect*v,cam.position.y+(.5-(e.clientY-rect.top)/rect.height)*v];
  }
  hud.onpointerdown=point;hud.onpointermove=e=>{if(e.buttons)point(e)};
  return {render(now){
    const dt=Math.min(.1,(now-(last||now))/1000);t+=dt;last=now;
    const held=(a,b)=>Number(keys.has(a)||keys.has(b));
    const dx=goal?goal[0]-heroPos.x:held('d','arrowright')-held('a','arrowleft');
    const dy=goal?goal[1]-heroPos.y:held('w','arrowup')-held('s','arrowdown');
    const speed=Math.min(1,dt*4/Math.max(.001,Math.hypot(dx,dy)));
    heroPos.x=T.MathUtils.clamp(heroPos.x+dx*speed,-10,10);heroPos.y=T.MathUtils.clamp(heroPos.y+dy*speed,lo,hi);
    hero.rotation.z=Math.abs(dx)>.05?-Math.sign(dx)*(sea?.93:.19):.06*Math.sin(t*3);
    hero.rotation.y=sea?0:Math.PI;hero.rotation.x=sea?0:.14*Math.sin(t*5);
    const order=points.map(([x,y,name],i)=>{
      const d=Math.hypot(x-heroPos.x,y-heroPos.y);
      if(d<1.04&&!life.finds.includes(name)){life.finds.push(name);save()}
      dots[i].visible=!life.finds.includes(name);dots[i].rotation.z=t;
      return {name,d,x,y,i};
    });
    const nearest=order.filter(o=>dots[o.i].visible).sort((a,b)=>a.d-b.d)[0];
    const found=order.find(o=>o.d<1.04);
    const dir=nearest?['→','↗','↑','↖','←','↙','↓','↘'][(Math.round(Math.atan2(nearest.y-heroPos.y,nearest.x-heroPos.x)*4/Math.PI)+8)%8]:'';
    hud.firstChild.textContent=(sea?'潛水':'攀岩')+' · 點選移動或 WASD　'+(found?'發現了'+found.name:nearest?dir+' '+nearest.name:'風景都記進手帳了');
    for(let i=1;i<dust.length;i+=3){dust[i]+=dt*(sea?.69:-6);if(dust[i]>hi+2)dust[i]=lo;if(dust[i]<lo)dust[i]=hi+2}
    geo.attributes.position.needsUpdate=true;
    fish.forEach((f,i)=>{f.position.x=(i*5.31+t*(.64+rnd(i)))%26-13;f.rotation.z=.18*Math.sin(i+t*3)});
    cam.aspect=hud.clientWidth/Math.max(hud.clientHeight,1);cam.updateProjectionMatrix();
    cam.position.set(heroPos.x,heroPos.y,Math.min(18,Math.max(8,5/cam.aspect)));
    renderer.render(scene,cam);
  },dispose(){
    window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',blur);
    root.classList.remove("islandTrip");curtain.remove();hud.remove();scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
  }};
}
