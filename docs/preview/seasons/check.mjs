import assert from 'node:assert/strict';
import * as T from 'three';
import {sceneryWalk} from '../../../dev/home3d/walkScenery.js';
import {country} from '../../../dev/home3d/country.js';
import {wild} from '../../../dev/home3d/wild.js';
const parent=new T.Group(),H=()=>0;
const world=sceneryWalk({parent,H,solidC:[],seats:[],glowS(){}});
const me={x:0,z:0,y:0,lx:0,lz:0,h:1.6},S={},water=new T.Group(),foliage={value:new T.Vector4()},diary={};
const land=country({world,S,me,water,foliage,diary,save(){}});
for(let s=0;s<4;s++){
  land.seasonSet(s);assert.equal(land.season,s);
  for(const n of [1,2]){
    land.ride(n);me.y=0;me.x++;
    land.tick(.03,1,6,true);assert.equal(me.pose,'sit');assert.ok(Number.isFinite(me.y));
    assert.ok(water.position.y<-.6);
    S.seat={};land.tick(.03,2,12,true);assert.equal(land.mode,0);S.seat=null;
    assert.ok(water.position.y>-.45);
  }
}
parent.traverse(o=>{if(o.geometry)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))});
land.dispose();
const events={};
globalThis.window={addEventListener(k,v){events[k]=v},removeEventListener(k){delete events[k]}};
globalThis.document={getElementById(){return null},head:{appendChild(){}},createElement(){return {dataset:{},classList:{toggle(){}},appendChild(){},setAttribute(){},closest(){return null},style:{},firstChild:{},lastChild:{},clientWidth:500,clientHeight:500,remove(){},getBoundingClientRect(){return {width:500,height:500,top:0,left:0}}}}};
let hud;
const root={append(css,h){hud=h},classList:{add(){},remove(){}}};
const life={finds:[]};
for(const sea of [true,false]){
  let cam,time=0;
  const trip=wild({sea,life,root,save(){},exit(){},renderer:{render(scene,camera){cam=camera}}});
  const frame=()=>trip.render(time+=50);
  frame();
  for(const [x,y] of sea?[[-4,-4],[5,-9],[-2,-14]]:[[4,4],[-5,9],[2,14]]){
    for(let i=0;i<110;i++){
      const unit=250/(Math.tan(cam.fov*Math.PI/360)*(cam.position.z-.52));
      const edge=v=>Math.max(10,Math.min(490,v));
      hud.onpointerdown({target:hud,clientX:edge(250+(x-cam.position.x)*unit),clientY:edge(250-(y-cam.position.y)*unit)});
      frame();
    }
    assert.ok(Math.hypot(cam.position.x-x,cam.position.y-y)<.01);
  }
  trip.dispose();assert.deepEqual(events,{});
}
assert.equal(new Set(life.finds).size,6);
console.log('四季、潮位、兩種坐騎、下馬、六處探索點與離場清理通過');
