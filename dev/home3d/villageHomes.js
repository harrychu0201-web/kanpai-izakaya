// 外村與主鎮用同一套 buildHouse。各村第一棟是工坊。
import { snowy } from './winter.js';
import { Group, Mesh, MeshLambertMaterial, BufferGeometry, BufferAttribute, Vector3, Matrix3, Color, DoubleSide, TorusGeometry } from 'three';
import { villages } from './highlands.js';

const lots = [
  [[-9,-4],[4,-9],[-5,9],[7,7]],
  [[-4,-9],[-10,0],[-7,7],[9,4]],
  [[-9,-4],[4,-9],[10,0],[-4,9]],
  [[-10,0],[9,-4],[9,4],[-7,7]]
];

export const doors=villages.map(([x,z],i)=>{
  const [dx,dz]=lots[i][0],yaw=Math.atan2(-dx,-dz);
  return {x:x+dx+Math.sin(yaw)*4.3,z:z+dz+Math.cos(yaw)*4.3,yaw};
});

// 牆、瓦、門、門窗形式。每村兩種房型，朝村內留出步行空間。
const finishes = [
  [['#ffefd2','#d8452f','#416b55','arch','arch'],['#efd2a3','#b8735c','#995441','grid','square']],
  [['#bd8861','#547467','#6b3f1f','round','square'],['#dba876','#745244','#3d614e','grid','arch']],
  [['#ffebca','#4e6869','#814c31','grid','shoji'],['#ead8ad','#686275','#854e30','arch','shoji']],
  [['#cde3da','#2f6bb8','#e8553f','round','round'],['#fff1db','#67858c','#326075','arch','square']]
];

