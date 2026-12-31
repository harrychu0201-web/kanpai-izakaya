// 星燈鎮北坡。步道、地圖與植被共用同一組座標。
import { snowy } from './winter.js';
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
  // 道路外的北坡長脊、西側層疊丘陵與東側緩谷。只改原有高地，保留聚落和海岸。
  const crest=Math.sin(.074*x+.036*z)+.44*Math.cos(.096*z-.052*x);
  const relief=step((-z-186)/68)*step((pd-5)/14);
  y+=relief*(2.9*crest+1.3*Math.sin(x*.16+.48*crest));
  if(x<-100&&z<-145)y+=wild*1.1*Math.sin(y*.84)*step((pd-6)/10);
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
  const box=new T.BoxGeometry();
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
      if(parent.userData.season){
        s.uniforms.lanternSeason=parent.userData.season;
        s.fragmentShader='uniform float lanternSeason;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
          vec3 c=diffuseColor.rgb;
          float green=smoothstep(.006,.12,c.g-c.r*.84);
          if(lanternSeason>2.5)diffuseColor.rgb=mix(c,vec3(.075,.15,.135),green*.72);
          else if(lanternSeason>1.5)diffuseColor.rgb=mix(c,vec3(.57,.206,.05),green*.68);`);
      }
      s.vertexShader='attribute float sink;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.y -= sink * smoothstep(38.,68.,distance(position.xz,cameraPosition.xz));');
    };
    snowy(mat,'full');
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
    box.dispose();
    return (x,z)=>{
      for(const {mesh,box,base,n} of tiles){
        const dx=Math.max(0,box.min.x-x,x-box.max.x),dz=Math.max(0,box.min.z-z,z-box.max.z);
        const count=dx*dx+dz*dz<90*90?n:base;
        mesh.visible=count>0;mesh.geometry.setDrawRange(0,count);
      }
    };
  }
  return {part,box,finish};
}

export function scenery(parent,H,random,pathD,colliders,put){
  const {part,box,finish}=landscape(parent);
  const pick=a=>a[Math.floor(random()*a.length)];
  const tau=2*Math.PI;
  const reserve=(x,z,r)=>pads.some(([u,v])=>(x-u)**2+(z-v)**2<r*r);
  const overlook=(x,z)=>z>-317 && z<-185 && Math.abs(x)<8+(z+317)*.30;
  // 樹、石頭、花叢都用 soft.js 的模型，跟鎮上同一套。這裡只決定擺在哪裡。
  // 亂數的取用次數維持原樣，既有的樹位和碰撞體不會移動。
  function tree(x,z,s,pine){
    const a=random()*tau,k=random();
    if(pine)put('Fir_'+(1+Math.floor(k*3)),x,z,{s,sink:.1,rot:a});
    else put('HillTree_'+(1+Math.floor(k*2)),x,z,{s,sink:.08,rot:a});
    colliders.push([x,z,.14*s]);
  }
  function outcrop(x,z,s){
    const a=random()*tau;
    for(let j=0;j<3;j++){
      const u=x+j*s*.68*Math.cos(a),v=z+j*s*.68*Math.sin(a),r=s*(1-j*.24);
      const h=random(),k=random(),tilt=random();
      put('Rock_Medium_'+(1+Math.floor(k*3)),u,v,{s:r*(.62+h*.2),sink:.12*r,rot:a+tilt*tau});
    }
    if(s>1.05)colliders.push([x,z,s*.76]);
  }
  function meadow(x,z,s){
    const kind=pick(['Flower_3_Group','Flower_7_Group','Flower_3_Group','Flower_1_Group']);
    for(let j=0;j<7;j++){
      const a=random()*tau,r=random()*s,u=x+r*Math.cos(a),v=z+r*Math.sin(a),h=random();
      const c=random();
      if(j%3===0)put(kind,u,v,{s:.5+h*.3,rot:c*tau});
      else if(j%3===1)put('Grass_Common_Short',u,v,{s:.42+h*.25,sink:.03,rot:c*tau});
    }
  }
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
  // 額外花帶使用獨立亂數，換美術不移動原有碰撞體。
  let seed=482;
  const field=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(const line of trails)for(let i=1;i<line.length;i++){
    const [a,b]=line[i-1],[u,v]=line[i],L=Math.hypot(u-a,v-b);
    if(L<4)continue;
    const side=field()>.5?1:-1;
    const kind=['Flower_3_Group','Flower_7_Group','Flower_1_Group'][i%3];
    for(let j=0;j<L*.3;j++){
      const t=field(),off=side*(2.44+field()*1.8);
      const x=a+t*(u-a)+(v-b)*off/L,z=b+t*(v-b)-(u-a)*off/L,y=H(x,z);
      if(y<1||reserve(x,z,8)||pathD(x,z)<1.95)continue;
      put(j%4===3?'Grass_Wispy_Short':kind,x,z,{s:.45+field()*.3,rot:field()*tau});
    }
  }
  // 山頂觀星小屋後面圍一圈雲杉，屋腳種灌木。
  for(const [x,z,s,n] of [[-8.6,-332.5,2.1,1],[-12.2,-327.4,1.6,2],[-5.4,-335.6,1.7,3],[8.8,-333.6,2.2,2],[12.6,-336.4,1.7,1],[5,-336.4,1.5,3]]){put('Fir_'+n,x,z,{s,sink:.12,rot:n*2.1});colliders.push([x,z,.14*s])}
  for(const [x,z,s] of [[-3.7,-324.6,.62],[3.6,-325,.55],[-3.9,-328.2,.7],[4,-328.4,.66]])put(s>.6?'Bush_Common_Flowers':'Bush_Long_1',x,z,{s,sink:.06,rot:x});
  // 陡坡上半埋的岩塊，讓岩壁有真的凹凸。離步道遠一點，也不加碰撞，原本能走的坡照樣能走。
  const crag=[];
  for(let n=0;n<9000&&crag.length<190;n++){
    const x=-185+field()*370,z=-385+field()*225,size=field(),yaw=field();
    if(H(x,z)<4||pathD(x,z)<5.5||reserve(x,z,13))continue;
    const slope=Math.hypot(H(x+1.2,z)-H(x-1.2,z),H(x,z+1.2)-H(x,z-1.2))/2.4;
    if(slope<.86||crag.some(([u,v,r])=>(u-x)**2+(v-z)**2<(r+size+1.1)**2))continue;
    crag.push([x,z,size]);
    const s=.42+size*.5;
    put('Rock_Big_'+(1+n%2),x,z,{s,sink:.35*s,rot:yaw*tau});
  }
  // 每棟房子兩側的低矮花叢。沿既有屋腳布置，不佔入口與道路。
  for(const [k,[x0,z0]] of villages.entries()){
    const bushes=[['Bush_Common_Flowers','Bush_Long_1'],['Bush_Large_Flowers','Bush_Long_1'],['Bush_Long_1','Bush_Common_Flowers'],['Bush_Common_Flowers','Bush_Large_Flowers']][k];
    for(let j=0;j<26;j++){
      const a=tau*(j+.21*field())/26,r=6.8+field()*6.1;
      const x=x0+Math.sin(a)*r,z=z0+Math.cos(a)*r;
      if(pathD(x,z)<2.3||H(x,z)<-.1)continue;
      // 大小三株一組，中間高、旁邊矮，像真的種下去的一叢。
      put(bushes[j%2],x,z,{s:.68+field()*.24,sink:.06,rot:field()*tau});
      for(let m=0;m<2;m++){
        const u=x+(m?.95:-.85)+field()*.2,v=z+(field()-.5)*.9;
        if(pathD(u,v)<2)continue;
        put(m?bushes[(j+1)%2]:'Grass_Common_Short',u,v,{s:m?.42+field()*.14:.62,sink:.04,rot:field()*tau});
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
