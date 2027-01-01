import assert from 'node:assert/strict';
import {voices,scenes,solo,gifts,script} from '../../../dev/home3d/voices.js';
const saved=new Map();
globalThis.localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
const all=[...scenes.flat(),...solo.flat(),...gifts.flat()];
assert.equal(new Set(all).size,132);
for(const [k,rows] of scenes.entries()){
 const starts=new Set();
 for(const row of rows){
   const lines=script(row,k);
   assert(lines.length>=3&&lines.length<=5&&lines.every(x=>x.length>3&&x.length<40));
   assert(lines.some(x=>x.startsWith(k===3?'小禾':'阿澄')));
 }
 for(let i=0;i<rows.length;i++){
   const voice=voices('owner',true);
   assert.equal(voice.tick(k,.3),'');
   const line=voice.tick(k,1.3);
   assert(line&&!starts.has(line));starts.add(line);
   const row=rows.find(x=>script(x,k)[0]===line);
   assert.equal(voice.tick(k,9),script(row,k)[1]);
   assert.equal(voice.tick(k,9),'');
   assert.deepEqual(voice.read(k),script(row,k));
   assert.equal(voice.tick(k,8),'');assert.equal(voice.tick(k,37),'');
   assert.equal(voice.tick(-1,1),'');
 }
}
for(let i=0;i<3;i++){
 const sent=new Set();
 for(let j=0;j<18;j++)sent.add(voices('owner',true).chat(i,'名字'));
 assert.equal(sent.size,18);
 for(const type of ['basket','wool'])assert.equal(new Set(Array.from({length:3},()=>voices('owner',true).gift(i,type))).size,3);
}
const v=voices('owner',true);v.toggle();assert.equal(v.tick(2,5),'');
assert(voices('owner',true).quiet);assert(!voices('other',true).quiet);
const count=saved.size;voices('guest',false).chat(1,'甲');assert.equal(saved.size,count);
globalThis.localStorage={getItem(){throw Error()},setItem(){throw Error()}};
const offline=voices('offline',true);offline.tick(0,0);assert(offline.tick(0,2));
console.log('Unique entries',all.length,'paired lines',scenes.map((r,k)=>r.flatMap(x=>script(x,k))).flat().length);

// 同一條 240 秒模擬路線，兩組各停留、折返。每秒十次取樣。
function route(gap){
  const v=voices('',false,()=>.5,gap),starts=[];
  let active=false;
  for(let i=0;i<2400;i++){
    const t=i/10;
    const k=t<15?0:t<25?-1:t<45?3:t<85?-1:t<110?3:t<190?-1:0;
    const line=v.tick(k,.1);
    if(!active&&line)starts.push([k,t]);
    active=!!line;
  }
  console.log('Cross-group gap',gap,starts);
  return starts;
}
assert(route(0)[1][1]<30);
assert(route(60)[1][1]>60);
const paired=voices('x',false);
paired.tick(0,0);assert(paired.tick(0,2));assert.equal(paired.tick(-1,.1),'');
assert.equal(paired.tick(2,179),'');assert.equal(paired.tick(2,1.1),'');
assert(paired.tick(2,1.3));assert(paired.read(2).length>=3);
