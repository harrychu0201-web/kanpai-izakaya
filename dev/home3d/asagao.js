/* 家門口的朝顏（2026/12/25 作者看過樣圖後「試試看」）；玩法在 garden.js：一盆牽牛花四個階段＋下午收起來的樣子。
   真的朝顏盆栽（行燈仕立）：
   - 素燒盆上寬下窄、口緣厚一圈，澆過水的下半部顏色較深，下面有淺盤
   - 三根細竹插在盆邊、往上微微張開，套三圈圓框；藤蔓繞著竹子「逆時針往上爬」，不是直直長
   - 雙葉像屁股／蝴蝶，中間凹很深；之後長的葉子才是三裂的，中間那瓣最尖，葉脈淺色
   - 花是喇叭：外緣幾乎是圓的一整片、不是五片花瓣；有五條淺色放射線，喉嚨是白的，邊緣一圈白
   - 花苞像收起來的傘，螺旋扭緊；開過的花下午往內捲、顏色變紫
   全部頂點顏色、合成一個網格，一盆只多畫一次。 */
import { BufferGeometry, Float32BufferAttribute, Color, Vector3, Matrix4, Quaternion, Euler, LatheGeometry, CylinderGeometry, TorusGeometry, TubeGeometry, SphereGeometry, BoxGeometry, CatmullRomCurve3, Vector2, Mesh, MeshLambertMaterial, DoubleSide } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const UP = new Vector3(0, 1, 0), V = (x, y, z) => new Vector3(x, y, z), C = h => new Color(h), TAU = Math.PI * 2;
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const HUES = {
  ai: { limb: '#4d63cf', deep: '#3547ad', edge: '#f3f1fb', old: '#8a6fc0' },
  momo: { limb: '#e2688f', deep: '#c44a74', edge: '#fff3f2', old: '#c07aa8' },
  sora: { limb: '#5ea3e4', deep: '#3d7fcb', edge: '#f3f9ff', old: '#a493d0' },
};

