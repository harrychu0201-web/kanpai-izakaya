/* 招牌菜工房（試玩樣品，第二版）— dev/kitchen/kitchen.html
   2026-12-18 Harry 看過第一版後要求：食材去市場／超商買、要有冰箱烤箱炸鍋電鍋像真的廚房、切東西要自己切、介面不要單調、以後這個廚房「什麼都不能自動完成」。
   一句話：自己去買、自己切、自己控制火候，做出全世界只有你做得出的招牌菜，客人照他的口味評。
   畫面：C 暖燈夜攤。鏡頭一次只看一件事（切菜、爐台、炸鍋、電鍋、烤箱、餐桌各一個近景），廚房總覽只是選單。
   流程：🛒市場買 → 🧊冰箱拿到手上（畫面下排）→ 砧板上手指劃線＝刀口 → 開火／加水／拖進去／自己看顏色拿出來 → 🍽餐桌擺盤、淋醬撒粉 → 上菜。
   不在遊戲裡、不接 Firebase（零費用）；錢包、冰箱、配方只存在這台裝置。
   規則：這個廚房裡沒有任何動作可以自動完成（沒有自動切、自動煮好、自動出餐）。 */
import * as THREE from 'three';
import { createModels } from '../wagashi3d/models.js';
import { createDishes } from '../wagashi3d/dishes.js';
import { createShapes } from './shapes.js';
import { createAppliances } from './appl.js';
import { sliceGeometry } from './cut.js';
import { STALLS, START_CASH } from './market.js';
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
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf4e6cf); scene.fog = new THREE.Fog(0xf4e6cf, 9, 16);
const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 40);
let W = 1, H = 1, DRAWER = 0;
const VIEWS = {}; // 鏡頭位置在下面 world 之後定義；resize 時用
let curCam = { p: new THREE.Vector3(0, 4, 5), l: new THREE.Vector3(0, 0.2, 0.2) }, camT = null, camTo = null, viewName = 'over';
function aspectK() { return clamp(2.16 / (W / H), 1, 1.9); }
function resize() {
  W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); applyCam();
}
function applyCam() { const v = VIEWS[viewName]; if (!v) return; const k = aspectK(); const l = curCam.l, p = curCam.p; camera.position.set(l.x + (p.x - l.x) * k, l.y + (p.y - l.y) * k, l.z + (p.z - l.z) * k); camera.lookAt(l); }
const MESH = (g, m, sh) => { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const MD = createModels({ mesh: MESH, canvasTex });
const D = createDishes(MD);
const SH = createShapes(MD);
const { M, mat, std, phys, lathe, rbox, add } = MD;
const sauceMat0 = null;

{ const e = new THREE.Scene(); e.background = new THREE.Color(0xd9c4a6);
  const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.04).texture; pm.dispose(); scene.environmentIntensity = 0.55; }
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8b994, 1.45));
const sun = new THREE.DirectionalLight(0xfff3e0, 1.5); sun.position.set(-3, 9, 5); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 2.5, bottom: -2.5, near: 1, far: 25 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; scene.add(sun);
const rim = new THREE.DirectionalLight(0xdfe8ff, 0.45); rim.position.set(5, 4, -3); scene.add(rim);
const spot = new THREE.SpotLight(0xffe2b8, 8, 14, 0.85, 1.0, 1.4); spot.position.set(0.3, 5.4, 2.4); spot.target.position.set(0.1, 0, 0.3); scene.add(spot, spot.target);
const spot2 = new THREE.SpotLight(0xffe2b8, 3, 12, 0.75, 0.9, 1.5); spot2.position.set(-1.6, 4.4, 4.5); spot2.target.position.set(-0.6, 0, 0.6); scene.add(spot2, spot2.target);

