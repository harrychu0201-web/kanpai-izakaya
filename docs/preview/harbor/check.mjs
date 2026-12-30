// node docs/preview/harbor/check.mjs
import assert from 'node:assert/strict';
import { harbor } from '../../../dev/home3d/harbor.js';
const seats=[{}],solidC=[],part=()=>({rotation:{}});
let starts=0,stops=0,bus=null;
const haven=harbor({H:()=>0,WL:-.5,box:part,cyl:part,sph:part,glowS:part,winMat:part,seats,solidC,sound:()=>bus,
  bench(x,z){seats.push({x:x-.5,z},{x:x+.5,z})}});
assert.deepEqual(seats.map(s=>!!s.harbor),[false,true,true]);
for(const [x,z,r] of solidC) {
  for(const s of seats.slice(1))assert(Math.hypot(x-s.x,z-s.z-.85)>r+.35);
}
haven.listen();haven.stop();
const node=()=>({connect:n=>n});
const levels=[];
bus={out:node(),ctx:{currentTime:0,sampleRate:8000,
  createBufferSource:()=>({...node(),start(){starts++},stop(){stops++}}),
  createGain:()=>({...node(),gain:{setTargetAtTime:v=>levels.push(v)}}),
  createBiquadFilter:()=>({...node(),frequency:{}}),
  createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)})}};
haven.listen();haven.quiet(true);haven.quiet(false);haven.listen();haven.stop();haven.stop();
assert.equal(starts,2);assert.equal(stops,2);assert.equal(levels[1],0);assert(levels[2]>0);assert.equal(levels.at(-1),0);
