let last, elapsed=0
const $=id=>document.getElementById(id)
const cat=$('cat'), stick=$('stick'), mug=$('mug'), words=$('words')
const pen=$('props').getContext('2d')
const seats=new Map([[0,{item:null,ready:0}]])
let held=null, remote=null, paired=false, mine=null, theirs=null
let mealAt=-99,meal=null, nextLine=16, line=0, bubbleTimer,hintTimer
const introduced=new Set()
const lines=['雨聲真好聽啊。','今天也辛苦啦。','坐一會兒，慢慢來。','這裡的位子，還是最舒服。','炭火還暖著呢。']
function hint(text,ms=2400){
  clearTimeout(hintTimer)
  $('hint').textContent=text
  $('hint').style.opacity=1
  hintTimer=setTimeout(()=>$('hint').style.opacity=0,ms)
}
function say(text,friend=false){
  clearTimeout(bubbleTimer)
  words.textContent=text
  words.style.left=friend?'62%':'36%'
  words.style.opacity=1
  bubbleTimer=setTimeout(()=>words.style.opacity=0,3000)
  nextLine=elapsed+30+Math.random()*24
}
function receive({self,hands,event}){
  const joined=hands.length===2
  if(joined!==paired){
    hint(joined?'朋友入座了，點貓咪打招呼':'朋友先回去了')
    theirs=null
  }
  paired=joined
  cat.hidden=!paired
  held=hands[self]
  remote=hands[1-self]||null
  if(!event)return
  const local=event.id===self
  const {action,item}=event
  const motion={action,item,at:elapsed}
  if(local)mine=motion
  else theirs=motion
  if(action==='eat'||action==='put'||action==='give')$('hint').style.opacity=0
  if(action==='pass'){
    if(local)theirs={action:'received',item,at:elapsed-.5}
    else mine=null
    hint(local?'分給朋友了':'朋友分給你的，點一下嚐嚐')
  }else if(action==='give'){
    const cycle=(elapsed+clockOffset)%46
    if(cycle>1.5&&cycle<11.4)postponeUntil=elapsed+11.4-cycle
    if(cycle>26.5&&cycle<36.4)postponeUntil=elapsed+36.4-cycle
    mealAt=elapsed
    meal=item
    nextLine=elapsed+40
    setTimeout(()=>say(item==='bean'?'嗯，毛豆很甜呢。':'這串烤得剛剛好！'),2020)
  }else if(action==='talk')say(lines[(event.line??line++)%lines.length])
  else if(action==='wave')say(local?'跟朋友打了招呼':'嗨，一起坐吧！',true)
  else if(local && held && !introduced.has(held)){
    introduced.add(held)
    hint(held==='tea'?'再點一下喝茶':'再點一下吃，或點'+(paired?'朋友、':'')+'老伯分享',1900)
  }
}
const network=document.documentElement.dataset.room==='yes'
let key,stream,clockOffset=0
// Skip an overlapping sip rather than switching the object mid-gesture.
let postponeUntil=-1
function teaTime(t){
  if(t<postponeUntil)return 0
  t+=clockOffset
  return t%46-(t%46>22?25:0)
}
function connect(){
  stream=new EventSource('events')
  stream.onmessage=e=>{
    const msg=JSON.parse(e.data)
    if(msg.full){
      stream.close()
      hint('這桌坐滿了，空位後重新整理再入座',60000)
    }else if(msg.key){key=msg.key;clockOffset=msg.age-elapsed}
    else receive(msg)
  }
  stream.onerror=()=>{key=null;hint('正在重新連線…')}
}
if(network){
  connect()
  window.addEventListener('pagehide',()=>stream.close())
  window.addEventListener('pageshow',e=>{if(e.persisted)connect()})
}
async function move(action){
  if(network){
    if(!key)return hint('尚未入座')
    try{
      const r=await fetch('move',{method:'POST',headers:{'X-Seat':key,'X-Move':action}})
      if(!r.ok)hint(action==='pass'?'等朋友空出手再遞吧':'稍等一下')
    }catch{hint('連線暫時中斷')}
  }else{
    const event=moveTable(seats,0,action)
    if(event)receive({self:0,hands:[seats.get(0).item],event})
    else if(action==="give")hint("等老伯吃完再遞吧")
  }
}

