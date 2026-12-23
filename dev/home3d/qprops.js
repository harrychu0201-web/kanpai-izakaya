/* 我的島的小故事用到的東西（2026/12/23 作者同意）。真實構造拆解：
   棧橋外段：兩根縱樑架在木樁上，橫鋪一塊塊厚木板（每塊寬窄、色差、釘子位置都不同，板間留縫）；木樁泡水那截發黑長青苔，頂端綁麻繩。
     壞掉的樣子：木樁歪、板子翹起、斷成兩截垂到水裡、幾塊漂走。
   貨船：木殼船身是一片片剖面放樣出來的（船頭高、舷邊有護木），水線下紅漆、上面白漆藍線；甲板、駕駛室（木窗框、屋簷）、桅杆吊臂、舷邊掛舊輪胎、甲板上木箱麻袋。
   山燈：石座、方木柱、燈箱（四根角柱＋格子＋和紙）、兩層木片疊的屋頂。壞掉時整盞歪掉、紙發黃沒有光。
   黃帽子：圓頂布帽一圈帽簷微翹，深色滾邊，鬆緊帶垂下來。
   信：厚紙信封、封口蓋下來有厚度、紅色封蠟、泡過水邊緣發皺。
   長桌：厚木板桌面（邊緣不規則）、短腳；上面土鍋、烤串盤、飯糰、毛豆、酒壺。坐墊是方的、中間凹。
   所有不會動的零件都合併成單一頂點色網格，手機只畫一次。 */
import { Group, Mesh, BufferGeometry, Float32BufferAttribute, BoxGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, IcosahedronGeometry, TorusGeometry, PlaneGeometry, TubeGeometry, CircleGeometry, CatmullRomCurve3, MeshStandardMaterial, MeshBasicMaterial, Color, Vector2, Vector3, Matrix4, Quaternion, Euler } from 'three';

const TAU = Math.PI * 2;
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const MAT = new MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0 });
const MAT2 = new MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0, side: 2 });
const _q = new Quaternion(), _e = new Euler(), _m = new Matrix4(), _c = new Color(), _c2 = new Color();

/* 倒角方塊：8 個角各切一刀，木板、石塊的邊才不會像紙箱 */
function cbox(w, h, d, b = .02) {
  const X = w / 2, Y = h / 2, Z = d / 2; b = Math.min(b, X * .9, Y * .9, Z * .9); const P = [];
  const quad = (a, c, e, f) => P.push(...a, ...c, ...e, ...a, ...e, ...f), tri = (a, c, e) => P.push(...a, ...c, ...e);
  const v = (sx, sy, sz, ax) => [sx * (X - (ax === 0 ? 0 : b)), sy * (Y - (ax === 1 ? 0 : b)), sz * (Z - (ax === 2 ? 0 : b))];
  for (const s of [1, -1]) { const o = s > 0 ? (a, b2, c, d2) => quad(a, b2, c, d2) : (a, b2, c, d2) => quad(d2, c, b2, a);
    o(v(s, -1, 1, 0), v(s, -1, -1, 0), v(s, 1, -1, 0), v(s, 1, 1, 0)); o(v(-1, s, 1, 1), v(1, s, 1, 1), v(1, s, -1, 1), v(-1, s, -1, 1)); o(v(-1, -1, s, 2), v(1, -1, s, 2), v(1, 1, s, 2), v(-1, 1, s, 2)); }
  const edge = (a, b2, c, d2, n) => { const u = new Vector3().subVectors(new Vector3(...b2), new Vector3(...a)), w2 = new Vector3().subVectors(new Vector3(...c), new Vector3(...a)); if (u.cross(w2).dot(n) > 0) quad(a, b2, c, d2); else quad(d2, c, b2, a); };
  for (const s of [1, -1]) for (const t of [1, -1]) {
    edge(v(-1, s, t, 1), v(1, s, t, 1), v(1, s, t, 2), v(-1, s, t, 2), new Vector3(0, s, t)); edge(v(s, -1, t, 0), v(s, 1, t, 0), v(s, 1, t, 2), v(s, -1, t, 2), new Vector3(s, 0, t)); edge(v(s, t, -1, 0), v(s, t, 1, 0), v(s, t, 1, 1), v(s, t, -1, 1), new Vector3(s, t, 0)); }
  for (const a of [1, -1]) for (const c of [1, -1]) for (const e of [1, -1]) { const p = [v(a, c, e, 0), v(a, c, e, 1), v(a, c, e, 2)]; if (a * c * e > 0) tri(...p); else tri(p[2], p[1], p[0]); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}
const lathe = (pts, seg = 18) => new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), seg);
function rodG(a, b, r1, r2 = r1, seg = 8) { const A = new Vector3(...a), B = new Vector3(...b), L = A.distanceTo(B), g = new CylinderGeometry(r2, r1, L, seg); g.translate(0, L / 2, 0); _q.setFromUnitVectors(new Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.applyQuaternion(_q); g.translate(...a); return g; }
const ropeG = (pts, r = .02, n = 24) => new TubeGeometry(new CatmullRomCurve3(pts.map(p => new Vector3(...p))), n, r, 5, false);

/* 收集零件 → 一個網格。c 可以是顏色或 (x,y,z,r)=>顏色；n 是顏色雜訊；dk 是越低越暗（接觸處） */
class Kit {
  constructor(seed) { this.r = rng(seed || 1); this.P = []; this.N = []; this.C = []; }
  add(g, c, o = {}) {
    if (g.index) { const t = g.toNonIndexed(); g.dispose(); g = t; }
    if (o.s) g.scale(...(Array.isArray(o.s) ? o.s : [o.s, o.s, o.s])); if (o.r) g.applyQuaternion(_q.setFromEuler(_e.set(...o.r, 'YXZ'))); if (o.p) g.translate(...o.p);
    if (this.M) g.applyMatrix4(this.M);
    const p = g.attributes.position, n = g.attributes.normal, one = 1 + (this.r() - .5) * (o.v == null ? .1 : o.v), nz = o.n == null ? .05 : o.n;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); this.P.push(x, y, z); this.N.push(n.getX(i), n.getY(i), n.getZ(i)); _c.set(typeof c === 'function' ? c(x, y, z, this.r) : c); const k = one * (1 + (this.r() - .5) * nz) * (n.getY(i) < -.5 ? .72 : 1); this.C.push(_c.r * k, _c.g * k, _c.b * k); }
    g.dispose(); return this;
  }
  at(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) { this.M = new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz, 'YXZ')), new Vector3(s, s, s)); return this; }
  home() { this.M = null; return this; }
  mesh(two, sh = true) { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new Float32BufferAttribute(this.C, 3)); const m = new Mesh(g, two ? MAT2 : MAT); m.castShadow = sh; m.receiveShadow = true; return m; }
}

