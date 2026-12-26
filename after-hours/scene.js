const ctx = document.querySelector('canvas').getContext('2d')
const arm = document.querySelector('#arm'), grip = document.querySelector('#grip')
const {sin,cos,PI} = Math
const smooth = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x)
const phase = (t,start,duration) => smooth((t-start)/duration)
//RAIN
// Leave the mullions, lantern and head outside the moving rain.
const rain = new Path2D('M362 64H588L594 217Q544 219 510 257H382Z')
function windowRain(t){
  ctx.save()
  ctx.clip(rain)
  const panes=new Path2D()
  for(let x=363;x<592;x+=30)
    for(const [y,h] of [[64,61],[132,60],[199,58]]){
      const left=x+(y-64)*.063
      panes.moveTo(left,y)
      panes.lineTo(left+20,y)
      panes.lineTo(left+23,y+h)
      panes.lineTo(left+4,y+h)
      panes.closePath()
    }
  ctx.clip(panes)
  ctx.lineWidth=1.45
  for(let i=0;i<76;i++){
    const y=(i*137+t*(210+i%7*35))%240+40
    const x=364+i*73%235-y*.04
    ctx.strokeStyle='rgba(187,213,244,'+(.08+i%5*.043)+')'
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x-.55,y+6+i%9)
    ctx.stroke()
  }
  ctx.restore()
}
//HEAT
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
    const glow=.56*sin(t*1.47+i*.54)+.32*cos(t*3.7+i)+.12*sin(t*9)
    spot(783+26*i,547+3*sin(i),36,10,glow>0?'255,190,85':'70,24,6',Math.abs(glow)*.56)
  }
  // The still already contains a faint haze. Only add drifting wisps.
  for(let i=0;i<3;i++){
    for(let j=0;j<20;j++){
      const u=((j+t*(1.65+i*.26))%20)/20
      const x=805+23*i+u*(30+36*sin(9*u-t*.81+i*1.9))+9*sin(6*u-t*.64)
      spot(x,515-321*u,12+u*30,30+u*32,'255,215,175',
        .046*smooth(7*u)*(1-u)**1.24)
    }
  }
}
function guest(t){
  const blink=Math.min(...[3.4,11.9,17.6,24.7,33.8,39].map(at=>t%46-at).filter(d=>d>=0))
  const lid=phase(blink,0,.085)-phase(blink,.105,.14)
  if(lid){
    ctx.save()
    ctx.globalAlpha=lid
    for(const x of [566,655]){
      ctx.save()
      ctx.translate(x,365)
      ctx.rotate(x<600?-.14:.14)
      ctx.fillStyle='#e3ac70'
      ctx.beginPath()
      ctx.ellipse(0,-2,21,7,0,0,PI*2)
      ctx.fill()
      ctx.strokeStyle='#945123'
      ctx.lineWidth=4
      ctx.stroke(new Path2D('M-18 2Q0 -2 18 2'))
      ctx.restore()
    }
    ctx.restore()
  }
  const s=t%46-(t%46>22?25:0)
  const lift=phase(s,5,1.9)-phase(s,8.4,2.1)
  const tilt=phase(s,6.9,.7)-phase(s,7.9,.5)
  grip.setAttribute('visibility',lift?'visible':'hidden')
  if(!lift){arm.removeAttribute('d');return}
  const x=642-31*lift+9*sin(lift*PI),y=552-143*lift-3*tilt
  grip.setAttribute('transform',`translate(${x} ${y}) rotate(${-8*tilt})`)
  const a=-8*tilt*PI/180
  const wrist=(dx,dy)=>[x+dx*cos(a)-dy*sin(a),y+dy*cos(a)+dx*sin(a)].join(' ')
  arm.setAttribute('d',`M718 556 Q730 520 ${wrist(48,43)}
    Q${wrist(41,57)} ${wrist(20,63)} Q${x+40} ${y+104} 661 549Z`)
}
function draw(t){
  ctx.clearRect(0,0,1688,780)
  windowRain(t)
  heat(t)
  guest(t)
}
let last=-100
function frame(ms){
  if(ms-last>=32){draw(ms/1000);last=ms}
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
