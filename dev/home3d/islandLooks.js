import { fitHead, chinLift } from './headProfile.js';
// 固定造型共用島上的身高與朝向規則。只在選用後載入，保留玩家自訂欄位。
import { Box3, Vector3, Matrix4, Bone, Sphere, Skeleton, SkinnedMesh, MeshStandardMaterial, BufferGeometry, Float32BufferAttribute, Uint8BufferAttribute } from 'three';
import { makeGait } from './gait.js';
import { rings, kneeCuts, waistCuts, kneeW, bodyW, kneeZ, pack } from './bend.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// 輕量版（tools/bake_looks.mjs 由 mei-6d779be7、night-1d2c8720 減面），不要改回原檔：手機一個人就比十個居民還重
const urls = { mei: 'img/av/look-mei-c2de4379.glb', night: 'img/av/look-night-7eb9ff08.glb' };
const cache = new Map();
export const isLook = id => id === 'mei' || id === 'night';

async function getScene(id) {
  if (!cache.has(id)) {
    cache.set(id, new GLTFLoader().loadAsync(urls[id]).then(g => g.scene)
      .catch(err => { cache.delete(id); throw err; }));
  }
  return (await cache.get(id)).clone(true);
}

/* 八九十塊零件併成一個網格：每個頂點記著跟哪個關節動，關節照舊直接轉，一個人只畫兩次（身體、臉）。形狀只算一次，之後共用 */
const JOINTS = ['hips', 'spine', 'Head', ...['left', 'right'].flatMap(s => ['UpperArm', 'LowerArm', 'UpperLeg', 'LowerLeg', 'Foot'].map(k => s + k))], fused = new Map();
function fuse(model, id) {
  model.updateMatrixWorld(true);
  const bones = JOINTS.map(k => model.getObjectByName(k)), parts = [], half = ['spine', 'leftLowerLeg', 'rightLowerLeg'].map(n => { const j = model.getObjectByName(n), b = new Bone(); b.name = n + 'Half'; b.position.copy(j.position); j.parent.add(b); bones.push(b); return [b, j]; });   // 腰、膝蓋各多一個只轉一半的關節
  model.updateMatrixWorld(true); const hy = n => model.getObjectByName(n).getWorldPosition(new Vector3()).y, spineY = hy('spine'), hipY = hy('leftUpperLeg'), kneeY = hy('leftLowerLeg'), J = n => bones.findIndex(b => b.name === n);
  model.traverse(o => { if (o.isMesh && !o.material.map) parts.push(o); });
  if (!fused.has(id)) {
    const P = [], N = [], C = [], S = [], W = [], I = [], v = new Vector3();
    for (const o of parts) {
      let b = 0; for (let a = o; a; a = a.parent) { const i = bones.indexOf(a); if (i >= 0) { b = i; break; } }
      const nm = bones[b].name, body = nm === 'hips' || nm === 'spine', sd = nm.endsWith('UpperLeg') ? nm.slice(0, -8) : '';
      let g = o.geometry.clone().applyMatrix4(o.matrixWorld); if (sd) g = rings(g, kneeCuts(kneeY)); else if (body) g = rings(g, waistCuts(spineY, hipY));
      const ids = sd ? [nm, sd + 'LowerLegHalf', sd + 'LowerLeg'].map(J) : ['spine', 'spineHalf', 'hips', 'leftUpperLeg', 'rightUpperLeg'].map(J), { position: p, normal: n, color: k } = g.attributes, c = o.material.color, at = P.length / 3, flip = o.matrixWorld.determinant() < 0;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); P.push(p.getX(i), y, sd ? kneeZ(y, p.getZ(i), kneeY) : p.getZ(i)); v.fromBufferAttribute(n, i).normalize(); N.push(v.x, v.y, v.z); C.push(c.r * (k ? k.getX(i) : 1), c.g * (k ? k.getY(i) : 1), c.b * (k ? k.getZ(i) : 1)); if (sd || body) for (const [w, q] of pack(sd ? kneeW(y, kneeY) : bodyW(p.getX(i), y, spineY, hipY))) { S.push(ids[q]); W.push(w); } else { S.push(b, 0, 0, 0); W.push(255, 0, 0, 0); } }
      const x = g.index.array; for (let i = 0; i < x.length; i += 3) I.push(at + x[i], at + x[flip ? i + 2 : i + 1], at + x[flip ? i + 1 : i + 2]);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('normal', new Float32BufferAttribute(N, 3)); g.setAttribute('color', new Float32BufferAttribute(C, 3));
    g.setAttribute('skinIndex', new Uint8BufferAttribute(S, 4)); g.setAttribute('skinWeight', new Uint8BufferAttribute(W, 4, true)); g.setIndex(I); g.computeBoundingSphere(); fused.set(id, g);
  }
  const geo = fused.get(id), skin = new SkinnedMesh(geo, new MeshStandardMaterial({ vertexColors: true, roughness: .85, metalness: 0, side: 2 })), inv = new Matrix4().copy(model.matrixWorld).invert();
  for (const o of parts) o.parent.remove(o);
  model.add(skin); skin.applyMatrix4(inv); skin.updateMatrixWorld(true); skin.bind(new Skeleton(bones), new Matrix4());
  skin.boundingSphere = new Sphere(geo.boundingSphere.center.clone(), geo.boundingSphere.radius * 1.5);
  return () => half.forEach(([b, j]) => b.quaternion.identity().slerp(j.quaternion, .5));
}

