/* 招牌菜工房：食材的重力、碰撞、堆疊（Rapier 0.17.3，2026-12-23 Harry：任何食材都要像現實一樣）
   平底鍋和餐盤共用。每次放手就把那個容器裡所有切塊放進物理世界，靜止後把位置寫回網格（平常不耗電）。
   - 實心的東西用一個凸包；葉子、香蕉、麵這類彎的或中空的切成小格，各自一個凸包拼起來，才不會隔空浮著
   - 盤緣有真的高度可以靠，鍋子有鍋壁；掉出盤子的回傳給呼叫的人處理
   - 醬料、粉的小點記住自己沾在哪一塊上，跟著那一塊走
   - 飯和蛋液的碎塊只當作不會動的底（量太多，手機吃不消） */
import * as T from 'three';
let R, loading, sim;
const V = T.Vector3, Q = T.Quaternion;
export const physicsReady = () => !!R;
export const physicsBusy = () => !!sim;
export function loadPhysics() {
  if (R) return Promise.resolve(R.version());
  if (!loading) {
    const file = './rapier-0.17.3.js';
    loading = import(file).then(async api => { await api.init(); R = api; return R.version(); }).catch(e => { loading = null; throw e; });
  }
  return loading;
}

const MAX_MOVING = 90, STILL = 40; // STILL：連續幾步幾乎不動就算靜止
// 碰撞外形只留每個方向最外面的點：點太多時 27 塊要算十幾秒
const DIRS = Array.from({ length: 34 }, (_, i) => { const y = 1 - 2 * (i + .5) / 34, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [r * Math.cos(a), y, r * Math.sin(a)]; });
function hullOf(points, grow = 1) {
  if (points.length < 12) return null;
  const keep = new Set();
  for (const [x, y, z] of DIRS) { let best = 0, bd = -1e9; for (let i = 0; i < points.length; i += 3) { const d = points[i] * x + points[i + 1] * y + points[i + 2] * z; if (d > bd) { bd = d; best = i; } } keep.add(best); }
  const out = new Float32Array(keep.size * 3); let n = 0; for (const i of keep) { out[n++] = points[i] * grow; out[n++] = points[i + 1] * grow; out[n++] = points[i + 2] * grow; }
  return keep.size >= 4 ? R.ColliderDesc.convexHull(out) : null;
}
// 一塊食材 → 一或多個凸包（座標以外框中心為原點、已乘上畫面大小）
function shapes(world, g, c, k, flat, many) {
  const p = g.attributes.position.array, all = [], step = Math.max(1, Math.ceil(p.length / 3 / 900)) * 3;
  for (let i = 0; i < p.length; i += step) all.push((p[i] - c.x) * k, (p[i + 1] - c.y) * k, (p[i + 2] - c.z) * k);
  const one = hullOf(all, 1.05); // 只留外圍的點會比真的略小，放大一點補回來，切片才不會互相插進去
  if (one && !flat) { // 和凸包差不多大就是實心的；差很多才是彎的或中空的
    if (g.userData.solid == null) { const t = world.createCollider(one); g.userData.solid = meshVolume(p) * k * k * k / Math.max(1e-12, t.volume()); world.removeCollider(t, false); }
    if (g.userData.solid > .55 || many) return [one];
  }
  // 彎的、薄的：沿長寬高切格子
  const s = g.boundingBox.getSize(new V()), m = Math.max(s.x, s.y, s.z), n = ['x', 'y', 'z'].map(a => Math.max(1, Math.min(many ? 2 : 4, Math.round(s[a] / m * (many ? 2 : 4))))), cell = {};
  for (let i = 0; i < p.length; i += 9) { // 每個三角形放進它中心的那一格
    const q = [0, 1, 2].map(j => (p[i + j] + p[i + 3 + j] + p[i + 6 + j]) / 3), lo = g.boundingBox.min;
    const key = [q[0] - lo.x, q[1] - lo.y, q[2] - lo.z].map((v, j) => Math.min(n[j] - 1, Math.floor(v / Math.max(1e-6, [s.x, s.y, s.z][j]) * n[j]))).join();
    const a = cell[key] || (cell[key] = []);
    if (a.length < 900) for (let j = 0; j < 9; j += 3) { const x = (p[i + j] - c.x) * k, y = (p[i + j + 1] - c.y) * k, z = (p[i + j + 2] - c.z) * k; a.push(x, y - .003, z, x, y + .003, z); }
  }
  const out = Object.values(cell).map(a => hullOf(a)).filter(Boolean);
  return out.length ? out : one ? [one] : [];
}
function meshVolume(p) { let v = 0; for (let i = 0; i < p.length; i += 9) v += (p[i] * (p[i + 4] * p[i + 8] - p[i + 5] * p[i + 7]) - p[i + 1] * (p[i + 3] * p[i + 8] - p[i + 5] * p[i + 6]) + p[i + 2] * (p[i + 3] * p[i + 7] - p[i + 4] * p[i + 6])) / 6; return Math.abs(v); }

