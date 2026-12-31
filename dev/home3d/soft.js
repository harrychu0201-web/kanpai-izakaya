/* 圓潤版的造型（2026/12/24 廣場樣圖）：樹、石頭、草叢、屋瓦、燈籠去配合大頭公仔，人不動。
   真的櫻花樹（照片看到的）：樹冠比樹高還寬、像一把傘；樹幹短、低處就分成幾支粗枝；花是一球一球的，球頂亮、球和球之間與底下暗；樹冠底是平的，看得到樹幹。
   屋瓦：一片片下緣是圓的，下排被上排壓住；屋面中段微微鼓起；屋脊是整條圓瓦，兩頭收圓。
   燈籠：圓角方形的厚屋頂（邊緣下垂、有厚度）、紙罩中段鼓、木柱上下收。
   石頭：河邊磨過的圓石，底部埋進土裡，寬大於高。
   全部只用頂點顏色，不用貼圖；同一種東西共用一份形狀。 */
import * as THREE from 'three';
import { snowy } from './winter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z), C = h => new THREE.Color(h);
/* 顏色降飽和、往奶油色靠一點，色相不變 */
export function dull(hex, s = .7, k = .1) { const c = C(hex), h = {}; c.getHSL(h, THREE.SRGBColorSpace); c.setHSL(h.h, h.s * s, h.l, THREE.SRGBColorSpace); return '#' + c.lerp(C('#efe3cb'), k).getHexString(); }

/* 圓角方塊：24 個頂點、44 個三角形，法線照面給，邊角自己會變圓（RoundedBoxGeometry 要 108 個以上） */
export function cbox(w, h, d, r) {
  if (Math.min(w, h, d) < .05 || Math.max(w, h, d) < .22) return new THREE.BoxGeometry(w, h, d);   /* 太小看不出圓角 */
  const S = [w / 2, h / 2, d / 2], mn = Math.min(w, h, d); r = Math.min(r ?? .09, mn * .36);
  const P = [], N = [], U = [], I = [], id = {};
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const sb of [-1, 1]) for (const sc of [-1, 1]) { const p = [0, 0, 0], n = [0, 0, 0], q = [0, 0, 0]; p[a] = s * S[a]; p[b] = sb * (S[b] - r); p[c] = sc * (S[c] - r); n[a] = s; q[a] = s; q[b] = sb; q[c] = sc; id[a + ':' + q] = P.length / 3; P.push(...p); N.push(...n);
    U.push(a === 0 ? (s * -q[2] + 1) / 2 : (q[0] * (a === 2 ? s : 1) + 1) / 2, a === 1 ? (1 - q[2]) / 2 : (q[1] + 1) / 2); } }
  const g3 = i => V(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), tri = (i, j, k) => { const A = g3(i), B = g3(j), D = g3(k), n = B.clone().sub(A).cross(D.clone().sub(A)); if (n.dot(A.clone().add(B).add(D)) < 0) I.push(i, k, j); else I.push(i, j, k); };
  const quad = (a, b, c, e) => { tri(a, b, c); tri(b, e, c); };
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) { const b = (a + 1) % 3, c = (a + 2) % 3, k = (x, y) => { const q = []; q[a] = s; q[b] = x; q[c] = y; return id[a + ':' + q]; }; quad(k(-1, -1), k(1, -1), k(-1, 1), k(1, 1)); }
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const k = (f, z) => { const q = []; q[a] = sa; q[b] = sb; q[c] = z; return id[f + ':' + q]; }; quad(k(a, -1), k(b, -1), k(a, 1), k(b, 1)); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const q = [x, y, z]; tri(id['0:' + q], id['1:' + q], id['2:' + q]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
/* 側面輪廓轉一圈；sq>2 時是圓角方形 */
export function lathe(pts, seg = 20, sq = 0) { const cr = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.LatheGeometry(cr.getPoints(pts.length * 2), seg);
  if (sq) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < 1e-5) continue; const k = 1 / Math.pow(Math.pow(Math.abs(x / r), sq) + Math.pow(Math.abs(z / r), sq), 1 / sq); p.setXYZ(i, x * k, p.getY(i), z * k); } g.computeVertexNormals(); }
  return g; }
export const latheL = (pts, seg = 20) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);