// 吧台：深色木桌（厚度、前緣倒角）＋後面一道矮牆
const woodT = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#c08552'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.strokeStyle = R() < .5 ? '#8a5530' : '#dba878'; x.globalAlpha = .12 + R() * .25; x.lineWidth = 1 + R() * 3; x.beginPath(); const y = R() * h; x.moveTo(0, y); for (let k = 0; k <= 12; k++) x.lineTo(k * w / 12, y + Math.sin(k * .8 + i) * 5); x.stroke(); } x.globalAlpha = 1; });
woodT.wrapS = woodT.wrapT = THREE.RepeatWrapping; woodT.repeat.set(2, 3);
{ const top = MESH(rbox(7, 0.16, 3.4, 0.04, 4), std({ map: woodT, roughness: 0.62 }), false); top.receiveShadow = true; top.position.set(0, -0.08, 0.3); scene.add(top);
  const wallT = canvasTex(512, 512, (x, w, h) => { const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? '#fbf3e6' : '#f4e8d4'; x.fillRect(i * s, j * s, s, s); } x.strokeStyle = '#dcc7a6'; x.lineWidth = 4; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.stroke(); x.beginPath(); x.moveTo(0, i * s); x.lineTo(w, i * s); x.stroke(); } }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(7, 2);
  const wall = MESH(new THREE.PlaneGeometry(14, 4), std({ map: wallT, roughness: 0.6 }), false); wall.position.set(-1.5, 1.1, -1.45); scene.add(wall);
  // 地板（比檯面低 0.9，冰箱站在地上）＋檯面下的櫃子正面
  const floorT = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#c9a27a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#c9a27a' : '#b88f68'; x.fillRect(i * 64, j * 64, 64, 64); } x.strokeStyle = 'rgba(110,80,55,.7)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 2);
  const flr = MESH(new THREE.PlaneGeometry(14, 6), std({ map: floorT, color: 0xffffff, roughness: 0.75 }), false); flr.rotation.x = -Math.PI / 2; flr.position.set(-1.5, -0.9, 0.5); flr.receiveShadow = true; scene.add(flr);
  const cab = MESH(rbox(6.9, 0.72, 0.08, 0.02), std({ color: 0xa8774c, roughness: 0.7 }), false); cab.position.set(0, -0.54, 1.95); scene.add(cab);
  const endp = MESH(rbox(0.08, 0.84, 3.3, 0.02), std({ color: 0xa8774c, roughness: 0.7 }), false); endp.position.set(-3.46, -0.5, 0.3); scene.add(endp);
  const fl = new THREE.PointLight(0xfff0dc, 3, 6, 1.6); fl.position.set(-4.6, 1.2, 0.9); scene.add(fl);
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
const A = createAppliances({ MD, MESH, canvasTex, D });
const ST = {}, HITS = [], EXTRA = []; // ST 站台：board 砧板、plate 盤子、pan 煎、pot 煮、fry 炸、oven 烤、steam 電鍋
function station(key, name, x, z, r, y, verb) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const s = { key, name, verb, g, x, z, r, y, batches: [], sc: 1, ox: 0, oz: 0 }; ST[key] = s; return s; }
const collect = g => g.traverse(o => { if (o.userData && o.userData.tag && !HITS.includes(o)) HITS.push(o); });
{ // 砧板（刀放在旁邊）
  const s = station('board', '砧板', -1.3, 0.75, 0.62, 0.1, '切'); { const cb = MD.cuttingBoard(1.12, 0.72); cb.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.8); } }); add(s.g, cb); }
  const k = knifeModel(); k.position.set(0.7, 0.11, 0.05); k.rotation.y = 1.2; s.g.add(k); s.knife = k; s.knifeHome = k.position.clone(); s.knifeRot = k.rotation.y;
}
{ const s = station('plate', '盤子', 0.7, 0.75, 0.56, 0.03, '擺'); const p = MD.plate(0.66, { rim: 0x2c3a58, body: 0x4a6ea8 }); s.g.add(p); s.plateMesh = p; }
function cookware(key, name, verb, x, build, r, y, sc, gy) { const s = station(key, name, x, -0.62, r * sc, y * sc + (gy || 0), verb); const inner = new THREE.Group(); inner.scale.setScalar(sc); s.g.add(inner); s.g.position.y = gy || 0; build(inner, s); s.sc = sc; s.inner = inner; return s; }
cookware('pan', '平底鍋', '煎', -1.74, (g, s) => { // 鑄鐵平底鍋：厚底、外翻鍋緣、木柄（柄朝左後，不擋盤子）
  add(g, MESH(lathe([[0, 0.012], [0.36, 0.012], [0.4, 0.03], [0.43, 0.1], [0.445, 0.11], [0.43, 0.115], [0.41, 0.1], [0.385, 0.045], [0.35, 0.03], [0, 0.03]], 48), M.iron()));
  const oil = MESH(new THREE.CircleGeometry(0.35, 40), std({ color: 0x2a1a10, roughness: 0.15, metalness: 0.3 }), false); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.032; g.add(oil);
  const h = new THREE.Group(); h.position.set(-0.43, 0.09, -0.06); h.rotation.y = 0.25; g.add(h); add(h, MESH(rbox(0.14, 0.04, 0.05, 0.015), M.iron()), -0.06, 0, 0); add(h, MESH(new THREE.CylinderGeometry(0.03, 0.034, 0.36, 12), M.wood('#5a3418', '#2a1408')), -0.3, 0, 0).rotation.z = Math.PI / 2;
}, 0.34, 0.035, 0.92, 0.1);
cookware('pot', '鍋子', '煮', -0.88, (g, s) => { // 雪平鍋＋滾水
  add(g, MESH(lathe([[0, 0], [0.33, 0], [0.36, 0.02], [0.37, 0.27], [0.385, 0.285], [0.36, 0.285], [0.35, 0.04], [0, 0.04]], 48), mat('yuki2', () => std({ color: 0xd8d0c4, metalness: 0.85, roughness: 0.3, bumpMap: MD.powderTex('#888'), bumpScale: 0.5 }))));
  add(g, MESH(new THREE.CylinderGeometry(0.032, 0.032, 0.44, 10), M.wood('#a8764a', '#5a3818')), -0.58, 0.24, 0).rotation.z = Math.PI / 2 - 0.25;
  const w = MESH(new THREE.CircleGeometry(0.345, 40), std({ color: 0xbcd4d8, roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 1.6 }), false); w.rotation.x = -Math.PI / 2; w.position.y = 0.2; g.add(w); s.water = w;
}, 0.3, 0.07, 0.88, 0.1);
const HOB = {}; { const g = new THREE.Group(); g.position.set(0, 0, -0.62); scene.add(g); A.hobP(g, HOB, [-1.74, -0.88]); collect(g); EXTRA.push(g); HOB.g = g; }
const FRY = {}; cookware('fry', '炸鍋', '炸', 0.05, (g, s) => { A.fryerP(g, FRY); collect(g); }, 0.3, 0.1, 0.9);
FRY.by = 0.36; FRY.byT = 0.36; // 炸籃底的高度：0.36＝掛在鉤子上，0.09＝泡在油裡
const RC = { lidOpen: false, inner: 0, outer: 0, on: false, t: 0, dur: 1, lidK: 0 };
cookware('steam', '電鍋', '蒸', 1.05, (g, s) => { A.riceP(g, RC); collect(g); }, 0.22, 0.15, 1.0);
const OV = { open: false, doorK: 0, temp: 0, v: 0 };
cookware('oven', '烤箱', '烤', 2.3, (g, s) => { D.ovenP(g); OV.door = g.userData.door; const hs = (x, y, z, tag, r) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); h.visible = false; h.position.set(x, y, z); h.userData.tag = tag; g.add(h); }; hs(-0.08, 0.45, 0.42, 'odoor', 0.32); hs(0.53, 0.68, 0.42, 'oknob', 0.1); collect(g); }, 0.4, 0.3, 0.9);
ST.oven.ox = -0.08 * 0.9; ST.oven.oz = 0.03 * 0.9;
const FR = { g: new THREE.Group(), open: false, k: 0 }; FR.g.position.set(-4.5, -0.9, -0.5); FR.g.scale.setScalar(1.15); scene.add(FR.g); A.fridgeP(FR.g); collect(FR.g); FR.door = FR.g.userData.door; EXTRA.push(FR.g);
// 水壺（內鍋加水）、量杯（外鍋加水）：自己拿起來倒
const jug = new THREE.Group(), cup = new THREE.Group();
{ add(jug, MESH(lathe([[0, 0], [0.065, 0], [0.072, 0.012], [0.082, 0.16], [0.07, 0.2], [0.07, 0.215], [0.058, 0.215], [0.058, 0.2]], 24), phys({ color: 0xcfe8ee, roughness: 0.06, transparent: true, opacity: 0.55, clearcoat: 1 })));
  const hd = MESH(new THREE.TorusGeometry(0.05, 0.008, 6, 14, Math.PI * 1.1), M.steel()); hd.rotation.set(0, 0, -Math.PI / 2 - 0.5); add(jug, hd, 0.085, 0.12); const wt = MESH(new THREE.CylinderGeometry(0.066, 0.062, 0.1, 18), std({ color: 0xb8d8e0, roughness: 0.05, transparent: true, opacity: 0.6 }), false); wt.position.y = 0.07; jug.add(wt);
  add(cup, MESH(lathe([[0, 0], [0.05, 0], [0.056, 0.008], [0.06, 0.1], [0.064, 0.105], [0.058, 0.105], [0.052, 0.1]], 22), M.steel()));
  add(cup, MESH(rbox(0.1, 0.014, 0.02, 0.005), M.steel()), 0.1, 0.085, 0); const ow = MESH(new THREE.CylinderGeometry(0.052, 0.05, 0.09, 18), std({ color: 0xb8d8e0, roughness: 0.05, transparent: true, opacity: 0.6 }), false); ow.position.y = 0.05; cup.add(ow);
  jug.position.set(1.62, 0, -0.2); cup.position.set(0.5, 0, -0.2); scene.add(jug, cup); EXTRA.push(jug, cup);
  for (const [o, tag, r] of [[jug, 'jug', 0.2], [cup, 'cup', 0.2]]) { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); h.visible = false; h.position.y = 0.09; h.userData.tag = tag; o.add(h); HITS.push(h); o.userData.home = o.position.clone(); } }
// 刀：鋼刃（刃口薄、刀背厚）＋木柄＋鉚釘
function knifeModel() { const g = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.34, 0); sh.quadraticCurveTo(0.42, 0.005, 0.44, 0.04); sh.lineTo(0.41, 0.075); sh.lineTo(0, 0.075); sh.closePath(); const bl = new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 }); const b = MESH(bl, mat('kblade', () => std({ color: 0xdfe3e6, metalness: 0.85, roughness: 0.22, envMapIntensity: 1.6 }))); b.rotation.x = -Math.PI / 2; g.add(b);
  const h = MESH(rbox(0.2, 0.026, 0.04, 0.012), M.wood('#3a2416', '#1a0c06')); h.position.set(-0.1, 0.004, -0.035); g.add(h); for (const x of [-0.05, -0.15]) add(g, MESH(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 8), M.brass()), x, 0.004, -0.035);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

// ---------- 食材模型（快取）：整個的幾何放在原點、底貼地（y 最低點＝0），所有切開都從這個「整個」開始 ----------
const WC = {}, GC = {};
function wholeOf(I) { return WC[I.id] || (WC[I.id] = SH.whole(I)); }
function baseGeo(I) { if (GC[I.id]) return GC[I.id]; let g = wholeOf(I).g.clone(); if (g.index) g = g.toNonIndexed(); g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); g.computeBoundingBox(); g.computeBoundingSphere(); return (GC[I.id] = g); }
const isTool = I => POUR.has(I.arch) || SHAKE.has(I.arch);
const cutKind = I => wholeOf(I).cut; // solid／round／flat／pile／egg／ring／berry／chunk／mince
const canCut = I => !['pile', 'mince', 'egg'].includes(cutKind(I));
const hex6 = c => '#' + new THREE.Color(c || '#e8d8c0').getHexString();

