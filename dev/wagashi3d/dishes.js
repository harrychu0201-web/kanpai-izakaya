/* 和果子屋 3D — 五間新廚房的用具、食材、半成品與 12 種成品模型（2026/12/05 全面精緻化）
   用 models.js 的共用貼圖與材質。站台尺寸和原本差不多，標籤、點擊位置不動。 */
import * as THREE from 'three';

const V3 = THREE.Vector3, TAU = Math.PI * 2;

export function createDishes(MD) {
  const { M, mat, std, phys, tex, at, add, ghost, merge, xf, tint, rbox, lathe, wobble, shapePlane, fbm, R, powderTex, dustTex, grainTex, crumbTex, scoopBump, bubbleBump,
    bowl, plate, lacquerTray, bambooCup, ankoMound, ankoLump, spatula, zaru, natsume, cuttingBoard, oke, wrapMat } = MD;
  const mk = (geo, m, sh) => { const x = new THREE.Mesh(geo, m); if (sh !== false) { x.receiveShadow = true; geo.computeBoundingSphere(); x.castShadow = !(geo.boundingSphere && geo.boundingSphere.radius < 0.12); } return x; };
  const G = () => new THREE.Group();
  let sd = 1;

  // ================= 共用小零件 =================
  // 麻糬／麵團
  function dough(r, c, o) { o = o || {}; const geo = new THREE.SphereGeometry(r, 40, 26); wobble(geo, o.amp || 0.07, 3.2, sd++); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < -r * 0.35) p.setY(i, -r * 0.35 - (y + r * 0.35) * 0.15); } geo.scale(1, o.sy || 0.72, 1); geo.computeVertexNormals(); const m = mk(geo, o.mat || M.mochi(c)); m.userData.recolor = 1; return m; }
  // 栗子甘露煮（金黃、亮面）
  function kuri(s) { const geo = lathe([[0, 0], [0.07, 0], [0.095, 0.02], [0.1, 0.06], [0.085, 0.1], [0.05, 0.13], [0.012, 0.148], [0, 0.15]], 24); wobble(geo, 0.05, 9, sd++); geo.scale(1.1, 1, 0.82); const m = mk(geo, M.syrup(0xe0ae3c)); m.scale.setScalar(s || 1); return m; }
  // 櫻桃（亮面＋彎梗）
  function cherry(s) { const g = G(); const geo = new THREE.SphereGeometry(0.07, 28, 20); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z) / 0.07; if (y > 0) p.setY(i, y - 0.018 * Math.max(0, 1 - r * 2.2)); } geo.computeVertexNormals(); add(g, mk(geo, mat('cherry', () => phys({ color: 0xb3101c, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }))), 0, 0.07); add(g, mk(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new V3(0, 0.12, 0), new V3(0.02, 0.2, 0), new V3(0.07, 0.25, 0.02)), 8, 0.006, 5), mat('stem', () => std({ color: 0x6a7a2a, roughness: 0.6 })))); g.scale.setScalar(s || 1); return g; }
  // 鮮奶油擠花
  function rosette(s) { const geo = new THREE.ConeGeometry(0.09, 0.15, 48, 10); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z), t = y / 0.15 + 0.5; const rr = r * (1 + 0.22 * Math.cos(8 * a + t * 5)) * (0.85 + 0.25 * Math.sin(Math.PI * Math.min(1, t * 1.3))); p.setXYZ(i, Math.cos(a) * rr, y, Math.sin(a) * rr); } geo.translate(0, 0.075, 0); geo.computeVertexNormals(); const m = mk(geo, mat('cream', () => phys({ color: 0xfffbf0, roughness: 0.45, sheen: 0.5, sheenColor: new THREE.Color(0xffffff) }))); m.scale.setScalar(s || 1); return m; }
  // 冰淇淋球（挖杓的紋路、底下一圈裙邊）
  function scoop(r, c) { const g = G(); const geo = new THREE.SphereGeometry(r, 36, 24); wobble(geo, 0.09, 3.5, sd++); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < -r * 0.45) p.setY(i, -r * 0.45); } geo.computeVertexNormals(); const m = mat('ice' + c, () => phys({ color: c, roughness: 0.6, bumpMap: scoopBump(), bumpScale: 3, sheen: 0.4, sheenColor: new THREE.Color(0xffffff) })); add(g, mk(geo, m)); const sk = new THREE.TorusGeometry(r * 0.88, r * 0.14, 8, 30); wobble(sk, 0.12, 6, sd++); sk.rotateX(Math.PI / 2); add(g, mk(sk, m), 0, -r * 0.42); return g; }
  // 香蕉（彎、五角斷面、兩端深色）
  function bananaGeo(L, r, bend) {
    const geo = new THREE.CylinderGeometry(r, r, L, 14, 28); const p = geo.attributes.position, col = new Float32Array(p.count * 3); const Rc = L / (bend || 0.8);
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = y / L + 0.5, a = Math.atan2(z, x);
      let k = Math.pow(Math.sin(Math.PI * Math.min(0.999, Math.max(0.001, t))), 0.38); if (t > 0.9) k = Math.max(0.32, k * (1 - (t - 0.9) * 4)); k *= 1 + 0.07 * Math.cos(5 * a);
      x *= k; z *= k; const ang = (y) / Rc; const cx = Rc - Rc * Math.cos(ang), cy = Rc * Math.sin(ang);
      p.setXYZ(i, cx + x * Math.cos(ang), cy - x * Math.sin(ang), z);
      const c = t > 0.93 ? [0.4, 0.36, 0.12] : t < 0.04 ? [0.12, 0.08, 0.05] : t > 0.85 ? [0.8, 0.8, 0.25] : [1, 0.86, 0.22]; col.set(c, i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); return geo;
  }
  const bananaTex = () => tex('banana', 256, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(90,55,20,${0.2 + R() * 0.4})`; x.beginPath(); x.ellipse(R() * w, R() * h, 1 + R() * 3, 1 + R() * 2, R() * 3, 0, TAU); x.fill(); } for (let i = 0; i < 8; i++) { x.strokeStyle = 'rgba(150,120,40,.25)'; x.beginPath(); const xx = R() * w; x.moveTo(xx, 0); x.lineTo(xx, h); x.stroke(); } });
  const bananaMat = () => mat('banana', () => phys({ vertexColors: true, map: bananaTex(), roughness: 0.4, clearcoat: 0.35, color: 0xfff0a0 }));
  // 蘋果（凹蒂、紅黃條紋、梗和葉）
  const appleTex = () => tex('apple2', 256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d9c25a'); g.addColorStop(0.18, '#c8a040'); g.addColorStop(0.35, '#c8282a'); g.addColorStop(0.8, '#a8141c'); g.addColorStop(1, '#8a2a18'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const cx = R() * w, r = x.createRadialGradient(cx, h * 0.3, 2, cx, h * 0.3, 50); r.addColorStop(0, 'rgba(240,200,90,.55)'); r.addColorStop(1, 'rgba(240,200,90,0)'); x.fillStyle = r; x.fillRect(0, 0, w, h); } for (let i = 0; i < 25; i++) { x.strokeStyle = 'rgba(110,0,10,.18)'; x.lineWidth = 1 + R() * 2; const xx = R() * w; x.beginPath(); x.moveTo(xx, h * 0.3); x.lineTo(xx + (R() - 0.5) * 8, h * 0.9); x.stroke(); } for (let i = 0; i < 160; i++) { x.fillStyle = 'rgba(255,235,170,.55)'; x.fillRect(R() * w, R() * h, 1.2, 1.2); } });
  function appleGeo(s) { s = s || 1; return lathe([[0, 0.03], [0.04, 0.012], [0.09, 0.0], [0.14, 0.03], [0.18, 0.09], [0.196, 0.16], [0.19, 0.23], [0.16, 0.285], [0.11, 0.31], [0.06, 0.305], [0.03, 0.28], [0.01, 0.262], [0, 0.258]].map(p => [p[0] * s, p[1] * s]), 40); }
  function apple(s) { const g = G(); add(g, mk(appleGeo(s), mat('applem', () => phys({ map: appleTex(), roughness: 0.25, clearcoat: 0.6 })))); add(g, mk(new THREE.CylinderGeometry(0.007, 0.01, 0.08, 6), mat('astem', () => std({ color: 0x5a3a1e, roughness: 0.7 }))), 0.006, 0.285 * (s || 1), 0).rotation.z = -0.25; return g; }
  // 橘子瓣、奇異果片
  function mikan() { const geo = new THREE.SphereGeometry(0.06, 20, 12, 0, Math.PI); geo.scale(1.3, 0.75, 0.6); return mk(geo, mat('mikan', () => phys({ color: 0xff9a2a, roughness: 0.3, clearcoat: 0.6, transparent: true, opacity: 0.93 }))); }
  const kiwiTex = () => tex('kiwi', 128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 6, 64, 64, 64); g.addColorStop(0, '#f4f2c8'); g.addColorStop(0.25, '#d9e27a'); g.addColorStop(0.9, '#8cb83a'); g.addColorStop(1, '#6a5a2a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 26 + R() * 6; x.fillStyle = '#1a1208'; x.beginPath(); x.ellipse(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2.5, 1.2, a, 0, TAU); x.fill(); } });
  function kiwi() { const m = mk(new THREE.CylinderGeometry(0.07, 0.07, 0.025, 24), [mat('kiwis', () => phys({ color: 0x6a5a2a })), mat('kiwit', () => phys({ map: kiwiTex(), roughness: 0.3, clearcoat: 0.5 })), mat('kiwit', () => phys({ map: kiwiTex(), roughness: 0.3, clearcoat: 0.5 }))]); return m; }
  // 寒天方塊（半透明）
  const agarMat = () => mat('agar', () => phys({ color: 0xeef4e6, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.72 }));
  const agarCube = s => mk(rbox(0.1 * (s || 1), 0.1 * (s || 1), 0.1 * (s || 1), 0.012 * (s || 1), 3), agarMat());
  // 赤豌豆／紅豆一小堆
  function beanPile(n, r) { const bs = []; for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * r; bs.push(xf(new THREE.SphereGeometry(0.026, 10, 8), { s: [1.2, 0.85, 1], r: [R() * 3, R() * 3, 0], p: [Math.cos(a) * d, 0.02 + (1 - d / r) * 0.04 + R() * 0.02, Math.sin(a) * d] })); } return mk(merge(bs), mat('pea', () => phys({ color: 0x3a1418, roughness: 0.25, clearcoat: 0.8 }))); }
  // 黑蜜／焦糖等亮面糖漿攤
  function pool(r, c, o) { const geo = new THREE.CircleGeometry(r, 40); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), k = 1 + 0.12 * Math.sin(a * 3 + sd) + 0.07 * Math.sin(a * 7); p.setXY(i, x * k, y * k); } geo.rotateX(-Math.PI / 2); const m = mk(geo, M.syrup(c, o)); return m; }
  // 銅鑼燒鬆餅（底面淺、表面深焦色）
  function pancakeGeo(r) { r = r || 0.3; const pts = [[0, 0], [0.9 * r, 0], [0.97 * r, 0.015], [r, 0.04], [0.98 * r, 0.064], [0.85 * r, 0.082], [0.45 * r, 0.093], [0, 0.095]]; return lathe(pts, 36, [0xd49a58, 0xd49a58, 0xecc98a, 0xf3dca6, 0xd99c4c, 0xa55a1c, 0x8e4a16, 0x8a4614]); }
  const pancakeMat = () => mat('pancake', () => std({ vertexColors: true, roughness: 0.34, bumpMap: bubbleBump(), bumpScale: 0.6, envMapIntensity: 1.2 }));
  // 烙印（小圓章）
  const brandTex = (ch) => tex('brand' + ch, 128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(60,24,6,.85)'; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 52, 0, TAU); x.stroke(); x.fillStyle = 'rgba(60,24,6,.85)'; x.font = 'bold 70px "Noto Serif TC","Hiragino Mincho ProN",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 64, 68); });
  function brand(ch, r) { const m = mk(new THREE.CircleGeometry(r || 0.08, 24), mat('br' + ch, () => std({ map: brandTex(ch), transparent: true, depthWrite: false, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })), false); m.rotation.x = -Math.PI / 2; return m; }
  // 最中皮（五瓣花形、壓紋）
  const monakaTex = () => tex('monaka', 256, 256, (x, w, h) => { x.fillStyle = '#ecd29a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,110,50,.55)'; x.lineWidth = 3; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; x.beginPath(); x.ellipse(128 + Math.cos(a) * 52, 128 + Math.sin(a) * 52, 36, 46, a + Math.PI / 2, 0, TAU); x.stroke(); } x.beginPath(); x.arc(128, 128, 22, 0, TAU); x.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; x.beginPath(); x.moveTo(128 + Math.cos(a) * 22, 128 + Math.sin(a) * 22); x.lineTo(128 + Math.cos(a) * 30, 128 + Math.sin(a) * 30); x.stroke(); } for (let i = 0; i < 1500; i++) { x.fillStyle = R() < 0.5 ? 'rgba(255,240,200,.3)' : 'rgba(150,100,40,.2)'; x.fillRect(R() * w, R() * h, 1.5, 1.5); } });
  function shellGeo(R0) { const geo = new THREE.CylinderGeometry(R0 * 0.82, R0, 0.07, 60, 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z); const k = 0.84 + 0.16 * Math.abs(Math.cos(2.5 * a)); p.setX(i, Math.cos(a) * r * k); p.setZ(i, Math.sin(a) * r * k); } geo.computeVertexNormals(); return geo; }
  const shellMat = () => mat('shell', () => std({ map: monakaTex(), bumpMap: monakaTex(), bumpScale: 3, roughness: 0.75 }));
  function shell(R0, up) { const m = mk(shellGeo(R0 || 0.3), shellMat()); if (!up) m.rotation.x = Math.PI; return m; }
  // 柏葉（裂片、葉脈、亮面）
  const kashiwaTex = () => tex('kashiwa', 512, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3f7a2e'); g.addColorStop(0.5, '#5c9a3e'); g.addColorStop(1, '#3f7a2e'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = '#c9d98a'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.lineWidth = 2.5; for (let i = 1; i < 9; i++) for (const s of [-1, 1]) { const x0 = i * w / 9.5; x.beginPath(); x.moveTo(x0, h / 2); x.quadraticCurveTo(x0 + 26, h / 2 + s * h * 0.25, x0 + 46, h / 2 + s * h * 0.48); x.stroke(); } for (let i = 0; i < 600; i++) { x.fillStyle = 'rgba(30,60,20,.15)'; x.fillRect(R() * w, R() * h, 2, 2); } });
  const kashiwaMat = () => mat('kashiwa', () => std({ map: kashiwaTex(), roughness: 0.32, side: THREE.DoubleSide, envMapIntensity: 1.2 }));
  function leafGeo(L, W, fold, lobe) { const geo = shapePlane(L, W, 36, 12, t => W / 2 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 0.7) * (1 + (lobe == null ? 0.16 : lobe) * Math.sin(t * Math.PI * 9)) * (t < 0.05 ? t / 0.05 : 1)); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, (fold || 0) * y * y + 0.03 * Math.sin(x * 6)); } geo.rotateX(-Math.PI / 2); geo.computeVertexNormals(); return geo; }
  // 竹葉
  const sasaTex = () => tex('sasa', 512, 128, (x, w, h) => { x.fillStyle = '#4e8a3a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#a9c97a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.strokeStyle = 'rgba(170,210,120,.35)'; x.lineWidth = 1; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(0, h / 2 + (i - 4) * 12); x.lineTo(w, h / 2 + (i - 4) * 5); x.stroke(); } });
  function sasa(L, W) { const geo = shapePlane(L, W, 30, 4, t => W / 2 * Math.pow(Math.sin(Math.PI * Math.min(1, t)), 0.55) * (t > 0.6 ? 1 - (t - 0.6) * 1.2 : 1)); geo.rotateX(-Math.PI / 2); return mk(geo, mat('sasa', () => phys({ map: sasaTex(), roughness: 0.35, clearcoat: 0.5, side: THREE.DoubleSide }))); }
  // 蛋液／麵糊表面（亮、有小氣泡）
  const liquid = (c, rough) => mat('liq' + c, () => phys({ color: c, roughness: rough == null ? 0.18 : rough, clearcoat: 0.7, clearcoatRoughness: 0.15, bumpMap: bubbleBump(), bumpScale: 0.5 }));
  function surface(r, m) { const s = mk(new THREE.CircleGeometry(r, 40), m); s.rotation.x = -Math.PI / 2; return s; }
  // 彩糖（彩色小棒）
  function sprinkles(n, area, y0, y1) { const gs = [], cs = [0xff6f9a, 0xfff06a, 0x7fd4ff, 0xffffff, 0x9be07a, 0xffa24a]; for (let i = 0; i < n; i++) { const c = new THREE.CapsuleGeometry(0.006, 0.022, 2, 5); tint(c, cs[i % cs.length]); xf(c, { r: [R() * 3, R() * 3, R() * 3], p: [(R() - 0.5) * area, y0 + R() * (y1 - y0), (R() - 0.5) * area] }); gs.push(c); } return mk(merge(gs), mat('spr', () => phys({ vertexColors: true, roughness: 0.3, clearcoat: 0.6 }))); }

  // ================= 站台道具 =================
  function bowlP(g, kind) {
    const C = { rice: 0xe4dccb, flour: 0xe4dccb, anko: 0x2f2a2a, tanko: 0x2f2a2a, batter: 0x8a5a3a, tbatter: 0x8a5a3a, egg: 0xe4dccb, pmix: 0xe4dccb, warabip: 0x3a4a5a, kinako: 0xe4dccb, beans: 0xe4dccb, sprinkle: 0xf1e9dc, an: 0x2f2a2a }[kind] || 0xe4dccb;
    add(g, bowl(C, 0.33), 0, 0.24);
    switch (kind) {
      case 'rice': add(g, dough(0.22, 0xfbf6ec, { sy: 0.6 }), 0, 0.2); add(g, mk(new THREE.CircleGeometry(0.24, 24), mat('dustm', () => std({ map: dustTex(), transparent: true, depthWrite: false, roughness: 1 }))), 0, 0.3).rotation.x = -Math.PI / 2; break;
      case 'flour': { const d = dough(0.22, 0xf0dcb0, { sy: 0.55, mat: mat('flourd', () => std({ color: 0xf0dcb0, map: powderTex('#f3e2bc'), roughness: 0.85 })) }); add(g, d, 0, 0.2); const st = mk(new THREE.SphereGeometry(0.12, 20, 10, 0, TAU, 0, Math.PI / 2), M.powder('#fbf5e8')); st.scale.y = 0.3; add(g, st, 0.07, 0.27, 0.04); break; }
      case 'anko': case 'tanko': case 'an': add(g, ankoMound(0.29, 0.13, 50), 0, 0.17); { const s = spatula(0.42); s.rotation.set(-0.9, 0.5, 0); add(g, s, 0.1, 0.36, 0.08); s.userData.ut = 1; } break;
      case 'batter': case 'tbatter': case 'egg': case 'pmix': {
        const c = { batter: 0xd7a05a, tbatter: 0xe8bc70, egg: 0xf6d870, pmix: 0xf7e2a2 }[kind];
        add(g, surface(0.29, liquid(c, kind === 'egg' ? 0.5 : 0.15)), 0, 0.19);
        if (kind === 'pmix') { const fl = []; for (let i = 0; i < 40; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 0.25; fl.push(xf(new THREE.SphereGeometry(0.004, 4, 3), { p: [Math.cos(a) * d, 0.192, Math.sin(a) * d] })); } add(g, mk(merge(fl), mat('vanilla', () => std({ color: 0x1a0e08 }))), 0, 0); }
        // 勺子
        const ld = G(); add(ld, mk(new THREE.SphereGeometry(0.07, 18, 10, 0, TAU, Math.PI / 2, Math.PI / 2), mat('ladle', () => std({ color: 0xd2d7dc, metalness: 0.92, roughness: 0.24, side: THREE.DoubleSide }))), 0, 0, 0); add(ld, mk(new THREE.CylinderGeometry(0.01, 0.012, 0.5, 8), M.steel()), 0.2, 0.18, 0).rotation.z = -1.0; add(g, ld, -0.1, 0.24, 0.04); ld.rotation.y = 0.5; ld.userData.ut = 1;
        break;
      }
      case 'warabip': { const ps = []; for (let i = 0; i < 26; i++) { const c = new THREE.DodecahedronGeometry(0.035 + R() * 0.03, 0); const a = R() * TAU, d = Math.sqrt(R()) * 0.22; xf(c, { r: [R() * 3, R() * 3, 0], p: [Math.cos(a) * d, 0.18 + (0.22 - d) * 0.35 + R() * 0.02, Math.sin(a) * d] }); ps.push(c); } add(g, mk(merge(ps), mat('warabik', () => std({ color: 0xe6e1d6, roughness: 0.95, map: powderTex('#ece7dc') })))); break; }
      case 'kinako': { const m = mk(new THREE.SphereGeometry(0.28, 36, 16, 0, TAU, 0, Math.PI / 2), M.powder('#d4a55a')); wobble(m.geometry, 0.05, 5, sd++); m.scale.y = 0.42; add(g, m, 0, 0.17); const sp = mk(new THREE.SphereGeometry(0.05, 16, 8, 0, TAU, Math.PI / 2, Math.PI / 2), mat('woodsp', () => std({ color: 0xc89a5c, roughness: 0.6, side: THREE.DoubleSide }))); add(g, sp, 0.12, 0.3, 0.05); add(g, mk(rbox(0.025, 0.012, 0.32, 0.004), M.wood('#c89a5c', '#8a5a2c')), 0.2, 0.33, -0.06).rotation.set(0.3, 0.6, 0); break; }
      case 'beans': { add(g, mk(new THREE.CircleGeometry(0.28, 30), M.syrup(0x3a1810, 0.85)), 0, 0.15).rotation.x = -Math.PI / 2; const b = beanPile(70, 0.24); add(g, b, 0, 0.14); break; }
      case 'sprinkle': { const m = mk(new THREE.SphereGeometry(0.25, 24, 10, 0, TAU, 0, Math.PI / 2), mat('sprb', () => std({ color: 0xf6c4d4, roughness: 0.6 }))); m.scale.y = 0.3; add(g, m, 0, 0.16); add(g, sprinkles(140, 0.4, 0.18, 0.23), 0, 0); break; }
    }
  }
  const jarP = g => add(g, natsume('#123018'));
  const boardP = g => add(g, cuttingBoard(1.5, 0.95));
  const trashP = g => add(g, oke());
  // 和式蒸籠：鍋＋兩層竹蒸籠＋編織蓋
  // 和式蒸籠：檜木框＋櫻樹皮縫線、每層上下深色框、網代編蓋＋兩根提把（2026/12/05 使用者說舊的像蛋糕）
  const seiroTex = () => tex('seiro', 1024, 128, (x, w, h) => {
    x.fillStyle = '#e4c892'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { x.strokeStyle = R() < 0.5 ? 'rgba(170,120,60,.25)' : 'rgba(255,240,200,.3)'; x.lineWidth = 0.6 + R(); x.beginPath(); const y = R() * h; x.moveTo(0, y); x.lineTo(w, y + (R() - 0.5) * 4); x.stroke(); }
    x.fillStyle = '#a8763c'; x.fillRect(0, 0, w, h * 0.14); x.fillRect(0, h * 0.86, w, h * 0.14); x.fillStyle = 'rgba(255,230,180,.5)'; x.fillRect(0, h * 0.14, w, 2); x.fillRect(0, h * 0.86 - 2, w, 2);
    for (const u of [0.08, 0.41, 0.74]) { const cx = u * w; for (let k = 0; k < 5; k++) { x.fillStyle = '#5a2e16'; x.fillRect(cx - 9 + (k % 2) * 4, h * (0.22 + k * 0.13), 14, h * 0.09); x.fillStyle = 'rgba(255,200,150,.25)'; x.fillRect(cx - 9 + (k % 2) * 4, h * (0.22 + k * 0.13), 14, 2); } }
  });
  const ajiroTex = () => tex('ajiro', 512, 512, (x, w, h) => { x.fillStyle = '#b08a52'; x.fillRect(0, 0, w, h); const n = 22, s = w / n; x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 4); x.translate(-w, -h); for (let i = 0; i < n * 2; i++) for (let j = 0; j < n * 2; j++) { const hor = ((i >> 1) + (j >> 1)) % 2 === 0, g = x.createLinearGradient(i * s, j * s, hor ? i * s : (i + 1) * s, hor ? (j + 1) * s : j * s); g.addColorStop(0, '#b8925a'); g.addColorStop(0.5, '#e6cc90'); g.addColorStop(1, '#b8925a'); x.fillStyle = g; x.fillRect(i * s + 0.8, j * s + 0.8, s - 1.6, s - 1.6); } x.restore(); });
  function steamerP(g) {
    add(g, mk(lathe([[0, 0], [0.4, 0], [0.45, 0.02], [0.47, 0.14], [0.5, 0.16], [0.5, 0.18], [0.44, 0.18], [0, 0.18]], 40), mat('pot', () => std({ color: 0xc9ced2, metalness: 0.7, roughness: 0.32 }))));
    for (const s of [-1, 1]) add(g, mk(rbox(0.12, 0.035, 0.06, 0.014), M.wood('#3a2416', '#1a0c06')), s * 0.55, 0.12, 0);
    const side = mat('seirom', () => std({ map: seiroTex(), roughness: 0.55, side: THREE.DoubleSide }));
    const inner = mat('seiroin', () => std({ color: 0x8a6438, roughness: 0.8, side: THREE.BackSide }));
    for (let k = 0; k < 2; k++) { const y = 0.185 + k * 0.165; add(g, mk(new THREE.CylinderGeometry(0.47, 0.47, 0.155, 48, 1, true), side), 0, y + 0.078); add(g, mk(new THREE.CylinderGeometry(0.455, 0.455, 0.15, 32, 1, true), inner), 0, y + 0.078); const sh = mk(new THREE.TorusGeometry(0.468, 0.006, 4, 48), mat('gap', () => std({ color: 0x3a220e, roughness: 1 }))); sh.rotation.x = Math.PI / 2; add(g, sh, 0, y + 0.158); }
    const lid = G(); g.add(lid); g.userData.lid = lid;
    add(lid, mk(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 48, 1, true), side), 0, 0.545);
    add(lid, mk(new THREE.CylinderGeometry(0.47, 0.47, 0.015, 48), mat('ajirom', () => std({ map: ajiroTex(), bumpMap: ajiroTex(), bumpScale: 2, roughness: 0.7 }))), 0, 0.56);
    for (const s of [-1, 1]) { add(lid, mk(rbox(0.07, 0.05, 0.82, 0.015), M.wood('#c9a064', '#8a6034')), s * 0.17, 0.6); for (const z of [-0.33, 0.33]) add(lid, mk(rbox(0.07, 0.03, 0.06, 0.01), M.wood('#a8763c', '#6a4424')), s * 0.17, 0.575, z); }
    lid.children.forEach(c => { c.position.y -= 0.57; }); lid.position.y = 0.57;
    const stm = tex('steam', 128, 128, (x, w) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, w, w); });
    for (let i = 0; i < 3; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: stm, transparent: true, depthWrite: false })); s.scale.set(0.45, 0.65, 1); s.position.set(-0.28 + i * 0.28, 0.95 + (i % 2) * 0.12, -0.12); s.raycast = () => {}; g.add(s); }
  }
  // 復古烤箱：琺瑯外殼、玻璃門裡紅通通的電熱管、旋鈕、門把
  function ovenP(g) {
    const enamel = mat('enamel', () => std({ color: 0xe9dcc2, roughness: 0.25, envMapIntensity: 1.2 }));
    // 2026/12/06：箱體做成真的有爐腔（上下左右四片＋後板），門打開看得到裡面，東西放進去隔著玻璃看得到
    add(g, mk(rbox(1.3, 0.22, 0.72, 0.08), enamel), 0, 0.79); add(g, mk(rbox(1.3, 0.22, 0.72, 0.08), enamel), 0, 0.15);
    add(g, mk(rbox(0.29, 0.5, 0.72, 0.02), enamel), 0.505, 0.47); add(g, mk(rbox(0.14, 0.5, 0.72, 0.02), enamel), -0.585, 0.47);
    add(g, mk(rbox(0.9, 0.46, 0.05, 0.01), enamel), -0.08, 0.47, -0.335);
    // 門：鉸鍊在下緣，往前倒下打開（2026/12/06 使用者要烤箱門能開關）
    const door = new THREE.Group(); door.position.set(-0.08, 0.19, 0.375); g.add(door); g.userData.door = door;
    { const fr = new THREE.Shape(); fr.moveTo(-0.5, -0.28); fr.lineTo(0.5, -0.28); fr.lineTo(0.5, 0.28); fr.lineTo(-0.5, 0.28); const ho = new THREE.Path(); ho.moveTo(-0.44, -0.22); ho.lineTo(-0.44, 0.22); ho.lineTo(0.44, 0.22); ho.lineTo(0.44, -0.22); fr.holes.push(ho); door.add(at(mk(new THREE.ExtrudeGeometry(fr, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), mat('ovfr', () => std({ color: 0x3a3532, metalness: 0.5, roughness: 0.4 }))), 0, 0.28, -0.015)); }
    add(g, mk(new THREE.BoxGeometry(0.88, 0.44, 0.66), mat('ovin2', () => std({ color: 0x3a1408, emissive: 0xff7a30, emissiveIntensity: 0.45, roughness: 1, side: THREE.BackSide, map: tex('ovinT', 128, 64, (x, w, h) => { const r = x.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.6); r.addColorStop(0, '#ffcf8a'); r.addColorStop(1, '#5a1a08'); x.fillStyle = r; x.fillRect(0, 0, w, h); }) }))), -0.08, 0.47, 0.03);
    add(g, mk(rbox(0.76, 0.012, 0.56, 0.004), M.steel()), -0.08, 0.3, 0.03); // 烤架
    for (let i = 0; i < 2; i++) add(g, mk(new THREE.CylinderGeometry(0.014, 0.014, 0.8, 8), mat('coil', () => std({ color: 0xff5a1a, emissive: 0xff4a10, emissiveIntensity: 1.6 }))), -0.08, 0.27 + i * 0.4, -0.22).rotation.z = Math.PI / 2;
    door.add(at(mk(new THREE.PlaneGeometry(0.88, 0.44), mat('ovglass', () => phys({ color: 0xffd8b0, transparent: true, opacity: 0.14, roughness: 0.05, clearcoat: 1, depthWrite: false }))), 0, 0.28, 0.017));
    add(door, mk(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 10), M.steel()), 0, 0.53, 0.075).rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) door.add(at(mk(rbox(0.04, 0.04, 0.08, 0.01), M.steel()), s * 0.38, 0.53, 0.035));
    for (let i = 0; i < 3; i++) { const k = mk(new THREE.CylinderGeometry(0.05, 0.055, 0.05, 20), mat('knob', () => std({ color: 0x2b2826, roughness: 0.35 }))); k.rotation.x = Math.PI / 2; add(g, k, 0.53, 0.68 - i * 0.18, 0.37); add(g, mk(rbox(0.012, 0.05, 0.012, 0.004), M.brass()), 0.53, 0.68 - i * 0.18, 0.4); }
    add(g, mk(new THREE.SphereGeometry(0.02, 10, 8), mat('lamp', () => std({ color: 0xff6a3a, emissive: 0xff3a1a, emissiveIntensity: 1 }))), 0.53, 0.84, 0.37);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, mk(new THREE.CylinderGeometry(0.035, 0.03, 0.04, 10), M.steel()), sx * 0.55, 0.02, sz * 0.28);
  }
  // 銅板（敲打紋的厚銅板＋爐座）
  function panP(g) {
    add(g, mk(rbox(0.66, 0.05, 0.62, 0.02), M.iron()), 0, 0.025);
    add(g, mk(lathe([[0, 0], [0.33, 0], [0.345, 0.012], [0.345, 0.05], [0.33, 0.06], [0, 0.06]], 40), M.copper()), 0, 0.05);
    add(g, mk(new THREE.TorusGeometry(0.335, 0.01, 6, 40), M.copper()), 0, 0.11).rotation.x = Math.PI / 2;
    const oil = mk(new THREE.CircleGeometry(0.15, 30), M.syrup(0xffd8a0, 0.25)); oil.rotation.x = -Math.PI / 2; oil.scale.set(1.4, 1, 1); add(g, oil, -0.06, 0.112, -0.05);
  }
  // 鯛魚燒／今川燒鐵模
  const fishTex = (k) => tex('fish' + k, 512, 256, (x, w, h) => {
    const base = k ? '#777' : null;
    if (k) { x.fillStyle = base; x.fillRect(0, 0, w, h); } else { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c8873a'); g.addColorStop(0.5, '#9c561c'); g.addColorStop(1, '#c8873a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${R() < 0.5 ? '255,220,150' : '80,40,10'},.18)`; x.fillRect(R() * w, R() * h, 2, 2); } }
    const ln = k ? '#ddd' : 'rgba(80,36,8,.75)', hi = k ? '#333' : 'rgba(255,215,140,.55)';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const cx = w * (0.27 + i * 0.055), cy = h * (0.2 + j * 0.15) + (i % 2) * h * 0.075; x.strokeStyle = ln; x.lineWidth = 4; x.beginPath(); x.arc(cx, cy, 15, -1.1, 1.1); x.stroke(); x.strokeStyle = hi; x.lineWidth = 2; x.beginPath(); x.arc(cx - 3, cy, 15, -1.0, 1.0); x.stroke(); }
    x.strokeStyle = ln; x.lineWidth = 4; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(w * 0.8, h / 2); x.lineTo(w, h * (0.05 + i * 0.11)); x.stroke(); }
    x.beginPath(); x.arc(w * 0.22, h / 2, h * 0.34, -1.2, 1.2); x.stroke();
    x.fillStyle = ln; x.beginPath(); x.arc(w * 0.12, h * 0.38, 12, 0, TAU); x.fill(); x.fillStyle = hi; x.beginPath(); x.arc(w * 0.12, h * 0.38, 5, 0, TAU); x.fill();
    for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(w * (0.35 + i * 0.07), h * 0.02); x.lineTo(w * (0.37 + i * 0.07), h * 0.12); x.stroke(); x.beginPath(); x.moveTo(w * (0.35 + i * 0.07), h * 0.98); x.lineTo(w * (0.37 + i * 0.07), h * 0.88); x.stroke(); }
  });
  const fishW = (t, W) => Math.max(W * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.4) / 0.42, 2))), t > 0.74 ? W * (0.32 + Math.pow((t - 0.74) / 0.26, 1.2) * 0.62) : 0) + 0.001;
  function fishGeo(L, W, T) {
    const top = new THREE.PlaneGeometry(L, 2, 48, 20), p = top.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), yn = p.getY(i), t = x / L + 0.5; const w = fishW(t, W); let xx = x; if (t > 0.97) xx -= (1 - Math.abs(yn)) * L * 0.05; const body = t < 0.8 ? Math.sqrt(Math.max(0.18, 1 - Math.pow((t - 0.4) / 0.46, 2))) : 0.22; p.setXYZ(i, xx, yn * w, T * Math.sqrt(Math.max(0, 1 - yn * yn)) * body); }
    top.computeVertexNormals();
    const bot = top.clone(); bot.scale(1, 1, -1); const ix = bot.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } bot.computeVertexNormals();
    const m = merge([top, bot]); m.rotateX(-Math.PI / 2); return m;
  }
  const taiMat = () => mat('taiyaki', () => std({ map: fishTex(0), bumpMap: fishTex(1), bumpScale: 3, roughness: 0.4, envMapIntensity: 1.2 }));
  const castIron = () => mat('cast', () => std({ color: 0x5a524c, metalness: 0.55, roughness: 0.42, bumpMap: MD.powderTex('#777'), bumpScale: 1 }));
  function moldP(g, round) {
    add(g, mk(rbox(0.9, 0.14, 0.56, 0.03), castIron()), 0, 0.07);
    for (const s of [-1, 1]) { add(g, mk(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 8), M.iron()), s * 0.62, 0.11, 0).rotation.z = Math.PI / 2; add(g, mk(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 12), M.wood('#3a2416', '#1a0c06')), s * 0.86, 0.11, 0).rotation.z = Math.PI / 2; }
    const cav = mat('cav2', () => phys({ color: 0x2a2420, metalness: 0.4, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15, bumpMap: fishTex(1), bumpScale: 2 })), lip = castIron();
    if (round) { add(g, mk(new THREE.CylinderGeometry(0.2, 0.18, 0.012, 32), cav), 0, 0.143); const t = mk(new THREE.TorusGeometry(0.205, 0.016, 8, 36), lip); t.rotation.x = Math.PI / 2; add(g, t, 0, 0.145); }
    else { const m = mk(fishGeo(0.7, 0.2, 0.012), cav); m.scale.y = 0.4; add(g, m, 0, 0.143); const o = mk(fishGeo(0.74, 0.222, 0.02), lip); o.scale.y = 0.6; add(g, o, 0, 0.136); }
  }
  // 烤皮台（小炭爐＋鐵網）
  const netTex = () => tex('net', 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#ccc'; x.lineWidth = 3; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 16); x.lineTo(w, i * h / 16); x.stroke(); } });
  function toasterP(g) {
    add(g, mk(rbox(0.9, 0.14, 0.62, 0.04), mat('konroc', () => std({ color: 0xe2cfae, map: powderTex('#e8d6b4'), roughness: 0.92 }))), 0, 0.07);
    add(g, mk(rbox(0.78, 0.02, 0.5, 0.008), mat('emb2', () => std({ color: 0x2a0c04, emissive: 0xff5a1a, emissiveIntensity: 1.1, roughness: 1, emissiveMap: tex('embT', 256, 128, (x, w, h) => { x.fillStyle = '#200804'; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const px = R() * w, py = R() * h, r = 5 + R() * 14, gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(0.4, '#ff6a1a'); gr.addColorStop(1, 'rgba(40,8,0,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); } }) }))), 0, 0.135);
    const n = mk(new THREE.PlaneGeometry(0.8, 0.52), mat('netm', () => std({ map: netTex(), alphaMap: netTex(), alphaTest: 0.4, metalness: 0.6, roughness: 0.4, color: 0xcfcfcf, side: THREE.DoubleSide }))); n.rotation.x = -Math.PI / 2; add(g, n, 0, 0.16);
    for (const s of [-1, 1]) { add(g, mk(rbox(0.84, 0.02, 0.025, 0.008), M.iron()), 0, 0.155, s * 0.27); add(g, mk(rbox(0.025, 0.02, 0.56, 0.008), M.iron()), s * 0.41, 0.155, 0); }
  }
  // 和菓子刀（鋼刃＋木柄）放在砧板上
  function knife() { const g = G(); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.42, 0); sh.quadraticCurveTo(0.5, 0.005, 0.52, 0.03); sh.lineTo(0.5, 0.075); sh.lineTo(0, 0.075); sh.lineTo(0, 0); const bl = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 }); bl.rotateX(-Math.PI / 2); add(g, mk(bl, M.steel()), 0, 0.01, 0.04); add(g, mk(rbox(0.06, 0.05, 0.06, 0.01), M.brass()), -0.03, 0.03, 0); add(g, mk(rbox(0.28, 0.05, 0.06, 0.02), M.wood('#7a4a26', '#3a2010')), -0.2, 0.03, 0); return g; }
  function knifeP(g) { add(g, cuttingBoard(0.9, 0.5)); const k = knife(); k.rotation.y = 0.3; add(g, k, 0.0, 0.1, 0.04); }
  // 鍋子類
  function potP(g, kind) {
    if (kind === 'kuromitsu') { // 片口（有注口的小缽）裝黑蜜
      const g0 = g; g = G(); g0.add(g); g.userData.ut = 1; // 整個片口拿起來倒（2026/12/06）
      const b = bowl(0x2f2a2a, 0.26); add(g, b, 0, 0.2); add(g, mk(new THREE.ConeGeometry(0.05, 0.12, 12, 1, true), mat('spout', () => phys({ color: 0x2f2a2a, roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide }))), 0.28, 0.18, 0).rotation.z = Math.PI / 2 + 0.25;
      add(g, surface(0.23, M.syrup(0x1a0b05)), 0, 0.16); return;
    }
    if (kind === 'caramel') { // 銅製單柄鍋（整鍋拿起來淋，2026/12/06）
      const g0 = g; g = G(); g0.add(g); g.userData.ut = 1;
      add(g, mk(lathe([[0, 0], [0.24, 0], [0.27, 0.02], [0.28, 0.22], [0.295, 0.235], [0.27, 0.235], [0.26, 0.04], [0, 0.04]], 40), M.copper()));
      add(g, mk(rbox(0.42, 0.03, 0.05, 0.012), M.brass()), 0.47, 0.2, 0).rotation.z = 0.25;
      add(g, surface(0.255, M.syrup(0x7a3410)), 0, 0.16); add(g, surface(0.08, M.syrup(0xd98a3a, 0.5)), -0.08, 0.162, -0.06).scale.set(1.6, 1, 1); return;
    }
    if (kind === 'warabi') { // 雪平鍋＋木杓
      add(g, mk(lathe([[0, 0], [0.27, 0], [0.3, 0.02], [0.31, 0.22], [0.325, 0.235], [0.3, 0.235], [0.29, 0.04], [0, 0.04]], 40), mat('yukihira', () => std({ color: 0xd8d0c4, metalness: 0.85, roughness: 0.3}))));
      add(g, mk(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 10), M.wood('#a8764a', '#5a3818')), 0.5, 0.2, 0).rotation.z = Math.PI / 2 + 0.25;
      g.userData.liq = add(g, surface(0.28, liquid(0xd9cfb8, 0.3).clone()), 0, 0.16);
      const s = spatula(0.5); s.rotation.set(-1.0, -0.6, 0); add(g, s, -0.08, 0.38, 0.02); s.userData.ut = 1; g.userData.stir = s; g.userData.spat = s; return;
    }
    // 巧克力、糖漿：琺瑯鍋（兩耳）
    const c = kind === 'choco' ? 0x3a1a0e : 0xc8101c;
    add(g, mk(lathe([[0, 0], [0.26, 0], [0.29, 0.02], [0.3, 0.26], [0.315, 0.28], [0.29, 0.28], [0.28, 0.04], [0, 0.04]], 40), mat('enpot', () => std({ color: 0xf1ebe0, roughness: 0.2, envMapIntensity: 1.2 }))));
    add(g, mk(new THREE.TorusGeometry(0.312, 0.01, 6, 40), mat('enrim', () => std({ color: 0x24324f, roughness: 0.3 }))), 0, 0.28).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) add(g, mk(new THREE.TorusGeometry(0.05, 0.015, 6, 14, Math.PI), mat('enrim', () => std({ color: 0x24324f, roughness: 0.3 }))), s * 0.32, 0.22, 0).rotation.set(0, s > 0 ? 0 : Math.PI, 0);
    add(g, surface(0.28, M.syrup(c)), 0, 0.22);
    add(g, surface(0.07, M.syrup(new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.35).getHex(), 0.55)), -0.1, 0.223, -0.08).scale.set(1.8, 1, 1);
    const sp = spatula(0.46); sp.rotation.set(-1.05, 0.7, 0); add(g, sp, 0.08, 0.4, 0.05); sp.userData.ut = 1;
  }
  // 冷卻架：木台座＋一排插孔
  function rackP(g) { add(g, mk(rbox(1.5, 0.22, 0.5, 0.04), M.wood('#a8764a', '#6a4424', 'knot')), 0, 0.11); for (let i = 0; i < 3; i++) add(g, mk(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 14), mat('hole', () => std({ color: 0x2a160a }))), (i - 1) * 0.6, 0.222); add(g, mk(new THREE.PlaneGeometry(1.4, 0.4), M.paper()), 0, 0.006).rotation.x = -Math.PI / 2; }
  // 玻璃盅（有稜線、高腳）
  function glassBowlGeo(r, d) { const geo = lathe([[0, 0], [0.13, 0], [0.14, 0.02], [0.06, 0.04], [0.05, 0.09], [0.12, 0.11], [r * 0.7, d * 0.55], [r * 0.95, d * 0.92], [r, d], [r * 0.96, d], [r * 0.9, d * 0.92], [r * 0.66, d * 0.58], [0.1, 0.13], [0, 0.13]], 36); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x), r0 = Math.hypot(x, z); if (y > 0.1) { const k = 1 + 0.03 * Math.cos(12 * a); p.setX(i, Math.cos(a) * r0 * k); p.setZ(i, Math.sin(a) * r0 * k); } } geo.computeVertexNormals(); return geo; }
  function glassP(g) { add(g, mk(glassBowlGeo(0.38, 0.42), M.glass(), false)); }
  // 料理噴槍：瓦斯罐＋金屬噴頭
  function torchP(g) {
    const lab = tex('torchl', 256, 128, (x, w, h) => { x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(0, h * 0.35, w, h * 0.3); x.fillStyle = '#e8402a'; x.font = 'bold 36px sans-serif'; x.textAlign = 'center'; x.fillText('GAS', w / 2, h * 0.6); });
    add(g, mk(lathe([[0, 0], [0.09, 0], [0.1, 0.02], [0.1, 0.3], [0.085, 0.34], [0.03, 0.36], [0, 0.36]], 28), mat('can', () => phys({ map: lab, metalness: 0.4, roughness: 0.3, clearcoat: 0.6 }))));
    add(g, mk(rbox(0.12, 0.12, 0.16, 0.03), mat('thead', () => std({ color: 0x2b2826, roughness: 0.4 }))), 0, 0.42, 0);
    add(g, mk(new THREE.CylinderGeometry(0.025, 0.03, 0.22, 14), M.steel()), 0, 0.46, 0.16).rotation.x = Math.PI / 2;
    add(g, mk(rbox(0.03, 0.08, 0.04, 0.01), mat('trig', () => std({ color: 0xe8402a, roughness: 0.4 }))), 0, 0.34, 0.07);
  }
  // 羊羹模（不鏽鋼流し缶）
  function mouldP(g) { const s = M.steel(); add(g, mk(rbox(0.9, 0.02, 0.55, 0.008), s), 0, 0.01); for (const sz of [-1, 1]) add(g, mk(rbox(0.9, 0.14, 0.015, 0.006), s), 0, 0.08, sz * 0.27); for (const sx of [-1, 1]) add(g, mk(rbox(0.015, 0.14, 0.55, 0.006), s), sx * 0.44, 0.08, 0); }
  // 最中皮一疊
  function shellP(g) { add(g, mk(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 32), mat('kaishi', () => std({ color: 0xf8f2e2, roughness: 0.9 }))), 0, 0.01); for (let i = 0; i < 4; i++) { const s = shell(0.24, i % 2 === 0); s.rotation.y = i * 0.4; add(g, s, (i % 2) * 0.02, 0.05 + i * 0.07, 0); } }
  // 水果類
  function fruitP(g, kind) {
    if (kind === 'cherry') { add(g, plate(0.34, { rim: 0x8a1c16 })); for (let i = 0; i < 6; i++) { const c = cherry(1); c.rotation.y = i * 1.1; add(g, c, Math.cos(i * 1.05) * 0.14 * (i ? 1 : 0), 0.05, Math.sin(i * 1.05) * 0.12 * (i ? 1 : 0)); } return; }
    if (kind === 'apple') { add(g, zaru(0.4, 0.1)); [[0, 0.05, 0], [0.18, 0.04, 0.06], [-0.16, 0.04, 0.08], [0.03, 0.04, -0.17]].forEach(([x, y, z], i) => { const a = apple(0.95); a.rotation.set((R() - 0.5) * 0.4, i, (R() - 0.5) * 0.4); add(g, a, x, y, z); }); return; }
    if (kind === 'agar') { add(g, mk(rbox(0.6, 0.12, 0.5, 0.02), M.glass(), false), 0, 0.06); add(g, mk(new THREE.PlaneGeometry(0.56, 0.46), M.syrup(0xd9ecf2, 0.35)), 0, 0.1).rotation.x = -Math.PI / 2; for (let i = 0; i < 12; i++) { const c = agarCube(1); c.rotation.y = R(); add(g, c, -0.2 + (i % 4) * 0.13, 0.065 + (i > 7 ? 0.08 : 0), -0.14 + ((i / 4 | 0) % 3) * 0.13); } return; }
    // 綜合水果：陶缽裝橘瓣、奇異果、櫻桃
    add(g, bowl(0xe4dccb, 0.33), 0, 0.24);
    for (let i = 0; i < 6; i++) { const m = mikan(); m.rotation.set(-Math.PI / 2, i * 1.05, 0); add(g, m, Math.cos(i * 1.05) * 0.15, 0.2, Math.sin(i * 1.05) * 0.13); }
    for (let i = 0; i < 3; i++) { const k = kiwi(); k.rotation.set(0.5, 0, i * 0.6); add(g, k, -0.05 + i * 0.07, 0.25, 0.02 - i * 0.04); }
    add(g, cherry(1), 0.06, 0.24, -0.06);
  }
  // 冰淇淋桶（冰塊上的不鏽鋼桶＋冰淇淋杓）
  function iceP(g) {
    add(g, mk(lathe([[0, 0], [0.3, 0], [0.33, 0.02], [0.34, 0.3], [0.31, 0.3], [0.3, 0.04], [0, 0.04]], 40), M.steel()));
    const ic = mk(new THREE.CircleGeometry(0.3, 40), mat('icesur', () => phys({ color: 0xfbf0d2, roughness: 0.65, bumpMap: scoopBump(), bumpScale: 4 }))); ic.rotation.x = -Math.PI / 2; add(g, ic, 0, 0.27);
    add(g, scoop(0.1, 0xfbf0d2), -0.08, 0.33, 0.06);
    const sc = G(); add(sc, mk(new THREE.SphereGeometry(0.06, 16, 10, 0, TAU, 0, Math.PI / 2), M.steel())); add(sc, mk(new THREE.CylinderGeometry(0.015, 0.02, 0.3, 10), M.steel()), 0, 0.15, 0); sc.rotation.set(0.6, 0, -0.5); add(g, sc, 0.14, 0.38, -0.04);
  }
  function bananaP(g) { add(g, plate(0.4, { rim: 0x3d5f8f })); for (let i = 0; i < 5; i++) { const b = mk(bananaGeo(0.56, 0.06, 0.9), bananaMat()); const p = new THREE.Group(); b.rotation.z = -Math.PI / 2; b.position.set(0.28, 0, 0); p.add(b); p.rotation.set(0, (i - 2) * 0.22, 0.25 + (i % 2) * 0.06); add(g, p, -0.26, 0.08 + (i % 2) * 0.03, 0); } add(g, mk(new THREE.CylinderGeometry(0.04, 0.05, 0.12, 8), mat('bstem', () => std({ color: 0x5a5a28, roughness: 0.7 }))), -0.3, 0.12, 0).rotation.z = 1.2; }
  function stickP(g) { add(g, bambooCup(14, 0.32)); }

  // ================= 作業台上的半成品 =================
  const piece = {
    riceDough: () => dough(0.14, 0xfbf6ec, { sy: 0.62 }),
    flourDough: () => { const m = dough(0.19, 0xf0dcb0, { sy: 0.55 }); m.material = M.mochi(0xf0dcb0).clone(); m.userData.recolor = 1; return m; },
    anko: (r) => ankoLump(r || 0.1),
    leaf: () => { const m = mk(leafGeo(0.46, 0.26, 1.4), kashiwaMat()); return m; },
    chestnut: () => kuri(0.9),
    agar: () => { const g = G(); for (let i = 0; i < 4; i++) add(g, agarCube(0.9), (i % 2 - 0.5) * 0.1, (i / 2 | 0) * 0.09, 0).rotation.y = i * 0.3; g.children.forEach(c => c.userData.recolor = 1); return g; },
    warabi: () => { const g = G(); const m = dough(0.15, 0xd9cfb8, { sy: 0.5, mat: mat('warabid', () => phys({ color: 0xcdbf9e, roughness: 0.25, clearcoat: 0.7, transparent: true, opacity: 0.9 })) }); add(g, m); return g; },
    // 切好的三塊蕨餅：每塊外面一層黃豆粉，撒到多少就蓋多少
    warabiCut: () => { const g = G(); const wm = mat('warabicut', () => phys({ color: 0xcdbf9e, roughness: 0.22, clearcoat: 0.8, transparent: true, opacity: 0.9 })); g.userData.cubes = [0, 1, 2].map(i => { const geo = rbox(0.2, 0.15, 0.2, 0.055, 4); wobble(geo, 0.04, 6, sd++); const c = mk(geo, wm); c.rotation.y = i * 0.35 - 0.3; add(g, c, -0.3 + i * 0.3, 0.075, (i % 2 ? 0.05 : -0.04)); const cm = std({ map: powderTex('#d4a55a'), transparent: true, opacity: 0, depthWrite: false, roughness: 1 }); const cv = mk(geo, cm, false); cv.scale.setScalar(1.045); cv.visible = false; c.add(cv); c.userData.cv = cv; return c; }); return g; },
    castellaFrame: () => { const g = G(); const w = M.wood('#d8b98a', '#a07a48'); for (const s of [-1, 1]) { add(g, mk(rbox(0.94, 0.2, 0.04, 0.01), w), 0, 0.1, s * 0.27); add(g, mk(rbox(0.04, 0.2, 0.5, 0.01), w), s * 0.47, 0.1, 0); } add(g, mk(new THREE.PlaneGeometry(0.9, 0.5), M.paper()), 0, 0.005).rotation.x = -Math.PI / 2; const b = mk(rbox(0.9, 0.15, 0.5, 0.02), liquid(0xf6d870, 0.5).clone()); b.userData.bake = 0xd9a23a; add(g, b, 0, 0.08); return g; },
    puddingCup: () => { const g = G(); add(g, mk(lathe([[0, 0], [0.2, 0], [0.22, 0.02], [0.27, 0.28], [0.285, 0.3], [0.265, 0.3], [0.25, 0.28], [0.2, 0.03], [0, 0.03]], 40), mat('ramekin', () => std({ color: 0xf5f0e6, roughness: 0.2, envMapIntensity: 1.2 })))); const s = surface(0.25, liquid(0xf7e3a0, 0.2).clone()); s.userData.bake = 0xf2cf6e; add(g, s, 0, 0.26); return g; },
    caramel: () => { const s = pool(0.24, 0x7a3410); s.position.y = 0.002; const g = G(); add(g, s, 0, 0.262); return g; },
    cherry: () => cherry(1),
    pancake: () => mk(pancakeGeo(0.28), pancakeMat()),
    shell: () => shell(0.26, true),
    stick: () => mk(new THREE.CylinderGeometry(0.01, 0.014, 0.8, 8), mat('stick', () => std({ color: 0xe9d4a2, roughness: 0.6 }))),
    beans: () => beanPile(14, 0.07),
    fruitBits: () => { const g = G(); const m = mikan(); m.rotation.set(-Math.PI / 2, 0.4, 0); add(g, m, 0, 0.03); add(g, cherry(0.8), 0.07, 0, 0.02); return g; },
    ice: () => scoop(0.11, 0xfbf0d2),
    syrup: () => pool(0.1, 0x1a0b05, 0.9),
    fruitOnStick: (kind) => { const g = G(); let f; if (kind === 'apple') { f = mk(appleGeo(1), mat('applem', () => phys({ map: appleTex(), roughness: 0.25, clearcoat: 0.6 }))); add(g, f, 0, -0.14); const coat = mk(appleGeo(1.05), M.syrup(0xc8101c, 0.82)); coat.visible = false; add(g, coat, 0, -0.147); g.userData.coat = coat; } else { f = mk(bananaGeo(0.46, 0.058, 0.45), bananaMat()); add(g, f, 0, 0.0); const coat = mk(bananaGeo(0.46, 0.065, 0.45), M.syrup(0x3a1a0e)); const cp = coat.geometry.attributes.position; for (let i = 0; i < cp.count; i++) if (cp.getY(i) < -0.07) cp.setY(i, -0.07 + (cp.getY(i) + 0.07) * 0.02); coat.geometry.computeVertexNormals(); coat.visible = false; add(g, coat, 0, 0.0); g.userData.coat = coat; } return g; },
  };
  // ---------- 2026/12/06：調理缽、玻璃盅裡的料、羊羹液（作業台上看得到一步步做出來）----------
  function mixBowl() {
    const g = G(), m = mat('mixb', () => std({ color: 0xe9e0cc, roughness: 0.28, side: THREE.DoubleSide, map: M.ceramic().map }));
    add(g, mk(lathe([[0, 0], [0.19, 0], [0.22, 0.015], [0.3, 0.09], [0.34, 0.19], [0.355, 0.205], [0.34, 0.215], [0.322, 0.195], [0.285, 0.1], [0.2, 0.035], [0, 0.032]], 48), m));
    add(g, mk(new THREE.TorusGeometry(0.343, 0.011, 8, 48), mat('mixr', () => std({ color: 0x35598a, roughness: 0.25 }))), 0, 0.208).rotation.x = Math.PI / 2;
    const lm = phys({ color: 0xb9d8d4, roughness: 0.1, clearcoat: 0.9, transparent: true, opacity: 0.88, bumpMap: bubbleBump(), bumpScale: 0.4 });
    const l = mk(new THREE.CircleGeometry(0.285, 48), lm, false); l.rotation.x = -Math.PI / 2; add(g, l, 0, 0.1); l.visible = false;
    const sw = tex('swirl', 256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.lineWidth = 12 - k * 3; x.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 4.2 + k * 2.1, r = 14 + i * 1.6; x[i ? 'lineTo' : 'moveTo'](128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } x.stroke(); } });
    const s = mk(new THREE.CircleGeometry(0.27, 48), new THREE.MeshBasicMaterial({ map: sw, transparent: true, opacity: 0, depthWrite: false }), false); s.rotation.x = -Math.PI / 2; add(g, s, 0, 0.102);
    const sp = spatula(0.42); sp.rotation.set(-0.75, 0, -0.35); add(g, sp, 0.1, 0.22, 0.05); sp.visible = false;
    Object.assign(g.userData, { liq: l, swirl: s, spat: sp });
    return g;
  }
  const yokanMat = c => mat('yok' + c, () => phys({ color: c, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.1, sheen: 0.3 }));
  function yokanBlock(matcha) { const g = G(); add(g, mk(rbox(0.84, 0.12, 0.44, 0.016, 3), yokanMat(matcha ? 0x5e7f2e : 0x3d1512)), 0, 0.06); return g; }
  function glassBowl() { const g = G(); add(g, mk(glassBowlGeo(0.38, 0.42), M.glass(), false)); add(g, mk(new THREE.TorusGeometry(0.378, 0.008, 8, 56), mat('gbrim', () => std({ color: 0xe8f6ff, roughness: 0.12, emissive: 0x5c7480, transparent: true, opacity: 0.8 })), false), 0, 0.42).rotation.x = Math.PI / 2; return g; }
  // 餡蜜一樣料（位置＝成品裡的位置，作業台上裝到哪、成品就長那樣）
  function anmitsuPart(key) {
    const g = G(), Y = 0.24;
    if (key === 'syrup') add(g, pool(0.185, 0x4a2208, 0.8), 0, Y - 0.025);
    if (key === 'agar') for (let i = 0; i < 7; i++) add(g, agarCube(1), Math.cos(i * 0.9) * 0.18, Y + (i % 2) * 0.04, Math.sin(i * 0.9) * 0.16).rotation.set(R(), R(), 0);
    if (key === 'beans') add(g, beanPile(26, 0.12), 0.14, Y + 0.03, 0.12);
    if (key === 'an') add(g, ankoLump(0.1), -0.13, Y + 0.08, 0.06);
    if (key === 'fruit') { for (let i = 0; i < 3; i++) { const m = mikan(); m.rotation.set(-Math.PI / 2, 0.4 + i * 0.5, 0); add(g, m, 0.15 + i * 0.03, Y + 0.08, -0.1 + i * 0.05); } const kw = kiwi(); kw.rotation.set(0.5, 0, 0.3); add(g, kw, -0.12, Y + 0.08, -0.14); }
    if (key === 'ice') add(g, scoop(0.13, 0xfbf0d2), 0, Y + 0.14, 0);
    if (key === 'cherry') add(g, cherry(1), 0.02, Y + 0.25, 0.02);
    return g;
  }
  // 口味配料：抹茶粉一小撮／草莓丁
  function flavorBits(kind) {
    const g = G(), bs = [];
    for (let i = 0; i < (kind === 'matcha' ? 70 : 14); i++) { const a = R() * TAU, d = Math.sqrt(R()) * (kind === 'matcha' ? 0.1 : 0.09); bs.push(xf(kind === 'matcha' ? new THREE.SphereGeometry(0.011, 5, 4) : new THREE.IcosahedronGeometry(0.024, 0), { r: [R() * 3, R() * 3, 0], p: [Math.cos(a) * d, 0.012 + (0.1 - d) * 0.25 * R(), Math.sin(a) * d] })); }
    add(g, mk(merge(bs), kind === 'matcha' ? mat('fbm', () => std({ color: 0x7d9c3c, roughness: 0.95 })) : mat('fbb', () => phys({ color: 0xd4324a, roughness: 0.3, clearcoat: 0.7 })))); return g;
  }

  // 給半成品換顏色（抹茶粉拌進麵團等）
  function recolor(o, hex) { o.traverse(m => { if (m.isMesh && (m.userData.recolor || o.userData.recolor)) { m.material = m.material.clone(); m.material.color.set(hex); } }); }
  function bake(o, k) { o.traverse(m => { if (m.isMesh && m.userData.bake) m.material.color.lerp(new THREE.Color(m.userData.bake), k); }); }
  // 燒烤廚房：鯛魚模裡的麵糊、餡
  function moldFill(round, stage) { if (round) { const m = mk(new THREE.CylinderGeometry(0.19, 0.19, 0.03, 32), stage === 1 ? liquid(0xe8bc70, 0.2) : M.anko()); return m; } const m = mk(fishGeo(0.66, 0.18, stage === 1 ? 0.02 : 0.03), stage === 1 ? liquid(0xe8bc70, 0.2) : M.anko()); if (stage === 2) m.scale.set(0.7, 1, 0.6); return m; }

  // ================= 成品 =================
  function mkDish(k, o) {
    o = o || {}; const g = G();
    switch (k) {
      case 'kashiwa': { // 柏餅：對折成半月形的麻糬，柏葉從底下往上包（跟作業台上包好的同一個造型）
        const q = G(); q.add(kmochi(o.pink ? 0xf6c9d4 : 0xfbf4e6)); const lf = kleaf(); lf.userData.set(1); q.add(lf); q.scale.setScalar(0.7); q.position.z = 0.04; g.add(q);
        break;
      }
      case 'kurimanju': {
        if (o.v === 'tea') { // 茶饅頭：蒸的、霧面抹茶色、烙印「茶」
          const geo = lathe([[0, 0], [0.26, 0], [0.29, 0.03], [0.295, 0.08], [0.26, 0.16], [0.17, 0.225], [0.06, 0.25], [0, 0.252]], 36); wobble(geo, 0.025, 3, sd++);
          add(g, mk(geo, M.mochi(0x93a866)), 0, 0.01); add(g, brand('茶', 0.075), 0, 0.266);
        } else { // 栗饅頭：栗子形、刷蛋黃的亮面焦色、底部罌粟籽
          const geo = lathe([[0, 0], [0.22, 0], [0.26, 0.02], [0.28, 0.07], [0.265, 0.13], [0.21, 0.2], [0.13, 0.26], [0.05, 0.3], [0, 0.31]], 36, [0xf2dcaa, 0xf2dcaa, 0xf0d39a, 0xe2b066, 0xc98634, 0xa45a1c, 0x8a4614, 0x7e3f12, 0x7a3c10]); geo.scale(1, 1, 0.86); wobble(geo, 0.02, 3, sd++);
          add(g, mk(geo, mat('kurim', () => phys({ vertexColors: true, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.12 }))), 0, 0.01);
          const ps = []; for (let i = 0; i < 70; i++) { const a = R() * TAU, y = 0.03 + R() * 0.04; ps.push(xf(new THREE.SphereGeometry(0.006, 4, 3), { p: [Math.cos(a) * 0.275, y, Math.sin(a) * 0.275 * 0.86] })); } add(g, mk(merge(ps), mat('poppy', () => std({ color: 0x1c1a20, roughness: 0.6 }))), 0, 0.01);
        }
        break;
      }
      case 'monaka': { add(g, shell(0.3, false), 0, 0.045); const a = ankoMound(0.24, 0.05, 30); a.rotation.x = 0; add(g, a, 0, 0.08); add(g, shell(0.3, true), 0.01, 0.16, 0).rotation.z = 0.04; break; }
      case 'icemonaka': {
        const c = o.v === 'matcha' ? 0xb3cf7c : o.v === 'berry' ? 0xf4b3c2 : 0xfbf0d2;
        add(g, shell(0.3, false), 0, 0.045); if (o.an) add(g, ankoMound(0.23, 0.05, 30), 0, 0.08).rotation.x = 0; add(g, scoop(0.19, c), -0.03, 0.22, 0); if (o.two) add(g, scoop(0.16, o.v2 || 0xfbf0d2), 0.12, 0.33, 0.02);
        const t = shell(0.3, true); t.rotation.set(0.15, 0, 0.32); add(g, t, 0.12, 0.38, 0.02); break;
      }
      case 'dorayaki': {
        const b = mk(pancakeGeo(0.3), pancakeMat()); b.rotation.x = Math.PI; add(g, b, 0, 0.095);
        const a = ankoMound(0.27, 0.05, 40); a.scale.y = 1.4; add(g, a, 0, 0.09); const ring = mk(new THREE.TorusGeometry(0.265, 0.035, 10, 40), M.anko()); ring.rotation.x = Math.PI / 2; add(g, ring, 0, 0.12);
        add(g, mk(pancakeGeo(0.3), pancakeMat()), 0, 0.14); add(g, brand('銅', 0.08), 0.02, 0.237, 0.03);
        break;
      }
      case 'taiyaki': {
        if (o.v === 'imagawa') { const geo = lathe([[0, 0], [0.26, 0], [0.29, 0.02], [0.3, 0.075], [0.29, 0.135], [0.26, 0.155], [0.12, 0.16], [0, 0.16]], 36, [0xb8742e, 0xb8742e, 0xd9a050, 0xf0d199, 0xd9a050, 0xb8742e, 0xa8641e, 0xa05c1a]); add(g, mk(geo, pancakeMat()), 0, 0.01); add(g, brand('餡', 0.1), 0, 0.172); break; }
        const f = mk(fishGeo(0.7, 0.2, 0.075), taiMat()); add(g, f, 0, 0.09); break;
      }
      case 'castella': {
        const w = o.w || [0.25, 0.25, 0.25, 0.25], Lg = 0.92; let x = -Lg / 2;
        const side = mat('casside', () => std({ map: tex('cascut', 128, 256, (c, W, H) => { c.drawImage(crumbTex().image, 0, 0, W, H); c.fillStyle = '#8a4418'; c.fillRect(0, 0, W, H * 0.1); c.fillStyle = 'rgba(122,58,18,.5)'; c.fillRect(0, H * 0.13, W, H * 0.03); c.fillStyle = '#b07a3a'; c.fillRect(0, H * 0.86, W, H * 0.06); c.fillStyle = '#f8f2e4'; c.fillRect(0, H * 0.92, W, H * 0.08); }), roughness: 0.85 }));
        const topM = mat('castop2', () => phys({ color: 0x8a4216, roughness: 0.35, clearcoat: 0.5, map: powderTex('#7a3814') })), botM = M.paper();
        w.forEach(f => { const sw = Math.max(0.02, Lg * f - 0.03); const geo = new THREE.BoxGeometry(sw, 0.25, 0.36); const m = mk(geo, [side, side, topM, botM, side, side]); add(g, m, x + Lg * f / 2, 0.13, 0); x += Lg * f; });
        break;
      }
      case 'pudding': {
        add(g, plate(0.38), 0, 0);
        const cus = lathe([[0, 0], [0.29, 0], [0.3, 0.02], [0.28, 0.12], [0.25, 0.24], [0.235, 0.29], [0.205, 0.305], [0, 0.305]], 36); wobble(cus, 0.012, 4, sd++);
        add(g, mk(cus, mat('custard', () => phys({ color: 0xf3cf6b, roughness: 0.32, clearcoat: 0.5, bumpMap: bubbleBump(), bumpScale: 0.4 }))), 0, 0.03);
        const cc = o.torch ? 0x3a1404 : 0x6b2a0c; const cm = M.syrup(cc);
        add(g, mk(lathe([[0, 0.318], [0.2, 0.315], [0.236, 0.298], [0.247, 0.27], [0.244, 0.25], [0.236, 0.25], [0.234, 0.29], [0.2, 0.306], [0, 0.31]], 48), cm), 0, 0.03);
        
        if (o.cherry) { add(g, rosette(1), 0, 0.345); add(g, cherry(1), 0.01, 0.44, 0); }
        break;
      }
      case 'yokan': {
        add(g, lacquerTray(0.98, 0.5), 0, 0); const lf = sasa(0.95, 0.3); lf.rotation.y = 0.08; add(g, lf, 0, 0.046);
        const w = o.w || [0.25, 0.25, 0.25, 0.25], Lg = 0.86; let x = -Lg / 2; const mm = o.v === 'matcha' ? 0x5e7f2e : 0x3d1512;
        const ym = mat('yok' + mm, () => phys({ color: mm, roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.1, sheen: 0.3 }));
        w.forEach(f => { const sw = Math.max(0.02, Lg * f - 0.035); add(g, mk(rbox(sw, 0.16, 0.3, 0.012, 3), ym), x + Lg * f / 2, 0.13, 0); x += Lg * f; });
        break;
      }
      case 'warabi': {
        add(g, mk(rbox(0.82, 0.03, 0.46, 0.012), mat('dplate', () => phys({ color: 0x2b2622, roughness: 0.3, clearcoat: 0.7, map: MD.M.ceramic().map }))), 0, 0.015);
        const k0 = Math.max(0, Math.min(1, o.coat == null ? 1 : o.coat));
        const wm = mat('warabim2', () => phys({ color: 0xd9c8a0, roughness: 0.2, clearcoat: 0.9, transparent: true, opacity: 0.85, sheen: 0.5, sheenColor: new THREE.Color(0xfff0d0) }));
        const km = mat('kinakoc' + Math.round(k0 * 4), () => std({ map: powderTex('#d4a55a'), alphaMap: tex('kcov' + Math.round(k0 * 4), 128, 128, (c, W, H) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); const kk = Math.round(k0 * 4) / 4, v = kk * 200 | 0; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { c.fillStyle = R() < kk ? '#fff' : '#000'; c.fillRect(R() * W, R() * H, 3, 3); } }), transparent: true, roughness: 1 }));
        for (let i = 0; i < 3; i++) { const geo = rbox(0.2, 0.15, 0.2, 0.055, 4); wobble(geo, 0.04, 6, sd++); const c = mk(geo, wm); c.rotation.y = i * 0.35; add(g, c, -0.24 + i * 0.24, 0.11, (i % 2 ? 0.04 : -0.03)); const cv = mk(geo, km, false); cv.scale.setScalar(1.025); c.add(cv); }
        add(g, pool(0.12, 0x1a0b05), 0.26, 0.032, 0.13);
        const sp = []; for (let i = 0; i < 40; i++) sp.push(xf(new THREE.SphereGeometry(0.008, 4, 3), { p: [(R() - 0.5) * 0.7, 0.034, (R() - 0.5) * 0.38] })); add(g, mk(merge(sp), M.powder('#d4a55a')));
        break;
      }
      case 'anmitsu': {
        add(g, glassBowl(), 0, 0);
        const p = o.parts || ['agar', 'beans', 'fruit', 'an', 'ice', 'syrup'], has = x => p.indexOf(x) >= 0;
        ['syrup', 'agar', 'beans', 'an', 'fruit', 'ice'].forEach(k => { if (has(k)) g.add(anmitsuPart(k)); });
        if (has('ice') || has('an')) g.add(anmitsuPart('cherry'));
        break;
      }
      case 'chocobanana': {
        const apple0 = o.fruit === 'apple', choco = o.coat !== 'syrup';
        add(g, mk(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 32), mat('dois', () => std({ color: 0xfbf6ea, roughness: 0.9, map: tex('doily', 128, 128, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(200,180,150,.6)'; for (let r = 10; r < 64; r += 8) { x.beginPath(); x.arc(64, 64, r, 0, TAU); x.stroke(); } }) }))), 0, 0.02);
        add(g, mk(new THREE.CylinderGeometry(0.011, 0.014, 0.6, 8), mat('stick', () => std({ color: 0xe9d4a2, roughness: 0.6 }))), 0, 0.32);
        if (apple0) {
          add(g, mk(appleGeo(1), mat('applem', () => phys({ map: appleTex(), roughness: 0.25, clearcoat: 0.6 }))), 0, 0.44);
          add(g, mk(appleGeo(1.05), choco ? M.syrup(0x3a1a0e) : M.syrup(0xc8101c, 0.8)), 0, 0.433);
          add(g, pool(0.12, choco ? 0x3a1a0e : 0xc8101c, choco ? null : 0.85), 0, 0.445);
        } else {
          const by = 0.62; add(g, mk(bananaGeo(0.52, 0.06, 0.45), bananaMat()), 0, by);
          const thick = o.coatQ === 0 ? 0.074 : 0.066; const coat = mk(bananaGeo(0.52, thick, 0.45), choco ? M.syrup(0x3a1a0e) : M.syrup(0xc8101c, 0.85)); const cp = coat.geometry.attributes.position; for (let i = 0; i < cp.count; i++) if (cp.getY(i) < -0.08) cp.setY(i, -0.08 + (cp.getY(i) + 0.08) * 0.02); coat.geometry.computeVertexNormals(); add(g, coat, 0, by);
          const dr = []; for (let i = 0; i < 5; i++) dr.push(xf(new THREE.CapsuleGeometry(0.012, 0.03 + R() * 0.04, 3, 8), { p: [Math.cos(i * 1.3) * 0.055 + 0.01, by - 0.1, Math.sin(i * 1.3) * 0.055] })); add(g, mk(merge(dr), choco ? M.syrup(0x3a1a0e) : M.syrup(0xc8101c, 0.85)));
        }
        if (o.sprinkle) add(g, sprinkles(70, apple0 ? 0.36 : 0.15, apple0 ? 0.62 : 0.56, apple0 ? 0.76 : 0.88), apple0 ? 0 : 0.03, 0);
        break;
      }
    }
    return g;
  }

  // 暫放架：兩層木製番重，三張懷紙標出位置
  function holdP(g) {
    const w = M.wood('#c9a064', '#8a6034');
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, mk(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 10), M.wood('#7a4a26', '#3a2010')), sx * 0.72, 0.08, sz * 0.24);
    add(g, mk(rbox(1.6, 0.035, 0.6, 0.012), w), 0, 0.17);
    for (const sz of [-1, 1]) add(g, mk(rbox(1.6, 0.07, 0.03, 0.01), w), 0, 0.2, sz * 0.29);
    for (const sx of [-1, 1]) add(g, mk(rbox(0.03, 0.07, 0.6, 0.01), w), sx * 0.79, 0.2, 0);
    const pap = mat('kaishi2', () => std({ color: 0xfbf6ea, roughness: 0.9, side: THREE.DoubleSide, map: tex('kaishiT', 128, 128, (x, W, H) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(200,170,130,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, H * 0.85); x.lineTo(W, H * 0.6); x.stroke(); x.fillStyle = 'rgba(214,92,110,.55)'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(W * 0.78 + Math.cos(i * 1.26) * 9, H * 0.22 + Math.sin(i * 1.26) * 9, 6, 9, i * 1.26, 0, TAU); x.fill(); } }) }));
    [-0.5, 0, 0.5].forEach((x, i) => { const p = mk(new THREE.PlaneGeometry(0.36, 0.36), pap, false); p.rotation.set(-Math.PI / 2, 0, (i - 1) * 0.12 + 0.785); add(g, p, x, 0.19, 0); });
    ghost(g, new THREE.BoxGeometry(1.7, 0.3, 0.7)).position.y = 0.15; // 2026/12/05：矮一點，不要蓋住後排蒸籠的點擊範圍
  }
  // 冷卻台：木座上一個不鏽鋼網架
  function coolP(g) {
    add(g, mk(rbox(1.1, 0.06, 0.8, 0.02), M.wood('#a8764a', '#6a4424')), 0, 0.03);
    const s = M.steel(), ws = [];
    for (let i = 0; i < 11; i++) ws.push(xf(new THREE.CylinderGeometry(0.007, 0.007, 0.7, 5), { r: [Math.PI / 2, 0, 0], p: [-0.45 + i * 0.09, 0.17, 0] }));
    for (const z of [-0.33, 0.33, 0]) ws.push(xf(new THREE.CylinderGeometry(0.009, 0.009, 0.96, 5), { r: [0, 0, Math.PI / 2], p: [0, 0.165, z] }));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) ws.push(xf(new THREE.CylinderGeometry(0.01, 0.01, 0.1, 5), { p: [sx * 0.47, 0.11, sz * 0.33] }));
    add(g, mk(merge(ws), s, false));
    ghost(g, new THREE.BoxGeometry(1.1, 0.4, 0.8)).position.y = 0.2;
  }
  // ================= 包的動作（2026/12/06 使用者看四格樣圖後同意）：柏餅壓皮→放餡→對折→包葉；饅頭放餡→收口 =================
  function surf(nu, nv, f, m) { const g = new THREE.PlaneGeometry(1, 1, nu, nv); g.userData.f = f; reshape(g, f); return mk(g, m); }
  function reshape(g, f) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const q = f(uv.getX(i), uv.getY(i)); p.setXYZ(i, q[0], q[1], q[2]); } p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
  const skin = c => mat('skin' + c, () => { const m = M.mochi(c).clone(); m.side = THREE.DoubleSide; m.map = powderTex('#ffffff'); m.bumpScale = 1.4; return m; });
  const KR = 0.46, KZ = 0.38, KH = 0.2;
  const knz = (a, b) => 0.007 * Math.sin(a * 17 + b * 9) + 0.004 * Math.sin(a * 31 - b * 23);
  const kwob = a => 1 + 0.025 * Math.sin(a * 5) + 0.015 * Math.sin(a * 11);
  const kth = t => 0.062 * Math.sqrt(Math.max(0, 1 - Math.pow(t, 4))) + 0.016;
  function ksoft(w, h, z, a) {
    const m = mat('kso' + a, () => new THREE.MeshBasicMaterial({ map: tex('kso', 128, 128, x => { const r = x.createRadialGradient(64, 64, 30, 64, 64, 63); r.addColorStop(0, 'rgba(70,32,12,1)'); r.addColorStop(1, 'rgba(70,32,12,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); }), transparent: true, opacity: a, depthWrite: false }));
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.rotation.x = -Math.PI / 2; q.position.set(0, 0.001, z); q.raycast = () => {}; return q;
  }
  // 圓皮：有厚度、邊緣圓潤、微不規則；half＝只留後半片
  function kdisk(half, c) {
    const g = G(), m = skin(c);
    for (const top of [1, 0]) { const x = surf(72, 14, (u, t) => { const a = half ? Math.PI + u * Math.PI : u * Math.PI * 2, k = kwob(a), px = Math.cos(a) * KR * t * k, z = Math.sin(a) * KZ * t * k; return [px, top ? kth(t) + knz(px, z) : 0.003, z]; }, m); x.userData.recolor = 1; g.add(x); }
    const rim = new THREE.CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => { const a = (half ? Math.PI : 0) + i / 48 * Math.PI * (half ? 1 : 2), k = kwob(a); return new V3(Math.cos(a) * KR * k * 0.992, 0.012, Math.sin(a) * KZ * k * 0.992); }), !half);
    const r = mk(new THREE.TubeGeometry(rim, 96, 0.012, 8, !half), m); r.userData.recolor = 1; g.add(r); g.add(half ? ksoft(1.16, 0.66, -0.13, 0.5) : ksoft(1.14, 0.98, 0.03, 0.45)); return g;
  }
  // 上半片：th＝翻過去的角度 0～PI；翻到底是半月形、邊緣捏合
  function kflapF(th, thick) {
    return (u, s) => {
      const x = (u * 2 - 1) * KR * 0.995, w = Math.sqrt(Math.max(0, 1 - Math.pow((u * 2 - 1) * 0.995, 2))), a0 = Math.atan2(w, u * 2 - 1), L = KZ * w * kwob(a0);
      const n = 24; let z = 0, y = 0.062;
      for (let i = 0; i < Math.round(s * n); i++) { const a = th * (0.55 + 0.65 * i / n); z += Math.cos(a) * L / n; y += Math.sin(a) * L / n; }
      const close = Math.max(0, (th / Math.PI - 0.55) / 0.45), al = s * Math.PI;
      const cz = -L * 0.5 * (1 - Math.cos(al)) + 0.085 * Math.sin(al) * Math.pow(1 - s, 1.2) * Math.sqrt(w);
      const cy = 0.004 + 0.02 * s + (KH + 0.012 - thick) * Math.pow(w, 0.65) * Math.pow(Math.max(0, Math.sin(al)), 0.62);
      z += (cz - z) * close; y += (cy - y) * close;
      return [x, Math.max(0.004, y - thick * (1 - close) + knz(x, z)), z];
    };
  }
  function kflap(c) { const g = G(), m = surf(60, 28, kflapF(0.001, 0), skin(c)); m.userData.recolor = 1; g.add(m); g.userData.set = th => reshape(m.geometry, kflapF(Math.max(0.001, th), 0)); return g; }
  // 捏合的邊：圓圓的一道收口，蓋住上下兩片的交界
  function kseam(c) {
    const pts = Array.from({ length: 33 }, (_, i) => { const a = Math.PI + i / 32 * Math.PI, k = kwob(a); return new V3(Math.cos(a) * KR * k * 0.985, 0.024, Math.sin(a) * KZ * k * 0.985); });
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.024, 10, false), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, 0.024 + (p.getY(i) - 0.024) * (0.8 + 0.3 * Math.abs(Math.sin(p.getX(i) * 52))));
    geo.computeVertexNormals(); const m = mk(geo, skin(c)); m.userData.recolor = 1; return m;
  }
  // 紅豆餡球（圓頂、看得到豆粒、底下一圈接觸陰影）
  function kanko(s) {
    const g = G(), geo = new THREE.SphereGeometry(0.14, 40, 26), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.05 * Math.sin(x * 47 + z * 31) * Math.sin(y * 41 + x * 19); p.setXYZ(i, x * k * 1.28, Math.max(-0.012, y * k * 0.78), z * k * 0.9); }
    geo.computeVertexNormals(); add(g, mk(geo, M.anko()), 0, 0.012);
    const bs = []; for (let i = 0; i < 30; i++) { const u = i * 2.4, v = Math.sqrt((i + 0.5) / 30) * 1.3; bs.push(xf(new THREE.SphereGeometry(0.017, 8, 6), { s: [1.35, 0.8, 0.9], r: [i % 3, i % 7, 0], p: [Math.sin(v) * Math.cos(u) * 0.172, 0.012 + Math.cos(v) * 0.108, Math.sin(v) * Math.sin(u) * 0.121] })); }
    add(g, mk(merge(bs), M.bean()));
    const sh = mat('ksh', () => new THREE.MeshBasicMaterial({ map: tex('ksh', 128, 128, x => { const r = x.createRadialGradient(64, 64, 22, 64, 64, 63); r.addColorStop(0, 'rgba(60,25,10,.55)'); r.addColorStop(1, 'rgba(60,25,10,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false }));
    const q = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.34), sh); q.rotation.x = -Math.PI / 2; q.position.y = 0.004; q.raycast = () => {}; g.add(q);
    g.scale.setScalar(s || 1); return g;
  }
  // 柏葉：w＝0 平鋪（墊在底下，前段朝玩家），w＝1 往上包住麻糬
  const LF = new THREE.CatmullRomCurve3([[0, 0.05, -0.55], [0, 0.012, -0.39], [0, 0.012, -0.13], [0, 0.02, 0.07], [0, 0.11, 0.115], [0, 0.23, 0.055], [0, 0.285, -0.09], [0, 0.29, -0.19], [0, 0.268, -0.26]].map(a => new V3(...a)), false, 'centripetal');
  const LFL = LF.getLength();
  function kleafF(w) {
    return (t, v) => {
      const p = LF.getPointAt(Math.min(1, Math.max(0, t))), s = (v - 0.5) * 2;
      const hw = 0.3 * Math.pow(Math.sin(Math.PI * (t * 0.95 + 0.025)), 0.65) * (1 + 0.11 * Math.abs(Math.sin(t * Math.PI * 9)) - 0.05), x = s * hw;
      const up = Math.min(1, Math.max(0, (t - 0.5) / 0.25)), q = x / 0.46;
      let y = p.y + 0.35 * x * x * (1 - up) - up * 0.22 * q * q, z = p.z - up * 0.06 * q * q;
      const fz = -0.55 + t * LFL, fy = 0.008 + 0.3 * x * x, front = Math.max(0, t - 0.4);
      y = fy + (y - fy) * w + Math.sin(Math.PI * w) * front * 0.22; z = fz + (z - fz) * w;
      return [x, Math.max(0.005, y + 0.006 * Math.sin(t * 38) * Math.abs(s)), z];
    };
  }
  function kleaf() { const g = G(), m = surf(60, 22, kleafF(0), kashiwaMat()); g.add(m); g.userData.set = w => reshape(m.geometry, kleafF(w)); return g; }
  // 包好的柏餅（作業台、蒸籠、展示櫃、點單小圖都用這一個）
  function kmochi(c) { const g = G(); g.add(kdisk(true, c)); const f = kflap(c); f.userData.set(Math.PI); g.add(f); g.add(kseam(c)); return g; }
  // 饅頭收口：w＝0 攤開的圓皮，w＝1 皮從四周往上收、在頂端捏起來
  function mwrapF(w) {
    return (u, t) => {
      const a = u * Math.PI * 2, k = kwob(a), fr = 0.34 * t * k, fy = 0.008 + 0.045 * Math.sqrt(Math.max(0, 1 - t * t * t));
      const ph = t * Math.PI, pleat = 1 + 0.07 * Math.sin(a * 11) * Math.pow(t, 3);
      const cr = (0.255 * Math.pow(Math.max(0, Math.sin(ph)), 0.75) + 0.014 * t) * pleat * k, cy = 0.012 + 0.125 * (1 - Math.cos(ph)) + (t > 0.93 ? (t - 0.93) * 0.35 : 0);
      const e = Math.min(1, Math.max(0, w * 1.6 - (1 - t) * 0.6)), r = fr + (cr - fr) * e, y = fy + (cy - fy) * e + Math.sin(Math.PI * w) * t * t * 0.07;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    };
  }
  function mwrap(c) { const g = G(), m = surf(88, 30, mwrapF(0), skin(c)); m.userData.recolor = 1; g.add(m); g.userData.set = w => reshape(m.geometry, mwrapF(w)); return g; }

  return { mixBowl, yokanBlock, glassBowl, anmitsuPart, flavorBits, agarCube, kdisk, kflap, kseam, kanko, kleaf, mwrap, holdP, coolP, mkDish, bowlP, jarP, boardP, trashP, steamerP, ovenP, panP, moldP, toasterP, knifeP, potP, rackP, glassP, torchP, mouldP, shellP, fruitP, iceP, bananaP, stickP,
    leafStack: g => { for (let i = 0; i < 5; i++) { const l = mk(leafGeo(0.62, 0.42, 0.5), kashiwaMat()); l.rotation.y = i * 0.55; add(g, l, 0, 0.03 + i * 0.03, 0); } },
    chestnutBowl: g => { add(g, bowl(0x2f4a5a, 0.3), 0, 0.22); add(g, surface(0.26, M.syrup(0xe8b850, 0.75)), 0, 0.15); for (let i = 0; i < 6; i++) { const k = kuri(1); k.rotation.set(R() * 0.5, i, R() * 0.5); add(g, k, Math.cos(i * 1.05) * 0.13 * (i ? 1 : 0), 0.13, Math.sin(i * 1.05) * 0.11 * (i ? 1 : 0)); } },
    plateP: (g, r) => add(g, plate(r || 0.45)),
    piece, recolor, bake, moldFill, pancakeGeo, pancakeMat, shell, ankoLump, cherry, scoop };
}