function furnish(g,kind,variant,{box,cyl,sph,winMat,bloom},shop) {
  const wood=['#986035','#65452d','#77452d','#678a87'][kind];
  const ivory='#fff1d0', trim=kind===3?ivory:wood;
  const beam=(w,h,d,x,y,z,c=trim)=>box(w,h,d,c,x,y,z,g);
  const accent=['#be4944','#397666','#ce8239','#31799b'][kind];
  const chimney=variant?-1.76:1.76;
  for(let j=0;j<8;j++)beam(.61,.224,.64,chimney,3.63+.225*j,-1.27,j%2?'#ac6045':'#c57553');
  beam(.77,.17,.8,chimney,5.38,-1.27,wood);
  beam(.45,.04,.48,chimney,5.48,-1.27,'#42363a');
  if(shop){
    for(let j=-3;j<=3;j++){
      const c=j%2?ivory:accent;
      beam(.37,.094,1.68,.365*j,3.04,2.55,c).rotation.x=.25;
      sph(.189,c,j*.365,2.81,3.35,g,1,1.19,.32);
    }
    for(const sign of [-1,1]){
      beam(.093,.84,.093,sign*1.09,2.53,3.13);
      sph(.19,winMat('#ffe196','#ffb947'),sign*1.09,2.25,3.13,g,1,1.53,1);
      beam(.245,.089,.245,sign*1.09,1.98,3.13);
    }
    beam(1.67,.54,.11,0,3.44,2.3,wood);
    for(let j=-1;j<=1;j++)beam(.22,.22,.07,j*.39,3.44,2.39,ivory).rotation.z=Math.PI/4;
  }
  // 小閣樓的窗框、屋簷與藤蔓共用既有近景批次。
  const oak='#603e32',gold='#d79854',light=winMat('#ffda94','#ffb45a');
  if(shop||variant){
    const cx=shop?0:kind%2?1.24:-1.24;
    const w=shop?.91:.68;
    for(let k=-5;k<=5;k++){
      const h=1.61-.121*Math.abs(k);
      beam(w*.184,h,1.36,cx+k*w*.18,3.62+h*.5,1.29,k%2?'#b5754c':'#c18559');
    }
    for(const sign of [-1,1]){
      const x=cx+sign*w*.55;
      const pitch=-sign*Math.atan(.75/w);
      beam(Math.hypot(w,.75)*1.15,.14,1.84,x,4.95,1.32,accent).rotation.z=pitch;
      beam(Math.hypot(w,.75)*1.18,.125,.14,x,4.95,2.26,ivory).rotation.z=pitch;
      for(let k=0;k<4;k++)beam(.061,.074,1.76,cx+sign*w*(.15+.28*k),5.34-.21*k,1.34,wood).rotation.z=pitch;
    }
    beam(.16,.15,1.98,cx,5.39,1.34,oak);
    beam(w*1.21,.94,.11,cx,4.25,2,oak);
    beam(w*1.04,.79,.08,cx,4.26,2.075,light);
    beam(.064,.81,.06,cx,4.27,2.143,oak);
    beam(w*1.13,.055,.07,cx,4.33,2.15,oak);
    beam(w*1.47,.11,.38,cx,3.78,2.11,wood);
    beam(.19,.19,.05,cx,4.91,2.025,gold).rotation.z=Math.PI/4;
  }
  for(const side of [-1,1]){
    const x=side*2.56;
    beam(.15,2.99,.19,x,1.85,1.64,wood);
    beam(.12,.94,.15,x-side*.31,2.94,1.75,wood).rotation.z=side*.73;
    const hue=['#ed8064','#a8a0de','#f6b342','#f095a8'][kind];
    const n=shop?13:variant?6:9;
    for(let j=0;j<n;j++){
      const y=3.34-j*.164,u=x-side*(.085+.18*Math.sin(j*.82+side));
      const leaf=sph(.137,j%2?'#497249':'#72954a',u,y,1.94,g,1.44,.71,.7);
      leaf.rotation.z=side*(j%2?.41:-.53);
      if(j%3===1)sph(.087,j%2?ivory:hue,u-.114*side,y-.076,2.04,g,1,.98,.77);
    }
    if(shop){
      const u=side*2.19;
      beam(.93,.35,.64,u,.42,2.89,wood);
      for(const y of [.34,.56])beam(.99,.061,.7,u,y,2.89,gold);
      for(let j=-3;j<=3;j++){
        const h=.69+.14*Math.cos(j*2+kind);
        sph(.146,j%2?'#497e51':'#8ba654',u+j*.122,h,2.96,g,.9,1.47,.95);
        sph(.109,j%3?hue:ivory,u+j*.122,h+.164,3.03,g,1.04,.86,.97);
      }
      beam(.059,.53,.06,1.09*side,2.12,3.13,oak);
      for(const y of [2.14,2.35])beam(.367,.024,.366,1.09*side,y,3.13,wood);
      beam(.053,.23,.055,1.09*side,1.86,3.13,accent);
    }
  }
  // 背面與山牆也有窗、遮雨板、斜撐，從村外進來先看見的是這一面。
  for(const side of [-1,1]){
    const x=side*2.72;
    beam(.17,3.12,.18,x,1.84,-2.64);
    beam(.16,.27,4.22,x,.53,-.6);
    beam(.21,.17,4.48,x,3.19,-.6);
    beam(.13,1.41,1.6,x,1.83,-.57);
    beam(.09,1.18,1.41,side*2.82,1.84,-.57,winMat('#b5d9df','#ffce72'));
    for(const j of [-1,0,1])beam(.1,1.18,.045,side*2.88,1.84,-.57+j*.37);
    beam(.09,.06,1.48,side*2.88,1.84,-.57);
    beam(.58,.1,1.93,side*2.88,2.65,-.57,wood).rotation.z=-side*.22;
    beam(.43,.13,1.83,side*2.87,1.11,-.57,wood);
    if(kind!==2){
      const face=side*3.03;
      beam(.14,.13,5.05,face,3.36,-.6);
      beam(.15,1.56,.12,face,4.08,-.6);
      for(const k of [-1,1])beam(.14,.15,1.57,face,3.86,-.6+k*.59).rotation.x=k*.67;
    }
    beam(1.44,1.33,.16,side*1.32,1.84,-2.73);
    beam(1.23,1.13,.07,side*1.32,1.84,-2.84,winMat('#bddbe2','#ffe494'));
    beam(1.25,.07,.07,side*1.32,1.84,-2.91);
    beam(.08,1.2,.07,side*1.32,1.84,-2.91);
    beam(1.77,.13,.53,side*1.32,2.59,-2.88,wood).rotation.x=-.21;
    beam(1.54,.16,.43,side*1.32,1.16,-2.88,wood);
  }
  beam(5.58,.22,.16,0,.5,-2.73);
  beam(5.58,.17,.19,0,3.18,-2.73);
  beam(.17,3,.18,0,1.83,-2.73);
  // 四村從路口就能看見的簷飾：條紋篷、山形木雕、稻穗、魚旗。
  if(kind===0){
    for(let j=-5;j<=5;j++){
      const color=j%2?ivory:(variant?'#668d78':'#cb5138');
      beam(.39,.094,1.12,j*.38,3.03,2.08,color).rotation.x=.23;
      beam(.39,.22,.08,j*.38,2.81,2.61,color);
    }
  }else if(kind===1){
    for(const d of [-1,1]){
      beam(.16,1.41,.16,.43*d,3.97,1.77,ivory).rotation.z=d*.69;
      beam(.14,.88,.17,.94*d,3.79,1.76,'#e6a450').rotation.z=-d*.69;
    }
  }else if(kind===2){
    for(const d of [-1,1])for(let j=-2;j<=2;j++){
      const x=d*2.22+j*.086;
      beam(.053,.78,.07,x,2.19,1.97,'#d69942').rotation.z=.11*j;
      sph(.082,'#efc259',x+j*.05,1.78,1.97,g,1,2.1,1);
    }
  }else{
    for(const d of [-1,1]){
      const x=d*1.75,c=d===1?'#c65038':'#327e93';
      beam(.038,.56,.04,x,3,2.1,wood);
      sph(.17,c,x,2.72,2.1,g,2.31,1,.53);
      for(const j of [-1,1])beam(.11,.29,.06,x+.4,2.72+j*.08,2.1,c).rotation.z=-j*.74;
      sph(.053,ivory,x-.22,2.74,2.18,g,1,1,1);
    }
  }
  // 門楣、簷下的燈籠和兩級踏石。
  beam(1.94,.14,.92,0,2.95,1.94,wood).rotation.x=.15;
  for(const s of [-1,1])beam(.1,.13,.71,s*.77,2.73,1.8,wood).rotation.x=-.63;
  for(let j=0;j<2;j++)beam(1.16-j*.15,.13,.44,.035*j,.05,3.56+j*.53,'#bba582');
  if(kind===0){
    // 橫木收住窗台下緣，兩色窗板分出不同門面。
    for(const s of [-1,1]){
      beam(.16,2.94,.13,s*.94,1.79,1.59,wood);
      beam(1.45,.11,.17,s*1.74,2.69,1.65,wood);
    }
    // 牧場的白色百葉、門旁的奶罐與木輪。
    for(const s of [-1,1])for(const t of [-1,1]){
      const x=s*1.75+t*.69;
      beam(.26,1.05,.11,x,2,1.59,variant?ivory:'#8aab83');
      for(let j=0;j<5;j++)beam(.24,.055,.05,x,1.62+j*.19,1.66,'#d3bc95');
    }
    for(const x of [-1.48,-1.94]){
      cyl(.19,.21,.53,'#9daeb1',x,.57,2.68,g,12);
      cyl(.1,.2,.13,'#d5dddd',x,.89,2.68,g,12);
      cyl(.14,.14,.065,'#596b72',x,.98,2.68,g,12);
    }
    const wheel=new Mesh(new TorusGeometry(.55,.061,6,22),new MeshLambertMaterial({color:wood}));
    wheel.position.set(0,.65,-2.94);g.add(wheel);
    for(let j=0;j<5;j++)beam(.052,1.1,.07,0,.65,-2.94,wood).rotation.z=j*Math.PI/5;
  } else if(kind===1){
    // 山間木屋的橫木、端頭和劈好的柴。
    for(let j=0;j<10;j++){
      const y=.62+j*.28;
      beam(5.67,.063,.12,0,y,-2.71,wood);
      for(const s of [-1,1])beam(.09,.062,4.45,2.72*s,y,-.6,wood);
    }
    for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){
      const x=1.25+.29*i+.145*r,y=.46+r*.25;
      cyl(.145,.145,.77,wood,x,y,2.55,g,8).rotation.x=Math.PI/2;
      cyl(.112,.112,.016,'#e5b47b',x,y,2.94,g,8).rotation.x=Math.PI/2;
    }
  } else if(kind===2){
    // 田園村的深簷、竹簾和陶盆。
    beam(5.82,.15,1.75,0,2.96,2.22,'#526a65').rotation.x=.12;
    for(const s of [-1,1]){
      beam(.14,2.65,.14,s*2.76,1.57,2.93,wood);
      for(let j=0;j<7;j++)beam(1.45,.067,.08,s*1.78,2.84-j*.077,3.05,'#ce9f5b');
      cyl(.31,.2,.44,'#9d563b',s*1.64,.53,2.37,g,10);
      bloom(s*1.64,1.02,2.37,variant?'#ec918b':'#fff0b3',g,.25);
    }
  } else {
    // 海邊晾繩、浮球、條紋救生圈和木箱。
    const ring=new Mesh(new TorusGeometry(.43,.116,8,32),new MeshLambertMaterial({color:'#d96237'}));
    ring.position.set(0,1.84,-2.98);g.add(ring);
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2;
      beam(.18,.254,.245,.43*Math.sin(a),1.84+.43*Math.cos(a),-2.98,ivory).rotation.z=-a;
    }
    for(let j=0;j<3;j++){
      const x=1.35+j*.38,y=1.72+Math.sin(j*2)*.22;
      beam(.029,2.79-y,.029,x,(2.79+y)/2,2.06,wood);
      sph(.155,j===1?'#ffa849':'#e96a47',x,y,2.06,g,1,1.4,1);
      cyl(.16,.16,.085,ivory,x,y,2.06,g,10);
    }
    for(let j=0;j<3;j++)beam(1.12,.16,.74,-1.8,.4+.18*j,2.54,j===1?'#b78655':wood);
  }
}

