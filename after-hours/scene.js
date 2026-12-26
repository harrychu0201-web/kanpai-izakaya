const ctx = document.querySelector('canvas').getContext('2d')
const arm = document.querySelector('#arm'), grip = document.querySelector('#grip')
const {sin,cos,PI} = Math
const smooth = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x)
const phase = (t,start,duration) => smooth((t-start)/duration)

// Leave the mullions, lantern and head outside the moving rain.
const rain = new Path2D('M362 64H588L594 217Q544 219 510 257H382Z')
const panes=new Path2D()
for(let x=363;x<592;x+=30){
  for(const [y,h] of [[64,61],[132,60],[199,58]]){
    const left=x+(y-64)*.063
    panes.moveTo(left,y)
    panes.lineTo(left+20,y)
    panes.lineTo(left+23,y+h)
    panes.lineTo(left+4,y+h)
    panes.closePath()
  }
}
function windowRain(t){
  ctx.save()
  ctx.clip(rain)
  ctx.clip(panes)
  ctx.lineWidth=1.45
  for(let i=0;i<76;i++){
    const y=(i*137+t*(162+(i*17%131)))%240+40
    const x=367+i*73%235-y*.04+3*sin(.62*t+i)
    ctx.strokeStyle='rgba(187,213,244,'+(.09+i%5*.047)+')'
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x-.55,y+5+i%8)
    ctx.stroke()
  }
  // Slow beads on the glass, with a short trail as they start moving.
  for(let i=0;i<9;i++){
    const u=(t/(8+i*.77)+i*.38)%1
    const x=377+i*49%212+1.2*sin(12*u+i)
    const y=69+i*29%94+76*smooth(u)
    spot(x,y,2.1,3.8,'181,213,234',.34*sin(PI*u))
    spot(x,y-8,1,11,'181,213,234',.13*sin(PI*u))
  }
  ctx.restore()
}

function spot(x,y,w,h,rgb,alpha){
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(w,h)
  const g=ctx.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,'rgba('+rgb+','+alpha+')')
  g.addColorStop(1,'rgba('+rgb+',0)')
  ctx.fillStyle=g
  ctx.fillRect(-1,-1,2,2)
  ctx.restore()
}
function heat(t){
  for(let i=0;i<5;i++){
    const glow=.61*sin(t*1.16+i*.73)+.29*cos(t*2.43+i)+.1*sin(t*6+i*3)
    spot(783+26*i,548+2*sin(i),32,8,glow>0?'255,190,85':'70,24,6',Math.abs(glow)*.56)
  }
  // The still already contains a faint haze. Only add drifting wisps.
  for(let i=0;i<3;i++){
    for(let j=0;j<20;j++){
      const u=((j+t*(1.42+i*.22))%20)/20
      const x=805+23*i+u*(28+44*sin(9*u-t*.68+i*1.9))+9*sin(6*u-t*.64)
      spot(x,515-321*u,12+u*30,30+u*32,'255,215,175',
        (.049+.014*sin(t*.85+i*3-8*u))*smooth(7*u)*(1-u)**1.24)
    }
  }
}
const rim=document.querySelector('#rim')
function guest(t){
  const blink=Math.min(...[3.4,7.25,13.7,19.1,26.6,32.5,39.7].map(at=>(t+clockOffset)%46-at).filter(d=>d>=0))
  const lid=phase(blink,0,.102)-phase(blink,.139,.165)
  if(lid){
    ctx.save()
    ctx.globalAlpha=.9*lid
    for(const x of [566,655]){
      ctx.save()
      ctx.translate(x,365)
      ctx.rotate(x<600?-.14:.14)
      ctx.fillStyle='#e3ac70'
      ctx.beginPath()
      ctx.ellipse(0,-2,21,7,0,0,PI*2)
      ctx.fill()
      ctx.strokeStyle='#945123'
      ctx.lineWidth=4.8
      ctx.stroke(new Path2D('M-18 2Q0 -2 18 2'))
      ctx.restore()
    }
    ctx.restore()
  }
  // Keep the cup rim near the lips as the wrist turns.
  const bite=t-mealAt
  const eating=bite>=0&&bite<3.4
  const s=eating?4.95+bite*1.9:teaTime(t)
  mug.style.display=eating?"none":""
  const lift=phase(s,4.95,2.15)-phase(s,8.95,2.36)
  const tilt=phase(s,7.03,.83)-phase(s,8.26,.77)
  grip.setAttribute('visibility',lift?'visible':'hidden')
  if(!lift){arm.removeAttribute('d');return}
  const x=648-37*lift+11*sin(lift*PI)+2*tilt
  const y=552-144*lift-3*tilt+lift*.8*sin(3*s)
  const degrees=3*(1-lift)-10*tilt
  rim.setAttribute('ry',8-4.8*tilt)
  grip.setAttribute('transform',`translate(${x} ${y}) rotate(${degrees})`)
  const a=degrees*PI/180
  const wrist=(dx,dy)=>[x+dx*cos(a)-dy*sin(a),y+dy*cos(a)+dx*sin(a)].join(' ')
  arm.setAttribute('d',`M718 556 Q730 520 ${wrist(48,43)}
    Q${wrist(41,57)} ${wrist(20,63)} Q${x+40} ${y+104} 661 549Z`)
}
function draw(t){
  ctx.clearRect(0,0,1688,780)
  windowRain(t)
  heat(t)
  guest(t)
  drawTable(t)
}
// Advance only while the scene is visible, so a sip can resume mid-motion.
document.addEventListener('visibilitychange',()=>{last=undefined})
function frame(ms){
  if(last===undefined || ms-last>=32){
    if(last!==undefined) elapsed+=Math.min(ms-last,100)/1000
    draw(elapsed)
    last=ms
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