const WOOD = ['#b98a55', '#a97a48', '#c39662', '#9d7040', '#b38452'];

/* ───── 棧橋外段：x 從 PX1（接舊棧橋）往西到 PX0，z 中心 PZ ───── */
export const ARM = { x0: -2, x1: 8.6, z0: 50.6, z1: 53.2 };
const AZ = (ARM.z0 + ARM.z1) / 2, STEP = .46, TOP = .26;
export const PLANKS = (() => { const r = rng(5), out = []; for (let x = ARM.x1 - .25, i = 0; x > ARM.x0; x -= STEP, i++) out.push({ i, x, w: STEP - .05 - r() * .035, l: 2.6 + (r() - .5) * .16, ry: (r() - .5) * .03, c: WOOD[Math.floor(r() * WOOD.length)], dy: (r() - .5) * .018 }); return out; })();
function plankInto(k, q, o) { k.add(cbox(q.w, .1, o && o.l || q.l, .016), q.c, Object.assign({ v: .16, n: .12 }, o)); }
export function plankMesh(q) { const k = new Kit(q.i + 40); plankInto(k, q); for (const s of [-1, 1]) for (const d of [-.09, .09]) k.add(new CylinderGeometry(.018, .018, .02, 6), '#4a4038', { p: [d, .055, s * (q.l / 2 - .22)] }); return k.mesh(); }
function pile(k, x, z, lean, top) { k.at(x, 0, z, 0, lean[0], lean[1]); k.add(lathe([[.13, -2.2], [.15, -1.2], [.145, -.55], [.13, -.3], [.128, top - .03], [.1, top], [0, top + .005]], 10), (a, y) => y < -.35 ? '#2f3a2c' : y < -.05 ? '#5c4a34' : '#8c6a42', { n: .16 }); for (const y of [top - .16, top - .21, top - .26]) k.add(new TorusGeometry(.137, .022, 5, 12), '#c9b083', { r: [Math.PI / 2, 0, 0], p: [0, y, 0] }); k.home(); }
export function armFrame(ok) {
  const k = new Kit(9), r = rng(3);
  const xs = [7.2, 4.6, 2, -.6];
  xs.forEach((x, i) => { for (const s of [-1, 1]) pile(k, x, AZ + s * 1.18, ok ? [0, 0] : [s * .05 * i * .7 + (r() - .5) * .1, i ? .1 + r() * .14 : .02], ok ? .62 : .5 - i * .08); });
  if (ok) for (const s of [-1, 1]) k.add(cbox(ARM.x1 - ARM.x0, .16, .13, .02), '#80603a', { p: [(ARM.x0 + ARM.x1) / 2, TOP - .14, AZ + s * .95] });
  else { for (const s of [-1, 1]) k.add(cbox(2.7, .16, .13, .02), '#80603a', { p: [7.3, TOP - .2, AZ + s * .95], r: [0, 0, .06 + s * .02] });
    k.add(cbox(3.1, .16, .13, .02), '#6d5031', { p: [3.6, -.42, AZ + .8], r: [.2, .1, .22] });
    /* 前面幾塊還在但翹起來，後面斷掉垂進水裡 */
    PLANKS.slice(0, 6).forEach((q, i) => plankInto(k, q, { p: [q.x, TOP - .02 - i * .045 + (i === 2 ? .09 : 0), AZ + (r() - .5) * .2], r: [(i % 2 ? 1 : -1) * (.03 + i * .022), (r() - .5) * .2, i === 4 ? .3 : (r() - .5) * .12] }));
    [[5.4, -.28, .5, -.5, 1.25], [4.8, -.38, -.7, .62, 1.1], [3.7, -.44, .1, -.35, 1.5]].forEach(([x, y, z, rx, l], i) => plankInto(k, PLANKS[7 + i], { l, p: [x, y, AZ + z], r: [rx, .5 - i * .4, .15] })); }
  return k.mesh();
}
/* 漂在水上的木板（各自浮沉） */
export function floaters() { return [[2.2, 54.6, .7], [6.4, 54.2, -.4], [-.8, 51.2, 1.3], [4.4, 49.8, 2.2]].map(([x, z, a], i) => { const k = new Kit(70 + i), m = (plankInto(k, PLANKS[10 + i], { l: 1 + i * .25 }), k.mesh()); m.position.set(x, 0, z); m.rotation.y = a; return m; }); }

