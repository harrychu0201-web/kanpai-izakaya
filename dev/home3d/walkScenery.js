import {shore,field} from './days.js';
// 每個小景合併成單一網格。轉動、呼吸、風動的部分分開。
import * as T from 'three';
import {snowy} from './winter.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {villages,clearings} from './highlands.js';
import {summit} from './summit.js';
const wood='#915838',dark='#523a31',cream='#fff0c9',red='#c65838',leaf='#628551',blue='#427477',gold='#f2b94d';
const pi=Math.PI;
export function shape(draw,lit=false){
  const parts=[];
  function place(g,c,x,y,z,w,h,d,a=0,b=0,k=0){
    const p=g.index?g.toNonIndexed():g;
    p.scale(w,h,d).rotateX(a).rotateY(b).rotateZ(k).translate(x,y,z);
    const rgb=new T.Color(c),cols=new Float32Array(p.attributes.position.count*3);
    for(let j=0;j<cols.length;j+=3)rgb.toArray(cols,j);
    p.setAttribute('color',new T.BufferAttribute(cols,3));p.deleteAttribute('uv');parts.push(p);
  }
  const B=(...q)=>place(new T.BoxGeometry(),...q);
  const E=(...q)=>place(new T.SphereGeometry(1,9,6),...q);
  const C=(...q)=>place(new T.CylinderGeometry(1,1,1,12),...q);
  function rod(c,u,v,r){
    const start=new T.Vector3(...u),end=new T.Vector3(...v),p=start.clone().lerp(end,.5),s=end.sub(start);
    const g=new T.CylinderGeometry(r,r,s.length(),6);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),s.normalize()));
    place(g,c,p.x,p.y,p.z,1,1,1);
  }
  draw(B,E,C,rod);
  const M=lit?T.MeshBasicMaterial:T.MeshLambertMaterial;
  const mesh=new T.Mesh(mergeGeometries(parts),lit?new M({vertexColors:true}):snowy(new M({vertexColors:true}),'roof'));
  mesh.userData.walkDetail=true;mesh.receiveShadow=mesh.castShadow=!lit;
  return mesh;
}
export function sceneryWalk({parent,H,solidC,seats,glowS}){
  const groups=[],ticks=[],sites=[];
  const season=Math.floor(((new Date().getMonth()+10)%12)/3);
  const flowers=['#ffbed0','#faf2bc','#ffa44b','#dbedff'][season];
  const place=(g,obj,x=0,y=0,z=0)=>{g.add(obj);obj.position.set(x,y,z);return obj};
  function area([x,z]){
    const g=place(parent,new T.Group(),x,H(x,z),z);groups.push(g);return g;
  }
  function block(g,x,z,r){solidC.push([g.position.x+x,g.position.z+z,r])}
  function sit(g,x,y,z,k='sit'){
    const p=g.position;
    const s={x:p.x+x,y:p.y+y,z:p.z+z,k,hd:0,ax:p.x+x,az:p.z+z+1.05};
    seats.push(s);return s;
  }
  function garden(g,x,z,n=16){
    place(g,shape((B,E,C,R)=>{
      for(let i=0;i<n;i++){
        const u=Math.sin(i*2.4)*Math.sqrt(i)*.28,v=Math.cos(i*2.4)*Math.sqrt(i)*.19,h=.2+.12*Math.sin(i*8)**2;
        E(i%2?leaf:'#95ac54',u,.09,v,.075,h,.06,0,0,Math.cos(i)*.45);
        if(i%3)E(i%2?flowers:cream,u,h+.1,v,.095,.067,.086);
      }
    }),x,0,z);
  }
  function sign(g,x,z){
    place(g,shape((B,E,C,R)=>{
      C(wood,0,.68,0,.059,1.46,.059);
      B(blue,0,1.21,0,.85,.52,.11);
      B(dark,0,1.51,0,1,.09,.25);
      for(let i=0;i<4;i++)B(gold,0,1.2,0,.032,i%2?.23:.36,.132,0,0,i*pi/4);
    }),x,0,z);block(g,x,z,.13);
  }
  for(const [i,p] of [...villages,...clearings].entries()){
    // 將圍欄與田埂退到道路旁，中央留給步行。
    const [dx,dz]=[[.5,4],[-.5,0],[3.4,4.6],[0,0],[0,0],[-.5,-2.5],[-.5,-1.5],[0,0],[1,-.5],[-1.5,2]][i];
    const g=area([p[0]+dx,p[1]+dz]);
    const site={g,x:g.position.x,z:g.position.z+(i===8?1.45:0),radius:i===2?5.9:4.2};sites.push(site);
    sign(g,-2.3,1.9);garden(g,-2.58,1.63);garden(g,3.6,-2.8);
    if(i===0){
      // 白柵有兩道橫木。羊低頭時，口鼻探出羊毛的下緣。
      place(g,shape((B,E,C)=>{
        for(let j=-3;j<=3;j++)B(cream,j, .61,-3,.13,1.27,.13);
        for(const h of [.43,.89])B(cream,0,h,-3,6.4,.12,.1);
        for(const d of [-1,1]){
          C('#d9a74e',d*3.12,.43,-2,.46,.77,.46,pi/2);
          for(const v of [1.78,2.22])C(wood,d*3.12,.43,-v,.47,.046,.47,pi/2);
        }
      }));
      for(let j=-6;j<=6;j++)block(g,j/2,-3,.11);
      for(const side of [-1,1]){
        const lamb=place(g,shape((B,E,C)=>{
          for(const d of [-1,1])for(const e of [-1,1])C(dark,d*.21,.23,e*.33,.064,.43,.064);
          E(cream,0,.61,0,.42,.43,.65);
          for(let j=0;j<7;j++)E('#fff7da',Math.sin(j*2)*.23,.79,Math.cos(j*2)*.36,.22,.22,.25);
          E(dark,0,.69,.57,.23,.26,.25);
          for(const d of [-1,1]){
            E(wood,d*.25,.79,.57,.16,.065,.08,0,0,-.25*d);
            E(cream,d*.1,.73,.794,.029,.035,.024);
          }
          E(cream,0,.91,.59,.25,.13,.23);
        }),side*1.52,0,-1.6);
        ticks.push([g,t=>{lamb.position.z=-1.6+(site.fed>t?1.82:.32*Math.sin(t*.6+side));lamb.rotation.x=.12+.16*Math.sin(t*(site.fed>t?5:1.4)+side);lamb.rotation.y=-side*.43}]);
      }
    }else if(i===1){
      const fruit=[];
      place(g,shape((B,E,C,R)=>{
        C(wood,2.6,1.4,-1,.20,2.9,.20);
        for(let j=0;j<6;j++){
          const a=j*2.4,x=2.6+Math.cos(a)*1.06,z=-1+Math.sin(a)*1.06;
          R(wood,[2.6,1.45,-1],[x,2.67,z],.096);
          E(j%2?leaf:'#8eac54',x,2.83+(j%3)*.31,z,1.12,1.13,1.04);
          fruit.push([x,1.78+(j%3)*.24,z+.58],[x+.37,2.56+(j%3)*.25,z+.99]);
        }
        for(let j=0;j<7;j++){
          const x=-2.3+Math.cos(j*4)*.69,z=-1+Math.sin(j*4)*.67;
          C(cream,x,.16,z,.064,.31,.064);E(j%2?red:gold,x,.31,z,.19,.129,.19);
        }
      }));block(g,2.6,-1,.25);
      const apples=place(g,shape((B,E)=>fruit.forEach(p=>E('#ee613b',...p,.18,.18,.18))));
      ticks.push([g,t=>{const f=Math.max(0,(site.shake||0)-t);apples.position.y=f? -1.76*Math.min(1,(5-f)**2*1.7):0;apples.position.x=f>4?Math.sin(f*26)*.14:0}]);
    }else if(i===2){
      place(g,shape((B,E,C,R)=>{
        B('#78afa4',0,.04,-2.63,6,.09,2.55);
        for(const z of [-3.96,-1.29])B(wood,0,.12,z,6.2,.21,.13);
        for(let n=0;n<12;n++)for(let j=0;j<4;j++){
          const x=n*.38-2.73,z=-3.6+j*.64;
          for(const d of [-1,1])B('#82a34a',x,.32,z,.041,.53,.052,0,0,d*.23);
        }
        for(const d of [-1,1])B(dark,2.28,.71,-2.4+d*.43,.18,1.43,.18);
      }));
      const rice=place(g,shape((B,E)=>{
        for(let n=0;n<12;n++)for(let j=0;j<4;j++)E(gold,n*.38-2.7,.67,-3.6+j*.64,.07,.19,.075,0,0,-.48);
      }));site.rice=rice;
      const wheel=place(g,shape((B,E,C,R)=>{
        for(let k=0;k<18;k++){
          const a=k*pi/9,x=Math.cos(a),y=Math.sin(a);
          B(wood,x,y,0,.2,.37,.75,0,0,a);
          for(const d of [-1,1])R(dark,[0,0,d*.31],[x,y,d*.31],.039);
        }
        C(wood,0,0,0,.17,1.27,.17,pi/2);
      }),2.28,1.27,-2.4);
      ticks.push([g,t=>{wheel.rotation.z=t*.36;rice.visible=!(site.cut>t)}]);block(g,2.28,-2.4,1);
    }else if(i===3){
      const bottle=place(g,shape((B,E,C,R)=>{
        C('#56ac99',0,.28,0,.16,.48,.16);C('#b4ece0',0,.59,0,.084,.18,.084);C(wood,0,.71,0,.082,.10,.082);
        C(cream,0,.29,0,.167,.23,.167);
        B(red,0,.29,0,.116,.116,.35,0,0,.78);
      }),1.27,.03,1.42);
      bottle.rotation.z=-.37;
      garden(g,1.82,1.36,9);
    }else if(i===4){
      const lights=place(g,shape((B,E)=>{for(let j=0;j<46;j++)E('#ffe794',Math.sin(j*71)*5,.65+1.7*Math.sin(j*15)**2,Math.cos(j*33)*4,.043,.043,.043)},true));
      ticks.push([g,(t,h)=>{lights.visible=h>=18||h<6;lights.rotation.y=t*.085;lights.position.y=.32*Math.cos(t*1.44);lights.material.color.setScalar(.77+.23*Math.sin(t*3))}]);
      for(const d of [-1,1])garden(g,d*2,-1,32);
    }else if(i===5){
      place(g,shape((B,E,C,R)=>{
        B('#85ccbf',0,.105,-1,4,.18,1.24);
        for(const d of [-1,1]){
          for(const v of [-1,1])C(wood,d*2,1.35,-1+v*.93,.12,2.7,.12);
          B(wood,d*2,.25,-1,.18,.48,2.14);
          B(blue,0,2.85,-1+d*.75,5,.18,1.69,d*.43);
        }
        B(wood,0,.49,-1.84,4.3,.14,.61);
        B(dark,0,.18,-.33,4.3,.29,.11);
        B(wood,0,3.24,-1,5.2,.19,.20);
        for(let j=-5;j<=5;j++)for(const d of [-1,1])B('#688e83',j*.42,2.95,-1+d*.75,.048,.074,1.68,d*.43);
        for(const d of [-1,1]){
          C(red,d*1.69,2.16,-.12,.157,.41,.157);
          for(const y of [1.95,2.37])C(dark,d*1.69,y,-.12,.17,.054,.17);
          for(let j=0;j<4;j++)C(cream,d*1.69,2.02+.09*j,-.12,.162,.014,.162);
        }
        for(let j=-8;j<=8;j++)B('#b27a58',j*.23,.22,-.27,.204,.31,.08);
      }));
      for(let n=0;n<6;n++){
        const puff=place(g,shape((B,E)=>E(cream,0,0,0,.17,.19,.18),true));
        puff.material.transparent=true;puff.material.depthWrite=false;
        ticks.push([g,t=>{const f=(t*.43+n/6)%1;puff.position.set(1.39*Math.sin(n*8)+.16*Math.sin(f*5),.24+f*1.18,-.88);puff.material.opacity=.29*Math.sin(pi*f);puff.scale.setScalar(.4+f)}]);
      }
      site.seat=sit(g,0,.57,-1.84);site.seat.az=g.position.z+.3;
      for(const d of [-1,1]){block(g,d*2,-1,.85);glowS(g.position.x+d*1.8,g.position.y+2.2,g.position.z-1,2)}
      for(let j=-3;j<=3;j++)block(g,j*.49,-1.84,.27);
    }else if(i===6){
      place(g,shape((B,E,C,R)=>{
        for(let j=0;j<12;j++)E('#806f63',Math.sin(j*pi/6)*.91,.13,-1.6+Math.cos(j*pi/6)*.91,.26,.23,.26);
        for(const d of [-1,1])C(wood,0,.29,-1.6,.13,1.47,.13,pi/2,d*.91);
        for(const d of [-1,1])B('#c17849',3.68+d*.55,.98,-2.7,2.23,.11,3.15,0,0,-d*1.07);
        C(wood,3.68,.96,-1.13,.066,2,.066);
      }));
      const fire=place(g,shape((B,E)=>{for(let j=0;j<6;j++)E(j%2?'#ff9b38':'#ffe077',Math.cos(j)*.23,.42,Math.sin(j)*.23,.21,.51,.24,0,0,Math.sin(j)*.34)},true),0,.27,-1.6);
      site.fire=fire;block(g,3.68,-2.7,1.23);block(g,0,-1.6,.87);
      ticks.push([g,t=>{fire.scale.y=.88+.14*Math.sin(t*8)+.1*Math.sin(t*13);fire.rotation.y=t*.49}]);
    }else if(i===7){
      place(g,shape((B,E,C)=>{
        C(wood,1.74,1,-1,.088,2,.088);
        B(wood,1.74,1.77,-1,1.11,.09,.8);
        B('#daac70',1.74,2.09,-1,.7,.63,.59);
        C(dark,1.74,2.1,-.695,.125,.033,.125,pi/2);
        for(const d of [-1,1])B(red,1.74+d*.23,2.51,-1,.62,.09,.85,0,0,-d*.61);
      }));block(g,1.74,-1,.16);
    }else if(i===8){
      place(g,shape((B,E,C,R)=>{
        for(const d of [-1,1]){
          C(wood,0,1,-1+d*1.41,.099,2,.099);
          for(const v of [-1,1])R(cream,[v*.42,.99,-1+d*.95],[0,1.63,-1+d*1.41],.031);
        }
        for(let j=-8;j<=8;j++)B(j%3?blue:cream,0,.57+.006*j*j,-1+j*.12,.9,.09,.139,-j*.096);
      }));
      for(const d of [-1,1])block(g,0,-1+d*1.41,.14)
      site.seat=sit(g,0,.62,.01,'lie');site.seat.ax+=1;site.seat.az=g.position.z;
    }else{
      place(g,shape((B,E,C,R)=>{
        // 木台：底樑、一片片留縫的木板、有柱帽的欄杆
        for(const z of [-1.9,0,1.9])B(dark,0,-.05,z,6.4,.13,.2);
        for(let j=-9;j<=9;j++)B(['#a87a50','#b58960','#9d7049','#ae8058'][(j*7+63)%4],j*.34,.03+.006*(j*j%3),0,.315,.075,4.6+.07*((j*5+45)%3));
        for(const d of [-1,1]){
          for(let j=-2;j<=2;j++){C('#8a6040',3*d,.55,j,.08,1.13,.08);E('#b58960',3*d,1.17,j,.105,.075,.105)}
          B('#a87a50',d*3,1.03,0,.12,.1,4.3);B('#b58960',d*3,.6,0,.08,.08,4.1);
        }
        for(let j=0;j<3;j++)R(dark,[1.95,1.33,0],[1.95+.48*Math.cos(j*2.094),0,.48*Math.sin(j*2.094)],.055);
        C(blue,1.95,1.57,0,.185,1.28,.185,1.06);
        C(gold,1.95,1.84,.49,.202,.12,.202,1.06);
      }));
      block(g,1.95,0,.42);
      for(const d of [-1,1])for(let j=-3;j<=3;j++)block(g,d*3,j*.63,.095);
    }
    if([1,2,3,7].includes(i)){
      const bird=i===3||i===7;
      const body=place(g,shape((B,E,C)=>{
        E(bird?cream:dark,0,0,0,.15,.13,.26);
        E(bird?blue:dark,0,.14,.15,.125,.126,.12);
        E(gold,0,.134,.29,.065,.048,.099);
      }));
      site.animal=body;
      const wings=[-1,1].map(d=>place(body,shape((B,E)=>E(bird?cream:gold,d*.31,0,0,.33,.048,.16))));
      if(!bird)body.scale.setScalar(.46);
      ticks.push([g,t=>{
        const a=t*.61+i;
        body.position.set(Math.sin(a)*2,1.45+.44*Math.sin(a*3)+(bird?1.27:0),Math.cos(a)*1.49);
        body.rotation.y=pi/2+a;
        wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*(bird?6:15))*.65);
      }]);
    }
  }
  let hut=null;
  {const top=summit({parent,H,solidC,glowS,seats});groups.push(top.g);ticks.push([null,(t,h)=>top.tick(t,h)]);hut=top}
  // 南岸的小艇，兩舷逐段收尖，船槳獨立擺動。
  const skiff=place(parent,new T.Group(),165,-.5,46);
  place(skiff,shape((B,E,C,R)=>{
    for(let k=-7;k<=7;k++){
      const q=k/7,w=.89-.64*q*q;
      B(wood,0,.13,q*1.84,w*2,.14,.29);
      for(const d of [-1,1]){
        B(blue,d*w,.29+.18*q*q,q*1.84,.12,.52,.34,0,-d*q*.57);
        B(cream,d*w,.56+.18*q*q,q*1.84,.137,.067,.35,0,-d*q*.57);
      }
    }
    for(const z of [-1,0,1])B('#c98951',0,.46,z,z===0?1.8:1.34,.13,.42);
    C(gold,0,.72,1.49,.113,.26,.113);
  }));
  const oars=[-1,1].map(d=>place(skiff,shape((B,E,C,R)=>{
    R(wood,[-.56*d,.17,0],[1.08*d,-.46,0],.044);
    E(wood,d*1.08,-.46,0,.37,.052,.14,0,0,-d*.36);
  }),d*.9,.55,0));
  const frame=place(parent,new T.Group());frame.visible=false;
  place(frame,shape((B,E,C)=>{
    for(const d of [-1,1])B(wood,d*.58,.68,0,.087,1.39,.1);
    B(dark,0,1.33,0,1.63,1.14,.13);
    B(cream,0,1.33,0,1.54,1.06,.15);
    B(blue,0,1.94,0,1.82,.09,.48);
  }));
  const picture=place(frame,new T.Mesh(new T.PlaneGeometry(1.41,.94),new T.MeshBasicMaterial()),0,1.33,.081);
  function display(src,x,z,rot){
    frame.visible=false;frame.position.set(x,H(x,z),z);frame.rotation.y=rot;
    const version=frame.userData.version=(frame.userData.version||0)+1;
    picture.material.map?.dispose();picture.material.map=null;
    if(!src?.startsWith('data:image/jpeg;base64,'))return;
    new T.TextureLoader().load(src,map=>{
      if(version!==frame.userData.version){map.dispose();return}
      map.colorSpace=T.SRGBColorSpace;picture.material.map=map;picture.material.needsUpdate=true;frame.visible=true;
    });
  }
  // 海灣與稻田各一座木亭。後柱靠外，留出並肩折返的通道。
  for(const stop of [field,shore]){
    const g=area([stop.x,stop.z]),sea=stop===shore;
    place(g,shape((B,E,C,R)=>{
      for(const side of [-1,1]){
        const x=side*1.34;
        C(dark,x,1.2,-.64,.089,2.5,.089);
        C('#827569',x,.12,-.64,.16,.29,.16);
        R(wood,[x,1.68,-.64],[x,2.26,.46],.068);
        B(wood,x,2.29,0,.16,.16,2.44);
        B(sea?'#346168':'#9b4c32',side*.85,2.68,0,1.88,.14,2.72,0,0,-side*.37);
        for(let j=-4;j<=4;j++)R(sea?'#477b7b':'#c67349',[0,3.09,j*.31],[side*1.73,2.42,j*.31],.045);
        B(dark,side*1.7,2.32,0,.11,.13,2.8);
        if(sea){
          const u=side*.565;
          C(wood,u,.225,0,.18,.46,.18);C(dark,u,.44,0,.36,.1,.36);
          E(side<0?'#c15839':'#427e77',u,.515,0,.36,.08,.36);
        }
      }
      B(dark,0,3.075,0,.18,.15,2.9);
      for(const z of [-1.28,1.28]){
        B(wood,0,2.32,z,3.45,.14,.14);
        for(const side of [-1,1])R(wood,[0,3,z],[side*1.65,2.36,z],.078);
      }
      B(wood,0,.78,-.73,2.68,.1,.12);
      for(let j=-5;j<=5;j++)B(wood,j*.23,.4,-.73,.061,.8,.06);
      for(const x of [-1.28,1.28]){
        C(dark,x,2.09,.78,.018,.37,.018);
        for(const y of [1.65,2.03])C(dark,x,y,.78,.102,.064,.102);
      }
    }));
    place(g,shape((B,E)=>{for(const x of [-1.28,1.28])E('#ffcd74',x,1.84,.78,.165,.19,.165)},true));
    for(let i=-4;i<=4;i++)block(g,i*.33,-.71,.165);
    if(sea)for(const side of [-1,1])block(g,.565*side,0,.29);
  }
  const wing=place(parent,shape((B,E,C,R)=>{
    for(let j=-9;j<=9;j++){
      const a=j*.121,x=3.6*Math.sin(a),y=1.82+2.36*Math.cos(a);
      E(Math.abs(j)%5===0?cream:Math.abs(j)>6?blue:red,x,y,0,.292,.189,.99,0,0,-a*.6);
      if(j%3===0)for(const d of [-1,1])R(dark,[Math.sign(j)*.34,1.18,d*.09],[x,y,d*.66],.012);
    }
  }));wing.visible=false;
  return {skiff,oars,display,sites,wing,tick(t,h,x,z){
    // 大的東西遠一點就先出現，不會走到 100 格突然冒出來
    for(const g of groups){
      const d=(x-g.position.x)**2+(z-g.position.z)**2;
      if(!g.userData.far2){const q=new T.Box3().setFromObject(g).getSize(new T.Vector3());g.userData.far2=T.MathUtils.clamp(q.y*40,100,190)**2}
      g.visible=d<g.userData.far2*(g.visible?1.05:1);
    }
    hut.far.visible=!hut.g.visible;
    for(const [g,f] of ticks)if(!g||g.visible)f(t,h);
  }};
}
