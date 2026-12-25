/* 睡蓮（2026/12/26 樣圖）
   真實構造（看照片）：葉子平貼水面、近圓形、有一道 V 形缺口直切到葉柄，葉脈從缺口往外放射，邊緣微微捲起、背面帶紫紅；會幾片互相疊在一起。
   花：最外 4 片萼片外綠內粉，裡面三層尖瓣，一層比一層直立、像小船一樣往內凹；中間一圈黃色花蕊。旁邊有沒開的花苞。
   全部合成一塊（頂點顏色），只多畫一次。 */
import * as THREE from 'three';
import { SOFTM } from './soft.js';
const C = h => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* wy 水面高 */
export function lilies(wy, PADS, FLOWERS, BUDS) {
  const P = [], K = [], I = [], t = C(0), r = mul(77); const put = (v, c) => { P.push(v.x, v.y, v.z); K.push(c.r, c.g, c.b); return P.length / 3 - 1; };
  const two = (a, b, c) => { I.push(a, b, c); };
  /* 葉 */
  const g0 = C('#4f8a3c'), g1 = C('#86b552'), vein = C('#b9d680'), rim = C('#a8644e'), sh = C('#5a9a97');
  PADS.forEach(([x, z, R, rot], n) => { const S = 44, Q = 6, gap = .3, y = wy + .012 + (n % 4) * .013, w1 = r() * 6, w2 = r() * 6, tone = r() * .3 - .1;
    const cs = P.length / 3; put(V(x + .03, wy + .004, z + .05), sh); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU; put(V(x + .03 + Math.cos(a) * R * 1.07, wy + .004, z + .05 + Math.sin(a) * R * 1.07), sh); if (i) two(cs, cs + i + 1, cs + i); }
    const at = (i, q) => { const k = i / S, a = rot + gap / 2 + k * (TAU - gap), f = q / Q, e = 1 + Math.sin(a * 3 + w1) * .03 + Math.sin(a * 7 + w2) * .018, tip = 1 - .1 * Math.pow(Math.abs(k * 2 - 1), 14), cur = f > .8 ? (f - .8) / .2 : 0; return V(x + Math.cos(a) * R * f * e * tip, y + .016 * Math.sin(f * 3) + cur * cur * (.035 + .025 * Math.sin(a * 5 + w2)) * R * 1.6 - (f < .15 ? .012 : 0), z + Math.sin(a) * R * f * e * tip); };
    const b = P.length / 3; for (let i = 0; i <= S; i++) for (let q = 0; q <= Q; q++) { const f = q / Q; t.copy(g0).lerp(g1, Math.max(0, Math.min(1, .25 + f * .6 + tone + r() * .08))); if (i % 4 === 0 && f < .95) t.lerp(vein, .55 * (1 - f * .45)); if (q === Q) t.lerp(rim, .42); put(at(i, q), t); if (i < S && q < Q) { const o = b + i * (Q + 1) + q; two(o, o + Q + 1, o + 1); two(o + 1, o + Q + 1, o + Q + 2); } } });
  /* 花瓣：小船形，u 0 根部～1 尖端 */
  const petal = (ctr, a, L, W, el, c0, c1, c2, back) => { const N = 6, dir = V(Math.cos(a), 0, Math.sin(a)), sd = V(-Math.sin(a), 0, Math.cos(a)), b = P.length / 3; let p = ctr.clone().addScaledVector(dir, .015); const pts = [p.clone()], ups = [], tn = .9 + r() * .13; for (let i = 0; i <= N; i++) { const e = el + (i / N) * .35; ups.push(V(0, Math.cos(e), 0).addScaledVector(dir, -Math.sin(e))); if (i < N) { p = p.clone().addScaledVector(dir, Math.cos(e) * L / N).add(V(0, Math.sin(e) * L / N, 0)); pts.push(p); } }
    for (let i = 0; i <= N; i++) { const u = i / N, w = W * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, .95) * .92 + .08)), .62) * (u > .999 ? .05 : 1); for (let j = 0; j < 5; j++) { const s = j / 2 - 1, v = pts[i].clone().addScaledVector(sd, s * w).addScaledVector(ups[i], s * s * w * .5); t.copy(c0).lerp(c1, Math.min(1, u * 1.5)).lerp(c2, Math.max(0, u - .55) * 1.7); t.multiplyScalar(tn * (j === 2 ? .9 : j % 2 ? .96 : 1.04) * (.86 + .14 * Math.min(1, u * 2.2))); if (back && Math.abs(s) > .4) t.lerp(back, .75); put(v, t); if (i < N && j < 4) { const o = b + i * 5 + j; two(o, o + 5, o + 1); two(o + 1, o + 5, o + 6); } } } };
  const PAL = { pink: ['#fff0e2', '#fbb4c8', '#ee6f98'], white: ['#fff2c8', '#fffdf6', '#ffeef0'], lilac: ['#fdeffa', '#d0a8ec', '#9a6fd2'] };
  FLOWERS.forEach(([x, z, R, pal, open = 1]) => { const c = PAL[pal].map(C), ct = V(x, wy + .07, z), o = r() * 6, sep = C('#7f9c55');
    for (let i = 0; i < 4; i++) petal(ct, o + i / 4 * TAU + .3, R * 1.04, R * .23, .12, sep, c[1], c[2], sep);
    [[10, 1, .235, .2], [9, .9, .225, .5], [7, .66, .2, .72]].forEach(([n, l, w, el], k) => { for (let i = 0; i < n; i++) petal(ct.clone().add(V(0, .012 * k, 0)), o + (i + k * .5) / n * TAU + (r() - .5) * .1, R * l * (.95 + r() * .1), R * w, el + (1 - open) * .5 + (r() - .5) * .08, c[0], c[1].clone().lerp(c[0], k * .14), c[2]); });
    const y0 = C('#e08a10'), y1 = C('#ffc928'); for (let k = 0; k < 2; k++) for (let i = 0; i < 12 - k * 4; i++) petal(ct.clone().add(V(0, R * .12, 0)), i / (12 - k * 4) * TAU + k, R * (.5 - k * .06), R * .06, .9 + k * .35, y0, y1, y1); });
  BUDS.forEach(([x, z, h, pal]) => { const c = PAL[pal].map(C), ct = V(x, wy + .02 + h * .22, z), sep = C('#6f8f48'); { const b = P.length / 3, st = C('#8a7a4a'); for (let i = 0; i <= 6; i++) { const a = i / 6 * TAU; put(V(x + Math.cos(a) * .012, wy - .02, z + Math.sin(a) * .012), st); put(V(x + Math.cos(a) * .012, ct.y + .02, z + Math.sin(a) * .012), st); if (i < 6) { const o = b + i * 2; two(o, o + 1, o + 2); two(o + 1, o + 3, o + 2); } } }
    for (let i = 0; i < 5; i++) petal(ct, i / 5 * TAU, h, h * .3, 1.2, c[1], c[1], c[2]); for (let i = 0; i < 4; i++) petal(ct, i / 4 * TAU + .4, h * .9, h * .3, 1.12, sep, sep, c[2]); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals();
  /* 薄片的正反面都朝上受光，花瓣背面才不會黑掉 */
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { const s = n.getY(i) < 0 ? -1 : 1, v = V(n.getX(i) * s, n.getY(i) * s + .55, n.getZ(i) * s).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  const m = new THREE.Mesh(g, SOFTM.leaf.clone()); m.material.side = THREE.DoubleSide; m.material.name = 'Lily'; m.material.customProgramCacheKey = () => 'lily'; m.material.onBeforeCompile = h => { h.fragmentShader = h.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * .1;'); }; m.receiveShadow = true; m.userData.keep = 1; return m;
}
