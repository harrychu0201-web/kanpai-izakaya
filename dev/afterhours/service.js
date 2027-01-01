// 店裡的人：服務員（走路、點餐、上菜）、廚師（吧台內）、熟客；餐點可以一口一口吃喝。
// 人是平面立繪，依觀看角度換正面／側面／背面；餐點是場景裡烘好光的模型（dev/afterhours/README.md）。
import * as T from 'three'
const {PI,sin,cos,abs,min,max,hypot,atan2}=Math,clamp=(v,a,b)=>max(a,min(v,b)),ease=u=>u*u*(3-2*u),pick=a=>a[Math.random()*a.length|0]
export const ITEMS=[
  {k:'beer',n:'生啤酒',r:.055,ideal:.19},{k:'sake',n:'熱清酒',r:.1,ideal:.2},{k:'yakitori',n:'烤雞串',r:.13,ideal:-.02},
  {k:'edamame',n:'毛豆',r:.092,ideal:-.2},{k:'karaage',n:'炸雞塊',r:.118,ideal:-.02},{k:'tamago',n:'玉子燒',r:.125,ideal:-.02}]
const STEPS={beer:5,sake:4,yakitori:6,edamame:6,karaage:5,tamago:4}
// 熟客：座位、立繪編號、面向。這些位子玩家不能坐
export const GUESTS=[[-1.1,3.4,0,PI],[-.47,3.42,1,PI],[.16,3.4,2,PI],[-1.1,5.7,3,PI],[-.47,5.72,4,PI],[2.72,4.39,5,PI/2],[5.25,3.77,6,-PI/2],[7.02,2.6,7,PI],[6.5,4.4,8,PI],[7.06,4.4,9,PI]]
const SAY={
  hello:['歡迎光臨～想吃點什麼？','外面雨很大吧，先喝點什麼？'],more:['要加點嗎？','來了～還要什麼？'],ok:['好的，馬上來～','收到～請稍等一下'],
  serve:['讓你久等了，慢用～','小心燙喔～','來了～趁熱吃'],nothing:['好，想到再叫我～'],full:['先慢慢吃，不夠再叫我～'],
  chefhi:['坐這裡剛好，想吃什麼？','今天的雞肉很新鮮喔'],chefok:['好，馬上烤！','稍等一下喔'],chefserve:['來，趁熱！','好了，請用～'],
  done:['好吃嗎？','吃得很乾淨耶～'],kanpai:['乾杯～！','喝！'],
  guest:['這串烤得剛剛好','再一杯就回家','雨好像還沒停','這個毛豆好香','今天終於下班了','下次找大家一起來','老闆今天心情很好耶','還要點什麼嗎？']}
