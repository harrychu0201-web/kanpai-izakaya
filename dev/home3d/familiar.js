import {shape} from './walkScenery.js';
import {woodland,guide} from './woodland.js';
const letters=[
 ['我小時候很怕天黑。外婆就把一排玻璃瓶放在窗邊，等螢火蟲飛過時，整間屋子都是亮點。','今晚想一起走一段嗎？','想聽你再說說外婆','想安靜看一會','她把最後一盞燈留給了我。我也想留一盞給你。','好。我就坐在旁邊，等你想走再走。'],
 ['我第一張鳥照只拍到一截樹枝。後來我一直留著它，因為那是爸爸第一次陪我上山。','你比較想記下什麼？','拍下飛起來的瞬間','記住牠的叫聲','我幫你扶著樹枝，別讓它擋住鏡頭。','你聽，兩短一長。下次只要聽見它，我就會想到你。'],
 ['我剛搬來時，第一畦菜全種歪了。隔壁奶奶說，這樣小刺蝟走過去才有轉彎的地方。','這一畦，咱們留點位置給誰？','給路過的小動物','讓野花自己長','那我把籬笆下面的小洞留著。','等花開了，你挑第一朵，我挑第二朵。']
];
export function familiar({world,H,blocked,me,life,visitors,own,save,panel,btn,S,goTo,standUp,close,toast,land,newFriend,hour,home,local,schedule}){
  const wild=woodland({world,H,blocked,me});
  const book=life.woods??={notes:{},choices:{},mail:[],gifts:{},walks:[]};
  let near=-1,companion=-1,guest=null,goal=-1,arrived=false;
  const porch={x:home.face.x,z:home.face.z-home.inw*1.7};
  book.welcomed??=[];
  // 門側留下實物，重開時從手帳還原。不佔用原有相片架和進門點。
  const mementos=[];
  function decorate(){
    for(const i of book.welcomed){
      if(mementos[i])continue;
      const piece=shape((B,E,C,R)=>{
        const wood='#794931',ivory='#fff2cb';
        C(wood,0,.39,0,.066,.78,.066);
        B('#b57a48',0,.795,0,.55,.07,.41);
        if(i===0){
          C('#ffb047',0,1.109,0,.198,.486,.198);
          for(const y of [.85,1.359])C(wood,0,y,0,.218,.077,.218);
          for(let j=0;j<5;j++)C(ivory,0,.953+.081*j,0,.2,.013,.2);
          for(const d of [-1,1])R(wood,[d*.123,1.386,0],[0,1.545,0],.02);
        }else if(i===1){
          B(ivory,0,1.095,0,.56,.495,.07);
          B('#77afc2',0,1.123,.044,.49,.345,.029);
          E('#588e55',0,1.018,.064,.243,.061,.018);
          E('#424354',0,1.135,.092,.097,.061,.051);
          E('#ffc565',.074,1.21,.095,.067,.072,.048);
          E('#44332c',.105,1.231,.133,.013,.015,.012);
        }else{
          E('#5a989a',0,.981,0,.158,.19,.145);
          for(let j=-1;j<=1;j++){
            const x=j*.142,y=1.48-.087*Math.abs(j);
            R('#598349',[0,1.1,0],[x,y,0],.015);
            for(let k=0;k<5;k++)E(ivory,x+.059*Math.cos(k*1.257),y+.059*Math.sin(k*1.257),0,.055,.056,.041);
            E('#f4af45',x,y,.044,.054,.055,.025);
          }
        }
      },i===0);
      const x=home.face.x+2.32+i*.655,z=home.face.z-home.inw*.95;
      piece.position.set(x,H(x,z),z);piece.rotation.y=home.inw>0?Math.PI:0;
      world.wing.parent.add(piece);mementos[i]=piece;
    }
  }
  decorate();
  let caller=-1,notified=false;
  const outside=()=>{
    const x=home.face.x,z=home.face.z-home.inw*1.9;
    for(const side of [1,-1])for(const j of [0,1,2]){
      const a=x+side*1.55,b=z-home.inw*j*.5;
      if(!blocked(a,b,.34))return [a,b];
    }
  };
  function homeVisit(free){
    const distance=Math.hypot(me.x-home.face.x,me.z-home.face.z);
    if(distance>16||companion>=0){caller=-1;notified=false;return}
    if(!free||!own)return;
    if(caller<0&&distance<10){
      const id=book.walks.find(i=>!book.welcomed.includes(i));
      if(id!=null&&outside())caller=id;
    }
    if(caller>=0&&distance<4.6&&!notified){
      notified=true;toast(visitors[caller]+'在家門口等你。');
    }
  }
  function putVisitor(p){
    const spot=outside();if(!spot)return;
    const [x,z]=spot;
    p.gone=false;p.x=x;p.z=z;p.y=H(x,z);p.moving=false;
    p.hd2=Math.atan2(me.x-x,me.z-z);
  }
  const unread=()=>book.mail.filter(m=>!m.read).length;
  function send(key,i,body){
    if(!book.mail.some(m=>m.key===key))book.mail.unshift({key,i,body,read:false});
  }
  function remember(i,gift){
    if(gift){
      book.gifts[i]=gift;
      send('gift'+gift+i,i,gift==='basket'?'胡蘿蔔煮成的湯剛剛好有兩碗。明天來的話，記得留點胃口。':'你送的羊毛織成了一條小圍巾，剩下一小段，我給了門前的稻草人。');
    }
    if(life.bonds[i]>=2)send('bond'+i,i,['昨晚去看螢火，想起一件很久以前的事。下次見面，想說給你聽。','我翻到第一張照片了。下次帶你去看那棵樹。','今天在菜圃碰見一位特別小的訪客。想知道牠是誰嗎？'][i]);
  }
  function greet(i){
    const choice=book.choices[i];
    if(choice!=null)return [['還記得外婆的那盞燈嗎？今天也亮著。','今天也想安靜坐一會嗎？'],['我把相機背來了，這次換我幫你拍。','兩短一長。你也聽見了嗎？'],['籬笆下的小洞旁邊多了兩排腳印。','你留的那塊空地，今天開了第一朵花。']][i][choice];
    if(book.gifts[i])return book.gifts[i]==='basket'?'謝謝你那天分給我的胡蘿蔔。':'那條羊毛圍巾，今天正好用得上。';
    const note=Object.keys(book.notes).find(n=>guide[n]?.[5]===i);
    if(note!=null)return '我也好想看看你遇見的'+guide[note][1]+'。一起去嗎？';
    return '';
  }
  function page(title){
    const box=panel.querySelector('.pages');box.replaceChildren();
    panel.querySelector('article').scrollTop=0;
    const heading=document.createElement('h2');heading.textContent=title;box.append(heading);
    return (title,desc,buttons='')=>{
      const row=document.createElement('section');row.style.cssText='flex-wrap:wrap';
      row.innerHTML='<div style="min-width:135px"><b></b><small></small></div>'+buttons;
      row.querySelector('b').textContent=title;row.querySelector('small').textContent=desc;box.append(row);
    };
  }
  function map(){
    const row=page('林野拾光');
    row('留意路邊的小腳印','沿著足跡走近，停下來觀察。也可以直接去附近看看。',btn('post','讀信 '+unread()));
    if(companion<0&&book.walks.some(i=>!book.welcomed.includes(i)))row('有人來找你','回家看看，朋友帶了一份小禮物。',btn('doorstep','回家'));
    if(book.welcomed.length)row('收到的小禮物',book.welcomed.map(i=>['小禾的紙燈','阿澄的照片','芽芽的花枝'][i]).join('、'));
    if(companion>=0)row(visitors[companion]+' 正陪你散步','一起停下觀察，之後道別再回家。',btn('bye','道別'));
    guide.forEach(([site,name,hint,info],i)=>{
      const n=book.notes[i];
      row(['白柵','果林','水車','漁村','鳥屋','吊床'][i]+' · '+(n?name:'誰來過？'),n?info+'　'+n.time:hint,wild.spots[i]?btn('walkTo'+i,'帶路')+btn('skipTo'+i,'到附近'):'');
    });
    row('居民的故事','從四季生活找到居民，聊兩次後可以聽故事、約散步。',btn('country','去找人'));
    for(const [i,choice] of Object.entries(book.choices))row(visitors[i]+' · '+letters[i][2+choice],letters[i][4+choice],btn('invite'+i,'邀散步'));
  }
  function mail(){
    const row=page('寄到家門口的信');
    if(!book.mail.length)row('尚未收到信','遇見野生動物或和居民熟悉後，再來看看。');
    for(const m of book.mail){row((m.read?'':'✉ ')+visitors[m.i],m.body);m.read=true}
    row('信都收在這裡。','',btn('woods','回林野拾光'));save();
    panel.querySelector('[data-walk=post]').textContent='信箱';
  }
  function frame(q,x,z){
    const a=Math.atan2(x-q.x,z-q.z);
    // 從斜側面看，避開樹與屋角，留出角色肩膀外的位置。
    let chosen=a+.85,best=-1;
    for(const offset of [.91,-.91,.74,-.74,1.1,-1.1]){
      const angle=a+offset,dx=Math.sin(angle),dz=Math.cos(angle);
      let score=0;
      for(let r=.6;r<=5.5;r+=.45){
        if(blocked(x+r*dx,z+r*dz,.39))break;
        score++;
      }
      if(score>best){best=score;chosen=angle}
    }
    return chosen;
  }
  function observe(){
    const q=wild.spots[near];if(!q||Math.hypot(me.x-q.x,me.z-q.z)>3.6)return;
    const [,name,,info,,i]=guide[near];
    q.react=S.t+3;S.tgt=null;land.ride(0);
    const a=frame(q,me.x,me.z);S.fp=false;
    S.yawT=S.yaw+Math.atan2(Math.sin(a-S.yaw),Math.cos(a-S.yaw));S.pitchT=.36;S.distT=4.15;
    const first=!book.notes[near];
    if(first){
      const h=hour();book.notes[near]={time:h<6||h>=19?'夜裡':h<11?'早晨':h<16?'午後':'黃昏'};
      send('note'+near,i,['你說的那隻','昨天沿著你留下的腳印走，我也碰見了','原來踩過落葉的是'][i]+name+'。'+['牠肯在你身邊停下來，一定是因為你走得很輕。','那時陽光剛好落在牠身上。真想讓你也看看。','我給牠多留了一條小路。'][i]);
      save();
    }
    if(companion>=0&&near===goal&&guest&&!guest.gone&&Math.hypot(guest.x-me.x,guest.z-me.z)<4){
      if(!book.walks.includes(companion)){
        book.walks.push(companion);
        send('trip'+companion,companion,'那天我們一起看見的'+name+'，我畫在日曆旁邊了。下次不必特地約時間，路上碰見就好。');
        save();
      }
      guest.wv=1.2;
      toast(visitors[companion]+'說「'+['你看，牠的耳朵轉到我們這邊了。','先別動，牠也在看我們呢。','原來那些腳印真的是牠留下的。'][companion]+'」');
      return;
    }
    toast(info+(first?'　收進了林野手帳。':''));
  }
  function stop(){
    if(guest){guest.gone=true;guest.grp.visible=guest.sh.visible=false}
    companion=-1;guest=null;goal=-1;arrived=false;
  }
  function place(i){
    const q=wild.spots[i];return {x:q.x-q.dx*2.77,z:q.z-q.dz*2.77};
  }
  function walk(i,jump){
    const q=wild.spots[i];if(!q)return;
    if(S.seat)standUp();land.ride(0);close();
    const {x,z}=place(i);goal=i;arrived=false;
    if(!jump){goTo(x,z,()=>toast('看一看附近的草叢。'));return}
    me.x=me.lx=x;me.z=me.lz=z;me.y=H(x,z);me.jp=null;me.air=me.jy=0;S.tgt=null;
    S.cam.set(x,me.y+1.1,z);S.camD=null;S.fp=false;S.lookMe=null;
    S.yaw=S.yawT=frame(q,x,z);S.pitch=S.pitchT=.33;S.dist=S.distT=4.6;
  }
  function action(k){
    if(k==='welcome'&&caller>=0){
      const i=caller,row=page(visitors[i]+'來敲門');
      row(['我做了兩盞小紙燈。這盞給你，以後回來的路就亮一點。','這是我洗好的照片。你在看樹上的鳥，鳥也在偷偷看你。','花開了。我挑了最好看的一枝，送你放在窗邊。'][i],greet(i),btn('thank','收下心意'));
      return true;
    }
    if(k==='thank'&&caller>=0){
      const i=caller;if(!book.welcomed.includes(i))book.welcomed.push(i);
      send('home'+i,i,['小紙燈記得掛在避風的地方。','下回再拍一張吧，這一次我們都要入鏡。','花瓶裡的水換過了。今天早點休息吧。'][i]);
      decorate();save();close();toast('禮物放在門邊，回家就能看見。');caller=-1;return true;
    }
    if(k==='doorstep'){
      if(S.seat)standUp();land.ride(0);close();
      const x=porch.x,z=porch.z;
      if(blocked(x,z,.37)){toast('家門前有障礙，請從地圖回家。');return true}
      me.x=me.lx=x;me.z=me.lz=z;me.y=H(x,z);me.jp=null;me.air=me.jy=0;
      S.tgt=null;S.cam.set(x,me.y+1.1,z);S.camD=null;S.fp=false;S.lookMe=null;
      S.yawT=S.yaw=home.inw>0?Math.PI:0;S.pitchT=.25;S.distT=7;
      return true;
    }
    if(k==='woods'){map();return true}
    if(k==='post'){mail();return true}
    if(k==='bye'){
      stop();map();return true;
    }
    const a=/^(walkTo|skipTo|story|answerA|answerB|invite)([0-5])$/.exec(k);
    if(!a)return false;
    const i=+a[2],cmd=a[1];
    if(cmd==='walkTo'||cmd==='skipTo'){walk(i,cmd==='skipTo');return true}
    if(i>2||!(life.bonds[i]>=2))return true;
    const l=letters[i];
    if(cmd==='story'){
      const row=page(visitors[i]+' 想說的事');row(l[0],l[1]);
      if(book.choices[i]==null)row('你會怎麼回答？','',btn('answerA'+i,l[2])+btn('answerB'+i,l[3]));
      else row(l[2+book.choices[i]],l[4+book.choices[i]],btn('invite'+i,'一起散步'));
    }else if(cmd==='invite'){
      if(book.choices[i]==null)return true;
      const n=[0,4,2][i];if(!wild.spots[n])return true;
      stop();companion=i;walk(n,true);toast(visitors[i]+'跟你一起來了。往前走走，或一起停下來。');
    }else if(book.choices[i]==null){
      const b=cmd==='answerA'?0:1;book.choices[i]=b;
      send('story'+i,i,l[b+4]);save();const row=page(visitors[i]+' 說');row(l[b+4],'',btn('invite'+i,'一起散步'));
    }
    return true;
  }
  function tick(t,free,actors){
    near=wild.tick(t,free);
    if(companion<0)return;
    const i=companion;
    guest=actors[i]||guest;if(!guest)return;
    if(!free){guest.gone=true;return}
    guest.gone=false;
    const d=Math.hypot(me.x-guest.x,me.z-guest.z);
    let x=guest.x,z=guest.z;
    if(d>7||(!arrived&&d>2.65)||blocked(x,z,.24)){
      for(let k=0;k<12;k++){
        const a=S.yaw+Math.PI*.5+k*Math.PI/6;
        const u=me.x+1.55*Math.sin(a),v=me.z+1.55*Math.cos(a);
        if(!blocked(u,v,.28)&&Math.abs(H(u,v)-me.y)<1.3){x=u;z=v;break}
      }
    }else if(d>1.84){
      const step=Math.min(.22,Math.max(.012,t-(guest.followT??t))*4.8);
      const a=Math.atan2(me.x-x,me.z-z);
      for(const k of [0,.61,-.61,1.12,-1.12]){
        const u=x+step*Math.sin(a+k),v=z+step*Math.cos(a+k);
        if(!blocked(u,v,.29)){x=u;z=v;break}
      }
    }
    guest.followT=t;guest.moving=Math.hypot(x-guest.x,z-guest.z)>.004;
    guest.x=x;guest.z=z;guest.y=H(x,z);if(guest.moving)guest.ph=t*6;
    if(near===goal&&!arrived){
      arrived=true;guest.wv=1.2;

    }
  }
  return {action,observe,tick,homeVisit,putVisitor,get caller(){return caller},greet,remember,unread,dispose(){wild.dispose();mementos.forEach(m=>{m.removeFromParent();m.geometry.dispose();m.material.dispose()})},get companion(){return companion},get near(){return near},get atHome(){return Math.hypot(me.x-porch.x,me.z-porch.z)<3.2&&unread()>0}};
}
