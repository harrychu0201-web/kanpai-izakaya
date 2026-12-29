/* 小鎮變輕（2026/12/26 Harry「切低畫質還是很卡很當」→「做吧」）
   站在廣場一格要畫 50 多萬個三角形，屋瓦、窗框不管多遠都照畫，而且每個三角形都各自帶三個點（重複的點沒有共用）。
   這裡在載入時處理一次：
   1. 共用重複的點，點的資料也壓小：畫出來一模一樣，顯示卡要算的點少很多。
   2. 每一塊街景另外做兩種簡單版（meshoptimizer），遠到差別在畫面上不到一兩點才換過去，走近就換回原本的。
   3. 門、窗、燈籠紙這些零碎的小東西真的併成一塊，一次畫完；會轉的門、晚上會變色的窗，變的時候才改那幾個點。
      （試過 BatchedMesh：Windows 的 Chrome 會把它拆回一塊一塊畫，在 Harry 的電腦上量不出變快，格子切小還變慢，不要再用。） */
import { AdditiveBlending, BufferAttribute, BufferGeometry, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector3 } from 'three';
import { MeshoptSimplifier as MS } from 'meshoptimizer/simplifier';

const ERR = [.006, .035], MINT = 240;   // 兩種簡單版允許差幾公尺；太小的零件不用做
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
    await MS.ready;
    const own = opt && opt.own, mine = m => { for (let q = m; q; q = q.parent) if (q === own()) return true; return false; }, bits = list.filter(m => big(m) && !(m.parent === scene && m.material.vertexColors) && /* 整塊街景走 one()，才有遠近三種 */ m.visible && m.layers.isEnabled(0) && !m.material.map && !m.material.transparent && !m.material.isShaderMaterial && (m.material.isMeshBasicMaterial || m.material.isMeshLambertMaterial && m.material.vertexColors) && m.material !== opt.leaf && m.matrixWorld.determinant() > 0 && !(own && mine(m)));
    for (const m of list) if (own && mine(m)) m.userData = Object.assign({}, m.userData, { nolod: 1 });   /* 自己的家不換簡單版 */
    follow(bits); list = list.filter(m => !bits.includes(m) || m.layers.isEnabled(0)); let T = performance.now(); const uses = new Map(); for (const m of list) uses.set(m.geometry, (uses.get(m.geometry) || 0) + 1);
    const J = list.filter(m => big(m) && uses.get(m.geometry) === 1); let i = 0;
    for (const m of J) { one(m); i++; if (performance.now() - T > 40) { onP && onP(i / J.length); await tick(); T = performance.now(); } }
    return st;
  }
  function lods(w) {
    /* 比較時把顏色、法線也算進去：窗框和牆不會糊在一起 */
    const A = new Float32Array(w.n * 6); for (let i = 0; i < w.n; i++) { A[i * 6] = w.N[i * 4] / 32767; A[i * 6 + 1] = w.N[i * 4 + 1] / 32767; A[i * 6 + 2] = w.N[i * 4 + 2] / 32767; if (w.C) { A[i * 6 + 3] = Math.sqrt(w.C[i * 4] / 65535); A[i * 6 + 4] = Math.sqrt(w.C[i * 4 + 1] / 65535); A[i * 6 + 5] = Math.sqrt(w.C[i * 4 + 2] / 65535); } else if (w.U) { A[i * 6 + 3] = w.U[i * 2]; A[i * 6 + 4] = w.U[i * 2 + 1]; } }
    const idx = [w.idx]; let src = w.idx; for (let q = 0; q < 2; q++) { const e = ERR[q]; const [r] = MS.simplifyWithAttributes(src, w.P, 3, A, 6, [e, e, e, e * 4, e * 4, e * 4], null, 0, e, ['ErrorAbsolute', 'Prune']); src = r.length < src.length * .85 ? r : src; idx.push(src); } return idx; }
  /* 門、窗、燈籠紙這些零碎的小東西：各自會轉、會變色（晚上開燈），但一樣可以一次畫。原本的物件留著管動作，只是不自己畫 */
  const F = [], tv = new Vector3();
  function follow(list) {
    const by = new Map(); for (const m of list) { const q = m.material, k = q.type + q.side + q.flatShading + q.toneMapped + m.castShadow + m.receiveShadow + m.renderOrder; (by.get(k) || by.set(k, []).get(k)).push(m); }
    for (const ms of by.values()) { if (ms.length < 3) continue; const its = []; let nv = 0, ni = 0; for (const m of ms) { const w = weld(m.geometry); if (!w) continue; its.push([m, w]); nv += w.n; ni += w.idx.length; }
      if (its.length < 3) continue; const f = ms[0], P = new Float32Array(nv * 3), N = new Int16Array(nv * 4), C = new Float32Array(nv * 3).fill(1), I = new (nv < 65536 ? Uint16Array : Uint32Array)(ni), g = new BufferGeometry(); let v = 0, i = 0;
      const pa = new BufferAttribute(P, 3), na = new BufferAttribute(N, 4, true), ca = new BufferAttribute(C, 3);   /* 晚上的燈會亮過 1，不能壓成整數 */
      g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('color', ca); g.setIndex(new BufferAttribute(I, 1));
      const mt = f.material.clone(); mt.color.set(1, 1, 1); mt.userData = {}; mt.vertexColors = true; const mm = new Mesh(g, mt); mm.castShadow = f.castShadow; mm.receiveShadow = f.receiveShadow; mm.renderOrder = f.renderOrder; mm.frustumCulled = false; mm.userData.keep = 1; mm._ld = 6;
      for (const [m, w] of its) { for (let k = 0; k < w.idx.length; k++) I[i++] = w.idx[k] + v; F.push({ m, w, v, pa, na, ca, mx: new Float32Array(16), c: -1, on: null }); v += w.n; m.layers.disable(0); m.layers.disable(31); m.castShadow = false; m.userData.lean = 1; } scene.add(mm); }
    sync();
  }
  const shown = m => { for (let q = m; q; q = q.parent) if (!q.visible) return false; return true; };
  function sync() { for (const q of F) { const e = q.m.matrixWorld.elements, on = shown(q.m); let d = on !== q.on; if (!d) for (let i = 0; i < 16; i++) if (Math.abs(e[i] - q.mx[i]) > 1e-5) { d = true; break; }
      if (d) { q.on = on; q.mx.set(e); const w = q.w, P = q.pa.array, N = q.na.array; for (let i = 0; i < w.n; i++) { const o = (q.v + i) * 3, n = (q.v + i) * 4; if (!on) { P[o] = P[o + 1] = P[o + 2] = 0; continue; } tv.set(w.P[i * 3], w.P[i * 3 + 1], w.P[i * 3 + 2]).applyMatrix4(q.m.matrixWorld); P[o] = tv.x; P[o + 1] = tv.y; P[o + 2] = tv.z; tv.set(w.N[i * 4], w.N[i * 4 + 1], w.N[i * 4 + 2]).transformDirection(q.m.matrixWorld).multiplyScalar(32767); N[n] = tv.x; N[n + 1] = tv.y; N[n + 2] = tv.z; } q.pa.addUpdateRange(q.v * 3, w.n * 3); q.pa.needsUpdate = true; q.na.addUpdateRange(q.v * 4, w.n * 4); q.na.needsUpdate = true; }
      const c = q.m.material.color, h = c.r + c.g * 7.13 + c.b * 57.7; if (h !== q.c) { q.c = h; const w = q.w, C = q.ca.array; for (let i = 0; i < w.n; i++) { const o = (q.v + i) * 3; C[o] = c.r * (w.C ? w.C[i * 4] / 65535 : 1); C[o + 1] = c.g * (w.C ? w.C[i * 4 + 1] / 65535 : 1); C[o + 2] = c.b * (w.C ? w.C[i * 4 + 2] / 65535 : 1); } q.ca.addUpdateRange(q.v * 3, w.n * 3); q.ca.needsUpdate = true; } } }
  function one(m) {
    const g = m.geometry, tris = (g.index ? g.index.count : g.attributes.position.count) / 3; if (tris < MINT) return; const w = weld(g); if (!w) return;
    st.full += tris; st.verts0 += tris * 3; st.verts += w.n; const old = { ...g.attributes }; let idx = [w.idx], cnt = [w.idx.length];
    idx = m.userData.nolod ? [w.idx, w.idx, w.idx] : lods(w); cnt = idx.map(x => x.length);
    st.t1 += cnt[1] / 3; st.t2 += cnt[2] / 3;
    const Ix = w.n < 65536 ? Uint16Array : Uint32Array, all = new Ix(cnt[0] + cnt[1] + cnt[2]); all.set(idx[0], 0); all.set(idx[1], cnt[0]); all.set(idx[2], cnt[0] + cnt[1]);
    for (const k of Object.keys(old)) g.deleteAttribute(k); g.dispose();
    g.setIndex(new BufferAttribute(all, 1)); g.setAttribute('position', new BufferAttribute(w.P, 3)); g.setAttribute('normal', new BufferAttribute(w.N, 4, true)); if (w.U) g.setAttribute('uv', new BufferAttribute(w.U, 2)); if (w.C) g.setAttribute('color', new BufferAttribute(w.C, 4, true));
    g.setDrawRange(0, cnt[0]); g.computeBoundingBox(); g.computeBoundingSphere(); m.updateWorldMatrix(true, false);
    m.userData = Object.assign({}, m.userData, { lean: 1 }); L.push({ m, g, box: g.boundingBox.clone().applyMatrix4(m.matrixWorld), r: [[0, cnt[0]], [cnt[0], cnt[1]], [cnt[0] + cnt[1], cnt[2]]], k: 0 });
  }
  /* 地面：平的地方不用切那麼細（整座島一次算，不會有裂縫），再切成一塊塊，看不到的那幾塊不畫 */
  const groundTiles = [];
  async function ground(tm, size) {
    await MS.ready; const g = tm.geometry, w = weld((() => { const q = new BufferGeometry(); q.setAttribute('position', g.attributes.position); q.setAttribute('normal', g.attributes.normal); q.setIndex(g.index); return q; })()); if (!w) return;
    const A = new Float32Array(w.n * 3); for (let i = 0; i < w.n * 3; i++) A[i] = w.N[(i / 3 | 0) * 4 + i % 3] / 32767;
    const [ix] = MS.simplifyWithAttributes(w.idx, w.P, 3, A, 3, [.12, .12, .12], null, 0, .02, ['ErrorAbsolute', 'LockBorder']); st.g0 = w.idx.length / 3; st.g1 = ix.length / 3;
    const cell = new Map(); for (let i = 0; i < ix.length; i += 3) { const x = (w.P[ix[i] * 3] + w.P[ix[i + 1] * 3] + w.P[ix[i + 2] * 3]) / 3, z = (w.P[ix[i] * 3 + 2] + w.P[ix[i + 1] * 3 + 2] + w.P[ix[i + 2] * 3 + 2]) / 3, k = Math.floor(x / size) + ',' + Math.floor(z / size); let c = cell.get(k); if (!c) cell.set(k, c = []); c.push(ix[i], ix[i + 1], ix[i + 2]); }
    for (const c of cell.values()) { const map = new Map(), I = new Uint32Array(c.length); c.forEach((v, i) => { let q = map.get(v); if (q === undefined) map.set(v, q = map.size); I[i] = q; }); const P = new Float32Array(map.size * 3), N = new Int16Array(map.size * 4); for (const [v, q] of map) { for (let j = 0; j < 3; j++) { P[q * 3 + j] = w.P[v * 3 + j]; N[q * 4 + j] = w.N[v * 4 + j]; } }
      const e = new BufferGeometry(); e.setAttribute('position', new BufferAttribute(P, 3)); e.setAttribute('normal', new BufferAttribute(N, 4, true));
      // 分區邊界固定，隔壁區換精度時不會露出水面。遠近版本共用頂點。
      const [far] = MS.simplify(I, P, 3, 0, .12, ['ErrorAbsolute','LockBorder']);
      const Index = map.size < 65536 ? Uint16Array : Uint32Array;
      const indices = new Index(I.length + far.length);
      indices.set(I); indices.set(far,I.length);
      e.setIndex(new BufferAttribute(indices,1));
      e.setDrawRange(0,I.length);
      e.computeBoundingBox();
      const m = new Mesh(e, tm.material); m.receiveShadow = tm.receiveShadow; m.castShadow = tm.castShadow; m.renderOrder = tm.renderOrder; m.userData.keep = 1; tm.add(m);
      groundTiles.push({e,near:I.length,far:far.length,reduced:false});
    }
    const e0 = new BufferGeometry(); e0.setAttribute('position', new BufferAttribute(new Float32Array(9), 3)); e0.setAttribute('normal', new BufferAttribute(new Float32Array(9), 3)); e0.setDrawRange(0, 0); tm.geometry = e0; g.dispose();
  }
  /* 換簡單版：差別在畫面上小於 px 點才換；換回來的距離近一點，站在交界不會一直換 */
  const pickK = (d, f, o) => { if (st.force !== undefined) return st.force; let k = 0; for (let i = 0; i < 2; i++) if (d > ERR[i] * f / px * (o > i ? .88 : 1)) k = i + 1; return k; };
  let t = 0; const px = opt && opt.px || 1.1;
  function update(dt, h, now) { if (F.length) sync(); if ((t -= dt) > 0 && !now) return; t = .15; const f = h / (2 * Math.tan(camera.fov * Math.PI / 360));
    for (const tile of groundTiles) {
      const d = tile.e.boundingBox.distanceToPoint(camera.position);
      const reduced = d > Math.max(75,.12*f/px)*(tile.reduced ? .86 : 1);
      if (reduced === tile.reduced) continue;
      tile.reduced = reduced;
      tile.e.setDrawRange(reduced ? tile.near : 0, reduced ? tile.far : tile.near);
    }
    for (const q of L) { const d = q.box.distanceToPoint(camera.position); q.m._ld = d; const k = pickK(d, f, q.k); if (k !== q.k) { q.k = k; q.g.setDrawRange(q.r[k][0], q.r[k][1]); } } }
  return { run, ground, update, st, L, F };
}

