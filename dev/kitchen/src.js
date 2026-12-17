/* 招牌菜試玩廚房（2026-12-17，作者 Harry 同意先做樣品）— dev/kitchen/kitchen.html
   一句話：315 種食材隨便抓、自己切、自己決定煎煮炸烤蒸多久、淋醬撒粉擺盤，做出全世界只有你做得出的招牌菜，客人照他的口味評。
   這一版是「試玩樣品」：不在遊戲裡、不接 Firebase（零費用）；配方只存在這台裝置。
   畫面：C 暖燈夜攤（深色木桌、暖色聚光燈、四周壓暗、柔和寫實材質、不加黑外框）。
   流程：右邊食材櫃挑 → 落在砧板（液體、醬、粉直接拿在手上）→ 從砧板空白處劃過食材＝切一刀（整個→對半→塊→片→絲→末）
         → 按住食材拖進 平底鍋（煎）／鍋子（煮）／油鍋（炸）／烤網（烤）／蒸籠（蒸），或直接拖到盤子（生）
         → 鍋上有進度條（生→熟→焦），隨時拖出來；盤子上可以再拖著擺 → 拿醬瓶在盤子上劃＝淋醬、拿粉罐劃＝撒 → 完成上菜，三位客人照自己的口味評 */
import * as THREE from 'three';
import { createModels } from '../wagashi3d/models.js';
import { createDishes } from '../wagashi3d/dishes.js';
import { createShapes } from './shapes.js';
import { CATS, ING, BY, POUR, SHAKE } from './data.js';
import IMGS from '../okonomi3d/guests.gen.js';
import { createJudge } from './judge.js';

const Q = new URLSearchParams(location.search);
const $ = s => document.querySelector(s);
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2;
const SC = 1.45; // 食材在畫面上放大一點（手機上才看得清楚），廚具不變
let rs = 99; const R = () => (rs = (rs * 16807) % 2147483647) / 2147483647;

// ---------- 音效（照遊戲的音效開關；單獨開頁面預設開） ----------
const SND = (() => {
  let on = true; try { const s = localStorage.getItem('izakaya-sfx'); if (s != null) on = s === '1'; } catch (e) {}
  let ctx = null, master = null, noise = null, siz = null;
  function init() { if (ctx || !on) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination); const n = ctx.sampleRate * 2; noise = ctx.createBuffer(1, n, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.005 ? 3 : 0.6);
    const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2600; siz = ctx.createGain(); siz.gain.value = 0; s.connect(hp); hp.connect(siz); siz.connect(master); s.start(); }
  ['pointerdown', 'touchend'].forEach(e => addEventListener(e, () => { if (!on) return; init(); if (ctx && ctx.state !== 'running') ctx.resume(); }, { passive: true, capture: true }));
  const burst = (f, q, d, g, type = 'bandpass') => { if (!ctx) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gg = ctx.createGain(); gg.gain.setValueAtTime(g, t); gg.gain.exponentialRampToValueAtTime(0.001, t + d); s.connect(fl); fl.connect(gg); gg.connect(master); s.start(t, Math.random()); s.stop(t + d + 0.05); };
  const tone = (f, d, g, type = 'sine', f2) => { if (!ctx) return; const t = ctx.currentTime, o = ctx.createOscillator(), gg = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(g, t + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(gg); gg.connect(master); o.start(t); o.stop(t + d + 0.05); };
  return { chop() { burst(1800, 2, 0.06, 0.6); tone(160, 0.08, 0.5, 'sine', 80); }, plop() { tone(240, 0.14, 0.3, 'sine', 90); burst(900, 1, 0.1, 0.2); }, tap() { tone(560, 0.05, 0.15, 'triangle', 400); }, pour() { burst(1300, 0.7, 0.18, 0.12); }, shake() { burst(4200, 1, 0.05, 0.12); }, hiss() { burst(5000, 0.6, 0.6, 0.4, 'highpass'); }, bubble() { tone(300 + Math.random() * 300, 0.06, 0.08, 'sine', 600); },
    ding() { tone(1046, 0.8, 0.25); setTimeout(() => tone(1568, 1, 0.2), 120); }, fan() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.5, 0.2, 'triangle'), i * 110)); }, sizzle(l) { if (siz) siz.gain.setTargetAtTime(clamp(l, 0, 1) * 0.35, ctx.currentTime, 0.15); } };
})();

// ---------- 畫面 ----------
const canvas = $('#cv');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false });
let DPR = Math.min(window.devicePixelRatio || 1, 2); renderer.setPixelRatio(DPR);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1d100b); scene.fog = new THREE.Fog(0x1d100b, 6, 11);
const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 40);
let W = 1, H = 1, DRAWER = 0;
function resize() {
  W = innerWidth; H = innerHeight; renderer.setSize(W, H, false);
  DRAWER = $('#drawer').getBoundingClientRect().width; // 右邊食材櫃蓋住的寬度：把 3D 畫面的中心移到左邊可見的區域
  camera.aspect = W / H; const vis = W - DRAWER; camera.setViewOffset(W, H, DRAWER / 2, 0, W, H);
  // 可見區越窄，鏡頭越遠，確保整排廚具都看得到
  const need = 4.55, fovH = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * (vis / W)); const dist = clamp(need / 2 / Math.tan(fovH / 2) * 1.0, 3.4, 7);
  camera.position.set(0.05, dist * 0.78, dist * 0.66 + 0.35); camera.lookAt(0.05, 0, 0.12); camera.updateProjectionMatrix();
}
const MESH = (g, m, sh) => { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const MD = createModels({ mesh: MESH, canvasTex });
const D = createDishes(MD);
const SH = createShapes(MD);
const { M, mat, std, phys, lathe, rbox, add } = MD;
const sauceMat0 = null;

{ const e = new THREE.Scene(); e.background = new THREE.Color(0x2a1a14);
  const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.04).texture; pm.dispose(); scene.environmentIntensity = 0.55; }
scene.add(new THREE.HemisphereLight(0xffd9b8, 0x2c1a1a, 0.55));
const sun = new THREE.DirectionalLight(0xffdcb4, 0.75); sun.position.set(-3, 9, 5); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 2.5, bottom: -2.5, near: 1, far: 25 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; scene.add(sun);
const rim = new THREE.DirectionalLight(0x8fa8ff, 0.35); rim.position.set(5, 4, -3); scene.add(rim);
const spot = new THREE.SpotLight(0xffc07a, 30, 14, 0.85, 1.0, 1.4); spot.position.set(0.3, 5.4, 2.4); spot.target.position.set(0.1, 0, 0.3); scene.add(spot, spot.target);
const spot2 = new THREE.SpotLight(0xffb870, 12, 12, 0.75, 0.9, 1.5); spot2.position.set(-1.6, 4.4, 4.5); spot2.target.position.set(-0.6, 0, 0.6); scene.add(spot2, spot2.target);

