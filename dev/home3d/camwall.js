/* 鏡頭不穿進房子（2026/12/27）。以前每棟房子只用一個估的方塊擋，而且規定鏡頭最少離人 2.4 格：
   站在門口轉視角，後面沒有 2.4 格，鏡頭就被塞進屋裡，看到門板背面。
   現在把每棟真正的模型（牆、屋頂、屋簷）切成 0.3 格的小方塊記下來，鏡頭從人往後退，碰到就停。
   細的東西（柱子、欄杆、盆栽）不算，不然走過去鏡頭會一直跳。新蓋的房子呼叫 add(代號, group) 就會擋。 */
import { Vector3, Matrix4 } from 'three';
const FAN = [[.08, .5], [.16, 1.2], [.24, 2.1], [.32, 3.2], [.4, 4.5], [.48, 6]];   /* [幾秒後, 現在最多還能比那時遠多少] */
const C = .3, NY = 30, LOW = 1.3;   /* 整片都低於 LOW 的（地基、圍籬、花台）不擋 */
export function camWalls() {
  const L = new Map(), a = new Vector3(), b = new Vector3(), c = new Vector3(), M = new Matrix4();
  function add(key, g) {
    g.updateWorldMatrix(true, true); const gx = g.position.x, gy = g.position.y, gz = g.position.z, R = 7, N = Math.ceil(R * 2 / C), V = new Uint32Array(N * N);
    const put = (x, y, z) => { const i = Math.floor((x - gx + R) / C), j = Math.floor((z - gz + R) / C), k = Math.floor((y - gy) / C); if (i >= 0 && j >= 0 && i < N && j < N && k >= 0 && k < NY) V[j * N + i] |= 1 << k; };
    g.traverse(m => {
      if (!m.isMesh || m.isInstancedMesh || !m.visible || (m.material && m.material.transparent)) return;
      const P = m.geometry.attributes.position, I = m.geometry.index, n = I ? I.count : P.count; M.copy(m.matrixWorld);
      for (let t = 0; t + 2 < n; t += 3) {
        const q = o => I ? I.getX(t + o) : t + o; a.fromBufferAttribute(P, q(0)).applyMatrix4(M); b.fromBufferAttribute(P, q(1)).applyMatrix4(M); c.fromBufferAttribute(P, q(2)).applyMatrix4(M);
        if (Math.max(a.y, b.y, c.y) - gy < LOW) continue;
        const s = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / (C * .6)));
        for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) { const w = s - u - v; put((a.x * u + b.x * v + c.x * w) / s, (a.y * u + b.y * v + c.y * w) / s, (a.z * u + b.z * v + c.z * w) / s); }
      }
    });
    /* 只留橫向連續 4 格（1.2 格寬）以上的：牆和屋頂留下，柱子去掉 */
    const K = new Uint32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i + 3 < N; i++) {
      let r = V[j * N + i] & V[j * N + i + 1] & V[j * N + i + 2] & V[j * N + i + 3]; if (r) for (let k = 0; k < 4; k++) K[j * N + i + k] |= r;
      r = V[i * N + j] & V[(i + 1) * N + j] & V[(i + 2) * N + j] & V[(i + 3) * N + j]; if (r) for (let k = 0; k < 4; k++) K[(i + k) * N + j] |= r;
    }
    L.set(key, { gx, gy, gz, R, N, K });
  }
  let near = [];
  const solid = (x, y, z) => { for (const h of near) { const i = Math.floor((x - h.gx + h.R) / C), j = Math.floor((z - h.gz + h.R) / C), k = Math.floor((y - h.gy) / C); if (i >= 0 && j >= 0 && i < h.N && j < h.N && k >= 0 && k < NY && h.K[j * h.N + i] >>> k & 1) return true; } return false; };
  /* 從 (ox,oy,oz) 往 (dx,dy,dz) 退最遠 max，回傳碰到牆之前能退多遠。w＝視角每秒轉多少：
     正在往牆的方向轉，就先看轉過去的地方，提早慢慢靠近；沒在轉就不管旁邊，沿著牆走鏡頭才不會被拉近 */
  function reach(ox, oy, oz, dx, dy, dz, max, w) {
    near = []; for (const h of L.values()) if (Math.abs(ox - h.gx) < h.R + max && Math.abs(oz - h.gz) < h.R + max) near.push(h);
    if (!near.length) return max;
    const cast = (ex, ez, lim) => { let out = false; for (let d = 0; d < lim; d += .12) { if (!solid(ox + ex * d, oy + dy * d, oz + ez * d)) out = true; else if (out) return d; } return lim; };
    let best = max; const c0 = cast(dx, dz, max + .34); if (c0 < max + .34) best = Math.max(.3, c0 - .34);
    if (Math.abs(w) > .15) for (const [t, more] of FAN) { const s = Math.max(-.8, Math.min(.8, w * t)), co = Math.cos(s), si = Math.sin(s); if (more < best) best = Math.min(best, cast(dx * co + dz * si, dz * co - dx * si, best - more) + more); }
    return best;
  }
  /* 鏡頭貼著牆：回傳要往右（+）或往左（-）讓多少，牆才不會切進畫面邊 */
  function side(x, y, z, rx, rz) { const r = solid(x + rx * .3, y, z + rz * .3), l = solid(x - rx * .3, y, z - rz * .3); return r === l ? 0 : r ? -.3 : .3; }
  return { add, reach, side, solid: (x, y, z) => { near = [...L.values()]; return solid(x, y, z); }, get n() { return L.size; } };
}
