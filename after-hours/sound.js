// Local noise synthesis. Audio starts only after an explicit gesture.
const surface=document.querySelector('button')
let audio,volume,noise,enabled=false,timer
function source(type,frequency,destination){
  const player=audio.createBufferSource(), filter=audio.createBiquadFilter()
  player.buffer=noise
  filter.type=type
  filter.frequency.value=frequency
  player.connect(filter).connect(destination)
  return player
}
function crackle(){
  const env=audio.createGain(), now=audio.currentTime
  const burst=source('bandpass',800+Math.random()*2600,env)
  env.connect(volume)
  env.gain.setValueAtTime(.001,now)
  env.gain.exponentialRampToValueAtTime(.12+Math.random()*.2,now+.002)
  env.gain.exponentialRampToValueAtTime(.0001,now+.045+Math.random()*.09)
  burst.start(now,Math.random()*4,.16)
  timer=setTimeout(crackle,Math.random()<.23?80+Math.random()*130:650+Math.random()*3300)
}
function setup(){
  audio=new (window.AudioContext||window.webkitAudioContext)()
  volume=audio.createGain()
  volume.gain.value=0
  volume.connect(audio.destination)
  noise=audio.createBuffer(1,audio.sampleRate*9,audio.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1
  for(const [hz,level,rate] of [[510,.32,1],[3200,.064,.926]]){
    const layer=audio.createGain()
    layer.gain.value=level
    layer.connect(volume)
    const rain=source('lowpass',hz,layer)
    rain.loop=true
    rain.playbackRate.value=rate
    rain.start()
  }
}
function updateSound(){
  clearTimeout(timer)
  if(!audio)return
  if(document.hidden||!enabled){audio.suspend();return}
  audio.resume()
  volume.gain.setValueAtTime(0,audio.currentTime)
  volume.gain.setTargetAtTime(.68,audio.currentTime,.38)
  timer=setTimeout(crackle,1150)
}
surface.onclick=()=>{
  if(!audio)setup()
  enabled=!enabled
  surface.setAttribute('aria-pressed',String(enabled))
  updateSound()
}
document.addEventListener('visibilitychange',updateSound)
