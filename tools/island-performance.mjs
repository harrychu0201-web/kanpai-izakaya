import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createFrameBudget } from '../dev/home3d/performance.js';

const read = file => readFileSync(new URL('../dev/home3d/' + file, import.meta.url), 'utf8');
const island = read('island.js'), source = read('env.js');
assert.ok(island.includes('budget.onDetail(env.setDetailPressure)'));
assert.ok(island.indexOf('budget.tick(') > 0 && island.indexOf('budget.tick(') < island.indexOf('env.render(dt)'));
assert.ok(!island.includes('eyeBudget('));
assert.ok(source.includes('setScale, setDetailPressure, QS'));

// Exercise the actual vegetation adapter without loading Three.js.
const TT = {}, PK = {}, grass = {geometry:{},userData:{max:7000,R:22},material:{uniforms:{uP:{},uR:{}}}};
const adapter = new Function('TT','PK','grassField',
  source.slice(source.indexOf('  const GRASS = '),source.indexOf('  function applyLook')) +
  'return setDetailPressure;')(TT,PK,grass);
const env = { QS:{ scale:1 }, pixelRatio(){return this.QS.scale * 1.75;},
  setScale(k){this.QS.scale=k; changes++;} };
let changes = 0;
const b = createFrameBudget(env), seen = [];
b.onDetail(adapter);
const off = b.onDetail(d => seen.push(d));
function run(ms,n,mode='eye',walking=true,hidden=false) {
  for(let i=0;i<n;i++) b.tick(ms,mode,390,844,walking,0,0,hidden);
  return b.stats();
}
assert.equal(run(40,42).level,1);
assert.equal(env.pixelRatio(),1.35);
assert.equal(run(40,40).level,2);
// 草的位置與數量固定，只縮小顯示範圍
assert.equal(grass.geometry.instanceCount,3150);
const U = grass.material.uniforms;
assert.ok(Math.abs(U.uP.value-22*Math.sqrt(.45))<1e-9);
assert.ok(Math.abs(U.uR.value-22*Math.sqrt(.28))<1e-9);
assert.ok(source.includes('mod(off.xy * uP - uCam + uP, 2.*uP) - uP'));
assert.equal(TT.lod,20);
assert.equal(TT.near,28);
assert.deepEqual(seen,[0,1,2]);
off();
assert.equal(run(40,85).level,4);
assert.ok(Math.abs(env.pixelRatio()-1.107)<1e-6);
const atFloor = changes;
run(40,200);
assert.equal(changes,atFloor);
run(20,170,'eye',false);
assert.equal(b.stats().level,2);
assert.equal(run(16,640,'eye',false).ratio,1.5);
assert.equal(grass.geometry.instanceCount,3150);
assert.deepEqual(seen,[0,1,2]);
assert.equal(run(16,2).ratio,1.35);
assert.equal(run(32,300,'walk').level,2);
assert.equal(env.pixelRatio(),1.75);
assert.equal(run(400,200,'walk').level,2);
assert.equal(run(40,300,'walk',true,true).level,2);
b.pause();
assert.equal(run(40,10,'walk').level,2);
assert.equal(run(40,300,'fixed').level,0);
assert.equal(env.pixelRatio(),1.75);
b.tick(16,'eye',2560,1440,true,0,0);
assert.ok(env.pixelRatio()**2*2560*1440 <= 1500000.01);
b.dispose();
const end = changes;
run(40,300);
assert.equal(changes,end);
console.log('PASS: outdoor integration, vegetation, resize order, recovery, pauses, fixed cameras, pixel cap, cleanup');
