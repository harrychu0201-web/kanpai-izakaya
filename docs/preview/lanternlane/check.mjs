import * as T from 'three';
import assert from 'node:assert/strict';
import {roaming} from '../../../dev/home3d/roam.js';
const ui={style:{},addEventListener(){},querySelector:()=>({}),querySelectorAll:()=>buttons,remove(){}};
const buttons=[{},{},{},{}];
globalThis.document={createElement:()=>ui};
function run(rate){
 const scene=new T.Scene(),me={x:0,z:0,y:3,depth:0,moving:true};
 const env={water:new T.Group(),sky:new T.Group()};
 const S={yaw:0,pitch:.3,dist:7,cam:new T.Vector3()};
 let sea=false;
 const world=roaming({scene,env,S,me,root:{append(){}},toast(){},H:(x,z)=>sea?-7:3-z*1.7,blocked:()=>false});
 for(let j=0;j<=rate;j++){
   me.z=-j/rate;world.tick(1/rate,j/rate,true);
 }
 const grip=me.grip;
 assert(me.climbing&&grip>5);
 world.tick(.1,2,true);assert.equal(me.grip,grip);
 sea=true;Object.assign(me,{swim:true,depth:7,y:-1.14});
 world.tick(.1,3,true);buttons[0].onclick();world.tick(.5,4,true);
 assert(me.diving&&!me.climbing);
 let schools=0;
 scene.traverse(m=>{
   if(!m.isInstancedMesh)return;
   assert(m.count<=m.instanceMatrix.count);
   if(m.instanceMatrix.count===4){assert.equal(m.count,4);schools++}
   assert(m.instanceMatrix.array.every(Number.isFinite));
 });
 assert.equal(schools,3);
 world.dispose();assert.equal(scene.children.length,0);
 return grip;
}
assert(Math.abs(run(30)-run(60))<1e-5);
console.log('攀爬步距與停步、三批魚群、離場清理通過');
