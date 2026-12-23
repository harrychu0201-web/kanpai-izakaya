/* 戶外人物：由小美、小夜原檔減面。保留臉部 UV，依肩、髖、頸拆成可動零件。
   帽沿外翻、帽帶壓住帽冠，鏡圈由細金屬線彎成，鼻樑與鏡腳分開。
   書包為圓角皮面，外袋較淺、扣環磨亮。髮束由髮根向下收細。 */
import {softMaterial, FABRIC, HAIR, SKIN, FACE} from './softToon.js';
import {Group,Mesh,MeshLambertMaterial,Color,Vector2,Vector3,BufferGeometry,Float32BufferAttribute,LatheGeometry,TorusGeometry,TubeGeometry,CatmullRomCurve3,SphereGeometry} from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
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
 w09:'m 453029 f09c99 66567c yellow pack',
 w10:'m 623e2d 589691 414e60 pack',
 w11:'m 353137 ec9a37 543e31 redcap',
 w12:'m 564434 668859 514437 khaki',
 w13:'f a05b3b ead9b5 537995 hat bob',
 w14:'f 38303b 69657a c88754 long scarf',
 w15:'m eae4dd 587693 474351 senior glasses',
 w16:'m ccc5bf 89624d 565443 senior glasses scarf'
};
// 顏色、眼寬、眼高、眼距、嘴型、眉斜、年齡、雀斑。0 為笑眼，嘴型 0/1/2/3 分別是貓嘴、微笑、開口笑、小圓嘴。
const portraits={
 chiyo:   ['65402f',.056,0,.097,1,-.007,1],
 kazuo:   ['594335',.037,.031,.104,1,-.009,1],
 taizo:   ['704734',.049,0,.091,2,-.012,1],
 soichiro:['52505d',.039,.037,.104,1,-.005,1],
 reiko:   ['65506b',.053,.034,.099,1,.004,1],
 mob7:    ['583f36',.04,.031,.104,3,-.006,1],
 w15:     ['634833',.048,0,.105,1,-.011,1],
 w16:     ['4d5455',.033,.035,.099,1,-.005,1],
 misaki:  ['87494c',.061,.052,.094,1,.006],
 ren:     ['3e586e',.052,.058,.102,1,-.003],
 hinata:  ['ac6029',.055,.064,.089,2,.003,0,1],
 riko:    ['a04960',.063,.068,.095,0,-.002],
 emily:   ['328678',.056,.06,.1,2,-.004,0,1],
 nakamura:['4e3a35',.041,.036,.095,3,.001,.65],
 kuroda:  ['4c413e',.041,.04,.1,1,0,.4],
 sachiko: ['774736',.054,0,.093,2,.003,.35],
 ryuji:   ['613929',.049,.042,.093,1,.006,.35,1],
 mob0:    ['5d5167',.056,.06,.094,1,-.005],
 mob1:    ['826445',.052,.054,.09,3,-.006,0,1],
 mob2:    ['815048',.051,.048,.104,1,.005],
 mob3:    ['48404a',.046,.04,.096,2,-.005,.5],
 mob4:    ['8e4d29',.056,.067,.094,2,0,0,1],
 mob5:    ['664a36',.05,.044,.093,1,-.005],
 mob6:    ['80514a',.055,.04,.098,0,.002,.4],
 w01:     ['664235',.052,.061,.1,0,-.002],
 w02:     ['946039',.058,.055,.094,2,.004,0,1],
 w03:     ['4c3e38',.053,.045,.091,1,-.002],
 w04:     ['59556a',.049,.057,.092,2,.003,0,1],
 w05:     ['664135',.04,.048,.102,0,-.003,.3],
 w06:     ['725441',.051,0,.103,1,-.005,.4],
 w07:     ['434b4e',.044,.037,.092,1,-.008,.5],
 w08:     ['64503b',.049,0,.095,2,.006,.35],
 w09:     ['754332',.055,.07,.099,2,0],
 w10:     ['865839',.06,.062,.09,0,-.003,0,1],
 w11:     ['49404a',.052,.041,.093,2,.006],
 w12:     ['77613f',.046,.054,.098,1,-.006,0,1],
 w13:     ['915941',.058,.058,.093,1,.003,0,1],
 w14:     ['514466',.059,.05,.1,0,-.006],
};
const styleIds=new Map(Object.entries(styles).map(([id,s])=>[s,id]));
const files={f:'img/av/res-mei-96d1b4d4.glb',m:'img/av/res-night-fc33d9e5.glb'};
const cache={};
export async function resident(spec,p){
 const [sex,hair,shirt,pants,...tags]=spec.split(' '), f=sex==='f', has=k=>tags.includes(k);
 const base=await (cache[sex] ||= new GLTFLoader().loadAsync(files[sex]).catch(e=>{delete cache[sex];throw e}));
 const root=new Group(), body=new Group(), joints={}, batches=new Map();
 root.add(body);body.scale.setScalar(1/(.9*1.58));body.position.y=-.007;
 const mat=softMaterial(new MeshLambertMaterial({vertexColors:true,side:2}));
 const color=h=>new Color('#'+h);
 const model=base.scene; model.updateMatrixWorld(true);
 for(const name of ['hips','Head','leftUpperArm','rightUpperArm','leftUpperLeg','rightUpperLeg','leftLowerLeg','rightLowerLeg']){
   const g=new Group();g.name=name;g.position.copy(model.getObjectByName(name).getWorldPosition(new Vector3()));
   joints[name]=g;body.add(g);batches.set(g,{P:[],N:[],C:[],I:[],R:[]});
 }
 const {Head:H,hips:B}=joints;
 const blink={value:0};
 function append(g,geo,c,part=g===H?HAIR:FABRIC){
   const {P,N,C,I,R}=batches.get(g),offset=P.length/3;
   const {position:v,normal:n}=geo.attributes;
   for(let i=0;i<v.count;i++){
     P.push(v.getX(i)-g.position.x,v.getY(i)-g.position.y,v.getZ(i)-g.position.z);
     N.push(n.getX(i),n.getY(i),n.getZ(i));
     C.push(c.r,c.g,c.b);
     R.push(v.getX(i),v.getY(i),v.getZ(i),part);
   }
   if(geo.index)for(const i of geo.index.array)I.push(i+offset);
   else for(let i=0;i<v.count;i++)I.push(i+offset);
 }
 model.traverse(o=>{
   if(!o.isMesh)return;
   let g=B;
   for(let a=o.parent;a;a=a.parent)if(joints[a.name]){g=joints[a.name];break}
   const k=o.name,i=Number(k.match(/^part(\d+)/)?.[1]),geo=o.geometry.clone().applyMatrix4(o.matrixWorld);
   let c=o.material.color,part=o.material.name==='Skin'?SKIN:FABRIC;
   if(o.matrixWorld.determinant()<0){const a=geo.index.array;for(let j=0;j<a.length;j+=3)[a[j],a[j+1]]=[a[j+1],a[j]];}
   if(o.material.map){
     const pos=geo.attributes.position, rest=[];
     for(let j=0;j<pos.count;j++)rest.push(pos.getX(j),pos.getY(j),pos.getZ(j),FACE);
     geo.setAttribute('restPart',new Float32BufferAttribute(rest,4));
     geo.translate(-H.position.x,-H.position.y,-H.position.z);
     const face=new MeshLambertMaterial({map:o.material.map,side:2});
     const id=styleIds.get(spec);
     const profile=portraits[id] || portraits[f?'misaki':'ren'];
     paintFace(face,profile,blink,H.position.y);
     H.add(new Mesh(geo,softMaterial(face)));return;
   }
   if(!f&&i===37&&[42,48].includes(+k.split("_")[1])||!f&&i===39&&/_(41|47)$/.test(k)||!f&&i===38&&k.endsWith("_53"))return;
   if(g===H){
     const ear=f?(i>=12&&i<=14||i>=23&&i<=25):(i>=10&&i<=12||i>=18&&i<=20);
     part=ear?SKIN:HAIR;
     if(!ear){
       if(f&&(i===11||i>=39&&i<=48))return;
       if((has('senior')||has('beard'))&&i>=13)return;
       if(has('bun')&&[18,19,29,30,34,35,36,37,38,49,50,51,52,53].includes(i))return;
       c=color(hair).multiplyScalar(.74+.085*(i%5));
     }
   }else if(/^Pants/.test(k)||i===37)c=color(pants);
   else if(k==='Apron')c=color(has('apron')?'4788a4':pants);
   else if(/Knot|Obi|Sash/.test(k))c=color(has('gold')?'db992d':shirt).multiplyScalar(.73);
   else if(/Seal|Petal/.test(k))return;
   else if(/Wrap|Sleeve/.test(k)||i===4||i===38||i===5&&g!==B||!f&&/^Forearm/.test(k))c=color(shirt).multiplyScalar(i===38?.68:1);
   append(g,geo,c,part);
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
 if(has('senior')){
   for(let s=-2;s<=2;s++)tuft(H,hair,s*.085,1.426-.017*s*s,.129,.098,.086,.108,s*.25);
   for(const s of [-1,1])tuft(H,hair,s*.216,1.245,.067,.056,.114,.091,s*.27);
 }
 if(has('beard')){
   for(let s=-3;s<=3;s++)tuft(H,hair,s*.079,1.443-.013*s*s,.129,.109,.117,.115,s*.22);
   for(const s of [-1,1])tuft(H,hair,s*.23,1.242,.073,.073,.122,.092,s*.14);
 }
 if(has('bun')){
   for(let i=0;i<3;i++)tuft(H,hair,-.021+i*.03,1.368+i*.052,.194-i*.028,.219-i*.017,.086,.089,.38);
   tuft(H,hair,-.052,1.537,-.218,.171,.161,.162);tube(H,'a84136',.012,[-.14,1.49,-.26],[0,1.51,-.24],[.18,1.63,-.24]);}
 for(const s of [-1,1]){
   if(has('long')||has('bob'))tuft(H,hair,s*.143,has('long')?1.019:1.113,-.164,.14,has('long')?.305:.19,.153,s*.14);
   if(has('twins')){tuft(H,hair,s*.32,1.172,-.155,.129,.291,.133,s*.34);tuft(H,'fff4ec',s*.269,1.368,-.107,.092,.068,.092);}
   if(has('pearl')){ ring(H,'493536',s*.095,1.406,.355,.072,.01);tuft(H,'44343b',s*.095,1.406,.355,.071,.07,.013); }
   else if(has('glasses')||has('shades')){
     const h=has('shades')?'352935':'594447';
     ring(H,h,s*.107,1.103,.291,.084,.008);
     tube(H,h,.006,[s*.18,1.127,.29],[s*.24,1.126,.209],[s*.25,1.11,.09]);
     if(has('shades')&&!has('pearl'))tuft(H,h,s*.107,1.103,.29,.083,.08,.009);
   }
   if(has('moustache')||has('beard'))tuft(H,hair,s*.049,1.036,.26,.063,.024,.024,-s*.2);
   if(has('pearl'))tuft(H,'fff7dd',s*.238,1.046,.13,.027,.032,.026);
   if(has('bow'))tuft(B,'ca4263',s*.037,.886,.124,.044,.03,.017,s*.2);
 }
 if(has('pearl'))tube(H,'493536',.009,[-.033,1.41,.355],[0,1.42,.36],[.033,1.41,.355]);
 if(!has('pearl')&&(has('glasses')||has('shades')))tube(H,'57413c',.007,[-.026,1.108,.29],[0,1.116,.298],[.026,1.108,.29]);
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
 for(const [g,{P,N,C,I,R}] of batches){
   const geo=new BufferGeometry();
   for(const [key,a] of [['position',P],['normal',N],['color',C]])geo.setAttribute(key,new Float32BufferAttribute(a,3));
   geo.setAttribute("restPart",new Float32BufferAttribute(R,4));
   geo.setIndex(I);g.add(new Mesh(geo,mat));
 }
 for(const side of ['left','right'])joints[side+'UpperLeg'].attach(joints[side+'LowerLeg']);
 const seed=p.ph;
 let wave=0,cool=0;
 return {root,mat,ok:true,resident:true,update(move,phase,t){
   const stride=move&&!p.sit?Math.sin(phase*2):0;
   const breath=Math.sin(t*2.1+seed);
   blink.value=Math.max(0,Math.min(1,(.096-Math.abs((t+seed)%4.17-2)) * 30));
   if(p.greeting&&t>cool){wave=t+1.15;cool=t+18}
   const hi=Math.max(0,wave-t), lift=Math.sin(hi*2.73);
   for(const [side,s] of [['left',1],['right',-1]]){
     const arm=joints[side+'UpperArm'],leg=joints[side+'UpperLeg'];
     arm.rotation.set(p.sit?-.82:p.fishing?-.97:s*.43*stride,0,s*(.07+.018*breath+(s<0?lift*(1.86+.19*Math.sin(15*t)):0)),'ZXY');
     leg.rotation.x=p.sit?-1.5:-s*.41*stride;
     joints[side+'LowerLeg'].rotation.x=p.sit?1.5:move?.33*Math.max(0,-s*Math.cos(phase*2)):0;
   }
   H.rotation.y=move||p.greeting?0:.14*Math.sin(t*.94+seed);
   H.rotation.x=.022*breath+(p.nod>0?.19*Math.sin(p.nod*3.49):0);
   B.rotation.y=.075*stride;
   body.position.y=-.007+.024*Math.abs(stride)+.003*breath;
 },dispose(){root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}};
}

// 在原本的曲面上畫五官，單位同模型。所有人共用同一份 shader，材質只換參數。
function paintFace(face,[iris,w,h,gap,mouth,brow,age=0,freckles=0],blink,headY){
 face.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{blink,iris:{value:colorOf(iris)},eye:{value:[w,h,gap,brow]},mood:{value:[mouth,age,freckles,headY]}});
   shader.vertexShader='varying vec3 cheek;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncheek=position;');
   shader.fragmentShader=`
 varying vec3 cheek;
 uniform vec3 iris;
 uniform vec4 eye,mood;
 uniform float blink;
 float ink(float d){float a=max(.0009,fwidth(d)*.6);return 1.-smoothstep(-a,a,d);}
 float oval(vec2 q,vec2 r){return ink(length(q/r)-1.);}
 float arc(vec2 q,float w,float bend,float t){
   float u=clamp(q.x/w,-1.,1.);
   return ink(length(q-vec2(u*w,bend*u*u))-t*(1.-.46*u*u));
 }
 `+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 pos=vec2(abs(cheek.x),cheek.y+mood.w);
 float age=mood.y;
 vec3 coffee=vec3(.056,.023,.024);
 vec3 skin=mix(vec3(1.,.768,.647),vec3(.98,.676,.535),age*.43);
 vec2 blush=(pos-vec2(.137,1.043))/vec2(.053,.025);
 skin=mix(skin,vec3(1.,.285,.235),.56*exp(-dot(blush,blush)));
 vec2 q=pos-vec2(eye.z,1.107-age*.008);
 float lid=eye.y<.001?1.:blink;
 float ht=max(.009,eye.y);
 vec2 r=vec2(eye.x,ht);
 vec2 v=q/r;
 vec3 opened=mix(skin,vec3(1.,.96,.9),oval(q,r));
 vec2 pupil=vec2(v.x/.81,(v.y-.045)/1.03);
 vec3 tone=mix(iris*1.72+vec3(.16,.092,.045),iris*.38,smoothstep(-.91,.51,v.y));
 tone=mix(tone,coffee,.86*oval(v-vec2(-.04,.12),vec2(.47,.64)));
 tone=mix(tone,coffee,.67*smoothstep(.87,1.,length(pupil)));
 opened=mix(opened,tone,ink(length(pupil)-1.));
 float lash=ink(abs(length(v)-1.)-.096)*smoothstep(-.17,.56,v.y);
 opened=mix(opened,coffee,lash);
 vec2 glint=vec2(v.x*sign(cheek.x),v.y);
 opened=mix(opened,vec3(1.),oval(glint-vec2(-.29,.43),vec2(.16)));
 opened=mix(opened,vec3(1.,.89,.75),oval(glint-vec2(.34,-.46),vec2(.08))*.84);
 vec3 closed=mix(skin,coffee,arc(q-vec2(0.,-.003),eye.x*.85,-.019,.007));
 vec3 c=mix(opened,closed,lid);
 vec2 brow=q-vec2(0.,max(.058,ht+.033)+eye.w*q.x/.05);
 c=mix(c,mix(coffee,vec3(.31,.20,.15),age),arc(brow,.044,-.012,.0045+.004*age));
 vec2 fold=q-vec2(eye.x+.01,-.017);
 float creases=arc(fold-vec2(.009,-.32*fold.x),.013,0.,.0022)+arc(fold-vec2(.009,-.012-.57*fold.x),.011,0.,.0019);
 c=mix(c,vec3(.46,.178,.11),age*clamp(creases,0.,1.)*.65);
 vec2 spots=pos-vec2(.12,1.043);
 c=mix(c,vec3(.48,.16,.086),mood.z*.78*(oval(spots,vec2(.0037))+oval(spots-vec2(.016,.006),vec2(.0035))+oval(spots-vec2(.012,-.01),vec2(.003))));
 vec2 lip=pos-vec2(0.,1.007);
 vec3 cocoa=vec3(.22,.058,.043);
 if(mood.x<.5)c=mix(c,cocoa,arc(lip-vec2(.016,0.),.016,.009,.0034));
 else if(mood.x<1.5)c=mix(c,cocoa,arc(lip,.031,.013,.0035));
 else if(mood.x<2.5){
   vec2 m=lip-vec2(0.,.004);
   c=mix(c,mix(vec3(.88,.188,.17),cocoa,smoothstep(-.005,.004,m.y)),oval(m,vec2(.032,.022))*ink(m.y-.011-.18*m.x));
 }else c=mix(c,cocoa,oval(lip-vec2(0.,.005),vec2(.011,.01)));
 c=mix(c,vec3(.95,.385,.247),oval(pos-vec2(0.,1.045),vec2(.009+.008*age,.006+.006*age))*.68);
 diffuseColor.rgb=mix(diffuseColor.rgb,c,smoothstep(.061,.129,cheek.z));
 `);
 };
}
const colorOf=hex=>new Color('#'+hex);
