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
