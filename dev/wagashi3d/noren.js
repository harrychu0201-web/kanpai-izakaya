/* 和果子屋後牆的暖簾（2026/12/05 使用者說暖簾和字體可以設計得更好看）
   三片布、中間有開衩、布會微微飄、上面有布套套在竹竿上；字用內嵌字型（fonts.js），每台裝置看起來都一樣。
   使用者選了 v=3（蘇芳紅＋金櫻花＋大圓「菓」）；v=1 藍染明朝體、v=2 藍白毛筆字是當時的另外兩個示意，留著備用 */
import * as THREE from 'three';
import { FONTS } from './fonts.js';

const TAU = Math.PI * 2;
let fontsP = null;
function loadFonts() {
  if (fontsP) return fontsP;
  const fam = { mincho: 'WgMincho', syuku: 'WgSyuku', boku: 'WgBoku' };
  fontsP = Promise.all(Object.keys(fam).map(k => { try { const f = new FontFace(fam[k], `url(${FONTS[k]})`); return f.load().then(x => { document.fonts.add(x); }).catch(() => {}); } catch (e) { return Promise.resolve(); } }));
  return fontsP;
}

function rnd(s) { let r = s; return () => (r = (r * 16807) % 2147483647) / 2147483647; }
function sakura(x, cx, cy, r, a, col, mid) {
  x.save(); x.translate(cx, cy); x.rotate(a || 0); x.fillStyle = col;
  for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-r * 0.55, -r * 0.35, -r * 0.5, -r * 0.95, -r * 0.12, -r); x.lineTo(0, -r * 0.86); x.lineTo(r * 0.12, -r); x.bezierCurveTo(r * 0.5, -r * 0.95, r * 0.55, -r * 0.35, 0, 0); x.fill(); }
  if (mid) { x.fillStyle = mid; x.beginPath(); x.arc(0, 0, r * 0.18, 0, TAU); x.fill(); }
  x.restore();
}
// 糰子家紋：圓框裡一支三顆的糰子
function dangoMon(x, cx, cy, r, col) {
  x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = r * 0.12; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.stroke();
  x.lineWidth = r * 0.07; x.beginPath(); x.moveTo(cx - r * 0.62, cy + r * 0.62); x.lineTo(cx + r * 0.62, cy - r * 0.62); x.stroke();
  for (let i = -1; i <= 1; i++) { x.beginPath(); x.arc(cx + i * r * 0.34, cy - i * r * 0.34, r * 0.21, 0, TAU); x.fill(); }
  x.restore();
}
function weave(x, w, h, a) { const r = rnd(5); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.4})`; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1); } for (let y = 0; y < h; y += 3) { x.fillStyle = `rgba(0,0,0,${a * 0.6})`; x.fillRect(0, y, w, 1); } }
// 字：微微暈開的染料感
function dyeText(x, t, cx, cy, size, font, col, bleed) {
  x.save(); x.font = `${size}px ${font},"Hiragino Mincho ProN","Noto Serif TC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (bleed) { x.shadowColor = bleed; x.shadowBlur = size * 0.08; }
  x.fillStyle = col; x.fillText(t, cx, cy); x.restore();
}

