/* 大阪燒工坊（2026-12-10）— 御好燒店的「自己做一份」3D 小遊戲，也能單獨開 dev/okonomi3d/okonomi.html 玩。
   一次只專心做一份：調麵糊 → 加料 → 倒上鐵板 → 煎（鋪豬五花、蓋鍋蓋）→ 雙鏟翻面 → 刷醬畫美乃滋 → 撒海苔柴魚 → 起鍋評分。
   每一步都是玩家自己決定份量和時機，所以每一份的形狀、焦色、醬的畫法、料的組合都不一樣；做完依做法給菜名、評語、結局，收進圖鑑。
   存檔：遊戲裡開＝主存檔的 okf 欄位（parent.okfStore）；單獨開＝本機 localStorage。卡片縮圖只存在這台裝置。
   照「C 暖燈夜攤」：深色木桌、暖色聚光燈、四周壓暗、柔和寫實材質，不加黑外框。 */
import * as THREE from 'three';
import { MIX, MIXN, SAUCES, TOPS, ENDINGS, ENDN } from './data.js';
import * as M from './models.js';
import { createShop } from './shop.js';
import { createBoom, rollLimit, handfuls, roast, WARN, LIM_MAX } from './boom.js';
import IMGS from './guests.gen.js';
import { L, LANG } from './i18n.js';
const { rnd, rr, std, mesh, tex } = M;
document.documentElement.lang = LANG; document.title = L('大阪燒工坊') + '｜' + L('乾杯！居酒屋');

const Q = new URLSearchParams(location.search);
const TS = Math.min(8, Math.max(1, +Q.get('ts') || 1)); // 測試用：時間加速
const INGAME = Q.has('ingame');
const $ = s => document.querySelector(s);
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------- 存檔 ----------
const SKEY = 'izakaya-okf-v1', TKEY = 'izakaya-okf-thumbs';
const store = (() => { try { return INGAME && parent !== window && parent.okfStore ? parent.okfStore : null; } catch (e) { return null; } })();
function loadSave() {
  let v = null;
  try { const raw = store ? store.get() : localStorage.getItem(SKEY); if (raw) v = JSON.parse(raw); } catch (e) {}
  v = v && typeof v === 'object' ? v : {};
  v.n = v.n | 0; v.best = v.best | 0; v.e = v.e && typeof v.e === 'object' ? v.e : {};
  return v;
}
let SV = loadSave();
function save() { const s = JSON.stringify(SV); try { if (store) store.put(s); else localStorage.setItem(SKEY, s); } catch (e) {} }
function thumbs() { try { return JSON.parse(localStorage.getItem(TKEY) || '{}'); } catch (e) { return {}; } }
function putThumb(id, url) { try { const t = thumbs(); t[id] = url; localStorage.setItem(TKEY, JSON.stringify(t)); } catch (e) {} }

// ---------- 音效（只在玩家開了音效時才出聲；單獨開頁面預設開） ----------
const SND = (() => {
  let on = true, vol = 1;
  try { const s = localStorage.getItem('izakaya-sfx'); if (INGAME) on = s === '1'; else on = localStorage.getItem('izakaya-okf-snd') !== '0'; const v = localStorage.getItem('izakaya-sfxv'); if (v != null) vol = clamp(+v / 100, 0, 1); } catch (e) {}
  let ctx = null, master = null, sizG = null, noise = null;
  function init() {
    if (ctx || !on) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
    ctx = new C(); master = ctx.createGain(); master.gain.value = 0.55 * vol; master.connect(ctx.destination);
    const len = ctx.sampleRate * 2; noise = ctx.createBuffer(1, len, ctx.sampleRate); const d = noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.004 ? 3 : 0.6);
    // 鐵板的滋滋聲：一直在跑的雜訊，音量照煎的狀態調
    const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500;
    const bp = ctx.createBiquadFilter(); bp.type = 'peaking'; bp.frequency.value = 6000; bp.gain.value = 6;
    sizG = ctx.createGain(); sizG.gain.value = 0; src.connect(hp); hp.connect(bp); bp.connect(sizG); sizG.connect(master); src.start();
  }
  function wake() { if (!on) return; init(); if (ctx && ctx.state !== 'running') ctx.resume(); }
  ['pointerdown', 'pointerup', 'touchend'].forEach(e => addEventListener(e, wake, { passive: true, capture: true }));
  function burst(f, q, d, g, type = 'bandpass') { if (!ctx) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gg = ctx.createGain(); gg.gain.setValueAtTime(g, t); gg.gain.exponentialRampToValueAtTime(0.001, t + d); s.connect(fl); fl.connect(gg); gg.connect(master); s.start(t, Math.random()); s.stop(t + d + 0.05); return fl; }
  function tone(f, d, g, type = 'sine', f2) { if (!ctx) return; const t = ctx.currentTime, o = ctx.createOscillator(), gg = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(g, t + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(gg); gg.connect(master); o.start(t); o.stop(t + d + 0.05); }
  return {
    get on() { return on; },
    toggle() { on = !on; try { if (INGAME) localStorage.setItem('izakaya-sfx', on ? '1' : '0'); else localStorage.setItem('izakaya-okf-snd', on ? '1' : '0'); } catch (e) {} if (on) wake(); else if (ctx) ctx.suspend(); return on; },
    sizzle(level) { if (sizG) sizG.gain.setTargetAtTime(clamp(level, 0, 1) * 0.5, ctx.currentTime, 0.15); },
    pop() { tone(700 + Math.random() * 300, 0.08, 0.25, 'triangle', 300); },
    tap() { tone(520, 0.06, 0.18, 'triangle', 380); },
    plop() { tone(220, 0.14, 0.35, 'sine', 90); burst(900, 1, 0.12, 0.2); },
    pour() { burst(1400, 0.7, 0.25, 0.25); },
    hiss() { burst(5000, 0.5, 0.7, 0.55, 'highpass'); },
    whoosh() { if (!ctx) return; const f = burst(400, 2, 0.5, 0.45); if (f) f.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + 0.45); },
    thud() { tone(120, 0.25, 0.7, 'sine', 50); burst(5000, 0.5, 0.9, 0.6, 'highpass'); },
    crack() { burst(2500, 3, 0.07, 0.5); setTimeout(() => burst(1800, 3, 0.05, 0.35), 60); },
    shake() { burst(3500, 1, 0.09, 0.2); },
    ding() { tone(1046, 0.9, 0.3); setTimeout(() => tone(1568, 1.1, 0.25), 120); },
    fanfare() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.5, 0.25, 'triangle'), i * 110)); },
  };
})();

// ---------- 畫面 ----------
const canvas = $('#cv');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
// 解析度先用 1.5 倍；手機跑不動（平均一格超過 24ms）就自動往下調，最低 1 倍
// 2026-12-10 使用者：降解析度後畫面糊、有毛邊 → 回到最高 2 倍，不自動降
// 暫停選單可以切「高畫質（最高 2 倍，預設）／流暢（1.5 倍）」，記在這台裝置；不會自己偷偷降
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let HQ = lsGet('izakaya-okf-hq') !== '0', PERF = lsGet('izakaya-okf-perf') === '1';
let DPR = Math.min(window.devicePixelRatio || 1, HQ ? 2 : 1.5); renderer.setPixelRatio(DPR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1d100b);
const camera = new THREE.PerspectiveCamera(40, 2, 0.1, 60);
let W = 1, H = 1;
function resize() { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

{ const e = new THREE.Scene(); e.background = new THREE.Color(0x2a1a14);
  const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.04).texture; pm.dispose(); scene.environmentIntensity = 0.55; }
scene.add(new THREE.HemisphereLight(0xffd9b8, 0x2c1a1a, 0.55));
const sun = new THREE.DirectionalLight(0xffdcb4, 0.7); sun.position.set(-3, 9, 5); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -4, near: 1, far: 25 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; scene.add(sun);
const rim = new THREE.DirectionalLight(0x8fa8ff, 0.4); rim.position.set(5, 4, -3); scene.add(rim);
const spot = new THREE.SpotLight(0xffc07a, 30, 14, 0.8, 1.0, 1.4); spot.position.set(0.4, 5.4, 2.2); spot.target.position.set(-0.2, 0, 0.2); scene.add(spot, spot.target);
const spot2 = new THREE.SpotLight(0xffb870, 16, 12, 0.75, 0.9, 1.5); spot2.position.set(-1.2, 4.6, 5); spot2.target.position.set(0, 0, 2.1); scene.add(spot2, spot2.target);

const TOP = 0.14; // 鐵板表面高度
// 吧台、牆
const woodT = tex(1024, 256, (x, w, h) => { x.fillStyle = '#3e2417'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.strokeStyle = rnd() < .5 ? '#160a05' : '#5a3420'; x.globalAlpha = .12 + rnd() * .25; x.lineWidth = 1 + rnd() * 3; x.beginPath(); const y = rnd() * h; x.moveTo(0, y); for (let k = 0; k <= 12; k++) x.lineTo(k * w / 12, y + Math.sin(k * .8 + i) * 5); x.stroke(); } }, [2, 3]);
const counter = mesh(new THREE.BoxGeometry(12, 0.3, 7), std(0xffffff, { map: woodT, roughness: 0.62 }), false, true); counter.position.set(0, -0.15, 1); scene.add(counter);
{ const w = mesh(new THREE.PlaneGeometry(16, 6), std(0x2a170e, { roughness: 0.95 }), false, false); w.position.set(0, 2.5, -2.6); scene.add(w);
  // 後面的暖簾和燈籠（遠景，壓暗）
  const nt = tex(512, 256, (x, w, h) => { x.fillStyle = '#5a1a14'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a0e0a'; for (let i = 1; i < 4; i++) x.fillRect(i * w / 4 - 3, 30, 6, h); x.fillStyle = '#f3e3c8'; x.font = 'bold 96px "Noto Serif CJK JP","Noto Serif CJK TC",serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('お好み焼', w / 2, h / 2 + 10); });
  const nr = mesh(new THREE.PlaneGeometry(4.4, 1.4), std(0xffffff, { map: nt, roughness: 0.9 }), false, false); nr.position.set(0, 3.1, -2.55); scene.add(nr);
  const lt = tex(64, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffb066'); g.addColorStop(.5, '#ff8a3a'); g.addColorStop(1, '#c4401a'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(80,20,10,.5)'; for (let i = 1; i < 7; i++) x.fillRect(0, i * h / 7, w, 2); });
  for (const s of [-1, 1]) { const l = mesh(new THREE.SphereGeometry(0.32, 20, 14).scale(1, 1.3, 1), new THREE.MeshStandardMaterial({ map: lt, emissive: 0xff7a30, emissiveMap: lt, emissiveIntensity: 1.6, roughness: 0.8 }), false, false); l.position.set(s * 3.4, 3.0, -2.3); scene.add(l); } }
// 鐵板
const steelMap = tex(1024, 512, (x, w, h) => {
  x.fillStyle = '#3a3835'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { x.strokeStyle = rnd() < .5 ? 'rgba(90,88,84,.18)' : 'rgba(10,10,10,.25)'; x.lineWidth = rnd() * 1.5; const y = rnd() * h, xx = rnd() * w; x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + rr(30, 160), y + rr(-2, 2)); x.stroke(); }
  for (let i = 0; i < 60; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(70,40,18,.35)'); g.addColorStop(1, 'rgba(70,40,18,0)'); x.save(); x.translate(rnd() * w, rnd() * h); x.scale(rr(20, 70), rr(14, 40)); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); }
});
const plateM = mesh(new THREE.BoxGeometry(4.8, 0.14, 2.5), std(0xffffff, { map: steelMap, metalness: 0.7, roughness: 0.45, envMapIntensity: 1.6 }), false, true); plateM.position.set(0, 0.07, -0.1); scene.add(plateM);
{ const base = mesh(new THREE.BoxGeometry(5.0, 0.1, 2.7), std(0x141110, { metalness: 0.4, roughness: 0.6 }), false, true); base.position.set(0, -0.02, -0.1); scene.add(base);
  const gm = std(0xb9b3aa, { metalness: 1, roughness: 0.28 });
  const gt = mesh(new THREE.BoxGeometry(4.8, 0.05, 0.16), gm, false, true); gt.position.set(0, 0.06, 1.23); scene.add(gt);
  const lp = mesh(new THREE.BoxGeometry(4.8, 0.09, 0.03), gm); lp.position.set(0, 0.085, 1.32); scene.add(lp);
  const bl = mesh(new THREE.BoxGeometry(4.8, 0.22, 0.05), gm); bl.position.set(0, 0.18, -1.37); scene.add(bl); }
const PLATE_X = [-2.3, 2.3], PLATE_Z = [-1.25, 1.1];

// ---------- 小工具：動畫、座標 ----------
const anims = [];
function anim(d, fn, done) { const a = { t: 0, d, fn, done }; anims.push(a); return a; }
const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
// 拿起來、走弧線、放下（輕彈一下）
function carry(o, to, d = 0.55, arc = 0.5, done, rotTo) {
  const from = o.position.clone(), r0 = o.rotation.clone();
  const a = anim(d, k => { const e = ease(k); o.position.lerpVectors(from, to, e); o.position.y += Math.sin(Math.PI * e) * arc; if (rotTo) { o.rotation.x = lerp(r0.x, rotTo.x, e); o.rotation.y = lerp(r0.y, rotTo.y, e); o.rotation.z = lerp(r0.z, rotTo.z, e); } }, done); a.obj = o; return a;
}
const V = new THREE.Vector3();
function toScreen(v) { V.copy(v).project(camera); return [(V.x + 1) / 2 * W, (1 - V.y) / 2 * H]; }
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function setRay(x, y) { ndc.set(x / W * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(ndc, camera); }
function planeAt(x, y, py) { setRay(x, y); const p = new THREE.Plane(new THREE.Vector3(0, 1, 0), -py), out = new THREE.Vector3(); return ray.ray.intersectPlane(p, out) ? out : null; }
function hitObj(x, y, list) { setRay(x, y); const h = ray.intersectObjects(list, true); return h[0] || null; }
function pickOf(o) { while (o) { if (o.userData && o.userData.pick) return o.userData.pick; o = o.parent; } return null; }

// 鏡頭：每一步一個視角，平滑移過去
const CAM = {
  title: [[0.2, 2.5, 3.6], [0.55, 0.05, -0.05]],
  batter: [[-1.45, 3.1, 4.75], [-1.45, 0.05, 2.15]],
  mix: [[0.62, 3.3, 4.65], [0.62, 0.0, 1.98]], // 碗放大後往左一點，碗不會被切到
  tep: [[0, 3.75, 3.55], [0, -0.15, 0.3]],
  pour: [[0, 4.5, 4.4], [0, -0.15, 0.75]],
  plate: [[1.43, 3.2, 6.0], [1.43, 0.05, 2.85]],
};
const camCur = { p: new THREE.Vector3(...CAM.title[0]), t: new THREE.Vector3(...CAM.title[1]) }, camGo = { p: camCur.p.clone(), t: camCur.t.clone() };
let camShake = 0, camOrbit = 0;
// 做動作時把鏡頭拉近（凸顯正在做的東西）；手放開後過一下再拉回來
const FOC = { p: new THREE.Vector3(), d: 3, t: 0 };
// 2026-12-10 使用者：一直放大縮小很不舒服 → 做動作時不再自動拉近（保留函式，之後要用再改）
function focus(p, d, hold = 1.4) { }
// 每一步的基本視角也可以跟著某個點（例如大阪燒在哪就看哪）
function camAt(t, d, dir) { camGo.t.copy(t); const v = (dir || new THREE.Vector3(0, 3.9, 3.25)).clone().normalize().multiplyScalar(d); camGo.p.copy(t).add(v); }
function camTo(k, now) { camGo.p.set(...CAM[k][0]); camGo.t.set(...CAM[k][1]); if (now) { camCur.p.copy(camGo.p); camCur.t.copy(camGo.t); } }
// 手機直的時候把鏡頭拉遠一點，不會切到東西
const FP = new THREE.Vector3(), FT = new THREE.Vector3(), CD = new THREE.Vector3(), UPV = new THREE.Vector3(0, 1, 0);
function camStep(dt) {
  if (FOC.t > 0 && !drag) FOC.t -= dt;
  if (FOC.t > 0) { FT.copy(FOC.p); FP.copy(camGo.p).sub(camGo.t).normalize().multiplyScalar(FOC.d).add(FOC.p); } else { FT.copy(camGo.t); FP.copy(camGo.p); }
  const k = 1 - Math.exp(-dt * 3.2); camCur.p.lerp(FP, k); camCur.t.lerp(FT, k);
  const asp = W / H, back = asp < 1.7 ? (1.7 - asp) * 1.1 : 0;
  camera.position.copy(camCur.p); CD.copy(camera.position).sub(camCur.t).normalize(); camera.position.addScaledVector(CD, back);
  if (camOrbit) { CD.copy(camera.position).sub(camCur.t); CD.applyAxisAngle(UPV, Math.sin(camOrbit) * 0.22); camera.position.copy(camCur.t).add(CD); }
  if (camShake > 0) { camera.position.x += (Math.random() - 0.5) * camShake * 0.08; camera.position.y += (Math.random() - 0.5) * camShake * 0.08; camShake = Math.max(0, camShake - dt * 3); }
  camera.lookAt(camCur.t);
}

// ---------- 擺設 ----------
const pickables = [];
function pickable(o, id) { o.userData.pick = id; pickables.push(o); return o; }
// 看不見的點擊範圍（比東西本身大一點，手機上比較好點，碗中間也點得到）
const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
function proxy(o, r, h, y = 0) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), proxyMat); m.position.y = y + h / 2; o.add(m); return o; }
// 調理碗
const BOWL0 = new THREE.Vector3(-1.0, 0, 2.15);
const POUR0 = new THREE.Vector3(-0.2, 0, 2.12); // 倒麵糊時碗的位置
const BS = 1.4; // 調理碗放大（碗是主角）；碗裡的東西都在碗的座標裡，世界座標要乘 BS
const bowl = M.mixBowl(); bowl.scale.setScalar(BS); bowl.position.copy(BOWL0); scene.add(pickable(proxy(bowl, 0.55, 0.4), 'bowl'));
// 碗裡的東西：液面（顏色跟著攪拌變）、麵粉堆、蛋黃、粉塊
const liqMat = std(0xd8c49a, { roughness: 0.25, transparent: true, opacity: 0.95 });
const liq = mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), liqMat, false, true); liq.visible = false; bowl.add(liq);
const flourMound = mesh(M.lumpy(new THREE.SphereGeometry(0.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0.08, 1), std(0xf6f1e8, { roughness: 0.95 })); flourMound.visible = false; bowl.add(flourMound);
const yolks = []; for (let i = 0; i < 3; i++) { const y = new THREE.Group(); const wht = mesh(new THREE.CircleGeometry(0.1, 20).rotateX(-Math.PI / 2), std(0xf3efe2, { roughness: 0.15, transparent: true, opacity: 0.75 }), false); const yk = mesh(new THREE.SphereGeometry(0.045, 16, 10).scale(1, 0.55, 1), std(0xf2a51e, { roughness: 0.15 })); y.add(wht, yk); y.visible = false; bowl.add(y); yolks.push(y); }
const lumpI = new THREE.InstancedMesh(M.lumpy(new THREE.SphereGeometry(0.022, 8, 6), 0.2, 2), std(0xf8f4ea, { roughness: 0.9 }), 40); lumpI.count = 0; lumpI.frustumCulled = false; bowl.add(lumpI);
const chop = M.chopsticks(); chop.visible = false; scene.add(chop);
// 麵粉盒、高湯壺、蛋籃
const flour = M.flourBox(); flour.position.set(-2.45, 0, 1.95); flour.rotation.y = 0.25; scene.add(pickable(proxy(flour, 0.38, 0.3), 'flour'));
const PIT0 = new THREE.Vector3(-2.05, 0, 2.95);
const pit = M.pitcher(); pit.position.copy(PIT0); pit.rotation.y = 0.5; scene.add(pickable(proxy(pit, 0.27, 0.45), 'pitcher'));
const basket = M.eggBasket(); basket.position.set(-2.85, 0, 2.75); scene.add(pickable(proxy(basket, 0.3, 0.25), 'egg'));
const eggsIn = []; for (let i = 0; i < 3; i++) { const e = M.egg(); e.position.set(-2.85 + (i - 1) * 0.1, 0.1, 2.75 + (i % 2) * 0.06); e.rotation.z = 0.5 * (i - 1); scene.add(e); eggsIn.push(e); }
const stream = mesh(new THREE.CylinderGeometry(0.018, 0.012, 1, 8, 1, true).translate(0, -0.5, 0), std(0xc9a05a, { roughness: 0.1, transparent: true, opacity: 0.85 }), false, false); stream.visible = false; scene.add(stream);
// 料台：木托盤、12 個小碗，碗裡是真的料（InstancedMesh）
const trayWood = tex(512, 128, (x, w, h) => { x.fillStyle = '#8a5a34'; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(60,30,12,${rr(.1, .3)})`; x.lineWidth = rr(1, 3); x.beginPath(); const y = rnd() * h; x.moveTo(0, y); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y + Math.sin(k + i) * 3); x.stroke(); } });
const trayG = new THREE.Group(); scene.add(trayG);
{ const t = mesh(new THREE.BoxGeometry(3.3, 0.06, 1.56), std(0xffffff, { map: trayWood, roughness: 0.6 })); t.position.set(1.5, 0.03, 2.3); trayG.add(t); }
const PGEO = {}, PMAT = M.pieceMat();
MIX.forEach(m => { PGEO[m.k] = M.pieceGeo(m.k); });
const trayPos = {};
MIX.forEach((m, i) => {
  const x = 0.2 + (i % 6) * 0.52, z = i < 6 ? 1.82 : 2.68, b = M.smallBowl(i, 0.22); b.position.set(x, 0.06, z); trayG.add(pickable(proxy(b, 0.24, 0.2), 'mix:' + m.k)); trayPos[m.k] = b.position;
  const n = m.k === 'cab' ? 60 : m.k === 'oni' ? 50 : m.k === 'corn' ? 45 : m.k === 'ten' ? 40 : m.k === 'chz' ? 34 : m.k === 'gin' ? 30 : m.k === 'kim' ? 14 : m.k === 'mochi' ? 12 : 9;
  const im = new THREE.InstancedMesh(PGEO[m.k], PMAT, n); im.castShadow = true; const o = new THREE.Object3D(), c = new THREE.Color();
  for (let j = 0; j < n; j++) { const a = rnd() * 7, d = Math.sqrt(rnd()) * 0.14, hh = 0.06 * (1 - d / 0.16) * Math.sqrt(rnd()); o.position.set(Math.cos(a) * d, 0.04 + hh, Math.sin(a) * d); o.rotation.set(rr(-.5, .5), rnd() * 6, rr(-.5, .5)); o.scale.setScalar(m.k === 'ebi' || m.k === 'ika' || m.k === 'tako' ? 1.05 : 1); o.updateMatrix(); im.setMatrixAt(j, o.matrix); c.setHSL(0, 0, rr(0.88, 1)); im.setColorAt(j, c); }
  b.add(im);
});
// 料不限把數；畫面上的料堆、麵糊份量最多算到這幾把（手機才不會卡、麵糊不會滿出鐵板）
const PILE = 3;
// 碗裡已經加的料
const inBowl = {}; MIX.forEach(m => { const im = new THREE.InstancedMesh(PGEO[m.k], PMAT, Math.max(m.hand, 9) * LIM_MAX); im.count = 0; im.frustumCulled = false; im.castShadow = true; bowl.add(im); inBowl[m.k] = { im, list: [] }; });
const BOOM = createBoom({ scene, M, PGEO, PMAT, MIX });
// 豬五花盤
const porkPlate = new THREE.Group(); porkPlate.position.set(0.75, 0, 1.92); scene.add(porkPlate);
porkPlate.add(M.mesh(new THREE.CylinderGeometry(0.5, 0.44, 0.04, 36).translate(0, 0.02, 0), std(0xe9e1d0, { roughness: 0.3 })));
pickable(proxy(porkPlate, 0.5, 0.2), 'pork');
const porkMat = std(0xffffff, { map: M.porkMap, roughness: 0.45, side: THREE.DoubleSide });
const porkOn = porkMat.clone(); // 鋪上去的會慢慢煎熟變色
// 翻回來讓豬五花那面朝上時，醬和海苔粉也要畫得到肉上：用麵糊座標當醬料圖的座標
porkOn.onBeforeCompile = sh => {
  sh.uniforms.paintMap = { value: paintTex };
  sh.vertexShader = 'varying vec2 vPaintUv;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nvPaintUv = vec2((position.x - (${GX0.toFixed(5)})) / ${GW.toFixed(5)}, 1.0 - (position.z - (${GZ0.toFixed(5)})) / ${GD.toFixed(5)});`);
  sh.fragmentShader = 'uniform sampler2D paintMap;\nvarying vec2 vPaintUv;\n' + sh.fragmentShader
    .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 pnt = texture2D(paintMap, vPaintUv);\ndiffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);')
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.16, pnt.a);');
};
function porkGeo(len, wid, yFn) {
  const g = new THREE.PlaneGeometry(len, wid, 30, 5); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getZ(i); p.setY(i, yFn(u, v) + 0.012 * Math.sin(u * 16) + 0.004 * Math.sin(v * 40)); }
  g.computeVertexNormals(); return g;
}
const porkStack = [];
for (let i = 0; i < 8; i++) { const s = mesh(porkGeo(0.78, 0.2, (u) => 0.02 * Math.cos(u * 4)), porkMat); s.position.set(rr(-0.05, 0.05), 0.05 + i * 0.016, (i % 4 - 1.5) * 0.12); s.rotation.y = rr(-0.15, 0.15); porkPlate.add(pickable(s, 'pork')); porkStack.push(s); }
// 鍋蓋
const LID0 = new THREE.Vector3(-0.95, 0.0, 1.92);
const lidO = M.lid(); lidO.position.copy(LID0); lidO.scale.setScalar(0.42); scene.add(pickable(proxy(lidO, 1.3, 0.5), 'lid'));
// 鏟子
const SP_REST = [new THREE.Vector3(2.75, 0.002, -0.45), new THREE.Vector3(2.95, 0.01, -0.1)]; // 鏟子平常放在鐵板右邊的檯面上（鐵板整塊都能倒麵糊，不能壓在上面）
const spats = [M.spatula(), M.spatula()];
spats.forEach((s, i) => { s.position.copy(SP_REST[i]); s.rotation.set(0, Math.PI + 0.12 * (i ? 1 : -1), 0); scene.add(s); });
// 醬料工具（右邊）、撒料工具（左邊）
const TOOL = {};
function addTool(k, o, x, z) { proxy(o, 0.27, 0.55); o.position.set(x, 0, z); o.userData.home = o.position.clone(); o.visible = false; scene.add(pickable(o, 'tool:' + k)); TOOL[k] = o; }
{ const g = new THREE.Group(); const b = M.bottle('sauce'); b.position.set(0.12, 0, 0); g.add(b); const br = M.brush(); br.position.set(-0.14, 0, 0.05); br.rotation.y = 0.3; g.add(br); g.userData.brush = br; addTool('sauce', g, -0.85, 1.8); }
addTool('mayo', M.bottle('mayo'), -0.05, 1.8);
addTool('hot', M.bottle('hot'), 0.6, 1.8);
addTool('nori', M.shaker(), -0.85, 1.8);
addTool('kat', M.katBag(), -0.1, 1.8);
{ const g = M.smallBowl(1, 0.2); const im = new THREE.InstancedMesh(PGEO.gin, PMAT, 24); const o = new THREE.Object3D(); for (let j = 0; j < 24; j++) { const a = rnd() * 7, d = Math.sqrt(rnd()) * 0.12; o.position.set(Math.cos(a) * d, 0.05 + rnd() * 0.04, Math.sin(a) * d); o.rotation.set(rr(-.4, .4), rnd() * 6, 0); o.scale.setScalar(1.2); o.updateMatrix(); im.setMatrixAt(j, o.matrix); } g.add(im); addTool('tgin', g, 0.6, 1.8); }
// 盛盤
const DISH = new THREE.Vector3(0, 0, 2.85); // 盤子半徑 1.37，後緣要在鐵板前緣（1.335）之外
const dish = M.plate(); dish.position.copy(DISH); dish.visible = false; scene.add(dish);