function container(world, s) {
  const fix = d => world.createCollider(d.setFriction(.75).setRestitution(.02));
  if (s.plateMesh) {
    // 盤緣照盤子的剖面（盤心平、往外慢慢翹起）做成實心的扇形塊；用整張網格當碰撞面會慢好幾倍
    for (const [r0, y0, r1, y1] of [[.4, .019, .58, .032], [.58, .032, .662, .053]]) for (let i = 0; i < 24; i++) {
      const pts = []; for (const a of [i * Math.PI / 12, (i + 1) * Math.PI / 12]) for (const [r, y] of [[r0, 0], [r0, y0], [r1, 0], [r1, y1]]) pts.push(r * Math.cos(a), y - s.y, r * Math.sin(a));
      const h = R.ColliderDesc.convexHull(new Float32Array(pts)); if (h) fix(h);
    }
    fix(R.ColliderDesc.cylinder(.1, .4).setTranslation(0, -.111, 0));   // 盤心墊實，快的東西不會穿過去
    fix(R.ColliderDesc.cuboid(3, .1, 3).setTranslation(0, -s.y - .1, 0)); // 桌面
  } else {
    fix(R.ColliderDesc.cylinder(.1, .42).setTranslation(0, -.1, 0));
    for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16; // 鍋壁往外斜，上面再加高擋住彈出去的
      fix(R.ColliderDesc.cuboid(.02, .3, .042).setTranslation(.375 * Math.cos(a), .27, .375 * Math.sin(a)).setRotation(new Q().setFromAxisAngle(new V(0, 1, 0), -a))); }
  }
}

function dotsOf(b) { return ['_drop', '_dust', '_flake', '_gold'].map(k => b[k]).filter(o => o && o.count); }
function tieDots(b, list) {
  if (!list.length) return;
  const m4 = new T.Matrix4(), p = new V();
  for (const im of dotsOf(b)) for (let i = 0; i < im.count; i++) {
    im.getMatrixAt(i, m4); p.setFromMatrixPosition(m4);
    let best = null, bd = 1e9; for (const o of list) { const d = o.m.geometry.boundingBox.distanceToPoint(p); if (d < bd) { bd = d; best = o; } }
    if (bd < .03) best.dots.push([im, i, m4.clone()]);
  }
}
/** 移動（拖著或物理中）的那一塊：把沾在上面的醬料點一起帶走 */
function carryDots(o) { const m4 = new T.Matrix4(); for (const [im, i, at] of o.dots) { im.setMatrixAt(i, m4.multiplyMatrices(o.m.matrix, at)); im.instanceMatrix.needsUpdate = true; } }
export function grab(b, m) { m.geometry.computeBoundingBox(); const o = { b, m, dots: [] }; const list = b.meshes.map(x => { if (!x.geometry.boundingBox) x.geometry.computeBoundingBox(); return x === m ? o : { m: x, dots: [] }; }); tieDots(b, list); return o; }
export function moveGrab(o, x, y, z) { o.m.position.set(x, y, z); o.m.updateMatrix(); carryDots(o); }
/** 把網格的位移、轉動寫進幾何裡，網格歸零 */
export function bake(m) {
  m.updateMatrix(); m.geometry.applyMatrix4(m.matrix); m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere();
  m.position.set(0, 0, 0); m.quaternion.identity(); m.updateMatrix(); m.updateMatrixWorld(true);
}