/* 磨圓的石頭：低頻起伏、底部壓平 */
const RK = {};
export function pebble(seed, det = 2) { const key = (seed % 6) + ':' + det; if (RK[key]) return RK[key]; const r = mul(seed % 6 * 91 + 5), g = mergeV(new THREE.IcosahedronGeometry(1, det)), p = g.attributes.position; const w = [0, 1, 2].map(() => [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1, r() * 6]);
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)); let k = 1; for (const q of w) k += Math.sin(v.x * q[0] * 2 + v.y * q[1] * 2 + v.z * q[2] * 2 + q[3]) * .085; v.multiplyScalar(k); if (v.y < -.35) v.y = -.35 + (v.y + .35) * .3; p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return RK[key] = g; }
function mergeV(g) { const m = new Map(), P = [], I = [], p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join(); let j = m.get(k); if (j === undefined) { j = P.length / 3; m.set(k, j); P.push(p.getX(i), p.getY(i), p.getZ(i)); } I.push(j); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setIndex(I); o.computeVertexNormals(); return o; }

/* 一團一團的葉子：每團一顆微凹凸的圓球，表面一片片圓葉像鱗片往下蓋；球頂亮、團和團的縫與底下暗 */
function clumps(list, o) {
  const r = mul(o.seed), P = [], N = [], K = [], I = [], top = C(o.top), mid = C(o.mid), low = C(o.low), t = C(0);
  let y0 = 1e9, y1 = -1e9; for (const c of list) { y0 = Math.min(y0, c[1] - c[3] * o.sq); y1 = Math.max(y1, c[1] + c[3] * o.sq); }
  const ctr = V(0, (y0 + y1) / 2 - .3, 0);
  const near = (v, me) => { let d = 9; for (const c of list) { if (c === me) continue; d = Math.min(d, Math.hypot(v.x - c[0], (v.y - c[1]) / o.sq, v.z - c[2]) - c[3]); } return d; };
  const col = (v, n, j, d) => { const h = (v.y - y0) / (y1 - y0), k = cl(h * .62 + n.y * .36 + .1, 0, 1) * (.55 + .45 * ss(-.04, o.gap, d)) + j; if (k < .5) t.copy(low).lerp(mid, cl(k * 2, 0, 1)); else t.copy(mid).lerp(top, cl(k * 2 - 1, 0, 1)); K.push(t.r, t.g, t.b); };
  for (const c of list) { const [cx, cy, cz, R] = c, b = mergeV(new THREE.IcosahedronGeometry(1, 1)).attributes.position, base = P.length / 3, idx = mergeV(new THREE.IcosahedronGeometry(1, 1)).index.array;
    for (let i = 0; i < b.count; i++) { const n = V(b.getX(i), b.getY(i), b.getZ(i)), rr = R * .95, v = V(cx + n.x * rr, cy + n.y * rr * o.sq, cz + n.z * rr); const m = n.clone().lerp(v.clone().sub(ctr).normalize(), .25).normalize(); P.push(v.x, v.y, v.z); N.push(m.x, m.y, m.z); col(v, n, -.16, near(v, c)); }
    for (const i of idx) I.push(base + i);
    const nl = Math.round(o.dens * R * R), ga = 2.39996;
    for (let i = 0; i < nl; i++) { const y = 1 - (i + .5) / nl * 1.72, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * ga + r() * .5, n = V(Math.cos(a) * q, y, Math.sin(a) * q); const v = V(cx + n.x * R * .95, cy + n.y * R * .95 * o.sq, cz + n.z * R * .95), d = near(v, c); if (d < -.06 || v.y < (o.y0 ?? -9)) continue;
      const nn = V(n.x, n.y / o.sq, n.z).normalize(); let dn = V(0, -1, 0).addScaledVector(nn, nn.y); if (dn.lengthSq() < .02) dn = V(Math.cos(a), 0, Math.sin(a)); dn.normalize(); dn.applyAxisAngle(nn, (r() - .5) * o.twist); const sd = nn.clone().cross(dn).normalize(), L = o.leaf * (.85 + r() * .35), w = L * o.wide, up = L * o.lift;
      const m = nn.clone().lerp(v.clone().sub(ctr).normalize(), .25).normalize(), bs = P.length / 3, j = (r() - .5) * o.jit;
      /* 圓葉：7 個點，中間鼓、尖端圓 */
      for (const [s, u, h] of [[0, -.35, 0], [-.48, .16, .45], [.48, .16, .45], [-.42, .68, .9], [.42, .68, .9], [0, .96, 1]]) { const p = v.clone().addScaledVector(sd, s * w * 2 * .5).addScaledVector(dn, u * L).addScaledVector(nn, .02 + h * up); P.push(p.x, p.y, p.z); const q2 = m.clone().addScaledVector(sd, s * .35).addScaledVector(dn, (u - .3) * .3).normalize(); N.push(q2.x, q2.y, q2.z); col(p, nn, j - .08 + h * .13, d); }
      for (const f of [[0, 1, 2], [1, 3, 2], [2, 3, 4], [3, 5, 4]]) { const A = V().fromArray(P, (bs + f[0]) * 3), B = V().fromArray(P, (bs + f[1]) * 3), D = V().fromArray(P, (bs + f[2]) * 3); const nr = B.sub(A).cross(D.sub(A)); if (nr.dot(nn) < 0) I.push(bs + f[0], bs + f[2], bs + f[1]); else I.push(bs + f[0], bs + f[1], bs + f[2]); } } }
  return geo(P, N, K, I);
}
function geo(P, N, K, I) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); return g; }
/* 樹枝：沿曲線由粗到細，根部外張 */
function limb(pts, rad, c0, c1, n = 6, m = 8) { const cv = new THREE.CatmullRomCurve3(pts.map(p => V(...p))), P = [], N = [], K = [], I = [], a = C(c0), b = C(c1), t = C(0); const fr = cv.computeFrenetFrames(n, false);
  for (let i = 0; i <= n; i++) { const p = cv.getPoint(i / n), R = rad(i / n); for (let j = 0; j <= m; j++) { const q = j / m * 6.2832, nx = fr.normals[i].clone().multiplyScalar(Math.cos(q)).addScaledVector(fr.binormals[i], Math.sin(q)); P.push(p.x + nx.x * R, p.y + nx.y * R, p.z + nx.z * R); N.push(nx.x, nx.y, nx.z); t.copy(a).lerp(b, cl(i / n + (j % 2 ? .08 : -.08), 0, 1)); K.push(t.r, t.g, t.b); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; I.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); } const g = geo(P, N, K, I); { const A = V().fromArray(P, 0), B = V().fromArray(P, 3), D = V().fromArray(P, (m + 1) * 3), nr = B.sub(A).cross(D.sub(A)); if (nr.dot(V().fromArray(N, 0)) < 0) for (let i = 0; i < I.length; i += 3) { const q = I[i]; I[i] = I[i + 1]; I[i + 1] = q; } g.setIndex(I); } return g; }
