/* 招牌菜工房：真的切（2026-12-18，Harry 要求「切東西自己切，不是自動切好」）
   做法：食材是一整塊三角形網格；手指劃的那條線＋垂直往下＝一個切面（平面），
   把每個被切到的三角形沿平面剪開，兩邊各自變成一個新的網格，切開的地方補上一個「切面」（顏色用食材的副色，像切開看到的肉、果肉）。
   所以：劃在哪裡就切在哪裡、任意角度、幾刀都行，厚薄由你自己決定；不是「按一下變成一堆切好的」。
   不是封閉的東西（葉子、海苔這類薄片）只剪開、不補切面。 */
import * as THREE from 'three';
import { SECTIONS, LEVELS, speck } from './sections.js';

const EPS = 1e-7;

/** 沿平面 n·p + d = 0 切開。A 是正的那一邊，B 是負的那一邊。
 *  回傳 { a, b, extA, extB, capped }：a／b 是 BufferGeometry（空的是 null）；extA／extB 是兩邊各自離切面最遠的距離（太薄就不該切）。 */
export function sliceGeometry(geo, n, d, capHex, food) {
  const pos = geo.attributes.position.array, nor = geo.attributes.normal ? geo.attributes.normal.array : null, col = geo.attributes.color ? geo.attributes.color.array : null;
  const cap = new THREE.Color(capHex || '#e8d8c0');
  const A = { p: [], n: [], c: [] }, B = { p: [], n: [], c: [] };
  const segs = []; // 切面的邊界線段（A 這側的多邊形沿著平面走的那一條）
  const nx = n.x, ny = n.y, nz = n.z;
  const tri = new Array(3), s = [0, 0, 0];
  let extA = 0, extB = 0;
  const vert = (i, k) => ({ x: pos[i * 9 + k * 3], y: pos[i * 9 + k * 3 + 1], z: pos[i * 9 + k * 3 + 2], nx: nor ? nor[i * 9 + k * 3] : 0, ny: nor ? nor[i * 9 + k * 3 + 1] : 1, nz: nor ? nor[i * 9 + k * 3 + 2] : 0, r: col ? col[i * 9 + k * 3] : 1, g: col ? col[i * 9 + k * 3 + 1] : 1, b: col ? col[i * 9 + k * 3 + 2] : 1 });
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, nx: a.nx + (b.nx - a.nx) * t, ny: a.ny + (b.ny - a.ny) * t, nz: a.nz + (b.nz - a.nz) * t, r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t });
  const emit = (S, poly) => {
    for (let k = 1; k < poly.length - 1; k++) {
      const a = poly[0], b = poly[k], c = poly[k + 1];
      const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
      const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
      if (cx * cx + cy * cy + cz * cz < 1e-16) continue; // 面積幾乎是 0：不要
      for (const v of [a, b, c]) { S.p.push(v.x, v.y, v.z); S.n.push(v.nx, v.ny, v.nz); S.c.push(v.r, v.g, v.b); }
    }
  };
  const nT = pos.length / 9;
  for (let i = 0; i < nT; i++) {
    for (let k = 0; k < 3; k++) { tri[k] = vert(i, k); s[k] = nx * tri[k].x + ny * tri[k].y + nz * tri[k].z + d; if (Math.abs(s[k]) < EPS) s[k] = 0; }
    const allA = s[0] >= 0 && s[1] >= 0 && s[2] >= 0, allB = s[0] <= 0 && s[1] <= 0 && s[2] <= 0;
    if (allA) { if (s[0] > 0 || s[1] > 0 || s[2] > 0) { emit(A, tri.slice()); for (let k = 0; k < 3; k++) extA = Math.max(extA, s[k]); } continue; }
    if (allB) { emit(B, tri.slice()); for (let k = 0; k < 3; k++) extB = Math.max(extB, -s[k]); continue; }
    // 跨過切面：Sutherland–Hodgman 剪成兩邊的多邊形
    const pa = [], pb = []; let E = null, N = null;
    for (let k = 0; k < 3; k++) {
      const c = tri[k], nx_ = tri[(k + 1) % 3], sc = s[k], sn = s[(k + 1) % 3];
      if (sc >= 0) pa.push(c); if (sc <= 0) pb.push(c);
      if ((sc > 0 && sn < 0) || (sc < 0 && sn > 0)) {
        const t = sc / (sc - sn), I = mix(c, nx_, t); pa.push(I); pb.push(I);
        if (sc > 0) E = I; else N = I; // E：A 這側離開切面的點；N：進來的點
      }
    }
    emit(A, pa); emit(B, pb);
    for (let k = 0; k < 3; k++) { if (s[k] > 0) extA = Math.max(extA, s[k]); else if (s[k] < 0) extB = Math.max(extB, -s[k]); }
    if (E && N) segs.push([E.x, E.y, E.z, N.x, N.y, N.z]);
  }
  // 補切面：把線段接成一圈一圈的輪廓，再用扇形填滿
  let capped = false;
  const loops = chain(segs), big = Math.max(0, ...loops.map(span));
  for (const lp of loops) {
    if (lp.length < 3) continue;
    let cx = 0, cy = 0, cz = 0; for (const p of lp) { cx += p[0]; cy += p[1]; cz += p[2]; } cx /= lp.length; cy /= lp.length; cz /= lp.length;
    let area = 0; const tris = [];
    for (let k = 0; k < lp.length; k++) { const p = lp[k], q = lp[(k + 1) % lp.length]; const ux = p[0] - cx, uy = p[1] - cy, uz = p[2] - cz, vx = q[0] - cx, vy = q[1] - cy, vz = q[2] - cz; const X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx; area += Math.abs(X * nx + Y * ny + Z * nz) * 0.5; tris.push([p, q]); }
    if (area < 1e-7) continue;
    capped = true;
    const small = SECTIONS[food] && span(lp) <= big * .4; if (small) cap.set('#6b7a35'); // 蒂頭、梗的斷面
    if (SECTIONS[food] && !small) { section(SECTIONS[food], lp, [cx, cy, cz], n, A, B, nT > 9000); continue; }
    for (const [p, q] of tris) {
      for (const side of [0, 1]) {
        const S = side ? B : A, sg = side ? 1 : -1; // A 這塊的切面朝 -n，B 朝 +n
        let a = [cx, cy, cz], b = p, c = q;
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        const X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx;
        if ((X * nx + Y * ny + Z * nz) * sg < 0) { const t = b; b = c; c = t; }
        const emit=(v,col)=>{S.p.push(...v);S.n.push(nx*sg,ny*sg,nz*sg);S.c.push(col.r,col.g,col.b)};
        const rings={carrot:['#ffb446','#ec7623'],cucumber:['#ecf6bd','#629635'],onion:['#fff6d8','#d1ba83'],red_onion:['#fff4fd','#a24d89']}[food];
        if(!rings){for(const v of [a,b,c])emit(v,cap);continue}
        const core=new THREE.Color(rings[0]),rim=new THREE.Color(rings[1]);
        const at=(v,t)=>a.map((x,i)=>x+(v[i]-x)*t);
        let left=a,right=a,prev=core;
        const levels=food.endsWith('onion')?[.22,.26,.47,.51,.72,.76,.96,1]:[.48,.58,.94,1];
        for(const [i,t] of levels.entries()){
          const l=at(b,t),r=at(c,t);
          let color=i%2?rim:core;
          if(food==='cucumber'){
            const theta=Math.atan2(b[1]-cy,(b[2]-cz)*nx-(b[0]-cx)*nz);
            const seed=.5+.5*Math.cos(theta*3);
            color=i===3?rim:core.clone().lerp(rim,i===2?.10:seed*.46);
            if(i===1&&seed>.73)color.lerp(new THREE.Color('#fff4be'),.88);
          }
          emit(left,prev);emit(l,color);emit(r,color);
          if(i){emit(left,prev);emit(r,color);emit(right,prev)}
          left=l;right=r;prev=color;
        }
      }
    }
  }
  const mk = S => { if (!S.p.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(S.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(S.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(S.c, 3)); g.computeBoundingBox(); g.computeBoundingSphere(); return g; };
  return { a: mk(A), b: mk(B), extA, extB, capped };
}

const span = lp => { let lo = [9, 9, 9], hi = [-9, -9, -9]; for (const p of lp) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } return Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]); };
// 有構造的切面：輪廓等距取點，往中心一圈一圈鋪，每個頂點照 sections.js 上色；兩塊各自一面
function section(S, lp, c, n, A, B, coarse) {
  const N = coarse ? Math.min(24, S.n) : S.n, len = lp.map((p, i) => { const q = lp[(i + 1) % lp.length]; return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); }), L = len.reduce((a, b) => a + b, 0), ring = [];
  for (let k = 0, i = 0, acc = 0; k < N; k++) { const t = k / N * L; while (i < lp.length - 1 && acc + len[i] < t) acc += len[i++]; const f = len[i] ? Math.min(1, (t - acc) / len[i]) : 0, p = lp[i], q = lp[(i + 1) % lp.length]; ring.push(p.map((v, j) => v + (q[j] - v) * f)); }
  const side = p => (p[2] - c[2]) * n.x - (p[0] - c[0]) * n.z; let W = 1e-6, H = 1e-6; for (const p of ring) { W = Math.max(W, Math.abs(side(p))); H = Math.max(H, Math.abs(p[1] - c[1])); }
  const at = (i, j) => { const u = i < 0 ? 0 : LEVELS[i], e = ring[j % N], p = c.map((v, k) => v + (e[k] - v) * u); const x = side(p) / W, y = (p[1] - c[1]) / H; return { p, k: S.f(u, Math.atan2(e[1] - c[1], side(e)), x, y, speck(i + 2, j % N)) }; };
  const put = (a, b, d) => { for (const sg of [-1, 1]) { const T = sg < 0 ? A : B; const U = b.p.map((v, i) => v - a.p[i]), V = d.p.map((v, i) => v - a.p[i]); const dot = (U[1] * V[2] - U[2] * V[1]) * n.x + (U[2] * V[0] - U[0] * V[2]) * n.y + (U[0] * V[1] - U[1] * V[0]) * n.z;
    for (const v of dot * sg < 0 ? [a, d, b] : [a, b, d]) { T.p.push(...v.p); T.n.push(n.x * sg, n.y * sg, n.z * sg); T.c.push(v.k.r, v.k.g, v.k.b); } } };
  const mid = at(-1, 0);
  for (let j = 0; j < N; j++) { put(mid, at(0, j), at(0, j + 1)); for (let i = 1; i < LEVELS.length; i++) { const a = at(i - 1, j), b = at(i, j), d = at(i, j + 1), e = at(i - 1, j + 1); put(a, b, d); put(a, d, e); } }
}