// 盤子上哪些會動：剛放手的，還有壓在「被拿走或轉動的那塊」上面的。其他放好的待著不動（2026-12-25 Harry：菜有點難弄）
function shaken(s, fresh, skip) {
  const all = s.batches.flatMap(b => b.meshes.map(m => { b.g.updateMatrixWorld(true); if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return { m, box: m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld) }; }));
  const seed = m => fresh.has(m) || (skip instanceof Set ? skip.has(m) : m === skip), on = new Set(all.filter(o => seed(o.m)).map(o => o.m));
  for (let grew = true; grew;) { grew = false;
    for (const a of all) if (!on.has(a.m)) for (const o of all) if (on.has(o.m) && a.box.min.y > o.box.min.y + .015 && a.box.clone().expandByScalar(.01).intersectsBox(o.box)) { on.add(a.m); grew = true; break; } }
  return on;
}
/** s：容器；fresh：剛放手的切塊（Set）；opt.lift 從多高落下、opt.spin 帶一點翻滾、opt.skip 手上正拿著的那塊；opt.done(掉出去的切塊) */
export function release(s, fresh, opt = {}) {
  finishPhysics(); if (!R) return 0;
  const world = new R.World({ x: 0, y: -9.81, z: 0 }), parts = [], origin = new V(s.x, s.y, s.z); world.timestep = 1 / 60;
  container(world, s);
  const todo = s.batches.flatMap(b => b.meshes.map(m => ({ b, m, isNew: fresh.has(m) }))).filter(o => !(opt.skip instanceof Set ? opt.skip.has(o.m) : o.m === opt.skip)).sort((a, b) => b.isNew - a.isNew);
  let total = 0;
  const loose = s.plateMesh ? shaken(s, fresh, opt.skip) : null;
  for (const o of todo) {
    const { b, m, isNew } = o, g = m.geometry; b.g.updateMatrixWorld(true);
    if (!g.boundingBox) g.computeBoundingBox();
    const c = g.boundingBox.getCenter(new V()), home = b.g.localToWorld(c.clone()).sub(origin), k = b.size, q = b.g.quaternion;
    const free = !b.loose && !b.mix && parts.length < MAX_MOVING && (!loose || loose.has(m));
    const list = shapes(world, g, c, k, opt.flat && opt.flat(b), b.meshes.length > 8);
    if (!list.length) continue;
    total++;
    if (isNew) home.y += opt.lift || 0;
    const d = (free ? R.RigidBodyDesc.dynamic() : R.RigidBodyDesc.fixed()).setTranslation(home.x, home.y, home.z).setRotation(q);
    // 盤子上：煮好的菜是濕的、黏的，先放好的會待著，不會被後來的推著滑（2026-12-25 Harry：菜有點難弄）
    const calm = !!s.plateMesh, sz = g.boundingBox.getSize(new V()), round = Math.min(sz.x, sz.y, sz.z) > Math.max(sz.x, sz.y, sz.z) * .7; // 小番茄這種圓的，落下就停住，不會滾走
    if (free) d.setLinearDamping(calm ? isNew && opt.spin ? 1.2 : 7 : .9).setAngularDamping(calm ? round ? 40 : isNew && opt.spin ? 5 : 14 : 2.6);
    const body = world.createRigidBody(d);
    for (const h of list) world.createCollider(h.setFriction(calm ? 1.6 : .85).setRestitution(calm ? 0 : .03).setDensity(.8), body);
    if (!free) continue;
    if (isNew && opt.spin) body.setAngvel({ x: (Math.random() - .5) * opt.spin, y: (Math.random() - .5) * opt.spin, z: (Math.random() - .5) * opt.spin }, true);
    parts.push({ body, m, b, c, dots: [] });
  }
  for (const b of s.batches) tieDots(b, parts.filter(o => o.b === b));
  sim = { world, parts, origin, s, time: 0, steps: 0, still: 0, done: opt.done };
  return total;
}
function step() {
  sim.world.step(); sim.steps++;
  if (sim.s.plateMesh && sim.steps === 26) for (const o of sim.parts) { o.body.setLinearDamping(6); o.body.setAngularDamping(Math.max(9, o.body.angularDamping())); } // 落定以後就黏住
  let fast = 0; for (const o of sim.parts) { const v = o.body.linvel(), w = o.body.angvel(); fast = Math.max(fast, Math.hypot(v.x, v.y, v.z), Math.hypot(w.x, w.y, w.z) * .06);
    if (sim.steps > 120) { const f = .94; o.body.setLinvel({ x: v.x * f, y: v.y, z: v.z * f }, false); o.body.setAngvel({ x: w.x * f, y: w.y * f, z: w.z * f }, false); } }
  sim.still = fast < .02 ? sim.still + 1 : 0;
  return sim.still < STILL && sim.steps < 300;
}
function show() {
  for (const o of sim.parts) { const { body, m, b, c } = o;
    m.quaternion.copy(b.g.quaternion).invert().multiply(new Q().copy(body.rotation()));
    m.position.copy(body.translation()).add(sim.origin); b.g.worldToLocal(m.position).sub(c.clone().applyQuaternion(m.quaternion));
    m.updateMatrix(); carryDots(o); }
}
export function advancePhysics(dt) {
  if (!sim) return; sim.time += Math.min(dt, .1); let on = true;
  while (on && sim.time >= 1 / 60) { on = step(); sim.time -= 1 / 60; }
  show(); if (!on) finishPhysics();
}
/** 結束模擬。還在半空中就先算到落地，不會停在空中。 */
export function finishPhysics() {
  if (!sim) return;
  const cap = Math.max(150, sim.steps); while (sim.still < 12 && sim.steps < cap && step());
  show(); const { world, parts, s, done } = sim, out = [];
  for (const o of parts) { const p = o.body.translation(); if (s.plateMesh && (Math.hypot(p.x, p.z) > .7 || p.y < -.5)) out.push(o.m); }
  sim = null; for (const o of parts) { bake(o.m); } world.free();
  if (done) done(out);
}
