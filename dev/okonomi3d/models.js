// 大阪燒工坊：3D 模型（料、用具）。照「C 暖燈夜攤」：柔和寫實材質、微不規則、不加黑外框
import * as THREE from 'three';

let seed = 11; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const rr = (a, b) => a + (b - a) * rnd();
export const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0 }, o || {}));
export function mesh(g, m, cast = true, recv = true) { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = recv; return x; }
export function tex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
export function lumpy(geo, amp, ph) { const p = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); v.multiplyScalar(1 + amp * (Math.sin(n.x * 3.1 + ph) * Math.sin(n.y * 2.7 + ph * 2) + 0.5 * Math.sin(n.z * 5.3 + ph * 3))); p.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; }
// 頂點上色（可以用函式依位置決定顏色）
function paint(geo, col) { const p = geo.attributes.position, c = new Float32Array(p.count * 3), t = new THREE.Color(), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const cc = typeof col === 'function' ? col(v, i) : col; t.set(cc); c[i * 3] = t.r; c[i * 3 + 1] = t.g; c[i * 3 + 2] = t.b; } geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo; }
function clean(g) { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k); return g; }
// 把幾個（非索引）幾何接成一個：位置、法線、顏色
function merge(list) {
  const gs = list.map(clean), n = gs.reduce((a, g) => a + g.attributes.position.count, 0), out = new THREE.BufferGeometry();
  for (const k of ['position', 'normal', 'color']) { const arr = new Float32Array(n * 3); let o = 0; for (const g of gs) { const at = g.attributes[k]; if (at) arr.set(at.array, o); else arr.fill(1, o, o + g.attributes.position.count * 3); o += g.attributes.position.count * 3; } out.setAttribute(k, new THREE.BufferAttribute(arr, 3)); }
  return out;
}

// ---------- 拌進麵糊的料（每種一個幾何，給 InstancedMesh 用；顏色在頂點上，個別色差用 instanceColor） ----------
export function pieceGeo(k) {
  switch (k) {
    case 'cab': { const g = new THREE.BoxGeometry(0.12, 0.007, 0.018, 6, 1, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.012 * Math.sin(p.getX(i) * 30)); g.computeVertexNormals(); return paint(clean(g), '#e4efc0'); }
    case 'ten': return paint(clean(lumpy(new THREE.IcosahedronGeometry(0.02, 0), 0.25, 2).scale(1, 0.65, 1.1)), '#e8bf72');
    case 'gin': return paint(clean(new THREE.BoxGeometry(0.075, 0.006, 0.011)), '#d9324a');
    case 'oni': return paint(clean(new THREE.TorusGeometry(0.014, 0.0055, 4, 9).rotateX(Math.PI / 2)), v => Math.abs(v.x) > 0.012 ? '#3f8f2c' : '#6fb34a');
    case 'ebi': {
      const list = [];
      for (let s = 0; s < 7; s++) { const a = -0.3 + s * 0.6, r = 0.07; const g = lumpy(new THREE.SphereGeometry(0.034 - s * 0.003, 8, 5), 0.08, s).scale(1.15, 0.78, 1).translate(Math.cos(a) * r, 0, Math.sin(a) * r); list.push(paint(clean(g), v => (v.y > 0.008 ? (s % 2 ? '#f6b59a' : '#f08a62') : '#fbe3d6'))); }
      const a = -0.3 + 7 * 0.6; for (const d of [-1, 1]) list.push(paint(clean(new THREE.ConeGeometry(0.02, 0.065, 3, 1).rotateZ(Math.PI / 2).rotateY(d * 0.5).scale(1, 0.35, 1).translate(Math.cos(a) * 0.07 + 0.01, 0, Math.sin(a) * 0.07 + d * 0.012)), '#e0543a'));
      return merge(list);
    }
    case 'ika': return paint(clean(lumpy(new THREE.TorusGeometry(0.056, 0.018, 6, 16), 0.06, 1).rotateX(Math.PI / 2).scale(1, 0.75, 1)), v => v.y > 0.008 ? '#e3c8d2' : '#f6efe8');
    case 'tako': return paint(clean(lumpy(new THREE.DodecahedronGeometry(0.034, 1), 0.18, 3).scale(1.1, 0.8, 1)), v => v.y > 0.004 ? '#8e2f3a' : (v.y > -0.008 ? '#c56a6a' : '#f2e7de'));
    case 'corn': return paint(clean(lumpy(new THREE.SphereGeometry(0.019, 6, 5), 0.1, 4).scale(1, 0.8, 1.15)), '#f2c230');
    case 'chz': return paint(clean(lumpy(new THREE.CapsuleGeometry(0.011, 0.07, 2, 6), 0.14, 2).rotateZ(Math.PI / 2).scale(1, 0.55, 1.3)), '#f5d061');
    case 'mochi': return paint(clean(lumpy(new THREE.BoxGeometry(0.065, 0.045, 0.065, 3, 3, 3), 0.12, 2)), '#f6f1e6');
    case 'kim': { const g = new THREE.PlaneGeometry(0.1, 0.07, 6, 4); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.012 * Math.sin(p.getX(i) * 40 + p.getY(i) * 20)); g.rotateX(-Math.PI / 2); g.computeVertexNormals(); const back = g.clone().scale(1, -1, 1); back.index && back.index.array.reverse(); return paint(merge([g, back]), v => v.x < -0.025 ? '#ead9a8' : '#c8432b'); }
    case 'mnt': return paint(clean(lumpy(new THREE.CapsuleGeometry(0.02, 0.05, 3, 8), 0.1, 5).rotateZ(Math.PI / 2).scale(1, 0.7, 1)), (v, i) => (i % 7 === 0 ? '#f7b2b8' : '#e2576a'));
  }
}
export function pieceMat() { return std(0xffffff, { vertexColors: true, roughness: 0.42 }); }
// 撒料：柴魚片（彎曲的薄片）、紅薑絲
export function katGeo() { const g = new THREE.PlaneGeometry(0.09, 0.06, 7, 4); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.006 * Math.sin(x * 70) + 0.022 * (y / 0.03) ** 2 + 0.01 * (x / 0.045) ** 2); } g.rotateX(-Math.PI / 2); g.computeVertexNormals(); return paint(clean(g), (v, i) => ['#ecd0b4', '#dcb08e', '#f3dcc6', '#c9946e', '#e6bfa0'][i % 5]); }

