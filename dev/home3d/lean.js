/* 小鎮變輕（2026/12/26 Harry「切低畫質還是很卡很當」→「做吧」）
   站在廣場一格要畫 50 多萬個三角形，屋瓦、窗框不管多遠都照畫，而且每個三角形都各自帶三個點（重複的點沒有共用）。
   這裡在載入時處理一次：
   1. 共用重複的點，點的資料也壓小：畫出來一模一樣，顯示卡要算的點少很多。
   2. 每一塊街景另外做兩種簡單版（meshoptimizer），遠到差別在畫面上不到一兩點才換過去，走近就換回原本的。
   三種放在同一份資料裡，換的時候只改「從哪裡畫到哪裡」，不會頓。 */
import { BufferAttribute, BufferGeometry, Mesh, Vector3 } from 'three';
import { MeshoptSimplifier as MS } from 'meshoptimizer/simplifier';

const ERR = [.02, .07], MINT = 240;   // 兩種簡單版允許差幾公尺；太小的零件不用做
const tick = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });

/* 共用重複的點。位置照原樣，只有法線和顏色壓成 16 位元 */
export function weld(g) {
  const p = g.attributes.position, nm = g.attributes.normal, uv = g.attributes.uv, col = g.attributes.color, ix = g.index, n = ix ? ix.count : p.count;
  if (!nm || p.isInterleavedBufferAttribute) return null;
  const W = 3 + 3 + (uv ? 2 : 0) + (col ? 3 : 0), key = new Int32Array(W), f32 = new Float32Array(key.buffer), cap = 1 << Math.ceil(Math.log2(Math.max(16, n * 1.6))), tab = new Int32Array(cap).fill(-1), data = new Int32Array(n * W), out = new Uint32Array(n); let c = 0;
  for (let i = 0; i < n; i++) { const v = ix ? ix.getX(i) : i; f32[0] = p.getX(v) + 0; f32[1] = p.getY(v) + 0; f32[2] = p.getZ(v) + 0;
    key[3] = Math.round(nm.getX(v) * 32767); key[4] = Math.round(nm.getY(v) * 32767); key[5] = Math.round(nm.getZ(v) * 32767); let o = 6;
    if (uv) { f32[o++] = uv.getX(v) + 0; f32[o++] = uv.getY(v) + 0; } if (col) { key[o++] = Math.round(Math.min(1, col.getX(v)) * 65535); key[o++] = Math.round(Math.min(1, col.getY(v)) * 65535); key[o++] = Math.round(Math.min(1, col.getZ(v)) * 65535); }
    let h = 2166136261; for (let k = 0; k < W; k++) { h = Math.imul(h ^ key[k], 16777619); h ^= h >>> 15; } h = (h >>> 0) & (cap - 1);
    for (;;) { const t = tab[h]; if (t < 0) { tab[h] = c; data.set(key, c * W); out[i] = c++; break; } let same = true; for (let k = 0; k < W; k++) if (data[t * W + k] !== key[k]) { same = false; break; } if (same) { out[i] = t; break; } h = (h + 1) & (cap - 1); } }
  const df = new Float32Array(data.buffer), P = new Float32Array(c * 3), N = new Int16Array(c * 4), U = uv && new Float32Array(c * 2), C = col && new Uint16Array(c * 4);
  for (let i = 0; i < c; i++) { const b = i * W; P[i * 3] = df[b]; P[i * 3 + 1] = df[b + 1]; P[i * 3 + 2] = df[b + 2]; N[i * 4] = data[b + 3]; N[i * 4 + 1] = data[b + 4]; N[i * 4 + 2] = data[b + 5]; let o = b + 6; if (U) { U[i * 2] = df[o++]; U[i * 2 + 1] = df[o++]; } if (C) { C[i * 4] = data[o]; C[i * 4 + 1] = data[o + 1]; C[i * 4 + 2] = data[o + 2]; C[i * 4 + 3] = 65535; } }
  return { n: c, idx: out, P, N, U, C };
}

