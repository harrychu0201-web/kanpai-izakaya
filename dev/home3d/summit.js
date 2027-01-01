/* 山頂觀星小屋（2026/12/31 示意樣品）
   想給人的感覺：爬了很久終於到，窗裡亮著燈，有人幫你留了位子。
   真的小型天文台怎麼蓋：石頭地基 → 圓形木造牆身（柱、上下橫樑、下半護板）→ 一圈木瓦短簷 → 可轉的圓頂。
   圓頂是一片片銅皮拼的，接縫有凸稜；正面有一道從頂到簷的開口，兩側是滑門軌道，望遠鏡從開口伸出來。 */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {snowy} from './winter.js';
export const HUT=[0,-326.6],MAT=[-6.3,2.7];
const pi=Math.PI,V=(...p)=>new T.Vector3(...p);
const wood='#a87a50',dark='#7a5539',cream='#f3e6cb',teal='#4d8a88',teal2='#417876',gold='#e8b655';
export function summit({parent,H,solidC,glowS,seats}){
  const g=new T.Group();g.position.set(HUT[0],H(...HUT),HUT[1]);parent.add(g);
  const solid=[],lit=[],rnd=k=>{const v=Math.sin(k*127.1)*43758.5;return v-Math.floor(v)};
  function add(list,geo,c,m){
    const p=geo.index?geo.toNonIndexed():geo;if(m)p.applyMatrix4(m);
    const q=new T.Color(c),a=new Float32Array(p.attributes.position.count*3);for(let i=0;i<a.length;i+=3)q.toArray(a,i);
    p.setAttribute('color',new T.BufferAttribute(a,3));p.deleteAttribute('uv');list.push(p);
  }
  const at=(x,y,z,ry=0,rx=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(1,1,1));
  const ring=(r,a,y,ry=a,rx=0,rz=0)=>at(Math.sin(a)*r,y,Math.cos(a)*r,ry,rx,rz);
  const box=(c,w,h,d,m,l=solid)=>add(l,new T.BoxGeometry(w,h,d),c,m);
  const tube=(c,pts,r,n=14,l=solid)=>add(l,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,7),c);
  const lathe=(c,pts,n=40,l=solid,m)=>add(l,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),c,m);
  const tone=(c,k,s=.06)=>'#'+new T.Color(c).offsetHSL(0,0,(rnd(k)-.5)*s).getHexString();
  // 地基：一圈大小不一的圓角石
  for(const [r,y,n,s] of [[2.98,.16,24,.36],[2.86,.47,22,.33]])for(let i=0;i<n;i++){
    const a=(i+rnd(i+n)*.3)/n*2*pi,k=s*(.88+rnd(i*3+n)*.3),q=new T.IcosahedronGeometry(1,2);q.scale(k*1.18,k*.74,k*.72);add(solid,q,tone('#b6a68c',i*7+n,.13),ring(r,a,y));
  }
  // 牆身
  lathe(cream,[[2.7,.3],[2.7,2.86]],48);
  for(let i=0;i<60;i++){const a=i/60*2*pi;if(Math.cos(a)>.955)continue;box(tone(wood,i,.09),.265,.8,.09,ring(2.72,a,.98))}
  for(const [y,h,d] of [[.62,.13,.17],[1.4,.12,.17],[2.76,.2,.24]])for(let i=0;i<24;i++){const a=(i+.5)/24*2*pi;if(y<2&&Math.cos(a)>.95)continue;box(dark,.76,h,d,ring(2.74,a,y))}
  for(let i=0;i<12;i++){const a=(i+.5)/12*2*pi;box(wood,.2,2.3,.2,ring(2.76,a,1.72))}
  // 窗：圓拱、十字格、窗台上擺小花盆
  for(const a of [-pi/3,pi/3,-pi*2/3,pi*2/3,pi]){
    const s=new T.Shape();s.moveTo(-.36,-.42);s.lineTo(.36,-.42);s.lineTo(.36,.18);s.absarc(0,.18,.36,0,pi);s.lineTo(-.36,-.42);
    const m=ring(2.74,a,2.05);add(lit,new T.ShapeGeometry(s,12),'#ffd48a',m.clone().multiply(at(0,0,.03)));
    const f=[];for(let i=0;i<=12;i++)f.push([Math.cos(pi*i/12)*.4,.18+Math.sin(pi*i/12)*.4,.06]);
    for(const p of [[[-.4,-.44,.06],[-.4,.18,.06]],[[.4,-.44,.06],[.4,.18,.06]],[[0,-.42,.06],[0,.56,.06]],[[-.36,.1,.06],[.36,.1,.06]],f]){
      const q=new T.TubeGeometry(new T.CatmullRomCurve3(p.map(p=>V(...p))),p.length>2?14:1,p.length>2||Math.abs(p[0][0])>.38?.055:.026,6);add(solid,q,dark,m)}
    box(wood,1.02,.09,.26,m.clone().multiply(at(0,-.48,.13)));
  }
  // 門：直板、鐵片、小圓窗、布簾和踏石
  for(let i=0;i<5;i++)box(tone('#8c6242',i+90,.07),.225,1.98,.1,at((i-2)*.23,1.3,2.72));
  for(const y of [.72,1.72])box('#5b4a40',1.1,.08,.12,at(0,y,2.74));
  for(const d of [-1,1])box(dark,.17,2.2,.26,at(d*.68,1.4,2.7));box(dark,1.75,.2,.34,at(0,2.5,2.74));
  add(lit,new T.CircleGeometry(.17,20),'#ffd48a',at(0,1.98,2.805));add(solid,new T.TorusGeometry(.18,.032,7,20),gold,at(0,1.98,2.8));
  add(solid,new T.SphereGeometry(.06,10,8),gold,at(.4,1.25,2.83));
  for(let i=0;i<4;i++){const q=new T.IcosahedronGeometry(1,2);q.scale(.62-.03*i,.1,.33);add(solid,q,tone('#c3b49a',i+60,.1),at(Math.sin(i*2)*.13,.07-(i?0:-.17),3.2+i*.72,i))}
  // 木瓦短簷，兩排錯開
  for(let r=0;r<2;r++)for(let i=0;i<46;i++){const a=(i+r*.5)/46*2*pi;box(tone('#8a5f45',i*5+r,.11),.43,.065,.56,ring(3.14-r*.33,a,2.86+r*.2,a,.52))}
  // 圓頂：正面留一道開口
  const R=2.52,Y=3.14,gap=.2,dome=new T.Group();
  {const q=new T.SphereGeometry(R,44,18,pi/2+gap,2*pi-gap*2,0,pi/2);add(solid,q,teal,at(0,Y,0,0));}
  lathe(teal2,[[2.56,Y-.16],[2.62,Y-.1],[2.62,Y+.03],[2.54,Y+.09]],48);
  add(lit,new T.SphereGeometry(R-.12,24,12,pi/2-gap*1.3,gap*2.6,.1,pi/2-.1),'#f0a95a',at(0,Y,0));
  const rib=(a,r,c)=>{const p=[];for(let i=0;i<=10;i++){const t=.06+i/10*(pi/2-.06);p.push([Math.sin(a)*Math.sin(t)*r,Y+Math.cos(t)*r,Math.cos(a)*Math.sin(t)*r])}return p};
  for(let i=1;i<12;i++)tube(teal2,rib(i/12*2*pi,R+.01),.036,12);
  for(const d of [-1,1])tube(gold,rib(d*gap,R+.04),.07,16);
  for(const t of [.55,1.05])for(let i=0;i<30;i++){const a=gap+(i+.5)/30*(2*pi-gap*2);box(teal2,2*pi*Math.sin(t)*R/30*1.02,.035,.035,ring(Math.sin(t)*(R+.01),a,Y+Math.cos(t)*(R+.01),a,t))}
  // 望遠鏡：一節比一節細，銅箍、鏡頭
  const tm=at(0,Y+.85,.7,0,.86);
  for(const [r,a,b,c] of [[.36,-1,1.25,cream],[.41,.92,1.1,gold],[.31,1.25,2.35,cream],[.37,2.26,2.52,gold],[.35,2.5,2.74,teal2]])add(solid,new T.CylinderGeometry(r,r,b-a,24),c,tm.clone().multiply(at(0,(a+b)/2,0)));
  add(lit,new T.CircleGeometry(.29,24),'#cfe9ff',tm.clone().multiply(at(0,2.75,0,0,-pi/2)));
  // 頂上的星星
  const star=(r,d)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*pi/5+pi/2,q=i%2?r*.5:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.12,bevelThickness:r*.12,bevelSegments:2}).translate(0,0,-d/2)};
  add(solid,new T.CylinderGeometry(.05,.09,.4,10),gold,at(0,Y+R+.14,-.1));add(lit,star(.3,.08),'#ffe09a',at(0,Y+R+.62,-.1));
  // 燈串：從屋簷拉到兩根木柱，掛小星星
  for(const d of [-1,1]){
    const p=d<0?[-9.8,0,-4.9]:[6.4,0,5.7],b=H(HUT[0]+p[0],HUT[1]+p[2])-g.position.y;
    add(solid,new T.CylinderGeometry(.075,.11,2.9,10),wood,at(p[0],b+1.4,p[2]));add(solid,new T.SphereGeometry(.13,12,8),gold,at(p[0],b+2.9,p[2]));
    const s=d<0?[-2.3,2.9,-2.2]:[2.6,2.9,1.9],e=[p[0],b+2.75,p[2]],c=t=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t-.62*4*t*(1-t),s[2]+(e[2]-s[2])*t];
    tube(dark,Array.from({length:9},(_,i)=>c(i/8)),.016,20);
    for(let i=1;i<8;i++){if(i===4)continue;const q=c(i/8);add(lit,star(.13,.04),i%2?'#ffe09a':'#ffc98a',at(q[0],q[1]-.17,q[2],d*.6,0,i*.5))}
    // 燈串中間掛一盞紙燈籠：上下木蓋、紙面一節一節鼓起
    {const q=c(.5),y=q[1]-.42,pr=[];for(let i=0;i<=18;i++){const t=i/18;pr.push([.13+.13*Math.sin(t*pi)+.008*Math.cos(t*12*pi),(t-.5)*.52])}
      lathe('#ffdca0',pr,22,lit,at(q[0],y,q[2]));for(const e of [-1,1])add(solid,new T.CylinderGeometry(.14,.14,.055,18),dark,at(q[0],y+e*.28,q[2]));tube(dark,[[q[0],y+.28,q[2]],[...q]],.014,2);
      add(solid,new T.CylinderGeometry(.02,.045,.17,8),'#c96a52',at(q[0],y-.38,q[2]));glowS(g.position.x+q[0],g.position.y+y,g.position.z+q[2],1.15);}
    solidC.push([g.position.x+p[0],g.position.z+p[2],.16]);
  }
  glowS(g.position.x,g.position.y+2.1,g.position.z+3.1,1.7);glowS(g.position.x,g.position.y+4.6,g.position.z+2,1.6);
  // 野餐墊：四個人並排的位子，枕頭朝小屋；旁邊小矮桌和熱茶
  {const [x,z]=MAT,b=H(HUT[0]+x,HUT[1]+z)-g.position.y,m=at(x,b,z),put=(q,c,...p)=>add(solid,q,c,m.clone().multiply(at(...p)));
    for(let i=0;i<9;i++)for(let j=0;j<7;j++)put(new T.BoxGeometry(.352,.05,.352),(i+j)%2?'#f4ead4':i%2?'#c96a52':'#d98a70',(i-4)*.35,.05,(j-3)*.35);
    for(let i=0;i<26;i++)for(const e of [-1,1])put(new T.BoxGeometry(.035,.02,.12),'#f4ead4',(i-12.5)*.12,.04,e*1.27);
    for(let i=0;i<4;i++){const q=new T.SphereGeometry(1,18,12);q.scale(.29,.12,.2);put(q,['#5f95a0','#e2b25e','#8fae7a','#d98f8f'][i],(i-1.5)*.76,.17,-.93,(i-1.5)*.05);
      const X=g.position.x+x+(i-1.5)*.76,Z=g.position.z+z;seats&&seats.push({x:X,z:Z+.86,y:g.position.y+b+.17,k:'lie',hd:0,ax:X,az:Z+1.75,stars:1,mid:[g.position.x+x,Z-4.4]})}
    const D=[-2.25,-.25];put(new T.CylinderGeometry(.4,.4,.06,22),wood,D[0],.35,D[1]);for(let i=0;i<3;i++)put(new T.CylinderGeometry(.035,.045,.34,8),dark,D[0]+Math.sin(i*2.1)*.26,.17,D[1]+Math.cos(i*2.1)*.26);
    put(new T.SphereGeometry(.13,16,12),'#4d8a88',D[0]-.12,.49,D[1]-.05);put(new T.SphereGeometry(.035,8,6),gold,D[0]-.12,.63,D[1]-.05);put(new T.CylinderGeometry(.02,.03,.16,8),'#4d8a88',D[0]+.02,.52,D[1]-.05,0,0,-.9);
    for(const [u,v] of [[.17,-.15],[.12,.16]])put(new T.CylinderGeometry(.06,.045,.09,14),cream,D[0]+u,.425,D[1]+v);solidC.push([g.position.x+x+D[0],g.position.z+z+D[1],.42]);}
  const M=new T.Mesh(mergeGeometries(solid),snowy(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'roof'));M.castShadow=M.receiveShadow=true;g.add(M);
  const L=new T.Mesh(mergeGeometries(lit.map(q=>{q.deleteAttribute('normal');return q})),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));g.add(L);
  solidC.push([g.position.x,g.position.z,3.05]);
  // 遠處用的輕量版：同樣的輪廓和顏色，從鎮上也看得到山頂有間小屋，走近時才換成完整版
  const fs=[],fl=[];
  lathe('#b6a68c',[[3.1,0],[3.1,.55],[2.75,.6]],14,fs);lathe(cream,[[2.74,.55],[2.74,2.86]],14,fs);lathe(wood,[[2.78,.55],[2.78,1.42]],14,fs);lathe('#8a5f45',[[3.5,2.72],[2.62,3.12]],14,fs);
  add(fs,new T.SphereGeometry(R,16,7,0,2*pi,0,pi/2),teal,at(0,Y,0));add(fs,new T.CylinderGeometry(.36,.36,3.6,8),cream,tm.clone().multiply(at(0,.9,0)));box('#8c6242',1.3,2.1,.1,at(0,1.35,2.78),fs);
  for(const a of [-pi/3,pi/3,-pi*2/3,pi*2/3,pi])box('#ffd48a',.72,.9,.06,ring(2.8,a,2.05),fl);box('#f0a95a',.9,1.9,.5,at(0,Y+1.35,1.75,0,-.75),fl);
  const far=new T.Group();far.position.copy(g.position);far.visible=false;parent.add(far);far.add(new T.Mesh(mergeGeometries(fs),M.material),new T.Mesh(mergeGeometries(fl.map(q=>{q.deleteAttribute('normal');return q})),L.material));
  return {g,far,tick(t,h){const n=h>=17||h<6;L.material.color.setScalar(n?1.02+.04*Math.sin(t*1.7):.84)}};
}
