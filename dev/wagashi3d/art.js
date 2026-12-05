/* 和果子屋 3D — 後牆（2026/12/05 使用者看過合併示意圖同意）
   四扇櫻花窗、淺色腰壁；天色跟著營業時鐘（17:30 轉傍晚、19:00 轉晚上，不用按按鈕）。
   整間的暖燈夜攤光影、材質、食物在 src.js，這裡只管牆、窗外天色，和白天多補的一點環境光。 */
import * as THREE from 'three';

const U = 128, WW = 16 * U, WH = 6 * U;              // 後牆貼圖：1 單位 = 128px，牆寬 16、高 6
const X = v => (v + 8) * U, Y = v => (6 - v) * U;
const WIN_X = [-4.1, -1.38, 1.38, 4.1], WIN_W = 2.4, WIN_TOP = 3.55, WIN_BOT = 1.75;
const SKY = {
  day: { sky: ['#8fd0f4', '#cdeaf8', '#fff6e0'], hill: ['#bcd8d4', '#8fbc7a', '#649654'], br: '#6a4432', pet: ['#f9b7c9', '#ffe2ea'] },
  dusk: { sky: ['#5a4a8c', '#e07a8a', '#ffc07a'], hill: ['#8a5a82', '#583c62', '#34264a'], br: '#2a1620', pet: ['#ff9fbb', '#ffd2dd'] },
  night: { sky: ['#0c1236', '#1e2a62', '#4a4a8a'], hill: ['#2c3466', '#1e244a', '#121730'], br: '#0c0a16', pet: ['#b98ac4', '#e6c4e6'] },
};
// 合併版（C 暖燈夜攤＋櫻花窗）：[後牆色, 半球光多補多少, 燈籠光暈大小]
const LIGHT = { day: [0xdcc6ac, .3, 1.0], dusk: [0xc4a288, .14, 1.15], night: [0xa5897a, 0, 1.3] };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
export function skyMix(hr) { return { dusk: smooth(17.25, 17.75, hr), night: smooth(18.75, 19.25, hr) }; }