export function makeLean(scene, camera, opt) {
  const L = [], st = { full: 0, verts0: 0, verts: 0, t1: 0, t2: 0 };
  const big = m => m.isMesh && !m.isInstancedMesh && !m.isSkinnedMesh && !Array.isArray(m.material) && !m.userData.lean && !m.userData.keep && m.geometry && m.geometry.attributes.normal && !Object.keys(m.geometry.morphAttributes || {}).length;
  /* 只處理不會動的街景：由島上把清單給進來 */
  async function run(list, onP) {
    await MS.ready; let T = performance.now(); const uses = new Map(); for (const m of list) uses.set(m.geometry, (uses.get(m.geometry) || 0) + 1);
    const J = list.filter(m => big(m) && uses.get(m.geometry) === 1); let i = 0;
    for (const m of J) { one(m); i++; if (performance.now() - T > 40) { onP && onP(i / J.length); await tick(); T = performance.now(); } }
    return st;
  }
  function one(m) {
    const g = m.geometry, tris = (g.index ? g.index.count : g.attributes.position.count) / 3; if (tris < MINT) return; const w = weld(g); if (!w) return;
    st.full += tris; st.verts0 += tris * 3; st.verts += w.n; const old = { ...g.attributes }; let idx = [w.idx], cnt = [w.idx.length];
    /* 比較時把顏色、法線也算進去：窗框和牆不會糊在一起 */
    const A = new Float32Array(w.n * 6); for (let i = 0; i < w.n; i++) { A[i * 6] = w.N[i * 4] / 32767; A[i * 6 + 1] = w.N[i * 4 + 1] / 32767; A[i * 6 + 2] = w.N[i * 4 + 2] / 32767; if (w.C) { A[i * 6 + 3] = Math.sqrt(w.C[i * 4] / 65535); A[i * 6 + 4] = Math.sqrt(w.C[i * 4 + 1] / 65535); A[i * 6 + 5] = Math.sqrt(w.C[i * 4 + 2] / 65535); } else if (w.U) { A[i * 6 + 3] = w.U[i * 2]; A[i * 6 + 4] = w.U[i * 2 + 1]; } }
    let src = w.idx; for (let q = 0; q < 2; q++) { const e = ERR[q]; const [r] = MS.simplifyWithAttributes(src, w.P, 3, A, 6, [e * .5, e * .5, e * .5, e * 3, e * 3, e * 3], null, 0, e, ['ErrorAbsolute', 'Prune', 'Permissive']); src = r.length < src.length * .85 ? r : src; idx.push(src); cnt.push(src.length); }
    st.t1 += cnt[1] / 3; st.t2 += cnt[2] / 3;
    const Ix = w.n < 65536 ? Uint16Array : Uint32Array, all = new Ix(cnt[0] + cnt[1] + cnt[2]); all.set(idx[0], 0); all.set(idx[1], cnt[0]); all.set(idx[2], cnt[0] + cnt[1]);
    for (const k of Object.keys(old)) g.deleteAttribute(k); g.dispose();
    g.setIndex(new BufferAttribute(all, 1)); g.setAttribute('position', new BufferAttribute(w.P, 3)); g.setAttribute('normal', new BufferAttribute(w.N, 4, true)); if (w.U) g.setAttribute('uv', new BufferAttribute(w.U, 2)); if (w.C) g.setAttribute('color', new BufferAttribute(w.C, 4, true));
    g.setDrawRange(0, cnt[0]); g.computeBoundingBox(); g.computeBoundingSphere(); m.updateWorldMatrix(true, false);
    m.userData = Object.assign({}, m.userData, { lean: 1 }); L.push({ m, g, box: g.boundingBox.clone().applyMatrix4(m.matrixWorld), r: [[0, cnt[0]], [cnt[0], cnt[1]], [cnt[0] + cnt[1], cnt[2]]], k: 0 });
  }
  /* 地面：平的地方不用切那麼細（整座島一次算，不會有裂縫），再切成一塊塊，看不到的那幾塊不畫 */
  async function ground(tm, size) {
    await MS.ready; const g = tm.geometry, w = weld((() => { const q = new BufferGeometry(); q.setAttribute('position', g.attributes.position); q.setAttribute('normal', g.attributes.normal); q.setIndex(g.index); return q; })()); if (!w) return;
    const A = new Float32Array(w.n * 3); for (let i = 0; i < w.n * 3; i++) A[i] = w.N[(i / 3 | 0) * 4 + i % 3] / 32767;
    const [ix] = MS.simplifyWithAttributes(w.idx, w.P, 3, A, 3, [.12, .12, .12], null, 0, .02, ['ErrorAbsolute', 'LockBorder']); st.g0 = w.idx.length / 3; st.g1 = ix.length / 3;
    const cell = new Map(); for (let i = 0; i < ix.length; i += 3) { const x = (w.P[ix[i] * 3] + w.P[ix[i + 1] * 3] + w.P[ix[i + 2] * 3]) / 3, z = (w.P[ix[i] * 3 + 2] + w.P[ix[i + 1] * 3 + 2] + w.P[ix[i + 2] * 3 + 2]) / 3, k = Math.floor(x / size) + ',' + Math.floor(z / size); let c = cell.get(k); if (!c) cell.set(k, c = []); c.push(ix[i], ix[i + 1], ix[i + 2]); }
    for (const c of cell.values()) { const map = new Map(), I = new Uint32Array(c.length); c.forEach((v, i) => { let q = map.get(v); if (q === undefined) map.set(v, q = map.size); I[i] = q; }); const P = new Float32Array(map.size * 3), N = new Int16Array(map.size * 4); for (const [v, q] of map) { for (let j = 0; j < 3; j++) { P[q * 3 + j] = w.P[v * 3 + j]; N[q * 4 + j] = w.N[v * 4 + j]; } }
      const e = new BufferGeometry(); e.setAttribute('position', new BufferAttribute(P, 3)); e.setAttribute('normal', new BufferAttribute(N, 4, true)); e.setIndex(new BufferAttribute(map.size < 65536 ? new Uint16Array(I) : I, 1)); const m = new Mesh(e, tm.material); m.receiveShadow = tm.receiveShadow; m.castShadow = tm.castShadow; m.renderOrder = tm.renderOrder; m.userData.keep = 1; tm.add(m); }
    const e0 = new BufferGeometry(); e0.setAttribute('position', new BufferAttribute(new Float32Array(9), 3)); e0.setAttribute('normal', new BufferAttribute(new Float32Array(9), 3)); e0.setDrawRange(0, 0); tm.geometry = e0; g.dispose();
  }
  /* 換簡單版：差別在畫面上小於 px 點才換；換回來的距離近一點，站在交界不會一直換 */
  let t = 0; const px = opt && opt.px || 1.5;
  function update(dt, h, now) { if ((t -= dt) > 0 && !now) return; t = .15; const f = h / (2 * Math.tan(camera.fov * Math.PI / 360));
    for (const q of L) { const d = q.box.distanceToPoint(camera.position); q.m._ld = d; let k = 0; for (let i = 0; i < 2; i++) if (d > ERR[i] * f / px * (q.k > i ? .88 : 1)) k = i + 1; if (st.force !== undefined) k = st.force; if (k !== q.k) { q.k = k; q.g.setDrawRange(q.r[k][0], q.r[k][1]); } } }
  function full() { for (const q of L) { q.k = 0; q.g.setDrawRange(q.r[0][0], q.r[0][1]); } }
  return { run, ground, update, full, st, L };
}
