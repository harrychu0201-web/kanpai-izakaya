/* 來訪的玩家（非即時）：資料由 index.html 的 homeGuests 給，畫面用店員立繪換髮色、衣服色，讓每個人看起來不一樣。
   長相由玩家 id 算出來，同一個人每次都一樣。不連線、不同步，只是在島上散步、坐著、釣魚。 */
import { CanvasTexture, SRGBColorSpace, Mesh, PlaneGeometry, MeshBasicMaterial } from 'three';

const BASE = ['img/staff-girl-1.webp', 'img/staff-boy-1.webp'];
const HAIR = [null, '#a8683f', '#d6a860', '#8a4038', '#5f5a68', '#b9b2a8', '#7a5240', '#54688c'];
const CLOTH = ['#8f3a34', '#2f6a66', '#c08a35', '#5a6f3a', '#7a4a7c', '#3b5f96', '#a85a6e', '#6b4a34', null];

export function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return h >>> 0; }
/* avoid：這座島上已經用掉的組合，避免兩個人長一樣 */
export function lookOf(id, used) { let h = hash(id); for (let k = 0; ; k++) { const L = { b: h % BASE.length, h: (h >>> 4) % HAIR.length, c: (h >>> 12) % CLOTH.length }, key = L.b + '-' + L.h + '-' + L.c; if (!used || !used.has(key) || k > 40) { used && used.add(key); return Object.assign(L, { key, toneSeed: hash(id) }); } h = hash(h); } }

const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export function lookCanvas(img, L) {
  const W = img.width, H = img.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const im = x.getImageData(0, 0, W, H), d = im.data, hr = HAIR[L.h] && rgb(HAIR[L.h]), cl = CLOTH[L.c] && rgb(CLOTH[L.c]);
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const i = (Y * W + X) * 4; if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2], l = (r * .3 + g * .59 + b * .11) / 255, v = Y / H, u = X / W;
    const mix = (c, k, lo, gn) => { const f = lo + l * gn; for (let n = 0; n < 3; n++) d[i + n] = Math.min(255, d[i + n] * (1 - k) + c[n] * f * k); };
    if (v < .37) { if (!hr) continue; const face = u > .24 && u < .76 && v > .235 && v < .335; if (face) continue; const k = Math.max(0, Math.min(1, (.56 - l) / .12)); if (k) mix(hr, k, .3, 2.1); }
    else if (v < .87 && cl) { const k = Math.max(0, Math.min(1, (.36 - l) / .08)); if (k) mix(cl, k, .32, 2.9); }
  }
  x.putImageData(im, 0, 0); return cv;
}
export function lookLoader(L) { return f => { const img = new Image(); img.onload = () => { const t = new CanvasTexture(lookCanvas(img, L)); t.colorSpace = SRGBColorSpace; f(t); }; img.src = BASE[L.b]; }; }
export function lookUrl(L, f) { const img = new Image(); img.onload = () => { const c = lookCanvas(img, L), h = document.createElement('canvas'), n = Math.round(c.width * .96); h.width = h.height = n; h.getContext('2d').drawImage(c, (c.width - n) / 2, c.height * .02, n, n, 0, 0, n, n); f(h.toDataURL()); }; img.src = BASE[L.b]; }

/* 坐姿（2026/12/23）：立牌直接擺在椅子上像站在椅子裡 → 腰以下往前折（正面看大腿變短），屁股貼在椅面上。
   HIP 是腰的位置、LEG 是折起來後腿剩下的比例；走路那張立牌先藏起來，站起來再換回去。 */
