import * as T from 'three';
import {shape} from './walkScenery.js';
const ink='#423036',milk='#fff2c9',coat='#c57843',jade='#329991',sun='#ffc457';
export function mount(horse){
  const body=shape((B,E,C,R)=>{
    if(horse){
      E(coat,0,1,0,.402,.42,.84);
      E(coat,0,1.35,.57,.27,.56,.29,.45);
      E(ink,0,1.45,.37,.19,.55,.12,.45);
      E(coat,0,1.72,.86,.29,.32,.45,.34);
      E(milk,0,1.55,1.14,.24,.19,.24);
      E(milk,0,1.82,1.11,.093,.19,.09,.44);
      E(ink,0,1.96,.83,.25,.13,.22);
      E(ink,0,.9,-.82,.13,.53,.14,.42);
      E(jade,0,1.24,-.06,.42,.2,.45);
      E(ink,0,1.39,-.06,.34,.1,.36);
      for(const s of [-1,1]){
        E(coat,s*.16,2,.72,.078,.185,.09,-.21,0,-s*.25);
        E(ink,s*.248,1.77,.99,.043,.067,.048);
        E(milk,s*.267,1.8,1.02,.014,.017,.017);
        E(ink,s*.115,1.6,1.34,.03,.025,.027);
        R(ink,[s*.26,1.54,1.06],[s*.26,1.53,.15],.017);
      }
    }else{
      for(const z of [-.64,.64]){
        R(jade,[0,.36,z],[0,.31,0],.033);
        R(jade,[0,.36,z],[0,.89,z<0?-.18:.43],.031);
      }
      R(jade,[0,.31,0],[0,1,-.2],.04);
      R(jade,[0,.31,0],[0,.84,.44],.04);
      R(jade,[0,.76,-.14],[0,.86,.44],.037);
      R(ink,[0,.87,.43],[0,1.29,.37],.031);
      B(ink,0,1.29,.36,.67,.065,.07);
      E(ink,0,.99,-.21,.17,.061,.21);
      for(let j=0;j<5;j++)B(j%2?'#dfa255':'#be8044',0,1+j*.06,.65,.45+j*.025,.059,.32+j*.019);
      for(let j=0;j<7;j++)E(j%2?'#f99478':milk,Math.sin(j*3.7)*.19,1.32+.08*Math.cos(j),.65+.09*Math.cos(j),.073,.07,.076);
    }
  });
  const parts=[];
  for(const s of [-1,1]){
    if(horse)for(const d of [-1,1]){
      const leg=shape((B,E,C)=>{
        E(coat,0,-.2,0,.144,.34,.16);
        C(coat,0,-.56,0,.086,.47,.084);
        C(milk,0,-.74,0,.09,.18,.089);
        E(ink,0,-.86,.022,.108,.085,.13);
      });
      leg.position.set(.235*d,.94,.48*s);body.add(leg);parts.push([leg,d*s]);
    }else{
      const wheel=new T.Mesh(new T.TorusGeometry(.33,.037,7,32),new T.MeshLambertMaterial({color:ink}));
      wheel.rotation.y=Math.PI/2;wheel.position.set(0,.365,.64*s);
      wheel.add(shape((B,E,C,R)=>{
        for(let j=0;j<8;j++){
          const a=j*Math.PI/8,x=.31*Math.cos(a),y=.31*Math.sin(a);
          R(milk,[x,y,0],[-x,-y,0],.009);
        }
        E(sun,0,0,0,.066,.066,.06);
      }));
      body.add(wheel);parts.push([wheel,1]);
    }
  }
  body.visible=false;
  return {body,step(a){for(const [p,d] of parts)if(horse)p.rotation.x=d*.48*Math.sin(a*2.8);else p.rotation.z=-a/.365}};
}
export const names=['春','夏','秋','冬'],fest=['花見野餐','海風紙燈','稻香晚餐','冬夜圍爐'],where=[1,3,2,6];
export function country({world,S,me,water,foliage,diary,save,toast}){
  const parent=world.wing.parent,sites=world.sites;
  const life=diary.country??={plots:[null,null,null],basket:0,wool:0,bonds:{},festivals:[],finds:[]};
  const rides=[],objects=[];
  let mode=0,angle=0,dist=0,season=-1;
  function add(g,m,x,y,z){
    g.add(m);m.position.set(x,y,z);objects.push(m);return m;
  }
  const ground=sites[2].g;
  const beds=Array.from({length:3},(_,i)=>{
    const bed=add(ground,shape((B,E)=>{
      B('#8a5538',0,.09,0,1.08,.17,.85);
      for(const d of [-1,1]){
        B('#d8a25e',0,.15,d*.43,1.17,.16,.062);
        B('#c58a54',d*.55,.15,0,.06,.16,.85);
      }
    }),-2.62+i*1.21,0,-.68);
    return add(bed,shape((B,E)=>{
      for(const x of [-.29,0,.29]){
        E('#ff983d',x,.09,0,.125,.16,.129);
        for(const d of [-1,1])E(d===1?'#a7c350':'#528445',x+d*.06,.33,0,.081,.226,.084,0,0,-.38*d);
      }
    }),0,.16,0);
  });
  const flags=where.map((index,k)=>add(sites[index].g,shape((B,E,C,R)=>{
    for(const d of [-1,1])C('#704637',d*3.3,1.92,0,.06,3.86,.06);
    const pos=j=>[j*.55,3.24+.016*j*j,0];
    for(let j=-5;j<=5;j++){
      R(ink,pos(j-1),pos(j),.017);
      const [x,y]=pos(j);
      E(j%2?milk:['#ff8b9f','#66cbd0','#ff892c','#fc5750'][k],x,y-.22,0,.164,.21,.164);
      C('#86482e',x,y-.41,0,.085,.05,.085);
      C(sun,x,y-.52,0,.022,.18,.022);
    }
    R(ink,pos(5),pos(6),.017);
  },true),0,0,-.62));
  // 參加後，大家留下的餐布、紙燈與點心會在場景裡保留。
  const keepsakes=where.map((index,k)=>add(sites[index].g,shape((B,E,C,R)=>{
    const c=['#d47882','#409b9e','#c97532','#9e4232'][k];
    B(c,0,.053,0,1.71,.05,1.18);
    for(let j=-3;j<=3;j++)B(milk,j*.235,.081,0,.038,.012,1.18);
    for(let j=-1;j<=1;j++){
      C(milk,j*.48,.113,0,.209,.06,.209);
      if(k===1){
        C(j?sun:'#fe8847',j*.48,.404,0,.151,.59,.151);
        C(ink,j*.48,.7,0,.155,.04,.155);
      }else{
        E(['#ffb7bd',sun,milk,'#9c485e'][k],j*.48,.22,0,.153,.11,.161);
        if(k===2)B('#244c43',j*.48,.212,.124,.152,.141,.08);
        if(!k)E('#bc3640',j*.48,.34,0,.071,.06,.074);
      }
    }
  }),-.48,0,1.29));
  const particles=new Float32Array(360);
  for(let j=0;j<particles.length;j++)particles[j]=Math.random()*18-9;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(particles,3));
  const flurry=add(parent,new T.Points(geo,new T.PointsMaterial({size:.083,transparent:true,opacity:.8,depthWrite:false})),0,0,0);
  const natural=()=>Math.floor((new Date().getMonth()+10)%12/3);
  function change(k){
    season=k;flags.forEach((g,i)=>g.visible=i===k);
    flurry.material.color.set(['#ffb5cf','#fff98f','#ffa03b','#ffffff'][k]);
    flurry.material.size=[.09,.049,.105,.068][k];
    foliage.value.fromArray([[1.38,1.28,.48,.31],[1,1,1,0],[1.85,.51,.09,.85],[1.48,1.74,1.98,.79]][k]);
    if(parent.userData.season)parent.userData.season.value=k;
    parent.material?.color?.set(['#fff8f1','#ffffff','#fff2dd','#f5f9ff'][k]);
  }
  change(life.season??natural());
  function ride(n){
    if(mode){rides[mode].body.visible=false;if(!S.seat){me.poseHd=undefined;me.pose=null}}
    mode=n;
    if(!n)return;
    if(!rides[n]){rides[n]=mount(n===2);add(parent,rides[n].body,0,0,0)}
    angle=me.hd||0;
  }
  function tick(dt,t,h,free){
    const k=life.season??natural();if(season!==k)change(k);
    keepsakes.forEach((m,i)=>m.visible=season===i&&life.festivals.includes(i));
    const tide=.10*Math.cos(Math.PI*h/6);
    water.position.y=-.52+tide;
    world.skiff.position.y+=tide;
    beds.forEach((m,i)=>{
      const p=life.plots[i];m.visible=!!p;
      if(p)m.scale.setScalar(p.watered?.49+.51*T.MathUtils.clamp((Date.now()-p.watered)/60000,0,1):.24);
    });
    flurry.position.set(me.x,me.y+4,me.z);
    for(let j=0;j<particles.length;j+=3){
      particles[j]+=.19*dt;if(particles[j]>9)particles[j]-=18;
      particles[j+1]-=dt*(k===1?.13:.78);if(particles[j+1]<-9)particles[j+1]+=18;
    }
    geo.attributes.position.needsUpdate=true;
    if(!mode)return;
    if(!free||S.seat||S.ent||me.swim||me.y<-.44||me.air){ride(0);return}
    const dx=me.x-me.lx,dz=me.z-me.lz,v=Math.hypot(dx,dz);
    if(v>.001&&v<3){angle=Math.atan2(dx,dz);dist+=v}
    const r=rides[mode],bounce=mode===2?.045*Math.sin(dist*5.6):0;
    r.body.visible=!S.fp;r.body.position.set(me.x,me.y+bounce,me.z);
    r.body.rotation.y=angle;r.step(dist);
    me.pose='sit';me.poseHd=angle;
    me.y+=(mode===2?1.465:1.04)+bounce-(me.ch?.hipH||.5)*me.h*.9;
  }
  return {life,ride,tick,get mode(){return mode},get season(){return season},
    seasonSet(n){life.season=n;change(n??natural());save()},
    dispose(){objects.forEach(m=>{m.removeFromParent();m.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})})}};
}
