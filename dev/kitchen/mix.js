/* 招牌菜工房：炒在一起的菜（2026-12-26 Harry：蛋炒飯盛起來變三堆；其他料、麵、熱炒都要一樣）。
   真的東西怎麼長，照真的做：
   - 炒飯：飯粒一粒粒分開、中段圓兩頭收、朝各方向躺、顏色深淺不一；整份是中間高、邊緣散開的小丘，盤邊掉幾粒
   - 炒蛋：撕碎的軟薄片，大小差很多，邊緣皺、鼓起的地方顏色深
   - 麵：長條互相繞；絞肉：不規則碎粒；豆子、豆芽這類本來就一顆顆的，炒了會散開
   - 自己切的東西用自己切的那幾塊，半埋在裡面
   做法：散料的每一團是一個網格（頂點位置用「盤子上的大小」）。盛起來時照鍋裡的位置攤成小丘（沒炒勻就真的不勻），
   把小丘的高度加進每個頂點；回鍋再炒時扣掉，不會愈炒愈歪。 */
import * as T from 'three';
const R = Math.random, V = T.Vector3, TAU = Math.PI * 2;
export const PANK = .72; // 散料在鍋裡的大小（盤子上是 1）
const UNITS = new Set(['roe', 'grape', 'berry', 'seedpile', 'natto', 'chip', 'sprinkle', 'shred', 'penne', 'nut', 'walnut', 'cashew', 'seed', 'bean', 'pod']);
/** 這種食材翻炒時會散開成什麼；null＝切多大就多大 */
export function looseKind(b) {
  const a = b.I.arch;
  if (a === 'rice' || a === 'noodle' || a === 'mince') return a;
  if (b.I.id === 'egg' || a === 'qegg') return b.cracked ? 'egg' : null;
  return UNITS.has(a) && b.I.id !== 'cherry_tomato' ? 'units' : null;
}

const lin = c => new T.Color(c), lum = c => c.r * .299 + c.g * .587 + c.b * .114;
// 收集三角形：直接寫進陣列，不逐顆建幾何物件（一份飯兩千多粒）
class Buf {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(g, m, col, shade) {
    const P = g.p, N = g.n, e = m.elements, q = new T.Matrix3().getNormalMatrix(m).elements;
    for (let i = 0; i < P.length; i += 3) {
      const x = P[i], y = P[i + 1], z = P[i + 2], a = N[i], b = N[i + 1], c = N[i + 2], k = shade ? shade(x, y, z) : 1;
      this.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      const X = q[0] * a + q[3] * b + q[6] * c, Y = q[1] * a + q[4] * b + q[7] * c, Z = q[2] * a + q[5] * b + q[8] * c, L = Math.hypot(X, Y, Z) || 1;
      this.n.push(X / L, Y / L, Z / L); this.c.push(col.r * k, col.g * k, col.b * k);
    }
  }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; }
}
const flatten = g => { const q = g.index ? g.toNonIndexed() : g; return { p: q.attributes.position.array, n: q.attributes.normal.array }; };
const mat4 = (x, y, z, rx, ry, rz, sx, sy = sx, sz = sx) => new T.Matrix4().compose(new V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new V(sx, sy, sz));