// ---------- 麵糊（高度場）：倒下去會自己攤開，倒在哪裡、倒多少決定形狀 ----------
const GX0 = -2.32, GZ0 = -1.28, GW = 4.64, GD = 2.36, NX = 117, NZ = 60, DX = GW / (NX - 1), DZ = GD / (NZ - 1), NN = NX * NZ;
const F = new Float32Array(NN), Ft = new Float32Array(NN), B1 = new Float32Array(NN), B2 = new Float32Array(NN), NZv = new Float32Array(NN);
for (let i = 0; i < NN; i++) NZv[i] = rnd();
const cover = { sauce: new Uint8Array(NN), mayo: new Uint8Array(NN) };
let Fmin = 0.085, flow = 0;
const flipG = new THREE.Group(), doughG = new THREE.Group(); flipG.add(doughG); scene.add(flipG);
flipG.position.set(0, TOP, 0);
function makeGrid(under) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(NN * 3), uv = new Float32Array(NN * 2), col = new Float32Array(NN * 4), idx = [];
  for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { const i = ix + iz * NX; pos[i * 3] = GX0 + ix * DX; pos[i * 3 + 2] = GZ0 + iz * DZ; uv[i * 2] = ix / (NX - 1); uv[i * 2 + 1] = 1 - iz / (NZ - 1); col[i * 4] = col[i * 4 + 1] = col[i * 4 + 2] = 1; }
  for (let iz = 0; iz < NZ - 1; iz++) for (let ix = 0; ix < NX - 1; ix++) { const a = ix + iz * NX, b = a + 1, c = a + NX, d = c + 1; if (under) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 4)); g.setIndex(idx);
  return g;
}
// 麵糊表面貼圖（生的那面）與煎好那面的貼圖：依加的料畫上看得到的碎料
let topTex = null, undTex = null;
function doughTextures() {
  const has = k => !!(mixCount[k]);
  const draw = (raw) => tex(1024, 520, (x, w, h) => {
    x.fillStyle = raw ? '#e4c48a' : '#f6e6c2'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { x.fillStyle = raw ? `rgba(${rnd() < .5 ? '255,240,200' : '222,190,130'},${rr(.1, .25)})` : `rgba(${rnd() < .5 ? '255,245,215' : '200,150,90'},${rr(.12, .3)})`; x.beginPath(); x.arc(rnd() * w, rnd() * h, rr(4, 22), 0, 7); x.fill(); }
    if (!raw) for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(150,90,40,${rr(.15, .4)})`; x.lineWidth = rr(1, 3); x.beginPath(); const px = rnd() * w, py = rnd() * h; x.moveTo(px, py); for (let k = 0; k < 4; k++) x.lineTo(px + rr(-14, 14), py + rr(-14, 14)); x.stroke(); } // 煎出來的蕾絲紋
    const cab = has('cab') ? 900 * Math.min(1.6, mixCount.cab) : 60; for (let i = 0; i < cab; i++) { const px = rnd() * w, py = rnd() * h; x.strokeStyle = raw ? (rnd() < .6 ? `rgba(178,212,110,${rr(.7, .95)})` : `rgba(236,240,196,${rr(.7, .95)})`) : `rgba(${rnd() < .5 ? '170,150,70' : '120,80,30'},${rr(.35, .7)})`; x.lineWidth = rr(2.5, 5); x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); const a = rnd() * 7, l = rr(14, 40); x.quadraticCurveTo(px + Math.cos(a + .6) * l * .6, py + Math.sin(a + .6) * l * .6, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
    const specks = (n, cols, r0, r1) => { for (let i = 0; i < n; i++) { x.fillStyle = cols[i % cols.length]; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, rr(r0, r1), rr(r0, r1) * 0.6, rnd() * 3, 0, 7); x.fill(); } };
    if (has('ten')) specks(220, raw ? ['#e8c27a', '#d9a85a'] : ['#c88a3a', '#9a6224'], 3, 7);
    if (has('gin')) specks(70, raw ? ['#d9324a'] : ['#9a1f2c'], 2, 5);
    if (has('oni')) specks(110, raw ? ['#5fae3e', '#8cc860'] : ['#3d6a22', '#5c7a2c'], 2, 4);
    if (has('kim')) specks(40, raw ? ['#c8432b'] : ['#8a2a18'], 4, 8);
    if (has('chz')) specks(60, raw ? ['#f5d061'] : ['#d6902a'], 4, 9);
    if (has('corn')) specks(40, raw ? ['#f2c230'] : ['#c88a1a'], 3, 5);
  });
  if (topTex) topTex.dispose(); if (undTex) undTex.dispose();
  topTex = draw(true); undTex = draw(false); topMat.map = topTex; undMat.map = undTex; topMat.needsUpdate = undMat.needsUpdate = true;
  texKey = JSON.stringify(mixCount); try { renderer.initTexture(topTex); renderer.initTexture(undTex); } catch (e) {}
}
// 麵糊的圖很大，畫一次要一點時間：加料時手停下來就先畫好，按「倒上鐵板」才不會卡一下
let texKey = '', texTimer = 0;
function texSoon() { clearTimeout(texTimer); texTimer = setTimeout(() => { if (G.step === 'mix' && !drag && texKey !== JSON.stringify(mixCount)) doughTextures(); }, 700); }
const bumpT = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${rnd() < .5 ? '40,40,40' : '210,210,210'},.35)`; x.beginPath(); x.arc(rnd() * 512, rnd() * 512, rr(5, 18), 0, 7); x.fill(); } for (let i = 0; i < 1200; i++) { x.strokeStyle = rnd() < .5 ? '#c8c8c8' : '#3a3a3a'; x.lineWidth = rr(1.5, 3); x.beginPath(); const px = rnd() * 512, py = rnd() * 512, a = rnd() * 7, l = rr(8, 22); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.6, 1.2); return t; })();
const topMat = std(0xf2e6d0, { vertexColors: true, alphaTest: 0.5, bumpMap: bumpT, bumpScale: 2.4, roughness: 0.85 });
const undMat = std(0xffffff, { vertexColors: true, alphaTest: 0.5, bumpMap: bumpT, bumpScale: 2.4, roughness: 0.7 });
// 刷醬、美乃滋、海苔粉畫在這張圖上（疊在煎好那面），醬的地方比較亮
const paintC = document.createElement('canvas'); paintC.width = 1280; paintC.height = 652; const pctx = paintC.getContext('2d');
const paintTex = new THREE.CanvasTexture(paintC); paintTex.colorSpace = THREE.SRGBColorSpace;
undMat.onBeforeCompile = sh => {
  sh.uniforms.paintMap = { value: paintTex };
  sh.fragmentShader = 'uniform sampler2D paintMap;\n' + sh.fragmentShader
    .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 pnt = texture2D(paintMap, vMapUv);\ndiffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);')
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.16, pnt.a);');
};
topMat.onBeforeCompile = undMat.onBeforeCompile; // 翻偶數次會翻回原本上面那面，醬也要畫得上去
const topG = makeGrid(false), undG = makeGrid(true);
const topMesh = mesh(topG, topMat), undMesh = mesh(undG, undMat, true, false);
topMesh.frustumCulled = undMesh.frustumCulled = false; doughG.add(topMesh, undMesh); doughG.visible = false;
const cidx = (x, z) => { const ix = Math.round((x - GX0) / DX), iz = Math.round((z - GZ0) / DZ); return ix < 0 || iz < 0 || ix >= NX || iz >= NZ ? -1 : ix + iz * NX; };
function Fat(x, z) { const fx = (x - GX0) / DX, fz = (z - GZ0) / DZ; const ix = Math.floor(fx), iz = Math.floor(fz); if (ix < 0 || iz < 0 || ix >= NX - 1 || iz >= NZ - 1) return 0; const tx = fx - ix, tz = fz - iz, i = ix + iz * NX; return lerp(lerp(F[i], F[i + 1], tx), lerp(F[i + NX], F[i + NX + 1], tx), tz); }
const inDough = (x, z) => Fat(x, z) > Fmin * 0.32;
// 煎的顏色：生 → 微黃 → 金黃 → 焦褐 → 焦黑
const BCOL = [[0, 1, .97, .9], [.3, 1, .9, .68], [.55, .95, .72, .42], [.8, .82, .52, .25], [1.0, .55, .3, .12], [1.25, .2, .1, .05]];
function bcol(b, out) { b = Math.max(0, b); for (let i = 1; i < BCOL.length; i++) if (b <= BCOL[i][0] || i === BCOL.length - 1) { const a = BCOL[i - 1], c = BCOL[i], k = clamp((b - a[0]) / (c[0] - a[0]), 0, 1); out[0] = lerp(a[1], c[1], k); out[1] = lerp(a[2], c[2], k); out[2] = lerp(a[3], c[3], k); return out; } return out; }
const tmpC = [0, 0, 0];
let fluff = 1; // 蓋鍋蓋會讓麵糊蓬一點
const Fs = new Float32Array(NN), Fb = new Float32Array(NN);
// 畫出來的高度（料、豬五花、柴魚都用這個貼著表面）
function hOf(f) { return Math.pow(smooth(0, Fmin * 0.9, f), 0.6) * Math.max(f, Fmin * 0.9); }
function FsAt(x, z) { const fx = (x - GX0) / DX, fz = (z - GZ0) / DZ; const ix = Math.floor(fx), iz = Math.floor(fz); if (ix < 0 || iz < 0 || ix >= NX - 1 || iz >= NZ - 1) return 0; const tx = fx - ix, tz = fz - iz, i = ix + iz * NX; return lerp(lerp(Fs[i], Fs[i + 1], tx), lerp(Fs[i + NX], Fs[i + NX + 1], tx), tz); }
const topY = (x, z) => hOf(FsAt(x, z)) * fluff;
// 畫出來的高度先模糊兩次：邊緣變圓、不會有鋸齒
function blurF() {
  Fs.set(F);
  for (let pass = 0; pass < 2; pass++) {
    for (let iz = 0; iz < NZ; iz++) for (let ix = 1; ix < NX - 1; ix++) { const i = ix + iz * NX; Fb[i] = (Fs[i - 1] + Fs[i] * 2 + Fs[i + 1]) * 0.25; }
    for (let iz = 1; iz < NZ - 1; iz++) for (let ix = 0; ix < NX; ix++) { const i = ix + iz * NX; Fs[i] = (Fb[i - NX] + Fb[i] * 2 + Fb[i + NX]) * 0.25; }
  }
}
function updateDough(full) {
  const colorOnly = full === 'color';
  if (!colorOnly) blurF();
  const tp = topG.attributes.position.array, up = undG.attributes.position.array, tc = topG.attributes.color.array, uc = undG.attributes.color.array;
  const lo = Fmin * 0.01, hi = Fmin * 0.04;
  for (let i = 0; i < NN; i++) {
    const f = Fs[i], a = smooth(lo, hi, f), h = hOf(f) * fluff;
    // 外圍壓到鐵板下面，由鐵板表面切出圓滑的邊（不靠透明度切，才不會鋸齒）
    const dip = 0.02 * (1 - smooth(Fmin * 0.04, Fmin * 0.25, f));
    if (!colorOnly) { tp[i * 3 + 1] = h + 0.003 - dip; up[i * 3 + 1] = -h * 0.9 - 0.003 + dip; }
    const e = 1 - smooth(Fmin * 0.35, Fmin * 1.05, f); // 越靠邊緣越先熟
    const b1 = B1[i] * (0.82 + 0.4 * e + 0.22 * (NZv[i] - 0.5));
    // 生的那面：只有邊緣看得出熟了
    bcol(b1 * e * 0.95, tmpC); const mix = e * smooth(0.1, 0.5, B1[i]);
    tc[i * 4] = lerp(1, tmpC[0], mix); tc[i * 4 + 1] = lerp(1, tmpC[1], mix); tc[i * 4 + 2] = lerp(1, tmpC[2], mix); tc[i * 4 + 3] = a;
    if (G.topCooked) { bcol(B2[i] * (0.82 + 0.4 * e + 0.22 * (NZv[i] - 0.5)), tmpC); tc[i * 4] = tmpC[0]; tc[i * 4 + 1] = tmpC[1]; tc[i * 4 + 2] = tmpC[2]; } // 翻過一次之後，原本朝上那面照它煎到哪裡上色
    bcol(b1, tmpC); uc[i * 4] = tmpC[0]; uc[i * 4 + 1] = tmpC[1]; uc[i * 4 + 2] = tmpC[2]; uc[i * 4 + 3] = a;
  }
  topG.attributes.color.needsUpdate = undG.attributes.color.needsUpdate = true;
  if (colorOnly) return;
  topG.attributes.position.needsUpdate = undG.attributes.position.needsUpdate = true;
  if (full !== false) { topG.computeVertexNormals(); undG.computeVertexNormals(); }
}
// 攤開：高出「最薄厚度」的部分往旁邊流；稀的麵糊最薄厚度比較低，會攤得又大又薄
// 邊界的格子也要能往內流（原本邊界只進不出，倒到邊邊會在那裡越積越高，變成一座山）
function spread(iter, k) {
  for (let it = 0; it < iter; it++) {
    Ft.set(F);
    for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) {
      const i = ix + iz * NX, g = Math.max(0, F[i] - Fmin); if (g <= 0) continue;
      const out = g * k;
      if (ix > 0) { Ft[i - 1] += out; Ft[i] -= out; } if (ix < NX - 1) { Ft[i + 1] += out; Ft[i] -= out; }
      if (iz > 0) { Ft[i - NX] += out; Ft[i] -= out; } if (iz < NZ - 1) { Ft[i + NX] += out; Ft[i] -= out; }
    }
    F.set(Ft);
  }
  dirtyF();
}
// 麵糊攤到鐵板邊邊：整片往內滑一格（不會被邊緣切成一條直線）
function keepOffEdge() {
  const band = 3, thr = Fmin * 0.3; let L2 = 0, Rr = 0, T2 = 0, Bt = 0;
  for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { if (F[ix + iz * NX] <= thr) continue; if (ix < band) L2 = 1; if (ix >= NX - band) Rr = 1; if (iz < band) T2 = 1; if (iz >= NZ - band) Bt = 1; }
  const sx = L2 && !Rr ? 1 : Rr && !L2 ? -1 : 0, sz = T2 && !Bt ? 1 : Bt && !T2 ? -1 : 0; if (!sx && !sz) return;
  Ft.fill(0);
  for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { const jx = clamp(ix + sx, 0, NX - 1), jz = clamp(iz + sz, 0, NZ - 1); Ft[jx + jz * NX] += F[ix + iz * NX]; }
  F.set(Ft); dirtyF();
  for (const k in pieceSets) pieceSets[k].list.forEach(p => { p.x += sx * DX; p.z += sz * DZ; });
}
function splat(x, z, vol, r) {
  x = clamp(x, GX0 + r * 2.5, GX0 + GW - r * 2.5); z = clamp(z, GZ0 + r * 2.5, GZ0 + GD - r * 2.5); // 倒的位置不會在格子外（不然整碗會擠進邊上幾格）
  const ix0 = Math.floor((x - r * 2 - GX0) / DX), ix1 = Math.ceil((x + r * 2 - GX0) / DX), iz0 = Math.floor((z - r * 2 - GZ0) / DZ), iz1 = Math.ceil((z + r * 2 - GZ0) / DZ);
  let sum = 0; const ws = [];
  for (let iz = Math.max(1, iz0); iz <= Math.min(NZ - 2, iz1); iz++) for (let ix = Math.max(1, ix0); ix <= Math.min(NX - 2, ix1); ix++) { const dx = GX0 + ix * DX - x, dz = GZ0 + iz * DZ - z, w = Math.exp(-(dx * dx + dz * dz) / (r * r)); if (w > 0.01) { ws.push(ix + iz * NX, w); sum += w; } }
  if (!sum) return;
  for (let j = 0; j < ws.length; j += 2) F[ws[j]] += vol * ws[j + 1] / sum / (DX * DZ);
  dirtyF();
}
let Fver = 0, statsVer = -1, statsMemo = null;
const dirtyF = () => { Fver++; };
function doughStats() {
  if (statsVer === Fver && statsMemo) return statsMemo;
  let A = 0, cx = 0, cz = 0, w = 0, vol = 0;
  for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { const i = ix + iz * NX, f = F[i]; vol += f; if (f > Fmin * 0.3) { A++; cx += (GX0 + ix * DX) * f; cz += (GZ0 + iz * DZ) * f; w += f; } }
  statsVer = Fver; return (statsMemo = { area: A * DX * DZ, cells: A, cx: w ? cx / w : 0, cz: w ? cz / w : 0, vol: vol * DX * DZ });
}
// 圓度：從中心往 48 個方向量半徑，越一致越圓
function roundness() {
  const s = doughStats(); if (s.cells < 30) return 0;
  const rs = []; for (let a = 0; a < 48; a++) { const th = a / 48 * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th); let r = 0; for (let d = 0.02; d < 1.6; d += 0.01) { if (Fat(s.cx + c * d, s.cz + sn * d) > Fmin * 0.3) r = d; } rs.push(r); }
  const m = rs.reduce((a, b) => a + b, 0) / rs.length, sd = Math.sqrt(rs.reduce((a, b) => a + (b - m) ** 2, 0) / rs.length);
  return clamp(1 - (sd / Math.max(0.05, m)) * 2.4, 0, 1);
}
let b1Avg = 0, b2Avg = 0;
// 現在朝上的是哪一面：翻奇數次＝原本底面（undMesh），偶數次翻回來＝原本上面（topMesh）
const downB2 = () => !!(G.flipN & 1), upIsTop = () => G.flipN > 0 && !(G.flipN & 1);
function avgB(arr) { let s = 0, n = 0; for (let i = 0; i < NN; i++) if (F[i] > Fmin * 0.3) { s += arr[i]; n++; } return n ? s / n : 0; }

