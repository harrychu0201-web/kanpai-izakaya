/* 和果子屋 3D 試作（2026-12-02）— 獨立頁面 dev/wagashi3d/wagashi.html，不在遊戲裡、不碰存檔。
   玩法：客人站在展示櫃後面點單；玩家在前面的工作台「真的動手做」，做好的放進展示櫃，點展示櫃裡的和菓子交給客人。
   四道：三色糰子（照順序串粉白綠）、醬油糰子（三顆白 → 炭火烤到金黃 → 點起來沾醬）、草莓大福（餅皮→紅豆→草莓→點三下包起來）、
   抹茶（茶碗→抹茶粉→熱水→手指左右刷）。展示櫃裡放太久：麻糬會變硬、抹茶會變涼，賣半價。
   客人是遊戲原本的 2D 動漫立繪（img/*-ok/happy/worry/angry/walk），和菓子與店面是 three.js。 */
import * as THREE from 'three';
import { makeArt } from './art.js';
import { createModels } from './models.js';
import { makeNoren } from './noren.js';
import { DICT } from './i18n.js';
import { createKitchens, PRODUCTS, PROD, KITS } from './kitchens.js';
import { createFinger, firstTime } from './finger.js';

// ---- 多國語言：原文是繁體中文，DICT 以繁中原句當 key（{0}{1} 是要填進去的數字／名字） ----
export const LANGS = ['zh-Hant', 'zh-Hans', 'en', 'ja', 'ko', 'id'];
let LANG = 'zh-Hant';
export function pickLang(q) {
  if (q && LANGS.indexOf(q) >= 0) return q;
  try { const v = localStorage.getItem('izakaya-lang'); if (v && LANGS.indexOf(v) >= 0) return v; } catch (e) {}
  const n = (navigator.language || '').toLowerCase();
  if (/^zh-(tw|hk|mo|hant)/.test(n)) return 'zh-Hant'; if (n.startsWith('zh')) return 'zh-Hans';
  if (n.startsWith('ja')) return 'ja'; if (n.startsWith('ko')) return 'ko'; if (n.startsWith('id') || n.startsWith('ms')) return 'id';
  return n.startsWith('en') ? 'en' : 'zh-Hant';
}
export function L(s, ...a) {
  let t = s;
  if (LANG !== 'zh-Hant') { const r = DICT[s]; if (r && r[LANG]) t = r[LANG]; }
  return a.length ? t.replace(/\{(\d)\}/g, (m, i) => a[i]) : t;
}

const PRICE = { sanshoku: 120, mitarashi: 140, daifuku: 220, matcha: 180 };
const NAME = { sanshoku: '三色糰子', mitarashi: '醬油糰子', daifuku: '草莓大福', matcha: '抹茶', omakase: '隨便做！', sozo: '創作和菓子', nazo: '神秘大福' };
PRODUCTS.forEach(p => { PRICE[p.k] = p.sell; NAME[p.k] = p.n; });
const BASE = ['sanshoku', 'mitarashi', 'daifuku', 'matcha'];
const DAY_LEN = 150;
// ---- 存檔：遊戲裡開＝主存檔的 wg 欄位（parent.wgStore，跟著雲端與備份）；單獨開頁面才用本機 localStorage。舊版的 izakaya-wagashi-v1 不動 ----
// 刪商品要退款、商品代號（k）永遠不改名，見 CLAUDE.md
const SKEY = 'izakaya-wagashi3d-v1';
function readLocal(k) {
  let raw = null; try { raw = localStorage.getItem(k); if (!raw) return null; const v = JSON.parse(raw); if (v && typeof v === 'object') return v; } catch (e) {}
  if (raw && k === SKEY) { try { localStorage.setItem(SKEY + '-bad', raw); } catch (e) {} } // 讀壞的那份先留著
  return null;
}
function writeLocal(str) {
  try { if (readLocal(SKEY)) localStorage.setItem(SKEY + '-prev', localStorage.getItem(SKEY)); localStorage.setItem(SKEY, str); } catch (e) {}
}
function loadSave(store) {
  let v = null;
  const raw = store ? store.get() : null;
  if (raw != null) { try { v = JSON.parse(raw); } catch (e) {} }
  else v = readLocal(SKEY) || readLocal(SKEY + '-prev');
  v = v && typeof v === 'object' ? v : {};
  v.v = 1; v.day = Math.max(1, v.day | 0); v.wallet = Math.max(0, +v.wallet || 0);
  v.up = Object.assign({ case: 0, grill: 0, fresh: 0, seat: 0, sign: 0, maneki: 0 }, v.up || {});
  v.own = v.own && typeof v.own === 'object' ? v.own : {}; v.off = v.off && typeof v.off === 'object' ? v.off : {}; v.tut = v.tut | 0; v.mrf = v.mrf | 0;
  v.staff = Object.assign({ girl: 0, boy: 0 }, v.staff || {});
  v.rest = Object.assign({ girl: 0, boy: 0 }, v.rest || {}); // 店員休假（1＝不上班）
  v.best = Object.assign({ tower: 0, money: 0 }, v.best || {});
  v.tot = Object.assign({ served: 0, made: 0, falls: 0 }, v.tot || {});
  return v;
}
// 升級與店員（價格陣列長度＝最高等級）
export const UPG = [
  { k: 'case', e: '🗄️', n: '展示櫃加大', d: ['展示櫃從 6 格變 8 格'], p: [2500] },
  { k: 'grill', e: '🔥', n: '長炭火', d: ['炭火可以同時烤 3 串'], p: [1800] },
  { k: 'fresh', e: '❄️', n: '保鮮玻璃櫃', d: ['麻糬更晚變硬、抹茶更晚變涼', '保鮮時間再加長'], p: [1500, 4000] },
  { k: 'seat', e: '🪑', n: '等候長椅', d: ['客人耐心 +20%', '客人耐心 +40%'], p: [1200, 3500] },
  { k: 'sign', e: '🏮', n: '手寫招牌', d: ['和菓子賣得更貴 +15%', '和菓子賣得更貴 +30%'], p: [3000, 7000] },
];
export const STAFF = [
  { k: 'girl', img: 'staff-girl-2', n: '小春', role: '看店', d: ['把展示櫃裡的和菓子交給點它的客人', '手腳更快'], p: [3000, 6000] },
  { k: 'boy', img: 'staff-boy-2', n: '阿誠', role: '職人', d: ['客人點的菜櫃子裡沒有時，幫忙做一個：三色糰子、醬油糰子、草莓大福，還有你已經買了廚房的新菓子（品質普通，完美的要自己做）', '做得更快'], p: [5000, 9000] },
];
const OUT = 0x3a2416;
const COL = { pink: 0xf6a9bd, white: 0xfbf6ec, green: 0x9fc77a };

import { setupTune, loadTune } from './tune.js';

