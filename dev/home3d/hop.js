/* 跳、快走的灰塵、居民的反應（2026/12/25 Harry 同意）。
   跳只改畫出來的高度 p.jy，p.y 和碰撞照舊：不能跳過圍欄、跳上屋頂，不然會卡進房子。
   pose.air（0～1）交給 gait.js 擺姿勢；squash 是蹲下和落地的壓扁。 */
import { Sprite, SpriteMaterial } from 'three';
const G = 18, V0 = 5.7, DIP = .07, LAND = .2;

/* 起跳前蹲一下 → 騰空 → 落地壓扁。快落地時再按一次會接著跳 */
export function jump(p, k = 1, wait = 0) {
  if (p.jp) { if (p.jp.st === 'land' || p.jp.st === 'air' && p.jp.v < -V0 * .55) p.jp.again = k; return false; }
  p.jp = { st: 'wait', t: wait, v: 0, k }; return true;
}
export function jumpTick(p, dt, landed) {
  const j = p.jp; if (!j) { p.jy = 0; p.air = 0; p.sq = 0; return; }
  j.t -= dt;
  if (j.st === 'wait') { p.sq = 0; if (j.t <= 0) { j.st = 'dip'; j.t = DIP; } }
  else if (j.st === 'dip') { p.sq = .13 * (1 - Math.max(0, j.t) / DIP); if (j.t <= 0) { j.st = 'air'; j.v = V0 * j.k; } }
  else if (j.st === 'air') {
    p.jy = Math.max(0, (p.jy || 0) + j.v * dt - G * dt * dt / 2); j.v -= G * dt; p.sq += (-.07 * Math.max(0, j.v / V0) - (p.sq || 0)) * Math.min(1, dt * 18);
    p.air = Math.min(1, p.jy / .3); if (p.jy <= 0 && j.v < 0) { j.st = 'land'; j.t = LAND; p.air = 0; landed && landed(p); }
  } else { const q = 1 - Math.max(0, j.t) / LAND; p.sq = .15 * Math.sin(Math.PI * Math.min(1, q * 1.15)) * (1 - q * .3); if (j.t <= 0) { const a = j.again; p.jp = null; p.sq = 0; if (a) jump(p, a); } }
}

/* C：{ scene, ctex, H, npcs, me } */
export function makeHop(C) {
  /* 灰塵：一團邊緣不整齊的淡米色煙，往旁邊散開、變大、淡掉 */
  const dustT = C.ctex(96, 96, x => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? 15 + (i * 7) % 9 : 0, cx = 48 + Math.cos(a) * r, cy = 52 + Math.sin(a) * r * .8, R = 17 + (i * 5) % 8, g = x.createRadialGradient(cx, cy, 1, cx, cy, R); g.addColorStop(0, 'rgba(255,253,246,.95)'); g.addColorStop(.6, 'rgba(250,240,220,.6)'); g.addColorStop(1, 'rgba(230,212,180,0)'); x.fillStyle = g; x.fillRect(0, 0, 96, 96); } });
  const puffs = Array.from({ length: 12 }, () => { const s = new Sprite(new SpriteMaterial({ map: dustT, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; s.userData = { t: 9 }; C.scene.add(s); return s; }); let at = 0;
  function puff(x, z, y, vx, vz, size) { const s = puffs[at = (at + 1) % puffs.length]; s.userData = { t: 0, life: .5 + Math.random() * .15, vx, vz, size: size * (.85 + Math.random() * .3) }; s.position.set(x, y + .12, z); s.material.rotation = Math.random() * 6.28; s.visible = true; }
  const ring = p => { const n = 6, a0 = Math.random() * 6; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283, c = Math.cos(a), s = Math.sin(a); puff(p.x + c * .2, p.z + s * .2, p.y || 0, c * 1.1, s * 1.5, .55); } };
  /* 居民頭上的「！」 */
  const bangT = C.ctex(96, 112, x => { x.lineJoin = 'round'; x.strokeStyle = '#fffaf0'; x.lineWidth = 16; x.fillStyle = '#e2783c'; for (const f of ['stroke', 'fill']) { x.beginPath(); x.moveTo(34, 14); x.lineTo(62, 14); x.lineTo(55, 70); x.lineTo(41, 70); x.closePath(); x[f](); x.beginPath(); x.arc(48, 91, 9, 0, 7); x[f](); } });
  const bangs = []; const bang = p => { let s = bangs.find(q => !q.visible); if (!s) { if (bangs.length > 4) return; s = new Sprite(new SpriteMaterial({ map: bangT, transparent: true, depthWrite: false })); bangs.push(s); C.scene.add(s); } s.userData = { p, t: 0 }; s.visible = true; };
  let step = 0, n = 0, quiet = 0, log = [];
  return {
    ring, log: () => log.slice(),
    /* 玩家跳的時候，最近的一個人嚇一跳或跟著跳，輪流。2026/12/26 Harry：次數不要太多 → 一次只有一個人，全島隔 30 秒，同一個人隔 2 分鐘 */
    react(t) {
      if (t < quiet) return; let p = null, best = 3.6;
      for (const q of C.npcs) { if (q.gone || q.sit || q.rod || q.camp || q.fishing || q.stay && q.guest || !q.ch || (q.hopT || 0) > t) continue; const d = Math.hypot(q.x - C.me.x, q.z - C.me.z); if (d < best) { best = d; p = q; } }
      if (!p) return; quiet = t + 30; p.hopT = t + 120; const scared = n++ % 2 === 0; log.push(scared ? 'scared' : 'join'); if (log.length > 20) log.shift();
      if (!p.moving) p.hd2 = Math.atan2(C.me.x - p.x, C.me.z - p.z);
      if (scared) { bang(p); p.bangT = t + 1; jump(p, .62, .12); } else jump(p, .95, .34 + Math.random() * .1);
    },
    tick(dt, fast) {
      const me = C.me;
      if (fast && me.moving && !me.jy) { step -= dt; if (step <= 0) { step = .35; n2 = -n2; const h = me.hd || 0, bx = -Math.sin(h), bz = -Math.cos(h); puff(me.x + bx * .25 + bz * .13 * n2, me.z + bz * .25 - bx * .13 * n2, me.y || 0, bx * .7 + bz * .35 * n2, bz * .7 - bx * .35 * n2, .5); } } else step = 0;
      for (const s of puffs) { if (!s.visible) continue; const u = s.userData; u.t += dt; const k = u.t / u.life; if (k >= 1) { s.visible = false; continue; } const f = Math.max(0, 1 - dt * 4); u.vx *= f; u.vz *= f; s.position.x += u.vx * dt; s.position.z += u.vz * dt; s.position.y += dt * .35; s.scale.setScalar(u.size * (.55 + k * 1.1)); s.material.opacity = .95 * (1 - k) * Math.min(1, k * 8); }
      for (const s of bangs) { if (!s.visible) continue; const u = s.userData, p = u.p; u.t += dt; if (u.t > .95 || p.gone) { s.visible = false; continue; } const k = Math.min(1, u.t * 9) * Math.min(1, (.95 - u.t) * 7), o = u.t < .22 ? 1 + Math.sin(u.t / .22 * Math.PI) * .3 : 1; s.scale.set(.6 * k * o + .001, .7 * k * o + .001, 1); s.position.set(p.x, (p.y || 0) + (p.jy || 0) + p.h + .5, p.z); }
    },
    get puffs() { return puffs.filter(s => s.visible).length; },
  };
}
let n2 = 1;