// 吧台：深色木桌（厚度、前緣倒角）＋後面一道矮牆
const woodT = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#3e2417'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.strokeStyle = R() < .5 ? '#160a05' : '#5a3420'; x.globalAlpha = .12 + R() * .25; x.lineWidth = 1 + R() * 3; x.beginPath(); const y = R() * h; x.moveTo(0, y); for (let k = 0; k <= 12; k++) x.lineTo(k * w / 12, y + Math.sin(k * .8 + i) * 5); x.stroke(); } x.globalAlpha = 1; });
woodT.wrapS = woodT.wrapT = THREE.RepeatWrapping; woodT.repeat.set(2, 3);
{ const top = MESH(rbox(7, 0.16, 3.4, 0.04, 4), std({ map: woodT, roughness: 0.62 }), false); top.receiveShadow = true; top.position.set(0, -0.08, 0.3); scene.add(top);
  const wall = MESH(new THREE.PlaneGeometry(9, 3), std({ color: 0x24140d, roughness: 0.95 }), false); wall.position.set(0, 1.2, -1.45); scene.add(wall);
  const noren = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#2a3c5a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,240,220,.9)'; x.font = '900 64px "Noto Serif TC","Noto Sans TC",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('招 牌 菜', w / 2, h / 2 + 4); for (let i = 1; i < 4; i++) { x.fillStyle = '#1d2a40'; x.fillRect(i * w / 4 - 2, 0, 4, h); } });
  const nr = MESH(new THREE.PlaneGeometry(2.4, 0.6), std({ map: noren, roughness: 0.9 }), false); nr.position.set(0, 1.35, -1.43); scene.add(nr); }