export function service(o){
  const{P,scene,world,textures,material,groups,S,player,camera,canWalk,effects,renderer,fx,lit}=o
  const $=id=>document.getElementById(id),bubbles=$('talk'),menu=$('menu'),call=$('call')
  // ---- 立繪 ----
  const cell={staff:[7,3],guests:[10,3]}
  function person(sheet,h){
    const g=new T.PlaneGeometry(h*.8,h),tone=new Float32Array(16);g.translate(0,h/2,0)
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)tone[i*4+j]=Math.sqrt(lit[j]*(sheet==='staff'?.8:.72)*(i<2?1.12:.52)*(j===2?.9:1)/4)
    g.setAttribute('tone',new T.BufferAttribute(tone,4))
    const m=new T.Mesh(g,material({TEX:1,FIG:1,FLAT:1},textures['p_'+sheet],[1,0,0],{alphaToCoverage:true}));scene.add(m)
    const[a,b]=cell[sheet];let was=''
    m.show=(i,flip=false)=>{
      const id=i+(flip?'f':'');if(id===was)return;was=id
      const u=(i%a)/a,v=1-((i/a|0)+1)/b,e=.0008,l=flip?u+1/a-e:u+e,r=flip?u+e:u+1/a-e,uv=g.attributes.uv;uv.setXY(0,l,v+1/b-e);uv.setXY(1,r,v+1/b-e);uv.setXY(2,l,v+e);uv.setXY(3,r,v+e);uv.needsUpdate=true
    }
    m.at=(x,y,z)=>{m.position.copy(P(x,y,z));m.rotation.y=atan2(camera.position.x-x,camera.position.z+y)}
    return m
  }
  // ---- 對話泡泡 ----
  const talks=[]
  function say(who,text,sec=3,height=1.5){
    for(const t of talks)if(t.who===who)t.end=0
    const el=document.createElement('div');el.textContent=text;bubbles.appendChild(el);talks.push({who,el,end:sec,height,t:0})
  }
  const v3=new T.Vector3()
  function drawTalks(dt){
    for(let i=talks.length;i--;){
      const t=talks[i];t.t+=dt;if(t.t>t.end){t.el.remove();talks.splice(i,1);continue}
      v3.copy(P(t.who.x,t.who.y,(t.who.z||0)+t.height)).project(camera)
      const seen=v3.z<1&&abs(v3.x)<1.15,w=t.el.offsetWidth/2+8,high=(1-v3.y)/2*innerHeight<66,px=(v3.x+1)/2*innerWidth+(high?(v3.x>0?-1:1)*(w+.16*innerHeight):0) // 頭在畫面外時放旁邊，不蓋臉
      t.el.style.opacity=seen?min(1,t.t*6,(t.end-t.t)*4):0
      t.el.style.transform=`translate(${clamp(px,w,innerWidth-w)}px,${clamp((1-v3.y)/2*innerHeight,66,innerHeight*.6)}px) translate(-50%,-100%)`
    }
  }
  // ---- 餐點 ----
  const dishes=[],shade=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const p=c.getContext('2d'),g=p.createRadialGradient(32,32,6,32,32,32);g.addColorStop(0,'rgba(12,4,0,.62)');g.addColorStop(.6,'rgba(12,4,0,.34)');g.addColorStop(1,'rgba(12,4,0,0)');p.fillStyle=g;p.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
  function dish(k){
    const g=new T.Group(),at=S.origin[k];g.parts={};g.k=k;g.left=STEPS[k]
    for(const name in groups)if(name.startsWith(k+'/')){
      const part=new T.Group(),inner=new T.Group();inner.position.set(S.lo[0]-at[0],S.lo[1]-at[1],S.lo[2]-at[2]);inner.scale.setScalar(S.sc)
      for(const[geo,mat,order]of groups[name]){const m=new T.Mesh(geo,mat);m.frustumCulled=false;m.renderOrder=order;inner.add(m)}
      part.add(inner);part.visible=true;g.add(part);g.parts[name.slice(k.length+1)]=part
    }
    const r=ITEMS.find(i=>i.k===k).r,sh=new T.Mesh(new T.PlaneGeometry(r*2.7,r*2.7),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}));sh.position.z=.0015;sh.renderOrder=2;g.add(sh);g.shadow=sh
    if(k==='beer')level(g,1)
    return g
  }
  function level(g,v){const p=g.parts,h=.0845*(1-v);p.liquid.scale.z=max(.02,v);p.liquid.position.z=.0138*(1-p.liquid.scale.z);const f=.35+.65*v;p.foam.scale.z=f;p.foam.position.z=.099*(1-f)-h;p.foam.visible=p.liquid.visible=v>.01}
  const tables=S.rects.map((r,i)=>[...r,i>=S.rects.length-6?(i===S.rects.length-1?.925:1.03):.72]).filter(r=>min(r[2],r[3])>=.5)
  const inside=(r,x,y)=>abs(x-r[0])<r[2]/2&&abs(y-r[1])<r[3]/2
  function edge(seat){
    const s=seat.base||seat,f=[sin(s.yaw),cos(s.yaw)]
    for(let t=.1;t<.95;t+=.01)for(const r of tables)if(inside(r,s.x+f[0]*t,s.y+f[1]*t))return{t,z:r[4],s,f,r}
    return null
  }
  function slots(seat,keys){
    const e=edge(seat);if(!e)return null
    const{s,f,t,z,r}=e,right=[f[1],-f[0]],out=[],used=dishes.filter(d=>d.seat===seat&&d.visible).map(d=>[d.spot.x,d.spot.y,ITEMS.find(i=>i.k===d.k).r])
    for(const k of keys){
      const it=ITEMS.find(i=>i.k===k);let best=null,bs=1e9
      for(let lat=-.45;lat<=.451;lat+=.03)for(let dep=.09;dep<.3;dep+=.03){
        const x=s.x+f[0]*(t+dep)+right[0]*lat,y=s.y+f[1]*(t+dep)+right[1]*lat;if(!inside([r[0],r[1],r[2]-it.r*1.5,r[3]-.1],x,y)||z>1&&dep>.2)continue
        let c=abs(lat-it.ideal)*1.2+abs(dep-max(.13,it.r+.03))*1.5
        for(const[a,b,q]of S.stuff)c+=max(0,it.r+min(q,.12)-hypot(a-x,b-y))*40
        for(const[a,b,q]of used)c+=max(0,it.r+q+.01-hypot(a-x,b-y))*60
        if(c<bs){bs=c;best={x,y,z,yaw:s.yaw}}
      }
      if(!best)best={x:s.x+f[0]*(t+.14),y:s.y+f[1]*(t+.14),z,yaw:s.yaw}
      used.push([best.x,best.y,it.r]);out.push(best)
    }
    return out
  }
  // 動畫：所有搬動都是拿起、走弧線、放下
  const moves=[]
  const animate=(sec,step,end)=>moves.push({t:0,sec,step,end})
  function lay(d,seat,spot,from,delay){
    d.seat=seat;d.spot=spot;d.busy=true;d.shadow.visible=false
    const a=new T.Vector3(...from);d.position.copy(a);d.rotation.set(0,0,-spot.yaw)
    animate(delay,()=>d.position.copy(a),()=>animate(.62,u=>{const e=ease(u);d.position.set(a.x+(spot.x-a.x)*e,a.y+(spot.y-a.y)*e,a.z+(spot.z-a.z)*e+.17*sin(u*PI));d.scale.setScalar(.86+.14*e)},()=>{d.position.set(spot.x,spot.y,spot.z);d.scale.setScalar(1);d.shadow.visible=true;d.busy=false;fx('put')}))
  }
  const mouth=(far,down)=>{const c=cos(player.pitch);return new T.Vector3(player.x+sin(player.yaw)*c*far,player.y+cos(player.yaw)*c*far,player.h+sin(player.pitch)*far-down)}
  const local=(d,p)=>{const a=-d.rotation.z,x=p.x-d.position.x,y=p.y-d.position.y;return new T.Vector3(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),p.z-d.position.z)}
  const swing=(u,a,b,c,d)=>ease(clamp(u<b?(u-a)/(b-a):u>c?1-(u-c)/(d-c):1,0,1)) // a→b 升起，c→d 放回
  const AX=new T.Vector3(1,0,0),q=new T.Quaternion(),q0=new T.Quaternion(),tmp=new T.Vector3()
  // 把餐點的幾個零件拿到嘴邊：咬下去那一刻 hide 不見，剩下的放回原位
  function lift(d,parts,{far=.2,down=.1,tilt=0,sec=1.25,hide=[],snd,pivot=[0,0,0]},end){
    d.busy=true;let bit=false;const pv=new T.Vector3(...pivot)
    animate(sec,u=>{
      const e=swing(u,0,.4,.62,1),to=local(d,mouth(far,down)).sub(pv);q.setFromAxisAngle(AX,swing(u,.16,.36,.58,.74)*tilt);tmp.copy(pv).applyQuaternion(q)
      for(const p of parts){p.quaternion.copy(q);p.position.set(to.x*e+pv.x-tmp.x,to.y*e+pv.y-tmp.y,to.z*e+pv.z-tmp.z+.03*sin(e*PI))}
      if(u>.46&&!bit){bit=true;hide.forEach(h=>h.visible=false);if(snd)fx(snd)}
    },()=>{for(const p of parts){p.quaternion.identity();p.position.set(0,0,0)}d.busy=false;end&&end()})
  }
  function bite(d){
    if(d.busy||!d.left)return false
    const p=d.parts,n=STEPS[d.k]-d.left;d.left--
    const after=()=>{if(!d.left)finished(d)}
    if(d.k==='beer'){ // 整杯拿起來喝，靠近嘴邊液面才往下
      const a=1-n/5,b=1-(n+1)/5,pv=new T.Vector3(0,0,.07);let on=false;d.busy=true;d.shadow.visible=false;q0.setFromAxisAngle(new T.Vector3(0,0,1),-d.spot.yaw);const base=q0.clone()
      animate(1.75,u=>{
        const e=swing(u,0,.38,.66,1),m=mouth(.29,.11);AX.set(cos(player.yaw),-sin(player.yaw),0);q.setFromAxisAngle(AX,swing(u,.18,.38,.62,.78)*.8);AX.set(1,0,0);tmp.copy(pv).applyQuaternion(q)
        d.quaternion.copy(q).multiply(base);d.position.set(d.spot.x+(m.x-d.spot.x)*e-tmp.x,d.spot.y+(m.y-d.spot.y)*e-tmp.y,d.spot.z+.07+(m.z-d.spot.z-.07)*e+.03*sin(e*PI)-tmp.z)
        level(d,a+(b-a)*clamp((u-.38)/.24,0,1));if(u>.4&&!on){on=true;fx('sip')}
      },()=>{d.quaternion.copy(base);d.position.set(d.spot.x,d.spot.y,d.spot.z);d.shadow.visible=true;d.busy=false;fx('put');after()})
      if(d.seat.elder)setTimeout(()=>say(o.elder,pick(SAY.kanpai),2.2,1.2),450)
    }else if(d.k==='sake'){
      lift(d,[p.cup,p.liquid],{far:.25,down:.1,tilt:1,sec:1.4,snd:'sip',hide:[p.liquid],pivot:[.045,-.03,.03]},()=>{
        if(!d.left){after();return}
        d.busy=true;let on=false;const M=new T.Vector3(-.055,.02,.155),D=new T.Vector3(.03,-.028,.066)
        animate(1.8,u=>{ // 自己再倒一杯：壺口對著杯子
          const e=swing(u,0,.3,.74,1),r=1.85*swing(u,.2,.42,.66,.84);p.bottle.rotation.set(0,r,0);tmp.copy(M).applyEuler(p.bottle.rotation)
          p.bottle.position.copy(M).lerp(D,e).sub(tmp);p.bottle.position.z+=.045*sin(e*PI)
          if(u>.42&&!on){on=true;fx('pour');p.liquid.visible=true}
          if(on)p.liquid.position.z=-.018*(1-clamp((u-.42)/.24,0,1))
        },()=>{p.bottle.rotation.set(0,0,0);p.bottle.position.set(0,0,0);p.liquid.position.set(0,0,0);d.busy=false;fx('put')})
      })
    }else if(d.k==='yakitori'){
      const s=n>>1,half=n%2?'b':'a';lift(d,[p['s'+s],p[`s${s}a`],p[`s${s}b`]],{far:.27,down:.12,snd:'bite',hide:[p[`s${s}${half}`]]},after)
    }else lift(d,[p[n]],{far:.25,down:.11,sec:1.1,snd:{karaage:'crunch',edamame:'pop',tamago:'bite'}[d.k],hide:[p[n]]},after)
    return true
  }
  function finished(d){
    d.seat.eaten=(d.seat.eaten||0)+1
    if(!dishes.some(x=>x.seat===d.seat&&x.left)){const w=d.seat.bar?chef:waiter;if(hypot(w.x-player.x,w.y-player.y)<3)setTimeout(()=>say(w,pick(SAY.done),2.6,d.seat.bar?1.5:1.52),700)}
  }
  const clear=f=>{for(let i=dishes.length;i--;)if(f(dishes[i])){world.remove(dishes[i]);dishes.splice(i,1)}}
  // ---- 走路找路 ----
  const G=.15,nx=Math.ceil((S.room[1]-S.room[0])/G),ny=Math.ceil((S.room[3]-S.room[2])/G),grid=new Uint8Array(nx*ny),X=i=>S.room[0]+(i+.5)*G,Y=j=>S.room[2]+(j+.5)*G
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)grid[j*nx+i]=canWalk(X(i),Y(j))?1:0
  const cellOf=(x,y)=>{let b=-1,s=9;const ci=Math.floor((x-S.room[0])/G),cj=Math.floor((y-S.room[2])/G);for(let j=max(0,cj-4);j<=min(ny-1,cj+4);j++)for(let i=max(0,ci-4);i<=min(nx-1,ci+4);i++)if(grid[j*nx+i]){const d=hypot(X(i)-x,Y(j)-y);if(d<s){s=d;b=j*nx+i}}return b}
  function flood(x,y){ // 從服務員出發到每一格的距離
    const dist=new Float32Array(nx*ny).fill(1e9),from=new Int32Array(nx*ny).fill(-1),s=cellOf(x,y);if(s<0)return{dist,from};dist[s]=0;let q=[s]
    while(q.length){const n=[];for(const c of q){const ci=c%nx,cj=c/nx|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const i=ci+a,j=cj+b;if(i<0||j<0||i>=nx||j>=ny)continue;const k=j*nx+i;if(!grid[k]||a&&b&&!(grid[cj*nx+i]&&grid[j*nx+ci]))continue;const d=dist[c]+hypot(a,b);if(d<dist[k]-1e-4){dist[k]=d;from[k]=c;n.push(k)}}}q=n}
    return{dist,from}
  }
  const clearLine=(a,b)=>{const n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.06);for(let i=1;i<n;i++)if(!canWalk(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true}
  function route(from,x,y){
    const f=flood(from.x,from.y);let c=cellOf(x,y);if(c<0||f.dist[c]>1e8)return null
    const p=[];for(let k=c;k>=0;k=f.from[k])p.push([X(k%nx),Y(k/nx|0)]);p.reverse();p[0]=[from.x,from.y]
    const s=[p[0]];for(let i=0;i<p.length-1;){let j=p.length-1;while(j>i+1&&!clearLine(p[i],p[j]))j--;s.push(p[j]);i=j}
    return s.slice(1)
  }
  // ---- 服務員 ----
  const HOME=[1.5,5.75],waiter={x:HOME[0],y:HOME[1],z:0,mode:'idle',path:null,wait:3,tray:[],face:0,step:0}
  const fig=person('staff',1.5)
  function go(x,y,then){waiter.path=route(waiter,x,y);waiter.then=then;if(!waiter.path){waiter.path=[];}}
  function beside(seat){ // 桌邊最好站的位置：在玩家前方、看得到、走得到
    const e=edge(seat),s=seat.base||seat,f=flood(waiter.x,waiter.y);let best=null,bs=1e9;if(!e)return null
    const tx=s.x+e.f[0]*(e.t+.15),ty=s.y+e.f[1]*(e.t+.15)
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const k=j*nx+i;if(f.dist[k]>1e8)continue
      const x=X(i),y=Y(j),d=hypot(x-seat.x,y-seat.y);if(d<1.25||d>3)continue
      const a=abs(atan2(sin(atan2(x-s.x,y-s.y)-s.yaw),cos(atan2(x-s.x,y-s.y)-s.yaw)))
      const c=abs(d-2.05)+max(0,a-.55)*1.6+hypot(x-tx,y-ty)*.3+(GUESTS.some(g=>hypot(g[0]-x,g[1]-y)<.55)?1:0)+(blocked(s,x,y)?1.2:0)
      if(c<bs){bs=c;best=[x,y]}
    }
    return best
  }
  const sight=o.sight,blocked=(s,x,y)=>sight.some(([a,b,c,d])=>{for(let t=.1;t<.95;t+=.05){const u=s.x+(x-s.x)*t,v=s.y+(y-s.y)*t;if(u>a&&u<b&&v>c&&v<d)return true}return false})
  // ---- 廚師：在吧台裡左右移動 ----
  const chef={x:4,y:4.3,z:.48,to:4.3,mode:'work',t:0,talk:0},cook=person('staff',1.5)
  const sparks=[];for(let i=0;i<7;i++)sparks.push(o.sprite(o.spark,4,4,1,.02,0))
  // ---- 點餐流程 ----
  let order=null,choice=[]
  const seated=()=>o.seat()
  function open(w,seat){
    choice=[];order={w,seat,mode:'menu'};menu.hidden=false;o.wake();document.body.classList.add('ordering');refresh()
  }
  function shut(){menu.hidden=true;document.body.classList.remove('ordering')}
  const thumbs={}
  function refresh(){for(const b of menu.querySelectorAll('[data-k]'))b.setAttribute('aria-pressed',String(choice.includes(b.dataset.k)));$('order').textContent=choice.length?`就點這 ${choice.length} 樣`:'先不用'}
  function summon(){
    const seat=seated();if(!seat||order)return
    if(dishes.filter(d=>d.seat===seat&&d.left).length>=3){say(seat.bar?chef:waiter,pick(SAY.full),2.6);return}
    const first=!seat.greeted;seat.greeted=true
    if(seat.bar){order={w:chef,seat,mode:'come'};chef.to=clamp(seat.y,4.15,6.3);chef.mode='come';chef.line=first?pick(SAY.chefhi):pick(SAY.more);return}
    const spot=beside(seat);if(!spot)return
    order={w:waiter,seat,mode:'come'};waiter.mode='order'
    go(...spot,()=>{if(!order||order.seat!==seated()){cancel();return}say(waiter,first?pick(SAY.hello):pick(SAY.more),3.4,1.52);waiter.happy=1.6;open(waiter,seat)})
  }
  function cancel(){shut();if(order&&order.mode!=='serve'){order=null;waiter.mode='back';go(...HOME,()=>waiter.mode='idle');if(chef.mode!=='cook')chef.mode='work'}}
  function confirm(){
    if(!order)return;const{w,seat}=order;shut()
    if(!choice.length){say(w,pick(SAY.nothing),2.4,1.52);cancel();return}
    const keys=choice.slice();order={w,seat,keys,mode:'serve'};clear(d=>d.seat!==seat||!d.left);fx('pen')
    if(w===chef){say(chef,pick(SAY.chefok),2.6);chef.mode='cook';chef.t=0;return}
    say(waiter,pick(SAY.ok),2.4,1.52);waiter.happy=1
    setTimeout(()=>{waiter.mode='fetch';go(...HOME,()=>{waiter.mode='pick';waiter.wait=1.3})},900)
  }
  function deliver(from,w){
    const{seat,keys}=order,spots=slots(seat,keys)
    keys.forEach((k,i)=>{const d=w===waiter?waiter.tray[i]:dish(k);if(w===chef){world.add(d);d.scale.setScalar(.86)}dishes.push(d);lay(d,seat,spots[i],w===waiter?d.position.toArray():from,i*.42+.05)})
    waiter.tray=w===waiter?[]:waiter.tray;order=null
    // 菜放下來時順勢低頭看一眼（玩家正在轉頭就不動）
    const c=spots.reduce((a,b)=>[a[0]+b.x/spots.length,a[1]+b.y/spots.length],[0,0]),z=spots[0].z,want=Math.atan2(z-seat.h,hypot(c[0]-seat.x,c[1]-seat.y))+.2,a=player.pitch
    if(seated()===seat&&a>want)animate(1.3,u=>{if(!o.turning()&&seated()===seat)player.pitch=max(want,a+(want-a)*ease(u))})
  }
  for(const it of ITEMS){const b=document.createElement('button');b.dataset.k=it.k;b.innerHTML=`<img alt=""><span>${it.n}</span>`;$('dishes').appendChild(b)
    b.onclick=()=>{const i=choice.indexOf(it.k),room=3-dishes.filter(d=>d.seat===order?.seat&&d.left).length;if(i>=0)choice.splice(i,1);else if(choice.length<room)choice.push(it.k);else{choice.shift();choice.push(it.k)}refresh();fx('tap');o.wake()}}
  $('order').onclick=()=>{o.wake();confirm()};call.onclick=()=>{o.wake();o.audio();summon()}
  // ---- 點畫面吃東西 ----
  function tap(px,py){
    const seat=seated();if(!seat||!menu.hidden)return false;let best=null,s=1e9
    for(const d of dishes){if(d.seat!==seat||!d.left)continue;const z=d.k==='beer'||d.k==='sake'?.06:.02;v3.copy(P(d.position.x,d.position.y,d.position.z+z)).project(camera);if(v3.z>1)continue
      const e=hypot((v3.x+1)/2*innerWidth-px,(1-v3.y)/2*innerHeight-py),r=max(46,ITEMS.find(i=>i.k===d.k).r/hypot(d.position.x-player.x,d.position.y-player.y,d.position.z-player.h)*innerHeight/2/Math.tan(camera.fov*PI/360)*1.25);if(e<r&&e/r<s){s=e/r;best=d}}
    return best?(bite(best),o.ate(),true):false
  }
  // ---- 熟客 ----
  const guests=GUESTS.map(([x,y,i,yaw],n)=>{const f=person('guests',1.2),q={x,y,z:i===5||i===6?.45:.4,i,yaw,f,ph:n*1.7,laugh:0,talk:0};return q})
  let nextTalk=2,nextSay=6,roam=14
  const facing=(w,dx,dy)=>{ // 正面 f、側面 s（flip）、背面 b
    const cx=player.x-w.x,cy=player.y-w.y,c=hypot(cx,cy)||1,d=(dx*cx+dy*cy)/c,side=(dx*cy-dy*cx)/c
    return{d,flip:side<0}
  }
  effects.push((t,dt)=>{
    for(let i=moves.length;i--;){const m=moves[i];m.t+=dt;const u=min(1,m.t/max(m.sec,.001));m.step(u);if(u===1){moves.splice(i,1);m.end&&m.end()}}
    // 服務員
    let moving=false,dx=0,dy=0
    if(waiter.path&&waiter.path.length){
      const[x,y]=waiter.path[0];dx=x-waiter.x;dy=y-waiter.y;const d=hypot(dx,dy),near=hypot(player.x-waiter.x,player.y-waiter.y)<.62&&!seated()&&(player.x-waiter.x)*dx+(player.y-waiter.y)*dy>0
      if(near&&(waiter.stuck=(waiter.stuck||0)+dt)<2){dx/=d||1;dy/=d||1}
      else{const s=min(d,1.5*dt);if(d<.03)waiter.path.shift();else{dx/=d;dy/=d;waiter.x+=dx*s;waiter.y+=dy*s;moving=true;waiter.dir=[dx,dy]}if(!near)waiter.stuck=0}
    }else if(waiter.path){waiter.path=null;const f=waiter.then;waiter.then=null;f&&f()}
    if(waiter.mode==='pick'&&(waiter.wait-=dt)<0){
      waiter.tray=order.keys.map(k=>{const d=dish(k);d.scale.setScalar(.86);d.shadow.visible=false;world.add(d);return d});fx('put')
      const spot=beside(order.seat);waiter.mode='carry';go(...(spot||HOME),()=>{say(waiter,pick(SAY.serve),3,1.52);waiter.happy=1.4;deliver(null,waiter);waiter.mode='serve';setTimeout(()=>{if(waiter.mode==='serve'){waiter.mode='back';go(...HOME,()=>waiter.mode='idle')}},2300)})
    }
    if(waiter.mode==='idle'&&(roam-=dt)<0){ // 沒事時去熟客那桌走走
      roam=16+Math.random()*12;waiter.mode='roam';const g=pick([[.95,3.5],[.95,5.35],[6.1,3.3],[1.4,1.6]]);go(...g,()=>{const q=guests.reduce((a,b)=>hypot(a.x-waiter.x,a.y-waiter.y)<hypot(b.x-waiter.x,b.y-waiter.y)?a:b);q.laugh=1.6;waiter.happy=1.6;setTimeout(()=>{if(waiter.mode==='roam'){waiter.mode='back';go(...HOME,()=>waiter.mode='idle')}},2600)})
    }
    waiter.happy=max(0,(waiter.happy||0)-dt);const tray=waiter.tray.length>0,sheet=tray?4:0
    if(moving)waiter.step+=dt*5.2;const foot=waiter.step%2|0
    const look=facing(waiter,...(moving?dx?[dx,dy]:[0,1]:[player.x-waiter.x,player.y-waiter.y].map(v=>v/(hypot(player.x-waiter.x,player.y-waiter.y)||1)))),view=!moving||look.d>.62?'f':look.d<-.66?'b':'s'
    if(view==='f')fig.show(moving?sheet+1+foot:waiter.happy>0&&(t*5|0)%3?sheet+3:sheet);else if(view==='b')fig.show(12+foot);else fig.show((tray?10:8)+foot,look.flip)
    fig.at(waiter.x,waiter.y,moving?.018*abs(sin(waiter.step*PI)):0)
    if(tray){const rx=cos(player.yaw),ry=-sin(player.yaw),cx=player.x-waiter.x,cy=player.y-waiter.y,c=hypot(cx,cy)||1,rX=-cy/c,rY=cx/c,sx=view==='s'?(look.flip?-1:1)*.275:0,n=waiter.tray.length
      waiter.tray.forEach((d,i)=>{const l=sx+(i-(n-1)/2)*(view==='s'?.13:.2),f=view==='b'?-.16:.13;d.visible=view!=='b';d.position.set(waiter.x+rX*l+cx/c*f,waiter.y+rY*l+cy/c*f,.505+(moving?.018*abs(sin(waiter.step*PI)):0));d.rotation.z=-atan2(-cx,-cy)})}
    // 廚師
    const cd=chef.to-chef.y;if(abs(cd)>.02)chef.y+=clamp(cd,-dt*.9,dt*.9)
    chef.t+=dt;let frame=14
    if(chef.mode==='come'){frame=18;if(abs(cd)<.05){chef.mode='ask';chef.t=0;if(order&&order.seat===seated()){say(chef,chef.line,3.4);open(chef,order.seat)}else cancel()}}
    else if(chef.mode==='ask')frame=chef.t<1.5?17:14
    else if(chef.mode==='cook'){frame=15+((t*5|0)%2);if(!chef.siz){chef.siz=true;fx('sizzle')}if(chef.t>4.2){chef.siz=false;chef.mode='hand';chef.t=0;say(chef,pick(SAY.chefserve),2.8);const a=atan2(order.seat.x-chef.x,order.seat.y-chef.y);deliver([chef.x+sin(a)*.3,chef.y+cos(a)*.3,1.3],chef)}}
    else if(chef.mode==='hand'){frame=17;if(chef.t>2){chef.mode='work';chef.t=0}}
    else{frame=(chef.t%9)<5?15+((t*3.2|0)%2):14;if(chef.t>11){chef.t=0;if(!seated()?.bar)chef.to=3.8+Math.random()*2.2}}
    cook.show(frame);cook.at(chef.x,chef.y,chef.z+(abs(cd)>.05?.02*abs(sin(t*9)):.006*sin(t*2.2)))
    const hot=chef.mode==='cook'||frame===15||frame===16
    sparks.forEach((s,i)=>{const k=(t*.55+i/7)%1;s.position.copy(P(chef.x+.1*sin(i*9+t),chef.y-.25*cos(i*5),1.2+k*.55));s.material.opacity=hot?.9*sin(k*PI):0})
    // 熟客
    if((nextTalk-=dt)<0){nextTalk=1.6+Math.random()*2.6;const q=pick(guests);q.talk=1.5;if(Math.random()<.5)for(const g of guests)if(hypot(g.x-q.x,g.y-q.y)<1.4)g.laugh=.9+Math.random()*.9}
    if((nextSay-=dt)<0){nextSay=7+Math.random()*7;const near=guests.filter(g=>hypot(g.x-player.x,g.y-player.y)<3.4);if(near.length&&!order){const q=pick(near);q.talk=2;say(q,pick(SAY.guest),2.8,1.24)}}
    for(const g of guests){
      g.talk=max(0,g.talk-dt);g.laugh=max(0,g.laugh-dt);const l=facing(g,sin(g.yaw),cos(g.yaw)),open=g.laugh>0||g.talk>0&&(t*6+g.ph|0)%2
      if(l.d>.45)g.f.show((open||g.i===0?10:0)+g.i);else g.f.show(20+g.i,l.flip)
      g.f.at(g.x,g.y,g.z+(g.laugh>0?.012*abs(sin(t*11+g.ph)):0));g.f.rotation.z=.018*sin(t*.7+g.ph);g.f.scale.y=1+.007*sin(t*1.9+g.ph)
    }
    const seat=seated();call.hidden=!seat||!!order||!menu.hidden||!edge(seat)
    if(order&&order.mode!=='serve'&&order.seat!==seat)cancel()
    drawTalks(dt)
  })
  // 菜單小圖直接拍模型
  function snap(){
    const px=160,rt=new T.WebGLRenderTarget(px,px,{samples:4}),sc=new T.Scene(),w=new T.Group(),cam=new T.PerspectiveCamera(26,1,.05,5),buf=new Uint8Array(px*px*4),back=new T.Color();w.rotation.x=-PI/2;sc.add(w)
    renderer.getClearColor(back);const ba=renderer.getClearAlpha();renderer.setClearColor(0,0)
    ITEMS.forEach((it,i)=>{
      const d=dish(it.k);d.shadow.visible=false;d.position.set(-.3,0,.72);d.rotation.z=.5;w.add(d);const tall=it.k==='beer'||it.k==='sake',k=tall?.42:it.r*4.1
      cam.position.copy(P(-.3,-k*.82,.72+k*(tall?.62:.72)));cam.lookAt(P(-.3,0,tall?.785:.735));renderer.setRenderTarget(rt);renderer.clear();renderer.render(sc,cam);renderer.readRenderTargetPixels(rt,0,0,px,px,buf);w.remove(d)
      const c=document.createElement('canvas');c.width=c.height=px;const q=c.getContext('2d'),im=q.createImageData(px,px);for(let y=0;y<px;y++)im.data.set(buf.subarray((px-1-y)*px*4,(px-y)*px*4),y*px*4);q.putImageData(im,0,0);menu.querySelectorAll('img')[i].src=c.toDataURL()
    })
    renderer.setRenderTarget(null);renderer.setClearColor(back,ba);rt.dispose()
  }
  snap()
  const where=k=>{const d=dishes.find(d=>d.k===k&&d.left);v3.copy(P(d.position.x,d.position.y,d.position.z+.05)).project(camera);return[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight]}
  window.AH={dishes,where} // tools/check_game.py 用
  return{tap,summon,cancel,waiter,chef,guests,dishes,slots,edge,beside,get order(){return order},confirm}
}