/* 木牌：柱子＋板子，字用貼圖 */
export function signpost(tex, w, h, o = {}) {
  const g = new Group(), k = new Kit(12); k.add(cbox(.11, o.ph || 1.25, .11, .02), '#7a5836', { p: [0, (o.ph || 1.25) / 2 - .1, 0], n: .14 }); k.add(cbox(w, h, .06, .015), '#c09058', { p: [0, o.y || .95, .08], n: .12 }); for (const s of [-1, 1]) k.add(new SphereGeometry(.022, 6, 4), '#4a4038', { p: [s * (w / 2 - .07), (o.y || .95) + h / 2 - .06, .115] });
  g.add(k.mesh()); const f = new Mesh(new PlaneGeometry(w - .04, h - .04), new MeshStandardMaterial({ map: tex, transparent: true, roughness: .95 })); f.position.set(0, o.y || .95, .114); g.add(f); return g;
}
/* 山路的指路牌：兩片箭頭板 */
export function waysign(texA, texB) {
  const g = new Group(), k = new Kit(13); k.add(lathe([[.1, -.2], [.085, .4], [.075, 1.9], [.05, 2.02], [0, 2.04]], 9), '#74522f', { n: .16 });
  const arrow = (y, ry, tex, s) => { const q = new Kit(14 + y * 10 | 0); q.add(cbox(1.05, .27, .055, .014), '#c4955c', { p: [s * .32, 0, .09], n: .12 }); const t = cbox(.2, .2, .055, .014); t.rotateZ(Math.PI / 4); q.add(t, '#c4955c', { p: [s * .845, 0, .0895], n: .1 }); const m = q.mesh(), a = new Group(); a.add(m); const f = new Mesh(new PlaneGeometry(.98, .24), new MeshStandardMaterial({ map: tex, transparent: true, roughness: .95 })); f.position.set(s * .32, 0, .122); a.add(f); a.position.y = y; a.rotation.y = ry; return a; };
  g.add(k.mesh(), arrow(1.62, 0, texA, 1), arrow(1.26, .12, texB, -1)); return g;
}

/* ───── 貨船：船頭朝 -x，長約 8.4 ───── */
export function cargoBoat(nameTex) {
  const g = new Group(), k = new Kit(21), L = 8.4, NS = 22, NP = 9, S = [];
  const half = u => 1.42 * Math.pow(Math.sin(Math.min(1, .16 + u * 1.02) * Math.PI * .56), .8) * (u > .86 ? 1 - (u - .86) * .9 : 1), sheer = u => .95 + Math.pow(1 - u, 2.6) * .85 + Math.pow(u, 5) * .22, keel = u => -.72 + Math.pow(1 - u, 5) * .75;
  for (let i = 0; i <= NS; i++) { const u = i / NS, w = half(u) * (i === 0 ? .06 : 1), y0 = keel(u), y1 = sheer(u), row = []; for (let j = 0; j <= NP; j++) { const v = j / NP; row.push([(u - .5) * L - (1 - v) * -.0 - (v * (1 - u) * (1 - u)) * .5, y0 + (y1 - y0) * v, w * Math.pow(Math.sin(Math.min(1, v * 1.12 + .02) * Math.PI / 2), .62)]); } S.push(row); }
  /* 一列一種顏色（水線下紅漆、白水線、船身米白、上緣藍線），線才會乾淨 */
  const ROW = ['#9c4034', '#a8463a', '#a8463a', '#f3ead6', '#ece2cd', '#ece2cd', '#ece2cd', '#2f5f86', '#ece2cd'];
  for (let j = 0; j < NP; j++) { const P = [], tr = (a, b, c) => P.push(...a, ...b, ...c), M = q => [q[0], q[1], -q[2]];
    for (let i = 0; i < NS; i++) { const a = S[i][j], b = S[i + 1][j], c = S[i + 1][j + 1], d = S[i][j + 1]; tr(a, b, c); tr(a, c, d); tr(M(a), M(c), M(b)); tr(M(a), M(d), M(c)); }
    { const p = S[NS][j], q = S[NS][j + 1]; tr(p, M(p), q); tr(M(p), M(q), q); }
    const hg = new BufferGeometry(); hg.setAttribute('position', new Float32BufferAttribute(P, 3)); hg.computeVertexNormals(); k.add(hg, ROW[j], { n: .05, v: .02 }); }
  /* 舷邊護木、甲板 */
  for (const s of [1, -1]) k.add(ropeG(S.map(q => [q[NP][0], q[NP][1] + .02, q[NP][2] * s]), .055, 40), '#7a5230');
  for (let i = 0; i < 13; i++) { const u = .12 + i / 13 * .84, w = half(u) * 1.8; k.add(cbox(L * .84 / 13 - .015, .05, w, .01), WOOD[i % 5], { p: [(u - .5) * L + .26, .5 + Math.pow(1 - u, 3) * .35, 0], n: .12 }); }
  /* 駕駛室 */
  k.add(cbox(1.7, 1.25, 1.5, .04), '#e9dfc8', { p: [2.35, 1.12, 0] }); k.add(cbox(2.15, .1, 1.95, .04), '#3f6f8f', { p: [2.28, 1.8, 0] }); k.add(cbox(1.9, .08, 1.7, .03), '#4f82a3', { p: [2.28, 1.88, 0] });
  for (const s of [1, -1]) for (const x of [1.95, 2.75]) { k.add(cbox(.56, .5, .05, .015), '#7a5230', { p: [x, 1.32, s * .76] }); k.add(cbox(.44, .38, .06, .01), '#26404e', { p: [x, 1.32, s * .768] }); k.add(cbox(.03, .38, .065, .005), '#7a5230', { p: [x, 1.32, s * .772] }); }
  for (const z of [-.38, .38]) { k.add(cbox(.05, .5, .62, .015), '#7a5230', { p: [1.5, 1.34, z] }); k.add(cbox(.06, .38, .5, .01), '#26404e', { p: [1.49, 1.34, z] }); }
  k.add(new CylinderGeometry(.09, .1, .75, 10), '#3a3a3e', { p: [2.9, 2.2, .45] }); k.add(new TorusGeometry(.095, .02, 5, 12), '#c9b083', { p: [2.9, 2.52, .45], r: [Math.PI / 2, 0, 0] });
  /* 桅杆、吊臂、繩子 */
  k.add(rodG([.9, .5, 0], [.9, 4.1, 0], .085, .05, 9), '#8c6238'); k.add(rodG([.86, 1.5, 0], [-1.7, 3.1, 0], .055, .035, 8), '#9a6f42'); k.add(rodG([.9, 4, 0], [-1.7, 3.1, 0], .014), '#d8c49c'); k.add(rodG([.9, 4, 0], [-3.9, 1.85, 0], .014), '#d8c49c'); k.add(rodG([.9, 4, 0], [3.9, 1.25, 0], .014), '#d8c49c'); k.add(rodG([-1.7, 3.1, 0], [-1.7, 2.05, 0], .013), '#d8c49c');
  /* 舊輪胎 */
  for (const s of [1, -1]) for (const u of [.3, .52, .74]) { const w = half(u) * 1.0; k.add(new TorusGeometry(.21, .085, 8, 16), '#2c2a2b', { p: [(u - .5) * L, .5, s * (w + .06)] }); k.add(rodG([(u - .5) * L, .7, s * (w + .05)], [(u - .5) * L, 1.02, s * (w - .02)], .014), '#d8c49c'); }
  /* 甲板貨物 */
  const crate = (x, y, z, w, h, d, ry) => { k.at(x, y, z, ry); k.add(cbox(w, h, d, .01), '#8f6a3e', { p: [0, h / 2, 0] }); for (const s of [1, -1]) { for (let i = 0; i < 4; i++) { k.add(cbox(w + .02, h / 4 - .025, .035, .008), WOOD[i % 5], { p: [0, h * (i + .5) / 4, s * (d / 2 + .015)] }); k.add(cbox(.035, h / 4 - .025, d + .02, .008), WOOD[(i + 2) % 5], { p: [s * (w / 2 + .015), h * (i + .5) / 4, 0] }); } for (const t of [1, -1]) k.add(cbox(.075, h + .01, .05, .01), '#7a5836', { p: [t * (w / 2 - .02), h / 2, s * (d / 2 + .035)] }); } for (let i = 0; i < 4; i++) k.add(cbox(w + .02, .03, d / 4 - .02, .008), WOOD[(i + 1) % 5], { p: [0, h + .012, d * ((i + .5) / 4 - .5)] }); k.home(); };
  crate(-.55, .53, .42, .8, .62, .7, .1); crate(-.5, .53, -.5, .72, .56, .66, -.12); crate(-.52, 1.18, .05, .7, .5, .62, .3); crate(-1.55, .55, -.35, .62, .5, .6, .4);
  for (const [x, z, a] of [[-1.5, .45, .2], [-2.1, .1, 1.1]]) k.add(lathe([[0, 0], [.27, .02], [.33, .16], [.31, .38], [.2, .5], [.1, .55], [.13, .62], [0, .6]], 12), '#cbb48a', { p: [x, .58, z], r: [0, a, .06], n: .14 });
  /* 長木料：大造等的 */
  for (let i = 0; i < 5; i++) k.add(cbox(2.7, .13, .17, .015), WOOD[(i * 2) % 5], { p: [-.4, 1.95 - (i > 2 ? 0 : .14), (i % 3 - 1) * .19], v: .2 });
  for (const x of [-1.2, .45]) k.add(cbox(.09, .05, .72, .01), '#7a5836', { p: [x, 1.72, 0] });
  g.add(k.mesh(true)); if (nameTex) for (const s of [1, -1]) { const f = new Mesh(new PlaneGeometry(1.7, .34), new MeshStandardMaterial({ map: nameTex, transparent: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 })); f.position.set(-2.35, .55, s * (half(.22) + .02)); f.rotation.y = (s > 0 ? 0 : Math.PI) + s * -.22; g.add(f); }
  return g;
}