export function start(canvas, opt) {
  opt = opt || {};
  LANG = pickLang(opt.lang); document.documentElement.lang = LANG;
  { const cb = document.querySelector('.cback'); if (cb) cb.textContent = L('← 主頁'); const rt = document.getElementById('rot'); if (rt) rt.textContent = L('📱 請把手機轉成橫向'); document.title = L('和果子屋') + '｜' + L('乾杯！居酒屋'); }
  const root = opt.root || document.body;
  { const cb = document.querySelector('.cback'); if (cb) cb.style.display = 'none'; }
  const CH = opt.chars || {};
  const charNames = Object.keys(CH).filter(k => CH[k].ok && CH[k].walk);
  const rnd = opt.test ? mulberry(7) : Math.random;
  const store = () => { try { return opt.ingame && parent !== window && parent.wgStore ? parent.wgStore : null; } catch (e) { return null; } };
  const SV = loadSave(store()); const saveSV = () => { const str = JSON.stringify(SV), h = store(); if (h && h.put(str)) return; writeLocal(str); };
  const U = SV.up;
  // 錢包跟遊戲其他店共用（遊戲裡開＝居酒屋存檔的 coins，由遊戲的 wgWallet 讀寫）；單獨開頁面測試時才用自己的 SV.wallet
  const WAL = {
    host() { try { return opt.ingame && parent !== window && parent.wgWallet ? parent.wgWallet : null; } catch (e) { return null; } },
    get() { const h = this.host(); return h ? h.get() : SV.wallet; },
    add(n) { const h = this.host(); if (h) h.add(n); else { SV.wallet = Math.max(0, SV.wallet + n); saveSV(); } },
  };
  const FM = [1, 80 / 55, 110 / 55][U.fresh];
  const CASE_N = U.case ? 8 : 6, PATIENCE = 48 * [1, 1.2, 1.4][U.seat], HARDEN = [55, 80, 110][U.fresh], COOL = [28, 42, 60][U.fresh];
  const PMUL = [1, 1.15, 1.3][U.sign], GRILL_N = U.grill ? 3 : 2;

  // 版面數值（鏡頭／展示櫃／工作台／客人）。作者／管理員在暫停選單調過的值只套用在自己這台
  const canTune = () => { try { return !!(opt.ingame && parent !== window && parent.lyCan && parent.lyCan()); } catch (e) { return false; } };
  const TN = loadTune(opt.tune || canTune());
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // 只有會投影的東西動了才重算陰影（見 shadowCheck，2026-12-05 走路卡頓）
  renderer.toneMapping = THREE.ACESFilmicToneMapping; // 2026/12/05 使用者選定「C 暖燈夜攤」
  renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d100b);
  const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 60);

  // ---------- 材質工具 ----------
  // 環境反光：自己擺幾片發光板算出來，不用下載任何圖片
  const envTex = (() => { const e = new THREE.Scene(); e.background = new THREE.Color(0x2a1a14);
    const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
    const pm = new THREE.PMREMGenerator(renderer); const t = pm.fromScene(e, 0.04).texture; pm.dispose(); return t; })();
  scene.environment = envTex; scene.environmentIntensity = 0.55;
  // 柔光材質（取代原本的卡通分階＋黑外框）
  const toon = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.52, metalness: 0 }, o || {}));
  const olMat = new THREE.MeshBasicMaterial({ color: OUT, side: THREE.BackSide });
  function ol(m) { return m; } // C 版不加黑外框
  // 讓圓球微微不規則、底部略扁，看起來像手搓的
  function lumpy(geo, r, amp, ph) { const p = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); v.multiplyScalar(1 + amp * (Math.sin(n.x * 3.1 + ph) * Math.sin(n.y * 2.7 + ph * 2) + 0.5 * Math.sin(n.z * 5.3 + ph * 3))); if (v.y < -r * 0.7) v.y = -r * 0.7 + (v.y + r * 0.7) * 0.45; p.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; }
  function mesh(g, m, sh) { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; }
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  const woodTex = (a, b, n) => canvasTex(512, 128, (x, w, h) => {
    x.fillStyle = a; x.fillRect(0, 0, w, h);
    for (let i = 0; i < (n || 40); i++) { x.strokeStyle = b; x.globalAlpha = 0.15 + Math.random() * 0.25; x.lineWidth = 1 + Math.random() * 3; x.beginPath(); const y = Math.random() * h; x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + Math.sin(k + i) * 4); x.stroke(); }
    x.globalAlpha = 1;
  });

  const ART = makeArt(canvasTex);
  // 2026/12/05：食材、用具、成品的精緻模型（models.js）
  const MD = createModels({ mesh, canvasTex });
  // ---------- 店面 ----------
  const hemi = new THREE.HemisphereLight(0xffd9b8, 0x2c1a1a, 0.7); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffdcb4, 0.95); sun.position.set(-3, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 5, bottom: -4, near: 1, far: 25 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.025; sun.shadow.intensity = 0.72; scene.add(sun);
  const rim = new THREE.DirectionalLight(0x8fa8ff, 0.55); rim.position.set(5, 4, -1); scene.add(rim);
  // 工作台暖色聚光燈（兩盞；燈籠的暖光用光暈貼圖，不另外加燈，手機比較省）
  const extraLights = [];
  for (const x of [-2.4, 2.4]) { const sp = new THREE.SpotLight(0xffc488, 32, 14, 0.62, 0.9, 1.5); sp.position.set(x * 0.75, 5.2, 3.9); sp.target.position.set(x, 0.9, 1.9); scene.add(sp, sp.target); extraLights.push(sp); }
  // 四周壓暗
  { const v = document.createElement('div'); v.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 82% at 50% 62%,rgba(20,8,4,0) 55%,rgba(20,8,4,.55) 100%)'; canvas.parentNode.insertBefore(v, canvas.nextSibling); }
  const floor = mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({ map: woodTex('#3e2417', '#160a05', 120), roughness: 0.75 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -1); scene.add(floor);
  // 後牆：障子＋木柱
  const shoji = canvasTex(1024, 512, (x, w, h) => {
    x.fillStyle = '#2e1a10'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#7a6150';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) x.fillRect(i * w / 8 + 6, j * h / 4 + 6, w / 8 - 12, h / 4 - 12);
    x.fillStyle = '#3a2214'; x.fillRect(0, h - 70, w, 70); x.fillRect(0, 0, w, 16);
  });
  const wall = mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshStandardMaterial({ map: shoji, roughness: 0.95, envMapIntensity: 0.3 }), false); wall.position.set(0, 3, -2.8); scene.add(wall);
  const wallUp = wall.clone(); wallUp.position.y = 9; scene.add(wallUp); // 平板等較方的畫面看得比較高，牆往上接一層，頂端才不會露出底色
  // 暖簾（2026/12/05 使用者選 3：蘇芳紅、金櫻花、大圓「菓」、左片直書「甘味處」、右片糰子家紋；三片布、內嵌字型，在 noren.js）
  const nrn = makeNoren(3, canvasTex); nrn.position.set(0, 3.38, -2.66); scene.add(nrn);
  const rod = mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.0, 8), toon(0x5b3a22)); rod.rotation.z = Math.PI / 2; rod.position.set(0, 3.93, -2.68); scene.add(rod);
  // 提燈
  // 紙燈籠（2026/12/04 使用者選「程式重畫」）：竹骨橫紋、甘味、黑漆上下蓋、流蘇、柔光
  const lanPaper = canvasTex(1024, 640, (x, w, h) => {
    const bg = x.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#b92c22'); bg.addColorStop(0.28, '#e8483a'); bg.addColorStop(0.55, '#ff6a4a'); bg.addColorStop(0.8, '#e0432f'); bg.addColorStop(1, '#a8261d');
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    const lit = x.createRadialGradient(w * 0.25, h * 0.55, 20, w * 0.25, h * 0.55, 300); lit.addColorStop(0, 'rgba(255,214,130,.75)'); lit.addColorStop(1, 'rgba(255,214,130,0)');
    x.fillStyle = lit; x.fillRect(0, 0, w, h);
    for (let y = 52; y < h - 30; y += 54) { x.fillStyle = 'rgba(110,18,12,.5)'; x.fillRect(0, y, w, 7); x.fillStyle = 'rgba(255,190,150,.45)'; x.fillRect(0, y + 7, w, 4); }
    x.font = '900 178px "Hiragino Mincho ProN","Noto Serif TC",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    ['甘', '味'].forEach((c, k) => { const y = h * 0.35 + k * 196; x.lineWidth = 20; x.strokeStyle = '#5a140d'; x.strokeText(c, w * 0.25, y); x.fillStyle = '#fff1d2'; x.fillText(c, w * 0.25, y); });
  });
  const lanGlow = canvasTex(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 30, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,170,90,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  function lantern(x) {
    const g = new THREE.Group();
    const part = (geo, color, y, line) => { const m = mesh(geo, toon(color), false); if (line) ol(m, line); m.position.y = y; g.add(m); return m; };
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: lanGlow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(1.5, 1.7, 1); glow.position.z = -0.2; glow.raycast = () => {}; g.add(glow);
    const b = ol(mesh(new THREE.SphereGeometry(0.36, 32, 22), new THREE.MeshBasicMaterial({ map: lanPaper, toneMapped: false }), false), 1.06); b.scale.y = 1.25; g.add(b);
    [1, -1].forEach(k => {
      part(new THREE.CylinderGeometry(0.21, 0.21, 0.11, 20), 0x2a1810, k * 0.455, 1.1);
      part(new THREE.CylinderGeometry(0.218, 0.218, 0.025, 20), 0xe8b84a, k * 0.425);
    });
    part(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), 0x2a1810, 0.6);
    part(new THREE.SphereGeometry(0.055, 12, 10), 0xe8b84a, -0.56, 1.2);
    part(new THREE.CylinderGeometry(0.035, 0.1, 0.23, 14), 0xf2c14e, -0.7, 1.12);
    g.position.set(x, 3.14, -2.4); scene.add(g); return g;
  }
  const lans = [lantern(-3.4), lantern(3.4)]; // 2026/12/05 往中間移避開上方資訊列和按鈕，±2.6 使用者嫌太中間，改 ±3.4
  const room = ART.room({ scene, hemi, sun, wall, wallUp, lans });
  // 後方櫃子上的擺飾
  const shelf = mesh(new THREE.BoxGeometry(3, 0.12, 0.5), toon(0x7a4f2e)); shelf.position.set(-6.75, 2.5, -2.55); scene.add(shelf);
  for (let i = 0; i < 3; i++) { const jar = ol(mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.42, 16), toon([0x5f7f4f, 0xc9a96e, 0x8a4a3a][i])), 1.06); jar.position.set(-7.55 + i * 0.6, 2.77, -2.5); scene.add(jar); }

  // 客人站的位置（展示櫃後面）
  const SLOT_X = [-2.6, 0, 2.6];
  const tuneSamples = [];
  // 展示櫃
  const caseG = new THREE.Group(); scene.add(caseG);
  const benchG = new THREE.Group(); scene.add(benchG); // 工作台上的東西（座標照舊，整組位移／縮放）
  const cab = mesh(new THREE.BoxGeometry(8.6, 1.0, 1.2), new THREE.MeshStandardMaterial({ map: woodTex('#6a4128', '#2c170c'), roughness: 0.45 })); cab.position.set(0, 0.5, -0.45); caseG.add(cab);
  const shelfTop = mesh(new THREE.BoxGeometry(8.4, 0.06, 1.05), toon(0x2c1b14, { roughness: 0.28 })); shelfTop.position.set(0, 1.03, -0.45); caseG.add(shelfTop);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.75, 1.05), new THREE.MeshPhongMaterial({ color: 0xcfe9f2, transparent: true, opacity: 0.05, shininess: 120, depthWrite: false }));
  glass.position.set(0, 1.43, -0.45); glass.raycast = () => {}; caseG.add(glass);
  const CASE_X = CASE_N === 8 ? [-3.6, -2.57, -1.54, -0.51, 0.51, 1.54, 2.57, 3.6] : [-3.45, -2.1, -0.75, 0.75, 2.1, 3.45];
  const caseSlots = CASE_X.map((x, i) => {
    const plate = ol(mesh(new THREE.CylinderGeometry(CASE_N === 8 ? 0.38 : 0.42, CASE_N === 8 ? 0.34 : 0.38, 0.05, 24), toon(0xf1e9dc, { roughness: 0.25 })), 1.04);
    plate.position.set(x, 1.09, -0.35); plate.userData.act = 'case'; plate.userData.i = i; caseG.add(plate);
    return { plate, item: null };
  });
  // 工作台
  const bench = mesh(new THREE.BoxGeometry(10.2, 0.3, 3.1), new THREE.MeshStandardMaterial({ map: woodTex('#6b4a34', '#3a2417', 55), roughness: 0.66, envMapIntensity: 0.5 }));
  bench.position.set(0, 0.85, 2.1); benchG.add(bench);
  const BY = 1.0; // 工作台台面高度

  const pickables = [];
  function pickable(o, act, extra) { o.userData.act = act; Object.assign(o.userData, extra || {}); pickables.push(o); return o; }
  caseSlots.forEach(s => pickables.push(s.plate));
  const frontLabels = [];
  function label(text, x, z, w, back) {
    const t = canvasTex(512, 128, (c) => { const W = 256, H = 64; c.scale(2, 2); c.fillStyle = '#fff8ea'; rr(c, 4, 4, W - 8, H - 8, 18); c.fill(); c.lineWidth = 5; c.strokeStyle = '#3a2416'; c.stroke(); c.fillStyle = '#3a2416'; c.font = 'bold 44px "Noto Sans TC",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const tx = L(text); c.font = 'bold ' + Math.min(44, Math.floor(44 * (W - 30) / Math.max(1, c.measureText(tx).width))) + 'px "Noto Sans TC",sans-serif'; c.fillText(tx, W / 2, H / 2 + 2); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w || 0.8, (w || 0.8) / 4), new THREE.MeshBasicMaterial({ toneMapped: false, map: t, transparent: true }));
    if (back) { m.rotation.x = -0.35; m.position.set(x, BY + 0.2, z); m.material.depthTest = false; m.renderOrder = 5; } else { frontLabels.push(m); m.rotation.x = -1.05; m.position.set(x, BY + 0.14, z); } m.raycast = () => {}; benchG.add(m); return m;
  }

  // ---- 食材區（後排） ----
  const ZB = 1.32, ZF = 2.64;
  function bowl(color, r) { return MD.bowl(color, r); }
  function station(act, x, z, build, lbl) {
    const g = new THREE.Group(); g.position.set(x, BY, z); build(g); benchG.add(g);
    pickable(g, act); if (lbl) g.userData.lbl = z > 1.5 ? label(lbl, x, z + 0.56, 0.86) : label(lbl, x, z + 0.42, 0.66, true);
    g.userData.base = g.position.clone(); return g;
  }
  const dots = (base, n, r0, r1, lo, hi) => { const t = canvasTex(256, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = lo + Math.random() * (hi - lo) | 0; x.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, r0 + Math.random() * r1, 0, 7); x.fill(); } }); t.colorSpace = THREE.NoColorSpace; return t; };
  const grainTex = dots('#888', 2600, 0.6, 1.6, 90, 170), beanTex = dots('#555', 260, 4, 7, 110, 225);
  // 糯米質感：細顆粒＋邊緣一層柔白光澤
  const mochi = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.52, bumpMap: grainTex, bumpScale: 0.7, sheen: 0.5, sheenColor: new THREE.Color(0xfff0e0), sheenRoughness: 0.55 });
  // 烤痕（乘在糰子顏色上）與醬油糰子的亮醬汁
  const blot = (x, w, h, n, col) => { for (let j = 0; j < n; j++) { const px = (j * 0.618 % 1) * w, py = h * (0.12 + Math.random() * 0.42), R = 14 + Math.random() * 18; for (const off of [-w, 0, w]) { x.save(); x.translate(px + off, py); x.scale(2.1, 0.6); const g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, col + '.75)'); g.addColorStop(0.5, col + '.45)'); g.addColorStop(1, col + '0)'); x.fillStyle = g; x.fillRect(-R, -R, R * 2, R * 2); x.restore(); } } };
  let charTex, glazeMat;
  function charMap() { return charTex || (charTex = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); blot(x, w, h, 9, 'rgba(105,52,18,'); })); }
  function glazeShell(b) {
    if (b.userData.glaze) return;
    if (!glazeMat) {
      const col = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#c2681a'; x.fillRect(0, 0, w, h); blot(x, w, h, 9, 'rgba(78,28,4,'); });
      const am = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, 0); for (let k = 0; k <= w; k += 2) x.lineTo(k, h * (0.66 + 0.06 * Math.sin(k / w * 18.85) + 0.04 * Math.sin(k / w * 43.98 + 2))); x.lineTo(w, 0); x.fill(); }); am.colorSpace = THREE.NoColorSpace;
      glazeMat = new THREE.MeshPhysicalMaterial({ map: col, alphaMap: am, alphaTest: 0.5, roughness: 0.16, clearcoat: 0.8, clearcoatRoughness: 0.1 });
    }
    const g = b.geometry.clone(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * 0.008, p.getY(i) + n.getY(i) * 0.008, p.getZ(i) + n.getZ(i) * 0.008);
    const m = mesh(g, glazeMat.clone(), false); m.raycast = () => {}; b.add(m); b.userData.glaze = m;
  }
  const emberTex = () => canvasTex(512, 192, (x, w, h) => { x.fillStyle = '#2a0c04'; x.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { const px = Math.random() * w, py = Math.random() * h, R = 8 + Math.random() * 24; const g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, Math.random() < 0.3 ? 'rgba(255,225,140,.95)' : 'rgba(255,120,40,.85)'); g.addColorStop(1, 'rgba(255,70,10,0)'); x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2); } });
  const S = {};
  S.skewer = station('skewer', -4.2, ZB, g => g.add(MD.bambooCup(16)), '竹籤');
  for (const [k, x, lb] of [['pink', -3.35, '粉'], ['white', -2.55, '白'], ['green', -1.75, '綠']]) {
    S[k] = station('dough', x, ZB, g => {
      const b = bowl(0xd9cbb5, 0.33); b.position.y = 0.24; g.add(b);
      for (let i = 0; i < 5; i++) { const d = mesh(lumpy(new THREE.SphereGeometry(0.11, 28, 20), 0.11, 0.045, i * 1.7), mochi(COL[k])); const a = i * 1.3; d.position.set(Math.cos(a) * 0.14 * (i ? 1 : 0), 0.2 + (i ? 0 : 0.06), Math.sin(a) * 0.12 * (i ? 1 : 0)); d.scale.y = 0.85; g.add(d); }
    }, lb + '白玉');
    S[k].userData.c = k;
  }
  S.skin = station('skin', -0.5, ZB, g => g.add(MD.wrapperStack()), '餅皮');
  S.anko = station('anko', 0.4, ZB, g => g.add(MD.ankoBowl()), '紅豆餡');
  S.berry = station('berry', 1.3, ZB, g => g.add(MD.berryBasket()), '草莓');
  S.tin = station('tin', 2.7, ZB, g => g.add(MD.natsume()), '抹茶粉');
  S.kettle = station('kettle', 3.65, ZB, g => g.add(MD.tetsubin()), '熱水');
  // ---- 工作區（前排） ----
  S.grill = station('grill', -3.25, ZF, g => { const k = MD.konro(); g.add(k); g.userData.coal = k.userData.coal; }, '炭火');
  S.board = station('board', -0.95, ZF, g => {
    g.add(MD.cuttingBoard(1.9, 0.95));
    // 藍染布墊：淺色竹籤在原木板上看不清楚（2026/12/05 使用者選的）
    const ct = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#2f4468'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = 'rgba(190,210,240,' + (0.04 + (i % 7) * 0.012) + ')'; x.fillRect((i * 197) % w, (i * 89) % h, i % 2 ? 14 : 2, i % 2 ? 2 : 11); } x.strokeStyle = 'rgba(240,232,214,.85)'; x.lineWidth = 4; x.setLineDash([14, 10]); x.strokeRect(16, 16, w - 32, h - 32); });
    const cl = mesh(new THREE.BoxGeometry(1.78, 0.014, 0.88), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.95 })); cl.position.set(0, 0.104, 0); g.add(cl);
  }, '作業板');
  S.sauce = station('sauce', 0.75, ZF, g => g.add(MD.sauceBowl()), '醬汁');
  S.tea = station('tea', 2.2, ZF, g => g.add(MD.teaMat()), '茶席');
  S.trash = station('trash', 3.5, ZF, g => g.add(MD.oke()), '丟掉');

  // ---------- 和菓子模型 ----------
  const mkBerry = () => MD.mkBerry();
  let ballN = 0;
  function mkBall(c) { const m = mesh(lumpy(new THREE.SphereGeometry(0.15, 40, 28), 0.15, 0.03, ++ballN * 1.9), mochi(COL[c])); m.rotation.y = ballN * 2.1; m.scale.set(1, 0.92, 1); return m; }
  const ballX = i => 0.22 - i * 0.3; // 籤上第 i 個食材的位置：由右往左串，右邊露一小截籤尖
  function mkDango(cols) {
    const g = new THREE.Group();
    const st = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.25, 6), toon(0xe8cf9a)); st.rotation.z = Math.PI / 2; st.position.x = -0.1; g.add(st); // 手把朝左，第一顆串在最右邊（2026/12/05 使用者指定）
    g.userData.balls = [];
    (cols || []).forEach((c, i) => addBall(g, c, i));
    return g;
  }
  function addBall(g, c, i) { const b = mkBall(c); b.position.set(ballX(i), 0, 0); g.add(b); g.userData.balls.push(b); pop(b); return b; }
  function mkDaifuku() {
    const g = new THREE.Group();
    const body = mesh(lumpy(new THREE.SphereGeometry(0.33, 48, 32), 0.33, 0.018, 1.3), mochi(0xfdfaf4)); body.scale.set(1, 0.72, 1); body.position.y = 0.2; g.add(body);
    const b = mkBerry(); b.position.set(0.02, 0.43, 0.02); b.scale.setScalar(1.15); g.add(b);
    for (let i = 0; i < 9; i++) { const d = mesh(new THREE.SphereGeometry(0.018, 5, 4), toon(0xffffff), false); const a = i * 0.7; d.position.set(Math.cos(a) * 0.22, 0.34 + (i % 3) * 0.02, Math.sin(a) * 0.2); g.add(d); }
    return g;
  }
  function mkBowl() { // 茶碗（樂燒風）＋抹茶液面＋泡沫
    const g = new THREE.Group(); g.add(MD.chawan());
    const surf = mesh(new THREE.CircleGeometry(0.31, 40), new THREE.MeshPhysicalMaterial({ color: 0x9b7a50, roughness: 0.35, clearcoat: 0.6, bumpMap: MD.bubbleBump(), bumpScale: 0.4 }), false); surf.rotation.x = -Math.PI / 2; surf.position.y = 0.2; surf.visible = false; g.add(surf); g.userData.surf = surf;
    const foam = new THREE.Group(); g.add(foam); g.userData.foam = foam; const fm = new THREE.MeshPhysicalMaterial({ color: 0xd4e6a2, roughness: 0.7, sheen: 0.6, sheenColor: new THREE.Color(0xffffff) });
    for (let i = 0; i < 26; i++) { const f = mesh(new THREE.SphereGeometry(0.03 + (i % 3) * 0.008, 8, 6), fm, false); const a = i * 2.4, r = Math.sqrt(i / 26) * 0.27; f.position.set(Math.cos(a) * r, 0.205, Math.sin(a) * r); f.scale.y = 0.35; f.visible = false; foam.add(f); }
    return g;
  }
  const mkWhisk = () => MD.chasen();

  // ---------- 遊戲狀態 ----------
  const G = {
    t: 0, money: 0, served: 0, angry: 0, over: false, paused: false, started: false,
    board: null,       // {kind:'skewer'|'daifuku', ...}
    grill: GRILL_N === 3 ? [null, null, null] : [null, null],
    tea: null,         // {stage:0 碗,1 粉,2 水, foam:0..1}
    cust: [null, null, null], nextCust: 2, combo: 0,
    maxTower: 0, falls: 0, made: 0, treats: 0, kmade: 0,
  };
  window.__wg3 = G; G._sky = () => room.mix(); G._resize = () => resize(); G._caseScale = () => caseG.scale.x; G._lblMinY = () => Math.min(...frontLabels.map(m => new THREE.Box3().setFromObject(m).min.y)); G._lblN = () => frontLabels.length; G._sv = SV; G._nslots = () => caseSlots.length; G._end = () => { G.t = DAY_LEN; G.cust.forEach(c => { if (c) c.st = 'done'; }); }; G._case = () => caseSlots.filter(c => c.item).map(c => c.item.kind); G._clearCase = () => caseSlots.forEach(c => { if (c.item) { scene.remove(c.item.o); c.item = null; } }); G._toCase = (o, k, e) => toCase(o, k, e); G._MD = MD; G._scene = scene; G._ri = () => ({ calls: renderer.info.render.calls, tri: renderer.info.render.triangles });

  // ---------- 動畫小工具 ----------
  const tweens = [];
  function tween(dur, fn, done) { tweens.push({ t: 0, dur, fn, done }); }
  function pop(o) { const s0 = o.scale.clone(); tween(0.22, k => { const e = 1 + Math.sin(k * Math.PI) * 0.35; o.scale.set(s0.x * e, s0.y * (2 - e) * 1, s0.z * e); }, () => o.scale.copy(s0)); }
  // 2026/12/06 使用者看三版動畫選 C（取代原本的 B）：像手拿著走弧線——先拿起來、微微傾斜走弧線、輕放下去彈一下。沒有水平直直滑的那一段
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  function liftAt(out, a, b, hi, k) {
    const L = Math.max(0.3, hi - Math.max(a.y, b.y)), y0 = a.y + L * 0.3, y1 = b.y + L * 0.35;
    if (k < 0.16) out.set(a.x, a.y + (y0 - a.y) * ease(k / 0.16), a.z);
    else if (k < 0.82) { const t = ease((k - 0.16) / 0.66), arc = Math.max(0.18, hi + L * 0.1 - (y0 + y1) / 2); out.set(a.x + (b.x - a.x) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * arc, a.z + (b.z - a.z) * t); }
    else { const t = (k - 0.82) / 0.18; out.set(b.x, y1 + (b.y - y1) * ease(Math.min(1, t / 0.7)), b.z); }
  }
  // 拿在手上的傾斜、放大、落下時壓扁彈回。只在畫那一格時套上、畫完還原，不會跟各處自己改的大小和角度打架
  const poses = [];
  function carry(o, a, b, hi, k, land) {
    liftAt(o.position, a, b, hi, k);
    const dir = Math.sign(b.x - a.x) || 1; let r, s = 1, q = 0;
    if (k < 0.16) { const t = ease(k / 0.16); r = 0.12 * t; s = 1 + 0.06 * t; }
    else if (k < 0.82) { const t = ease((k - 0.16) / 0.66), w = Math.sin(t * Math.PI); r = 0.12 - 0.34 * t - 0.08 * w; s = 1.06 + 0.06 * w; }
    else { const t = (k - 0.82) / 0.18; r = -0.22 * (1 - ease(Math.min(1, t / 0.7))); s = 1 + 0.06 * (1 - Math.min(1, t / 0.7)); if (t > 0.7 && land !== false) q = Math.sin((t - 0.7) / 0.3 * Math.PI) * 0.14; }
    if (k < 1) poses.push([o, r * dir, s, q]);
  }
  const flyDur = d => Math.max(0.6, (d || 0.35) * 1.7);
  function flyTo(o, to, dur, done, arc) {
    const from = o.position.clone(), lift = arc == null ? 0.55 : Math.max(0.3, arc * 0.6), hi = Math.max(from.y, to.y) + lift;
    tween(flyDur(dur), k => carry(o, from, to, hi, k), done);
  }
  // 湯匙、勺子、鍋鏟真的去舀：從碗裡提起 → 移到目標上方 → 傾斜倒下（pour 這時才讓東西出現）→ 放回碗裡（2026/12/06 使用者要求）
  let utN = 0;
  function utensilTo(stG, to, pour, done) {
    let u = null; if (stG) stG.traverse(o => { if (!u && o.userData.ut) u = o; });
    if (!u || u.userData.anim) { if (pour) pour(); if (done) done(); return false; }
    u.userData.anim = true; utN++;
    const par = u.parent, p0 = u.position.clone(), q0 = u.quaternion.clone();
    scene.attach(u); const w0 = u.position.clone(), qw = u.quaternion.clone();
    const tgt = to.clone().add(new THREE.Vector3(-0.1, 0.34, 0.02)), hi = Math.max(w0.y, tgt.y) + 0.4, tq = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
    let poured = false; const p = new THREE.Vector3();
    tween(1.05, k => {
      let tilt = 0;
      if (k < 0.62) liftAt(p, w0, tgt, hi, k / 0.62);
      else if (k < 0.78) { p.copy(tgt); tilt = Math.sin((k - 0.62) / 0.16 * Math.PI / 2); if (!poured && k > 0.7) { poured = true; if (pour) pour(); } }
      else { const e = (k - 0.78) / 0.22; p.lerpVectors(tgt, w0, ease(e)); p.y += Math.sin(e * Math.PI) * 0.25; tilt = 1 - e; }
      u.position.copy(p); u.quaternion.copy(qw).premultiply(tq.setFromAxisAngle(Z, -0.85 * tilt));
    }, () => { if (!poured && pour) pour(); par.add(u); u.position.copy(p0); u.quaternion.copy(q0); u.userData.anim = false; utN--; if (done) done(); });
    return true;
  }
  function shake(o) { const b = o.position.clone(); tween(0.3, k => { o.position.x = b.x + Math.sin(k * 30) * 0.06 * (1 - k); }, () => o.position.copy(b)); }

  // ---------- 加熱進度條（2026/12/06：所有加熱的東西上方都有，跟居酒屋本店一樣看得出快好、剛好、快焦）----------
  const cbars = [];
  function cbar(o, dy) {
    const e = el('div', 'cbar', barLayer); e.innerHTML = '<i class="z"></i><i class="pz"></i><i class="f"></i><i class="n"></i>';
    const b = { o, e, dy: dy == null ? 0.55 : dy, z: e.children[0], pz: e.children[1], f: e.children[2], n: e.children[3], cls: '' };
    const cls = c => { if (b.cls !== c) { b.cls = c; e.className = 'cbar ' + c; } };
    // t：已加熱秒數；a～b：可以拿的時間（b 之後燒焦，b ≥ 900 表示不會焦）；per：完美時間
    b.set = (t, a, bb, per) => {
      const span = bb < 900 ? bb * 1.12 : a * 1.6, pc = v => Math.max(0, Math.min(100, v / span * 100)) + '%';
      b.z.style.left = pc(a); b.z.style.width = 'calc(' + pc(Math.min(bb, span)) + ' - ' + pc(a) + ')';
      if (per) { b.pz.style.display = 'block'; b.pz.style.left = pc(per[0]); b.pz.style.width = 'calc(' + pc(Math.min(per[1], span)) + ' - ' + pc(per[0]) + ')'; } else b.pz.style.display = 'none';
      b.f.style.width = pc(t); b.n.style.left = pc(t); cls(t < a ? 'raw' : t <= bb ? 'ok' : 'burn');
    };
    // 手動進度（攪拌、炙燒、浸糖衣）：v 0～1，zone＝綠色範圍
    b.setP = (v, zone) => { const pc = x => Math.max(0, Math.min(100, x * 100)) + '%'; if (zone) { b.z.style.left = pc(zone[0]); b.z.style.width = 'calc(' + pc(zone[1]) + ' - ' + pc(zone[0]) + ')'; } else b.z.style.width = '0'; b.pz.style.display = 'none'; b.f.style.width = pc(v); b.n.style.left = pc(v); cls(zone ? (v < zone[0] ? 'raw' : v <= zone[1] ? 'ok' : 'burn') : 'ok'); };
    b.remove = () => { const i = cbars.indexOf(b); if (i >= 0) cbars.splice(i, 1); e.remove(); };
    cbars.push(b); return b;
  }
  const shown = o => { for (let x = o; x; x = x.parent) { if (!x.visible) return false; if (x === scene) return true; } return false; };
  function placeBars() {
    const w = new THREE.Vector3();
    cbars.forEach(b => {
      if (!shown(b.o)) { b.e.style.display = 'none'; return; }
      b.o.getWorldPosition(w); w.y += b.dy; const [x, y] = screenOf(w); b.e.style.display = 'block'; b.e.style.left = x + 'px'; b.e.style.top = y + 'px';
    });
  }
  // ---------- HTML 介面 ----------
  const hud = el('div', 'wg-hud', root);
  hud.innerHTML = '<span class="pill" id="wgT"></span><span class="pill" id="wgM"></span><span class="pill" id="wgS"></span>';
  const bubLayer = el('div', 'wg-bubs', root);
  const barLayer = el('div', 'wg-cbars', root);
  let obsC = null, obsT = 0; // 客人菜單要避開的上方按鈕位置（暫存）
  const fx = el('div', 'wg-fx', root);
  const hint = el('div', 'wg-hint', root);
  const toastE = el('div', 'wg-toast', root);
  const finger = createFinger(root, el);
  const book = el('div', 'wg-book', root); book.style.display = 'none';
  const P = (t, ...x) => '<p>' + L(t, ...x) + '</p>';
  book.innerHTML = `<div class="card"><h3>📖 ${L('做法')}</h3>
    ${P('<b>三色糰子</b>：點竹籤 → 依序點粉・白・綠 → 點作業板完成')}
    ${P('<b>醬油糰子</b>：竹籤 → 白白白 → 點作業板放上炭火 → 烤到金黃（閃光）時點它，沾醬完成')}
    ${P('<b>草莓大福</b>：點餅皮 → 紅豆餡 → 草莓 → 連點作業板 3 下包起來')}
    ${P('<b>抹茶</b>：點茶席放碗 → 抹茶粉 → 熱水 → 手指在碗上<b>左右來回刷</b>到起泡')}
    ${P('做好的會進展示櫃；<b>點展示櫃裡的和菓子</b>交給點它的客人。放太久麻糬會變硬、抹茶會變涼（只賣半價）。')}
    ${P('<b>自由創作</b>：任何食材都能往作業板上疊（越高越晃，太高會倒）；竹籤想串多長就多長；餅皮開頭包別的東西＝神秘大福。「隨便做！」的客人什麼菓子都收，創作品越誇張越值錢。沒人點的創作品就當招待送給等最久的客人，可以讓他多等一下。')}
    <div id="wgBookNew"></div>
    <button data-x="book">${L('知道了')}</button></div>`;
  // 點做法卡片外面的空白處＝按「知道了」
  book.setAttribute('data-close', L('點空白處關閉'));
  book.addEventListener('click', e => { if (e.target === book) book.querySelector('button[data-x=book]').click(); });
  const endE = el('div', 'wg-end', root); endE.style.display = 'none';
  const startE = el('div', 'wg-end', root);
  function startHTML() {
    return `<div class="card"><h2>🍡 ${L('和果子屋')}　<small>${L('第 {0} 天', SV.day)}</small></h2>
      ${P('客人在展示櫃後面點單，你在工作台親手做：串糰子、烤醬油糰子、包大福、刷抹茶。')}
      ${P('作業板是<b>自由</b>的：什麼都能疊、什麼都能串、什麼都能包。「隨便做！」的客人什麼菓子都收，怪東西越誇張越值錢，沒人要就當招待送人～')}
      ${P('商店可以買新的和菓子，每種新商品都會多出一間新廚房（左邊按鈕切換），也能自己決定上架或下架～')}
      <button data-x="go">${L('開店')}</button> <button data-x="shop" class="sub">🏪 ${L('商店')}</button> <button data-x="book2" class="sub">📖 ${L('做法')}</button> <button data-x="tut" class="sub">🎓 ${L('新手教學')}</button> <a class="sub" href="../../index.html" data-home>${L('主頁')}</a></div>`;
  }
  startE.innerHTML = startHTML();
  const pauseE = el('div', 'wg-end', root); pauseE.style.display = 'none'; pauseE.style.zIndex = 7;
  pauseE.innerHTML = `<div class="card"><h2>⏸ ${L('暫停中')}</h2><button data-x="resume">${L('繼續')}</button> <button data-x="book2" class="sub">📖 ${L('做法')}</button> <button data-x="tune" class="sub" style="display:none">🧩 介面編輯面板</button> <a class="sub" data-home href="../../index.html">${L('回到主頁')}</a></div>`;
  // ---------- 商店：升級／店員（買了下一次開店生效） ----------
  const shopE = el('div', 'wg-end', root); shopE.style.display = 'none';
  let shopTab = 'menu', shopDirty = false, shopStill = 2; // shopStill：商店開著時還要補畫幾格
  function menuRows() {
    return BASE.concat(PRODUCTS.map(p => p.k)).map(k => {
      const p = PROD[k], base = !p, own = base || SV.own[k], off = !!SV.off[k], kit = p ? KITS.find(x => x.id === p.kit) : null;
      const sell = L('售價 ¥{0}', PRICE[k]);
      const sub = base ? L('主廚房') + '・' + sell : kit.e + ' ' + L(kit.n) + '・' + sell + '<br>' + L(p.d);
      const state = own ? (off ? `<span class="offt">${L('下架中，客人不會點')}</span>` : `<span class="ont">${L('上架中')}</span>`) : '';
      const btn = own ? `<button data-x="offt" data-k="${k}" class="${off ? '' : 'sub'}">${off ? L('重新上架') : L('暫時下架')}</button>` : `<button data-x="buyp" data-k="${k}" ${WAL.get() < p.price ? 'disabled' : ''}>¥${p.price.toLocaleString()}</button>`;
      return `<div class="row"><div class="ic">${icons[k] ? `<img src="${icons[k]}" alt="">` : '🍡'}</div><div class="tx"><b>${L(base ? NAME[k] : (p.full || p.n))}</b> ${state}<br><small>${sub}</small></div>${btn}</div>`;
    }).join('');
  }
  function shopHTML() {
    let list;
    if (shopTab === 'menu') list = menuRows();
    else {
      const rows = shopTab === 'up'
        ? UPG.map(u => ({ k: u.k, e: u.e, n: L(u.n), d: u.d, p: u.p, lv: U[u.k], t: 'up' }))
        : STAFF.map(st => ({ k: st.k, img: st.img, n: L('{0}（{1}）', L(st.n), L(st.role)), d: st.d, p: st.p, lv: SV.staff[st.k], t: 'st' }));
      list = rows.map(r => {
        const max = r.lv >= r.p.length, price = max ? 0 : r.p[r.lv];
        return `<div class="row"><div class="ic">${r.img ? `<img src="../../img/${r.img}.webp" alt="">` : r.e}</div>
          <div class="tx"><b>${r.n}</b> <span class="lv">${'●'.repeat(r.lv)}${'○'.repeat(r.p.length - r.lv)}</span><br><small>${max ? L('已經是最高等級') : (r.t === 'st' && r.lv ? '⬆️ ' : '') + L(r.d[r.lv])}</small>${r.t === 'st' && r.lv ? `<div class="duty">${[[0, '上班'], [1, '休假']].map(([v, n]) => `<button data-x="duty" data-k="${r.k}" data-v="${v}" class="${SV.rest[r.k] === v ? '' : 'sub'}">${L(n)}</button>`).join('')}</div>` : ''}</div>
          ${max ? '<span class="max">MAX</span>' : `<button data-x="buy" data-t="${r.t}" data-k="${r.k}" ${WAL.get() < price ? 'disabled' : ''}>¥${price.toLocaleString()}</button>`}</div>`;
      }).join('');
    }
    return `<div class="card shop"><h3>🏪 ${L('商店')} <span class="wal">💰 ¥${WAL.get().toLocaleString()}</span></h3>
      <div class="tabs"><button data-x="stab" data-t="menu" class="${shopTab === 'menu' ? 'on' : ''}">🍡 ${L('菜單')}</button><button data-x="stab" data-t="up" class="${shopTab === 'up' ? 'on' : ''}">⬆️ ${L('升級')}</button><button data-x="stab" data-t="st" class="${shopTab === 'st' ? 'on' : ''}">🙋 ${L('店員')}</button></div>
      <div class="list">${list}</div>
      <p class="note">${L('買了的東西下一次開店生效')}</p><button data-x="shopx">${L('關閉')}</button></div>`;
  }
  function openShop() {
    const old = shopE.querySelector('.card'), keep = old ? old.scrollTop : 0;
    shopE.innerHTML = shopHTML(); shopE.style.display = 'flex';
    const nl = shopE.querySelector('.card'); if (nl && keep) nl.scrollTop = keep;
  }
  const entry = new URLSearchParams(location.search);
  const ctl = el('div', 'wg-ctl', root);
  ctl.innerHTML = `<button data-x="book">📖</button><button data-x="pause">⏸ ${L('暫停')}</button>`;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-x]'); if (!b) return; const x = b.dataset.x;
    if (x === 'go') { startE.style.display = 'none'; G.started = true; if (!SV.tut && (!opt.test || opt.tutauto)) startTut(false); }
    if (x === 'tut') { startE.style.display = 'none'; G.started = true; startTut(true); }
    if (x === 'tutnext') tutNext();
    if (x === 'tutskip') tutEnd(true);
    if (x === 'kit') { if (!G.started || G.paused || G.over || G.tut) return; if (KT.set(b.dataset.k)) renderKits(); }
    if (x === 'buyp') {
      const k = b.dataset.k, p = PROD[k]; if (!p || SV.own[k] || WAL.get() < p.price) return;
      const had = PRODUCTS.some(q => q.kit === p.kit && SV.own[q.k]);
      WAL.add(-p.price); SV.own[k] = 1; saveSV(); shopDirty = true; openShop();
      toast(had ? '買好了！下次開店就能做' : '買好了！下次開店會多一間「{0}」', L(KITS.find(x => x.id === p.kit).n));
    }
    if (x === 'offt') {
      const k = b.dataset.k;
      if (SV.off[k]) delete SV.off[k];
      else { const rest = BASE.concat(PRODUCTS.filter(p => SV.own[p.k]).map(p => p.k)).filter(q => q !== k && !SV.off[q]); if (!rest.length) return toast('至少要留一道菜在菜單上'); SV.off[k] = 1; }
      saveSV(); shopDirty = true; openShop();
    }
    if (x === 'book2') { book.style.display = 'flex'; }
    // 從遊戲的開店前畫面直接開商店／做法（網址帶 shop=1／book=1）：關掉就整個回外層，不重新整理、不露出 3D 店自己的開店卡
    if (opt.ingame && ((x === 'shopx' && entry.has('shop')) || (x === 'book' && entry.has('book') && book.style.display !== 'none'))) { try { parent.postMessage({ type: 'wg3x' }, location.origin); } catch (_) {} return; }
    if (x === 'book') { const on = book.style.display === 'none'; book.style.display = on ? 'flex' : 'none'; G.paused = on ? G.started : pauseE.style.display !== 'none'; }
    if (x === 'tune') { if (canTune()) editTune(); }
    if (x === 'pause') { if (!G.started || G.over || G.tut) return; G.paused = true; showPause(); }
    if (x === 'resume') { G.paused = false; pauseE.style.display = 'none'; }
    if (x === 'again') { location.reload(); }
    // 打烊分享圖由遊戲本體畫（index.html 的 shareDay），這裡只把今天的成績傳出去
    if (x === 'share') shareOut(false);
    if (x === 'shop') openShop();
    if (x === 'stab') { shopTab = b.dataset.t; openShop(); }
    if (x === 'duty') {
      const k = b.dataset.k, v = +b.dataset.v; if (!SV.staff[k] || SV.rest[k] === v) return;
      SV.rest[k] = v; saveSV(); shopDirty = true; openShop(); toast(v ? '下次開店起休假' : '下次開店回來上班');
    }
    if (x === 'buy') {
      const isUp = b.dataset.t === 'up', k = b.dataset.k, def = (isUp ? UPG : STAFF).find(d => d.k === k), lv = isUp ? U[k] : SV.staff[k];
      if (!def || lv >= def.p.length || WAL.get() < def.p[lv]) return;
      WAL.add(-def.p[lv]); if (isUp) U[k] = lv + 1; else SV.staff[k] = lv + 1; saveSV(); shopDirty = true;
      openShop(); toast(isUp ? '買好了！下次開店生效' : '雇用成功！下次開店就會來上班');
    }
    if (x === 'shopx') {
      shopE.style.display = 'none';
      if (shopDirty && !G.started) { location.reload(); return; } // 開店前買的：重新整理就生效
      if (G.over) endE.innerHTML = endHTML();
    }
  });

  // 暫停：遊戲裡開的交給遊戲本體畫（跟其他店同一套暫停卡、設定、銀行）；單獨開頁面測試時才用自己的小卡
  function showPause() {
    const up = (() => { try { return opt.ingame && parent !== window && parent.wgPause ? parent : null; } catch (e) { return null; } })();
    if (!up) { pauseE.querySelector('[data-x=tune]').style.display = canTune() ? '' : 'none'; pauseE.style.display = 'flex'; return; }
    let bg = ''; try { renderer.render(scene, camera); bg = canvas.toDataURL('image/jpeg', 0.7); } catch (e) {}
    up.wgPause({ bg, canTune: canTune(), toast: s => toast(s), resume: () => { G.paused = false; }, tune: () => { pauseE.style.display = 'flex'; editTune(showPause) } });
  }
  function toast(t, ...a) { toastE.textContent = L(t, ...a); toastE.classList.remove('on'); void toastE.offsetWidth; toastE.classList.add('on'); }
  const v3 = new THREE.Vector3();
  function screenOf(p) { v3.copy(p).project(camera); const r = canvas.getBoundingClientRect(); return [(v3.x + 1) / 2 * r.width, (1 - v3.y) / 2 * r.height]; }
  screenOf.event = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function floatText(t, p, cls, ...a) { const [x, y] = screenOf(p); const d = el('div', 'ft ' + (cls || ''), fx); d.textContent = L(t, ...a); d.style.left = x + 'px'; d.style.top = y + 'px'; setTimeout(() => d.remove(), 1100); }

  // 和菓子小圖（點單泡泡用）：用同一個 renderer 先算好四張
  const icons = {};
  function makeIcons() {
    const rt = new THREE.WebGLRenderTarget(128, 128); const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x9a7458, 1.6));
    const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(-2, 4, 3); sc.add(dl); sc.environment = envTex; sc.environmentIntensity = 0.9; rt.texture.colorSpace = THREE.SRGBColorSpace;
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    const mk = { sanshoku: () => { const d = mkDango(['pink', 'white', 'green']); d.rotation.z = -0.5; return d; }, mitarashi: () => { const d = mkDango(['white', 'white', 'white']); glazeDango(d, 1, true); d.rotation.z = -0.5; return d; }, daifuku: () => mkDaifuku(), matcha: () => { const b = mkBowl(); setTea(b, 3, 1); return b; } };
    PRODUCTS.forEach(p => { mk[p.k] = () => KT.mk(p.k, p.k === 'chocobanana' ? { fruit: 'banana', coat: 'choco', sprinkle: true } : { v: p.k === 'kurimanju' ? 'c' : undefined }); });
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
    rt.dispose(); renderer.setClearColor(0x1d100b, 1);
    // 「老闆隨便做」：粉紅麻糬塔＋問號
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
    c.lineWidth = 6; c.strokeStyle = '#3a2416';
    [['#9fc77a', 64, 100, 34], ['#fbf6ec', 64, 70, 28], ['#f6a9bd', 64, 44, 22]].forEach(([f, x, y, r]) => { c.beginPath(); c.ellipse(x, y, r, r * 0.8, 0, 0, 7); c.fillStyle = f; c.fill(); c.stroke(); });
    c.font = 'bold 56px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 8; c.strokeText('?', 100, 34); c.fillStyle = '#ffd54a'; c.fillText('?', 100, 34);
    icons.omakase = cv.toDataURL();
  }

  // ---------- 客人 ----------
  const texCache = {}; const tl = new THREE.TextureLoader();
  function tex(u) { if (!texCache[u]) { texCache[u] = tl.load(u, t => renderer.initTexture(t)); texCache[u].colorSpace = THREE.SRGBColorSpace; } return texCache[u]; }
  charNames.forEach(n => ['ok', 'walk', 'happy', 'worry', 'angry'].forEach(f => CH[n][f] && tex(CH[n][f])));
  // 客人點的菜：主廚房四道（依時間慢慢出現）＋ 已買而且上架中的新商品；下架的不會被點
  function orderPool() {
    const base = BASE.filter(k => !SV.off[k]), prod = PRODUCTS.filter(p => SV.own[p.k] && !SV.off[p.k]).map(p => p.k);
    const out = base.slice(0, Math.max(1, Math.min(base.length, 2 + Math.floor(G.t / 25)))).concat(prod);
    return out.length ? out : ['sanshoku'];
  }
  function spawn() {
    const free = [0, 1, 2].filter(i => !G.cust[i]); if (!free.length || !charNames.length) return;
    const used = G.cust.filter(Boolean).map(c => c.name);
    const pool = charNames.filter(n => used.indexOf(n) < 0); const name = pool[Math.floor(rnd() * pool.length)];
    const i = free[Math.floor(rnd() * free.length)];
    const n = rnd() < 0.35 ? 2 : 1; const want = []; const pl = orderPool(); for (let k = 0; k < n; k++) want.push(G.t > 10 && rnd() < 0.2 ? 'omakase' : pl[Math.floor(rnd() * pl.length)]);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 2.8), new THREE.MeshBasicMaterial({ toneMapped: false, color: 0xf6ddc6, map: tex(CH[name].walk), transparent: true, alphaTest: 0.4 }));
    m.scale.setScalar(TN.cust.s); m.position.set(-7, custY(), custZ()); m.rotation.x = -0.12; scene.add(m);
    const b = el('div', 'bub', bubLayer);
    const c = { name, i, m, b, want, got: [], pat: PATIENCE, st: 'walk', face: 'walk', anim: 0, br: rnd() * 6.28 };
    G.cust[i] = c; drawBub(c);
  }
  // 客人離場：模型的形狀與材質清掉（立繪貼圖留著重複用）
  // 等餐時的呼吸：腳不動、身體微微起伏；耐心快沒時變快。dt=0（暫停）就停住
  function breathe(c, dt, period) { c.br += dt * 6.2832 / period; const s = TN.cust.s, k = 0.006 * (1 - Math.cos(c.br)); c.m.scale.y = s * (1 + k); c.m.position.y = custY() + 1.4 * s * k; }
  function dropCust(c) { scene.remove(c.m); c.m.geometry.dispose(); c.m.material.dispose(); c.b.remove(); if (c.sy) c.sy.remove(); }
  function drawBub(c) {
    c.sz = null;
    const old = c.b.querySelector('.pat i'); const w0 = old ? old.style.width : '100%', c0 = old ? old.style.background : '';
    c.b.innerHTML = `<div class="ord"><div class="row">${c.want.map((w, k) => `<span class="${c.got[k] ? 'done' : ''}"><img src="${icons[w]}" alt="${L(NAME[w])}"><em>${L(NAME[w])}</em></span>`).join('')}</div><div class="pat"><i style="width:${w0};background:${c0}"></i></div></div>`;
  }
  function setFace(c, f) { if (c.face === f || !CH[c.name][f]) return; c.face = f; c.m.material.map = tex(CH[c.name][f]); c.m.material.needsUpdate = true; }
  function custLeave(c, happy) {
    c.st = 'leave'; c.m.scale.y = TN.cust.s; c.m.position.y = custY(); setFace(c, happy ? 'happy' : 'angry'); c.b.classList.add('bye');
    setTimeout(() => { setFace(c, 'walk'); c.m.scale.x = TN.cust.s; }, 900);
    setTimeout(() => { if (c.gone) return; c.gone = true; dropCust(c); if (G.cust[c.i] === c) G.cust[c.i] = null; }, 2600);
  }

  // ---------- 製作邏輯：作業板是自由的 ----------
  // 任何食材都能往作業板上放：先放竹籤就是「串」（白玉、紅豆、草莓都能串，想串多長就多長）；
  // 其他就是往上「疊」，想疊多高就疊多高（會晃，太高會倒）。點作業板完成：
  //   串：粉白綠＝三色糰子、白白白＝上炭火做醬油糰子，其他＝創作串；
  //   疊：餅皮開頭會被包起來（剛好餅皮→紅豆→草莓＝草莓大福，其他＝神秘大福，裡面包了什麼客人咬了才知道），
  //       不是餅皮開頭＝創作塔。點「老闆隨便做」的客人什麼菓子都收，創作品越誇張越值錢；沒人點就當招待送給等最久的客人。
  const boardTop = () => S.board.position.clone().add(new THREE.Vector3(0, 0.11, 0));
  // 2026/12/06：糰子串在炭火正中間（第一顆到最後一顆都在炭上），多串時前後排開，不再一串擠在左半邊、凸出炭火外
  const grillPos = k => S.grill.position.clone().add(new THREE.Vector3(0.08, 0.48, GRILL_N === 3 ? -0.24 + k * 0.24 : -0.19 + k * 0.38));
  const PART_H = { pink: 0.27, white: 0.27, green: 0.27, anko: 0.3, berry: 0.3, skin: 0.05, skewer: 0.55 };
  const PART_NAME = { pink: '粉白玉', white: '白白玉', green: '綠白玉', anko: '紅豆餡', berry: '草莓', skin: '餅皮', skewer: '竹籤' };
  function mkPart(k) {
    if (COL[k]) return mkBall(k);
    if (k === 'anko') return MD.ankoLump(0.19);
    if (k === 'berry') { const b = mkBerry(); b.scale.setScalar(1.3); return b; }
    if (k === 'skin') return MD.wrapper(0.42);
    if (k === 'skewer') return MD.flagPick(); // 插在塔頂的竹籤小旗子
  }
  function freeCase() { return caseSlots.findIndex(s => !s.item); }
  function toCase(o, kind, extra) {
    const i = freeCase(); if (i < 0) { toast('展示櫃滿了！先賣掉一些'); return false; }
    const s = caseSlots[i]; s.item = Object.assign({ o, kind, age: 0, stale: false }, extra || {});
    scene.attach(o);
    const dy = kind === 'matcha' ? 0.03 : 0.12; s.item.dy = dy; const to = s.plate.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, dy * TN.case.s, 0));
    // 太高的塔放進櫃子會縮一點，但還是會頂出玻璃（這也是笑點）
    const sc0 = extra && extra.sc ? extra.sc : extra && extra.h ? Math.max(0.55, Math.min(1.18, 1.25 / extra.h)) : 1.18; s.item.sc0 = sc0; const sc = sc0 * TN.case.s;
    const s0 = o.scale.x;
    flyTo(o, to, 0.45, () => { pop(o); }, 1.1);
    tween(flyDur(0.45), k => o.scale.setScalar(s0 + (sc - s0) * k));
    floatText('完成！{0}', to.clone().add(new THREE.Vector3(0, 0.6, 0)), 'ok', extra && extra.title ? L(...[].concat(extra.title)) : L(NAME[kind]));
    return true;
  }
  function newBoard(mode) {
    const o = new THREE.Group(); o.position.copy(boardTop()); benchG.add(o);
    const b = { mode, o, parts: [], h: 0, wrap: 0 };
    if (mode === 'skewer') { const d = mkDango([]); o.add(d); b.d = d; b.stick = d.children[0]; layStick(b); }
    G.board = b; return b;
  }
  // 作業板上的竹籤橫放（2026/12/05 使用者指定，不要改成直放）。位置是使用者看對照圖選的：
  // 靠近玩家 0.3；空籤和一兩顆時籤的中心在板子正中間，串到三顆以上中心固定在右邊 0.03
  function layStick(b) { const n = b.parts.length; b.d.position.set((n < 3 ? 0 : 0.03) - b.stick.position.x, 0.15, 0.3); }
  // 離開作業板進展示櫃前，把籤擺回盤子中央（外層反向補償，畫面上不會跳一下）
  function seatStick(b) { const x = Math.max(0, b.parts.length - 2) * 0.15, p = b.d.position; b.o.position.x += p.x - x; b.o.position.z += p.z; p.set(x, p.y, 0); }
  function addPart(k, st) {
    let b = G.board;
    // 第一次點竹籤：newBoard 已經把籤放上板子，到這裡就結束（往下走會誤判成「點第二次」）
    if (!b) { b = newBoard(k === 'skewer' ? 'skewer' : 'tower'); if (k === 'skewer') return; }
    if (b.wrap) return nope(st, '正在包大福，先包完（點作業板）');
    if (b.mode === 'skewer') {
      if (k === 'skewer') return toast('已經有竹籤了，再點白玉、紅豆或草莓串上去'); // 竹籤筒不晃（2026/12/06 使用者指定）
      if (k === 'skin') return nope(st, '餅皮串不上去啦（´・ω・`）');
      const n = b.parts.length; b.parts.push(k);
      const m = mkPart(k); if (k === 'berry') { m.rotation.z = Math.PI / 2; m.scale.setScalar(1.15); } if (k === 'anko') m.scale.set(0.8, 0.75, 0.8);
      m.position.set(ballX(n), 0, 0); b.d.add(m); b.d.userData.balls.push(m); pop(m);
      // 竹籤跟著變長（球一定串在籤上，不下垂：2026/12/05 使用者指定）
      const len = Math.max(1.25, n * 0.3 + 0.75); b.stick.scale.y = len / 1.25; b.stick.position.x = 0.47 - len / 2;
      layStick(b);
      if (n + 1 === 6) say1('串好長！');
      if (n + 1 === 10) toast('這串已經比作業板長了（笑）');
      if (n + 1 === 15) toast('…可以拿去釣魚了吧');
      return;
    }
    // 往上疊
    const m = mkPart(k); const h = PART_H[k];
    const holder = new THREE.Group(); holder.position.y = b.h + (k === 'skewer' ? 0 : h / 2); holder.add(m); b.o.add(holder);
    holder.userData.k = k; b.parts.push(k); b.h += h;
    holder.position.y += 0.7; const y1 = holder.position.y - 0.7;
    tween(0.18, e => { holder.position.y = y1 + 0.7 * (1 - e) * (1 - e); }, () => { holder.position.y = y1; pop(holder); });
    G.maxTower = Math.max(G.maxTower, b.parts.length);
    const n = b.parts.length;
    if (n === 6) say1('疊好高！');
    if (n >= 9 && rnd() < (n - 8) * 0.14) { setTimeout(collapse, 220); return; }
    if (n === 8) toast('再疊下去會倒喔…（要試試看嗎）');
  }
  function say1(t) { floatText(t, boardTop().add(new THREE.Vector3(0, 1.1 + (G.board ? G.board.h : 0) * 0.6, 0))); }
  function collapse() {
    const b = G.board; if (!b) return; G.board = null; G.falls++;
    toast('轟隆——塔倒了（´；ω；`）');
    b.o.children.slice().forEach((c, i) => {
      scene.attach(c); const from = c.position.clone();
      const to = new THREE.Vector3(from.x + (rnd() - 0.5) * 3.2, BY + 0.12, from.z + 0.2 + rnd() * 0.9);
      const r0 = c.rotation.z, rz = (rnd() - 0.5) * 6;
      tween(0.55 + i * 0.03, k => { c.position.lerpVectors(from, to, k); c.position.y = from.y + (to.y - from.y) * k * k + Math.sin(k * Math.PI) * 0.4; c.rotation.z = r0 + rz * k; },
        () => tween(0.8, k => c.scale.setScalar(1 - k), () => c.removeFromParent()));
    });
    b.o.removeFromParent();
    // 等著的客人都笑出來
    G.cust.forEach(c => { if (c && c.st === 'wait') { setFace(c, 'happy'); c.laugh = 1.4; } });
    const c = G.cust.find(c => c && c.st === 'wait'); if (c) say(c, pick1(['哈哈哈哈哈', '我有錄到！', '老闆你還好嗎（笑）', '這是表演嗎？']));
  }
  function nope(o, msg, ...a) { shake(o); toast(msg, ...a); }
  function tapBoard() {
    const b = G.board; if (!b) return nope(S.board, '作業板是空的：點任何食材放上來');
    if (b.mode === 'skewer') {
      if (!b.parts.length) return nope(S.board, '竹籤上還沒有東西');
      const k = b.parts.join();
      if (k === 'pink,white,green') { G.board = null; seatStick(b); toCase(b.o, 'sanshoku'); return; }
      if (k === 'white,white,white') {
        const gi = G.grill.findIndex(x => !x); if (gi < 0) return nope(S.grill, '炭火上滿了，先把烤好的拿起來');
        G.board = null; const d = b.d; benchG.attach(d); b.o.removeFromParent(); flyTo(d, grillPos(gi), 0.4, null, 0.6); G.grill[gi] = { o: d, t: 0, burnt: false }; return;
      }
      G.board = null; G.made++; seatStick(b);
      toCase(b.o, 'sozo', { parts: b.parts.slice(), mode: 'skewer', h: 0.5, title: b.parts.length >= 6 ? '超長串！' : '創作串' });
      return;
    }
    if (b.parts[0] === 'skin' && b.parts.length > 1 && b.parts.indexOf('skewer') < 0) return wrapTap(b);
    if (b.parts[0] === 'skin' && b.parts.length === 1) return nope(S.board, '餅皮上放點東西再包（紅豆→草莓＝草莓大福）');
    G.board = null; G.made++;
    toCase(b.o, 'sozo', { parts: b.parts.slice(), mode: 'tower', h: b.h, title: b.parts.length >= 6 ? ['{0} 層高塔！', b.parts.length] : '創作和菓子' });
  }
  function wrapTap(b) {
    b.wrap++;
    const k = b.wrap / 3, inner = b.parts.slice(1), H = Math.max(0.3, b.h - 0.05);
    const R = 0.3 + Math.min(0.25, inner.length * 0.03);
    if (!b.wrapM) { b.wrapM = ol(mesh(new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon(0xfdfaf4, { side: THREE.DoubleSide })), 1.04); b.o.add(b.wrapM); }
    b.wrapM.geometry.dispose(); b.wrapM.geometry = new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, Math.PI / 2 - k * Math.PI / 2 * 0.98, Math.PI / 2 + k * Math.PI / 2 * 0.98);
 b.wrapM.scale.set(R + 0.05, H / 2 + 0.05, R + 0.05); b.wrapM.position.y = H / 2;
    pop(b.o);
    floatText(['捏！', '包！', '揉圓！'][b.wrap - 1], boardTop().add(new THREE.Vector3(0, 0.6 + H, 0)));
    if (b.wrap < 3) return;
    G.board = null; const pos = b.o.position.clone(); b.o.removeFromParent();
    if (inner.join() === 'anko,berry') { const o = mkDaifuku(); o.position.copy(pos); benchG.add(o); pop(o); setTimeout(() => toCase(o, 'daifuku'), 300); return; }
    G.made++;
    const o = MD.mkNazo(inner); o.position.copy(pos); benchG.add(o); pop(o);
    setTimeout(() => toCase(o, 'nazo', { parts: inner, h: 0.35 + inner.length * 0.08, title: inner.length >= 5 ? '巨無霸神秘大福！' : '神秘大福' }), 300);
  }
  // ---------- 客人的反應台詞 ----------
  const pick1 = a => a[Math.floor(rnd() * a.length)];
  function react(it, treat) {
    const p = it.parts || [], n = p.length, cnt = k => p.filter(x => x === k).length;
    if (it.kind === 'nazo') {
      if (!n) return '…裡面什麼都沒有';
      if (n >= 5) return '咬了三口還沒咬到底！';
      if (cnt('berry') >= 2) return '咬下去…草莓大爆發！';
      if (p.some(x => COL[x])) return '大福裡面包糰子？！套娃嗎（笑）';
      if (cnt('anko') >= 2) return '紅豆多到滿出來了～';
      if (cnt('skin') >= 1) return '咬開還有一層皮…千層大福？';
      if (p.join() === 'berry') return '只有草莓？清爽派的！';
      return ['咬下去…是{0}！好意外', L(PART_NAME[p[0]])];
    }
    if (it.mode === 'skewer') {
      if (n >= 10) return pick1(['這可以當釣竿了吧', '這串比我的手還長！']);
      if (n >= 6) return '好長一串，吃得完嗎（笑）';
      if (cnt('berry') === n) return '草莓串？！好像不錯耶';
      if (cnt('anko')) return '紅豆也能串？有創意～';
      if (new Set(p).size === 1 && n >= 3) return '清一色！胡了！';
      if (p.join() === 'green,white,pink') return '三色糰子…倒過來？';
      return pick1(['這配色很有個性', '老闆今天心情很好喔']);
    }
    if (n >= 10) return '這是和菓子還是建築物？';
    if (n >= 6) return pick1(['這要從哪裡下口…（先拍照）', '好高！我要上傳限動']);
    if (p[n - 1] === 'skewer') return '上面還插了旗子（笑）';
    if (cnt('berry') >= 3) return '草莓派對～！';
    if (n === 1) return ['就…一顆{0}？', L(PART_NAME[p[0]])];
    return pick1(['看起來…很有個性', '這是藝術，我收下了', treat ? '欸？送我的嗎！' : '驚喜！就是這種感覺']);
  }
  function say(c, t) {
    if (!c.sy) c.sy = el('div', 'say', bubLayer);
    c.sy.textContent = L(...[].concat(t)); c.sy.classList.remove('on'); void c.sy.offsetWidth; c.sy.classList.add('on');
    clearTimeout(c.syT); c.syT = setTimeout(() => c.sy && c.sy.classList.remove('on'), 2800);
  }
  function glazeDango(d, k, sauce) {
    d.userData.balls.forEach(b => {
      const c = new THREE.Color(COL.white).lerp(new THREE.Color(0xe8b060), Math.min(1, k)).lerp(new THREE.Color(0x2a1a12), Math.max(0, k - 1.4));
      if (sauce) c.set(0xecd09c);
      const had = b.material.map; b.material = b.material.clone(); b.material.color.copy(c);
      if (!had && (k > 0.45 || sauce)) { b.material.map = charMap(); b.material.needsUpdate = true; }
      if (sauce) glazeShell(b);
    });
  }
  function tapGrill(hitObj) {
    let gi = G.grill.findIndex(g => g && isAnc(g.o, hitObj));
    if (gi < 0) gi = G.grill.findIndex(g => g && g.t >= 4 && !g.burnt); // 點到炭火本身：先拿可以起鍋的
    if (gi < 0) { if (G.grill.some(Boolean)) toast('還沒烤好，等它變金黃'); else nope(S.grill, '要先串三顆白糰子，再點作業板放上來'); return; }
    const g = G.grill[gi];
    if (g.burnt) { G.grill[gi] = null; if (g.bar) g.bar.remove(); flyTo(g.o, S.trash.position.clone().add(new THREE.Vector3(0, 0.6, 0)), 0.4, () => g.o.removeFromParent()); toast('烤焦了，丟掉～'); return; }
    if (g.t < 4) { toast('還沒烤好，等它變金黃'); shake(g.o); return; }
    G.grill[gi] = null; if (g.bar) g.bar.remove(); const o = g.o;
    flyTo(o, S.sauce.position.clone().add(new THREE.Vector3(0, 0.35, 0)), 0.3, () => { glazeDango(o, 1, true); pop(o); const tryCase = () => { if (!toCase(o, 'mitarashi')) setTimeout(tryCase, 1500); }; setTimeout(tryCase, 250); }, 0.5);
  }
  function setTea(bw, stage, foam) {
    const s = bw.userData.surf; s.visible = stage >= 1;
    s.material = s.material.clone();
    s.material.color.set(stage === 1 ? 0x7aa34a : stage >= 2 ? new THREE.Color(0x5f8a33).lerp(new THREE.Color(0xb9d77a), foam || 0) : 0x9b7a50);
    s.position.y = stage === 1 ? 0.1 : 0.2; s.scale.setScalar(stage === 1 ? 0.55 : 1); // 粉要在碗裡面
    bw.userData.foam.children.forEach((f, i) => f.visible = stage >= 2 && i < (foam || 0) * 26);
  }
  function tapTea(act) {
    const t = G.tea;
    if (act === 'tea') {
      if (!t) { const o = mkBowl(); o.position.copy(S.tea.position); o.position.y += 0.02; benchG.add(o); pop(o); G.tea = { o, stage: 0, foam: 0 }; return; }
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
    if (!whisk) { whisk = mkWhisk(); benchG.add(whisk); }
    whisk.visible = true; t.brushed = true;
    const r = canvas.getBoundingClientRect(); const dx = wLast == null ? 0 : (px - wLast) / r.width; wLast = px;
    const dir = Math.sign(dx);
    if (Math.abs(dx) > 0.002) { wAcc += Math.abs(dx); if (dir && dir !== wDir) { if (wAcc > 0.02) { t.foam = Math.min(1, t.foam + 0.09); setTea(t.o, 2, t.foam); } wDir = dir; wAcc = 0; } }
    whisk.position.copy(t.o.position).add(new THREE.Vector3(Math.sin(performance.now() / 60) * 0.12 * (wAcc > 0 ? 1 : 0.3), 0.18, 0));
    if (t.foam >= 1) {
      whisk.visible = false; floatText('起泡了！', t.o.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 'ok');
      const o = t.o; t.done = true; const tryCase = () => { if (toCase(o, 'matcha')) { if (G.tea && G.tea.o === o) G.tea = null; } else setTimeout(tryCase, 1500); }; setTimeout(tryCase, 350);
    }
  }
  function isAnc(a, o) { while (o) { if (o === a) return true; o = o.parent; } return false; }
  function tapCase(i) { return deliver(i, false); }
  // auto＝店員小春代送：只送客人點名的正規和菓子，不送創作品、不交「隨便做」、不招待、不跳錯誤提示
  function deliver(i, auto) {
    const s = caseSlots[i]; if (!s.item) return auto ? false : nope(s.plate, '這格是空的');
    const it = s.item, k = it.kind, art = k === 'sozo' || k === 'nazo';
    if (auto && art) return false;
    let best = null, bk = -1;
    // 先給指名點這樣菓子的客人；沒有才給點「隨便做！」的客人（什麼菓子都收，2026/12/08）
    const find = want => G.cust.forEach(c => { if (!c || c.st !== 'wait') return; const j = c.want.findIndex((w, q) => w === want && !c.got[q]); if (j >= 0 && (!best || c.pat < best.pat)) { best = c; bk = j; } });
    find(k); if (!best && !auto) find('omakase');
    let treat = false;
    if (!best && art) { // 沒人點創作品：當招待送給等最久的客人
      G.cust.forEach(c => { if (c && c.st === 'wait' && (!best || c.pat < best.pat)) best = c; });
      treat = !!best;
    }
    if (!best) return auto ? false : (art ? nope(it.o, '現在沒有客人可以送') : nope(it.o, '現在沒有客人點{0}', L(NAME[k])));
    s.item = null;
    flyTo(it.o, best.m.position.clone().add(new THREE.Vector3(0, -0.1, 0.4)), 0.4, () => scene.remove(it.o), 0.9);
    const head = best.m.position.clone().add(new THREE.Vector3(0, 0.6, 0.6));
    if (treat) {
      best.pat = Math.min(PATIENCE, best.pat + 16); G.treats++;
      setFace(best, 'happy'); best.laugh = 1.6; say(best, react(it, true));
      floatText('招待！耐心回復', head, 'ok'); return true;
    }
    best.got[bk] = 1;
    let pay;
    if (art) { const n = (it.parts || []).length; pay = Math.min(700, 90 + n * 35 + (n >= 6 ? 120 : 0)) * PMUL; say(best, react(it)); setFace(best, 'happy'); best.laugh = 1.4; }
    else pay = PRICE[k] * PMUL * (it.q == null ? 1 : [0.6, 1, 1.35][it.q]) * (it.stale ? 0.5 : 1) * (1 + Math.max(0, best.pat / PATIENCE - 0.5) * 0.4);
    if (art && it.stale) pay *= 0.5;
    pay = Math.round(pay);
    G.money += pay;
    floatText(it.stale ? (k === 'matcha' ? '（涼了）+¥{0}' : BASE.indexOf(k) >= 0 ? '（變硬）+¥{0}' : '（放太久）+¥{0}') : it.q === 2 ? '✨ 極品 +¥{0}' : '+¥{0}', head, it.stale ? 'meh' : 'money', pay);
    drawBub(best);
    if (best.got.filter(Boolean).length === best.want.length) { G.served++; G.combo++; best.st = 'done'; setTimeout(() => custLeave(best, true), art ? 1600 : 0); }
    return true;
  }

  // ---------- 店員（商店雇用：小春看店、阿誠做菓子） ----------
  const staffM = {};
  STAFF.forEach((st, j) => {
    if (!SV.staff[st.k] || SV.rest[st.k]) return;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 2.55), new THREE.MeshBasicMaterial({ toneMapped: false, color: 0xf6ddc6, map: tex('../../img/' + st.img + '.webp'), transparent: true, alphaTest: 0.4 }));
    m.position.set(j ? 5.0 : -4.85, 1.28, -1.75); m.rotation.x = -0.12; scene.add(m);
    staffM[st.k] = { m, cd: 2 + j * 3, lv: SV.staff[st.k], hop: 0, name: st.n };
  });
  function hop(sm) { sm.hop = 0.35; }
  function staffSay(sm, t) { floatText(t, sm.m.position.clone().add(new THREE.Vector3(sm === staffM.girl ? 0.9 : -0.9, 1.0, 0.5)), 'ok'); }
  function stepStaff(dt) {
    const g = staffM.girl;
    if (g) {
      g.cd -= dt;
      if (g.cd <= 0) { g.cd = g.lv >= 2 ? 2 : 3.6; for (let i = 0; i < caseSlots.length; i++) if (deliver(i, true)) { hop(g); break; } }
    }
    const b = staffM.boy;
    if (b) {
      b.cd -= dt;
      if (b.cd <= 0) {
        b.cd = b.lv >= 2 ? 6.5 : 11;
        const need = [];
        G.cust.forEach(c => { if (c && c.st === 'wait') c.want.forEach((w, q) => { if (!c.got[q] && (w === 'sanshoku' || w === 'mitarashi' || w === 'daifuku' || (PROD[w] && SV.own[w]))) need.push(w); }); });
        const have = caseSlots.filter(x => x.item).map(x => x.item.kind);
        const k = need.find(w => { const i = have.indexOf(w); if (i >= 0) { have.splice(i, 1); return false; } return true; });
        if (k && freeCase() >= 0) {
          let o;
          if (PROD[k]) { o = KT.mk(k, k === 'chocobanana' ? { fruit: 'banana', coat: 'choco', sprinkle: true } : { v: k === 'kurimanju' ? 'c' : undefined }); o.userData = {}; b.cd = b.lv >= 2 ? 9 : 15; } // 新廚房的菜：阿誠做得慢一點、品質普通（2026/12/08 玩家反映店員不幫忙）
          else if (k === 'daifuku') o = mkDaifuku(); else { o = mkDango(k === 'sanshoku' ? ['pink', 'white', 'green'] : ['white', 'white', 'white']); if (k === 'mitarashi') glazeDango(o, 1, true); }
          o.position.copy(b.m.position).add(new THREE.Vector3(-0.5, 0.1, 0.7)); scene.add(o); toCase(o, k, PROD[k] ? { q: 1, sc: PROD[k].sc } : undefined);
          staffSay(b, '阿誠：做好了！'); hop(b);
        } else b.cd = 2;
      }
    }
    for (const k in staffM) { const sm = staffM[k]; if (sm.hop > 0) { sm.hop = Math.max(0, sm.hop - dt); sm.m.position.y = 1.28 + Math.sin((0.35 - sm.hop) / 0.35 * Math.PI) * 0.14; } }
  }

  // ---------- 輸入 ----------
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const kmode = KT.cur() !== 'main';
    const objs = kmode ? KT.pickObjs().concat(caseSlots.map(s => s.plate)) : pickables.slice(); caseSlots.forEach(s => s.item && objs.push(s.item.o));
    if (!kmode) { G.grill.forEach(g => g && objs.push(g.o)); if (G.board) objs.push(G.board.o); if (G.tea) objs.push(G.tea.o); }
    const h = ray.intersectObjects(objs, true)[0]; if (!h) return null;
    let o = h.object;
    // 往上找：展示櫃裡的和菓子、烤架上的糰子、作業板上的東西
    for (const [i, s] of caseSlots.entries()) if (s.item && isAnc(s.item.o, o)) return { act: 'case', i };
    if (kmode) { while (o && !o.userData.act) o = o.parent; return o ? { act: o.userData.act, o, i: o.userData.i } : null; }
    for (const g of G.grill) if (g && isAnc(g.o, o)) return { act: 'grill', o };
    if (G.board && isAnc(G.board.o, o)) return { act: 'board' };
    if (G.tea && isAnc(G.tea.o, o)) return { act: 'tea' };
    while (o && !o.userData.act) o = o.parent;
    return o ? { act: o.userData.act, o, i: o.userData.i } : null;
  }
  // ---------- 白玉（粉、白、綠）可以拖：放到作業板就串／疊，放偏了掉在桌上彈一下、滾一段；可以撿起來或拖去丟（2026/12/05） ----------
  const LR = 0.14, LMAX = 30, loose = []; // 座標一律用工作台（benchG）自己的
  const SOLID = []; // 桌上的東西：球不能穿過去 [x, z, 半寬, 半深, 高]
  [[-4.2, ZB, .24, .24, .5], [-3.35, ZB, .36, .36, .34], [-2.55, ZB, .36, .36, .34], [-1.75, ZB, .36, .36, .34], [-0.5, ZB, .33, .33, .2], [0.4, ZB, .35, .35, .34], [1.3, ZB, .36, .36, .34], [2.7, ZB, .23, .23, .52], [3.65, ZB, .36, .34, .6],
    [-3.25, ZF, .8, .38, .4], [0.75, ZF, .33, .33, .26], [3.5, ZF, .33, .33, .52], [-3.25, ZF + .56, .45, .1, .26], [-.95, ZF + .56, .45, .1, .26], [.75, ZF + .56, .45, .1, .26], [2.2, ZF + .56, .45, .1, .26], [3.5, ZF + .56, .45, .1, .26]].forEach(a => SOLID.push(a));
  const XM = 4.95, Z0 = 0.72, Z1 = 3.48;
  const onBoard = (x, z) => Math.abs(x - S.board.position.x) < 0.97 && Math.abs(z - ZF) < 0.5;
  const clampT = p => { p.x = Math.max(-XM, Math.min(XM, p.x)); p.z = Math.max(Z0, Math.min(Z1, p.z)); return p; };
  function setRay(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
  function tablePoint(e) { // 手指指到的桌面位置
    setRay(e); benchG.updateMatrixWorld(); const lr = ray.ray.clone().applyMatrix4(benchG.matrixWorld.clone().invert());
    const t = (BY - lr.origin.y) / lr.direction.y; const p = new THREE.Vector3();
    if (t > 0) lr.at(t, p); else p.set(0, BY, Z0);
    return clampT(p);
  }
  function overObj(e, o) { setRay(e); return ray.intersectObject(o, true).length > 0; }
  function looseAt(e) { // 手指附近的掉落白玉（手指比球粗，抓寬一點）
    setRay(e); const hit = ray.intersectObjects(loose.filter(b => b.m.visible).map(b => b.m), true)[0];
    if (hit) return loose.find(b => isAnc(b.m, hit.object));
    const q = pick(e); if (q && q.act !== 'board') return null; // 沒直接點到球時，旁邊的食材和工具優先，球不能搶走它們的點擊
    const r = canvas.getBoundingClientRect(); let best = null, bd = 30;
    loose.forEach(b => { if (!b.m.visible) return; const [x, y] = screenOf(b.m.getWorldPosition(new THREE.Vector3())); const d = Math.hypot(x + r.left - e.clientX, y + r.top - e.clientY); if (d < bd) { bd = d; best = b; } });
    return best;
  }
  function worldPoint(e) { // 其他廚房的桌面位置（世界座標）
    setRay(e); const t = (BY + 0.1 - ray.ray.origin.y) / ray.ray.direction.y; const p = new THREE.Vector3();
    if (t > 0) ray.ray.at(t, p); else p.set(0, BY, 0.72);
    p.x = Math.max(-4.95, Math.min(4.95, p.x)); p.z = Math.max(0.72, Math.min(3.48, p.z)); return p;
  }
  function planePoint(e, y) { setRay(e); const t = (y - ray.ray.origin.y) / ray.ray.direction.y; const p = new THREE.Vector3(); if (t > 0) ray.ray.at(t, p); else p.set(0, y, 0.72); p.x = Math.max(-4.95, Math.min(4.95, p.x)); p.z = Math.max(0.72, Math.min(3.48, p.z)); return p; }
  const capture = id => { try { canvas.setPointerCapture(id); } catch (_) {} };
  const DRAGST = /^k:(oven\.torch|candy\.(choco|syrup)|cold\.pot)$/; // 這些站台可以直接按住拖，不用先點一下
  function planeAt(e, y) { setRay(e); const t = (y - ray.ray.origin.y) / ray.ray.direction.y; const p = new THREE.Vector3(); if (t > 0) ray.ray.at(t, p); return p; } // 手指指到高度 y 的平面上哪一點
  function beanAt(e, cp, hit) { // 手指附近的掉落蜜豆；點在站台上時要很靠近才算，不搶食材的點擊
    const r = canvas.getBoundingClientRect(); let best = null, bd = hit ? 14 : 28;
    cp.beans().forEach(b => { const [x, y] = screenOf(b.m.getWorldPosition(new THREE.Vector3())); const d = Math.hypot(x + r.left - e.clientX, y + r.top - e.clientY); if (d < bd) { bd = d; best = b; } });
    return best;
  }
  function dropBall(b, v) { b.held = false; b.v.set(v ? v.x : 0, 0, v ? v.z : 0); if (v && v.length() > 2.6) b.v.setLength(2.6); b.still = 0; }
  function newBall(p, c) { const m = mkBall(c); m.position.copy(p); benchG.add(m); const b = { m, c, v: new THREE.Vector3(), held: true, still: 0 }; loose.push(b); while (loose.length > LMAX) loose.shift().m.removeFromParent(); return b; }
  function removeBall(b) { const i = loose.indexOf(b); if (i >= 0) loose.splice(i, 1); }
  function clearLoose() { loose.splice(0).forEach(b => b.m.removeFromParent()); }
  function dragMove(e) {
    const p = tablePoint(e), now = performance.now(), b = down.ball;
    if (down.last) { const dt = Math.max(0.016, (now - down.t) / 1000); down.vel.lerp(p.clone().sub(down.last).divideScalar(dt), 0.5); }
    down.last = p.clone(); down.t = now; b.m.position.set(p.x, BY + 0.55, p.z);
  }
  function release(d, e) {
    const b = d.ball, p = tablePoint(e);
    if (e.type !== 'pointercancel' && !G.paused && !G.over) {
      if ((overObj(e, S.board) || (G.board && overObj(e, G.board.o)) || onBoard(p.x, p.z)) && !(G.board && G.board.wrap)) { removeBall(b); b.m.removeFromParent(); addPart(b.c, S.board); return; }
      if (overObj(e, S.trash)) { removeBall(b); flyTo(b.m, S.trash.position.clone().add(new THREE.Vector3(0, 0.45, 0)), 0.25, () => b.m.removeFromParent(), 0.3); return; }
    }
    dropBall(b, performance.now() - d.t < 90 ? d.vel : null); // 停住才放開就直直掉下去
  }
  function physics(dt) {
    if (!dt) return;
    for (let step = 0; step < 3; step++) {
      const h = dt / 3;
      for (const b of loose) {
        if (b.held) continue;
        const p = b.m.position, v = b.v, py = p.y; v.y -= 12 * h; p.addScaledVector(v, h);
        const gy = (onBoard(p.x, p.z) ? BY + 0.1 : BY) + LR;
        if (p.y <= gy) { p.y = gy; if (v.y < -0.8) v.y = -v.y * 0.42; else v.y = 0; const f = Math.exp(-2.2 * h); v.x *= f; v.z *= f; }
        for (const [x, z, hx, hz, ht] of SOLID) {
          const dx = p.x - x, dz = p.z - z, ox = hx + LR - Math.abs(dx), oz = hz + LR - Math.abs(dz), top = BY + ht + LR;
          if (ox <= 0 || oz <= 0 || p.y >= top) continue;
          const sx = dx >= 0 ? 1 : -1, sz = dz >= 0 ? 1 : -1;
          if (py >= top - 0.02) { p.y = top; v.y = Math.max(1.2, -v.y * 0.4); if (ox < oz) v.x = sx * 1.4; else v.z = (z > 2 ? -1 : 1) * 1.4; continue; } // 掉在東西上面：彈開
          const zin = z + sz * (hz + LR), canZ = zin >= Z0 && zin <= Z1;
          if (ox < oz || !canZ) { p.x = x + sx * (hx + LR); v.x = sx * Math.abs(v.x) * 0.4; } else { p.z = zin; v.z = sz * Math.abs(v.z) * 0.4; }
        }
        if (Math.abs(p.x) > XM) { p.x = Math.sign(p.x) * XM; v.x *= -0.4; }
        if (p.z < Z0 || p.z > Z1) { p.z = Math.max(Z0, Math.min(Z1, p.z)); v.z *= -0.4; }
        b.m.rotation.x += v.z * h / LR; b.m.rotation.z -= v.x * h / LR;
      }
      for (let i = 0; i < loose.length; i++) for (let j = i + 1; j < loose.length; j++) { // 球跟球不重疊
        const a = loose[i], b = loose[j]; if (a.held || b.held) continue;
        const d = b.m.position.clone().sub(a.m.position), l = d.length(); if (l >= LR * 2) continue;
        d.y = 0; if (d.lengthSq() < 1e-6) d.set(Math.cos(j), 0, Math.sin(j)); d.normalize().multiplyScalar((LR * 2 - l) / 2);
        a.m.position.sub(d); b.m.position.add(d); a.v.addScaledVector(d, -6); b.v.addScaledVector(d, 6);
      }
    }
  }
  window.__wg3loose = () => loose.map(b => { const r = canvas.getBoundingClientRect(); const [x, y] = screenOf(b.m.getWorldPosition(new THREE.Vector3())); return { x: b.m.position.x, y: b.m.position.y, z: b.m.position.z, sx: x + r.left, sy: y + r.top, held: b.held }; });
  window.__wg3screen = (x, y, z) => { const r = canvas.getBoundingClientRect(); const [sx, sy] = screenOf(new THREE.Vector3(x, y, z)); return [sx + r.left, sy + r.top]; };
  window.__wg3stickMin = () => { if (!G.board || !G.board.d) return null; benchG.updateMatrixWorld(); const bx = new THREE.Box3().setFromObject(G.board.d); return bx.min.y - boardTop().y * benchG.scale.y - benchG.position.y; };
  let down = null;
  canvas.addEventListener('pointerdown', e => {
    if (!G.started || G.paused || G.over || (down && down.ball)) return;
    if (KT.gesture() && !((q => q && q.act === 'case')(pick(e)))) { if (!down) { down = { p: null, id: e.pointerId, g: true, x: e.clientX, y: e.clientY, moved: 0 }; capture(e.pointerId); } return; }
    const main = KT.cur() === 'main' && !G.tut, lb = main && looseAt(e);
    // 其他廚房直接動手的操作：拖進烤箱、砧板上劃刀、鍋裡畫圈攪拌、噴槍、浸糖衣（2026/12/06）
    if (!G.tut && KT.cur() !== 'main' && KT.gDown(pick(e), worldPoint(e), e)) { down = { id: e.pointerId, gs: true, x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} return; }
    const cp = !G.tut && !KT.busy() && KT.cold();
    if (cp) {
      const hit = pick(e), bean = !(hit && /^k:cold\.(syrup|kinako|beans)$/.test(hit.act)) && beanAt(e, cp, hit);
      if (bean) { down = { p: null, id: e.pointerId, cold: cp }; cp.pickBean(bean, worldPoint(e)); try { canvas.setPointerCapture(e.pointerId); } catch (_) {} return; }
      const m = hit && typeof hit.act === 'string' && hit.act.match(/^k:cold\.(syrup|kinako|beans)$/);
      if (m) {
        const d = down = { p: hit, x: e.clientX, y: e.clientY, id: e.pointerId, pull: m[1], cp }, at = { clientX: e.clientX, clientY: e.clientY }; capture(e.pointerId);
        // 黃豆粉：按住 0.3 秒不用移動也會拿起粉罐
        if (m[1] === 'kinako' && KT.canSprinkle()) setTimeout(() => { if (down !== d || !d.pull || G.paused || G.over || KT.busy() || !d.cp.start(d.pull, worldPoint(at))) return; d.cold = d.cp; d.p = null; d.pull = null; d.still = true; }, 300);
        return;
      }
    }
    if (lb) { lb.held = true; down = { p: null, id: e.pointerId, ball: lb, vel: new THREE.Vector3(), t: 0 }; dragMove(e); try { canvas.setPointerCapture(e.pointerId); } catch (_) {} return; }
    const p = pick(e); down = { p, x: e.clientX, y: e.clientY, id: e.pointerId, moved: 0 };
    if (p && DRAGST.test(p.act) && !KT.busy() && !G.tut) { down.direct = p; capture(e.pointerId); }
    if (main && p && p.act === 'dough') { down.dough = p.o; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
    if (p && p.act === 'tea' && G.tea && G.tea.stage >= 2 && G.tea.foam < 1) { wLast = e.clientX; wDir = 0; wAcc = 0; down.whisk = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  canvas.addEventListener('pointermove', e => {
    if (!down || down.id !== e.pointerId) return;
    if (down.whisk) return whiskMove(e.clientX);
    const far = down.x != null && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12;
    // 直接按在噴槍、巧克力／糖漿、蕨餅鍋上拖：先拿起來，接著就是直接動手的操作
    if (down.direct && far) { const p = down.direct; down.direct = null; down.p = null; act(p); if (KT.mode()) { down.gs = true; KT.gDown(null, worldPoint(e), e); } }
    if (down.gs) return KT.gMove(worldPoint(e), Math.hypot(e.clientX - down.x, e.clientY - down.y), e);
    if (far) down.still = false;
    if (down.pull && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) { if (!KT.busy() && down.cp.start(down.pull, worldPoint(e))) { down.cold = down.cp; down.p = null; } down.pull = null; }
    if (down.cold) return down.cold.move(worldPoint(e));
    if (down.dough && !down.ball && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) { down.ball = newBall(down.dough.position.clone().add(new THREE.Vector3(0, 0.5, 0)), down.dough.userData.c); down.vel = new THREE.Vector3(); down.t = 0; down.p = null; }
    if (down.ball) dragMove(e);
  });
  const endP = e => {
    if (!down || down.id !== e.pointerId) return; const d = down; down = null;
    if (d.still && e.type !== 'pointercancel') toast('用拖曳的喔');
    if (d.ball) return release(d, e);
    if (d.gs) return KT.gUp(worldPoint(e), e.type === 'pointercancel' || G.paused || G.over, e);
    if (d.cold) { const t = KT.cold() === d.cold; return d.cold.end(t && overObj(e, KT.trashObj()), !t || e.type === 'pointercancel' || G.paused || G.over); }
    if (whisk) whisk.visible = false;
    if (d.whisk) { wLast = null; return; }
    const p = d.p; if (!p) return;
    act(p);
  };
  canvas.addEventListener('pointerup', endP); canvas.addEventListener('pointercancel', e => { if (down && (down.ball || down.cold || down.gs)) return endP(e); down = null; if (whisk) whisk.visible = false; });
  function act(p) {
    if (typeof p.act === 'string' && p.act.slice(0, 2) === 'k:') return KT.tap(p.act.slice(2), p.o);
    switch (p.act) {
      case 'anko': { // 紅豆餡用木鏟舀過去（2026/12/06）
        const n0 = G.board ? G.board.parts.length : -1; addPart('anko', p.o); const b = G.board; if (!b || b.parts.length === n0) break;
        const m = b.mode === 'skewer' ? b.d.userData.balls[b.d.userData.balls.length - 1] : b.o.children[b.o.children.length - 1]; if (!m) break;
        m.visible = false; utensilTo(S.anko, m.getWorldPosition(new THREE.Vector3()), () => { m.visible = true; pop(m); }); break;
      }
      case 'skewer': case 'skin': case 'berry': addPart(p.act, p.o); break;
      case 'dough': addPart(p.o.userData.c, p.o);
        if (!G.tut && G.board && firstTime('dough')) { const o = p.o; finger.once('main', [() => ({ kind: 'slide', a: screenOf(o.getWorldPosition(new THREE.Vector3())), b: screenOf(boardTop()) })]); toast('也可以按住拖過去喔'); }
        break;
      case 'board': tapBoard(); break;
      case 'grill': tapGrill(p.o); break;
      case 'sauce': toast('烤好的醬油糰子點一下，會自己沾醬'); break;
      case 'tea': case 'tin': case 'kettle': tapTea(p.act); break;
      case 'trash':
        if (G.board) { const o = G.board.o, big = G.board.parts.length >= 6; G.board = null; if (big) toast('好不容易疊的…好可惜～'); flyTo(o, S.trash.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 0.35, () => o.removeFromParent()); }
        else if (G.tea && !G.tea.done) { const o = G.tea.o; G.tea = null; flyTo(o, S.trash.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 0.35, () => o.removeFromParent()); }
        else toast('沒有要丟的東西'); break;
      case 'case': tapCase(p.i); break;
    }
  }
  window.__wg3act = (a, extra) => act(Object.assign({ act: a, o: S[a] || (a === 'dough' ? S[extra] : null) }, a === 'dough' ? { o: S[extra] } : {}, a === 'case' ? { i: extra } : {}));
  window.__wg3whisk = x => whiskMove(x);
  window.__wg3cpos = n => { const c = G._KT.dbg.cooks[n]; const w = new THREE.Vector3(); c.o.getWorldPosition(w); w.y += 0.03; const r = canvas.getBoundingClientRect(); const [x, y] = screenOf(w); return [x + r.left, y + r.top]; };
  window.__wg3tw = () => tweens.length;
  window.__wg3pk = (x, y) => { const r = pick({ clientX: x, clientY: y }); return r && { act: r.act, i: r.i }; };
  G._icons = () => icons;
  window.__wg3kpos = (kit, key, i) => { const p = G._KT.pos(kit, key, i); p.y += 0.08; const r = canvas.getBoundingClientRect(); const [x, y] = screenOf(p); return [x + r.left, y + r.top]; };
  // 測試用：回傳某個東西在螢幕上的位置（真實點擊用）
  window.__wg3pos = (k, i) => {
    let p;
    if (k === 'case') p = caseSlots[i].plate.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.15, 0));
    else if (k === 'grillitem') p = G.grill[i].o.getWorldPosition(new THREE.Vector3());
    else if (k === 'teabowl') p = G.tea.o.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.2, 0));
    else p = S[k].getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, k === 'board' || k === 'tea' ? 0.08 : 0.25, 0));
    const r = canvas.getBoundingClientRect(); const [x, y] = screenOf(p); return [x + r.left, y + r.top];
  };

  // ---------- 提示：下一步要點的東西會輕輕跳 ----------
  function nextTargets() {
    const b = G.board, out = [];
    if (b && b.mode === 'skewer') { if (b.parts.length < 3) out.push(S.pink, S.white, S.green); else out.push(S.board); }
    if (b && b.mode === 'tower') { const k = b.parts.join(); if (k === 'skin') out.push(S.anko); else if (k === 'skin,anko') out.push(S.berry); else out.push(S.board); }
    if (G.tea) { if (G.tea.stage === 0) out.push(S.tin); else if (G.tea.stage === 1) out.push(S.kettle); }
    G.grill.forEach(g => g && g.t >= 4 && !g.burnt && out.push(g.o));
    return out;
  }
  function mainDemo() {
    const t = G.tea; if (!t || t.stage < 2 || t.foam >= 1 || t.brushed || G.tut) return null;
    return { id: 'tea', kind: 'swipe', a: screenOf(t.o.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.2, 0))), r: 48 };
  }
  function hintText() {
    const b = G.board;
    if (G.tea && G.tea.stage >= 2 && G.tea.foam < 1) return ['🍵 手指在茶碗上左右來回刷，刷到起泡'];
    if (b && b.wrap) return ['🍓 連點作業板，把大福包起來（{0}/3）', b.wrap];
    if (b && b.mode === 'skewer') return [b.parts.length < 3 ? '🍡 三色是 粉→白→綠、醬油糰子是 白白白；想串多長都可以' : '🍡 點作業板完成，或繼續串成超長串'];
    if (b && b.mode === 'tower') return [b.parts[0] === 'skin' ? '🍓 餅皮→紅豆→草莓＝草莓大福；包別的就是神秘大福（點作業板包）' : '🗼 想疊多高都可以（太高會倒）；點作業板完成'];
    return null;
  }


  // ---------- 主迴圈 ----------
  const KT = createKitchens({ MD, lumpy, scene, BY, L, screenOf, planePoint, planeAt: (e, y) => planeAt(e, y), first: firstTime, once: (k, l) => finger.once(k, l), toast, floatText, tween, pop, flyTo, carry, liftAt, flyDur, utensilTo, utBusy: () => utN > 0, cbar, shake, toon, ol, mesh, canvasTex, bowl, root, olMat, G, toCase, freeCase,
    mainVis(v) { for (const k in S) { S[k].visible = v; if (S[k].userData.lbl) S[k].userData.lbl.visible = v; } if (G.board) G.board.o.visible = v; loose.forEach(b => (b.m.visible = v)); G.grill.forEach(g => g && (g.o.visible = v)); if (G.tea) G.tea.o.visible = v; if (whisk && !v) whisk.visible = false; } });
  KT.init(SV.own); G._KT = KT;

  // ---------- 左邊的廚房切換按鈕 ----------
  const kitsE = el('div', 'wg-kits', root);
  function renderKits() {
    const ks = KT.kits(); if (!ks.length) { kitsE.style.display = 'none'; return; }
    kitsE.style.display = 'flex';
    kitsE.innerHTML = [{ id: 'main', e: '🍡', s: '主廚房' }].concat(ks).map(k => `<button data-x="kit" data-k="${k.id}" class="${KT.cur() === k.id ? 'on' : ''}"><small>${L(k.s)}</small></button>`).join('');
  }
  renderKits();
  { const nb = book.querySelector('#wgBookNew'); if (nb) nb.innerHTML = KT.bookHTML(SV.own, P); }
  // 招財貓已經移除：買過的退還（只退一次）
  if (U.maneki && !SV.mrf) { SV.mrf = 1; U.maneki = 0; WAL.add(2000); saveSV(); }

  // ---------- 新手教學：小夜帶你動手做第一份三色糰子（時間凍結，不算進營業） ----------
  const GIMG = { open: 'guide-open-c1582a82', point: 'guide-point-df2622f9', wink: 'guide-wink-69d79d10', yay: 'guide-yay-8145dadf' };
  const tutE = el('div', 'wg-tut', root); tutE.style.display = 'none';
  let tKey = '';
  const up3 = (o, y) => o.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, y == null ? 0.3 : y, 0));
  function sanState() {
    const b = G.board, seq = ['pink', 'white', 'green'];
    if (!b) return { t: up3(S.skewer), x: '先點「竹籤」放到作業板上' };
    if (b.mode !== 'skewer') return { t: up3(S.trash), x: '這不是串，點「丟掉」重來' };
    const p = b.parts;
    if (!p.every((c, i) => c === seq[i])) return { t: up3(S.trash), x: '順序不對囉，點「丟掉」重來（要照 粉→白→綠）' };
    if (p.length < 3) return { t: up3(S[seq[p.length]]), x: ['依序點「粉白玉」', '接著點「白白玉」', '最後點「綠白玉」'][p.length] };
    return { t: up3(S.board, 0.1), x: '三顆都串好了，點「作業板」完成' };
  }
  const caseSan = () => caseSlots.findIndex(s => s.item && s.item.kind === 'sanshoku');
  const TUTS = [
    { pose: 'open', say: 1, x: '歡迎來到和果子屋！我是小夜，來教你怎麼做和菓子～' },
    { pose: 'point', say: 1, x: '客人會站在展示櫃後面。頭上的泡泡是他想吃的和菓子，下面的長條是耐心，歸零他就氣走囉', t: () => G.cust[1] ? G.cust[1].m.position.clone().add(new THREE.Vector3(0.5, 0.7, 0.3)) : null, el: () => G.cust[1] && G.cust[1].b.querySelector('.ord') },
    { pose: 'point', dyn: sanState, done: () => caseSan() >= 0 },
    { pose: 'point', x: '做好的和菓子會進展示櫃。點展示櫃裡的糰子，交給點它的客人', t: () => { const i = caseSan(); return i < 0 ? null : up3(caseSlots[i].plate, 0.3); }, done: () => G.served > 0 || G.money > 0 },
    { pose: 'wink', say: 1, x: '賺到錢了！作業板其實是自由的：什麼都能疊、什麼都能串、什麼都能包，做出來的怪東西可以給點「隨便做！」的客人～' },
    { pose: 'point', say: 1, x: '「商店」可以買升級、店員，還能買新的和菓子。買了新商品會多一間新廚房，用左邊的按鈕切換；每道菜也能暫時下架' },
    { pose: 'yay', say: 1, x: '準備好了嗎？接下來就是真正的營業囉，加油！', last: 1 },
  ];
  let TU = null;
  function tutCust() {
    const name = charNames[0]; if (!name) return; const i = 1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 2.8), new THREE.MeshBasicMaterial({ toneMapped: false, color: 0xf6ddc6, map: tex(CH[name].ok), transparent: true, alphaTest: 0.4 }));
    m.scale.setScalar(TN.cust.s); m.position.set(custX(i), custY(), custZ()); m.rotation.x = -0.12; scene.add(m);
    const b = el('div', 'bub on', bubLayer);
    const c = { name, i, m, b, want: ['sanshoku'], got: [], pat: PATIENCE, st: 'wait', face: 'ok', anim: 0, tutor: 1 };
    G.cust[i] = c; drawBub(c);
  }
  function startTut(replay) {
    KT.set('main'); renderKits(); clearLoose(); KT.clearSpills();
    TU = { i: 0, replay }; G.tut = true; tutCust(); tutE.style.display = 'block'; tutShow();
  }
  function tutShow() { tKey = ''; tutTick(); }
  function tutTick() {
    if (!TU) return; const s = TUTS[TU.i];
    if (s.done && s.done()) return tutNext();
    let tp, tx = s.x;
    if (s.dyn) { const d = s.dyn(); tp = d.t; tx = d.x; } else if (s.t) tp = s.t();
    const rr = root.getBoundingClientRect(), W = rr.width, H = rr.height;
    let hole = null;
    const be = s.el && s.el(), br = be && be.getBoundingClientRect();
    // 框住真正的訂單泡泡（泡泡位置由 placeBubs 排版，不能用客人身上的 3D 座標去猜）
    if (br && br.width > 0) { const pd = 8; const l0 = Math.max(4, Math.round(br.left - rr.left - pd)), t0 = Math.max(4, Math.round(br.top - rr.top - pd)); hole = { l: l0, t: t0, w: Math.round(br.right - rr.left + pd) - l0, h: Math.round(br.bottom - rr.top + pd) - t0 }; }
    else if (tp) { const cr = canvas.getBoundingClientRect(), [x, y] = screenOf(tp), r = Math.max(46, cr.height * 0.12); hole = { l: Math.round(x + cr.left - rr.left - r), t: Math.round(y + cr.top - rr.top - r), w: Math.round(r * 2), h: Math.round(r * 2) }; }
    const top = !!hole && hole.t + hole.h > H * 0.64 && hole.t > H * 0.22;
    const side = hole && !top && hole.l < W * 0.02 + H * 0.66 ? 'right' : 'left';
    const key = [TU.i, tx, W, H, top, side, hole && hole.l, hole && hole.t].join('|');
    if (key === tKey) return; tKey = key;
    const ft = Math.max(14, Math.min(26, H * 0.043)), fn = Math.max(17, Math.min(34, H * 0.056));
    const src = '../../img/' + GIMG[s.pose] + '.webp', last = !!s.last;
    const nm = `<div class="vn-nm"><b>${L('小夜')}</b><i>${L('新手教學')}　${TU.i + 1} / ${TUTS.length}</i><span class="sp"></span>${last ? '' : `<button data-x="tutskip">${L('跳過教學')} ▶▶</button>`}</div>`;
    const txh = `<div class="vn-tx">${L(tx)}</div>`;
    const go = s.say ? `<div class="vn-go">${last ? L('開始營業') + ' ▶' : '▼'}</div>` : '';
    const dim = hole ? `<div class="tut-hole" style="left:${hole.l}px;top:${hole.t}px;width:${hole.w}px;height:${hole.h}px"></div>` : '<div class="tut-dim"></div>';
    const box = top
      ? `<div class="vn-box top"><div class="vn-face"><img src="${src}" alt="" draggable="false"></div><div class="vn-main">${nm}${txh}${go}</div></div>`
      : `<img class="vn-por${side === 'right' ? ' r' : ''}" src="${src}" alt="" draggable="false" style="${side}:1.5%"><div class="vn-box bot">${nm}${txh}${go}</div>`;
    tutE.innerHTML = `<div class="vn${s.say ? ' vsay' : ''}" ${s.say ? 'data-x="tutnext"' : ''} style="width:${W}px;height:${H}px;--vh:${H}px;--ft:${ft.toFixed(1)}px;--fn:${fn.toFixed(1)}px">${dim}${box}</div>`;
  }
  function tutNext() {
    if (!TU) return; if (TUTS[TU.i].last) return tutEnd(false);
    TU.i++; tutShow();
  }
  function tutEnd(skipped) {
    if (!TU) return; const replay = TU.replay; TU = null; G.tut = false; tutE.style.display = 'none'; tutE.innerHTML = ''; tKey = '';
    // 教學用的客人、作業板、展示櫃全部清掉，營業從頭開始
    const c = G.cust[1]; if (c && c.tutor) { c.gone = true; dropCust(c); G.cust[1] = null; }
    G.cust.forEach((x, i) => { if (x) { x.gone = true; dropCust(x); G.cust[i] = null; } });
    if (G.board) { G.board.o.removeFromParent(); G.board = null; }
    G._clearCase();
    G.money = 0; G.served = 0; G.angry = 0; G.combo = 0; G.made = 0; G.t = 0; G.nextCust = 2;
    if (!replay) { SV.tut = 1; saveSV(); return; }
    G.started = false; startE.style.display = 'flex';
    if (opt.ingame) { try { parent.postMessage({ type: 'wg3x' }, location.origin); } catch (_) {} }
  }
  G._tut = () => TU;
  makeIcons();
  let last = performance.now(), nextAt = 0, tPulse = 0, prevTargets = [];
  function resize() {
    { const cb = document.querySelector('.cback'); if (cb) hud.style.left = (cb.getBoundingClientRect().right + 8) + 'px'; }
    shopStill = 2; // 改大小會清掉畫布，商店開著也要補畫
    const w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
    // 依畫面比例調鏡頭，讓工作台左右兩端都看得到
    // 電腦、平板（比手機橫向方、而且不是手機）另一組鏡頭：近一點、高一點、看低一點，上面少一片空牆（2026/12/05 使用者選「A」，手機不變）
    const pc = h > 500 && Math.min(screen.width, screen.height) > 500, big = pc && camera.aspect < 2;
    const P = window.__wgcam || (big ? { need: 11.15, /* 六間廚房同一組鏡頭；其他廚房在 kitchens.js 用 SQ 往中間收 */ min: 8, h: 0.52, z: 0.85, ly: 2.12, lz: 1.1 } : { need: 11.55, min: 8, h: 0.47, z: 0.85, ly: 2.48, lz: 1.1 });
    // 扁的畫面看低一點，人物和工作台才不會太小：手機、電腦、平板六間廚房都套同一組（2026/12/05 使用者指出手機其他廚房比主廚房小）
    const ly0 = !window.__wgcam && camera.aspect >= 2 ? 1.92 : P.ly;
    const dist = P.need / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / camera.aspect;
    let d = Math.max(P.min, dist);
    // 畫面比較方（平板、電腦視窗）時往上看一點，讓工作台貼齊下緣、不留一大片地板
    const ly = ly0 + Math.min(1.1, Math.max(0, 2.16 - camera.aspect));
    d *= TN.cam.d;
    const put = () => { camera.position.set(0, P.h * TN.cam.h * d, P.z * d + P.lz); camera.lookAt(0, look + TN.cam.l, P.lz); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); };
    // 最前排的標籤（炭火、作業板、醬汁、茶席、丟掉）下緣一定要在畫面裡，不夠就把鏡頭拉遠（畫面比較扁的手機會用到）
    const lb = new THREE.Vector3(0, BY, 3.3), lt = new THREE.Vector3();
    const d0 = d; let look = ly;
    const fit = l => { look = l; d = d0; put(); for (let i = 0; i < 40; i++) { lt.copy(lb).project(camera); if (lt.y > -0.985) break; d *= 1.03; put(); } return d; };
    // 手機上主廚房看得比較低、鏡頭比較近，其他廚房的牌子按距離比例放大，看起來跟主廚房一樣大
    const mainLy = !window.__wgcam && camera.aspect >= 2 ? 1.92 + (ly - ly0) : ly;
    const dMain = fit(mainLy), dCur = fit(ly);
    if (KT) KT.labelScale(KT.cur() === 'main' ? 1 : dCur / dMain);
    bubDirty();
  }
  addEventListener('resize', resize); applyTune();
  if (opt.tune) startTune();
  // 低畫質退路：開店後量 4 秒，平均低於約 24 張／秒就關掉聚光燈、陰影並降解析度（網址加 ?hq 不降、?lowq 直接用低畫質）
  const Q = new URLSearchParams(location.search); let perfT = 0, perfN = 0, perfPrev = 0, perfDone = Q.has('hq') || !!opt.test;
  function lowQuality() { perfDone = true; extraLights.forEach(l => scene.remove(l)); sun.castShadow = false; hemi.intensity = 0.95; sun.intensity = 1.5; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); resize(); }
  function perfCheck(now) { const d = now - perfPrev; perfPrev = now; if (perfDone || !G.started || G.paused || document.hidden || d > 500) return; perfT += d; perfN++; if (perfT > 4000) { perfDone = true; if (perfT / perfN > 42) lowQuality(); } }
  if (Q.has('lowq') || (opt.test && !Q.has('hq'))) setTimeout(lowQuality, 0); // 自動檢查的無顯卡環境用低畫質跑玩法
  // 每 3 格看一次會投影的東西有沒有移動／出現／消失，有才重算陰影（最多每秒 20 次）。燈籠一直輕晃，不算在內
  let shSig = NaN, shTick = 0;
  function shadowCheck() {
    if (shTick++ % 3) return;
    let sig = sun.castShadow ? 1 : 2, n = 0;
    const walk = o => {
      if (!o.visible || lans.indexOf(o) >= 0) return;
      if (o.isMesh && o.castShadow) { const e = o.matrixWorld.elements, g = o.geometry, a = g.attributes.position; n++; sig += n * (g.id * 7 + (a ? a.version : 0)) + e[0] * 1.3 + e[1] * 2.9 + e[5] * 3.7 + e[6] * 4.3 + e[10] * 5.1 + e[12] * (11 + n % 13) + e[13] * (17 + n % 7) + e[14] * (23 + n % 5); }
      for (let i = 0; i < o.children.length; i++) walk(o.children[i]);
    };
    scene.updateMatrixWorld(); walk(scene);
    if (sig !== shSig) { shSig = sig; renderer.shadowMap.needsUpdate = true; }
  }
  function frame(now) {
    // 最高每秒 60 張：90／120Hz 的手機拚命畫會發熱降速，忽快忽慢
    if (now < nextAt - 2) { requestAnimationFrame(frame); return; }
    nextAt = Math.max(nextAt + 1000 / 60, now);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    // 商店開著時 3D 店停在當下那一格：後面一直重畫會讓手機滑清單卡頓（2026-12-05）
    if (shopE.style.display === 'none') shopStill = 2;
    if (shopStill > 0) {
      perfCheck(now); // 要在畫之前：降畫質會改畫布大小、清掉畫好的那一格，畫完才改會閃一下空白（2026/12/23）
      shopStill--;
      if (!document.hidden) step(G.started && !G.paused && !G.over && !G.tut ? dt : 0, dt);
      shadowCheck();
      const held = poses.map(([o, r, s, q]) => { const z = o.rotation.z, sc = o.scale.clone(); o.rotation.z += r; o.scale.set(sc.x * s * (1 + q), sc.y * s * (1 - q), sc.z * s * (1 + q)); return () => { o.rotation.z = z; o.scale.copy(sc); }; });
      renderer.render(scene, camera);
      for (let i = held.length - 1; i >= 0; i--) held[i]();
    }
    requestAnimationFrame(frame);
  }
  let camKit = 'main';
  function step(dt, rdt) {
    if (KT.cur() !== camKit) { camKit = KT.cur(); applyTune(); } // 換廚房時重新對鏡頭
    if (G.tut) tutTick();
    room.step(16 + Math.min(1, G.t / DAY_LEN) * 8.5);
    physics(G.paused ? 0 : rdt);
    poses.length = 0;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += rdt; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tweens.splice(i, 1); w.done && w.done(); } }
    placeBars();
    tPulse += rdt;
    lans.forEach((l, i) => l.rotation.z = Math.sin(tPulse * 1.3 + i) * 0.04);
    S.grill.userData.coal.material.emissiveIntensity = 0.7 + Math.sin(tPulse * 5) * 0.2;
    // 下一步提示跳動
    prevTargets.forEach(o => { if (o.userData.base) o.position.y = o.userData.base.y; });
    prevTargets = []; // 2026-12-02 使用者要求：做菜時下一步的東西不要一直跳
    hint.textContent = (h => h ? L(...h) : '')(KT.cur() === 'main' ? hintText() : KT.hint()); hint.style.display = hint.textContent && !KT.busy() && !G.tut ? 'block' : 'none';
    finger.step(rdt, KT.cur() === 'main' ? mainDemo() : KT.demo(), KT.cur(), !G.started || G.paused || G.over || book.style.display !== 'none');
    if (!dt) { placeBubs(); return; }
    G.t += dt;
    KT.step(dt);
    // 客人
    G.nextCust -= dt;
    if (G.nextCust <= 0 && G.t < DAY_LEN - 10) { spawn(); G.nextCust = Math.max(4.5, 9 - G.t / 30) + rnd() * 3; }
    G.cust.forEach(c => {
      if (!c) return; c.anim += dt;
      const tx = custX(c.i);
      if (c.st === 'walk') { c.m.position.x += Math.min(4 * dt, tx - c.m.position.x); c.m.position.y = custY() + Math.abs(Math.sin(c.anim * 9)) * 0.06; setFace(c, 'walk'); if (Math.abs(tx - c.m.position.x) < 0.02) { c.st = 'wait'; c.m.position.y = custY(); setFace(c, 'ok'); c.b.classList.add('on'); } }
      else if (c.st === 'wait') {
        c.pat -= dt; const k = c.pat / PATIENCE; breathe(c, dt, k < 0.35 ? 2 : 3); if (c.laugh > 0) c.laugh -= dt; else setFace(c, k < 0.35 ? 'worry' : 'ok');
        const bar = c.b.querySelector('.pat i'); if (bar) { bar.style.width = Math.max(0, k * 100) + '%'; bar.style.background = k < 0.35 ? '#e85a4a' : k < 0.6 ? '#f0b43a' : '#7cc06a'; }
        if (c.pat <= 0) { G.angry++; G.combo = 0; custLeave(c, false); floatText('氣走了…', c.m.position.clone().add(new THREE.Vector3(0, 0.8, 0.5)), 'bad'); }
      } else if (c.st === 'leave' && c.face === 'walk') { c.m.position.x += 4 * dt; c.m.position.y = custY() + Math.abs(Math.sin(c.anim * 9)) * 0.06; }
    });
    // 作業板上的塔會晃，越高晃越大
    if (G.board && G.board.mode === 'tower') G.board.o.children.forEach((h, i) => { if (h === G.board.wrapM) return; h.position.x = Math.sin(tPulse * 2.3) * 0.0035 * Math.pow(i, 1.7); h.rotation.z = Math.sin(tPulse * 2.3 + 0.4) * 0.004 * Math.pow(i, 1.2); });
    stepStaff(dt);
    // 炭火
    G.grill.forEach(g => {
      if (!g) return; g.t += dt;
      if (!g.bar) g.bar = cbar(g.o, 0.42 + G.grill.indexOf(g) * 0.2); g.bar.set(g.t, 4, 11); // 前後排的進度條上下錯開，不疊在一起
      const k = g.t / 4; glazeDango(g.o, k);
      if (g.t >= 11 && !g.burnt) { g.burnt = true; toast('醬油糰子烤焦了！'); }
      g.o.position.y = grillPos(0).y;
    });
    // 展示櫃：變硬／變涼
    caseSlots.forEach(s => {
      const it = s.item; if (!it) return; it.age += dt;
      const lim = KT.shelf(it.kind) ? KT.shelf(it.kind) * FM : it.kind === 'matcha' ? COOL : HARDEN;
      if (!it.stale && it.age > lim) {
        it.stale = true;
        it.o.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material !== olMat) { m.material = m.material.clone(); m.material.color.lerp(new THREE.Color(0x9a9286), 0.35); } });
        floatText(KT.stale(it.kind) || (it.kind === 'matcha' ? '涼掉了' : '變硬了'), it.o.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 'meh');
      }
    });
    if (G.t >= DAY_LEN && !G.over && !G.cust.some(c => c && c.st === 'wait')) endDay();
    placeBubs();
    const left = Math.max(0, DAY_LEN - G.t);
    const hr = 16 + Math.min(1, G.t / DAY_LEN) * 8.5, hh = Math.floor(hr) % 24, mm = Math.floor((hr - Math.floor(hr)) * 60 / 5) * 5;
    document.getElementById('wgT').textContent = left > 0 ? L('第 {0} 天', SV.day) + ' 🕒 ' + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') : L('🏮 打烊中');
    document.getElementById('wgM').textContent = '💰 ¥' + G.money.toLocaleString();
    document.getElementById('wgS').textContent = '😊 ' + G.served + (G.angry ? '　😠 ' + G.angry : '');
  }
  // 客人菜單：跟其他店一樣放在自己頭上；太擠就左右挪開，頭上空間不夠就換緊湊版、再縮小，最後才往下壓到頭髮
  function bubDirty() { obsC = null; }
  function obstacles(r) {
    const now = performance.now(); if (obsC && now - obsT < 400) return obsC;
    obsT = now; placeKits(r);
    return (obsC = [...root.querySelectorAll('.wg-hud .pill, .wg-kits button, .wg-ctl button')].map(e => e.getBoundingClientRect()).filter(b => b.width).map(b => ({ l: b.left - r.left, r: b.right - r.left, b: b.bottom - r.top + 3 })));
  }
  // 廚房按鈕接在「天數／錢／心情」右邊；放不下（窄螢幕、字比較長的語言）就維持在第二排
  function placeKits(r) {
    const k = root.querySelector('.wg-kits'); if (!k || !k.children.length || !k.offsetWidth) return;
    const pills = [...root.querySelectorAll('.wg-hud .pill')].map(e => e.getBoundingClientRect()).filter(b => b.width);
    const ctl = root.querySelector('.wg-ctl').getBoundingClientRect(); if (!pills.length || !ctl.width) return;
    const oneRow = pills.every(b => Math.abs(b.top - pills[0].top) < 4);
    const left = Math.ceil((Math.max(...pills.map(b => b.right)) - r.left) / 24) * 24 + 8; // 取整數格，金額變長時按鈕不會一直微微移動
    const need = [...k.children].reduce((w, b) => w + b.offsetWidth, 0) + (k.children.length - 1) * 6;
    const top = oneRow && left + need + 8 <= ctl.left - r.left;
    k.style.left = top ? left + 'px' : ''; k.style.top = top ? 'max(8px,var(--sa-top,env(safe-area-inset-top,0px)))' : '';
  }
  function fitRow(a, s, W) {
    const gap = 6, m = 4, n = a.length, w = a.map(o => o.w * s), l = a.map((o, i) => o.x - w[i] / 2);
    for (let i = 0; i < n; i++) l[i] = Math.max(l[i], m, i ? l[i - 1] + w[i - 1] + gap : m);
    if (n) l[n - 1] = Math.min(l[n - 1], W - m - w[n - 1]);
    for (let i = n - 2; i >= 0; i--) l[i] = Math.min(l[i], l[i + 1] - w[i] - gap);
    return l.map((v, i) => v + w[i] / 2);
  }
  function bubSize(c, cmp) {
    const k = cmp ? 'c' : 'n'; c.sz = c.sz || {};
    if (!c.sz[k]) { const had = c.b.classList.contains('cmp'); c.b.classList.toggle('cmp', cmp); const o = c.b.firstElementChild, v = [o.offsetWidth, o.offsetHeight]; c.b.classList.toggle('cmp', had); if (!v[0]) return [140, 90]; c.sz[k] = v; }
    return c.sz[k];
  }
  const headV = new THREE.Vector3();
  function placeBubs() {
    const r = canvas.getBoundingClientRect(), s0 = Math.min(1.25, Math.max(0.7, r.height / 420));
    const list = G.cust.filter(Boolean).map(c => { c.m.updateMatrixWorld(); const [x, y] = screenOf(c.m.localToWorld(headV.set(0, 1.196, 0))); return { c, x, y }; });
    const on = list.filter(o => o.c.b.classList.contains('on') && !o.c.b.classList.contains('bye')).sort((p, q) => p.x - q.x);
    const obs = obstacles(r);
    let plan = null;
    for (const [cmp, mul, ok] of [[false, 1, 4], [true, 1, 10], [true, 0.86, 1e9]]) {
      const s = s0 * mul;
      on.forEach(o => { [o.w, o.h] = bubSize(o.c, cmp); });
      const xs = fitRow(on, s, r.width); let over = 0;
      const ys = on.map((o, i) => { const hw = o.w * s / 2, lim = obs.reduce((t, b) => (b.r > xs[i] - hw && b.l < xs[i] + hw ? Math.max(t, b.b) : t), 2), want = o.y - 4, y = Math.max(want, lim + o.h * s); over = Math.max(over, y - want); return y; });
      plan = { cmp, s, xs, ys };
      if (over <= ok) break;
    }
    on.forEach((o, i) => { o.px = plan.xs[i]; o.py = plan.ys[i]; o.s = plan.s; o.cmp = plan.cmp; });
    list.forEach(o => {
      const c = o.c, shown = o.px != null;
      if (shown) { c.b.classList.toggle('cmp', o.cmp); c.b.style.setProperty('--s', o.s); c.b.style.transform = `translate(${o.px}px,${o.py}px)`; }
      else if (!c.b.classList.contains('bye')) { c.b.style.setProperty('--s', s0); c.b.style.transform = `translate(${o.x}px,${o.y - 4}px)`; }
      // 客人講話的框放在胸口，不蓋住頭上的菜單
      if (c.sy) { const [sx, sy] = screenOf(c.m.position.clone().add(new THREE.Vector3(0, 0.25, 0))); c.sy.style.transform = `translate(${sx}px,${sy}px)`; }
    });
  }
  function endHTML() {
    const ex = [G.falls ? L('倒塌 {0} 次', G.falls) : '', G.kmade ? L('新廚房做出 {0} 道', G.kmade) : ''].filter(Boolean).join('・');
    return `<div class="card"><h2>🏮 ${L('打烊囉')}</h2>
      ${P('今天收入 <b>¥{0}</b>　錢包 <b>¥{1}</b>', G.money.toLocaleString(), WAL.get().toLocaleString())}
      ${P('開心的客人 {0} 位・氣走 {1} 位', G.served, G.angry)}
      ${P('創作 {0} 件・最高疊了 {1} 層', G.made, G.maxTower)}${ex ? '<p>' + ex + '</p>' : ''}${G.bank ? '<p><b>' + G.bank + '</b></p>' : ''}
      ${opt.ingame ? `<button data-x="share" class="sub">${L('📸 分享今天的成績')}</button> ` : ''}<button data-x="shop" class="sub">🏪 ${L('商店')}</button> <button data-x="again">${L('開下一天')}</button> <a class="sub" href="../../index.html" data-home>${L('主頁')}</a></div>`;
  }
  function endDay() {
    G.over = true;
    down = null; clearLoose(); KT.clearSpills(); // 打烊：桌上的白玉、蜜豆、黑蜜、黃豆粉清掉
    WAL.add(G.money); SV.day += 1;
    try { const h = WAL.host && WAL.host(); G.bank = h && h.closeDay ? h.closeDay() : ''; } catch (e) { G.bank = ''; }
    SV.best.tower = Math.max(SV.best.tower, G.maxTower); SV.best.money = Math.max(SV.best.money, G.money);
    SV.tot.served += G.served; SV.tot.made += G.made; SV.tot.falls += G.falls;
    saveSV();
    endE.innerHTML = endHTML(); endE.style.display = 'flex';
    if (opt.ingame) setTimeout(() => shareOut(true), 350); // 2026-12-12：打烊直接先跳分享圖（遊戲本體畫），返回才看打烊卡
  }
  function shareOut(auto) { try { parent.postMessage({ type: 'wg3share', auto, d: { day: SV.day - 1, net: G.money, served: G.served, lost: G.angry } }, location.origin); } catch (_) {} }
  // ---------- 版面數值 ----------
  function custX(i) { return SLOT_X[i] + TN.cust.x; }
  function custY() { return 1.4 * TN.cust.s + TN.cust.y; }
  function custZ() { return -1.65 + TN.cust.z; }
  function applyTune() {
    const c = TN.case, k = TN.cust, b = KT.cur() === 'main' ? TN.bench : { s: 1, x: 0, y: 0, z: 0 }; // 工作台只動主廚房
    caseG.scale.setScalar(c.s); caseG.position.set(c.x, c.y, -0.45 * (1 - c.s) + c.z); caseG.updateMatrixWorld(true);
    benchG.scale.setScalar(b.s); benchG.position.set(b.x, BY * (1 - b.s) + b.y, 2.1 * (1 - b.s) + b.z); benchG.updateMatrixWorld(true);
    caseSlots.forEach(s => { const it = s.item; if (!it || it.sc0 == null) return; s.plate.getWorldPosition(it.o.position); it.o.position.y += it.dy * c.s; it.o.scale.setScalar(it.sc0 * c.s); });
    G.cust.forEach(x => { if (!x) return; x.m.scale.setScalar(k.s); x.m.position.y = custY(); x.m.position.z = custZ(); if (x.st === 'wait' || x.st === 'done') x.m.position.x = custX(x.i); });
    tuneSamples.forEach((m, i) => { m.scale.setScalar(k.s); m.position.set(custX(i), custY(), custZ()); });
    resize();
  }
  // 暫停中編輯：遊戲維持暫停，按「完成」回暫停選單
  function editTune(back) {
    const hide = [pauseE, hint, root.querySelector('.wg-ctl'), root.querySelector('.wg-kits')];
    const was = hide.map(e => e.style.display); hide.forEach(e => e.style.setProperty('display', 'none', 'important'));
    setupTune({ root, V: TN, apply: applyTune, done: () => { hide.forEach((e, i) => { e.style.removeProperty('display'); e.style.display = was[i]; }); if (back) { pauseE.style.display = 'none'; back(); } } });
  }
  // 網址 ?tune：不開始營業，放三位客人和展示櫃樣品當預覽
  function startTune() {
    [startE, hud, hint, root.querySelector('.wg-ctl'), root.querySelector('.wg-kits')].forEach(e => { if (e) e.style.setProperty('display', 'none', 'important'); });
    caseSlots.forEach((s, i) => { const o = i % 2 ? mkDaifuku() : mkDango(['pink', 'white', 'green']); if (!(i % 2)) o.scale.setScalar(0.8); o.position.copy(s.plate.position); o.position.y += i % 2 ? 0.03 : 0.17; caseG.add(o); });
    charNames.slice(0, 3).forEach(n => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 2.8), new THREE.MeshBasicMaterial({ toneMapped: false, color: 0xf6ddc6, map: tex(CH[n].ok), transparent: true, alphaTest: 0.4 })); m.rotation.x = -0.12; scene.add(m); tuneSamples.push(m); });
    setupTune({ root, V: TN, apply: applyTune });
    applyTune();
  }
  requestAnimationFrame(frame);
  return G;
}

function el(tag, cls, parent) { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
