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
];
export const villages = [[-169,-68],[-148,-211],[164,-123],[159,4]];
// 螢火蟲、足湯、營火、賞鳥、吊床、觀星
export const clearings = [[-44,-220],[56,-223],[0,-258],[-60,-276],[69,-294],[0,-316]];
const pads = [...clearings,...villages];
const step = t => (t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
const ridge = (x,z) => 57*step((-z-163)/162)*step((402+z)/60)*step((182-Math.abs(x))/147);
export function upland(x,z,h,noise) {
  const edge=step((Math.abs(x)-97)/50);
  if (!edge && z>=-163) return h;
  const base=(x,z)=> 6 + ridge(x,z);
  let y=h+(base(x,z)-h)*Math.max(edge,step((-z-163)/43));
  y+=(noise(x*.014,z*.014)-.5)*Math.max(edge,step((-z-168)/65))*9;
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

// 原型屋和林冠用共用幾何，保留遠景剪影。
export function scenery(parent,H,random,pathD,colliders){
  const box=new T.BoxGeometry(), roof=new T.ConeGeometry(1,1,4).rotateY(Math.PI/4);
  const crown=new T.IcosahedronGeometry(1);
  const pieces=new Map();
  function part(g,x,y,z,w,h,d,color){
    if(!pieces.has(g)) pieces.set(g,[]);
    pieces.get(g).push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(color)]);
  }
  const lots=[
    [[-9,-4],[4,-9],[-5,9],[7,7]],
    [[-4,-9],[-10,0],[-7,7],[9,4]],
    [[-9,-4],[4,-9],[10,0],[-4,9]],
    [[-10,0],[9,-4],[9,4],[-7,7]]
  ];
  villages.forEach(([a,b],i)=>{
    for(const [dx,dz] of lots[i]){
      const x=a+dx,z=b+dz,y=H(x,z);
      part(box,x,y+.3,z,5,5.5,4,0xffdda4);
      part(roof,x,y+4,z,4.6,2.3,4.1,[0xb95739,0x735549,0x527871,0x517798][i]);
      part(box,x,y+1,z+2.05,1.2,2,.14,0x664432);
      part(box,x-1.6,y+1.7,z+2.05,1,.9,.15,0x66878b);
      colliders.push([x,z,2.7]);
    }
  });
  for(const [a,b,r] of [[-166,-146,45],[-119,-268,48],[137,-228,52],[171,-170,35],[98,-296,37],[-60,-341,33],[-192,-18,23],[35,-355,22]]){
    for(let i=0;i<45;i++){
      const x=a+r*(random()+random()-1),z=b+r*(random()+random()-1),y=H(x,z);
      if(y<1||pathD(x,z)<5||pads.some(([u,v])=>(x-u)**2+(z-v)**2<300)) continue;
      const s=1.4+random()*1.5;
      part(box,x,y+.7,z,.58,3.8,.58,0x71472d);
      part(crown,x,y+2+s,z,s,1.35*s,s,[0x477843,0x688b41,0x89aa4b][i%3]);
      colliders.push([x,z,.4]);
    }
  }
  const mat=new T.MeshStandardMaterial({roughness:1});
  for(const [g,list] of pieces){
    const m=new T.InstancedMesh(g,mat,list.length);
    list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)});
    parent.add(m);
  }
}