// ---------- 煮熟、焦、裹粉：同一套材質，生熟只改顏色係數（不換模型） ----------
function cookMat(I) {
  const raw = new THREE.Color(I.raw), ck = new THREE.Color(I.cook || I.raw);
  // 煮熟＝顏色換成「熟的顏色」，但保留原本的明暗（五花肉的白色油花煮熟還是比較亮，不會整塊變同一個顏色）
  const rawL = Math.max(0.05, raw.r * 0.299 + raw.g * 0.587 + raw.b * 0.114);
  const U = { uCookCol: { value: new THREE.Vector3(ck.r, ck.g, ck.b) }, uRawL: { value: rawL }, uCook: { value: 0 }, uBrown: { value: 0 }, uChar: { value: 0 }, uPale: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, envMapIntensity: 1.1 });
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); sh.fragmentShader = 'uniform vec3 uCookCol; uniform float uRawL, uCook, uBrown, uChar, uPale;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float L0 = dot(diffuseColor.rgb, vec3(.299,.587,.114));
      vec3 ckd = uCookCol * clamp(L0 / uRawL, .35, 1.0) + vec3(clamp(L0 / uRawL - 1.0, 0., 1.) * .35) * uCookCol / max(.001, max(uCookCol.r, max(uCookCol.g, uCookCol.b)));
      diffuseColor.rgb = mix(diffuseColor.rgb, ckd, uCook);
      float L = dot(diffuseColor.rgb, vec3(.299,.587,.114));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(L*1.05+.08), uPale);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.58,.33,.12)*(.55+L*.9), uBrown);
      float sp = fract(sin(dot(floor(vViewPosition.xy*90.), vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07,.045,.03), clamp(uChar*(.75+.5*sp),0.,1.));`); };
  m.customProgramCacheKey = () => 'kcook';
  m.userData = { U };
  return m;
}
const batterMat = () => { const m = new THREE.MeshStandardMaterial({ color: 0xf4e2b0, roughness: 0.85, bumpMap: MD.crumbTex(), bumpScale: 2, map: MD.crumbTex() }); return m; };

// ---------- 廚具與檯面上的位置 ----------
const ST = {}; // 站台：board 砧板、plate 盤子、pan 煎、pot 煮、fry 炸、grill 烤、steam 蒸
function station(key, name, x, z, r, y, verb) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const s = { key, name, verb, g, x, z, r, y, batches: [], hot: 0 }; ST[key] = s; return s; }
{ // 砧板（刀放在旁邊）
  const s = station('board', '砧板', -1.4, 0.58, 0.5, 0.1, '切'); add(s.g, MD.cuttingBoard(1.12, 0.72));
  const k = knifeModel(); k.position.set(0.22, 0.11, 0.3); k.rotation.y = 0.15; s.g.add(k); s.knife = k; s.knifeHome = k.position.clone();
}
{ // 盤子：主角，放大
  const s = station('plate', '盤子', 0.34, 0.6, 0.56, 0.03, '擺'); const p = MD.plate(0.66, { rim: 0x2c3a58, body: 0x4a6ea8 }); s.g.add(p); s.plateMesh = p; // 深藍釉盤：食物顏色比較跳
}
function cookware(key, name, verb, x, build, r, y, sc) { const s = station(key, name, x, -0.62, r * sc, y * sc, verb); const inner = new THREE.Group(); inner.scale.setScalar(sc); s.g.add(inner); build(inner, s); s.sc = sc; return s; }
cookware('pan', '平底鍋', '煎', -1.74, (g, s) => { // 鑄鐵平底鍋：厚底、外翻鍋緣、木柄（柄朝左後，不擋盤子）
  add(g, MESH(lathe([[0, 0.012], [0.36, 0.012], [0.4, 0.03], [0.43, 0.1], [0.445, 0.11], [0.43, 0.115], [0.41, 0.1], [0.385, 0.045], [0.35, 0.03], [0, 0.03]], 48), M.iron()));
  const oil = MESH(new THREE.CircleGeometry(0.35, 40), std({ color: 0x2a1a10, roughness: 0.15, metalness: 0.3 }), false); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.032; g.add(oil);
  const h = new THREE.Group(); h.position.set(-0.43, 0.09, -0.06); h.rotation.y = 0.25; g.add(h); add(h, MESH(rbox(0.14, 0.04, 0.05, 0.015), M.iron()), -0.06, 0, 0); add(h, MESH(new THREE.CylinderGeometry(0.03, 0.034, 0.36, 12), M.wood('#5a3418', '#2a1408')), -0.3, 0.025, 0).rotation.z = Math.PI / 2 + 0.12;
  stove(g, 0.48);
}, 0.34, 0.035, 0.92);
cookware('pot', '鍋子', '煮', -0.88, (g, s) => { // 雪平鍋＋滾水
  add(g, MESH(lathe([[0, 0], [0.33, 0], [0.36, 0.02], [0.37, 0.27], [0.385, 0.285], [0.36, 0.285], [0.35, 0.04], [0, 0.04]], 48), mat('yuki2', () => std({ color: 0xd8d0c4, metalness: 0.85, roughness: 0.3, bumpMap: MD.powderTex('#888'), bumpScale: 0.5 }))));
  add(g, MESH(new THREE.CylinderGeometry(0.032, 0.032, 0.44, 10), M.wood('#a8764a', '#5a3818')), -0.58, 0.24, 0).rotation.z = Math.PI / 2 - 0.25;
  const w = MESH(new THREE.CircleGeometry(0.345, 40), std({ color: 0xbcd4d8, roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 1.6 }), false); w.rotation.x = -Math.PI / 2; w.position.y = 0.2; g.add(w); s.water = w;
  stove(g, 0.42);
}, 0.3, 0.16, 0.88);
cookware('fry', '油鍋', '炸', -0.02, (g, s) => { // 深的炸鍋：厚鐵鍋＋金黃色油面＋瀝油架
  add(g, MESH(lathe([[0, 0], [0.32, 0], [0.36, 0.03], [0.39, 0.3], [0.41, 0.32], [0.385, 0.32], [0.36, 0.05], [0, 0.05]], 48), M.iron()));
  const oil = MESH(new THREE.CircleGeometry(0.375, 40), phys({ color: 0xd8a030, roughness: 0.06, transparent: true, opacity: 0.82, clearcoat: 1, envMapIntensity: 1.5 }), false); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.24; g.add(oil);
  const rack = MESH(new THREE.TorusGeometry(0.2, 0.008, 6, 30, Math.PI), M.steel()); rack.position.set(0, 0.33, -0.36); rack.rotation.x = Math.PI / 2 - 0.2; g.add(rack);
  for (let i = 0; i < 7; i++) add(g, MESH(new THREE.CylinderGeometry(0.004, 0.004, 0.4, 5), M.steel()), -0.18 + i * 0.06, 0.335, -0.36).rotation.x = Math.PI / 2;
  stove(g, 0.46);
}, 0.3, 0.24, 0.88);
cookware('grill', '烤網', '烤', 0.84, (g, s) => { D.toasterP(g); }, 0.34, 0.17, 0.9);
cookware('steam', '蒸籠', '蒸', 1.7, (g, s) => { D.steamerP(g); g.children.forEach(c => { if (c.isSprite) c.visible = false; }); s.lid = g.userData.lid; }, 0.32, 0.36, 0.8);
function stove(g, r) { // 瓦斯爐架：黑鐵圈＋四爪＋藍火（有東西在煮時才亮）
  add(g, MESH(new THREE.TorusGeometry(r, 0.018, 6, 36), M.iron()), 0, -0.02).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.4; add(g, MESH(rbox(0.12, 0.03, 0.025, 0.008), M.iron()), Math.cos(a) * (r - 0.04), -0.01, Math.sin(a) * (r - 0.04)).rotation.y = -a; }
}
// 刀：鋼刃（刃口薄、刀背厚）＋木柄＋鉚釘
function knifeModel() { const g = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.34, 0); sh.quadraticCurveTo(0.42, 0.005, 0.44, 0.04); sh.lineTo(0.41, 0.075); sh.lineTo(0, 0.075); sh.closePath(); const bl = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 }); const b = MESH(bl, mat('kblade', () => std({ color: 0xdfe3e6, metalness: 0.85, roughness: 0.22, envMapIntensity: 1.6 }))); b.rotation.x = -Math.PI / 2; g.add(b);
  const h = MESH(rbox(0.2, 0.026, 0.04, 0.012), M.wood('#3a2416', '#1a0c06')); h.position.set(-0.1, 0.004, -0.035); g.add(h); for (const x of [-0.05, -0.15]) add(g, MESH(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 8), M.brass()), x, 0.004, -0.035);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }

// ---------- 食材模型（快取） ----------
const WC = {};
function wholeOf(I) { return WC[I.id] || (WC[I.id] = SH.whole(I)); }
const PC = {};
function pieceOf(I, lv) { const k = I.id + lv; if (!(k in PC)) PC[k] = SH.piece(I, wholeOf(I), lv); return PC[k]; }
const isTool = I => POUR.has(I.arch) || SHAKE.has(I.arch);
const MAXLV = I => { const c = wholeOf(I).cut; return c === 'pile' ? 0 : c === 'egg' ? 1 : c === 'berry' ? 2 : 5; };

// ---------- 一批食材（同一種、同一個切法、同一個煮法） ----------
let BID = 0;
const batches = [];
function makeBatch(I) {
  const b = { id: ++BID, I, lv: 0, d: 0, m: null, hist: [], st: null, g: new THREE.Group(), mat: cookMat(I), bat: 0, wet: 0, sauce: {}, mush: 0 };
  b.g.userData.batch = b; scene.add(b.g); batches.push(b); build(b); return b;
}
function build(b) {
  b.g.clear(); const I = b.I, W = wholeOf(I); const P = b.lv > 0 ? pieceOf(I, b.lv) : null;
  const geo = P ? P.g : W.g, n = P ? P.n : 1;
  const im = new THREE.InstancedMesh(geo, b.mat, n); im.castShadow = true; im.receiveShadow = true; im.userData.batch = b; b.im = im; b.n = n; b.g.add(im);
  if (b.bat) { const bm = new THREE.InstancedMesh(geo, b.batMat || (b.batMat = batterMat()), n); bm.userData.batch = b; b.bim = bm; b.g.add(bm); } else b.bim = null;
  geo.computeBoundingSphere(); b.rad = geo.boundingSphere.radius; b.pr = P ? P : null;
  b.local = []; // 每塊的相對位置
  if (b.st) layout(b, b.st);
}
// 把一批食材擺進站台：散開、往上疊（落在下面東西的頂上）
function layout(b, s, cx, cz) {
  const n = b.n, rad = b.rad * SC; const spread = b.spread = n === 1 ? 0 : Math.min(s.key === 'board' ? 0.14 : s.r * 0.78, 0.02 + Math.sqrt(n) * rad * (b.pr && b.pr.n > 20 ? 0.5 : 0.75));
  if (cx == null) { cx = 0; cz = 0; const others = s.batches.filter(o => o !== b && o.cx != null); if (others.length && s.key !== 'board') { // 找離其他東西最遠的空位
      let best = -1; for (let i = 0; i < 24; i++) { const a = i * 2.399, d = s.r * (0.15 + 0.5 * ((i * 0.618) % 1)); const x = Math.cos(a) * d, z = Math.sin(a) * d; const m = Math.min(...others.map(o => Math.hypot(o.cx - x, o.cz - z) - (o.spread || 0))); if (m > best) { best = m; cx = x; cz = z; } } } }
  if (s.key === 'board') { const i = s.batches.indexOf(b), nb = s.batches.length; cx = nb === 1 ? -0.05 : -0.33 + (i % 3) * 0.3; cz = nb <= 3 ? 0 : -0.15 + Math.floor(i / 3) * 0.3; }
  const lim = s.r * 0.86; const d0 = Math.hypot(cx, cz); if (d0 > lim - spread) { const k = Math.max(0, lim - spread) / (d0 || 1); cx *= k; cz *= k; }
  b.cx = cx; b.cz = cz; b.local = [];
  const placed = []; for (const o of s.batches) if (o !== b && o.local) for (const p of o.local) placed.push([o.cx + p[0], o.cz + p[2], p[1], o.rad * SC]);
  for (let i = 0; i < n; i++) {
    const a = i * 2.399 + b.id, d = n === 1 ? 0 : spread * Math.sqrt((i + 0.5) / n);
    const x = Math.cos(a) * d, z = Math.sin(a) * d; let y = 0;
    const hh = rad * (b.pr ? 0.5 : 0.35);
    for (const p of placed) { const dd = Math.hypot(cx + x - p[0], cz + z - p[1]); if (dd < (p[3] + rad) * 0.55) y = Math.max(y, p[2] + p[3] * 0.45); }
    const flip = b.pr && b.pr.flipUp ? 0 : 0;
    b.local.push([x, y + hh * (b.pr && b.pr.egg ? 0.2 : 0.6), z, n === 1 && s.key === 'board' ? Math.PI / 2 + (R() - 0.5) * 0.3 : R() * TAU, (R() - 0.5) * (b.pr ? 0.5 : 0.1), flip]); placed.push([cx + x, cz + z, y + hh, rad]);
  }
  b.g.position.set(s.x + cx, s.y, s.z + cz); b.g.scale.setScalar(SC); b.home = b.g.position.clone(); place(b);
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
function place(b) {
  const sq = b.mush ? 1 - Math.min(0.35, b.mush) : 1; const sc = b.st && b.st.sc && b.st.key !== 'plate' && b.st.key !== 'board' ? 1 : 1;
  for (let i = 0; i < b.n; i++) { const p = b.local[i]; _e.set(p[4], p[3], p[4] * 0.5); _q.setFromEuler(_e); _v.set(p[0] / SC, (p[1] + (b.jig ? b.jig[i] || 0 : 0)) / SC, p[2] / SC); _s.set(sc, sc * sq, sc); _m.compose(_v, _q, _s); b.im.setMatrixAt(i, _m); if (b.bim) { _s.set(1.14, 1.2 * sq, 1.14); _m.compose(_v, _q, _s); b.bim.setMatrixAt(i, _m); } }
  b.im.instanceMatrix.needsUpdate = true; if (b.bim) b.bim.instanceMatrix.needsUpdate = true; b.im.computeBoundingSphere(); if (b.bim) b.bim.computeBoundingSphere();
}
function moveTo(b, s, cx, cz) { if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); b.st = s; s.batches.push(b); if (s.verb !== '切' && s.key !== 'plate') { if (b.m !== s.key) { b.m = s.key; b.hist.push(s.key); if (s.key === 'fry' && !b.bat) { b.bat = 1; build(b); } } } layout(b, s, cx, cz); reflowBoard(); if (typeof ui !== 'undefined' && ui) ui.refresh(); }
function reflowBoard() { const s = ST.board; s.batches.forEach(o => { if (!dragB || dragB !== o) layout(o, s); }); }
function removeBatch(b) { if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); scene.remove(b.g); batches.splice(batches.indexOf(b), 1); }

// 煮的速度（幾秒熟）、會不會焦
const COOK = { pan: { t: 7, char: 1.35, brown: 1 }, pot: { t: 9, mush: 1.9, pale: 0.25 }, fry: { t: 6, char: 1.45, brown: 0.6 }, grill: { t: 8, char: 1.3, brown: 1.1 }, steam: { t: 10, mush: 2.2, pale: 0.15 } };
const NOCOOK = I => isTool(I) || I.flags.includes('d') && ['dollop', 'scoop', 'bar', 'chip', 'sprinkle', 'blossom', 'wafer'].includes(I.arch);
function tint(b) {
  const U = b.mat.userData.U, d = b.d; U.uCook.value = clamp(d, 0, 1);
  let brown = 0, ch = 0, pale = 0; for (const h of b.hist) { const c = COOK[h]; if (c.brown) brown = Math.max(brown, clamp((d - 0.45) * 0.55, 0, 0.32) * c.brown); if (c.pale) pale = Math.max(pale, c.pale * clamp(d, 0, 1)); }
  if (b.cd) ch = clamp((b.cd - 0) / 0.8, 0, 0.92);
  U.uBrown.value = b.bat ? 0 : brown; U.uChar.value = ch; U.uPale.value = pale;
  b.mat.roughness = b.wet ? 0.22 : 0.5;
  if (b.batMat) { const t = clamp(d, 0, 1.4); b.batMat.color.setRGB(lerp(0.96, 0.78, t), lerp(0.88, 0.5, t), lerp(0.69, 0.16, t)).multiplyScalar(1 - clamp(b.cd / 0.8, 0, 0.85)); }
}

// ---------- 淋醬、撒粉（點在食材或盤子上，跟著那個東西走） ----------
const dropGeo = new THREE.SphereGeometry(1, 8, 6), dustGeo = new THREE.BoxGeometry(1, 1, 1), flakeGeo = new THREE.PlaneGeometry(1, 0.8);
const sauceMat = new THREE.MeshStandardMaterial({ roughness: 0.12, envMapIntensity: 1.6 }), dustMat = new THREE.MeshStandardMaterial({ roughness: 0.9 }), flakeMat = new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide, metalness: 0 }), goldMat = new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 1, color: 0xffd060, side: THREE.DoubleSide });
function dots(owner, kind) { const key = '_' + kind; if (owner[key]) return owner[key]; const cap = kind === 'drop' ? 900 : kind === 'dust' ? 1600 : 220; const g = kind === 'drop' ? dropGeo : kind === 'dust' ? dustGeo : flakeGeo; const m = kind === 'drop' ? sauceMat : kind === 'dust' ? dustMat : kind === 'gold' ? goldMat : flakeMat; const im = new THREE.InstancedMesh(g, m, cap); im.count = 0; im.castShadow = kind === 'drop'; im.receiveShadow = true; im.frustumCulled = false; im.raycast = () => {}; owner.g.add(im); owner[key] = im; return im; }
const plateOwner = { g: ST.plate.g, sauce: {} };
const _c = new THREE.Color();
function addDot(owner, kind, wp, n, col, size, I) {
  const im = dots(owner, kind === 'flake' && I.id === 'gold_leaf' ? 'gold' : kind); if (im.count >= im.instanceMatrix.count) return false;
  const lp = owner.g.worldToLocal(wp.clone()); _q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  if (owner.I) size /= SC;
  if (kind === 'drop') { _s.set(size * (1 + R() * 0.3), size * 0.32, size * (1 + R() * 0.3)); }
  else if (kind === 'dust') { _s.set(size, size * 0.7, size); _q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 3, R() * 3, R() * 3))); }
  else { _s.set(size, size, size); _q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (R() - 0.5), R() * 3, (R() - 0.5)))); }
  _m.compose(lp, _q, _s); im.setMatrixAt(im.count, _m); _c.set(col).multiplyScalar(0.92 + R() * 0.16); im.setColorAt(im.count, _c); im.count++; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  owner.sauce[I.id] = (owner.sauce[I.id] || 0) + 1; return true;
}

// ---------- 手上的醬瓶、粉罐 ----------
function toolModel(I) {
  const g = new THREE.Group(), c = new THREE.Color(I.raw);
  if (POUR.has(I.arch) && I.arch === 'liquid') { // 玻璃瓶：瓶身透出醬色、紙標籤、紅蓋
    add(g, MESH(lathe([[0, 0], [0.07, 0], [0.075, 0.02], [0.075, 0.2], [0.05, 0.26], [0.025, 0.29], [0.025, 0.33], [0, 0.33]], 24), phys({ color: c, roughness: 0.08, clearcoat: 1, transmission: 0, envMapIntensity: 1.4 })));
    add(g, MESH(new THREE.CylinderGeometry(0.077, 0.077, 0.09, 24, 1, true), std({ map: labelTex(I), roughness: 0.8 })), 0, 0.11);
    add(g, MESH(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 16), std({ color: 0xb8281e, roughness: 0.4 })), 0, 0.345);
  } else if (POUR.has(I.arch)) { // 糊狀：寬口陶罐＋木匙
    add(g, MESH(lathe([[0, 0], [0.08, 0], [0.09, 0.03], [0.085, 0.12], [0.09, 0.14], [0.075, 0.14], [0.07, 0.03], [0, 0.03]], 28, [0x8a5a3a, 0x8a5a3a, 0x3a4a6a, 0x3a4a6a, 0xf2ead8, 0xf2ead8, 0x3a4a6a, 0x3a4a6a]), M.ceramic()));
    const top = MESH(new THREE.CircleGeometry(0.072, 24), std({ color: c, roughness: 0.3 })); top.rotation.x = -Math.PI / 2; top.position.y = 0.125; g.add(top);
    add(g, MESH(rbox(0.02, 0.012, 0.22, 0.005), M.wood('#c8a070', '#8a6038')), 0.02, 0.17, 0).rotation.x = 0.9;
  } else { // 粉罐：透明罐身看得到裡面的顏色、金屬洞洞蓋
    add(g, MESH(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 24), std({ color: c, roughness: 0.9 })), 0, 0.08);
    add(g, MESH(new THREE.CylinderGeometry(0.066, 0.066, 0.17, 24, 1, true), M.glass()), 0, 0.085);
    add(g, MESH(new THREE.CylinderGeometry(0.068, 0.068, 0.04, 24), M.steel()), 0, 0.185);
    add(g, MESH(new THREE.CylinderGeometry(0.069, 0.069, 0.05, 24, 1, true), std({ map: labelTex(I), roughness: 0.8 })), 0, 0.1);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
// 食材櫃縮圖用：小醬碟裡裝著醬（液體一灘、糊狀一團、粉堆成小山），一眼看得出顏色
function saucer(I) {
  const g = new THREE.Group(), c = new THREE.Color(I.raw); add(g, MESH(lathe([[0, 0], [0.09, 0], [0.1, 0.008], [0.13, 0.03], [0.14, 0.04], [0.135, 0.043], [0.12, 0.034], [0.09, 0.016], [0, 0.014]], 32, [0xf2ead8, 0xf2ead8, 0xf2ead8, 0x2f4a6e, 0x2f4a6e, 0x2f4a6e, 0xf2ead8, 0xf2ead8, 0xf2ead8]), M.ceramic()));
  if (I.arch === 'liquid') { const lq = MESH(new THREE.CircleGeometry(0.105, 32), std({ color: c, roughness: 0.06, envMapIntensity: 1.6 })); lq.rotation.x = -Math.PI / 2; lq.position.y = 0.022; g.add(lq); }
  else if (I.arch === 'paste') { const d = MESH(SH.bumpy(lathe([[0, 0], [0.07, 0], [0.06, 0.02], [0.035, 0.04], [0, 0.046]], 20), 0.15, 30), std({ color: c, roughness: 0.35 })); d.position.y = 0.014; g.add(d); }
  else { const d = MESH(SH.bumpy(lathe([[0, 0], [0.09, 0], [0.07, 0.02], [0.035, 0.045], [0, 0.055]], 24), 0.1, 40), M.powder('#' + c.getHexString())); d.position.y = 0.014; g.add(d); }
  return g;
}
function labelTex(I) { return canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#f4ead4'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a1e14'; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); x.fillStyle = '#2a1a10'; x.font = '900 34px "Noto Sans TC",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(I.name, w / 2, h / 2 + 2); }); }
let tool = null; // { I, g, pouring }
const stream = MESH(new THREE.CylinderGeometry(0.006, 0.01, 1, 8, 1, true), sauceMat.clone(), false); stream.visible = false; scene.add(stream);
function holdTool(I) { dropTool(); const g = toolModel(I); g.position.set(ST.plate.x + 0.55, 0.6, ST.plate.z - 0.1); scene.add(g); tool = { I, g, pouring: 0 }; ui.tool(I); SND.tap(); }
function dropTool() { if (!tool) return; scene.remove(tool.g); tool = null; stream.visible = false; ui.tool(null); }

// ---------- 鍋上方的進度條、名牌（HTML，跟著 3D 位置） ----------
const labels = {};
for (const k of ['board', 'pan', 'pot', 'fry', 'grill', 'steam', 'plate']) { const s = ST[k]; const e = el('div', 'stlab' + (k === 'plate' ? ' pl' : '') + (k === 'board' ? ' nobar' : ''), $('#labels'), `<b>${s.verb}</b><span>${s.name}</span><i class="bar"><em></em></i><small></small>`); labels[k] = e; }
function updLabels() {
  for (const k in labels) { const s = ST[k], e = labels[k]; _v.set(s.x, 0, s.z + (k === 'plate' ? s.r + 0.1 : k === 'board' ? 0.36 : s.r + 0.16)); _v.project(camera); const x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H; e.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-50%)`;
    if (s.verb === '切' || k === 'plate') { e.classList.toggle('has', s.batches.length > 0); continue; }
    const bs = s.batches; e.classList.toggle('has', bs.length > 0); if (!bs.length) continue;
    const d = Math.max(...bs.map(b => b.d)), cd = Math.max(...bs.map(b => b.cd || 0)), c = COOK[k];
    const st = cd > 0.25 ? ['焦了！', 'burnt'] : d >= 1.6 && c.mush ? ['煮爛了', 'over'] : d >= 1 ? ['熟了', 'done'] : d >= 0.6 ? ['快好了', 'near'] : ['生的', 'raw'];
    e.querySelector('em').style.width = clamp(d / 1.6, 0, 1) * 100 + '%'; e.querySelector('small').textContent = st[0]; e.dataset.s = st[1];
  }
}