const HIP = .7, KNEE = .83, LAP = .065, SHIN = .62, LEG = (LAP + (1 - KNEE) * SHIN) / (1 - HIP); let sitGeo = null;
export const SIT_DOWN = HIP + (1 - HIP) * LEG;
export function guestStyle(L) {
  const hair = (HAIR[L.h] || '#58372e').slice(1), shirt = (CLOTH[L.c] || '#3b303d').slice(1);
  return [L.b ? 'm' : 'f',hair,shirt,'39303d'].join(' ');
}
export function sitOn2D(p, seatY, hd) {
  p.sit = 1; p.sitY = seatY; p.sitF = [Math.sin(hd || 0), Math.cos(hd || 0)];   /* 椅子面向哪邊 */ if (p.ch?.resident || p.m?.isGroup) return; if (p.sitM) { p.sitM.visible = true; return; }
  const img = new Image(); img.onload = () => { if (p.ch?.resident || p.sitM) return; let c = null; if (p.look) c = lookCanvas(img, p.look); else { c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); }   /* 島民沒有換色，直接用自己的圖 */ const W = c.width, H = c.height, cv = document.createElement('canvas'), hy = Math.round(H * HIP), lap = Math.round(H * LAP), ky = Math.round(H * KNEE), s0 = H - ky, sh = Math.round(s0 * SHIN), lh = lap + sh; cv.width = W; cv.height = hy + lh; const x = cv.getContext('2d');
    /* 小腿和鞋子（在膝蓋下面，暗一點）→ 往前折的大腿（變寬、變短、上面受光）→ 上半身 */
    x.drawImage(c, 0, ky, W, s0, W * .03, hy + lap, W * .94, sh); x.globalCompositeOperation = 'source-atop'; let g = x.createLinearGradient(0, hy + lap, 0, hy + lap + sh); g.addColorStop(0, 'rgba(16,8,12,.62)'); g.addColorStop(.45, 'rgba(16,8,12,.3)'); g.addColorStop(1, 'rgba(16,8,12,.1)'); x.fillStyle = g; x.fillRect(0, hy + lap, W, sh); x.globalCompositeOperation = 'source-over';
    const L2 = document.createElement('canvas'); L2.width = W; L2.height = lap + 6; const y = L2.getContext('2d'); y.drawImage(c, 0, hy, W, ky - hy, -W * .09, 0, W * 1.18, lap + 6); y.globalCompositeOperation = 'source-atop'; g = y.createLinearGradient(0, 0, 0, lap + 6); g.addColorStop(0, 'rgba(20,10,10,.35)'); g.addColorStop(.3, 'rgba(255,236,200,.26)'); g.addColorStop(.75, 'rgba(255,236,200,.12)'); g.addColorStop(1, 'rgba(20,10,10,.45)'); y.fillStyle = g; y.fillRect(0, 0, W, lap + 6);
    x.drawImage(L2, 0, hy); x.drawImage(c, 0, 0, W, hy + 2, 0, 0, W, hy + 2);
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; const m = new Mesh(sitGeo || (sitGeo = new PlaneGeometry(1, 1).translate(0, .5, 0)), new MeshBasicMaterial({ map: t, transparent: true, alphaTest: .5, side: 2 })); p.sitM = m; p.grp.add(m); }; img.src = p.look ? BASE[p.look.b] : p.src;
}
/* 每一格：坐著就用坐姿那張（面向鏡頭、輕輕呼吸） */
export function sitTick(p, cam, t) {
  const m = p.sitM; if (!m) return; const on = !!p.sit; m.visible = on; if (p.m) p.m.visible = !on; if (!on) return;
  const a = p.nod > 0 ? Math.sin(Math.min(1, p.nod / .9) * Math.PI) * .1 : Math.sin(t * 1.5 + p.ph) * .008;
  m.position.y = p.sitY - p.h * (1 - HIP) * LEG - (p.y - (p.hop > 0 ? Math.abs(Math.sin(p.hop * Math.PI * 2)) * .2 : 0)); /* 從椅子前面看：往鏡頭移一點，腿在椅板前面；從後面看：留在原位，讓椅背擋住 */
  { const dx = cam.x - p.x, dz = cam.z - p.z, q = Math.hypot(dx, dz) || 1, k = Math.max(0, Math.min(1, ((dx * p.sitF[0] + dz * p.sitF[1]) / q + .25) * 2.5)) * .36; m.position.x = dx / q * k; m.position.z = dz / q * k; }
   m.rotation.set(0, Math.atan2(cam.x - p.x, cam.z - p.z), a * p.face); m.scale.set(p.w * p.face, p.h * SIT_DOWN * (1 + Math.sin(t * 1.5 + p.ph) * .006), 1);
}