// ---------- 一批食材：同一種、同一個煮法；由很多「塊」組成（每一塊都是自己的網格，切就是把一塊剪成兩塊） ----------
let BID = 0;
const batches = [];
function makeBatch(I) {
  const b = { id: ++BID, I, d: 0, m: null, hist: [], st: null, g: new THREE.Group(), mat: cookMat(I), bat: 0, wet: 0, sauce: {}, mush: 0, cd: 0, meshes: [], cx: 0, cz: 0, cracked: false };
  b.g.userData.batch = b; b.g.scale.setScalar(SC); b.g.rotation.y = (R() - 0.5) * 0.25; scene.add(b.g); batches.push(b); addPiece(b, baseGeo(I)); return b;
}
function addPiece(b, geo) { const m = MESH(geo, b.mat); m.userData.batch = b; b.g.add(m); b.meshes.push(m); }
const pcsOf = b => b.meshes.length;
// 切幾刀看「塊數」：1塊＝整個，2＝對半，4～7＝塊，8～15＝片，16～31＝絲，32 以上＝末（給評分用）
const lvOf = b => { const p = pcsOf(b); return p <= 1 ? 0 : Math.min(5, 1 + Math.floor(Math.log2(p) / 1.2)); };
function bRadius(b) { let r = 0.05; for (const m of b.meshes) { const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox; r = Math.max(r, Math.hypot(Math.max(Math.abs(bb.min.x), Math.abs(bb.max.x)), Math.max(Math.abs(bb.min.z), Math.abs(bb.max.z)))); } return r * SC; }
// 被刀劃過的線段（本地座標 xz）和某一塊的外框有沒有相交（刀只切到它劃過的地方）
function segHitsBox(p0, p1, bb) {
  let t0 = 0, t1 = 1; const dx = p1.x - p0.x, dz = p1.z - p0.z;
  for (const [p, q, lo, hi] of [[-dx, p0.x - bb.min.x, 0, 0], [dx, bb.max.x - p0.x, 0, 0], [-dz, p0.z - bb.min.z, 0, 0], [dz, bb.max.z - p0.z, 0, 0]]) { if (Math.abs(p) < 1e-9) { if (q < 0) return false; } else { const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } }
  return t0 <= t1;
}
const MINT = 0.0045, GAP = 0.004, MAXP = 64;
// 真的切：劃線的兩個世界座標 → 這一批的本地平面 → 每一塊被劃過的剪成兩塊（切面補上食材的內部顏色）
function cutBatch(b, w0, w1) {
  b.g.updateMatrixWorld(true); const p0 = b.g.worldToLocal(w0.clone()), p1 = b.g.worldToLocal(w1.clone());
  const dx = p1.x - p0.x, dz = p1.z - p0.z, L = Math.hypot(dx, dz); if (L < 1e-5) return 0;
  const n = new THREE.Vector3(-dz / L, 0, dx / L), d = -(n.x * p0.x + n.z * p0.z);
  const ext = 0.04; const a = new THREE.Vector3(p0.x - dx / L * ext, 0, p0.z - dz / L * ext), c = new THREE.Vector3(p1.x + dx / L * ext, 0, p1.z + dz / L * ext);
  const inner = hex6(wholeOf(b.I).inner); let cuts = 0; const out = [];
  for (const m of b.meshes) {
    const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
    if (b.meshes.length + cuts >= MAXP || !segHitsBox(a, c, g.boundingBox)) { out.push(m); continue; }
    const r = sliceGeometry(g, n, d, inner);
    if (!r.a || !r.b || Math.min(r.extA, r.extB) < MINT) { out.push(m); continue; }
    b.g.remove(m); cuts++;
    r.a.translate(n.x * GAP, 0, n.z * GAP); r.b.translate(-n.x * GAP, 0, -n.z * GAP);
    for (const gg of [r.a, r.b]) { gg.computeBoundingBox(); gg.computeBoundingSphere(); const mm = MESH(gg, b.mat); mm.userData.batch = b; b.g.add(mm); out.push(mm); }
  }
  b.meshes = out; return cuts;
}
function crack(b) { // 打蛋：用「打開的蛋」的形狀換掉整顆（手動點一下，不自動）
  const W = wholeOf(b.I), P = SH.piece(b.I, W, 1); if (!P) return false; for (const m of b.meshes) b.g.remove(m); b.meshes = []; const g = P.g.clone(); g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); g.computeBoundingBox(); g.computeBoundingSphere(); addPiece(b, g); b.cracked = true; return true;
}

// ---------- 把一批放到站台上 ----------
const SLOT = [[0, 0], [-0.3, 0.12], [0.3, -0.12], [-0.3, -0.14], [0.3, 0.14], [0, 0.2]];
function put(b, s, lx, lz) {
  if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); b.st = s; if (!s.batches.includes(b)) s.batches.push(b); b.g.visible = true;
  const i = s.batches.indexOf(b); let cx = 0, cz = 0;
  if (s.key === 'plate') { cx = lx || 0; cz = lz || 0; if (lx == null) { const o = s.batches.filter(q => q !== b); if (o.length) { const a = i * 2.4; cx = Math.cos(a) * 0.2; cz = Math.sin(a) * 0.2; } } }
  else if (s.key === 'board') { const sl = SLOT[Math.min(i, SLOT.length - 1)]; cx = s.batches.length === 1 ? 0 : sl[0]; cz = s.batches.length === 1 ? 0 : sl[1]; }
  else if (s.batches.length > 1) { const a = i * 2.2 + 0.5; cx = Math.cos(a) * s.r * 0.35; cz = Math.sin(a) * s.r * 0.35; }
  const d0 = Math.hypot(cx, cz), lim = s.r * 0.86; if (d0 > lim) { cx *= lim / d0; cz *= lim / d0; }
  b.cx = cx; b.cz = cz; b.g.position.set(s.x + s.ox + cx, s.y, s.z + s.oz + cz);
  if (s.verb !== '切' && s.key !== 'plate') { const hk = s.key === 'oven' ? 'grill' : s.key; if (b.m !== hk) { b.m = hk; b.hist.push(hk); } }
  b.rad = bRadius(b);
}
function removeBatch(b) { if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); scene.remove(b.g); batches.splice(batches.indexOf(b), 1); for (const k of ['_drop', '_dust', '_flake', '_gold']) if (b[k]) b[k] = null; }
const inHand = () => batches.filter(b => !b.st);
function toHand(b) { if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); b.st = null; b.g.visible = false; ui.tray(); }

// 煮的速度（幾秒熟）、會不會焦
const COOK = { pan: { t: 7, char: 1.35, brown: 1 }, pot: { t: 9, mush: 1.9, pale: 0.25 }, fry: { t: 6, char: 1.45, brown: 0.8 }, oven: { t: 8, char: 1.3, brown: 1.1 }, steam: { t: 10, mush: 2.2, pale: 0.15 } };
const HKEY = { grill: 'oven' };
function tint(b) {
  const U = b.mat.userData.U, d = b.d; U.uCook.value = clamp(d, 0, 1);
  let brown = 0, ch = 0, pale = 0; for (const h of b.hist) { const c = COOK[HKEY[h] || h]; if (!c) continue; if (c.brown) brown = Math.max(brown, clamp((d - 0.45) * 0.55, 0, 0.34) * c.brown); if (c.pale) pale = Math.max(pale, c.pale * clamp(d, 0, 1)); }
  if (b.cd) ch = clamp(b.cd / 0.8, 0, 0.92);
  U.uBrown.value = brown; U.uChar.value = ch; U.uPale.value = pale; b.mat.roughness = b.wet ? 0.22 : 0.5;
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

let last = performance.now(), T = 0; const bubbles = [];
const bubG = new THREE.SphereGeometry(1, 8, 6), bubM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 1.5 });
const BUB = new THREE.InstancedMesh(bubG, bubM, 120); BUB.count = 0; BUB.frustumCulled = false; scene.add(BUB);
const steamTex = canvasTex(128, 128, (x, w) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, w, w); });
const puffs = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 })); s.raycast = () => {}; scene.add(s); puffs.push({ s, life: 0 }); }
function puff(x, y, z, sz, dark) { const p = puffs.find(p => p.life <= 0); if (!p) return; p.life = 1; p.s.position.set(x + (R() - 0.5) * 0.2, y, z + (R() - 0.5) * 0.2); p.sz = sz; p.s.material.color.set(dark ? 0x3a3430 : 0xffffff); }

// ---------- 場景（一次只看一件事）：鏡頭位置與每個場景裡可以放東西的站台 ----------
Object.assign(VIEWS, {
  over: { p: [-1.1, 4.4, 6.6], l: [-1.1, -0.25, 0.1], b: '總覽', t: '廚房總覽', h: '這裡只是選單：點一台機器，鏡頭會靠過去讓你自己動手' },
  cut: { p: [-1.3, 0.95, 1.4], l: [-1.3, 0.05, 0.7], b: '切菜', t: '切菜', h: '手指在食材上劃過去＝刀口落在那裡；劃得密就切得薄。點一下食材＝拿起來' },
  stove: { p: [-1.31, 1.45, 0.8], l: [-1.31, 0.15, -0.6], b: '爐台', t: '爐台（煎・煮）', h: '轉前面的旋鈕開火，把食材拖進鍋子，自己看顏色，熟了拖出來' },
  fry: { p: [0.05, 1.15, 0.5], l: [0.05, 0.22, -0.6], b: '炸鍋', t: '炸鍋', h: '轉旋鈕加熱到夠燙，食材放進炸籃，往下拉炸籃浸進油裡，炸好往上提' },
  rice: { p: [1.05, 1.35, 0.5], l: [1.05, 0.2, -0.42], b: '電鍋', t: '電鍋', h: '點鍋蓋掀開、食材放內鍋、拿水壺加水到紅線、量杯倒外鍋水、再按開關' },
  oven: { p: [2.3, 1.3, 0.95], l: [2.3, 0.38, -0.55], b: '烤箱', t: '烤箱', h: '點門打開、把食材拖進去、關門，轉上面的旋鈕設定溫度，自己看顏色' },
  table: { p: [0.7, 1.9, 2.3], l: [0.7, 0, 0.72], b: '擺盤', t: '餐桌（擺盤上菜）', h: '拖食材到盤子擺好；拿醬瓶、粉罐在盤子上劃過去＝淋醬、撒粉' },
  fridge: { p: [-3.6, 0.7, 2.9], l: [-4.35, 0.05, -0.45], b: '冰箱', t: '冰箱', h: '點右邊的食材，拿到手上（畫面下面那一排）' },
});
const STV = { cut: ['board'], stove: ['pan', 'pot'], fry: ['fry'], rice: ['steam'], oven: ['oven'], table: ['plate'] };
const DEFST = { cut: 'board', stove: 'pan', fry: 'fry', rice: 'steam', oven: 'oven', table: 'plate' };
const MENUS = [['cut', '切菜', '🔪', [-1.3, 0.14, 0.78]], ['stove', '爐台', '🔥', [-1.31, 0.62, -0.28]], ['fry', '炸鍋', '🍤', [0.05, 0.62, -0.28]], ['rice', '電鍋', '🍚', [1.05, 0.78, -0.28]], ['oven', '烤箱', '♨', [2.3, 0.92, -0.2]], ['fridge', '冰箱', '🧊', [-4.5, 0.5, -0.1]], ['table', '餐桌', '🍽', [0.7, 0.12, 0.78]]];
const menuEls = MENUS.map(([v, n, ic, pos]) => { const e = el('button', 'menu' + (v === 'fridge' ? ' cold' : ''), $('#labels'), `<span>${ic} ${n}</span>`); e.dataset.v = v; e.dataset.a = 'view'; return e; });
const labels = {};
for (const k of ['pan', 'pot', 'fry', 'oven', 'steam']) labels[k] = el('div', 'stlab', $('#labels'), `<b>${ST[k].verb}</b><i class="bar"><em></em></i><small></small>`);
const NOCOOK = I => isTool(I) || I.flags.includes('d') && ['dollop', 'scoop', 'bar', 'chip', 'sprinkle', 'blossom', 'wafer'].includes(I.arch);

