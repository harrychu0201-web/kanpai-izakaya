/* 我的島（3D 開放地圖）— 像《朋友收集 夢想生活》／動森那樣的明亮小島小鎮。
   中央噴水池廣場、道路、一排排彩色小屋（自己的房子外觀可以設計）、店鋪造景、海邊沙灘碼頭。
   時間跟著現實走：白天、傍晚、夜晚（路燈和窗戶會亮）。
   操作：拖曳轉鏡頭（左右＋上下）、滾輪／兩指縮放、點地面走過去、WASD 走路；點自己家的門進屋（室內是 src.js 的 start）。 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, AmbientLight, Group, Mesh,
  BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, ConeGeometry, CircleGeometry, IcosahedronGeometry, TorusGeometry, RingGeometry, ShapeGeometry, Shape,
  MeshBasicMaterial, MeshLambertMaterial, CanvasTexture, TextureLoader, SRGBColorSpace, Sprite, SpriteMaterial, BufferGeometry, Float32BufferAttribute,
  BackSide, DoubleSide, RepeatWrapping, AdditiveBlending, Vector3, Vector2, Raycaster, Plane, PCFShadowMap, ExtrudeGeometry,
  InstancedMesh, Object3D, Matrix4, Points, PointsMaterial, Box3,
} from 'three';
import { legMat, legLoad, legTick } from './legs.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NPCS, KIND } from '../town3d/npcs.js';
import { ctex, rrect, GLOW, FONT } from './models.js';
import { makeChibi, specKey, CHIBI_ON } from './chibi.js';
import { lifeUI, neighborState } from './life.js';
import { AV_ON, makeAvatar, avatarEditor } from './avatar.js';
import { cottage, ring } from './borough.js';
import { makeEnv, H, WL, BOUNDS, PATHS } from './env.js';
import { NATURE_URL, NATURE_SIZE } from './nature.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ───────── 房子外觀的選項（存在 data.ex） ───────── */
export const EXO = {
  wall: [['#e8553f', '番茄紅'], ['#f29a38', '橘子'], ['#f6cf4a', '檸檬黃'], ['#7cc06a', '草綠'], ['#6fd1c0', '薄荷'], ['#6fb6ea', '天空藍'], ['#4a72c8', '海藍'], ['#9a6ad6', '葡萄紫'], ['#f29ab8', '櫻花粉'], ['#f4efe2', '奶油白'], ['#8a6a4a', '原木']],
  roof: [['gable', '三角屋頂'], ['flat', '平頂'], ['round', '圓拱'], ['hip', '四角屋頂']],
  roofC: [['#d8452f', '紅'], ['#2f6bb8', '藍'], ['#3f8f4f', '綠'], ['#5a4a6a', '深紫'], ['#3a3a44', '黑瓦'], ['#f2b630', '黃'], ['#f4efe2', '白'], ['#8a5a34', '木']],
  door: [['round', '圓窗門'], ['grid', '格子門'], ['arch', '拱門']],
  doorC: [['#e8553f', '紅'], ['#f4efe2', '白'], ['#2f6bb8', '藍'], ['#3f8f4f', '綠'], ['#f2b630', '黃'], ['#6b3f1f', '木頭'], ['#5a4a6a', '紫']],
  win: [['square', '方窗'], ['round', '圓窗'], ['arch', '拱窗'], ['shoji', '和風格窗']],
  porch: [[1, '木平台'], [0, '不要']],
  fence: [['none', '不要'], ['white', '白籬笆'], ['hedge', '矮樹叢'], ['wood', '竹籬']],
  garden: [['flower', '花圃'], ['pots', '盆栽'], ['tree', '小樹'], ['none', '不要']],
};
export const EXO_NAMES = { wall: '牆壁', roof: '屋頂', roofC: '屋頂顏色', door: '門', doorC: '門的顏色', win: '窗戶', porch: '門前平台', fence: '圍籬', garden: '庭院' };
export const defaultEx = () => ({ wall: '#f29ab8', roof: 'gable', roofC: '#d8452f', door: 'round', doorC: '#f4efe2', win: 'square', porch: 1, fence: 'white', garden: 'flower' });

/* ───────── 島的配置 ───────── */
const IX = 46, IZ = 34;                 // 草地半寬、半深
const SAND = 7;                         // 草地外面的沙灘寬
const IXE = 70;                         // 東邊草地的邊界（2026/11/29 往東擴建；以後有新東西繼續加大這個值）
const CX = (IXE - IX) / 2, HX = (IX + IXE) / 2;   // 擴建後整座島的中心 x、半寬
const STALL = { x: 15, z: -7.6 };        // 小販部（鎮中心）
const ROADS = [                         // [x1,z1,x2,z2]，寬 4
  [-74,0,-36,0],[-74,-18,-36,-18],[-74,16,-36,16],[-74,-35,-74,16],
  [-74,-35,84,-35],[-36,-35,-36,-18],[0,-35,0,-28],[36,-35,36,-18],[60,-35,60,-18],
  [60,-18,84,-18],[60,0,84,0],[60,16,84,16],[84,-35,84,16],
  [-36, 0, 36, 0], [0, -28, 0, 16], [-36, -18, 36, -18], [-36, 16, 36, 16], [-36, -18, -36, 16], [36, -18, 36, 16],
  [36, 0, 60, 0], [36, -18, 60, -18], [36, 16, 60, 16], [60, -18, 60, 16],
];
const RW2 = 2;                          // 路半寬
const PLAZA_R = 11;
const HOUSES = [                        // 住家：x, z, 朝向（0 朝 +z、2 朝 -z）, 誰
  { x: -15, z: -7.6, f: 0, own: 1 }, { x: -63, z: -7.6, f: 0, npc: 'chiyo' }, { x: 74, z: -7.6, f: 0, npc: 'hinata' }, { x: -65, z: -42.6, f: 0, npc: 'taizo' },
  { x: -24, z: -42.6, f: 0, npc: 'misaki' }, { x: -48, z: 7.6, f: 2, npc: 'kazuo' }, { x: 23, z: 7.6, f: 2, npc: 'riko' }, { x: 48, z: -42.6, f: 0, npc: 'ren' },
];
const SHOPS = [{ x: -22, z: -24, k: 'izakaya', n: '居酒屋' }, { x: -8, z: -24, k: 'ramen', n: '拉麵屋台' }, { x: 10, z: -24, k: 'sushi', n: '海風壽司' }, { x: 24, z: -24, k: 'bar', n: '月影酒吧' }];

const CSS = `
.home3 .i3tb[data-i3=atlas]{background:#12494c;color:#fff5d3;border:2px solid #ffe3a8;border-radius:18px;padding:4px 12px;font-size:15px;width:auto;min-height:34px;font-weight:900}
.townBook:not([hidden]){display:grid;place-items:center;position:absolute;inset:0;background:#12333b88;z-index:25;pointer-events:auto;color:#224549}
.townBook section{display:grid;grid-template-columns:43% 57%;width:min(730px,96%,186vh);height:min(444px,94%);overflow:hidden;background:#fff2d7;border:4px solid #604530;box-shadow:0 8px 28px #19211977;border-radius:19px;text-align:left}
.chart{width:100%;height:100%;min-height:0;background:#549fa9}
.townBook .guide{padding:clamp(8px,3vh,20px);display:flex;flex-direction:column;gap:2vh;overflow:auto}
.townBook header{display:flex;align-items:center;gap:10px;font-size:clamp(18px,5vh,26px);font-weight:900}
.townBook small{color:#ae4833;font-size:14px}
.townBook button{font:inherit;font-weight:bold;cursor:pointer;background:#fff9ea;color:#25494b;border:1px solid #cdb68f;border-radius:11px;min-height:34px}
.townBook header button{margin-left:auto;width:36px;line-height:1}
.destinations{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1}
.destinations button{text-align:left;display:flex;align-items:center;gap:6px;font-size:clamp(12px,2vw,17px)}
.destinations .chosen,.route button:last-child{background:#205558;color:#ffefcb}
.destinations b{font-size:13px;border:1px solid #b9482c;background:#ffebc7;color:#b9482c;padding:3px;border-radius:50%;width:24px;text-align:center}
.route{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:14px}.route div{grid-column:span 2}
.home3 .i3hud .h3b:not([data-i3=done]) i{display:grid;place-items:center;background:#154c50ed;border-radius:13px;border:2px solid #ffe3ab;box-shadow:0 3px 0 #40271c55;width:38px;height:38px}
.home3 .i3hud svg{height:28px;width:28px}
@media(max-height:420px){.home3 .i3hud{gap:4px;top:56px}.home3 .i3hud .h3b:not([data-i3=done]){min-height:0;height:calc((100dvh - 81px)/5);font-size:13px}.home3 .i3hud .h3b:not([data-i3=done]) i{height:32px;width:32px}.home3 .i3hud svg{width:23px;height:23px}}
.townBook .nbTrip{font-size:12px;min-height:25px;padding:1px 5px;color:#16605f;background:#fff8e5}

.i3hud{position:absolute;right:max(14px,env(safe-area-inset-right));top:96px;display:flex;flex-direction:column;gap:12px;z-index:3}
.home3 .twtop{background:none}
.i3tb{flex:none;min-width:44px;min-height:44px;border:0;background:transparent;color:#fff3d6;font-size:28px;line-height:1;padding:0 4px;border-radius:50%;text-shadow:0 2px 4px #000a;cursor:pointer}
.i3tb.on{background:#fff3d633}
/* 右側按鈕：和頂部 🕐👁 一樣無外框無底色，圖示＋文字（「完成」維持原本樣式） */
.home3 .i3hud .h3b:not([data-i3=done]){min-width:56px;min-height:56px;border:0;border-radius:14px;background:transparent;box-shadow:none;padding:0;color:#fff;font-size:14px;text-shadow:0 1px 3px #000,0 0 6px #000c}
.home3 .i3hud .h3b:not([data-i3=done]) i{font-size:32px}
.i3info{position:absolute;left:max(12px,env(safe-area-inset-left));top:92px;background:#ffffffe6;color:#3a2a1a;border:3px solid #3a2a1a;border-radius:16px;padding:6px 14px;font-size:15px;line-height:1.35;z-index:3;pointer-events:none;box-shadow:0 4px 0 #0003}
.i3info b{font-size:19px;display:block}
.i3pan{position:absolute;left:0;right:0;bottom:0;background:#fff8eaf2;border-top:4px solid #3a2a1a;z-index:5;padding:6px max(10px,env(safe-area-inset-right)) 10px max(10px,env(safe-area-inset-left));display:none;color:#3a2a1a}
.i3pan.on{display:block}
.i3row{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 2px;scrollbar-width:thin}
.i3opt{flex:none;min-width:76px;min-height:64px;border:3px solid #3a2a1a;border-radius:14px;background:#fff;color:#3a2a1a;font-weight:800;font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px 8px}
.i3opt i{display:block;width:30px;height:22px;border-radius:7px;border:2px solid #0003}
.i3opt.on{background:#ffd27a;outline:3px solid #ff9a2a}
.i3joy{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:#ffffff26;border:3px solid #ffffffaa;pointer-events:none;z-index:2;display:none}
.i3joy i{position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;background:#ffffffe0;box-shadow:0 2px 6px #0004}
.i3joy.rest{display:block;opacity:.55}.i3joy.on{display:block;opacity:1}
.i3door{position:absolute;transform:translate(-50%,-100%);z-index:4;border:3px solid #3a2a1a;border-radius:999px;background:#fff8ea;color:#3a2a1a;font-weight:900;font-size:17px;min-height:50px;padding:0 18px;box-shadow:0 4px 0 #0004;display:none;white-space:nowrap;animation:i3bob 1.2s ease-in-out infinite}
.i3door.on{display:block}.i3door.off{background:#e8e2d4;color:#7a6a5a}
.i3door:after{content:'';position:absolute;left:50%;bottom:-11px;margin-left:-8px;border:8px solid transparent;border-top-color:#3a2a1a}
@keyframes i3bob{0%,100%{margin-top:0}50%{margin-top:-6px}}
@media (max-height:520px){.i3door{font-size:15px;min-height:46px;padding:0 14px}.i3hud{top:64px;gap:8px}.i3info{top:64px;font-size:12px;padding:4px 10px}.i3info b{font-size:15px}.i3opt{min-width:64px;min-height:50px;font-size:11.5px;border-width:2px}.i3opt i{width:24px;height:16px}}
`;