/* ───── 山燈 ───── */
export function hillLamp(paper) {
  const g = new Group(), k = new Kit(31); k.add(cbox(.72, .22, .72, .05), '#8b8a84', { p: [0, .04, 0], n: .2 }); k.add(cbox(.5, .2, .5, .04), '#9a9992', { p: [0, .22, 0], n: .2 });
  k.add(cbox(.17, 1.35, .17, .025), '#7b5733', { p: [0, .95, 0], n: .16 }); k.add(cbox(.56, .08, .56, .02), '#6a4a2b', { p: [0, 1.62, 0] });
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cbox(.055, .56, .055, .01), '#6a4a2b', { p: [a * .21, 1.92, b * .21] });
  for (const s of [-1, 1]) { for (const y of [1.82, 2.02]) { k.add(cbox(.4, .022, .022, .004), '#6a4a2b', { p: [0, y, s * .213] }); k.add(cbox(.022, .022, .4, .004), '#6a4a2b', { p: [s * .213, y, 0] }); } k.add(cbox(.022, .5, .022, .004), '#6a4a2b', { p: [0, 1.92, s * .213] }); k.add(cbox(.022, .5, .022, .004), '#6a4a2b', { p: [s * .213, 1.92, 0] }); }
  k.add(cbox(.54, .06, .54, .015), '#6a4a2b', { p: [0, 2.21, 0] });
  /* 屋頂：四片斜面、一排排木片疊上去 */
  for (let r = 0; r < 4; r++) { const a = .52 - r * .125, y = 2.27 + r * .085; k.add(new CylinderGeometry((a - .09) * Math.SQRT2, a * Math.SQRT2, .1, 4, 1), r % 2 ? '#5d4a3c' : '#6b5647', { p: [0, y, 0], r: [0, Math.PI / 4, 0], n: .16 }); }
  k.add(lathe([[.0, 0], [.085, .01], [.07, .07], [.035, .09], [.05, .14], [0, .2]], 10), '#4b3a2e', { p: [0, 2.6, 0] }); g.add(k.mesh());
  const m = new Mesh(new BoxGeometry(.395, .5, .395), paper); m.position.y = 1.92; g.add(m); return g;
}