// ---------- 麵糊裡的料（兩面都有，煎好那面的顏色深一點） ----------
const pieceSets = {}; // k → { top, und, list:[{x,z,tx,tz,ry,rx,s,k,side}] }
function pieceSet(k) {
  if (pieceSets[k]) return pieceSets[k];
  const n = (MIX.find(m => m.k === k).hand * PILE) * 2 + 4, top = new THREE.InstancedMesh(PGEO[k], PMAT, n), und = new THREE.InstancedMesh(PGEO[k], PMAT, n);
  top.count = und.count = 0; top.castShadow = und.castShadow = true; top.frustumCulled = und.frustumCulled = false; doughG.add(top, und);
  return (pieceSets[k] = { top, und, list: [] });
}
const PO = new THREE.Object3D(), PC = new THREE.Color();
function layoutPieces() {
  for (const k in pieceSets) {
    const S = pieceSets[k]; let nt = 0, nu = 0;
    for (const p of S.list) {
      const h = topY(p.x, p.z), ok = Fat(p.x, p.z) > Fmin * 0.3; const sc = ok ? p.s : 0.0001;
      if (p.side === 0) { PO.position.set(p.x, h - 0.01 * p.s, p.z); PO.rotation.set(p.rx, p.ry, 0); PO.scale.setScalar(sc); PO.updateMatrix(); S.top.setMatrixAt(nt, PO.matrix); const ck = G.topCooked ? clamp(b2Avg / 0.6, 0, 1) : 0; PC.setHSL(0, 0, p.l); PC.r *= 1 - 0.08 * ck; PC.g *= 1 - 0.2 * ck; PC.b *= 1 - 0.34 * ck; S.top.setColorAt(nt, PC); nt++; }
      else { PO.position.set(p.x, -h * 0.9 - 0.006 * p.s, p.z); PO.rotation.set(Math.PI + p.rx, p.ry, 0); PO.scale.setScalar(sc); PO.updateMatrix(); S.und.setMatrixAt(nu, PO.matrix); PC.setRGB(0.92 * p.l, 0.8 * p.l, 0.66 * p.l); S.und.setColorAt(nu, PC); nu++; }
    }
    S.top.count = nt; S.und.count = nu; S.top.instanceMatrix.needsUpdate = S.und.instanceMatrix.needsUpdate = true; if (S.top.instanceColor) S.top.instanceColor.needsUpdate = true; if (S.und.instanceColor) S.und.instanceColor.needsUpdate = true;
  }
}
function randInDough() { const s = doughStats(); for (let t = 0; t < 200; t++) { const x = s.cx + rr(-1.4, 1.4), z = s.cz + rr(-1.2, 1.2); if (Fat(x, z) > Fmin * 0.7) return [x, z]; } return [s.cx, s.cz]; }

// ---------- 遊戲狀態 ----------
let G = null;
function newGame() {
  G = { step: 'title', flour: 0, dashi: 0, eggs: 0, mixQ: 0, over: 0, stirAng: 0, mix: {}, vol0: 0, poured: 0, pourDone: false, shaped: 0, pork: 0, lid: 0, lidOn: false, cookT: 0,
    b1: 0, b2: 0, flip: '', flipN: 0, folded: false, flew: false, topCooked: false, porkB: 0, keepAdd: 0, keepMax: null, sauceCov: 0, mayoCov: 0, nori: 0, kat: 0, tgin: 0, tool: '', round: 0, heat: 0, hintFlags: {}, lim: rollLimit(), wob: 0 };
  mixCount = {};
  G.mixQ2 = 0;
}
let mixCount = {};
newGame();

// ---------- 介面 ----------
const ui = $('#ui');
const hud = el('div', 'hud', ui, `<div class="step"><b id="sn">1</b><div><span id="st"></span><small id="sd"></small></div></div>`);
const dots = el('div', 'dots', ui);
const STEPS = [['batter', '調麵糊'], ['mix', '加料'], ['pour', '倒上鐵板'], ['cook', '煎'], ['flip', '翻面'], ['sauce', '刷醬'], ['top', '撒料'], ['plate', '完成']];
STEPS.forEach(() => el('i', '', dots));
const ctl = el('div', 'ctl', ui, `<button data-a="snd" aria-label="${L('音效')}">${SND.on ? '🔊' : '🔇'}</button><button data-a="pause" aria-label="${L('暫停')}">❚❚</button>`);
const gauges = el('div', 'gauges', ui);
const acts = el('div', 'acts', ui);
const lbls = el('div', 'lbls', ui);
const fx = el('div', 'fx', ui);
const fing = el('div', 'finger', ui, '👆');
const toastE = el('div', 'toast', ui);
const ov = el('div', 'ov', document.body);
let toastT = 0;
function toast(s, k) { toastE.textContent = L(s); toastE.className = 'toast on' + (k ? ' ' + k : ''); toastT = 2.2; }
function floatText(s, x, y, cls) { const e = el('div', 'ft' + (cls ? ' ' + cls : ''), fx, s); e.style.left = x + 'px'; e.style.top = y + 'px'; setTimeout(() => e.remove(), 1200); }
function setStep(id) {
  G.step = id; const i = STEPS.findIndex(s => s[0] === id);
  spats.forEach(s => { s.visible = !['batter', 'mix', 'pour', 'boom'].includes(id); }); // 前面幾步用不到鏟子，放在畫面邊緣會被切掉、被量表蓋住
  hud.classList.toggle('slim', ['cook', 'flip', 'sauce', 'top'].includes(id));
  hud.style.display = dots.style.display = i >= 0 && id !== 'plate' ? '' : 'none';
  if (i >= 0) { $('#sn').textContent = i + 1; $('#st').textContent = L(STEPS[i][1]); [...dots.children].forEach((d, j) => d.className = j < i ? 'on' : j === i ? 'now' : ''); }
  gauges.innerHTML = ''; acts.innerHTML = ''; lbls.innerHTML = ''; fingSpec = null;
}
function desc(s) { $('#sd').textContent = L(s); }
function btn(label, a, cls) { const b = el('button', 'act ' + (cls || ''), acts, L(label)); b.dataset.a = a; return b; }
function gaugeBox(id, title) { return el('div', 'g', gauges, `<div class="t">${L(title)}<em id="${id}v"></em></div><div class="bar" id="${id}b"><div class="zone"></div><div class="mk"></div></div>`); }
function setGauge(id, val, zone, label, grad) {
  const b = $('#' + id + 'b'); if (!b) return; b.querySelector('.mk').style.left = clamp(val, 0, 1) * 100 + '%';
  const z = b.querySelector('.zone'); if (zone) { z.style.display = ''; z.style.left = zone[0] * 100 + '%'; z.style.width = (zone[1] - zone[0]) * 100 + '%'; } else z.style.display = 'none';
  if (grad) b.style.background = grad; $('#' + id + 'v').textContent = L(label || '');
}
// 手指示範
let fingSpec = null, fingT = 0;
function fingStep(dt) {
  if (!fingSpec || SV.n > 0) { fing.style.display = 'none'; return; }
  fingT += dt; const s = typeof fingSpec === 'function' ? fingSpec() : fingSpec; if (!s) { fing.style.display = 'none'; return; }
  const LOOP = 1.8, k = (fingT % LOOP) / LOOP; let x, y, sc = 1, op = 1;
  if (s.kind === 'tap') { x = s.a[0]; y = s.a[1]; sc = k < 0.3 ? 1.25 - k : k < 0.45 ? 0.9 : 1; op = k > 0.85 ? (1 - k) / 0.15 : 1; }
  else if (s.kind === 'slide') { const m = ease(clamp((k - 0.15) / 0.65, 0, 1)); x = lerp(s.a[0], s.b[0], m); y = lerp(s.a[1], s.b[1], m); op = k < 0.1 ? k * 10 : k > 0.88 ? (1 - k) / 0.12 : 1; }
  else { x = s.a[0] + Math.cos(k * Math.PI * 4) * s.r; y = s.a[1] + Math.sin(k * Math.PI * 4) * s.r * 0.6; }
  fing.style.display = 'block'; fing.style.transform = `translate(${x - 17}px,${y - 4}px) scale(${sc})`; fing.style.opacity = op;
}
function label(txt, v3, cls) { const [x, y] = toScreen(v3); const e = el('div', 'lbl' + (cls ? ' ' + cls : ''), lbls, L(txt)); e.style.left = x + 'px'; e.style.top = y + 'px'; e._w = v3.clone(); return e; }
function placeLabels() { for (const e of lbls.children) if (e._w) { const [x, y] = toScreen(e._w); e.style.left = x + 'px'; e.style.top = y + 'px'; } }
function hint(id, s) { if (G.hintFlags[id]) return; G.hintFlags[id] = 1; toast(s); }

