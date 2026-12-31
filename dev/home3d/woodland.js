import * as T from 'three';
import {shape} from './walkScenery.js';

export const guide=[
  [0,'白尾兔','柵欄外有兩排小腳印。','白尾兔把耳朵轉向你，咬了一口蒲公英。','草地',0],
  [1,'赤狐','果樹邊的蘑菇下，露出一截白尾巴。','狐狸把一顆紅果子推過來，又悄悄縮回去。','落果',2],
  [2,'刺蝟','水車旁的葉子自己在動。','小刺蝟伸出鼻尖，葉子從背上溜了下來。','稻香',2],
  [3,'綠蠵龜','跟著淺色貝殼走，留一點距離。','小海龜慢慢撥開沙，朝海的方向爬去。','潮聲',1],
  [7,'領角鴞','鳥屋旁有根斷木，抬頭看看。','牠慢慢轉過頭，一雙金色的眼睛和你對上了。','樹影',1],
  [8,'梅花鹿','吊床附近有一圈白色小花。','小鹿低頭喝水，背上的白斑像葉隙漏下來的陽光。','山風',0]
];
const ink='#38252a',cream='#fff0cc',tan='#b9703f',rust='#cf602c',moss='#608746',gold='#ffbf4f';
function animal(i){
  const fur=[cream,rust,'#794937','#569b74','#835539',tan][i],bird=i===4,slow=i===3,stag=i===5;
  const root=new T.Group(),y=stag?.88:slow?.23:bird?.39:.34;
  const body=shape((B,E,C,R)=>{
    if(slow){
      E('#286358',0,.22,0,.473,.263,.57);
      E('#9db95c',0,.391,0,.369,.14,.47);
      for(let j=0;j<6;j++)E('#437c56',.232*Math.sin(j*1.047),.432,.311*Math.cos(j*1.047),.13,.071,.136);
      for(const d of [-1,1])for(const k of [-1,1])E(fur,d*.47,.114,k*.27,.296,.076,.14,0,d*.41,0);
    }else if(bird){
      E(fur,0,y,0,.36,.427,.293);
      E('#e0aa6c',0,y,.135,.266,.342,.211);
      for(const d of [-1,1]){
        E('#563744',d*.31,y,0,.11,.345,.217,0,0,d*.21);
        E(gold,d*.13,.082,.17,.093,.05,.137);
      }
    }else{
      E(fur,0,y,0,stag?.435:.335,stag?.484:.31,stag?.769:.505);
      for(const d of [-1,1])for(const k of [-1,1]){
        const x=d*(stag?.246:.194),z=k*(stag?.434:.293);
        C(fur,x,y*.51,z,.069,y,.069);
        E(stag?ink:cream,x,.071,z+.027,.094,.068,.133);
      }
      if(i===0)E('#fffdf2',0,.41,-.479,.144,.15,.163);
      if(i===1){
        E(rust,.187,.454,-.59,.22,.23,.448,.49,-.3);
        E(cream,.307,.67,-.897,.157,.163,.23,.56,-.34);
        E(cream,0,.369,.34,.206,.259,.18);
      }
      if(i===2)for(let j=0;j<29;j++){
        const a=j*2.4,b=.9*Math.sqrt(j/29);
        E(j%2?'#bd8b5c':'#895843',.316*Math.cos(a)*b,.335+.269*Math.sqrt(1-b*b),.453*Math.sin(a)*b,.064,.135,.076,-.4,0,-.51*Math.cos(a));
      }
      if(stag){
        E(tan,0,1.207,.53,.231,.52,.241,.32);
        E(cream,0,1.011,-.69,.178,.144,.175);
        for(const d of [-1,1])for(let j=0;j<8;j++)E(cream,d*(.358-.082*Math.abs(j-4)/4),1.14+.048*Math.sin(j*4),-.436+j*.114,.064,.051,.064);
      }
    }
  });
  const head=shape((B,E,C,R)=>{
    const r=slow?.188:bird?.394:.282;
    E(i===2?'#d89e72':fur,0,0,0,r,r*.955,r*.91);
    if(!slow&&!bird){
      E(cream,0,-.079,.209,.178,.126,stag?.239:.151);
      E(ink,0,-.041,stag?.423:.346,.055,.042,.044);
    }
    for(const d of [-1,1]){
      if(!slow){
        const h=i===0?.366:i===2?.083:bird?.143:.166;
        E(fur,d*(bird?.276:.207),r*.73+h*.51,0,.101,h,.084,0,0,-d*(i===0?.19:.61));
        if(!bird)E('#f09687',d*.213,r*.73+h*.51,.054,.062,.76*h,.037,0,0,-d*(i===0?.19:.61));
      }
      if(bird){
        E(cream,d*.161,.018,.268,.184,.199,.111);
        E(gold,d*.161,.018,.363,.115,.12,.038);
      }
      const v=bird?.393:r*.775;
      E(ink,d*r*.48,.024,v,bird?.079:.044,bird?.091:.053,.038);
      E('#fffdf0',d*r*.48+.012,.042,v+.031,.014,.015,.01);
      if(stag){
        R('#885433',[.135*d,.19,0],[.23*d,.591,-.041],.041);
        R('#885433',[.183*d,.378,0],[.349*d,.531,.035],.034);
      }
    }
    if(bird)E('#e68a2f',0,-.059,.36,.052,.094,.072);
  });
  head.position.set(0,[.614,.61,.32,.26,.851,1.642][i],[.318,.416,.439,.552,.083,.739][i]);
  root.add(body,head);return {root,head};
}
// 選在原景點外側的平地，從路邊到觀察點保留一條能走的直線。
export function locate(p,H,blocked,i){
  let best=null;
  for(let k=0;k<32;k++){
    const a=k*Math.PI/16,dx=Math.sin(a),dz=Math.cos(a);
    for(const r of [6.8,5.8,5.1]){
      const x=p.x+r*dx,z=p.z+r*dz,y=H(x,z);
      if(!Number.isFinite(y)||y<-.05||blocked(x,z,1.17))continue;
      let clear=true;
      for(let d=0;d<r+1;d+=.46){
        const u=p.x+d*dx,v=p.z+d*dz;
        if(blocked(u,v,.45)||Math.abs(H(u,v)-y)>.53){clear=false;break}
      }
      if(!clear)continue;
      const score=r+1.65*dx*(i%2?-1:1)+.82*dz;
      if(!best||score>best.score)best={x,z,y,score,dx,dz};
    }
  }
  return best;
}
export function woodland({world,H,blocked,me}){
  const spots=guide.map(([site],i)=>{
    const p=world.sites[site],loc=locate(p,H,blocked,i);
    if(!loc)return null;
    const {x,z,y,dx,dz}=loc;
    const g=new T.Group();world.wing.parent.add(g);g.position.set(x,y,z);
    const habitat=shape((B,E,C,R)=>{
      for(let j=0;j<21;j++){
        const a=j*2.399,r=1.17+(j%4)*.213,u=Math.sin(a)*r,v=Math.cos(a)*r,b=H(x+u,z+v)-y;
        if(u*dx+v*dz<-.54)continue;
        if(i===3){
          E(j%2?'#ffb998':cream,u,b+.041,v,.148,.078,.098,0,a,0);continue;
        }
        E(j%2?moss:'#99b952',u,b+.146,v,.104,.251,.087,0,a,.39);
        if(i===1||i===2){
          C(cream,u,b+.145,v,.054,.282,.054);
          E(j%2?'#e37041':'#faad42',u,b+.295,v,.169,.123,.169);
          E(cream,u,b+.409,v,.037,.023,.036);
        }else{
          for(let k=0;k<4;k++)E(i===0?gold:i===4?'#d2b3fd':cream,u+.063*Math.cos(k*1.57),b+.434,v+.063*Math.sin(k*1.57),.076,.05,.075);
          E('#fcac55',u,b+.474,v,.052,.037,.052);
        }
      }
      if(i===4){
        C('#76432e',0,.69,0,.404,1.38,.404);C('#eca963',0,1.393,0,.398,.035,.398);
        R('#71442d',[0,.53,0],[.651,1.143,.16],.112);
        for(const d of [-1,1])E(moss,d*.225,1.394,0,.142,.078,.145);
      }
      for(let j=0;j<6;j++){
        const d=2+j*.49,u=-dx*d+.124*dz*(j%2?1:-1),v=-dz*d-.124*dx*(j%2?1:-1);
        E(i===3?cream:'#c09664',u,H(x+u,z+v)-y+.017,v,.087,.024,.118,0,Math.atan2(dx,dz),0);
      }
    });
    const {root,head}=animal(i);
    g.add(habitat,root);g.visible=false;
    return {...loc,g,root,head,react:0};
  });
  function tick(t,free){
    let close=-1,range=3.55;
    spots.forEach((q,i)=>{
      if(!q)return;
      const d=Math.hypot(q.x-me.x,q.z-me.z);
      q.g.visible=d<47;if(!q.g.visible)return;
      const moving=d>4.4,hop=i===0&&moving?Math.max(0,Math.sin(t*3.2))*.273:0;
      const turn=q.react>t?Math.sin((q.react-t)*4):0;
      const stride=i===4?0:Math.sin(t*(i===3?.29:.69)+i)*.33;
      q.root.position.x=q.dz*stride;q.root.position.z=-q.dx*stride;
      q.root.position.y=i===4?1.418:hop+H(q.x+q.root.position.x,q.z+q.root.position.z)-q.y;
      q.root.scale.y=1+.024*Math.sin(t*2.33+i);
      q.root.rotation.y=Math.atan2(me.x-q.x,me.z-q.z)+Math.sin(t*.62+i)*.38;
      q.head.rotation.y=.23*Math.sin(t*1.1+i)+.26*turn;
      q.head.rotation.z=.14*turn;
      q.head.rotation.x=i===5?.22+.3*Math.sin(t*.91):.13*Math.cos(t*1.62)+.21*turn;
      if(d<range&&free){range=d;close=i}
    });
    return close;
  }
  return {spots,tick,dispose(){for(const q of spots)if(q){q.g.removeFromParent();q.g.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})}}};
}