// Art coordinates remain in the original 1688 × 780 scene even when looking around.
const origins={bean:[503,645],skewer:[739,703],tea:[971,711]}
const near=(x,y,a,b,w,h)=>Math.abs(x-a)<w&&Math.abs(y-b)<h
let down,pan=0,started=false
function look(amount){
  pan=Math.max(-1,Math.min(1,amount))
  const scale=1+.24*Math.abs(pan)
  surface.style.transform='translateX('+pan*11.9+'%) scale('+scale+')'
}
function point(e){
  const rect=surface.getBoundingClientRect()
  return [(e.clientX-rect.left)*1688/rect.width,(e.clientY-rect.top)*780/rect.height]
}
function activate(x,y){
  const elder=near(x,y,617,373,133,162)
  const friend=paired&&near(x,y,1046,371,129,167)
  const food=near(x,y,500,664,123,91)?'bean':
    near(x,y,735,700,109,79)||near(x,y,838,538,109,70)?'skewer':
    near(x,y,971,706,69,72)?'tea':null
  if(held){
    if(held!=='tea'&&(elder||friend))return move(elder?'give':'pass')
    if(y<300)return move('put')
    return move('eat')
  }
  if(elder)return move('talk')
  if(friend)return move('wave')
  if(food)return move(food)
  if(pan)return look(0)
  if(started)toggleSound()
  hint(enabled?'點烤串、毛豆或綠茶，左右滑動看看':'環境音已關閉')
}
surface.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  surface.setPointerCapture(e.pointerId)
  down={x:e.clientX,y:e.clientY,pan,id:e.pointerId,drag:false}
  if(!started&&!enabled)toggleSound()
})
surface.addEventListener('pointermove',e=>{
  if(!down||e.pointerId!==down.id)return
  const dx=e.clientX-down.x
  if(Math.abs(dx)>13)down.drag=true
  if(down.drag)look(down.pan+dx/surface.offsetWidth*3)
})
surface.addEventListener('pointerup',e=>{
  if(!down||down.id!==e.pointerId)return
  if(!down.drag&&Math.abs(e.clientY-down.y)<22)activate(...point(e))
  else if(Math.abs(pan)<.12)look(0)
  started=true
  down=null
})
surface.onpointercancel=()=>{down=null;started=true}
surface.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')look(e.key==='ArrowLeft'?1:-1)
  if(e.key==='Escape')look(0)
  if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleSound();started=true}
}