// ---------- 各步驟 ----------
const TOOLW = new THREE.Vector3();
function flourMoundScale() { const s = Math.min(1, G.flour / 4) * (1 - G.mixQ); flourMound.visible = s > 0.05; flourMound.scale.set(0.4 + s * 0.8, 0.3 + s * 0.9, 0.4 + s * 0.8); }
function batterLevel() { const v = G.flour * 0.6 + G.dashi * 1.6 + G.eggs * 0.25; return { v, y: 0.04 + Math.min(0.28, v * 0.028), r: 0.26 + Math.min(0.24, v * 0.028) }; }
function ratio() { return G.flour ? G.dashi / (G.flour * 0.15) : 0; }
function updateBowl() {
  const L0 = batterLevel(); liq.visible = L0.v > 0.05; liq.position.y = L0.y; liq.scale.setScalar(L0.r);
  // 顏色：還沒攪＝透明高湯色；攪勻＝麵糊奶油色；稀的偏淡、稠的偏黃
  const base = new THREE.Color(0xc9a05a), bat = new THREE.Color(0xecd39c).lerp(new THREE.Color(0xf3e6c6), clamp((ratio() - 1) * 0.6, 0, 1));
  const m = G.flour ? clamp(G.mixQ * 1.2, 0, 1) : 0; liqMat.color.copy(base).lerp(bat, G.flour ? 0.35 + 0.65 * m : 0); liqMat.opacity = G.flour ? 1 : 0.9; liqMat.roughness = lerp(0.12, 0.35, m);
  flourMoundScale(); flourMound.position.y = L0.y - 0.02;
  yolks.forEach((y, i) => { y.visible = i < G.eggs && G.mixQ < 0.35; y.position.set(Math.cos(i * 2.1 + G.stirAng) * 0.13, L0.y + 0.002, Math.sin(i * 2.1 + G.stirAng) * 0.13); y.scale.setScalar(1 - G.mixQ * 2); });
  const n = G.flour ? Math.round((1 - clamp(G.mixQ, 0, 1)) * 36) : 0; lumpI.count = n; const o = new THREE.Object3D();
  for (let j = 0; j < n; j++) { const a = j * 2.4 + G.stirAng * (0.6 + (j % 5) * 0.1), d = 0.05 + ((j * 37) % 100) / 100 * (L0.r - 0.08); o.position.set(Math.cos(a) * d, L0.y + 0.008, Math.sin(a) * d); o.scale.setScalar(0.6 + (j % 3) * 0.3); o.updateMatrix(); lumpI.setMatrixAt(j, o.matrix); }
  lumpI.instanceMatrix.needsUpdate = true;
  // 碗裡的料跟著液面、跟著攪拌轉
  for (const m2 of MIX) { const B = inBowl[m2.k]; B.list.forEach((p, j) => { const a = p.a + G.stirAng * 0.8 * p.sp; o.position.set(Math.cos(a) * p.d * p.R, L0.y + 0.012 + p.up - p.sink * G.mixQ2 * 0.03, Math.sin(a) * p.d * p.R); o.rotation.set(p.rx, p.ry + G.stirAng * 0.5, 0); o.scale.setScalar(p.fly ? p.fs : 1); if (p.fly) o.position.copy(p.fly); o.updateMatrix(); B.im.setMatrixAt(j, o.matrix); }); B.im.count = B.list.length; B.im.instanceMatrix.needsUpdate = true; }
}
const STEP = {};
// ---------- 爆滿 ----------
let warnE = null, warnT = 0;
function warn(s) { clearWarn(); warnE = el('div', 'boomwarn', document.body, '⚠️ ' + L(s) + ' 💦'); warnT = setTimeout(clearWarn, 1500); }
function clearWarn() { clearTimeout(warnT); if (warnE) warnE.remove(); warnE = null; }
// 過一段遊戲時間再做（暫停會跟著停；重開了就不做）
function later(t, fn) { const g = G; anim(t, () => {}, () => { if (G === g) fn(); }); }
function burstBowl() {
  setStep('boom'); drag = null; chop.visible = false; clearWarn(); clearTimeout(texTimer); SHOP.hide();
  later(0.55, () => {
    SND.thud(); SND.whoosh(); camShake = 1.4; G.wob = 0; bowl.rotation.z = 0;
    el('div', 'boomstamp', document.body, '💥 ' + L('爆滿啦！'));
    MIX.forEach(m => inBowl[m.k].list.forEach(p => {
      const a = rnd() * 7, L0 = batterLevel(), from = p.fly ? p.fly.clone() : new THREE.Vector3(Math.cos(p.a) * p.d * p.R, L0.y + p.up, Math.sin(p.a) * p.d * p.R), to = new THREE.Vector3(Math.cos(a) * rr(0.7, 2.2), rr(-0.1, 0.1), Math.sin(a) * rr(0.7, 1.8)), h = rr(0.5, 1.6);
      p.gone = true; p.fly = from.clone(); anim(rr(0.5, 0.8), k => { p.fly.lerpVectors(from, to, k); p.fly.y += Math.sin(Math.PI * k) * h; });
    }));
  });
  later(1.45, () => {
    BOOM.clear(); MIX.forEach(m => { inBowl[m.k].list.length = 0; inBowl[m.k].im.count = 0; });
    [flour, pit, basket, bowl, trayG, porkPlate, ...eggsIn].forEach(o => o.visible = false); dish.visible = true; spot2.intensity = 34;
    const heap = BOOM.mound(G.mix, 0, DISH.z); camAt(new THREE.Vector3(0, 0.55, DISH.z), 4.7);
    anim(0.55, k => { heap.position.y = (1 - k * k) * 1.6; }, () => { SND.plop(); camShake = 0.6; puff(new THREE.Vector3(0, 0.7, DISH.z), 0xf3e6c6, 10); });
  });
  later(2.9, () => { document.querySelectorAll('.boomstamp').forEach(e => e.remove()); boomScreen(); });
}
function boomPhoto() {
  const c = shot(960), t = document.createElement('canvas'); t.width = 480; t.height = 360;
  const k = c.width / W, [x, y] = toScreen(new THREE.Vector3(0, 0.6, DISH.z)), [x2] = toScreen(new THREE.Vector3(1.4, 0.6, DISH.z));
  const sw = Math.min(c.width, c.height * 4 / 3, Math.abs(x2 - x) * 2.3 * k), sh = sw * 3 / 4;
  t.getContext('2d').drawImage(c, clamp(x * k - sw / 2, 0, c.width - sw), clamp(y * k - sh / 2, 0, c.height - sh), sw, sh, 0, 0, 480, 360); return t.toDataURL('image/jpeg', 0.88);
}
function boomScreen() {
  const say = roast(G.mix); SND.ding();
  if (SHOP.S.on) { SHOP.boom(say, boomPhoto()); return; }
  ov.className = 'ov on boom'; ov.innerHTML = `<div class="boomttl">💥 ${L('爆滿啦！')}</div><div class="bub boss"><small>${L('老闆')}</small>${say.self}<br>${say.boss}</div>
    <div class="boombtn"><button data-a="again" class="go">🔁 ${L('再做一份')}</button><button data-a="exit">${INGAME ? '🏠 ' + L('離開') : '🏠 ' + L('標題')}</button></div>`;
}
STEP.batter = {
  enter() {
    setStep('batter'); camTo('batter'); G.mixQ2 = 0; trayG.visible = false;
    gaugeBox('thick', '稠度'); gaugeBox('stir', '攪拌'); this.refresh();
  },
  refresh() {
    const r = ratio(); let lab = !G.flour ? L('還沒有麵粉') : r < 0.55 ? L('太稠') : r < 0.8 ? L('偏稠') : r <= 1.25 ? L('剛好') : r <= 1.6 ? L('偏稀') : L('太稀');
    setGauge('thick', clamp(r / 2.2, 0, 1), [0.8 / 2.2, 1.25 / 2.2], lab, 'linear-gradient(90deg,#c9a46a,#f3e1b0 40%,#f3e1b0 60%,#e9e2d0)');
    setGauge('stir', clamp(G.mixQ, 0, 1), [0.85, 1], G.over > 4 ? L('攪過頭了') : G.mixQ >= 0.85 ? L('滑順') : G.mixQ > 0.4 ? L('還有粉塊') : L('還沒攪'), 'linear-gradient(90deg,#e9e2d0,#f3d89a)');
    const need = !G.flour ? '① 點麵粉盒，舀幾匙麵粉進碗（舀越多，大阪燒越大）' : G.dashi < 0.08 ? '② 把高湯壺拖到碗上面倒高湯' : !G.eggs ? '③ 點雞蛋，打一顆進去（可以不加）' : G.mixQ < 0.6 ? '④ 手指在碗裡畫圈攪拌' : '可以繼續調整，好了就按「下一步」';
    desc(need);
    acts.innerHTML = ''; const b = btn('下一步：加料 →', 'next'); b.disabled = !(G.flour >= 1 && G.dashi >= 0.08 && G.mixQ >= 0.6);
    fingSpec = () => { if (drag) return null; if (!G.flour) return { kind: 'tap', a: toScreen(flour.position.clone().setY(0.25)) }; if (G.dashi < 0.08) return { kind: 'slide', a: toScreen(PIT0.clone().setY(0.35)), b: toScreen(BOWL0.clone().setY(0.6 * BS)) }; if (G.mixQ < 0.6 && G.eggs) return { kind: 'circle', a: toScreen(BOWL0.clone().setY(0.3 * BS)), r: 46 }; return null; };
    lbls.innerHTML = ''; label('麵粉', flour.position.clone().add(new THREE.Vector3(0, 0, 0.36))); label('高湯', PIT0.clone().add(new THREE.Vector3(0, 0, 0.3))); label('雞蛋', basket.position.clone().add(new THREE.Vector3(0, 0, 0.3)));
  },
  tap(id) {
    if (id === 'flour') {
      if (busy.scoop) return; if (G.flour >= 7) { toast(L('麵粉已經很多了！')); return; }
      busy.scoop = 1; focus(new THREE.Vector3(-1.65, 0.2, 2.05), 2.9, 1.8); const sc = flour.userData.scoop, home = sc.position.clone(), homeR = sc.rotation.clone();
      const wp = sc.getWorldPosition(new THREE.Vector3()); flour.remove(sc); scene.add(sc); sc.position.copy(wp); sc.rotation.set(0, 0, 0); sc.userData.fill.visible = true;
      SND.tap();
      carry(sc, BOWL0.clone().add(new THREE.Vector3(0.05, 0.5 * BS, 0.1)), 0.45, 0.35, () => {
        anim(0.3, k => { sc.rotation.z = -k * 2.2; }, () => {
          sc.userData.fill.visible = false; G.flour++; puff(BOWL0.clone().setY(0.35 * BS), 0xffffff); SND.plop(); G.mixQ *= 0.55; updateBowl(); STEP.batter.refresh();
          floatText('+1 ' + L('匙'), ...toScreen(BOWL0.clone().setY(0.6 * BS)));
          carry(sc, flour.localToWorld(home.clone()), 0.4, 0.3, () => { scene.remove(sc); flour.add(sc); sc.position.copy(home); sc.rotation.copy(homeR); busy.scoop = 0; }, new THREE.Euler(0, 0, 0));
        });
      });
    } else if (id === 'egg') {
      if (busy.egg) return; if (G.eggs >= 3) { toast(L('蛋已經夠了')); return; }
      busy.egg = 1; focus(new THREE.Vector3(-1.4, 0.25, 2.15), 2.6, 1.6); const e = eggsIn[2 - G.eggs]; e.visible = false; const eg = M.egg(); eg.position.copy(e.position); scene.add(eg); SND.tap();
      carry(eg, BOWL0.clone().add(new THREE.Vector3(0.12 * BS, 0.62 * BS, 0.05)), 0.45, 0.3, () => {
        SND.crack(); scene.remove(eg);
        SHELL_MAT.opacity = 1; const h1 = M.mesh(SHELL_GEO, SHELL_MAT), h2 = h1.clone(); h2.rotation.x = Math.PI;
        const p0 = BOWL0.clone().add(new THREE.Vector3(0.12 * BS, 0.62 * BS, 0.05)); h1.position.copy(p0); h2.position.copy(p0); scene.add(h1, h2);
        anim(0.4, k => { h1.position.set(p0.x - k * 0.25, p0.y + k * 0.1, p0.z); h1.rotation.z = k * 1.2; h2.position.set(p0.x + k * 0.25, p0.y + k * 0.05, p0.z); h2.rotation.z = Math.PI - k; h1.material.opacity = 1 - k; }, () => { scene.remove(h1, h2); });
        G.eggs++; G.mixQ *= 0.8; updateBowl(); STEP.batter.refresh(); busy.egg = 0; SND.plop();
      });
    }
  },
  down(id, x, y) {
    if (id === 'pitcher') { drag = { kind: 'pitcher' }; SND.tap(); focus(new THREE.Vector3(-1.3, 0.3, 2.2), 2.9, 1); return true; }
    const p = planeAt(x, y, 0.3 * BS); if (p && p.distanceTo(new THREE.Vector3(BOWL0.x, 0.3 * BS, BOWL0.z)) < 0.62 * BS) {
      if (!G.flour && G.dashi < 0.01) { toast(L('碗裡還是空的，先舀麵粉')); return true; }
      drag = { kind: 'stir', last: null }; chop.visible = true; focus(BOWL0.clone().setY(0.2), 2.3, 1); return true;
    }
    return false;
  },
  move(x, y, dt) {
    if (drag.kind === 'pitcher') {
      const p = planeAt(x, y, 0.6); if (!p) return; pit.position.set(p.x - 0.18, 0.6, p.z);
      const sp = pit.localToWorld(pit.userData.spout.clone()), d = Math.hypot(sp.x - BOWL0.x, sp.z - BOWL0.z);
      const tilt = d < 0.45 * BS ? 1.05 : 0.15; pit.rotation.z = lerp(pit.rotation.z, -tilt, 0.25); pit.rotation.y = lerp(pit.rotation.y, 0, 0.2);
      const pouring = d < 0.48 * BS && -pit.rotation.z > 0.8;
      stream.visible = pouring;
      if (pouring) {
        const L0 = batterLevel(); const top = pit.localToWorld(pit.userData.spout.clone()); stream.position.copy(top); stream.scale.set(1, Math.max(0.05, top.y - (BOWL0.y + L0.y * BS)), 1);
        if (G.dashi < 1.6) { G.dashi += dt * 0.32; G.mixQ = Math.max(0, G.mixQ - dt * 0.15); if (Math.random() < dt * 6) SND.pour(); }
        else hint('full', L('快滿出來了！'));
        updateBowl(); this.refresh();
      }
    } else if (drag.kind === 'stir') {
      const L0 = batterLevel(); const p = planeAt(x, y, BOWL0.y + L0.y * BS); if (!p) return;
      const dx = p.x - BOWL0.x, dz = p.z - BOWL0.z, r = Math.hypot(dx, dz), rc = Math.min(r, (L0.r - 0.05) * BS), a = Math.atan2(dz, dx);
      chop.position.set(BOWL0.x + Math.cos(a) * rc, BOWL0.y + L0.y * BS - 0.04, BOWL0.z + Math.sin(a) * rc); chop.rotation.set(0.35 * Math.sin(a), 0, -0.35 * Math.cos(a));
      if (drag.last != null && r > 0.035 * BS) { let da = a - drag.last; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; da = clamp(da, -0.8, 0.8);
        G.stirAng += da; const turn = Math.abs(da) / (Math.PI * 2);
        if (G.flour) { if (G.mixQ < 1) G.mixQ = Math.min(1.2, G.mixQ + turn * 0.26); else G.over += turn; }
        if (Math.random() < Math.abs(da) * 0.6) SND.pour();
        if (G.over > 4) hint('over', L('攪太久會出筋，就不蓬鬆了喔')); }
      drag.last = r > 0.035 * BS ? a : drag.last; updateBowl(); this.refresh();
    }
  },
  up() {
    if (drag.kind === 'pitcher') { stream.visible = false; carry(pit, PIT0, 0.4, 0.2, null, new THREE.Euler(0, 0.5, 0)); }
    if (drag.kind === 'stir') chop.visible = false;
  },
  next() { if (G.mixQ >= 0.6) STEP.mix.enter(); },
};
const busy = {};
// 蛋殼：材質先做好一份（每打一顆蛋都新做會在手機上卡一下）
const SHELL_GEO = new THREE.SphereGeometry(0.06 * BS, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.3, 1), SHELL_MAT = std(0xf0dcc0, { side: THREE.DoubleSide, transparent: true });
{ const w = M.mesh(SHELL_GEO, SHELL_MAT); w.visible = false; scene.add(w); }
STEP.mix = {
  enter() {
    setStep('mix'); camTo('mix'); trayG.visible = true; [flour, pit, basket, ...eggsIn].forEach(o => o.visible = false); desc('點一下或拖料台上的料，一次一把加進碗裡（想抓幾把就幾把）。加好可以在碗裡畫圈拌一拌');
    el('div', 'g wide', gauges, `<div class="t">${L('這份加了')}<em id="mixn">0 ${L('樣')}</em></div><div class="mini" id="mixl"><span class="dim">${L('還沒加料，也可以只吃麵糊')}</span></div>`);
    btn('下一步：倒上鐵板 →', 'next');
    this.labels(); texSoon(); fingSpec = () => Object.keys(G.mix).length || drag ? null : { kind: 'tap', a: toScreen(trayPos.cab.clone().setY(0.2)) };
  },
  labels() { lbls.innerHTML = ''; MIX.forEach(m => { const e = label(L(m.n) + (G.mix[m.k] ? '×' + G.mix[m.k] : ''), trayPos[m.k].clone().add(new THREE.Vector3(0, 0, 0.27)), G.mix[m.k] ? 'on' : ''); }); },
  refresh() {
    const ks = Object.keys(G.mix); $('#mixn').textContent = ks.length + ' ' + L('樣');
    $('#mixl').innerHTML = ks.length ? ks.slice(0, 6).map(k => `<span>${L(MIXN[k])}${G.mix[k] > 1 ? '×' + G.mix[k] : ''}</span>`).join('') + (ks.length > 6 ? `<span>+${ks.length - 6}</span>` : '') : `<span class="dim">${L('還沒加料，也可以只吃麵糊')}</span>`;
    this.labels();
  },
  tap(id, at) {
    if (!id || !id.startsWith('mix:')) return; const k = id.slice(4), m = MIX.find(x => x.k === k);
    G.mix[k] = (G.mix[k] || 0) + 1; mixCount[k] = Math.min(PILE, G.mix[k]); focus(trayPos[k].clone().add(BOWL0).multiplyScalar(0.5).setY(0.2), 2.9, 1.4); G.mixQ2 = Math.max(0, (G.mixQ2 || 0) - 0.3); SND.tap();
    const B = inBowl[k], from = at || trayPos[k].clone().setY(0.3), L0 = batterLevel();
    // 料一直往上疊（2026/12/14 爆滿彩蛋）：加愈多堆愈高、愈往碗邊攤
    const T = handfuls(G.mix), grow = clamp((T - 3) / 16, 0, 1), rad = lerp(L0.r, 0.47, grow), n = Math.max(m.hand, 9);
    for (let j = 0; j < n; j++) {
      const d = Math.sqrt(rnd()) * 0.9, up = grow * 0.55 * Math.pow(1 - d * d * 0.85, 0.9) * (j % 2 ? rr(0.75, 1) : rnd());
      const p = { a: rnd() * 7, d, R: rad, up, rx: rr(-.6, .6) * (1 + grow), ry: rnd() * 6, sp: rr(0.6, 1.4), sink: rnd(), fly: from.clone().sub(BOWL0).divideScalar(BS), fs: 1 };
      B.list.push(p); const to = new THREE.Vector3(Math.cos(p.a) * d * rad, L0.y + 0.02 + up, Math.sin(p.a) * d * rad), f0 = p.fly.clone(), dl = j * 0.02;
      anim(0.5 + dl, kk => { if (!p.fly || p.gone) return; const e = ease(clamp((kk * (0.5 + dl) - dl) / 0.5, 0, 1)); p.fly.lerpVectors(f0, to, e); p.fly.y += Math.sin(Math.PI * e) * 0.5; }, () => { if (!p.gone) p.fly = null; });
    }
    setTimeout(() => { SND.plop(); puff(BOWL0.clone().setY(0.4 * BS), 0xf3e6c6, 4); }, 480);
    floatText('+ ' + L(m.n), ...toScreen(BOWL0.clone().setY(0.7 * BS)));
    this.refresh(); texSoon();
    if (T >= G.lim) burstBowl();
    else if (T >= G.lim - WARN) { G.wob = 1; BOOM.drop(k, BOWL0.x, BOWL0.z); warn('碗快裝不下了…你確定？'); SND.shake(); }
  },
  down(id, x, y) {
    if (id && id.startsWith('mix:')) { const k = id.slice(4), g = new THREE.InstancedMesh(PGEO[k], PMAT, 7), o = new THREE.Object3D(); for (let j = 0; j < 7; j++) { o.position.set(rr(-0.09, 0.09), rr(0, 0.06), rr(-0.09, 0.09)); o.rotation.set(rr(-.5, .5), rnd() * 6, rr(-.5, .5)); o.updateMatrix(); g.setMatrixAt(j, o.matrix); } g.position.copy(trayPos[k]).setY(0.25); g.frustumCulled = false; scene.add(g); drag = { kind: 'ing', k, g }; return true; }
    const p = planeAt(x, y, 0.3 * BS); if (p && p.distanceTo(new THREE.Vector3(BOWL0.x, 0.3 * BS, BOWL0.z)) < 0.6 * BS) { drag = { kind: 'stir', last: null }; chop.visible = true; focus(BOWL0.clone().setY(0.2), 2.3, 1); return true; }
    return false;
  },
  move(x, y) {
    if (drag.kind === 'ing') { const p = planeAt(x, y, 0.8); if (p) drag.g.position.lerp(p, 0.6); return; }
    const L0 = batterLevel(); const p = planeAt(x, y, BOWL0.y + L0.y * BS); if (!p) return;
    const dx = p.x - BOWL0.x, dz = p.z - BOWL0.z, r = Math.hypot(dx, dz), rc = Math.min(r, (L0.r - 0.05) * BS), a = Math.atan2(dz, dx);
    chop.position.set(BOWL0.x + Math.cos(a) * rc, BOWL0.y + L0.y * BS - 0.04, BOWL0.z + Math.sin(a) * rc); chop.rotation.set(0.35 * Math.sin(a), 0, -0.35 * Math.cos(a));
    if (drag.last != null && r > 0.035 * BS) { let da = a - drag.last; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2; da = clamp(da, -0.8, 0.8); G.stirAng += da; G.mixQ2 = Math.min(1, (G.mixQ2 || 0) + Math.abs(da) / (Math.PI * 2) * 0.35); if (Math.random() < Math.abs(da) * 0.6) SND.pour(); }
    drag.last = r > 0.035 * BS ? a : drag.last; updateBowl();
  },
  up(x, y) {
    chop.visible = false; if (drag.kind !== 'ing') return; scene.remove(drag.g); drag.g.dispose();
    const tapped = drag.moved < 14, p = planeAt(x, y, 0.8), over = p && Math.hypot(p.x - BOWL0.x, p.z - BOWL0.z) < 0.85 * BS; // 點一下，或拖到碗上放開
    if (tapped || over) this.tap('mix:' + drag.k, tapped ? null : drag.g.position.clone());
  },
  next() { STEP.pour.enter(); },
};
// 倒麵糊：拖著碗到鐵板上，碗傾斜，麵糊從碗口流下來，倒在哪裡就攤在哪裡
const pourStream = mesh(new THREE.CylinderGeometry(0.05, 0.035, 1, 10, 1, true).translate(0, -0.5, 0), std(0xecd39c, { roughness: 0.2 }), false, false); pourStream.visible = false; scene.add(pourStream);
const shapeSp = 0; // 整形用左邊那支鏟子
const GRIP = { y: 0.38, z: 1.18 }; // 把手（握的地方）離刀口的高度和距離（鏟子模型放大 1.55 倍後）
// 可以倒麵糊的範圍（淡淡的圈）
const pourZone = mesh(new THREE.RingGeometry(0.58, 0.62, 48).rotateX(-Math.PI / 2).scale(1, 1, 0.43), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.35, depthWrite: false }), false, false); pourZone.position.set(GX0 + GW / 2, TOP + 0.003, GZ0 + GD / 2); pourZone.visible = false; scene.add(pourZone);
STEP.pour = {
  enter() {
    setStep('pour'); camTo('pour'); clearWarn(); BOOM.clear(); G.wob = 0; bowl.rotation.z = 0; [flour, pit, basket, trayG, ...eggsIn].forEach(o => o.visible = false); carry(bowl, POUR0.clone(), 0.5, 0.2);
    MIX.forEach(m => inBowl[m.k].list.forEach(p => { p.up *= 0.2; })); updateBowl(); // 倒的時候料山壓平，不會浮在碗上面
    desc('拖著碗到鐵板上，麵糊會落在手指上方一點的地方。整塊鐵板哪裡都能倒，邊倒邊移動可以畫出形狀，分開倒會變成好幾塊');
    // 麵糊總量：麵粉、高湯、蛋、料都算
    const bulk = Object.keys(G.mix).reduce((s, k) => s + MIX.find(m => m.k === k).bulk * Math.min(PILE, G.mix[k]), 0);
    const units = G.flour * 1 + G.dashi * 2.5 + G.eggs * 0.3 + bulk * 4; G.vol0 = units * 0.0324; G.poured = 0;
    // 最薄厚度：稀的麵糊攤得薄、稠的厚；但最大不超過鐵板放得下（約 3.4 平方）
    const r = ratio(); Fmin = Math.max(clamp(0.085 * (1.6 - 0.6 * r), 0.034, 0.13), G.vol0 / 3.1); flow = 1;
    F.fill(0); dirtyF(); B1.fill(0); B2.fill(0); cover.sauce.fill(0); cover.mayo.fill(0); pctx.clearRect(0, 0, paintC.width, paintC.height); paintTex.needsUpdate = true;
    for (const k in pieceSets) pieceSets[k].list.length = 0;
    // 料：拌進麵糊的料依份量排隊，跟著麵糊流出來
    G.queue = []; for (const k in G.mix) { const m = MIX.find(x => x.k === k); for (let j = 0; j < m.hand * Math.min(PILE, G.mix[k]); j++) G.queue.push(k); }
    for (let i = G.queue.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [G.queue[i], G.queue[j]] = [G.queue[j], G.queue[i]]; }
    G.qn = G.queue.length;
    clearTimeout(texTimer); if (texKey !== JSON.stringify(mixCount)) doughTextures(); doughG.visible = true; flipG.position.set(0, TOP, 0); flipG.rotation.set(0, 0, 0); doughG.position.set(0, 0, 0); fluff = 1; topMat.map = topTex; topMat.color.set(0xf2e6d0); updateDough();
    gaugeBox('left', '碗裡剩下'); setGauge('left', 1, null, '100%', 'linear-gradient(90deg,#e9e2d0,#ecd39c)');
    btn('開火煎！ →', 'next').disabled = true;
    fingSpec = () => drag || G.pourDone ? null : { kind: 'slide', a: toScreen(POUR0.clone().setY(0.3)), b: toScreen(new THREE.Vector3(-0.2, TOP, 0.6)) };
    lbls.innerHTML = ''; label('拖著碗倒麵糊', POUR0.clone().add(new THREE.Vector3(0, 0, 0.45 * BS)));
  },
  down(id, x, y) {
    if (!G.pourDone && id === 'bowl') { drag = { kind: 'bowl' }; lbls.innerHTML = ''; SND.tap(); return true; }
    if (G.pourDone) { const p = planeAt(x, y, TOP); if (p && Math.abs(p.x) < 4 && p.z > -2.6 && p.z < 2.6) { drag = { kind: 'shape', last: p }; const s = doughStats(); focus(new THREE.Vector3(s.cx, TOP, s.cz + 0.25), 3.6, 1); return true; } }
    return false;
  },
  move(x, y, dt) {
    if (drag.kind === 'bowl') {
      // 麵糊落在手指「上方」一點的位置，碗在落點上面：手指不會擋住麵糊和碗口
      const p = planeAt(x, y - H * 0.2, TOP) || planeAt(x, y, TOP); if (!p) return;
      const tx = clamp(p.x, -3, 3), tz = clamp(p.z, -1.25, 2.2); bowl.position.lerp(new THREE.Vector3(tx, 0.72, tz + 0.48 * BS), 0.85);
      const lip = new THREE.Vector3(bowl.position.x, TOP, bowl.position.z - 0.48 * BS);
      // 整塊鐵板都能倒（留一點邊）
      const over = lip.x > PLATE_X[0] + 0.25 && lip.x < PLATE_X[1] - 0.25 && lip.z > PLATE_Z[0] + 0.2 && lip.z < PLATE_Z[1] - 0.25;
      bowl.rotation.x = lerp(bowl.rotation.x, over ? -1.0 : -0.1, 0.18);
      const pouring = over && bowl.rotation.x < -0.75 && G.poured < G.vol0;
      pourStream.visible = pouring;
      if (pouring) {
        const lipW = bowl.localToWorld(new THREE.Vector3(0, 0.36, -0.5)); pourStream.position.copy(lipW); pourStream.scale.set(1.25, Math.max(0.05, lipW.y - TOP), 1.25);
        const dv = Math.min(G.vol0 - G.poured, dt * G.vol0 * 0.45); G.poured += dv; splat(lipW.x, lipW.z, dv, 0.14);
        // 料跟著流出來
        const want = Math.floor(G.qn * G.poured / G.vol0); while (G.qn - G.queue.length < want && G.queue.length) { const k = G.queue.pop(), S = pieceSet(k); const a = rnd() * 7, d = rr(0, 0.18); S.list.push({ k, x: lipW.x + Math.cos(a) * d, z: lipW.z + Math.sin(a) * d, rx: rr(-.3, .3), ry: rnd() * 6, s: rr(0.85, 1.15), l: rr(0.85, 1), side: 0 }); }
        if (Math.random() < dt * 8) SND.pour();
        const left = 1 - G.poured / G.vol0; setGauge('left', left, null, Math.round(left * 100) + '%');
        if (G.poured >= G.vol0 - 1e-6) this.allPoured();
      }
    } else if (drag.kind === 'shape') {
      // 手指握在鏟子的把手上（2026-12-10 使用者要求）：把手在手指下面，鏟面在把手前面、朝著麵糊中心
      const g = planeAt(x, y, TOP + GRIP.y) || planeAt(x, y, TOP); if (!g) return; const sp = spats[shapeSp];
      const s0 = doughStats(), a = Math.atan2(g.z - s0.cz, g.x - s0.cx);
      const ox = g.x - Math.cos(a) * GRIP.z, oz = g.z - Math.sin(a) * GRIP.z; // 鏟子原點＝刀口
      sp.position.set(ox, TOP + 0.005, oz); sp.rotation.set(0, -a - Math.PI / 2, 0); // 刀口朝中心
      const p = new THREE.Vector3(ox + Math.cos(a) * 0.22, TOP, oz + Math.sin(a) * 0.22); // 推麵糊的地方＝鏟面中間
      const s = s0, dx = p.x - s.cx, dz = p.z - s.cz;
      // 把鏟子附近的麵糊往「同面積的圓」推
      const R = Math.sqrt(s.area / Math.PI), Hh = s.vol / Math.max(0.01, s.area);
      let moved = 0;
      for (let iz = 1; iz < NZ - 1; iz++) for (let ix = 1; ix < NX - 1; ix++) { const wx = GX0 + ix * DX, wz = GZ0 + iz * DZ, dd = Math.hypot(wx - p.x, wz - p.z); if (dd > 0.26) continue; const i = ix + iz * NX, rc = Math.hypot(wx - s.cx, wz - s.cz), ideal = Hh * smooth(R + 0.05, R - 0.05, rc), w = 0.3 * (1 - dd / 0.26); moved += Math.abs(ideal - F[i]) * w; F[i] = lerp(F[i], ideal, w); }
      dirtyF();
      // 總量不變
      const s2 = doughStats(); if (s2.vol > 0) { const k = s.vol / s2.vol; for (let i = 0; i < NN; i++) F[i] *= k; dirtyF(); }
      if (moved > 0.02) { G.shaped += moved; if (Math.random() < dt * 5) SND.pour(); }
    }
  },
  allPoured() {
    pourZone.visible = false; G.pourDone = true; drag = null; pourStream.visible = false; SND.hiss();
    carry(bowl, BOWL0.clone(), 0.5, 0.3, () => { if (G.pourDone && G.step === 'pour') [flour, pit, basket, bowl, trayG, ...eggsIn].forEach(o => o.visible = false); }, new THREE.Euler(0, 0, 0)); liq.visible = false; // 倒完就把調麵糊、料台收起來，鐵板是主角 flourMound.visible = false; MIX.forEach(m => { inBowl[m.k].list.length = 0; inBowl[m.k].im.count = 0; });
    // 剩下的料全部放進去
    while (G.queue.length) { const k = G.queue.pop(), S = pieceSet(k); const [x, z] = randInDough(); S.list.push({ k, x, z, rx: rr(-.3, .3), ry: rnd() * 6, s: rr(0.85, 1.15), l: rr(0.85, 1), side: 0 }); }
    setTimeout(() => this.settle(), 350);
    camAt(new THREE.Vector3(0, 0, -0.1), 4.55); // 倒好之後鐵板是主角，料台退出畫面
    desc('麵糊倒好了！手指按著鏟子的把手，用鏟面在邊緣推一推、修圓一點（也可以不修），好了就開火');
    gauges.innerHTML = ''; gaugeBox('round', '形狀'); acts.querySelector('button').disabled = false;
    spats[shapeSp].visible = true; { const s = doughStats(), R = Math.sqrt(s.area / Math.PI); carry(spats[shapeSp], new THREE.Vector3(Math.min(s.cx + R * 0.85, 2.1), TOP + 0.005, s.cz), 0.5, 0.3, null, new THREE.Euler(0, -Math.PI / 2, 0)); } // 擺成手會握的樣子：刀口朝麵糊、把手朝右
    fingSpec = () => { if (drag || G.shaped > 0.3) return null; const s = doughStats(), R = Math.sqrt(s.area / Math.PI); const gx = Math.min(s.cx + R * 0.85, 2.1) + GRIP.z; return { kind: 'slide', a: toScreen(new THREE.Vector3(gx, TOP + GRIP.y, s.cz + R * 0.45)), b: toScreen(new THREE.Vector3(gx, TOP + GRIP.y, s.cz - R * 0.45)) }; };
  },
  // 料平均分到整片麵糊裡（流動一下的感覺），另一面也放一些
  settle() {
    G.settleT = 0.8;
    for (const k in pieceSets) { const S = pieceSets[k]; const top = S.list.filter(p => p.side === 0); top.forEach(p => { const [x, z] = randInDough(); const f0 = [p.x, p.z]; anim(0.7, kk => { const e = ease(kk); p.x = lerp(f0[0], x, e); p.z = lerp(f0[1], z, e); }); });
      const nU = Math.ceil(top.length * 0.6); for (let j = 0; j < nU; j++) { const [x, z] = randInDough(); S.list.push({ k, x, z, rx: rr(-.3, .3), ry: rnd() * 6, s: rr(0.85, 1.1), l: rr(0.85, 1), side: 1 }); } }
  },
  up() { if (drag.kind === 'bowl') { pourStream.visible = false; if (!G.pourDone) carry(bowl, POUR0.clone(), 0.45, 0.25, null, new THREE.Euler(0, 0, 0)); } },
  next() { if (G.pourDone) STEP.cook.enter(); },
};
// 煎：底面慢慢變色（看邊緣、看冒泡），可以鋪豬五花、蓋鍋蓋；什麼時候翻由玩家決定
const bubI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), std(0xfbf0d4, { roughness: 0.1, transparent: true, opacity: 0.8 }), 80); bubI.count = 0; bubI.frustumCulled = false; doughG.add(bubI);
const bubs = [];
const oilI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), std(0xd9a84a, { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75 }), 90); oilI.count = 0; oilI.frustumCulled = false; scene.add(oilI);
const porks = []; // 鋪上去的豬五花
STEP.cook = {
  enter() {
    setStep('cook'); { const s = doughStats(); camAt(new THREE.Vector3(s.cx * 0.5, 0, 0.86 + s.cz * 0.3), 4.6); } flow = 0.25; G.heat = 1; G.cookT = 0;
    desc('底面在煎了！把豬五花拖到麵糊上，也可以蓋鍋蓋悶一下。邊緣變金黃就可以翻面');
    carry(spats[shapeSp], SP_REST[shapeSp], 0.5, 0.3, null, new THREE.Euler(0, Math.PI - 0.12, 0));
    gaugeBox('cook', '熟度（底面）'); el('div', 'g wide', gauges, `<div class="t">${L('豬五花')}<em id="porkn">0 ${L('片')}</em></div><div class="t">${L('鍋蓋')}<em id="lidn">${L('沒蓋')}</em></div>`);
    btn('拿鏟子翻面 →', 'next');
    porkPlate.visible = true; lidO.visible = true; [flour, pit, basket, trayG, bowl, ...eggsIn].forEach(o => o.visible = false);
    lbls.innerHTML = ''; label('豬五花', porkPlate.position.clone().add(new THREE.Vector3(0, 0, 0.4))); label('鍋蓋', LID0.clone().add(new THREE.Vector3(0, 0, 0.4)));
    fingSpec = () => drag || G.pork ? null : { kind: 'slide', a: toScreen(porkPlate.position.clone().setY(0.15)), b: toScreen(new THREE.Vector3(doughStats().cx, TOP + 0.1, doughStats().cz)) };
    SND.hiss();
  },
  refresh() {
    const b = downB2() ? b2Avg : b1Avg;
    const lab = v => v < 0.25 ? '生' : v < 0.45 ? '微黃' : v < 0.55 ? '快好了' : v <= 0.85 ? '金黃（最佳）' : v <= 1.05 ? '焦香' : '焦掉了！';
    const show = (id, v) => setGauge(id, v / 1.3, [0.55 / 1.3, 0.85 / 1.3], L(lab(v)), 'linear-gradient(90deg,#f6eed8 0%,#f3d79a 30%,#e0a050 50%,#b46a28 70%,#5a2a0c 85%,#1e0f08 100%)');
    show('cook', b); if ($('#upcb')) show('upc', downB2() ? b1Avg : b2Avg);
    const pn = $('#porkn'); if (pn) { pn.textContent = G.pork + ' ' + L('片'); $('#lidn').textContent = G.lidOn ? L('蓋著（比較快熟、比較蓬）') : L('沒蓋'); }
    if (b > 0.55 && b < 0.85 && !G.flipN) hint('gold', L('邊緣金黃了，可以翻面囉！'));
    if (b > 0.98) hint('burn' + (G.flipN & 1), L('快焦了！快翻面！'));
  },
  tap(id) {
    if (id === 'lid') {
      if (busy.lid) return; busy.lid = 1; const s = doughStats();
      if (!G.lidOn) { carry(lidO, new THREE.Vector3(s.cx, TOP, s.cz), 0.55, 0.8, () => { busy.lid = 0; SND.thud(); }); anim(0.55, k => lidO.scale.setScalar(lerp(0.42, 1.0, k))); G.lidOn = true; }
      else { carry(lidO, LID0, 0.55, 0.8, () => { busy.lid = 0; }); anim(0.55, k => lidO.scale.setScalar(lerp(1.0, 0.42, k))); G.lidOn = false; steamBurst(new THREE.Vector3(s.cx, TOP + 0.3, s.cz), 10); SND.hiss(); }
      this.refresh();
    }
  },
  down(id, x, y) {
    if (id === 'pork' && porkStack.length && !G.lidOn) { const s = porkStack.pop(); const wp = s.getWorldPosition(new THREE.Vector3()); porkPlate.remove(s); scene.add(s); s.position.copy(wp); drag = { kind: 'pork', m: s }; SND.tap(); return true; }
    if (id === 'pork' && G.lidOn) { toast(L('先把鍋蓋拿起來')); return true; }
    return false;
  },
  move(x, y) {
    if (drag.kind === 'pork') { const p = planeAt(x, y, TOP + 0.3); if (p) { drag.m.position.lerp(p, 0.5); drag.m.rotation.set(0, 0, 0); } }
  },
  up(x, y) {
    if (drag.kind !== 'pork') return; const s = drag.m, p = planeAt(x, y, TOP);
    if (p && inDough(p.x, p.z)) {
      // 鋪上去：貼著麵糊起伏
      const ang = rr(-0.25, 0.25), len = 0.78, wid = 0.2, ca = Math.cos(ang), sa = Math.sin(ang), cx = p.x, cz = p.z;
      const g = porkGeo(len, wid, (u, v) => { const wx = cx + u * ca - v * sa, wz = cz + u * sa + v * ca; return topY(wx, wz) + 0.02 + G.pork * 0.004; });
      // 把幾何從本地轉成麵糊座標（doughG 沒有轉）
      const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const u = pa.getX(i), v = pa.getZ(i); pa.setX(i, cx + u * ca - v * sa); pa.setZ(i, cz + u * sa + v * ca); } g.computeVertexNormals();
      scene.remove(s); const m = mesh(g, porkOn); m.frustumCulled = false; doughG.add(m); porks.push(m); G.pork++; SND.hiss(); floatText('+1 ' + L('片'), x, y - 30);
      this.refresh();
    } else { carry(s, porkPlate.position.clone().add(new THREE.Vector3(0, 0.05 + porkStack.length * 0.016, 0)), 0.35, 0.2, () => { scene.remove(s); porkPlate.add(s); s.position.set(rr(-0.05, 0.05), 0.05 + porkStack.length * 0.016, (porkStack.length % 4 - 1.5) * 0.12); porkStack.push(s); }); }
  },
  next() { if (G.lidOn) this.tap('lid'); STEP.flip.enter(); },
};
// 翻面：兩支鏟子插到底下，手指往上滑；滑太慢會折起來，太用力會飛出去。想翻幾次就翻幾次，哪面朝下就煎哪面
STEP.flip = {
  enter() {
    setStep('flip'); { const s = doughStats(); camAt(new THREE.Vector3(s.cx, 0, s.cz + 0.4), 3.5); } desc('兩支鏟子插好了！手指在畫面上往上滑，一口氣翻過去。太慢會折起來，太用力會飛出去');
    gaugeBox('cook', '朝下'); gaugeBox('upc', '朝上'); STEP.cook.refresh();
    this.ready();
    fingSpec = () => !G.ready || drag || G.flipN ? null : { kind: 'slide', a: toScreen(new THREE.Vector3(doughStats().cx, TOP, doughStats().cz + 0.6)), b: toScreen(new THREE.Vector3(doughStats().cx, TOP + 0.9, doughStats().cz - 0.9)) };
  },
  // 麵糊中心在世界座標的位置（翻過、甩過之後跟高度場座標不一樣）
  center() { const s = doughStats(); doughG.updateWorldMatrix(true, false); const c = doughG.localToWorld(new THREE.Vector3(s.cx, 0, s.cz)); c.y = TOP; return c; },
  ready() {
    G.ready = false; const s = doughStats(), R = Math.sqrt(s.area / Math.PI), c = this.center();
    [-1, 1].forEach((d, i) => { const sp = spats[i]; carry(sp, new THREE.Vector3(c.x + d * (R - 0.22), TOP + 0.006, c.z), 0.4, 0.3, () => { G.ready = true; }, new THREE.Euler(0, d < 0 ? Math.PI / 2 : -Math.PI / 2, 0)); });
  },
  down(id, x, y) { if (!G.ready || G.flipping) return true; drag = { kind: 'swipe', x0: x, y0: y, t0: performance.now(), ymin: y }; return true; },
  move(x, y) { drag.ymin = Math.min(drag.ymin, y); },
  up(x, y) {
    if (drag.kind !== 'swipe') return; const dy = drag.y0 - Math.min(y, drag.ymin), dt = Math.max(30, performance.now() - drag.t0);
    if (dy < H * 0.12) { toast(L('往上滑長一點，一口氣翻過去！')); return; }
    const v = (dy / H) / (dt / 1000); this.doFlip(v < 1.15 ? 'fold' : v > 5.2 ? 'fly' : 'ok');
  },
  doFlip(kind) {
    if (kind === 'fold' && G.folded) kind = 'ok'; // 只會折一次，之後照常翻
    G.flipping = true; G.ready = false; fingSpec = null; SND.whoosh(); acts.style.visibility = 'hidden';
    if (kind === 'fly') G.flew = true;
    G.flip = G.flew ? 'fly' : (G.folded || kind === 'fold') ? 'fold' : 'ok'; // 評分、圖鑑：折過或飛過就算
    const s = doughStats(), c = this.center();
    // 以麵糊中心為軸翻
    flipG.position.copy(c); doughG.position.set(-s.cx, 0, -s.cz);
    const hgt = kind === 'fly' ? 2.1 : kind === 'fold' ? 0.4 : 0.95, dur = kind === 'fly' ? 1.15 : 0.75;
    let off = new THREE.Vector3();
    if (kind === 'fly') { const R = Math.sqrt(s.area / Math.PI); off.set(rr(0.4, 0.8) * (c.x > 0 ? -1 : 1), 0, rr(-0.2, 0.2)); const nx = clamp(c.x + off.x, PLATE_X[0] + R, PLATE_X[1] - R), nz = clamp(c.z + off.z, PLATE_Z[0] + R, PLATE_Z[1] - R); off.set(nx - c.x, 0, nz - c.z); }
    const spin = kind === 'fly' ? rr(0.5, 1.0) * (rnd() < 0.5 ? -1 : 1) : 0;
    const q0 = flipG.quaternion.clone(), qx = new THREE.Quaternion(), qy = new THREE.Quaternion(), AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0);
    const turn = e => flipG.quaternion.copy(qy.setFromAxisAngle(AY, spin * e)).multiply(qx.setFromAxisAngle(AX, Math.PI * e * (kind === 'fly' ? 3 : 1))).multiply(q0); // 飛出去的多轉一圈
    // 鏟子跟著往上一甩再放下
    spats.forEach((sp, i) => { const p0 = sp.position.clone(); anim(0.45, k => { const q = Math.sin(Math.min(1, k * 1.4) * Math.PI); sp.position.y = p0.y + q * 0.3; sp.position.x = p0.x + (i ? -1 : 1) * q * 0.12; }); });
    anim(dur, k => {
      const e = kind === 'fold' ? ease(k) * 0.98 : ease(k);
      flipG.position.set(c.x + off.x * e, TOP + Math.sin(Math.PI * k) * hgt, c.z + off.z * e);
      turn(e);
    }, () => {
      turn(1); flipG.position.set(c.x + off.x, TOP, c.z + off.z);
      G.flipN++;
      if (kind === 'fold') { this.fold(); G.folded = true; }
      if (!G.topCooked) { G.topCooked = true; topMat.map = undTex; topMat.color.set(0xffffff); } // 原本朝上那面現在蓋在鐵板上，換成煎過的樣子（看不到換的瞬間）
      b1Avg = avgB(B1); b2Avg = avgB(B2); updatePork(); updateDough(true); layoutPieces(); STEP.cook.refresh();
      SND.thud(); camShake = kind === 'fly' ? 1.6 : 0.6; steamBurst(flipG.position.clone().setY(TOP + 0.2), kind === 'ok' ? 14 : 10);
      anim(0.35, k => { const q = Math.sin(k * Math.PI); flipG.scale.set(1 + q * 0.06, 1 - q * 0.25, 1 + q * 0.06); }, () => flipG.scale.set(1, 1, 1));
      if (kind === 'fly') { SHOP.flew(); this.scatter(); camAt(new THREE.Vector3(flipG.position.x, 0, flipG.position.z + 0.4), 3.5); }
      const [sx, sy] = toScreen(flipG.position.clone().setY(TOP + 0.5));
      floatText(kind === 'ok' ? L('漂亮！完美翻面！') : kind === 'fold' ? L('啊，折起來了…') : L('飛、飛出去了！！'), sx, sy, kind === 'ok' ? 'big' : 'oops');
      if (kind === 'ok') { SND.ding(); const fl = el('div', 'flash', ui); setTimeout(() => fl.remove(), 700); }
      setTimeout(() => {
        if (G.step !== 'flip') return; // 中途重做或回標題
        G.flipping = false; this.ready(); desc('翻好了！還能再翻，滿意了按「下一步」');
        if (!$('.act', acts)) btn('下一步：刷醬 →', 'next'); acts.style.visibility = '';
      }, 900);
    });
  },
  next() {
    if (G.flipping || !G.flipN) return;
    spats.forEach((sp, i) => carry(sp, SP_REST[i], 0.55, 0.3, null, new THREE.Euler(0, Math.PI + 0.12 * (i ? 1 : -1), 0)));
    STEP.sauce.enter();
  },
  // 翻太慢：一半折到另一半上面（半月形）
  fold() {
    const s = doughStats(); // 在麵糊座標裡 z 大於中心的那一半折過去
    for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { const wz = GZ0 + iz * DZ; if (wz <= s.cz + 0.02) continue; const mz = s.cz - (wz - s.cz), j = cidx(GX0 + ix * DX, mz), i = ix + iz * NX; if (j >= 0) { F[j] += F[i] * 0.95; B1[j] = Math.max(B1[j], B1[i]); B2[j] = Math.max(B2[j], B2[i]); } F[i] = 0; }
    dirtyF(); for (const k in pieceSets) pieceSets[k].list.forEach(p => { if (p.z > s.cz) p.z = s.cz - (p.z - s.cz); });
    updateDough(); layoutPieces();
    // 肉整片移到剩下那半邊、貼著變厚的表面（逐點對折會自己疊自己，邊緣變成鋸齒）
    const R = Math.sqrt(s.area / Math.PI);
    porks.forEach((m, n) => { const pa = m.geometry.attributes.position; let mx = 0, mz = 0; for (let i = 0; i < pa.count; i++) { mx += pa.getX(i) / pa.count; mz += pa.getZ(i) / pa.count; }
      const dx = clamp(mx, s.cx - R * 0.35, s.cx + R * 0.35) - mx, dz = s.cz - R * (0.18 + 0.22 * (n % 3)) - mz;
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i) + dx, z = pa.getZ(i) + dz; pa.setXYZ(i, x, topY(x, z) + 0.016 + n * 0.004, z); }
      pa.needsUpdate = true; m.geometry.computeVertexNormals(); });
  },
  // 飛出去：掉了幾塊料在鐵板上
  scatter() {
    const ks = Object.keys(pieceSets).filter(k => pieceSets[k].list.length); if (!ks.length) return;
    for (let j = 0; j < 8 && loose.length < 40; j++) { const k = ks[j % ks.length], m = new THREE.Mesh(PGEO[k], PMAT); m.castShadow = true; const p = flipG.position.clone(); m.position.set(p.x + rr(-1.2, 1.2), TOP + 0.01, p.z + rr(-0.7, 0.7)); m.position.x = clamp(m.position.x, -2.3, 2.3); m.position.z = clamp(m.position.z, -1.2, 1.1); m.rotation.y = rnd() * 6; scene.add(m); loose.push(m); }
  },
};
const loose = [];
// 刷醬：選工具，在大阪燒上用手指畫
const ptMem = { last: null };
STEP.sauce = {
  enter() {
    setStep('sauce'); { const c = flipG.position; camAt(new THREE.Vector3(lerp(c.x, -0.12, 0.5), 0, 0.78 + c.z * 0.3), 4.0); } G.heat = 0.25; desc('火轉小了。按住前面的醬料拖到大阪燒上刷醬、畫美乃滋，想怎麼畫都可以');
    porkPlate.visible = false; lidO.visible = false; ['sauce', 'mayo', 'hot'].forEach((k, i) => showTool(k, i * 0.08)); selectTool('sauce');
    gaugeBox('sc', '御好燒醬'); gaugeBox('my', '美乃滋'); btn('下一步：撒料 →', 'next');
    this.labels(); this.refresh();
    fingSpec = () => drag || G.sauceCov > 0.15 ? null : (() => { const c = flipG.position; return { kind: 'slide', a: toScreen(TOOL.sauce.userData.home.clone().setY(0.25)), b: toScreen(new THREE.Vector3(c.x, TOP + 0.1, c.z)) }; })();
  },
  labels() { lbls.innerHTML = ''; SAUCES.forEach(s => label(s.n, TOOL[s.k].userData.home.clone().add(new THREE.Vector3(0, 0, 0.3)), G.tool === s.k ? 'on' : '')); },
  refresh() { setGauge('sc', clamp(G.sauceCov, 0, 1), [0.45, 0.9], Math.round(G.sauceCov * 100) + '%', 'linear-gradient(90deg,#f3e1b0,#5a2a10)'); setGauge('my', clamp(G.mayoCov / 0.5, 0, 1), [0.1, 0.6], G.mayoCov < 0.01 ? L('還沒畫') : G.mayoCov < 0.3 ? L('剛好') : L('好多'), 'linear-gradient(90deg,#e9e2d0,#fffaf0)'); },
  down(id, x, y) { ptMem.last = null; ptMem.lastW = null; if (id && id.startsWith('tool:')) { grabTool(id.slice(5), 'paint'); return true; } if (!G.tool) return false; drag = { kind: 'paint' }; paintAt(x, y); return true; },
  move(x, y) { paintAt(x, y); },
  up() { ptMem.last = null; ptMem.lastW = null; toolHome(); },
  next() { STEP.top.enter(); },
};
STEP.top = {
  enter() {
    setStep('top'); desc('按住海苔粉、柴魚片、紅薑絲，拖到大阪燒上撒。柴魚片碰到熱氣會跳舞喔');
    ['sauce', 'mayo', 'hot'].forEach(k => hideTool(k)); ['nori', 'kat', 'tgin'].forEach((k, i) => showTool(k, i * 0.08)); selectTool('nori');
    el('div', 'g wide', gauges, `<div class="t">${L('海苔粉')}<em id="tnori">0</em></div><div class="t">${L('柴魚片')}<em id="tkat">0</em></div><div class="t">${L('紅薑絲')}<em id="ttgin">0</em></div>`);
    btn('起鍋！ →', 'next', 'go'); this.labels();
    fingSpec = () => drag || G.nori + G.kat > 0.2 ? null : (() => { const c = flipG.position; return { kind: 'slide', a: toScreen(TOOL.nori.userData.home.clone().setY(0.25)), b: toScreen(new THREE.Vector3(c.x, TOP + 0.1, c.z)) }; })();
  },
  labels() { lbls.innerHTML = ''; TOPS.forEach(s => label(s.n, TOOL[s.k].userData.home.clone().add(new THREE.Vector3(0, 0, 0.3)), G.tool === s.k ? 'on' : '')); },
  refresh() { const n = $('#tnori'); if (!n) return; n.textContent = G.nori < 0.05 ? L('沒撒') : G.nori < 0.6 ? L('一點') : L('滿滿'); $('#tkat').textContent = G.kat + ' ' + L('片'); $('#ttgin').textContent = G.tgin ? L('有') : L('沒放'); },
  down(id, x, y) { if (id && id.startsWith('tool:')) { grabTool(id.slice(5), 'sprinkle'); return true; } drag = { kind: 'sprinkle', acc: 0 }; sprinkleAt(x, y, 0.05); return true; },
  move(x, y, dt) { sprinkleAt(x, y, dt); },
  up() { toolHome(); },
  next() { STEP.plate.enter(); },
};
// 起鍋：鏟子插到底下，整份搬到盤子上；鏡頭拉近、柴魚片跳舞，然後評分
STEP.plate = {
  enter() {
    setStep('plate'); fingSpec = null; G.heat = 0; G.b1 = avgB(B1); G.b2 = avgB(B2); TOPS.forEach(t => hideTool(t.k));
    // 把前景收乾淨，放盤子
    [flour, pit, basket, bowl, trayG, porkPlate, lidO, ...eggsIn, ...Object.values(TOOL), TOOL.sauce.userData.brush].forEach(o => o.visible = false); dish.visible = true; spot2.intensity = 34; // 起鍋後把盤子照亮
    dish.scale.setScalar(0.01); anim(0.4, k => dish.scale.setScalar(Math.max(0.01, ease(k))));
    const c = flipG.position.clone(), s = doughStats(), R = Math.sqrt(s.area / Math.PI);
    [-1, 1].forEach((d, i) => carry(spats[i], new THREE.Vector3(c.x + d * (R - 0.15), TOP + 0.006, c.z), 0.45, 0.25, null, new THREE.Euler(0, d < 0 ? Math.PI / 2 : -Math.PI / 2, 0)));
    setTimeout(() => {
      const to = DISH.clone().setY(0.03), from = flipG.position.clone(), deco = decoG.position.clone(), dOff = deco.clone().sub(from);
      SND.whoosh(); camTo('plate');
      spats.forEach((sp, i) => { const o = sp.position.clone().sub(from); carry(sp, to.clone().add(o).setY(0.07), 0.9, 0.7); });
      anim(0.9, k => { const e = ease(k); flipG.position.lerpVectors(from, to, e); flipG.position.y += Math.sin(Math.PI * e) * 0.7; decoG.position.copy(flipG.position).add(dOff); }, () => {
        SND.plop(); spats.forEach((sp, i) => carry(sp, SP_REST[i], 0.5, 0.4, null, new THREE.Euler(0, Math.PI + 0.12 * (i ? 1 : -1), 0)));
        setTimeout(() => result(), 900);
      });
    }, 550);
  },
};
function showTool(k, dl) { const o = TOOL[k]; o.visible = true; o.scale.setScalar(0.01); setTimeout(() => anim(0.35, kk => o.scale.setScalar(Math.max(0.01, ease(kk) * 1.05 - Math.sin(kk * Math.PI) * 0.1 + 0.05 * kk))), dl * 1000); }
function hideTool(k) { const o = TOOL[k]; anim(0.25, kk => o.scale.setScalar(Math.max(0.01, 1 - kk)), () => { o.visible = false; o.position.copy(o.userData.home); }); }
const ring = mesh(new THREE.RingGeometry(0.26, 0.32, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.85 }), false, false); scene.add(ring); ring.visible = false;
function selectTool(k) { G.tool = k; ring.visible = true; ring.position.copy(TOOL[k].userData.home).setY(0.01); }
// 按住調味料直接拖到大阪燒上
function grabTool(k, kind) {
  selectTool(k); STEP[G.step].labels(); SND.tap();
  const o = TOOL[k], br = o.userData.brush;
  for (let i = anims.length - 1; i >= 0; i--) if (anims[i].obj && (anims[i].obj === o || anims[i].obj === br)) anims.splice(i, 1);
  drag = { kind, acc: 0, fromTool: true };
}
function toolHome() {
  const o = TOOL[G.tool]; if (!o) return; dripE.visible = false; o.scale.set(1, 1, 1);
  if (G.tool === 'sauce') { const br = o.userData.brush; carry(br, new THREE.Vector3(-0.14, 0, 0.05), 0.3, 0.1, null, new THREE.Euler(0, 0.3, 0)); return; }
  carry(o, o.userData.home, 0.35, 0.15, null, new THREE.Euler(0, 0, 0));
}
// 工具的「口」（瓶口、罐口、袋口、碟緣）在工具自己座標裡的位置
const MOUTH = { mayo: new THREE.Vector3(0, 0.54, 0), hot: new THREE.Vector3(0, 0.54, 0), nori: new THREE.Vector3(0, 0.3, 0), kat: new THREE.Vector3(0, 0.34, 0), tgin: new THREE.Vector3(0.2, 0.13, 0) };
const MW = new THREE.Vector3();
// 先轉好角度，再整個移過去，讓口剛好在 target 上方
function aimTool(o, k, target, rx, rz, follow = 0.55) {
  o.rotation.set(rx, 0, rz); o.updateMatrixWorld(true);
  MW.copy(MOUTH[k]).applyMatrix4(o.matrixWorld).sub(o.position);
  const want = target.clone().sub(MW); o.position.lerp(want, follow); o.updateMatrixWorld(true);
  return MW.copy(MOUTH[k]).applyMatrix4(o.matrixWorld);
}
// 從瓶口流到大阪燒上的那條醬
const dripE = mesh(new THREE.CylinderGeometry(0.007, 0.009, 1, 8, 1, true).translate(0, -0.5, 0), std(0xf7f0dc, { roughness: 0.25 }), false, false); dripE.visible = false; scene.add(dripE);