/* 會發光的石頭：灰色的岩塊裂開，縫裡長出一叢發亮的六角結晶（2026/12/23 盲測把圓卵石認成史萊姆，改掉） */
export function glowStones() {
  const g = new Group(), k = new Kit(41), r = rng(19);
  const rock = (x, y, z, s, sy, seed) => { const q = new IcosahedronGeometry(1, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), f = 1 + Math.sin(X * 3.1 + seed) * .13 + Math.sin(Y * 4.3 + seed * 2) * .1 + Math.sin(Z * 3.7 + seed * 3) * .12; p.setXYZ(i, X * f, Y * f, Z * f); } q.computeVertexNormals(); k.add(q, (a, b) => b < .035 ? '#55604a' : b > .13 ? '#a3a59c' : '#83867e', { s: [s, s * sy, s * .9], r: [seed, seed * 2, 0], p: [x, y, z], n: .16, v: .12 }); };
  rock(-.17, .07, -.04, .17, .78, 1); rock(.19, .06, -.03, .15, .8, 2.2); rock(.02, .05, -.17, .16, .9, 3.4); rock(.07, .03, .19, .09, .7, 4.1); rock(-.2, .02, .17, .06, .7, 5); rock(.32, .02, .14, .05, .7, 6);
  for (let i = 0; i < 9; i++) { const a = i * 2.4; k.add(new SphereGeometry(.05 + (i % 3) * .012, 7, 4), i % 2 ? '#5d7f3a' : '#4c6d33', { p: [Math.cos(a) * .33, .005, Math.sin(a) * .28], s: [1.4, .35, 1.2] }); } g.add(k.mesh());
  const mat = new MeshStandardMaterial({ color: '#7fe6c6', emissive: '#2fbf9c', emissiveIntensity: .55, roughness: .18, flatShading: true }), st = new Group();
  [[0, .03, .02, .36, .05, 0, .04], [-.075, .03, .05, .27, .04, .1, .38], [.085, .03, .05, .29, .042, .08, -.34], [.02, .03, .11, .19, .034, .45, .05], [-.04, .03, -.05, .25, .036, -.3, .2], [.06, .03, -.05, .2, .032, -.35, -.25], [-.13, .02, .1, .14, .026, .4, .6], [.15, .02, .1, .13, .024, .4, -.6]].forEach(([x, y, z, h, w, rx, rz]) => { const q = new LatheGeometry([[0, 0], [w * .85, 0], [w, h * .25], [w * .92, h * .72], [0, h]].map(v => new Vector2(v[0], v[1])), 6), m = new Mesh(q, mat); m.position.set(x, y, z); m.rotation.set(rx, r() * 3, rz); st.add(m); });
  g.add(st); g.userData = { st, mat }; return g;
}

export function hat() {
  const g = new Group(), k = new Kit(51), Y = '#f5c62e';
  k.add(lathe([[.0, .235], [.08, .232], [.15, .2], [.19, .13], [.2, .05], [.205, .01]], 24), (x, y, z) => Math.abs(Math.sin(Math.atan2(z, x) * 3)) < .07 ? '#cf9f16' : Y, { n: .03 });
  k.add(lathe([[.2, .02], [.25, -.005], [.31, -.012], [.34, .012], [.34, .022], [.3, .0], [.25, .008], [.2, .035]], 26), Y, { n: .03 }); k.add(new TorusGeometry(.206, .014, 6, 26), '#2d3c66', { p: [0, .035, 0], r: [Math.PI / 2, 0, 0] }); k.add(new TorusGeometry(.342, .008, 5, 28), '#d9a71c', { p: [0, .016, 0], r: [Math.PI / 2, 0, 0] }); k.add(new SphereGeometry(.016, 8, 6), '#d9a71c', { p: [0, .238, 0] });
  k.add(ropeG([[.2, .0, .02], [.17, -.15, .06], [.02, -.24, .09], [-.15, -.16, .05], [-.2, 0, .02]], .006, 18), '#f4f0e6'); g.add(k.mesh(true)); return g;
}

export function envelope() {
  const k = new Kit(61), g = new PlaneGeometry(.62, .42, 10, 7); { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 14 + p.getY(i) * 6) * .012 + (Math.abs(p.getX(i)) > .28 ? .02 : 0)); g.computeVertexNormals(); }
  k.add(g, (x, y, z) => (x + .3) * (z + .3) < .06 ? '#cfc3a4' : '#f7efdb', { r: [-Math.PI / 2, 0, 0], p: [0, .03, 0] }); const f = new BufferGeometry(); f.setAttribute('position', new Float32BufferAttribute([-.31, .05, -.21, 0, .062, .06, .31, .05, -.21], 3)); f.computeVertexNormals(); k.add(f, '#e8dcbd');
  k.add(lathe([[0, .02], [.045, .022], [.055, .012], [.058, 0]], 12), '#b03028', { p: [0, .062, .03] }); k.add(cbox(.09, .008, .11, .002), '#7fa3b8', { p: [.21, .05, -.11] }); return k.mesh(true);
}

