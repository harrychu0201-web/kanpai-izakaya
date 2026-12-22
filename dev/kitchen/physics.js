import * as T from 'three';
// Only load the WASM build for the steak workshop.
let R, simulation;
export async function enablePhysics(){
  if(!R){
    const file='./rapier-0.17.3.js';
    const api=await import(file);
    await api.init();
    R=api;
  }
  return R.version();
}
export function finishPhysics(){
  if(!simulation)return;
  const {world,parts}=simulation;
  for(const {m} of parts){
    m.updateMatrix();
    m.geometry.applyMatrix4(m.matrix);
    m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere();
    m.position.set(0,0,0);m.quaternion.identity();m.updateMatrixWorld();
  }
  world.free();simulation=null;
}
export function release(s,dropped){
  finishPhysics();
  if(!R||!dropped.length)return;
  const world=new R.World({x:0,y:-9.81,z:0}),parts=[];
  const rim=s.key==='pan'?.34:.563;
  world.createCollider(R.ColliderDesc.cylinder(.03,rim+.035).setTranslation(0,-.03,0).setFriction(.82));
  for(let i=0;i<32;i++){
    const a=i*Math.PI/16;
    world.createCollider(R.ColliderDesc.cuboid(.022,.32,rim*.105)
      .setTranslation((rim+.018)*Math.cos(a),.29,(rim+.018)*Math.sin(a))
      .setRotation(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-a)));
  }
  const origin=new T.Vector3(s.x,s.y,s.z);
  for(const b of s.batches){
    if(b.loose)continue;
    b.g.updateMatrixWorld(true);
    for(const m of b.meshes){
      if(parts.length>=60)break;
      if(!m.userData.owned){m.geometry=m.geometry.clone();m.userData.owned=true}
      const g=m.geometry;g.computeBoundingBox();
      const center=g.boundingBox.getCenter(new T.Vector3()),home=b.g.localToWorld(center.clone()).sub(origin);
      const points=[],p=g.attributes.position;
      const v=new T.Vector3();
      for(let i=0;i<p.count;i+=Math.max(1,Math.ceil(p.count/1100))){
        v.fromBufferAttribute(p,i).sub(center).multiplyScalar(b.size);
        points.push(v.x,v.y,v.z);
      }
      const hull=R.ColliderDesc.convexHull(new Float32Array(points));
      if(!hull)continue;
      const fresh=dropped.includes(m);
      m.userData.fall=false;m.position.set(0,0,0);
      if(fresh){
        const k=Math.min(1,(rim-.095)/Math.max(.001,Math.hypot(home.x,home.z)));
        home.x*=k;home.z*=k;home.y+=.19;
      }
      const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(home.x,home.y,home.z)
        .setRotation(b.g.quaternion).setAngularDamping(2.8).setLinearDamping(1.4).setCcdEnabled(true));
      world.createCollider(hull.setFriction(b.I.arch==='steak'?.68:.48).setRestitution(.06).setDensity(b.I.arch==='steak'?1.1:.74),body);
      if(fresh)body.setAngvel({x:.44,y:.25,z:-.33},true);
      parts.push({body,m,b,center});
    }
  }
  simulation={world,parts,origin,time:0,steps:0};
  return parts.length;
}
export function advancePhysics(dt){
  if(!simulation)return;
  const sim=simulation;
  sim.time+=Math.min(dt,.1);
  while(sim.time>=1/60){sim.world.step();sim.time-=1/60;sim.steps++}
  for(const {body,m,b,center} of sim.parts){
    m.quaternion.copy(b.g.quaternion).invert().multiply(new T.Quaternion().copy(body.rotation()));
    m.position.copy(body.translation()).add(sim.origin);
    b.g.worldToLocal(m.position).sub(center.clone().applyQuaternion(m.quaternion));
  }
  if(sim.steps>=95)finishPhysics();
}
