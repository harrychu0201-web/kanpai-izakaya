/* 和果子屋 3D — 食材、用具、成品的精緻模型（2026/12/05 使用者要求：全部食材和用具都要做到最精緻，不要用最簡單的形狀）
   風格照 C 暖燈夜攤：柔和寫實材質、微不規則手作感、亮面醬汁、不加黑外框。
   全部用程式生成（貼圖畫在 canvas 上），不下載任何檔案。 */
import * as THREE from 'three';

const V2 = THREE.Vector2, V3 = THREE.Vector3;
const TAU = Math.PI * 2;

export function createModels(ctx) {
  const { mesh, canvasTex } = ctx;

  // ================= 小工具 =================
  let seedN = 1;
  const rand = s => { let r = (s | 0) || 1; return () => (r = (r * 16807) % 2147483647) / 2147483647; };
  const R = rand(9127);
  // 平滑的數值雜訊（畫貼圖、捏形狀用）
  const P = new Uint8Array(512); { const a = [...Array(256).keys()]; const r = rand(77); for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
  const fade = t => t * t * (3 - 2 * t);
  function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const h = (i, j) => P[(P[(xi + i) & 255] + yi + j) & 255] / 255; const u = fade(xf), v = fade(yf); return (h(0, 0) * (1 - u) + h(1, 0) * u) * (1 - v) + (h(0, 1) * (1 - u) + h(1, 1) * u) * v; }
  const fbm = (x, y) => vn(x, y) * 0.55 + vn(x * 2.1, y * 2.1) * 0.28 + vn(x * 4.3, y * 4.3) * 0.17;
  const n3 = (x, y, z) => fbm(x + z * 1.7, y - z * 1.3);

  const TX = {};
  function tex(key, w, h, draw, rep) {
    if (TX[key]) return TX[key];
    const t = canvasTex(w, h, draw); if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return (TX[key] = t);
  }
  const MT = {};
  const mat = (key, make) => MT[key] || (MT[key] = make());
  const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.55, metalness: 0 }, o));
  const phys = (o) => new THREE.MeshPhysicalMaterial(Object.assign({ roughness: 0.5, metalness: 0 }, o));
  const at = (o, x, y, z) => { o.position.set(x || 0, y || 0, z || 0); return o; };
  const rot = (o, x, y, z) => { o.rotation.set(x || 0, y || 0, z || 0); return o; };
  const add = (g, o, x, y, z) => { at(o, x, y, z); g.add(o); return o; };
  const ghost = (g, geo) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); g.add(m); return m; }; // 好點的隱形碰撞體
  const rgb = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
  const css = (h, a) => { const c = new THREE.Color(h); return `rgba(${c.r * 255 | 0},${c.g * 255 | 0},${c.b * 255 | 0},${a == null ? 1 : a})`; };

  // 合併多個幾何（同一個材質的小零件一次畫，手機比較省）
  function merge(geos) {
    let n = 0; const arr = geos.map(g => { const x = g.index ? g.toNonIndexed() : g; n += x.attributes.position.count; return x; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = arr.some(g => g.attributes.color) ? new Float32Array(n * 3) : null; let o = 0;
    arr.forEach(g => { const c = g.attributes.position.count; pos.set(g.attributes.position.array, o * 3); if (!g.attributes.normal) g.computeVertexNormals(); nor.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2); if (col) { if (g.attributes.color) col.set(g.attributes.color.array, o * 3); else col.fill(1, o * 3, (o + c) * 3); } o += c; });
    const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(pos, 3)); r.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); r.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); if (col) r.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return r;
  }
  const xf = (geo, { p, r, s } = {}) => { const m = new THREE.Matrix4().compose(p ? new V3(...p) : new V3(), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r || [0, 0, 0]))), s ? new V3(...[].concat(s, s, s).slice(0, 3)) : new V3(1, 1, 1)); geo.applyMatrix4(m); return geo; };
  const tint = (geo, h) => { const c = rgb(h), n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo; };

  // 圓角方塊（UV 每面 0~1，貼圖不會歪）
  function rbox(w, h, d, r, seg) {
    seg = seg || 5; const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, v = new V3();
    const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const c = new V3(Math.max(-ix, Math.min(ix, v.x)), Math.max(-iy, Math.min(iy, v.y)), Math.max(-iz, Math.min(iz, v.z))); const d0 = v.clone().sub(c); if (d0.lengthSq() > 1e-9) v.copy(c.add(d0.normalize().multiplyScalar(r))); p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g;
  }
  // 車床旋轉體：pts=[[半徑,高度],…]，cols 每個點的顏色（給陶器的釉色、焦色漸層用）
  function lathe(pts, seg, cols) {
    const g = new THREE.LatheGeometry(pts.map(p => new V2(Math.max(0, p[0]), p[1])), seg || 40);
    if (cols) { const n = pts.length, s = (seg || 40) + 1, a = new Float32Array(n * s * 3); for (let i = 0; i < s; i++) for (let j = 0; j < n; j++) a.set(rgb(cols[j]), (i * n + j) * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    g.computeVertexNormals(); return g;
  }
  // 讓形狀微微不規則（手作感）
  function wobble(geo, amp, sc, ph) { const p = geo.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + amp * (n3(v.x * sc + ph, v.y * sc, v.z * sc) - 0.5) * 2; p.setXYZ(i, v.x * k, v.y * (1 + (k - 1) * 0.6), v.z * k); } geo.computeVertexNormals(); return geo; }
  // 依寬度函數把平面捏成葉子、魚之類的外形
  function shapePlane(L, W, nx, ny, wfn) { const g = new THREE.PlaneGeometry(L, W, nx, ny), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = x / L + 0.5; p.setY(i, p.getY(i) / (W / 2) * wfn(t)); } return g; }

  // ================= 貼圖 =================
  const speckTex = () => tex('speck', 256, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); const d = x.getImageData(0, 0, w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j * w + i) * 4, v = 236 + (fbm(i / 22, j / 22) - 0.5) * 34; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; } x.putImageData(d, 0, 0); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(60,40,30,${0.25 + R() * 0.5})`; x.beginPath(); x.arc(R() * w, R() * h, 0.4 + R() * 1.3, 0, TAU); x.fill(); } }, [3, 2]);
  const woodTex = (a, b, k) => tex('wood' + a + b + (k || ''), 512, 256, (x, w, h) => {
    x.fillStyle = a; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const y0 = R() * h, amp = 2 + R() * 6, f = 0.5 + R() * 2; x.strokeStyle = b; x.globalAlpha = 0.08 + R() * 0.22; x.lineWidth = 0.6 + R() * 2.4; x.beginPath(); for (let s = 0; s <= w; s += 8) { const y = y0 + Math.sin(s / w * TAU * f + i) * amp + (fbm(s / 60, i) - 0.5) * 10; s ? x.lineTo(s, y) : x.moveTo(s, y); } x.stroke(); }
    x.globalAlpha = 1;
    if (k === 'knot') for (let i = 0; i < 2; i++) { const cx = R() * w, cy = R() * h; for (let r = 18; r > 2; r -= 3) { x.strokeStyle = b; x.globalAlpha = 0.25; x.beginPath(); x.ellipse(cx, cy, r * 1.8, r * 0.7, 0, 0, TAU); x.stroke(); } x.globalAlpha = 1; }
  });
  const bambooTex = () => tex('bamboo', 256, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#b9a26a'); g.addColorStop(0.5, '#d9c68e'); g.addColorStop(1, '#b49c62'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) { x.strokeStyle = R() < 0.5 ? 'rgba(120,96,48,.25)' : 'rgba(255,245,210,.25)'; x.lineWidth = 0.5 + R(); const xx = R() * w; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + (R() - 0.5) * 6, h); x.stroke(); }
    for (const y of [h * 0.22, h * 0.72]) { x.fillStyle = 'rgba(110,84,40,.55)'; x.fillRect(0, y, w, 5); x.fillStyle = 'rgba(255,240,200,.5)'; x.fillRect(0, y + 5, w, 3); }
  });
  const weaveTex = (c1, c2) => tex('weave' + c1, 512, 512, (x, w, h) => {
    x.fillStyle = c2; x.fillRect(0, 0, w, h); const n = 16, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const hor = (i + j) % 2 === 0; const gx = x.createLinearGradient(i * s, j * s, hor ? i * s : (i + 1) * s, hor ? (j + 1) * s : j * s);
      gx.addColorStop(0, c2); gx.addColorStop(0.25, c1); gx.addColorStop(0.75, c1); gx.addColorStop(1, c2); x.fillStyle = gx; x.fillRect(i * s + 1, j * s + 1, s - 2, s - 2);
      x.strokeStyle = 'rgba(90,60,30,.25)'; x.lineWidth = 0.6; for (let k = 1; k < 4; k++) { x.beginPath(); if (hor) { x.moveTo(i * s, j * s + k * s / 4); x.lineTo((i + 1) * s, j * s + k * s / 4); } else { x.moveTo(i * s + k * s / 4, j * s); x.lineTo(i * s + k * s / 4, (j + 1) * s); } x.stroke(); }
    }
  });
  const powderTex = (c) => tex('pow' + c, 256, 256, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const v = R(); x.fillStyle = v < 0.5 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.14)'; x.fillRect(R() * w, R() * h, 1 + R() * 1.5, 1 + R() * 1.5); } }, [2, 2]);
  const grainTex = () => tex('grain', 256, 256, (x, w, h) => { x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 90 + R() * 80 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.arc(R() * w, R() * h, 0.6 + R(), 0, TAU); x.fill(); } }, [2, 2]);
  const dustTex = () => tex('dust', 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { const yy = R() * h, k = Math.max(0, 1 - yy / h * 1.3); if (R() > k) continue; x.fillStyle = `rgba(255,255,255,${0.35 + R() * 0.6})`; x.fillRect(R() * w, yy, 1 + R() * 1.6, 1 + R() * 1.6); } });
  const beanBump = () => tex('beanb', 256, 256, (x, w, h) => { x.fillStyle = '#666'; x.fillRect(0, 0, w, h); for (let i = 0; i < 170; i++) { const cx = R() * w, cy = R() * h, rr = 5 + R() * 6; const g = x.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, rr); g.addColorStop(0, '#eee'); g.addColorStop(0.7, '#999'); g.addColorStop(1, 'rgba(80,80,80,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rr * 1.3, rr, R() * 3, 0, TAU); x.fill(); } }, [2, 2]);
  const ironBump = () => tex('iron', 256, 256, (x, w, h) => { x.fillStyle = '#777'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 90 + R() * 90 | 0; x.fillStyle = `rgba(${v},${v},${v},.5)`; x.fillRect(R() * w, R() * h, 1.5, 1.5); } }, [3, 3]);
  const arareBump = () => tex('arare', 512, 256, (x, w, h) => { x.fillStyle = '#333'; x.fillRect(0, 0, w, h); for (let j = 0; j < 12; j++) for (let i = 0; i < 40; i++) { const cx = (i + (j % 2) * 0.5) * w / 40, cy = 20 + j * (h - 40) / 11, g = x.createRadialGradient(cx - 1, cy - 1, 0, cx, cy, 6); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(51,51,51,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 6, 0, TAU); x.fill(); } });
  const hammerBump = () => tex('hammer2', 256, 256, (x, w, h) => { x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const cx = R() * w, cy = R() * h, r = 6 + R() * 8, g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, '#555'); g.addColorStop(0.8, '#999'); g.addColorStop(1, 'rgba(136,136,136,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); } }, [2, 2]);
  const feltTex = () => tex('felt', 256, 256, (x, w, h) => { x.fillStyle = '#b3302c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { x.fillStyle = R() < 0.5 ? 'rgba(255,120,110,.12)' : 'rgba(60,0,0,.16)'; x.fillRect(R() * w, R() * h, 1 + R() * 2, 1); } }, [3, 3]);
  const crumbTex = () => tex('crumb', 256, 256, (x, w, h) => { x.fillStyle = '#f2c65a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { const r = 0.6 + R() * 2.4; x.fillStyle = R() < 0.7 ? 'rgba(170,110,20,.35)' : 'rgba(255,240,170,.5)'; x.beginPath(); x.ellipse(R() * w, R() * h, r * 1.3, r, R() * 3, 0, TAU); x.fill(); } }, [1, 1]);
  const scoopBump = () => tex('scoop', 256, 256, (x, w, h) => { x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(${R() < 0.5 ? 220 : 60},${R() < 0.5 ? 220 : 60},${R() < 0.5 ? 220 : 60},.35)`; x.lineWidth = 3 + R() * 6; x.beginPath(); const y = R() * h; x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + (R() - 0.5) * 60, w * 0.7, y + (R() - 0.5) * 60, w, y + (R() - 0.5) * 30); x.stroke(); } for (let i = 0; i < 400; i++) { x.fillStyle = 'rgba(40,40,40,.25)'; x.beginPath(); x.arc(R() * w, R() * h, 1 + R() * 2, 0, TAU); x.fill(); } });
  const bubbleBump = () => tex('bub', 256, 256, (x, w, h) => { x.fillStyle = '#999'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const cx = R() * w, cy = R() * h, r = 1 + R() * 3.5; x.fillStyle = '#444'; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); x.strokeStyle = '#ddd'; x.lineWidth = 1; x.stroke(); } }, [2, 2]);

  // ================= 材質 =================
  const M = {
    ceramic: () => mat('ceramic', () => std({ vertexColors: true, map: speckTex(), roughness: 0.22, envMapIntensity: 1.2 })),
    clay: () => mat('clay', () => std({ vertexColors: true, map: speckTex(), roughness: 0.85 })),
    wood: (a, b, k) => mat('w' + a + b + (k || ''), () => std({ map: woodTex(a, b, k), roughness: 0.58 })),
    bamboo: () => mat('bamboo', () => std({ map: bambooTex(), roughness: 0.45 })),
    weave: (c1, c2) => mat('weave' + c1, () => std({ map: weaveTex(c1, c2), bumpMap: weaveTex(c1, c2), bumpScale: 2.2, roughness: 0.75, side: THREE.DoubleSide })),
    iron: () => mat('iron', () => std({ color: 0x2b2725, metalness: 0.6, roughness: 0.55, bumpMap: ironBump(), bumpScale: 0.8 })),
    arare: () => mat('arare', () => std({ color: 0x2a2624, metalness: 0.55, roughness: 0.5, bumpMap: arareBump(), bumpScale: 3 })),
    copper: () => mat('copper', () => std({ color: 0xe0915e, metalness: 0.75, roughness: 0.26, bumpMap: hammerBump(), bumpScale: 2.5 })),
    steel: () => mat('steel', () => std({ color: 0xe2e6ea, metalness: 0.7, roughness: 0.3 })),
    brass: () => mat('brass', () => std({ color: 0xd3a54a, metalness: 0.9, roughness: 0.3 })),
    glass: () => mat('glass', () => phys({ color: 0xeaf7fb, transparent: true, opacity: 0.26, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide })),
    syrup: (c, o) => mat('syr' + c + (o || ''), () => std({ color: c, roughness: 0.07, envMapIntensity: 1.5, transparent: !!o, opacity: o || 1 })),
    anko: () => mat('anko', () => std({ color: 0x4f1d19, roughness: 0.3, bumpMap: beanBump(), bumpScale: 3, envMapIntensity: 1.2 })),
    koshian: () => mat('koshian', () => std({ color: 0x46191a, roughness: 0.26, envMapIntensity: 1.2 })),
    bean: () => mat('bean', () => std({ color: 0x6a1f1e, roughness: 0.18, envMapIntensity: 1.3 })),
    powder: (c) => mat('pd' + c, () => std({ map: powderTex(c), bumpMap: powderTex(c), bumpScale: 1.5, roughness: 1 })),
    mochi: (c) => mat('mo' + c, () => phys({ color: c, roughness: 0.52, bumpMap: grainTex(), bumpScale: 0.7, sheen: 0.5, sheenColor: new THREE.Color(0xfff0e0), sheenRoughness: 0.55 })),
    lacquer: (c) => mat('lq' + c, () => std({ color: c, roughness: 0.14, envMapIntensity: 1.3 })),
    felt: () => mat('felt', () => std({ map: feltTex(), bumpMap: feltTex(), bumpScale: 1.5, roughness: 1 })),
    paper: () => mat('paper', () => std({ color: 0xfbf6ea, roughness: 0.95, side: THREE.DoubleSide })),
    
  };
  const mk = (geo, m, sh) => { const x = mesh(geo, m, sh); if (sh !== false) { geo.computeBoundingSphere(); if (geo.boundingSphere && geo.boundingSphere.radius < 0.12) x.castShadow = false; } return x; };

  // ================= 陶器 =================
  // r=口徑，d=深度比例；rim 是口緣色（鐵釉口紅），body 釉色，foot 露胎
  function bowlGeo(r, o) {
    o = o || {}; const d = (o.d || 0.7) * r, rim = o.rim || 0x5a3a2a, body = o.body || 0xe8dcc6, inner = o.inner || body, foot = 0xc9a77e;
    const pts = [[0, -d], [0.3 * r, -d], [0.34 * r, -d + 0.012], [0.33 * r, -d + 0.05 * r], [0.42 * r, -d + 0.08 * r], [0.62 * r, -d + 0.2 * r], [0.82 * r, -d + 0.42 * r], [0.95 * r, -d + 0.7 * r], [1.0 * r, -0.03 * r], [1.015 * r, 0], [0.985 * r, 0.012 * r], [0.95 * r, -0.01 * r], [0.92 * r, -0.15 * r], [0.8 * r, -0.4 * r], [0.58 * r, -d + 0.2 * r], [0.3 * r, -d + 0.1 * r], [0, -d + 0.09 * r]];
    const cols = [foot, foot, foot, foot, body, body, body, body, rim, rim, rim, rim, inner, inner, inner, inner, inner];
    return lathe(pts, 36, cols);
  }
  function bowl(color, r, o) {
    const c = new THREE.Color(color), hsl = {}; c.getHSL(hsl);
    const dark = hsl.l < 0.3; o = Object.assign({ body: color, rim: dark ? 0xb8915c : new THREE.Color(color).multiplyScalar(0.55).getHex(), inner: dark ? new THREE.Color(color).multiplyScalar(1.25).getHex() : new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.25).getHex() }, o || {});
    const g = new THREE.Group(); g.add(mk(bowlGeo(r || 0.34, o), M.ceramic())); return g;
  }
  // 盤子（白瓷藍邊）
  function plate(r, o) {
    o = o || {}; const rim = o.rim || 0x3d5f8f, body = o.body || 0xf6f1e6, h = o.h || 0.045;
    const pts = [[0, 0], [0.55 * r, 0], [0.6 * r, 0.012], [0.62 * r, 0.006], [0.9 * r, h * 0.55], [r, h], [0.99 * r, h + 0.01], [0.96 * r, h + 0.004], [0.88 * r, h * 0.7], [0.62 * r, h * 0.42], [0, h * 0.4]];
    return mk(lathe(pts, 36, [body, body, 0xd8c8a8, body, body, rim, rim, rim, body, body, body]), M.ceramic());
  }
  // 漆盤（長方形，黑漆外、朱紅內）
  function lacquerTray(w, d) {
    const g = new THREE.Group();
    add(g, mk(rbox(w, 0.04, d, 0.018), M.lacquer(0x1a1210)), 0, 0.02, 0);
    add(g, mk(rbox(w - 0.06, 0.012, d - 0.06, 0.005), M.lacquer(0x8a1c16)), 0, 0.037, 0);
    return g;
  }

  // ================= 主廚房用具 =================
  // 竹籤筒：一節竹筒＋一把竹籤
  function bambooCup(n, h) {
    const g = new THREE.Group(); h = h || 0.42;
    const cup = lathe([[0, 0], [0.19, 0], [0.2, 0.02], [0.2, h - 0.03], [0.208, h - 0.02], [0.208, h], [0.17, h], [0.17, 0.04], [0, 0.04]], 32);
    add(g, mk(cup, M.bamboo()));
    add(g, mk(new THREE.TorusGeometry(0.203, 0.012, 8, 32), M.bamboo()), 0, h * 0.3).rotation.x = Math.PI / 2;
    const sk = [];
    for (let i = 0; i < (n || 16); i++) { const a = i * 2.4, rr = 0.03 + (i % 5) * 0.025, L = 0.62 + R() * 0.12, tilt = 0.05 + rr * 0.6; const s = new THREE.CylinderGeometry(0.007, 0.01, L, 6); s.translate(0, L / 2, 0); const tip = new THREE.ConeGeometry(0.007, 0.03, 6); tip.translate(0, L + 0.015, 0); sk.push(xf(merge([s, tip]), { p: [Math.cos(a) * rr, 0.04, Math.sin(a) * rr], r: [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt] })); }
    add(g, mk(merge(sk), mat('stick', () => std({ color: 0xe9d4a2, roughness: 0.6 }))));
    ghost(g, new THREE.CylinderGeometry(0.3, 0.3, 0.8, 8)).position.y = 0.4;
    return g;
  }
  // 餅皮：撒了太白粉的薄求肥皮
  function wrapperGeo(r) { const g = new THREE.CircleGeometry(r, 40, 0, TAU); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x, y) / r, a = Math.atan2(y, x); const k = 1 + 0.05 * Math.sin(a * 5 + 1) + 0.03 * Math.sin(a * 9); p.setXYZ(i, x * k, y * k, -d * d * 0.02 + 0.004 * Math.sin(a * 7) * d); } g.rotateX(-Math.PI / 2); g.computeVertexNormals(); return g; }
  const wrapMat = () => mat('wrap', () => std({ color: 0xfdfaf2, roughness: 0.6, map: powderTex('#fbf7ef'), side: THREE.DoubleSide }));
  function wrapper(r) { const g = new THREE.Group(); const top = mk(wrapperGeo(r || 0.4), wrapMat()); add(g, top, 0, 0.012); const edge = mk(new THREE.TorusGeometry((r || 0.4) * 0.99, 0.012, 6, 40), wrapMat()); edge.rotation.x = Math.PI / 2; add(g, edge, 0, 0.006); return g; }
  function wrapperStack() {
    const g = new THREE.Group();
    add(g, lacquerTray(0.72, 0.72), 0, 0, 0);
    for (let i = 0; i < 5; i++) { const w = wrapper(0.28); w.rotation.y = i * 1.3; add(g, w, (i % 2) * 0.01, 0.045 + i * 0.022, (i % 3) * 0.008); }
    const dust = mk(new THREE.CircleGeometry(0.33, 24), mat('dustm', () => std({ map: dustTex(), transparent: true, depthWrite: false, roughness: 1 }))); dust.rotation.x = -Math.PI / 2; add(g, dust, 0, 0.16, 0);
    return g;
  }
  // 顆粒紅豆餡的小山（豆子半埋在餡裡）
  function ankoMound(r, h, nBeans, mat0) {
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(r, 40, 20, 0, TAU, 0, Math.PI / 2); wobble(geo, 0.08, 4, seedN++); geo.scale(1, h / r, 1);
    add(g, mk(geo, mat0 || M.anko()));
    if (nBeans) { const bs = []; for (let i = 0; i < nBeans; i++) { const a = R() * TAU, t = Math.sqrt(R()) * 0.92, phi = t * Math.PI / 2; const x = Math.sin(phi) * Math.cos(a) * r, z = Math.sin(phi) * Math.sin(a) * r, y = Math.cos(phi) * h; const b = new THREE.SphereGeometry(0.022 * (r / 0.25) ** 0.4, 10, 8); xf(b, { s: [1.3, 0.82, 0.9], r: [R() * 3, R() * 3, R() * 3], p: [x * 0.98, y * 0.96, z * 0.98] }); bs.push(b); } add(g, mk(merge(bs), M.bean())); }
    return g;
  }
  function ankoLump(r) { const g = new THREE.Group(); const geo = new THREE.SphereGeometry(r, 32, 22); wobble(geo, 0.1, 5, seedN++); geo.scale(1, 0.82, 1); add(g, mk(geo, M.anko())); const bs = []; for (let i = 0; i < 18; i++) { const v = new V3(R() - 0.5, R() * 0.8 - 0.2, R() - 0.5).normalize().multiplyScalar(r * 0.97); bs.push(xf(new THREE.SphereGeometry(0.024, 10, 8), { s: [1.3, 0.8, 0.9], r: [R() * 3, R() * 3, 0], p: [v.x, v.y * 0.82, v.z] })); } add(g, mk(merge(bs), M.bean())); return g; }
  // 木刮刀（插在餡裡）
  function spatula(L) { const g = new THREE.Group(); const b = rbox(0.09, 0.012, L || 0.5, 0.005); const m = mk(b, M.wood('#d8b98a', '#a07a48')); add(g, m); const blade = mk(rbox(0.14, 0.012, 0.14, 0.006), M.wood('#d8b98a', '#a07a48')); add(g, blade, 0, 0, (L || 0.5) / 2 + 0.06); return g; }
  function ankoBowl(koshi) {
    const g = new THREE.Group(); const b = bowl(0x2f2a2a, 0.33); add(g, b, 0, 0.24);
    add(g, ankoMound(0.29, 0.13, koshi ? 0 : 60, koshi ? M.koshian() : null), 0, 0.17);
    const s = spatula(0.42); s.rotation.set(-0.9, 0.5, 0); add(g, s, 0.1, 0.36, 0.08); s.userData.ut = 1;
    return g;
  }

  // 草莓：凹凸的籽、六片花萼、細梗
  const berryTex = () => tex('berry', 512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6e7b8'); g.addColorStop(0.08, '#e9643c'); g.addColorStop(0.3, '#d8222f'); g.addColorStop(1, '#a8141e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) { const cx = (i + (j % 2) * 0.5) / 26 * w, cy = (j + 0.8) / 15.5 * h; if (cy < h * 0.06) continue; x.fillStyle = 'rgba(110,10,18,.45)'; x.beginPath(); x.ellipse(cx, cy, 5.5, 4, 0, 0, TAU); x.fill(); x.fillStyle = '#f3d36a'; x.beginPath(); x.ellipse(cx, cy, 2.3, 3.2, 0, 0, TAU); x.fill(); }
  });
  const berryBump = () => tex('berryb', 512, 256, (x, w, h) => { x.fillStyle = '#aaa'; x.fillRect(0, 0, w, h); for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) { const cx = (i + (j % 2) * 0.5) / 26 * w, cy = (j + 0.8) / 15.5 * h, gr = x.createRadialGradient(cx, cy, 0, cx, cy, 7); gr.addColorStop(0, '#555'); gr.addColorStop(0.45, '#333'); gr.addColorStop(1, 'rgba(170,170,170,0)'); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, 7, 0, TAU); x.fill(); } });
  const leafMatG = () => mat('sepal', () => std({ color: 0x4f9a3c, roughness: 0.45, side: THREE.DoubleSide }));
  function mkBerry() {
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(0.1, 32, 20); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = Math.min(1, Math.max(0, (y / 0.1 + 1) / 2)); const k = t < 0.5 ? 0.35 + 0.65 * Math.pow(t / 0.5, 0.75) : 1 - 0.18 * Math.pow((t - 0.5) / 0.5, 2.5); p.setXYZ(i, x * k, y * 1.22 + (t < 0.15 ? -0.006 : 0), z * k); }
    geo.computeVertexNormals();
    const b = mk(geo, mat('berrym', () => std({ map: berryTex(), bumpMap: berryBump(), bumpScale: 2.5, roughness: 0.2, envMapIntensity: 1.3 }))); g.add(b);
    const sep = []; for (let i = 0; i < 6; i++) { const l = shapePlane(0.075, 0.03, 8, 2, t => Math.sin(Math.PI * Math.min(1, t * 1.15)) * 0.015); l.translate(0.04, 0, 0); l.rotateX(-Math.PI / 2); const pp = l.attributes.position; for (let k = 0; k < pp.count; k++) { const xx = pp.getX(k); pp.setY(k, pp.getY(k) - xx * xx * 2.2); } l.computeVertexNormals(); sep.push(xf(l, { r: [0, i / 6 * TAU, 0], p: [0, 0.118, 0] })); }
    const st = new THREE.CylinderGeometry(0.006, 0.009, 0.05, 6); st.translate(0, 0.14, 0); sep.push(st);
    add(g, mk(merge(sep), leafMatG()));
    return g;
  }
  // 竹篩（ざる）
  function zaru(r, h) { const g = new THREE.Group(); r = r || 0.36; h = h || 0.12; const geo = lathe([[0, 0.01], [r * 0.6, 0.01], [r * 0.85, h * 0.4], [r, h], [r * 1.02, h + 0.01], [r * 0.98, h + 0.012], [r * 0.83, h * 0.42], [r * 0.58, 0.024], [0, 0.024]], 40); add(g, mk(geo, M.weave('#d9c28a', '#a98c52'))); const ring = mk(new THREE.TorusGeometry(r * 1.0, 0.016, 8, 40), M.bamboo()); ring.rotation.x = Math.PI / 2; add(g, ring, 0, h + 0.006); return g; }
  function berryBasket() { const g = new THREE.Group(); add(g, zaru(0.36, 0.12)); const L = [[0, 0.17, 0, 0, 0.3], [0.15, 0.13, 0.04, 1.2, 1.4], [-0.13, 0.13, 0.08, 2.2, -1.3], [0.04, 0.13, -0.15, 3.1, 1.5], [-0.07, 0.13, 0.16, 4, -1.4], [0.16, 0.12, -0.12, 5, 1.6]]; L.forEach(([x, y, z, ry, rz]) => { const b = mkBerry(); b.rotation.set(0, ry, rz); b.scale.setScalar(1.05); add(g, b, x, y, z); }); return g; }
  // 抹茶罐（棗：黑漆＋金蒔繪櫻花）＋竹茶杓
  const natsumeTex = (c) => tex('natsume' + c, 512, 256, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); const sak = (cx, cy, r, a) => { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = '#e8c766'; for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); x.beginPath(); x.ellipse(0, -r * 0.55, r * 0.34, r * 0.55, 0, 0, TAU); x.fill(); } x.fillStyle = c; x.beginPath(); x.arc(0, 0, r * 0.16, 0, TAU); x.fill(); x.restore(); }; for (let i = 0; i < 9; i++) sak(R() * w, h * (0.25 + R() * 0.6), 9 + R() * 12, R() * 3); x.strokeStyle = '#d8b45a'; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); const y = h * (0.5 + R() * 0.4); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y - 30, w * 0.6, y + 30, w, y - 10); x.stroke(); } });
  function natsume(col) {
    const g = new THREE.Group(); col = col || '#5f7f33'; // 抹茶綠漆（2026/12/06：原本黑漆在夜攤燈下看不出是抹茶）
    const m = mat('natm' + col, () => std({ map: natsumeTex(col), roughness: 0.13, envMapIntensity: 1.4 }));
    add(g, mk(lathe([[0, 0], [0.16, 0], [0.2, 0.03], [0.21, 0.1], [0.21, 0.26], [0.198, 0.275], [0, 0.275]], 40), m));
    add(g, mk(lathe([[0, 0.43], [0.13, 0.43], [0.19, 0.41], [0.216, 0.36], [0.218, 0.28], [0.2, 0.275], [0, 0.275]], 40), m));
    const sc = new THREE.Group(); const s = mk(rbox(0.032, 0.008, 0.44, 0.003), M.bamboo()); add(sc, s); const tip = mk(new THREE.SphereGeometry(0.03, 14, 8, 0, TAU, 0, Math.PI / 2), M.bamboo()); tip.scale.set(1, 0.35, 1.3); tip.rotation.x = Math.PI; add(sc, tip, 0, 0.004, -0.22);
    sc.rotation.set(0, 0.5, 0); add(g, sc, 0.3, 0.012, 0.05);
    return g;
  }
  // 鐵壺：霰紋壺身、弓形提把、壺嘴、壺蓋鈕，下面墊鍋墊
  function tetsubin() {
    const g = new THREE.Group();
    add(g, mk(new THREE.CylinderGeometry(0.3, 0.32, 0.03, 32), M.wood('#5b3a22', '#2c170c')), 0, 0.015);
    const body = lathe([[0, 0.03], [0.12, 0.03], [0.2, 0.05], [0.28, 0.13], [0.31, 0.24], [0.29, 0.33], [0.2, 0.39], [0.12, 0.4], [0.115, 0.42], [0, 0.42]], 48);
    add(g, mk(body, M.arare()));
    add(g, mk(lathe([[0, 0.47], [0.04, 0.47], [0.05, 0.44], [0.13, 0.43], [0.14, 0.415], [0, 0.415]], 32), M.iron()));
    add(g, mk(new THREE.SphereGeometry(0.035, 14, 10), M.brass()), 0, 0.49);
    const sp = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new V3(0.26, 0.2, 0), new V3(0.4, 0.24, 0), new V3(0.44, 0.38, 0)), 12, 0.035, 10); add(g, mk(sp, M.iron()));
    const hd = new THREE.TubeGeometry(new THREE.CubicBezierCurve3(new V3(-0.24, 0.36, 0), new V3(-0.26, 0.72, 0), new V3(0.26, 0.72, 0), new V3(0.24, 0.36, 0)), 30, 0.017, 8); add(g, mk(hd, M.iron()));
    for (const s of [-1, 1]) add(g, mk(new THREE.TorusGeometry(0.03, 0.01, 6, 14), M.iron()), s * 0.24, 0.35).rotation.y = Math.PI / 2;
    return g;
  }
  // 炭爐（珪藻土七輪風長爐）：外箱、通風口、備長炭、鐵網
  const binchoTex = () => tex('bincho', 512, 192, (x, w, h) => { x.fillStyle = '#1a0a05'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const y0 = (i + 0.5) / 16 * h; x.fillStyle = '#100604'; x.fillRect(0, y0 - 1, w, 2); } for (let i = 0; i < 160; i++) { const px = R() * w, py = R() * h, r = 6 + R() * 22, gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(0.35, '#ff6a1a'); gr.addColorStop(1, 'rgba(60,8,0,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(230,220,210,${R() * 0.4})`; x.fillRect(R() * w, R() * h, 1 + R() * 2, 1); } });
  function konro(n) {
    const g = new THREE.Group();
    const clay = mat('konroc', () => std({ color: 0xe2cfae, map: powderTex('#e8d6b4'), roughness: 0.92 }));
    add(g, mk(rbox(1.6, 0.34, 0.72, 0.05), clay), 0, 0.17);
    add(g, mk(rbox(1.62, 0.05, 0.74, 0.02), M.iron()), 0, 0.31);
    add(g, mk(rbox(1.62, 0.04, 0.74, 0.015), M.iron()), 0, 0.05);
    for (let i = 0; i < 3; i++) { const v = mk(rbox(0.22, 0.09, 0.02, 0.008), mat('vent', () => std({ color: 0x2a0e06, emissive: 0xff5a1a, emissiveIntensity: 0.6, roughness: 1 }))); add(g, v, -0.45 + i * 0.45, 0.16, 0.362); add(g, mk(rbox(0.25, 0.012, 0.03, 0.004), M.iron()), -0.45 + i * 0.45, 0.21, 0.365); }
    add(g, mk(rbox(1.46, 0.03, 0.58, 0.01), mat('ash2', () => std({ color: 0x3b3532, roughness: 1 }))), 0, 0.285);
    // 備長炭（一整塊網格，材質要能調發光強度）
    const cs = []; for (let i = 0; i < 9; i++) { const c = new THREE.CylinderGeometry(0.058, 0.062, 0.52, 9, 1); wobble(c, 0.12, 9, i); xf(c, { r: [Math.PI / 2 + (R() - 0.5) * 0.1, (R() - 0.5) * 0.15, 0], p: [-0.6 + i * 0.15, 0.3, (R() - 0.5) * 0.04] }); cs.push(c); }
    const coal = mk(merge(cs), new THREE.MeshStandardMaterial({ color: 0x3a1006, emissive: 0xff4a10, emissiveIntensity: 0.9, emissiveMap: binchoTex(), roughness: 0.9 }), false);
    g.add(coal); g.userData.coal = coal;
    const ws = []; for (let i = 0; i < 9; i++) { const w = new THREE.CylinderGeometry(0.008, 0.008, 0.66, 5); xf(w, { r: [Math.PI / 2, 0, 0], p: [-0.64 + i * 0.16, 0.37, 0] }); ws.push(w); } for (const z of [-0.26, 0.26]) ws.push(xf(new THREE.CylinderGeometry(0.01, 0.01, 1.44, 5), { r: [0, 0, Math.PI / 2], p: [0, 0.37, z] }));
    add(g, mk(merge(ws), M.steel(), false));
    return g;
  }
  // 檜木砧板：圓角、端面木紋、刀痕
  const boardTex = () => tex('board', 1024, 512, (x, w, h) => {
    x.fillStyle = '#e4c493'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) { const y0 = R() * h; x.strokeStyle = R() < 0.6 ? '#b98d55' : '#f4dcb0'; x.globalAlpha = 0.1 + R() * 0.25; x.lineWidth = 0.6 + R() * 2.2; x.beginPath(); for (let s = 0; s <= w; s += 10) { const y = y0 + (fbm(s / 120, i * 0.37) - 0.5) * 26; s ? x.lineTo(s, y) : x.moveTo(s, y); } x.stroke(); }
    x.globalAlpha = 1; for (let i = 0; i < 40; i++) { x.strokeStyle = 'rgba(140,100,60,.18)'; x.lineWidth = 1; x.beginPath(); const cx = R() * w, cy = R() * h, a = R() * 3; x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); x.stroke(); }
    const vg = x.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.6); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(120,80,40,.18)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
  });
  function cuttingBoard(w, d) {
    const g = new THREE.Group(); const m = mat('boardm', () => std({ map: boardTex(), roughness: 0.62 }));
    const b = mk(rbox(w, 0.1, d, 0.03, 6), m); add(g, b, 0, 0.05);
    const feet = []; for (const sx of [-1, 1]) feet.push(xf(new THREE.BoxGeometry(0.08, 0.03, d * 0.9), { p: [sx * (w / 2 - 0.12), -0.012, 0] })); add(g, mk(merge(feet), M.wood('#a87a4a', '#6a4424')));
    return g;
  }
  // 醬汁：陶壺裡亮晶晶的御手洗醬＋刷子
  function sauceBowl() {
    const g = new THREE.Group(); add(g, bowl(0x6b3a22, 0.3, { d: 0.62 }), 0, 0.21);
    const s = mk(new THREE.CircleGeometry(0.27, 40), M.syrup(0xb8641e)); s.rotation.x = -Math.PI / 2; add(g, s, 0, 0.17);
    const hl = mk(new THREE.CircleGeometry(0.06, 20), M.syrup(0xffc98a, 0.5)); hl.rotation.x = -Math.PI / 2; hl.scale.set(1.8, 1, 1); add(g, hl, -0.07, 0.172, -0.06);
    const br = new THREE.Group(); add(br, mk(rbox(0.05, 0.03, 0.42, 0.012), M.wood('#c7995c', '#7a522c'))); const bris = new THREE.CylinderGeometry(0.04, 0.03, 0.08, 10); bris.rotateX(Math.PI / 2); add(br, mk(bris, mat('bris', () => std({ color: 0x8a4a1c, roughness: 0.4, map: powderTex('#8a4a1c') }))), 0, 0, 0.24);
    br.rotation.set(-0.35, 0.6, 0); add(g, br, 0.12, 0.3, 0.02);
    return g;
  }
  // 茶席：緋毛氈、袱紗、茶筅立
  function teaMat() {
    const g = new THREE.Group();
    add(g, mk(rbox(1.15, 0.025, 0.95, 0.01), M.felt()), 0, 0.012);
    for (const s of [-1, 1]) { add(g, mk(rbox(1.17, 0.03, 0.04, 0.012), mat('hem', () => std({ color: 0x8a1c1a, roughness: 0.9 }))), 0, 0.016, s * 0.47); add(g, mk(rbox(0.04, 0.03, 0.96, 0.012), mat('hem', () => std({ color: 0x8a1c1a, roughness: 0.9 }))), s * 0.575, 0.016, 0); }
    const fk = mk(rbox(0.24, 0.035, 0.16, 0.015), mat('fukusa', () => phys({ color: 0x8a3a80, roughness: 0.5, sheen: 0.9, sheenColor: new THREE.Color(0xffb8e8), map: powderTex('#a050a0') }))); fk.rotation.y = 0.2; add(g, fk, 0.42, 0.045, 0.3);
    const hs = new THREE.Group(); add(hs, mk(new THREE.CylinderGeometry(0.06, 0.055, 0.07, 20, 1, true), mat('hsk', () => std({ map: woodTex('#e6cf9a', '#b89a60'), roughness: 0.5, side: THREE.DoubleSide }))), 0, 0, 0); add(hs, mk(new THREE.CylinderGeometry(0.012, 0.014, 0.6, 8), M.bamboo()), 0.3, 0.01, 0).rotation.z = Math.PI / 2 - 0.08; hs.rotation.y = 0.5; add(g, hs, -0.32, 0.08, -0.3);
    return g;
  }
  // 木桶垃圾桶：木板條、兩道銅箍、桶裡暗暗的
  const okeTex = () => tex('oke', 512, 256, (x, w, h) => { for (let i = 0; i < 24; i++) { const c = 170 + R() * 40 | 0; x.fillStyle = `rgb(${c},${c * 0.72 | 0},${c * 0.45 | 0})`; x.fillRect(i * w / 24, 0, w / 24, h); x.fillStyle = 'rgba(70,40,20,.6)'; x.fillRect(i * w / 24, 0, 1.5, h); for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(110,70,35,.25)'; x.beginPath(); const xx = i * w / 24 + R() * w / 24; x.moveTo(xx, 0); x.lineTo(xx + (R() - 0.5) * 6, h); x.stroke(); } } });
  function oke() {
    const g = new THREE.Group(); const m = mat('okem', () => std({ map: okeTex(), roughness: 0.65, side: THREE.DoubleSide }));
    add(g, mk(lathe([[0, 0.02], [0.24, 0.02], [0.26, 0], [0.31, 0.5], [0.33, 0.52], [0.3, 0.52], [0.285, 0.5], [0.24, 0.06], [0, 0.06]], 32), m));
    for (const y of [0.12, 0.42]) { const r = 0.26 + (y / 0.5) * 0.05; const t = mk(new THREE.TorusGeometry(r + 0.012, 0.014, 6, 36), M.copper()); t.rotation.x = Math.PI / 2; t.scale.z = 1.6; add(g, t, 0, y); }
    return g;
  }
  // 茶碗：樂燒風，釉往下流、露胎高台
  const glazeDrip = () => tex('drip', 512, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,80,60,.35)'; for (let i = 0; i < 60; i++) { const xx = R() * w, L = 40 + R() * 140; x.beginPath(); x.ellipse(xx, h - L / 2, 4 + R() * 7, L / 2, 0, 0, TAU); x.fill(); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(255,255,230,${R() * 0.4})`; x.beginPath(); x.arc(R() * w, R() * h, R() * 2, 0, TAU); x.fill(); } });
  function chawanGeo() { const r = 0.36, d = 0.26; const pts = [[0, 0], [0.13, 0], [0.15, 0.01], [0.15, 0.055], [0.17, 0.06], [0.27, 0.1], [0.34, 0.18], [0.37, 0.26], [0.375, 0.285], [0.36, 0.29], [0.345, 0.27], [0.33, 0.19], [0.27, 0.12], [0.15, 0.085], [0, 0.08]]; const foot = 0xb08a62, b = 0x31503e, rim = 0x6c8a5a, inn = 0x3d5c45; return lathe(pts, 36, [foot, foot, foot, foot, b, b, b, b, rim, rim, inn, inn, inn, inn, inn]); }
  function chawan() { return mk(chawanGeo(), mat('chawan', () => std({ vertexColors: true, map: glazeDrip(), roughness: 0.2, envMapIntensity: 1.3 }))); }
  // 茶筅：竹柄、一圈細穗往外彎、中間一束內穗
  function chasen() {
    const g = new THREE.Group(); const bm = mat('chasen', () => std({ color: 0xe6d3a2, roughness: 0.5 }));
    add(g, mk(lathe([[0, 0.2], [0.04, 0.2], [0.046, 0.25], [0.046, 0.48], [0.04, 0.5], [0, 0.5]], 16), M.bamboo()));
    const ts = []; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; const c = new THREE.QuadraticBezierCurve3(new V3(Math.cos(a) * 0.042, 0.22, Math.sin(a) * 0.042), new V3(Math.cos(a) * 0.1, 0.12, Math.sin(a) * 0.1), new V3(Math.cos(a) * 0.12, 0.0, Math.sin(a) * 0.12)); ts.push(new THREE.TubeGeometry(c, 6, 0.005, 3)); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ts.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new V3(Math.cos(a) * 0.02, 0.21, Math.sin(a) * 0.02), new V3(Math.cos(a) * 0.035, 0.1, Math.sin(a) * 0.035), new V3(0, 0.05, 0)), 5, 0.005, 3)); }
    ts.push(xf(new THREE.TorusGeometry(0.06, 0.006, 4, 20), { r: [Math.PI / 2, 0, 0], p: [0, 0.16, 0] }));
    add(g, mk(merge(ts), bm, false));
    return g;
  }

  // ================= 主廚房作業板零件、神秘大福 =================
  // 神秘大福（B：完整一顆，糯米皮透出內餡顏色，上面撒白粉）
  const NAZO_COL = { pink: 0xf2a0b6, white: 0xfffaf0, green: 0x9fc77a, anko: 0x6a2a26, berry: 0xd8323a, skin: 0xfdfaf4, skewer: 0xe8cf9a };
  function mkNazo(parts) {
    parts = parts || []; const n = parts.length, s = 1 + Math.min(0.9, n * 0.09);
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(0.33, 56, 36); wobble(geo, 0.035, 2.2, seedN++);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3);
    const fills = parts.filter(k => k !== 'skin'); const base = new THREE.Color(0xfdf9f1);
    const blobs = fills.map((k, i) => ({ c: new THREE.Color(NAZO_COL[k] || 0xcccccc), d: new V3(Math.cos(i * 2.39 + 0.6) * 0.7, 0.55 + (i % 3) * 0.12, Math.sin(i * 2.39 + 0.6) * 0.7 + 0.25).normalize() }));
    const v = new V3(), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const nv = v.clone().normalize(); c.copy(base);
      blobs.forEach(b => { const k = Math.max(0, nv.dot(b.d) - 0.12) / 0.88; const t = Math.min(0.8, Math.pow(k, 1.3) * 0.85 * (0.7 + 0.6 * fbm(nv.x * 4 + 9, nv.z * 4))); c.lerp(b.c, t); });
      if (v.y < -0.18) { const k = Math.min(1, (-0.18 - v.y) / 0.1); c.lerp(new THREE.Color(0xf6efe0), k * 0.4); }
      col.set([c.r, c.g, c.b], i * 3);
      if (v.y < -0.24) p.setY(i, -0.24 - (v.y + 0.24) * 0.25);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const body = mk(geo, mat('nazo', () => phys({ vertexColors: true, roughness: 0.55, bumpMap: grainTex(), bumpScale: 0.7, sheen: 0.6, sheenColor: new THREE.Color(0xffffff), sheenRoughness: 0.5 })));
    body.scale.set(s, 0.74 * s, s); body.position.y = 0.18 * s; g.add(body);
    const dust = mk(new THREE.SphereGeometry(0.334, 40, 16, 0, TAU, 0, Math.PI * 0.42), mat('nazodust', () => std({ map: dustTex(), transparent: true, depthWrite: false, roughness: 1 })), false);
    dust.scale.copy(body.scale); dust.position.copy(body.position); dust.raycast = () => {}; g.add(dust);
    return g;
  }
  // 作業板上的竹籤小旗子
  function flagPick() {
    const g = new THREE.Group(); const st = mk(new THREE.CylinderGeometry(0.01, 0.014, 0.62, 6), mat('stick', () => std({ color: 0xe9d4a2, roughness: 0.6 }))); st.position.y = 0.2; g.add(st);
    const fl = shapePlane(0.22, 0.14, 8, 4, t => 0.07); const fp = fl.attributes.position; for (let i = 0; i < fp.count; i++) fp.setZ(i, Math.sin(fp.getX(i) * 18) * 0.012); fl.computeVertexNormals();
    const ft = tex('flagt', 128, 80, (x, w, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.fillStyle = '#d8343a'; x.beginPath(); x.arc(w / 2, h / 2, 18, 0, TAU); x.fill(); });
    const f = mk(fl, mat('flag', () => std({ map: ft, side: THREE.DoubleSide, roughness: 0.8 }))); f.position.set(0.12, 0.44, 0); g.add(f);
    return g;
  }

  return { THREE, M, mat, std, phys, tex, at, add, rot, ghost, merge, xf, tint, rbox, lathe, wobble, shapePlane, fbm, R, rand, powderTex, dustTex, grainTex, crumbTex, scoopBump, bubbleBump, woodTex,
    bowl, bowlGeo, plate, lacquerTray, bambooCup, wrapper, wrapperStack, ankoMound, ankoLump, ankoBowl, spatula, mkBerry, zaru, berryBasket, natsume, tetsubin, konro, cuttingBoard, sauceBowl, teaMat, oke, chawan, chasen, mkNazo, flagPick, wrapMat };
}
