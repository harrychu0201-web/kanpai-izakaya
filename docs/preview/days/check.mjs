import assert from 'node:assert/strict';
import {Group} from 'three';
import {routine,advance,releaseWalk,shore,field} from '../../../dev/home3d/days.js';
import {sceneryWalk} from '../../../dev/home3d/walkScenery.js';
const solidC=[],H=()=>0;
const world=sceneryWalk({parent:new Group(),H,solidC,seats:[],glowS(){}});
const blocked=(x,z,r)=>solidC.some(([a,b,d])=>Math.hypot(x-a,z-b)<d+r);
for(let n=0;n<1440;n++){
  const h=n/60,[a,b,c]=routine(h);
  assert(a>=0&&a<10);
  assert.equal(b===c,h>=10&&h<13||h>=16&&h<19);
  assert.equal(b===10,h>=16&&h<19);
}
for(const fps of [15,30,60]){
 const people=[{h:1.6},{h:1.6}];
 function run(at,seconds,rain=false,paused=false){
  for(let j=0;j<fps*seconds;j++){
   people.forEach((p,i)=>advance(p,i+1,at,1/fps,j/fps,rain,paused,H,blocked));
   assert(Math.abs(people[0].x-people[1].x)>1);
   for(const p of people){
    const goal=at===10?shore:world.sites[2];
    assert(Math.hypot(p.x-goal.x,p.z-goal.z)<goal.radius);
    assert(Number.isFinite(p.y));
    if(at===2)assert(!blocked(p.x,p.z,.21));
   }
  }
 }
 run(2,5);assert(people[0].z>field.z+2);
 const z=people[0].z;
 run(2,1,true,true);assert.equal(people[0].z,z);
 run(2,2,true);assert.equal(people[0].z,field.z);
 run(10,4);assert(people.every(p=>p.sit&&p.pose==='sit'&&Number.isFinite(Math.atan2(...p.sitF))));
 assert(!blocked(shore.x,shore.z+1.4,.4));
 people.forEach(releaseWalk);assert(people.every(p=>!p.sit&&!p.pose&&!p.together));
}
console.log('Schedules, route clearance, rain, conversation, seat release at 15/30/60 fps passed');
