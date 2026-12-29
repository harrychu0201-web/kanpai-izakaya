// 星燈鎮北坡。步道、地圖與植被共用同一組座標。
import * as T from 'three';

export const trails = [
  [[-17,-124],[-30,-155],[-24,-198],[-44,-220],[-32,-242],[0,-258],[32,-275],[15,-294],[-8,-305],[0,-316]],
  [[-94,-102],[-128,-84],[-169,-68],[-183,-119],[-154,-157],[-148,-211],[-105,-229],[-44,-220]],
  [[-148,-211],[-125,-273],[-86,-293],[-60,-276],[0,-258]],
  [[84,-90],[120,-111],[164,-123],[183,-87],[176,-42],[159,4],[127,-37],[120,-111]],
  [[164,-123],[143,-173],[153,-224],[95,-252],[56,-223],[46,-168]],
  [[56,-223],[0,-258]], [[95,-252],[69,-294],[32,-275]],
  [[-86,-293],[-41,-322],[0,-316],[44,-332],[69,-294]]
].map(line=>{
  const result=[line[0]];
  for(let i=1;i<line.length-1;i++){
    const [x,z]=line[i];
    const toward=([a,b])=>{
      const f=Math.min(.26,7/Math.hypot(a-x,b-z));
      return [x+(a-x)*f,z+(b-z)*f];
    };
    const start=toward(line[i-1]),end=toward(line[i+1]);
    for(let j=0;j<=4;j++){
      const t=j/4,k=1-t;
      result.push([k*k*start[0]+2*k*t*x+t*t*end[0],k*k*start[1]+2*k*t*z+t*t*end[1]]);
    }
  }
  return [...result,line.at(-1)];
});
export const villages = [[-169,-68],[-148,-211],[164,-123],[159,4]];
// 螢火蟲、足湯、營火、賞鳥、吊床、觀星
export const clearings = [[-44,-220],[56,-223],[0,-258],[-60,-276],[69,-294],[0,-316]];
const pads = [...clearings,...villages];
const step = t => (t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
const ridge = (x,z) => 57*step((-z-163)/162)*step((402+z)/60)*step((182-Math.abs(x))/147);
export function upland(x,z,h,noise,pd) {
  const edge=step((Math.abs(x)-97)/50);
  if (!edge && z>=-163) return h;
  const base=(x,z)=> 6 + ridge(x,z);
  let y=h+(base(x,z)-h)*Math.max(edge,step((-z-163)/43));
  y+=(noise(x*.014,z*.014)-.5)*Math.max(edge,step((-z-168)/65))*9;
  // 路肩外才增加岩脊與短草坡，不把小尺度起伏帶到腳下。
  const wild=step((pd-2.5)/9)*Math.max(edge,step((-z-175)/35));
  y+=wild*((noise(x*.055,z*.055)-.48)*4.6+Math.sin(x*.18+z*.06)*1.25);
  for(const [a,b] of pads){
    const d=(x-a)**2+(z-b)**2;
    if(d<900) return base(a,b)+(y-base(a,b))*step((Math.sqrt(d)-12)/18);
  }
  // 東邊溪谷接入海灣，兩段路堤留作過溪點。
  if(z>-177 && x>110) {
    const dx=Math.abs(x-141-7*Math.sin(z*.05));
    const ford=Math.min(Math.abs(z+117),Math.abs(z+30));
    y+=(-1.6-y)*step((z+177)/40)*step((15-dx)/12)*step((ford-10)/8);
  }
  return y;
}

// 用同一份網格供角色踩地、尋路與著色。保留營地中心和鎮內的原高度。
export function softenTrails(h,p,n,stepSize,pathD) {
  const w=n+1, cells=[], strength=[];
  for(let i=w+1;i<h.length-w-1;i++){
    const x=p.getX(i),z=p.getZ(i);
    if(z>-170||h[i]<2||i%w===0||i%w===n)continue;
    const distance=pathD(x,z);
    if(distance>12||pads.some(([u,v])=>(u-x)**2+(v-z)**2<100))continue;
    cells.push(i);strength.push(1-step((distance-3)/9));
  }
  const out=new Float32Array(cells.length);
  for(let j=0;j<Math.ceil(84/(stepSize*stepSize));j++){
    for(let k=0;k<cells.length;k++){
      const i=cells[k];
      const mean=(h[i-w]+h[i+w]+h[i-1]+h[i+1])*.25;
      out[k]=h[i]+(mean-h[i])*.86*strength[k];
    }
    for(let k=0;k<cells.length;k++)h[cells[k]]=out[k];
  }
  for(const i of cells)p.setY(i,h[i]);
}

// 一區一批。近景小物在消失前收進土裡，遠景仍保留同位置的樹冠和建築。
function landscape(parent) {
  const cells=new Map(), matrix=new T.Matrix4(), tint=new T.Color(), v=new T.Vector3();
  const box=new T.BoxGeometry(), stone=new T.IcosahedronGeometry(1);
  const fir=new T.ConeGeometry(1,1,10,2,true), trunk=new T.CylinderGeometry(.36,.57,1,6);
  // 鬆散的枝梢和下垂的邊緣，旋轉後層與層不重合。
  const tips=fir.attributes.position;
  for(let j=0;j<tips.count;j++){
    const angle=(j%11)%10, row=Math.floor(j/11);
    const scale=row===1?1.24:angle%2?.78:1.05;
    tips.setXYZ(j,tips.getX(j)*scale+(row===0?.07:0),tips.getY(j)+(row===2&&angle%2?.14:0),tips.getZ(j)*scale);
  }
  function part(shape,x,y,z,w,h,d,color,yaw=0,roll=0,near=0){
    const key=Math.floor(x/80)*100+Math.floor(z/80);
    if(!cells.has(key))cells.set(key,[[],[]]);
    const pieces=cells.get(key)[near?1:0];
    matrix.makeRotationFromEuler(new T.Euler(0,yaw,roll,'YXZ')).scale(v.set(w,h,d)).setPosition(x,y,z);
    tint.set(color);
    const pos=shape.attributes.position,ix=shape.index;
    for(let i=0;i<(ix?ix.count:pos.count);i++){
      v.fromBufferAttribute(pos,ix?ix.getX(i):i).applyMatrix4(matrix);
      pieces.push(v.x,v.y,v.z,tint.r,tint.g,tint.b,near);
    }
  }
  function finish(){
    const mat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
    mat.onBeforeCompile=s=>{
      s.vertexShader='attribute float sink;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.y -= sink * smoothstep(38.,68.,distance(position.xz,cameraPosition.xz));');
    };
    const tiles=[];
    for(const [far,near] of cells.values()){
      const g=new T.BufferGeometry(), n=(far.length+near.length)/7;
      const data=new Float32Array(n*7);data.set(far);data.set(near,far.length);
      const buffer=new T.InterleavedBuffer(data,7);
      g.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0));
      g.setAttribute('color',new T.InterleavedBufferAttribute(buffer,3,3));
      g.setAttribute('sink',new T.InterleavedBufferAttribute(buffer,1,6));
      g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
      const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;mesh.renderOrder=3;
      parent.add(mesh);tiles.push({mesh,box:g.boundingBox,base:far.length/7,n});
    }
    for(const g of [box,stone,fir,trunk])g.dispose();
    return (x,z)=>{
      for(const {mesh,box,base,n} of tiles){
        const dx=Math.max(0,box.min.x-x,x-box.max.x),dz=Math.max(0,box.min.z-z,z-box.max.z);
        const count=dx*dx+dz*dz<90*90?n:base;
        mesh.visible=count>0;mesh.geometry.setDrawRange(0,count);
      }
    };
  }
  return {part,box,stone,fir,trunk,finish};
}

