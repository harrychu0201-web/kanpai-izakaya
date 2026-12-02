/* 和果子屋 3D 試作（2026-12-02）— 獨立頁面 dev/wagashi3d/wagashi.html，不在遊戲裡、不碰存檔。
   玩法：客人站在展示櫃後面點單；玩家在前面的工作台「真的動手做」，做好的放進展示櫃，點展示櫃裡的和菓子交給客人。
   四道：三色糰子（照順序串粉白綠）、醬油糰子（三顆白 → 炭火烤到金黃 → 點起來沾醬）、草莓大福（餅皮→紅豆→草莓→點三下包起來）、
   抹茶（茶碗→抹茶粉→熱水→手指左右刷）。展示櫃裡放太久：麻糬會變硬、抹茶會變涼，賣半價。
   客人是遊戲原本的 2D 動漫立繪（img/*-ok/happy/worry/angry/walk），和菓子與店面是 three.js。 */
import * as THREE from 'three';

const PRICE = { sanshoku: 120, mitarashi: 140, daifuku: 220, matcha: 180 };
const NAME = { sanshoku: '三色糰子', mitarashi: '醬油糰子', daifuku: '草莓大福', matcha: '抹茶' };
const DAY_LEN = 150, CASE_N = 6, PATIENCE = 48, HARDEN = 55, COOL = 28;
const OUT = 0x3a2416;
const COL = { pink: 0xf6a9bd, white: 0xfbf6ec, green: 0x9fc77a };

