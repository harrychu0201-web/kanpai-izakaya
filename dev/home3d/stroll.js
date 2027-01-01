import {showers} from './showers.js';
import {voices} from './voices.js';
import {shore,field,routine as schedule,advance,releaseWalk} from './days.js';
import {journal,parse} from './journal.js';
import {sector,regions} from './roam.js';
import {doors} from './villageHomes.js';
import {crafts,workshop} from './workshop.js';
import {familiar} from './familiar.js';
import {country,names,fest,where} from './country.js';
import {wild} from './wild.js';
import {stargaze,NAMES} from './stargaze.js';
import {HUT} from './summit.js';
import {skyWalk} from './skyWalk.js';
import * as T from 'three';
const stops=[
 ['牧場村','餵羊','白柵邊的羊認得牧草的味道。','羊群靠了過來。最小的那隻把鼻子湊到了手心。'],
 ['山間村','搖果樹','沿林子找一棵紅果樹。','一顆果子落在草裡，還帶著太陽的溫度。'],
 ['田園村','收稻','水車旁的稻穗低下頭了。','留下一把稻穗，放在窗台等麻雀來。'],
 ['漁村','讀瓶中信','讀完信，沿木燈往南聽海，在長椅東側的繩欄盡頭划船。','「那年我也坐在這裡。傍晚的燈亮起來時，記得回頭看看村子。」'],
 ['螢火小徑','看螢火','入夜後，草叢裡有一閃一閃的光。','風停下來，一小片星空從草間浮起。'],
 ['山腰足湯','泡腳','屋簷下留了位子，正好歇腳。','木頭曬得暖暖的，腳尖也跟著暖了起來。'],
 ['松林營地','烤果子','從山間村帶顆果子來，或撿根樹枝添柴。','果皮微微裂開，蜂蜜般的香氣飄了出來。'],
 ['林間鳥屋','拍飛鳥','轉動鏡頭，等小鳥飛到喜歡的位置。','樹梢飛過一對翅膀。'],
 ['風眠坡','躺一會','樹影底下有張條紋吊床。','風吹過去，樹葉的影子也跟著晃。'],
 ['山頂觀星台','乘風回家','小屋有望遠鏡，野餐墊可以躺。沿木台朝南起飛回家。','從雲下飛回了家。']
];
// 走到景點旁的圓鈕：圖示、三個字以內。順序跟 stops 一樣
const keys=[['grass','餵羊'],['fruit','搖樹'],['wheat','收稻'],['letter','讀信'],['spark','看螢火'],['bath','泡腳'],['fire','烤果子'],['bird','拍鳥'],['lie','躺下'],['wing','滑翔']];
export function stroll({fk,newFriend,world,root,S,me,H,toast,goTo,sitOn,standUp,letGo,home,blocked,closeCard,hour,own,journalId,restart,camera,renderer,water,foliage,sound}){
  const {sites,wing,skiff,oars}=world;
  const weatherFx=showers({world,H,sound});
  const skyTick=skyWalk(wing.parent);
  const species={0:'綿羊',1:'林間粉蝶',2:'稻田粉蝶',3:'海鷗',4:'螢火蟲',7:'山雀'};
  let diary={pages:{},photos:[],fruit:0},memory=false,store,locked=false,partial=false;
  if(own)try{
    store=journal(localStorage,journalId);
    diary=store.load();
    const old=store.old();
    if(old&&confirm('這台裝置有舊版手帳。確定是自己的手帳，並複製到目前帳號嗎？')){
      diary=parse(old);partial=!store.save(diary);
    }
  }catch{locked=memory=true;toast('手帳讀取失敗，原檔已保留。這次只會暫存。')}
  async function restore(file){
    if(!file||S.dead)return;
    try{
      if(file.size>8000000)throw Error();
      const copy=parse(await file.text());
      if(S.dead||!confirm('用備份中的 '+Object.keys(copy.pages).length+' 筆記錄、'+copy.photos.length+' 張相片和生活進度取代目前手帳，並重新進島？'))return;
      store.commit(copy);locked=true;
    }catch{toast('無法匯入，請檢查備份格式與裝置空間。');return}
    restart();
  }
  const display=()=>{
    const favorite=diary.photos.find(q=>q.pin);
    world.display(favorite?.src,home.face.x-3.05,home.face.z-home.inw*.94,home.inw>0?Math.PI:0);
  };
  display();
  const seen=new Set(diary.seen||[]);
  const save=()=>{
    diary.seen=[...seen];
    if(!own||locked)return;
    try{partial=!store.save(diary);memory=false;if(partial)toast('已存文字進度，相簿變更請先匯出備份。')}
    catch{memory=true;toast('本機空間不足，這次只能暫存')}
  };
  function record(i,caption){
    diary.pages[i]={caption,date:new Date().toLocaleDateString('zh-TW')};save();
  }
  const style=document.createElement('style');
  style.textContent=`
  .walkSheet button,.walkSheet a{font:700 15px/1.35 system-ui;color:#fff9e8;background:#366758;border:0;border-radius:16px;padding:10px 15px;cursor:pointer;text-decoration:none}
  .walkSheet{position:absolute;inset:0;z-index:65;background:#172f3299;display:grid;place-items:center;color:#533c30;font:15px/1.6 system-ui;touch-action:pan-y}
  .walkSheet[hidden]{display:none!important}
  .walkSheet article{width:min(92%,680px);max-height:88%;overflow:auto;overscroll-behavior:contain;border-radius:23px;background:#fff5da;box-shadow:0 12px 44px #2c1a1144;touch-action:pan-y}
  .walkSheet header{position:sticky;top:0;background:#ffedca;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;z-index:1}
  .walkSheet h2{font:bold 21px serif;margin:0;color:#583a26}
  .walkSheet main{padding:14px 18px 22px}
  .walkSheet nav{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
  .walkSheet button{min-height:44px}.walkSheet section{flex-wrap:wrap;overflow-wrap:anywhere;display:flex;align-items:center;gap:8px;padding:13px 0;border-top:1px dashed #cbac81}
  .walkSheet section div{flex:1}.walkSheet b{display:block;font-size:17px}.walkSheet small{display:block;color:#6a6550;font-size:13px}
  .walkSheet img{width:100%;border-radius:13px;margin:10px 0}.walkSheet button.light{background:#eed5ac;color:#563822}
  .walkSheet [data-walk^=walkTo]{background:#f2dbb6;color:#61432a}
  .walkSheet .pages h2{border-bottom:3px double #c49e61;padding:10px 0}
  .walkSheet main>small{opacity:.85}.walkSheet .pages small{font-size:14px;line-height:1.6}
  .walkSheet .pages section{flex-wrap:wrap}.walkSheet section div{min-width:125px}
  .walkSheet nav button{padding:8px 12px}
  .walkSheet .pages section:has([data-walk^=answer]) button{width:100%}
  @media(max-width:520px){.walkSheet nav{gap:5px}.walkSheet button{padding:9px 11px;font-size:14px}.walkSheet nav button{padding:7px 9px}.walkSheet main{padding:10px 13px}.walkSheet h2{font-size:18px}.walkSheet .pages section:has([data-walk^=walkTo]) div{min-width:100%}}
  .walkSheet button:disabled{opacity:.52}.walkSheet button,.walkSheet a{touch-action:manipulation}
  `;
  style.textContent+=`
  .walkSheet{background:rgba(18,32,38,.63);font-family:system-ui,sans-serif}
  .walkSheet article{width:min(94%,700px);background:#fff9ea;box-shadow:0 18px 44px #24180655;border:1px solid #cfb28b;scrollbar-color:#b48e65 #f9edd5}
  .walkSheet header{padding:10px 18px;color:#ffe1a4;background:#305a50;border-bottom:3px solid #deae67}
  .walkSheet header h2{color:#fff3d5;letter-spacing:.09em;font-size:20px}
  .walkSheet header h2:before{content:"✦";margin-right:9px;color:#f3c175}
  .walkSheet button,.walkSheet a{border-radius:14px;box-shadow:inset 0 -2px 0 #34251623}
  .walkSheet header button{background:#23473e;border:1px solid #98b5a5;padding:7px 14px}
  .walkSheet main>nav{display:flex;flex-wrap:wrap;gap:7px;padding:2px 0 8px;margin:0 0 6px}
  .walkSheet main>nav button{flex:none;white-space:nowrap;background:#f0e3c9;color:#674d34;padding:10px 14px}
  .walkSheet main>nav button[aria-pressed=true]{background:#954c35;color:#fff8e2}
  .walkSheet main>small{color:#72654e;font-size:13px}
  .walkSheet .pages{margin-top:10px}
  .walkSheet .pages section{padding:13px 2px;gap:10px;border-color:#cfb28b}
  .walkSheet .pages section b{color:#61422a;margin-bottom:3px}
  .walkSheet .pages section button{min-height:39px}
  .walkSheet button:focus-visible{outline:3px solid #db9348;outline-offset:1px}
  @media(max-height:480px){.walkSheet main>nav{gap:5px}.walkSheet main>nav button{padding:9px 9px;font-size:14px}}
  @media(max-width:520px){.walkSheet header h2{font-size:17px}.walkSheet header{padding:8px 12px}.walkSheet article{max-height:93%}.walkSheet .pages section{font-size:14px}.walkSheet main>nav button{padding:10px 12px}}
  `;
  const panel=document.createElement('div'),act=fk('walk',3),talkLocal=fk('talk',4);
  panel.className='walkSheet';panel.hidden=true;root.append(style,panel);
  for(const event of ['pointerdown','touchstart','wheel'])panel.addEventListener(event,e=>e.stopPropagation());
  let contact=-1;
  talkLocal.onclick=()=>{
    if(contact<0||!talkLocal._s)return;
    const i=contact;
    open();
    if(forest.caller===i){forest.action('welcome');return}
    if(forest.companion===i){forest.action('woods');return}
    interact('chat'+i);
  };
  let near=-1,flight=null,weather=0,aboard=false;
  function embark(){
    if(aboard){
      aboard=false;me.x=165;me.z=35;me.poseHd=undefined;me.pose=null;me.y=H(me.x,me.z);
      S.fp=me.returnFP;me.lx=me.x;me.lz=me.z;
      toast('小艇繫好了。');return;
    }
    aboard=true;me.returnFP=S.fp;S.fp=false;S.tgt=null;me.jp=null;me.x=165;me.z=47;
    S.yawT=Math.PI;S.pitchT=.31;S.distT=8;
    toast('用方向鍵或搖桿划船，按「靠岸」回去。');
  }
  function row(dt){
    const dx=Number(!!(S.keys.d||S.keys.arrowright))-Number(!!(S.keys.a||S.keys.arrowleft))+(S.joy?.x||0);
    const dz=Number(!!(S.keys.s||S.keys.arrowdown))-Number(!!(S.keys.w||S.keys.arrowup))+(S.joy?.y||0);
    const cos=Math.cos(S.yaw),sin=Math.sin(S.yaw),vx=dx*cos+dz*sin,vz=dz*cos-dx*sin;
    const dist=Math.hypot(dx,dz),step=5*dt/Math.max(1,dist);
    const x=T.MathUtils.clamp(me.x+vx*step,139,179),z=T.MathUtils.clamp(me.z+vz*step,47,72);
    if(H(x,z)<-.5&&Math.hypot(x-151.4,z-77)>9&&Math.hypot(x-166,z-60)>5){me.x=x;me.z=z}
    if(dist>.12)me.poseHd=Math.atan2(vx,vz);
    me.pose='sit';me.poseHd??=0;
    skiff.rotation.y=me.poseHd;skiff.position.set(me.x,-.5+.046*Math.sin(S.t*1.9),me.z);
    me.y=skiff.position.y+.59-(me.ch?.hipH||.5)*me.h*.9;
    oars.forEach((o,j)=>o.rotation.y=dist>.12?(j?-1:1)*.56*Math.sin(S.t*4.5):0);
  }
  function close(){panel.hidden=true;panel.replaceChildren();S.last=performance.now()}
  function photo(label){
    if(S.snap)return;
    if(diary.photos.length>=10){toast('手帳已放滿十張，先存出或移除一張吧');return}
    const at=near;
    S.snap=c=>{
      const sheet=document.createElement('canvas');sheet.width=720;sheet.height=480;
      sheet.getContext('2d').drawImage(c,0,0,720,480);
      diary.photos.unshift({src:sheet.toDataURL('image/jpeg',.78),label,date:new Date().toLocaleString('zh-TW')});
      if(at===7&&label==='林間鳥屋')record(7,stops[7][3]);
      save();if(own&&!memory&&!partial)toast('相片收進旅行手帳了');
    };
  }
  const btn=(action,text)=>'<button type="button" data-walk="'+action+'">'+text+'</button>';
  const land=country({world,S,me,water,foliage,diary,save,toast}),life=land.life;
  let journey=null;
  const stars=stargaze({root,S,me,camera,H,home,hour,life,save,toast,sound});
  function back(){
    journey?.dispose();journey=null;S.last=performance.now();letGo();
  }
  const spot=i=>i===10?shore:sites[i],title=i=>i===10?'聽海長椅西側的木亭':stops[i][0];
  const local=i=>Math.hypot(me.x-spot(i).x,me.z-spot(i).z)<spot(i).radius;
  const nearby=(s,i)=>{
    const p=i&&neighbors[i];
    return local(s)||!!(p&&p.together===s&&!p.gone&&Math.hypot(p.x-me.x,p.z-me.z)<2.8);
  };
  const route=i=>btn('go'+i,'帶路到'+title(i));
  const here=(i,k,label)=>local(i)?btn(k,label):route(i);
  const visitors=['小禾','阿澄','芽芽'];
  const forest=familiar({world,H,blocked,me,life,visitors,own,save,panel,btn,S,goTo,standUp,close,toast,land,newFriend,hour,home,local,schedule});
  const voice=voices(journalId,own);
  function listen(i,msg=voice.chat(i,visitors[i])){
    const box=panel.querySelector('.pages');
    const section=document.createElement('section');
    section.style.cssText='display:block;padding:16px;background:#f6ead1;border-radius:16px';
    const note=document.createElement('p');
    note.setAttribute('aria-live','polite');
    note.style.cssText='margin:0 0 16px;line-height:1.7;font-size:17px';
    note.textContent=msg;
    const nav=document.createElement('nav');
    nav.innerHTML=btn('again'+i,'再聽一句')+((life.bonds[i]||0)>=2?btn('story'+i,'聽故事'):'')+btn('country','四季生活')+btn('close','繼續散步');
    section.append(note,nav);box.replaceChildren(section);
    panel.querySelector('article').scrollTop=0;
  }
  const ripe=p=>p?.watered&&Date.now()-p.watered>=60000;
  function village(message=''){
    const box=panel.querySelector('.pages'),k=land.season;
    const top=panel.querySelector('article').scrollTop;
    box.replaceChildren();
    function line(title,desc,buttons=''){
      const item=document.createElement('section');
      item.innerHTML='<div><b></b><small></small></div>'+buttons;
      item.querySelector('b').textContent=title;item.querySelector('small').textContent=desc;box.append(item);
    }
    if(message)line('剛剛的小事',message);
    line('山海日和','走進海裡，水夠深就能下潛。沿陡坡移動會自動攀爬。');
    crafts.forEach(([name,item],i)=>line(stops[i][0]+' · '+name,(life.handmade?.includes(i)?'已收藏 · ':'可製作 · ')+item,btn('studio'+i,'去門口')));
    const atSea=Math.cos(Math.PI*hour()/6);
    line(names[k]+'日 · '+fest[k],stops[where[k]][0]+'的燈串下，隨時都能加入。'+(life.festivals.includes(k)?'已留下紀念。':''),here(where[k],'festival',['鋪花毯','點紙燈','分飯糰','煨地瓜'][k]));
    const nav=document.createElement('nav');nav.innerHTML=names.map((v,i)=>btn('season'+i,v)).join('')+btn('season4',life.season==null?'✓ 隨月份':'隨月份');box.append(nav);
    line('海底小徑 · '+(atSea>.45?'滿潮':atSea<-.45?'低潮':'潮間時分'),'從漁村潛入珊瑚花園。沒有氧氣倒數。',here(3,'dive','潛水'));
    line('山壁小徑','從山間村攀上花田，留意瀑布後的光。',here(1,'climb','攀岩'));
    line('星空筆記 · '+life.stars.length+'／12',(life.stars.map(k=>NAMES[k]).join('、')||'晚上到山頂的小屋看望遠鏡，每個季節不一樣。')+(life.wishes?'　許過 '+life.wishes+' 個願望':''),route(9));
    if(life.finds.length)line('山海見聞',life.finds.join('、'));
    line('牧場 · 羊毛 '+life.wool,'在白柵旁餵羊，再替牠梳毛。',here(0,'brush',life.fed?'梳毛':'餵羊'));
    line('田園 · 胡蘿蔔 '+life.basket,'澆水後一分鐘就能收成，晚點回來也沒關係。',local(2)?btn('refresh','看菜圃'):route(2));
    if(local(2))life.plots.forEach((p,i)=>line('第'+(i+1)+'畦',!p?'鬆軟的泥土':!p.watered?'冒出了嫩芽':ripe(p)?'可以拔囉':'還要約 '+Math.ceil((p.watered+60000-Date.now())/1000)+' 秒',btn('plant'+i,!p?'播種':!p.watered?'澆水':ripe(p)?'採收':'看看')));
    schedule(hour()).forEach((s,i)=>{
      const level=life.bonds[i]||0;
      if(level>=2&&nearby(s,i))line(visitors[i]+'的故事',forest.greet(i)||'有件往事想跟你說。',btn('story'+i,'聽故事'));
      if(forest.companion===i){line(visitors[i]+' · 一起散步','現在就在身邊。',btn('bye','道別'));return}
      line(visitors[i]+' · '+['初見','認得你','熟人','老朋友'][Math.min(level,3)],'現在在'+title(s)+(i&&s===2&&schedule(hour())[1]===2?' · 水車旁的木亭':''),(nearby(s,i)?btn('chat'+i,'聊聊'):route(s))+(nearby(s,i)&&(life.basket||life.wool)?btn('gift'+i,life.basket?'送蔬菜':'送羊毛'):''));
    });
    panel.querySelector('article').scrollTop=top;
    if(top>90&&message){
      const note=document.createElement('aside');note.textContent=message;
      note.style.cssText='position:sticky;bottom:0;background:#356758;color:#fff6de;padding:10px;border-radius:12px;pointer-events:none';
      box.append(note);setTimeout(()=>note.remove(),3200);
    }
  }
  function interact(k){
    const n=Number(k.slice(-1));
    let msg='';
    if(k.startsWith('studio')&&doors[n]){
      const {x,z,yaw}=doors[n];
      if(blocked(x,z,.3)){village('門口暫時走不過去。');return true}
      if(S.seat)standUp();land.ride(0);close();
      me.x=me.lx=x;me.z=me.lz=z;me.y=H(x,z);me.swim=me.diving=false;S.fp=false;S.tgt=null;S.lookMe=null;
      S.cam.set(x,me.y+1,z);S.camD=null;S.yaw=S.yawT=yaw+[.27,-.43,.29,-.29][n];
      S.pitch=S.pitchT=.19;S.dist=S.distT=[9.4,8.3,8.4,8.2][n];
      return true;
    }
    if(k==='country'||k==='refresh'){village();return true}
    if(k.startsWith('ride')){
      if(n&&(me.swim||me.air||me.y<-.44)){village('先在岸上站穩吧。');return true}
      if(S.seat)standUp();land.ride(n);close();toast(['下來散散步。','騎上腳踏車了。從手帳切回步行。','馬兒準備好了。從手帳切回步行。'][n]);return true;
    }
    if(k==='dive'||k==='climb'){
      if(!local(k==='dive'?3:1))return true;
      if(S.seat)standUp();land.ride(0);close();
      journey=wild({sea:k==='dive',root,renderer,life,save,exit:back});return true;
    }
    if(k.startsWith('season'))land.seasonSet(n===4?null:n);
    else if(k==='festival'&&local(where[land.season])){
      const s=land.season;if(!life.festivals.includes(s))life.festivals.push(s);
      msg=['花瓣落在野餐布上。小禾把最後一塊蛋糕分給你。','你的紙燈亮了，海面也跟著多了一顆星。','剛蒸熟的米散出甜味，大家圍坐在水車旁。','火堆裡的地瓜熟了，掰開時冒出一小朵白雲。'][s];
    }else if(k==='brush'&&local(0)){
      if(life.fed){life.wool++;life.fed=false;msg='毛刷上留了一團軟綿綿的羊毛。'}
      else{life.fed=true;sites[0].fed=S.t+9;msg=stops[0][3]}
    }else if(k.startsWith('plant')&&local(2)){
      const p=life.plots[n];
      if(!p){life.plots[n]={watered:0};msg='種子蓋上了一層薄土。'}
      else if(!p.watered){p.watered=Date.now();msg='土裡冒出小小的氣泡。'}
      else if(ripe(p)){life.plots[n]=null;life.basket++;msg='拔起了一根胡蘿蔔，帶去分給朋友吧。'}
      else msg='葉子還在長，去別處逛逛也可以。';
    }else if((k.startsWith('chat')||k.startsWith('gift'))&&nearby(schedule(hour())[n],n)){
      const gift=k.startsWith('gift'),level=life.bonds[n]||0;
      const sent=gift?(life.basket?"basket":"wool"):null;
      if(gift){if(life.basket)life.basket--;else if(life.wool)life.wool--;else return true}
      msg=gift?visitors[n]+'說「'+voice.gift(n,sent)+'」':voice.chat(n,visitors[n]);
      life.bonds[n]=Math.min(3,level+(gift?2:1));forest.remember(n,sent);
      save();listen(n,msg);return true;
    }else return false;
    save();village(msg);return true;
  }
  function open(album=false){
    if(journey||flight||aboard||S.ent||S.mode!=='walk'||S.dead)return;
    S.tgt=null;letGo();closeCard();talkLocal.set('');act.set('');panel.hidden=false;
    panel.innerHTML='<article role="dialog" aria-label="旅行手帳"><header><h2>星燈鎮旅行手帳</h2>'+btn('close','關閉')+'</header><main><nav>'+btn('woods','林野拾光')+btn('post','信箱'+(forest.unread()?' ✉ '+forest.unread():''))+btn('country','四季生活')+btn('ride1','腳踏車')+btn('ride2','騎馬')+btn('ride0','步行')+btn('route','散步')+btn('snap','拍照')+btn('album','相簿')+btn('weather',['隨天氣','晴天','小雨','薄霧'][weather])+'</nav><small></small><div class="pages"></div></main></article>';
    panel.querySelector('nav').insertAdjacentHTML('beforeend',btn('quiet',voice.quiet?'路過對話・關':'路過對話・開'));
    murmur.hidden=true;
    if(nearbyPair>=0)panel.querySelector('nav').insertAdjacentHTML('afterbegin',btn('pair'+nearbyPair,'聽他們聊'));
    if(own){
      const nav=panel.querySelector('nav');
      nav.insertAdjacentHTML('beforeend',btn('backup','匯出備份')+(store&&restart?btn('restore','匯入備份'):''));
    }
    panel.querySelector('small').textContent=partial?'相簿變更尚未儲存，請匯出備份。':own&&!memory?'手帳保存在這台裝置的瀏覽器，最多十張照片。':'這次散步的記錄只會暫存。';
    panel.querySelector(album?'[data-walk=album]':'[data-walk=route]').setAttribute('aria-pressed','true');
    panel.querySelector('article').scrollTop=0;
    const pages=panel.querySelector('.pages');
    if(!album&&seen.size){
      const note=document.createElement('p');
      note.textContent='生態筆記　'+[...seen].join('、');pages.append(note);
    }
    if(!album&&diary.met){
      const note=document.createElement('p');note.textContent='路上遇見小禾　「'+diary.met+'」';pages.append(note)
    }
    if(album){
      if(!diary.photos.length)pages.textContent='還沒有照片。找個喜歡的角度，再打開手帳按拍照。';
      diary.photos.forEach(({src,label,date},i)=>{
        if(typeof src!=='string'||!src.startsWith('data:image/jpeg;base64,'))return;
        const item=document.createElement('div');
        item.innerHTML='<img alt="島上風景"><b></b><nav><a>下載</a>'+btn('pin'+i,diary.photos[i].pin?'收起展示':'放在家門口')+btn('remove'+i,'移除')+'</nav>';
        item.querySelector('b').textContent=label+' · '+date;item.querySelector('img').src=src;
        const link=item.querySelector('a');link.href=src;link.download='星燈鎮-'+i+'.jpg';pages.append(item);
      });
    }else stops.forEach(([name,action,hint],i)=>{
      const item=document.createElement('section');
      item.innerHTML='<div><b>'+name+' · '+action+'</b>'+hint+'<small></small></div>'+btn('go'+i,'帶路');
      const note=diary.pages[i];if(note)item.querySelector('small').textContent=note.date+'　'+note.caption;
      pages.append(item);
    });
  }
  panel.onclick=e=>{
    if(e.target===panel)return close();
    const b=e.target.closest('[data-walk]');if(!b)return;
    const k=b.dataset.walk;
    if(/^pair[0-3]$/.test(k)){hearMore(+k.slice(-1));return}
    if(k==='quiet'){voice.toggle();b.textContent=voice.quiet?'路過對話・關':'路過對話・開';return}
    if(/^again[012]$/.test(k)){listen(+k.at(-1));return}
    if(own&&k==='backup'){
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify(diary)],{type:'application/json'}));
      a.download='星燈鎮手帳-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return;
    }
    if(own&&store&&restart&&k==='restore'){
      const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
      input.onchange=()=>restore(input.files[0]);input.click();return;
    }
    if(['country','post','woods'].includes(k)){
      panel.querySelectorAll('main>nav button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      panel.querySelector('article').scrollTop=0;
    }
    if(forest.action(k)||interact(k))return;
    if(k==='album'||k==='route')return open(k==='album');
    if(k==='weather'){weather=(weather+1)%4;b.textContent=['隨天氣','晴天','小雨','薄霧'][weather];return}
    if(k.startsWith('pin')){
      const i=+k.slice(3);
      diary.photos.forEach((q,n)=>q.pin=n===i&&!q.pin);
      display();save();open(true);return;
    }
    if(k.startsWith('remove')){
      if(!b.dataset.confirm){b.dataset.confirm='1';b.textContent='確定移除';return}
      diary.photos.splice(+k.slice(6),1);display();save();open(true);return;
    }
    close();
    if(k==='snap')photo(stops[near]?.[0]||'星燈鎮');
    if(k.startsWith('go')){
      const i=+k.slice(2),p=spot(i);if(S.seat)standUp();
      goTo(p.x,p.z+(i===10?1.4:0),()=>toast(Math.hypot(me.x-p.x,me.z-p.z)<p.radius?(i===10?'往西邊的燈籠看。':stops[i][2]):'前方有障礙，繞一下吧'));
    }
  };
  // 飛行時沿山脊下滑，側向可控。只在驗過碰撞的家門前降落。
  function launch(){
    const x=home.face.x,z=home.face.z-home.inw*1.7;
    let end;
    for(let r=0;r<=6&&!end;r++)for(let i=0;i<12;i++){
      const a=x+Math.sin(i*Math.PI/6)*r,b=z+Math.cos(i*Math.PI/6)*r;
      if(!blocked(a,b,.41,true)){end=[a,b];break}
    }
    if(!end)return toast('家門口沒有空位，先在山上歇一會吧');
    flight={x:me.x,z:me.z,y:H(me.x,me.z),end,age:0,bank:0,fp:S.fp,dist:S.distT,pitch:S.pitchT};
    S.tgt=null;S.fp=false;S.yawT=S.yaw+Math.atan2(Math.sin(Math.PI-S.yaw),Math.cos(Math.PI-S.yaw));S.pitchT=.36;S.distT=13;
    wing.visible=true;me.jp=null;me.jy=0;me.air=0;me.poseHd=0;
    toast('左右調整航線，拖曳環顧。按「抵達」可直接回家。');
  }
  function fly(dt){
    if(aboard){row(dt);return}
    const f=flight;if(!f)return;
    f.age+=dt;
    const u=Math.min(1,f.age/26),[x,z]=f.end;
    const turn=(S.joy?.x||0)+Number(!!(S.keys.d||S.keys.arrowright))-Number(!!(S.keys.a||S.keys.arrowleft));
    f.bank=T.MathUtils.clamp(f.bank+turn*dt*.8,-1,1);
    const arc=Math.sin(pi*u),ramp=Math.min(1,u*10,(1-u)*15);
    me.prevFlightX=me.x;me.prevFlightZ=me.z;
    me.x=f.x+(x-f.x)*u-arc*f.bank*39;me.z=f.z+(z-f.z)*u;
    me.y=Math.max(H(me.x,me.z)+ramp*12,f.y*(1-u)+H(x,z)*u+arc*21);
    wing.position.set(me.x,me.y,me.z);wing.rotation.z=.16*f.bank;wing.scale.setScalar(Math.min(1,ramp*3));
    if(u===1){
      wing.visible=false;me.poseHd=undefined;S.fp=f.fp;S.distT=f.dist;S.pitchT=f.pitch;flight=null;
      me.prevFlightX=me.prevFlightZ=undefined;me.lx=me.x;me.lz=me.z;record(9,stops[9][3]);toast('到家了。');
    }
  }
  const pi=Math.PI;
  act.onclick=()=>{
    land.ride(0);
    if(near===17&&act._s&&!flight&&!aboard){S.tgt=null;letGo();closeCard();stars.open(land.season);return}
    if(flight){flight.age=26;return}
    if(aboard||near===10){embark();return}
    if(near>=13&&act._s){
      S.tgt=null;letGo();act.set('');
      journey=workshop({renderer,root,hour:hour(),season:land.season,state:life,i:near-13,save,exit:back});return;
    }
    if(near===11)return forest.observe();
    if(near===12){open();forest.action('post');return}
    if(near<0||!act._s)return;
    const i=near,p=sites[i],t=S.t;
    S.tgt=null;
    let message=stops[i][3];
    if(i===0){p.fed=t+9;life.fed=true}
    if(i===1){if(p.shake>t)return;p.shake=t+5;diary.fruit=1}
    if(i===2){if(p.cut>t)return toast('新苗還在長，先去聽水車吧');p.cut=t+65}
    if(i===4&&hour()>=6&&hour()<18)return toast('入夜再來，或用「時間」看看夜晚。');
    if(i===5||i===8){sitOn(p.seat);if(S.seat!==p.seat)return}
    if(i===6){
      if(diary.fruit){diary.fruit=0;p.fire.material.color.set('#ffb06b')}
      else{message='添了柴，火光又暖了起來。';p.fire.material.color.set('#fff4ae')}
    }
    if(i===7){
      const spot=p.animal.getWorldPosition(new T.Vector3()).project(camera);
      const inFrame=Math.abs(spot.x)<Math.min(1,1.5/camera.aspect)&&Math.abs(spot.y)<Math.min(1,camera.aspect/1.5)&&Math.abs(spot.z)<1;
      if(!inFrame)return toast('轉一下鏡頭，讓小鳥飛到畫面中間。');
      photo('林間鳥屋');return;
    }
    if(i===9)return launch();
    record(i,message);toast(message);
  };
  const points=new Float32Array(320*6);
  for(let i=0;i<points.length;i++)points[i]=(Math.random()-.5)*19;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(points,3));
  const drops=new T.LineSegments(geo,new T.LineBasicMaterial({color:'#d3eaff',transparent:true,opacity:.5,depthWrite:false}));
  world.wing.parent.add(drops);
  const mist=document.createElement('div');
  mist.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(#ced8db88,#edf2eb44 55%,transparent);z-index:1';mist.hidden=true;root.append(mist);
  // 旅人白天沿四村和山路旅行，夜裡到觀星台。離開視野才換站。
  let friend=null,at=-1,greeted=false;
  const neighbors=[];
  // A short walk, then a pause. Freeze the route during conversation.
  function wander(person,site,i,side,zOffset,dt,t,sky){
    const cx=site.x+side*(i?1.1:1.48),cz=site.z+zOffset;
    if(person.place!==site||person.gone||Math.hypot(person.x-cx,person.z-cz)>2.1){
      person.place=site;person.pause=1.7+i*.85;person.stepIndex=i;
      person.x=person.lx=cx;person.z=person.lz=cz;
      person.goal=null;person.wasNear=false;
    }
    person.gone=false;person.moving=false;
    const d=Math.hypot(me.x-person.x,me.z-person.z);
    if(d<2.42||sky===2){
      person.hd2=Math.atan2((d<2.42?me.x:site.x)-person.x,(d<2.42?me.z:site.z)-person.z);
      person.pause=1.4;person.goal=null;
    }else if(person.goal){
      const dx=person.goal.x-person.x,dz=person.goal.z-person.z,r=Math.hypot(dx,dz);
      const step=Math.min(r,dt*(.72+.09*i));
      const x=person.x+dx*step/Math.max(.001,r),z=person.z+dz*step/Math.max(.001,r);
      if(r<.02||blocked(x,z,.19)){
        person.goal=null;person.pause=2.8+1.5*(1+Math.cos(person.stepIndex*7.13));
      }else{
        person.x=x;person.z=z;person.ph=(person.ph||0)+step*7;person.moving=true;
      }
    }else{
      person.pause-=dt;
      if(person.pause<=0){
        const j=++person.stepIndex;
        const x=cx+side*.72*Math.cos(j*2.64),z=cz+.49*Math.sin(j*1.63);
        if(!blocked(x,z,.21)&&Math.abs(H(x,z)-H(person.x,person.z))<.42)person.goal={x,z};
        else person.pause=1.25;
      }else person.hd2=Math.atan2(site.x-person.x,site.z-person.z)+.21*Math.sin(t*.69+i);
    }
    person.y=H(person.x,person.z);
    return d;
  }
  let nearbyPair=-1;
  function hearMore(k){
    if(k<0||journey||stars.on||flight||aboard||S.ent||S.dead||S.mode!=='walk')return;
    if(panel.hidden)open();
    const box=panel.querySelector('.pages');
    const card=document.createElement('section');
    card.style.cssText='display:block;padding:12px 16px;background:#f6ead1;border-radius:16px';
    for(const line of voice.read(k)){
      const row=document.createElement('p');row.textContent=line;
      row.style.cssText='font-size:16px;margin:6px 0;color:'+(line.startsWith('芽芽')?'#834026':'#285446');
      card.append(row);
    }
    const nav=document.createElement('nav');nav.style.margin='14px 0 0';
    nav.innerHTML=btn('pair'+k,'再聽一段')+btn('close','繼續散步');card.append(nav);
    box.replaceChildren(card);panel.querySelector('article').scrollTop=0;
  }
  const murmur=document.createElement('button');
  murmur.type='button';murmur.onclick=()=>hearMore(nearbyPair);
  for(const event of ['pointerdown','touchstart'])murmur.addEventListener(event,e=>e.stopPropagation());
  murmur.style.cssText='position:absolute;top:19%;left:50%;transform:translateX(-50%);width:max-content;max-width:76%;background:#fff5ddf2;color:#473326;border-radius:16px;padding:9px 16px;box-shadow:0 4px 12px #30231430;line-height:1.55;font:600 15px/1.5 system-ui;border:0;cursor:pointer;touch-action:manipulation;min-height:44px;z-index:4';
  murmur.hidden=true;root.append(murmur);
  let clock=0;
  function visit(t,h,sky,dt,free){
    for(const p of [friend,neighbors[1],neighbors[2]])if(p?.wv>0)p.wv=Math.max(0,p.wv-dt);
    const stopsNow=schedule(h);
    const pair=stopsNow[1]===stopsNow[2],sea=stopsNow[1]===10;
    const pause=!free||!!journey||stars.on||!panel.hidden||!!(S.menu||S.talk||S.ent);
    const bath=stopsNow[0]===5&&stopsNow[2]===5&&![0,2].some(i=>forest.caller===i||forest.companion===i);
    const both=pair&&![1,2].some(i=>forest.companion===i||forest.caller===i);
    if(!pause&&sky!==2)clock+=dt;
    let resting=true;
    for(let i=1;i<=2;i++){
      if(!pair||forest.companion===i||forest.caller===i)releaseWalk(neighbors[i]);
      if(forest.caller===i){neighbors[i]??=newFriend(i===1?'w07':'w05');forest.putVisitor(neighbors[i]);continue}
      if(forest.companion===i){neighbors[i]??=newFriend(i===1?'w07':'w05');continue}
      const site=spot(stopsNow[i]);
      if(Math.hypot(site.x-me.x,site.z-me.z)>30){
        if(neighbors[i])neighbors[i].gone=true;
        continue;
      }
      const person=neighbors[i]??=newFriend(i===1?'w07':'w05');
      if(pair){
        const settled=advance(person,i,stopsNow[i],dt,clock,sky===2,pause,H,blocked);
        resting=resting&&settled;
        continue;
      }
      const side=i===1||bath?-1:1;
      const close=wander(person,site,i,side,i===1?.75:2.34,dt,t,sky)<2.4;
      if(close&&!person.wasNear){person.wv=1.2;if(!voice.quiet&&!pause&&!bath)toast(visitors[i]+'　'+(forest.greet(i)||['','這裡光線剛好。','你來得正好，幫我看看。'][i]))}
      person.wasNear=close;
    }
    const hear=both&&!pause&&!flight&&!aboard&&!me.diving&&neighbors.slice(1,3).length===2&&
      [1,2].every(i=>neighbors[i]&&!neighbors[i].gone&&Math.hypot(neighbors[i].x-me.x,neighbors[i].z-me.z)<8);
    const kind=!hear||((sea||sky===2)&&!resting)?-1:sky===2?2:sea?1:0;
    const bathTalk=bath&&!pause&&!flight&&!aboard&&!me.diving&&[friend,neighbors[2]].every(p=>p&&!p.gone&&Math.hypot(p.x-me.x,p.z-me.z)<8);
    if(panel.hidden)nearbyPair=bathTalk?3:kind;
    const speech=voice.tick(pause||!panel.hidden?-1:nearbyPair,dt);
    // 只讓正在說話和聽話的兩人接手目光。移動和受邀同行仍由原動作控制。
    for(const p of [friend,neighbors[1],neighbors[2]])if(p)p.converse=0;
    if(speech){
      const other=bathTalk?friend:neighbors[1],bud=neighbors[2];
      for(const p of [other,bud]){
        const partner=p===bud?other:bud;
        p.converse=(p===bud)===speech.startsWith('芽芽')?1:-1;
        p.glance=Math.sign(partner.x-p.x);
        if(!p.sit&&!p.moving)p.hd2=Math.atan2(partner.x-p.x,partner.z-p.z);
      }
    }
    murmur.hidden=!speech;
    if(speech&&murmur.dataset.line!==speech){murmur.dataset.line=speech;murmur.textContent=speech+'　›';murmur.setAttribute('aria-label',speech+'，點一下聽下去')}
    if(forest.caller===0){friend??=newFriend();forest.putVisitor(friend);return}
    if(forest.companion===0){friend??=newFriend();return}
    const dest=stopsNow[0];
    if(at!==dest){
      at=dest;greeted=false;
    }
    const p=sites[at];
    if(Math.hypot(p.x-me.x,p.z-me.z)>34){
      if(friend){friend.gone=true;friend.grp.visible=friend.sh.visible=false}
      greeted=false;return;
    }
    if(!friend)friend=newFriend();
    friend.grp.visible=friend.sh.visible=true;
    const d=wander(friend,p,0,1,at===0?.85:1.58,dt,t,sky);
    if(d<2.8&&!greeted&&!flight&&!pause){
      greeted=true;friend.wv=1.2;
      const line=sky===2?'雨停以前，陪我在這裡躲一下吧。':[
        '你看，左邊那隻羊總是先跑過來。','紅果子拿去松林烤，香味隔好遠都聞得到。','我早上都來聽水車，你也聽聽。','海邊那張椅子，傍晚坐最舒服。','', '足湯還熱著，我替你留了位子。','天亮以前，火就交給我顧吧。','','','從上面看，家裡的窗戶像星星一樣。'
      ][at]||'我在這裡留了個位子，陪我坐一會吧。';
      if(!voice.quiet&&!pause&&!bath)toast('小禾說「'+(forest.greet(0)||line)+'」');
      diary.met=forest.greet(0)||line;save();
    }
    if(d>7)greeted=false;
  }
  function tick(dt,t,h,free){
    const auto=[1,1,1,2,1,3,1,1][Math.floor(Date.now()/1200000)%8];
    const sky=weather||auto;
    forest.homeVisit(free&&!S.ent&&!flight&&!aboard);
    if(document.hidden||stars.on||journey)weatherFx.stop();else weatherFx.tick(dt,t,h,sky,me,S.seat);
    skyTick(t,h,sky,me.x,me.y,me.z);visit(t,h,sky,dt,free);mist.hidden=sky===1||me.diving;
    const tint=sky===2?'linear-gradient(#30456952,#38536a1c 70%,transparent)':'linear-gradient(#ced8db88,#edf2eb44 55%,transparent)';
    if(mist.dataset.sky!==String(sky)){mist.dataset.sky=sky;mist.style.background=tint}
    drops.visible=sky===2&&!me.diving;
    if(drops.visible){
      drops.position.set(me.x,me.y+3,me.z);
      for(let i=0;i<points.length;i+=6){
        points[i+1]-=dt*10;if(points[i+1]<-9)points[i+1]+=18;
        const x=me.x+points[i],z=me.z+points[i+2];
        const covered=(Math.abs(x-field.x)<1.73&&Math.abs(z-field.z)<1.36)||
          (Math.abs(x-shore.x)<1.73&&Math.abs(z-shore.z)<1.36);
        const length=covered&&points[i+1]+3<3.12?0:.16+(i%7)*.014;
        points[i+3]=points[i]-.11*length;points[i+4]=points[i+1]+length;points[i+5]=points[i+2];
      }
      geo.attributes.position.needsUpdate=true;
    }
    if(me.diving&&me.swim&&water.position.y-H(me.x,me.z)>2.05){
      const place=regions[sector(me.x,me.z)];
      if(!life.finds.includes(place)){life.finds.push(place);save();toast('記在山海見聞裡了 · '+place)}
    }
    world.tick(t,h,me.x,me.z);
    near=sites.findIndex(p=>Math.hypot(p.x-me.x,p.z-me.z)<p.radius);
    if(free&&!flight&&species[near]&&!seen.has(species[near])&&(near!==4||h>=18||h<6)){
      seen.add(species[near]);save();
    }
    if(!aboard){
      skiff.position.set(165,-.5+.046*Math.sin(t*1.9),46);
      skiff.rotation.y=.18;
    }
    land.tick(dt,t,h,free&&!flight&&!aboard);
    if(aboard)me.y+=water.position.y+.52;
    if(Math.hypot(me.x-165,me.z-35)<3)near=10;
    forest.tick(t,free&&!flight&&!aboard&&!S.ent&&!S.seat&&!me.swim&&!land.mode,[friend,neighbors[1],neighbors[2]]);
    contact=-1;
    if(free&&!flight&&!aboard&&!S.seat&&!S.menu&&!S.ent&&!S.talk&&!me.air&&!land.mode&&forest.near<0){
      let limit=2.78;
      const now=schedule(h);
      for(let n=0;n<3;n++){
        const who=n?neighbors[n]:friend;
        if(!who||who.gone||!(forest.caller===n||forest.companion===n||nearby(now[n],n)))continue;
        const d=Math.hypot(me.x-who.x,me.z-who.z);
        if(d<limit){limit=d;contact=n}
      }
    }
    const who=visitors[contact];
    talkLocal.set(...(contact<0?['']:forest.caller===contact?['home','迎接','迎接'+who]:forest.companion===contact?['walk','同行','同行中 · '+who]:['chat','聊聊','和'+who+'聊聊']));
    if(forest.near>=0)near=11;
    else if(forest.atHome&&near<0)near=12;
    const door=doors.findIndex(d=>Math.hypot(me.x-d.x,me.z-d.z)<1.72);
    if(door>=0)near=13+door;
    if(Math.hypot(me.x-HUT[0],me.z-HUT[1]-4)<1.9)near=17;
    stars.tick(dt,t);
    const show=flight||aboard||free&&near>=0&&!S.seat&&!S.menu&&!S.talk&&!S.ent&&!me.air;
    act.set(...(!show?['']:flight?['home','抵達','直接到家']:aboard?['shore','靠岸']:near===10?['boat','划船']:near===17?['scope','望遠鏡','看望遠鏡']:near>=13?['door','進屋','進入'+crafts[near-13][0]]:near===11?['eye','觀察','停下觀察']:near===12?['letter','家書','讀家書']:near===6&&!diary.fruit?['fire','添柴']:[...keys[near],stops[near][1]]));
  }
  return {open,close(){if(stars.on)stars.close();else if(journey)back();else close()},fly,tick,stars,view:()=>stars.view(),tap:()=>stars.wish(),
    get exploring(){return !!journey||stars.night},render(now){if(journey)journey.render(now);else stars.render(now)},
    get speed(){return [1,1.6,1.88][land.mode]},get rideMode(){return land.mode},get mounted(){return !!land.mode},
    get busy(){return !!journey||stars.night||!panel.hidden},get flying(){return !!flight||aboard},get sailing(){return aboard},
    hush:weatherFx.stop,dispose(){weatherFx.dispose();journey?.dispose();stars.dispose();forest.dispose();land.dispose();world.display(null,0,0,0);murmur.remove();style.remove();panel.remove();mist.remove();drops.removeFromParent();geo.dispose();drops.material.dispose()}};
}