function build() {
  const parts = [];
  const paint = (g, f) => { if (g.index) g = g.toNonIndexed(); const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new Color(); for (let i = 0; i < p.count; i++) { f(q, p.getX(i), p.getY(i), p.getZ(i), i); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute('color', new Float32BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; };
  const put = (g, m) => { if (m) g.applyMatrix4(m); parts.push(g); };
  return { parts, paint, put };
}
const at = (p, dir, s = 1, spin = 0) => new Matrix4().compose(p, new Quaternion().setFromUnitVectors(UP, dir.clone().normalize()).multiply(new Quaternion().setFromAxisAngle(UP, spin)), V(s, s, s));

/* 以 +Y 為花口方向的喇叭 */
function flowerGeo(B, h, open) {
  const A = 20, R = [[.012, -.2], [.02, -.1], [.032, -.02], [.075, .035], [.13, .062], [.172, .068], [.19, .06]], pos = [], col = [];
  const limb = C(h.limb), deep = C(h.deep), edge = C(h.edge), wht = C('#fffdf4'), t = new Color();
  const P = (i, j) => { const a = i / A * TAU, [r, y] = R[j], five = Math.cos(a * 5); const rr = r * (1 + (j > 4 ? .012 * five : 0)); return [Math.cos(a) * rr, y + (j > 3 ? five * .003 - (1 - open) * .03 : 0), Math.sin(a) * rr]; };
  const K = (i, j) => { const five = Math.cos(i / A * TAU * 5); if (j < 3) return t.copy(wht); if (j === 3) return t.copy(wht).lerp(limb, .72); if (j === 6) return t.copy(edge); t.copy(limb).lerp(deep, j === 4 ? .35 : .05); return t.lerp(edge, Math.max(0, five - .78) * (j === 4 ? 2.6 : 2)); };
  const v = (i, j) => { pos.push(...P(i, j)); const c = K(i % A, j); col.push(c.r, c.g, c.b); };
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < A; i++) { v(i, j); v(i, j + 1); v(i + 1, j + 1); v(i, j); v(i + 1, j + 1); v(i + 1, j); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  return g;
}
/* 花苞：螺旋扭緊的傘；old = 下午捲起來的花（短、胖、顏色變紫） */
function budGeo(B, h, old) {
  const pr = old ? [[.014, -.1], [.022, -.02], [.05, .03], [.062, .07], [.045, .105], [.012, .115]] : [[.012, -.06], [.024, -.01], [.034, .05], [.026, .12], [.012, .17], [.001, .195]];
  const A = 10, c1 = C(old ? h.old : h.limb), c2 = C(h.edge), pos = [], col = [], tw = old ? 1.2 : 3.4;
  const v = (i, j) => { const [r, y] = pr[j], a = i / A * TAU + y * tw * 6, rr = r * (1 + .16 * Math.cos(i / A * TAU * 5)); pos.push(Math.cos(a) * rr, y, Math.sin(a) * rr); const c = j === 0 ? C('#86a857') : c1.clone().lerp(c2, Math.max(0, Math.cos(i / A * TAU * 5)) * .75); col.push(c.r, c.g, c.b); };
  for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < A; i++) { v(i, j); v(i, j + 1); v(i + 1, j + 1); v(i, j); v(i + 1, j + 1); v(i + 1, j); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
/* 葉子：從葉柄往 +Z 長、面朝 +Y；outline 右半邊鏡射 */
const LEAF3 = [[0, 0], [.1, -.13], [.27, -.16], [.4, -.04], [.52, .16], [.38, .23], [.23, .3], [.23, .5], [.13, .76], [0, 1]];
const COTY = [[0, 0], [.13, -.02], [.3, .1], [.44, .36], [.47, .66], [.38, .86], [.24, .86], [.1, .66], [0, .5]];
function leafGeo(out, tone, bend = .2) {
  const pos = [], col = [], mid = C(tone).lerp(C('#c2d884'), .34), rim = C(tone), low = C(tone).multiplyScalar(.8);
  const top = out[out.length - 1][1], y = (x, z) => -bend * z * z + Math.abs(x) * .22 - x * x * .35;
  for (const s of [1, -1]) for (let i = 0; i < out.length - 1; i++) {
    const a = out[i], b = out[i + 1], za = Math.max(0, Math.min(top, a[1])), zb = Math.max(0, Math.min(top, b[1]));
    const q = [[0, za], [s * a[0], a[1]], [s * b[0], b[1]], [0, za], [s * b[0], b[1]], [0, zb]], cc = [mid, i % 2 ? rim : low, i % 2 ? low : rim, mid, i % 2 ? low : rim, mid];
    const o = s > 0 ? [0, 2, 1, 3, 5, 4] : [0, 1, 2, 3, 4, 5]; for (const k of o) { pos.push(q[k][0], y(q[k][0], q[k][1]), q[k][1]); col.push(cc[k].r, cc[k].g, cc[k].b); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}

/* stage -1 空盆、0 剛種下、1 雙葉、2 爬藤（有花苞）、3 開花、4 下午花收起來 */
/* 馬口鐵灑水壺：壺身上窄下寬、口緣捲邊、長壺嘴斜上去接一個蓮蓬頭、背後一個大把手；壺嘴朝 +X，原點在壺底 */
export function canMesh() {
  const B = build(), { paint, put } = B, b = C('#7fa39a'), hi = C('#a9c6bd'), dk = C('#5c8078');
  const col = f => (q, x, y, z) => q.copy(b).lerp(f > 0 ? hi : dk, Math.abs(f)).lerp(dk, Math.max(0, .25 - y) * .9);
  put(paint(new LatheGeometry([[0, .012], [.15, .012], [.162, 0], [.168, .02], [.156, .035], [.142, .2], [.15, .21], [.142, .222], [.13, .23], [.128, .2], [0, .2]].map(p => new Vector2(...p)), 18), (q, x, y, z) => { col(0)(q, x, y, z); if (y > .205 && Math.hypot(x, z) > .135) q.copy(hi); if (Math.hypot(x, z) < .129 && y < .21 && y > .1) q.copy(C('#6fb0b8')); }));
  const sp = new CatmullRomCurve3([V(.13, .06, 0), V(.2, .1, 0), V(.28, .2, 0), V(.345, .27, 0)]); put(paint(new TubeGeometry(sp, 8, .02, 7), col(.3)));
  const hd = new CylinderGeometry(.05, .02, .05, 12); put(paint(hd, col(.55)), at(V(.36, .29, 0), V(.72, .69, 0)));
  put(paint(new TubeGeometry(new CatmullRomCurve3([V(-.02, .22, 0), V(-.06, .33, 0), V(-.17, .34, 0), V(-.235, .22, 0), V(-.16, .07, 0)]), 14, .013, 6), (q) => q.copy(C('#b98a55'))));
  put(paint(new TubeGeometry(new CatmullRomCurve3([V(.14, .19, 0), V(.2, .185, 0), V(.262, .18, 0)]), 3, .007, 4), col(-.3)));
  return finish(B);
}

export function asagao(stage, hue = 'ai', seed = 7) {
  const B = build(), r = rng(seed), h = HUES[hue], { paint, put } = B;
  const single = (c, k = .06) => { const b = C(c); return q => q.copy(b).multiplyScalar(1 - k + r() * k * 2); };
  /* 盆和盤 */
  const pot = new LatheGeometry([[0, .05], [.17, .05], [.185, .07], [.232, .3], [.236, .312], [.262, .316], [.268, .33], [.268, .378], [.258, .39], [.236, .388], [.23, .35], [0, .35]].map(p => new Vector2(...p)), 18);
  const cp = C('#c97a55'), cl = C('#a35c3f'), ch = C('#dd9670'), cs = C('#4d3526');
  put(paint(pot, (q, x, y, z) => { const d = Math.hypot(x, z); if (y > .33 && d < .234) return q.copy(cs); q.copy(cp).lerp(cl, Math.max(0, Math.min(1, (.2 - y) / .1 + Math.sin(Math.atan2(z, x) * 3) * .25))); if (y > .37) q.copy(ch); }));
  put(paint(new LatheGeometry([[0, .05], [.24, .05], [.275, .075], [.292, .078], [.285, .055], [.25, .012], [0, .012]].map(p => new Vector2(...p)), 18), single('#b56a49', .02)));
  /* 土：一顆顆 */
  const soils = ['#5b4030', '#4a3325', '#6d4f3a'];
  for (let i = 0; i < 20; i++) { const a = r() * TAU, d = Math.sqrt(r()) * .205, s = .02 + r() * .02; const g = new SphereGeometry(1, 5, 3); g.scale(s * 1.3, s * .8, s); g.translate(Math.cos(a) * d, .352 + r() * .008, Math.sin(a) * d); put(paint(g, single(soils[i % 3], .04))); }
  /* 木頭名牌 */
  if (stage >= 0) { const g = new BoxGeometry(.075, .24, .014); g.translate(0, .45, 0); g.rotateZ(.08); g.rotateY(.35); g.translate(.12, 0, -.15); put(paint(g, (q, x, y) => q.copy(C(y > .54 ? '#e9d3a6' : '#d8bb87')))); const f = new BoxGeometry(.034, .034, .004); f.translate(0, .51, .01); f.rotateZ(.08); f.rotateY(.35); f.translate(.12, 0, -.15); put(paint(f, single(h.limb, 0))); }
  if (stage < 0) return finish(B);
  if (stage === 0) { const g = new SphereGeometry(.07, 10, 5, 0, TAU, 0, Math.PI / 2); g.scale(1, .45, 1); g.translate(0, .35, 0); put(paint(g, single('#3f2b1f', .08))); }
  if (stage === 1) for (const [x, z, s, a] of [[.02, .03, 1.3, .2], [-.11, -.02, .95, 1.3]]) {
    const top = V(x + .01, .35 + .13 * s, z), stem = new TubeGeometry(new CatmullRomCurve3([V(x, .34, z), V(x - .008, .35 + .07 * s, z + .004), top]), 6, .0085, 6); put(paint(stem, (q, X, Y) => q.copy(C('#c98a86')).lerp(C('#a9c56a'), Math.min(1, (Y - .35) / .09))));
    for (const k of [0, Math.PI]) { const g = leafGeo(COTY, '#6fa83a', .25); g.scale(.17 * s, .17 * s, .17 * s); g.rotateX(-.42); g.rotateY(a + k); g.translate(top.x, top.y, top.z); put(g); }
  }
  if (stage < 2) return finish(B);
  /* 竹架 */
  const TOP = 1.24, polR = y => .165 + (y - .35) * .075;
  for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5, p0 = V(Math.cos(a) * .15, .33, Math.sin(a) * .15), p1 = V(Math.cos(a) * polR(TOP), TOP, Math.sin(a) * polR(TOP)), g = new CylinderGeometry(.0085, .011, p0.distanceTo(p1), 6, 6); put(paint(g, (q, x, y) => q.copy(C(Math.abs((y * 5 + 9.02) % 1 - .5) < .12 ? '#a8854a' : '#d0b06c'))), at(p0.clone().add(p1).multiplyScalar(.5), p1.clone().sub(p0))); }
  for (const y of [.62, .9, 1.17]) { const g = new TorusGeometry(polR(y) + .008, .0075, 4, 18); g.rotateX(Math.PI / 2); g.translate(0, y, 0); put(paint(g, single('#c2a05c', .03))); }
  /* 藤：兩條，繞著架子往上 */
  const hgt = stage === 2 ? 1.0 : 1.3, vines = [];
  for (const [a0, turn, H2] of [[.2, 2.15, hgt], [3.4, 1.8, hgt * .93]]) { const pts = []; for (let i = 0; i <= 22; i++) { const t = i / 22, y = .35 + (H2 - .35) * t, a = a0 - turn * TAU * t, d = i ? Math.min(1, t * 6) * (polR(y) + .012 + Math.sin(i * 1.9) * .01) : .03; pts.push(V(Math.cos(a) * d, y, Math.sin(a) * d)); } const cv = new CatmullRomCurve3(pts); vines.push(cv); put(paint(new TubeGeometry(cv, 38, .0085, 4), single('#7f9d47', .08))); }
  const nodes = []; vines.forEach((cv, k) => { const n = stage === 2 ? 11 : 17; for (let i = 0; i < n; i++) { const t = .05 + i / n * .93, p = cv.getPoint(t), o = V(p.x, 0, p.z).normalize(); nodes.push({ p, o, t, k, i }); } });
  const greens = ['#3f7a2c', '#4b8833', '#366f29', '#57943c'];
  for (const n of nodes) { const s = (n.t > .9 ? .12 : .2 + r() * .055) * (stage === 2 ? .92 : 1), a = Math.atan2(n.o.x, n.o.z) + (r() - .5) * 1.5, base = n.p.clone().add(V(Math.sin(a) * .045, .035, Math.cos(a) * .045));
    put(paint(new TubeGeometry(new CatmullRomCurve3([n.p, n.p.clone().add(V(Math.sin(a) * .018, .03, Math.cos(a) * .018)), base]), 2, .005, 3), single('#8fae55', .04)));
    const g = leafGeo(LEAF3, greens[r() * 4 | 0], .28); g.scale(s, s, s); g.rotateX(.55 + r() * .4); g.rotateZ((r() - .5) * .4); g.rotateY(a); g.translate(base.x, base.y, base.z); put(g); }
  /* 捲鬚狀的藤尖 */
  for (const cv of vines) { const e = cv.getPoint(1), pts = []; for (let i = 0; i < 9; i++) pts.push(V(e.x + Math.cos(i * 1.1) * .018 * (i / 9), e.y + i * .013, e.z + Math.sin(i * 1.1) * .018 * (i / 9))); put(paint(new TubeGeometry(new CatmullRomCurve3(pts), 10, .0045, 3), single('#9dbb5a', .04))); }
  /* 花與花苞 */
  const spots = stage === 2 ? [[.55, 0], [.78, 0], [.9, 0], [.66, 1], [.88, 1]] : [[.26, 0], [.4, 0], [.53, 0], [.68, 0], [.82, 0], [.33, 1], [.47, 1], [.61, 1], [.75, 1], [.9, 1]];
  spots.forEach(([t, k], i) => { const p = vines[k].getPoint(t), o = V(p.x, 0, p.z).normalize(), bud = stage === 2 || i % 5 === 4, dir = o.clone().add(V((r() - .5) * .5, stage === 4 ? -.15 : bud ? .9 : .3, (r() - .5) * .5 + (bud ? 0 : .75))).normalize(), tip = p.clone().addScaledVector(o, bud || stage === 4 ? .07 : .13).add(V(0, .03, 0));
    put(paint(new TubeGeometry(new CatmullRomCurve3([p, p.clone().addScaledVector(o, .04).add(V(0, .03, 0)), tip]), 2, .006, 3), single('#8fae55', .04)));
    const len = bud ? .06 : stage === 4 ? .1 : .19; const c = tip.clone().addScaledVector(dir, len * .95);
    { const g = new CylinderGeometry(.02, .008, .05, 5, 1, true); g.translate(0, .02, 0); put(paint(g, single('#7ea04a', .05)), at(tip, dir)); }
    put(bud ? budGeo(B, h, false) : stage === 4 ? budGeo(B, h, true) : flowerGeo(B, h, .8 + r() * .2), at(c, dir, bud ? .8 + r() * .25 : stage === 4 ? 1.1 : .78 + r() * .2, r() * TAU)); });
  return finish(B);
}
let MAT = null;
function finish(B) { const gs = B.parts.map(g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }); const g = mergeGeometries(gs); MAT = MAT || new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }); const m = new Mesh(g, MAT); m.castShadow = m.receiveShadow = true; m.userData.keep = 1; m.userData.tris = g.attributes.position.count / 3; return m; }