export function start(canvas, opt) {
  opt = opt || {};
  const root = opt.root || document.body;
  const CH = opt.chars || {};
  const charNames = Object.keys(CH).filter(k => CH[k].ok && CH[k].walk);
  const rnd = opt.test ? mulberry(7) : Math.random;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3e3c8);
  const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 60);

  // ---------- 材質工具 ----------
  const grad = (() => { const d = new Uint8Array([90, 170, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.needsUpdate = true; t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
  const toon = (c, o) => new THREE.MeshToonMaterial(Object.assign({ color: c, gradientMap: grad }, o || {}));
  const olMat = new THREE.MeshBasicMaterial({ color: OUT, side: THREE.BackSide });
  function ol(m, s) { const o = new THREE.Mesh(m.geometry, olMat); o.scale.setScalar(s || 1.07); o.raycast = () => {}; m.add(o); return m; }
  function mesh(g, m, sh) { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; }
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  const woodTex = (a, b, n) => canvasTex(512, 128, (x, w, h) => {
    x.fillStyle = a; x.fillRect(0, 0, w, h);
    for (let i = 0; i < (n || 40); i++) { x.strokeStyle = b; x.globalAlpha = 0.15 + Math.random() * 0.25; x.lineWidth = 1 + Math.random() * 3; x.beginPath(); const y = Math.random() * h; x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + Math.sin(k + i) * 4); x.stroke(); }
    x.globalAlpha = 1;
  });

  // ---------- 店面 ----------
  const hemi = new THREE.HemisphereLight(0xfff3e0, 0x9a7458, 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe7c4, 1.6); sun.position.set(-4, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 5, bottom: -4, near: 1, far: 25 }); sun.shadow.bias = -0.0015; scene.add(sun);

  const floor = mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshLambertMaterial({ map: woodTex('#b98a5e', '#6b4429', 70) }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -1); scene.add(floor);
  // 後牆：障子＋木柱
  const shoji = canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = '#efe2c8'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#fbf4e6';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) x.fillRect(i * w / 8 + 6, j * h / 4 + 6, w / 8 - 12, h / 4 - 12);
    x.fillStyle = '#7a4f2e'; x.fillRect(0, h - 70, w, 70); x.fillRect(0, 0, w, 16);
    for (let i = 0; i <= 4; i++) x.fillRect(i * w / 4 - 8, 0, 16, h);
  });
  const wall = mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshLambertMaterial({ map: shoji }), false); wall.position.set(0, 3, -2.8); scene.add(wall);
  // 暖簾
  const noren = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#3f4f86'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2f3c6b'; for (let i = 1; i < 4; i++) x.fillRect(i * w / 4 - 3, 40, 6, h);
    x.fillStyle = '#fff6e6'; x.font = 'bold 96px "Hiragino Mincho ProN","Noto Serif TC",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('和 菓 子', w / 2, h / 2 + 6);
    x.beginPath(); x.arc(w / 2, 34, 18, 0, 7); x.fill();
  });
  const nrn = mesh(new THREE.PlaneGeometry(4.2, 1.1), new THREE.MeshLambertMaterial({ map: noren, side: THREE.DoubleSide }), false);
  nrn.position.set(0, 3.95, -2.7); scene.add(nrn);
  const rod = mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.6, 8), toon(0x5b3a22)); rod.rotation.z = Math.PI / 2; rod.position.set(0, 4.52, -2.68); scene.add(rod);
  // 提燈
  function lantern(x) {
    const g = new THREE.Group();
    const b = ol(mesh(new THREE.SphereGeometry(0.36, 20, 14), toon(0xe84a3c, { emissive: 0x7a1a0a, emissiveIntensity: 0.6 })), 1.05); b.scale.y = 1.25; g.add(b);
    const c1 = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 14), toon(0x2a1810)); c1.position.y = 0.46; g.add(c1);
    const c2 = c1.clone(); c2.position.y = -0.46; g.add(c2);
    g.position.set(x, 3.4, -2.4); scene.add(g); return g;
  }
  const lans = [lantern(-4.9), lantern(4.9)];
  // 後方櫃子上的擺飾
  const shelf = mesh(new THREE.BoxGeometry(3, 0.12, 0.5), toon(0x7a4f2e)); shelf.position.set(-4.6, 2.5, -2.55); scene.add(shelf);
  for (let i = 0; i < 3; i++) { const jar = ol(mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.42, 16), toon([0x5f7f4f, 0xc9a96e, 0x8a4a3a][i])), 1.06); jar.position.set(-5.4 + i * 0.6, 2.77, -2.5); scene.add(jar); }

  // 客人站的位置（展示櫃後面）
  const SLOT_X = [-2.6, 0, 2.6];
  // 展示櫃
  const caseG = new THREE.Group(); scene.add(caseG);
  const cab = mesh(new THREE.BoxGeometry(8.6, 1.0, 1.2), new THREE.MeshToonMaterial({ map: woodTex('#9b6a42', '#5a3820'), gradientMap: grad })); cab.position.set(0, 0.5, -0.45); caseG.add(cab);
  const shelfTop = mesh(new THREE.BoxGeometry(8.4, 0.06, 1.05), toon(0xf7efe1)); shelfTop.position.set(0, 1.03, -0.45); caseG.add(shelfTop);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.75, 1.05), new THREE.MeshPhongMaterial({ color: 0xcfe9f2, transparent: true, opacity: 0.1, shininess: 120, depthWrite: false }));
  glass.position.set(0, 1.43, -0.45); glass.raycast = () => {}; caseG.add(glass);
  const frameM = toon(0x6b4429);
  for (const [w, h, d, x, y, z] of [[8.6, 0.06, 0.08, 0, 1.82, 0.08], [8.6, 0.06, 0.08, 0, 1.82, -0.98], [0.08, 0.8, 0.08, -4.3, 1.43, 0.08], [0.08, 0.8, 0.08, 4.3, 1.43, 0.08], [0.08, 0.8, 0.08, 0, 1.43, 0.08]]) {
    const f = mesh(new THREE.BoxGeometry(w, h, d), frameM); f.position.set(x, y, z); caseG.add(f);
  }
  const CASE_X = [-3.45, -2.1, -0.75, 0.75, 2.1, 3.45];
  const caseSlots = CASE_X.map((x, i) => {
    const plate = ol(mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.05, 24), toon(0xfdfaf3)), 1.04);
    plate.position.set(x, 1.09, -0.35); plate.userData.act = 'case'; plate.userData.i = i; caseG.add(plate);
    return { plate, item: null };
  });
  // 工作台
  const bench = mesh(new THREE.BoxGeometry(10.2, 0.3, 2.8), new THREE.MeshToonMaterial({ map: woodTex('#d9b07c', '#9a6a3e', 50), gradientMap: grad }));
  bench.position.set(0, 0.85, 1.95); scene.add(bench);
  const BY = 1.0; // 工作台台面高度

  const pickables = [];
  function pickable(o, act, extra) { o.userData.act = act; Object.assign(o.userData, extra || {}); pickables.push(o); return o; }
  caseSlots.forEach(s => pickables.push(s.plate));
  function label(text, x, z, w, back) {
    const t = canvasTex(256, 64, (c, W, H) => { c.fillStyle = '#fff8ea'; rr(c, 4, 4, W - 8, H - 8, 18); c.fill(); c.lineWidth = 5; c.strokeStyle = '#3a2416'; c.stroke(); c.fillStyle = '#3a2416'; c.font = 'bold 44px "Noto Sans TC",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2 + 2); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w || 0.8, (w || 0.8) / 4), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
    if (back) { m.rotation.x = -0.35; m.position.set(x, BY + 0.62, z); } else { m.rotation.x = -1.05; m.position.set(x, BY + 0.02, z); } m.raycast = () => {}; scene.add(m); return m;
  }

  // ---- 食材區（後排） ----
  const ZB = 0.98, ZF = 2.35;
  function bowl(color, r) {
    const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * (r || 0.34) + 0.02, -Math.cos(a) * (r || 0.34) * 0.7)); }
    const g = mesh(new THREE.LatheGeometry(pts, 28), toon(color, { side: THREE.DoubleSide })); return ol(g, 1.05);
  }
  function station(act, x, z, build, lbl) {
    const g = new THREE.Group(); g.position.set(x, BY, z); build(g); scene.add(g);
    pickable(g, act); if (lbl) g.userData.lbl = z > 1.5 ? label(lbl, x, z + 0.62, 0.86) : label(lbl, x, z - 0.47, 0.74, true);
    g.userData.base = g.position.clone(); return g;
  }
  const S = {};
  S.skewer = station('skewer', -4.35, ZB, g => {
    const cup = ol(mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.4, 16), toon(0x6f8f5a)), 1.06); cup.position.y = 0.2; g.add(cup);
    for (let i = 0; i < 6; i++) { const s = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 5), toon(0xe8cf9a)); s.position.set((i % 3 - 1) * 0.06, 0.55, (i / 3 | 0) * 0.06 - 0.03); s.rotation.z = (i - 2.5) * 0.06; g.add(s); }
  }, '竹籤');
  for (const [k, x, lb] of [['pink', -3.62, '粉'], ['white', -2.92, '白'], ['green', -2.22, '綠']]) {
    S[k] = station('dough', x, ZB, g => {
      const b = bowl(0xd9cbb5, 0.33); b.position.y = 0.24; g.add(b);
      for (let i = 0; i < 5; i++) { const d = ol(mesh(new THREE.SphereGeometry(0.11, 16, 12), toon(COL[k])), 1.08); const a = i * 1.3; d.position.set(Math.cos(a) * 0.14 * (i ? 1 : 0), 0.2 + (i ? 0 : 0.06), Math.sin(a) * 0.12 * (i ? 1 : 0)); d.scale.y = 0.85; g.add(d); }
    }, lb + '白玉');
    S[k].userData.c = k;
  }
  S.skin = station('skin', 0.3, ZB, g => {
    for (let i = 0; i < 4; i++) { const d = ol(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.035, 26), toon(0xfdfbf6)), 1.05); d.position.y = 0.03 + i * 0.045; d.rotation.y = i; g.add(d); }
  }, '餅皮');
  S.anko = station('anko', 1.08, ZB, g => {
    const b = bowl(0x2f2a2a, 0.32); b.position.y = 0.23; g.add(b);
    const a = mesh(new THREE.SphereGeometry(0.27, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(0x5a2622)); a.scale.y = 0.4; a.position.y = 0.2; g.add(a);
  }, '紅豆餡');
  S.berry = station('berry', 1.86, ZB, g => {
    const b = ol(mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.2, 8), toon(0xc9a467)), 1.05); b.position.y = 0.1; g.add(b);
    for (let i = 0; i < 5; i++) { const s = mkBerry(); s.position.set(Math.cos(i * 1.3) * 0.15 * (i ? 1 : 0), 0.28, Math.sin(i * 1.3) * 0.12 * (i ? 1 : 0)); s.rotation.z = (i - 2) * 0.4; g.add(s); }
  }, '草莓');
  S.tin = station('tin', 3.05, ZB, g => {
    const t = ol(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 18), toon(0x3d6b3a)), 1.06); t.position.y = 0.22; g.add(t);
    const lid = mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.07, 18), toon(0xc8a34f)); lid.position.y = 0.47; g.add(lid);
  }, '抹茶粉');
  S.kettle = station('kettle', 3.85, ZB, g => {
    const k = ol(mesh(new THREE.SphereGeometry(0.3, 20, 14), toon(0x403a36)), 1.05); k.scale.y = 0.8; k.position.y = 0.26; g.add(k);
    const sp = mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.32, 8), toon(0x403a36)); sp.position.set(0.32, 0.36, 0); sp.rotation.z = -0.9; g.add(sp);
    const hd = mesh(new THREE.TorusGeometry(0.18, 0.025, 6, 16, Math.PI), toon(0x8a6a3a)); hd.position.y = 0.5; g.add(hd);
  }, '熱水');
  // ---- 工作區（前排） ----
  S.grill = station('grill', -3.25, ZF, g => {
    const box = ol(mesh(new THREE.BoxGeometry(1.55, 0.32, 0.7), toon(0x4a4542)), 1.03); box.position.y = 0.16; g.add(box);
    const coal = mesh(new THREE.BoxGeometry(1.35, 0.04, 0.5), toon(0xff7a3a, { emissive: 0xff4a10, emissiveIntensity: 0.9 }), false); coal.position.y = 0.31; g.add(coal); g.userData.coal = coal;
    for (let i = 0; i < 7; i++) { const w = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.62, 4), toon(0x2a2626), false); w.rotation.x = Math.PI / 2; w.position.set(-0.6 + i * 0.2, 0.36, 0); g.add(w); }
  }, '炭火');
  S.board = station('board', -0.95, ZF, g => {
    const b = mesh(new THREE.BoxGeometry(1.9, 0.1, 0.95), new THREE.MeshToonMaterial({ map: woodTex('#f0d7a8', '#c39b62', 30), gradientMap: grad })); b.position.y = 0.05; g.add(b); ol(b, 1.02);
  }, '作業板');
  S.sauce = station('sauce', 0.75, ZF, g => {
    const p = bowl(0x6b3a22, 0.3); p.position.y = 0.21; g.add(p);
    const s = mesh(new THREE.CircleGeometry(0.28, 24), toon(0xb8742e)); s.rotation.x = -Math.PI / 2; s.position.y = 0.17; g.add(s);
  }, '醬汁');
  S.tea = station('tea', 2.2, ZF, g => {
    const mat = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.02, 30), toon(0x8a3a3a)); mat.position.y = 0.01; g.add(mat);
  }, '茶席');
  S.trash = station('trash', 3.75, ZF, g => {
    const t = ol(mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.5, 16, 1, true), toon(0x8a7a6a, { side: THREE.DoubleSide })), 1.05); t.position.y = 0.25; g.add(t);
  }, '丟掉');

  // ---------- 和菓子模型 ----------
  function mkBerry() {
    const g = new THREE.Group();
    const b = ol(mesh(new THREE.SphereGeometry(0.1, 14, 10), toon(0xe2323d)), 1.08); b.scale.set(1, 1.25, 1); g.add(b);
    const geo = b.geometry; const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { p.setX(i, p.getX(i) * (1 + y * 4)); p.setZ(i, p.getZ(i) * (1 + y * 4)); } } p.needsUpdate = true; geo.computeVertexNormals();
    const lf = mesh(new THREE.ConeGeometry(0.09, 0.06, 6), toon(0x4f9a3c)); lf.position.y = 0.13; lf.rotation.x = Math.PI; g.add(lf);
    return g;
  }
  function mkBall(c) { const m = ol(mesh(new THREE.SphereGeometry(0.15, 20, 14), toon(COL[c])), 1.07); m.scale.set(1, 0.92, 1); return m; }
  function mkDango(cols) {
    const g = new THREE.Group();
    const st = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.25, 6), toon(0xe8cf9a)); st.rotation.z = Math.PI / 2; st.position.x = 0.1; g.add(st);
    g.userData.balls = [];
    (cols || []).forEach((c, i) => addBall(g, c, i));
    return g;
  }
  function addBall(g, c, i) { const b = mkBall(c); b.position.set(-0.32 + i * 0.3, 0, 0); g.add(b); g.userData.balls.push(b); pop(b); return b; }
  function mkDaifuku() {
    const g = new THREE.Group();
    const body = ol(mesh(new THREE.SphereGeometry(0.33, 28, 18), toon(0xfdfaf4)), 1.05); body.scale.set(1, 0.72, 1); body.position.y = 0.2; g.add(body);
    const b = mkBerry(); b.position.set(0.02, 0.43, 0.02); b.scale.setScalar(1.15); g.add(b);
    for (let i = 0; i < 9; i++) { const d = mesh(new THREE.SphereGeometry(0.018, 5, 4), toon(0xffffff), false); const a = i * 0.7; d.position.set(Math.cos(a) * 0.22, 0.34 + (i % 3) * 0.02, Math.sin(a) * 0.2); g.add(d); }
    return g;
  }
  function mkBowl() {
    const g = new THREE.Group();
    const b = bowl(0x2f4a3a, 0.36); b.position.y = 0.26; g.add(b);
    const foot = mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.06, 18), toon(0x2f4a3a)); foot.position.y = 0.03; g.add(foot);
    const surf = mesh(new THREE.CircleGeometry(0.33, 28), toon(0x9b7a50)); surf.rotation.x = -Math.PI / 2; surf.position.y = 0.2; surf.visible = false; g.add(surf); g.userData.surf = surf;
    const foam = new THREE.Group(); g.add(foam); g.userData.foam = foam;
    for (let i = 0; i < 26; i++) { const f = mesh(new THREE.SphereGeometry(0.03 + (i % 3) * 0.008, 6, 5), toon(0xd9eaa8), false); const a = i * 2.4, r = Math.sqrt(i / 26) * 0.28; f.position.set(Math.cos(a) * r, 0.21, Math.sin(a) * r); f.scale.y = 0.5; f.visible = false; foam.add(f); }
    return g;
  }
  function mkWhisk() {
    const g = new THREE.Group();
    const h = ol(mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.45, 10), toon(0xd8c08a)), 1.08); h.position.y = 0.42; g.add(h);
    const t = mesh(new THREE.CylinderGeometry(0.13, 0.05, 0.22, 14, 1, true), toon(0xeedcb0, { side: THREE.DoubleSide })); t.position.y = 0.1; g.add(t);
    return g;
  }

  // ---------- 遊戲狀態 ----------
  const G = {
    t: 0, money: 0, served: 0, angry: 0, over: false, paused: false, started: false,
    board: null,       // {kind:'skewer'|'daifuku', ...}
    grill: [null, null],
    tea: null,         // {stage:0 碗,1 粉,2 水, foam:0..1}
    cust: [null, null, null], nextCust: 2, combo: 0,
  };
  window.__wg3 = G; G._resize = () => resize(); G._case = () => caseSlots.filter(c => c.item).map(c => c.item.kind);

  // ---------- 動畫小工具 ----------
  const tweens = [];
  function tween(dur, fn, done) { tweens.push({ t: 0, dur, fn, done }); }
  function pop(o) { const s0 = o.scale.clone(); tween(0.22, k => { const e = 1 + Math.sin(k * Math.PI) * 0.35; o.scale.set(s0.x * e, s0.y * (2 - e) * 1, s0.z * e); }, () => o.scale.copy(s0)); }
  function flyTo(o, to, dur, done, arc) {
    const from = o.position.clone(); const a = arc == null ? 0.8 : arc;
    tween(dur || 0.35, k => { o.position.lerpVectors(from, to, k); o.position.y += Math.sin(k * Math.PI) * a; }, done);
  }
  function shake(o) { const b = o.position.clone(); tween(0.3, k => { o.position.x = b.x + Math.sin(k * 30) * 0.06 * (1 - k); }, () => o.position.copy(b)); }

  // ---------- HTML 介面 ----------
  const hud = el('div', 'wg-hud', root);
  hud.innerHTML = '<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';
  const bubLayer = el('div', 'wg-bubs', root);
  const fx = el('div', 'wg-fx', root);
  const hint = el('div', 'wg-hint', root);
  const toastE = el('div', 'wg-toast', root);
  const book = el('div', 'wg-book', root); book.style.display = 'none';
  book.innerHTML = `<div class="card"><h3>📖 做法</h3>
    <p><b>三色糰子</b>：點竹籤 → 依序點 <i style="color:#e46b8a">粉</i>・白・<i style="color:#5d8a3a">綠</i> → 點作業板完成</p>
    <p><b>醬油糰子</b>：竹籤 → 白白白 → 點作業板放上炭火 → 烤到金黃（閃光）時點它，沾醬完成</p>
    <p><b>草莓大福</b>：點餅皮 → 紅豆餡 → 草莓 → 連點作業板 3 下包起來</p>
    <p><b>抹茶</b>：點茶席放碗 → 抹茶粉 → 熱水 → 手指在碗上<b>左右來回刷</b>到起泡</p>
    <p>做好的會進展示櫃；<b>點展示櫃裡的和菓子</b>交給點它的客人。放太久麻糬會變硬、抹茶會變涼（只賣半價）。</p>
    <button data-x="book">知道了</button></div>`;
  const endE = el('div', 'wg-end', root); endE.style.display = 'none';
  const startE = el('div', 'wg-end', root);
  startE.innerHTML = `<div class="card"><h2>🍡 和果子屋・3D 試作</h2><p>客人在展示櫃後面點單，你在工作台親手做：串糰子、烤醬油糰子、包大福、刷抹茶。</p><button data-x="go">開店</button> <button data-x="book2" class="sub">📖 先看做法</button></div>`;
  const ctl = el('div', 'wg-ctl', root);
  ctl.innerHTML = '<button data-x="book">📖</button><button data-x="pause">⏸</button>';
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-x]'); if (!b) return; const x = b.dataset.x;
    if (x === 'go') { startE.style.display = 'none'; G.started = true; }
    if (x === 'book2') { book.style.display = 'flex'; }
    if (x === 'book') { const on = book.style.display === 'none'; book.style.display = on ? 'flex' : 'none'; G.paused = on && G.started; }
    if (x === 'pause') { G.paused = !G.paused; b.textContent = G.paused ? '▶' : '⏸'; }
    if (x === 'again') { location.reload(); }
  });

  function toast(t) { toastE.textContent = t; toastE.classList.remove('on'); void toastE.offsetWidth; toastE.classList.add('on'); }
  const v3 = new THREE.Vector3();
  function screenOf(p) { v3.copy(p).project(camera); const r = canvas.getBoundingClientRect(); return [(v3.x + 1) / 2 * r.width, (1 - v3.y) / 2 * r.height]; }
  function floatText(t, p, cls) { const [x, y] = screenOf(p); const d = el('div', 'ft ' + (cls || ''), fx); d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; setTimeout(() => d.remove(), 1100); }

  // 和菓子小圖（點單泡泡用）：用同一個 renderer 先算好四張
  const icons = {};
  function makeIcons() {
    const rt = new THREE.WebGLRenderTarget(128, 128); const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x9a7458, 1.6));
    const dl = new THREE.DirectionalLight(0xffffff, 1.2); dl.position.set(-2, 4, 3); sc.add(dl);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    const mk = { sanshoku: () => { const d = mkDango(['pink', 'white', 'green']); d.rotation.z = 0.5; return d; }, mitarashi: () => { const d = mkDango(['white', 'white', 'white']); glazeDango(d, 1, true); d.rotation.z = 0.5; return d; }, daifuku: () => mkDaifuku(), matcha: () => { const b = mkBowl(); setTea(b, 3, 1); return b; } };
    const px = new Uint8Array(128 * 128 * 4);
    for (const k in mk) {
      const o = mk[k](); sc.add(o);
      const box = new THREE.Box3().setFromObject(o); const c = box.getCenter(new THREE.Vector3()); const s = box.getSize(new THREE.Vector3()).length();
      cam.position.set(c.x, c.y + s * 0.9, c.z + s * 1.5); cam.lookAt(c);
      renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(null);
      renderer.readRenderTargetPixels(rt, 0, 0, 128, 128, px);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d'); const id = cx.createImageData(128, 128);
      for (let y = 0; y < 128; y++) id.data.set(px.subarray((127 - y) * 512, (128 - y) * 512), y * 512);
      cx.putImageData(id, 0, 0); icons[k] = cv.toDataURL(); sc.remove(o);
    }
    rt.dispose(); renderer.setClearColor(0xf3e3c8, 1);
  }

  // ---------- 客人 ----------
  const texCache = {}; const tl = new THREE.TextureLoader();
  function tex(u) { if (!texCache[u]) { texCache[u] = tl.load(u); texCache[u].colorSpace = THREE.SRGBColorSpace; } return texCache[u]; }
  charNames.forEach(n => ['ok', 'walk', 'happy', 'worry', 'angry'].forEach(f => CH[n][f] && tex(CH[n][f])));
  const MENU = ['sanshoku', 'mitarashi', 'daifuku', 'matcha'];
  function spawn() {
    const free = [0, 1, 2].filter(i => !G.cust[i]); if (!free.length || !charNames.length) return;
    const used = G.cust.filter(Boolean).map(c => c.name);
    const pool = charNames.filter(n => used.indexOf(n) < 0); const name = pool[Math.floor(rnd() * pool.length)];
    const i = free[Math.floor(rnd() * free.length)];
    const n = rnd() < 0.35 ? 2 : 1; const want = []; for (let k = 0; k < n; k++) want.push(MENU[Math.floor(rnd() * Math.min(MENU.length, 2 + Math.floor(G.t / 25)))]);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 2.8), new THREE.MeshBasicMaterial({ map: tex(CH[name].walk), transparent: true, alphaTest: 0.4 }));
    m.position.set(-7, 1.4, -1.65); m.rotation.x = -0.12; scene.add(m);
    const b = el('div', 'bub', bubLayer);
    const c = { name, i, m, b, want, got: [], pat: PATIENCE, st: 'walk', face: 'walk', anim: 0 };
    G.cust[i] = c; drawBub(c);
  }
  function drawBub(c) {
    const old = c.b.querySelector('.pat i'); const w0 = old ? old.style.width : '100%', c0 = old ? old.style.background : '';
    c.b.innerHTML = `<div class="ord"><div class="row">${c.want.map((w, k) => `<span class="${c.got[k] ? 'done' : ''}"><img src="${icons[w]}" alt="${NAME[w]}"><em>${NAME[w]}</em></span>`).join('')}</div><div class="pat"><i style="width:${w0};background:${c0}"></i></div></div>`;
  }
  function setFace(c, f) { if (c.face === f || !CH[c.name][f]) return; c.face = f; c.m.material.map = tex(CH[c.name][f]); c.m.material.needsUpdate = true; }
  function custLeave(c, happy) {
    c.st = 'leave'; setFace(c, happy ? 'happy' : 'angry'); c.b.classList.add('bye');
    setTimeout(() => { setFace(c, 'walk'); c.m.scale.x = 1; }, 900);
    setTimeout(() => { scene.remove(c.m); c.b.remove(); if (G.cust[c.i] === c) G.cust[c.i] = null; }, 2600);
  }

  // ---------- 製作邏輯 ----------
  const boardPos = () => S.board.position.clone().add(new THREE.Vector3(0, 0.25, 0));
  const grillPos = k => S.grill.position.clone().add(new THREE.Vector3(-0.38 + k * 0.76, 0.48, 0));
  function freeCase() { return caseSlots.findIndex(s => !s.item); }
  function toCase(o, kind, from) {
    const i = freeCase(); if (i < 0) { toast('展示櫃滿了！先賣掉一些'); return false; }
    const s = caseSlots[i]; s.item = { o, kind, age: 0, stale: false };
    if (from) { scene.attach(o); }
    const to = s.plate.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, kind === 'matcha' ? 0.03 : 0.12, 0));
    flyTo(o, to, 0.45, () => { pop(o); }, 1.1);
    tween(0.45, k => o.scale.setScalar(1 + k * 0.18));
    floatText('完成！' + NAME[kind], to.clone().add(new THREE.Vector3(0, 0.6, 0)), 'ok');
    return true;
  }
  function clearBoard() { if (G.board) { scene.remove(G.board.o); G.board = null; } }
  function tapBoardIngredient(act, st) {
    const b = G.board;
    if (act === 'skewer') {
      if (b) return nope(st, b.kind === 'skewer' ? '作業板上已經有竹籤了' : '作業板上有東西，先做完或丟掉');
      const o = mkDango([]); o.position.copy(boardPos()); o.position.y += 0.4; scene.add(o); flyTo(o, boardPos(), 0.25, null, 0.3);
      G.board = { kind: 'skewer', o, cols: [] }; return;
    }
    if (act === 'dough') {
      if (!b || b.kind !== 'skewer') return nope(st, '先點「竹籤」放到作業板');
      if (b.cols.length >= 3) return nope(st, '一串只能三顆');
      b.cols.push(st.userData.c); addBall(b.o, st.userData.c, b.cols.length - 1); return;
    }
    if (act === 'skin') {
      if (b) return nope(st, '作業板上有東西，先做完或丟掉');
      const o = new THREE.Group(); const sk = ol(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 30), toon(0xfdfbf6)), 1.04); o.add(sk); o.position.copy(boardPos()); o.position.y -= 0.12; scene.add(o); pop(sk);
      G.board = { kind: 'daifuku', o, stage: 1, wrap: 0, sk }; return;
    }
    if (act === 'anko') {
      if (!b || b.kind !== 'daifuku' || b.stage !== 1) return nope(st, b && b.kind === 'daifuku' ? '紅豆餡已經放了' : '先放「餅皮」');
      const a = ol(mesh(new THREE.SphereGeometry(0.2, 18, 12), toon(0x5a2622)), 1.06); a.scale.y = 0.8; a.position.y = 0.14; b.o.add(a); pop(a); b.stage = 2; b.anko = a; return;
    }
    if (act === 'berry') {
      if (!b || b.kind !== 'daifuku' || b.stage !== 2) return nope(st, !b || b.kind !== 'daifuku' ? '先放「餅皮」' : b.stage < 2 ? '先放「紅豆餡」' : '草莓已經放了');
      const s = mkBerry(); s.position.y = 0.36; s.scale.setScalar(1.3); b.o.add(s); pop(s); b.stage = 3; b.berry = s; return;
    }
  }
  function nope(o, msg) { shake(o); toast(msg); }
  function tapBoard() {
    const b = G.board; if (!b) return nope(S.board, '作業板是空的：先點竹籤或餅皮');
    if (b.kind === 'skewer') {
      if (b.cols.length < 3) return nope(S.board, '還要再串 ' + (3 - b.cols.length) + ' 顆');
      const k = b.cols.join();
      if (k === 'pink,white,green') { if (toCase(b.o, 'sanshoku')) G.board = null; return; }
      if (k === 'white,white,white') {
        const gi = G.grill.findIndex(x => !x); if (gi < 0) return nope(S.grill, '炭火上滿了，先把烤好的拿起來');
        const o = b.o; G.board = null; flyTo(o, grillPos(gi), 0.4, null, 0.6); G.grill[gi] = { o, t: 0, burnt: false }; return;
      }
      toast('順序不對：三色是 粉→白→綠，醬油糰子是 白白白'); shake(b.o);
      return;
    }
    if (b.kind === 'daifuku') {
      if (b.stage < 3) return nope(S.board, b.stage === 1 ? '還要放紅豆餡' : '還要放草莓');
      b.wrap++;
      const k = b.wrap / 3; const sk = b.sk;
      tween(0.2, e => { sk.scale.set(1 - k * 0.25 + Math.sin(e * Math.PI) * 0.15, 1, 1 - k * 0.25 + Math.sin(e * Math.PI) * 0.15); });
      // 餅皮往上包住：顏色變白的一圈越來越高
      if (!b.wrapM) { b.wrapM = ol(mesh(new THREE.SphereGeometry(0.33, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon(0xfdfaf4, { side: THREE.DoubleSide })), 1.04); b.wrapM.position.y = 0.2; b.o.add(b.wrapM); }
      b.wrapM.geometry.dispose(); b.wrapM.geometry = new THREE.SphereGeometry(0.33, 28, 18, 0, Math.PI * 2, Math.PI / 2 - k * Math.PI / 2 * 0.98, Math.PI / 2 + k * Math.PI / 2 * 0.98);
      b.wrapM.children[0].geometry = b.wrapM.geometry; b.wrapM.scale.set(1, 0.72, 1); pop(b.o);
      floatText(['捏！', '包！', '揉圓！'][b.wrap - 1], boardPos().add(new THREE.Vector3(0, 0.8, 0)));
      if (b.wrap >= 3) {
        const o = mkDaifuku(); o.position.copy(b.o.position); scene.remove(b.o); scene.add(o); G.board = null; pop(o);
        setTimeout(() => { if (!toCase(o, 'daifuku')) { G.board = { kind: 'done', o, item: 'daifuku' }; } }, 300);
      }
      return;
    }
    if (b.kind === 'done') { if (toCase(b.o, b.item)) G.board = null; }
  }
  function glazeDango(d, k, sauce) {
    d.userData.balls.forEach(b => {
      const c = new THREE.Color(COL.white).lerp(new THREE.Color(0xe0a050), Math.min(1, k)).lerp(new THREE.Color(0x2a1a12), Math.max(0, k - 1.4));
      if (sauce) c.set(0xc07a2e);
      b.material = b.material.clone(); b.material.color.copy(c);
      if (sauce) { b.material.emissive = new THREE.Color(0x3a1a00); b.material.emissiveIntensity = 0.3; }
    });
  }
  function tapGrill(hitObj) {
    let gi = G.grill.findIndex(g => g && isAnc(g.o, hitObj));
    if (gi < 0) gi = G.grill.findIndex(g => g && g.t >= 4 && !g.burnt); // 點到炭火本身：先拿可以起鍋的
    if (gi < 0) { if (G.grill.some(Boolean)) toast('還沒烤好，等它變金黃'); else nope(S.grill, '要先串三顆白糰子，再點作業板放上來'); return; }
    const g = G.grill[gi];
    if (g.burnt) { G.grill[gi] = null; flyTo(g.o, S.trash.position.clone().add(new THREE.Vector3(0, 0.6, 0)), 0.4, () => scene.remove(g.o)); toast('烤焦了，丟掉～'); return; }
    if (g.t < 4) { toast('還沒烤好，等它變金黃'); shake(g.o); return; }
    G.grill[gi] = null; const o = g.o;
    flyTo(o, S.sauce.position.clone().add(new THREE.Vector3(0, 0.35, 0)), 0.3, () => { glazeDango(o, 1, true); pop(o); setTimeout(() => { if (!toCase(o, 'mitarashi')) { G.board = G.board || { kind: 'done', o, item: 'mitarashi' }; } }, 250); }, 0.5);
  }
  function setTea(bw, stage, foam) {
    const s = bw.userData.surf; s.visible = stage >= 1;
    s.material = s.material.clone();
    s.material.color.set(stage === 1 ? 0x7aa34a : stage >= 2 ? new THREE.Color(0x5f8a33).lerp(new THREE.Color(0xb9d77a), foam || 0) : 0x9b7a50);
    s.position.y = stage === 1 ? 0.07 : 0.2;
    bw.userData.foam.children.forEach((f, i) => f.visible = stage >= 2 && i < (foam || 0) * 26);
  }
  function tapTea(act) {
    const t = G.tea;
    if (act === 'tea') {
      if (!t) { const o = mkBowl(); o.position.copy(S.tea.position); o.position.y += 0.02; scene.add(o); pop(o); G.tea = { o, stage: 0, foam: 0 }; return; }
      if (t.stage < 2) return toast(t.stage === 0 ? '點「抹茶粉」' : '點「熱水」');
      if (t.foam < 1) return toast('手指在碗上左右來回刷！');
      return;
    }
    if (act === 'tin') { if (!t) return nope(S.tin, '先點「茶席」放碗'); if (t.stage > 0) return nope(S.tin, '粉已經放了'); t.stage = 1; setTea(t.o, 1); pop(t.o); return; }
    if (act === 'kettle') {
      if (!t || t.stage < 1) return nope(S.kettle, !t ? '先點「茶席」放碗' : '先放「抹茶粉」'); if (t.stage > 1) return nope(S.kettle, '水已經倒了');
      t.stage = 2; setTea(t.o, 2, 0); pop(t.o); toast('手指在碗上左右來回刷！'); return;
    }
  }
  let whisk = null, wLast = null, wDir = 0, wAcc = 0;
  function whiskMove(px) {
    const t = G.tea; if (!t || t.stage < 2 || t.foam >= 1) return;
    if (!whisk) { whisk = mkWhisk(); scene.add(whisk); }
    whisk.visible = true;
    const r = canvas.getBoundingClientRect(); const dx = wLast == null ? 0 : (px - wLast) / r.width; wLast = px;
    const dir = Math.sign(dx);
    if (Math.abs(dx) > 0.002) { wAcc += Math.abs(dx); if (dir && dir !== wDir) { if (wAcc > 0.02) { t.foam = Math.min(1, t.foam + 0.09); setTea(t.o, 2, t.foam); } wDir = dir; wAcc = 0; } }
    whisk.position.copy(t.o.position).add(new THREE.Vector3(Math.sin(performance.now() / 60) * 0.12 * (wAcc > 0 ? 1 : 0.3), 0.18, 0));
    if (t.foam >= 1) {
      whisk.visible = false; floatText('起泡了！', t.o.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 'ok');
      const o = t.o; setTimeout(() => { if (toCase(o, 'matcha')) G.tea = null; else G.tea.done = true; }, 350);
    }
  }
  function isAnc(a, o) { while (o) { if (o === a) return true; o = o.parent; } return false; }
  function tapCase(i) {
    const s = caseSlots[i]; if (!s.item) return nope(s.plate, '這格是空的');
    const k = s.item.kind;
    let best = null, bk = -1;
    G.cust.forEach(c => { if (!c || c.st !== 'wait') return; const j = c.want.findIndex((w, q) => w === k && !c.got[q]); if (j >= 0 && (!best || c.pat < best.pat)) { best = c; bk = j; } });
    if (!best) return nope(s.item.o, '現在沒有客人點' + NAME[k]);
    const it = s.item; s.item = null; best.got[bk] = 1;
    const pay = Math.round(PRICE[k] * (it.stale ? 0.5 : 1) * (1 + Math.max(0, best.pat / PATIENCE - 0.5) * 0.4));
    G.money += pay;
    flyTo(it.o, best.m.position.clone().add(new THREE.Vector3(0, -0.1, 0.4)), 0.4, () => scene.remove(it.o), 0.9);
    floatText((it.stale ? '（' + (k === 'matcha' ? '涼了' : '變硬') + '）' : '') + '+¥' + pay, best.m.position.clone().add(new THREE.Vector3(0, 0.6, 0.6)), it.stale ? 'meh' : 'money');
    drawBub(best);
    if (best.got.filter(Boolean).length === best.want.length) { G.served++; G.combo++; best.st = 'done'; custLeave(best, true); }
  }

  // ---------- 輸入 ----------
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const objs = pickables.slice(); caseSlots.forEach(s => s.item && objs.push(s.item.o)); G.grill.forEach(g => g && objs.push(g.o)); if (G.board) objs.push(G.board.o); if (G.tea) objs.push(G.tea.o);
    const h = ray.intersectObjects(objs, true)[0]; if (!h) return null;
    let o = h.object;
    // 往上找：展示櫃裡的和菓子、烤架上的糰子、作業板上的東西
    for (const [i, s] of caseSlots.entries()) if (s.item && isAnc(s.item.o, o)) return { act: 'case', i };
    for (const g of G.grill) if (g && isAnc(g.o, o)) return { act: 'grill', o };
    if (G.board && isAnc(G.board.o, o)) return { act: 'board' };
    if (G.tea && isAnc(G.tea.o, o)) return { act: 'tea' };
    while (o && !o.userData.act) o = o.parent;
    return o ? { act: o.userData.act, o, i: o.userData.i } : null;
  }
  let down = null;
  canvas.addEventListener('pointerdown', e => {
    if (!G.started || G.paused || G.over) return;
    const p = pick(e); down = { p, x: e.clientX, moved: 0 };
    if (p && p.act === 'tea' && G.tea && G.tea.stage >= 2 && G.tea.foam < 1) { wLast = e.clientX; wDir = 0; wAcc = 0; down.whisk = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  canvas.addEventListener('pointermove', e => { if (down && down.whisk) whiskMove(e.clientX); });
  const endP = e => {
    if (!down) return; const d = down; down = null;
    if (whisk) whisk.visible = false;
    if (d.whisk) { wLast = null; return; }
    const p = d.p; if (!p) return;
    act(p);
  };
  canvas.addEventListener('pointerup', endP); canvas.addEventListener('pointercancel', () => { down = null; if (whisk) whisk.visible = false; });
  function act(p) {
    switch (p.act) {
      case 'skewer': case 'dough': case 'skin': case 'anko': case 'berry': tapBoardIngredient(p.act, p.o); break;
      case 'board': tapBoard(); break;
      case 'grill': tapGrill(p.o); break;
      case 'sauce': toast('烤好的醬油糰子點一下，會自己沾醬'); break;
      case 'tea': case 'tin': case 'kettle': tapTea(p.act); break;
      case 'trash':
        if (G.board) { const o = G.board.o; G.board = null; flyTo(o, S.trash.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 0.35, () => scene.remove(o)); }
        else if (G.tea && !G.tea.done) { const o = G.tea.o; G.tea = null; flyTo(o, S.trash.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 0.35, () => scene.remove(o)); }
        else toast('沒有要丟的東西'); break;
      case 'case': tapCase(p.i); break;
    }
  }
  window.__wg3act = (a, extra) => act(Object.assign({ act: a, o: S[a] || (a === 'dough' ? S[extra] : null) }, a === 'dough' ? { o: S[extra] } : {}, a === 'case' ? { i: extra } : {}));
  window.__wg3whisk = x => whiskMove(x);
  // 測試用：回傳某個東西在螢幕上的位置（真實點擊用）
  window.__wg3pos = (k, i) => {
    let p;
    if (k === 'case') p = caseSlots[i].plate.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.15, 0));
    else if (k === 'grillitem') p = G.grill[i].o.position.clone();
    else if (k === 'teabowl') p = G.tea.o.position.clone().add(new THREE.Vector3(0, 0.2, 0));
    else p = S[k].position.clone().add(new THREE.Vector3(0, k === 'board' || k === 'tea' ? 0.08 : 0.25, 0));
    const r = canvas.getBoundingClientRect(); const [x, y] = screenOf(p); return [x + r.left, y + r.top];
  };

  // ---------- 提示：下一步要點的東西會輕輕跳 ----------
  function nextTargets() {
    const b = G.board, out = [];
    if (b && b.kind === 'skewer') { if (b.cols.length < 3) out.push(S.pink, S.white, S.green); else out.push(S.board); }
    if (b && b.kind === 'daifuku') out.push(b.stage === 1 ? S.anko : b.stage === 2 ? S.berry : S.board);
    if (b && b.kind === 'done') out.push(S.board);
    if (G.tea) { if (G.tea.stage === 0) out.push(S.tin); else if (G.tea.stage === 1) out.push(S.kettle); }
    G.grill.forEach(g => g && g.t >= 4 && !g.burnt && out.push(g.o));
    return out;
  }
  function hintText() {
    const b = G.board;
    if (G.tea && G.tea.stage >= 2 && G.tea.foam < 1) return '🍵 手指在茶碗上左右來回刷，刷到起泡';
    if (b && b.kind === 'skewer') return b.cols.length < 3 ? '🍡 串白玉：三色是 粉→白→綠，醬油糰子是 白白白' : '🍡 點作業板完成';
    if (b && b.kind === 'daifuku') return b.stage < 3 ? '🍓 ' + (b.stage === 1 ? '放紅豆餡' : '放草莓') : '🍓 連點作業板，把大福包起來（' + b.wrap + '/3）';
    return '';
  }

  // ---------- 主迴圈 ----------
  makeIcons();
  let last = performance.now(), tPulse = 0, prevTargets = [];
  function resize() {
    const w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    // 依畫面比例調鏡頭，讓工作台左右兩端都看得到
    const P = window.__wgcam || { need: 11.3, min: 8, h: 0.47, z: 0.85, ly: 1.92, lz: 1.1 };
    const dist = P.need / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / camera.aspect;
    const d = Math.max(P.min, dist);
    // 畫面比較方（平板、電腦視窗）時往上看一點，讓工作台貼齊下緣、不留一大片地板
    const ly = P.ly + Math.min(1.1, Math.max(0, 2.16 - camera.aspect));
    camera.position.set(0, P.h * d, P.z * d + P.lz); camera.lookAt(0, ly, P.lz); camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden) step(G.started && !G.paused && !G.over ? dt : 0, dt);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function step(dt, rdt) {
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += rdt; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tweens.splice(i, 1); w.done && w.done(); } }
    tPulse += rdt;
    lans.forEach((l, i) => l.rotation.z = Math.sin(tPulse * 1.3 + i) * 0.04);
    S.grill.userData.coal.material.emissiveIntensity = 0.7 + Math.sin(tPulse * 5) * 0.2;
    // 下一步提示跳動
    prevTargets.forEach(o => { if (o.userData.base) o.position.y = o.userData.base.y; });
    const tg = nextTargets(); tg.forEach(o => { if (o.userData.base) o.position.y = o.userData.base.y + Math.abs(Math.sin(tPulse * 6)) * 0.08; }); prevTargets = tg;
    hint.textContent = hintText(); hint.style.display = hint.textContent ? 'block' : 'none';
    if (!dt) { placeBubs(); return; }
    G.t += dt;
    // 客人
    G.nextCust -= dt;
    if (G.nextCust <= 0 && G.t < DAY_LEN - 10) { spawn(); G.nextCust = Math.max(4.5, 9 - G.t / 30) + rnd() * 3; }
    G.cust.forEach(c => {
      if (!c) return; c.anim += dt;
      const tx = SLOT_X[c.i];
      if (c.st === 'walk') { c.m.position.x += Math.min(4 * dt, tx - c.m.position.x); c.m.position.y = 1.4 + Math.abs(Math.sin(c.anim * 9)) * 0.06; setFace(c, (c.anim * 4 | 0) % 2 ? 'walk' : 'ok'); if (Math.abs(tx - c.m.position.x) < 0.02) { c.st = 'wait'; c.m.position.y = 1.4; setFace(c, 'ok'); c.b.classList.add('on'); } }
      else if (c.st === 'wait') {
        c.pat -= dt; const k = c.pat / PATIENCE; setFace(c, k < 0.35 ? 'worry' : 'ok');
        const bar = c.b.querySelector('.pat i'); if (bar) { bar.style.width = Math.max(0, k * 100) + '%'; bar.style.background = k < 0.35 ? '#e85a4a' : k < 0.6 ? '#f0b43a' : '#7cc06a'; }
        if (c.pat <= 0) { G.angry++; G.combo = 0; custLeave(c, false); floatText('氣走了…', c.m.position.clone().add(new THREE.Vector3(0, 0.8, 0.5)), 'bad'); }
      } else if (c.st === 'leave' && c.face === 'walk') { c.m.position.x += 4 * dt; c.m.position.y = 1.4 + Math.abs(Math.sin(c.anim * 9)) * 0.06; }
    });
    // 炭火
    G.grill.forEach(g => {
      if (!g) return; g.t += dt;
      const k = g.t / 4; glazeDango(g.o, k);
      if (g.t >= 11 && !g.burnt) { g.burnt = true; toast('醬油糰子烤焦了！'); }
      g.o.position.y = grillPos(0).y + (g.t >= 4 && !g.burnt ? Math.abs(Math.sin(tPulse * 6)) * 0.05 : 0);
    });
    // 展示櫃：變硬／變涼
    caseSlots.forEach(s => {
      const it = s.item; if (!it) return; it.age += dt;
      const lim = it.kind === 'matcha' ? COOL : HARDEN;
      if (!it.stale && it.age > lim) {
        it.stale = true;
        it.o.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material !== olMat) { m.material = m.material.clone(); m.material.color.lerp(new THREE.Color(0x9a9286), 0.35); } });
        floatText(it.kind === 'matcha' ? '涼掉了' : '變硬了', it.o.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 'meh');
      }
    });
    if (G.t >= DAY_LEN && !G.over && !G.cust.some(c => c && c.st === 'wait')) endDay();
    placeBubs();
    const left = Math.max(0, DAY_LEN - G.t);
    document.getElementById('wgT').textContent = left > 0 ? '🕒 ' + (left / 60 | 0) + ':' + String(left % 60 | 0).padStart(2, '0') : '🏮 打烊中';
    document.getElementById('wgM').textContent = '💰 ¥' + G.money.toLocaleString();
    document.getElementById('wgS').textContent = '😊 ' + G.served + (G.angry ? '　😠 ' + G.angry : '');
  }
  function placeBubs() {
    const r = canvas.getBoundingClientRect();
    G.cust.forEach(c => { if (!c) return; const [x, y] = screenOf(c.m.position.clone().add(new THREE.Vector3(0.78, 0.55, 0))); c.b.style.transform = `translate(${x}px,${y}px)`; c.b.style.setProperty('--s', Math.min(1.25, Math.max(0.7, r.height / 420))); });
  }
  function endDay() {
    G.over = true;
    endE.innerHTML = `<div class="card"><h2>🏮 打烊囉</h2><p>今天收入 <b>¥${G.money.toLocaleString()}</b></p><p>開心的客人 ${G.served} 位・氣走 ${G.angry} 位</p><button data-x="again">再開一天</button> <a class="sub" href="../../index.html">回遊戲</a></div>`;
    endE.style.display = 'flex';
  }
  requestAnimationFrame(frame);
  return G;
}

function el(tag, cls, parent) { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