const leafM = new THREE.MeshLambertMaterial({ vertexColors: true, name: 'SoftLeaf' }), woodM = new THREE.MeshLambertMaterial({ vertexColors: true, name: 'SoftWood' }), stoneM = new THREE.MeshLambertMaterial({ vertexColors: true, name: 'SoftStone' });
snowy(leafM, 'leaf'); snowy(woodM, 'full'); snowy(stoneM, 'full');
export const triOf = o => { let n = 0; o.traverse(q => { if (q.isMesh) n += q.geometry.index.count / 3; }); return n; };
export const SOFTM = { leaf: leafM, wood: woodM };
export const PALS = { pink: { top: '#fccbc8', mid: '#ed95a0', low: '#b25974' }, green: { top: '#b0ce5d', mid: '#72a43e', low: '#3f7836' } };
export function tree(kind, seed) {
  const pink = kind === 'pink', r = mul(seed * 77 + 3), g = new THREE.Group(), pal = PALS[pink ? 'pink' : 'green'], L = [];
  const W = pink ? 1.5 : 1.12, y = pink ? 2.62 : 2.45, n = pink ? 6 : 5, a0 = r() * 6;
  for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.2832 + (r() - .5) * .35, q = W * (.86 + r() * .22); L.push([Math.cos(a) * q, y + (r() - .5) * .34, Math.sin(a) * q, (pink ? .86 : .84) + r() * .2]); }
  for (let i = 0; i < 3; i++) { const a = a0 + .6 + i / 3 * 6.2832, q = pink ? .62 : .46; L.push([Math.cos(a) * q, y + (pink ? .72 : .88) + (r() - .5) * .2, Math.sin(a) * q, .86 + r() * .14]); }
  if (!pink) L.push([(r() - .5) * .3, y + 1.45, (r() - .5) * .3, .74]);
  L.push([0, y + .1, 0, 1.05]);
  const leaf = new THREE.Mesh(clumps(L, pink ? { ...pal, seed: seed + 9, sq: .84, dens: 290, leaf: .175, wide: .95, lift: .3, twist: 1.3, jit: .05, gap: .34 } : { ...pal, seed: seed + 9, sq: .86, dens: 120, leaf: .215, wide: .78, lift: .3, twist: .9, jit: .12, gap: .32 }), leafM);
  const parts = [], bk = pink ? ['#6d5148', '#8a6a5c'] : ['#76593f', '#947253'], lean = (r() - .5) * .08, fk = pink ? 1.15 : 1.3;
  parts.push(limb([[0, -.12, 0], [lean * .4, fk * .5, 0], [lean, fk, lean * .4], [lean * 1.2, fk + .5, 0]], t => (pink ? .3 : .25) * (1 - t * .35) + .2 * Math.pow(1 - t, 5), ...bk));
  for (let i = 0; i < 4; i++) { const a = a0 + i / 4 * 6.2832 + .4, q = W * .8; parts.push(limb([[lean, fk - .12, lean * .4], [lean + Math.cos(a) * q * .4, fk + .45, Math.sin(a) * q * .4], [Math.cos(a) * q, y, Math.sin(a) * q]], t => (pink ? .18 : .15) * (1 - t * .55), ...bk, 3, 5)); }
  /* 櫻花的細枝平常藏在花裡，冬天花收起來才看得到 */
  if (pink) for (const [x, ty, z, R] of L.slice(0, n + 3)) for (let i = 0; i < 4; i++) { const a = Math.atan2(z, x) + (i - 1.5) * .72 + (r() - .5) * .3, up = .3 + r() * .5, q = R * .74;
    parts.push(limb([[x * .72, ty - .16, z * .72], [x + Math.cos(a) * q * .42, ty + up * .42, z + Math.sin(a) * q * .42], [x + Math.cos(a) * q, ty + up * .78, z + Math.sin(a) * q]], t => .062 * (1 - t * .78), ...bk, 3, 4)); }
  if (pink) leaf.userData.bloom = 1;
  g.add(leaf, new THREE.Mesh(mergeGeometries(parts), woodM)); return g;
}
export function bush(seed, dots) { const r = mul(seed * 31 + 2), L = [], n = 4; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + r(); L.push([Math.cos(a) * .5, .34 + r() * .08, Math.sin(a) * .42, .42 + r() * .1]); } L.push([0, .56, 0, .52]);
  const g = new THREE.Group(); g.add(new THREE.Mesh(clumps(L, { top: '#8db04c', mid: '#5c8c38', low: '#37632f', seed, sq: .88, dens: 90, leaf: .2, wide: .8, lift: .28, twist: 1, jit: .12, gap: .16 }), leafM));
  if (dots) { const P = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, y = .95 - i * .05, c = L[i % L.length], n2 = V(Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)); const s = new THREE.IcosahedronGeometry(.105, 0); s.scale(1, .7, 1); s.translate(c[0] + n2.x * c[3], c[1] + n2.y * c[3] * .88 + .02, c[2] + n2.z * c[3]); P.push(tint(mergeV(s), i % 4 ? dots : '#fbf1e2')); } g.add(new THREE.Mesh(mergeGeometries(P), stoneM)); } return g; }