// ---------- 刷醬、畫美乃滋 ----------
const decoG = new THREE.Group(); scene.add(decoG); // 撒料（柴魚、紅薑、海苔）放這裡，起鍋時跟著搬
function surfHit(x, y) { setRay(x, y); const h = ray.intersectObject(upIsTop() ? topMesh : undMesh, false)[0]; return h && h.uv ? h : null; }
function uvToCell(u, v) { return [u * (NX - 1), (1 - v) * (NZ - 1)]; }
function markCover(arr, u, v, r) { const [cx, cz] = uvToCell(u, v), rx = r / DX, rz = r / DZ; for (let iz = Math.floor(cz - rz); iz <= Math.ceil(cz + rz); iz++) for (let ix = Math.floor(cx - rx); ix <= Math.ceil(cx + rx); ix++) { if (ix < 0 || iz < 0 || ix >= NX || iz >= NZ) continue; if (((ix - cx) / rx) ** 2 + ((iz - cz) / rz) ** 2 <= 1) arr[ix + iz * NX] = Math.min(255, arr[ix + iz * NX] + 1); } }
function coverage(arr, min) { let a = 0, n = 0; for (let i = 0; i < NN; i++) if (F[i] > Fmin * 0.3) { n++; if (arr[i] >= min) a++; } return n ? a / n : 0; }
let paintDirty = 0, paintAcc = 0;
function paintAt(x, y) {
  const o = TOOL[G.tool]; const h = surfHit(x, y);
  const p = planeAt(x, y, TOP + 0.1);
  if (p) {
    const sf = surfAt(p.x, p.z), gy = sf ? sf.y : TOP;
    if (G.tool === 'sauce') {
      // 醬瓶留在檯面，只拿刷子：刷毛朝下貼著大阪燒，跟著移動方向斜一點
      const br = o.userData.brush; o.updateMatrixWorld(true);
      const loc = o.worldToLocal(new THREE.Vector3(p.x, gy + 0.005, p.z)); br.position.lerp(loc, 0.6);
      const lp = ptMem.lastW; if (lp) { const dx = p.x - lp.x, dz = p.z - lp.z; if (dx * dx + dz * dz > 1e-5) br.rotation.set(-0.35, Math.atan2(dx, dz) + Math.PI, 0); }
      ptMem.lastW = p.clone();
    } else {
      // 美乃滋：瓶子倒過來、瓶口朝下對準手指的位置，邊畫邊擠（瓶身一縮一縮），瓶口到大阪燒有一條醬流下來
      const tip = aimTool(o, G.tool, new THREE.Vector3(p.x, gy + 0.2, p.z), Math.PI - 0.3, 0, 0.6);
      const sq = 1 - 0.07 * (0.5 + 0.5 * Math.sin(performance.now() / 70)); o.scale.set(sq, 1, sq);
      dripE.material.color.set(G.tool === 'hot' ? 0xf08a3a : 0xf7f0dc); dripE.visible = !!sf; dripE.position.copy(tip); dripE.scale.set(1, Math.max(0.02, tip.y - gy), 1);
    }
  }
  if (!h) { ptMem.last = null; return; }
  const u = h.uv.x, v = h.uv.y, px = u * paintC.width, py = (1 - v) * paintC.height, ppu = paintC.width / GW;
  const last = ptMem.last; ptMem.last = [px, py, u, v];
  pctx.save(); pctx.lineCap = pctx.lineJoin = 'round';
  if (G.tool === 'sauce') {
    const r = 0.09 * ppu, steps = last ? Math.max(1, Math.ceil(Math.hypot(px - last[0], py - last[1]) / (r * 0.35))) : 1;
    for (let s = 1; s <= steps; s++) { const qx = last ? lerp(last[0], px, s / steps) : px, qy = last ? lerp(last[1], py, s / steps) : py; const g = pctx.createRadialGradient(qx, qy, 0, qx, qy, r); g.addColorStop(0, 'rgba(78,34,12,.5)'); g.addColorStop(0.7, 'rgba(84,38,14,.32)'); g.addColorStop(1, 'rgba(88,40,14,0)'); pctx.fillStyle = g; pctx.beginPath(); pctx.arc(qx, qy, r, 0, 7); pctx.fill(); markCover(cover.sauce, lerp(last ? last[2] : u, u, s / steps), lerp(last ? last[3] : v, v, s / steps), 0.07); }
    G.sauceCov = coverage(cover.sauce, 2);
  } else {
    const hot = G.tool === 'hot', w = 0.024 * ppu, a = last || [px - 0.5, py];
    const seg = (c, ww, dx, dy) => { pctx.strokeStyle = c; pctx.lineWidth = ww; pctx.beginPath(); pctx.moveTo(a[0] + dx, a[1] + dy); pctx.lineTo(px + dx, py + dy); pctx.stroke(); };
    seg(hot ? 'rgba(170,70,20,.55)' : 'rgba(150,130,90,.45)', w * 1.25, 1.5, 2); seg(hot ? '#f08a3a' : '#f4ecd2', w, 0, 0); seg(hot ? '#ffb070' : '#fffdf6', w * 0.55, -w * 0.12, -w * 0.15); seg('rgba(255,255,255,.85)', w * 0.18, -w * 0.2, -w * 0.25);
    if (last) { const n = Math.ceil(Math.hypot(px - a[0], py - a[1]) / 6); for (let s = 1; s <= n; s++) markCover(cover.mayo, lerp(a[2], u, s / n), lerp(a[3], v, s / n), 0.03); }
    G.mayoCov = coverage(cover.mayo, 1); G.usedHot = G.usedHot || hot;
    if (Math.random() < 0.3) SND.shake();
  }
  pctx.restore(); paintDirty = 1; STEP.sauce.refresh();
}
// ---------- 撒料 ----------
const katI = new THREE.InstancedMesh(M.katGeo(), std(0xffffff, { vertexColors: true, roughness: 0.65, side: THREE.DoubleSide }), 220); katI.count = 0; katI.castShadow = true; katI.frustumCulled = false; decoG.add(katI);
const kats = [];
const ginI = new THREE.InstancedMesh(PGEO.gin, PMAT, 90); ginI.count = 0; ginI.frustumCulled = false; decoG.add(ginI);
const gins = [];
const noriI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.006, 4, 3), std(0x3d7a22, { roughness: 0.8 }), 300); noriI.count = 0; noriI.frustumCulled = false; scene.add(noriI);
const noris = [];
// 煎好那面（翻過來朝上）在世界座標 (x,z) 的高度與貼圖座標；不用射線，直接查高度場
const SV3 = new THREE.Vector3();
function surfAt(x, z) { doughG.updateWorldMatrix(true, false); SV3.set(x, flipG.position.y, z); doughG.worldToLocal(SV3); if (Fat(SV3.x, SV3.z) <= Fmin * 0.3) return null; return { y: flipG.position.y + (upIsTop() ? topY(SV3.x, SV3.z) + (G.pork ? 0.028 : 0.006) : topY(SV3.x, SV3.z) * 0.9 + 0.004), u: (SV3.x - GX0) / GW, v: 1 - (SV3.z - GZ0) / GD }; }
function sprinkleAt(x, y, dt) {
  const o = TOOL[G.tool]; const p = planeAt(x, y, TOP + 0.1); if (!p) return;
  const tnow = performance.now();
  // 海苔粉罐倒過來搖；柴魚袋袋口朝下倒；紅薑碟傾斜倒
  const rx = G.tool === 'nori' ? Math.PI - 0.35 : G.tool === 'kat' ? Math.PI * 0.72 : 0, rz = G.tool === 'nori' ? Math.sin(tnow / 60) * 0.22 : G.tool === 'tgin' ? 1.05 : 0;
  const mouth = aimTool(o, G.tool, new THREE.Vector3(p.x, TOP + (G.tool === 'tgin' ? 0.3 : 0.38) + (G.tool === 'nori' ? Math.sin(tnow / 60) * 0.03 : 0), p.z), rx, rz, 0.6);
  if (drag.fromTool && !surfAt(p.x, p.z)) { drag.acc = 0; return; }
  drag.acc += dt;
  const rate = G.tool === 'nori' ? 0.02 : G.tool === 'kat' ? 0.06 : 0.12;
  while (drag.acc > rate) {
    drag.acc -= rate; const tx = mouth.x + rr(-0.06, 0.06), tz = mouth.z + rr(-0.06, 0.06);
    if (G.tool === 'nori') { if (noris.length < 300) noris.push({ x: tx, z: tz, y: mouth.y, vy: -0.3 }); if (Math.random() < 0.3) SND.shake(); }
    else if (G.tool === 'kat') { if (kats.length < 220) kats.push({ x: tx - decoG.position.x, z: tz - decoG.position.z, y: mouth.y - decoG.position.y, vy: -0.2, land: 0, ph: rnd() * 6, ry: rnd() * 6, rx: rr(-0.3, 0.3), s: rr(0.8, 1.3) }); }
    else if (gins.length < 90) { gins.push({ x: tx - decoG.position.x, z: tz - decoG.position.z, y: mouth.y - decoG.position.y, vy: 0, land: 0, ry: rnd() * 6, rx: rr(-.3, .3) }); }
  }
}
function decoStep(dt, t) {
  // 海苔粉：落下後畫成綠點
  for (let i = noris.length - 1; i >= 0; i--) { const n = noris[i]; n.vy -= dt * 6; n.y += n.vy * dt; if (n.sf === undefined) n.sf = surfAt(n.x, n.z); const h = n.sf ? n.sf.y : flipG.position.y; if (n.y <= h) { const hh = n.sf; if (hh) { const px = hh.u * paintC.width, py = (1 - hh.v) * paintC.height; pctx.fillStyle = rnd() < 0.5 ? '#3d7a22' : '#5c9a2c'; for (let s = 0; s < 3; s++) { pctx.beginPath(); pctx.arc(px + rr(-6, 6), py + rr(-6, 6), rr(1.2, 2.6), 0, 7); pctx.fill(); } G.nori += 0.004; paintDirty = 1; } noris.splice(i, 1); } }
  noriI.count = noris.length; noris.forEach((n, i) => { PO.position.set(n.x, n.y, n.z); PO.rotation.set(0, 0, 0); PO.scale.setScalar(1); PO.updateMatrix(); noriI.setMatrixAt(i, PO.matrix); }); noriI.instanceMatrix.needsUpdate = true;
  // 柴魚片：落下，然後在熱氣裡跳舞
  const amp = G.step === 'plate' || G.step === 'top' || G.step === 'result' ? 1 : 0.6;
  kats.forEach((k, i) => {
    if (!k.land) { k.vy -= dt * 3; k.y += k.vy * dt; if (k.sf === undefined) k.sf = surfAt(k.x + decoG.position.x, k.z + decoG.position.z); const gy = (k.sf ? k.sf.y : TOP) - decoG.position.y + 0.01; k.gy = gy; if (k.y <= gy) { k.y = gy; k.land = 1; } }
    const dance = k.land ? amp : 0; PO.position.set(k.x, k.y + dance * 0.008 * Math.sin(t * 9 + k.ph), k.z); PO.rotation.set(k.rx + dance * 0.45 * Math.sin(t * 7 + k.ph), k.ry + dance * 0.2 * Math.sin(t * 3 + k.ph), dance * 0.35 * Math.cos(t * 8 + k.ph * 1.3)); PO.scale.setScalar(k.s); PO.updateMatrix(); katI.setMatrixAt(i, PO.matrix);
  });
  katI.count = kats.length; katI.instanceMatrix.needsUpdate = true; G.kat = kats.length;
  gins.forEach((k, i) => { if (!k.land) { k.vy -= dt * 4; k.y += k.vy * dt; if (k.sf === undefined) k.sf = surfAt(k.x + decoG.position.x, k.z + decoG.position.z); const gy = (k.sf ? k.sf.y : TOP) - decoG.position.y + 0.008; if (k.y <= gy) { k.y = gy; k.land = 1; } } PO.position.set(k.x, k.y, k.z); PO.rotation.set(k.rx, k.ry, 0); PO.scale.setScalar(1.3); PO.updateMatrix(); ginI.setMatrixAt(i, PO.matrix); });
  ginI.count = gins.length; ginI.instanceMatrix.needsUpdate = true; G.tgin = gins.length;
  if (G.step === 'top') STEP.top.refresh();
}

