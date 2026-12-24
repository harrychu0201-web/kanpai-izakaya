// 固定造型共用島上的身高與朝向規則。只在選用後載入，保留玩家自訂欄位。
import { Box3, Vector3, Mesh, MeshBasicMaterial, MeshLambertMaterial, Float32BufferAttribute } from 'three';
import { makeGait } from './gait.js';
import { sharedBody } from './residents.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// 與居民共用已解碼的輕量模型，依關節合併衣服與髮束，保留肘膝和原始臉部貼圖。
function groupParts(scene) {
  const buckets = new Map();
  scene.traverse(o=>{
    if(!o.isMesh)return;
    if(o.material.map){
      o.material=new MeshBasicMaterial({map:o.material.map,color:0xffe2cb,side:o.material.side});
      return;
    }
    if(!buckets.has(o.parent))buckets.set(o.parent,[]);
    buckets.get(o.parent).push(o);
  });
  const mat=new MeshLambertMaterial({vertexColors:true,side:2});
  for(const [parent,items] of buckets){
    const parts=items.map(o=>{
      o.updateMatrix();
      const geo=o.geometry.clone().applyMatrix4(o.matrix);
      const attr=geo.attributes.color, n=geo.attributes.position.count;
      const c=o.material.color, rgb=new Float32Array(n*3);
      for(let i=0;i<n;i++){
        rgb[3*i]=c.r*(attr?attr.getX(i):1);
        rgb[3*i+1]=c.g*(attr?attr.getY(i):1);
        rgb[3*i+2]=c.b*(attr?attr.getZ(i):1);
      }
      geo.setAttribute('color',new Float32BufferAttribute(rgb,3));
      return geo;
    });
    const combined=mergeGeometries(parts);
    if(combined){
      parent.remove(...items);
      parent.add(new Mesh(combined,mat));
    }
    parts.forEach(g=>g.dispose());
  }
  return scene;
}
const cache = new Map();
export const isLook = id => id === 'mei' || id === 'night';

async function getScene(id) {
  if (!cache.has(id)) {
    cache.set(id, sharedBody(id==='mei'?'f':'m').then(g => groupParts(g.scene.clone(true)))
      .catch(err => { cache.delete(id); throw err; }));
  }
  return (await cache.get(id)).clone(true);
}

/* 腳掌前後多長：量小腿以下的零件 */
function legSize(thigh, sole, shin) { const b = new Box3().setFromObject(shin, true), z = shin.getWorldPosition(new Vector3()).z; return { thigh, sole, toe: (b.max.z - z) * .8, heel: (b.min.z - z) * .8 }; }

export async function dress(A, body, mats) {
  const model = await getScene(A.av.look);
  if (A.disposed) return A;
  const materials = new Map();
  model.traverse(obj => {
    if (!obj.isMesh) return;
    const src = obj.material;
    if (!materials.has(src)) {
      const copy = src.clone();
      copy.userData.wasT = copy.transparent;
      copy.userData.dw = copy.depthWrite;
      mats.push(copy);
      materials.set(src, copy);
    }
    obj.material = materials.get(src);
  });
  const node = key => model.getObjectByName(key);
  const hips = node('hips'), spine = node('spine'), head = node('Head');
  const limbs = ['left','right'].map((side,i) => ({
    sign: i ? -1 : 1, arm: node(side+'UpperArm'), elbow: node(side+'LowerArm'),
    leg: node(side+'UpperLeg'), knee: node(side+'LowerLeg'), foot: node(side+'Foot')
  }));
  const bounds = new Box3().setFromObject(model, true);
  const Y = key => node(key).getWorldPosition(new Vector3()).y;   // 趁還沒放大就量，用模型自己的單位
  const legs = legSize(Y('leftUpperLeg') - Y('leftLowerLeg'), Y('leftLowerLeg') - bounds.min.y, node('leftLowerLeg'));
  const scale = 1 / (.9 * (bounds.max.y - bounds.min.y));
  A.hipH = (hips.getWorldPosition(new Vector3()).y - bounds.min.y) * scale;
  body.scale.setScalar(scale);
  body.position.y = -bounds.min.y * scale;
  body.add(model);
  A.mat.transparent = A.mat.transparent;
  A.mat.opacity = A.mat.opacity;
  const base = body.position.y, gait = makeGait({ ...legs, unit: scale });
  // 這兩個模型的手臂垂在身側，肘膝各自有轉軸。
  A.update = (moving, phase, t, pose = {}) => {
    const rest = pose.sit || pose.lie, g = gait(moving, pose.d, t, rest);
    const breath = Math.sin(t * 2.1);
    limbs.forEach(({ sign, arm, elbow, leg, knee, foot }, i) => {
      const a = g.arms[i];
      arm.rotation.set(pose.sit ? -.56 : -a.f, 0, sign * (pose.sit ? .35 : rest ? .26 : .14 + a.out + .018 * breath), 'ZXY');
      elbow.rotation.x = pose.sit ? -.46 : -.16 * g.k;
      leg.rotation.x = pose.sit ? -1.48 : -g.legs[i].f;
      knee.rotation.x = pose.sit ? 1.48 : g.legs[i].knee;
      foot.rotation.x = 0;
    });
    spine.rotation.set(g.k * .03 + .008 * breath, g.twist, 0);
    head.rotation.set(pose.sleep ? .16 : .012 * breath, -g.twist * .5, g.roll);
    body.rotation.set(rest ? 0 : g.lean, 0, g.sway);
    body.position.set(g.side, base - g.drop, 0);
  };
  A.ok = true;
  return A;
}