export function toolbox() {
  const k = new Kit(65); k.add(cbox(.62, .22, .3, .015), '#b0432f', { p: [0, .12, 0] }); k.add(cbox(.64, .045, .32, .012), '#8f3324', { p: [0, .25, 0] }); k.add(rodG([-.22, .27, 0], [-.22, .42, 0], .016), '#4a4648'); k.add(rodG([.22, .27, 0], [.22, .42, 0], .016), '#4a4648'); k.add(rodG([-.25, .42, 0], [.25, .42, 0], .024), '#7a5230'); for (const x of [-.18, .18]) k.add(cbox(.06, .07, .02, .005), '#d8c9a0', { p: [x, .2, .155] });
  k.at(.46, .0, .16, .5, 0, 0); k.add(rodG([0, .05, 0], [.55, .13, .1], .022, .02), '#a87c48'); k.add(new CylinderGeometry(.075, .075, .2, 12), '#7b5733', { p: [.56, .13, .1], r: [Math.PI / 2, .3, 0] });
  k.at(-.4, .02, .22, -.4); k.add(cbox(.5, .012, .12, .002), '#c3c6c8', { p: [0, .02, 0] }); k.add(cbox(.15, .04, .14, .01), '#a87c48', { p: [-.32, .03, 0] }); k.home(); return k.mesh();
}

/* 三件包裹：滴答作響的木盒、保冷箱、一大袋毛豆 */
export function parcel(kind) {
  const k = new Kit(80 + kind);
  if (kind === 0) { k.add(cbox(.5, .4, .42, .02), '#9a6d3e', { p: [0, .2, 0], n: .14 }); k.add(cbox(.53, .05, .45, .015), '#84592f', { p: [0, .41, 0] }); for (const x of [-.13, .13]) { k.add(cbox(.035, .47, .47, .01), '#d8c49c', { p: [x, .215, 0] }); } k.add(cbox(.55, .035, .035, .01), '#d8c49c', { p: [0, .45, 0] }); k.add(new TorusGeometry(.06, .016, 5, 12), '#d8c49c', { p: [.0, .49, 0] }); }
  else if (kind === 1) { k.add(cbox(.52, .34, .4, .035), '#f1f4f5', { p: [0, .17, 0], n: .03 }); k.add(cbox(.56, .1, .44, .035), '#ffffff', { p: [0, .38, 0], n: .03 }); k.add(cbox(.07, .47, .45, .004), '#3b7fc0', { p: [.0, .212, 0] }); for (const [x, z] of [[.2, .1], [-.17, -.12], [.13, -.15]]) k.add(new SphereGeometry(.03, 6, 5), '#dff1fb', { p: [x, .435, z] }); }
  else { const q = lathe([[0, 0], [.25, 0], [.31, .05], [.335, .18], [.325, .33], [.27, .45], [.16, .52], [.125, .56], [.15, .61], [.21, .67], [.235, .7], [.2, .66], [.11, .6], [0, .58]], 40), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), up = Math.max(0, (y - .25) / .4), f = 1 + Math.sin(a * 11) * .1 * Math.min(1, up) + Math.sin(a * 3 + 1) * .035; p.setXYZ(i, x * f * 1.06, y, z * f * .9); } q.computeVertexNormals();
    /* 麻布：直橫交錯的織紋、束口的皺褶、縫上去的補丁 */ k.add(q, (x, y, z, r) => (Math.floor(y * 42) + Math.floor(Math.atan2(z, x) * 13)) % 2 ? '#a87f48' : '#94703c', { n: .16 }); for (const y of [.545, .57]) k.add(new TorusGeometry(.135, .017, 5, 16), '#e4d3a8', { p: [0, y, 0], r: [Math.PI / 2, 0, 0] }); k.add(rodG([.1, .55, .1], [.2, .4, .24], .013, .011, 5), '#e4d3a8'); k.add(rodG([.08, .55, .12], [.1, .38, .3], .013, .011, 5), '#e4d3a8');
    k.add(cbox(.17, .15, .02, .004), '#c9a86a', { p: [-.06, .22, .3], r: [-.06, -.2, .1] }); for (let i = 0; i < 8; i++) { const a = i * 2.3; for (let j = 0; j < 3; j++) k.add(new SphereGeometry(.03, 7, 5), i % 2 ? '#7fae45' : '#659833', { p: [Math.cos(a) * .1 + Math.cos(a * 1.7) * (j - 1) * .036, .66 + (i % 3) * .022, Math.sin(a) * .09 + Math.sin(a * 1.7) * (j - 1) * .036], s: [1.15, .9, 1.15] }); } }
  return k.mesh(true);
}

/* 小花：莖、兩片葉、五瓣花；down＝被踩倒 */
export function flowerRow(n, colors, downs) { const k = new Kit(90); for (let i = 0; i < n; i++) flowerInto(k, i, colors[i % colors.length], downs[i]); return k.mesh(true); }
function flowerInto(k, i, c, down) {
  const r = rng(i * 13 + 5), x = (i % 3 - 1) * .52 + (r() - .5) * .1, z = (Math.floor(i / 3) - .5) * .55 + (r() - .5) * .1; k.at(x, .1, z, r() * 6, down ? 1.32 : (r() - .5) * .16, 0); const h = .42 + r() * .1;
  k.add(rodG([0, 0, 0], [0, h, 0], .014, .011, 6), '#5c8f3c'); for (const s of [1, -1]) k.add(new SphereGeometry(.09, 8, 5), '#4f8a36', { s: [.34, 1.25, .1], r: [0, 0, s * .75], p: [s * .06, .12, 0] });
  for (let j = 0; j < 6; j++) { const a = j / 6 * TAU; k.add(new SphereGeometry(.062, 8, 6), c, { s: [.62, 1.3, .3], r: [0, -a + Math.PI / 2, 0], p: [Math.cos(a) * .055, h + .06, Math.sin(a) * .055] }); } k.add(new SphereGeometry(.032, 7, 5), '#f6d35a', { p: [0, h + .07, 0] }); k.home();
}
export function flowerPlot() { const k = new Kit(95); k.add(cbox(1.95, .16, 1.35, .05), (x, y, z, r) => r() < .3 ? '#4f3722' : '#614529', { p: [0, .04, 0], n: .3 }); const r = rng(8); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.6, t = (i / 26 * 4) % 1, sd = Math.floor(i / 26 * 4), x = sd % 2 ? (sd === 1 ? 1.02 : -1.02) : (sd ? .98 - t * 1.96 : -.98 + t * 1.96), z = sd % 2 ? (sd === 1 ? -.68 + t * 1.36 : .68 - t * 1.36) : (sd ? .7 : -.7); k.add(new SphereGeometry(.1 + r() * .04, 7, 5), ['#a9a69c', '#8e8c84', '#bcb8ab'][i % 3], { p: [x, .06, z], s: [1.15, .75, 1], r: [0, a, 0] }); } return k.mesh(); }