/* 第一人稱偏好：在島上、屋內之間切換場景時保留（同一次開遊戲內有效） */
export const FPPREF = { v: false };
let NATURE = null;
function natureGlb(onP) {
  if (NATURE) return NATURE;
  /* 2026/12/10 修：線上 GitHub Pages 用 gzip 傳，content-length 只有壓縮後 2MB，舊寫法讀到超過就停、後半截丟掉 → 模型壞掉。
     改成每塊都收、最後拼起來；進度用檔案實際大小算 */
  return NATURE = fetch(NATURE_URL).then(async r => { if (!r.ok) throw new Error('HTTP ' + r.status); if (!r.body) return r.arrayBuffer();
    const rd = r.body.getReader(), parts = []; let k = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); k += value.length; onP(Math.min(k / NATURE_SIZE, 1)); }
    const out = new Uint8Array(k); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer; })
    .catch(e => { NATURE = null; throw e; });
}
export function island(o) {
  const cv = o.cv, root = o.root, cb = o.cb || {}, own = !!o.own;
  const D = o.data || {}; D.ex = Object.assign(defaultEx(), D.ex || {});
  if (!document.getElementById('i3css')) { const s = document.createElement('style'); s.id = 'i3css'; s.textContent = CSS; document.head.appendChild(s); }
  if (!document.getElementById('h3css') && o.css) { const s = document.createElement('style'); s.id = 'h3css'; s.textContent = o.css; document.head.appendChild(s); }
  const mobile = Math.min(screen.width, screen.height) < 600;
  const renderer = new WebGLRenderer({ canvas: cv, antialias: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.test });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 2, .3, 2600);
  const TL = new TextureLoader(); const loadTex = (url, f) => TL.load(url, t => { t.colorSpace = SRGBColorSpace; f && f(t); });
  const MC = {}, MCF = {}; const lamF = c => MCF[c] || (MCF[c] = new MeshLambertMaterial({ color: c, flatShading: true })); const lam = (c, op) => { if (op) return new MeshLambertMaterial(Object.assign({ color: c }, op)); return MC[c] || (MC[c] = new MeshLambertMaterial({ color: c })); };
  const bas = (c, op) => new MeshBasicMaterial(Object.assign({ color: c }, op || {}));
  const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
  const casters = [];
  function box(w, h, d, m, x, y, z, par, cast) { const b = new Mesh(new BoxGeometry(w, h, d), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); (par || scene).add(b); if (cast !== false) { b.castShadow = true; } b.receiveShadow = true; return b; }
  function cyl(rt, rb, h, m, x, y, z, par, seg) { const b = new Mesh(new CylinderGeometry(rt, rb, h, seg || 14), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); (par || scene).add(b); b.castShadow = true; b.receiveShadow = true; return b; }
  function sph(r, m, x, y, z, par, sx, sy, sz, flat) { const b = new Mesh(flat ? new IcosahedronGeometry(r, 1) : new SphereGeometry(r, 16, 12), typeof m === 'string' ? (flat ? lamF(m) : lam(m)) : m); b.position.set(x, y, z); if (sx) b.scale.set(sx, sy, sz); (par || scene).add(b); b.castShadow = true; return b; }

  /* 效能（2026/11/26 島上很卡）：島上原本有一千多個小零件，每個都要單獨畫一次（手機一幀畫一千多次就會卡）。
     不會動的零件依材質合併成一個網格：同一棟房子內合併；路燈、樹幹、長椅等依材質＋區塊（24 格）合併，畫面外的區塊照樣不畫。
     會動的（門、噴水池的水、船、雲、會搖的樹冠、草花）和頂點上色的不合併。 */
  const _m4 = new Matrix4(), _inv = new Matrix4();
  function collectStatic(obj, skip, out) { if (skip.has(obj)) return; if (obj.isMesh && !obj.isInstancedMesh && !Array.isArray(obj.material) && !obj.geometry.attributes.color && !obj.userData.keep) out.push(obj); for (const c of obj.children) collectStatic(c, skip, out); }
  function mergeStatic(root, meshes, keyFn) {
    root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert();
    const buckets = new Map();
    for (const m of meshes) { _m4.multiplyMatrices(_inv, m.matrixWorld); if (_m4.determinant() <= 0) continue; const k = keyFn(m); let b = buckets.get(k); if (!b) buckets.set(k, b = []); b.push(m); }
    for (const list of buckets.values()) {
      if (list.length < 2) continue;
      let n = 0; const gs = list.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); if (!g.attributes.normal) g.computeVertexNormals(); _m4.multiplyMatrices(_inv, m.matrixWorld); g.applyMatrix4(_m4); n += g.attributes.position.count; return g; });
      const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let o3 = 0, o2 = 0;
      for (const g of gs) { const c = g.attributes.position.count; P.set(g.attributes.position.array, o3); N.set(g.attributes.normal.array, o3); if (g.attributes.uv) U.set(g.attributes.uv.array, o2); o3 += c * 3; o2 += c * 2; g.dispose(); }
      const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new Float32BufferAttribute(U, 2));
      const f = list[0], mm = new Mesh(geo, f.material); mm.castShadow = f.castShadow; mm.receiveShadow = f.receiveShadow; mm.userData = f.userData; mm.renderOrder = f.renderOrder; root.add(mm);
      for (const m of list) m.parent.remove(m);
    }
  }
  const VCM = {};
  function colorMerge(root, meshes, bucketFn) {
    root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert(); const buckets = new Map();
    for (const m of meshes) { _m4.multiplyMatrices(_inv, m.matrixWorld); if (_m4.determinant() <= 0) continue; const mt = m.material, k = (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '') + (mt.flatShading ? 'f' : '') + mt.side + '@' + bucketFn(m); let b = buckets.get(k); if (!b) buckets.set(k, b = []); b.push(m); }
    for (const [k, list] of buckets) {
      let n = 0; const gs = list.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); if (!g.attributes.normal) g.computeVertexNormals(); _m4.multiplyMatrices(_inv, m.matrixWorld); g.applyMatrix4(_m4); n += g.attributes.position.count; return [g, m.material.color]; });
      const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let o3 = 0;
      for (const [g, c] of gs) { const cnt = g.attributes.position.count; P.set(g.attributes.position.array, o3); N.set(g.attributes.normal.array, o3); for (let i = 0; i < cnt; i++) { C[o3 + i * 3] = c.r; C[o3 + i * 3 + 1] = c.g; C[o3 + i * 3 + 2] = c.b; } o3 += cnt * 3; g.dispose(); }
      const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new Float32BufferAttribute(N, 3)); geo.setAttribute('color', new Float32BufferAttribute(C, 3));
      const f = list[0], mk = (f.material.flatShading ? 'f' : '') + f.material.side, mat = VCM[mk] || (VCM[mk] = new MeshLambertMaterial({ vertexColors: true, flatShading: f.material.flatShading, side: f.material.side }));
      const mm = new Mesh(geo, mat); mm.castShadow = f.castShadow; mm.receiveShadow = f.receiveShadow; root.add(mm);
      for (const m of list) m.parent.remove(m);
    }
  }
  const matKey = m => m.material.uuid + (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '');
  const lamps = [];   // 夜晚會亮的光暈
  function glowS(x, y, z, s, par, col) { const sp = new Sprite(new SpriteMaterial({ map: GLOW, blending: AdditiveBlending, transparent: true, depthWrite: false, depthTest: true, opacity: 0 })); sp.userData.glow = 1; sp.frustumCulled = false; sp.renderOrder = 3; if (col) sp.material.color.set(col); sp.scale.set(s, s, 1); sp.position.set(x, y, z); (par || scene).add(sp); lamps.push(sp); return sp; }
  const EMIS = [], LAMPSP = [], FBS = [], KEEP = [];   // 御覽版：夜晚發亮的燈、路燈位置、花壇、不長植物的地方
  const emis = c => { if (EMC[c]) return EMC[c]; const m = EMC[c] = new MeshBasicMaterial({ color: c }); m.userData.base = new Color(c); EMIS.push(m); return m; };
  const WMC = {}, EMC = {}; const nightMats = [];  // 夜晚變亮的窗戶材質（MeshBasic，白天顏色暗一點）
  function winMat(day, night) { const wk = day + '|' + (night || ''); if (WMC[wk]) return WMC[wk]; const m = WMC[wk] = new MeshBasicMaterial({ color: day }); m.userData.day = new Color(day); m.userData.night = new Color(night || '#ffd98a'); nightMats.push(m); return m; }

  /* （御覽版）天空、光、海、沙灘、草地改由 env.js 負責，等小鎮蓋好之後才建立 */
  let boatG = null;
  /* 路 */
  /* 路：暖色石板（圓角石塊錯開排，像動森的石板路） */
  const roadT = ctex(256, 256, (x, w, h) => { x.fillStyle = '#c9b796'; x.fillRect(0, 0, w, h); const r = mulberry(8);
    for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const v = (r() * 18 | 0) - 9, sx = i * 64 + (j % 2 ? 32 : 0) + 3, sy = j * 64 + 3; x.fillStyle = `rgb(${236 + v},${222 + v},${196 + v})`; rrect(x, sx, sy, 58, 58, 14); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)'; rrect(x, sx + 4, sy + 4, 50, 22, 10); x.fill(); x.fillStyle = 'rgba(120,90,50,.08)'; rrect(x, sx + 4, sy + 36, 50, 18, 8); x.fill(); } });
  const curbM = lam('#efe2c6');
  for (const [x1, z1, x2, z2] of ROADS) {
    const L = Math.hypot(x2 - x1, z2 - z1) + RW2 * 2, cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, hor = z1 === z2;
    const m = new Mesh(new PlaneGeometry(hor ? L : RW2 * 2, hor ? RW2 * 2 : L), new MeshLambertMaterial({ map: rep(roadT, (hor ? L : 4) / 2, (hor ? 4 : L) / 2) })); m.rotation.x = -Math.PI / 2; m.position.set(cx, .04, cz); m.receiveShadow = true; scene.add(m);
    for (const s of [-1, 1]) { const c = new Mesh(new BoxGeometry(hor ? L : .25, .12, hor ? .25 : L), curbM); c.position.set(cx + (hor ? 0 : s * (RW2 + .1)), .06, cz + (hor ? s * (RW2 + .1) : 0)); c.receiveShadow = true; scene.add(c); }
  }
  /* 廣場：彩色地磚、噴水池、花壇、長椅、告示板 */
  const plazaT = ctex(512, 512, (x, w, h) => { x.fillStyle = '#e9b98a'; x.fillRect(0, 0, w, h); x.translate(256, 256); for (let r = 250; r > 40; r -= 26) { x.strokeStyle = r===250||r===198?'#75a79c':r%52===42?'#f4d2a6':'#cf905d'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); } for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.strokeStyle = '#f7e2c0'; x.lineWidth = 4; x.beginPath(); x.moveTo(50, 0); x.lineTo(250, 0); x.stroke(); } });
  { const m = new Mesh(new CircleGeometry(PLAZA_R, 48), new MeshLambertMaterial({ map: plazaT })); m.rotation.x = -Math.PI / 2; m.position.y = .06; m.receiveShadow = true; scene.add(m); const ring = new Mesh(new RingGeometry(PLAZA_R, PLAZA_R + .35, 48), curbM); ring.rotation.x = -Math.PI / 2; ring.position.y = .08; scene.add(ring); }
  const water = [];
  { const f = new Group(); scene.add(f);
    ring(f,3.29,.15,.70,lam('#78afae')); ring(f,3.46,.065,.43,lam('#bd8049'));
    ring(f,1.33,.075,2.19,lam('#498e91'));ring(f,.66,.06,3.18,lam('#bd8049'));
    const st = lam('#d0c4ac'); cyl(3.4, 3.6, .7, st, 0, .35, 0, f, 32); const wt = ctex(128, 128, (x, w, h) => { x.fillStyle = '#5ec8e8'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(64, 64, 8 + i * 8, 0, 7); x.stroke(); } });
    const wm = new Mesh(new CircleGeometry(3.05, 32), new MeshBasicMaterial({ map: wt })); wm.rotation.x = -Math.PI / 2; wm.position.y = .72; f.add(wm); water.push(wm);
    cyl(.5, .7, 1.4, st, 0, 1.3, 0, f, 16); cyl(1.4, 1.2, .25, st, 0, 2.05, 0, f, 24); cyl(.25, .35, .9, st, 0, 2.6, 0, f, 12); cyl(.7, .6, .18, st, 0, 3.1, 0, f, 20);
    const jetM = new MeshBasicMaterial({ color: '#c8f0ff', transparent: true, opacity: .75 });
    const jet = new Mesh(new CylinderGeometry(.12, .2, 1.2, 10, 1, true), jetM); jet.position.y = 3.7; f.add(jet); water.push(jet);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const arc = new Mesh(new TorusGeometry(.9, .06, 6, 12, Math.PI * .6), jetM); arc.position.set(Math.cos(a) * .9, 2.2, Math.sin(a) * .9); arc.rotation.set(0, -a, Math.PI * .2); f.add(arc); }
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; flowerBed(Math.cos(a) * 6.1, Math.sin(a) * 6.1, a); }
  }
  function flowerBed(x, z, a) { FBS.push([x, z, 1.1]); const g = new Group(); g.position.set(x, 0, z); g.rotation.y = -a; scene.add(g); box(1.6, .45, 1.0, '#c8704a', 0, .22, 0, g); box(1.45, .1, .85, '#5a3a24', 0, .45, 0, g, false); const cs = ['#ff5a7a', '#ffd34a', '#ffffff', '#a07af0', '#ff8a3a']; for (let i = 0; i < 8; i++) { sph(.13, cs[i % 5], -.55 + (i % 4) * .36, .62, -.2 + Math.floor(i / 4) * .4, g); sph(.1, '#4a9a3a', -.55 + (i % 4) * .36, .52, -.2 + Math.floor(i / 4) * .4, g); } }

  /* ───────── 房子 ───────── */
  function houseTex(col) { return ctex(128, 128, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 16) { x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(0, j, w, 2); x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, j + 2, w, 2); } }); }
  function signTex(s) { return ctex(512, 128, (x, w, h) => { x.fillStyle = '#fff8ea'; x.strokeStyle = '#3a2a1a'; x.lineWidth = 10; rrect(x, 6, 6, w - 12, h - 12, 24); x.fill(); x.stroke(); x.fillStyle = '#3a2a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 64; x.font = `900 ${fs}px ${FONT}`; while (x.measureText(s).width > w - 60 && fs > 20) { fs -= 2; x.font = `900 ${fs}px ${FONT}`; } x.fillText(s, w / 2, h / 2 + 3); }); }
  /* 建一棟房子：原點在地塊中心，正面朝 +z。body 5.4 寬 × 4.2 深 × 3 高，門前平台 1.6 */
  const HW = 5.4, HD = 4.2, HH = 3;
  function buildHouse(ex, name) {
    const g = new Group(); const W = ex.wall, wallM = new MeshLambertMaterial({ map: houseTex(W) });
    const bz = -.6;
    box(HW + .3, .35, HD + .3, '#e8e2d4', 0, .17, bz, g);                                  // 地基
    const body = box(HW, HH, HD, wallM, 0, .35 + HH / 2, bz, g);
    for (const sx of [-1, 1]) box(.22, HH, .22, '#f4efe2', sx * HW / 2, .35 + HH / 2, bz + HD / 2, g);   // 白色轉角柱
    box(HW + .1, .18, .18, '#f4efe2', 0, .35 + HH, bz + HD / 2 + .02, g);
    /* 屋頂 */
    const rc = lam(ex.roofC), top = .35 + HH;
    if (ex.roof === 'flat') { box(HW + .6, .35, HD + .6, rc, 0, top + .17, bz, g); box(HW + .2, .3, HD + .2, '#f4efe2', 0, top + .5, bz, g); box(1, .7, 1, '#9a9a9a', 1.4, top + .9, bz - .6, g); }
    else if (ex.roof === 'round') { const rr = new Mesh(new CylinderGeometry(HD / 2 + .45, HD / 2 + .45, HW + .5, 24, 1, false, 0, Math.PI), rc); rr.rotation.set(0, 0, Math.PI / 2); rr.scale.set(.72, 1, 1); rr.position.set(0, top, bz); rr.castShadow = true; g.add(rr); for (const sx of [-1, 1]) { const cap = new Mesh(new CircleGeometry(HD / 2 + .45, 24, 0, Math.PI), wallM); cap.rotation.y = sx * Math.PI / 2; cap.scale.set(1, .72, 1); cap.position.set(sx * (HW / 2 + .251), top, bz); g.add(cap); } }
    else if (ex.roof === 'hip') { const a = (HW + .9) / 2, b = (HD + .9) / 2, rh = 1.7, rl = Math.max(.3, a - b), P = (x, y, z) => [x, y, z];
      const c1 = P(-a, 0, b), c2 = P(a, 0, b), c3 = P(a, 0, -b), c4 = P(-a, 0, -b), r1 = P(-rl, rh, 0), r2 = P(rl, rh, 0);
      const tri = [c1, c2, r2, c1, r2, r1, /* 前 */ c3, c4, r1, c3, r1, r2, /* 後 */ c2, c3, r2, /* 右 */ c4, c1, r1 /* 左 */];
      const hg = new BufferGeometry(); hg.setAttribute('position', new Float32BufferAttribute(tri.flat(), 3)); hg.computeVertexNormals();
      const p = new Mesh(hg, rc.clone()); p.material.side = DoubleSide; p.position.set(0, top - .05, bz); p.castShadow = true; g.add(p);
      box(2 * a, .12, 2 * b, '#f4efe2', 0, top - .02, bz, g).castShadow = false; }
    else { const sh = new Shape(); const hw = HD / 2 + .5; sh.moveTo(-hw, 0); sh.lineTo(0, 1.9); sh.lineTo(hw, 0); sh.lineTo(-hw, 0); const eg = new ExtrudeGeometry(sh, { depth: HW + .6, bevelEnabled: false }); eg.translate(0, 0, -(HW + .6) / 2); const rm = new Mesh(eg, [rc, rc]); rm.rotation.y = Math.PI / 2; rm.position.set(0, top - .05, bz); rm.castShadow = true; g.add(rm);
      const gsh = new Shape(); gsh.moveTo(-HD / 2, 0); gsh.lineTo(0, 1.55); gsh.lineTo(HD / 2, 0); const gm = new Mesh(new ShapeGeometry(gsh), wallM); gm.rotation.y = Math.PI / 2; for (const sx of [-1, 1]) { const q = gm.clone(); q.rotation.y = sx * Math.PI / 2; q.position.set(sx * (HW / 2 + .001), top, bz); g.add(q); }
      /* The attic window belongs on the gable end, not across the roof. */ }
    /* 門 */
    const dz = bz + HD / 2 + .02, dc = lam(ex.doorC);
    cottage(g,ex,top,bz,dz,box,cyl,lam);
    box(1.35, 2.25, .12, '#f4efe2', 0, .35 + 1.12, dz, g);
    const dg = new Group(); { const dark = new Mesh(new PlaneGeometry(1.1, 2.3), new MeshBasicMaterial({ color: '#2a1a10' })); dark.position.set(0, .35 + 1.15, dz + .005); g.add(dark); const warm = new Mesh(new PlaneGeometry(1.0, 2.1), winMat('#5a3a24', '#ffcf7a')); warm.position.set(0, .35 + 1.07, dz + .007); g.add(warm); }
    if (ex.door === 'arch') { box(1.1, 1.75, .14, dc, 0, .35 + .88, dz + .02, dg); const aa = new Mesh(new CircleGeometry(.55, 20, 0, Math.PI), dc); aa.position.set(0, .35 + 1.75, dz + .1); dg.add(aa); }
    else box(1.1, 2.05, .14, dc, 0, .35 + 1.02, dz + .02, dg);
    if (ex.door === 'round') { const pw = new Mesh(new CircleGeometry(.26, 20), winMat('#bfe6ff')); pw.position.set(0, .35 + 1.5, dz + .1); dg.add(pw); const rg = new Mesh(new TorusGeometry(.28, .05, 8, 20), lam('#c8c8d0')); rg.position.set(0, .35 + 1.5, dz + .1); dg.add(rg); }
    else if (ex.door === 'grid') { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const q = new Mesh(new PlaneGeometry(.38, .4), winMat('#e8f4ff', '#ffe0a0')); q.position.set(-.21 + j * .42, .35 + 1.15 + i * .45, dz + .1); dg.add(q); } }
    sph(.06, '#e9c34a', .4, .35 + 1.0, dz + .12, dg);
    { const dp = new Group(); dp.position.set(-.55, 0, dz + .02); g.add(dp); dg.position.set(.55, 0, -(dz + .02)); dp.add(dg); g.userData.doorPivot = dp; g.userData.doorZ = dz; }
    const doorLamp = sph(.16, emis('#fff4d0'), .95, .35 + 2.3, dz + .2, g); glowS(.95, .35 + 2.3, dz + .3, 2.2, g);
    /* 窗 */
    for (const sx of [-1.75, 1.75]) {
      const y = .35 + 1.7;
      if (ex.win === 'round') { const w = new Mesh(new CircleGeometry(.5, 24), winMat('#bfe6ff')); w.position.set(sx, y, dz + .01); g.add(w); const t = new Mesh(new TorusGeometry(.52, .08, 8, 24), lam('#f4efe2')); t.position.set(sx, y, dz + .02); g.add(t); }
      else if (ex.win === 'arch') { const w = new Mesh(new PlaneGeometry(.9, .8), winMat('#bfe6ff')); w.position.set(sx, y - .15, dz + .01); g.add(w); const a = new Mesh(new CircleGeometry(.45, 16, 0, Math.PI), winMat('#bfe6ff')); a.position.set(sx, y + .25, dz + .01); g.add(a); box(1.05, .1, .14, '#f4efe2', sx, y - .58, dz + .05, g); }
      else if (ex.win === 'shoji') { const w = new Mesh(new PlaneGeometry(1.1, 1), winMat('#fff4dc', '#ffcf7a')); w.position.set(sx, y, dz + .01); g.add(w); for (let i = -1; i <= 1; i++) { box(.04, 1, .04, '#6b3f1f', sx + i * .36, y, dz + .04, g, false); box(1.1, .04, .04, '#6b3f1f', sx, y + i * .33, dz + .04, g, false); } }
      else { const w = new Mesh(new PlaneGeometry(1.05, .95), winMat('#bfe6ff')); w.position.set(sx, y, dz + .01); g.add(w); box(1.2, .1, .1, '#f4efe2', sx, y + .5, dz + .04, g, false); box(1.2, .1, .1, '#f4efe2', sx, y - .5, dz + .04, g, false); box(.1, 1.05, .1, '#f4efe2', sx - .55, y, dz + .04, g, false); box(.1, 1.05, .1, '#f4efe2', sx + .55, y, dz + .04, g, false); box(.06, 1, .06, '#f4efe2', sx, y, dz + .04, g, false); box(1.3, .14, .32, '#f4efe2', sx, y - .6, dz + .14, g); }
      /* 窗台花箱 */
      if (ex.garden !== 'none') { box(1.18, .2, .39, '#8a5a34', sx, y - .78, dz + .31, g);  }
    }
    /* 門前平台 */
    if (+ex.porch) { box(HW + .6, .3, 1.7, '#c8935a', 0, .15, dz + .85, g); for (let i = 0; i < 9; i++) box(.02, .02, 1.7, '#9a6a3a', -HW / 2 - .1 + i * .7, .31, dz + .85, g, false); box(1.6, .15, .5, '#c8935a', 0, .075, dz + 1.95, g); for (const sx of [-1, 1]) { box(.12, .9, .12, '#f4efe2', sx * (HW / 2 + .15), .75, dz + 1.62, g); box(.12, .9, .12, '#f4efe2', sx * 1.0, .75, dz + 1.62, g); box(HW / 2 - .8, .08, .08, '#f4efe2', sx * (HW / 4 + .58), 1.1, dz + 1.62, g); } }
    /* 信箱 */
    { const mb = new Group(); mb.position.set(HW / 2 + .2, 0, dz + 2.4); g.add(mb); box(.1, 1, .1, '#6b3f1f', 0, .5, 0, mb); box(.4, .32, .55, ex.doorC === '#f4efe2' ? '#e8553f' : ex.doorC, 0, 1.12, 0, mb); box(.05, .25, .05, '#e8553f', .22, 1.3, .1, mb); }
    /* 圍籬 */
    const fz = dz + 2.9, fx = HW / 2 + 1.1;
    if (ex.fence === 'white' || ex.fence === 'wood') { const fc = ex.fence === 'white' ? '#ffffff' : '#c8b070'; for (const sx of [-1, 1]) { for (let i = 0; i < 6; i++) { const x = sx * (1.3 + i * .55); box(.12, .8, .06, fc, x, .4, fz, g); if (ex.fence === 'white') { const tip = new Mesh(new ConeGeometry(.09, .16, 4), lam(fc)); tip.position.set(x, .88, fz); tip.rotation.y = Math.PI / 4; g.add(tip); } } box(2.9, .08, .05, fc, sx * 2.65, .55, fz - .04, g, false); box(2.9, .08, .05, fc, sx * 2.65, .25, fz - .04, g, false); } }
    else if (ex.fence === 'hedge') { for (const sx of [-1, 1]) { const h = box(2.8, .7, .6, lam('#3f9a3f'), sx * 2.6, .35, fz, g); h.geometry = new BoxGeometry(2.8, .7, .6, 3, 1, 1); for (let i = 0; i < 4; i++) sph(.38, '#4aa84a', sx * (1.5 + i * .72), .7, fz, g, 1, .8, 1, true); } }
    /* 庭院 */
    if (ex.garden === 'flower') { for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { sph(.14, ['#ff5a7a', '#ffd34a', '#ffffff', '#a07af0', '#ff8a3a'][(i + (sx > 0 ? 2 : 0)) % 5], sx * (2.1 + (i % 3) * .5), .28, dz + 2.0 + Math.floor(i / 3) * .4, g); sph(.12, '#3f8a2f', sx * (2.1 + (i % 3) * .5), .14, dz + 2.0 + Math.floor(i / 3) * .4, g); } }
    else if (ex.garden === 'pots') { for (const sx of [-1, 1]) { cyl(.28, .22, .45, '#c8704a', sx * 2.3, .22, dz + 2.1, g); sph(.38, '#4a9a3a', sx * 2.3, .7, dz + 2.1, g, 1, 1, 1, true); } }
    else if (ex.garden === 'tree') { cyl(.12, .16, 1.5, '#7a5034', -HW / 2 - .6, .75, dz + 1.6, g); sph(.95, '#4aa84a', -HW / 2 - .6, 2.0, dz + 1.6, g, 1, 1, 1, true); sph(.6, '#5ab85a', -HW / 2 - .2, 2.4, dz + 1.9, g, 1, 1, 1, true); }
    /* 名牌 */
    if (name) { const nm = new Mesh(new PlaneGeometry(1.8, .45), new MeshBasicMaterial({ map: signTex(name), transparent: true })); nm.position.set(0, .35 + 2.5, dz + .09); g.add(nm); }
    g.traverse(m => { if (m.isMesh) { m.castShadow = m.castShadow || false; m.receiveShadow = true; } });
    g.userData.door = new Vector3(0, 0, dz + 2.4);
    return g;
  }

  /* ───────── 住家、店鋪 ───────── */
  const houseObjs = [];
  const r0 = mulberry(31);
  const npcName = id => { const d = NPCS.find(n => n.id === id || n.spr === id); return d ? d.name.split(' ')[0] : id; };
  function randEx(r) { const pick = a => a[Math.floor(r() * a.length)][0]; return { wall: pick(EXO.wall), roof: pick(EXO.roof), roofC: pick(EXO.roofC), door: pick(EXO.door), doorC: pick(EXO.doorC), win: pick(EXO.win), porch: r() < .75 ? 1 : 0, fence: pick(EXO.fence), garden: pick(EXO.garden) }; }
  function placeHouse(h) {
    if (h.g) { scene.remove(h.g); h.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
    const ex = h.own ? D.ex : h.ex, name = h.own ? (o.houseName || '我的家') : h.label;
    h.g = buildHouse(ex, name); h.g.position.set(h.x, 0, h.z); h.g.rotation.y = h.f === 2 ? Math.PI : 0; scene.add(h.g);
    h.g.traverse(m => { if (m.isMesh) m.userData.house = h; });
    { const ms = []; collectStatic(h.g, new Set([h.g.userData.doorPivot].filter(Boolean)), ms); mergeStatic(h.g, ms, matKey); }
    const d = h.g.userData.door.clone(); if (h.f === 2) { d.x = -d.x; d.z = -d.z; } h.door = { x: h.x + d.x, z: h.z + d.z };
    const sg = h.f === 2 ? -1 : 1, fz = h.g.userData.doorZ + .6; h.face = { x: h.x, z: h.z + sg * fz }; h.inw = -sg; h.pivot = h.g.userData.doorPivot;
  }
  HOUSES.forEach(h => { const hh = Object.assign({}, h); if (!hh.own) { hh.ex = randEx(r0); const d = NPCS.find(n => n.spr === h.npc || n.id === h.npc); hh.label = (d ? d.name.split(' ').pop() : '鄰居') + '的家'; } houseObjs.push(hh); placeHouse(hh); });
  const myHouse = houseObjs.find(h => h.own);
  function shopBuild(s) {
    const g = new Group(); g.position.set(s.x, 0, s.z); scene.add(g); g.userData.shopG = 1;
    const pal = { izakaya: ['#7a4a2a', '#2c3044', '#e2452f', '居酒屋'], ramen: ['#c8352a', '#3a3a3a', '#f2b630', 'ラーメン'], sushi: ['#f4efe2', '#2f4a7a', '#2f6bb8', '寿司'], bar: ['#3a2f5a', '#1c1f2a', '#9a6ad6', 'BAR'] }[s.k];
    box(7, .3, 5.6, '#e8e2d4', 0, .15, 0, g);
    box(6.6, 3.4, 5, pal[0], 0, 2, -.2, g);
    box(7.4, .4, 6, pal[1], 0, 3.9, -.2, g); box(7.6, .3, 1.6, pal[1], 0, 3.1, 2.6, g).rotation.x = .35;
    const sg = new Mesh(new PlaneGeometry(4.2, .9), new MeshBasicMaterial({ map: signTex(s.k === 'izakaya' && D.name ? D.name : pal[3]) })); sg.position.set(0, 4.55, 2.85); g.add(sg); box(4.4, 1.0, .1, '#3a2a1a', 0, 4.55, 2.78, g);
    const win = new Mesh(new PlaneGeometry(2.2, 1.4), winMat('#cfe8f4')); win.position.set(-1.9, 1.7, 2.31); g.add(win); const win2 = win.clone(); win2.position.x = 1.9; g.add(win2);
    box(1.4, 2.3, .1, '#3a2a1a', 0, 1.45, 2.31, g); const nt = ctex(256, 100, (x, w, h) => { for (let i = 0; i < 3; i++) { x.fillStyle = pal[2]; x.fillRect(4 + i * 84, 0, 80, h - 4); } x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 40px ${FONT}`; [...(s.k === 'bar' ? '月影' : s.n.slice(0, 3))].slice(0, 3).forEach((c, i) => x.fillText(c, 44 + i * 84, 44)); });
    const nm = new Mesh(new PlaneGeometry(1.5, .65), new MeshBasicMaterial({ map: nt, transparent: true, side: DoubleSide })); nm.position.set(0, 2.25, 2.42); g.add(nm);
    for (const sx of [-1, 1]) { const l = sph(.3, emis(s.k === 'sushi' ? '#ffffff' : '#e2452f'), sx * 1.15, 2.3, 2.5, g, 1, 1.3, 1); glowS(sx * 1.15, 2.3, 2.6, 2.6, g); }
    if (s.k === 'ramen') { for (let i = 0; i < 3; i++) cyl(.25, .25, .7, '#c8352a', -1.2 + i * 1.2, .35, 3.5, g, 12); }
    if (s.k === 'sushi') { const f = new Mesh(new ConeGeometry(.4, 1.2, 4), lam('#2f6bb8')); f.position.set(3.1, 3.2, 2.6); f.rotation.z = -1.3; g.add(f); }
    g.traverse(m => { if (m.isMesh) m.userData.shop = s; });
    { const ms = []; collectStatic(g, new Set(), ms); mergeStatic(g, ms, matKey); }
    s.door = { x: s.x, z: s.z + 3.6 }; s.face = { x: s.x, z: s.z + 2.85 }; s.inw = -1;
    return g;
  }
  SHOPS.forEach(shopBuild);
  /* 東邊新區：睡蓮池、看海鳥居、石燈籠、花圃、長椅 */
  { const g = new Group(); g.position.set(49, 0, 8); scene.add(g);
    cyl(4.4, 4.6, .3, '#b8b0a2', 0, .15, 0, g, 24); cyl(3.9, 3.9, .06, '#3f9fd0', 0, .32, 0, g, 24);
    for (const [x, z, r] of [[-1.8, -1, .55], [1.4, .9, .65], [.2, -2.2, .4], [-.6, 1.9, .45], [2.3, -.9, .35]]) { cyl(r, r, .05, '#4f9a44', x, .37, z, g, 10); sph(r * .35, '#ff9ac0', x + r * .2, .47, z, g); }
    const tr = new Group(); tr.position.set(16.5, 0, -6); tr.rotation.y = Math.PI / 2; g.add(tr);   // 鳥居在島最東邊看海（放池邊會擋住釣魚視線）
    for (const x of [-1.5, 1.5]) cyl(.18, .2, 3.4, '#d8452f', x, 1.7, 0, tr, 10); box(4.4, .3, .45, '#d8452f', 0, 3.5, 0, tr); box(3.5, .2, .3, '#d8452f', 0, 2.8, 0, tr); box(4.8, .14, .55, '#2a2a30', 0, 3.72, 0, tr);
    for (const x of [-5.4, 5.4]) { box(.7, .2, .7, '#9a9590', x, .1, -3, g); cyl(.14, .18, .8, '#9a9590', x, .6, -3, g, 8); box(.6, .5, .6, emis('#ffe6a8'), x, 1.25, -3, g); box(.85, .18, .85, '#7a7570', x, 1.6, -3, g); glowS(x, 1.25, -3, 2.4, g); }
    g.userData.shopG = 1; const ms = []; collectStatic(g, new Set(), ms); mergeStatic(g, ms, matKey); }

  /* 小販部：木頭攤車＋條紋遮陽棚 */
  const stallG = new Group(); stallG.position.set(STALL.x, 0, STALL.z); scene.add(stallG); stallG.userData.shopG = 1;
  { const g = stallG; box(5.4, .12, 3.8, '#c8935a', 0, .06, -.2, g); box(4.6, 1.05, 1, '#a8703f', 0, .58, .3, g); box(4.9, .14, 1.25, '#e8c08a', 0, 1.17, .34, g);
    for (const sx of [-2.35, 2.35]) for (const sz of [-1.5, .85]) box(.18, 3, .18, '#6b3f1f', sx, 1.5, sz, g);
    for (let i = 0; i < 10; i++) { const a = box(.54, .14, 3.1, i % 2 ? '#fff8ea' : '#e8553f', -2.43 + i * .54, 3.08, -.28, g); a.rotation.x = .14; box(.54, .34, .06, i % 2 ? '#fff8ea' : '#e8553f', -2.43 + i * .54, 2.68, 1.27, g); }
    box(4.6, 2.2, .14, '#8a5a34', 0, 1.2, -1.55, g);
    for (let i = 0; i < 4; i++) { box(.9, .35, .55, '#8a5a34', -1.65 + i * 1.1, 1.42, .35, g); for (let j = 0; j < 4; j++) sph(.14, ['#f6cf4a', '#6fd1c0', '#f29ab8', '#ff8a3a'][i], -1.9 + i * 1.1 + j * .17, 1.66, .3 + (j % 2) * .12, g); }
    const sg = new Mesh(new PlaneGeometry(3.2, .72), new MeshBasicMaterial({ map: signTex('小販部'), transparent: true })); sg.position.set(0, 3.68, 1.28); g.add(sg);
    for (const sx of [-1.9, 1.9]) { sph(.24, emis('#e2452f'), sx, 2.3, 1.2, g, 1, 1.3, 1); glowS(sx, 2.3, 1.3, 2.2, g); }
    g.traverse(m => { if (m.isMesh) m.userData.stall = 1; });
    const ms = []; collectStatic(g, new Set(), ms); mergeStatic(g, ms, matKey); }
  /* 樹、路燈、長椅、海邊 */
  const solids = [];   // 擋路的方塊 [x1,z1,x2,z2]
  /* 可以坐／躺的位置（2026/12/02）：{x,z 屁股（躺下是腳）的位置, y 座面高, hd 面向, k 'sit'|'lie', ax,az 起身後站的地方} */
  const SEATS = [];
  function seatAt(g, lx, lz, y, k, ax, az) { const c = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y), w = (x, z) => [g.position.x + x * c + z * sn, g.position.z - x * sn + z * c]; const [x, z] = w(lx, lz), [qx, qz] = w(ax, az); SEATS.push({ x, z, y: y + g.position.y, hd: g.rotation.y, k, ax: qx, az: qz }); }
  const solidC = [];   // 擋路的圓 [x,z,r]（噴水池、花壇：圓的東西用圓形碰撞，才不會在斜角卡住）
  houseObjs.forEach(h => { solids.push([h.x - HW / 2 - .2, h.z - (h.f === 2 ? -.6 : .6) - HD / 2 - .2, h.x + HW / 2 + .2, h.z - (h.f === 2 ? -.6 : .6) + HD / 2 + .2]); });
  SHOPS.forEach(s => solids.push([s.x - 3.5, s.z - 3, s.x + 3.5, s.z + 2.4]));
  solids.push([STALL.x - 2.5, STALL.z - 1.7, STALL.x + 2.5, STALL.z + 1.1]);
  solidC.push([0, 0, 3.6]);
  solidC.push([49, 8, 4.6]); solids.push([65.3, .3, 65.7, .7], [65.3, 3.3, 65.7, 3.7]);
  bench(41.8, 8, Math.PI / 2); bench(55.8, 8, -Math.PI / 2); bench(52, -2.6, 0);
  [[43, 3.4, 0], [55, 12.8, 1], [43.5, 12.6, 2], [55, 3.4, 3], [41, -2.8, 4], [55.5, -6, 5]].forEach(([x, z, a]) => flowerBed(x, z, a));
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; solidC.push([Math.cos(a) * 6.1, Math.sin(a) * 6.1, .7]); }
  /* 樹冠：幾顆圓球合成一團，頂端亮、底部暗（頂點顏色），整棵樹輕輕搖 */
  const sway = []; const canopyM = new MeshLambertMaterial({ vertexColors: true });
  const CAN = {};
  function canopyG(pink, seed) { const key = pink + ':' + (seed % 4 + 4) % 4; if (CAN[key]) return CAN[key]; const r = mulberry(31 + (seed % 4 + 4) % 4 * 17 + pink);
    const top = pink ? [1, .78, .86] : [.56, .82, .36], bot = pink ? [.88, .5, .64] : [.22, .5, .2];
    const blobs = [[0, 1.25, 0, 1.45]]; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + r() * .6; blobs.push([Math.cos(a) * (.9 + r() * .3), .75 + r() * .6, Math.sin(a) * (.9 + r() * .3), .8 + r() * .35]); } blobs.push([(r() - .5) * .6, 2.0 + r() * .3, (r() - .5) * .6, .85]);
    const gs = blobs.map(([bx, by, bz, br]) => { const sg = new SphereGeometry(br, 14, 10); sg.translate(bx, by, bz); const p = sg.attributes.position, n = sg.attributes.normal, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = clamp((p.getY(i) + .2) / 3.0 * .7 + n.getY(i) * .3 + .15, 0, 1), j = (r() - .5) * .04; for (let c = 0; c < 3; c++) col[i * 3 + c] = Math.pow(clamp(bot[c] + (top[c] - bot[c]) * k + j, 0, 1), 2.2); }
      sg.setAttribute('color', new Float32BufferAttribute(col, 3)); return sg; });
    return CAN[key] = mergeGeometries(gs, false); }
  const STREET = [];   /* 御覽版：鎮上的行道樹換成真模型（位置不變），椰子樹交給 env 沿沙灘種 */
  function tree(x, z, s, kind) { if (kind === 'palm') return; STREET.push({ x, z, s, kind, i: STREET.length }); solidC.push([x, z, .5 * s]); }
  const r1 = mulberry(77);
  [[-30, -11.5], [-20, -12.5], [-9, -12.5], [9, -12.5], [20, -12.5], [30, -11.5], [-30, 11.5], [-20, 12.5], [20, 12.5], [30, 11.5]].forEach(([x, z], i) => tree(x, z, .8 + (i % 3) * .1, i % 4 === 0 ? 'pink' : 'round'));
  [[43, -12.5], [54, -12], [39.6, 13], [58, 13], [66, -4], [66, 8]].forEach(([x, z], i) => tree(x, z, .85 + (i % 3) * .1, i % 3 === 0 ? 'pink' : 'round'));
  [[8, 12.2], [-8, 12.2]].forEach(([x, z]) => tree(x, z, .8, 'pink'));
  function lampPost(x, z) { LAMPSP.push([x, 3.35, z]); const g = new Group(); g.position.set(x, 0, z); scene.add(g); cyl(.09, .12, 3.6, '#3a3a44', 0, 1.8, 0, g, 8); const hd = sph(.28, emis('#fff4d0'), 0, 3.7, 0, g); cyl(.09,.39,.23,'#22464a',0,4.04,0,g,8);cyl(.24,.14,.15,'#bc8747',0,3.43,0,g,8);cyl(.16,.23,.43,'#24434a',0,.23,0,g,8);cyl(.155,.155,.065,'#d3a151',0,.49,0,g,8);
    for(let k=0;k<4;k++)cyl(.024,.024,.49,'#284549',Math.cos(k*1.571)*.246,3.7,Math.sin(k*1.571)*.246,g,5); glowS(0, 3.7, 0, 3.6, g); const pool = new Mesh(new CircleGeometry(3, 20), new MeshBasicMaterial({ map: GLOW, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); pool.rotation.x = -Math.PI / 2; pool.position.y = .08; pool.renderOrder = 3; pool.frustumCulled = false; pool.userData.pool = 1; g.add(pool); lamps.push(pool); pool.userData.k = .35; solids.push([x - .2, z - .2, x + .2, z + .2]); }
  for (const [x, z] of [[-8, 7], [8, 7], [-8, -7], [8, -7], [-20, 2.6], [20, 2.6], [-20, -2.6], [20, -2.6], [-31, 2.6], [31, -2.6], [-12, -15.4], [12, -15.4], [-12, 18.6], [12, 18.6], [2.6, -12], [-2.6, 11], [44, 2.6], [55, -2.6], [48, -15.4], [48, 18.6]]) lampPost(x, z);
  function bench(x, z, ry) { const g = new Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); for(let i=0;i<3;i++){const c=['#8e4a2c','#ac6941','#995231'][i];box(2,.09,.17,c,0,.5,.18-i*.18,g);box(2,.142,.086,c,0,.69+i*.17,-.255-i*.025,g).rotation.x=-.12;}
    for(const side of [-.85,.85]){box(.08,.72,.09,'#264449',side,.76,-.304,g);box(.09,.074,.5,'#264449',side,.73,.014,g);box(.07,.23,.07,'#264449',side,.61,.216,g);} for (const sx of [-.85, .85]) { box(.1, .5, .5, '#3a3a44', sx, .25, 0, g); } const rot = Math.abs(Math.sin(ry)) > .7, hx = rot ? .4 : 1, hz = rot ? 1 : .4; solids.push([x - hx, z - hz, x + hx, z + hz]); seatAt(g, -.5, .02, .56, 'sit', -.5, .85); seatAt(g, .5, .02, .56, 'sit', .5, .85); return g; }
  for(const a of [.64,2.5,3.78,5.64])bench(8.6*Math.cos(a),8.6*Math.sin(a),-a-Math.PI/2);
  /* 告示板 */
  const notice = new Group(); notice.position.set(6.5, 0, -3.45); notice.rotation.y = -Math.PI / 4; scene.add(notice);
  { box(.12, 1.8, .12, '#6b3f1f', -.8, .9, 0, notice); box(.12, 1.8, .12, '#6b3f1f', .8, .9, 0, notice); const t = ctex(256, 160, (x, w, h) => { x.fillStyle = '#c8935a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6b3f1f'; x.lineWidth = 10; x.strokeRect(0, 0, w, h); x.fillStyle = '#fff8ea'; x.fillRect(20, 30, 100, 70); x.fillStyle = '#ffe0ea'; x.fillRect(135, 22, 100, 80); x.fillStyle = '#3a2a1a'; x.font = `900 26px ${FONT}`; x.textAlign = 'center'; x.fillText('島の掲示板', w / 2, h - 18); }); const b = new Mesh(new BoxGeometry(1.8, 1.1, .1), [lam('#6b3f1f'), lam('#6b3f1f'), lam('#6b3f1f'), lam('#6b3f1f'), new MeshBasicMaterial({ map: t }), lam('#6b3f1f')]); b.position.y = 1.4; b.castShadow = true; notice.add(b); solids.push([3.8, -5.4, 5.4, -3.8]); }
  // Cherry walk, hill lane and the east promenade.
  for(const [x,z] of [[-68,-3],[-56,-3],[-49,-3],[-42,-3],[-68,3],[-56,3],[-42,3],[-57,-13],[-42,12],[-70,-30],[-58,-30],[-43,-30],[-31,-31],[-15,-31],[14,-31],[31,-31],[41,-31],[56,-31],[67,-31],[78,-31],[66,-12],[80,-12],[80,5],[70,12],[76,12],[-26,6],[27,-9],[-25,-9]]) tree(x,z,1.02,x<0?'pink':'green');
  for(const [x,z] of [[-70,2.8],[-54,2.8],[-40,-2.8],[-60,-32],[-18,-32],[18,-32],[54,-32],[80,-3],[69,3]])lampPost(x,z);
  for(const [x,z] of [[-61,3],[-45,-3],[-15,-38],[42,-38],[71,3],[78,3],[27,-3],[-26,-3]]){
    bench(x,z,z===3?Math.PI:0);flowerBed(x+2.2,z,0);solidC.push([x+2.2,z,.66]);
  }
  /* 海邊：遮陽傘、躺椅、碼頭、小船 */
  function umbrella(x, z, c) { KEEP.push([x, z, 2.2]); const g = new Group(); g.position.set(x, H(x, z), z); scene.add(g); cyl(.05, .05, 2.4, '#f4efe2', 0, 1.2, 0, g, 6); const top = new Mesh(new ConeGeometry(1.5, .7, 12), lam(c, { flatShading: true })); top.position.y = 2.5; top.castShadow = true; g.add(top); const st = new Mesh(new ConeGeometry(1.52, .7, 12, 1, true, 0, Math.PI / 6), lam('#ffffff', { side: DoubleSide })); for (let i = 0; i < 6; i++) { const q = st.clone(); q.rotation.y = i * Math.PI / 3; q.position.y = 2.5; g.add(q); } }
  function lounger(x, z, c) { KEEP.push([x, z, 1.5]); const g = new Group(); g.position.set(x, H(x, z), z); scene.add(g); box(.7, .12, 1.8, c, 0, .35, 0, g); const bk = box(.7, .1, .8, c, 0, .6, -.85, g); bk.rotation.x = .6; for (const sx of [-.3, .3]) for (const sz of [-.7, .7]) box(.05, .3, .05, '#f4efe2', sx, .15, sz, g); seatAt(g, 0, .8, .42, 'lie', .85, .3); }
  umbrella(-18, 28, '#2f6bb8'); lounger(-16.2, 28.4, '#6fd1c0'); lounger(-19.6, 28.8, '#f29ab8'); umbrella(-4, 30, '#e8553f'); lounger(-2.2, 30.2, '#f6cf4a'); umbrella(22, 29, '#3f8f4f'); lounger(23.8, 29.3, '#f29ab8'); umbrella(-30, 27, '#f6cf4a');
  { const pier = new Group(); pier.position.set(10, 0, IZ + 6); scene.add(pier); box(3, .3, 16, '#b8824a', 0, .15, 6, pier); for (let i = 0; i < 6; i++) for (const sx of [-1.4, 1.4]) cyl(.15, .15, 1.6, '#8a5a34', sx, -.5, -1 + i * 3, pier, 8); for (let i = 0; i < 16; i++) box(3, .02, .05, '#8a5a34', 0, .31, -1.8 + i, pier, false);
    const boat = new Group(); boat.position.set(14, WL + .25, IZ + 17); scene.add(boat); box(1.8, .6, 4, '#f4efe2', 0, .3, 0, boat); box(1.9, .15, 4.1, '#e8553f', 0, .65, 0, boat); cyl(.06, .06, 3, '#8a5a34', 0, 2, 0, boat, 6); const sail = new Mesh(new PlaneGeometry(1.6, 2.2), lam('#ffffff', { side: DoubleSide })); sail.position.set(0, 2.2, .6); sail.rotation.y = Math.PI / 2; boat.add(sail); boatG = boat; }
  /* 鄰居家、店、小販部跨棟合併（御覽版：省下大量繪製次數）；點擊改用看不見的外框盒 */
  const PROXY = [];
  function pickProxy(g, ud) { g.updateMatrixWorld(true); const bb = new Box3().setFromObject(g), sz = bb.getSize(new Vector3()), c = bb.getCenter(new Vector3()); g.traverse(m => { delete m.userData.house; delete m.userData.shop; delete m.userData.stall; });
    if (!ud.house && !ud.shop && !ud.stall) return; const px = new Mesh(new BoxGeometry(sz.x, sz.y, sz.z), new MeshBasicMaterial()); px.visible = false; px.position.copy(c); px.userData = Object.assign({ keep: 1 }, ud); scene.add(px); PROXY.push(px); }
  /* 其他不會動的零件（路緣、路燈、樹幹、長椅、花壇、海邊、碼頭、噴水池石台）：依材質＋區塊合併 */
  { const skip = new Set([boatG, ...water, ...lamps, ...sway.map(q => q[0])]); houseObjs.forEach(h => { if (h.own) skip.add(h.g); else { if (h.pivot) skip.add(h.pivot); pickProxy(h.g, { house: h }); } }); scene.children.slice().forEach(c => { if (c.userData.shopG) { const u = {}; c.traverse(m => { if (m.userData.shop) u.shop = m.userData.shop; if (m.userData.stall) u.stall = 1; }); pickProxy(c, u); } });
    const ms = []; for (const c of scene.children.slice()) collectStatic(c, skip, ms); const wp = new Vector3();
    const plain = ms.filter(m => m.material.isMeshLambertMaterial && !m.material.map && !m.material.transparent && !m.material.vertexColors), rest = ms.filter(m => !plain.includes(m));
    colorMerge(scene, plain, m => { m.getWorldPosition(wp); return Math.floor(wp.x / 24) + ',' + Math.floor(wp.z / 24); });
    mergeStatic(scene, rest, m => { m.getWorldPosition(wp); return matKey(m) + '@' + Math.floor(wp.x / 24) + ',' + Math.floor(wp.z / 24); }); }
  /* 碼頭範圍可以走 */
  const PIER = [8.5, IZ + 4, 11.5, IZ + 19];

  const WIND = { value: 0 };
  // One animated particle batch. Keep the other districts clear.
  const pollen = new Float32BufferAttribute(new Float32Array(96*3),3);
  const pg = new BufferGeometry();pg.setAttribute('position',pollen);
  const petalTex=ctex(32,32,c=>{c.fillStyle='#fff';c.beginPath();c.ellipse(16,16,8,14,.67,0,Math.PI*2);c.fill()});
  const petals=new Points(pg,new PointsMaterial({size:.2,color:'#ffaccb',transparent:true,depthWrite:false,map:petalTex}));
  petals.frustumCulled=false;scene.add(petals);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ───────── 新環境（御覽版）：地形、海、天空、植物都在 env.js ───────── */
  const LOTS = [];   // 房子、店的前院、碼頭：不長草、不種東西
  houseObjs.forEach(h => { const sg = h.f === 2 ? -1 : 1, za = h.z - sg * 3.4, zb = h.z + sg * 5.2; LOTS.push([h.x - HW / 2 - 1.6, Math.min(za, zb), h.x + HW / 2 + 1.6, Math.max(za, zb)]); });
  SHOPS.forEach(s => LOTS.push([s.x - 3.9, s.z - 3.3, s.x + 3.9, s.z + 4.4]));
  LOTS.push([STALL.x - 3, STALL.z - 2.2, STALL.x + 3, STALL.z + 2.2], [PIER[0] - .6, PIER[1] - 3, PIER[2] + .6, PIER[3] + 1], [43.5, 1.5, 54.5, 14.5], [64, -1, 67, 5]);
  KEEP.push(...FBS, [6.5, -3.45, 1.4]);
  const onRoad = (x, z, m) => { for (const [x1, z1, x2, z2] of ROADS) { if (x > Math.min(x1, x2) - RW2 - .3 - m && x < Math.max(x1, x2) + RW2 + .3 + m && z > Math.min(z1, z2) - RW2 - .3 - m && z < Math.max(z1, z2) + RW2 + .3 + m) return true; } return false; };
  function townFree(x, z, m) { if (onRoad(x, z, m)) return false; if (Math.hypot(x, z) < PLAZA_R + .6 + m) return false; for (const b of LOTS) if (x > b[0] - m && x < b[2] + m && z > b[1] - m && z < b[3] + m) return false; for (const b of solids) if (x > b[0] - m && x < b[2] + m && z > b[1] - m && z < b[3] + m) return false; for (const c of solidC) if (Math.hypot(x - c[0], z - c[1]) < c[2] + m) return false; for (const c of KEEP) if (Math.hypot(x - c[0], z - c[1]) < c[2] + m) return false; return true; }
  const env = makeEnv({ renderer, scene, camera, mobile, townFree, keepOut: KEEP, streetTrees: STREET, lampSpots: LAMPSP });
  for (const c of env.colliders) solidC.push(c);

  /* ───────── 人 ───────── */
  /* 3D 角色：面向走路的方向（停下來保持原本方向；聊天時面向對方），身高跟原本立牌一樣 */
  function chibiStep(p, dt, t, look) {
    if (p.lx !== undefined) { const dx = p.x - p.lx, dz = p.z - p.lz; if (dx * dx + dz * dz > 1e-6) p.hd2 = Math.atan2(dx, dz); }
    p.lx = p.x; p.lz = p.z;
    if (look && look !== p) p.hd2 = Math.atan2(look.x - p.x, look.z - p.z);
    if (p.hd2 !== undefined) { let d = p.hd2 - p.hd; d = Math.atan2(Math.sin(d), Math.cos(d)); p.hd += d * Math.min(1, dt * 12); }
    if (p.pose) { p.hd = p.hd2 = p.poseHd; }
    p.m.rotation.order = 'YXZ'; p.m.rotation.y = p.hd; p.m.rotation.x = p.pose === 'lie' ? -Math.PI / 2 : 0; p.m.scale.setScalar(p.h * .9); p.ch.update(p.moving, p.ph * .5, t, { sit: p.pose === 'sit', lie: p.pose === 'lie' });
    const op = p.mat.opacity, tr = op < .999; if (p.mat.transparent !== tr) { p.mat.transparent = tr; p.mat.depthWrite = !tr; p.mat.needsUpdate = true; }
  }
  const people = []; const PS = 1.15, NPCK = 1.22;   /* 角色大小：手機、電腦同一比例 */
  const shadowT = ctex(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  function nameTex(name, kind) { return ctex(512, 112, (x, w, h) => { x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 52; x.font = `900 ${fs}px ${FONT}`; const s = String(name || '').slice(0, 16); while (x.measureText(s).width > w - 80 && fs > 22) { fs -= 2; x.font = `900 ${fs}px ${FONT}`; } const tw = Math.min(w - 12, x.measureText(s).width + 56); x.fillStyle = kind === 'me' ? '#ffffffee' : '#2a2a48e0'; x.strokeStyle = kind === 'me' ? '#3a2a1a' : '#c8c0ff'; x.lineWidth = 7; rrect(x, (w - tw) / 2, 14, tw, h - 28, (h - 28) / 2); x.fill(); x.stroke(); x.fillStyle = kind === 'me' ? '#3a2a1a' : '#fff3d6'; x.fillText(s, w / 2, h / 2 + 2); }); }
  const bubT = ctex(128, 112, (x) => { x.strokeStyle = '#2a1810'; x.lineWidth = 6; x.lineJoin = 'round'; x.fillStyle = '#ffffff'; rrect(x, 12, 8, 104, 66, 24); x.fill(); x.stroke(); x.beginPath(); x.moveTo(44, 72); x.lineTo(34, 100); x.lineTo(66, 74); x.closePath(); x.fill(); x.stroke(); x.fillRect(46, 68, 18, 8); x.fillStyle = '#2a1810'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(40 + i * 24, 42, 6, 0, 7); x.fill(); } });
  const S0dead = () => S.dead;
  /* 2D 立牌（沒有 3D 角色、或 3D 角色載入失敗時用） */
  function bill(p, src) { const geo = new PlaneGeometry(1, 1); geo.translate(0, .5, 0); const mat = new MeshBasicMaterial({ transparent: true, alphaTest: .04, color: 0xffffff }); legMat(mat, p); const m = new Mesh(geo, mat); p.grp.add(m); p.m = m; p.mat = mat; p.ch = null; p.ar = .8; p.w = p.h * .8;
    loadTex(src, t => { mat.map = t; legLoad(p, t.image, src); mat.needsUpdate = true; p.ar = t.image.width / t.image.height; p.w = p.h * p.ar; }); }
  /* 換成某一組捏好的角色（捏角色存檔後即時換） */
  function setAv(p, av, seed) {
    const A = makeAvatar(av, { seed }); const old = p.ch && p.ch.dispose ? p.ch : null;
    const put = () => { if (S0dead()) { A.dispose(); return; } if (old) { p.grp.remove(old.root); old.dispose(); } else if (p.m && p.m !== A.root) { p.grp.remove(p.m); } p.grp.add(A.root); p.m = A.root; p.mat = A.mat; p.ch = A; p.ar = .5; p.w = p.h * .5; };
    if (!p.m) { p.grp.add(A.root); p.m = A.root; p.mat = A.mat; p.ch = A; }
    A.ready.then(() => { if (p.ch !== A) put(); }).catch(() => { if (p.ch === A) { p.grp.remove(A.root); bill(p, p.src); } });
    return A;
  }
  function mkPerson(src, h, opt) {
    opt = opt || {}; const grp = new Group(); scene.add(grp);
    const ck = CHIBI_ON && specKey(src);
    if (opt.bubble) h *= NPCK;   /* 2026/12/01 作者：其他人物看起來太小 */
    var p = { grp, m: null, mat: null, h0: h, h: h * PS, ar: .8, w: h * PS * .8, x: 0, z: 0, y: 0, face: 1, ph: Math.random() * 7, moving: false, hd: Math.random() * 6.28, src };
    if (AV_ON && 'av' in opt) setAv(p, opt.av, opt.seed);   /* 捏的 3D 角色（avatar.js）；opt.av 沒存過就用種子隨機 */
    else if (ck) {   /* 3D Q 版角色（chibi.js）；p.m 是角色本體、p.mat 是它的材質（淡出用） */
      const ch = makeChibi(ck); grp.add(ch.root); Object.assign(p, { m: ch.root, mat: ch.mat, ch, ar: .62, w: h * PS * .62 });
    } else bill(p, src);
    const sh = new Mesh(new CircleGeometry(.5, 16), new MeshBasicMaterial({ map: shadowT, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; scene.add(sh); p.sh = sh;
    if (opt.name) { const nt = new Sprite(new SpriteMaterial({ map: nameTex(opt.name, opt.nk), transparent: true, depthTest: false })); nt.renderOrder = 30; nt.scale.set(2.2, .48, 1); scene.add(nt); p.tag = nt; }
    if (opt.bubble) { const bs = new Sprite(new SpriteMaterial({ map: bubT, transparent: true, depthWrite: false })); bs.scale.set(.85, .74, 1); scene.add(bs); p.bub = bs; }
    people.push(p); return p;
  }
  const me = mkPerson(o.me.src, 1.5, Object.assign({ name: o.me.name || '我', nk: 'me' }, AV_ON ? { av: own ? (D.av || null) : (o.me.av || null), seed: 'me:' + (o.me.name || '') } : {})); let S0yaw = .16;
  if (o.spawn === 'door' && myHouse) { me.x = myHouse.face.x; me.z = myHouse.face.z - myHouse.inw * .9; } else if (o.spawn === 'front' && myHouse) { me.x = myHouse.face.x + .8; me.z = myHouse.face.z - myHouse.inw * 1.9; S0yaw = myHouse.f === 2 ? Math.PI : 0; } else if (o.spawn === 'shop') { me.x = SHOPS[0].face.x; me.z = SHOPS[0].face.z + .9; } else { me.x = 0; me.z = 12.4; }

  /* ───────── 碰撞、找路 ───────── */
  function inIsland(x, z) { if (x >= PIER[0] && x <= PIER[2] && z >= PIER[1] && z <= PIER[3]) return true; if (x < BOUNDS.x0 + 1 || x > BOUNDS.x1 - 1 || z < BOUNDS.z0 + 1 || z > BOUNDS.z1 - 1) return false; return H(x, z) > WL + .12; }
  /* 圓形障礙物分桶（森林、岩石多了，每一步不用全部檢查一次） */
  const BK = 8, bucket = new Map(), bkey = (i, j) => i * 10007 + j;
  for (const c of solidC) { const r = c[2] + 1; for (let i = Math.floor((c[0] - r) / BK); i <= Math.floor((c[0] + r) / BK); i++) for (let j = Math.floor((c[1] - r) / BK); j <= Math.floor((c[1] + r) / BK); j++) { const k = bkey(i, j); if (!bucket.has(k)) bucket.set(k, []); bucket.get(k).push(c); } }
  function blocked(x, z, rad) { if (!inIsland(x, z)) return true; for (const b of solids) if (x > b[0] - rad && x < b[2] + rad && z > b[1] - rad && z < b[3] + rad) return true; const L = bucket.get(bkey(Math.floor(x / BK), Math.floor(z / BK))); if (L) for (const c of L) if (Math.hypot(x - c[0], z - c[1]) < c[2] + rad) return true; return false; }
  const CELL = 1, GX0 = BOUNDS.x0, GZ0 = BOUNDS.z0, GW = BOUNDS.x1 - BOUNDS.x0, GH = BOUNDS.z1 - BOUNDS.z0;
  let grid = null;
  function buildGrid() { grid = new Uint8Array(GW * GH); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = blocked(GX0 + i + .5, GZ0 + j + .5, .35) ? 1 : 0; }
  buildGrid();
  function findPath(sx, sz, tx, tz) {
    const ci = x => Math.floor(x - GX0), cj = z => Math.floor(z - GZ0); let si = ci(sx), sj = cj(sz), ti = ci(tx), tj = cj(tz);
    if (ti < 0 || tj < 0 || ti >= GW || tj >= GH) return null;
    if (grid[tj * GW + ti]) { let best = null, bd = 1e9; for (let dj = -3; dj <= 3; dj++) for (let di = -3; di <= 3; di++) { const i = ti + di, j = tj + dj; if (i < 0 || j < 0 || i >= GW || j >= GH || grid[j * GW + i]) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = [i, j]; } } if (!best) return null; [ti, tj] = best; }
    const prev = new Int32Array(GW * GH).fill(-1), start = sj * GW + si, goal = tj * GW + ti; prev[start] = start; const q = [start]; let h = 0;
    while (h < q.length) { const c = q[h++]; if (c === goal) break; const i = c % GW, j = (c / GW) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue; const n = nj * GW + ni; if (prev[n] >= 0 || grid[n]) continue; if (di && dj && (grid[j * GW + ni] || grid[nj * GW + i])) continue; prev[n] = c; q.push(n); } }
    if (prev[goal] < 0) return null; const out = []; let c = goal; while (c !== start) { out.push([GX0 + (c % GW) + .5, GZ0 + ((c / GW) | 0) + .5]); c = prev[c]; } out.reverse();
    /* 拉直：能直走就跳過中間點 */
    const sm = []; let cx = sx, cz = sz, k = 0; while (k < out.length) { let far = k; for (let m = out.length - 1; m > k; m--) { if (clearLine(cx, cz, out[m][0], out[m][1])) { far = m; break; } } sm.push(out[far]); cx = out[far][0]; cz = out[far][1]; k = far + 1; }
    return sm;
  }
  function clearLine(x1, z1, x2, z2) { const d = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(d / .4); for (let i = 1; i <= n; i++) { const t = i / n; if (blocked(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, .3)) return false; } return true; }

  /* ───────── NPC：沿著道路散步 ───────── */
  const NODES = []; const nodeKey = {};
  function node(x, z) { const k = x + ',' + z; if (nodeKey[k] !== undefined) return nodeKey[k]; nodeKey[k] = NODES.length; NODES.push({ x, z, n: [] }); return NODES.length - 1; }
  { const xs = [-74,-63,-48,-36,-26,-15,0,15,26,36,48,60,74,84], zs = [-35,-18,0,16]; for (const z of zs) for (let i = 0; i < xs.length - 1; i++) { const a = node(xs[i], z), b = node(xs[i + 1], z); NODES[a].n.push(b); NODES[b].n.push(a); }
    for (const x of [-74,-36,36,60,84]) for (let i = 0; i < zs.length - 1; i++) { const a = node(x, zs[i]), b = node(x, zs[i + 1]); NODES[a].n.push(b); NODES[b].n.push(a); }
    const top = node(0, -28), north=node(0,-35); NODES[top].n.push(north); NODES[north].n.push(top); const mid = node(0, -18); NODES[top].n.push(mid); NODES[mid].n.push(top); const pn = node(0, -9.5), ps = node(0, 9.5); for (const [a, b] of [[mid, pn], [ps, node(0, 16)], [pn, node(-9.5, 0)], [pn, node(9.5, 0)], [ps, node(-9.5, 0)], [ps, node(9.5, 0)], [node(-9.5, 0), node(-15, 0)], [node(9.5, 0), node(15, 0)]]) { NODES[a].n.push(b); NODES[b].n.push(a); }
    /* 把被廣場切掉的 (0,0) 拿掉 */ const c = nodeKey['0,0']; if (c !== undefined) NODES[c].n.forEach(i => { NODES[i].n = NODES[i].n.filter(v => v !== c); }); if (c !== undefined) NODES[c].n = []; }
  const npcs = [];
  const RESIDENTS = HOUSES.filter(h => !h.own).map(h => h.npc);
  const pool = NPCS.filter(d => o.walk && o.walk[d.spr] && d.spr !== 'robot' && !RESIDENTS.includes(d.spr)).sort(() => Math.random() - .5).slice(0, mobile ? 4 : 7);
  pool.forEach(d => { const p = mkPerson(o.walk[d.spr], d.h, { bubble: 1 })   /* 2026/12/01 作者：NPC（有男生、老人）先維持原本的 2D 立牌，不用捏的 3D 角色 */; p.d = d; p.sp = d.sp * .9; let ni; do { ni = Math.floor(Math.random() * NODES.length); } while (!NODES[ni].n.length); p.x = NODES[ni].x + rnd(-1, 1); p.z = NODES[ni].z + rnd(-1, 1); p.node = ni; p.state = 'idle'; p.t = rnd(0, 3); npcs.push(p); });
  /* 住戶：不在家的人真的站在他說的地方 */
  const today = () => String(cb.today ? cb.today() : Math.floor(Date.now() / 864e5));
  const nbState = id => neighborState(id, today(), new Date().getHours());
  const outP = {}; let nbSlot = '';
  function syncNeighbors() {
    const key = today() + ':' + (new Date().getHours() >> 1); if (key === nbSlot) return; nbSlot = key;
    RESIDENTS.forEach((id, i) => { const d = NPCS.find(n => n.spr === id); if (!d || !o.walk || !o.walk[id]) return; const st = nbState(id); let p = outP[id];
      if (!st.home) { if (!p) { p = outP[id] = mkPerson(o.walk[id], d.h, { bubble: 1 }); p.d = d; p.sp = 0; p.state = 'stay'; p.stay = 1; npcs.push(p); } p.x = st.spot[1] + (i % 3 - 1) * 1.1; p.z = st.spot[2] + (i % 2) * .8; p.gone = false; }
      else if (p) { p.gone = true; p.x = -999; p.z = -999; } });
  }
  syncNeighbors();
  function npcNext(p) { const nd = NODES[p.node]; if (!nd.n.length) return; const nx = nd.n[Math.floor(Math.random() * nd.n.length)]; p.node = nx; const t = NODES[nx]; p.tx = t.x + rnd(-1.2, 1.2); p.tz = t.z + rnd(-1.2, 1.2); p.state = 'walk'; }

  /* ───────── 介面 ───────── */
  const el = (tag, cls, html, par) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (par || root).appendChild(e); return e; };
  const ui = []; const U = e => { ui.push(e); return e; };
  const info = U(el('div', 'i3info'));
  const hud = U(el('div', 'i3hud'));
  const hint = U(el('div', 'h3hint'));
  const toastEl = U(el('div', 'h3toast'));
  const card = U(el('div', 'h3card'));
  const pan = U(el('div', 'i3pan'));
  const joyEl = U(el('div', 'i3joy', '<i></i>'));
  const TOUCH = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window;
  const joyRest = () => { if (S.dead) return; const r = cv.getBoundingClientRect(), rr = root.getBoundingClientRect(); joyEl.style.left = (r.left - rr.left + 110) + 'px'; joyEl.style.top = (r.bottom - rr.top - 110) + 'px'; joyEl.firstChild.style.transform = ''; joyEl.className = 'i3joy' + (TOUCH && S.mode === 'walk' ? ' rest' : ''); };
  const doorBtn = U(el('button', 'i3door')); doorBtn.type = 'button'; doorBtn.dataset.i3 = 'door';
  const seatBtn = U(el('button', 'i3door')); seatBtn.type = 'button'; seatBtn.dataset.i3 = 'seat';
  function toast(s) { toastEl.textContent = s; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('on'), 2400); }
  const S = { dead: false, mode: 'walk', yaw: S0yaw, yawT: S0yaw, pitch: .6, pitchT: .6, dist: 16, distT: 16, fp: FPPREF.v, fpK: 0, fpP: 0, tgt: null, keys: {}, t: 0, talk: null, last: performance.now(), hourOff: 0, cam: new Vector3(me.x, 1, me.z) };
  const PHASES = [[null, '現在'], [8, '早上'], [13, '中午'], [17.6, '傍晚'], [21, '夜晚']];
  let phaseI = 0;
  function hourNow() { if (PHASES[phaseI][0] !== null) return PHASES[phaseI][0]; const d = new Date(); return d.getHours() + d.getMinutes() / 60; }
  function hudBtns() {
    atlasBtn.style.display = timeTop.style.display = fpTop.style.display = S.mode === 'edit' ? 'none' : ''; fpTop.classList.toggle('on', !!S.fp);
    if (S.mode === 'edit') { hud.innerHTML = `<button class="h3b hot" type="button" data-i3="done"><i>✓</i>完成</button>`; return; }
    hud.innerHTML = (own ? `<button class="h3b hot" type="button" data-i3="edit" aria-label="外觀"><i><svg viewBox="0 0 28 28" stroke="#ffeabe" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 23l2-6L20 4l4 4-13 13Z"/><path d="M8 16l4 4M16 8l4 4"/></svg></i>外觀</button>` + (AV_ON ? `<button class="h3b" type="button" data-i3="avatar" aria-label="角色"><i><svg viewBox="0 0 28 28" stroke="#ffeabe" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><circle cx="14" cy="9" r="5"/><path d="M4 24Q5 15 14 15T24 24Z"/></svg></i>角色</button>` : '') : '') + `<button class="h3b" type="button" data-i3="home" aria-label="${own ? '回家' : '他家'}"><i><svg viewBox="0 0 28 28" stroke="#ffeabe" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 13L14 3l12 10M6 11v13h16V11M12 24v-8h5v8"/></svg></i>${own ? '回家' : '他家'}</button><button class="h3b" type="button" data-i3="shopin" aria-label="${own ? '我的店' : '他的店'}"><i><svg viewBox="0 0 28 28" stroke="#ffeabe" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M9 4h10v20H9z"/><rect x="5" y="6" width="18" height="16" rx="6" fill="#cf5035"/><path d="M6 12h16M6 16h16"/></svg></i>${own ? '我的店' : '他的店'}</button>${own ? '<button class="h3b" type="button" data-i3="bag" aria-label="背包"><i><svg viewBox="0 0 28 28" stroke="#ffeabe" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="7" width="18" height="18" rx="5"/><path d="M10 7q0-7 8 0M5 14h18M12 15v3h4v-3"/></svg></i>背包</button>' : ''}${cb.stats ? `<button class="h3b" type="button" data-i3="stats" aria-label="店況"><i>📋</i>店況</button>` : ''}`;
  }
  function updInfo() { const h = hourNow(), hh = Math.floor(h), mm = Math.floor((h - hh) * 60); info.innerHTML = `<b>🏝️ ${esc(own ? (D.name ? D.name.replace(/的(小店|家)$/, '') + '的島' : '我的島') : ((o.owner && o.owner.name) || '好友') + '的島')}</b>${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}・${h < 5 || h >= 19.5 ? '夜晚 🌙' : h < 7 ? '清晨 🌅' : h < 16.5 ? '白天 ☀️' : '傍晚 🌇'}`; }
  /* 頂部列：🕐 時間、👁 視角，放在「回首頁」左邊（無外框，只有圖示） */
  const topBar = root.querySelector('.twtop'), backBtn = topBar && topBar.querySelector('.twlist');
  const mkTop = (act, icon, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'i3tb'; b.dataset.i3 = act; b.setAttribute('aria-label', label); b.textContent = icon; if (topBar) topBar.insertBefore(b, backBtn || null); ui.push(b); return b; };
  const timeTop = mkTop('time', '🕐', '時間'), fpTop = mkTop('fp', '👁', '第一人稱／第三人稱'), qTop = mkTop('qual', '⚙️', '畫質');
  const atlasBtn=mkTop('atlas','地圖','島嶼地圖');
  const stops=[
    ['泉心廣場',0,12,'從噴泉出發，往北找商店街。','泉'],
    ['櫻川小徑',-63,0,'櫻花樹下有長椅，北側是千代的家。','櫻'],
    ['山腳町',-24,-35,'沿街找美咲，或沿北方小路上山。','山'],
    ['東岸花園',74,0,'在花圃歇腳，拜訪日向。','花'],
    ['港灣棧橋',10,43,'沿著木棧橋走到海面上。','帆'],
    ['西灘營地',-60,35,'夜裡沿海岸找營火和帳篷。','火'],
    ['雲上丘',-17,-124,'登上山丘，轉動鏡頭看海。','雲'],
    ['北境林道',46,-168,'走入杉林，往西繞回山丘。','森']
  ];
  const bookKey='island-postmarks-1';
  let marks=0;try{marks=Number(localStorage.getItem(bookKey))&255}catch{}
  const book=U(el('div','townBook'));book.hidden=true;
  const size=()=>stops.filter((_,i)=>marks&(1<<i)).length;
  let goal=-1;
  function survey(){
    if(!own||S.dead||S.mode!=='walk'||S.avEd||!book.hidden)return;
    stops.forEach(([n,x,z],i)=>{
      if(Math.hypot(me.x-x,me.z-z)>4)return;
      if(goal===i)goal=-1;
      if(marks&(1<<i))return;
      marks|=1<<i;
      try{localStorage.setItem(bookKey,String(marks))}catch{}
      toast(size()===8?'八景集滿 · 島嶼漫遊家':n+' · 收到紀念章 '+size()+'/8');
    });
  }
  const paper=()=>`<svg class="chart" viewBox="-135 -242 270 310" aria-label="島嶼沿岸與實際路線">
    <defs><pattern id="seaLine" patternUnits="userSpaceOnUse" width="23" height="13"><path d="M0 6q6 -5 11 0t12 0" fill="none" stroke="#ffffff35"/></pattern></defs>
    <rect x="-135" y="-242" width="270" height="310" fill="url(#seaLine)"/>
    <path d="M-98 36Q-110 12 -103 -46T-113 -161Q-122 -226 -69 -215L-17 -223Q18 -211 50 -214Q111 -227 108 -178L113 -105L104 -64Q114 -21 105 15Q103 43 78 42L-24 44Z" fill="#97bd76" stroke="#ffe5a3" stroke-width="6"/>
    <path d="M-94 -177Q-72 -199 -43 -160T6 -144Q44 -174 71 -197T87 -100Q68 -43 26 -72L-27 -67Q-97 -58 -94 -177" fill="#639773"/>
    <path d="M-63 -114l27 -39 12 16 10 -31 32 54Z" fill="#d3d697" stroke="#e7edb0" stroke-width="2"/>
    <path d="M-74 -35V16H84V-35Z" fill="#d6d589"/>
    ${PATHS.map(p=>'<polyline points="'+p.map(v=>v.join(',')).join(' ')+'" fill="none" stroke="#fce5ab" stroke-width="2.2" stroke-dasharray="4 2"/>').join('')}
    ${ROADS.map(([x,z,u,v])=>'<path stroke="#fff2cf" stroke-width="3" d="M'+x+' '+z+'L'+u+' '+v+'"/>').join('')}
    ${[...HOUSES,...SHOPS].map(h=>'<path fill="'+(h.own?'#ac3232':'#98573e')+'" d="M'+h.x+' '+(h.z-4)+'l4 4v4h-8v-4Z"/>').join('')}
    <circle r="5" fill="#77c9d5" stroke="white"/><path d="M10 38v17" stroke="#805338" stroke-width="4"/>
    ${stops.map(([n,x,z],i)=>`<g transform="translate(${x} ${z})" data-dest="${i}" style="cursor:pointer"><circle r="13" fill="transparent"/><circle r="8.3" stroke="white" stroke-width="1.4" fill="${marks&1<<i?'#bd4933':'#224656'}"/><text y="3.8" text-anchor="middle" font-size="11" font-weight="900" fill="white">${i+1}</text></g>`).join('')}
    <circle cx="${me.x}" cy="${me.z}" r="4.5" fill="#ffbd31" stroke="#702b15" stroke-width="1.8" pointer-events="none"/>
    <text x="-120" y="-219" font-weight="bold" fill="#fff">↑ N</text></svg>`;
  function openAtlas(){
    if(S.ent||S.avEd||S.mode!=='walk'||life?.busy)return;
    closeCard();S.tgt=null;S.keys={};book.hidden=false;
    book.innerHTML='<section>'+paper()+'<div class="guide"><header>島嶼漫遊 <small>'+(own?size()+'/8 枚':'訪客')+'</small><button data-x aria-label="關閉地圖">×</button></header><div class="destinations">'+stops.map(([n,x,z,t,c],i)=>'<button data-dest="'+i+'"><b>'+((marks&1<<i)&&own?c:i+1)+'</b>'+n+'</button>').join('')+'</div><div class="route"></div></div></section>';
    pick(goal<0?0:goal);
  }
  let selected=0;
  function pick(i){
    selected=i;
    book.querySelectorAll('button[data-dest]').forEach((b,j)=>b.classList.toggle('chosen',i===j));
    const homes=houseObjs.filter(h=>!h.own && (h.z < -35 ? 2 : h.x < -36 ? 1 : h.x > 60 ? 3 : 0)===i);
    book.querySelector('.route').innerHTML='<div>'+stops[i][3]+(homes.length?' · '+homes.map(h=>'<button class="nbTrip" data-house="'+houseObjs.indexOf(h)+'">'+esc(h.label)+'</button>').join(' '):'')+'</div><button data-walk>帶路</button><button data-jump>快速前往</button>';
  }
  book.onclick=e=>{
    const b=e.target.closest('[data-dest],button');
    if(!b){if(e.target===book)book.hidden=true;return}
    if(b.hasAttribute('data-dest')){pick(+b.dataset.dest);return}
    book.hidden=true;if(b.hasAttribute('data-x'))return;
    const [n,x,z]=stops[selected];
    if(S.seat)standUp();
    if(b.hasAttribute('data-house')){const d=DOORS[+b.dataset.house];goal=-1;goTo(d.face.x,d.face.z-d.inw*.9,()=>toast(d.name));return}
    if(b.hasAttribute('data-walk')){goal=selected;goTo(x,z,()=>{if(marks&1<<selected)toast('抵達 '+n)});return}
    let dest;
    for(let r=0;r<=6&&!dest;r++)for(let a=0;a<12;a++){
      const dx=x+r*Math.cos(a*Math.PI/6),dz=z+r*Math.sin(a*Math.PI/6);
      if(!blocked(dx,dz,.48)){dest=[dx,dz];break}
    }
    if(!dest){toast('找不到安全落腳處');return}
    goal=-1;S.tgt=null;S.keys={};nearDoor=null;ctl.teleport(...dest);
    me.lx=me.x;me.lz=me.z;S.yaw=S.yawT=0;S.dist=S.distT=16;
    toast(n);survey();
  };

  hudBtns(); updInfo(); setTimeout(joyRest, 50); window.addEventListener('resize', joyRest);

  /* 生活玩法（只有自己的島）：釣魚、貝殼、背包、小販部 */
  const life = own ? lifeUI({ root, D, cb, toast }) : null;
  const shellG = new Map(); const shellGeo = new SphereGeometry(.42, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  const SHC = { sakura: '#ff9ac0', hotate: '#ff8a5a', makigai: '#a8703f', hoshisuna: '#ffd23a', hitode: '#e8553f', shinju: '#ffffff', bottle: '#4ab08a' };
  function syncShells() { if (!life) return; const list = life.shellList(), keep = new Set(list.map(q => q.i));
    for (const [i, m] of shellG) if (!keep.has(i)) { scene.remove(m); shellG.delete(i); }
    for (const q of list) if (!shellG.has(q.i)) { let m; if (q.k === 'bottle') { m = new Mesh(new CylinderGeometry(.14, .14, .55, 10), lam(SHC.bottle)); m.rotation.z = 1.35; m.position.set(q.x, H(q.x, q.z) + .2, q.z); } else { m = new Mesh(shellGeo, bas(SHC[q.k])); m.scale.set(1, .55, .8); m.rotation.y = q.x; m.position.set(q.x, H(q.x, q.z) + .06, q.z); for (let r = -2; r <= 2; r++) { const rib = new Mesh(new BoxGeometry(.035, .035, .6), bas('#fff6ea')); rib.position.set(r * .13, .4 - Math.abs(r) * .05, 0); m.add(rib); } } m.userData.beach = q.i; const sp = new Sprite(new SpriteMaterial({ map: GLOW, color: '#fff6c0', blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: .8 })); sp.scale.set(1.5, 1.5, 1); sp.position.y = .45; m.add(sp); scene.add(m); shellG.set(q.i, m); } }
  syncShells();
  const bobber = new Group(); bobber.visible = false; scene.add(bobber); sph(.16, bas('#e8342a'), 0, 0, 0, bobber); sph(.1, bas('#ffffff'), 0, .14, 0, bobber);
  const FISH_Z = IZ + 15;   // 走到碼頭這麼外面就能甩竿
  let actNow = null;
  const POND = { x: 49, z: 8, r: 4.6 };   // 睡蓮池（東邊新區）：站在池邊就能甩竿
  function actFind() { if (!life || life.busy || S.mode !== 'walk' || S.ent || S.seat) return null;
    if (me.x >= PIER[0] && me.x <= PIER[2] && me.z > FISH_Z) return { a: 'fish', label: '🎣 甩竿釣魚' };
    if (Math.hypot(me.x - POND.x, me.z - POND.z) < POND.r + 1.6) return { a: 'pond', label: '🎣 在池邊釣魚' };
    for (const q of life.shellList()) if (Math.hypot(me.x - q.x, me.z - q.z) < 1.7) return { a: 'shell', i: q.i, label: q.k === 'bottle' ? '🍾 撿漂流瓶' : '🐚 撿起來' };
    return null; }
  function doAct() { const a = actNow; if (!a || !life) return; S.tgt = null; closeCard();
    if (a.a === 'fish') { bobber.position.set(me.x + 2.6, -.2, me.z + 3); bobber.userData.up = WL + .45; S.yawT = Math.PI + .45; S.pitchT = .45; life.startFish(); }
    else if (a.a === 'pond') { const dx = me.x - POND.x, dz = me.z - POND.z, n = Math.hypot(dx, dz) || 1; bobber.position.set(POND.x + dx / n * 2.6, .43, POND.z + dz / n * 2.6); bobber.userData.up = .68;   // 池面比海面高
      let y = Math.atan2(dx, dz) + .45; while (y - S.yaw > Math.PI) y -= Math.PI * 2; while (S.yaw - y > Math.PI) y += Math.PI * 2; S.yawT = y; S.pitchT = .95; life.startFish(true); }
    else if (life.pick(a.i)) syncShells(); }
  if (life) life.act.addEventListener('click', doAct);

  /* 鄰居 */
  let nb = null;
  const NB_HELLO = ['哎呀，你來啦！', '正好在想你呢～', '來得好，剛泡好茶！', '歡迎歡迎～'];
  function ringBell(d) { const h = d.h, st = nbState(h.npc), def = NPCS.find(n => n.spr === h.npc), name = def ? def.name : h.label;
    if (!st.home) { infoCard(h.label, '叮咚～', `沒人應門……門上貼著紙條：「我去<b>${st.spot[0]}</b>了」`); return; }
    nb = { h, def, name, invite: st.invite }; if (h.pivot) { h.pivot.rotation.y = 1.1; S.nbDoor = h.pivot; }
    nbCard(`「${NB_HELLO[Math.floor(Math.random() * NB_HELLO.length)]}」${st.invite ? '<br>「要不要進來坐坐？」' : ''}`); }
  function nbCard(text) { infoCard(nb.name, nb.def ? nb.def.role || '' : '', text, `<button class="h3n" type="button" data-i3="nchat">💬 聊一聊</button>${nb.invite && cb.visit ? '<button class="h3n" type="button" data-i3="nin">🚪 進屋坐坐</button>' : ''}`); }

  /* 外觀編輯 */
  let edTab = 'wall';
  function drawPan() {
    const tabs = Object.keys(EXO).map(k => `<button class="h3tab ${edTab === k ? 'on' : ''}" type="button" data-i3="tab" data-k="${k}">${EXO_NAMES[k]}</button>`).join('');
    const opts = EXO[edTab].map(([v, n]) => { const isC = typeof v === 'string' && v[0] === '#'; return `<button class="i3opt ${String(D.ex[edTab]) === String(v) ? 'on' : ''}" type="button" data-i3="opt" data-v="${v}">${isC ? `<i style="background:${v}"></i>` : ''}${esc(n)}</button>`; }).join('');
    pan.innerHTML = `<div class="h3tabs">${tabs}</div><div class="i3row">${opts}</div>`;
  }
  function setMode(m) { S.mode = m; setTimeout(joyRest, 0); closeCard(); S.tgt = null; pan.classList.toggle('on', m === 'edit'); hudBtns(); info.style.display = m === 'edit' ? 'none' : ''; if (m === 'edit') { drawPan(); S.distT = 13.7; S.pitchT = .39; S.yawT = myHouse.f === 2 ? Math.PI : 0; } else { S.distT = 16; S.pitchT = .6; save(); } }
  /* 捏角色：開一個全畫面的編輯器（自己的 WebGL），開著的時候島先不畫 */
  function openAv(first) {
    if (S.avEd || !own || !AV_ON) return; closeCard && closeCard();
    S.avEd = avatarEditor({ root, av: D.av, seed: 'me:' + (o.me.name || ''), first, test: !!o.test,
      onSave: av => { S.avEd = null; D.av = av; try { cb.save && cb.save(D, true); } catch (_) { } setAv(me, av); toast && toast(first ? '角色捏好了！之後可以按 👤 角色 再改' : '角色已儲存'); },
      onClose: () => { S.avEd = null; } });
  }
  if (own && AV_ON && !D.av) setTimeout(() => { if (!S.dead) openAv(true); }, 700);   /* 第一次來島上：先捏角色 */
  let saveT = 0; function save() { if (!own) return; clearTimeout(saveT); saveT = setTimeout(() => { try { cb.save && cb.save(D); } catch (_) { } }, 500); }

  /* 對話卡 */
  function openCard(p) {
    closeCard(); S.talk = p; p.state = 'talk';
    if (!p.deck || !p.deck.length) p.deck = p.d.lines.map(l => ({ kind: l[0], text: l[1] })).sort(() => Math.random() - .5);
    const it = p.deck.pop(), K = KIND[it.kind] || KIND.chat;
    card.innerHTML = `<div class="h3h"><div class="h3av" style="background-image:url('${o.walk[p.d.spr]}')"></div><div class="h3nm"><b>${esc(p.d.name)}</b><small>${esc(p.d.role || '')}</small></div><span class="h3k" style="background:${K.c}">${K.tag}</span><button class="h3x" type="button" data-i3="close">×</button></div><p class="h3t${it.kind === 'mind' ? ' mind' : ''}">${it.kind === 'mind' ? '（' + esc(it.text) + '）' : '「' + esc(it.text) + '」'}</p><div class="h3bt"><button class="h3n" type="button" data-i3="more">再聽一句 ›</button></div>`;
    card.classList.toggle('r', proj(new Vector3(p.x, 1, p.z)).x < rect().left + rect().width / 2); card.classList.add('on');
  }
  function infoCard(title, sub, body, btn) { const keepDoor = S.nbDoor; S.nbDoor = null; closeCard(); S.nbDoor = keepDoor; card.innerHTML = `<div class="h3h"><div class="h3nm"><b>${esc(title)}</b><small>${esc(sub || '')}</small></div><button class="h3x" type="button" data-i3="close">×</button></div><p class="h3t">${body}</p>${btn ? `<div class="h3bt">${btn}</div>` : ''}`; card.classList.remove('r'); card.classList.add('on'); }
  function closeCard() { if (S && S.nbDoor) { S.closing = S.nbDoor; S.nbDoor = null; } card.classList.remove('on'); const p = S.talk; S.talk = null; if (p && p.state === 'talk') { p.state = p.stay ? 'stay' : 'idle'; p.t = rnd(1, 2); } }

  const onClick = e => {
    const b = e.target.closest('[data-i3]'); if (!b || !root.contains(b)) return; const a = b.dataset.i3;
    if (a === 'atlas') {openAtlas();return;} if (a === 'close') closeCard();
    else if (a === 'more' && S.talk) openCard(S.talk);
    else if (a === 'edit') { if (S.mode === 'walk') setMode('edit'); }
    else if (a === 'avatar') { if (S.mode === 'walk') openAv(false); }
    else if (a === 'done') setMode('walk');
    else if (a === 'tab') { edTab = b.dataset.k; drawPan(); }
    else if (a === 'opt') { const v = b.dataset.v; D.ex[edTab] = /^\d$/.test(v) ? +v : v; placeHouse(myHouse); shFlag = true; drawPan(); save(); }
    else if (a === 'home') { closeCard(); goDoor(DOORS.find(d => d.kind === 'home')); }
    else if (a === 'enter') { closeCard(); doorAct(DOORS.find(d => d.kind === 'home')); }
    else if (a === 'shopin') { closeCard(); goDoor(DOORS.find(d => d.kind === 'shop')); }
    else if (a === 'door') { doorAct(nearDoor); }
    else if (a === 'seat') { if (S.seat) standUp(); else if (nearSeat) sitOn(nearSeat); }
    else if (a === 'bag') { closeCard(); S.tgt = null; life && life.open('bag'); }
    else if (a === 'nchat' && nb) { const ls = nb.def ? nb.def.lines.filter(l => l[0] !== 'mind') : []; nbCard(`「${ls.length ? ls[Math.floor(Math.random() * ls.length)][1] : '今天天氣真好～'}」`); }
    else if (a === 'nin' && nb) { const h = nb.h; closeCard(); if (!S.entering) { S.entering = true; cb.visit(h.npc); } }
    else if (a === 'stats') { try { cb.stats && cb.stats(); } catch (_) { } }
    else if (a === 'qual') { toast('畫質：' + env.cycleQuality()); }
    else if (a === 'fp') { S.fp = !S.fp; FPPREF.v = S.fp; hudBtns(); }
    else if (a === 'time') { phaseI = (phaseI + 1) % PHASES.length; hudBtns(); updInfo(); toast(phaseI ? `預覽：${PHASES[phaseI][1]}（再按回到現在時間）` : '回到現在時間'); }
  };
  root.addEventListener('click', onClick);
  function enterHouse(kind) { if (S.entering) return; S.entering = true; try { cb.enter && cb.enter(kind || 'home'); } catch (_) { S.entering = false; } }
  /* 門：走到門前會浮出「開門」；點它、或直接往門裡走就會開門進去 */
  const DOORS = houseObjs.map(h => ({ h, face: h.face, inw: h.inw, pivot: h.pivot, kind: h.own ? 'home' : 'npc', label: h.own ? (own ? '🚪 開門' : '🚪 拜訪') : '🔔 按門鈴', name: h.own ? '' : h.label }))
    .concat(SHOPS.map(s => ({ s, face: s.face, inw: s.inw, kind: s.k === 'izakaya' ? 'shop' : 'closed', label: s.k === 'izakaya' ? (own ? '🏮 進店' : '🏮 進去逛') : '查看街區導覽', name: s.n })))
    .concat([{ stall: 1, face: { x: STALL.x, z: STALL.z + 1.7 }, inw: -1, kind: 'stall', label: '🛒 逛小販部', name: '小販部' }]);
  let nearDoor = null;
  function doorAct(d) {
    if (!d || S.ent) return;
    if (d.kind === 'npc') { ringBell(d); return; }
    if (d.kind === 'stall') { closeCard(); S.tgt = null; if (life) life.open('stall'); else toast('小販部只做自己島上的生意喔～'); return; }
    if(d.kind==='closed'){openAtlas();return;}
    closeCard(); S.tgt = null; S.ent = { d, t: 0, x0: me.x, z0: me.z };
  }
  function goDoor(d) { goTo(d.face.x, d.face.z - d.inw * .7, () => doorAct(d)); }
  if (String(o.spawn).startsWith('npc:')) { const h = houseObjs.find(q => q.npc === o.spawn.slice(4)); if (h) { me.x = h.face.x; me.z = h.face.z - h.inw * 1.3; S.cam.set(me.x, 1, me.z); } }
  if (o.spawn === 'door' && myHouse && myHouse.pivot) { myHouse.pivot.rotation.y = 1.6; S.closing = myHouse.pivot; }
  let nearSeat = null;
  function sitOn(st) { if (!st || S.ent || S.mode !== 'walk') return; if (SEATS.some(q => q !== st && q.who && q.who === me)) return; closeCard(); S.tgt = null; S.seat = st; me.x = st.x; me.z = st.z; me.moving = false; me.poseHd = st.hd; if (S.fp) { const tg = st.hd + Math.PI; S.yawT = S.yaw + Math.atan2(Math.sin(tg - S.yaw), Math.cos(tg - S.yaw)); S.fpP = st.k === 'lie' ? .9 : 0; } }
  function standUp() { const st = S.seat; if (!st) return; S.seat = null; me.x = st.ax; me.z = st.az; me.lx = me.x; me.lz = me.z; me.poseHd = undefined; if (S.fpP > .5) S.fpP = 0; }
  function goSeat(st) { const pth = findPath(me.x, me.z, st.ax, st.az); if (!pth) { sitOn(st); return; } S.tgt = { path: pth, fn: () => sitOn(st) }; }
  function goTo(x, z, fn) { const pth = findPath(me.x, me.z, x, z); if (!pth) { toast('走不過去'); return; } S.tgt = { path: pth, fn }; }

  /* 輸入：拖曳轉鏡頭、點擊走路／互動 */
  const rect = () => cv.getBoundingClientRect();
  const ray = new Raycaster(), ndc = new Vector2(), gplane = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
  const toNdc = (cx, cy) => { const r = rect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height * 2 - 1)); return ndc; };
  const proj = v => { const q = v.clone().project(camera), r = rect(); return { x: (q.x + 1) / 2 * r.width + r.left, y: (1 - q.y) / 2 * r.height + r.top }; };
  const ptrs = new Map(); let pd = null, pinch = null;
  cv.addEventListener('contextmenu', e => e.preventDefault());
  let jd = null;
  cv.addEventListener('pointerdown', e => { S.pt = e.pointerType; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    if (e.pointerType === 'touch' && !jd && S.mode === 'walk' && !S.ent) { const r = rect(); if (e.clientX - r.left < r.width * .45) { const rr = root.getBoundingClientRect(); jd = { id: e.pointerId, x: e.clientX, y: e.clientY }; S.tgt = null; joyEl.className = 'i3joy on'; joyEl.style.left = (e.clientX - rr.left) + 'px'; joyEl.style.top = (e.clientY - rr.top) + 'px'; joyEl.firstChild.style.transform = ''; return; } }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: S.distT, ang: Math.atan2(b.y - a.y, b.x - a.x), yaw: S.yawT }; pd = null; return; }
    pd = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, yaw0: S.yawT, pit0: S.pitchT, fp0: S.fpP }; });
  cv.addEventListener('pointermove', e => { if (jd && e.pointerId === jd.id) { const dx = e.clientX - jd.x, dy = e.clientY - jd.y, d = Math.hypot(dx, dy), R0 = 50, m = Math.min(1, d / R0) / Math.max(d, 1e-6); S.joy = { x: dx * m, y: dy * m }; joyEl.firstChild.style.transform = `translate(${S.joy.x * R0}px,${S.joy.y * R0}px)`; return; }
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size >= 2) { const [a, b] = [...ptrs.values()]; S.distT = clamp(pinch.dist * pinch.d / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), 7, 40); S.yawT = pinch.yaw - (Math.atan2(b.y - a.y, b.x - a.x) - pinch.ang); return; }
    if (!pd || pd.id !== e.pointerId) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y; if (!pd.moved && Math.hypot(dx, dy) > 8) pd.moved = 1; if (!pd.moved) return;
    S.yawT = pd.yaw0 - dx * .007; if (S.fp) S.fpP = clamp(pd.fp0 - dy * .005, -1.2, 1.2); else S.pitchT = clamp(pd.pit0 + dy * .005, .04, 1.3); });  /* 2026/11/26 下限 .22→.04：第三人稱可以把鏡頭壓低、抬頭看天空和遠方 */
  const up = e => { if (jd && e.pointerId === jd.id) { jd = null; S.joy = null; joyRest(); return; } ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!pd || pd.id !== e.pointerId) return; if (!pd.moved) tap(e.clientX, e.clientY); pd = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); if (!S.fp) S.distT = clamp(S.distT + Math.sign(e.deltaY) * 1.6, 7, 40); }, { passive: false });
  const kd = e => { if(!book.hidden){if(e.key==='Escape')book.hidden=true;return;} if (!document.contains(cv) || /input|textarea/i.test((e.target && e.target.tagName) || '')) return; const c = e.key.toLowerCase(); if (/^(arrowleft|arrowright|arrowup|arrowdown|w|a|s|d|q|e)$/.test(c)) { S.keys[c] = 1; if (!/^[qe]$/.test(c)) S.tgt = null; e.preventDefault(); } };
  const ku = e => { delete S.keys[e.key.toLowerCase()]; };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  function groundHit(r, out) { const o2 = r.origin, d = r.direction; let t = 0; for (let i = 0; i < 500 && t < 700; i++) { const st = Math.max(.25, t * .02); t += st; const x = o2.x + d.x * t, y = o2.y + d.y * t, z = o2.z + d.z * t; if (y - Math.max(H(x, z), WL) <= 0) { let a = t - st, b = t; for (let k = 0; k < 10; k++) { const m = (a + b) / 2; if (o2.y + d.y * m - Math.max(H(o2.x + d.x * m, o2.z + d.z * m), WL) > 0) a = m; else b = m; } out.copy(o2).addScaledVector(d, b); return true; } } return false; }
  function personAt(cx, cy) { let best = null, bd = 1e9; for (const p of npcs) { const f = proj(new Vector3(p.x, 0, p.z)), t = proj(new Vector3(p.x, p.h + .2, p.z)), hh = f.y - t.y; if (hh < 6) continue; const w = Math.max(hh * .38, 26), dx = Math.abs(cx - f.x); if (dx < w && cy > t.y - 10 && cy < f.y + 10) { const d = dx; if (d < bd) { bd = d; best = p; } } } return best; }
  function tap(cx, cy) {
    if (S.mode === 'edit' || S.ent || (life && life.busy)) return;
    const p = personAt(cx, cy); if (p) { const d = Math.hypot(p.x - me.x, p.z - me.z); openCard(p); if (d > 3) goTo(p.x + (me.x - p.x) / d * 1.4, p.z + (me.z - p.z) / d * 1.4); return; }
    ray.setFromCamera(toNdc(cx, cy), camera); const hs = ray.intersectObjects([myHouse.g, ...PROXY], true).filter(h => h.object.isMesh && (h.object.userData.house || h.object.userData.shop || h.object.userData.stall));
    if (hs.length) { const u = hs[0].object.userData;
      if (u.stall) { closeCard(); const d = DOORS.find(x => x.stall); goTo(d.face.x, d.face.z + .5, () => doorAct(d)); return; }
      if (u.house || u.shop) { const d = DOORS.find(x => x.h === u.house && u.house || x.s === u.shop && u.shop); closeCard(); if (d) goTo(d.face.x, d.face.z - d.inw * .8); return; }
      if (u.house) { const h = u.house; if (h.own) { infoCard(own ? '我的家' : `${(o.owner && o.owner.name) || '好友'}的家`, D.name || '', own ? '要進屋嗎？裡面可以布置家具、收收銀台的錢。' : '店長在家裡打盹，進去逛逛吧！', `<button class="h3n" type="button" data-i3="enter">🚪 進屋</button>`); goTo(h.door.x, h.door.z); } else { goDoor(DOORS.find(q => q.h === h)); } return; }
      if (u.shop) { const s = u.shop; if (s.k === 'izakaya') { infoCard(D.name || '居酒屋', own ? '你的店' : `${(o.owner && o.owner.name) || '好友'}的店`, own ? '你的居酒屋：進去可以布置、收收銀台的錢、看客人。' : '進去逛逛吧！', `<button class="h3n" type="button" data-i3="shopin">🏮 進店</button>`); goTo(s.door.x, s.door.z); return; } openAtlas(); pick(s.k==='ramen'?2:s.k==='sushi'?4:5); return; } }
    if (groundHit(ray.ray, hit)) { let bs = null, bd = 1.1; for (const st of SEATS) { const d = Math.hypot(hit.x - st.x, hit.z - st.z); if (d < bd) { bd = d; bs = st; } } if (bs) { closeCard(); if (S.seat === bs) return; if (S.seat) standUp(); goSeat(bs); return; } }
    closeCard(); if (S.pt === 'touch') return; /* 手機用搖桿走，點地面不走 */
    if (groundHit(ray.ray, hit)) { const pth = findPath(me.x, me.z, hit.x, hit.z); if (pth) S.tgt = { path: pth }; }
  }

  /* ───────── 日夜（御覽版：天空、太陽月亮、霧、反光交給 env；這裡管路燈光暈、窗戶、燈籠） ───────── */
  let lastH = -1;
  function applyTime(h) {
    const n = env.setTime(h);
    lamps.forEach(l => { l.userData.o = n * (l.userData.k || .75); l.material.opacity = l.userData.o; l.visible = n > .02; });
    nightMats.forEach(m => m.color.copy(m.userData.day).lerp(m.userData.night, n).multiplyScalar(1 + n * 1.6));
    EMIS.forEach(m => m.color.copy(m.userData.base).multiplyScalar(1 + n * 2.4));
    S.night = n;
  }

  /* ───────── 控制介面 ───────── */
  const ctl = {
    ...(o.test ? { audit(){let triangles=0;myHouse.g.traverse(m=>{if(m.isMesh)triangles+=(m.geometry.index||m.geometry.attributes.position).count/3});return {triangles, doors:DOORS.map(d=>[d.name,!!findPath(0,12,d.face.x,d.face.z-d.inw*.7)]),stops:stops.map(([n,x,z])=>[n,!blocked(x,z,.44),!!findPath(0,12,x,z)])}} } : {}),
    get dead() { return S.dead; }, set dead(v) { if (v) dispose(); }, dispose, kind: 'island',
    life, nbState: id => nbState(id),
    goHomeDoor() { const d = DOORS.find(q => q.kind === 'home'); if (d) { me.x = d.face.x; me.z = d.face.z - d.inw * .8; S.cam.set(me.x, 1, me.z); } },
    seatIdx(k) { return SEATS.findIndex(q => q.k === k); },
    seatInfo(i) { const st = SEATS[i || 0]; return st ? { x: st.x, z: st.z, ax: st.ax, az: st.az, k: st.k } : null; },
    probe() { const P = v => { const f = proj(v); return { x: Math.round(f.x), y: Math.round(f.y) }; }; return { lf: life ? life.probe() : null, mode: S.mode, avEd: S.avEd ? S.avEd.probe() : null, avOk: people.filter(p => p.ch && p.ch.ok).length, meAv: !!(me.ch && me.ch.ok), myAv: D.av || null, fp: S.fp, fpK: +S.fpK.toFixed(2), me: { x: +me.x.toFixed(2), z: +me.z.toFixed(2) }, seat: S.seat ? { k: S.seat.k, y: +me.y.toFixed(2) } : null, nearSeat: !!nearSeat, seats: SEATS.length, seatBtn: seatBtn.classList.contains('on') ? seatBtn.textContent : '', calls: renderer.info.render.calls, glowNear: (() => { let mx = 0; for (const l of glows) { if (!l.userData.glow) continue; l.getWorldPosition(gwp); if (gwp.distanceTo(camera.position) < 3.5 && l.visible) mx = Math.max(mx, l.material.opacity); } return +mx.toFixed(3); })(), npcH: { me: +me.h.toFixed(2), npc: npcs.length ? +(npcs.reduce((a, p) => a + p.h, 0) / npcs.length).toFixed(2) : 0 }, tris: renderer.info.render.triangles, yaw: +S.yaw.toFixed(2), pitch: +S.pitch.toFixed(2), ex: Object.assign({}, D.ex), night: +(S.night || 0).toFixed(2), card: card.classList.contains('on') ? card.textContent : '', door: doorBtn.classList.contains('on') ? doorBtn.textContent : '', doorXY: doorBtn.classList.contains('on') ? (() => { const b = doorBtn.getBoundingClientRect(); return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) }; })() : null, ent: !!S.ent, myDoor: P(new Vector3(myHouse.door.x, 1.2, myHouse.door.z - 2.8 * (myHouse.f === 2 ? -1 : 1))), myHouse: P(new Vector3(myHouse.x, 2, myHouse.z)), npcs: npcs.map(p => Object.assign({ id: p.d.id, state: p.state }, P(new Vector3(p.x, p.h * .5, p.z)))), npcW: (() => { let mn = null; for (const p of people) { if (p === me || !p.grp.visible || p.ch) continue;   /* 3D 角色本來就有厚度，只量紙片人 */ const c = new Vector3(p.x, p.h * .5, p.z); if (c.distanceTo(camPos) > 30 || c.clone().project(camera).z > 1) continue; p.m.updateMatrixWorld(true); const a = proj(p.m.localToWorld(new Vector3(-.5, .5, 0))), b = proj(p.m.localToWorld(new Vector3(.5, .5, 0))); const ww = Math.hypot(a.x - b.x, a.y - b.y); mn = mn === null ? ww : Math.min(mn, ww); } return mn === null ? null : Math.round(mn); })() }; },
    px(x, y, z) { const f = proj(new Vector3(x, y, z)); return { x: Math.round(f.x), y: Math.round(f.y) }; },
    /* 檢查用（tools/check_game.py）：藏自己、換某個居民的圖、把居民定在某個走路姿勢 */
    hideMe(v) { S.hideMe = !!v; },
    reskin(i, spr) { const p = npcs.filter(q => !q.gone)[i]; if (!p || p.ch || !o.walk || !o.walk[spr]) return false; p.grp.remove(p.m); bill(p, o.walk[spr]); return true; },
    stagePose(i, x, z, ph, walk, face) { const p = npcs.filter(q => !q.gone)[i]; if (!p) return false; Object.assign(p, { x, z, ph, poseWalk: walk, state: 'pose', face: face || 1 }); return p.d.id; },
    legInfo(i) { const p = npcs.filter(q => !q.gone)[i]; return p && p.legC ? { cut: +p.legC.cut.toFixed(3), am: +p.legC.am.toFixed(2) } : null; },
    teleport(x, z) { me.x = x; me.z = z; S.cam.set(x, 1 + H(x, z), z); S.camD = null; env.taaReset(); }, env, H, setQ(t, sc) { env.setTier(t, sc); }, fps() { return env.QS.fps; }, qLabel() { return env.qLabel(); }, dbgHouse() { const h = houseObjs.find(q => !q.own); const out = []; h.g.traverse(m => { if (m.isMesh) out.push([m.material.uuid.slice(0, 4), m.material.type, !!m.geometry.attributes.color, !!m.userData.keep, Array.isArray(m.material), m.parent === h.g]); }); return out; }, dbgCount() { const out = {}; const add = (k, n) => out[k] = (out[k] || 0) + n; scene.children.forEach(c => { let n = 0; c.traverseVisible(m => { if (m.isMesh || m.isSprite || m.isPoints) n++; }); const k = c.userData.env ? 'env' : houseObjs.some(h => h.g === c) ? 'house' : c.userData.shopG ? 'shop' : people.some(p => p.grp === c) ? 'people' : c.isSprite ? 'sprite' : c.isMesh ? (c.material && c.material.map ? 'texMesh' : 'mesh') : c.type; add(k, n); }); return out; }, walkTo(x, z) { goTo(x, z); return !!S.tgt; }, walkState() { return { x: +me.x.toFixed(2), z: +me.z.toFixed(2), y: +me.y.toFixed(3), g: +H(me.x, me.z).toFixed(3), tgt: !!S.tgt, moving: me.moving, door: doorBtn.classList.contains('on') ? doorBtn.textContent : '', ent: !!S.ent, npcFloat: Math.max(0, ...npcs.filter(p => !p.gone).map(p => Math.abs((p.y || 0) - H(p.x, p.z)))) }; }, doorNow() { doorAct(nearDoor); }, resetEnter() { S.ent = null; S.entering = false; if (me.mat) me.mat.opacity = 1; if (me.tag) me.tag.material.opacity = 1; }, setYaw(y) { S.yaw = S.yawT = y; }, setPitch(p) { S.pitch = S.pitchT = p; }, setDist(d) { S.dist = S.distT = d; }, setHour(h) { PHASES[0][0] = h; lastH = -1; },
  };
  function dispose() { if (S.dead) return; S.dead = true; try { ld.remove(); } catch (_) { } if (S.avEd) { S.avEd.close(); S.avEd = null; } for (const p of people) if (p.ch && p.ch.dispose) p.ch.dispose(); cancelAnimationFrame(S.raf); clearTimeout(saveT); if (own) { try { cb.save && cb.save(D, true); } catch (_) { } }
    document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); root.removeEventListener('click', onClick); window.removeEventListener('resize', joyRest); ui.forEach(e => e.remove()); if (life) life.dispose();
    scene.traverse(ob => { if (ob.geometry) ob.geometry.dispose(); const ms = ob.material ? (Array.isArray(ob.material) ? ob.material : [ob.material]) : []; ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
    try { env.dispose(); renderer.dispose(); renderer.forceContextLoss(); } catch (_) { } }

  /* ───────── 每幀 ───────── */
  let cw = 0, ch = 0, dprv = 0, pr = 1, prFloor = 1, fpsT = 0, fpsN = 0; const glows = lamps.filter(l => l.userData.glow || l.userData.pool), gwp = new Vector3();
  /* 陰影：太陽跟著角色走、不跟鏡頭轉，所以只有角色移動、時間變了或隔一段時間才重畫（不用每幀畫一次） */
  let shFlag = false;
  const fwd = new Vector3(), rgt = new Vector3(), camPos = new Vector3(), eyeV = new Vector3(), lookV = new Vector3(), lookFP = new Vector3();
  function resize() { const W = Math.max(1, cv.clientWidth), Hh = Math.max(1, cv.clientHeight), dpr = window.devicePixelRatio || 1; if (W === cw && Hh === ch && dpr === dprv) return; cw = W; ch = Hh; dprv = dpr; env.resize(W, Hh); }
  /* 手機畫面記憶體不夠時，系統會把 WebGL 收回（畫面卡住或全黑，看起來像當機）：
     記下來（下次從低畫質開始），顯示提示，自動用低畫質重新開島；30 秒內又爆就停下來讓玩家自己按 */
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (S.lost || S.dead) return; S.lost = true;
    try { localStorage.setItem('h3lost', String(Date.now())); } catch (_) { }
    let again = false; try { again = Date.now() - (+sessionStorage.getItem('h3lostT') || 0) < 30000; sessionStorage.setItem('h3lostT', String(Date.now())); } catch (_) { }
    const box = document.createElement('div'); box.className = 'h3lost';
    box.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(20,16,12,.82);color:#fff;font:600 15px/1.5 sans-serif;text-align:center;z-index:50;padding:20px';
    box.innerHTML = '<div>手機的畫面記憶體不夠，島暫停了</div><div style="font-weight:400;font-size:13px;opacity:.85">已改成省電畫質' + (again ? '' : '，馬上重新載入…') + '</div>' + (again ? '<button type="button" style="font:inherit;padding:8px 18px;border-radius:999px;border:0;background:#f2b544;color:#3a2a10">重新載入島</button>' : '');
    root.appendChild(box); const go = () => { box.remove(); if (o.cb && o.cb.lost) o.cb.lost(); };
    if (again) box.querySelector('button').onclick = go; else setTimeout(go, 900); }, false);
  function frame(now) {
    if (S.dead) return; if (!document.contains(cv)) { dispose(); return; } S.raf = requestAnimationFrame(frame); if (S.lost) return;
    if (S.avEd||!book.hidden) { S.last = now; return; }   /* 捏角色畫面開著：島暫停 */
    const dt = Math.min(.1, (now - S.last) / 1000); S.last = now; S.t += dt; const t = S.t; resize();
    survey();
    const h = hourNow(); if (Math.abs(h - lastH) > .02) { applyTime(h); lastH = h; updInfo(); }
    if (shFlag) { env.shadowDirty(); shFlag = false; }
    const K = S.keys; if (K.q) S.yawT += dt * 1.8; if (K.e) S.yawT -= dt * 1.8;
    S.yaw += (S.yawT - S.yaw) * Math.min(1, dt * 9); S.pitch += (S.pitchT - S.pitch) * Math.min(1, dt * 9); S.dist += (S.distT - S.dist) * Math.min(1, dt * 6);
    const sy = Math.sin(S.yaw), cy = Math.cos(S.yaw); fwd.set(-sy, 0, -cy); rgt.set(cy, 0, -sy);
    /* 玩家移動 */
    me.moving = false;
    if (S.mode === 'walk' && !S.ent && !(life && life.busy)) {
      let vx = 0, vz = 0, lim = 1e9; const ix = (K.arrowright || K.d ? 1 : 0) - (K.arrowleft || K.a ? 1 : 0), iy = (K.arrowup || K.w ? 1 : 0) - (K.arrowdown || K.s ? 1 : 0);
      if (S.seat && ((S.joy && Math.hypot(S.joy.x, S.joy.y) > .15) || ix || iy || S.tgt)) standUp();
      if (S.seat) { /* 坐著不動 */ }
      else if (S.joy && Math.hypot(S.joy.x, S.joy.y) > .15) { vx = rgt.x * S.joy.x - fwd.x * S.joy.y; vz = rgt.z * S.joy.x - fwd.z * S.joy.y; lim = 5 * dt * Math.min(1, Math.hypot(S.joy.x, S.joy.y)); }
      else if (ix || iy) { vx = rgt.x * ix + fwd.x * iy; vz = rgt.z * ix + fwd.z * iy; }
      else if (S.tgt) { const nx = S.tgt.path[0]; if (!nx) { const fn = S.tgt.fn; S.tgt = null; fn && fn(); } else { const dx = nx[0] - me.x, dz = nx[1] - me.z, d = Math.hypot(dx, dz); if (d < .1) S.tgt.path.shift(); else { vx = dx; vz = dz; lim = d; } } }
      const l = Math.hypot(vx, vz); if (l > .01) { const stp = Math.min(5 * dt, lim), mx = vx / l * stp, mz = vz / l * stp; let moved = false;
        if (!blocked(me.x + mx, me.z + mz, .3)) { me.x += mx; me.z += mz; moved = true; } else if (!blocked(me.x + mx, me.z, .3)) { me.x += mx; moved = true; } else if (!blocked(me.x, me.z + mz, .3)) { me.z += mz; moved = true; }
        else { for (const da of [.6, -.6, 1.2, -1.2]) { const c = Math.cos(da), s = Math.sin(da), rx = (mx * c - mz * s) * .8, rz = (mx * s + mz * c) * .8; if (!blocked(me.x + rx, me.z + rz, .3)) { me.x += rx; me.z += rz; moved = true; break; } } }
        if (moved) { S.mvz = mz / Math.max(1e-6, Math.hypot(mx, mz)); me.moving = true; me.ph += dt * 10; const sd = (vx / l) * rgt.x + (vz / l) * rgt.z; if (Math.abs(sd) > .2) me.face = sd > 0 ? 1 : -1; } else if (S.tgt) { S.tgt.stuck = (S.tgt.stuck || 0) + dt; if (S.tgt.stuck > .5) { const fn = S.tgt.fn; S.tgt = null; fn && fn(); } }
        if (S.talk && Math.hypot(S.talk.x - me.x, S.talk.z - me.z) > 9) closeCard(); }
    }
    if (life) { life.tick(dt); actNow = actFind(); life.act.classList.toggle('on', !!actNow); if (actNow) life.act.textContent = actNow.label;
      const fs = life.probe().fish; bobber.visible = !!fs; if (fs) bobber.position.y = (bobber.userData.up || 0) + (fs.st === 'bite' ? -.55 + Math.sin(t * 20) * .06 : fs.st === 'reel' ? -.4 + Math.sin(t * 14) * .12 : -.25 + Math.sin(t * 2) * .04); }
    S.nbT = (S.nbT || 0) - dt; if (S.nbT <= 0) { S.nbT = 20; syncNeighbors(); syncShells(); }
    /* 門：靠近就浮出提示；往門裡走就自動開門進去 */
    nearDoor = null;
    if (S.mode === 'walk' && !S.ent && !S.seat) { let bd = 2.6; for (const d of DOORS) { const dd = Math.hypot(me.x - d.face.x, me.z - d.face.z); if (dd < bd) { bd = dd; nearDoor = d; } }
      if (nearDoor && (nearDoor.kind === 'home' || nearDoor.kind === 'shop') && bd < .8 && me.moving && (S.mvz || 0) * nearDoor.inw > .5) doorAct(nearDoor); }
    if (nearDoor && !S.ent && !(life && life.busy)) { const d = nearDoor, p = proj(new Vector3(d.face.x, d.s || d.stall ? 3.1 : 2.95, d.face.z + d.inw * .5)), r = rect(); doorBtn.textContent = d.label; doorBtn.classList.toggle('off', d.kind === 'npc'); doorBtn.style.left = (p.x - r.left) + 'px'; doorBtn.style.top = (p.y - r.top) + 'px'; doorBtn.classList.add('on'); }
    else doorBtn.classList.remove('on');
    /* 椅子、躺椅：靠近浮出「坐下／躺下」，坐著時頭上是「起來」 */
    nearSeat = null;
    if (S.mode === 'walk' && !S.ent && !S.seat && !(life && life.busy)) { let bd = 1.5; for (const st of SEATS) { const dd = Math.min(Math.hypot(me.x - st.x, me.z - st.z), Math.hypot(me.x - st.ax, me.z - st.az)); if (dd < bd) { bd = dd; nearSeat = st; } } if (nearDoor && Math.hypot(me.x - nearDoor.face.x, me.z - nearDoor.face.z) < bd) nearSeat = null; }
    if ((nearSeat || S.seat) && !(nearDoor && doorBtn.classList.contains('on'))) { const st = S.seat || nearSeat, p = proj(new Vector3(st.x, st.y + (S.seat ? (S.fpK > .5 ? .9 : 1.75) : 1.2), st.z)), r = rect(); seatBtn.textContent = S.seat ? '🧍 起來' : st.k === 'lie' ? '🛏 躺下' : '🪑 坐下'; seatBtn.style.left = clamp(p.x - r.left, 70, r.width - 70) + 'px'; seatBtn.style.top = clamp(p.y - r.top, 70, r.height - 20) + 'px'; seatBtn.classList.add('on'); }
    else seatBtn.classList.remove('on');
    if (S.ent) { const E = S.ent, d = E.d; E.t += dt;
      if (d.pivot) d.pivot.rotation.y = Math.min(1, E.t / .45) * 1.6;
      const k = clamp((E.t - .2) / .75, 0, 1), tx2 = d.face.x, tz2 = d.face.z + d.inw * 1.1; me.x = lerp(E.x0, tx2, k); me.z = lerp(E.z0, tz2, k); me.moving = k > 0 && k < 1; if (me.moving) me.ph += dt * 10;
      me.mat.opacity = 1 - clamp((E.t - .55) / .45, 0, 1); if (me.tag) me.tag.material.opacity = me.mat.opacity;
      if (E.t > 1.05 && !E.done) { E.done = 1; enterHouse(d.kind); } }
    if (S.closing) { S.closing.rotation.y = Math.max(0, S.closing.rotation.y - dt * 2.4); if (S.closing.rotation.y <= 0) S.closing = null; }
    /* 站在門前平台上就墊高一點 */
    me.y = H(me.x, me.z); if (me.x >= PIER[0] && me.x <= PIER[2] && me.z >= PIER[1] && me.z <= PIER[3]) me.y = Math.max(me.y, .3);   /* 碼頭木板上 */
    if (!S.seat) for (const hh of houseObjs) { if (+((hh.own ? D.ex : hh.ex).porch) && Math.abs(me.x - hh.x) < HW / 2 + .3) { const lz = (me.z - hh.z) * (hh.f === 2 ? -1 : 1); if (lz > 1.42 && lz < 3.15) me.y = .3; } }
    if (S.seat) { const st = S.seat; me.x = st.x; me.z = st.z; me.pose = st.k; me.y = st.k === 'lie' ? st.y + .08 : me.ch ? st.y - (me.ch.hipH || .5) * me.h * .9 + .06 : st.y - me.h * .42; } else me.pose = null;
    /* NPC */
    for (const p of npcs) { p.moving = false;
      if (p.state === 'talk') { p.face = (me.x - p.x) * rgt.x + (me.z - p.z) * rgt.z > 0 ? 1 : -1; continue; }
      if (p.state === 'stay') continue;
      if (p.state === 'pose') { p.moving = !!p.poseWalk; continue; }   /* 檢查用：停在指定的走路姿勢 */
      if (p.state === 'idle') { p.t -= dt; if (p.t <= 0) npcNext(p); continue; }
      const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.hypot(dx, dz); if (d < .1) { p.state = 'idle'; p.t = Math.random() < .3 ? rnd(3, 8) : rnd(.2, 1); continue; }
      const s = Math.min(d, p.sp * dt); p.x += dx / d * s; p.z += dz / d * s; p.moving = true; p.ph += dt * (4 + p.sp * 3); const sd = dx * rgt.x + dz * rgt.z; if (Math.abs(sd) > .05) p.face = sd > 0 ? 1 : -1; }
    for (const p of npcs) p.y = H(p.x, p.z);
    /* 鏡頭 */
    let tx = me.x, tz = me.z; if (S.mode === 'edit') { tx = myHouse.x; tz = myHouse.z + (myHouse.f === 2 ? -1 : 1) * 3.2; }
    S.cam.x += (tx - S.cam.x) * Math.min(1, dt * 8); S.cam.z += (tz - S.cam.z) * Math.min(1, dt * 8); S.cam.y += ((S.mode === 'edit' ? 1.8 : 1.1 + (S.seat ? H(me.x, me.z) : me.y)) - S.cam.y) * Math.min(1, dt * 4);
    const aspect = cw / ch, dd = S.dist * (aspect < 1.4 ? 1.4 / aspect : 1);
    /* 鏡頭被地形（小丘）擋住就平滑拉近，離開後慢慢退回 */
    { const cpp = Math.cos(S.pitch), spp = Math.sin(S.pitch); let want = dd; for (let i = 1; i <= 24; i++) { const d = dd * i / 24, x = S.cam.x + sy * cpp * d, z = S.cam.z + cy * cpp * d, y = S.cam.y + spp * d, clr = Math.max(H(x, z), WL) + .6 - y; if (clr > 0) { want = Math.max(2.5, d - clr / Math.max(.15, spp + .15)); break; } }
      S.camD = S.camD == null ? want : S.camD + (want - S.camD) * Math.min(1, dt * (want < S.camD ? 14 : 2.5)); camPos.set(S.cam.x + sy * cpp * S.camD, S.cam.y + spp * S.camD, S.cam.z + cy * cpp * S.camD); const gy = Math.max(H(camPos.x, camPos.z), WL) + .5; if (camPos.y < gy) camPos.y = gy; }
    /* 第一人稱：鏡頭放在角色眼睛高度，和第三人稱之間平滑過渡 */
    S.fpK += ((S.fp && S.mode === 'walk' && !S.ent ? 1 : 0) - S.fpK) * Math.min(1, dt * 5);
    const fpK = S.fpK, cpf = Math.cos(S.fpP), spf = Math.sin(S.fpP);
    /* 第一人稱走路的晃動：跟著腳步上下點、左右微晃（沒有這個會像用飄的） */
    S.bobA = (S.bobA || 0) + ((me.moving ? 1 : 0) - (S.bobA || 0)) * Math.min(1, dt * 8);
    const stp = me.ph * .9, bobY = (Math.abs(Math.sin(stp)) - .6) * .025 * S.bobA, bobX = Math.sin(stp) * .01 * S.bobA;  /* 麥塊式：一秒約 2.6～2.9 步，左右一步一邊 */
    eyeV.set(S.cam.x + rgt.x * bobX, (S.seat ? S.seat.y + (S.seat.k === 'lie' ? .42 : .82) : me.y + 1.9) + bobY, S.cam.z + rgt.z * bobX);  /* 2026/11/26 原本 1.55 太低（像小孩視角），調高 */
    const upK = clamp((.3 - S.pitch) / .26, 0, 1);  /* 鏡頭壓得越低，看的點越往上抬（看得到天空） */
    lookV.set(S.cam.x, S.cam.y + .4 + upK * 2.2, S.cam.z); lookFP.set(eyeV.x - sy * cpf * 10, eyeV.y + spf * 10, eyeV.z - cy * cpf * 10);
    camPos.lerp(eyeV, fpK); lookV.lerp(lookFP, fpK);
    const meV = fpK < .5 && !S.hideMe; me.grp.visible = meV; me.sh.visible = meV; if (me.tag) me.tag.visible = meV;
    camera.position.copy(camPos); camera.lookAt(lookV);
    if (fpK > .01) { const k = S.bobA * fpK; camera.rotateZ(Math.sin(stp) * .0012 * k); camera.rotateX(-Math.abs(Math.cos(stp)) * .001 * k); }  /* 踏步時畫面跟著微微歪、點一下 */
    /* 人 */
    for (const p of people) { if (p.gone) { p.grp.visible = p.sh.visible = false; if (p.bub) p.bub.visible = false; continue; } if (p !== me) p.grp.visible = p.sh.visible = true; legTick(p, p.moving); const w = p.w, hh = p.h, walk = p.moving, s = Math.sin(p.ph), bob = walk ? Math.abs(s) * .06 : 0, tilt = walk ? s * .06 : Math.sin(t * 1.6 + p.ph) * .01, sq = walk ? 1 + Math.cos(p.ph * 2) * .025 : 1 + Math.sin(t * 1.6 + p.ph) * .008;
      if (p.ch) { chibiStep(p, dt, t, p.state === 'talk' ? me : (p === me && S.talk ? S.talk : null)); p.grp.position.set(p.x, p.y || 0, p.z); p.sh.position.set(p.x, (p.y || 0) + .07, p.z); p.sh.scale.set(hh * .5, hh * .34, 1); }
      else { p.grp.position.set(p.x, (p.y || 0) + bob, p.z); p.m.rotation.set(0, Math.atan2(camPos.x - p.x, camPos.z - p.z), tilt * p.face); p.m.scale.set(w * p.face * (2 - sq), hh * sq, 1); p.sh.position.set(p.x, (p.y || 0) + .07, p.z); p.sh.scale.set(w * .7, w * .4, 1); }
      if (p.tag) p.tag.position.set(p.x, (p.y || 0) + hh + .35, p.z); if (p.bub) { p.bub.visible = p !== S.talk; p.bub.position.set(p.x, hh + .5 + Math.sin(t * 2.3 + p.ph) * .06, p.z); } }
    /* 動畫 */
    petals.visible=!reduced&&Math.abs(me.x+56)<31&&Math.abs(me.z)<22;
    if(petals.visible){
      for(let j=0;j<96;j++){const age=(t*.16+j*.618)%1;
        pollen.setXYZ(j,-72+(j*13.65)%31+age*4,5*(1-age),Math.sin(j*3.12)*5+Math.sin(t+j)*.7);}
      pollen.needsUpdate=true;
    }
    water.forEach((w, i) => { if (i === 0) w.rotation.z = t * .3; else w.scale.y = 1 + Math.sin(t * 6) * .08; });
    const bt = boatG; if (bt) { bt.position.y = WL + .25 + Math.sin(t * 1.2) * .08; bt.rotation.z = Math.sin(t * .9) * .04; }
    WIND.value = t; for (const [c, ph] of sway) { c.rotation.z = Math.sin(t * 1.1 + ph) * .018; c.rotation.x = Math.cos(t * .9 + ph) * .012; }
    /* 路燈光暈（2026/12/01 閃爍）：鏡頭靠近 6 格內慢慢淡掉、太遠（55 格外）不畫，不會一大片忽然冒出來又消失 */
    if (S.night > .02) for (const l of glows) { if (!l.parent) continue; l.getWorldPosition(gwp); const d = gwp.distanceTo(camPos), k = (l.userData.pool ? 1 : clamp((d - 2.5) / 4.5, 0, 1)) * clamp((60 - d) / 12, 0, 1); l.material.opacity = (l.userData.o || 0) * k; l.visible = k > .01; }
    if (!S.warmed) { S.warmed = 1; env.update(dt, me.x, me.z, S.camD || S.dist); env.warmup(); }
    env.update(dt, me.x, me.z, S.camD || S.dist); env.render(dt);
  }
  /* 模型載入完才開始畫（御覽版：模型內嵌在頁面裡） */
  env.setTime(hourNow());
  /* 花草樹木模型（4.5MB）：第一次進島才下載，之後瀏覽器記住（sw.js 的 img 快取）；下載時島上顯示進度 */
  const ld = document.createElement('div'); ld.className = 'tw3load'; ld.style.zIndex = '30'; ld.innerHTML = '🏮 正在載入島上的花草樹木…'; root.appendChild(ld); ctl.loaded = false;
  const glbP = o.glb ? Promise.resolve(o.glb) : natureGlb(p => { ld.innerHTML = '🏮 正在載入島上的花草樹木… ' + Math.round(p * 100) + '%'; });
  ctl.ready = glbP.then(buf => new Promise((ok, no) => { if (S.dead) return; ld.innerHTML = '🏮 正在把島蓋起來…'; setTimeout(() => env.load(buf, st => { ld.remove(); ctl.loaded = true;  if (S.dead) return; applyTime(hourNow()); lastH = hourNow(); updInfo(); S.last = performance.now(); S.raf = requestAnimationFrame(frame); ok(st); }, e => { console.error(e); ld.innerHTML = '島上的花草樹木載入失敗，請檢查網路後再進來一次'; no(e); }), 30); })).catch(e => { console.error(e); ld.innerHTML = '島上的花草樹木載入失敗，請檢查網路後再進來一次'; });
  return ctl;
}