// 將不互動的模型依用途合批，保留主鎮的牆面貼圖與日夜窗色。
// 近景細節在 40～65 格依距離逐像素淡出，牆、窗和屋頂輪廓全程保留。
function batch(root,wall,glass,materials) {
  root.updateMatrixWorld(true);
  const bins=new Map(),p=new Vector3(),n=new Vector3(),normal=new Matrix3();
  root.traverse(m=>{
    if(!m.isMesh||m.material.transparent)return;
    const geo=m.geometry,{position,normal:norm,uv}=geo.attributes;
    if(!geo.boundingBox)geo.computeBoundingBox();
    const size=geo.boundingBox.getSize(p).multiply(m.scale);
    const large=Math.max(size.x,size.y,size.z)>=1.55;
    normal.getNormalMatrix(m.matrixWorld);
    for(const group of Array.isArray(m.material)?geo.groups:[{start:0,count:geo.index?.count??position.count}]){
      const mat=Array.isArray(m.material)?m.material[group.materialIndex]:m.material;
      const key=mat.map?wall:mat.userData.day||mat.userData.base?glass:large?materials.shell:materials.detail;
      if(!bins.has(key))bins.set(key,{P:[],N:[],C:[],U:[],I:[]});
      const b=bins.get(key),c=mat.color||new Color(), idx=new Map();
      for(let i=group.start;i<group.start+group.count;i++){
        const j=geo.index?geo.index.getX(i):i;
        if(!idx.has(j)){
          idx.set(j,b.P.length/3);
          p.fromBufferAttribute(position,j).applyMatrix4(m.matrixWorld);
          b.P.push(p.x,p.y,p.z);
          if(norm)n.fromBufferAttribute(norm,j).applyNormalMatrix(normal);else n.set(0,1,0);
          b.N.push(n.x,n.y,n.z);
          if(key.vertexColors)b.C.push(c.r,c.g,c.b);
          if(key.map)b.U.push(uv?.getX(j)??0,uv?.getY(j)??0);
        }
        b.I.push(idx.get(j));
      }
    }
  });
  const result=new Group();
  for(const [mat,b] of bins){
    const geo=new BufferGeometry();
    geo.setIndex(b.I);
    geo.setAttribute('position',new BufferAttribute(new Float32Array(b.P),3));
    geo.setAttribute('normal',new BufferAttribute(new Float32Array(b.N),3));
    if(b.C.length)geo.setAttribute('color',new BufferAttribute(new Float32Array(b.C),3));
    if(b.U.length)geo.setAttribute('uv',new BufferAttribute(new Float32Array(b.U),2));
    const mesh=new Mesh(geo,mat);mesh.receiveShadow=true;
    result.add(mesh);
  }
  return result;
}