function draw(v, x, w, h) {
  const pw = w / 3, chars = ['和', '菓', '子'], r = rnd(11 + v);
  if (v === 1) {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#26335e'); g.addColorStop(0.5, '#33457c'); g.addColorStop(1, '#22305a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) { const gr = x.createRadialGradient(pw * (i + 0.5), h * 0.55, 10, pw * (i + 0.5), h * 0.55, pw * 0.7); gr.addColorStop(0, 'rgba(90,120,190,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(pw * i, 0, pw, h); }
    weave(x, w, h, 0.05);
    x.fillStyle = '#f4ead6'; x.beginPath(); x.arc(w / 2, h * 0.17, h * 0.1, 0, TAU); x.fill(); sakura(x, w / 2, h * 0.17, h * 0.085, 0, '#2c3c70', '#f4ead6');
    chars.forEach((c, i) => dyeText(x, c, pw * (i + 0.5), h * 0.6, h * 0.5, 'WgMincho', '#f7efdd', 'rgba(255,250,235,.7)'));
    x.fillStyle = 'rgba(247,239,221,.85)'; x.fillRect(0, h * 0.94, w, h * 0.012);
  } else if (v === 2) {
    x.fillStyle = '#1f2f5c'; x.fillRect(0, 0, w, h * 0.72); x.fillStyle = '#f3ead8'; x.fillRect(0, h * 0.72, w, h * 0.28);
    // 下緣的白布上散櫻花
    for (let i = 0; i < 26; i++) sakura(x, r() * w, h * (0.76 + r() * 0.22), 9 + r() * 10, r() * 3, r() < 0.5 ? 'rgba(226,120,140,.8)' : 'rgba(240,170,185,.85)', '#fff6f0');
    x.fillStyle = '#c8a04a'; x.fillRect(0, h * 0.72 - 3, w, 6);
    weave(x, w, h, 0.045);
    dangoMon(x, w / 2, h * 0.17, h * 0.1, '#f3ead8');
    chars.forEach((c, i) => dyeText(x, c, pw * (i + 0.5), h * 0.43, h * 0.44, 'WgSyuku', '#fbf4e4', 'rgba(255,248,230,.6)'));
  } else {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6e1a26'); g.addColorStop(1, '#8a2533'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    weave(x, w, h, 0.05);
    for (let i = 0; i < 40; i++) sakura(x, r() * w, r() * h, 6 + r() * 12, r() * 3, `rgba(222,184,96,${0.35 + r() * 0.5})`);
    // 中間一大圓「菓」
    x.fillStyle = '#f6eedc'; x.beginPath(); x.arc(w / 2, h * 0.52, h * 0.36, 0, TAU); x.fill();
    x.strokeStyle = '#d8b25a'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, h * 0.52, h * 0.39, 0, TAU); x.stroke();
    dyeText(x, '菓', w / 2, h * 0.53, h * 0.5, 'WgBoku', '#3a1016');
    // 左片直書「甘味處」、右片糰子家紋
    ['甘', '味', '處'].forEach((c, i) => dyeText(x, c, pw * 0.5, h * (0.25 + i * 0.25), h * 0.21, 'WgBoku', '#f1d98e'));
    dangoMon(x, pw * 2.5, h * 0.5, h * 0.2, '#f1d98e');
  }
}

export function makeNoren(v, canvasTex) {
  const W = 3.6, H = 1.05, gap = 0.035, pw = (W - gap * 2) / 3;
  const tex = canvasTex(1536, 448, (x, w, h) => draw(v, x, w, h));
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.28, side: THREE.DoubleSide, roughness: 0.92, envMapIntensity: 0.3 }); // 後牆偏暗，布自己微亮一點，字才清楚
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.PlaneGeometry(pw, H, 10, 8), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), y = p.getY(k), t = (H / 2 - y) / H; // t：從上往下 0→1
      p.setZ(k, Math.sin(x * 5 + i * 1.7) * 0.025 * t + Math.sin(t * 3 + i) * 0.01 * t);
      uv.setX(k, (i * (pw + gap) + (x + pw / 2)) / W);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.position.set(-W / 2 + pw / 2 + i * (pw + gap), 0, 0); m.receiveShadow = true; g.add(m);
  }
  // 上緣的布套（包住竹竿）
  const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, W, 16, 1, true), new THREE.MeshStandardMaterial({ color: [0, 0x2a3866, 0x22325f, 0x701c28][v], roughness: 0.92, emissive: [0, 0x2a3866, 0x22325f, 0x701c28][v], emissiveIntensity: 0.2 })); sl.rotation.z = Math.PI / 2; sl.position.y = H / 2 + 0.03; g.add(sl);
  // 字型載入後重畫一次（第一次畫的時候字型可能還沒好）
  loadFonts().then(() => { const c = tex.image, x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); draw(v, x, c.width, c.height); tex.needsUpdate = true; });
  return g;
}
