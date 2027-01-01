import {Group} from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {showers} from '../../../dev/home3d/showers.js';
import {shore,field} from '../../../dev/home3d/days.js';
const src=readFileSync(new URL('../../../dev/home3d/island.js',import.meta.url),'utf8');
const me={},S={t:0},solids=[],solidC=[[0,0,3.6]],inIsland=()=>true;
const R=6.1/Math.sqrt(2);
solidC.push([R,-R,1.05]);
const row=src.match(/for\(let i=-10;i<=10;i\+\+\)solidC\.push\(\[.*?\]\);/)[0];
Function('solidC',row)(solidC);
const blocked=(x,z,r)=>solidC.some(([u,v,d])=>Math.hypot(x-u,z-v)<d+r)||solids.some(([l,b,u,v])=>x>l-r&&x<u+r&&z>b-r&&z<v+r);
const slide=Function('me','S','solids','blocked','inIsland',src.slice(src.indexOf('function slide(mx'),src.indexOf('function blocked(x, z, rad'))+';return slide')(me,S,solids,blocked,inIsland);
for(const fps of [15,30,60])for(const dir of [5,6]){
 const a=dir*Math.PI/4,ux=Math.cos(a),uz=Math.sin(a);
 Object.assign(me,{x:R-ux*2.65,z:-R-uz*2.65,side:0});
 let clear=false;
 for(let i=0;i<fps*3;i++){
   S.t+=1/fps;slide(ux*5/fps,uz*5/fps);assert(!blocked(me.x,me.z,.3));
   if((me.x-R)*ux+(me.z+R)*uz>1.05){clear=true;break}
 }
 assert(clear);
}
let count=0,mute=false;
const levels=[];
const node=()=>({connect(n){return n},disconnect(){},start(){count++},stop(){count--},frequency:{},Q:{}});
const ctx={state:'running',sampleRate:8000,currentTime:0,createBufferSource:node,createBiquadFilter:node,
 createGain(){const i=levels.length;levels.push(0);return {...node(),gain:{cancelScheduledValues(){},setTargetAtTime(v){levels[i]=v}}}},
 createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)})};
const parent=new Group(),world={wing:{parent},sites:[null,null,{x:167,z:-118}]};
const effects=showers({world,H:()=>0,sound:()=>mute?null:{ctx,out:parent}});
const root=parent.children[0],tick=(sky,p,seat)=>effects.tick(.25,2,18,sky,{y:0,...p},seat);
tick(2,shore);assert.equal(count,5);assert(root.visible&&levels[1]>0&&levels[4]>0);
const soft=levels[0];tick(2,{x:157,z:32});assert(levels[0]>soft);
tick(2,field);assert(levels[2]>0);
tick(1,field);assert(root.visible&&!root.children[1].visible);
for(let i=0;i<225;i++)tick(1,field);
assert(!root.visible);tick(1,{x:0,z:-300,y:50});assert(levels[3]>0);
tick(2,shore,{harbor:true});assert.equal(count,0);
for(let i=0;i<15;i++){tick(2,shore);assert.equal(count,5);effects.stop();assert.equal(count,0)}
tick(2,shore);mute=true;tick(2,shore);assert.equal(count,0);
mute=false;tick(2,shore);effects.dispose();assert.equal(count,0);assert.equal(parent.children.length,0);
console.log('Plaza walking, puddles, audio transitions and cleanup passed');