// ---------- 熱氣、粉塵 ----------
const steamTex = tex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(.5, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const steams = [];
for (let i = 0; i < 18; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false })); s.visible = false; scene.add(s); steams.push({ s, life: 0, max: 1 }); }
function steamAt(p, big) { const st = steams.find(s => s.life <= 0); if (!st) return; st.s.position.copy(p); st.s.material.color.set(0xffffff); st.life = st.max = rr(1.2, 2.2); st.big = big || 1; st.s.visible = true; st.vx = rr(-0.08, 0.08); }
function steamBurst(p, n) { for (let i = 0; i < n; i++) steamAt(p.clone().add(new THREE.Vector3(rr(-0.5, 0.5), rr(0, 0.2), rr(-0.4, 0.4))), 1.4); }
function puff(p, col, n = 6) { for (let i = 0; i < n; i++) { const st = steams.find(s => s.life <= 0); if (!st) return; st.s.position.copy(p).add(new THREE.Vector3(rr(-0.15, 0.15), rr(0, 0.1), rr(-0.15, 0.15))); st.s.material.color.set(col); st.life = st.max = 0.7; st.big = 0.7; st.s.visible = true; st.vx = rr(-0.1, 0.1); } }
function steamStep(dt) { for (const st of steams) { if (st.life <= 0) continue; st.life -= dt; const k = 1 - st.life / st.max; st.s.position.y += dt * 0.45; st.s.position.x += st.vx * dt; st.s.scale.setScalar((0.35 + k * 0.8) * st.big); st.s.material.opacity = Math.sin(k * Math.PI) * 0.22; if (st.life <= 0) st.s.visible = false; } }

