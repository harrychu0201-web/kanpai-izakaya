// 獨立樣品。以遊戲正面和走路圖的 290 單位全高對位，Y 往上，正面為 +Z。
// 千代的羽織前襟分開，內層是交疊衣領、腰帶與直筒裙，髮簪穿過後髻。
// 日向的帽衫有抽繩、袋口和收緊的羅紋袖口，耳機的耳墊和外殼分層。
// 和夫的毛衣針織紋沿曲面繞一圈，銅色鏡圈以鼻橋接合，鬍鬚由下巴往兩鬢收。
import * as T from 'three';
const V=(...a)=>new T.Vector3(...a),pi=Math.PI;
function group(parent,x=0,y=0,z=0){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o;
}
function mesh(parent,geo,color,x=0,y=0,z=0){
 const mat=new T.MeshLambertMaterial({color:typeof color==='string'?color:'#ffffff',map:color.isTexture?color:null,side:T.DoubleSide});
 const o=new T.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o;
}
function oval(g,c,x,y,z,w,h,d,a=0){
 const o=mesh(g,new T.SphereGeometry(1,32,22),c,x,y,z);o.scale.set(w,h,d);o.rotation.z=a;return o;
}
function path(pt){return new T.CatmullRomCurve3(pt.map(a=>V(...a)))}
function line(g,c,r,...pt){return mesh(g,new T.TubeGeometry(path(pt),24,r,9),c)}
function patch(g,c,points,z,thick=.6){
 const s=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
 return mesh(g,new T.ExtrudeGeometry(s,{depth:thick,bevelSegments:3,bevelSize:.45,bevelThickness:.4}),c,0,0,z);
}
// 高度、半寬、半深、中心 Z、中心 X。以橢圓截面連接肩、臉頰、下顎和衣襬。
function loft(g,c,rows,start=-pi,end=pi,face=false){
 const P=[],uv=[],I=[],n=72;
 rows.forEach(([y,w,d,z=0,x=0],j)=>{
  for(let i=0;i<=n;i++){
   const t=i/n,a=start+(end-start)*t,X=x+w*Math.sin(a);
   P.push(X,y,z+d*Math.cos(a));
   uv.push(...(face?[.5+X/160,.5+y/160]:[t,(y-rows[0][0])/(rows.at(-1)[0]-rows[0][0])]));
   const k=P.length/3-1;
   if(i&&j)I.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
 });
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(I);geo.computeVertexNormals();
 return mesh(g,geo,c);
}
// 髮束使用漸細的橢圓截面，根部埋進髮帽，尾端沿曲線往臉頰或肩膀彎。
function lock(g,c,pts,width,depth,side=false){
 const curve=path(pts),P=[],I=[],n=16;
 for(let j=0;j<=30;j++){
  const t=j/30,p=curve.getPoint(t),dir=curve.getTangent(t);
  const across=V().crossVectors(dir,side?V(1,0,0):V(0,0,1)).normalize(),up=V().crossVectors(dir,across).normalize();
  const r=Math.pow(Math.max(.00001,Math.sin(pi*t)),.54)*(1.25-.56*t);
  for(let i=0;i<n;i++){
   const a=2*pi*i/n,q=p.clone().addScaledVector(across,width*r*Math.cos(a)).addScaledVector(up,depth*r*Math.sin(a));
   const k=P.length/3,m=i===n-1?k-n+1:k+1;P.push(...q.toArray());
   if(j)I.push(k-n,m-n,k,k,m-n,m);
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();return mesh(g,geo,c);
}
function paint(draw){
 const b=document.createElement('canvas');b.width=b.height=1024;
 const a=b.getContext('2d');a.scale(6.4,6.4);draw(a);
 const t=new T.CanvasTexture(b);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
function faceMap(id){
 return paint(a=>{
  const girl=id==='hinata',gran=id==='chiyo',ink='#472927';
  const dot=(x,y,w,h,color)=>{a.beginPath();a.ellipse(x,y,w,h,0,0,pi*2);a.fillStyle=color;a.fill()};
  function mark(s,c,w=0){const p=new Path2D(s);if(w){a.strokeStyle=c;a.lineWidth=w;a.lineCap='round';a.stroke(p)}else{a.fillStyle=c;a.fill(p)}}
  a.fillStyle=gran?'#ffdabf':girl?'#ffe3d2':'#ffddc8';a.fillRect(0,0,160,160);
  a.translate(80,80);
  for(const s of [-1,1]){
   a.save();a.scale(s,1);
   const x=girl?23:gran?21:24,y=girl?14:gran?13:12;
   let b=a.createRadialGradient(x+6,y+12,0,x+6,y+12,15);
   b.addColorStop(0,girl?'#ff968eb0':'#f8897188');b.addColorStop(1,'#fa846400');dot(x+6,y+12,16,14,b);
   a.translate(x,y);
   if(girl){
    dot(0,0,14,11.6,'#fffdfa');
    let honey=a.createLinearGradient(0,-10,0,11);honey.addColorStop(0,'#421e20');honey.addColorStop(.56,'#a74f18');honey.addColorStop(1,'#ffb12d');
    dot(0,0,9.1,10.9,honey);dot(0,-1,4.7,7,'#602718');dot(-3*s,-5,2.7,2.9,'#fff');dot(4*s,4,1.7,1.9,'#ffefbe');
    mark('M-14 0 Q-9 -17 8 -12 Q13 -10 17 -12 L14 -8 L18 -8 L13 -4 L13 3 Q9 -11 0 -10 Q-9 -10 -14 0',ink);
    mark('M-10 -18 Q0 -24 10 -19','#944428',1.8);
    for(let i=0;i<3;i++)mark('M'+(3+i*3)+' 13 l-1.7 2.8','#d7746d',.7);
   }else if(gran){
    mark('M-13 -12 Q-2 -22 11 -14 Q-2 -17 -13 -10','#86675d',1);
    mark('M-12 -11 Q-2 -20 10 -14','#e7d4c3',2.2);
    dot(0,1,9.6,2.65,'#fff9eb');dot(0,1,4.3,3.15,ink);dot(-s*1.4,.45,.84,.82,'#fff');
    mark('M-11 2 Q0 -6 11 2 Q1 -2 -11 3',ink);
    mark('M-9 -3 Q0 -8 10 -3 M-7 6 Q0 9 6 6 M11 1 L15 0 M10 4 L14 6','#a16b5c',.86);
    mark('M-8 16 Q-3 19 -3 26 M-3 21 L0 23','#aa6755',1);
   }else{
    dot(0,0,5.6,7.6,ink);dot(-1.4*s,-2.7,1.35,1.65,'#fff');
    mark('M9 5 l5 1 M9 8 l4 2','#bd7961',1);
   }
   a.restore();
  }
  if(girl){
   mark('M-13 33 Q0 35 13 33 Q10 43 0 43 Q-10 43 -13 33','#944032');
   mark('M-11 34 Q0 35 11 34 Q8 41 0 41 Q-9 41 -11 34','#fffefa');
   dot(0,26,1,1.1,'#d08472');
  }else{
   mark('M-16 -13 Q-6 -10 1 -12 T16 -13 M-11 -19 Q-5 -17 2 -18 T11 -19','#cf9980',.87);
   if(gran){mark('M-10 36 Q0 40 10 36',ink,1.5);mark('M-5 41 Q0 43 5 41','#c58670',.8)}
  }
 });
}
const cocoa='#472b29',cream='#fff6ea',white='#faf6f6';
function head(g,id){
 const girl=id==='hinata',gran=id==='chiyo',w=girl?54:gran?48:57;
 const h=group(g,0,girl?205:gran?208:199,0);
 const rings=girl?[[-57,.5,1,10],[-54,22,25,8],[-49,35,37,6],[-40,46,45,4],[-29,52,50,1],[-9,54,52],[15,53,51],[37,45,42],[51,29,28],[58,1,1]]:
 gran?[[-55,1,1,7],[-53,23,24,7],[-49,33,36,6],[-41,41,42,4],[-28,46,46,2],[-11,47,46],[12,48,46],[33,42,42],[49,29,32],[57,1,1]]:
 [[-63,1,1],[-52,36,37],[-30,52,53],[-8,57,56],[15,56,55],[38,46,46],[55,23,23],[59,1,1]];
 const tex=faceMap(id);
 loft(h,tex,rings,-pi/2,pi/2,true);loft(h,'#ffddc8',rings,pi/2,pi*1.5);
 for(const s of [-1,1]){
  oval(h,'#f8bea4',s*w,-20,0,9,12,7,-s*.3);oval(h,'#de8d78',s*(w+1),-20,5,4.8,7.1,2,-s*.3);
 }
 if(gran){
  oval(h,'#efb198',0,-26,47.3,5.4,3.2,4.3);
  line(h,'#b47761',.56,[-4,-27,50],[0,-28.6,51],[4,-27,50]);
  const silver='#dfdcdd';
  oval(h,silver,0,12,-13,57,60,55);
  for(let j=-3;j<=3;j++)lock(h,'#e3dfdf',[[13*j,-27,-31],[14*j,-3,-62+2*j*j],[j*9,34,-61+j*j],[0,56,-50]],10,6);
  oval(h,silver,0,64,-53,31,24,25);
  for(let i=-2;i<=2;i++)oval(h,i%2?'#d6d1d3':'#eae4e4',i*9,66-Math.abs(i)*2,-53,11,24,24,-i*.17);
  line(h,'#844636',1.7,[-42,43,-59],[9,68,-53],[56,86,-51]);
  oval(h,'#cb4931',44,81,-51,5,5,5);oval(h,'#ffb697',43,83,-47,1.6,1.5,1);
  for(const s of [-1,1])for(let j=0;j<5;j++){
   const x=7+j*11;
   lock(h,['#f0ebea','#e8e3e3','#dfdcdc','#dad7d8','#d3cfd1'][j],
    [[s*(x*.74),25-j*9,39-j*6],[s*x,38-j*7,39-j*6],[s*(x+.2),53-j*7,18],[s*x*.8,57-j*5,-12],[s*8,51,-51]],13,9,true);
  }
  for(const s of [-1,1])lock(h,'#dfdada',[[s*46,-11,5],[s*46,6,22],[s*32,26,38],[s*3,37,43]],7,6);
 }else if(!girl){
  for(let i=0;i<13;i++){
   const a=(i-6)*.245;
   oval(h,white,61*Math.sin(a),7+62*Math.cos(a),-7,17,18,37,-a);
  }
  oval(h,white,0,17,-20,66,63,49);
  for(let i=-5;i<=5;i++){
   const a=i*.26;
   oval(h,white,54*Math.sin(a),6,-54*Math.cos(a),18,39,19);
   oval(h,white,49*Math.sin(a),42,-46*Math.cos(a),19,27,17);
  }
  for(let i=-3;i<=3;i++){
   const a=i*.39;
   oval(h,white,56*Math.sin(a),23+37*Math.cos(a),34-17*Math.abs(a),16,16,17,-a);
  }
  oval(h,white,0,-46,15,54,29,38);
  for(let i=-5;i<=5;i++){
   const a=i*.295;
   oval(h,white,50*Math.sin(a),-18-48*Math.cos(a),41-25*Math.abs(a),14,16,19,-a);
  }
  for(let i=-2;i<=2;i++)oval(h,white,i*13,-52+Math.abs(i)*4,44-Math.abs(i)*2,15,14,15);
  for(const s of [-1,1]){
   oval(h,white,23*s,10,51,12,4.4,4,-s*.22);
   mesh(h,new T.TorusGeometry(16.6,1.06,9,52),cocoa,s*22,-13,58);
   line(h,cocoa,1,[s*38,-12,58],[s*51,-10,44],[s*60,-11,6]);
   lock(h,white,[[0,-24,57],[s*9,-28,60],[s*22,-36,58],[s*32,-40,52]],8.3,7);
  }
  line(h,cocoa,1,[-6,-12,58],[0,-10,59],[6,-12,58]);
  oval(h,'#f4af99',0,-21,57,10.7,8,8);
 }else bob(h);
 return h;
}
function bob(h){
 const copper=['#bc5729','#d87432','#e88a3a','#d66c2d','#b34b26'];
 oval(h,copper[1],0,14,-10,62,66,56);
 for(let i=-6;i<=6;i++){
  const a=i*.19;
  lock(h,copper[(i+10)%3],[[0,74,-6],[54*Math.sin(a),47,-54*Math.cos(a)],[59*Math.sin(a),-13,-60*Math.cos(a)],[60*Math.sin(a),-44,-51*Math.cos(a)],[53*Math.sin(a),-60,-46*Math.cos(a)]],17,12);
 }
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const z=19-15*j;
   lock(h,copper[3-j%3],[[s*6,76,0],[s*48,48,z],[s*(60-j),-8,z],[s*(57+j*2),-41,z],[s*(46+j*6),-56,z+5]],11,11);
  }
  lock(h,copper[2],[[s*3,73,7],[s*43,49,32],[s*50,-4,36],[s*44,-37,37],[s*36,-52,42]],9,7);
  lock(h,copper[0],[[s*50,38,1],[s*64,-6,-7],[s*69,-25,-8],[s*65,-43,-4]],4,4);
 }
 for(const [i,coords] of [
  [[-9,72,20],[-31,51,43],[-42,17,44],[-49,-6,37]],
  [[-6,72,21],[-16,51,56],[-27,22,54],[-41,8,43]],
  [[-1,73,23],[2,52,55],[-7,22,59],[-21,6,57]],
  [[6,72,21],[21,51,50],[29,28,51],[42,14,42]],
  [[2,72,24],[12,46,56],[10,18,59],[-2,3,57]]
 ].entries())lock(h,copper[1+i%3],coords,14,9);
 const star=[];
 for(let i=0;i<10;i++){let a=pi/2+i*pi/5,r=i%2?6.6:11;star.push([44+Math.cos(a)*r,16+Math.sin(a)*r])}
 const clip=patch(h,'#ffda5c',star,0,2);
 clip.geometry.translate(-44,-16,0);clip.rotation.y=.58;clip.position.set(43,15,47);
 line(h,'#ffecaf',1.25,[27,8,52],[35,11,48],[43,15,44]);
}
function cardigan(){
 return paint(a=>{
  a.fillStyle='#a56e50';a.fillRect(0,0,160,160);
  for(const y of [68,88,108]){
   a.beginPath();a.strokeStyle='#71412e';a.lineWidth=3.7;
   for(let i=0;i<=40;i++)a.lineTo(i*4,y+7*(i%2));a.stroke();
  }
  a.fillStyle='#764631';a.fillRect(78,0,4,160);
  for(let i=0;i<100;i++)a.fillRect(i*1.6,140,.35,20);
 });
}
function outfit(g,id){
 const young=id==='hinata',gran=id==='chiyo',skin='#ffdac2',brown='#673f37',gold='#dba547',orange='#ff983e',denim='#435469';
 oval(g,skin,0,150,0,12,19,11);
 for(const s of [-1,1]){
  const x=(young?16:gran?19:21)*s;
  const leg=group(g,x,0,0);
  if(young){
   loft(leg,skin,[[11,7,8],[29,9.5,10],[42,9,9],[69,12,13],[85,10,11]]);
   loft(leg,denim,[[63,15,17],[70,16,17],[83,15,18],[90,10,13]]);
   loft(leg,'#65768a',[[62,15.5,17.4],[67,16.3,18]]);
   oval(leg,orange,0,18,0,8.5,6,9);
   oval(leg,white,0,9,4,11,9,18);oval(leg,'#f3d3c1',0,4,5,12,3,19);
   for(let i=0;i<3;i++)line(leg,'#aa867d',.75,[-5,17-i*1.3,12+i*3],[0,18-i*1.3,13+i*3],[5,17-i*1.3,12+i*3]);
  }else if(gran){
   oval(leg,cream,0,12,3,11,9,17);oval(leg,brown,0,4,5,14,4,20);
   for(let t of [-1,1])line(leg,brown,1.6,[t*12,7,1],[t*8,19,10],[0,16,20]);
  }else{
   loft(leg,'#c39f7d',[[12,14,15],[26,15,15],[61,19,17],[78,19,18]]);
   oval(leg,'#7b4938',0,11,6,16,11,23);oval(leg,'#512f29',0,4,7,17,4,23);
  }
 }
 if(gran){
  loft(g,gold,[[18,36,28],[66,34,25],[105,31,23],[145,25,19],[159,12,12]]);
  const coat=[[38,48,34],[42,49,34],[100,44,31],[130,40,29],[149,29,22],[159,15,12]];
  loft(g,brown,coat,.435,pi*2-.435);
  for(const s of [-1,1]){
   line(g,'#53302c',1.3,...coat.map(([y,w,d])=>[s*w*.42,y,d*.91]));
   line(g,cream,2.7,[s*14,158,13],[s*9,145,18],[0,134,20]);
  }
  patch(g,'#e6b458',[[-17,148],[18,112],[18,102],[-17,137]],21);
  line(g,'#956032',.8,[-15,19,26],[-14,47,25],[-14,78,24]);
  patch(g,'#f1bd55',[[17,149],[-19,108],[-19,98],[17,136]],22);
  loft(g,'#865330',[[75,37,27],[78,38,28],[103,36,27],[106,35,27]]);
  for(const s of [-1,1]){
   loft(g,brown,[[52,1,1,11,s*36],[56,16,18,10,s*36],[70,21,25,10,s*37],[95,24,28,9,s*39],[114,21,23,6,s*39],[140,15,15,1,s*31],[151,3,4,0,s*23]]);
   oval(g,brown,s*35,88,24,27,17,18,s*.33);
   line(g,'#512e28',.85,[s*51,97,32],[s*37,101,37],[s*19,97,40]);
   oval(g,skin,s*8,89+s*2,41-s*2,16,7.5,7,s*.24);
   for(let i=0;i<3;i++)line(g,'#d7977a',.45,[s*(4+i*3),86,48-s*2],[s*(6+i*3),90,48-s*2],[s*(9+i*3),91,47-s*2]);
  }
  for(const x of [20,26])line(g,'#a32d22',1.1,[x-3,89,39],[x+4,79,44],[29,66,42]);
  loft(g,'#b43324',[[45,3,3,42,29],[47,11,7,42,29],[54,13,10,42,29],[64,8,7,42,29],[68,4,4,42,29],[73,7,6,42,29]]);
  for(const s of [-1,1])oval(g,'#e35d36',29+s*4,68,47,5,2,3,s*.42);
 }else if(young){
  loft(g,'#d76e2e',[[74,30,24],[84,32,26]]);
  loft(g,orange,[[79,31,24],[84,36,27],[92,34,27],[121,30,24],[137,31,23],[145,24,18],[151,12,12]]);
  oval(g,orange,0,141,-10,40,18,30);
  oval(g,'#ec812c',0,133,-23,29,23,16);
  line(g,'#ca672a',.82,[-29,82,-9],[0,81,-26],[29,82,-9]);
  patch(g,'#f89335',[[-23,86],[-15,103],[15,103],[23,86],[14,82],[-14,82]],26);
  line(g,'#da6520',.8,[-23,86,27],[-15,103,27],[15,103,27],[23,86,27]);
  for(const s of [-1,1]){
   loft(g,orange,[[82,10,11,0,s*46],[90,15,15,0,s*45],[96,15,15,0,s*44],[123,11,13,0,s*34],[139,10,12,0,s*27],[145,1,1,0,s*20]]);
   oval(g,'#ed812b',s*46,81,0,11,7,11);oval(g,skin,s*46,72,1,8,8,8);
   oval(g,skin,s*41,73,7,4,5,4);
   line(g,cream,1.2,[s*9,140,24],[s*8,128,26],[s*8,113,28]);
   oval(g,'#985c35',s*8,112,28,1.7,3,1.7);
   oval(g,'#3c3541',s*16,142,28,9,13,10,-s*.34);oval(g,'#f69a49',s*19,142,35,6,9,4,-s*.34);
   oval(g,'#6e5250',s*19,142,38,4,6,2,-s*.34);
  }
  line(g,'#463b44',2.6,[-21,142,25],[-34,150,-8],[0,144,-28],[34,150,-8],[21,142,25]);
  patch(g,cream,[[-6,123],[6,123],[6,127],[-6,127]],25);
 }else{
  const wool=cardigan();
  loft(g,wool,[[62,40,31],[68,44,34],[83,48,36],[100,47,35],[119,40,31],[139,27,25],[143,13,12]]);
  for(const s of [-1,1]){
   loft(g,wool,[[72,11,13,1,s*50],[80,14,16,0,s*49],[110,14,16,0,s*42],[126,10,13,0,s*32],[132,1,2,0,s*25]]);
   oval(g,'#744634',s*50,72,1,12.5,6,14);oval(g,skin,s*50,62,2,10,11,10);oval(g,skin,s*44,64,9,4,6,5);
  }
  line(g,'#6a4231',1.4,[-24,122,28],[0,102,35],[24,122,28]);
  for(let i=0;i<3;i++)oval(g,'#643728',0,78+i*15,36,3,3,2);
 }
}
export function original(id){
 const root=new T.Group();
 outfit(root,id);const skull=head(root,id);
 root.scale.setScalar(1.11/290);
 return {root,skull};
}
