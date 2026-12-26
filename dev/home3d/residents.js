import { fitHead, chinLift } from './headProfile.js';
/* 戶外人物：由小美、小夜原檔減面。保留臉部 UV，依肩、髖、頸拆成可動零件。
   帽沿外翻、帽帶壓住帽冠，鏡圈由細金屬線彎成，鼻樑與鏡腳分開。
   書包為圓角皮面，外袋較淺、扣環磨亮。髮束由髮根向下收細。 */
import {Group,Mesh,MeshBasicMaterial,MeshLambertMaterial,Color,Vector2,Vector3,BufferGeometry,Float32BufferAttribute,Uint8BufferAttribute,Bone,Skeleton,SkinnedMesh,Sphere,LatheGeometry,TorusGeometry,TubeGeometry,CatmullRomCurve3,SphereGeometry,Matrix4,Box3} from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {makeGait} from './gait.js';
import {rings,kneeCuts,waistCuts,kneeW,bodyW,kneeZ,pack} from './bend.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

// 底模、頭髮、上衣、下身、配件
export const styles = {
 misaki:'f 85334a 494354 403745 long',
 ren:'m 292638 263757 242e45 glasses tie',
 hinata:'f db8139 f89b38 425065 bob clip',
 taizo:'m ece5de 57433c 382e31 senior moustache scarf',
 nakamura:'m 665854 504c53 34343a senior tie case',
 chiyo:'f ebe3e0 723f38 563330 bun gold',
 soichiro:'m f6ece1 b67842 86502f hat glasses moustache flower cane',
 reiko:'f e4d9ce f2d7b1 c39d7f bob shades pearl',
 riko:'f f395b4 fff1ec ed779f twins bow',
 emily:'f e6c28c 89b9a3 f2eddf hat braid pack',
 kuroda:'m 3d3940 2b292f 242329 shades',
 sachiko:'f 522f29 f4f0e1 5289a5 kerchief apron',
 ryuji:'m 292532 552e48 27242c bouquet',
 kazuo:'m f0e8e2 995f40 6b4532 beard glasses',
 mob0:'f 323344 34394e 282c43 long',
 mob1:'m 714535 a6a3a6 324258 hood',
 mob2:'f 703541 c47179 ddc4aa glasses bob',
 mob3:'m 424044 568449 574643 streak',
 mob4:'m c88339 edd6af 7c5339',
 mob5:'m 42312b 405a73 35465c cap',
 mob6:'f 887064 8c3746 44353c long',
 mob7:'m e6dfd4 85715a 514234 senior glasses',
 w01:'f 52332e 785442 543b33 long',
 w02:'f 854b31 386353 322d32 long bag',
 w03:'m 292535 e6a62d 32333a hood',
 w04:'m 46352e 4485c1 2c3240 hood',
 w05:'f 583832 83aec3 564039 bob glasses bag',
 w06:'f 704334 f9df9d 758ca8 hat glasses',
 w07:'m 494449 357199 77614b streak',
 w08:'m 332a2c fff4e4 574437 stripes',
 w10:'m 623e2d 589691 414e60 pack',
 w11:'m 353137 ec9a37 543e31 redcap',
 w12:'m 564434 668859 514437 khaki',
 w13:'f a05b3b ead9b5 537995 hat bob',
 w14:'f 38303b 69657a c88754 long scarf',
 w15:'m eae4dd 587693 474351 senior glasses',
 w16:'m ccc5bf 89624d 565443 senior glasses scarf'
};
// 身高（2026/12/24 作者：每個人忽大忽小）：島上所有人只看這一張表，不要在別的檔案另外乘倍率。沒有小孩。
export const TALL={me:2.05, guest:2.05, m:2.15, f:2.05, old:1.95};
const ELDER=()=>[styles.chiyo,styles.kazuo,styles.taizo,styles.soichiro,styles.mob7,styles.w15,styles.w16];
export const tall=spec=>ELDER().includes(spec)?TALL.old:TALL[spec[0]];
const files={f:'img/av/res-mei-96d1b4d4.glb',m:'img/av/res-night-fc33d9e5.glb'};
const cache={};
export async function resident(spec,p){
 const [sex,hair,shirt,pants,...tags]=spec.split(' '), f=sex==='f', has=k=>tags.includes(k);
 const base=await (cache[sex] ||= new GLTFLoader().loadAsync(files[sex]).catch(e=>{delete cache[sex];throw e}));
 const root=new Group(), body=new Group(), joints={}, batches=new Map();
 root.add(body);body.scale.setScalar(1/(.9*1.58));body.position.y=-.007;
 const mat=new MeshLambertMaterial({vertexColors:true,side:2});
 const color=h=>new Color('#'+h);
 const model=base.scene; model.updateMatrixWorld(true);
 for(const name of ['hips','Head','leftUpperArm','rightUpperArm','leftUpperLeg','rightUpperLeg','leftLowerLeg','rightLowerLeg']){
   const g=new Bone();g.name=name;g.position.copy(model.getObjectByName(name==='hips'?'spine':name).getWorldPosition(new Vector3()));   // 上半身以腰為中心轉
   joints[name]=g;body.add(g);batches.set(g,{P:[],N:[],C:[],I:[]});
 }
 const {Head:H,hips:B}=joints;
 const blink={value:0};
 const ren=spec===styles.ren;
 const age=spec===styles.reiko?.65:
   ELDER().includes(spec)?1:0;
 function append(g,geo,c){
   const {P,N,C,I}=batches.get(g),offset=P.length/3;
   const {position:v,normal:n}=geo.attributes;
   for(let i=0;i<v.count;i++){
     P.push(v.getX(i)-g.position.x,v.getY(i)-g.position.y,v.getZ(i)-g.position.z);
     N.push(n.getX(i),n.getY(i),n.getZ(i));
     C.push(c.r,c.g,c.b);
   }
   if(geo.index)for(const i of geo.index.array)I.push(i+offset);
   else for(let i=0;i<v.count;i++)I.push(i+offset);
 }
 model.traverse(o=>{
   if(!o.isMesh)return;
   let g=B;
   for(let a=o.parent;a;a=a.parent)if(joints[a.name]){g=joints[a.name];break}
   const k=o.name,i=Number(k.match(/^part(\d+)/)?.[1]),geo=o.geometry.clone().applyMatrix4(o.matrixWorld);
   let c=o.material.color;
   if(o.matrixWorld.determinant()<0){const a=geo.index.array;for(let j=0;j<a.length;j+=3)[a[j],a[j+1]]=[a[j+1],a[j]];}
   if(o.material.map){
     geo.translate(-H.position.x,-H.position.y,-H.position.z);
     const face=new MeshBasicMaterial({map:o.material.map,side:2});
     // 眼皮沿臉部局部座標閉合，轉頭時仍貼著臉頰。
     face.onBeforeCompile=shader=>{
       shader.uniforms.blink=blink;
       shader.uniforms.ageLines={value:age};
       shader.vertexShader='varying vec3 cheek;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncheek=position;');
       shader.fragmentShader='varying vec3 cheek; uniform float blink,ageLines;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
         if(blink>0. && cheek.z>.12){
           vec2 q=vec2(abs(cheek.x)-.095,cheek.y+.102);
           float lid=(1.-smoothstep(.076,.094,length(q*vec2(1.,1.13))))*blink;
           float line=(1.-smoothstep(.004,.009,abs(q.y+.005+q.x*q.x*4.)))*(1.-smoothstep(.043,.057,abs(q.x)));
           diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(1.,.76,.63),vec3(.068,.032,.025),line),lid);
         }
         // 在臉的局部座標畫短弧，依像素寬度柔化，遠景淡出。
         if(ageLines>0.){
           vec2 q=vec2(abs(cheek.x),cheek.y);
           float aa=max(.0009,fwidth(cheek.y)*.58);
           float x=q.x-.173;
           float fan=(1.-smoothstep(.009,.018,abs(x)))*
             (1.-smoothstep(.001,.002+aa,min(abs(q.y+.121-.25*x),abs(q.y+.136+.21*x))));
           float u=(q.x-.111)/.031;
           float lid=(1.-smoothstep(.55,1.,abs(u)))*
             (1.-smoothstep(.0007,.0016+aa,abs(q.y+.169-.006*u*u)));
           float v=(q.y+.194)/.018;
           float smile=(1.-smoothstep(.60,1.,abs(v)))*
             (1.-smoothstep(.001,.002+aa,abs(q.x-.059+.008*v+.005*v*v)));
           float t=q.x/.065;
           float brow=(1.-smoothstep(.65,1.,t))*
             (1.-smoothstep(.0007,.0016+aa,abs(q.y-.068-.007*t*t)));
           float opacity=max(max(fan*.61,lid*.44),max(smile*.48,brow*.31))*ageLines;
           opacity*=smoothstep(.08,.14,cheek.z)*(1.-smoothstep(.004,.013,aa));
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.146,.09),opacity);
         }`);
     };
     H.add(new Mesh(geo,face));return;
   }
   if(!f&&i===37&&[42,48].includes(+k.split("_")[1])||!f&&i===39&&/_(41|47)$/.test(k)||!f&&i===38&&k.endsWith("_53"))return;
   if(g===H){
     const ear=f?(i>=12&&i<=14||i>=23&&i<=25):(i>=10&&i<=12||i>=18&&i<=20);
     if(!ear){
       if(f&&(i===11||i>=39&&i<=48))return;
       if(has('senior')&&i>=13)return;
       c=color(hair).multiplyScalar(.74+.085*(i%5));
     }
   }else if(/^Pants/.test(k)||i===37)c=color(pants);
   else if(k==='Apron')c=color(has('apron')?'4788a4':pants);
   else if(/Knot|Obi|Sash/.test(k))c=color(has('gold')?'db992d':shirt).multiplyScalar(.73);
   else if(/Seal|Petal/.test(k))return;
   else if(/Wrap|Sleeve/.test(k)||i===4||i===38||i===5&&g!==B||!f&&/^Forearm/.test(k))c=color(shirt).multiplyScalar(i===38?.68:1);
   append(g,geo,c);
 });
 function piece(g,geo,h,x,y,z,rz=0,rx=0){
   geo.rotateX(rx).rotateZ(rz).translate(x,y,z);append(g,geo,color(h));
 }
 const tuft=(g,h,x,y,z,w,l,d,r=0)=>piece(g,new SphereGeometry(1,14,10).scale(w,l,d),h,x,y,z,r);
 const tube=(g,h,r,...pts)=>piece(g,new TubeGeometry(new CatmullRomCurve3(pts.map(v=>new Vector3(...v))),12,r,7),h,0,0,0);
 const soft=(g,h,x,y,z,w,l,d)=>piece(g,new RoundedBoxGeometry(w,l,d,2,.022),h,x,y,z);
 const ring=(g,h,x,y,z,r,t)=>piece(g,new TorusGeometry(r,t,7,28),h,x,y,z);
 const brim=has('hat')||has('yellow');
 if(brim||has('cap')||has('khaki')||has('redcap')||has('kerchief')){
   const h=has('yellow')?'ffc52e':has('redcap')?'be5032':has('hat')||has('khaki')?'edc887':'416385';
   const profile=[[0,1.618],[.18,1.607],[.27,1.51],[.31,1.417],[.31,1.39],[.287,1.4],[.24,1.48],[0,1.54]];
   piece(H,new LatheGeometry(profile.map(a=>new Vector2(...a)),32).scale(1,1,1.1),h,0,0,0);
   if(brim)tuft(H,h,0,1.398,0,.402,.029,.435);
   else if(!has('kerchief'))tuft(H,h,0,1.391,.304,.253,.022,.15);
   piece(H,new TorusGeometry(.307,.018,8,32).scale(1,1.1,1),has('yellow')?'df891c':'59383b',0,1.429,0,0,Math.PI/2);
   tuft(H,h,0,1.617,0,.037,.019,.037);
 }
 tuft(B,'ffd9bf',0,.95,0,.063,.074,.059);
 if(has('senior'))for(let s=-2;s<=2;s++)tuft(H,hair,s*.086,1.427-.017*s*s,.123,.094,.091,.105,s*.25);
 if(has('bun')){tuft(H,hair,0,1.51,-.245,.158,.15,.15);tube(H,'a84136',.012,[-.14,1.49,-.26],[0,1.51,-.24],[.18,1.63,-.24]);}
 for(const s of [-1,1]){
   if(has('long')||has('bob'))tuft(H,hair,s*.143,has('long')?1.019:1.113,-.164,.14,has('long')?.305:.19,.153,s*.14);
   if(has('twins')){tuft(H,hair,s*.32,1.172,-.155,.129,.291,.133,s*.34);tuft(H,'fff4ec',s*.269,1.368,-.107,.092,.068,.092);}
   if(has('pearl')){ ring(H,'493536',s*.095,1.406,.249,.072,.01);tuft(H,'44343b',s*.095,1.406,.249,.071,.07,.01); }
   else if(has('glasses')||has('shades')){
     const h=has('shades')?'352935':'594447';
     const cx=ren?.098:.107, radius=ren?.070:.084;
     ring(H,h,s*cx,ren?1.118:1.103,.291,radius,ren?.0056:.008);
     const joint=ren?cx+Math.sqrt(radius*radius-.024*.024):.18;
     tube(H,h,ren?.0045:.006,[s*joint,ren?1.142:1.127,ren?.291:.29],[s*.24,1.126,.209],[s*.25,1.11,.09]);
     if(has('shades')&&!has('pearl'))tuft(H,h,s*.107,1.103,.29,.083,.08,.009);
   }
   if(has('moustache')||has('beard'))tuft(H,hair,s*.049,1.036,.26,.063,.024,.024,-s*.2);
   if(has('pearl'))tuft(H,'fff7dd',s*.238,1.046,.13,.027,.032,.026);
   if(has('bow'))tuft(B,'ca4263',s*.037,.886,.124,.044,.03,.017,s*.2);
 }
 if(!has('pearl')&&(has('glasses')||has('shades'))){
   const span=ren?.029:.026, y=ren?1.123:1.108;
   tube(H,'57413c',ren?.005:.007,[-span,y,.29],[0,y+.008,.298],[span,y,.29]);
 }
 if(has('beard'))for(let i=-3;i<=3;i++)tuft(H,hair,i*.046,.958+i*i*.008,.182-i*i*.006,.059,.087,.065);
 if(has('braid'))for(let i=0;i<6;i++)tuft(H,hair,.12+.018*(i%2),1.15-i*.075,-.317,.084-i*.006,.093,.071);
 if(has('clip')||has('streak'))tube(H,has('clip')?'ffdc71':'b9b2a7',.016,[.14,1.364,.295],[.184,1.33,.272],[.209,1.281,.249]);
 if(has('scarf')||has('hood')){
   const h=has('hood')?shirt:has('senior')?'e8af50':'db7043';
   tuft(B,h,0,.905,-.039,.201,.091,.19);
   if(has('scarf'))soft(B,h,.071,.798,.125,.065,.22,.041);
 }
 if(has('stripes'))for(let i=0;i<4;i++)soft(B,'44628b',0,.69+i*.053,.105,.24,.022,.023);
 if(has('tie'))tuft(B,'bc4d42',0,.807,.126,.025,.101,.016);
 if(has('pack')){
   const h=has('yellow')?'bd4939':has('braid')?'8e5a3c':'324a72';
   soft(B,h,0,.715,-.189,.316,.346,.17);soft(B,h,0,.672,-.285,.247,.148,.06);
   soft(B,'f0bc62',0,.7,-.321,.046,.04,.012);
   for(const s of [-1,1])tube(B,h,.018,[s*.09,.693,.103],[s*.13,.919,.032],[s*.119,.86,-.14]);
 }
 const hand=joints.leftUpperArm;
 if(has('case')||has('bag')){
   const h=has('case')?'433836':'a6ac72';
   soft(hand,h,.228,.403,0,.097,.203,.268);
   tube(hand,h,.012,[.224,.491,-.072],[.224,.558,0],[.224,.491,.072]);
 }
 if(has('cane'))tube(hand,'784c35',.016,[.225,.535,-.038],[.23,.54,.061],[.236,.45,.076],[.25,.027,.122]);
 if(has('flower')||has('bouquet')){
   const g=has('flower')?H:hand,x=g===H?.235:.214,y=g===H?1.444:.68,z=g===H?.268:.146;
   if(g===hand)tube(g,'467545',.018,[.225,.48,-.06],[.22,.54,.01],[x,y,z]);
   for(let i=0;i<6;i++)tuft(g,'ea7b91',x+.04*Math.cos(i*1.047),y+.04*Math.sin(i*1.047),z,.032,.032,.027);
   tuft(g,'ffd36c',x,y,z+.023,.031,.031,.025);
 }
 // 八塊零件併成一個網格（每個頂點記著跟哪個關節動），一個人只畫兩次：身體、臉。
 // 每塊只跟一個關節，跟原本各自掛在關節上一樣，動作程式照舊轉 joints 就好。
 const all={P:[],N:[],C:[],I:[],S:[],W:[]}, bones=[];
 // 腳踝和手肘（2026/12/26）：從小腿、手臂再分出一節，交界處漸變，褲管和袖子才不會折出裂縫。
 const tips={};
 for(const side of ['left','right'])for(const [from,to,band] of [['LowerLeg','Foot',.03],['UpperArm','LowerArm',.05]]){
   const g=new Bone();g.name=side+to;g.position.copy(model.getObjectByName(side+to).getWorldPosition(new Vector3()));
   body.add(g);joints[side+to]=g;tips[side+from]={g,band,b:batches.size+Object.keys(tips).length};
 }
 // 膝蓋、腰（2026/12/26 Harry「沒有膝蓋」「上半身不會移動」）：褲管和身體切成一圈圈，跟著上下兩段一起彎，做法在 bend.js。
 const J={}, extra=(name,at)=>{const g=new Bone();g.name=name;g.position.copy(at);body.add(g);return g};
 { let i=0;for(const g of batches.keys())J[g.name]=i++; for(const q of Object.values(tips))J[q.g.name]=q.b; }
 const spineY=B.position.y,hipY=joints.leftUpperLeg.position.y,kneeY=joints.leftLowerLeg.position.y,half=[];
 for(const [n,j] of [['waist',B],['leftKnee',joints.leftLowerLeg],['rightKnee',joints.rightLowerLeg]]){const g=extra(n,j.position);half.push([g,j]);J[n]=Object.keys(J).length;}
 const pelvis=extra('pelvis',new Vector3(0,hipY,0));J.pelvis=Object.keys(J).length;
 for(const [g,b0] of batches){
   const at=all.P.length/3, b=bones.push(g)-1, side=g.name.endsWith('UpperLeg')?g.name.slice(0,-8):'', torso=g===B;
   let geo=new BufferGeometry();for(const [k,a] of [['position',b0.P],['normal',b0.N],['color',b0.C]])geo.setAttribute(k,new Float32BufferAttribute(a,3));geo.setIndex(b0.I);geo.translate(g.position.x,g.position.y,g.position.z);
   if(side)geo=rings(geo,kneeCuts(kneeY));else if(torso)geo=rings(geo,waistCuts(spineY,hipY));
   const P=geo.attributes.position.array,tip=tips[g.name],ids=side?[g.name,side+'Knee',side+'LowerLeg']:['hips','waist','pelvis','leftUpperLeg','rightUpperLeg'];
   for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1];all.P.push(x,y,side?kneeZ(y,P[i+2],kneeY):P[i+2]);
     if(side||torso)for(const [w,q] of pack(side?kneeW(y,kneeY):bodyW(x,y,spineY,hipY))){all.S.push(J[ids[q]]);all.W.push(w)}
     else{const w=tip?Math.round(255*Math.max(0,Math.min(1,.5-(y-tip.g.position.y)/tip.band))):0;all.S.push(b,tip?tip.b:0,0,0);all.W.push(255-w,w,0,0)}}
   for(const v of geo.attributes.normal.array)all.N.push(v);
   for(const v of geo.attributes.color.array)all.C.push(v);
   for(const i of geo.index.array)all.I.push(i+at);
 }
 for(const g of [...half.map(h=>h[0]),pelvis])bones[J[g.name]]=g;
 for(const q of Object.values(tips))bones[q.b]=q.g;
 const geo=new BufferGeometry(), weight=new Uint8Array(all.W);
 for(const [key,a] of [['position',all.P],['normal',all.N],['color',all.C]])geo.setAttribute(key,new Float32BufferAttribute(a,3));
 geo.setAttribute('skinIndex',new Uint8BufferAttribute(all.S,4));geo.setAttribute('skinWeight',new Uint8BufferAttribute(weight,4,true));
 geo.setIndex(all.I);
 const skin=new SkinnedMesh(geo,mat), inv=bones.map(g=>new Matrix4().makeTranslation(-g.position.x,-g.position.y,-g.position.z));
 body.add(skin);skin.bind(new Skeleton(bones,inv),new Matrix4());
 fitHead(H, .032, .019);
 // 範圍寫死，免得每人進場時逐點計算；留寬一點，揮手、坐下、拿柺杖都在裡面。
 skin.boundingSphere=new Sphere(new Vector3(0,.85,0),1.35);
 half.slice(1).forEach(([g],i)=>joints[(i?'right':'left')+'UpperLeg'].attach(g));B.attach(H);
 for(const side of ['left','right']){B.attach(joints[side+'UpperArm']);joints[side+'UpperLeg'].attach(joints[side+'LowerLeg']);joints[side+'LowerLeg'].attach(joints[side+'Foot']);joints[side+'UpperArm'].attach(joints[side+'LowerArm']);}
 const seed=p.ph;
 let wave=0,cool=0;
 const bb=new Box3().setFromArray(batches.get(joints.leftLowerLeg).P);   // 小腿到鞋底（以膝蓋為原點）的大小，走路要用
 const carry=['cane','case','bag','bouquet'].some(has);
 const gait=makeGait({seed, thigh:-joints.leftLowerLeg.position.y, sole:-bb.min.y, ankle:-bb.min.y+joints.leftFoot.position.y, toe:bb.max.z*.8, heel:bb.min.z*.8, unit:body.scale.y,
   kind:age===1?'old':''});
 return {root,mat,ok:true,resident:true,hipH:joints.leftUpperLeg.position.y*body.scale.y,update(move,phase,t,pose){
   const g=gait(move,pose?.d,t,p.sit,pose), breath=Math.sin(t*2.1+seed);
   blink.value=Math.max(0,Math.min(1,(.096-Math.abs((t+seed)%4.17-2)) * 30));
   if(p.wv>0)wave=t+p.wv*.68;
   if(p.greeting&&t>cool){wave=t+1.15;cool=t+18}
   const hi=Math.max(0,wave-t), lift=Math.sin(hi*2.73);
   for(const [i,side,s] of [[0,'left',1],[1,'right',-1]]){
     const arm=joints[side+'UpperArm'], a=g.arms[i], held=carry&&i===0, out=p.sit||p.fishing?0:held?.05:a.out*(s<0?1-lift:1);
     arm.rotation.set(p.sit?-.82:p.fishing?-.97:-a.f*(held?.5:1),p.sit||p.fishing||held?0:s*a.tw*(s<0?1-lift:1),s*(.07*(1-g.k)+out+.018*breath+(s<0?lift*(1.86+.19*Math.sin(15*t)):0)),'ZXY');
     joints[side+'UpperLeg'].rotation.set(p.sit?-1.5:-g.legs[i].f,0,p.sit?0:s*g.legs[i].out);
     joints[side+'LowerLeg'].rotation.x=p.sit?p.low?.12:1.5:g.legs[i].knee;
     joints[side+'Foot'].rotation.x=p.sit?0:g.legs[i].foot;
     joints[side+'LowerArm'].rotation.x=p.sit||p.fishing?0:-a.el*(held?.4:1);
   }
   H.rotation.y=p.greeting||p.nod>0?g.hturn:p.sit||p.fishing?.14*Math.sin(t*.94+seed):g.gaze+g.hturn;
   H.rotation.x=-chinLift+.022*breath+g.head+(p.nod>0?.19*Math.sin(p.nod*3.49):0);
   H.rotation.z=g.roll;
   B.rotation.set(g.cl,g.twist,g.cr);
   body.rotation.set(g.lean,g.pel,g.sway);
   body.position.set(g.side,-.007+.003*breath-g.drop,g.fwd);
   for(const [b,j] of half)b.quaternion.identity().slerp(j.quaternion,.5);
 },dispose(){skin.skeleton.dispose();root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}};
}