let GRAIN, CRUMB, PAD;
function rice(b, lite) {
  GRAIN ||= flatten(new T.SphereGeometry(1, 6, 4).rotateZ(Math.PI / 2)); PAD ||= flatten(new T.SphereGeometry(1, 14, 5, 0, TAU, 0, Math.PI / 2));
  const white = !['brown_rice'].includes(b.I.id), out = [];
  const cols = (white ? ['#ebcd8f', '#e5c078', '#deb25e', '#efd8a6', '#d09742', '#b97a2c'] : ['#cfae7c', '#bf9860', '#a87c44', '#dcc294', '#946a38', '#7a5428']).map(lin), under = lin(white ? '#c8964a' : '#8f683a');
  const n = 28, per = lite ? 36 : 84;
  for (let i = 0; i < n; i++) {
    const o = new Buf(), a = i * 2.4, r = .37 * Math.sqrt((i + .5) / n), cx = r * Math.cos(a), cz = r * Math.sin(a), size = .108;
    o.add(PAD, mat4(cx, 0, cz, 0, R() * 6, 0, size * .84, .013, size * .84), under, (x, y) => .8 + .25 * y);
    for (let j = 0; j < per; j++) {
      const u = R() * TAU, d = size * 1.12 * Math.sqrt((j + .5) / per), s = .9 + R() * .22;
      o.add(GRAIN, mat4(cx + d * Math.cos(u), .011 + R() * .011 * (1.2 - d / size), cz + d * Math.sin(u), (R() - .5) * .5, R() * TAU, (R() - .5) * .95, .0215 * s, .0092 * s, .0092 * s), cols[Math.min(5, R() * R() * 8 | 0)], (x, y) => .93 + .1 * y);
    }
    out.push(o.geo());
  }
  return { list: out, cook: white ? '#e8c27a' : '#b98f58', raw: white ? '#e5c078' : '#bf9860' };
}
function curd(w, k) { // 一片碎蛋
  const g = new T.SphereGeometry(1, 14, 8).toNonIndexed(), p = g.attributes.position, c = [], s1 = R() * 9, s2 = R() * 9;
  const base = lin(R() < .35 ? '#f7bd2e' : R() < .75 ? '#f0a012' : '#e08a08'), brown = lin('#a85a10'), t = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = 1 + .22 * Math.sin(a * 3 + s1) + .13 * Math.sin(a * 7 + s2), v = .3 * Math.sin(x * 4 + s1) * Math.cos(z * 4.4 + s2) + .12 * Math.sin(x * 9 + z * 7 + s2);
    p.setXYZ(i, x * r * w, (y * .3 + v) * w, z * r * w * k);
    t.copy(base).lerp(brown, Math.max(0, Math.min(.5, v * 1.1 + (r > 1.18 ? .2 : 0)))); c.push(t.r, t.g, t.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.deleteAttribute('uv');
  // 同一個位置的頂點共用平滑法線
  const ix = new Map(), sum = []; g.computeVertexNormals(); const n = g.attributes.normal;
  const id = i => [p.getX(i), p.getY(i), p.getZ(i)].map(q => Math.round(q * 2e4)).join();
  for (let i = 0; i < p.count; i++) { const q = id(i); let s = ix.get(q); if (s == null) ix.set(q, s = sum.push([0, 0, 0]) - 1); sum[s][0] += n.getX(i); sum[s][1] += n.getY(i); sum[s][2] += n.getZ(i); }
  for (let i = 0; i < p.count; i++) { const s = sum[ix.get(id(i))], L = Math.hypot(...s) || 1; n.setXYZ(i, s[0] / L, s[1] / L, s[2] / L); }
  return g;
}
function egg(b) {
  const small = b.I.arch === 'qegg', n = small ? 9 : 24, out = [];
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = (small ? .06 : .13) * Math.sqrt((i + .3) / n), g = curd((.027 + Math.pow(R(), 1.6) * .034) * (small ? .7 : 1), .55 + R() * .4); g.rotateX((R() - .5) * .7); g.rotateY(R() * TAU); g.computeBoundingBox(); g.translate(r * Math.cos(a), .021 - g.boundingBox.min.y, r * Math.sin(a)); out.push(g); }
  return { list: out, cook: '#f2950c', raw: '#f0a012' };
}
function noodle(b, lite) {
  const id = b.I.id, th = { udon: .0125, ramen: .0068, soba: .0062, spaghetti: .0064 }[id] || .0046, n = 26, each = lite ? 2 : id === 'udon' ? 4 : 7, out = [], raw = lin(b.I.raw), sides = 5, seg = lite ? 14 : 20;
  for (let i = 0; i < n; i++) {
    const o = new Buf(), a = i * 2.4, r = .28 * Math.sqrt(i / n), cx = r * Math.cos(a), cz = r * Math.sin(a);
    for (let j = 0; j < each; j++) { // 一條：一邊走一邊慢慢轉彎，拉麵再加小波浪
      const pts = []; let x = cx + (R() - .5) * .1, z = cz + (R() - .5) * .1, h = R() * TAU, w = (R() - .5) * 1.4; const y0 = .006 + th + R() * .026, ph = R() * 9;
      for (let k = 0; k <= 12; k++) { pts.push(new V(x, y0 + .008 * Math.sin(k * 1.3 + ph), z)); w += (R() - .5) * .9; w -= .12 * w; const back = Math.hypot(x - cx, z - cz) > .1 ? .9 : 0; h += w * .42 + back; x += Math.cos(h) * .034; z += Math.sin(h) * .034; }
      if (id === 'ramen') pts.forEach((p, k) => { p.y += k % 2 ? .006 : 0; });
      const t = flatten(new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, th, sides, false));
      o.add(t, new T.Matrix4(), raw.clone().multiplyScalar(.88 + R() * .2), (x2, y2) => .86 + Math.min(.2, y2 * 5));
    }
    out.push(o.geo());
  }
  return { list: out, raw: b.I.raw, cook: '#' + lin(b.I.cook || b.I.raw).lerp(lin(id.includes('glass') ? '#cdb48a' : '#d99a48'), id === 'soba' ? 0 : .42).getHexString() };
}
function mince(b) {
  CRUMB ||= [0, 1, 2, 3].map(k => { const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + .28 * Math.sin(x * 4 + k * 2) * Math.cos(z * 4.6 + k) + .16 * Math.sin(y * 8 + x * 5 + k); p.setXYZ(i, x * s, y * s, z * s); } g.computeVertexNormals(); return flatten(g); });
  const out = [], raw = lin(b.I.raw);
  for (let i = 0; i < 24; i++) { const o = new Buf(), a = i * 2.4, r = .15 * Math.sqrt((i + .3) / 24);
    for (let j = 0; j < 3; j++) { const s = .018 + R() * R() * .02; o.add(CRUMB[R() * 4 | 0], mat4(r * Math.cos(a) + (R() - .5) * .07, .02 + s * .7, r * Math.sin(a) + (R() - .5) * .07, R() * 6, R() * 6, R() * 6, s * 1.25, s * .8, s), raw.clone().multiplyScalar(.82 + R() * .3)); }
    out.push(o.geo()); }
  return { list: out, raw: b.I.raw, cook: '#' + lin(b.I.cook).multiplyScalar(.62).getHexString() };
}
function units(b) { // 一顆一顆的東西：照相連的三角形拆開，再抓成小群
  const parts = [];
  for (const m of b.meshes) {
    const P = m.geometry.attributes.position.array, N = m.geometry.attributes.normal.array, C = m.geometry.attributes.color.array, up = [], seen = new Map();
    const find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, id = i => { const q = `${Math.round(P[i] * 1e5)},${Math.round(P[i + 1] * 1e5)},${Math.round(P[i + 2] * 1e5)}`; let v = seen.get(q); if (v == null) { v = up.length; up.push(v); seen.set(q, v); } return v; };
    const tri = []; for (let i = 0; i < P.length; i += 9) { const a = id(i), c = id(i + 3), d = id(i + 6); up[find(c)] = find(a); up[find(d)] = find(a); tri.push(a); }
    const by = new Map(); tri.forEach((t, i) => { const r = find(t); by.has(r) ? by.get(r).push(i) : by.set(r, [i]); });
    for (const list of by.values()) { const p = [], n = [], c = []; let x = 0, z = 0, y = 9; for (const t of list) for (let k = 0; k < 9; k++) { const j = t * 9 + k; p.push(P[j] * 1.9); n.push(N[j]); c.push(C[j]); }
      for (let i = 0; i < p.length; i += 3) { x += p[i]; y = Math.min(y, p[i + 1]); z += p[i + 2]; } const q = p.length / 3; parts.push({ p, n, c, x: x / q, z: z / q, y }); }
  }
  // 一大塊底（種子堆的底座）只留在還是一堆的時候；散開後不要
  const many = parts.length > 30, keep = many ? parts.filter(o => { let r = 0; for (let i = 0; i < o.p.length; i += 3) r = Math.max(r, Math.hypot(o.p[i] - o.x, o.p[i + 2] - o.z)); return r < .06; }) : parts, n = Math.min(26, keep.length), out = [];
  if (n < 3) return null;
  const group = Array.from({ length: n }, () => []); keep.sort(() => R() - .5).forEach((o, i) => group[i % n].push(o));
  group.forEach((list, i) => { const a = i * 2.4, r = .14 * Math.sqrt((i + .3) / n), p = [], nn = [], c = [];
    for (const o of list) { const dx = r * Math.cos(a) + (list.length > 1 ? (R() - .5) * .09 : 0) - o.x, dz = r * Math.sin(a) + (list.length > 1 ? (R() - .5) * .09 : 0) - o.z, dy = .026 - o.y; for (let k = 0; k < o.p.length; k += 3) p.push(o.p[k] + dx, o.p[k + 1] + dy, o.p[k + 2] + dz); nn.push(...o.n); c.push(...o.c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); out.push(g); });
  return { list: out };
}
const MAKE = { rice, egg, noodle, mince, units };
/** 把一批食材炒散：回傳每一團的幾何；cook／raw 有給就換掉熟色的基準 */
export function crumble(b, lite) {
  const k = looseKind(b), r = k && MAKE[k](b, lite); if (!r) return null;
  if (r.cook) { const U = b.mat.userData.U, c = lin(r.cook); U.uCookCol.value.set(c.r, c.g, c.b); U.uRawL.value = lum(lin(r.raw)); }
  return r.list;
}

// ---------- 小丘 ----------
const boxOf = g => { if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox; };
const mid = g => boxOf(g).getCenter(new V());
const fresh = g => { g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; g.computeBoundingBox(); g.computeBoundingSphere(); };
export const height = (G, x, z) => { const a = Math.atan2(z, x), e = G.rad * (1 + .06 * Math.sin(a * 3 + G.ph) + .045 * Math.sin(a * 5 + G.ph * 2)), d = Math.min(1, Math.hypot(x, z) / e), k = 1 - d * d; return G.high * Math.pow(k, 1.05) + k * G.high * (.06 * Math.sin(x * 21 + G.ph) * Math.cos(z * 17) + .04 * Math.sin(x * 43 + z * 37)); };
function drape(G, g, sign) { // 高度加進每個頂點，法線跟著斜面轉（sign -1＝攤平回去）
  const p = g.attributes.position, n = g.attributes.normal, e = .012;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), dx = (height(G, x + e, z) - height(G, x - e, z)) / (2 * e), dz = (height(G, x, z + e) - height(G, x, z - e)) / (2 * e);
    p.setY(i, p.getY(i) + sign * height(G, x, z));
    const Y = n.getY(i), X = n.getX(i) - sign * dx * Y, Z = n.getZ(i) - sign * dz * Y, L = Math.hypot(X, Y, Z) || 1; n.setXYZ(i, X / L, Y / L, Z / L); }
}
const grow = (g, k) => { g.computeBoundingBox(); const c = mid(g); g.translate(-c.x, 0, -c.z); g.scale(k, k, k); g.translate(c.x, 0, c.z); g.computeBoundingBox(); };
const shape = b => b.loose ? looseKind(b) : null, isBed = b => ['rice', 'noodle'].includes(shape(b));
/** list：鍋裡（或還沒成堆）的幾批食材，at(b,m)＝那一塊離鍋心多遠（世界大小）。改完每批的原點都在小丘中心、大小用 b.size */
export function heap(list, at, own) {
  const all = []; for (const b of list) for (const m of b.meshes) { const w = at(b, m); all.push({ b, m, x: w.x / PANK, z: w.z / PANK, bed: isBed(b) }); }
  const beds = all.filter(o => o.bed), tops = all.filter(o => !o.bed), nb = list.filter(isBed).length;
  for (const b of list) if (!b.loose) b.size = Math.min(2.24, b.size / PANK);
  // 沒有飯麵當底：照這些東西本身的大小決定堆多大
  let area = 0; for (const o of tops) { const s = boxOf(own(o.b, o.m)).getSize(new V()).multiplyScalar(o.b.loose ? 1 : o.b.size); o.r = Math.max(.02, Math.sqrt(s.x * s.z) / 2); area += s.x * s.z; }
  const rad = nb ? Math.min(.5, (list.some(b => shape(b) === 'rice') ? .43 : .35) * Math.sqrt(nb) + Math.min(.05, area * .08)) : Math.max(.13, Math.min(.42, Math.sqrt(area / 3.3)));
  const G = { list, rad, high: nb ? rad * .56 : Math.min(.19, rad * .42), ph: R() * 6, id: Math.random() };
  // 沒有飯麵時蛋是主角：碎蛋大片一點
  if (!nb) for (const o of tops) if (shape(o.b) === 'egg') { grow(own(o.b, o.m), 1.55); o.m.userData.big = 1.55; o.r *= 1.55; }
  // 底：每一團飯分到離自己最近的格子，鋪滿不留洞
  const ring = Math.min(beds.length >> 1, Math.round(rad * 33)), inn = beds.length - ring; // 外圈平均排，邊緣才不會缺角
  const slots = beds.map((_, i) => { const o = i < ring, r = rad * (o ? .83 + .03 * Math.sin(i * 2.1) : .62 * Math.sqrt((i - ring + .4) / inn)), a = o ? i / ring * TAU + G.ph : i * 2.39996; return [r * Math.cos(a), r * Math.sin(a)]; }), free = new Set(beds);
  for (const [x, z] of slots.reverse()) { let best, bd = 1e9; for (const o of free) { const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < bd) { bd = d; best = o; } } free.delete(best); best.tx = x; best.tz = z; }
  // 上面的料：照鍋裡的位置放，互相推開一點，不要全疊在同一點
  const far = Math.max(.2, ...tops.map(o => Math.hypot(o.x, o.z))), k = rad * .86 / Math.max(far, nb ? .4 : .01);
  for (const o of tops) { o.tx = o.x * k + (R() - .5) * .01; o.tz = o.z * k + (R() - .5) * .01; }
  for (let t = 0; t < 14; t++) { for (let i = 0; i < tops.length; i++) for (let j = 0; j < i; j++) { const a = tops[i], c = tops[j], dx = a.tx - c.tx, dz = a.tz - c.tz, d = Math.hypot(dx, dz) || .001, need = Math.min(.09, (a.r + c.r) * (nb ? .95 : .8)); if (d < need) { const f = (need - d) / d * .4; a.tx += dx * f; a.tz += dz * f; c.tx -= dx * f; c.tz -= dz * f; } }
    for (const o of tops) { const d = Math.hypot(o.tx, o.tz), lim = Math.max(.02, rad * .93 - o.r * .5); if (d > lim) { o.tx *= lim / d; o.tz *= lim / d; } } }
  for (const o of all) { const g = own(o.b, o.m), c = mid(g);
    if (o.b.loose) { g.translate(o.tx - c.x, 0, o.tz - c.z); drape(G, g, 1); }
    else { const s = o.b.size, tall = (boxOf(g).max.y - boxOf(g).min.y) * s, y = height(G, o.tx, o.tz) + (nb ? .012 - Math.min(.03, tall * .3) : -Math.min(.02, tall * .2)); g.translate(o.tx / s - c.x, Math.max(0, y) / s - boxOf(g).min.y, o.tz / s - c.z); }
    fresh(g); }
  for (const b of list) { b.mix = G; b.cx = b.cz = 0; if (b.loose) b.size = 1; b.base = b.size; }
  return G;
}
/** 攤平回鍋裡（要開始翻炒了）。place(b,m,x,z)＝放到離鍋心多遠的地方 */
export function spread(G, own, place) {
  const k = Math.min(PANK, .29 / G.rad);
  for (const b of G.list) { b.mix = null;
    for (const m of b.meshes) { const g = own(b, m); if (b.loose) drape(G, g, -1); if (m.userData.big) { grow(g, 1 / m.userData.big); delete m.userData.big; } const c = mid(g), s = b.base; m.userData.sp = [c.x * s * k, c.z * s * k]; if (!b.loose) g.translate(0, .016 / (s * PANK) - boxOf(g).min.y, 0); fresh(g); }
    b.size = b.base * PANK; b.g.scale.setScalar(b.size);
    for (const m of b.meshes) { place(b, m, ...m.userData.sp); delete m.userData.sp; } }
}