// 線段（每條是起點 xyz＋終點 xyz）接成封閉的圈。端點差不到 1e-4 就算接上。
function chain(segs) {
  const used = new Array(segs.length).fill(false), loops = [], T2 = 1e-8;
  const close = (a, b) => { const dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2]; return dx * dx + dy * dy + dz * dz < T2; };
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue; used[i] = true; const lp = [[segs[i][0], segs[i][1], segs[i][2]]]; let end = [segs[i][3], segs[i][4], segs[i][5]], guard = 0, ok = false;
    while (guard++ < segs.length + 2) {
      if (close(end, lp[0])) { ok = true; break; }
      let nxt = -1; for (let j = 0; j < segs.length; j++) { if (used[j]) continue; if (close(end, [segs[j][0], segs[j][1], segs[j][2]])) { nxt = j; break; } }
      if (nxt < 0) break; used[nxt] = true; lp.push([segs[nxt][0], segs[nxt][1], segs[nxt][2]]); end = [segs[nxt][3], segs[nxt][4], segs[nxt][5]];
    }
    if (ok) loops.push(lp);
  }
  return loops;
}

/** 體積（有向）：用來檢查切完兩邊加起來還是原來那麼大、而且是封閉的 */
export function volumeOf(geo) {
  const p = geo.attributes.position.array; let v = 0;
  for (let i = 0; i < p.length; i += 9) { const ax = p[i], ay = p[i + 1], az = p[i + 2], bx = p[i + 3], by = p[i + 4], bz = p[i + 5], cx = p[i + 6], cy = p[i + 7], cz = p[i + 8]; v += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6; }
  return v;
}
