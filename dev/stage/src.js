/* 樣品台（2026/12/12 使用者同意的新 3D 製作流程）
   新的或重做的 3D 物件先在這裡做，不直接塞進遊戲。光線、桌面、鏡頭照和果子屋 3D（dev/wagashi3d/src.js）的
   「C 暖燈夜攤」設定複製過來；那邊改了光線，這邊也要跟著改（對照才準）。
   網址：stage.html?m=<模型>&v=<視角>
     m：steamer
     v：player（玩家鏡頭，844x390 手機橫向；舊版放在蒸籠第 1 格、新版放第 2 格，同一個光線下並排比）
        close（近看兩個並排）、open（新版掀開蓋子往裡看）、solo（只有新版，近看）
   截圖：python3 tools/stage_shot.py stage steamer /tmp/x.png */
import * as THREE from 'three';
import { createModels } from '../wagashi3d/models.js';
import { createDishes } from '../wagashi3d/dishes.js';
import { steamerNew } from './models/steamer.js';

const q = new URLSearchParams(location.search);
const M_ = q.get('m') || 'steamer', VIEW = q.get('v') || 'player';
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1d100b);
const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 60);

// ---- 以下照 dev/wagashi3d/src.js 的光線（環境反光、半球光、太陽、背光、兩盞暖色聚光燈）----
const envTex = (() => { const e = new THREE.Scene(); e.background = new THREE.Color(0x2a1a14);
  const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer); const t = pm.fromScene(e, 0.04).texture; pm.dispose(); return t; })();
scene.environment = envTex; scene.environmentIntensity = 0.55;
function mesh(g, m, sh) { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
const woodTex = (a, b, n) => canvasTex(512, 128, (x, w, h) => {
  x.fillStyle = a; x.fillRect(0, 0, w, h);
  for (let i = 0; i < (n || 40); i++) { x.strokeStyle = b; x.globalAlpha = 0.15 + rnd() * 0.25; x.lineWidth = 1 + rnd() * 3; x.beginPath(); const y = rnd() * h; x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + Math.sin(k + i) * 4); x.stroke(); }
  x.globalAlpha = 1;
});
scene.add(new THREE.HemisphereLight(0xffd9b8, 0x2c1a1a, 0.7));
const sun = new THREE.DirectionalLight(0xffdcb4, 0.95); sun.position.set(-3, 9, 6); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 5, bottom: -4, near: 1, far: 25 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.025; sun.shadow.intensity = 0.72; scene.add(sun);
const rim = new THREE.DirectionalLight(0x8fa8ff, 0.55); rim.position.set(5, 4, -1); scene.add(rim);
for (const x of [-2.4, 2.4]) { const sp = new THREE.SpotLight(0xffc488, 32, 14, 0.62, 0.9, 1.5); sp.position.set(x * 0.75, 5.2, 3.9); sp.target.position.set(x, 0.9, 1.9); scene.add(sp, sp.target); }
const floor = mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({ map: woodTex('#3e2417', '#160a05', 120), roughness: 0.75 }));
floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -1); scene.add(floor);
const wall = mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshStandardMaterial({ color: 0x5a4030, roughness: 0.95 }), false); wall.position.set(0, 3, -2.8); scene.add(wall);
const bench = mesh(new THREE.BoxGeometry(10.2, 0.3, 3.1), new THREE.MeshStandardMaterial({ map: woodTex('#6b4a34', '#3a2417', 55), roughness: 0.66, envMapIntensity: 0.5 }));
bench.position.set(0, 0.85, 2.1); scene.add(bench);
const BY = 1.0;
// ---- 光線複製到這裡為止 ----

const MD = createModels({ mesh, canvasTex });
const D = createDishes(MD);
const SQ = 0.95, ZB = 1.32; // 跟 kitchens.js 一樣：蒸籠在後排第 1、2 格
const slot = i => new THREE.Vector3((1.6 + i * 1.45) * SQ, BY, ZB);

const MODELS = { steamer: { old: D.steamerP, neu: g => steamerNew(g, MD) } };
const def = MODELS[M_];
const oldG = new THREE.Group(), newG = new THREE.Group();
def.old(oldG); def.neu(newG);
oldG.position.copy(slot(0)); newG.position.copy(slot(1));
scene.add(oldG, newG);

const W = innerWidth, H = innerHeight;
renderer.setSize(W, H, false); camera.aspect = W / H;
if (VIEW === 'player') {
  // 和果子屋手機橫向（844x390）的鏡頭：src.js resize() 的手機那組數值
  const d = 11.55 / 2 / Math.tan(THREE.MathUtils.degToRad(32) / 2) / camera.aspect * 1.01;
  camera.position.set(0, 0.47 * 0.94 * d, 0.85 * d + 1.1); camera.lookAt(0, 1.92 + 0.08, 1.1);
} else {
  const c = VIEW === 'close' ? slot(0).add(slot(1)).multiplyScalar(0.5) : slot(1);
  if (VIEW === 'close') { camera.position.set(c.x, c.y + 1.55, c.z + 2.9); camera.lookAt(c.x, c.y + 0.3, c.z); }
  else { camera.position.set(c.x, c.y + 1.6, c.z + 1.6); camera.lookAt(c.x, c.y + 0.3, c.z); }
  if (VIEW === 'open' || VIEW === 'solo') oldG.visible = false;
  if (VIEW === 'open' && newG.userData.lid) { const lid = newG.userData.lid, v = +(q.get('k') || 1); lid.position.set(0, 0.57 - v * 0.17 + Math.sin(v * Math.PI) * 0.42, -v * 0.78); lid.rotation.x = -v * 0.95; }
}
camera.updateProjectionMatrix();
renderer.render(scene, camera);
// 面數（手機效能要看）
const tri = o => { let n = 0; o.traverse(m => { if (m.isMesh) { const gg = m.geometry; n += (gg.index ? gg.index.count : gg.attributes.position.count) / 3; } }); return n | 0; };
window.__stageInfo = { oldTri: tri(oldG), newTri: tri(newG) };
window.__stage = { oldG, newG, scene, camera, renderer }; window.__stageReady = true;