// ---------- 點、拖、劃 ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let dragB = null, dragOff = null, swipe = null, pdown = null;
function setPtr(e) { const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, camera); }
function hitBatch() { const ims = batches.map(b => b.im); const h = ray.intersectObjects(ims, false)[0]; if (h) return { b: h.object.userData.batch, p: h.point, inst: h.instanceId };
  // 沒點正中某一塊：點在一堆切好的東西範圍裡也算拿起整批（小塊很難點準）
  let best = null, bd = 9; for (const b of batches) { const p = hitPlane(b.g.position.y + 0.02); if (!p) continue; const d = Math.hypot(p.x - b.g.position.x, p.z - b.g.position.z) - (b.spread || 0) - b.rad * SC * 0.6; if (d < bd) { bd = d; best = { b, p }; } } return bd < 0.05 ? best : null; }
function hitPlane(y) { plane.constant = -y; const p = new THREE.Vector3(); return ray.ray.intersectPlane(plane, p) ? p : null; }
function nearStation(p) { let best = null, bd = 9; for (const k in ST) { const s = ST[k]; const d = Math.hypot(p.x - s.x, p.z - s.z) - s.r; if (d < bd) { bd = d; best = s; } } return bd < 0.25 ? best : null; }
const surfaces = () => [ST.plate.plateMesh, ...batches.map(b => b.im)];
canvas.addEventListener('pointerdown', e => {
  if (ui.blocked()) return; canvas.setPointerCapture(e.pointerId); setPtr(e); pdown = { x: e.clientX, y: e.clientY, t: performance.now() };
  if (tool) { tool.pouring = 1; pourAt(); return; }
  const h = hitBatch();
  if (h) { dragB = h.b; const p = hitPlane(0.35) || h.p; dragOff = new THREE.Vector3(dragB.g.position.x - p.x, 0, dragB.g.position.z - p.z); dragB.lift = 0; SND.tap(); ui.hint(h.b.st && h.b.st.key === 'board' ? '拖到鍋子＝下鍋煮，拖到盤子＝生的直接上；從砧板空白處劃過＝切' : '拖到別的鍋或盤子；放回砧板可以再切'); return; }
  const p = hitPlane(0.1); if (p && ST.board.batches.length && Math.hypot(p.x - ST.board.x, p.z - ST.board.z) < 1.5) { swipe = { pts: [p], hit: new Set() }; }
});
canvas.addEventListener('pointermove', e => {
  setPtr(e);
  if (tool) { if (tool.pouring) pourAt(); else { const p = hitPlane(0.45); if (p) { tool.g.position.lerp(new THREE.Vector3(p.x + 0.1, 0.45, p.z + 0.05), 0.6); tool.g.rotation.set(0, 0, 0); } } return; }
  if (dragB) { const p = hitPlane(0.35); if (p) { dragB.g.position.set(p.x + dragOff.x, 0.35, p.z + dragOff.z); const s = nearStation(dragB.g.position); for (const k in labels) labels[k].classList.toggle('tgt', s && s.key === k); } return; }
  if (swipe) { const p = hitPlane(0.1); if (!p) return; swipe.pts.push(p); const k = ST.board.knife; k.position.copy(ST.board.g.worldToLocal(p.clone())).add(new THREE.Vector3(-0.2, 0.06, 0)); k.rotation.set(0, Math.atan2(-(p.z - swipe.pts[Math.max(0, swipe.pts.length - 4)].z), p.x - swipe.pts[Math.max(0, swipe.pts.length - 4)].x) * 0 + 0.15, -0.2);
    for (const b of ST.board.batches) { const bx = b.g.position.x, bz = b.g.position.z; if (Math.hypot(p.x - bx, p.z - bz) < Math.max(0.07, b.rad * SC * 0.9 + (b.n > 1 ? 0.08 : 0))) swipe.hit.add(b); } }
});
function endPtr(e) {
  if (tool) { tool.pouring = 0; stream.visible = false; tool.g.rotation.set(0, 0, 0); tool.g.position.y = 0.45; return; }
  if (dragB) { const b = dragB; dragB = null; for (const k in labels) labels[k].classList.remove('tgt'); const s = nearStation(b.g.position); if (s) { const lx = b.g.position.x - s.x, lz = b.g.position.z - s.z; moveTo(b, s, s.key === 'plate' ? lx : null, s.key === 'plate' ? lz : null); SND.plop(); if (s.verb !== '切' && s.key !== 'plate') { if (NOCOOK(b.I)) ui.toast(b.I.name + '：這個通常不用煮喔（照樣幫你放進去了）'); else SND.hiss(); ui.hint(s.name + '在' + s.verb + '：看上面的進度條，熟了就拖出來，太久會' + (COOK[s.key].char ? '焦' : '爛')); } if (s.key === 'plate') ui.hint('擺好了！可以繼續加料，或拿醬瓶在盤子上劃過淋醬'); if (s.key === 'steam' && s.lid) s.lidT = 1; } else { layout(b, b.st); } ui.refresh(); return; }
  if (swipe) { const sw = swipe; swipe = null; const k = ST.board.knife; k.position.copy(ST.board.knifeHome); k.rotation.set(0, 0.15, 0);
    const L = sw.pts.length > 1 ? sw.pts[0].distanceTo(sw.pts[sw.pts.length - 1]) : 0; if (L < 0.08 || !sw.hit.size) { if (L > 0.08) ui.hint('刀要劃過食材才切得到喔'); return; }
    let any = 0; for (const b of sw.hit) { const mx = MAXLV(b.I); if (mx === 0) { ui.toast(b.I.name + '不用切，直接拖去煮或上盤吧'); continue; } if (b.lv >= mx) { ui.toast(b.I.name + '已經切到最細了'); continue; } b.lv++; any = 1; build(b); b.pop = 1; } if (any) { SND.chop(); reflowBoard(); const b = [...sw.hit][0]; ui.hint(b.I.name + '：' + cutName(b) + '（再劃一刀切更細）'); ui.refresh(); } }
}
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
const CUTN = ['整個', '對半', '切塊', '切片', '切絲', '切末'];
function cutName(b) { const c = wholeOf(b.I).cut; if (c === 'egg') return b.lv ? '打開了' : '整顆'; if (c === 'ring' && b.lv >= 3) return b.lv === 3 ? '切圈' : '細圈'; if (c === 'flat') return ['整片', '撕大片', '撕小片', '切絲', '細絲', '切碎'][b.lv]; return CUTN[b.lv]; }
// 淋醬／撒粉：從手指位置往下找第一個表面（食材或盤子）
let lastPour = 0;
function pourAt() {
  if (!tool) return; const now = performance.now(); const I = tool.I, liquid = POUR.has(I.arch);
  const hs = ray.intersectObjects(surfaces(), false); const h = hs[0]; if (!h) { stream.visible = false; return; }
  const owner = h.object.userData.batch || plateOwner; if (!h.object.userData.batch && Math.hypot(h.point.x - ST.plate.x, h.point.z - ST.plate.z) > 0.58) { stream.visible = false; return; }
  const n = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 1, 0); if (n.y < 0.2) n.set(0, 1, 0);
  // 瓶口（或罐口）對準落點上方：液體瓶傾斜約 115°，粉罐倒過來上下抖
  const tilt = liquid ? (I.arch === 'paste' ? 1.6 : 2.0) : 2.6 + Math.sin(now / 45) * 0.25; tool.g.rotation.set(0, 0, tilt); const mouth = new THREE.Vector3(0, I.arch === 'liquid' ? 0.34 : liquid ? 0.15 : 0.2, 0).applyEuler(tool.g.rotation); const want = h.point.clone().add(new THREE.Vector3(0, liquid && I.arch === 'liquid' ? 0.2 : 0.09, 0)).sub(mouth); tool.g.position.lerp(want, 0.5); const tp = tool.g.position;
  if (liquid) { const nz = tp.clone().add(mouth); const L = nz.distanceTo(h.point); stream.visible = I.arch === 'liquid'; stream.position.copy(nz).lerp(h.point, 0.5); stream.scale.set(1, L, 1); stream.lookAt(h.point); stream.rotateX(Math.PI / 2); stream.material.color.set(I.raw);
    if (now - lastPour > 16) { lastPour = now; const sz = I.arch === 'paste' ? 0.016 : 0.011; for (let k = 0; k < (I.arch === 'paste' ? 1 : 2); k++) addDot(owner, 'drop', h.point.clone().add(new THREE.Vector3((R() - 0.5) * 0.008, 0.002, (R() - 0.5) * 0.008)), n, I.raw, sz, I); if (R() < 0.3) SND.pour(); } }
  else if (now - lastPour > 40) { lastPour = now; const kind = I.arch === 'flake' ? 'flake' : 'dust'; for (let k = 0; k < (kind === 'flake' ? 1 : 6); k++) { const o = new THREE.Vector3((R() - 0.5) * 0.08, 0, (R() - 0.5) * 0.08); ray.ray.origin.add(o); const h2 = ray.intersectObjects(surfaces(), false)[0]; ray.ray.origin.sub(o); if (!h2) continue; const ow = h2.object.userData.batch || plateOwner; const nn = h2.face ? h2.face.normal.clone().transformDirection(h2.object.matrixWorld) : new THREE.Vector3(0, 1, 0); addDot(ow, kind, h2.point, nn.y < 0.2 ? new THREE.Vector3(0, 1, 0) : nn, I.raw, kind === 'flake' ? 0.03 : I.arch === 'seed' ? 0.011 : I.arch === 'sprinkle' ? 0.01 : 0.005, I); } SND.shake(); }
}