/* ───── 宴會：table＝阿勇做的長桌；沒有就鋪野餐布 ───── */
export function feast(table) {
  const k = new Kit(101), r = rng(77), L = 7.6, D = 1.15, y = table ? .52 : .07;
  if (table) { for (let i = 0; i < 4; i++) k.add(cbox(L + (r() - .5) * .16, .085, D / 4 - .012, .02), WOOD[(i * 2 + 1) % 5], { p: [(r() - .5) * .06, y - .045, (i - 1.5) * D / 4], n: .16, v: .16 }); for (const x of [-3.2, -1.05, 1.05, 3.2]) { k.add(cbox(.1, .07, D - .12, .015), '#7a5836', { p: [x, y - .12, 0] }); for (const s of [1, -1]) k.add(cbox(.12, y - .12, .12, .02), '#7a5836', { p: [x, (y - .12) / 2, s * (D / 2 - .16)] }); } }
  else for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) k.add(cbox(.5, .03, .5, .004), (i + j) % 2 ? '#d8604c' : '#f7efe0', { p: [(i - 7.5) * .49, .035, (j - 1.5) * .49], v: .04 });
  const plate = (x, z, s = 1, c = '#e9e2d2') => k.add(lathe([[0, .012], [.17, .014], [.2, .02], [.255, .05], [.262, .052], [.255, .058], [.2, .032], [0, .026]], 20), c, { p: [x, y, z], s, n: .04 });
  const skewer = (x, z, a, c) => { k.at(x, y + .055, z, a); k.add(rodG([-.23, 0, 0], [.24, .012, 0], .007, .005, 5), '#e3c892'); c.forEach((q, i) => k.add(new SphereGeometry(.048, 8, 6), q, { p: [-.1 + i * .083, .016, 0], s: [.95, .78, .9], n: .22 })); k.home(); };
  for (const x of [-2.75, .55, 2.95]) { plate(x, .22, 1.12, '#5e7f8a'); [0, 1, 2, 3].forEach(i => skewer(x + .015, .1 + i * .085, .04 * (i - 1.5), i % 2 ? ['#a8602c', '#7f9a3e', '#a8602c', '#7f9a3e'] : ['#b56a30', '#9c5524', '#b56a30', '#c07a3a'])); }
  /* 土鍋 */
  for (const x of [-1.15]) { k.add(lathe([[.0, 0], [.2, 0], [.24, .05], [.235, .09]], 18), '#3d3a3a', { p: [x, y, -.05] }); k.add(lathe([[0, .09], [.26, .1], [.36, .2], [.385, .32], [.4, .335], [.385, .345], [.35, .33], [.34, .3], [0, .29]], 24), (a, b) => b > y + .29 && Math.hypot(a - x, 0) < 9 ? '#8c5a3c' : '#6f4530', { p: [x, y, -.05], n: .12 }); k.add(new CircleGeometry(.34, 22), '#d9a860', { p: [x, y + .305, -.05], r: [-Math.PI / 2, 0, 0], n: .14 });
    [['#f8f3e6', .1, .05], ['#f8f3e6', -.12, -.1], ['#e8743a', .15, -.12], ['#e8743a', -.05, .16], ['#6fa04a', -.18, .08], ['#6fa04a', .03, -.02], ['#c89a68', .2, .08], ['#b98654', -.03, -.2]].forEach(([c, a, b], i) => k.add(i < 2 ? cbox(.11, .07, .11, .015) : new SphereGeometry(.055, 8, 6), c, { p: [x + a, y + .32, -.05 + b], s: i < 2 ? 1 : [1.2, .6, 1], r: [0, i, 0] })); for (const s of [1, -1]) k.add(new TorusGeometry(.055, .022, 6, 10), '#6f4530', { p: [x + s * .41, y + .27, -.05], r: [Math.PI / 2, 0, 0] }); }
  /* 飯糰 */
  for (const [x, z] of [[1.75, .05]]) { plate(x, z, 1.35, '#5e7f8a'); [[-.17, .02, .1], [.02, .05, -.1], [.2, .0, .05]].forEach(([a, b, q]) => { const g = new CylinderGeometry(.135, .135, .1, 3, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 1.02, p.getY(i), p.getZ(i)); k.add(g, '#fbf8ef', { p: [x + a, y + .1, z + b], r: [-Math.PI / 2, q, 0], n: .06 }); k.add(cbox(.085, .085, .108, .004), '#26352a', { p: [x + a, y + .075, z + b], r: [0, q, 0] }); }); }
  /* 毛豆、酒壺、杯子、檸檬糖 */
  for (const x of [-3.35, 2.25]) { k.add(lathe([[0, 0], [.09, 0], [.15, .07], [.165, .11], [.15, .108], [.1, .04], [0, .03]], 16), '#c8b18a', { p: [x, y, -.2] }); for (let i = 0; i < 9; i++) k.add(new SphereGeometry(.04, 7, 5), i % 2 ? '#86b24b' : '#6c9a3a', { p: [x + Math.cos(i * 2.3) * .07, y + .1 + (i % 3) * .018, -.2 + Math.sin(i * 2.3) * .07], s: [1.7, .7, .8], r: [0, i * 1.7, 0] }); }
  for (const x of [-2.05, 1.15, 3.45]) k.add(lathe([[0, 0], [.075, 0], [.095, .06], [.09, .14], [.045, .2], [.04, .23], [.058, .26], [.05, .262], [0, .22]], 14), x > 0 ? '#e4ddcf' : '#6d8a94', { p: [x, y, -.3] });
  for (let i = 0; i < 13; i++) k.add(lathe([[0, 0], [.035, 0], [.05, .055], [.055, .085], [.046, .083], [.036, .02], [0, .016]], 12), ['#e8e0d0', '#7f98a0', '#c98f6a'][i % 3], { p: [-3.55 + i * .59, y, (i % 2 ? 1 : -1) * .43] });
  k.add(lathe([[0, 0], [.08, 0], [.12, .05], [.13, .08], [.115, .076], [0, .03]], 14), '#a85a48', { p: [-.35, y, .25] }); for (let i = 0; i < 6; i++) k.add(new SphereGeometry(.03, 7, 5), '#ffe066', { p: [-.35 + Math.cos(i) * .05, y + .07, .25 + Math.sin(i) * .05] });
  return k.mesh(true);
}
export function cushion(c) { const g = new BoxGeometry(.62, .13, .62, 8, 1, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .31, z = p.getZ(i) / .31, e = Math.max(Math.abs(x), Math.abs(z)), d = Math.hypot(x, z); p.setY(i, p.getY(i) * (1 - Math.pow(e, 6) * .72) - (p.getY(i) > 0 ? Math.exp(-d * d * 5) * .035 : 0)); p.setX(i, p.getX(i) * (1 - Math.abs(z) * Math.abs(x) * .06)); p.setZ(i, p.getZ(i) * (1 - Math.abs(z) * Math.abs(x) * .06)); } g.computeVertexNormals(); const k = new Kit(120); k.add(g, c, { p: [0, .07, 0], n: .05 }); k.add(new SphereGeometry(.018, 6, 5), '#f4e6c8', { p: [0, .102, 0] }); return k.mesh(); }
/* 竹竿和一串燈籠：pts 是竿子位置；燈籠用 paper 材質，晚上會亮 */
export function lanternString(pts, paper, H, base) {
  const g = new Group(), k = new Kit(130), P = pts.map(([x, z]) => [x, H(x, z) - base, z]);
  P.forEach(([x, y, z]) => { k.add(rodG([x, y - .3, z], [x, y + 3, z], .05, .035, 8), '#9aa35c', { n: .1 }); for (let i = 1; i < 6; i++) k.add(new TorusGeometry(.045, .012, 4, 9), '#7f8a48', { p: [x, y + i * .52, z], r: [Math.PI / 2, 0, 0] }); });
  const body = [[.0, -.2], [.1, -.2], [.16, -.13], [.185, 0], [.16, .13], [.1, .2], [0, .2]];
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], n = 5, at = u => [a[0] + (b[0] - a[0]) * u, a[1] + 2.9 + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * .5, a[2] + (b[2] - a[2]) * u]; k.add(ropeG([0, .25, .5, .75, 1].map(at), .012, 16), '#4a3a2c'); for (let j = 0; j < n; j++) { const q = at((j + .5) / n), m = new Mesh(lathe(body, 14), paper[(i + j) % paper.length]); m.position.set(q[0], q[1] - .28, q[2]); g.add(m); for (const s of [1, -1]) k.add(new CylinderGeometry(.085, .085, .04, 12), '#3a2a20', { p: [q[0], q[1] - .28 + s * .2, q[2]] }); } }
  g.add(k.mesh(true)); return g;
}

