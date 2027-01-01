// 雨聲、炭火聲都在本機合成，第一次碰畫面才開始。
// 從遊戲進來時照遊戲的音效開關和音量（izakaya-sfx、izakaya-sfxv，70 是原本的大小），關著就不自動出聲。
const sfx=(()=>{try{const g=k=>localStorage.getItem(k),on=g('izakaya-sfx')??g('izakaya-snd'),v=g('izakaya-sfxv');return{on:on!=='0',k:v!=null&&!isNaN(+v)?Math.min(100,Math.max(0,+v))/70:1}}catch(e){return{on:true,k:1}}})()
const surface=document.querySelector('#sound')
let audio,volume,noise,enabled=false,timer,dropTimer
function source(type,frequency,destination){
  const player=audio.createBufferSource(), filter=audio.createBiquadFilter()
  player.buffer=noise
  filter.type=type
  filter.frequency.value=frequency
  player.connect(filter).connect(destination)
  return player
}
function burst(hz,peak,decay,destination){
  const env=audio.createGain(), now=audio.currentTime
  const player=source('bandpass',hz,env)
  env.connect(destination)
  env.gain.setValueAtTime(.0001,now)
  env.gain.exponentialRampToValueAtTime(peak,now+.002)
  env.gain.exponentialRampToValueAtTime(.0001,now+decay)
  player.start(now,Math.random()*7,decay+.01)
}
function crackle(){
  burst(1100+Math.random()*2100,.16+Math.random()*.14,.05+Math.random()*.08,volume)
  burst(520,.18,.15,volume)
  timer=setTimeout(crackle,Math.random()<.23?90+Math.random()*150:1250+Math.random()*3100)
}
function setup(){
  audio=new (window.AudioContext||window.webkitAudioContext)()
  volume=audio.createGain()
  volume.gain.value=0
  volume.connect(audio.destination)
  noise=audio.createBuffer(1,audio.sampleRate*9,audio.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1

  // Window on the left. Keep a diffuse room layer on both channels.
  const windowSide=audio.createStereoPanner?.() || audio.createGain()
  if(windowSide.pan)windowSide.pan.value=-.32
  windowSide.connect(volume)
  for(const [hz,level,rate,swell,out] of [
    [470,.25,1,.069,volume],[1650,.091,.923,.111,windowSide],
    [3400,.028,1.087,.177,windowSide]
  ]){
    const layer=audio.createGain()
    layer.gain.value=level
    layer.connect(out)
    const rain=source('lowpass',hz,layer)
    rain.loop=true
    rain.playbackRate.value=rate
    rain.start()
    const breeze=audio.createOscillator(),depth=audio.createGain()
    breeze.frequency.value=swell
    depth.gain.value=level*.15
    breeze.connect(depth).connect(layer.gain)
    breeze.start()
  }
  return windowSide
}
let rainBus
// 店裡的小聲音：走動場景的動作用
function fx(name){
  if(!audio||!enabled||document.hidden)return
  const b=(hz,p,d,at=0)=>setTimeout(()=>burst(hz,p,d,volume),at*1000)
  const ring=(hz,p,d)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=hz;g.gain.setValueAtTime(p,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(volume);o.start();o.stop(t+d)}
  if(name==='put'){b(420,.3,.07);ring(1850,.018,.2);ring(3120,.009,.13)}
  else if(name==='sip')for(let i=0;i<3;i++)b(620+i*90,.13,.16,i*.2)
  else if(name==='pour')for(let i=0;i<11;i++)b(900+i*75,.055,.1,i*.05)
  else if(name==='bite'){b(900,.2,.06);b(700,.13,.07,.17)}
  else if(name==='crunch')for(let i=0;i<7;i++)b(2200+Math.random()*2200,.24,.035,i*.045+Math.random()*.02)
  else if(name==='pop'){b(1300,.24,.03);b(800,.12,.05,.12)}
  else if(name==='pen')for(let i=0;i<4;i++)b(4200,.04,.06,i*.09)
  else if(name==='tap')b(1500,.07,.03)
  else if(name==='sizzle')for(let i=0;i<46;i++)b(4200+Math.random()*3000,.05+Math.random()*.05,.13,i*.085)
}
// 熟客聊天：兩段只有幾個人講話的錄音（Moodist restaurant.mp3，Pixabay 授權／CC0），各放在一桌，走近才清楚
const TABLES=[{k:'talk1',x:-.45,y:3.1,len:19,rate:1},{k:'talk2',x:6.85,y:4,len:17,rate:1},{k:'talk1',x:-.8,y:5.4,len:19,rate:.93,at:9}]
let chatter=null
function startChatter(){
  chatter=[];const files={}
  for(const t of TABLES){
    files[t.k]=files[t.k]||audio.decodeAudioData(Uint8Array.from(atob(data.sound[t.k]),c=>c.charCodeAt(0)).buffer)
    files[t.k].then(b=>{
      const s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),p=audio.createStereoPanner?.()||audio.createGain()
      s.buffer=b;s.loop=true;s.loopStart=.1;s.loopEnd=.1+t.len;s.playbackRate.value=t.rate;f.type='lowpass';f.frequency.value=1500;g.gain.value=0
      s.connect(f).connect(g).connect(p).connect(volume);s.start(0,t.at||.1);chatter.push({...t,f,g,p})
    }).catch(()=>{})
  }
}
function hearing(me){
  if(!audio||!enabled)return
  if(!chatter)startChatter()
  const now=audio.currentTime
  for(const c of chatter){
    const dx=c.x-me.x,dy=c.y-me.y,d=Math.hypot(dx,dy),near=1/(1+(d/1.7)**1.7)
    c.g.gain.setTargetAtTime(.62*near,now,.25);c.f.frequency.setTargetAtTime(900+4200*near,now,.25)
    if(c.p.pan)c.p.pan.setTargetAtTime(.75*(dx*Math.cos(me.yaw)-dy*Math.sin(me.yaw))/Math.max(d,1),now,.2)
  }
}
function drop(){
  burst(950+Math.random()*1200,.035+Math.random()*.048,.09+Math.random()*.13,rainBus)
  dropTimer=setTimeout(drop,70+Math.random()*560)
}
function updateSound(){
  clearTimeout(timer)
  clearTimeout(dropTimer)
  if(!audio)return
  if(document.hidden||!enabled){audio.suspend();return}
  audio.resume()
  volume.gain.cancelScheduledValues(audio.currentTime)
  volume.gain.setValueAtTime(0,audio.currentTime)
  volume.gain.setTargetAtTime(.78*sfx.k,audio.currentTime,.42)
  timer=setTimeout(crackle,1500)
  drop()
}
const toggleSound=()=>{
  if(!audio)rainBus=setup()
  enabled=!enabled
  surface.setAttribute('aria-pressed',String(enabled))
  updateSound()
}
document.addEventListener('visibilitychange',updateSound)