/* 腳掌前後多長：量小腿以下的零件 */
function legSize(thigh, sole, id, shin) { const g = fused.get(id), p = g.attributes.position, k = g.attributes.skinIndex, ok = ['leftLowerLeg', 'leftFoot'].map(n => JOINTS.indexOf(n)), z = shin.getWorldPosition(new Vector3()).z; let a = 1e9, b = -1e9;
  for (let i = 0; i < p.count; i++) if (ok.includes(k.getX(i))) { a = Math.min(a, p.getZ(i)); b = Math.max(b, p.getZ(i)); } return { thigh, sole, toe: (b - z) * .8, heel: (a - z) * .8 }; }

export async function dress(A, body, mats) {
  const model = await getScene(A.av.look);
  if (A.disposed) return A;
  const materials = new Map();
  const bend = fuse(model, A.av.look);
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
  const legs = legSize(Y('leftUpperLeg') - Y('leftLowerLeg'), Y('leftLowerLeg') - bounds.min.y, A.av.look, node('leftLowerLeg'));
  legs.ankle = Y('leftFoot') - bounds.min.y;
  const scale = 1 / (.9 * (bounds.max.y - bounds.min.y));
  A.hipH = (hips.getWorldPosition(new Vector3()).y - bounds.min.y) * scale;
  body.scale.setScalar(scale);
  body.position.y = -bounds.min.y * scale;
  body.add(model);
  fitHead(head, .073, .042);
  A.mat.transparent = A.mat.transparent;
  A.mat.opacity = A.mat.opacity;
  const base = body.position.y, gait = makeGait({ ...legs, unit: scale });
  // 這兩個模型的手臂垂在身側，肘膝各自有轉軸。
  A.update = (moving, phase, t, pose = {}) => {
    const rest = pose.sit || pose.lie, g = gait(moving, pose.d, t, rest, pose);
    const breath = Math.sin(t * 2.1);
    limbs.forEach(({ sign, arm, elbow, leg, knee, foot }, i) => {
      const a = g.arms[i];
      const wv = (pose.waveL ? !i : i) && pose.wave > 0 && !pose.lie ? Math.min(1, (1.7 - pose.wave) * 6, pose.wave * 5) : 0;
      arm.rotation.set(pose.sit ? -.56 : pose.can && !i ? -1.05 : -a.f, rest ? 0 : sign * a.tw, sign * (pose.sit ? .35 : rest ? .26 : .14 * (1 - g.k) + a.out + .018 * breath), 'ZXY');
      elbow.rotation.x = pose.sit ? -.46 : pose.can && !i ? -.16 : -a.el;
      elbow.rotation.z = 0; if (wv) { arm.rotation.x *= 1 - wv; arm.rotation.y *= 1 - wv; arm.rotation.z += (sign * 2.35 - arm.rotation.z) * wv; elbow.rotation.x *= 1 - wv; elbow.rotation.z = sign * wv * (.35 + .42 * Math.sin(t * 13)); }   /* 揮手 */
      leg.rotation.set(pose.sit ? -1.48 : -g.legs[i].f, 0, rest ? 0 : sign * g.legs[i].out);
      knee.rotation.x = pose.sit ? pose.low ? .12 : 1.48 : g.legs[i].knee;
      foot.rotation.x = rest ? 0 : g.legs[i].foot;
    });
    spine.rotation.set(g.cl + .008 * breath, g.twist, g.cr);
    head.rotation.set(pose.sleep ? .16 : .012 * breath - chinLift + g.head, g.hturn, g.roll); bend();
    body.rotation.set(g.lean, g.pel, g.sway);
    body.position.set(g.side, base - g.drop, g.fwd);
  };
  A.ok = true;
  return A;
}