/** 名字：照裡面真的有的東西取 */
export function mixName(list, nameOf) {
  const has = id => list.some(b => b.I.id === id), rc = list.find(b => shape(b) === 'rice'), nd = list.find(b => shape(b) === 'noodle'), eggy = has('egg') || has('quail_egg'), short = b => /mince/.test(b.I.id) ? '肉末' : /^(beef|wagyu)/.test(b.I.id) ? '牛肉' : /^pork/.test(b.I.id) ? '豬肉' : /^(chk|duck_b)/.test(b.I.id) ? (b.I.id[0] === 'c' ? '雞肉' : '鴨肉') : /prawn|shrimp/.test(b.I.id) ? '蝦仁' : nameOf(b.I);
  const rank = b => ({ meat: 0, sea: 1, mush: 2, veg: 3 })[b.I.cat] ?? 4, rest = list.filter(b => b !== rc && b !== nd && shape(b) !== 'egg' && !['scallion', 'garlic', 'ginger', 'chili'].includes(b.I.id)).sort((a, b) => rank(a) - rank(b)), kinds = [...new Set(rest.map(short))];
  const noun = rc ? '炒飯' : nd ? ({ udon: '炒烏龍', rice_noodle: '炒米粉', glass_noodle: '炒冬粉', spaghetti: '炒義大利麵' }[nd.I.id] || '炒麵') : '';
  if (noun) return (kinds[0] || (!eggy && has('scallion') ? '蔥花' : '')) + (eggy ? '蛋' : '') + noun;
  if (eggy) return kinds[0] ? kinds[0] + '炒蛋' : has('scallion') ? '蔥花炒蛋' : '炒蛋';
  const any = [...new Set(list.map(short))]; const u = kinds.length ? kinds : any;
  return u.length > 1 ? (u.length > 3 ? '什錦' : u[1] + '炒') + u[0] : '炒' + u[0];
}
