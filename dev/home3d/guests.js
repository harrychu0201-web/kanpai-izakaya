/* 來訪的玩家（非即時）：資料由 index.html 的 homeGuests 給，畫面用店員立繪換髮色、衣服色，讓每個人看起來不一樣。
   長相由玩家 id 算出來，同一個人每次都一樣。不連線、不同步，只是在島上散步、坐著、釣魚。 */
import { CanvasTexture, SRGBColorSpace } from 'three';

const BASE = ['img/staff-girl-1.webp', 'img/staff-boy-1.webp'];
const HAIR = [null, '#a8683f', '#d6a860', '#8a4038', '#5f5a68', '#b9b2a8', '#7a5240', '#54688c'];
const CLOTH = ['#8f3a34', '#2f6a66', '#c08a35', '#5a6f3a', '#7a4a7c', '#3b5f96', '#a85a6e', '#6b4a34', null];

export function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return h >>> 0; }
/* avoid：這座島上已經用掉的組合，避免兩個人長一樣 */
export function lookOf(id, used) { let h = hash(id); for (let k = 0; ; k++) { const L = { b: h % BASE.length, h: (h >>> 4) % HAIR.length, c: (h >>> 12) % CLOTH.length }, key = L.b + '-' + L.h + '-' + L.c; if (!used || !used.has(key) || k > 40) { used && used.add(key); return Object.assign(L, { key }); } h = hash(h); } }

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