function easeIO(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function setView(v, instant) {
  if (v === 'market') { ui.openShop('market'); return; }
  ui.closeShops(); if (!VIEWS[v]) v = 'over'; const V = VIEWS[v]; viewName = v;
  camT = instant ? null : { t: 0, from: { p: curCam.p.clone(), l: curCam.l.clone() } }; camTo = { p: new THREE.Vector3(...V.p), l: new THREE.Vector3(...V.l) };
  if (instant) { curCam.p.copy(camTo.p); curCam.l.copy(camTo.l); applyCam(); }
  FR.open = v === 'fridge';
  if (v === 'fridge') ui.openFridge();
  ui.view(v); SND.tap();
}

// ---------- 鍋上方的進度條 ----------
const _p = new THREE.Vector3();
function proj(x, y, z) { _p.set(x, y, z).project(camera); return [(_p.x * 0.5 + 0.5) * W, (-_p.y * 0.5 + 0.5) * H]; }
function updLabels() {
  const over = viewName === 'over';
  menuEls.forEach((e, i) => { e.style.display = over ? '' : 'none'; if (!over) return; const [x, y] = proj(...MENUS[i][3]); e.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-50%)`; });
  for (const k in labels) { const s = ST[k], e = labels[k], bs = s.batches.filter(b => b.g.visible);
    const show = bs.length && (over || (STV[viewName] || []).includes(k)); e.style.display = show ? '' : 'none'; if (!show) continue;
    const [x, y] = proj(s.x + s.ox, s.y + (k === 'oven' ? 0.62 : k === 'steam' ? 0.55 : 0.5), s.z + s.oz); e.style.transform = `translate(${x | 0}px,${(y + (over ? 40 : 0)) | 0}px) translate(-50%,-50%)`;
    const d = Math.max(...bs.map(b => b.d)), cd = Math.max(...bs.map(b => b.cd || 0)), c = COOK[k];
    const st = cd > 0.25 ? ['焦了！', 'burnt'] : d >= 1.6 && c.mush ? ['煮爛了', 'over'] : d >= 1 ? ['熟了', 'done'] : d >= 0.6 ? ['快好了', 'near'] : d > 0.02 ? ['生的', 'raw'] : ['還沒開始', 'raw'];
    e.querySelector('em').style.width = clamp(d / 1.6, 0, 1) * 100 + '%'; e.querySelector('small').textContent = st[0]; e.dataset.s = st[1]; }
}

// ---------- 點、拖、劃 ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let drag = null, swipe = null, pdown = null, pobj = null, bdrag = null, kdrag = null;
function setPtr(e) { const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, camera); }
function hitPlane(y) { plane.constant = -y; const p = new THREE.Vector3(); return ray.ray.intersectPlane(plane, p) ? p : null; }
const viewStations = () => (STV[viewName] || []).map(k => ST[k]);
const viewBatches = () => batches.filter(b => b.st && viewStations().includes(b.st) && b.g.visible);
function hitBatch() { const ms = viewBatches().flatMap(b => b.meshes); const h = ray.intersectObjects(ms, false)[0]; if (h) return { b: h.object.userData.batch, p: h.point };
  let best = null, bd = 9; for (const b of viewBatches()) { const p = hitPlane(b.g.position.y + 0.02); if (!p) continue; const d = Math.hypot(p.x - b.g.position.x, p.z - b.g.position.z) - b.rad * 0.7; if (d < bd) { bd = d; best = { b, p }; } } return bd < 0.04 ? best : null; }
function nearStation(p) { let best = null, bd = 9; for (const s of viewStations()) { const d = Math.hypot(p.x - s.x - s.ox, p.z - s.z - s.oz) - s.r; if (d < bd) { bd = d; best = s; } } return bd < 0.3 ? best : null; }
const surfaces = () => [ST.plate.plateMesh, ...batches.filter(b => b.st && b.g.visible).flatMap(b => b.meshes)];
const TAGV = { fridge: ['over'], lid: ['rice'], switch: ['rice'], knob: ['fry'], knob0: ['stove'], knob1: ['stove'], basket: ['fry'], odoor: ['oven'], oknob: ['oven'], jug: ['rice'], cup: ['rice'] };
function hitTag() { const h = ray.intersectObjects(HITS, false).find(x => (TAGV[x.object.userData.tag] || []).includes(viewName)); return h ? h.object.userData.tag : null; }
const HOBI = { knob0: 'pan', knob1: 'pot' };
const HE = { pan: { on: false, v: 0 }, pot: { on: false, v: 0 }, fry: { on: false, v: 0 } };

function toggleHeat(k) { HE[k].on = !HE[k].on; SND.tap(); ui.hint(HE[k].on ? '點火了。看著鍋裡的顏色，熟了就拖出來' : '關火了'); }
function toggleLid() { RC.lidOpen = !RC.lidOpen; if (RC.lidOpen && RC.on) { RC.on = false; ui.toast('電鍋煮到一半被你掀開了'); } SND.tap(); ui.hint(RC.lidOpen ? '蓋子掀開了：食材放進內鍋、拿水壺加水到紅線、量杯倒外鍋水' : '蓋好了。按前面的開關'); ui.ctx(); }
function pressSwitch() {
  if (RC.on) return;
  if (RC.lidOpen) { ui.toast('先把鍋蓋蓋好'); return; }
  if (!ST.steam.batches.length) { ui.toast('內鍋是空的'); return; }
  RC.on = true; RC.t = 0; RC.out0 = RC.outer; RC.dur = RC.outer > 0.02 ? 3 + RC.outer * 12 : 1.6; SND.tap(); ui.hint(RC.outer > 0.02 ? '煮飯中⋯⋯外鍋的水燒乾，開關就會「喀」一聲跳起來' : '外鍋沒有水⋯⋯');
}
function toggleDoor() { OV.open = !OV.open; SND.tap(); ui.hint(OV.open ? '門打開了：把食材拖進去，再點一下門關上' : '門關上了。轉上面的旋鈕設定溫度'); }

function onDown(e) {
  if (ui.blocked()) return; if (e.target !== canvas) return; setPtr(e); pdown = { x: e.clientX, y: e.clientY, t: performance.now() };
  if (tool) { tool.pouring = 1; pourAt(); drag = { kind: 'tool' }; return; }
  const hb = hitBatch();
  if (viewName === 'cut') { const p = hitPlane(ST.board.y + 0.02); if (!p) return; swipe = { pts: [p], hit: hb ? hb.b : null, line: null }; return; }
  if (hb) { startDragBatch(hb.b, hitPlane(0.35) || hb.p); return; }
  const tg = hitTag(); if (!tg) return;
  if (tg === 'fridge') setView('fridge'); else if (tg === 'lid') toggleLid(); else if (tg === 'switch') pressSwitch(); else if (tg === 'knob') { toggleHeat('fry'); ui.ctx(); } else if (HOBI[tg]) toggleHeat(HOBI[tg]);
  else if (tg === 'odoor') toggleDoor();
  else if (tg === 'oknob') { kdrag = { x: e.clientX, t0: OV.temp }; }
  else if (tg === 'basket') { bdrag = { y: e.clientY, by: FRY.by, moved: 0 }; }
  else if (tg === 'jug' || tg === 'cup') { pobj = { o: tg === 'jug' ? jug : cup, kind: tg }; }
}
function startDragBatch(b, p) { drag = { kind: 'batch', b, off: new THREE.Vector3(b.g.position.x - p.x, 0, b.g.position.z - p.z), from: b.st, fromX: b.cx, fromZ: b.cz }; b.lifted = true; SND.tap(); }
function chipDown(b, e) { if (ui.blocked()) return; if (viewName === 'over' || !STV[viewName]) { return false; } e.preventDefault(); setPtr(e); const p = hitPlane(0.35); if (!p) return false; b.g.visible = true; b.g.position.set(p.x, 0.35, p.z); drag = { kind: 'batch', b, off: new THREE.Vector3(0, 0, 0), from: null, chip: true, sx: e.clientX, sy: e.clientY, t: performance.now() }; b.lifted = true; SND.tap(); return true; }
function onMove(e) {
  if (!pdown && !drag && !swipe && !pobj && !bdrag && !kdrag) return; setPtr(e);
  if (drag && drag.kind === 'tool') { pourAt(); return; }
  if (drag && drag.kind === 'batch') { const p = hitPlane(0.35); if (p) { const b = drag.b; b.g.position.set(p.x + drag.off.x, 0.35, p.z + drag.off.z); const s = nearStation(b.g.position); ui.target(s ? s.key : null, e); } ui.tray(null, e.clientY > H - 78); return; }
  if (swipe) { const p = hitPlane(ST.board.y + 0.02); if (!p) return; swipe.pts.push(p); const p0 = swipe.pts[0]; const k = ST.board.knife; k.position.copy(ST.board.g.worldToLocal(p.clone())).add(new THREE.Vector3(0.0, 0.05, 0)); k.rotation.set(0, Math.atan2(-(p.z - p0.z), p.x - p0.x) + 0.0, -0.15); drawLine(p0, p); return; }
  if (kdrag) { OV.temp = clamp(Math.round((kdrag.t0 + (e.clientX - kdrag.x) * 1.1) / 10) * 10, 0, 250); ui.ctx(); return; }
  if (bdrag) { const dy = e.clientY - bdrag.y; bdrag.moved = Math.max(bdrag.moved, Math.abs(dy)); FRY.by = FRY.byT = clamp(bdrag.by - dy * 0.0042, 0.09, 0.36); return; }
  if (pobj) { const p = hitPlane(0.42); if (p) pobj.o.position.set(p.x, 0.42, p.z + 0.05); }
}
function onUp(e) {
  if (tool && drag && drag.kind === 'tool') { tool.pouring = 0; stream.visible = false; tool.g.rotation.set(0, 0, 0); tool.g.position.y = 0.45; drag = null; pdown = null; return; }
  if (drag && drag.kind === 'batch') { const d = drag; drag = null; pdown = null; const b = d.b; b.lifted = false; ui.target(null); ui.tray(null, false);
    if (d.chip && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 12) { if (STV[viewName]) dropOn(b, ST[DEFST[viewName]], 0, 0, null); else toHand(b); return; }
    if (e.clientY > H - 78) { if (b.st) { b.st.batches = b.st.batches.filter(o => o !== b); b.st = null; } toHand(b); SND.plop(); ui.hint('收到手上了'); return; }
    const s = nearStation(b.g.position);
    if (!s) { if (d.from) put(b, d.from, d.fromX, d.fromZ); else toHand(b); return; }
    dropOn(b, s, b.g.position.x - s.x - s.ox, b.g.position.z - s.z - s.oz, d.from, d.fromX, d.fromZ); return; }
  if (swipe) { const sw = swipe; swipe = null; pdown = null; hideLine(); const k = ST.board.knife; const L = sw.pts[0].distanceTo(sw.pts[sw.pts.length - 1]);
    if (L < 0.07) { k.position.copy(ST.board.knifeHome); k.rotation.set(0, ST.board.knifeRot, 0); if (sw.hit) tapBatch(sw.hit); return; }
    doCut(sw); return; }
  if (bdrag) { const d = bdrag; bdrag = null; if (d.moved < 6) FRY.byT = FRY.by > 0.22 ? 0.09 : 0.36; else FRY.byT = FRY.by < 0.22 ? 0.09 : 0.36; SND.plop(); ui.hint(FRY.byT < 0.2 ? (HE.fry.v < 0.7 ? '油還不夠熱，先等一下再炸比較酥' : '浸進油裡了，看著顏色，炸好往上提') : '提起來了'); pdown = null; return; }
  if (kdrag) { kdrag = null; pdown = null; ui.hint(OV.temp >= 100 ? '烤箱 ' + OV.temp + '°C。關好門，自己看顏色' : '溫度太低烤箱不會熱'); return; }
  if (pobj) { pobj = null; pdown = null; return; }
  pdown = null;
}
function tapBatch(b) { // 砧板上點一下：蛋＝打開，其他＝拿起來放到手上
  if (cutKind(b.I) === 'egg' && !b.cracked) { crack(b); b.rad = bRadius(b); SND.chop(); ui.hint('蛋打開了。再點一下可以拿起來'); return; }
  toHand(b); SND.plop(); ui.hint('拿到手上了（畫面下面那一排）'); ui.tray(); ui.refresh(); }
function dropOn(b, s, lx, lz, from, fx, fz) {
  if (s.key === 'oven' && !OV.open) { ui.toast('烤箱門還關著，先點門打開'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  if (s.key === 'steam' && !RC.lidOpen) { ui.toast('鍋蓋還蓋著，先點鍋蓋掀開'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  if (s.key === 'steam' && RC.on) { ui.toast('電鍋正在煮'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  put(b, s, s.key === 'plate' ? lx : null, s.key === 'plate' ? lz : null); SND.plop();
  if (s.verb !== '切' && s.key !== 'plate' && NOCOOK(b.I)) ui.toast(b.I.name + '：這個通常不用煮喔');
  ui.tray(); ui.refresh(); ui.hint(s.key === 'plate' ? '擺好了。可以拖著調整位置，拿醬瓶粉罐在上面劃' : s.verb === '切' ? '手指劃過食材＝切' : '放進去了。自己看著進度與顏色，好了拖出來');
}
// 切：手指劃的線就是刀口。劃完刀往下剁一下（動畫），食材才分開
let knifeAnim = null;
function doCut(sw) {
  const p0 = sw.pts[0], p1 = sw.pts[sw.pts.length - 1], k = ST.board.knife; const bs = ST.board.batches.filter(b => b.g.visible); let total = 0, none = [];
  for (const b of bs) { if (!canCut(b.I)) { none.push(b); continue; } total += cutBatch(b, p0, p1); }
  k.position.copy(ST.board.knifeHome); k.rotation.set(0, ST.board.knifeRot, 0);
  if (total) { SND.chop(); knifeAnim = { t: 0, p: p1.clone() }; ui.hint('切了 ' + total + ' 刀。再劃一刀繼續切，點一下食材拿起來'); for (const b of bs) { b.rad = bRadius(b); b.g.updateMatrixWorld(true); } ui.refresh(); }
  else { const hit = bs.find(b => !canCut(b.I)); if (hit && cutKind(hit.I) === 'egg') ui.toast('蛋要用點的打開'); else if (hit) ui.toast(hit.I.name + '不用切'); else ui.toast('刀要劃過食材才切得到（太薄的邊不切）'); }
}
const lineM = new THREE.Mesh(new THREE.BoxGeometry(1, 0.004, 0.007), new THREE.MeshBasicMaterial({ color: 0xfff0b0, toneMapped: false, transparent: true, opacity: 0.9 })); lineM.visible = false; lineM.renderOrder = 5; scene.add(lineM);
function drawLine(a, b) { const L = a.distanceTo(b); lineM.visible = L > 0.02; lineM.position.set((a.x + b.x) / 2, ST.board.y + 0.2, (a.z + b.z) / 2); lineM.scale.set(Math.max(L, 0.001), 1, 1); lineM.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); }
function hideLine() { lineM.visible = false; }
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

// ---------- 每一格 ----------
const _tv = new THREE.Vector3();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  if (camTo) { if (camT) { camT.t = Math.min(1, camT.t + dt / 0.7); const k = easeIO(camT.t); curCam.p.lerpVectors(camT.from.p, camTo.p, k); curCam.l.lerpVectors(camT.from.l, camTo.l, k); if (camT.t >= 1) camT = null; } applyCam(); }
  // 火力：開關是自己轉的，火慢慢上來、慢慢退
  for (const k of ['pan', 'pot', 'fry']) HE[k].v += ((HE[k].on ? 1 : 0) - HE[k].v) * Math.min(1, dt * (HE[k].on ? 0.7 : 0.4));
  OV.v += ((OV.temp >= 100 ? OV.temp / 250 : 0) - OV.v) * Math.min(1, dt * 0.5);
  HOB.flames.forEach((f, i) => { const v = HE[i ? 'pot' : 'pan'].v; f.visible = v > 0.04; f.scale.set(0.6 + 0.4 * v, (0.5 + 0.7 * v) * (0.9 + 0.2 * Math.sin(T * 31 + i * 2)), 0.6 + 0.4 * v); HOB.knobs[i].rotation.z = lerp(HOB.knobs[i].rotation.z, HE[i ? 'pot' : 'pan'].on ? -1.7 : 0, 0.2); });
  FRY.knob.rotation.y = lerp(FRY.knob.rotation.y, HE.fry.on ? -1.5 : 0, 0.2); FRY.lamp.material.emissiveIntensity = HE.fry.v * 2.2;
  { const em = mat('ovin2', () => null); if (em) em.emissiveIntensity = 0.1 + OV.v * 1.4; const co = mat('coil', () => null); if (co) co.emissiveIntensity = 0.1 + OV.v * 2.2; }
  // 炸籃：自己往下拉、往上提
  if (!bdrag) FRY.by += (FRY.byT - FRY.by) * Math.min(1, dt * 9); FRY.basket.position.y = FRY.by;
  // 電鍋蓋、開關、水
  RC.lidK += ((RC.lidOpen ? 1 : 0) - RC.lidK) * Math.min(1, dt * 9); const lk = RC.lidK; RC.lid.position.set(0.5 * lk, 0.41 - 0.2 * lk, 0.36 * lk); RC.lid.rotation.set(0.2 * lk, 0, -0.35 * lk);
  RC.sw.rotation.x = lerp(RC.sw.rotation.x, RC.on ? 0.55 : 0, 0.35); RC.lamp.material.emissiveIntensity = RC.on ? 1.8 : 0;
  RC.iwater.visible = RC.inner > 0.02; RC.iwater.position.y = 0.15 + RC.inner * 0.24; RC.owater.visible = RC.outer > 0.02 && RC.lidOpen; RC.owater.position.y = 0.12 + RC.outer * 0.1;
  if (RC.on) { RC.t += dt; const k = RC.t / RC.dur; RC.outer = Math.max(0, RC.out0 * (1 - k)); if (R() < dt * 5) puff(ST.steam.x, 0.55, ST.steam.z, 0.35); if (RC.t >= RC.dur) { RC.on = false; RC.outer = 0; SND.ding(); ui.toast('喀！開關跳起來了'); ui.hint('跳起來了。掀蓋看看飯好了沒'); for (let i = 0; i < 4; i++) puff(ST.steam.x, 0.55, ST.steam.z, 0.5); } }
  // 水壺、量杯：拿著倒；放開自己回去
  for (const [o, kind] of [[jug, 'jug'], [cup, 'cup']]) {
    if (pobj && pobj.o === o) { const near = Math.hypot(o.position.x - ST.steam.x, o.position.z - ST.steam.z) < 0.28; if (near && !RC.lidOpen) { if (!o.userData.warned) { ui.toast('先點鍋蓋掀開'); o.userData.warned = 1; } } if (near && RC.lidOpen) { o.rotation.z = lerp(o.rotation.z, kind === 'jug' ? 1.0 : 1.1, 0.25); o.position.y = lerp(o.position.y, 0.5, 0.2); if (kind === 'jug') RC.inner = Math.min(1, RC.inner + dt * 0.26); else RC.outer = Math.min(1, RC.outer + dt * 0.4); if (R() < dt * 12) SND.pour(); if (kind === 'jug' && RC.inner > 0.46 && RC.inner < 0.54) ui.hint('到紅線了'); } else o.rotation.z = lerp(o.rotation.z, 0, 0.25); }
    else { o.userData.warned = 0; o.rotation.z = lerp(o.rotation.z, 0, 0.25); o.position.lerp(o.userData.home, 0.18); }
  }
  // 烤箱門
  OV.doorK += ((OV.open ? 1 : 0) - OV.doorK) * Math.min(1, dt * 8); if (OV.door) OV.door.rotation.x = OV.doorK * 1.32;
  FR.k += ((FR.open ? 1 : 0) - FR.k) * Math.min(1, dt * 6); FR.door.rotation.y = FR.k * 1.95;
  // 煮：每一批看自己所在的機器有沒有熱
  let sizzle = 0; BUB.count = 0;
  const FAC = { pan: HE.pan.v, pot: HE.pot.v, fry: FRY.by < 0.2 ? HE.fry.v : 0, oven: !OV.open ? OV.v * 250 / 180 : 0, steam: RC.on ? 1 : 0 };
  for (const k of ['pan', 'pot', 'fry', 'oven', 'steam']) { const s = ST[k], c = COOK[k], f = FAC[k];
    for (const b of s.batches) { if (drag && drag.b === b) continue;
      if (f > 0.02) { let mul = 1; if (b.I.arch === 'rice' && k === 'steam') { mul = clamp(RC.inner / 0.45, 0.12, 1); if (RC.inner > 0.8) b.mush = Math.max(b.mush, (RC.inner - 0.8) * 2); }
        const sp = (1 + lvOf(b) * 0.2) / c.t * (b.I.cat === 'veg' || b.I.cat === 'fruit' || b.I.cat === 'mush' ? 1.25 : 1) * f * mul; b.d += dt * sp; if (c.char && b.d > c.char) b.cd = (b.cd || 0) + dt * sp * 0.9; if (c.mush && b.d > c.mush) b.mush = Math.max(b.mush, (b.d - c.mush) * 0.4); if (k === 'pot' || k === 'steam') b.wet = 1; tint(b);
        if (k === 'pan') { sizzle = Math.max(sizzle, (b.cd > 0.2 ? 0.4 : 1) * f); if (R() < dt * 2 * f) puff(s.x, s.g.position.y + 0.2, s.z, 0.25, b.cd > 0.2); }
        if (k === 'fry') sizzle = Math.max(sizzle, 0.8 * f); if (k === 'pot' && R() < dt * 3 * f) puff(s.x, 0.4, s.z, 0.3);
        if (b.cd > 0.25 && R() < dt * 4) puff(s.x + s.ox, s.g.position.y + 0.3, s.z + s.oz, 0.3, true); }
      b.g.scale.set(SC, SC * (1 - Math.min(0.35, b.mush || 0)), SC);
      if (k === 'fry') b.g.position.y = s.g.position.y + (FRY.by + 0.012) * s.sc; }
    if ((k === 'pot' && HE.pot.v > 0.5) || (k === 'fry' && HE.fry.v > 0.5)) { const nn = k === 'fry' ? 26 : 22; for (let i = 0; i < nn && BUB.count < 120; i++) { const a = i * 2.4 + T * 1.2, r0 = ((i * 0.37 + T * 0.25) % 1) * s.r * 0.9, life = (T * 1.5 + i * 0.13) % 1; _tv.set(s.x + Math.cos(a) * r0, (k === 'fry' ? 0.3 * s.sc : 0.2 * s.sc + 0.1) + life * 0.006, s.z + Math.sin(a) * r0); const sz = (k === 'fry' ? 0.008 : 0.01) * (0.4 + Math.sin(life * Math.PI)); _m.compose(_tv, _q.identity(), _s.set(sz, sz, sz)); BUB.setMatrixAt(BUB.count++, _m); } } }
  BUB.instanceMatrix.needsUpdate = true; SND.sizzle(sizzle);
  for (const p of puffs) if (p.life > 0) { p.life -= dt * 0.7; p.s.position.y += dt * 0.35; const k = 1 - p.life; p.s.scale.setScalar(p.sz * (0.5 + k)); p.s.material.opacity = Math.sin(p.life * Math.PI) * 0.35; }
  // 刀剁下去的一下
  if (knifeAnim) { const a = knifeAnim; a.t += dt * 5; const k = ST.board.knife; if (a.t >= 1) { knifeAnim = null; k.position.copy(ST.board.knifeHome); k.rotation.set(0, ST.board.knifeRot, 0); } else { k.position.copy(ST.board.g.worldToLocal(a.p.clone())); k.position.y += 0.02 + Math.abs(Math.sin(a.t * Math.PI)) * 0.08; k.rotation.set(0, 0, -0.9 * Math.sin(a.t * Math.PI)); } }
  for (const b of batches) b.g.rotation.z = b.lifted ? Math.sin(T * 9) * 0.04 : 0;
  ui.gauges(); updLabels();
  renderer.render(scene, camera);
}
let running = true;
function loop(now) { if (running) frame(now); requestAnimationFrame(loop); }

// ---------- 介面 ----------
const judge = createJudge({ ING, BY, IMGS, el, $ });
const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const PAN = LS.get('izakaya-kitchen-pantry', {}); // 冰箱：{食材代號: 數量}；調味料買了就一直有（數量只當「有沒有」）
let CASH = LS.get('izakaya-kitchen-cash', START_CASH), FREE = LS.get('izakaya-kitchen-free', false);
const STALL_OF = {}, PRICE = {}, LABEL = {};
for (const s of STALLS) for (const it of s.items) if (BY[it[0]]) { STALL_OF[it[0]] = s; PRICE[it[0]] = it[1]; if (it[2]) LABEL[it[0]] = it[2]; }
const nameOf = I => LABEL[I.id] || I.name;
var ui = (() => {
  const trayEl = $('#tray'), shopM = $('#market'), shopF = $('#fridge'), ctxEl = $('#ctx');
  let blocked = false, tt = null, shopOpen = null, fridgeTab = null;
  const savePan = () => LS.set('izakaya-kitchen-pantry', PAN), saveCash = () => { LS.set('izakaya-kitchen-cash', CASH); };
  function hint(s) { $('#hint').textContent = s; $('#hint').style.display = s ? '' : 'none'; }
  function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2300); }
  function tool_(I) { const e = $('#toolchip'); if (!I) { e.classList.remove('on'); return; } e.innerHTML = `<span>手上：${I.name}</span><button data-a="drop">放回</button>`; e.classList.add('on'); }
  function tray(a, drop) {
    if (a === null) { trayEl.classList.toggle('drop', !!drop); return; }
    trayEl.innerHTML = ''; for (const b of inHand()) { const c = el('div', 'chip', trayEl, `<img alt="" src="${thumb(b.I)}"><span>${nameOf(b.I)}<small>${pcsOf(b) > 1 ? pcsOf(b) + ' 塊' : '整個'}${b.d > 0.05 ? '・' + (b.d >= 1 ? '熟' : '半熟') : ''}</small></span>`); c.addEventListener('pointerdown', e => { if (viewName === 'over' || !STV[viewName]) { toast('先選要去哪台機器（點上面的名稱）'); return; } chipDown(b, e); }); }
  }
  function refresh() { const e = $('#done'); const n = ST.plate.batches.length; e.disabled = n === 0; e.textContent = n ? '完成上菜！' : '盤子還是空的'; }
  // ----- 市場 / 冰箱 的商品格 -----
  const thumbQ = []; setInterval(() => { for (let i = 0; i < 4 && thumbQ.length; i++) { const t = thumbQ.shift(); if (!t.isConnected) continue; t.querySelector('img').src = thumb(BY[t.dataset.id]); t.classList.add('ok'); } }, 30);
  function good(parent, I, extra) { const t = el('div', 'gd', parent, `<img alt=""><b>${nameOf(I)}</b>${extra}`); t.dataset.id = I.id; if (thumbCache[I.id]) { t.querySelector('img').src = thumbCache[I.id]; t.classList.add('ok'); } else thumbQ.push(t); return t; }
  const cart = {}; let stall = STALLS[0].k;
  const cartSum = () => Object.entries(cart).reduce((a, [id, n]) => a + PRICE[id] * n, 0);
  function drawMarket() {
    const S = STALLS.find(s => s.k === stall); shopM.innerHTML = '';
    const hd = el('div', 'hd', shopM, `<h2>🛒 市場</h2><div class="stalls"></div><button class="ibtn" data-a="shopx" aria-label="關閉">✕</button>`);
    STALLS.forEach(s => { const b = el('button', s.k === stall ? 'on' : '', hd.querySelector('.stalls'), s.icon + ' ' + s.name); b.style.background = s.color; b.onclick = () => { stall = s.k; drawMarket(); SND.tap(); }; });
    const bd = el('div', 'bd', shopM), shelf = el('div', 'shelf', bd), side = el('div', 'side', bd);
    for (const it of S.items) { const I = BY[it[0]]; if (!I) continue; const tool = isTool(I), owned = tool && PAN[I.id];
      const g = good(shelf, I, `<span class="pr">¥${PRICE[I.id]}</span>${owned ? '<span class="own">已經有了</span>' : ''}<div class="qt"><button data-d="-1" aria-label="少一個">−</button><span>${cart[I.id] || 0}</span><button data-d="1" aria-label="多一個">＋</button></div>`);
      g.querySelectorAll('button').forEach(bt => bt.onclick = () => { const d = +bt.dataset.d; const n = clamp((cart[I.id] || 0) + d, 0, tool ? 1 : 9); if (n) cart[I.id] = n; else delete cart[I.id]; SND.tap(); g.querySelector('.qt span').textContent = n; side_(side); }); }
    side_(side);
  }
  function side_(side) {
    const lines = Object.entries(cart).map(([id, n]) => `<div><span>${nameOf(BY[id])} ×${n}</span><span>¥${PRICE[id] * n}</span></div>`).join('') || '<div style="opacity:.6;justify-content:center">籃子是空的</div>';
    const sum = cartSum(), ok = Object.keys(cart).length && (FREE || sum <= CASH);
    side.innerHTML = `<h3>🧺 籃子</h3><div class="cart">${lines}</div><div class="sum"><span>合計</span><b>¥${sum}</b></div><div class="sum"><span>錢包</span><b>${FREE ? '不限' : '¥' + CASH}</b></div><label class="free"><input type="checkbox" ${FREE ? 'checked' : ''}> 不限預算（隨便買）</label><button class="pay" ${ok ? '' : 'disabled'}>${!Object.keys(cart).length ? '結帳' : !FREE && sum > CASH ? '錢不夠' : '結帳，放進冰箱'}</button>`;
    side.querySelector('input').onchange = e => { FREE = e.target.checked; LS.set('izakaya-kitchen-free', FREE); side_(side); };
    side.querySelector('.pay').onclick = () => { const sum2 = cartSum(); if (!FREE) CASH -= sum2; for (const [id, n] of Object.entries(cart)) PAN[id] = isTool(BY[id]) ? 1 : (PAN[id] || 0) + n; for (const k in cart) delete cart[k]; savePan(); saveCash(); SND.ding(); toast('結帳了' + (FREE ? '' : ' ¥' + sum2) + '，東西放進冰箱了'); drawMarket(); };
  }
  function drawFridge() {
    const groups = STALLS.map(s => ({ s, items: s.items.map(i => BY[i[0]]).filter(I => I && PAN[I.id]) }));
    const total = groups.reduce((a, g) => a + g.items.length, 0); if (!fridgeTab || !groups.find(g => g.s.k === fridgeTab && g.items.length)) fridgeTab = (groups.find(g => g.items.length) || groups[0]).s.k;
    shopF.innerHTML = ''; const pn = el('div', 'panel', shopF, `<h3>🧊 冰箱裡有的東西</h3><div class="stalls" style="padding:2px 8px"></div><div class="shelf"></div>`);
    groups.forEach(g => { const b = el('button', g.s.k === fridgeTab ? 'on' : '', pn.querySelector('.stalls'), `${g.s.icon} ${g.s.name}${g.items.length ? ' ' + g.items.length : ''}`); b.style.background = g.s.color; b.onclick = () => { fridgeTab = g.s.k; drawFridge(); SND.tap(); }; });
    const shelf = pn.querySelector('.shelf');
    if (!total) { el('div', 'empty', shelf, '冰箱是空的。<br>先去上面的「🛒 市場」買東西吧'); return; }
    for (const I of groups.find(g => g.s.k === fridgeTab).items) { const tool = isTool(I); const t = good(shelf, I, tool ? '<span class="own">調味料・拿起來</span>' : `<span class="pr">× ${PAN[I.id]}</span>`); t.onclick = () => take(I); }
  }
  function take(I) {
    if (isTool(I)) { closeShops(); setView('table'); holdTool(I); hint('拿著' + I.name + '：在盤子或食材上劃過就會' + (POUR.has(I.arch) ? '淋上去' : '撒上去')); return; }
    if (!PAN[I.id]) return; if (inHand().length >= 8) { toast('手上拿不下了，先放去砧板或鍋子'); return; }
    PAN[I.id]--; if (!PAN[I.id]) delete PAN[I.id]; savePan(); const b = makeBatch(I); b.st = null; b.g.visible = false; SND.plop(); tray(); toast('拿了一個' + nameOf(I) + '（手上 ' + inHand().length + ' 樣）'); drawFridge();
  }
  function openShop(k) { closeShops(); shopOpen = k; shopM.classList.add('on'); blocked = true; drawMarket(); }
  function closeShops() { shopM.classList.remove('on'); shopF.classList.remove('on'); shopOpen = null; blocked = false; if ($('#help').classList.contains('on')) blocked = true; }
  function openFridge() { shopF.classList.add('on'); blocked = true; drawFridge(); }
  // ----- 右上角的控制與儀表（每個場景不同；都是手動，沒有自動完成） -----
  function ctx() {
    ctxEl.innerHTML = ''; const v = viewName;
    const btn = (txt, fn, on) => { const b = el('button', 'ctlbtn' + (on ? ' on' : ''), ctxEl, txt); b.onclick = () => { fn(); ctx(); }; return b; };
    if (v === 'stove') { btn('🔥 平底鍋 ' + (HE.pan.on ? '開' : '關'), () => toggleHeat('pan'), HE.pan.on); btn('🔥 鍋子 ' + (HE.pot.on ? '開' : '關'), () => toggleHeat('pot'), HE.pot.on); }
    if (v === 'fry') { btn('🔥 加熱 ' + (HE.fry.on ? '開' : '關'), () => toggleHeat('fry'), HE.fry.on); el('div', 'gauge', ctxEl, '<span id="g1">油溫</span><i><em id="g1b"></em></i>'); }
    if (v === 'oven') { btn(OV.open ? '🚪 關門' : '🚪 開門', toggleDoor, OV.open); const r = el('div', '', ctxEl); r.style.cssText = 'display:flex;gap:6px'; const m = el('button', 'ctlbtn', r, '－'), p = el('button', 'ctlbtn', r, '＋'); m.onclick = () => { OV.temp = clamp(OV.temp - 10, 0, 250); ctx(); }; p.onclick = () => { OV.temp = clamp(OV.temp === 0 ? 100 : OV.temp + 10, 0, 250); ctx(); }; el('div', 'gauge', ctxEl, '<span id="g1"></span><i><em id="g1b"></em></i>'); }
    if (v === 'rice') { btn(RC.lidOpen ? '🍚 蓋上鍋蓋' : '🍚 掀開鍋蓋', toggleLid, RC.lidOpen); btn('🔘 按下開關', pressSwitch, RC.on); el('div', 'gauge', ctxEl, '<span id="g1"></span><i><em id="g1b"></em></i>'); }
  }
  function gauges() {
    const g1 = $('#g1'); if (!g1) return; const b = $('#g1b');
    if (viewName === 'fry') { const t = Math.round(25 + 155 * HE.fry.v); g1.textContent = '油溫 ' + t + '°C' + (t >= 170 ? '・夠熱' : ''); b.style.width = HE.fry.v * 100 + '%'; }
    else if (viewName === 'oven') { g1.textContent = OV.temp ? '設定 ' + OV.temp + '°C（現在 ' + Math.round(25 + OV.v * 250 * 0.9) + '）' : '烤箱關著'; b.style.width = OV.v * 100 + '%'; }
    else if (viewName === 'rice') { g1.textContent = RC.on ? '煮飯中⋯' : '內鍋水 ' + Math.round(RC.inner * 100) + '%（紅線 50%）・外鍋 ' + Math.round(RC.outer * 100) + '%'; b.style.width = (RC.on ? RC.t / RC.dur : RC.inner) * 100 + '%'; }
  }
  const SCN = { market: 'market', fridge: 'fridge', table: 'table' };
  function view(v) {
    const V = VIEWS[v] || {}; document.querySelectorAll('#scenes button').forEach(b => b.classList.toggle('on', b.dataset.v === (SCN[v] || (v === 'market' ? 'market' : 'over'))));
    $('#back').classList.toggle('on', v !== 'over' && v !== 'market'); $('#done').classList.toggle('on', v === 'table');
    if (v === 'market') { $('#tagb').textContent = '買食材'; $('#tagt').textContent = '市場'; } else { $('#tagb').textContent = V.b || ''; $('#tagt').textContent = V.t || ''; }
    hint(V.h || ''); ctx(); refresh(); tray(); if (v === 'fridge') { drawFridge(); $('#hint').style.display = 'none'; }
  }
  document.addEventListener('click', e => { const a = e.target.closest('[data-a]'); const sv = e.target.closest('#scenes [data-v]'); if (sv && !a) { setView(sv.dataset.v); return; } if (!a) return; const k = a.dataset.a;
    if (k === 'view') setView(a.dataset.v); else if (k === 'back') setView('over'); else if (k === 'shopx') { closeShops(); setView('over'); }
    else if (k === 'drop') { dropTool(); hint('放回去了'); }
    else if (k === 'done') serve(); else if (k === 'book') { judge.book(); blocked = true; }
    else if (k === 'help') { $('#help').classList.add('on'); blocked = true; } else if (k === 'helpx') { $('#help').classList.remove('on'); blocked = false; }
    else if (k === 'again') { judge.close(); blocked = false; clearAll(); } else if (k === 'back_') { judge.close(); blocked = false; }
    else if (k === 'home') { try { if (parent !== window) parent.postMessage('ktx', '*'); else location.href = '../../'; } catch (er) {} } });
  return { tray, hint, toast, tool: tool_, refresh, target() {}, openShop, closeShops, openFridge, ctx, gauges, view, blocked: () => blocked || shopOpen || judge.open(), setBlocked: v => { blocked = v; }, drawFridge };
})();
function clearAll() { dropTool(); for (const b of [...batches]) removeBatch(b); for (const k of ['_drop', '_dust', '_flake', '_gold']) if (plateOwner[k]) { plateOwner.g.remove(plateOwner[k]); plateOwner[k] = null; } plateOwner.sauce = {};
  HE.pan.on = HE.pot.on = HE.fry.on = false; OV.temp = 0; OV.open = false; RC.lidOpen = false; RC.on = false; RC.inner = RC.outer = 0; FRY.byT = 0.36; CASH = Math.max(CASH, START_CASH); LS.set('izakaya-kitchen-cash', CASH);
  ui.tray(); ui.refresh(); setView('over'); ui.hint(VIEWS.over.h); }

// ---------- 上菜：拍一張盤子的照片，交給客人評 ----------
function snapPlate() {
  const s = ST.plate, cam = new THREE.PerspectiveCamera(34, 1, 0.05, 20); cam.position.set(s.x, 1.25, s.z + 0.8); cam.lookAt(s.x, 0.02, s.z + 0.02); const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const hidden = []; for (const k in ST) if (k !== 'plate') { ST[k].g.visible = false; hidden.push(ST[k].g); } for (const g of EXTRA) { g.visible = false; hidden.push(g); } for (const b of batches) if (b.st !== s) { b.g.visible = false; hidden.push(b.g); } $('#labels').style.visibility = 'hidden';
  if (tool) tool.g.visible = false;
  renderer.setRenderTarget(rt); renderer.render(scene, cam); const buf = new Uint8Array(512 * 512 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 512, 512, buf); renderer.setRenderTarget(null); rt.dispose();
  hidden.forEach(g => (g.visible = true)); $('#labels').style.visibility = ''; if (tool) tool.g.visible = true;
  for (const b of batches) if (!b.st) b.g.visible = false;
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), id = x.createImageData(512, 512); for (let y = 0; y < 512; y++) id.data.set(buf.subarray((511 - y) * 2048, (512 - y) * 2048), y * 2048); x.putImageData(id, 0, 0); return c;
}
function serve() {
  if (!ST.plate.batches.length) return; dropTool();
  const items = ST.plate.batches.map(b => ({ id: b.I.id, lv: lvOf(b), m: b.hist.slice(), d: +b.d.toFixed(2), cd: +(b.cd || 0).toFixed(2), n: pcsOf(b), bat: b.bat, sauce: { ...b.sauce } }));
  const sauce = { ...plateOwner.sauce }; for (const b of ST.plate.batches) for (const k in b.sauce) sauce[k] = (sauce[k] || 0) + b.sauce[k];
  const spots = ST.plate.batches.map(b => [b.cx, b.cz, 0.05]);
  const img = snapPlate(); ui.setBlocked(true); SND.fan(); judge.show({ items, sauce, spots, img });
}

// ---------- 開始 ----------
{ const c = camera; }
for (const s of ['pan', 'pot', 'fry', 'oven', 'steam']) { }
resize(); addEventListener('resize', resize);
canvas.addEventListener('pointerdown', onDown); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
curCam.p.set(...VIEWS.over.p); curCam.l.set(...VIEWS.over.l); camTo = { p: curCam.p.clone(), l: curCam.l.clone() }; viewName = 'over'; applyCam();
ui.view('over'); ui.tray(); requestAnimationFrame(loop);
if (!localStorage.getItem('izakaya-kitchen-help2')) { $('#help').classList.add('on'); ui.setBlocked(true); try { localStorage.setItem('izakaya-kitchen-help2', '1'); } catch (e) {} }
window.__kt = { ST, batches, BY, PAN, RC, OV, HE, FRY, FR, HITS, view: setView, proj, makeBatch, put, toHand, hand: inHand, cashSet: v => { CASH = v; }, pantryAdd: (id, n) => { PAN[id] = (PAN[id] || 0) + (n || 1); }, pcs: pcsOf, camera, lvOf, setBlocked: v => ui.setBlocked(v), judge };