/* 晚上的燈暈：以前一盞燈畫一次，晚上多畫三四十次。改成全部一次畫；位置、大小、亮度照原本每盞燈的設定 */
export function glowBatch(scene, sprites, map) {
  const list = sprites.filter(s => s.isSprite), n = list.length; if (!n) return { sync() { } };
  const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const P = new InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(DynamicDrawUsage), C = new InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(DynamicDrawUsage); g.setAttribute('iP', P); g.setAttribute('iC', C); g.instanceCount = 0;
  const m = new ShaderMaterial({ defines: { GLOWADD: '' }, uniforms: { map: { value: map } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'attribute vec4 iP, iC; varying vec2 vU; varying vec4 vC; void main(){ vU = position.xy + .5; vC = iC; vec4 v = viewMatrix * vec4(iP.xyz, 1.); v.xy += position.xy * iP.w; gl_Position = projectionMatrix * v; }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying vec4 vC; void main(){ gl_FragColor = texture2D(map, vU) * vC;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 3; mesh.userData.keep = 1; mesh.userData.glowB = 1; scene.add(mesh); for (const s of list) s.layers.disableAll(); const v = new Vector3();
  const on = s => { for (let q = s; q; q = q.parent) if (!q.visible) return false; return true; };
  return { mesh, sync() { let c = 0; for (const s of list) { if (!s.parent || s.material.opacity < .01 || !on(s)) continue; s.getWorldPosition(v); P.array.set([v.x, v.y, v.z, s.scale.x], c * 4); const k = s.material.color; C.array.set([k.r, k.g, k.b, s.material.opacity], c * 4); c++; } g.instanceCount = c; mesh.visible = c > 0; if (c) { P.needsUpdate = C.needsUpdate = true; } } };
}
