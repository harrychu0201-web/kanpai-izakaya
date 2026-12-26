/* 讓腿和身體會彎（2026/12/26 Harry 發現「沒有膝蓋」「上半身不會移動」）。
   原本褲管整條只跟大腿、背心整塊只跟胸口，關節有轉、衣服不會彎。這裡把三角形沿高度切成一圈圈，
   關節附近由「上段 → 轉一半的中間關節 → 下段」平滑過渡，彎起來才有厚度。圍裙、衣襬的下半部跟著兩條大腿，抬腿才不會穿出來。
   新角色、新衣服併網格時都要經過這裡，不要整件只跟一個關節。 */
import { BufferGeometry, Float32BufferAttribute } from 'three';
const ss = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export const KNEE = .075, WAIST = .13;   /* 膝蓋、腰的過渡範圍（上下各多少） */
export const kneeCuts = y => { const a = [y + .11, y - .1]; for (let i = -5; i <= 5; i++) a.push(y + KNEE * i / 5); return a; };
export const waistCuts = (y, hip) => { const a = []; for (let i = -4; i <= 4; i++) a.push(y + .03 + WAIST * i / 4); for (let q = hip + .02; q > hip - .22; q -= .04) a.push(q); return a; };
/* 三段：上、中、下 */
const three = (y, c, b) => { const t = (c + b - y) / (2 * b), p = ss(t * 2), q = ss(t * 2 - 1); return [1 - p, p - q, q]; };
export const kneeW = (y, knee) => three(y, knee, KNEE);
/* 身體：[胸口, 腰, 骨盆, 左大腿, 右大腿] */
export function bodyW(x, y, spine, hip) { const w = three(y, spine + .03, WAIST), k = w[2] * .8 * ss((hip + .02 - y) / .16), l = ss(x / .2 + .5); return [w[0], w[1], w[2] - k, k * l, k * (1 - l)]; }
/* 膝蓋後面往內收一點，彎的時候才不會擠出一塊 */
export const kneeZ = (y, z, knee) => { const u = Math.max(0, 1 - Math.abs(y - knee) / .085); return z < 0 ? z * (1 - .15 * u * u * (3 - 2 * u)) : z; };
export const pack = w => { const e = w.map((v, i) => [Math.round(v * 255), i]).filter(q => q[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 4); e[0][0] += 255 - e.reduce((s, q) => s + q[0], 0); while (e.length < 4) e.push([0, 0]); return e; };
/* 沿高度把三角形切開 */
export function rings(g, ys) {
  const names = Object.keys(g.attributes), A = {}, sz = {};
  for (const n of names) { const a = g.attributes[n]; sz[n] = a.itemSize; A[n] = []; for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) A[n].push(a.getComponent(i, k)); }
  let T = []; const x = g.index ? g.index.array : [...Array(g.attributes.position.count).keys()]; for (let i = 0; i < x.length; i += 3) T.push([x[i], x[i + 1], x[i + 2]]);
  const Y = i => A.position[i * 3 + 1];
  for (const y of ys) {
    const mid = new Map(), out = [];
    const cut = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (mid.has(k)) return mid.get(k); const t = (y - Y(a)) / (Y(b) - Y(a)), id = A.position.length / 3; for (const n of names) for (let j = 0; j < sz[n]; j++) A[n].push(A[n][a * sz[n] + j] * (1 - t) + A[n][b * sz[n] + j] * t); mid.set(k, id); return id; };
    for (const t of T) {
      const s = t.map(i => Y(i) > y + 1e-3 ? 1 : Y(i) < y - 1e-3 ? -1 : 0);   /* 差不到 1 毫米就當剛好在線上，少切碎片 */
      if (!(s.includes(1) && s.includes(-1))) { out.push(t); continue; }
      const z = s.indexOf(0); if (z >= 0) { const a = t[z], b = t[(z + 1) % 3], c = t[(z + 2) % 3], m = cut(b, c); out.push([a, b, m], [a, m, c]); continue; }
      const o = s.findIndex((v, i) => v !== s[(i + 1) % 3] && v !== s[(i + 2) % 3]), a = t[o], b = t[(o + 1) % 3], c = t[(o + 2) % 3], p = cut(a, b), q = cut(a, c); out.push([a, p, q], [p, b, c], [p, c, q]);
    }
    T = out;
  }
  const r = new BufferGeometry(); for (const n of names) r.setAttribute(n, new Float32BufferAttribute(A[n], sz[n])); r.setIndex(T.flat()); return r;
}