// ---------- 煎（每幀） ----------
// 豬五花的顏色只會越煎越深（翻回來看得到煎過的肉）
function updatePork() { G.porkB = Math.max(G.porkB, Math.min(1, downB2() ? b2Avg * 1.2 : b1Avg * (G.lidOn ? 1.2 : 0.8))); const pb = G.porkB, sear = G.topCooked ? clamp(b2Avg / 0.5, 0, 1) : 0; porkOn.color.setRGB(1 - 0.08 * sear, 1 - 0.14 * pb - 0.26 * sear, 1 - 0.24 * pb - 0.32 * sear); } // sear＝肉那面貼過鐵板的焦色
let doughDirty = false, cookAcc = 0, steamAcc = 0, oilAcc = 0, spreadAcc = 0, roundAcc = 0;
function cookStep(dt) {
  if (!doughG.visible) return;
  // 攤開的速度照時間算（不是照幀數），手機卡的時候形狀也一樣
  if (flow > 0 && (G.step === 'pour' || G.step === 'cook')) { spreadAcc += dt * 150; const n = Math.min(60, Math.floor(spreadAcc)); spreadAcc -= n; if (n) { spread(n, 0.2 * flow); if (G.step === 'pour') keepOffEdge(); } if (G.step === 'cook') flow = Math.max(0, flow - dt * 0.35); }
  if (G.step === 'pour' && G.pourDone) { roundAcc += dt; if (roundAcc > 0.4) { roundAcc = 0; const r = roundness(); setGauge('round', r, [0.85, 1], r >= 0.9 ? L('很圓！') : r >= 0.75 ? L('還算圓') : L('有點歪'), 'linear-gradient(90deg,#c97a5a,#f3e1b0 60%,#9be27a)'); } }
  const heat = G.heat;
  if (heat > 0) {
    const flipped = G.flip !== '', onB2 = downB2();
    const rate = (onB2 ? 0.06 : 0.048) * heat * (G.lidOn ? 1.35 : 1);
    const arr = onB2 ? B2 : B1;
    // 翻過兩次以上，朝下那面早就煎過了：刷醬、撒料時只小火保溫，不會把本來剛好的面放到焦
    let step = dt * rate;
    if (G.flipN >= 2 && G.step !== 'flip') { if (G.keepMax === null) G.keepMax = Math.max(0, 0.8 - avgB(arr)); step = Math.min(step, G.keepMax - G.keepAdd); G.keepAdd += step; }
    if (step > 0) for (let i = 0; i < NN; i++) if (F[i] > 0.001) arr[i] += step * (0.9 + 0.2 * NZv[i]);
    if (!flipped && G.lidOn) { G.lid += dt; fluff = Math.min(1.22, fluff + dt * 0.02); }
    if (!flipped || G.step === 'flip') updatePork();
    // 生的那面冒泡（熟到一半開始）
    const b = b1Avg;
    if (!flipped && b > 0.2 && bubs.length < 60 && Math.random() < dt * 14 * b) { const [x, z] = randInDough(); bubs.push({ x, z, t: 0, max: rr(0.8, 2), s: rr(0.6, 1.4) }); }
    steamAcc += dt * (flipped ? 3 : 2 + b * 6) * heat; while (steamAcc > 1) { steamAcc--; const s = doughStats(); const pp = flipped ? flipG.position : new THREE.Vector3(s.cx, 0, s.cz); steamAt(new THREE.Vector3(pp.x + rr(-0.7, 0.7), TOP + 0.15, pp.z + rr(-0.5, 0.5)), G.lidOn ? 0.5 : 1); }
    SND.sizzle(G.lidOn ? 0.35 : 0.4 + 0.6 * heat);
  } else SND.sizzle(G.step === 'pour' && G.poured > 0 ? 0.5 : 0);
  // 冒泡動畫
  for (let i = bubs.length - 1; i >= 0; i--) { const q = bubs[i]; q.t += dt; if (q.t > q.max || G.flip) { bubs.splice(i, 1); if (!G.flip && Math.random() < 0.3) SND.pop(); } }
  bubI.count = bubs.length; bubs.forEach((q, i) => { const k = q.t / q.max, sc = q.s * (k < 0.8 ? k / 0.8 : 1 - (k - 0.8) * 5); PO.position.set(q.x, topY(q.x, q.z) + 0.002, q.z); PO.rotation.set(0, 0, 0); PO.scale.set(sc, sc * 0.8, sc); PO.updateMatrix(); bubI.setMatrixAt(i, PO.matrix); }); bubI.instanceMatrix.needsUpdate = true;
  // 邊緣的油泡（滋滋）
  oilAcc += dt; if (oilAcc > 0.12) { oilAcc = 0; let n = 0; if (heat > 0 || (G.step === 'pour' && G.poured > 0)) { const s = doughStats(); for (let t = 0; t < 400 && n < 70; t++) { const ix = 1 + Math.floor(rnd() * (NX - 2)), iz = 1 + Math.floor(rnd() * (NZ - 2)), i = ix + iz * NX; if (F[i] > Fmin * 0.05 && F[i] < Fmin * 0.45) { SV3.set(GX0 + ix * DX + rr(-0.02, 0.02), 0, GZ0 + iz * DZ + rr(-0.02, 0.02)); doughG.localToWorld(SV3); PO.position.set(SV3.x, TOP, SV3.z); PO.rotation.set(0, 0, 0); PO.scale.set(rr(0.4, 1.3), rr(0.3, 0.7), rr(0.4, 1.3)); PO.updateMatrix(); oilI.setMatrixAt(n++, PO.matrix); } } } oilI.count = n; oilI.instanceMatrix.needsUpdate = true; }
  // 翻面後形狀和煎好那面的顏色都不會再變，不用每 0.1 秒重算（刷醬時比較順）
  cookAcc += dt;
  const shaping = G.step === 'pour' || flow > 0 || (G.lidOn && fluff < 1.22) || G.settleT > 0;
  if (cookAcc > (shaping ? 0.1 : 0.2) && (!G.flip || G.step === 'flip')) {
    cookAcc = 0; b1Avg = avgB(B1); b2Avg = avgB(B2);
    if (shaping || doughDirty) { updateDough(true); layoutPieces(); doughDirty = false; } else updateDough('color');
    if (G.step === 'cook' || G.step === 'flip') STEP.cook.refresh();
  }
  if (G.settleT > 0) G.settleT -= dt;
}

// ---------- 評分與結局 ----------
function stars(v) { return Math.max(1, Math.min(5, Math.round(v))); }
function judge() {
  const s = doughStats(), r = { flip: G.flip, b1: G.b1, b2: G.b2, ratio: ratio(), mix: G.mix, kinds: Object.keys(G.mix).length, pork: G.pork, lid: G.lid, area: s.area, round: G.round = roundness(), sauceCov: G.sauceCov, mayoCov: G.mayoCov, nori: G.nori, kat: G.kat, tgin: G.tgin };
  const cookS = (b, lo, hi) => b >= lo && b <= hi ? 5 : b < lo ? clamp(5 - (lo - b) * 10, 1, 4) : clamp(5 - (b - hi) * 9, 1, 4);
  const sc = {
    batter: stars(5 - Math.abs(Math.log(Math.max(0.2, r.ratio))) * 4 - (G.over > 4 ? 1 : 0)),
    cook: stars((cookS(r.b1, 0.55, 0.85) * 2 + cookS(r.b2, 0.25, 0.9)) / 3),
    flip: r.flip === 'ok' ? 5 : 2,
    shape: stars(1 + r.round * 4.3),
    sauce: stars(r.sauceCov < 0.05 ? 2 : r.sauceCov > 0.93 ? 3 : 2 + r.sauceCov * 3.4 + (r.mayoCov > 0.03 && r.mayoCov < 0.45 ? 1 : 0)),
    deco: stars(1 + (r.nori > 0.08 ? 1.5 : 0) + (r.kat > 15 ? 1.5 : 0) + (r.kinds ? 0.6 : 0) + (r.pork ? 0.6 : 0)),
  };
  const w = { batter: 14, cook: 26, flip: 18, shape: 14, sauce: 14, deco: 14 };
  r.score = Math.round(Object.keys(w).reduce((a, k) => a + w[k] * (sc[k] - 1) / 4, 0));
  r.rank = r.score >= 90 ? 'S' : r.score >= 75 ? 'A' : r.score >= 60 ? 'B' : r.score >= 40 ? 'C' : 'D';
  r.stars = sc;
  r.end = ENDINGS.find(e => e.c(r));
  // 菜名：熟度＋主料＋形狀
  const pre = r.b1 > 1.12 ? '炭烤' : r.b1 < 0.28 ? '半熟' : r.lid > 3 ? '蓬鬆' : r.b1 > 0.85 ? '焦香' : '黃金';
  const has = k => !!r.mix[k];
  const main = r.kinds >= 9 ? '什錦全餐' : r.pork && has('kim') ? '豚泡菜' : has('mochi') && has('chz') ? '麻糬起司' : has('mnt') && has('chz') ? '明太子起司' : (has('ebi') + has('ika') + has('tako') >= 2) ? '海鮮' : r.pork >= 3 ? '豬五花' : has('tako') ? '章魚' : has('ebi') ? '蝦仁' : has('ika') ? '魷魚' : has('chz') ? '起司' : has('corn') ? '玉米' : has('kim') ? '泡菜' : r.pork ? '豬肉' : has('cab') ? '高麗菜' : '原味';
  const suf = G.folded ? '半月' : r.round >= 0.9 ? '圓月' : r.area > 3.0 ? '巨無霸' : r.area < 1.2 ? '迷你' : '';
  // 菜名照各語言的語序組起來
  const part = (LANG === 'id' ? ['大阪燒', main, suf, pre] : [pre, main, suf, '大阪燒']).map(k => L(k)).filter(Boolean);
  r.name = part.join(LANG === 'zh-Hant' || LANG === 'zh-Hans' || LANG === 'ja' ? '' : ' ');
  return r;
}
// ---------- 結算畫面 ----------
let lastShot = '';
function shot(w = 900) {
  // 直接從畫面截一張（render 完馬上讀）
  renderer.render(scene, camera);
  const src = renderer.domElement, c = document.createElement('canvas'), ar = src.width / src.height, h = Math.round(w / ar); c.width = w; c.height = h; c.getContext('2d').drawImage(src, 0, 0, w, h); return c;
}
// 在截圖上框出大阪燒那一塊（寬高比 ar），用中心和半徑算（折成半月、飛過之後中心會偏）
function dishCrop(c, ar, pad = 1.3) {
  const k = c.width / W, st = doughStats(), rad = Math.sqrt(st.area / Math.PI), xs = [], ys = [];
  doughG.updateWorldMatrix(true, false); const mid = doughG.localToWorld(new THREE.Vector3(st.cx, 0, st.cz));
  for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const [u, v] = toScreen(new THREE.Vector3(mid.x + dx * rad, mid.y + 0.1, mid.z + dz * rad)); xs.push(u * k); ys.push(v * k); }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sw = Math.min(c.width, c.height * ar, Math.max(x1 - x0, (y1 - y0) * ar) * pad), sh = sw / ar;
  return [clamp((x0 + x1) / 2 - sw / 2, 0, c.width - sw), clamp((y0 + y1) / 2 - sh / 2, 0, c.height - sh), sw, sh];
}
function result() {
  const r = judge(); G.res = r; G.step = 'result'; camOrbit = 0.0001;
  const isNew = !SV.e[r.end.id]; SV.e[r.end.id] = (SV.e[r.end.id] || 0) + 1; SV.n++; const best = r.score > SV.best; SV.best = Math.max(SV.best, r.score); save();
  isNew ? SND.fanfare() : SND.ding(); r.isNew = isNew; r.best = best; r.say = r.end.say[Math.floor(rnd() * r.end.say.length)];
  setTimeout(() => { const c = shot(320), t = document.createElement('canvas'); t.width = 160; t.height = 120; const x = t.getContext('2d'); x.drawImage(c, ...dishCrop(c, 4 / 3), 0, 0, 160, 120); if (isNew || !thumbs()[r.end.id]) putThumb(r.end.id, t.toDataURL('image/jpeg', 0.7)); }, 600);
  if (SHOP.S.on) SHOP.served(r); else showResult();
}
function showResult() {
  const r = G.res, isNew = r.isNew, best = r.best, say = r.say;
  const row = (k, n) => `<div class="sr"><span>${L(n)}</span><b>${'★'.repeat(r.stars[k])}<i>${'★'.repeat(5 - r.stars[k])}</i></b></div>`;
  const ing = [...Object.keys(r.mix).map(k => L(MIXN[k])), r.pork ? L('豬五花') + '×' + r.pork : ''].filter(Boolean).join(L('、')) || L('只有麵糊');
  ov.className = 'ov on res'; ov.innerHTML = `<div class="rcard">
    <div class="rk rk${r.rank}">${r.rank}</div>
    <div class="rn">${L(r.name)}</div>
    <div class="re">${r.end.e} ${L('結局')}：<b>${L(r.end.t)}</b>${isNew ? `<span class="new">NEW!</span>` : ''}</div>
    <div class="rs">${L('「{0}」', L(say))}</div>
    <div class="rsc">${row('batter', '麵糊')}${row('cook', '火候')}${row('flip', '翻面')}${row('shape', '形狀')}${row('sauce', '醬汁')}${row('deco', '擺盤')}</div>
    <div class="rsum">${L('分數')} <b>${r.score}</b>${best ? `<span class="new">${L('新紀錄')}</span>` : ''}　<small>${L('用料')}${L('：')}${ing}</small></div>
    <div class="rb"><button data-a="card">📸 ${L('存成卡片')}</button><button data-a="again">🔁 ${L('再做一份')}</button><button data-a="book">📖 ${L('圖鑑')} ${Object.keys(SV.e).length}/${ENDINGS.length}</button><button data-a="exit">${INGAME ? '🏠 ' + L('離開') : '🏠 ' + L('標題')}</button></div></div>`;
}
function makeCard() {
  const r = G.res; ov.querySelector('.rcard').style.visibility = 'hidden'; const ph = shot(1000); ov.querySelector('.rcard').style.visibility = '';
  const c = document.createElement('canvas'); c.width = 1200; c.height = 700; const x = c.getContext('2d');
  x.fillStyle = '#2a170e'; x.fillRect(0, 0, 1200, 700);
  const sw = ph.height * 680 / 680; x.save(); x.beginPath(); x.roundRect(20, 20, 700, 660, 24); x.clip(); x.drawImage(ph, ...dishCrop(ph, 700 / 660, 1.25), 20, 20, 700, 660); x.restore();
  x.fillStyle = '#fff6e0'; x.font = 'bold 26px "Noto Sans CJK TC","Noto Sans TC",sans-serif'; x.fillText(L('乾杯！居酒屋・大阪燒工坊'), 750, 70);
  x.fillStyle = '#f0a24a'; x.font = 'bold 120px sans-serif'; x.fillText(r.rank, 750, 210);
  x.fillStyle = '#fff6e0'; x.font = 'bold 40px "Noto Sans CJK TC",sans-serif'; wrap(x, L(r.name), 750, 280, 420, 48);
  x.font = '28px "Noto Sans CJK TC",sans-serif'; x.fillStyle = '#ffc27a'; x.fillText(`${r.end.e} ${L(r.end.t)}`, 750, 400);
  x.fillStyle = '#e9d8bf'; x.font = '24px "Noto Sans CJK TC",sans-serif'; wrap(x, L('「{0}」', L(r.say)), 750, 450, 420, 34);
  x.fillStyle = '#fff6e0'; x.font = 'bold 30px sans-serif'; x.fillText(`${L('分數')} ${r.score}`, 750, 560);
  x.font = '20px "Noto Sans CJK TC",sans-serif'; x.fillStyle = '#bfa88a'; const d = new Date(); x.fillText(`${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}　#${SV.n}`, 750, 650);
  const url = c.toDataURL('image/jpeg', 0.9);
  const box = el('div', 'cardv', ov, `<img src="${url}" alt=""><p>${L('長按圖片可以存到相簿，或按下載')}</p><div class="rb"><a download="okonomiyaki-${SV.n}.jpg" href="${url}"><button>⬇ ${L('下載')}</button></a><button data-a="cardx">${L('關閉')}</button></div>`);
}
// 有空格的語言照單字換行，中日文照字換行
function wrap(x, s, X, Y, w, lh) { let line = '', y = Y; for (const ch of (/[A-Za-z] |[\uac00-\ud7a3] /.test(s) ? s.match(/\S+\s*/g) : s)) { if (x.measureText(line + ch).width > w) { x.fillText(line, X, y); line = ch; y += lh; } else line += ch; } x.fillText(line, X, y); }
function book() {
  const th = thumbs();
  ov.className = 'ov on book'; ov.innerHTML = `<div class="bk"><h2>📖 ${L('大阪燒圖鑑')} <small>${Object.keys(SV.e).length} / ${ENDINGS.length}</small></h2><div class="bgrid">${ENDINGS.map(e => SV.e[e.id] ? `<div class="be"><div class="bi">${th[e.id] ? `<img src="${th[e.id]}" alt="">` : e.e}</div><b>${e.e} ${L(e.t)}</b><small>×${SV.e[e.id]}</small></div>` : `<div class="be lock"><div class="bi">？</div><b>？？？</b><small>${L(e.h)}</small></div>`).join('')}</div><p class="bst">${L('做過')} ${SV.n} ${L('份')}・${L('最高分')} ${SV.best}</p><div class="rb"><button data-a="bookx">${L('關閉')}</button></div></div>`;
}
function title() {
  G.step = 'title'; camTo('title'); setStep('title'); hud.style.display = dots.style.display = 'none'; camOrbit = 0;
  ov.className = 'ov on title'; ov.innerHTML = `<div class="tt"><div class="tl">🥞</div><h1>${L('大阪燒工坊')}</h1><p>${L('自己調麵糊、挑料、翻面、畫醬。每一份都是獨一無二的')}</p><div class="rb col"><button data-a="shop" class="go">🏮 ${L('開門接客')}</button><button data-a="start">${L('自由做一份')}</button><button data-a="book">📖 ${L('圖鑑')} ${Object.keys(SV.e).length}/${ENDINGS.length}</button>${INGAME ? `<button data-a="exit">🏠 ${L('離開')}</button>` : ''}</div>${SV.n ? `<small>${L('做過')} ${SV.n} ${L('份')}・${L('最高分')} ${SV.best}</small>` : ''}</div>`;
}
// 標題畫面：鐵板上擺一份做好的大阪燒（醬、美乃滋格紋、柴魚在跳）
function titleDemo() {
  resetWorld(); Fmin = 0.085; mixCount = { cab: 2, ebi: 1, ika: 1, oni: 1, ten: 1 }; doughTextures();
  const cx = -0.2, cz = -0.1, wx = 0.8, wz = -0.12; for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) { const x = GX0 + ix * DX, z = GZ0 + iz * DZ, th = Math.atan2(z - cz, x - cx), R = 0.98 * (1 + 0.03 * Math.sin(3 * th + 1) + 0.02 * Math.sin(7 * th)); const d = Math.hypot(x - cx, z - cz); F[ix + iz * NX] = 0.095 * smooth(R + 0.04, R - 0.06, d); B1[ix + iz * NX] = 0.7; } dirtyF();
  for (const k in mixCount) { const S = pieceSet(k); for (let j = 0; j < 14; j++) { const [x, z] = randInDough(); S.list.push({ k, x, z, rx: rr(-.3, .3), ry: rnd() * 6, s: 1, l: rr(0.85, 1), side: 1 }); } }
  doughG.visible = true; flipG.position.set(wx, TOP, wz); doughG.position.set(-cx, 0, -cz); flipG.rotation.set(Math.PI, 0.25, 0); updateDough(); layoutPieces();
  // 醬：整片刷上；美乃滋：格紋
  pctx.save(); const ppx = paintC.width / GW, ppz = paintC.height / GD, ox = (cx - GX0) * ppx, oz = (cz - GZ0) * ppz;
  pctx.fillStyle = 'rgba(62,24,9,.9)'; pctx.beginPath(); pctx.ellipse(ox, oz, 0.86 * ppx, 0.86 * ppz, 0, 0, 7); pctx.fill();
  pctx.lineCap = 'round'; for (let d = -0.8; d <= 0.8; d += 0.16) for (const s of [1, -1]) { const L2 = Math.sqrt(Math.max(0, 0.8 * 0.8 - d * d * 0.5)); const a = [ox + (d - s * L2 * 0.7) * ppx, oz + (-L2 * 0.7) * ppz], b = [ox + (d + s * L2 * 0.7) * ppx, oz + (L2 * 0.7) * ppz]; for (const [c, w] of [['rgba(150,130,90,.45)', 13], ['#f4ecd2', 10], ['#fffdf6', 5]]) { pctx.strokeStyle = c; pctx.lineWidth = w; pctx.beginPath(); pctx.moveTo(...a); pctx.lineTo(...b); pctx.stroke(); } }
  for (let i = 0; i < 500; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 0.8; pctx.fillStyle = rnd() < .5 ? '#3d7a22' : '#5c9a2c'; pctx.beginPath(); pctx.arc(ox + Math.cos(a) * r * ppx, oz + Math.sin(a) * r * ppz, rr(1.2, 2.4), 0, 7); pctx.fill(); }
  pctx.restore(); paintTex.needsUpdate = true;
  for (let i = 0; i < 110; i++) { const a = rnd() * 7, r = Math.sqrt(rnd()) * 0.75; kats.push({ x: wx + Math.cos(a) * r, z: wz + Math.sin(a) * r, y: TOP + 0.6 + rnd() * 0.6, vy: 0, land: 0, ph: rnd() * 6, ry: rnd() * 6, rx: rr(-0.3, 0.3), s: rr(0.8, 1.3) }); }
  G.flip = 'ok'; G.flipN = 1;
}
function resetWorld() {
  clearWarn(); document.querySelectorAll('.boomstamp').forEach(e => e.remove()); BOOM.clear(); newGame(); doughG.visible = false; F.fill(0); dirtyF(); for (const k in pieceSets) pieceSets[k].list.length = 0; layoutPieces();
  acts.style.visibility = ''; porkOn.color.setRGB(1, 1, 1); porks.forEach(m => { m.geometry.dispose(); doughG.remove(m); }); porks.length = 0;
  while (porkStack.length < 8) { const s = mesh(porkGeo(0.78, 0.2, (u) => 0.02 * Math.cos(u * 4)), porkMat); const i = porkStack.length; s.position.set(rr(-0.05, 0.05), 0.05 + i * 0.016, (i % 4 - 1.5) * 0.12); s.rotation.y = rr(-0.15, 0.15); porkPlate.add(pickable(s, 'pork')); porkStack.push(s); }
  loose.forEach(m => scene.remove(m)); loose.length = 0; porkOn.color.set(0xffffff); kats.length = 0; gins.length = 0; noris.length = 0; bubs.length = 0;
  pctx.clearRect(0, 0, paintC.width, paintC.height); paintTex.needsUpdate = true;
  flipG.position.set(0, TOP, 0); flipG.rotation.set(0, 0, 0); flipG.scale.set(1, 1, 1); doughG.position.set(0, 0, 0); decoG.position.set(0, 0, 0); fluff = 1;
  [flour, pit, basket, bowl, trayG, ...eggsIn].forEach(o => o.visible = true); dish.visible = false; spot2.intensity = 16; bowl.position.copy(BOWL0); bowl.rotation.set(0, 0, 0); pit.position.copy(PIT0);
  porkPlate.visible = false; pourZone.visible = false; lidO.visible = false; lidO.position.copy(LID0); lidO.scale.setScalar(0.42); Object.keys(TOOL).forEach(k => { TOOL[k].visible = false; TOOL[k].position.copy(TOOL[k].userData.home); }); ring.visible = false;
  spats.forEach((s, i) => { s.position.copy(SP_REST[i]); s.rotation.set(0, Math.PI + 0.12 * (i ? 1 : -1), 0); });
  MIX.forEach(m => { inBowl[m.k].list.length = 0; inBowl[m.k].im.count = 0; }); updateBowl(); camOrbit = 0;
}
porkPlate.visible = false; lidO.visible = false;
function startGame() { ov.className = 'ov'; ov.innerHTML = ''; resetWorld(); STEP.batter.enter(); }
function exitGame() { try { if (INGAME && parent !== window) { parent.postMessage({ type: 'okfx' }, location.origin); return; } } catch (e) {} resetWorld(); title(); }
const hqTxt = () => L('畫質') + L('：') + (HQ ? L('高畫質') : L('流暢')), perfTxt = () => L('顯示順暢度') + L('：') + (PERF ? L('開') : L('關'));
function pause() {
  ov.className = 'ov on pz'; ov.innerHTML = `<div class="bk small"><h2>${L('暫停')}</h2><div class="rb col"><button data-a="resume" class="go">${L('繼續')}</button><button data-a="restart">${L('重新做這一份')}</button><button data-a="totitle">${L('回標題')}</button><button data-a="hq">${hqTxt()}</button><button data-a="perf">${perfTxt()}</button>${INGAME ? `<button data-a="exit">🏠 ${L('離開')}</button>` : ''}</div></div>`;
  G.paused = true;
}
// ---------- 出錯防護（2026/12/22 玩家回報按「下一步」當機）：3D 畫面掛掉或換步驟時程式出錯，跳出可以重新開始的卡，不讓畫面停死 ----------
let nextAt = 0, crashed = false;
function crashCard() {
  if (crashed) return; crashed = true; if (G) G.paused = true;
  const d = el('div', 'crash', document.body, `<div><h2>${L('畫面出了問題')}</h2><p>${L('這一份要重新做')}</p><button data-c="re" class="go">${L('重新開始')}</button><button data-c="out">${L('離開')}</button></div>`);
  d.querySelector('[data-c=re]').onclick = () => location.reload();
  d.querySelector('[data-c=out]').onclick = () => { if (INGAME && parent !== window) parent.postMessage({ type: 'okfx' }, location.origin); else location.href = '../../index.html'; };
}
// 掛掉過的手機下次用「流暢」畫質（暫停選單可以自己調回高畫質）；切到背景時被系統收走的不算
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (document.visibilityState === 'visible') lsSet('izakaya-okf-hq', '0'); crashCard(); });
// 按「下一步」後的 10 秒內（含動畫、延遲執行的部分）出錯也算
addEventListener('error', () => { if (Date.now() - nextAt < 10000) crashCard(); });