// ---------- 用具 ----------
const LIFT = 0.008; // 放在檯面上的東西底部抬高一點，避免跟檯面重疊閃爍
const steel = () => std(0xd6d2cb, { metalness: 0.9, roughness: 0.25, envMapIntensity: 2 });
const woodTex = tex(256, 64, (x, w, h) => { x.fillStyle = '#7a4a26'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(40,20,8,${rr(.15, .4)})`; x.lineWidth = rr(1, 2.5); x.beginPath(); const y = rnd() * h; x.moveTo(0, y); x.lineTo(w, y + rr(-4, 4)); x.stroke(); } });
const woodM = () => std(0xffffff, { map: woodTex, roughness: 0.5 });

// 鏟子：刀口在原點、朝 +z；頸和把手往 -z、往上翹
export function spatula() {
  const g = new THREE.Group(), m = steel();
  const s = new THREE.Shape(); s.moveTo(-0.2, 0); s.lineTo(0.2, 0); s.lineTo(0.2, 0.26); s.quadraticCurveTo(0.2, 0.3, 0.16, 0.3); s.lineTo(0.05, 0.3); s.lineTo(0.035, 0.36); s.lineTo(-0.035, 0.36); s.lineTo(-0.05, 0.3); s.lineTo(-0.16, 0.3); s.quadraticCurveTo(-0.2, 0.3, -0.2, 0.26); s.closePath();
  const blade = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1 }), m); blade.rotation.x = -Math.PI / 2; g.add(blade);
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.01, -0.36), new THREE.Vector3(0, 0.05, -0.46), new THREE.Vector3(0, 0.13, -0.56)]), 12, 0.012, 6), m));
  const h = mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.42, 14), woodM()); h.position.set(0, 0.245, -0.76); h.rotation.x = -1.05; g.add(h);
  const ring = mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.03, 14), m); ring.position.set(0, 0.13, -0.56); ring.rotation.x = -1.05; g.add(ring);
  g.scale.setScalar(1.55); return g;
}
// 不鏽鋼鍋蓋
export function lid() {
  const g = new THREE.Group(), m = std(0xdcd8d0, { metalness: 0.92, roughness: 0.18, envMapIntensity: 2.2, side: THREE.DoubleSide });
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(1.3 * Math.sin(t * Math.PI / 2) + 0.0001, 0.42 * Math.cos(t * Math.PI / 2))); }
  g.add(mesh(new THREE.LatheGeometry(pts, 48), m));
  const rim = mesh(new THREE.TorusGeometry(1.3, 0.018, 8, 48), m); rim.rotation.x = Math.PI / 2; g.add(rim);
  const k = mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.08, 16), std(0x2a1a10, { roughness: 0.4 })); k.position.y = 0.46; g.add(k);
  const kt = mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.5, 1), std(0x2a1a10, { roughness: 0.35 })); kt.position.y = 0.5; g.add(kt);
  return g;
}
// 調理碗（不鏽鋼）
export function mixBowl() {
  const g = new THREE.Group(), m = std(0xcfcac2, { metalness: 0.88, roughness: 0.22, envMapIntensity: 2, side: THREE.DoubleSide });
  const pts = [new THREE.Vector2(0.001, 0)]; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(0.2 + 0.32 * Math.sin(t * Math.PI / 2), 0.36 * (1 - Math.cos(t * Math.PI / 2)))); } // 第一點在中心＝碗底封起來
  g.add(mesh(new THREE.LatheGeometry(pts, 48).translate(0, LIFT, 0), m)); // 抬高一點點，碗底才不會跟檯面搶著畫（看起來像破洞）
  const rim = mesh(new THREE.TorusGeometry(0.52, 0.014, 8, 48), m); rim.rotation.x = Math.PI / 2; rim.position.y = 0.36 + LIFT; g.add(rim);
  return g;
}
// 料碗（陶瓷，四種釉色）
const GLAZE = [['#2d4766', '#e9e2d4', '#f2ede2'], ['#e6dcc6', '#efe8da', '#8a5a34'], ['#6e3f24', '#e7dccb', '#3a2214'], ['#e6dcc6', '#efe8da', '#2d4766']];
export function smallBowl(gi, r = 0.24) {
  const G = GLAZE[gi % 4], g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(new THREE.Vector2(r * (0.56 + 0.44 * Math.sin(t * Math.PI / 2)), r * 0.66 * t)); }
  const inn = pts.slice().reverse().map(v => new THREE.Vector2(v.x - 0.014, Math.max(r * 0.1, v.y))); inn.push(new THREE.Vector2(0.001, r * 0.1)); pts.unshift(new THREE.Vector2(0.001, 0)); // 內外都封底
  g.add(mesh(new THREE.LatheGeometry(pts, 24).translate(0, LIFT, 0), std(G[0], { roughness: 0.25 })), mesh(new THREE.LatheGeometry(inn, 24).translate(0, LIFT, 0), std(G[1], { roughness: 0.3, side: THREE.DoubleSide })));
  const rim = mesh(new THREE.TorusGeometry(r, 0.009, 4, 24), std(G[2], { roughness: 0.3 })); rim.rotation.x = Math.PI / 2; rim.position.y = r * 0.66 + LIFT; g.add(rim);
  return g;
}
// 陶壺（高湯）
export function pitcher() {
  const g = new THREE.Group(), m = std(0x5a7a8a, { roughness: 0.28 });
  const pts = [[0.001, 0], [0.16, 0], [0.19, 0.05], [0.2, 0.18], [0.17, 0.3], [0.13, 0.36], [0.135, 0.4], [0.12, 0.4], [0.11, 0.36]].map(p => new THREE.Vector2(p[0], p[1]));
  g.add(mesh(new THREE.LatheGeometry(pts, 32).translate(0, LIFT, 0), m));
  const sp = mesh(new THREE.ConeGeometry(0.045, 0.14, 12, 1, true).rotateZ(-Math.PI / 2 - 0.5), m); sp.position.set(0.16, 0.37, 0); g.add(sp);
  const h = mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 16, Math.PI * 1.2), m); h.position.set(-0.2, 0.2, 0); h.rotation.z = Math.PI / 2 + 0.6; g.add(h);
  const liq = mesh(new THREE.CircleGeometry(0.12, 24).rotateX(-Math.PI / 2), std(0xc9a05a, { roughness: 0.08, transparent: true, opacity: 0.9 }), false); liq.position.y = 0.35; g.add(liq);
  g.userData.spout = new THREE.Vector3(0.23, 0.39, 0);
  return g;
}
// 木盒麵粉＋量匙
export function flourBox() {
  const g = new THREE.Group(), w = woodM();
  const W = 0.62, D = 0.46, H = 0.22, t = 0.03;
  for (const [x, z, sx, sz] of [[0, D / 2, W, t], [0, -D / 2, W, t], [W / 2, 0, t, D], [-W / 2, 0, t, D]]) { const b = mesh(new THREE.BoxGeometry(sx, H, sz), w); b.position.set(x, H / 2, z); g.add(b); }
  const fg = new THREE.PlaneGeometry(W - 0.05, D - 0.05, 20, 14); const p = fg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.025 * Math.sin(p.getX(i) * 13) * Math.cos(p.getY(i) * 11) + 0.03 * (1 - (p.getX(i) / 0.3) ** 2)); fg.rotateX(-Math.PI / 2); fg.computeVertexNormals();
  const fl = mesh(fg, std(0xf6f1e8, { roughness: 0.95 })); fl.position.y = H - 0.05; g.add(fl);
  const sc = scoop(); sc.position.set(0.05, H - 0.01, 0.02); sc.rotation.set(0.1, 0.4, 0); g.add(sc); g.userData.scoop = sc;
  return g;
}
export function scoop() {
  const g = new THREE.Group(), m = steel();
  const cup = mesh(new THREE.SphereGeometry(0.075, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(0xd6d2cb, { metalness: 0.9, roughness: 0.25, envMapIntensity: 2, side: THREE.DoubleSide })); cup.position.y = 0.07; g.add(cup);
  const fill = mesh(new THREE.CircleGeometry(0.07, 18).rotateX(-Math.PI / 2), std(0xf6f1e8, { roughness: 0.95 }), false); fill.position.y = 0.065; g.add(fill); g.userData.fill = fill;
  const h = mesh(new THREE.BoxGeometry(0.03, 0.012, 0.3), m); h.position.set(0, 0.075, -0.2); g.add(h);
  return g;
}
export function egg() { return mesh(new THREE.SphereGeometry(0.06, 16, 12).scale(1, 1.3, 1), std(0xf0dcc0, { roughness: 0.6 })); }
export function eggBasket() {
  const g = new THREE.Group();
  const bt = tex(128, 64, (x, w, h) => { x.fillStyle = '#a8763e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a4220'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 8, 0); x.lineTo(i * 8 + 8, h); x.stroke(); x.beginPath(); x.moveTo(i * 8 + 8, 0); x.lineTo(i * 8, h); x.stroke(); } }, [4, 1]);
  const pts = [new THREE.Vector2(0.001, 0)]; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(0.16 + 0.1 * t, 0.12 * t)); }
  g.add(mesh(new THREE.LatheGeometry(pts, 24).translate(0, LIFT, 0), std(0xffffff, { map: bt, side: THREE.DoubleSide, roughness: 0.8 })));
  return g;
}
// 長筷
export function chopsticks() {
  const g = new THREE.Group();
  for (const d of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.006, 0.013, 0.9, 8), woodM()); c.position.set(d * 0.02, 0.45, 0); c.rotation.z = d * 0.03; g.add(c); }
  return g;
}
// 刷子（刷醬）
export function brush() {
  const g = new THREE.Group();
  const h = mesh(new THREE.BoxGeometry(0.05, 0.02, 0.4), woodM()); h.position.set(0, 0.2, -0.22); h.rotation.x = 0.6; g.add(h); // 柄的下端要接在刷頭上
  const b = mesh(new THREE.BoxGeometry(0.16, 0.08, 0.04), std(0x6a4a2a, { roughness: 0.9 })); b.position.set(0, 0.04, 0); g.add(b);
  const ferrule = mesh(new THREE.BoxGeometry(0.17, 0.04, 0.05), std(0xb08a3a, { metalness: 0.8, roughness: 0.3 })); ferrule.position.set(0, 0.09, -0.02); g.add(ferrule);
  return g;
}
// 醬料瓶：御好燒醬（深色瓶）、美乃滋（擠壓瓶）、辣美乃滋
export function bottle(kind) {
  const g = new THREE.Group();
  if (kind === 'sauce') {
    const pts = [[0.001, 0], [0.11, 0], [0.12, 0.02], [0.12, 0.3], [0.08, 0.38], [0.04, 0.42], [0.04, 0.48], [0.001, 0.48]].map(p => new THREE.Vector2(p[0], p[1]));
    g.add(mesh(new THREE.LatheGeometry(pts, 24), std(0x2a120a, { roughness: 0.15 })));
    const lab = mesh(new THREE.CylinderGeometry(0.123, 0.123, 0.16, 24, 1, true), std(0xffffff, { map: labelTex('#f3e3c8', '#b3261e', 'ソース'), roughness: 0.6 })); lab.position.y = 0.16; g.add(lab);
    const cap = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 16), std(0xb3261e, { roughness: 0.4 })); cap.position.y = 0.5; g.add(cap);
  } else {
    const col = kind === 'hot' ? 0xf08a3a : 0xf7f0dc;
    const pts = [[0.001, 0], [0.09, 0], [0.1, 0.03], [0.1, 0.32], [0.06, 0.4], [0.03, 0.43], [0.001, 0.43]].map(p => new THREE.Vector2(p[0], p[1]));
    g.add(mesh(new THREE.LatheGeometry(pts, 24), std(col, { roughness: 0.3, transparent: true, opacity: 0.96 })));
    const lab = mesh(new THREE.CylinderGeometry(0.103, 0.103, 0.13, 24, 1, true), std(0xffffff, { map: labelTex(kind === 'hot' ? '#c0281c' : '#e0322a', '#fff6e0', kind === 'hot' ? '辛マヨ' : 'マヨ'), roughness: 0.5 })); lab.position.y = 0.17; g.add(lab);
    const cap = mesh(new THREE.ConeGeometry(0.035, 0.12, 12), std(kind === 'hot' ? 0x7a1a10 : 0xe0322a, { roughness: 0.4 })); cap.position.y = 0.48; g.add(cap);
  }
  return g;
}
function labelTex(bg, fg, txt) { return tex(256, 96, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = 'bold 44px "Noto Sans CJK JP","Noto Sans JP",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 4, h / 2); x.fillText(txt, w * 3 / 4, h / 2); }); }
// 海苔粉罐、柴魚袋、紅薑小碟
export function shaker() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.26, 20).translate(0, 0.13, 0), std(0xffffff, { map: labelTex('#2f6a2a', '#f3e3c8', '青のり'), roughness: 0.5 })));
  const top = mesh(new THREE.CylinderGeometry(0.083, 0.083, 0.04, 20), std(0xd0ccc4, { metalness: 0.8, roughness: 0.3 })); top.position.y = 0.28; g.add(top);
  return g;
}
export function katBag() {
  const g = new THREE.Group();
  const bg = new THREE.BoxGeometry(0.3, 0.34, 0.1, 4, 4, 2); const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) * (1 - 0.5 * Math.max(0, y / 0.17))); } bg.computeVertexNormals(); bg.translate(0, 0.17, 0);
  g.add(mesh(bg, std(0xffffff, { map: labelTex('#f0e2c4', '#8a3a1e', 'かつお'), roughness: 0.4 })));
  return g;
}
// 盛盤（深藍陶盤）
export function plate() {
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.001 + 1.35 * t, t < 0.75 ? 0.02 : 0.02 + 0.09 * ((t - 0.75) / 0.25) ** 2)); }
  const pt = tex(512, 512, (x, w, h) => { x.fillStyle = '#efe6d4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2d4766'; x.lineWidth = 10; x.beginPath(); x.arc(w / 2, h / 2, w * 0.47, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(w / 2, h / 2, w * 0.43, 0, 7); x.stroke(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; x.fillStyle = '#2d4766'; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.45, h / 2 + Math.sin(a) * h * 0.45, 5, 0, 7); x.fill(); } });
  const lg = new THREE.LatheGeometry(pts, 48), uv = lg.attributes.uv, pp = lg.attributes.position; for (let i = 0; i < pp.count; i++) { uv.setXY(i, 0.5 + pp.getX(i) / 2.8, 0.5 + pp.getZ(i) / 2.8); }
  const g = new THREE.Group(); g.add(mesh(lg, std(0xffffff, { map: pt, roughness: 0.25, side: THREE.DoubleSide }))); // 側面輪廓由內往外畫，面朝下，要雙面才看得到
  const rim = mesh(new THREE.TorusGeometry(1.35, 0.02, 8, 48), std(0x2d4766, { roughness: 0.3 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.11; g.add(rim);
  return g;
}
// 豬五花片貼圖
export const porkMap = tex(512, 128, (x, w, h) => {
  const bands = [['#f2e1d2', 12], ['#cf6765', 24], ['#ecd6c4', 8], ['#bb4f50', 28], ['#efdccb', 10], ['#d0706e', 22], ['#f2e1d2', 24]];
  let y = 0; for (const [c, t] of bands) { x.fillStyle = c; x.fillRect(0, y, w, t); y += t; }
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,255,${rr(.05, .18)})`; x.fillRect(rnd() * w, rnd() * h, rr(6, 30), rr(1, 3)); }
});
export { woodM, steel };