// ---------- 每一格 ----------
let last = performance.now(), T = 0; const bubbles = [];
const bubG = new THREE.SphereGeometry(1, 8, 6), bubM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 1.5 });
const BUB = new THREE.InstancedMesh(bubG, bubM, 120); BUB.count = 0; BUB.frustumCulled = false; scene.add(BUB);
const steamTex = canvasTex(128, 128, (x, w) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, w, w); });
const puffs = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 })); s.raycast = () => {}; scene.add(s); puffs.push({ s, life: 0 }); }
function puff(x, y, z, sz, dark) { const p = puffs.find(p => p.life <= 0); if (!p) return; p.life = 1; p.s.position.set(x + (R() - 0.5) * 0.2, y, z + (R() - 0.5) * 0.2); p.sz = sz; p.s.material.color.set(dark ? 0x3a3430 : 0xffffff); }
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  let sizzle = 0; BUB.count = 0;
  for (const k of ['pan', 'pot', 'fry', 'grill', 'steam']) { const s = ST[k], c = COOK[k];
    for (const b of s.batches) { if (b === dragB) continue; const sp = (1 + b.lv * 0.22) / c.t * (b.I.cat === 'veg' || b.I.cat === 'fruit' || b.I.cat === 'mush' ? 1.25 : 1); b.d += dt * sp; if (c.char && b.d > c.char) b.cd = (b.cd || 0) + dt * sp * 0.9; if (c.mush && b.d > c.mush) b.mush = (b.d - c.mush) * 0.4; if (k === 'pot' || k === 'steam') b.wet = 1; tint(b);
      if (k === 'pan' || k === 'grill') { sizzle = Math.max(sizzle, b.cd > 0.2 ? 0.4 : 1); if (R() < dt * (b.cd > 0.2 ? 6 : 2)) puff(s.x, s.y + 0.15, s.z, 0.25, b.cd > 0.2); if (!b.jig) b.jig = []; for (let i = 0; i < b.n; i++) b.jig[i] = Math.max(0, Math.sin(T * 20 + i * 3)) * 0.004; place(b); }
      if (k === 'fry') { sizzle = Math.max(sizzle, 0.8); }
      if (k === 'steam' && R() < dt * 4) puff(s.x, 0.75, s.z - 0.05, 0.4); }
    // 油鍋冒泡、水滾
    const n = s.batches.length; if ((k === 'fry' || k === 'pot') && n) { for (let i = 0; i < 28 && BUB.count < 120; i++) { const a = i * 2.4 + T * (k === 'fry' ? 3 : 1.2), rr0 = ((i * 0.37 + T * 0.3) % 1) * s.r * 0.9; const life = (T * (k === 'fry' ? 3 : 1.5) + i * 0.13) % 1; _v.set(s.x + Math.cos(a) * rr0, s.y + 0.005 + life * 0.01, s.z + Math.sin(a) * rr0); const sz = (k === 'fry' ? 0.008 : 0.012) * Math.sin(life * Math.PI); _s.set(sz, sz * 0.6, sz); _m.compose(_v, _q.identity(), _s); BUB.setMatrixAt(BUB.count++, _m); } if (k === 'pot' && R() < dt * 3) puff(s.x, s.y + 0.15, s.z, 0.3); if (R() < dt * 4) SND.bubble(); }
  }
  BUB.instanceMatrix.needsUpdate = true; SND.sizzle(sizzle);
  for (const p of puffs) if (p.life > 0) { p.life -= dt * 0.7; p.s.position.y += dt * 0.35; const k = 1 - p.life; p.s.scale.setScalar(p.sz * (0.5 + k)); p.s.material.opacity = Math.sin(p.life * Math.PI) * 0.35; }
  // 蒸籠蓋：有東西在蒸時掀到後面斜靠
  const sl = ST.steam.lid; if (sl) { const want = ST.steam.batches.length ? 1 : 0; sl.userData.k = lerp(sl.userData.k || 0, want, 0.08); const k = sl.userData.k; sl.position.set(0, 0.57 - k * 0.12, -k * 0.62); sl.rotation.x = -k * 1.32; }
  // 剛切的那一刀：塊往外彈一下
  for (const b of batches) if (b.pop) { b.pop = Math.max(0, b.pop - dt * 3); const k = 1 + Math.sin(b.pop * Math.PI) * 0.25; b.g.scale.setScalar(SC * k); }
  if (dragB) { dragB.lift = Math.min(1, (dragB.lift || 0) + dt * 6); dragB.g.rotation.z = Math.sin(T * 9) * 0.04; } else for (const b of batches) b.g.rotation.z = 0;
  updLabels();
  renderer.render(scene, camera);
}
let running = true;
function loop(now) { if (running) frame(now); requestAnimationFrame(loop); }

