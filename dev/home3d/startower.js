/* 星燈塔（2026/12/31）：鎮北山腳的一盞大燈，從廣場抬頭就看得到，傍晚先亮，讓人想走過去。
   構造照日本常夜燈（港口、神社前的木造燈塔）：石頭疊的方台 → 四根往內收的木柱和斜撐 → 平台 → 紙窗燈室 → 往外挑的屋頂 → 頂上一顆星。
   台前有一張長椅，坐下剛好面對鎮上。 */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cbox, lathe } from './soft.js';
import { snowy } from './winter.js';

export const TOWER = [9, -82];
const V = (x, y, z) => new T.Vector3(x, y, z);
function pack(parts, mat) {
  const m = new T.Mesh(mergeGeometries(parts.map(([g, c]) => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); const k = new T.Color(c), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); q.setAttribute('color', new T.BufferAttribute(a, 3)); return q; })), mat);
  m.userData.keep = 1; return m;
}
const beam = (a, b, r) => { const d = b.clone().sub(a), L = d.length(), g = cbox(r, L, r, .05); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); const c = a.clone().lerp(b, .5); return g.translate(c.x, c.y, c.z); };
export function starTower({ parent, H, solidC, seats, glowS, emis }) {
  const [x, z] = TOWER, y = H(x, z) - .12, g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(1.25); parent.add(g);
  const st = ['#b7a88f', '#a59680', '#c4b69c'], wd = '#8a5d3b', dk = '#6b452e', S = [], L = [];
  /* 石台：三層石塊，每層錯開，不是一整塊 */
  for (const [r, y0, h, n] of [[2.05, -.35, .72, 4], [1.72, .37, .42, 3], [1.4, .79, .34, 3]]) for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) {
    const w = r * 2 / n, b = cbox(w - .05, h - .03, .62, .08); b.translate(-r + w * (i + .5) + (s % 2 ? .02 : -.02), y0 + h / 2, r - .31); b.rotateY(s * Math.PI / 2); S.push([b, st[(i * 2 + s + n) % 3]]); }
  S.push([cbox(2.5, .3, 2.5, .05).translate(0, 1, 0), st[1]]);
  /* 柱子往內收，兩層橫木和交叉斜撐 */
  const P = (sx, sz, t) => V(sx * (1.02 - .34 * t), 1.1 + 3.6 * t, sz * (1.02 - .34 * t)), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  C.forEach(([a, b], i) => { const [c, d] = C[(i + 1) % 4]; S.push([beam(P(a, b, 0), P(a, b, 1), .27), wd]);
    for (const t of [.12, .62]) S.push([beam(P(a, b, t), P(c, d, t), .17), dk]);
    S.push([beam(P(a, b, .14), P(c, d, .6), .1), '#a37548'], [beam(P(c, d, .14), P(a, b, .6), .1), '#a37548']); });
  S.push([cbox(2.3, .2, 2.3, .06).translate(0, 4.78, 0), dk], [cbox(2.0, .14, 2.0, .05).translate(0, 4.95, 0), wd]);
  /* 燈室：木框、格子，紙窗在裡面發光 */
  for (const [a, b] of C) S.push([cbox(.17, 1.66, .17, .04).translate(a * .84, 5.8, b * .84), wd]);
  for (let s = 0; s < 4; s++) { for (const h of [5.08, 5.78, 6.5]) S.push([cbox(1.7, h === 5.78 ? .07 : .13, .1, .02).translate(0, h, .85).rotateY(s * Math.PI / 2), wd]); for (const u of [-.28, .28]) S.push([new T.BoxGeometry(.06, 1.45, .07).translate(u, 5.8, .85).rotateY(s * Math.PI / 2), wd]); }
  L.push([cbox(1.56, 1.42, 1.56, .1).translate(0, 5.79, 0), '#ffdf9c']);
  /* 屋頂：四角往外挑、中段微凹 */
  S.push([lathe([[0, 6.56], [1.66, 6.52], [1.78, 6.62], [1.7, 6.74], [1.05, 7.12], [.52, 7.62], [.26, 8.02], [0, 8.08]], 32, 5), '#b9563c'], [cbox(.34, .26, .34, .06).translate(0, 8.12, 0), dk]);
  /* 星星：有厚度、中間鼓起 */
  { const p = [], c = 8.86; for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const q = k => { const r = k % 2 ? .3 : .68, a = k * Math.PI / 5; return [Math.sin(a) * r, c + Math.cos(a) * r, 0]; }, a = q(i), b = q(i + 1), m = [0, c, s * .24]; p.push(...m, ...(s > 0 ? [...b, ...a] : [...a, ...b])); }
    const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute(p, 3)); s.computeVertexNormals(); L.push([s, '#ffd35e']); }
  const body = pack(S, snowy(new T.MeshLambertMaterial({ vertexColors: true }), 'full')); body.castShadow = body.receiveShadow = true; g.add(body);
  const lm = emis('#fffdf6').clone(); lm.vertexColors = true; lm.userData.base = new T.Color('#ffffff'); g.add(pack(L, lm));
  for (const l of [glowS(0, 5.8, 0, 11, g, '#ffc873'), glowS(0, 8.86, 0, 7, g, '#ffe39a')]) l.userData.far = 1;   /* 從廣場看得到，走遠不熄 */
  /* 長椅面對鎮上 */
  const W = []; for (const v of [-.17, .02, .21]) W.push([cbox(1.9, .08, .17, .03).translate(0, .52, v), wd]); for (const v of [.78, .98]) W.push([cbox(1.9, .15, .07, .03).translate(0, v, -.3), wd]); for (const u of [-.78, .78]) W.push([cbox(.12, .52, .5, .03).translate(u, .26, 0), dk], [cbox(.1, .62, .1, .03).translate(u, .8, -.32), dk]);
  const bx = x - 4.2, bz = z + 2.9, by = H(bx, bz), bench = pack(W, new T.MeshLambertMaterial({ vertexColors: true })); bench.position.set(bx, by, bz); bench.castShadow = bench.receiveShadow = true; parent.add(bench);
  seats.push({ x: bx, y: by + .56, z: bz + .02, k: 'sit', hd: 0, ax: bx, az: bz + 1.05 });
  solidC.push([x, z, 2.9], [bx - .6, bz, .42], [bx + .6, bz, .42]);
  return lm;
}
