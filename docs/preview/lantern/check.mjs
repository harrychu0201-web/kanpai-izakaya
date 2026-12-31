import * as T from 'three';
import assert from 'node:assert/strict';
import {sceneryWalk} from '../../../dev/home3d/walkScenery.js';
import {country} from '../../../dev/home3d/country.js';
import {woodland,guide} from '../../../dev/home3d/woodland.js';
import {upland,trails} from '../../../dev/home3d/highlands.js';
const parent=new T.Group(),solidC=[],H=()=>2,me={x:0,z:0,h:1.6,y:2,lx:0,lz:0},S={};
const world=sceneryWalk({parent,H,solidC,seats:[],glowS(){}});
const blocked=(x,z,r)=>solidC.some(([u,v,d])=>Math.hypot(x-u,z-v)<d+r);
const paths=woodland({world,H,blocked,me});
assert.equal(paths.spots.filter(Boolean).length,guide.length);
for(const [i,p] of paths.spots.entries()){
  me.x=p.x-p.dx*2.77;me.z=p.z-p.dz*2.77;
  assert(!blocked(me.x,me.z,.45));assert.equal(paths.tick(.25,true),i);
  assert.equal(paths.tick(2,false),-1);
  p.g.traverse(o=>{if(o.geometry)assert(o.geometry.attributes.position.array.every(Number.isFinite))});
}
paths.dispose();
for(const line of trails)for(const [x,z] of line)assert(Number.isFinite(upland(x,z,0,()=>.5,0)));
parent.userData.season={value:0};
const land=country({world,S,me,water:new T.Group(),foliage:{value:new T.Vector4()},diary:{},save(){}});
for(let s=0;s<4;s++){
  land.seasonSet(s);assert.equal(parent.userData.season.value,s);
  land.ride(1+s%2);S.seat={};me.pose='sit';me.poseHd=.7;
  land.tick(.05,1,9,true);assert.equal(me.pose,'sit');assert.equal(me.poseHd,.7);assert.equal(land.mode,0);S.seat=null;
}
land.dispose();
console.log('六處野生動物、觀察範圍、季色和騎乘轉坐姿首幀通過');