// ---------- 食材縮圖（同一套 3D 模型，畫進小圖給食材櫃用） ----------
const TS = 112, thumbRT = new THREE.WebGLRenderTarget(TS, TS, { samples: 4 }); thumbRT.texture.colorSpace = THREE.SRGBColorSpace;
const tScene = new THREE.Scene(); tScene.environment = scene.environment; tScene.add(new THREE.HemisphereLight(0xffe2c8, 0x3a2418, 1.1)); { const l = new THREE.DirectionalLight(0xffe0c0, 1.8); l.position.set(-1, 3, 2); tScene.add(l); const l2 = new THREE.DirectionalLight(0x9ab0ff, 0.5); l2.position.set(2, 1, -2); tScene.add(l2); }
const tCam = new THREE.PerspectiveCamera(30, 1, 0.01, 10);
const thumbCache = {}; const px = new Uint8Array(TS * TS * 4); const tc = document.createElement('canvas'); tc.width = tc.height = TS; const tcx = tc.getContext('2d'); const idata = tcx.createImageData(TS, TS);
function thumb(I) {
  if (thumbCache[I.id]) return thumbCache[I.id];
  let o; if (isTool(I) && !['seed', 'flake', 'sprinkle'].includes(I.arch)) o = saucer(I); else { const w = wholeOf(I); o = new THREE.Mesh(w.g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })); }
  tScene.add(o); const box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3()).length();
  tCam.position.set(c.x, c.y + sz * 1.05, c.z + sz * 1.45); tCam.lookAt(c); tCam.updateProjectionMatrix();
  const bg = scene.background; tScene.background = null; renderer.setRenderTarget(thumbRT); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(tScene, tCam); renderer.readRenderTargetPixels(thumbRT, 0, 0, TS, TS, px); renderer.setRenderTarget(null); renderer.setClearColor(0x1d100b, 1);
  tScene.remove(o); if (o.isMesh) o.material.dispose();
  for (let y = 0; y < TS; y++) idata.data.set(px.subarray((TS - 1 - y) * TS * 4, (TS - y) * TS * 4), y * TS * 4); tcx.putImageData(idata, 0, 0);
  return (thumbCache[I.id] = tc.toDataURL('image/png'));
}

