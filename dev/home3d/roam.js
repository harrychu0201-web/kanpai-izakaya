import * as T from 'three';
import {shape} from './walkScenery.js';

// 限制在有實際海床網格的區域。陸地上的 NPC 尋路繼續使用原邊界。
export const coastRange=(x,z)=>x>-262&&x<258&&z>-439&&z<81;
export function gradient(H,x,z){
  const dx=H(x+.5,z)-H(x-.5,z),dz=H(x,z+.5)-H(x,z-.5);
  return {grade:Math.hypot(dx,dz),heading:Math.atan2(dx,dz)};
}
export const pace=(grade)=>grade<.62?1:Math.max(.15,1/(1+1.65*(grade-.62)));
export const sector=(x,z)=>z>24?0:z<-343?2:x<0?3:1;
export const regions=['南灣珊瑚','東海草林','北海星砂','西岸貝床'];
const clamp=T.MathUtils.clamp;
const hash=(x,z)=>{const n=Math.sin(x*25.71+z*73.72)*43488;return n-Math.floor(n)};
function reef(scene,H){
  const group=new T.Group();scene.add(group);
  const rock=shape((B,E,C)=>{
    E('#4b6064',0,.087,0,.81,.39,.65);
    E('#638c86',-.57,.097,.13,.49,.29,.42);
    for(let j=0;j<5;j++){
      const x=.4*Math.sin(j*3.7),z=.31*Math.cos(j*3.7);
      E('#e49f58',x,.29+j*.078,z,.48-j*.046,.075,.36,j*.04,.6*j,.13);
      E('#ffce85',x,.274+j*.078,z,.49-j*.046,.061,.376,j*.04,.6*j,.13);
    }
  });
  const coral=shape((B,E,C,R)=>{
    for(let j=-3;j<=3;j++){
      const x=j*.139,y=.5+.26*Math.cos(j*2.84)+.14*Math.sin(j*4.17),c=j%2?'#f67b69':'#ffb458';
      R(c,[0,.035,0],[x,.36,.08*j],.059);
      R(c,[x,.36,.08*j],[x*1.29,y+.19,.08*j],.041);
      R(c,[x,.42,.08*j],[x+.143,y+.1,.08*j],.032);
      E('#ffe6aa',x*1.29,y+.19,.08*j,.057,.062,.059);
    }
  });
  const weed=shape((B,E)=>{
    for(let j=-3;j<=3;j++)E(j%2?'#219c8a':'#8fb754',.107*j,.46,.071*Math.sin(j),.085,.6+.19*Math.cos(j*4),.061,0,0,-j*.133);
  });
  const star=shape((B,E,C,R)=>{
    for(let j=0;j<5;j++){
      const a=j*Math.PI*.4;
      E('#ffac57',Math.sin(a)*.163,.04,Math.cos(a)*.163,.089,.067,.224,0,a);
      E('#ffe699',Math.sin(a)*.155,.112,Math.cos(a)*.155,.034,.021,.034);
    }
  });
  const shell=shape((B,E)=>{
    for(let j=-3;j<=3;j++)E(j%2?'#ffd2c0':'#fff4c9',.085*j,.105,.02,.081,.13,.324,0,.18*j);
    E('#f7fff9',0,.224,.16,.091,.091,.091);
  });
  const batches=[coral,weed,star,shell,rock].map(m=>{
    const b=new T.InstancedMesh(m.geometry,m.material,196);b.frustumCulled=false;group.add(b);return b;
  });
  const fish=Array.from({length:3},(_,j)=>{
    const m=shape((B,E)=>{
      const c=['#ff8844','#ffe37c','#6ad8d7'][j%3];
      E(c,0,0,0,.312,.179,.09);for(const side of [-1,1]){
        E(c,-.35,.066*side,0,.136,.057,.026,0,0,-side*.62);
        E('#ffc66c',0,.142*side,0,.13,.067,.022);
        E('#ffe3a5',.011,-.05,side*.092,.10,.054,.025,0,.39*side,.31);
      }
      E('#fff6d7',-.059,0,0,.055,.175,.102);
      for(const d of [-1,1])E('#222b40',.168,.045,.068*d,.032,.032,.015);
    });
    const school=new T.InstancedMesh(m.geometry,m.material,4);
    school.frustumCulled=false;school.instanceMatrix.setUsage(T.DynamicDrawUsage);
    group.add(school);return school;
  });
  const roof=new T.Mesh(new T.PlaneGeometry(124,124),new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{clock:{value:0}},
    vertexShader:'varying vec3 world;void main(){vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`varying vec3 world;uniform float clock;
      void main(){
        vec2 q=world.xz;
        float d=distance(world,cameraPosition);
        float r=sin(q.x*3.+sin(q.y*2.+clock))+sin(q.y*4.+sin(q.x*2.-clock));
        vec3 c=mix(vec3(.04,.43,.52),vec3(.39,.82,.81),.41+.12*r+.21*pow(max(0.,1.-abs(r)),3.));
        gl_FragColor=vec4(mix(c,vec3(.0097,.181,.242),smoothstep(3.,21.,d)),1.);
        #include <colorspace_fragment>
      }`
  }));
  roof.rotation.x=Math.PI/2;group.add(roof);
  const dust=new Float32Array(780);
  for(let j=0;j<dust.length;j++)dust[j]=(hash(j,9)-.5)*19;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(dust,3));
  const bubbles=new T.Points(geo,new T.PointsMaterial({color:'#c1faf7',transparent:true,opacity:.62,size:.046,depthWrite:false}));
  group.add(bubbles);
  let lastX,lastZ;
  const stamp=new T.Object3D();
  function tick(x,z,y,t,dt,level){
    roof.position.set(x,level,z);roof.material.uniforms.clock.value=t*.47;
    const cx=Math.round(x/2.2),cz=Math.round(z/2.2);
    if(lastX!==cx||lastZ!==cz){
      lastX=cx;lastZ=cz;
      batches.forEach(b=>b.count=0);
      // Fixed reef centres, irregular fans and open sand between colonies.
      for(let a=cx-6;a<=cx+6;a++)for(let j=cz-6;j<=cz+6;j++){
        if(hash(a,j+19)<.79)continue;
        const x0=(a+hash(a,j)*.91)*2.2,z0=(j+hash(j,a)*.91)*2.2;
        for(let k=0;k<5;k++){
          const angle=k*2.4+hash(a,j-8)*6.28,r=k===0?0:.62+.95*hash(a-k,j+k);
          const u=x0+r*Math.sin(angle),v=z0+r*Math.cos(angle),h=H(u,v);
          if(u< -265||u>261||v< -442||v>84||h>-2.5)continue;
          const kind=k===0?4:k<3?sector(u,v):Math.floor(hash(a-k,j+33)*4);
          const b=batches[kind];if(b.count>=b.instanceMatrix.count)continue;
          stamp.position.set(u,h-.019,v);stamp.rotation.y=angle;
          stamp.scale.setScalar(k===0?.65+hash(a,j-7)*1.33:.39+hash(a+k,j-7)*.82);
          stamp.scale.y*=.68+.64*hash(j+23,a);stamp.updateMatrix();b.setMatrixAt(b.count++,stamp.matrix);
        }
      }
      batches.forEach(b=>b.instanceMatrix.needsUpdate=true);
    }
    bubbles.position.set(x,y,z);
    for(let j=1;j<dust.length;j+=3){dust[j]+=.35*dt;if(dust[j]>9.5)dust[j]-=19}
    geo.attributes.position.needsUpdate=true;
    fish.forEach((school,k)=>{
      school.count=0;
      for(let j=0;j<4;j++){
        const id=k*4+j,phase=t*(.20+k*.028)+k*2.1;
        const a=phase+j*.215+.071*Math.sin(t*.73+id);
        const r=3.48+k*1.37+.63*Math.sin(id*13.9)+.31*Math.sin(t*.67+id*.37);
        const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
        const h=Math.min(-1.52,y+1+Math.sin(t*.71+k)*.69+.32*Math.cos(j*4+t*.91));
        if(H(u,v)>=h-.36)continue;
        stamp.position.set(u,h,v);
        stamp.rotation.set(0,-a-Math.PI*.5+.21*Math.sin(5*t+id),.09*Math.cos(t+id),'YXZ');
        stamp.scale.setScalar(.69+.141*j);stamp.updateMatrix();
        school.setMatrixAt(school.count++,stamp.matrix);
      }
      school.instanceMatrix.needsUpdate=true;
    });
  }
  return {group,tick,dispose(){group.removeFromParent();group.traverse(m=>{m.geometry?.dispose();m.material?.dispose();if(m.isInstancedMesh)m.dispose()})}};
}
export function roaming({scene,env,root,S,me,H,toast,blocked}){
  let bed=null,target=0,depth=0,shore={x:165,z:35},waterDepth=0,ready=false;
  const ui=document.createElement('div');
  ui.style.cssText='position:absolute;right:3%;top:30%;z-index:13;display:grid;gap:5px;justify-items:end;pointer-events:none;font:bold 14px system-ui;color:#fff';
  ui.innerHTML='<style>.seaControls button,.seaControls span{font:bold 14px system-ui;background:#134d58e8;color:#fff5d8;padding:10px 12px;border:1px solid #fff1ce99;border-radius:20px}.seaControls button{cursor:pointer;pointer-events:auto}.seaControls [hidden]{display:none!important}@media(max-height:470px){.seaControls{top:21%!important;gap:3px!important}.seaControls button,.seaControls span{padding:6px 10px;font-size:13px}}.seaControls span{background:#122f3ac9;border-color:transparent}.seaControls button:disabled{opacity:.48}.seaControls button:last-child{color:#54381f;background:#ffdfab}.seaControls button:active{transform:scale(.96)}</style><span></span><button>下潛</button><button>往上游</button><button>浮出水面</button><button>回岸</button>';
  ui.className='seaControls';root.append(ui);
  for(const e of ['pointerdown','touchstart','wheel'])ui.addEventListener(e,event=>event.stopPropagation());
  const label=ui.querySelector('span'),[down,up,top,back]=ui.querySelectorAll('button');
  const seaFog=new T.FogExp2('#197587',.083),ceiling=new T.Color('#228ca7');
  let prevX,prevZ;
  function reset(){depth=target=0;me.diving=false;if(bed)bed.group.visible=false}
  function change(d){
    if(!ready||waterDepth<2.35)return;
    target=clamp(target+d,0,waterDepth-1.41);
    if(target>0&&target<.85)target=d<0?0:.85;
    S.tgt=null;S.fp=false;
  }
  down.onclick=()=>change(target?1:1.6);up.onclick=()=>change(-1);top.onclick=()=>{target=0};
  back.onclick=()=>{
    if(!shore)return;reset();S.tgt=null;S.lookMe=null;
    me.x=me.lx=shore.x;me.z=me.lz=shore.z;me.y=H(me.x,me.z);
    me.swim=false;me.depth=0;S.cam.set(me.x,me.y+1,me.z);S.camD=null;toast('回到岸邊了。');
  };
  function tick(dt,t,active){
    const travelled=prevX==null?0:Math.min(.33,Math.hypot(me.x-prevX,me.z-prevZ));
    prevX=me.x;prevZ=me.z;
    const level=env.water.position.y+.02;
    waterDepth=level-H(me.x,me.z);
    ready=active&&!S.seat&&!S.ent&&!me.pose&&!me.air;
    if(ready&&!me.swim&&waterDepth<-.25&&!blocked(me.x,me.z,.36)&&!me.jy)shore={x:me.x,z:me.z};
    if(!ready||!me.swim||waterDepth<2.05)reset();
    target=clamp(target,0,Math.max(0,waterDepth-1.41));
    depth=clamp(depth+clamp(target-depth,-dt*3.4,dt*3.4),0,Math.max(0,waterDepth-1.41));
    me.diving=depth>.31;
    if(me.swim&&depth>0)me.y=Math.max(H(me.x,me.z)+.14,level-1.14-depth);
    if(me.diving){
      S.fp=false;
      if(!bed)bed=reef(scene,H);
      bed.group.visible=true;bed.tick(me.x,me.z,me.y,t,dt,level-.06);
    }else if(bed)bed.group.visible=false;
    me.climbing=false;
    if(ready&&!me.depth&&!me.swim&&me.y>.1&&!me.jy){
      const slope=gradient(H,me.x,me.z);
      me.climbing=slope.grade>.73;
      if(me.climbing){
        S.lookMe=null;me.climbAngle=slope.heading;me.incline=Math.atan(slope.grade);
        me.grip=(me.grip??.52)+(me.moving?travelled*Math.min(2.24,Math.hypot(1,slope.grade))*3.21:0);
      }
    }
    const wet=ready&&me.swim;
    if(!wet&&!me.climbing){
      if(ui.style.display!=='none')ui.style.display='none';
      return;
    }
    ui.style.display='grid';
    down.hidden=!wet||waterDepth<2.35;up.hidden=top.hidden=!wet||!target;
    down.disabled=target>=waterDepth-1.42;back.hidden=!wet||!shore;
    const msg=me.climbing?'攀爬中 · '+Math.round(me.y)+' m':me.diving?regions[sector(me.x,me.z)]+' · '+depth.toFixed(1)+' m':waterDepth<2.35?'往深水處游':'可以下潛';
    if(label.textContent!==msg)label.textContent=msg;
  }
  function camera(pos,look){
    if(me.swim&&!me.diving&&!S.fp){
      pos.y=Math.max(pos.y,env.water.position.y+.62);
      look.y=env.water.position.y+.22;
    }
    if(!me.diving)return;
    const level=env.water.position.y,sy=Math.sin(S.yaw),cy=Math.cos(S.yaw);
    const dist=clamp(S.dist*.59,1.9,5.4);
    let d=.12;
    while(d<dist&&d<3.8&&H(me.x+sy*d,me.z+cy*d)<level-1.04)d+=.15;
    d=Math.max(.1,d-.15);
    const x=me.x+sy*d,z=me.z+cy*d;
    const y=clamp(me.y+1.45+Math.sin(S.pitch)*.85,H(x,z)+.39,level-.27);
    pos.set(x,y,z);look.set(me.x-sy*.9,me.y+.93-Math.sin(S.pitch)*.64,me.z-cy*.9);
  }
  function draw(render){
    if(!me.diving)return render();
    const fog=scene.fog,bg=scene.background,hidden=[env.water,env.sky,env.clouds].filter(m=>m?.visible);
    hidden.forEach(m=>m.visible=false);
    scene.fog=seaFog;scene.background=ceiling;
    try{render()}finally{scene.fog=fog;scene.background=bg;hidden.forEach(m=>m.visible=true)}
  }
  return {tick,camera,draw,reset,dispose(){ui.remove();bed?.dispose()}};
}