export function scenery(parent,H,random,pathD,colliders,put){
  const {part,box,stone,fir,trunk,finish}=landscape(parent);
  const pick=a=>a[Math.floor(random()*a.length)];
  const tau=2*Math.PI;
  const reserve=(x,z,r)=>pads.some(([u,v])=>(x-u)**2+(z-v)**2<r*r);
  const overlook=(x,z)=>z>-317 && z<-185 && Math.abs(x)<8+(z+317)*.30;
  function tree(x,z,s,pine){
    const y=H(x,z),a=random()*tau;
    part(trunk,x,y+s*.59,z,s*.23,s*2.4,s*.23,0x775036,a);
    if(pine){
      const col=pick([[0x29533e,0x39694e,0x568051],[0x315b4b,0x47785b,0x719456],[0x375944,0x517947,0x789747]]);
      for(let j=0;j<3;j++){
        const r=s*(.96-.205*j);
        part(fir,x,y+s*(1.18+j*.60),z,r,s*(1.61-j*.11),r,col[j],a+j*.55);
      }
    }else{
      const col=pick([[0x507d3b,0x85a943],[0x578a53,0x99b957],[0x587b35,0xb7b844]]);
      part(stone,x,y+s*1.67,z,s*1.04,s*.95,s,col[0],a);
      part(stone,x+s*.23,y+s*2.13,z+s*.17,s*.85,s*.75,s*.81,col[1],a*.6);
    }
    colliders.push([x,z,.14*s]);
  }
  function outcrop(x,z,s){
    const a=random()*tau;
    for(let j=0;j<3;j++){
      const u=x+j*s*.68*Math.cos(a),v=z+j*s*.68*Math.sin(a),r=s*(1-j*.24);
      part(stone,u,H(u,v)+.06,v,r,r*(.54+random()*.47),r*.84,pick([0x948776,0x978e7f,0x858476,0xaa9c87]),a,.26-random()*.5);
    }
    if(s>1.05)colliders.push([x,z,s*.76]);
  }
  function meadow(x,z,s){
    const color=pick([0xffdb77,0xfff4ca,0xffbd90,0xc9b8e2]);
    for(let j=0;j<7;j++){
      const a=random()*tau,r=random()*s,u=x+r*Math.cos(a),v=z+r*Math.sin(a),y=H(u,v);
      const h=.21+random()*.27;
      part(fir,u,y+h*.33,v,h*.41,h,h*.28,pick([0x709239,0x96ad44,0xb3bd51]),a,.23,.8);
      if(j%2===0)part(stone,u,y+h*.78,v,.096,.075,.093,color,a,0,.8);
    }
  }
  const lots=[
    [[-9,-4],[4,-9],[-5,9],[7,7]],
    [[-4,-9],[-10,0],[-7,7],[9,4]],
    [[-9,-4],[4,-9],[10,0],[-4,9]],
    [[-10,0],[9,-4],[9,4],[-7,7]]
  ];
  villages.forEach(([a,b],i)=>{
    for(const [dx,dz] of lots[i]){
      const x=a+dx,z=b+dz,y=H(x,z),angle=Math.atan2(-dx,-dz);
      const wall=pick([0xffdda4,0xffedc7,0xe9c695]),wood=0x785039;
      const roof=new T.Color([0xb95739,0x735549,0x527871,0x517798][i]).multiplyScalar(1+.16*Math.sin(x*13));
      function beam(u,v,w,s,h,d,c,tilt=0){
        part(box,x+u*Math.cos(angle)+w*Math.sin(angle),y+v,z+w*Math.cos(angle)-u*Math.sin(angle),s,h,d,c,angle,tilt);
      }
      beam(0,.3,0,5,5.5,4,wall);
      beam(0,0,0,5.15,.56,4.15,0x988267);
      for(const side of [-1,1]){
        beam(side*1.46,3.54,0,3.37,.23,5,roof,-side*.45);
        beam(side*2.34,1.52,2.05,.18,3,.19,wood);
        beam(side*2.47,1.5,-1.91,.19,3,.19,wood);
        beam(side*2.51,.48,0,.14,.32,4,wood);
        beam(side*2.51,2.78,0,.14,.21,4,wood);
        beam(side*2.54,1.63,0,.16,1.29,1.76,wood);
        beam(side*2.64,1.63,0,.05,1.09,1.57,0x99bdb6);
        beam(side*2.68,1.63,0,.05,1.12,.09,wood);
        beam(side*2.68,1.63,0,.05,.08,1.65,wood);
        beam(side*2.68,2.36,0,.51,.13,2.01,roof);
        beam(side*2.68,.96,0,.49,.13,1.99,wood);
        beam(side*1.48,.94,2.23,1.43,.21,.4,0x916440);
        for(let j=-1;j<=1;j++){
          beam(side*1.48+j*.36,1.1,2.27,.35,.18,.3,0x658741);
          beam(side*1.48+j*.36,1.22,2.28,.17,.15,.16,j===0?0xf1a267:0xffecbd);
        }
        for(let j=0;j<4;j++){
          const u=.6+j*.64;
          beam(side*u,4.39-u*.482,0,.088,.09,5.02,roof.clone().multiplyScalar(.76),-side*.45);
        }
        beam(side*1.48,1.64,2.08,1.13,1.29,.12,wood);
        beam(side*1.48,1.65,2.16,.93,1.06,.06,0x98bdba);
        beam(side*1.48,1.65,2.2,.07,1.14,.05,wood);
        beam(side*1.48,1.65,2.2,1.04,.07,.05,wood);
      }
      for(let j=0;j<6;j++)beam(0,3.1+j*.19,0,4.83-j*.8,.21,3.99,wood);
      beam(0,4.31,0,.26,.25,5.08,wood);
      beam(0,1.14,2.07,1.24,2.26,.18,wood);
      beam(0,1.66,2.18,.81,.69,.07,0xe5cd85);
      beam(0,1.66,2.24,.055,.71,.06,wood);
      beam(.43,1.08,2.23,.115,.12,.12,0xffcf74);
      beam(-1.55,3.98,-.79,.61,1.62,.61,0x8f6653);
      beam(-1.55,4.79,-.79,.78,.19,.78,0x624638);
      beam(0,1.65,-2.05,2.38,1.18,.15,wood);
      for(let j=-1;j<=1;j++)beam(j*.74,1.65,-2.15,.63,.99,.07,0x779b93);
      beam(0,.12,2.37,1.66,.26,.8,0xa18361);
      beam(0,2.45,2.34,1.85,.16,.97,roof);
      colliders.push([x,z,2.95]);
    }
  });
  // 山稜密林與平原零散樹叢各用獨立群落，保留眺望鎮中心的扇形視野。
  const planted=[];
  for(const [a,b,r,n] of [[-166,-146,45,48],[-119,-268,48,65],[137,-228,52,56],[171,-170,35,38],[98,-296,37,38],[-60,-341,33,38],[-172,-16,22,16],[35,-355,22,40],[-73,-243,31,49],[39,-246,26,43],[-23,-286,25,40],[49,-312,24,33],[-172,-91,22,12],[185,-69,18,14]]){
    for(let i=0;i<n;i++){
      const x=a+r*(random()+random()-1),z=b+r*(random()+random()-1);
      if(H(x,z)<1||pathD(x,z)<4.4||reserve(x,z,15)||overlook(x,z))continue;
      if(planted.some(([u,v])=>(u-x)**2+(v-z)**2<12))continue;
      planted.push([x,z]);tree(x,z,1.55+random()*1.38,z<-190?random()<.82:random()<.19);
    }
  }
  const verge=()=>random();
  for(const line of trails)for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[u,v]=line[i],len=Math.hypot(u-a,v-b),dx=(u-a)/len,dz=(v-b)/len;
    for(let k=0;k<len;k+=2.6){
      const side=random()<.5?-1:1,off=side*(3.3+random()*1.8);
      const x=a+k*dx+off*dz,z=b+k*dz-off*dx;
      if(reserve(x,z,12)||H(x,z)<.6||pathD(x,z)<3.1)continue;
      const q=random();
      if(q<.17)outcrop(x,z,.4+random()*1.05);
      else if(q<.54)meadow(x,z,.9);
      else if(q<.66&&!overlook(x,z)){
        put(pick(['CommonTree_2','CommonTree_5','CommonTree_3']),x,z,{s:.85+random()*.3,sink:.14},verge);
        colliders.push([x,z,.43]);
      }
      else {
        put(q<.84?'Bush_Common_Flowers':'Grass_Wispy_Short',x,z,{s:.63+random()*.35,sink:.04},verge);
        put('Grass_Wispy_Short',x+.36,z+.24,{s:.71,sink:.04},verge);
      }
    }
  }
  // 低木欄沿谷側落差起伏；橫木取兩根立柱的實際高度。
  function fence(a,b,n){
    let prev;
    for(let i=0;i<=n;i++){
      const x=a[0]+i*(b[0]-a[0])/n,z=a[1]+i*(b[1]-a[1])/n,y=H(x,z);
      part(box,x,y+.39,z,.19,1.34,.19,0x91623d);
      part(box,x,y+1.08,z,.24,.08,.24,0xc89b62);
      colliders.push([x,z,.14]);
      if(prev){
        const [u,h,v]=prev, l=Math.hypot(x-u,z-v);
        for(const lift of [.41,.84])part(box,(u+x)/2,(y+h)/2+lift,(z+v)/2,Math.hypot(l,y-h),.12,.11,0xb58453,Math.atan2(v-z,x-u),Math.atan2(y-h,l));
        for(let j=1;j<5;j++)colliders.push([u+(x-u)*j/5,v+(z-v)*j/5,.13]);
      }
      prev=[x,y,z];
    }
  }
  fence([-32,-233],[-26,-243],5);
  fence([12,-268],[23,-274],5);
  fence([-152,-70],[-135,-77],7);
  fence([166,-30],[162,-18],5);
  // 暖色山徑路標，白色山形刻紋朝向上山的旅人。
  for(const [x,z,yaw] of [[-24,-144,.15],[-30,-194,.32],[-36,-228,-.5],[-22,-244,-.8],[23,-267,-.9],[22,-292,.67],[-9,-301,.55]]){
    const y=H(x,z);
    if(pathD(x,z)<2.2 || reserve(x,z,12))continue;
    function board(u,h,v,w,b,d,c,tilt=0){
      part(box,x+u*Math.cos(yaw)+v*Math.sin(yaw),y+h,z+v*Math.cos(yaw)-u*Math.sin(yaw),w,b,d,c,yaw,tilt);
    }
    board(0,.73,0,.18,1.98,.18,0x68452e);
    board(0,1.46,.1,1.14,.59,.12,0x814c30);
    board(0,1.46,.18,1,.46,.05,0x42634e);
    board(0,1.8,.08,1.29,.11,.4,0xba7944);
    for(const side of [-1,1])board(side*.14,1.46,.22,.43,.068,.04,0xffe4a7,-side*.76);
    colliders.push([x,z,.23]);
    meadow(x,z,.62);
  }
  return finish();
}