function tint(g, c) { const k = C(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
/* 矮樹籬：一整條圓角的葉團 */
const HG = {}; export function hedge(w, h, d) { const key = [w, h, d].join(); if (!HG[key]) { const L = [], r = mul(Math.round(w * 100)), n = Math.round(w / .3); for (let i = 0; i < n; i++) { const x = -w / 2 + .3 + i * (w - .6) / (n - 1); L.push([x, h * .34, (i % 2 ? .1 : -.1), .36 + r() * .04]); if (i % 2 === 0 || r() < .5) L.push([x + (r() - .5) * .16, h * .66 + r() * .1, (r() - .5) * .22, .27 + r() * .1]); } HG[key] = clumps(L, { top: '#a9c465', mid: '#749d49', low: '#48743c', seed: 5, sq: .95, dens: 200, leaf: .2, wide: .62, lift: .5, twist: 1.8, jit: .14, gap: .07, y0: .1 }); } return new THREE.Mesh(HG[key], leafM); }
/* 寬圓葉的小草株（代替尖葉的蕨） */
export function herb(seed) { const r = mul(seed + 60), P = [], N = [], K = [], I = [], lo = C('#3a6629'), hi = C('#7aa544'), t = C(0); const n = 9; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .4, L = .42 + r() * .16, w = .13 + r() * .03, lean = .35 + r() * .5, sd = V(-Math.sin(a), 0, Math.cos(a)), o = V(Math.cos(a), 0, Math.sin(a)), b = P.length / 3; for (const [s, u] of [[-.25, 0], [.25, 0], [-.8, .4], [.8, .4], [-1, .7], [1, .7], [-.5, .95], [.5, .95]]) { const p = o.clone().multiplyScalar(.04 + lean * u * u * L * 1.2 + u * .05).addScaledVector(sd, s * w); p.y = u * L * (1.1 - lean * .35 * u); P.push(p.x, p.y, p.z); N.push(o.x * -.2, 1, o.z * -.2); t.copy(lo).lerp(hi, u); K.push(t.r, t.g, t.b); } for (const q of [0, 2, 4]) { I.push(b + q, b + q + 1, b + q + 2, b + q + 1, b + q + 3, b + q + 2); I.push(b + q, b + q + 2, b + q + 1, b + q + 1, b + q + 2, b + q + 3); } } const g = new THREE.Group(); g.add(new THREE.Mesh(geo(P, N, K, I), leafM)); return g; }
/* 岩石：很多個切面圍起來、稜角磨圓（真的海蝕岩有大塊的面，不是一顆球）；頂面亮、底下和凹處暗 */
export function rock(seed, det = 2) { const r = mul(seed * 53 + 11), pl = []; for (let i = 0; i < 13; i++) { const y = 1 - (i + .5) / 13 * 1.7, a = i * 2.4 + r() * .9, q = Math.sqrt(1 - y * y); pl.push([Math.cos(a) * q, y, Math.sin(a) * q, .7 + r() * .3]); }
  const g = mergeV(new THREE.IcosahedronGeometry(1, det)), p = g.attributes.position, K = []; const lo = C('#57534d'), hi = C('#a59c8c'), t = C(0);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let k = 0; for (const f of pl) k += Math.pow(Math.max(0, x * f[0] + y * f[1] + z * f[2]) / f[3], 12); k = Math.pow(k, -1 / 12); p.setXYZ(i, x * k, Math.max(y * k, -.45), z * k); }
  g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { t.copy(lo).lerp(hi, cl(.2 + nn.getY(i) * .5 + ss(-.5, .9, p.getY(i)) * .35, 0, 1)); K.push(t.r, t.g, t.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); const q = new THREE.Group(); q.add(new THREE.Mesh(g, stoneM)); return q; }

/* 圓瓦：下緣是圓的、中間鼓、下緣有厚度 */
const TL = {}; export function tileG(w, l, th) { const key = [w.toFixed(2), l.toFixed(2), th].join(); if (TL[key]) return TL[key]; const X = [-1, -.72, 0, .72, 1], S = [[0, .25], [.6, .9], [1, .82], [1, -.25]], P = [], I = []; for (const [s, h] of S) for (const x of X) { const e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x), 2.6) * .999)), Lx = l - w * .3 * (1 - e); P.push(x * w / 2, th * h * (.42 + .58 * e) , s * Lx); } const m = X.length; for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < m - 1; j++) { const k = i * m + j; I.push(k, k + m, k + 1, k + 1, k + m, k + m + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return TL[key] = g; }
/* 石板路貼圖外的共用顏色 */
export const GREEN = { a: '#a3b978', b: '#93ab6b' };

/* 換掉花草樹木模型：照原本模型的寬高縮放，擺的位置和大小都不用改 */
export function softLib(lib) {
  const wrap = (name, obj, h, wd) => { const o = lib[name]; if (!o) return; o.updateMatrixWorld(true); const b0 = new THREE.Box3().setFromObject(o), s0 = b0.getSize(V()), b1 = new THREE.Box3().setFromObject(obj), s1 = b1.getSize(V()); const k = h ? 1 / h : wd === 'box' ? 1 : (Math.max(s0.x, s0.z) / Math.max(s1.x, s1.z)) * (wd || 1); const g = new THREE.Group(); if (wd === 'box') obj.scale.set(s0.x / s1.x, s0.y / s1.y, s0.z / s1.z); else obj.scale.setScalar(k); g.add(obj); g.updateMatrixWorld(true); lib[name] = g; };
  wrap('CherryBlossom_1', tree('pink', 1), .37); wrap('CherryBlossom_4', tree('pink', 2), .37);
  ['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'CommonTree_5'].forEach((n, i) => wrap(n, tree('green', i + 3), .66));
  wrap('Bush_Common_Flowers', bush(1, '#ee9a98'), 0, .85); wrap('Bush_Large_Flowers', bush(2, '#b9a0dc'), 0, .85); wrap('Bush_Long_1', bush(3), 0, .8);
  wrap('Plant_1_Big', herb(1), 0, .68); wrap('Fern_1', herb(2), 0, .66);
  ['Grass_Common_Short', 'Grass_Common_Tall', 'Grass_Wispy_Short', 'Grass_Wide_Tall', 'Clover_1'].forEach((n, i) => wrap(n, herb(i + 5), 0, .7));
  ['Rock_Big_1', 'Rock_Big_2', 'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3', 'Pebble_Round_1', 'Pebble_Round_3', 'Pebble_Square_2'].forEach((n, i) => wrap(n, rock(i, i < 2 ? 3 : i < 5 ? 2 : 1), 0, 'box'));
}
