import assert from 'node:assert/strict';
import {Scene,Group,Mesh} from 'three';
import {clean,makeTogether} from '../../../dev/home3d/together.js';
import {parse,journal} from '../../../dev/home3d/journal.js';

const people=[],scene=new Scene(),peers=new Map(),me={x:252,z:-430,hd:1,y:8},S={},outing={};
const world={wing:new Group(),skiff:new Group()};
const t=makeTogether({people,scene,net:{peers},me,S,outing:()=>outing,world:()=>world,water:{position:{y:0}},
  mkPerson(){const p={grp:new Group(),sh:new Mesh(),h:1.5,ph:0};scene.add(p.grp,p.sh);people.push(p);return p},
  standY:()=>2,jump(){throw Error()}});
const frame=()=>{
  const s=clean(JSON.parse(JSON.stringify(t.state())));
  peers.set(1,{buf:[{t:0,s}]});t.update(.016);
  if(people.length)t.afterSwim(people[0],1);
  return people[0];
};
assert.equal(t.state().length,8);
assert.equal(frame().z,-430);
assert.equal(frame().x,252);
assert.equal(clean([...t.state(),[9,Infinity,1]]).length,8);
S.seat={x:-250,z:-380,y:48,hd:1,k:'lie'};
assert.equal(frame().y,48.08);assert(t.taken(S.seat));
S.seat=null;
me.climbing=true;me.incline=1;me.climbAngle=.8;
assert.equal(frame().climbAngle,.8);
me.climbing=false;me.diving=true;me.y=-5;
Object.assign(people[0],{depth:6,swim:true});
assert.equal(frame().y,-5);
me.diving=false;me.poseHd=1.3;
for(let i=0;i<3;i++){
  outing.rideMode=1;assert.equal(frame().pose,'sit');
  outing.rideMode=2;assert.equal(frame().ride.body.rotation.y,1.3);
  outing.rideMode=0;outing.sailing=true;assert(frame().ride.body!==world.skiff);
  outing.sailing=false;outing.flying=true;me.y=54;assert.equal(frame().y,54);
  outing.flying=false;assert(!frame().pose);assert.equal(scene.children.length,2);
  outing.exploring=true;assert(!frame());assert.equal(scene.children.length,0);outing.exploring=false;
}
outing.rideMode=2;frame();peers.clear();t.update(.1);assert.equal(people.length,0);
frame();t.dispose();assert.equal(scene.children.length,0);

const mem=new Map(),db={getItem:k=>mem.get(k),removeItem:k=>mem.delete(k),setItem(k,v){if(v.length>600)throw Error();mem.set(k,v)}};
const j=journal(db,'a'),d=j.load();
d.pages[1]={date:'今天',caption:'風車'};
d.photos.push({src:'data:image/jpeg;base64,/9j/AA==',label:'A',date:'今天'});
assert(j.save(d));assert.deepEqual(j.load(),d);assert.equal(journal(db,'b').load().photos.length,0);
d.photos[0].label='A'.repeat(600);d.fruit=1;assert(!j.save(d));assert.equal(j.load().fruit,1);assert.equal(j.load().photos[0].label,'A');
assert.throws(()=>j.commit(d));assert.equal(j.load().fruit,1);
d.photos=[];assert(j.save(d));assert.deepEqual(j.load(),d);
for(const extra of [{country:{}},{seen:{}},{photos:[{src:'https://example.com'}]},{pages:[]}]){
  assert.throws(()=>parse(JSON.stringify({...d,...extra})));
}
console.log('Peer actions, cleanup, journal migration format, storage limits and isolation passed');