// ---------- 輸入 ----------
let drag = null;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; SND.tap();
  if (SHOP.act(a)) return;
  if (a === 'totitle' || a === 'start' || a === 'again') SHOP.close();
  if (a === 'next') { nextAt = Date.now(); try { const S = STEP[G.step]; if (S && S.next) S.next(); } catch (err) { console.error(G.step, err); crashCard(); } }
  else if (a === 'snd') b.textContent = SND.toggle() ? '🔊' : '🔇';
  else if (a === 'pause') pause();
  else if (a === 'hq') { HQ = !HQ; lsSet('izakaya-okf-hq', HQ ? '1' : '0'); DPR = Math.min(window.devicePixelRatio || 1, HQ ? 2 : 1.5); renderer.setPixelRatio(DPR); resize(); b.textContent = hqTxt(); }
  else if (a === 'perf') { PERF = !PERF; lsSet('izakaya-okf-perf', PERF ? '1' : '0'); perfE.style.display = PERF ? 'block' : 'none'; FPS.n = 0; FPS.t0 = 0; FPS.max = 0; b.textContent = perfTxt(); }
  else if (a === 'resume') { ov.className = 'ov'; ov.innerHTML = ''; G.paused = false; }
  else if (a === 'restart') startGame();
  else if (a === 'totitle') { resetWorld(); title(); }
  else if (a === 'start' || a === 'again') startGame();
  else if (a === 'book') book();
  else if (a === 'bookx') { if ((G.res && G.step === 'result') || (G.step === 'boom' && SHOP.S.on)) result2(); else title(); }
  else if (a === 'card') makeCard();
  else if (a === 'cardx') { const c = ov.querySelector('.cardv'); if (c) c.remove(); }
  else if (a === 'exit') exitGame();
});
function result2() { if (SHOP.S.on) SHOP.show(); else showResult(); } // 從圖鑑回來：重畫結算（不重複計數）
canvas.addEventListener('pointerdown', e => {
  if (G.paused || ov.classList.contains('on')) return; canvas.setPointerCapture(e.pointerId);
  const S = STEP[G.step]; if (!S) return; const h = hitObj(e.clientX, e.clientY, pickables.filter(o => o.visible && (o.parent && o.parent.visible !== false))), id = h ? pickOf(h.object) : null;
  drag = null; if (S.down && S.down(id, e.clientX, e.clientY)) { drag = drag || { kind: 'x' }; drag.tapId = id; drag.sx = e.clientX; drag.sy = e.clientY; drag.moved = 0; return; }
  drag = { kind: 'tap', tapId: id, sx: e.clientX, sy: e.clientY, moved: 0 };
});
let lastMove = 0;
canvas.addEventListener('pointermove', e => {
  if (!drag) return; drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy)); drag.px = e.clientX; drag.py = e.clientY;
});
function endDrag(e) {
  if (!drag) return; const S = STEP[G.step], d = drag;
  if (d.kind === 'tap') { if (d.moved < 14 && S && S.tap) S.tap(d.tapId); }
  else if (S && S.up) S.up(e.clientX, e.clientY);
  drag = null;
}
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

// ---------- 主迴圈 ----------
let last = performance.now(), T = 0, shadowT = 0;
const PROF = { n: 0, sum: 0, max: 0, slow: 0 };
// 順暢度：每秒更新一次「每秒幾格」和「最久的一格幾毫秒」（超過 50 毫秒就是會覺得卡的那一下）
const perfE = el('div', 'perf', ui, ''); perfE.style.display = PERF ? 'block' : 'none';
const FPS = { t0: 0, n: 0, max: 0, prev: 0 };
function fpsStep(now) { if (!PERF) return; if (FPS.prev) FPS.max = Math.max(FPS.max, now - FPS.prev); FPS.prev = now; if (!FPS.t0) { FPS.t0 = now; FPS.n = 0; return; } FPS.n++; const e = now - FPS.t0; if (e < 1000) return;
  const f = Math.round(FPS.n * 1000 / e), mx = Math.round(FPS.max); perfE.textContent = f + ' fps · ' + L('最卡') + ' ' + mx + 'ms'; perfE.className = 'perf' + (f < 30 || mx > 80 ? ' bad' : f < 50 || mx > 40 ? ' mid' : ''); FPS.t0 = now; FPS.n = 0; FPS.max = 0; }
const DW = { t0: 0, n: 0 };
function dprWatch(now) { if (!DW.t0) { DW.t0 = now; DW.n = 0; return; } DW.n++; const el2 = now - DW.t0; if (el2 < 2500) return; const ms = el2 / DW.n; DW.t0 = now; DW.n = 0; if (ms > 24 && DPR > 1 && !document.hidden) { DPR = Math.max(1, DPR - 0.25); renderer.setPixelRatio(DPR); resize(); } }
function loop(now) {
  requestAnimationFrame(loop); const pt0 = performance.now(); fpsStep(now);
  const dt = Math.min(0.05, (now - last) / 1000) * TS; last = now; if (G.paused) { renderer.render(scene, camera); return; } T += dt;
  if (drag && drag.px != null && drag.kind !== 'tap' && drag.kind !== 'x') { const S = STEP[G.step]; if (S && S.move) S.move(drag.px, drag.py, dt); }
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i]; a.t += dt; const k = Math.min(1, a.t / a.d); a.fn(k); if (k >= 1) { anims.splice(i, 1); if (a.done) a.done(); } }
  if (G.step === 'batter' || G.step === 'mix' || G.step === 'boom') updateBowl();
  // 快爆了：碗一直微微抖，剛加料那下抖比較大
  if (G.step === 'mix' || G.step === 'boom') { const near = G.step === 'mix' && handfuls(G.mix) >= G.lim - WARN; G.wob = Math.max(0, G.wob - dt * 1.2); bowl.rotation.z = near ? Math.sin(T * 22) * (0.006 + G.wob * 0.035) : 0; }
  cookStep(dt); steamStep(dt); decoStep(dt, T);
  paintAcc += dt; if (paintDirty && paintAcc > 0.066) { paintDirty = 0; paintAcc = 0; paintTex.needsUpdate = true; }
  if (G.step === 'result' || G.step === 'title') camOrbit += dt * 0.25;
  if (G.step === 'result' && Math.random() < dt * 2.5) steamAt(flipG.position.clone().add(new THREE.Vector3(rr(-0.5, 0.5), 0.15, rr(-0.4, 0.4))), 0.9);
  if (G.step === 'title') { if (Math.random() < dt * 3) steamAt(new THREE.Vector3(rr(-1.5, 1.5), TOP + 0.1, rr(-0.8, 0.6)), 1.3); }
  ring.visible = !!G.tool && (G.step === 'sauce' || G.step === 'top'); if (ring.visible) ring.material.opacity = 0.6 + 0.3 * Math.sin(T * 5);
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toastE.className = 'toast'; }
  fingStep(dt); camStep(dt);
  // 標籤跟著鏡頭走
  placeLabels(); SHOP.place();
  { const pd = performance.now() - pt0; PROF.n++; PROF.sum += pd; PROF.max = Math.max(PROF.max, pd); if (pd > 8) PROF.slow++; }
  renderer.render(scene, camera);
}
// 先把所有東西的材質、貼圖準備好：第一次出現才準備，手機會卡一下（這就是「當一下」的主因）
function warmUp() {
  { const m = mesh(porkGeo(0.1, 0.1, () => 0), porkOn); m.visible = false; scene.add(m); } // 鋪上去的肉有自己的材質，也要先準備好
  const hid = []; scene.traverse(o => { if (!o.visible) { hid.push(o); o.visible = true; } });
  try {
    renderer.compile(scene, camera);
    const seen = new Set(); scene.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach(m => ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'alphaMap', 'emissiveMap'].forEach(k => { const t = m[k]; if (t && !seen.has(t)) { seen.add(t); renderer.initTexture(t); } })); });
    renderer.render(scene, camera); // 連陰影用的材質一起準備（標題畫面蓋著，看不到這一格）
  } catch (e) {}
  hid.forEach(o => o.visible = false);
}
// ---------- 接客模式 ----------
const SHOP = createShop({ el, ov, SV, save, imgs: IMGS, hud,
  start: startGame,
  backdrop() { resetWorld(); G.step = 'title'; camTo('title'); setStep('title'); hud.style.display = dots.style.display = 'none'; camOrbit = 0; },
  // 剛做好那一份的照片（只截盤子附近）
  photo() {
    const c = shot(960), t = document.createElement('canvas'); t.width = 480; t.height = 360;
    t.getContext('2d').drawImage(c, ...dishCrop(c, 4 / 3), 0, 0, 480, 360); return t.toDataURL('image/jpeg', 0.88);
  },
  pay(n) { if (store && store.pay) store.pay(n); },
  mix: () => G.mix,
});
titleDemo(); title(); updateBowl(); warmUp(); requestAnimationFrame(loop); window.__okfOK = true;

// ---------- 測試用（tools/check_game.py） ----------
// 版面檢查（tools/okf_check.py）：靜止物件的實際範圍（世界座標）和它在畫面上的框
function partBox(o) { const b = new THREE.Box3(), t = new THREE.Box3(); o.updateWorldMatrix(true, true); o.traverse(m => { if (!m.isMesh || !m.material.visible || (m.isInstancedMesh && !m.count)) return; if (m.isInstancedMesh) { m.computeBoundingBox(); t.copy(m.boundingBox); } else { m.geometry.computeBoundingBox(); t.copy(m.geometry.boundingBox); } b.union(t.applyMatrix4(m.matrixWorld)); }); return b; }
function scrRect(b) { const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [u, v] = toScreen(new THREE.Vector3(x, y, z)); xs.push(u); ys.push(v); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
function layout() {
  const list = { porkPlate, lid: lidO, dish, flour, pitcher: pit, basket, bowl, tray: trayG, spatula0: spats[0], spatula1: spats[1] }, out = {};
  for (const k in TOOL) list['tool:' + k] = TOOL[k];
  for (const m of MIX) list['mix:' + m.k] = trayG.children.find(c => c.userData.pick === 'mix:' + m.k);
  for (const k in list) { const o = list[k]; let v = o; while (v && v.visible) v = v.parent; if (v) continue; const b = partBox(o); if (!b.isEmpty()) out[k] = { min: b.min.toArray(), max: b.max.toArray(), scr: scrRect(b), hidden: false }; }
  // 鐵板（含前緣的金屬邊）
  out.teppan = { min: [-2.5, -0.07, -1.45], max: [2.5, 0.14, 1.335] };
  if (doughG.visible) { const st = doughStats(), r = Math.sqrt(st.area / Math.PI); doughG.updateWorldMatrix(true, false); const c = doughG.localToWorld(new THREE.Vector3(st.cx, 0, st.cz)); out.dough = { scr: scrRect(new THREE.Box3(new THREE.Vector3(c.x - r, c.y, c.z - r), new THREE.Vector3(c.x + r, c.y + 0.15, c.z + r))) }; }
  const br = TOOL.sauce.userData.brush, parts = br.children.map(partBox); // [柄, 刷毛, 金屬箍]
  out.brushJoined = parts[0].clone().expandByScalar(0.012).intersectsBox(parts[2]);
  return out;
}
window.__okf = {
  layout,
  shop: SHOP, flip: k => STEP.flip.doFlip(k), result: () => result(),
  get step() { return G.step; }, get G() { return G; },
  pos(name) { // 物件在畫面上的位置
    const m = { flour: flour.position.clone().setY(0.25), pitcher: PIT0.clone().setY(0.3), egg: basket.position.clone().setY(0.1), bowl: (G.step === 'pour' ? bowl.position : BOWL0).clone().setY(0.3), pork: porkPlate.position.clone().setY(0.12), lid: LID0.clone().setY(0.1) };
    if (name.startsWith('mix:')) return toScreen(trayPos[name.slice(4)].clone().setY(0.15));
    if (name.startsWith('tool:')) return toScreen(TOOL[name.slice(5)].userData.home.clone().setY(0.25));
    if (name === 'zone') return toScreen(pourZone.position);
    if (name === 'dough') { const c = G.flip ? flipG.position.clone() : (() => { const s = doughStats(); return new THREE.Vector3(s.cx, TOP, s.cz); })(); return toScreen(c.setY(TOP + 0.05)); }
    return m[name] ? toScreen(m[name]) : null;
  },
  stats() { return Object.assign(doughStats(), { b1: avgB(B1), b2: avgB(B2), round: roundness() }); },
  fast(k) { G.heat = k; },
  prof(reset) { const r = { avg: +(PROF.sum / Math.max(1, PROF.n)).toFixed(2), max: +PROF.max.toFixed(1), slow: PROF.slow, n: PROF.n }; if (reset) Object.assign(PROF, { n: 0, sum: 0, max: 0, slow: 0 }); return r; },
  _dbg: { bowlScale: k => bowl.scale.setScalar(k), F, get Fmin() { return Fmin; }, get fluff() { return fluff; }, maxY: () => { const a = undG.attributes.position.array; let m = 0; for (let i = 1; i < a.length; i += 3) m = Math.min(m, a[i]); return m; }, doughStats, fold: () => STEP.flip.fold(), flip: k => STEP.flip.doFlip(k), show: () => { doughG.visible = true; updateDough(); }, go: k => STEP[k].enter(), hit: (x, y) => { const h = hitObj(x, y, pickables.filter(o => o.visible && (o.parent && o.parent.visible !== false))); return h ? [pickOf(h.object), h.object.type, h.object.name, h.distance] : null; }, bowl: () => ({ p: bowl.position.toArray(), r: bowl.rotation.x, poured: G.poured, vol0: G.vol0 }), maxF: () => F.reduce((a, b) => Math.max(a, b), 0) }, // 測試時讓煎快一點
  top() { const L2 = []; scene.traverse(o => { if (o.isMesh && o.visible) { let v = o, vis = true; while (v) { if (!v.visible) vis = false; v = v.parent; } if (!vis) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; L2.push([o.geometry.type + (o.isInstancedMesh ? '*' + o.count : ''), Math.round(o.isInstancedMesh ? n * o.count : n)]); } }); return L2.sort((a, b) => b[1] - a[1]).slice(0, 15); },
  info() { let tri = 0, calls = renderer.info.render.calls; scene.traverse(o => { if (o.isMesh) { let v = o, vis = true; while (v) { if (!v.visible) vis = false; v = v.parent; } if (!vis) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; tri += o.isInstancedMesh ? n * o.count : n; } }); return { tri: Math.round(tri), calls }; },
};