export function makeArt(canvasTex) {
  const seed = s => { let r = s; return () => (r = (r * 16807) % 2147483647) / 2147483647; };

  // ---------- 後牆、窗外天色、燈光 ----------
  function drawWall(x) {
    const R = seed(11);
    const noise = (c, n, a) => { x.fillStyle = c; for (let i = 0; i < n; i++) { x.globalAlpha = R() * a; x.fillRect(R() * WW, R() * WH, 2 + R() * 3, 2 + R() * 2); } x.globalAlpha = 1; };
    const wood = (x0, y0, w, h, c, l) => { x.fillStyle = c; x.fillRect(x0, y0, w, h); x.strokeStyle = l; for (let i = 0; i < Math.max(4, w * h / 900); i++) { x.globalAlpha = .15 + R() * .25; x.lineWidth = 1 + R() * 2; x.beginPath(); if (w > h) { const y = y0 + R() * h; x.moveTo(x0, y); x.lineTo(x0 + w, y + R() * 4 - 2); } else { const xx = x0 + R() * w; x.moveTo(xx, y0); x.lineTo(xx + R() * 4 - 2, y0 + h); } x.stroke(); } x.globalAlpha = 1; };
    const wc = '#6e4026', wl = '#3c2210';
    x.fillStyle = '#f6e4c0'; x.fillRect(0, 0, WW, WH); noise('#d2ac76', 9000, .2);
    for (const cx of WIN_X) {
      const x0 = X(cx - WIN_W / 2), w = WIN_W * U, y0 = Y(WIN_TOP), h = Y(WIN_BOT) - y0;
      x.clearRect(x0, y0, w, h); // 窗洞：後面是天色
      for (let i = 1; i < 4; i++) wood(x0 + i * w / 4 - 3, y0, 6, h, wc, wl);
      wood(x0, y0 + h * .46, w, 6, wc, wl);
      wood(x0 - 14, y0 - 14, w + 28, 16, wc, wl); wood(x0 - 14, y0 + h - 2, w + 28, 18, wc, wl); wood(x0 - 14, y0 - 14, 16, h + 30, wc, wl); wood(x0 + w - 2, y0 - 14, 16, h + 30, wc, wl);
    }
    for (const px of [-5.75, 5.75]) wood(X(px) - 17, 0, 34, WH, wc, wl);
    wood(0, Y(3.95), WW, 30, wc, wl);
    // 淺色腰壁
    const wg = x.createLinearGradient(0, Y(1.62), 0, Y(.9)); wg.addColorStop(0, '#c08a58'); wg.addColorStop(1, '#96623a'); x.fillStyle = wg; x.fillRect(0, Y(1.62), WW, WH - Y(1.62));
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(70,35,12,.35)'; x.fillRect(i * WW / 40, Y(1.62), 4, WH); x.fillStyle = 'rgba(255,210,160,.12)'; x.fillRect(i * WW / 40 + 4, Y(1.62), 3, WH); }
    wood(0, Y(1.74), WW, 18, '#d29a64', wl);
    shade(x, WW, WH);
  }
  function shade(x, w, h) { // 兩側壓一點暗（只壓有畫東西的地方，窗洞保持透明）
    x.globalCompositeOperation = 'source-atop';
    const v = x.createLinearGradient(0, 0, w, 0); v.addColorStop(0, 'rgba(40,16,4,.1)'); v.addColorStop(.3, 'rgba(40,16,4,0)'); v.addColorStop(.7, 'rgba(40,16,4,0)'); v.addColorStop(1, 'rgba(40,16,4,.1)'); x.fillStyle = v; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'source-over';
  }
  const SX0 = -5.45, SX1 = 5.45, SY0 = 1.68, SY1 = 3.62; // 天色板涵蓋四扇窗
  function drawSky(x, cw, ch, ph) {
    const P = SKY[ph], R = seed(ph === 'night' ? 41 : 11);
    const px = v => (v - SX0) * U, py = v => (SY1 - v) * U;
    const blossom = (cx, cy, s, c) => { x.fillStyle = c; for (let k = 0; k < 5; k++) { const a = k * 1.2566; x.beginPath(); x.ellipse(cx + Math.cos(a) * s * .62, cy + Math.sin(a) * s * .62, s * .55, s * .38, a, 0, 7); x.fill(); } x.fillStyle = '#e8b04a'; x.beginPath(); x.arc(cx, cy, s * .22, 0, 7); x.fill(); };
    x.fillStyle = P.sky[1]; x.fillRect(0, 0, cw, ch);
    for (const cx of WIN_X) {
      const x0 = px(cx - WIN_W / 2), w = WIN_W * U, y0 = py(WIN_TOP), h = py(WIN_BOT) - y0;
      x.save(); x.beginPath(); x.rect(x0 - 8, y0 - 8, w + 16, h + 16); x.clip();
      const g = x.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, P.sky[0]); g.addColorStop(.55, P.sky[1]); g.addColorStop(1, P.sky[2]); x.fillStyle = g; x.fillRect(x0 - 8, y0 - 8, w + 16, h + 16);
      if (ph === 'night') { x.fillStyle = '#fff6d8'; for (let i = 0; i < 26; i++) { x.globalAlpha = .35 + R() * .6; x.fillRect(x0 + R() * w, y0 + R() * h * .55, 3, 3); } x.globalAlpha = 1; }
      if (ph === 'day') { x.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 2; i++) { const ax = x0 + w * (.25 + R() * .5), ay = y0 + h * (.34 + R() * .12); for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(ax + k * 22 - 33, ay - (k % 2) * 8, 22, 13, 0, 0, 7); x.fill(); } } }
      if (ph === 'night' && cx === 1.38) { const mx = px(2.2), my = py(2.95); const mg = x.createRadialGradient(mx, my, 10, mx, my, 70); mg.addColorStop(0, 'rgba(255,240,190,.75)'); mg.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = mg; x.fillRect(mx - 70, my - 70, 140, 140); x.fillStyle = '#fff2c4'; x.beginPath(); x.arc(mx, my, 25, 0, 7); x.fill(); }
      const hill = (c, base, amp, f) => { x.fillStyle = c; x.beginPath(); x.moveTo(x0 - 8, y0 + h + 8); for (let i = -1; i <= 41; i++) { const u = (x0 + i * w / 40) / U; x.lineTo(x0 + i * w / 40, y0 + h * base - h * amp * (.5 + .34 * Math.sin(u * f * 7 + base * 9) + .16 * Math.sin(u * f * 19 + base * 4))); } x.lineTo(x0 + w + 8, y0 + h + 8); x.fill(); };
      hill(P.hill[0], .66, .22, .13); hill(P.hill[1], .8, .13, .31); hill(P.hill[2], .94, .08, .57);
      x.strokeStyle = P.br; x.lineCap = 'round';
      const br = (sx, sy, ex, ey, lw) => { x.lineWidth = lw; x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo((sx + ex) / 2, sy - 20, ex, ey); x.stroke(); for (let i = 0; i < 46; i++) { const t = .25 + R() * .85; blossom(sx + (ex - sx) * t + R() * 50 - 25, sy + (ey - sy) * t + R() * 46 - 26, 6 + R() * 7, P.pet[R() > .5 ? 0 : 1]); } };
      br(x0 - 10, y0 + h * .18, x0 + w * .46, y0 + h * .32, 12); br(x0 + w + 10, y0 + h * .08, x0 + w * .64, y0 + h * .24, 9);
      x.restore();
    }
  }

  function room({ scene, hemi, sun, wall, wallUp, lans }) {
    const wallT = canvasTex(WW, WH, drawWall);
    wall.material = new THREE.MeshBasicMaterial({ map: wallT, alphaTest: .5, toneMapped: false });
    const upT = canvasTex(1024, 384, (x, w, h) => { const R = seed(5); x.fillStyle = '#f6e4c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#d2ac76'; for (let i = 0; i < 2200; i++) { x.globalAlpha = R() * .2; x.fillRect(R() * w, R() * h, 2, 2); } x.globalAlpha = 1; x.fillStyle = '#6e4026'; for (const px of [-5.75, 5.75]) x.fillRect((px + 8) * 64 - 8, 0, 17, h); shade(x, w, h); });
    wallUp.material = new THREE.MeshBasicMaterial({ map: upT, toneMapped: false });
    wall.renderOrder = wallUp.renderOrder = -4; // 牆先畫，窗外天色被牆擋住的部分就不用算
    const skyW = SX1 - SX0, skyH = SY1 - SY0;
    const sky = ['day', 'dusk', 'night'].map((ph, i) => {
      const t = canvasTex(Math.round(skyW * U), Math.round(skyH * U), (x, w, h) => drawSky(x, w, h, ph));
      const m = new THREE.Mesh(new THREE.PlaneGeometry(skyW, skyH), new THREE.MeshBasicMaterial({ toneMapped: false, map: t, transparent: i > 0, opacity: i ? 0 : 1, depthWrite: !i }));
      m.position.set((SX0 + SX1) / 2, (SY0 + SY1) / 2, -2.83 + i * .008); m.renderOrder = i - 3; m.raycast = () => {}; m.visible = !i; scene.add(m); return m;
    });
    const glows = lans.map(l => l.children.find(c => c.isSprite)).filter(Boolean).map(s => ({ s, w: s.scale.x, h: s.scale.y }));
    const ca = new THREE.Color(), cb = new THREE.Color();
    let last = -99, mix = { dusk: 0, night: 0 };
    function step(hr) {
      if (Math.abs(hr - last) < .02) return; last = hr; mix = skyMix(hr);
      const d = mix.dusk, n = mix.night;
      const num = i => { const a = LIGHT.day[i] + (LIGHT.dusk[i] - LIGHT.day[i]) * d; return a + (LIGHT.night[i] - a) * n; };
      sky[1].material.opacity = d; sky[1].visible = d > 0 && n < 1; sky[2].material.opacity = n; sky[2].visible = n > 0;
      for (const m of [wall.material, wallUp.material]) m.color.setHex(LIGHT.day[0]).lerp(ca.setHex(LIGHT.dusk[0]), d).lerp(cb.setHex(LIGHT.night[0]), n);
      hemi.intensity = (sun.castShadow ? .7 : .95) + num(1);
      glows.forEach(g => g.s.scale.set(g.w * num(2), g.h * num(2), 1));
    }
    step(16);
    return { step, mix: () => ({ dusk: mix.dusk, night: mix.night }) };
  }

  return { room };
}
