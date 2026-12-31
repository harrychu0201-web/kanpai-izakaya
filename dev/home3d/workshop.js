import * as T from 'three';
import {shape} from './walkScenery.js';
export const crafts=[
  ['羊毛織坊','小羊抱枕','捲羊毛','縫耳朵','耳朵有點歪。抱在懷裡，剛好靠著你的下巴。'],
  ['山雀木工房','木頭山雀','磨圓木塊','刻翅膀','輕輕一推，牠就像要從桌上飛起來了。'],
  ['稻穗花舖','向陽花束','束好花莖','插上花朵','把最高的那一枝，留給窗邊的陽光。'],
  ['潮汐燈屋','貝殼小燈','排好貝殼','點亮珍珠','貝殼間透出的光，像退潮時留在沙上的月亮。']
];
const milk='#ffeccc';
function kitten(){
  return shape((B,E,C,R)=>{
    const ginger='#d77739',brown='#482d28';
    E(ginger,0,.217,0,.226,.209,.33);
    E(ginger,0,.43,.16,.27,.24,.245);
    E(milk,0,.357,.342,.172,.099,.082);
    for(const d of [-1,1]){
      E(ginger,d*.165,.6,.156,.087,.155,.073,0,0,-d*.28);
      E('#ffb49b',d*.17,.627,.213,.051,.079,.026,0,0,-d*.28);
      E(brown,d*.108,.459,.391,.025,.043,.023);
      E(milk,d*.117,.082,.225,.083,.073,.114);
      R(brown,[d*.104,.365,.412],[d*.29,.4,.41],.008);
    }
    E(brown,0,.384,.423,.025,.015,.015);
    R(ginger,[0,.16,-.21],[.305,.34,-.32],.058);
    R(ginger,[.305,.34,-.32],[.32,.59,-.28],.053);
    E(milk,.32,.591,-.28,.056,.079,.057);
  });
}