// ---------- 介面 ----------
const judge = createJudge({ ING, BY, IMGS, el, $ });
var ui = (() => {
  const dr = $('#drawer'), tabs = $('#tabs'), subs = $('#subs'), grid = $('#grid'), q = $('#q');
  let cat = 'meat', sub = null, fav = loadFav();
  function loadFav() { try { return JSON.parse(localStorage.getItem('izakaya-kitchen-fav') || '[]'); } catch (e) { return []; } }
  function saveFav() { try { localStorage.setItem('izakaya-kitchen-fav', JSON.stringify(fav)); } catch (e) {} }
  const tabList = [['fav', '常用', '★'], ...CATS.map(c => [c[0], c[1], c[2]])];
  tabList.forEach(([k, n, ic]) => { const b = el('button', 'tab', tabs, `<i>${ic}</i><span>${n}</span>`); b.dataset.k = k; b.onclick = () => { cat = k; sub = null; q.value = ''; render(); SND.tap(); }; });
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { const t = e.target; io.unobserve(t); queue.push(t); } }, { root: grid, rootMargin: '80px' });
  const queue = []; setInterval(() => { for (let i = 0; i < 4 && queue.length; i++) { const t = queue.shift(); const I = BY[t.dataset.id]; t.querySelector('img').src = thumb(I); t.classList.add('ok'); } }, 30);
  function list() {
    const s = q.value.trim(); if (s) return ING.filter(I => I.name.includes(s) || I.sub.includes(s) || I.id.includes(s.toLowerCase()));
    if (cat === 'fav') return fav.map(id => BY[id]).filter(Boolean);
    return ING.filter(I => I.cat === cat && (!sub || I.sub === sub));
  }
  function render() {
    [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.k === cat && !q.value.trim()));
    subs.innerHTML = ''; const C = CATS.find(c => c[0] === cat);
    if (C && !q.value.trim() && C[3].length > 1) { const all = el('button', 'sub' + (sub ? '' : ' on'), subs, '全部'); all.onclick = () => { sub = null; render(); }; C[3].forEach(x => { const b = el('button', 'sub' + (sub === x ? ' on' : ''), subs, x); b.onclick = () => { sub = x; render(); SND.tap(); }; }); }
    grid.innerHTML = ''; const L = list();
    if (!L.length) el('div', 'empty', grid, cat === 'fav' && !q.value.trim() ? '長按（或右鍵）食材可以加進常用' : '找不到「' + q.value + '」');
    for (const I of L) { const t = el('button', 'ing', grid, `<img alt=""><span>${I.name}</span>${fav.includes(I.id) ? '<b class="star">★</b>' : ''}${isTool(I) ? '<b class="tl">' + (POUR.has(I.arch) ? '淋' : '撒') + '</b>' : ''}`); t.dataset.id = I.id; if (thumbCache[I.id]) { t.querySelector('img').src = thumbCache[I.id]; t.classList.add('ok'); } else io.observe(t);
      let lp = 0, tm = null; t.addEventListener('pointerdown', () => { lp = 0; tm = setTimeout(() => { lp = 1; toggleFav(I); }, 550); }); t.addEventListener('pointerup', () => clearTimeout(tm)); t.addEventListener('pointerleave', () => clearTimeout(tm)); t.addEventListener('contextmenu', ev => { ev.preventDefault(); });
      t.onclick = () => { if (lp) return; pick(I); }; }
    grid.scrollTop = 0;
  }
  function toggleFav(I) { const i = fav.indexOf(I.id); if (i >= 0) fav.splice(i, 1); else fav.unshift(I.id); saveFav(); toast(i >= 0 ? '已從常用拿掉 ' + I.name : '★ 加進常用：' + I.name); render(); }
  q.addEventListener('input', () => render());
  function pick(I) {
    if (isTool(I)) { holdTool(I); hint('拿著' + I.name + '：在盤子或食材上劃過就會' + (POUR.has(I.arch) ? '淋上去' : '撒上去')); return; }
    if (ST.board.batches.length >= 6) { toast('砧板滿了，先把東西拖去鍋子或盤子'); return; }
    const b = makeBatch(I); moveTo(b, ST.board); b.pop = 1; SND.plop(); dropTool();
    const c = wholeOf(I).cut; hint(I.name + (c === 'pile' ? '：不用切，按住拖去鍋子或盤子' : c === 'egg' ? '：從砧板空白處劃過＝打蛋，或整顆拖去煮' : '：從砧板空白處劃過＝切一刀，按住拖去鍋子或盤子')); refresh();
  }
  function hint(s) { $('#hint').textContent = s; }
  let tt = null; function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }
  function tool_(I) { const e = $('#toolchip'); if (!I) { e.classList.remove('on'); return; } e.innerHTML = `<span>手上：${I.name}</span><button data-a="drop">放回</button>`; e.classList.add('on'); }
  function refresh() { const n = ST.plate.batches.length + Object.keys(plateOwner.sauce).length; $('#done').disabled = ST.plate.batches.length === 0; $('#done').textContent = ST.plate.batches.length ? '完成上菜！' : '盤子還是空的'; }
  let blocked = false;
  document.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; const k = a.dataset.a;
    if (k === 'drop') { dropTool(); hint('放回去了'); }
    else if (k === 'clear') { if (!batches.length && !plateOwner._drop && !plateOwner._dust) return; if (!confirm('清空砧板、鍋子和盤子，重新來過？')) return; clearAll(); }
    else if (k === 'done') { serve(); }
    else if (k === 'book') { judge.book(); }
    else if (k === 'help') { $('#help').classList.add('on'); blocked = true; }
    else if (k === 'helpx') { $('#help').classList.remove('on'); blocked = false; }
    else if (k === 'again') { judge.close(); blocked = false; clearAll(); }
    else if (k === 'back') { judge.close(); blocked = false; }
    else if (k === 'home') { try { if (parent !== window) parent.postMessage('ktx', '*'); else location.href = '../../'; } catch (er) {} }
  });
  return { render, hint, toast, tool: tool_, refresh, blocked: () => blocked || judge.open(), setBlocked: v => { blocked = v; } };
})();
function clearAll() { dropTool(); for (const b of [...batches]) removeBatch(b); for (const k of ['_drop', '_dust', '_flake', '_gold']) if (plateOwner[k]) { plateOwner.g.remove(plateOwner[k]); plateOwner[k] = null; } plateOwner.sauce = {}; ui.refresh(); ui.hint('從右邊挑食材開始吧'); }

