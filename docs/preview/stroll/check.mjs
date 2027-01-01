// node docs/preview/stroll/check.mjs
import * as T from 'three';
import {sceneryWalk} from '../../../dev/home3d/walkScenery.js';
import {skyWalk} from '../../../dev/home3d/skyWalk.js';
import {trails} from '../../../dev/home3d/highlands.js';
import assert from 'node:assert/strict';
const parent=new T.Group(),seats=[],solidC=[];
const world=sceneryWalk({parent,H:()=>0,solidC,seats,glowS(){}});
assert.equal(world.sites.length,10);
assert.equal(seats.filter(s=>!s.stars).length,2);
assert.equal(seats.filter(s=>s.stars&&s.k==="lie").length,4);
assert.equal(seats.length,6);
const free=(x,z)=>solidC.every(([u,v,r])=>Math.hypot(x-u,z-v)>r+.35);
for(const s of seats)assert(free(s.ax,s.az));
for(const [i,p] of world.sites.entries()){
  assert(free(p.x,p.z),'blocked '+i);
  world.tick(1.8,21,p.x,p.z);
  assert(p.g.visible);
  parent.updateMatrixWorld();
  parent.traverse(node=>{
    if(!node.isMesh)return;
    node.geometry.computeBoundingSphere();
    assert(Number.isFinite(node.geometry.boundingSphere.radius));
    assert(node.matrixWorld.elements.every(Number.isFinite));
  });
}
const fx=skyWalk(parent);
fx(0,10,2,0,0,0);fx(1,10,1,0,0,0);
assert(parent.children.at(-2).visible);
fx(91,22,1,0,0,0);
assert(!parent.children.at(-2).visible&&parent.children.at(-1).visible);
console.log('10 sites, seats, geometry and sky passed');
for(const [i,path] of trails.entries()){
  const hit=[];
  for(let j=1;j<path.length;j++)for(let n=0;n<48;n++){
    const t=n/48,[x,z]=path[j].map((u,k)=>path[j-1][k]*(1-t)+t*u);
    if(!free(x,z))hit.push([x.toFixed(1),z.toFixed(1)]);
  }
  assert.equal(hit.length,0,'trail '+i);
}