export function workshop({renderer,root,hour,season,state,i,save,exit}){
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,3,-3,.1,70);
  const cream='#ffdda4',oak='#ac6134',dark='#512e2a',rust='#a54732',pine=['#bf6557','#396950','#c98b36','#417f92'][i];
  const night=hour<6||hour>=18;
  const fabric=['#aa5054','#397568','#b16a36','#416b98'][i];
  const cushion=['#d49079','#75a989','#e8b758','#83bcb9'][i];
  scene.background=new T.Color('#211c2c');
  cam.position.set(0,4.72,12);cam.lookAt(0,1.94,0);
  function add(o,x=0,y=0,z=0){scene.add(o);o.position.set(x,y,z);return o}
  add(new T.HemisphereLight('#ffeedd','#ad94ba',night?.66:1.13));
  add(new T.DirectionalLight('#ffe5c1',night?.51:.97),-4,6,3);
  const fire=add(new T.PointLight('#ff883e',9,5),2.47,1.1,.26);
  add(new T.PointLight('#ffb34e',6,4),-2.87,2.31,.38);
  const daylight=add(new T.PointLight(night?'#8db9ff':'#fff3c6',4,5),.36,3.13,-1.51);
  add(new T.PointLight('#ffbf72',4,3),.8,2.06,-.26);
  const decor=shape((B,E,C,R)=>{
    for(let j=-8;j<=8;j++)B(j%2?'#965132':'#a75e37',j*.54,-.106,.38,.53,.21,5.64);
    B(dark,0,-.23,.35,9.18,.27,5.7);
    for(const d of [-1,1]){
      B('#915432',d*3.21,2.33,-2.38,2.75,4.76,.25);
      B(dark,d*4.46,2.22,.28,.18,4.58,5.59);
      B(oak,d*4.4,4.54,.28,.26,.18,5.63);
      B(dark,d*1.84,2.51,-2.15,.18,3.4,.2);
      for(let j=0;j<6;j++)B(j%2?pine:fabric,d*(1.7+.125*j),2.47,-1.94,.15,3.09,.195,0,0,-d*.043);
      B(cream,d*2.07,2.17,-1.81,.78,.14,.1);
    }
    B(oak,0,.58,-2.38,9.12,1.24,.28);B(oak,0,4.28,-2.38,9.12,.81,.28);
    for(const y of [1.21,3.97])B(dark,0,y,-2.09,4.24,.15,.39);
    B(dark,0,2.63,-2.17,.09,2.79,.12);B(dark,0,2.79,-2.17,3.74,.08,.12);
    B(dark,0,4.44,-2.11,9.2,.25,.28);
    // 壁爐與磚砌煙道
    for(let j=0;j<10;j++)for(let k=0;k<3;k++)
      B((j+k)%2?'#904433':'#a9533e',2.95+(k-1)*.45,2.19+j*.242,-1.85,.44,.23,.55);
    B('#38202a',2.92,.91,-1.49,2.4,1.72,1.18);
    for(const d of [-1,1])for(let j=0;j<5;j++)B(j%2?'#a85643':'#bd6b4b',2.92+d*.97,.19+j*.34,-1.52,.49,.322,1.54);
    B(oak,2.92,1.81,-1.49,2.67,.26,1.72);
    B('#6c4033',2.92,.12,-1.25,2.6,.24,1.81);
    for(const d of [-1,1])C('#613429',2.93,.426,-.77,.139,1.26,.139,0,0,1.57+d*.31);
    // 書櫥與小燈
    B(dark,-3.26,1.64,-1.63,1.96,3.31,.73);
    for(let j=0;j<4;j++){
      B(oak,-3.26,.16+j*.79,-1.3,2.04,.12,.6);
      for(let k=0;k<9;k++){
        const h=.47+.17*Math.sin(2.4*k+j);
        B([pine,'#a54f37','#d59a4e','#507583',cream][(k+j)%5],-4.046+.193*k,.23+j*.79+h*.5,-1.18,.168,h,.34);
        B(cream,-4.046+.193*k,.35+j*.79,-1,.14,.032,.02);
      }
    }
    // 軟墊、地毯與木桌
    for(const [r,y,c] of [[2.47,.026,rust],[2.3,.046,cream],[2.19,.064,'#285656'],[1.95,.085,pine]])
      C(c,0,y,1.13,r,.028,r*.71);
    for(let j=0;j<24;j++)B('#fbc069',2.068*Math.sin(j*Math.PI/12),.09,1.13+1.47*Math.cos(j*Math.PI/12),.097,.017,.132,0,.785,0);
    B(pine,-1.35,.53,-.36,2.67,.68,1.41);
    B(pine,-1.35,1.13,-.94,2.65,1.38,.39,-.14);
    for(const d of [-1,1]){
      B(cushion,-1.35+d*.59,.87,-.28,1.11,.28,1.08);
      B(fabric,-1.35+d*1.27,.86,-.31,.29,.76,1.42);
      E(d>0?'#f4c774':fabric,-1.35+d*.8,1.29,-.51,.36,.39,.187,0,.21*d,d*.22);
      for(const v of [-1,1])B(dark,.13+d*.82,.43,1.36+v*.38,.114,.71,.124);
    }
    B(oak,.13,.79,1.36,2.16,.15,1.15);
    B(cream,-.25,.891,1.32,.78,.037,.51,0,-.18,0);
    B('#bd6544',-.24,.907,1.32,.027,.041,.51,0,-.18,0);
    C('#e38a43',.71,1.034,1.39,.155,.337,.155);
    C('#55302b',.71,1.207,1.39,.135,.012,.135);
    E('#e38a43',.881,1.05,1.39,.097,.088,.051);
    for(let j=0;j<5;j++){
      C('#b25a34',-3.41,.173+j*.314,.74,.048,.312,.048);
      E('#4b8955',-3.41+(j%2?.18:-.18),.316+j*.314,.74,.294,.125,.131,0,0,j%2?.41:-.41);
    }
    C('#da854c',-3.41,.337,.74,.349,.654,.349);
  });
  add(decor);
  // Weave, lamp, sill and each studio's materials share one mesh.
  add(shape((B,E,C,R)=>{
    for(let j=-6;j<=6;j++){
      const x=-1.47+j*.062,c=j%4===0?fabric:j%3===0?'#e9ad70':'#f5d6a1';
      B(c,x,1.027,-.11,.064,.044,.81);
      B(c,x,.773,.292,.064,.53,.04);
      R(c,[x,.53,.29],[x+.012*Math.sin(j),.421+.018*Math.cos(j*5),.309],.014);
    }
    for(const d of [-1,1]){
      const x=-1.35+d*.8;
      for(let j=0;j<8;j++)E(cream,x+.102*Math.cos(j*.785),1.29+.102*Math.sin(j*.785),-.328,.03,.046,.018,0,0,-j*.785);
      E('#be6238',x,1.29,-.312,.052,.052,.019);
    }
    for(let j=0;j<34;j++){
      const a=j*Math.PI/17;
      B(cream,1.84*Math.sin(a),.109,1.13+1.30*Math.cos(a),.048,.014,.126,0,a+.52,0);
    }
    for(let j=0;j<6;j++){
      const x=-1.82+.17*j;
      E('#f1b779',x,.55+.078*Math.sin(j*1.7),.321,.019,.019,.023);
    }
    for(let j=0;j<3;j++){
      B([fabric,'#4c7665',rust][j],.85,.147+.114*j,-.32,.66,.104,.56,0,j*.13,0);
      B(cream,.85,.148+.114*j,-.302,.62,.071,.56,0,j*.13,0);
    }
    C(dark,.84,.485,-.31,.26,.092,.26);
    C('#d79846',.84,1.217,-.31,.036,1.48,.036);
    for(let j=0;j<5;j++)C(j%2?'#ffca75':'#ffe09b',.84,1.89+j*.089,-.31,.459-.042*j,.091,.459-.042*j);
    B(oak,0,1.263,-1.94,3.98,.109,.72);
    for(let j=0;j<3;j++){
      const x=1.44-j*.39;
      C([fabric,cream,rust][j],x,1.442,-1.83,.137,.252,.137);
      for(let k=-2;k<=2;k++)E(k%2?'#63915f':'#95b565',x+.071*k,1.64+.06*Math.cos(k+j),-1.81,.061,.155,.077,0,0,-.44*k);
    }
    for(let j=0;j<5;j++){
      const x=-3.62+j*.211;
      if(i===0){
        E([fabric,cream,'#87ad9d',rust,'#eaac58'][j],x,3.69+.09*Math.sin(j),-1.14,.134,.144,.133);
        R(oak,[x,3.67,-1.17],[x+.14,4.02,-1.18],.015);
      }else if(i===1){
        E(oak,x,3.75+.08*Math.cos(j),-1.13,.14,.11,.116);
        E(cream,x+.054,3.83+.08*Math.cos(j),-1.1,.092,.081,.071);
      }else if(i===2){
        R('#869354',[x,3.62,-1.22],[x,3.99+.146*Math.cos(j),-1.22],.022);
        E(j%2?cream:'#ffc14e',x,3.99+.146*Math.cos(j),-1.18,.151,.121,.125);
      }else{
        R(oak,[x,4.45,-1.23],[x,3.87+.12*Math.cos(j),-1.23],.012);
        E(j%2?cream:'#79dce0',x,3.87+.12*Math.cos(j),-1.2,.09,.136,.099);
      }
    }
  }));
  const pool=add(shape((B,E,C)=>{
    for(const [x,z,w,h] of [[.13,1.36,1.29,.68],[1.88,1.63,.52,.36],[-1.35,.13,1.69,.48],[-3.41,.74,.54,.43],[.82,-.34,.62,.55]]){
      for(let k=0;k<4;k++)E('#211228',x,.114+k*.003,z,w*(1-.104*k),.002,h*(1-.1*k));
    }
  },true));
  pool.material.transparent=true;pool.material.opacity=.145;pool.material.depthWrite=false;
  const glow=new T.ShaderMaterial({
    uniforms:{power:{value:.39}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 st; uniform float power;void main(){float u=max(0.,1.-length(st));gl_FragColor=vec4(1.,.58,.21,u*u*power);}'
  });
  for(const [x,y,z,w,h] of [[.84,2.03,.19,2.32,2.15],[2.92,.92,-.5,3.1,2.65],[3.74,2.39,-1.16,1.04,1.04]]){
    add(new T.Mesh(new T.PlaneGeometry(w,h),glow),x,y,z);
  }
  add(shape((B,E,C,R)=>{
    for(let j=0;j<4;j++){
      B([pine,rust,cream,oak][j],-3.2,3.35+j*.097,-1.5,.74,.09,.49,0,j*.22,0);
      B('#efbf72',-3.2,3.35+j*.097,-1.243,.65,.05,.025,0,j*.22,0);
    }
    B(dark,2.84,2.33,-1.41,.76,.77,.113);
    B(cream,2.84,2.33,-1.33,.64,.64,.058);
    B(dark,2.84,2.44,-1.284,.034,.231,.031);
    B(dark,2.94,2.33,-1.28,.197,.032,.032);
    C(cream,3.74,2.121,-1.36,.107,.37,.107);
    E('#ffa951',3.74,2.395,-1.36,.068,.119,.068);
    for(let j=0;j<7;j++)B('#a35f43',2.02+j*.29,1.56,-.76,.28,.32,.17);
    for(let j=0;j<6;j++)B('#d7b783',-.493+.082*j,.921,1.31,.023,.012,.315,0,-.18,0);
  }));
  add(shape((B,E,C)=>{
    for(let j=0;j<28;j++){
      const sky=new T.Color(night?'#167696':'#ffd698').lerp(new T.Color(night?'#172751':'#6ebed5'),j/27);
      B(sky,0,1.02+j*.116,-3.42,4.06,.118,.1);
    }
    if(night)for(let j=0;j<20;j++)E('#fff4c4',1.6*Math.cos(j*12.9),3.07+.54*Math.sin(j*2.33),-3.23,.019,.019,.016);
    E(night?'#fff3cb':'#fff5bc',.96,3.16,-3.21,.233,.233,.12);
    for(let j=-6;j<=6;j++){
      const h=1.41+Math.cos(j*5)*.36;
      E(night?'#2a515e':['#f3a59f','#66885e','#bd6437','#d7e7f2'][season],j*.439,h,-3.14,.54,.92,.13);
    }
    for(let j=-3;j<=3;j++){
      const x=j*.49+.02,y=1.68+.14*Math.sin(j*2.37);
      B(night?'#2a3a54':'#aa7862',x,y-.27,-2.88,.42,.54,.12);
      B(night?'#25334c':'#7b5061',x,y,-2.87,.49,.08,.16);
      for(let k=0;k<4;k++)B(night?'#34405a':'#854e46',x,y+.053*k,-2.88,.49-.11*k,.056,.14);
      for(const side of [-1,1])B(night?'#ffd189':'#fae7ad',x+.092*side,y-.157,-2.796,.063,.093,.018);
      E(night?'#193544':'#769271',x+.18,1.29,-2.677,.31,.24,.08);
    }
    for(let j=-8;j<=8;j++)E(j%2?cream:'#ffb955',j*.48,3.84+.007*j*j,-1.83,.075,.084,.078);
  },true));
  const flames=add(shape((B,E)=>{for(let j=-3;j<=3;j++)E(j%2?'#ff8a28':'#ffdb67',j*.156,.34,-.04,.127,.37+.11*Math.cos(j*4),.131,0,0,.19*j)},true),2.92,.46,-.79);
  const cat=add(kitten(),1.9,.135,1.62);cat.rotation.y=-.59;cat.scale.setScalar(1.26);
  const steam=add(shape((B,E)=>{for(let j=0;j<4;j++)E(cream,.046*Math.sin(j*4),j*.094,0,.046,.077,.052)},true),.71,1.28,1.39);
  steam.material.transparent=true;steam.material.opacity=.39;
  const drizzle=add(new T.InstancedMesh(new T.BoxGeometry(.013,.151,.012),
    new T.MeshBasicMaterial({color:'#cee7ff',transparent:true,opacity:.67,depthWrite:false}),48));
  drizzle.frustumCulled=false;
  const streak=new T.Object3D();
  const pane=add(new T.Mesh(new T.PlaneGeometry(3.64,2.8),new T.MeshBasicMaterial({
    color:night?'#152549':'#486080',transparent:true,opacity:.53,depthWrite:false
  })),0,2.66,-2.61);
  pane.renderOrder=1;drizzle.renderOrder=2;
  const [name,item,start,finish,story]=crafts[i];
  const parts=[0,1].map(j=>add(shape((B,E,C,R)=>{
    if(i===0){
      if(!j)for(let k=-2;k<=2;k++)E(milk,k*.12,.24,0,.18,.22+.05*Math.cos(k),.2);
      else{
        E(dark,.26,.3,.18,.19,.19,.14);
        for(const d of [-1,1]){
          E(oak,.26+d*.18,.374,.18,.12,.062,.061);
          E(milk,.26+d*.072,.314,.31,.021,.025,.02);
        }
      }
    }else if(i===1){
      if(!j){E(oak,0,.19,0,.31,.21,.17);E(oak,.18,.36,0,.156,.156,.16)}
      else{
        E(cream,.38,.35,0,.1,.04,.033);E(dark,.229,.403,.132,.03,.03,.03);
        E(dark,-.29,.25,0,.239,.064,.056,0,0,-.38);E(cream,-.05,.2,.149,.195,.11,.043);
      }
    }else if(i===2){
      if(!j)C('#427681',0,.15,0,.154,.3,.151);
      for(let k=-2;k<=2;k++){
        const h=.69-.08*Math.abs(k);
        if(!j)R('#749853',[0,.18,0],[.143*k,h,0],.022);
        else E(k%2?'#ffa25e':milk,.143*k,h,.048,.114,.121,.095);
      }
    }else if(!j){
      for(let k=-3;k<=3;k++)E(k%2?cream:'#ffac86',k*.09,.101,0,.089,.083,.259,0,.21*k);
    }else E('#fff294',0,.296,0,.218,.218,.218);
  },i===3&&!!j),-.19,.929,1.31));
  state.handmade??=[];
  const done=()=>state.handmade.includes(i);
  parts.forEach(m=>m.visible=done());
  const hud=document.createElement('div');hud.className='cabinHud';
  hud.innerHTML='<style>.atHearth > :not(canvas):not(.cabinHud):not(:has(canvas)){visibility:hidden!important}.cabinHud{position:absolute;inset:0;z-index:90;display:flex;flex-direction:column;justify-content:space-between;align-items:center;pointer-events:auto;color:#ffe8bc;background:linear-gradient(#2919239c,transparent 19%,transparent 76%,#251923c9);font:16px/1.5 system-ui;text-align:center}.cabinHud p{max-width:92%;text-shadow:0 1px 4px #23161b;margin:12px}.cabinHud nav{margin-bottom:max(15px,env(safe-area-inset-bottom));display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.cabinHud button{padding:10px 13px;font:bold 14px system-ui;color:#59322a;background:#ffe4ae;border:0;border-radius:18px;cursor:pointer}@media(max-aspect-ratio:3/4){.cabinHud{justify-content:space-around;background:radial-gradient(ellipse at center,transparent 42%,#1d101b9e)}.cabinHud p{box-sizing:border-box;min-height:92px;margin:0 20px 64%;padding:12px 16px;border:1px solid #ffc88769;border-radius:16px;background:#392227c9;font-size:15px;line-height:1.6}.cabinHud nav{margin:0 0 5%}.cabinHud button{font-size:15px;padding:12px 14px}}.cabinHud{background:radial-gradient(ellipse at center,transparent 46%,#100d1a99);font-size:15px}.cabinHud p{padding:6px 18px;margin:9px;border-radius:17px;background:#241827cc;box-shadow:0 0 18px #26161e40}.cabinHud nav{padding:5px;background:#2d1b28df;border-radius:24px;margin-bottom:max(7px,env(safe-area-inset-bottom))}.cabinHud button{font-size:14px;padding:9px 16px;background:#583f3f;color:#ffe8c3}.cabinHud button:nth-child(3){background:#ffcf87;color:#482832}.cabinHud button:hover{filter:brightness(1.2)}@media(max-aspect-ratio:3/4){.cabinHud{justify-content:center;gap:72vw}.cabinHud p{margin:0;min-height:55px}.cabinHud button{padding:10px}}@media(max-height:400px){.cabinHud p{margin:3px}.cabinHud button{padding:6px 12px}}</style><p></p><nav><button>泡茶</button><button>看雨</button><button>手作</button><button>出門</button></nav>';
  root.classList.add('atHearth');root.append(hud);
  const say=text=>hud.querySelector('p').textContent=text;
  say(name+'　·　'+(done()?'上次做的'+item+'還在桌上。':'一起做個'+item+'吧。'));
  let rainy=false,cup=false,n=0;
  const [tea,rain,mail,leave]=hud.querySelectorAll('button');
  tea.onclick=()=>{cup=!cup;tea.textContent=cup?'喝一口':'泡茶';say(cup?'熱氣繞過杯口。先讓它涼一點。':'喝完了，杯子還暖著。')};
  rain.textContent='看雨';
  rain.onclick=()=>{rainy=!rainy;rain.textContent=rainy?'放晴':'看雨';say(rainy?'雨絲沿著窗玻璃滑下來。':'雲散了。')};
  mail.textContent=done()?'再做一次':start;
  mail.onclick=()=>{
    if(n===2)n=0;
    parts[0].visible=true;parts[1].visible=!!n;
    if(!n){say(name+'　·　'+finish+'就完成了。');mail.textContent=finish}
    else{
      if(!done()){state.handmade.push(i);save()}
      say(item+'　·　'+story);mail.textContent='再做一次';
    }
    n++;
  };
  leave.onclick=exit;
  return {render(now){
    const t=now*.001,ratio=root.clientWidth/Math.max(1,root.clientHeight),w=Math.max(ratio<.75?4.63:5.08,3.59*ratio);
    cam.left=-w;cam.right=w;cam.top=w/ratio;cam.bottom=-cam.top;cam.updateProjectionMatrix();
    flames.scale.y=.96+.17*Math.sin(t*7)+.093*Math.sin(t*14);
    daylight.intensity=rainy?1.1:night?2.3:5.4;
    glow.uniforms.power.value=.52+.038*Math.sin(t*5);
    fire.intensity=9*flames.scale.y;cat.scale.y=1.28+.046*Math.sin(t*3);
    steam.visible=cup;steam.position.y=1.33+.1*Math.sin(t*2.1);
    pane.visible=drizzle.visible=rainy;
    if(rainy){
      for(let k=0;k<drizzle.count;k++){
        const h=(t*(1.32+.31*(k%6))+k*.863)%2.48;
        streak.position.set(1.45*Math.sin(k*43)+.139*(1.24-h),3.91-h,-2.47);
        streak.scale.y=.51+(k%8)*.104;streak.rotation.z=-.139;
        streak.updateMatrix();drizzle.setMatrixAt(k,streak.matrix);
      }
      drizzle.instanceMatrix.needsUpdate=true;
    }
    renderer.render(scene,cam);
  },dispose(){drizzle.dispose();hud.remove();root.classList.remove('atHearth');scene.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})}};
}