function oval(x,y,w,h,color){
  pen.fillStyle=color
  pen.beginPath()
  pen.ellipse(x,y,w,h,0,0,PI*2)
  pen.fill()
}
function shape(d,color,edge='#512b16',width=2.5){
  const p=new Path2D(d)
  pen.fillStyle=color
  pen.fill(p)
  pen.strokeStyle=edge
  pen.lineWidth=width
  pen.stroke(p)
}
function glaze(a,b,c){
  const g=pen.createLinearGradient(-39,0,39,0)
  g.addColorStop(0,a);g.addColorStop(.39,b);g.addColorStop(1,c)
  return g
}
function teaCup(tilt){
  shape('M-39 -32 Q-37 25 -28 35 Q0 48 28 35 Q37 25 39 -32Z',glaze('#454528','#909665','#454828'))
  shape('M-36 -13 Q0 0 36 -13L35 -6Q0 7 -35 -6Z','#d6c28c','#c1a771',1)
  oval(0,-32,40,13-tilt*8,'#e1cb98')
  oval(0,-32,36,10-tilt*7,'#384120')
  oval(-6,-30,26,6-tilt*4,'#8d9129')
  oval(-15,-33,10,1.6,'#ecd986')
  for(let i=0;i<3;i++){
    pen.strokeStyle='rgba(255,238,194,.24)'
    pen.lineWidth=1.8
    pen.beginPath()
    for(let j=0;j<29;j++)pen.lineTo((i-1)*13+4*sin(elapsed*2+j*.15+i),-44-j*1.55)
    pen.stroke()
  }
}
function pod(open){
  pen.save()
  pen.rotate(-.33)
  for(const side of [-1,1]){
    pen.save()
    pen.scale(1,side)
    pen.translate(0,open*17)
    shape('M-59 0 Q-49 21 -29 18 Q-12 26 4 18 Q33 22 56 -5 Q24 5 -2 0 Q-40 -5 -59 0',
      glaze('#5b5c12','#99a332','#596113'),'#49490c')
    pen.restore()
  }
  for(let i=-1;i<=1;i++){
    oval(i*30,-Math.abs(i)*2-open*(20-i*9),13,11,open>.25?'#c7cb51':'#959933')
    oval(i*30-3,-6-open*(20-i*9),6,2,'#d3cd5c')
  }
  pen.restore()
}
function prop(item,x,y,size,angle,progress=0,hand=false){
  pen.save()
  pen.translate(x,y);pen.scale(size,size);pen.rotate(angle)
  if(item==='tea')teaCup(progress)
  if(item==='bean')pod(progress)
  if(item==='skewer'&&stick.naturalWidth){
    pen.save()
    pen.beginPath()
    pen.rect(-40,-125+Math.floor(progress*3)*54,80,280)
    pen.clip()
    pen.filter='brightness(.86) saturate(1.25)'
    pen.drawImage(stick,-32,-125,64,240)
    pen.restore()
  }
  if(hand){
    pen.translate(item==='bean'?31:0,item==='skewer'?86:12)
    pen.rotate(-angle*.6)
    shape('M-6 5 Q-9 -9 6 -8 Q27 -13 40 4 L92 85 L15 113 L-12 44 Q-22 29 -6 5',
      glaze('#ac6130','#e8a460','#a95d33'))
    shape('M26 20 Q18 -11 -3 -12 Q-25 -15 -22 -2 Q-19 8 -6 14 L4 28',
      '#edb170')
    shape('M-10 57 Q27 72 57 37 L170 181 L16 216Z','#344054')
  }
  pen.restore()
}
function drawTable(t){
  pen.clearRect(0,0,1688,780)
  if(t>nextLine&&!held&&!remote&&t-mealAt>4)say(lines[line++%lines.length])
  const age=m=>m?t-m.at:99
  const own=age(mine),peer=age(theirs)
  const [tx,ty]=origins.tea
  oval(tx,ty+30,51,17,'#281004a6')
  if(held!=='tea'&&!(mine?.item==='tea'&&own<1.3))prop('tea',tx,ty,.99,0)
  if(paired){
    if(remote && !(mine?.action==='pass'&&own<.55)){
      const up=phase(peer,0,.4)
      prop(remote,1042,533-up*75,.72,remote==='skewer'?-.7:0)
    }else if(theirs?.action==='eat'&&peer<1.3){
      const bite=phase(peer,0,.72)
      prop(theirs.item,1042,458-38*bite,.72*(1-phase(peer,.85,.43)),0,bite)
    }
  }
  const flight=own<.56?mine:peer<.56?theirs:null
  if(flight && ['pass','give'].includes(flight.action)){
    const u=phase(age(flight),0,.55)
    const from=flight===mine?[866,581]:[1052,448]
    const to=flight.action==='give'?[650,485]:flight===mine?[1052,448]:[866,581]
    prop(flight.item,from[0]+u*(to[0]-from[0]),from[1]+u*(to[1]-from[1])-91*sin(PI*u),
      .88,flight.item==='skewer'?-.65:0)
  }
  const a=t-mealAt
  if(a>=.52&&a<2.55){
    const up=phase(a,.52,.69),bite=phase(a,1.32,.63)
    const size=.7*(1-phase(a,1.89,.55))
    const skew=meal==='skewer'
    prop(meal,651-(skew?6:25)*up,486-(skew?38:55)*up,size,skew?-1.03:0,bite)
  }
  if(held && !(theirs?.action==='pass'&&peer<.56)){
    const [x,y]=origins[held]
    const u=mine?.action===held?phase(own,0,.36):1
    prop(held,x+(866-x)*u,y+(578-y)*u+2*sin(t*2),.77+u*.79,held==='skewer'?-.52:0,0,true)
  }else if(mine && own<1.34 && (mine.action==='eat'||mine.action==='put')){
    const {item,action}=mine
    const [x,y]=origins[item]
    if(action==='put'){
      if(own<.42){
        const u=phase(own,0,.42)
        prop(item,866+(x-866)*u,578+(y-578)*u,1.56-.62*u,0)
      }else if(item==='tea')prop('tea',tx,ty,.99,0)
    }else{
      const bite=phase(own,0,.66),lower=phase(own,.76,.54)
      const cup=item==='tea'
      prop(item,866-30*bite+(cup?135:40)*lower,578+104*bite+lower*(cup?29:323),
        1.56+.88*bite-lower*(cup?1.45:1),item==='skewer'?-.52:0,bite-lower*(cup?1:0),lower<.82)
    }
  }
}