export function villageHomes({parent,H,colliders,walls,buildHouse,glowS,...tools}){
  const shell=new MeshLambertMaterial({vertexColors:true,side:DoubleSide});
  const detail=shell.clone();
  detail.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      float fade=smoothstep(40.,65.,length(vViewPosition));
      if(fade>fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))))discard;
    `);
  };
  snowy(shell,'roof');snowy(detail,'roof');
  const templates=new Map(),parts=[];
  villages.forEach(([a,b],kind)=>lots[kind].forEach(([dx,dz],j)=>{
    const variant=(j===0||j===3)?0:1,key=3*kind+(j===0?2:variant);
    if(!templates.has(key)){
      const [wall,roofC,doorC,door,win]=finishes[kind][variant];
      const ex={wall,roofC,doorC,door,win,roof:kind===2?'hip':'gable',garden:'pots',porch:1,fence:'none'};
      const g=buildHouse(ex,'',true);
      furnish(g,kind,variant,tools,j===0);
      const plaster=g.userData.wallMaterial;
      templates.set(key,batch(g,plaster,tools.winMat('#c4e2e5','#ffcc7c'),{shell,detail}));
    }
    const x=a+dx,z=b+dz,angle=Math.atan2(-dx,-dz);
    const house=templates.get(key).clone();
    house.scale.setScalar(.88+(j%2)*.045);
    house.rotation.y=angle;
    house.position.set(x,H(x,z),z);
    house.name='village-'+kind+'-'+j;
    parent.add(house);
    if(j===0){
      for(const d of [-1,1])glowS(d*1.09,2.25,3.36,1.68,house,'#ffbe6b');
      glowS(0,4.26,2.26,2.02,house,'#ffd08b');
    }else glowS(.95,2.65,1.82,2.2,house);
    const close=house.children.find(m=>m.material===detail);
    close.visible=false;
    walls.add(house.name,house);
    parts.push([x,z,close]);
    // 主體和凸出的平台分開擋，避免沿門前步行穿過花盆。
    const block=(u,v,r)=>colliders.push([x+u*Math.cos(angle)+v*Math.sin(angle),z+v*Math.cos(angle)-u*Math.sin(angle),r]);
    block(0,-.3,2.45);
    for(const side of [-1,1]){
      block(side*1.64,-1.55,1.08);
      block(side*1.64,1.13,1.06);
      block(side*1.93,2.49,.77);
    }
    block(0,2.27,.81);
  }));
  return camera=>{
    for(const [x,z,m] of parts)m.visible=(camera.x-x)**2+(camera.z-z)**2<72*72;
  };
}