// ---------- 上菜：拍一張盤子的照片，交給客人評 ----------
function snapPlate() {
  const s = ST.plate, cam = new THREE.PerspectiveCamera(34, 1, 0.05, 20); cam.position.set(s.x, 1.25, s.z + 0.8); cam.lookAt(s.x, 0.02, s.z + 0.02); const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const hidden = []; for (const k in ST) if (k !== 'plate') { ST[k].g.visible = false; hidden.push(ST[k].g); } for (const b of batches) if (b.st !== s) { b.g.visible = false; hidden.push(b.g); } labels.plate.style.visibility = 'hidden';
  if (tool) tool.g.visible = false;
  renderer.setRenderTarget(rt); renderer.render(scene, cam); const buf = new Uint8Array(512 * 512 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 512, 512, buf); renderer.setRenderTarget(null); rt.dispose();
  hidden.forEach(g => (g.visible = true)); labels.plate.style.visibility = ''; if (tool) tool.g.visible = true;
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), id = x.createImageData(512, 512); for (let y = 0; y < 512; y++) id.data.set(buf.subarray((511 - y) * 2048, (512 - y) * 2048), y * 2048); x.putImageData(id, 0, 0); return c;
}
function serve() {
  if (!ST.plate.batches.length) return; dropTool();
  const items = ST.plate.batches.map(b => ({ id: b.I.id, lv: b.lv, m: b.hist.slice(), d: +b.d.toFixed(2), cd: +(b.cd || 0).toFixed(2), n: b.n, bat: b.bat, sauce: { ...b.sauce } }));
  const sauce = { ...plateOwner.sauce }; for (const b of ST.plate.batches) for (const k in b.sauce) sauce[k] = (sauce[k] || 0) + b.sauce[k];
  // 擺盤：每批在盤子上的位置（評分看有沒有散開、有沒有疊高）
  const spots = ST.plate.batches.map(b => [b.cx, b.cz, Math.max(...b.local.map(p => p[1]))]);
  const img = snapPlate();
  ui.setBlocked(true); SND.fan(); judge.show({ items, sauce, spots, img });
}

// ---------- 開始 ----------
ui.render(); ui.refresh(); resize(); addEventListener('resize', resize);
requestAnimationFrame(loop);
if (!localStorage.getItem('izakaya-kitchen-help')) { $('#help').classList.add('on'); ui.setBlocked(true); try { localStorage.setItem('izakaya-kitchen-help', '1'); } catch (e) {} }
// 測試用
window.__kt = { plateSauce: () => plateOwner.sauce, ST, batches, BY, pick: id => ui.render && (BY[id] && (isTool(BY[id]) ? holdTool(BY[id]) : (() => { const b = makeBatch(BY[id]); moveTo(b, ST.board); return b; })())), moveTo: (b, k) => moveTo(b, ST[k]), cut: (b, n) => { for (let i = 0; i < n; i++) if (b.lv < MAXLV(b.I)) { b.lv++; build(b); } reflowBoard(); }, cook: (b, d) => { b.d = d; tint(b); place(b); }, serve, camera, renderer, scene, thumb, holdTool, dropTool, pourAt: (x, y) => { ptr.set(x, y); ray.setFromCamera(ptr, camera); if (tool) { tool.pouring = 1; pourAt(); tool.pouring = 0; } }, wholeOf, ING, frame: t => frame(t), stop: () => { running = false; }, project: (x, y, z) => { _v.set(x, y, z).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H]; } };
