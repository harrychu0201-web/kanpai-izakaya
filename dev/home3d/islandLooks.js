// 固定造型共用島上的身高與朝向規則。只在選用後載入，保留玩家自訂欄位。
import { prepareLook, lookMaterial } from './softToon.js';
import { Box3, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const urls = { mei: 'img/av/mei-6d779be7.glb', night: 'img/av/night-1d2c8720.glb' };
const cache = new Map();
export const isLook = id => id === 'mei' || id === 'night';

async function getScene(id) {
  if (!cache.has(id)) {
    cache.set(id, new GLTFLoader().loadAsync(urls[id]).then(g => g.scene)
      .catch(err => { cache.delete(id); throw err; }));
  }
  return (await cache.get(id)).clone(true);
}

export async function dress(A, body, mats) {
  const model = await getScene(A.av.look);
  if (A.disposed) return A;
  prepareLook(model);
  const materials = new Map();
  model.traverse(obj => {
    if (!obj.isMesh) return;
    const src = obj.material;
    if (!materials.has(src)) {
      const copy = lookMaterial(src);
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
  const scale = 1 / (.9 * (bounds.max.y - bounds.min.y));
  A.hipH = (hips.getWorldPosition(new Vector3()).y - bounds.min.y) * scale;
  body.scale.setScalar(scale);
  body.position.y = -bounds.min.y * scale;
  body.add(model);
  A.mat.transparent = A.mat.transparent;
  A.mat.opacity = A.mat.opacity;
  const base = hips.position.y;
  // 這兩個模型的手臂垂在身側，肘膝各自有轉軸。
  A.update = (moving, phase, t, pose = {}) => {
    const rest = pose.sit || pose.lie;
    const stride = moving && !rest ? Math.sin(phase * 2) : 0;
    const breath = Math.sin(t * 2.1);
    for (const { sign, arm, elbow, leg, knee, foot } of limbs) {
      const swing = sign * stride;
      const bend = moving && !rest ? Math.max(0, -sign * Math.cos(phase * 2)) : 0;
      arm.rotation.set(pose.sit ? -.56 : .42 * swing, 0, sign * (pose.sit ? .35 : .26 + .018 * breath), 'ZXY');
      elbow.rotation.x = pose.sit ? -.46 : -.13 * Math.abs(swing);
      leg.rotation.x = pose.sit ? -1.48 : -.43 * swing;
      knee.rotation.x = pose.sit ? 1.48 : .38 * bend;
      foot.rotation.x = pose.sit ? 0 : .18 * swing;
    }
    spine.rotation.set(moving && !rest ? .045 : .008 * breath, .045 * stride, 0);
    head.rotation.x = pose.sleep ? .16 : .012 * breath;
    hips.position.y = base + .032 * Math.abs(stride);
  };
  A.ok = true;
  return A;
}