/* 大魚：身體放樣、背鰭尾鰭，背深藍肚子白 */
export function bigFish() {
  const k = new Kit(140), N = 22, M = 14, P = [], ring = []; for (let i = 0; i <= N; i++) { const u = i / N, h = .78 * Math.pow(Math.sin(Math.pow(u, .72) * Math.PI), .85) * (1 - u * .12) + .05, w = h * .62, row = []; for (let j = 0; j < M; j++) { const a = j / M * TAU; row.push([(u - .5) * 4.6, Math.sin(a) * h, Math.cos(a) * w]); } ring.push(row); }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = ring[i][j], b = ring[i + 1][j], c = ring[i + 1][(j + 1) % M], d = ring[i][(j + 1) % M]; P.push(...a, ...c, ...b, ...a, ...d, ...c); } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.computeVertexNormals(); k.add(g, (x, y) => y > .2 ? '#23405c' : y > -.1 ? '#4e7690' : '#e8eef0', { n: .12 });
  const fin = (pts, c) => { const q = []; for (let i = 1; i < pts.length - 1; i++) q.push(...pts[0], ...pts[i], ...pts[i + 1]); const f = new BufferGeometry(); f.setAttribute('position', new Float32BufferAttribute(q, 3)); f.computeVertexNormals(); k.add(f, c); };
  fin([[2.1, 0, 0], [3.2, 1.15, 0], [2.75, .25, 0], [2.75, -.25, 0], [3.2, -1.15, 0]], '#1f3850'); fin([[-.6, .7, 0], [-.1, 1.35, 0], [.5, .72, 0]], '#1f3850'); fin([[-.2, -.62, .1], [.4, -1.15, .3], [.6, -.6, .1]], '#35566f'); for (const s of [1, -1]) { fin([[-1, -.05, s * .42], [-.35, -.35, s * 1.05], [-.4, -.02, s * .48]], '#35566f'); k.add(new SphereGeometry(.09, 10, 8), '#f7e9a8', { p: [-1.72, .16, s * .36] }); k.add(new SphereGeometry(.052, 8, 6), '#101418', { p: [-1.76, .17, s * .42] }); } return k.mesh(true);
}
export { cbox, lathe, Kit, rng };
