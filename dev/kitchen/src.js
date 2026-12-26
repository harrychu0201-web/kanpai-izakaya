import {loadPhysics,physicsReady,physicsBusy,finishPhysics,advancePhysics,release,grab,moveGrab,bake} from './physics.js';
let steak=false;
// 放手後交給重力：平底鍋和餐盤、所有食材都一樣。掉出盤子的收回備料盤。
function fall(s,pieces,opt={}){
  if(!physicsReady()||(s!==ST.plate&&s!==ST.pan))return;
  wake();
  document.body.dataset.bodies=release(s,new Set(pieces),{lift:.1,spin:1.5,...opt,flat:b=>!!wholeOf(b.I).flat,done(out){
    if(s===ST.pan){ // 翻炒太用力彈出鍋子的，掉回鍋裡
      for(const m of out){const b=m.userData.batch;if(b.st!==s)continue;const a=R()*6.283,r=.2*Math.sqrt(R());setAt(s,b,m,r*Math.cos(a),r*Math.sin(a));m.geometry.computeBoundingBox();m.geometry.translate(0,.03/b.size-m.geometry.boundingBox.min.y,0);m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere()}
      return;
    }
    for(const m of out)if(m.userData.batch.st===s)toHand(single(m.userData.batch,m));
    if(out.length)ui.hint('掉出盤子了，已收回備料盤');
  }});
}
/* 招牌菜工房（本店後廚）— dev/kitchen/kitchen.html
   2026-12-18 Harry 看過第一版後要求：食材去市場／超商買、要有冰箱烤箱炸鍋電鍋像真的廚房、切東西要自己切、介面不要單調、以後這個廚房「什麼都不能自動完成」。
   一句話：自己去買、自己切、自己控制火候，做出全世界只有你做得出的招牌菜，客人照他的口味評。
   畫面：日間木窗後廚。鏡頭一次只看一件事（切菜、爐台、炸鍋、電鍋、烤箱、餐桌各一個近景），廚房總覽只是選單。
   流程：🛒市場買 → 🧊冰箱拿到備料盤（畫面下排）→ 砧板上手指劃線＝刀口 → 開火／加水／拖進去／自己看顏色拿出來 → 🍽餐桌擺盤、淋醬撒粉 → 上菜。
   本店入口，不接 Firebase；錢包、冰箱、配方只存在這台裝置。
   規則：這個廚房裡沒有任何動作可以自動完成（沒有自動切、自動煮好、自動出餐）。 */
import { canvasRenderer } from './canvas-renderer.js';
import { daylight } from './daylight.js';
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
import { PANK, looseKind, crumble, heap, spread, height, mixName } from './mix.js';
import { createGuide } from './guide.js';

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
  return { click(){burst(1750,1,.08,1.1);tone(960,.07,.18,'triangle',117);}, chop() { burst(1800, 2, 0.06, 0.6); tone(160, 0.08, 0.5, 'sine', 80); }, plop() { tone(240, 0.14, 0.3, 'sine', 90); burst(900, 1, 0.1, 0.2); }, tap() { tone(560, 0.05, 0.15, 'triangle', 400); }, pour() { burst(1300, 0.7, 0.18, 0.12); }, shake() { burst(4200, 1, 0.05, 0.12); }, hiss() { burst(5000, 0.6, 0.6, 0.4, 'highpass'); }, bubble() { tone(300 + Math.random() * 300, 0.06, 0.08, 'sine', 600); },
    ding() { tone(1046, 0.8, 0.25); setTimeout(() => tone(1568, 1, 0.2), 120); }, fan() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.5, 0.2, 'triangle'), i * 110)); }, sizzle(l) { if (siz) siz.gain.setTargetAtTime(clamp(l, 0, 1) * 0.35, ctx.currentTime, 0.15); } };
})();

// ---------- 畫面 ----------
let canvas = $('#cv');
function freshCanvas() {
  const next=canvas.cloneNode(false);
  canvas.replaceWith(next);canvas=next;
}
function createRenderer(){
  if(Q.get('compat')!=='1'){
    try{
      const gl=canvas.getContext('webgl2',{antialias:true,alpha:false});
      if(gl&&!gl.isContextLost()){
        const gpu=new THREE.WebGLRenderer({canvas,context:gl,antialias:true});
        gpu.outputColorSpace=THREE.SRGBColorSpace;
        gpu.shadowMap.enabled=true;gpu.shadowMap.type=THREE.PCFSoftShadowMap;
        gpu.toneMapping=THREE.ACESFilmicToneMapping;gpu.toneMappingExposure=1.18;
        return gpu;
      }
    }catch(err){console.warn('WebGL 2 無法啟動，改用相容繪圖',err)}
    freshCanvas();
  }
  return canvasRenderer(canvas);
}
let renderer=createRenderer();
document.body.dataset.renderer=renderer.software?'canvas':'webgl';
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf4e6cf); scene.fog = new THREE.Fog(0xf4e6cf, 9, 16);
const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 40);
let W = 1, H = 1, DRAWER = 0;
const VIEWS = {}; // 鏡頭位置在下面 world 之後定義；resize 時用
let curCam = { p: new THREE.Vector3(0, 4, 5), l: new THREE.Vector3(0, 0.2, 0.2) }, camT = null, camTo = null, viewName = 'over';
function aspectK() { return clamp(2.16 / (W / H), 1, 1.9); }
function resize() {
  W = Math.max(1,innerWidth); H = Math.max(1,innerHeight);
  if(!renderer.software)renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,3,Math.sqrt(4800000/(W*H))));
  renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); applyCam();
}
function applyCam() { const v = VIEWS[viewName]; if (!v) return; const k = aspectK(); const l = curCam.l, p = curCam.p; camera.position.set(l.x + (p.x - l.x) * k, l.y + (p.y - l.y) * k, l.z + (p.z - l.z) * k); camera.lookAt(l); }
const MESH = (g, m, sh) => { const x = new THREE.Mesh(g, m); if (sh !== false) { x.castShadow = true; x.receiveShadow = true; } return x; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const MD = createModels({ mesh: MESH, canvasTex });
const D = createDishes(MD);
const SH = createShapes(MD);
const { M, mat, std, phys, lathe, rbox, add } = MD;


if(!renderer.software){ const e = new THREE.Scene(); e.background = new THREE.Color(0xd9c4a6);
  const panel = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  panel(0xffd2a0, 5, 3, 3, -4, 5, 2); panel(0xffe8d0, 2.2, 6, 2, 2, 4, 6); panel(0x93abff, 1.6, 3, 4, 6, 2, -4); panel(0x6a3a22, 1, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.04).texture; pm.dispose(); scene.environmentIntensity = 0.55; }
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8b994, 1.45));
const sun = new THREE.DirectionalLight(0xfff3e0, 1.5); sun.position.set(-3, 9, 5); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 2.5, bottom: -2.5, near: 1, far: 25 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; scene.add(sun);
const rim = new THREE.DirectionalLight(0xdfe8ff, 0.45); rim.position.set(5, 4, -3); scene.add(rim);
const spot = new THREE.SpotLight(0xffe2b8, 8, 14, 0.85, 1.0, 1.4); spot.position.set(0.3, 5.4, 2.4); spot.target.position.set(0.1, 0, 0.3); scene.add(spot, spot.target);
const spot2 = new THREE.SpotLight(0xffe2b8, 3, 12, 0.75, 0.9, 1.5); spot2.position.set(-1.6, 4.4, 4.5); spot2.target.position.set(-0.6, 0, 0.6); scene.add(spot2, spot2.target);

// 吧台：白橡木桌（厚度、前緣倒角）＋後面一道矮牆
const woodT = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#e0a465'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.strokeStyle = R() < .5 ? '#b97d46' : '#ffdfac'; x.globalAlpha = .12 + R() * .25; x.lineWidth = 1 + R() * 3; x.beginPath(); const y = R() * h; x.moveTo(0, y); for (let k = 0; k <= 12; k++) x.lineTo(k * w / 12, y + Math.sin(k * .8 + i) * 5); x.stroke(); } x.globalAlpha = 1; });
woodT.wrapS = woodT.wrapT = THREE.RepeatWrapping; woodT.repeat.set(2, 3);
{ const top = MESH(rbox(7, 0.16, 3.4, 0.04, 4), std({ map: woodT, roughness: 0.62 }), false); top.receiveShadow = true; top.position.set(0, -0.08, 0.3); scene.add(top);
  const wallT = canvasTex(512, 512, (x, w, h) => { const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? '#fbf3e6' : '#f4e8d4'; x.fillRect(i * s, j * s, s, s); } x.strokeStyle = '#dcc7a6'; x.lineWidth = 4; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.stroke(); x.beginPath(); x.moveTo(0, i * s); x.lineTo(w, i * s); x.stroke(); } }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(7, 2);
  const wall = MESH(new THREE.PlaneGeometry(14, 4), std({ map: wallT, roughness: 0.6 }), false); wall.position.set(-1.5, 1.1, -1.45); scene.add(wall);
  // 地板（比檯面低 0.9，冰箱站在地上）＋檯面下的櫃子正面
  const floorT = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#f2e0c6'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#f2e0c6' : '#ead6b8'; x.fillRect(i * 64, j * 64, 64, 64); } x.strokeStyle = 'rgba(110,80,55,.7)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 2);
  const flr = MESH(new THREE.PlaneGeometry(14, 6), std({ map: floorT, color: 0xffffff, roughness: 0.75 }), false); flr.rotation.x = -Math.PI / 2; flr.position.set(-1.5, -0.9, 0.5); flr.receiveShadow = true; scene.add(flr);
  const cab = MESH(rbox(6.9, 0.72, 0.08, 0.02), std({ color: 0xa8774c, roughness: 0.7 }), false); cab.position.set(0, -0.54, 1.95); scene.add(cab);
  const endp = MESH(rbox(0.08, 0.84, 3.3, 0.02), std({ color: 0xa8774c, roughness: 0.7 }), false); endp.position.set(-3.46, -0.5, 0.3); scene.add(endp);
  const fl = new THREE.PointLight(0xfff0dc, 3, 6, 1.6); fl.position.set(-4.6, 1.2, 0.9); scene.add(fl);
 }
const details=daylight({scene,MD,MESH,canvasTex,R});
const shade=canvasTex(128,128,(g,w)=>{
  const grad=g.createRadialGradient(64,64,4,64,64,64);
  grad.addColorStop(0,'#62290699');grad.addColorStop(.7,'#62290656');grad.addColorStop(1,'#62290600');
  g.fillStyle=grad;g.fillRect(0,0,w,w);
});
function contact(group,w,d,y=.003){
  const obj=MESH(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}),false);
  obj.position.set(.025,y,.028);obj.rotation.x=-Math.PI/2;obj.raycast=()=>{};group.add(obj);
}
const turner=details.spatula();

// ---------- 煮熟、焦、裹粉：同一套材質，生熟只改顏色係數（不換模型） ----------
function cookMat(I) {
  const raw = new THREE.Color(I.raw), ck = new THREE.Color(I.cook || I.raw);
  // 煮熟＝顏色換成「熟的顏色」，但保留原本的明暗（五花肉的白色油花煮熟還是比較亮，不會整塊變同一個顏色）
  const rawL = Math.max(0.05, raw.r * 0.299 + raw.g * 0.587 + raw.b * 0.114);
  const U = { uCookCol: { value: new THREE.Vector3(ck.r, ck.g, ck.b) }, uRawL: { value: rawL }, uCook: { value: 0 }, uBrown: { value: 0 }, uChar: { value: 0 }, uPale: { value: 0 } };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, envMapIntensity: 1.1 });
  if (wholeOf(I).flat || ['sheet', 'leaf'].includes(I.arch)) m.side = THREE.DoubleSide; // 葉子、薄片會翻面，背面也要看得到
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); sh.vertexShader = 'varying vec3 vAt;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;'); sh.fragmentShader = 'varying vec3 vAt; uniform vec3 uCookCol; uniform float uRawL, uCook, uBrown, uChar, uPale;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float L0 = dot(diffuseColor.rgb, vec3(.299,.587,.114));
      vec3 ckd = uCookCol * clamp(L0 / uRawL, .35, 1.0) + vec3(clamp(L0 / uRawL - 1.0, 0., 1.) * .35) * uCookCol / max(.001, max(uCookCol.r, max(uCookCol.g, uCookCol.b)));
      diffuseColor.rgb = mix(diffuseColor.rgb, ckd, uCook);
      float L = dot(diffuseColor.rgb, vec3(.299,.587,.114));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(L*1.05+.08), uPale);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.58,.33,.12)*(.55+L*.9), uBrown);
      float sp = .5+.5*sin(vAt.x*61.+2.*sin(vAt.z*47.))*sin(vAt.z*57.+vAt.y*31.+1.7*sin(vAt.x*39.));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07,.045,.03), clamp(uChar*(.75+.5*sp),0.,1.));`); };
  m.customProgramCacheKey = () => 'kcook2';
  m.userData = { U };
  return m;
}
const batterMat = () => { const m = new THREE.MeshStandardMaterial({ color: 0xf4e2b0, roughness: 0.85, bumpMap: MD.crumbTex(), bumpScale: 2, map: MD.crumbTex() }); return m; };

// ---------- 廚具與檯面上的位置 ----------
const A = createAppliances({ MD, MESH, canvasTex, D });
const ST = {}, HITS = []; // ST 站台：board 砧板、plate 盤子、pan 煎、pot 煮、fry 炸、oven 烤、steam 電鍋
function station(key, name, x, z, r, y, verb) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const s = { key, name, verb, g, x, z, r, y, batches: [], sc: 1, ox: 0, oz: 0 }; ST[key] = s; return s; }
const collect = g => g.traverse(o => { if (o.userData && o.userData.tag && !HITS.includes(o)) HITS.push(o); });
{ // 砧板（刀放在旁邊）
  const s = station('board', '砧板', -1.3, 0.75, 0.62, 0.1, '切'); { const cb = MD.cuttingBoard(1.12, 0.72); cb.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.56); } }); add(s.g, cb); }
  const k = knifeModel(); k.position.set(0.7, 0.11, 0.05); k.rotation.y = 1.2; s.g.add(k); s.knife = k; s.knifeHome = k.position.clone(); s.knifeRot = k.rotation.y;
}
{ const s = station('plate', '盤子', 0.7, 0.75, 0.56, 0.03, '擺'); const p = MD.plate(0.66, { rim: 0x244970, body: 0xfdf6e6 });
  for (const r of [.57,.59]) add(s.g,MESH(new THREE.TorusGeometry(r,.004,5,90),std({color:0x245482})),0,.036).rotation.x=Math.PI/2; s.g.add(p); s.plateMesh = p; }
function cookware(key, name, verb, x, build, r, y, sc, gy) { const s = station(key, name, x, -0.62, r * sc, y * sc + (gy || 0), verb); const inner = new THREE.Group(); inner.scale.setScalar(sc); s.g.add(inner); s.g.position.y = gy || 0; build(inner, s); s.sc = sc; s.inner = inner; return s; }
cookware('pan', '平底鍋', '煎', -1.74, (g, s) => { // 鑄鐵平底鍋：厚底、外翻鍋緣、木柄（柄朝左後，不擋盤子）
  add(g, MESH(lathe([[0, 0.012], [0.36, 0.012], [0.4, 0.03], [0.43, 0.1], [0.445, 0.11], [0.43, 0.115], [0.41, 0.1], [0.385, 0.045], [0.35, 0.03], [0, 0.03]], 48), M.iron()));
  const oil = MESH(new THREE.CircleGeometry(0.35, 40), std({ color: 0x2a1a10, roughness: 0.15, metalness: 0.3 }), false); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.032; g.add(oil);
  const h = new THREE.Group(); h.position.set(-0.43, 0.09, -0.06); h.rotation.y = 0.25; g.add(h); add(h, MESH(rbox(0.14, 0.04, 0.05, 0.015), M.iron()), -0.06, 0, 0); add(h, MESH(new THREE.CylinderGeometry(0.03, 0.034, 0.36, 12), M.wood('#5a3418', '#2a1408')), -0.3, 0, 0).rotation.z = Math.PI / 2;
}, 0.34, 0.035, 0.92, 0.1);
cookware('pot', '鍋子', '煮', -0.88, (g, s) => { // 雪平鍋＋滾水
  add(g, MESH(lathe([[0, 0], [0.33, 0], [0.36, 0.02], [0.37, 0.27], [0.385, 0.285], [0.36, 0.285], [0.35, 0.04], [0, 0.04]], 48), mat('yuki2', () => std({ color: 0xd8d0c4, metalness: 0.85, roughness: 0.3, bumpMap: MD.powderTex('#888'), bumpScale: 0.5 }))));
  add(g, MESH(new THREE.CylinderGeometry(0.032, 0.032, 0.44, 10), M.wood('#a8764a', '#5a3818')), 0.58, 0.24, 0).rotation.z = Math.PI / 2 + 0.25;
  const w = MESH(new THREE.CircleGeometry(0.345, 40), std({ color: 0xbcd4d8, roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 1.6 }), false); w.rotation.x = -Math.PI / 2; w.position.y = 0.2; g.add(w); s.water = w;
}, 0.3, 0.07, 0.88, 0.1);
const HOB = {}; { const g = new THREE.Group(); g.position.set(0, 0, -0.62); scene.add(g); A.hobP(g, HOB, [-1.74, -0.88]); collect(g); HOB.g = g; }
const FRY = {}; cookware('fry', '炸鍋', '炸', 0.05, (g, s) => { A.fryerP(g, FRY); collect(g); }, 0.3, 0.1, 0.9);
FRY.by = 0.36; FRY.byT = 0.36; // 炸籃底的高度：0.36＝掛在鉤子上，0.09＝泡在油裡
const RC = { lidOpen: false, inner: 0, outer: 0, on: false, t: 0, dur: 1, lidK: 0 };
cookware('steam', '電鍋', '蒸', 1.05, (g, s) => { A.riceP(g, RC); collect(g); }, 0.22, 0.15, 1.0);
const OV = { open: false, doorK: 0, temp: 0, v: 0 };
cookware('oven', '烤箱', '烤', 2.3, (g, s) => { D.ovenP(g); details.tray(g);
  OV.pointer=g.children.find(c=>c.position.z===.4 && c.position.x===.53 && c.position.y===.68);
  OV.door = g.userData.door; const hs = (x, y, z, tag, r) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); h.visible = false; h.position.set(x, y, z); h.userData.tag = tag; g.add(h); }; hs(-0.08, 0.45, 0.42, 'odoor', 0.32); hs(0.53, 0.68, 0.42, 'oknob', 0.1); collect(g); }, 0.4, 0.3, 0.9);
ST.oven.ox = -0.08 * 0.9; ST.oven.oz = 0.03 * 0.9;
const FR = { g: new THREE.Group(), open: false, k: 0 }; FR.g.position.set(-4.26, -0.9, -0.14); FR.g.scale.setScalar(1.15); scene.add(FR.g); A.fridgeP(FR.g); collect(FR.g); FR.door = FR.g.userData.door;
contact(FR.g,1.68,1.26,.008);contact(ST.plate.g,1.51,1.51);
contact(ST.steam.g,.88,.81);contact(ST.fry.g,1.06,.88);contact(ST.oven.g,1.82,1.16);
contact(ST.board.g,1.64,1.04);contact(ST.pan.g,1.46,1.18,-.096);contact(ST.pot.g,1.46,1.18,-.096);
// 水壺（內鍋加水）、量杯（外鍋加水）：自己拿起來倒
const jug = new THREE.Group(), cup = new THREE.Group();
{ add(jug, MESH(lathe([[0, 0], [0.065, 0], [0.072, 0.012], [0.082, 0.16], [0.07, 0.2], [0.07, 0.215], [0.058, 0.215], [0.058, 0.2]], 24), phys({ color: 0xcfe8ee, roughness: 0.06, transparent: true, opacity: 0.55, clearcoat: 1 })));
  const hd = MESH(new THREE.TorusGeometry(0.05, 0.008, 6, 14, Math.PI * 1.1), M.steel()); hd.rotation.set(0, 0, -Math.PI / 2 - 0.5); add(jug, hd, 0.085, 0.12); const wt = MESH(new THREE.CylinderGeometry(0.066, 0.062, 0.1, 18), std({ color: 0xb8d8e0, roughness: 0.05, transparent: true, opacity: 0.6 }), false); wt.position.y = 0.07; jug.add(wt);
  add(cup, MESH(lathe([[0, 0], [0.05, 0], [0.056, 0.008], [0.06, 0.1], [0.064, 0.105], [0.058, 0.105], [0.052, 0.1]], 22), M.steel()));
  add(cup, MESH(rbox(0.1, 0.014, 0.02, 0.005), M.steel()), 0.1, 0.085, 0); const ow = MESH(new THREE.CylinderGeometry(0.052, 0.05, 0.09, 18), std({ color: 0xb8d8e0, roughness: 0.05, transparent: true, opacity: 0.6 }), false); ow.position.y = 0.05; cup.add(ow);
  jug.position.set(1.71, 0, -.53); cup.position.set(.40, 0, -.53); jug.scale.setScalar(1.35); cup.scale.setScalar(1.55); scene.add(jug, cup);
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
  b.g.userData.batch = b; b.g.scale.setScalar(SC); b.g.rotation.y = (R() - 0.5) * 0.25; scene.add(b.g); batches.push(b); addPiece(b, baseGeo(I)); b.rad=bRadius(b); return b;
}
function addPiece(b, geo) { const m = MESH(geo, b.mat); m.userData.batch = b; b.g.add(m); b.meshes.push(m); }
const pcsOf = b => b.meshes.length;
// 切幾刀看「塊數」：1塊＝整個，2＝對半，4～7＝塊，8～15＝片，16～31＝絲，32 以上＝末（給評分用）
const lvOf = b => { const p = b.loose?1:pcsOf(b); return p <= 1 ? 0 : Math.min(5, 1 + Math.floor(Math.log2(p) / 1.2)); };
function bRadius(b) { let r = 0.05; for (const m of b.meshes) { const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox; r = Math.max(r, Math.hypot(Math.max(Math.abs(bb.min.x), Math.abs(bb.max.x)), Math.max(Math.abs(bb.min.z), Math.abs(bb.max.z)))); } return r * SC; }
// 被刀劃過的線段（本地座標 xz）和某一塊的外框有沒有相交（刀只切到它劃過的地方）
function segHitsBox(p0, p1, bb) {
  let t0 = 0, t1 = 1; const dx = p1.x - p0.x, dz = p1.z - p0.z;
  for (const [p, q, lo, hi] of [[-dx, p0.x - bb.min.x, 0, 0], [dx, bb.max.x - p0.x, 0, 0], [-dz, p0.z - bb.min.z, 0, 0], [dz, bb.max.z - p0.z, 0, 0]]) { if (Math.abs(p) < 1e-9) { if (q < 0) return false; } else { const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } }
  return t0 <= t1;
}
const MINT = 0.0045, GAP = 0.013, MAXP = 64;
// 真的切：劃線的兩個世界座標 → 這一批的本地平面 → 每一塊被劃過的剪成兩塊（切面補上食材的內部顏色）
// 刀切、翻動和分裝共用同一份網格。移動前複製共用的原料幾何。
let mode='',action=null;
const center=g=>{if(!g.boundingBox)g.computeBoundingBox();return g.boundingBox.getCenter(new THREE.Vector3())};
function adjust(b,m,x,z,angle=0){
  if(m.geometry===GC[b.I.id])m.geometry=m.geometry.clone();
  // 一次算完（翻炒時每一格要動好幾團飯，分三次搬太慢）
  const g=m.geometry,c=center(g),p=g.attributes.position,n=g.attributes.normal,P=p.array,N=n.array,ca=Math.cos(angle),sa=Math.sin(angle);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
  for(let i=0;i<P.length;i+=3){
    const u=P[i]-c.x,v=P[i+2]-c.z,a=u*ca+v*sa+x,b2=v*ca-u*sa+z,nx=N[i],nz=N[i+2];
    P[i]=a;P[i+2]=b2;N[i]=nx*ca+nz*sa;N[i+2]=nz*ca-nx*sa;
    if(a<x0)x0=a;if(a>x1)x1=a;if(b2<z0)z0=b2;if(b2>z1)z1=b2;
  }
  p.needsUpdate=n.needsUpdate=true;
  const bb=g.boundingBox;bb.min.x=x0;bb.max.x=x1;bb.min.z=z0;bb.max.z=z1;
  if(m.userData.edge)m.userData.edge.applyAxisAngle(new THREE.Vector3(0,1,0),angle);
  if(!g.boundingSphere)g.computeBoundingSphere();bb.getBoundingSphere(g.boundingSphere);b.rad=bRadius(b);
}
function stageScale(b,s){
  if(b.loose){const k=s===ST.pan?PANK:s===ST.plate?1:s===ST.board?1.2:Math.min(1,s.r*.9/(bRadius(b)/SC));b.size=k;b.g.scale.set(k,k*squash(b),k);return}
  const r=bRadius(b)/SC;
  const tall=Math.max(.001,...b.meshes.map(m=>(center(m.geometry),m.geometry.boundingBox.max.y))); // 番茄這種圓又高的，砧板上不能頂到上面的提示
  const k=steak&&s===ST.plate&&b.I.arch==='steak'?2.48:s===ST.board?Math.min(clamp(.39/r,1.3,4.2),Math.max(1.3,.38/tall)):s===ST.plate?Math.min(2.1,.43/r):Math.min(SC,s.r*.91/r);
  b.size=k;b.g.scale.setScalar(k);
}
function storeFood(s){
  if(!s.batches.length)return ui.toast('這裡還沒有食材');
  const out=s===ST.pan?leavePan():[...s.batches];
  for(const b of out)toHand(b);
  mode='';ui.ctx();SND.plop();ui.hint(savedHint(out));
}
function single(b,m){
  if(b.meshes.length===1)return b;
  const next=makeBatch(b.I);
  next.part=b.part=true;
  next.g.remove(next.meshes.pop());b.meshes.splice(b.meshes.indexOf(m),1);b.g.remove(m);
  addPiece(next,m.geometry);adjust(next,next.meshes[0],0,0);
  next.meshes[0].userData.edge=m.userData.edge;
  next.stirred=b.stirred;next.texture=b.texture;next.bat=b.bat;next.cracked=b.cracked;
  next.d=b.d;next.cd=b.cd;next.hist=b.hist.slice();next.m=b.m;tint(next);
  b.rad=bRadius(b);return next;
}
// 一塊一塊收：同一種、同樣熟度的併成一份，備料盤才不會塞滿小卡
function stash(b,m){
  const n=single(b,m);toHand(n);
  if(!n.part||n.loose||n.meshes.length!==1)return;
  const o=inHand().find(q=>q!==n&&q.part&&!q.loose&&q.I===n.I&&Math.abs(q.d-n.d)<.12&&Math.abs((q.cd||0)-(n.cd||0))<.12&&!Object.keys(q.sauce||{}).length&&!Object.keys(n.sauce||{}).length);
  if(!o)return;
  const g=n.meshes[0].geometry,edge=n.meshes[0].userData.edge,i=o.meshes.length,c=center(g);
  n.g.remove(n.meshes[0]);n.meshes=[];removeBatch(n);
  const p=addPiece(o,g);(p||o.meshes.at(-1)).userData.edge=edge;
  g.translate((i%5-2)*.05-c.x,0,(Math.floor(i/5)%4-1.5)*.05-c.z);g.computeBoundingBox();g.computeBoundingSphere();
  o.d=Math.max(o.d,n.d);tint(o);o.rad=bRadius(o);ui.tray();
}
// ---------- 炒在一起（mix.js）：一起翻炒過的，盛起來就是一份 ----------
const own=(b,m)=>{if(m.geometry===GC[b.I.id])m.geometry=m.geometry.clone();return m.geometry};
// 蛋液是扁的，熟了才鼓起來；煮爛的會塌
function squash(b){
  if(b.mix)return 1-Math.min(.35,Math.max(...b.mix.list.map(o=>o.mush||0)));
  return (1-Math.min(.35,b.mush||0))*(b.loose&&looseKind(b)==='egg'?lerp(.3,1,clamp(b.d/.45,0,1)):1);
}
function loosen(b){
  if(b.loose||b.solid)return;
  const list=crumble(b,!!renderer.software);
  if(!list){b.solid=true;return}
  for(const m of b.meshes){b.g.remove(m);if(m.geometry!==GC[b.I.id])m.geometry.dispose()}
  b.meshes=[];b.loose=true;b.g.rotation.y=0;
  for(const g of list)addPiece(b,g);
  b.rad=bRadius(b);
}
// 某一塊離容器中心多遠；放到那個位置
const _at=new THREE.Vector3();
function atOf(s,b,m){_at.copy(center(m.geometry)).multiplyScalar(b.size).applyQuaternion(b.g.quaternion).add(b.g.position);return {x:_at.x-s.x-s.ox,z:_at.z-s.z-s.oz}}
function setAt(s,b,m,x,z,turn=0){
  _at.set(x+s.x+s.ox-b.g.position.x,0,z+s.z+s.oz-b.g.position.z).applyQuaternion(b.g.quaternion.clone().invert()).divideScalar(b.size);
  adjust(b,m,_at.x,_at.z,turn);
}
const BED=['rice','noodle'],isBed=b=>b.loose&&BED.includes(looseKind(b));
// 整條、整片沒切的不會混進去（牛排、沒切的紅蘿蔔、帶殼的蛋）
function slabby(b){
  if(b.loose||b.meshes.length>1||b.part)return false;
  if(cutKind(b.I)==='egg'&&!b.cracked)return true;
  const v=(center(b.meshes[0].geometry),b.meshes[0].geometry.boundingBox.getSize(new THREE.Vector3()));
  return Math.max(v.x,v.z)*SC>.26;
}
// 平底鍋裡的東西要離開鍋子：該成一份的先堆成一份。回傳要搬的（一份只回傳一個代表）
function leavePan(){
  finishPhysics();
  const all=[...ST.pan.batches],can=all.filter(b=>!slabby(b)),base=can.some(b=>b.loose&&b.stirred||b.mix);
  let list=base?can:steak?[]:can.filter(b=>b.stirred&&(b.meshes.length>1||b.part));
  if(!base&&list.length<2)list=[];
  if(list.length&&!(list[0].mix&&list[0].mix.list.length===list.length&&list.every(b=>b.mix===list[0].mix))){
    for(const G of new Set(list.map(b=>b.mix).filter(Boolean)))flatten(G);
    pileUp(list,ST.pan);
  }
  const seen=new Set();
  return all.filter(b=>!b.mix||!seen.has(b.mix)&&seen.add(b.mix));
}
function pileUp(list,s){
  for(const b of list){
    if(b.lifted){b.lifted=false}
    const pos=b.meshes.map(m=>s?atOf(s,b,m):{x:center(m.geometry).x*PANK,z:center(m.geometry).z*PANK});
    b.heapAt=new Map(b.meshes.map((m,i)=>[m,pos[i]]));
    if(b.g.rotation.y){const q=b.g.rotation.y;for(const m of b.meshes){own(b,m).rotateY(q);center(m.geometry);m.geometry.computeBoundingBox()}b.g.rotation.y=0}
    soak(b);
  }
  const G=heap(list,(b,m)=>b.heapAt.get(m),own);
  for(const b of list)delete b.heapAt;
  G.name=mixName(list,nameOf);return G;
}
// 回鍋再炒：小丘攤平
function flatten(G){
  const s=ST.pan;for(const b of G.list){b.g.rotation.set(0,0,0);b.g.position.set(s.x,s.y,s.z);b.cx=b.cz=0;soak(b)}
  spread(G,own,(b,m,x,z)=>setAt(s,b,m,x,z));
  for(const b of G.list){b.rad=bRadius(b);b.g.updateMatrixWorld(true)}
}
// 淋過醬的再炒，醬會吃進去：小點不見，顏色變深
function soak(b){
  const im=['_drop','_dust','_flake','_gold'].map(k=>b[k]).filter(o=>o&&o.count);if(!im.length)return;
  const c=new THREE.Color(0,0,0),t=new THREE.Color();let n=0;
  for(const o of im){for(let i=0;i<o.count;i+=4){if(o.instanceColor){o.getColorAt(i,t);c.add(t);n++}}o.count=0}
  if(!n)return;c.multiplyScalar(1/n);c.multiplyScalar(1/Math.max(.05,c.r,c.g,c.b));
  b.mat.color.lerp(c,.3);
}
// 整份放到某個容器
const mixFit=(G,s)=>s===ST.plate?1:s===ST.pan?Math.min(PANK,.31/G.rad):Math.min(1,s.r*(s.key==='pot'?.9:.74)/G.rad);
function putMix(G,s,x=0,z=0){
  const k=mixFit(G,s),lim=s===ST.plate?Math.max(.05,s.r+.03-G.rad):0,d=Math.hypot(x||0,z||0),f=d>lim?lim/Math.max(.001,d):1;x=(x||0)*f;z=(z||0)*f;
  for(const b of G.list){
    if(b.st)b.st.batches=b.st.batches.filter(o=>o!==b);
    b.st=s;s.batches.push(b);b.lifted=false;b.g.visible=true;b.cx=x;b.cz=z;b.size=b.base*k;b.rad=G.rad*k;
    b.g.rotation.x=b.g.rotation.z=0;b.g.position.set(s.x+s.ox+x,s.y,s.z+s.oz+z);b.g.scale.set(b.size,b.size*squash(b),b.size);b.g.updateMatrixWorld(true);
    if(s!==ST.plate){const h=s.key==='oven'?'grill':s.key;if(b.m!==h){b.m=h;b.hist.push(h)}}
  }
  if(s!==ST.plate)return;
  // 本來就在那裡的小東西（蔥花、小番茄）改放到上面，不要埋進去
  const up=[];
  for(const o of s.batches)if(!o.mix)for(const m of o.meshes){
    const w=atOf(s,o,m),v=center(m.geometry)&&m.geometry.boundingBox.getSize(new THREE.Vector3()).multiplyScalar(o.size),u=w.x-x,q=w.z-z,h=height(G,u,q);
    if(Math.max(v.x,v.z)>.24||Math.hypot(u,q)>G.rad*.95)continue;
    const low=o.g.localToWorld(new THREE.Vector3(0,m.geometry.boundingBox.min.y,0)).y-s.y;if(low>h)continue;
    own(o,m).translate(0,(h+.02-low)/o.size,0);m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere();up.push(m);
  }
  if(up.length)fall(s,up,{lift:.02,spin:0});
}
const whyNot=s=>s===ST.board?'炒好的不用再切':s.key==='oven'&&!OV.open?'烤箱門還關著，先點門打開':s.key==='steam'&&!RC.lidOpen?'鍋蓋還蓋著，先點鍋蓋掀開':s.key==='steam'&&RC.on?'電鍋正在煮':'';
const savedHint=out=>{const m=out.find(b=>b.mix);return m?m.mix.name+'盛起來了，到餐桌拖上盤':out.length>1&&out.some(b=>BED.includes(looseKind(b)))?'還沒翻炒，先分開收著':'已放進下方備料盤，切換到爐台或餐桌再拖出'};
// 一份一份算：備料盤上一起炒的只佔一格
function handUnits(){const seen=new Set();return inHand().filter(b=>!b.mix||!seen.has(b.mix)&&seen.add(b.mix))}
const slick=add(ST.pan.inner,MESH(new THREE.CircleGeometry(.32,48),std({color:0xffb730,transparent:true,opacity:.36,roughness:.08}),false),0,.034,0);
slick.rotation.x=-Math.PI/2;slick.visible=false;
let oilLevel=0;
// 拿東西的規矩（2026-12-24 Harry）：直接拖＝拿一塊，按住約 0.4 秒再拖＝整份一起拿；砧板要先拿起刀才會切；
// 平底鍋裡直接拖＝鍋鏟翻炒，一整片的往上滑＝翻面，都不會不小心把菜拿出來。
const HOLD=400,SLOP=7;
function begin(a){
  const e=a.e;action=a;a.t0=e.timeStamp;a.sx=e.clientX;a.sy=e.clientY;
  // 手機卡的時候，手指已經在動、事件卻還沒送到：時間到了再等兩格畫面，確定真的沒動才算長按
  if(a.list)a.timer=setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{if(action===a&&!a.moved)startWhole(a)},30))),HOLD);
  return true;
}
function endTimer(){if(action)clearTimeout(action.timer)}
function startWhole(a){
  const list=a.list();if(!list.length)return;
  finishPhysics();action=null;pdown=null;turner.visible=false;wake();
  const hy=a.s.y+.15,p=hitPlane(hy);if(!p)return;
  startDragBatch(list[0],p);
  drag.whole=true;drag.act=a;drag.hy=hy;drag.list=list;drag.home=list.map(b=>b.g.position.clone());drag.at=hitPlane(a.s.y+.025)||a.p;
  for(const b of list){b.lifted=true;b.g.position.y=hy}
  fall(a.s,[],{skip:new Set(list.flatMap(b=>b.meshes))});
  try{navigator.vibrate?.(14)}catch(e){}
  ui.hint('整份拿起來了，拖到要放的地方');
}
// 畫面卡住時「手指已經動了」的消息會晚到，被當成長按：看手指實際動的時間，不到長按就放回去、照直接拖處理
function undoWhole(e){
  const d=drag,a=d.act,q=e.getCoalescedEvents?.()[0]||e;
  if(Math.hypot(q.clientX-a.sx,q.clientY-a.sy)<SLOP&&Math.hypot(e.clientX-a.sx,e.clientY-a.sy)<SLOP)return false;
  d.act=null;
  if(q.timeStamp-a.t0>=HOLD)return false;
  finishPhysics();drag=null;
  d.list.forEach((b,i)=>{b.lifted=false;b.g.rotation.x=0;b.g.position.copy(d.home[i]);b.g.updateMatrixWorld(true)});
  if(a.hold)Object.assign(a,{hold:grab(a.b,a.m),from:a.p,up:0});
  action=a;ui.hint(VIEWS[viewName]?.h||'');prepMove(e);return true;
}
// 整份在同一個台面上換位置：保持原本擺好的樣子，只是平移
function shiftWhole(d,to){
  const s=d.from,meshes=d.list.flatMap(b=>b.meshes),box=new THREE.Box3(),v=new THREE.Box3();
  d.list.forEach((b,i)=>{b.lifted=false;b.g.rotation.x=b.g.rotation.z=0;b.g.position.copy(d.home[i]);b.g.updateMatrixWorld(true);
    for(const m of b.meshes){center(m.geometry);box.union(v.copy(m.geometry.boundingBox).applyMatrix4(b.g.matrixWorld))}});
  const c=box.getCenter(new THREE.Vector3());let x=c.x-s.x,z=c.z-s.z;
  if(to){x+=to.x-d.at.x;z+=to.z-d.at.z}
  if(s===ST.board){const w=(box.max.x-box.min.x)/2,h=(box.max.z-box.min.z)/2;x=clamp(x,-Math.max(0,.55-w),Math.max(0,.55-w));z=clamp(z,-Math.max(0,.34-h),Math.max(0,.34-h))}
  else{const k=Math.min(1,s.r*.7/Math.max(.001,Math.hypot(x,z)));x*=k;z*=k}
  const up=s===ST.board?0:topAt(s,x,z,Math.min(box.max.x-box.min.x,box.max.z-box.min.z)*.4,meshes),t=new THREE.Vector3();
  for(const b of d.list){
    t.set(x+s.x-c.x,up,z+s.z-c.z).applyQuaternion(b.g.quaternion.clone().invert()).divideScalar(b.size);
    for(const m of b.meshes){if(m.geometry===GC[b.I.id])m.geometry=m.geometry.clone();m.geometry.translate(t.x,t.y,t.z);m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere()}
    moveDots(b,t);b.rad=bRadius(b);
  }
  fall(s,meshes,{lift:.05,spin:0});SND.plop();
}
function moveDots(b,t){const m=new THREE.Matrix4();for(const k of ['_drop','_dust','_flake','_gold']){const im=b[k];if(!im?.count)continue;for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.elements[12]+=t.x;m.elements[13]+=t.y;m.elements[14]+=t.z;im.setMatrixAt(i,m)}im.instanceMatrix.needsUpdate=true}}
// ---------- 菜刀：直接點刀子拿起來，再點一下放回去（2026-12-26 Harry：不要按鈕） ----------
let nudge=0; // 沒拿刀就想切：刀子晃一下，告訴你在哪
function takeKnife(on=mode!=='knife'){
  mode=on?'knife':'';knifeAnim=null;SND.tap();wake();
  ui.hint(on?'手指劃過食材就切，再點刀子放回去':VIEWS.cut.h);
}
const knifeBox=new THREE.Box3();{const k=ST.board.knife,p=k.position.clone(),r=k.rotation.y;k.position.set(0,0,0);k.rotation.y=0;k.updateMatrixWorld(true);const up=k.parent;up.remove(k);k.updateMatrixWorld(true);knifeBox.setFromObject(k);up.add(k);k.position.copy(p);k.rotation.y=r;k.updateMatrixWorld(true)}
function onKnife(e){ // 刀柄到刀尖，旁邊 30px 都算點到；手指正下方是食材就算食材的
  const k=ST.board.knife,cz=(knifeBox.min.z+knifeBox.max.z)/2,a=k.localToWorld(new THREE.Vector3(knifeBox.min.x,0,cz)),b=k.localToWorld(new THREE.Vector3(knifeBox.max.x,0,cz));
  const [ax,ay]=proj(a.x,a.y,a.z),[bx,by]=proj(b.x,b.y,b.z),dx=bx-ax,dy=by-ay,t=clamp(((e.clientX-ax)*dx+(e.clientY-ay)*dy)/(dx*dx+dy*dy),0,1),d=Math.hypot(e.clientX-ax-dx*t,e.clientY-ay-dy*t);
  if(d>30)return false;
  return !ray.intersectObjects(ST.board.batches.flatMap(o=>o.meshes),false).length||!!ray.intersectObject(k,true).length;
}
// 按著刀子拖：沒拿刀＝把刀拿起來跟著手指；已經拿著＝直接開始切
function knifeDrag(e){
  const a=action,p=hitPlane(ST.board.y+.02);if(!p)return;
  if(mode==='knife'&&!a.moved){action=null;pdown={x:a.sx,y:a.sy};swipe={pts:[a.p],hit:null,line:null};return onMove(e)}
  a.moved=true;const k=ST.board.knife;k.position.copy(ST.board.g.worldToLocal(p.clone()));k.position.y+=.16;k.position.z-=.06;a.held=true;
}
function knifeRest(dt){
  const k=ST.board.knife,on=mode==='knife',f=1-Math.exp(-dt*14);
  if(!swipe&&!knifeAnim&&!action?.held){
    _p.copy(ST.board.knifeHome);if(on){_p.y+=.17;_p.x-=.03}
    k.position.lerp(_p,f);const w=T<nudge?Math.sin(T*38)*.16*(nudge-T):0;
    k.rotation.set(lerp(k.rotation.x,on?-.35:0,f),lerp(k.rotation.y,ST.board.knifeRot,f)+w,lerp(k.rotation.z,on?.12:0,f));
  }
}
function beginPrep(hb,e){
  const s=viewName==='cut'?ST.board:viewName==='table'?ST.plate:ST.pan;
  const p=hitPlane(s.y+.025);if(!p)return false;
  if(viewName==='cut'&&onKnife(e))return begin({e,s,p,kind:'knife'});
  if(viewName==='cut'&&hb?.b.cracked&&!hb.b.loose&&!hb.b.solid&&looseKind(hb.b)==='egg'&&mode!=='knife')return begin({e,s,b:hb.b,p,kind:'beat',list:()=>[hb.b]});
  if(viewName==='table'||viewName==='cut'&&mode!=='knife'){
    const m=touchMesh(s.batches.flatMap(b=>b.meshes))||(viewName==='cut'&&hb?nearest(hb.b,p):null);
    if(!m){
      if(viewName==='cut'&&s.batches.length)begin({e,s,p,kind:'miss'});
      return true;
    }
    const b=m.userData.batch;
    if(b.mix)return begin({e,s,b,m,p,kind:'mix',list:()=>[...b.mix.list]});
    begin({e,s,b,m,p,kind:'move',list:()=>[b]});
    if(s===ST.plate&&physicsReady())Object.assign(action,{hold:grab(b,m),from:p,up:0});
    return true;
  }
  if(viewName==='stove'&&Math.hypot(p.x-s.x,p.z-s.z)<.46){
    if(mode==='oil')return begin({e,s,p,kind:'oil'});
    if(!s.batches.length)return false;
    const slab=hb&&hb.b.st===s&&hb.b.meshes.length===1&&!hb.b.loose&&!['rice','egg'].includes(hb.b.I.id)?hb.b:null;
    return begin({e,s,p,slab,kind:'stir',list:()=>[...s.batches]});
  }
  return false;
}
// 手指沒對準也算：先看正下方，沒有就往外找 8、15、22px（盤子上的蘆筍在手機上只有約 10px 粗）
const _off=new THREE.Vector2();
function touchMesh(meshes){
  const at=(dx,dy)=>{_off.set(ptr.x+dx/W*2,ptr.y-dy/H*2);ray.setFromCamera(_off,camera);return ray.intersectObjects(meshes,false)[0]?.object};
  let m=at(0,0);
  // 小東西疊在大東西上（蘆筍在牛排上）：附近 12px 內有細很多的，算點到小的
  const wide=o=>axisOf(o.geometry).w*o.userData.batch.size,ring=(d,f)=>{for(let i=0;i<8;i++){const o=at(d*Math.cos(i*Math.PI/4),d*Math.sin(i*Math.PI/4));if(o&&f(o))return o}};
  const solo=o=>!o.userData.batch.mix;
  if(m&&m.userData.batch.mix)m=ring(6,solo)||m;
  else if(m)m=ring(6,o=>solo(o)&&wide(o)<wide(m)*.4)||ring(12,o=>solo(o)&&wide(o)<wide(m)*.4)||m;
  else m=ring(8,()=>1)||ring(15,()=>1)||ring(22,()=>1);
  ray.setFromCamera(ptr,camera);return m||null;
}
// 轉過一根蘆筍，下一根從備料盤拿出來就是同一個方向，不用每根都點
const turned={};
function turnLike(b){
  const m=b.meshes[0];if(viewName!=='table'||b.meshes.length!==1||b.loose||b.part)return;
  const d=(turned[b.I.id]||0)-(m.userData.yaw||0);if(Math.abs(d)<.01)return;
  const c=center(m.geometry);adjust(b,m,c.x,c.z,d);m.userData.yaw=turned[b.I.id];
}
function nearest(b,p){let best=null,bd=9;const v=new THREE.Vector3();for(const m of b.meshes){v.copy(center(m.geometry));b.g.localToWorld(v);const d=Math.hypot(v.x-p.x,v.z-p.z);if(d<bd){bd=d;best=m}}return best}
function prepMove(e){
  const {s,b,m,p,kind}=action,q=hitPlane(s.y+.025);if(!q)return;
  if(!action.moved){ // 手指抖一下不算拖，這段時間還在等長按
    if(Math.hypot(e.clientX-action.sx,e.clientY-action.sy)<SLOP)return;
    clearTimeout(action.timer);
    const dx=e.clientX-action.sx,dy=e.clientY-action.sy;
    if(kind==='stir'&&action.slab&&-dy>Math.abs(dx)*1.1){ // 一整片往上滑：交給翻面
      const a=action;action=null;startDragBatch(a.slab,hitPlane(.35)||p);
      Object.assign(drag,{flip:true,home:[a.slab.g.position.clone()]});pdown={x:a.sx,y:a.sy};return onMove(e);
    }
    if(kind==='mix'){const a=action;startWhole(a);if(drag)drag.act=null;return onMove(e)}
    if(kind==='knife')return knifeDrag(e);
    if(kind!=='move'||!action.hold)action.moved=true;
    if(kind==='move'&&!action.hold)SND.tap();
  }
  ui.tray(null,(kind==='move')&&e.clientY>H-78);
  if(kind==='miss')return;
  if(kind==='knife')return knifeDrag(e);
  const dist=p.distanceTo(q);
  if(kind==='move'&&action.hold){
    // 拿在手上：浮在底下的東西上面，放手才落下；原本壓在它上面的先掉下來
    if(!action.moved){action.moved=true;fall(s,[],{skip:m});SND.tap()}
    const ext=m.geometry.boundingBox.getSize(new THREE.Vector3()).multiplyScalar(b.size),c=b.g.localToWorld(center(m.geometry)),r0=Math.hypot(ext.x,ext.z)*.5;
    let x=c.x+q.x-action.from.x-s.x,z=c.z+q.z-action.from.z-s.z;
    const k=Math.min(1,Math.max(.12,s.r-r0*.4)/Math.max(.001,Math.hypot(x,z)));x*=k;z*=k;
    const top=topAt(s,x,z,r0*.8,[m])+.035;
    action.up+=(top-action.up)*.45;
    const want=b.g.worldToLocal(new THREE.Vector3(s.x+x,s.y+action.up+ext.y/2,s.z+z)).sub(center(m.geometry));
    moveGrab(action.hold,want.x,want.y,want.z);
  }else if(kind==='move'){
    const delta=b.g.worldToLocal(q.clone()).sub(b.g.worldToLocal(p.clone())),c=center(m.geometry).add(delta);
    const board=s===ST.board;
    if(!board){
      const extent=m.geometry.boundingBox.getSize(new THREE.Vector3());
      const scale=b.size,limit=Math.max(.02,s.r-.45*scale*Math.hypot(extent.x,extent.z));
      const pos=c.clone().multiplyScalar(scale).applyQuaternion(b.g.quaternion);
      pos.x+=b.cx;pos.z+=b.cz;
      const k=Math.min(1,limit/Math.max(.001,Math.hypot(pos.x,pos.z)));
      pos.set(pos.x*k-b.cx,0,pos.z*k-b.cz).applyQuaternion(b.g.quaternion.clone().invert()).divideScalar(scale);
      adjust(b,m,pos.x,pos.z);
    }else adjust(b,m,clamp(c.x,(-.86-b.cx)/b.size,(.86-b.cx)/b.size),clamp(c.z,(-.4-b.cz)/b.size,(.62-b.cz)/b.size));
    m.position.y=.05/b.size; // 拿在手上
  }else if(kind==='beat'){
    b.beat=(b.beat||0)+dist;b.g.rotation.y+=dist*3;
    if(!b.loose&&b.beat>.85){loosen(b);stageScale(b,s);SND.plop()}
    ui.hint(b.loose?'蛋打散了，拖到最下面收起來':'繞圈打蛋 '+Math.min(100,Math.round(b.beat/.0085))+'%');
  }else if(Math.hypot(q.x-s.x,q.z-s.z)<.37){
    if(kind==='oil'){
      oilLevel=Math.min(1,oilLevel+dist*1.8);slick.visible=true;slick.scale.setScalar(oilLevel);
      ui.hint('油面 '+Math.round(oilLevel*100)+'%');
    }else{
      turner.visible=true;turner.position.copy(q);turner.rotation.set(.24,-.72,.12);
      stir(s,p,q,dist);
    }
  }
  action.p=q;
}
// 翻炒：鏟子經過的地方被推著走，每一塊也慢慢往自己的落點散開，多炒幾下就勻了；只炒一邊就只勻一邊
function stir(s,p,q,dist){
  const qx=q.x-s.x,qz=q.z-s.z,dx=q.x-p.x,dz=q.z-p.z;
  for(const G of new Set(s.batches.map(b=>b.mix).filter(Boolean)))flatten(G);
  // 蛋：有飯麵，或旁邊有切好的料一起炒才會炒散；只煎一顆荷包蛋、配牛排的，推一推不會破
  const bed=s.batches.some(b=>BED.includes(looseKind(b))),mates=!steak&&s.batches.some(b=>b.meshes.length>1);
  for(const b of s.batches){
    const kind=looseKind(b);
    if(!b.loose&&!b.solid&&kind&&(kind!=='egg'||bed||mates)&&Math.hypot(b.cx-qx,b.cz-qz)<.24){
      loosen(b);if(!b.loose)continue;
      stageScale(b,s);const f=isBed(b)?0:Math.min(1,.16/Math.max(.001,Math.hypot(b.cx,b.cz)));b.cx*=f;b.cz*=f;
      b.g.position.set(s.x+b.cx,s.y,s.z+b.cz);b.g.updateMatrixWorld(true);
    }
  }
  for(const b of s.batches){
    const whole=slabby(b);
    for(const m of b.meshes){
      const w=atOf(s,b,m);if(Math.hypot(w.x-qx,w.z-qz)>(b.loose?.13:.12))continue;
      let x=w.x+dx*(.4+R()*.5),z=w.z+dz*(.4+R()*.5);
      if(!whole){
        const u=m.userData;if(!u.to){const n=b.meshes.length,i=b.meshes.indexOf(m),a=((i*11)%n)*2.4+b.id,r=.275*Math.sqrt(((i*11)%n+.5)/n);u.to=[r*Math.cos(a),r*Math.sin(a)]}
        const f=Math.min(.5,dist*3);x+=(u.to[0]-x)*f;z+=(u.to[1]-z)*f;
      }
      const lim=b.loose?.285:.27,L=Math.hypot(x,z);if(L>lim){const k=lim*(whole?1:.7+R()*.3)/L;x*=k;z*=k}
      setAt(s,b,m,x,z,dist*3*(R()<.5?-1:1));b.stirred=true;
    }
    if(b.stirred)soak(b);
  }
}
function endPrep(e){
  endTimer();ui.tray(null,false);
  const {kind,b,m,moved,s,hold}=action;action=null;pdown=null;turner.visible=false;
  if(kind==='move'&&hold){
    if(moved){finishPhysics();bake(m)}
    if(e.clientY>H-76){stash(b,m);ui.hint('收到備料盤了');fall(s,[])}
    else if(!moved){const c=center(m.geometry);adjust(b,m,c.x,c.z,Math.PI/4);center(m.geometry);if(s===ST.plate)turned[b.I.id]=m.userData.yaw=((m.userData.yaw||0)+Math.PI/4)%(Math.PI*2);fall(s,[m],{lift:.03,spin:0})}
    else{b.rad=bRadius(b);fall(s,[m],{lift:0,spin:0});SND.plop()}
  }else if(kind==='move'){
    m.position.y=0;
    if(!moved&&cutKind(b.I)==='egg'&&!b.cracked)tapBatch(b);
    else if(e.clientY>H-76){stash(b,m);SND.plop();ui.hint('收到備料盤了')}
    else if(!moved){const c=center(m.geometry);adjust(b,m,c.x,c.z,Math.PI/4)}
    else if(s===ST.board){const c=center(m.geometry);const v=m.geometry.boundingBox.getSize(new THREE.Vector3()).multiplyScalar(b.size/2),w=Math.max(0,.53-v.x),h=Math.max(0,.32-v.z);adjust(b,m,clamp(c.x,(-w-b.cx)/b.size,(w-b.cx)/b.size),clamp(c.z,(-h-b.cz)/b.size,(h-b.cz)/b.size));SND.plop()}
  }else if(kind==='mix'){for(const o of b.mix.list)o.g.rotation.y+=Math.PI/4;b.mix.turn=1;SND.tap()}
  else if(kind==='knife')takeKnife(moved?true:undefined);
  else if(kind==='beat'&&!b.beat&&!moved)ui.hint('在蛋上繞圈打散');
  else if(kind==='miss'){if(moved){ui.hint('要切先點刀子');nudge=T+.7;wake()}}
  else if(kind==='stir'){if(!moved)return;fall(s,s.batches.flatMap(q=>q.meshes),{lift:.015});SND.hiss()}
  else if(kind==='oil'){SND.pour();if(oilLevel>.05){mode='';ui.ctx();ui.hint('油倒好了')}}
}

function cutBatch(b, w0, w1) {
  b.g.updateMatrixWorld(true); const p0 = b.g.worldToLocal(w0.clone()), p1 = b.g.worldToLocal(w1.clone());
  const dx = p1.x - p0.x, dz = p1.z - p0.z, L = Math.hypot(dx, dz); if (L < 1e-5) return 0;
  const n = new THREE.Vector3(-dz / L, 0, dx / L), d = -(n.x * p0.x + n.z * p0.z);
  const ext = 0.04; const a = new THREE.Vector3(p0.x - dx / L * ext, 0, p0.z - dz / L * ext), c = new THREE.Vector3(p1.x + dx / L * ext, 0, p1.z + dz / L * ext);
  const inner = hex6(wholeOf(b.I).inner); let cuts = 0; const out = [];
  for (const m of b.meshes) {
    const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
    if (b.meshes.length + cuts >= MAXP || !segHitsBox(a, c, g.boundingBox)) { out.push(m); continue; }
    const r = sliceGeometry(g, n, d, inner,b.I.id);
    if (!r.a || !r.b || Math.min(r.extA, r.extB) < MINT) { out.push(m); continue; }
    b.g.remove(m); if(g!==GC[b.I.id])g.dispose(); cuts++;
    r.a.translate(n.x * GAP, 0, n.z * GAP); r.b.translate(-n.x * GAP, 0, -n.z * GAP);
    for (const gg of [r.a, r.b]) { gg.computeBoundingBox();
      const c=center(gg),yaw=(R()-.5)*.34;
      gg.translate(-c.x,0,-c.z);gg.rotateY(yaw);gg.translate(c.x+(R()-.5)*.016,0,c.z+(R()-.5)*.038);
      gg.computeBoundingBox(); gg.computeBoundingSphere(); const mm = MESH(gg, b.mat); mm.userData.batch = b;
      if(!wholeOf(b.I).flat)mm.userData.edge=n.clone().applyAxisAngle(new THREE.Vector3(0,1,0),yaw).multiplyScalar(gg===r.a?-1:1); b.g.add(mm); out.push(mm); }
  }
  b.meshes = out; b.rad=bRadius(b); return cuts;
}
function crack(b) { // 打蛋：用「打開的蛋」的形狀換掉整顆（手動點一下，不自動）
  const W = wholeOf(b.I), P = SH.piece(b.I, W, 1); if (!P) return false; for (const m of b.meshes) b.g.remove(m); b.meshes = []; const g = P.g.clone(); g.computeBoundingBox(); const bb = g.boundingBox; g.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); g.computeBoundingBox(); g.computeBoundingSphere(); addPiece(b, g); b.cracked = true; return true;
}

// ---------- 把一批放到站台上 ----------
const SLOT = [[0, 0], [-0.3, 0.12], [0.3, -0.12], [-0.3, -0.14], [0.3, 0.14], [0, 0.2]];
// 每份食材保留原先的火候和評分，落點、翻面、碰撞則依切塊計算。
// 這個位置底下已經有多高（世界座標、相對盤面）
function topAt(s,x,z,r,skip=[]){
  let top=0;const v=new THREE.Box3();
  for(const o of s.batches)for(const m of o.meshes){
    if(skip.includes(m))continue;
    o.g.updateMatrixWorld(true);center(m.geometry);v.copy(m.geometry.boundingBox).applyMatrix4(o.g.matrixWorld);
    // 照它真的長條方向量，斜放的蘆筍才不會被當成一大塊方形
    const q=axisOf(m.geometry),a=q.a+o.g.rotation.y,cx=s.x+x-(v.min.x+v.max.x)/2,cz=s.z+z-(v.min.z+v.max.z)/2;
    const dx=Math.max(0,Math.abs(cx*Math.cos(a)-cz*Math.sin(a))-q.l*o.size/2),dz=Math.max(0,Math.abs(cx*Math.sin(a)+cz*Math.cos(a))-q.w*o.size/2);
    if(Math.hypot(dx,dz)<r)top=Math.max(top,v.max.y-s.y);
  }
  return top;
}
// 整批放下＝在手指的位置落成一堆，會滾、會疊；不替玩家排位置。
function pile(b,s,x,z){
  const scale=s===ST.plate?2.24:1.38,n=b.meshes.length;
  b.g.rotation.set(0,0,0);b.g.position.set(s.x,s.y,s.z);b.cx=b.cz=0;
  b.size=scale;b.g.scale.setScalar(scale);
  let foot=0,tall=0;
  for(const m of b.meshes){
    const g=m.geometry,c=center(g);g.translate(-c.x,-c.y,-c.z);
    const e=m.userData.edge;
    if(e){ // 切片會自己躺平：切面朝上
      g.rotateY(Math.atan2(e.z,e.x));g.computeBoundingBox();
      const v=g.boundingBox.getSize(new THREE.Vector3());
      if(v.x<Math.max(v.y,v.z)*.94)g.rotateZ(Math.PI/2);
      delete m.userData.edge;
    }
    g.rotateY(R()*6.28);g.computeBoundingBox();
    const v=g.boundingBox.getSize(new THREE.Vector3());foot+=Math.hypot(v.x,v.z)*scale*.36/n;tall=Math.max(tall,v.y*scale);
  }
  const per=Math.max(4,Math.ceil(n/4)),base=topAt(s,x,z,foot*Math.sqrt(per),b.meshes);
  b.meshes.forEach((m,i)=>{
    const j=i%per,layer=Math.floor(i/per),a=j*2.4+layer*1.1,d=foot*1.05*Math.sqrt(j);
    let u=x+d*Math.cos(a),v=z+d*Math.sin(a);const k=Math.min(1,Math.max(.03,s.r-foot)/Math.max(.001,Math.hypot(u,v)));u*=k;v*=k;
    const g=m.geometry;g.translate(u/scale,(base+layer*(tall+.012))/scale-g.boundingBox.min.y,v/scale);
    g.computeBoundingBox();g.computeBoundingSphere();
  });
  b.rad=bRadius(b);
}
function settle(b,s,x,z){
  if(physicsReady())return pile(b,s,x,z);
  const plate=s===ST.plate, scale=plate?2.24:1.38;
  b.g.rotation.y=0;b.g.position.set(s.x,s.y,s.z);b.cx=b.cz=0;
  b.size=scale;b.g.scale.setScalar(scale);
  const occupied=[];
  for(const other of s.batches){
    if(other===b||other.loose)continue;
    for(const m of other.meshes){
      const c=center(m.geometry).multiplyScalar(other.size).applyQuaternion(other.g.quaternion);
      occupied.push([other.cx+c.x,other.cz+c.z,foot(m,other.size)]);
    }
  }
  function foot(m,k){
    const v=m.geometry.boundingBox.getSize(new THREE.Vector3());
    return Math.hypot(v.x,v.z)*k*.39;
  }
  const angle=R()*6.28;
  for(const [i,m] of b.meshes.entries()){
    const g=m.geometry,c=center(g);
    g.translate(-c.x,-c.y,-c.z);
    if(m.userData.edge){
      const e=m.userData.edge;
      g.rotateY(Math.atan2(e.z,e.x));
      const size=g.boundingBox.getSize(new THREE.Vector3());
      const thin=size.x<Math.max(size.y,size.z)*.94;
      g.rotateZ(thin?1.39+R()*.25:.025+R()*.13);
      delete m.userData.edge;
    }
    g.rotateY(R()*6.28);g.computeBoundingBox();
    const radius=foot(m,scale),limit=Math.max(.02,s.r-radius*1.08);
    let best=Infinity,px=0,pz=0;
    for(let j=0;j<75;j++){
      const a=angle+(j+i)*2.4,d=Math.sqrt(j)*s.r*.144;
      let u=x+d*Math.cos(a),v=z+d*Math.sin(a);
      const k=Math.min(1,limit/Math.max(.001,Math.hypot(u,v)));u*=k;v*=k;
      let cost=d*.085;
      for(const [ox,oz,r] of occupied)cost+=Math.max(0,r+radius-Math.hypot(u-ox,v-oz));
      if(cost<best){best=cost;px=u;pz=v}
      if(cost===0)break;
    }
    occupied.push([px,pz,radius]);
    const mid=center(g);
    g.translate(px/scale-mid.x,-g.boundingBox.min.y,pz/scale-mid.z);
    g.computeBoundingSphere();
    m.position.y=.09+R()*.08;m.userData.fall=true;
  }
  b.rad=bRadius(b);
}
function put(b, s, lx, lz) {
  if(b.mix)return putMix(b.mix,s,lx,lz);
  if(b.loose&&s===ST.plate){b.g.position.set(0,0,0);return putMix(pileUp([b]),s,lx,lz)}
  if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); b.st = s; if (!s.batches.includes(b)) s.batches.push(b); b.g.visible = true;
  const i = s.batches.indexOf(b); let cx = 0, cz = 0;
  if (s.key === 'pan' && lx != null) { cx = lx; cz = lz; }
  else if (s.key === 'plate') { cx = lx || 0; cz = lz || 0; if (lx == null && !b.stirred) { const o = s.batches.filter(q => q !== b); if (o.length) { const a = i * 2.4; cx = Math.cos(a) * 0.2; cz = Math.sin(a) * 0.2; } } }
  else if (s.key === 'board') { const sl = SLOT[Math.min(i, SLOT.length - 1)]; cx = s.batches.length === 1 ? 0 : sl[0]; cz = s.batches.length === 1 ? 0 : sl[1]; }
  else if (s.batches.length > 1) { const a = i * 2.2 + 0.5; cx = Math.cos(a) * s.r * 0.35; cz = Math.sin(a) * s.r * 0.35; }
  const d0 = Math.hypot(cx, cz), lim = s.key==='plate'?Math.max(.05,s.r-b.rad*.65):s.r*.86; if (d0 > lim) { cx *= lim / d0; cz *= lim / d0; }
  b.cx = cx; b.cz = cz; b.g.position.set(s.x + s.ox + cx, s.y, s.z + s.oz + cz);
  if (s.verb !== '切' && s.key !== 'plate') { const hk = s.key === 'oven' ? 'grill' : s.key; if (b.m !== hk) { b.m = hk; b.hist.push(hk); } }
  b.rad = bRadius(b);
  if((s===ST.plate||s===ST.pan)&&!b.loose){
    for(const m of b.meshes){
      if(m.geometry===GC[b.I.id])m.geometry=m.geometry.clone();
      const g=m.geometry,c=center(g);
      g.translate(b.meshes.length===1?-c.x:0,-g.boundingBox.min.y,b.meshes.length===1?-c.z:0);
      g.computeBoundingBox();
    }
  }
  if((s===ST.plate||s===ST.pan)&&b.meshes.length>1&&!b.loose){
    settle(b,s,cx,cz);return;
  }
  stageScale(b,s);
  if((s===ST.plate||s===ST.pan)&&b.meshes.length===1&&!b.loose&&physicsReady()){
    const g=b.meshes[0].geometry,v=g.boundingBox.getSize(new THREE.Vector3());
    g.translate(0,topAt(s,b.cx,b.cz,Math.hypot(v.x,v.z)*b.size*.36,b.meshes)/b.size,0);g.computeBoundingBox();
  }
  if(s===ST.pan&&b.loose){ // 飯、麵鋪滿鍋底；蛋、豆子留在放下去的那一邊，翻炒才慢慢混開
    const f=isBed(b)?0:Math.min(1,.16/Math.max(.001,Math.hypot(b.cx,b.cz)));b.cx*=f;b.cz*=f;b.g.position.set(s.x+b.cx,s.y,s.z+b.cz);
  }
}
function removeBatch(b) { if(b.mix){b.mix.list=b.mix.list.filter(o=>o!==b);b.mix=null} for(const m of b.meshes)if(m.geometry!==GC[b.I.id])m.geometry.dispose(); b.mat.dispose(); if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); scene.remove(b.g); batches.splice(batches.indexOf(b), 1); for (const k of ['_drop', '_dust', '_flake', '_gold']) if (b[k]) b[k] = null; }
const inHand = () => batches.filter(b => !b.st);
function toHand(b) { finishPhysics();
  if(b.mix){for(const o of b.mix.list){if(o.st)o.st.batches=o.st.batches.filter(q=>q!==o);o.st=null;o.lifted=false;o.g.visible=false}ui.tray();ui.refresh();return}
  // 收起來的每一塊都放平到底，下次放到別的站台才不會浮著
  if((b.st===ST.plate||b.st===ST.pan)&&!b.loose){
    for(const m of b.meshes){const g=m.geometry,c=center(g);if(g!==GC[b.I.id])g.translate(b.meshes.length===1?-c.x:0,-g.boundingBox.min.y,b.meshes.length===1?-c.z:0)}
    b.rad=bRadius(b);
  }
   if (b.st) b.st.batches = b.st.batches.filter(o => o !== b); b.st = null; b.g.visible = false; ui.tray();ui.refresh(); }

// 煮的速度（幾秒熟）、會不會焦
const COOK = { pan: { t: 7, char: 1.35, brown: 1 }, pot: { t: 9, mush: 1.9, pale: 0.25 }, fry: { t: 6, char: 1.45, brown: 0.8 }, oven: { t: 8, char: 1.3, brown: 1.1 }, steam: { t: 10, mush: 2.2, pale: 0.15 } };
const HKEY = { grill: 'oven' };
function tint(b) {
  const U = b.mat.userData.U, d = b.d;
  if(b.I.arch==='steak'&&b.hist.includes('pan')){
    U.uCook.value=0;U.uChar.value=clamp(b.cd/.8,0,.94);b.mat.roughness=.34;
    for(const m of b.meshes){
      if(m.geometry===GC[b.I.id])m.geometry=m.geometry.clone();
      const g=m.geometry,col=g.attributes.color,p=g.attributes.position;
      if(!g.userData.raw){
        g.userData.raw=col.array.slice();const target=g.userData.target=new Float32Array(col.array.length);
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),z=p.getZ(i),fat=col.getY(i)>.28;
          const ridge=Math.abs(Math.sin(91*x+35*z+.09*Math.sin(z*139)));
          const crust=ridge<.20?.19:ridge<.35?.48:1;
          const tone=(.72+.27*Math.cos(x*402+z*173)*Math.sin(338*z)+.22*Math.cos(x*140-z*82))*crust;
          const c=new THREE.Color(fat?'#f8b65f':'#ae5526').multiplyScalar(tone);
          c.toArray(target,i*3);
        }
      }
      const f=clamp(d*1.18,0,1),{raw,target}=g.userData;
      for(let i=0;i<col.array.length;i++)col.array[i]=raw[i]*(1-f)+target[i]*f;
      col.needsUpdate=true;
    }
    return;
  } U.uCook.value = clamp(d, 0, 1);
  let brown = 0, ch = 0, pale = 0; for (const h of b.hist) { const c = COOK[HKEY[h] || h]; if (!c) continue; if (c.brown) brown = Math.max(brown, clamp((d - 0.45) * 0.55, 0, 0.34) * c.brown); if (c.pale) pale = Math.max(pale, c.pale * clamp(d, 0, 1)); }
  if (b.cd) ch = clamp(b.cd / 0.8, 0, 0.92);
  U.uBrown.value = brown; U.uChar.value = ch; U.uPale.value = pale; b.mat.roughness = b.wet ? 0.22 : 0.5;
}
// ---------- 淋醬、撒粉（點在食材或盤子上，跟著那個東西走） ----------
const dropGeo = new THREE.SphereGeometry(1, 8, 6), dustGeo = new THREE.BoxGeometry(1, 1, 1), flakeGeo = new THREE.PlaneGeometry(1, 0.8);
const sauceMat = new THREE.MeshStandardMaterial({ roughness: 0.12, envMapIntensity: 1.6 }), dustMat = new THREE.MeshStandardMaterial({ roughness: 0.9 }), flakeMat = new THREE.MeshStandardMaterial({ roughness: 0.6, side: THREE.DoubleSide, metalness: 0 }), goldMat = new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 1, color: 0xffd060, side: THREE.DoubleSide });
function dots(owner, kind) { const key = '_' + kind; if (owner[key]) return owner[key]; const cap = kind === 'drop' ? 900 : kind === 'dust' ? 1600 : 220; const g = kind === 'drop' ? dropGeo : kind === 'dust' ? dustGeo : flakeGeo; const m = kind === 'drop' ? sauceMat : kind === 'dust' ? dustMat : kind === 'gold' ? goldMat : flakeMat; const im = new THREE.InstancedMesh(g, m, cap); im.count = 0; im.castShadow = kind === 'drop'; im.receiveShadow = true; im.frustumCulled = false; im.raycast = () => {}; owner.g.add(im); owner[key] = im; return im; }
// Soft contact under food, also visible in software rendering and the saved photo.
const contacts=[],disc=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const shadeMat=new THREE.MeshBasicMaterial({map:shade,transparent:true,opacity:.6,depthWrite:false});
// 從上面看的長邊方向與長寬（轉過的蘆筍，外框是大正方形，影子要照真的長條來畫）
function axisOf(g){
  const p=g.attributes.position,key=[p.getX(0),p.getZ(0),p.getX(p.count>>1),p.getZ(p.count>>1)].join();
  if(g.userData.axis?.key===key)return g.userData.axis;
  const c=center(g),n=Math.max(1,p.count/300|0);let xx=0,zz=0,xz=0;
  for(let i=0;i<p.count;i+=n){const x=p.getX(i)-c.x,z=p.getZ(i)-c.z;xx+=x*x;zz+=z*z;xz+=x*z}
  const a=-.5*Math.atan2(2*xz,xx-zz),ca=Math.cos(a),sa=Math.sin(a);let l=0,w=0;
  for(let i=0;i<p.count;i+=n){const x=p.getX(i)-c.x,z=p.getZ(i)-c.z;l=Math.max(l,Math.abs(x*ca-z*sa));w=Math.max(w,Math.abs(x*sa+z*ca))}
  return g.userData.axis={key,a,l:l*2,w:w*2};
}
const softMat=shadeMat.clone();softMat.opacity=.42;
function shadow(i,m=shadeMat){let g=contacts[i];if(!g){g=new THREE.Mesh(disc,shadeMat);g.raycast=()=>{};contacts.push(g);scene.add(g)}g.material=m;g.visible=true;return g}
function contactLight(){
  let i=0;
  if(viewName==='table')for(const b of ST.plate.batches){
    if(b.lifted)continue;
    b.g.updateMatrixWorld(true);
    if(b.mix){
      if(b!==b.mix.list[0])continue;
      const g=shadow(i++,softMat),r=b.mix.rad*2.2;g.position.set(b.g.position.x+.012,ST.plate.y-.007,b.g.position.z+.03);g.rotation.y=0;g.scale.set(r,1,r);continue;
    }
    for(const m of b.meshes){
      if(i>=32)break;
      const base=m.localToWorld(center(m.geometry).setY(m.geometry.boundingBox.min.y)).y-ST.plate.y;
      if(base>.07)continue; // 疊在上面的不在盤子上留影子
      const group=shadow(i++);
      const c=m.localToWorld(center(m.geometry)),v=axisOf(m.geometry);
      group.position.set(c.x+.012,ST.plate.y-.007,c.z+.018);
      group.rotation.y=b.g.rotation.y+v.a;group.scale.set(v.l*b.size*1.25,1,v.w*b.size*1.25);
    }
  }
  for(;i<contacts.length;i++)contacts[i].visible=false;
}
const plateOwner = { g: ST.plate.g, sauce: {} };
const _c = new THREE.Color();
function addDot(owner, kind, wp, n, col, size, I) {
  const im = dots(owner, kind === 'flake' && I.id === 'gold_leaf' ? 'gold' : kind); if (im.count >= im.instanceMatrix.count) return false;
  const lp = owner.g.worldToLocal(wp.clone()); _q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
  if (owner.I) size /= owner.size;
  if (kind === 'drop') { _s.set(size * (1 + R() * 0.3), size * 0.32, size * (1 + R() * 0.3)); }
  else if (kind === 'dust') { _s.set(size, size * 0.7, size); _q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 3, R() * 3, R() * 3))); }
  else { _s.set(size, size, size); _q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + (R() - 0.5), R() * 3, (R() - 0.5)))); }
  _m.compose(lp, _q, _s); im.setMatrixAt(im.count, _m); _c.set(col).multiplyScalar(0.92 + R() * 0.16); im.setColorAt(im.count, _c); im.count++; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  if(kind==='drop')guide.dot(I,wp);
  owner.sauce[I.id] = (owner.sauce[I.id] || 0) + 1; return true;
}

// ---------- 備料盤的醬瓶、粉罐 ----------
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
    if (now - lastPour > 16) { lastPour = now; const sz = I.arch === 'paste' ? 0.016 : steak?.019:.011; for (let k = 0; k < (I.arch === 'paste' ? 1 : 2); k++) addDot(owner, 'drop', h.point.clone().add(new THREE.Vector3((R() - 0.5) * 0.008, 0.002, (R() - 0.5) * 0.008)), n, I.raw, sz, I); if (R() < 0.3) SND.pour(); } }
  else if (now - lastPour > 40) { lastPour = now; const kind = I.arch === 'flake' ? 'flake' : 'dust'; for (let k = 0; k < (kind === 'flake' ? 1 : 6); k++) { const o = new THREE.Vector3((R() - 0.5) * 0.08, 0, (R() - 0.5) * 0.08); ray.ray.origin.add(o); const h2 = ray.intersectObjects(surfaces(), false)[0]; ray.ray.origin.sub(o); if (!h2) continue; const ow = h2.object.userData.batch || plateOwner; const nn = h2.face ? h2.face.normal.clone().transformDirection(h2.object.matrixWorld) : new THREE.Vector3(0, 1, 0); addDot(ow, kind, h2.point, nn.y < 0.2 ? new THREE.Vector3(0, 1, 0) : nn, I.raw, kind === 'flake' ? 0.03 : I.arch === 'seed' ? 0.011 : I.arch === 'sprinkle' ? 0.01 : steak?.009:.005, I); } SND.shake(); }
}

let last = performance.now(), T = 0; const bubbles = [];
const bubG = new THREE.SphereGeometry(1, 8, 6), bubM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 1.5 });
const BUB = new THREE.InstancedMesh(bubG, bubM, 120); BUB.count = 0; BUB.renderOrder=3; BUB.frustumCulled = false; scene.add(BUB);
const steamTex = canvasTex(128, 128, (x, w) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, w, w); });
const puffs = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0 })); s.raycast = () => {}; scene.add(s); puffs.push({ s, life: 0 }); }
function puff(x, y, z, sz, dark) {
  if(!Object.values(ST).some(s=>s.g.visible&&Math.abs(x-s.x-s.ox)<.01&&Math.abs(z-s.z-s.oz)<.01))return;
  const p = puffs.find(p => p.life <= 0); if (!p) return; p.life = 1; p.s.position.set(x + (R() - 0.5) * 0.2, y, z + (R() - 0.5) * 0.2); p.sz = sz; p.s.material.color.set(dark ? 0x3a3430 : 0xffffff); }

// ---------- 場景（一次只看一件事）：鏡頭位置與每個場景裡可以放東西的站台 ----------
Object.assign(VIEWS, {
  over: { p: [-.74, 3.44, 6.18], l: [-.74, .085, .06], b: '總覽', t: '招牌菜工房', h: '' },
  cut: { p: [-1.3, 1.61, 1.72], l: [-1.3, 0.05, 0.7], b: '切菜', t: '切菜', h: '拖＝拿一塊，長按＝整份，要切先點刀子' },
  stove: { p: [-1.31, 1.74, 1.09], l: [-1.31, 0.15, -0.6], b: '爐台', t: '爐台（煎・煮）', h: '點旋鈕開火，鍋裡拖＝翻炒，整片往上滑＝翻面' },
  fry: { p: [.05, 1.45, .99], l: [0.05, 0.22, -0.6], b: '炸鍋', t: '炸鍋', h: '點旋鈕加熱，拖把手下拉浸油、上提停炸' },
  rice: { p: [1.05, 1.59, .84], l: [1.05, 0.30, -0.6], b: '電鍋', t: '電鍋', h: '掀蓋放米，右壺加到紅線，左杯加外鍋水' },
  oven: { p: [2.3, .91, 1.86], l: [2.3, 0.38, -0.55], b: '烤箱', t: '烤箱', h: '開門放食材，關門後點右上旋鈕加熱' },
  table: { p: [.7, 2.54, 2.62], l: [0.7, 0, 0.72], b: '擺盤', t: '餐桌（擺盤上菜）', h: '拖＝拿一塊，長按＝整份，調味料從冰箱拿' },
  fridge: { p: [-3.23, .69, 5.04], l: [-2.72, .055, -.02], b: '冰箱', t: '冰箱', h: '點右邊的食材，拿到備料盤（畫面下面那一排）' },
});
const STV = { cut: ['board'], stove: ['pan', 'pot'], fry: ['fry'], rice: ['steam'], oven: ['oven'], table: ['plate'] };
const DEFST = { cut: 'board', stove: 'pan', fry: 'fry', rice: 'steam', oven: 'oven', table: 'plate' };
const MENUS = [
  ['cut','砧板',[-1.3,.05,1.58]],['stove','爐台',[-1.36,.025,.01]],
  ['fry','炸鍋',[.01,.025,.01]],['rice','電鍋',[1.08,.025,.01]],
  ['oven','烤箱',[2.4,.025,.01]],['fridge','冰箱',[-4.16,-.81,.49]],
  ['table','餐桌',[.7,.05,1.68]]];
const menuEls = MENUS.map(([v, n]) => { const e = el('button', 'menu' + (v === 'fridge' ? ' cold' : ''), $('#labels'), `<span>${n}</span>`); e.dataset.v = v; e.dataset.a = 'view'; return e; });
const labels = {};
for (const k of ['pan', 'pot', 'fry', 'oven', 'steam']) labels[k] = el('div', 'stlab', $('#labels'), `<b>${ST[k].verb}</b><i class="bar"><em></em></i><small></small>`);
const NOCOOK = I => isTool(I) || I.flags.includes('d') && ['dollop', 'scoop', 'bar', 'chip', 'sprinkle', 'blossom', 'wafer'].includes(I.arch);

function easeIO(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function setView(v, instant) { finishPhysics();
  endTimer();mode='';action=null;turner.visible=false;
  wake();
  if (v !== 'table' && tool) dropTool();
  if (v === 'market') { ui.openShop('market'); ui.view('market'); return; }
  ui.closeShops(); if (!VIEWS[v]) v = 'over'; const V = VIEWS[v]; viewName = v;
  camT = instant ? null : { t: 0, from: { p: curCam.p.clone(), l: curCam.l.clone() } }; camTo = { p: new THREE.Vector3(...V.p), l: new THREE.Vector3(...V.l) };
  if (instant) { curCam.p.copy(camTo.p); curCam.l.copy(camTo.l); applyCam(); }
  // 同一廚房的其他器具只在總覽顯示，保留烹調中的資料。
  for (const [k,s] of Object.entries(ST)) s.g.visible=v==='over'||(STV[v]||[]).includes(k);
  for(const p of puffs){p.life=0;p.s.material.opacity=0;}
  HOB.g.visible=v==='over'||v==='stove';
  jug.visible=cup.visible=v==='rice';
  FR.g.visible=v==='over'||v==='fridge';
  for(const b of batches)b.g.visible=!!b.st?.g.visible;
  FR.open = v === 'fridge';
  if (v === 'fridge') ui.openFridge();
  ui.view(v); SND.tap(); guide.view();
}

// ---------- 特寫左側進度條，與中央操作提示錯開 ----------
const _p = new THREE.Vector3();
function proj(x, y, z) { _p.set(x, y, z).project(camera); return [(_p.x * 0.5 + 0.5) * W, (-_p.y * 0.5 + 0.5) * H]; }
function updLabels() {
  const over = viewName === 'over';
  menuEls.forEach((e, i) => { e.style.display = over ? '' : 'none'; if (!over) return; const [x, y] = proj(...MENUS[i][2]); e.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-50%)`; });
  for (const k in labels) { const s = ST[k], e = labels[k], bs = s.batches.filter(b => b.g.visible);
    const show = bs.length && (STV[viewName] || []).includes(k); e.style.display = show ? '' : 'none'; if (!show) continue;
    e.style.transform=`translate(12px,${k==='pot'?148:111}px)`;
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
function hitTag() {
  for(const o of HITS){const t=o.userData.tag; // 旋鈕：畫面上離中心 40px 內都算按到，手指不用對準
    if(!/^o?knob/.test(t)||!TAGV[t].includes(viewName))continue;
    const w=o.getWorldPosition(new THREE.Vector3()),[x,y]=proj(w.x,w.y,w.z),dx=(ptr.x*.5+.5)*W-x,dy=(-ptr.y*.5+.5)*H-y;
    if(Math.hypot(dx,dy)<40&&dy>-24)return t}
  const h = ray.intersectObjects(HITS, false).find(x => (TAGV[x.object.userData.tag] || []).includes(viewName)); return h ? h.object.userData.tag : null; }
const HOBI = { knob0: 'pan', knob1: 'pot' };
const HE = { pan: { on: 0, v: 0 }, pot: { on: 0, v: 0 }, fry: { on: 0, v: 0 } };

// 旋鈕：點一下換下一段火力；左右滑（往上也算）連續調，按在旋鈕哪裡都一樣，不用畫圈
const FIRE=[[0,'關火'],[.35,'小火'],[.65,'中火'],[1,'大火']],TEMPS=[0,150,180,200,230];
const fireName=v=>v<.02?'關火':v<.45?'小火':v<.8?'中火':'大火';
function dialSay(key){ui.hint(key==='oven'?(OV.temp?'烤箱 '+OV.temp+'°C':'烤箱關掉了'):({pan:'平底鍋',pot:'湯鍋',fry:'炸鍋'})[key]+'：'+fireName(HE[key].on))}
function dialDown(key,tag,e){kdrag={key,x:e.clientX,y:e.clientY,start:key==='oven'?OV.temp/250:HE[key].on}}
function dialMove(e){
  const d=kdrag,dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.moved&&Math.hypot(dx,dy)<SLOP)return;
  d.moved=true;const value=clamp(d.start+(dx-dy)/95,0,1);
  if(d.key==='oven'){const next=Math.round(value*25)*10;if(OV.temp!==next)SND.tap();OV.temp=next}
  else{const next=Math.round(value*20)/20;if(HE[d.key].on!==next)SND.tap();HE[d.key].on=next}
  dialSay(d.key);
}
function dialTap(key){
  if(key==='oven')OV.temp=TEMPS.find(t=>t>OV.temp+5)||0;
  else HE[key].on=(FIRE.find(f=>f[0]>HE[key].on+.03)||FIRE[0])[0];
  SND.tap();dialSay(key);
}
function toggleLid() { RC.lidOpen = !RC.lidOpen; if (RC.lidOpen && RC.on) { RC.on = false; ui.toast('電鍋煮到一半被你掀開了'); } SND.tap(); ui.hint(RC.lidOpen ? '蓋子掀開了：食材放進內鍋、拿水壺加水到紅線、量杯倒外鍋水' : '蓋好了。按前面的開關'); ui.ctx(); }
function pressSwitch() {
  if (RC.on) return;
  if (RC.lidOpen) { ui.toast('先把鍋蓋蓋好'); return; }
  if (!ST.steam.batches.length) { ui.toast('內鍋是空的'); return; }
  if(RC.inner<.02||RC.outer<.02){ui.toast('先掀蓋，內鍋加水、外鍋倒一杯水');return;}
  RC.on = true; RC.t = 0; RC.out0 = RC.outer; RC.dur = RC.outer > 0.02 ? 3 + RC.outer * 12 : 1.6; SND.tap(); ui.hint(RC.outer > 0.02 ? '煮飯中⋯⋯外鍋的水燒乾，開關就會「喀」一聲跳起來' : '外鍋沒有水⋯⋯');
}
function toggleDoor() { OV.open = !OV.open; SND.tap(); ui.ctx(); ui.hint(OV.open ? '門打開了：把食材拖進去，再點一下門關上' : '門關上了。點上面的旋鈕設定溫度'); }

function onDown(e) { finishPhysics();
  if (ui.blocked() || e.target!==canvas || !e.isPrimary) return;
  setPtr(e);
  if(viewName==='over'){
    const h=ray.intersectObjects([...Object.values(ST).map(s=>s.g),FR.g,HOB.g],true).find(o=>o.object.material.visible);
    if(h){let obj=h.object;while(obj.parent!==scene)obj=obj.parent;
      if(obj===FR.g)return setView('fridge');
      if(obj===HOB.g)return setView('stove');
      for(const [v,keys] of Object.entries(STV))if(keys.some(k=>ST[k].g===obj))return setView(v);
    }
    return;
  }
  canvas.setPointerCapture(e.pointerId); pdown = { x: e.clientX, y: e.clientY, t: performance.now() };
  if (tool) { tool.pouring = 1; pourAt(); drag = { kind: 'tool' }; return; }
  const tg=hitTag();
  if(tg==='oknob'||tg==='knob'||HOBI[tg])return dialDown(tg==='oknob'?'oven':HOBI[tg]||'fry',tg,e);
  if(tg==='odoor'&&!OV.open)return toggleDoor();
  if(tg==='lid'&&!RC.lidOpen)return toggleLid();
  const hb=hitBatch();
  if(beginPrep(hb,e))return;
  if (viewName==='cut'){
    knifeAnim=null;
    const p=hitPlane(ST.board.y+.02);
    if(p)swipe={pts:[p],hit:hb?.b,line:null};
    return;
  }
  if(hb && !(viewName==='fry'&&FRY.by<.22)){
    if(viewName==='rice'&&!RC.lidOpen)return toggleLid();
    if(viewName==='oven'&&!OV.open)return toggleDoor();
    startDragBatch(hb.b,hitPlane(.35)||hb.p);return;
  }
  if(tg==='lid')toggleLid();
  else if(tg==='switch')pressSwitch();
  else if(tg==='odoor')toggleDoor();
  else if (tg === 'basket') { bdrag = { y: e.clientY, by: FRY.by, moved: 0 }; }
  else if (tg === 'jug' || tg === 'cup') { pobj = { o: tg === 'jug' ? jug : cup, kind: tg }; }
}
function startDragBatch(b, p) {
  if(b.mix&&!action){ // 炒好的一律整份拿
    const list=[...b.mix.list],hy=.35;
    drag={kind:'batch',b,off:new THREE.Vector3(b.g.position.x-p.x,0,b.g.position.z-p.z),from:b.st,fromX:b.cx,fromZ:b.cz,whole:true,act:null,hy,list,home:list.map(o=>o.g.position.clone()),at:hitPlane((b.st?.y||0)+.025)||p};
    for(const o of list)o.lifted=true;SND.tap();return;
  } drag = { kind: 'batch', b, off: new THREE.Vector3(b.g.position.x - p.x, 0, b.g.position.z - p.z), from: b.st, fromX: b.cx, fromZ: b.cz }; b.lifted = true; SND.tap(); }
function chipDown(b, e) { if (!e.isPrimary || ui.blocked()) return; if (viewName === 'over' || !STV[viewName]) { return false; } e.preventDefault(); setPtr(e); const p = hitPlane(0.35); if (!p) return false; 
  if(b.mix){
    const list=[...b.mix.list];for(const o of list){o.g.visible=true;o.lifted=true;o.size=o.base*.8;o.g.scale.setScalar(o.size);o.g.position.set(p.x,.35,p.z)}
    drag={kind:'batch',b,off:new THREE.Vector3(),from:null,chip:true,whole:true,act:null,list,home:list.map(o=>o.g.position.clone()),sx:e.clientX,sy:e.clientY,t:performance.now()};SND.tap();return true;
  }
  turnLike(b); b.g.visible = true; b.g.position.set(p.x, 0.35, p.z); drag = { kind: 'batch', b, off: new THREE.Vector3(0, 0, 0), from: null, chip: true, sx: e.clientX, sy: e.clientY, t: performance.now() }; b.lifted = true; SND.tap(); return true; }
function onMove(e) {
  if(!e.isPrimary)return;
  if(action){setPtr(e);prepMove(e);return}
  if (!pdown && !drag && !swipe && !pobj && !bdrag && !kdrag) return; setPtr(e);
  if(drag?.whole&&drag.act&&undoWhole(e))return;
  if (drag && drag.kind === 'tool') { pourAt(); return; }
  if(drag?.chip){
    const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,row=$('#tray');
    if(!drag.mode&&Math.hypot(dx,dy)>9){
      drag.mode=Math.abs(dx)>Math.abs(dy)*1.5&&row.scrollWidth>row.clientWidth?'scroll':'move';
      drag.left=row.scrollLeft;
    }
    // 手指離開備料盤往上＝要拿出來，不是在左右滑（最左邊的食材往盤子拖，橫的比直的多，以前會拖不出來）
    const held=drag.list||[drag.b];
    if(drag.mode==='scroll'&&e.clientY<row.getBoundingClientRect().top-4){drag.mode='move';row.scrollLeft=drag.left;for(const b of held)b.g.visible=true}
    if(drag.mode==='scroll'){row.scrollLeft=drag.left-dx;for(const b of held)b.g.visible=false;return;}
  }
  if(drag?.flip){
    const lift=clamp((pdown.y-e.clientY)/76,0,1),b=drag.b;
    turner.visible=lift>.04;
    if(turner.visible){
      const x=ST.pan.x+b.cx,z=ST.pan.z+b.cz;
      const y=ST.pan.y+Math.sin(lift*Math.PI)*.19;
      turner.position.set(x+.032,y+lift*.04,z+.06);
      turner.rotation.set(lift*.6,-.82,.04);
      b.g.position.set(x,y+.05+lift*.08,z);
      b.g.rotation.x=lift*Math.PI;return;
    }else{b.g.rotation.x=0;b.g.position.copy(drag.home[0])}
    return;
  }
  if (drag && drag.kind === 'batch') { const hy = drag.hy || 0.35, p = hitPlane(hy); if (p) { const b = drag.b; b.g.position.set(p.x + drag.off.x, hy, p.z + drag.off.z); if(drag.whole)drag.list.forEach((o,i)=>{if(i)o.g.position.copy(b.g.position).add(drag.home[i]).sub(drag.home[0])}); const s = nearStation(b.g.position); ui.target(s ? s.key : null, e); } ui.tray(null, e.clientY > H - 78); return; }
  if (swipe) { const p = hitPlane(ST.board.y + 0.02); if (!p) return; swipe.pts.push(p); const p0 = swipe.pts[0]; const k = ST.board.knife; k.position.copy(ST.board.g.worldToLocal(p.clone())).add(new THREE.Vector3(0.0, 0.05, 0)); k.rotation.set(0, Math.atan2(-(p.z - p0.z), p.x - p0.x), -0.1); k.translateX(-.22); drawLine(p0, p); return; }
  if (kdrag) return dialMove(e);
  if (bdrag) { const dy = e.clientY - bdrag.y; bdrag.moved = Math.max(bdrag.moved, Math.abs(dy)); FRY.by = FRY.byT = clamp(bdrag.by - dy * 0.0042, 0.09, 0.36); return; }
  if (pobj) { const p=hitPlane(.34); if(p)pobj.o.position.set(p.x,.42,p.z); }
}
function onUp(e) {
  if(e.isPrimary&&action)return endPrep(e);
  if(!e.isPrimary)return;
  if (tool && drag && drag.kind === 'tool') { tool.pouring = 0; stream.visible = false; tool.g.rotation.set(0, 0, 0); tool.g.position.y = 0.45; drag = null; pdown = null; return; }
  if (drag && drag.kind === 'batch') { const d = drag; drag = null;
    const flip=turner.visible&&pdown&&pdown.y-e.clientY>36;
    turner.visible=false;pdown=null; const b=d.b; b.g.rotation.x=0;
    if(flip){
      // 真正翻面後將底部重新貼齊鍋底。保留翻面後的切面與油花。
      for(const m of b.meshes){
        const g=m.geometry.clone();g.computeBoundingBox();
        const y=g.boundingBox.max.y+g.boundingBox.min.y;
        g.rotateX(Math.PI);g.translate(0,y,0);g.computeBoundingBox();g.computeBoundingSphere();
        if(m.geometry!==GC[b.I.id])m.geometry.dispose();
        m.geometry=g;
      }
      b.lifted=false;b.flipped=true;
      if(physicsReady()){const s=d.from;b.g.position.set(s.x+s.ox+b.cx,s.y,s.z+s.oz+b.cz);fall(s,b.meshes,{lift:.09,spin:2})}
      else put(b,d.from,d.fromX,d.fromZ);
      SND.hiss();ui.hint('翻面了');return;
    }
    if(d.flip){b.lifted=false;b.g.position.copy(d.home[0]);return}
    if(d.whole)return dropWhole(d,e);
     b.lifted = false; ui.target(null); ui.tray(null, false);
    if(d.mode==='scroll'){b.g.visible=false;return;}
    if (d.chip && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 12) { if (STV[viewName]) dropOn(b, ST[DEFST[viewName]], null, null, null); else toHand(b); return; }
    if (e.clientY > H - 78) { if (b.st) { b.st.batches = b.st.batches.filter(o => o !== b); b.st = null; } toHand(b); SND.plop(); ui.hint('收到備料盤了'); return; }
    setPtr(e);
    const surface=hitPlane(viewName==='table'?ST.plate.y:.23)||b.g.position;
    const s = nearStation(surface);
    if (!s) { if (d.from) put(b, d.from, d.fromX, d.fromZ); else toHand(b); return; }
    dropOn(b, s, surface.x - s.x - s.ox, surface.z - s.z - s.oz, d.from, d.fromX, d.fromZ); return; }
  if (swipe) { const sw = swipe; swipe = null; pdown = null; hideLine(); const k = ST.board.knife; const L = sw.pts[0].distanceTo(sw.pts[sw.pts.length - 1]);
    if (L < 0.07) { if (sw.hit&&cutKind(sw.hit.I)==='egg'&&!sw.hit.cracked) tapBatch(sw.hit); else ui.hint('手指要劃過去才切得開'); return; }
    doCut(sw); return; }
  if (bdrag) { const d = bdrag; bdrag = null; if (d.moved < 6){FRY.byT=d.by;ui.hint('抓著右邊的把手，上下拖動炸籃');pdown=null;return;} else FRY.byT = FRY.by < 0.22 ? 0.09 : 0.36; SND.plop(); ui.hint(FRY.byT < 0.2 ? (HE.fry.v < 0.7 ? '油還不夠熱，先等一下再炸比較酥' : '浸進油裡了，看著顏色，炸好往上提') : '提起來了'); pdown = null; return; }
  if (kdrag) {
    const d=kdrag;kdrag=null;pdown=null;if(!d.moved)dialTap(d.key);
    return;
  }
  if (pobj) { pobj = null; pdown = null; return; }
  pdown = null;
}
// 炒好的一份放下來
function dropMix(d,e){
  const G=d.list[0].mix;ui.target(null);ui.tray(null,false);
  for(const b of d.list){b.lifted=false;b.g.rotation.x=b.g.rotation.z=0}
  const stay=()=>{if(d.from)d.list.forEach((b,i)=>b.g.position.copy(d.home[i]));else for(const b of d.list)b.g.visible=false};
  if(d.mode==='scroll'||e.type==='pointercancel')return stay();
  const tap=d.chip&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<12;
  if(!tap&&e.clientY>H-78){toHand(d.b);SND.plop();ui.hint(G.name+'收到備料盤了');return}
  setPtr(e);const s0=viewName==='table'?ST.plate.y+.025:.23,q=hitPlane(s0),s=tap?ST[DEFST[viewName]]:q&&nearStation(q);
  if(!s||s===d.from&&s!==ST.plate)return stay();
  const no=whyNot(s);if(no){ui.toast(no);return stay()}
  finishPhysics();const x=tap?0:d.from===s?d.home[0].x-s.x+q.x-d.at.x:q.x-s.x-s.ox,z=tap?0:d.from===s?d.home[0].z-s.z+q.z-d.at.z:q.z-s.z-s.oz;
  putMix(G,s,x,z);SND.plop();ui.tray();ui.refresh();
  ui.hint(s===ST.plate?'拖＝移動整份，點一下旋轉':s===ST.pan?'再翻炒，新加的料也會混進去':'放進去了。自己看著進度與顏色，好了拖出來');
}
// 從平底鍋整份拿走
function dropPan(d,e){
  ui.target(null);ui.tray(null,false);
  d.list.forEach((b,i)=>{b.lifted=false;b.g.rotation.x=b.g.rotation.z=0;b.g.position.copy(d.home[i]);b.g.updateMatrixWorld(true)});
  if(e.type==='pointercancel')return;
  if(e.clientY>H-78){const out=leavePan();for(const b of out)toHand(b);SND.plop();ui.hint(savedHint(out));return}
  setPtr(e);const q=hitPlane(.23),s=q&&nearStation(q);
  if(!s||s===ST.pan){if(d.list.some(b=>b.loose||b.mix))return;return shiftWhole(d,s?hitPlane(d.from.y+.025):null)}
  const no=whyNot(s);if(no)return ui.toast(no);
  for(const b of leavePan())if(b.mix)putMix(b.mix,s);else put(b,s,null,null);
  SND.plop();ui.tray();ui.refresh();ui.hint('放進去了。自己看著進度與顏色，好了拖出來');
}
function dropWhole(d,e){
  if(d.from===ST.pan)return dropPan(d,e);
  if(d.list[0].mix)return dropMix(d,e);
  ui.target(null);ui.tray(null,false);
  if(e.clientY>H-78){for(const b of d.list){b.lifted=false;toHand(b)}SND.plop();ui.hint('整份收到備料盤了');ui.tray();ui.refresh();return}
  setPtr(e);const q=hitPlane(d.from.y+.025),surface=hitPlane(viewName==='table'?ST.plate.y:.23),s=surface&&nearStation(surface);
  if(!s||s===d.from||e.type==='pointercancel')return shiftWhole(d,s&&e.type!=='pointercancel'?q:null);
  d.list.forEach((b,i)=>{b.lifted=false;dropOn(b,s,surface.x-s.x-s.ox,surface.z-s.z-s.oz,d.from,d.home[i].x-d.from.x,d.home[i].z-d.from.z)});
}
function tapBatch(b) { // 砧板上點一下：蛋＝打開，其他＝拿起來放到備料盤
  if (cutKind(b.I) === 'egg' && !b.cracked) { crack(b); b.rad = bRadius(b); SND.chop(); ui.hint('在蛋上繞圈打散'); return; }
  toHand(b); SND.plop(); ui.hint('拿到備料盤了（畫面下面那一排）'); ui.tray(); ui.refresh(); }
function dropOn(b, s, lx, lz, from, fx, fz) {
  if (s.key === 'oven' && !OV.open) { ui.toast('烤箱門還關著，先點門打開'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  if (s.key === 'steam' && !RC.lidOpen) { ui.toast('鍋蓋還蓋著，先點鍋蓋掀開'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  if (s.key === 'steam' && RC.on) { ui.toast('電鍋正在煮'); if (from) put(b, from, fx, fz); else toHand(b); return; }
  finishPhysics();
  const free=s.key==='plate'||s.key==='pan'&&physicsReady(); put(b, s, free ? lx : null, free ? lz : null); fall(s,b.meshes); SND.plop();
  if (s.verb !== '切' && s.key !== 'plate' && NOCOOK(b.I)) ui.toast(b.I.name + '：這個通常不用煮喔');
  ui.tray(); ui.refresh(); if(s!==ST.plate||!guide.on)ui.hint(s.key === 'plate' ? '拖＝拿一塊，長按＝整份，點一下旋轉' : s.verb === '切' ? (mode==='knife'?'手指劃過食材就切':VIEWS.cut.h) : '放進去了。自己看著進度與顏色，好了拖出來');
}
// 切：手指劃的線就是刀口。劃完刀往下剁一下（動畫），食材才分開
let knifeAnim = null;
function doCut(sw) {
  const p0 = sw.pts[0], p1 = sw.pts[sw.pts.length - 1], k = ST.board.knife; const bs = ST.board.batches.filter(b => b.g.visible); let total = 0, none = [];
  for (const b of bs) { if (!canCut(b.I)) { none.push(b); continue; } total += cutBatch(b, p0, p1); }
  if (total) { SND.chop(); knifeAnim = { t: 0, p:p0.clone().lerp(p1,.5), yaw:-Math.atan2(p1.z-p0.z,p1.x-p0.x) };
    ui.hint('共 ' + bs.reduce((n,b)=>n+pcsOf(b),0) + ' 塊 ・ 可繼續切，放下刀就能拿菜'); for (const b of bs) { b.rad = bRadius(b); b.g.updateMatrixWorld(true); } ui.refresh(); }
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
  const url = shoot(o); if (o.isMesh) o.material.dispose();
  return (thumbCache[I.id] = url);
}
function shoot(o) {
  tScene.add(o); const box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3()).length();
  tCam.position.set(c.x, c.y + sz * 1.05, c.z + sz * 1.45); tCam.lookAt(c); tCam.updateProjectionMatrix();
  const bg = scene.background; tScene.background = null; renderer.setRenderTarget(thumbRT); if(!renderer.software){renderer.setClearColor(0x000000, 0); renderer.clear();} renderer.render(tScene, tCam); renderer.readRenderTargetPixels(thumbRT, 0, 0, TS, TS, px); renderer.setRenderTarget(null); if(!renderer.software)renderer.setClearColor(0x1d100b, 1);
  tScene.remove(o);
  for (let y = 0; y < TS; y++) idata.data.set(px.subarray((TS - 1 - y) * TS * 4, (TS - y) * TS * 4), y * TS * 4); tcx.putImageData(idata, 0, 0);
  return tc.toDataURL('image/png');
}

const doneness=l=>l.some(b=>(b.cd||0)>.25)?'焦了':l.every(b=>b.d>=.9)?'炒好了・熟':l.some(b=>b.d>.05)?'炒好了・半熟':'還是生的';
function thumbMix(G){ // 一份炒好的，縮圖就拍它自己
  const o=new THREE.Group();for(const b of G.list)for(const m of b.meshes){const x=new THREE.Mesh(m.geometry,b.mat);x.scale.setScalar(b.base);o.add(x)}
  return shoot(o);
}
// ---------- 每一格 ----------
const _tv = new THREE.Vector3();
function frame(now) {
  const dt = Math.max(0, Math.min(0.22, (now - last) / 1000)); last = now; T += dt;
  for(const s of [ST.pan,ST.plate])for(const b of s.batches)for(const m of b.meshes){
    if(m.userData.fall){m.position.y=Math.max(0,m.position.y-dt*.75);m.userData.fall=m.position.y>0}
  }
  advancePhysics(dt);
  if (camTo) { if (camT) { camT.t = Math.min(1, camT.t + dt / 0.46); const k = easeIO(camT.t); curCam.p.lerpVectors(camT.from.p, camTo.p, k); curCam.l.lerpVectors(camT.from.l, camTo.l, k); if (camT.t >= 1) camT = null; } applyCam(); }
  // 火力：開關是自己轉的，火慢慢上來、慢慢退
  for (const k of ['pan', 'pot', 'fry']) HE[k].v += ((Number(HE[k].on)) - HE[k].v) * Math.min(1, dt * (HE[k].on ? 0.7 : 0.4));
  OV.v += ((OV.temp / 250) - OV.v) * Math.min(1, dt * 0.5);
  HOB.flames.forEach((f, i) => { const v = HE[i ? 'pot' : 'pan'].on; f.visible = v > 0.04; f.scale.set(0.96 + 0.04 * v, (0.5 + 0.7 * v) * (0.9 + 0.2 * Math.sin(T * 31 + i * 2)), 0.96 + 0.04 * v); HOB.knobs[i].rotation.z = lerp(HOB.knobs[i].rotation.z, -4.2*HE[i ? 'pot' : 'pan'].on, 0.2); });
  FRY.knob.rotation.y = lerp(FRY.knob.rotation.y, -4.2*HE.fry.on, 0.2); FRY.lamp.material.emissiveIntensity = HE.fry.v * 2.2;
  { const em = mat('ovin2', () => null); if (em) em.emissiveIntensity = 0.1 + OV.v * (OV.open?.28:1.1); const co = mat('coil', () => null); if (co) co.emissiveIntensity = 0.1 + OV.v * 2.2; }
  // 炸籃：自己往下拉、往上提
  if (!bdrag) FRY.by += (FRY.byT - FRY.by) * Math.min(1, dt * 9); FRY.basket.position.y = FRY.by;
  // 電鍋蓋、開關、水
  RC.lidK += ((RC.lidOpen ? 1 : 0) - RC.lidK) * Math.min(1, dt * 9); const lk = RC.lidK; RC.lid.position.set(-.49 * lk, 0.41 - 0.26 * lk, -.16 * lk); RC.lid.rotation.set(.08*lk,0,1.16*lk);
  RC.sw.rotation.x = lerp(RC.sw.rotation.x, RC.on ? 0.55 : 0, 0.35); RC.lamp.material.emissiveIntensity = RC.on ? 1.8 : 0;
  RC.iwater.visible = RC.inner > 0.02; RC.iwater.position.y = 0.15 + RC.inner * 0.24; RC.owater.visible = RC.outer > 0.02 && RC.lidOpen; RC.owater.position.y = 0.12 + RC.outer * 0.1;
  if (RC.on) { RC.t += dt; const k = RC.t / RC.dur; RC.outer = Math.max(0, RC.out0 * (1 - k)); if (R() < dt * 5) puff(ST.steam.x, 0.55, ST.steam.z, 0.35); if (RC.t >= RC.dur) { RC.on = false; RC.outer = 0; SND.click();
      const texture=RC.inner<.45?'偏硬':RC.inner>.57?'偏軟':'軟硬適中';
      for(const b of ST.steam.batches)if(b.I.id==='rice')b.texture=texture;
      ui.toast('喀！開關跳起來了'+(ST.steam.batches.some(b=>b.texture)?'，米飯'+texture:'')); if(viewName==='rice')ui.hint('跳起來了，掀蓋看看'); for (let i = 0; i < 4; i++) puff(ST.steam.x, 0.55, ST.steam.z, 0.5); } }
  // 水壺、量杯：拿著倒；放開自己回去
  for (const [o, kind] of [[jug, 'jug'], [cup, 'cup']]) {
    if (pobj && pobj.o === o) { const near = Math.hypot(o.position.x - ST.steam.x, o.position.z - ST.steam.z) < 0.32; if (near && !RC.lidOpen) { if (!o.userData.warned) { ui.toast('先點鍋蓋掀開'); o.userData.warned = 1; } } if (near && RC.lidOpen) { o.rotation.z = lerp(o.rotation.z, kind === 'jug' ? 1.0 : 1.1, 0.25); o.position.y = lerp(o.position.y, 0.5, 0.2); if (kind === 'jug') RC.inner = Math.min(1, RC.inner + dt * 0.26); else RC.outer = Math.min(1, RC.outer + dt * 0.4); if (R() < dt * 12) SND.pour(); if (kind === 'jug' && RC.inner > 0.46 && RC.inner < 0.54) ui.hint('到紅線了'); } else o.rotation.z = lerp(o.rotation.z, 0, 0.25); }
    else { o.userData.warned = 0; o.rotation.z = lerp(o.rotation.z, 0, 0.25); o.position.lerp(o.userData.home, 0.18); }
  }
  if(OV.pointer)OV.pointer.rotation.z=-4.2*OV.temp/250;
  // 烤箱門
  OV.doorK += ((OV.open ? 1 : 0) - OV.doorK) * Math.min(1, dt * 8); if (OV.door) OV.door.rotation.x = OV.doorK * 1.32;
  FR.k += ((FR.open ? 1 : 0) - FR.k) * Math.min(1, dt * 6); FR.door.rotation.y = FR.k * 1.95;
  // 煮：每一批看自己所在的機器有沒有熱
  let sizzle = 0; BUB.count = 0;
  const FAC = { pan: HE.pan.v, pot: HE.pot.v, fry: FRY.by < 0.2 ? clamp((HE.fry.v-.34)/.66,0,1) : 0, oven: !OV.open && OV.temp>0 ? OV.v * 250 / 180 : 0, steam: RC.on ? 1 : 0 };
  for (const k of ['pan', 'pot', 'fry', 'oven', 'steam']) { const s = ST[k], c = COOK[k], f = FAC[k];
    for (const b of s.batches) { if (drag && (drag.b === b || drag.list?.includes(b))) continue;
      if (f > 0.02) { let mul = 1; if (b.I.arch === 'rice' && k === 'steam') { mul = clamp(RC.inner / 0.45, 0.12, 1); if (RC.inner > 0.8) b.mush = Math.max(b.mush, (RC.inner - 0.8) * 2); }
        const sp = (k==='pan'&&oilLevel?.9:1)*(1 + lvOf(b) * 0.2) / c.t * (b.I.cat === 'veg' || b.I.cat === 'fruit' || b.I.cat === 'mush' ? 1.25 : 1) * f * mul; b.d += dt * sp; if (c.char && b.d > c.char) b.cd = (b.cd || 0) + dt * sp * 0.9; if (c.mush && b.d > c.mush) b.mush = Math.max(b.mush, (b.d - c.mush) * 0.4); if (k === 'pot' || k === 'steam') b.wet = 1; tint(b);
        if (k === 'pan') { sizzle = Math.max(sizzle, (b.cd > 0.2 ? 0.4 : 1) * f); if (R() < dt * 2 * f) puff(s.x, s.g.position.y + 0.2, s.z, 0.25, b.cd > 0.2); }
        if (k === 'fry') sizzle = Math.max(sizzle, 0.8 * f); if (k === 'pot' && R() < dt * 3 * f) puff(s.x, 0.4, s.z, 0.3);
        if (b.cd > 0.25 && R() < dt * 4) puff(s.x + s.ox, s.g.position.y + 0.3, s.z + s.oz, 0.3, true); }
      b.g.scale.set(b.size,b.size*squash(b),b.size);
      if (k === 'fry') b.g.position.y = s.g.position.y + (Math.max(FRY.by + 0.012, .205)) * s.sc; }
    if (s.g.visible && ((k === 'pot' && HE.pot.v > 0.5) || (k === 'fry' && HE.fry.v > 0.5))) { const nn = k === 'fry' ? (s.batches.length&&FRY.by<.2?51:6) : 22; for (let i = 0; i < nn && BUB.count < 120; i++) { const a = i * 2.4 + T * 1.2, r0 = ((i * 0.37 + T * 0.25) % 1) * s.r * 0.9, life = (T * 1.5 + i * 0.13) % 1; _tv.set(s.x + Math.cos(a) * r0, (k === 'fry' ? 0.3 * s.sc : 0.2 * s.sc + 0.1) + life * 0.006, s.z + Math.sin(a) * r0 * (k==='fry'?.71:1)); const sz = .01 * (0.4 + Math.sin(life * Math.PI)); _m.compose(_tv, _q.identity(), _s.set(sz, sz, sz)); BUB.setMatrixAt(BUB.count++, _m); } } }
  BUB.instanceMatrix.needsUpdate = true; SND.sizzle(sizzle);
  for (const p of puffs) if (p.life > 0) { p.life -= dt * 0.7; p.s.position.y += dt * 0.35; const k = 1 - p.life; p.s.scale.setScalar(p.sz * (0.5 + k)); p.s.material.opacity = Math.sin(p.life * Math.PI) * 0.35; }
  // 刀剁下去的一下
  if (knifeAnim) { const a = knifeAnim; a.t += dt * 5; const k = ST.board.knife; if (a.t >= 1) knifeAnim = null; else { k.position.copy(ST.board.g.worldToLocal(a.p.clone())); k.position.y += 0.02 + Math.abs(Math.sin(a.t * Math.PI)) * 0.08; k.rotation.set(0, a.yaw, -.12); k.translateX(-.22); } }
  knifeRest(dt);
  for (const b of batches) b.g.rotation.z = b.lifted ? Math.sin(T * 9) * 0.04 : 0;
  ui.gauges(); updLabels(); guide.tick(now,!!(drag||action||pdown));
  contactLight();renderer.render(scene, camera);
}
// 靜止畫面不重畫，保留鏡頭動畫、餘溫與蒸氣，避免手機在等待操作時一直跑 GPU。
let awakeUntil=0;
function wake(){ awakeUntil=performance.now()+1200; }
for(const event of ['pointerdown','pointermove','pointerup','pointercancel','click','resize','visibilitychange'])
  addEventListener(event,e=>{if(event!=='pointermove'||e.buttons)wake()},true);
function loop(now){
  if(document.hidden||judge.open()||$('#market').classList.contains('on')||$('#help').classList.contains('on')){
    last=now;SND.sizzle(0);
  }else if(now<awakeUntil||physicsBusy()||camT||drag||pobj||knifeAnim||RC.on||bdrag||kdrag||swipe||
       HE.pan.on||HE.pot.on||HE.fry.on||HE.pan.v+HE.pot.v+HE.fry.v>.005||OV.temp||OV.v>.005||puffs.some(p=>p.life>0)||
       Math.abs(FR.k-Number(FR.open))>.002||Math.abs(OV.doorK-Number(OV.open))>.002||Math.abs(RC.lidK-Number(RC.lidOpen))>.002){
    if(!renderer.software||now-last>=32)frame(now);
  }else last=now;
  requestAnimationFrame(loop);
}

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
  function tool_(I) { const e = $('#toolchip'); if (!I) { e.classList.remove('on'); return; } e.innerHTML = `<span>備料盤：${I.name}</span><button data-a="drop">放回</button>`; e.classList.add('on'); }
  function tray(a, drop) {
    trayEl.dataset.empty=viewName==='over'||viewName==='fridge'?'去市場買菜，或從冰箱取出食材。':
      viewName==='cut'?'把食材拖到這裡收起來，再到爐台。':'把做好的食材拖到這裡，再到餐桌擺盤。';
    if (a === null) { trayEl.classList.toggle('drop', !!drop); return; }
    trayEl.innerHTML = ''; if(viewName==='table'&&steak)$('#ctx button')?.classList.toggle('want',guide.wantsSauce()); for (const b of handUnits()) { const c = b.mix ? el('div','chip',trayEl,`<img alt="" src="${thumbMix(b.mix)}"><span>${b.mix.name}<small>${doneness(b.mix.list)}</small></span>`) : el('div', 'chip'+(guide.wants(b.I.id)?' want':''), trayEl, `<img alt="" src="${thumb(b.I)}"><span>${b.I.id==='rice'&&b.texture?'白飯':nameOf(b.I)}<small>${(b.loose?(looseKind(b)==='egg'?'已打散':'炒散了'):b.texture)||(b.cracked?'已敲開':pcsOf(b)>1||b.part?'切好了':'整個')}${b.d > 0.05 && b.texture!=='冷飯' ? '・' + (b.d >= 1 ? '熟' : '半熟') : ''}</small></span>`); c.addEventListener('pointerdown', e => { if (viewName === 'over' || !STV[viewName]) { toast('先選要去哪台機器（點上面的名稱）'); return; } chipDown(b, e); }); }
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
      if(owned){g.querySelector('.qt').remove();continue;}
      g.querySelectorAll('button').forEach(bt => bt.onclick = () => { const d = +bt.dataset.d; const n = clamp((cart[I.id] || 0) + d, 0, tool ? 1 : 9); if (n) cart[I.id] = n; else delete cart[I.id]; SND.tap(); g.querySelector('.qt span').textContent = n; side_(side); }); }
    side_(side);
  }
  function side_(side) {
    const lines = Object.entries(cart).map(([id, n]) => `<div><span>${nameOf(BY[id])} ×${n}</span><span>¥${PRICE[id] * n}</span></div>`).join('') || '<div style="opacity:.6;justify-content:center">籃子是空的</div>';
    const sum = cartSum(), ok = Object.keys(cart).length && (FREE || sum <= CASH);
    side.innerHTML = `<h3>🧺 籃子</h3><div class="cart">${lines}</div><div class="sum"><span>合計</span><b>¥${sum}</b></div><div class="sum"><span>錢包</span><b>${FREE ? '不限' : '¥' + CASH}</b></div><label class="free"><input type="checkbox" ${FREE ? 'checked' : ''}> 不限預算（隨便買）</label><button class="pay" ${ok ? '' : 'disabled'}>${!Object.keys(cart).length ? '結帳' : !FREE && sum > CASH ? '錢不夠' : '結帳，放進冰箱'}</button>`;
    side.querySelector('input').onchange = e => { FREE = e.target.checked; LS.set('izakaya-kitchen-free', FREE); side_(side); };
    side.querySelector('.pay').onclick = () => { const sum2 = cartSum(); if (!FREE) CASH -= sum2; for (const [id, n] of Object.entries(cart)) PAN[id] = isTool(BY[id]) ? 1 : (PAN[id] || 0) + n; for (const k in cart) delete cart[k]; savePan(); saveCash(); SND.ding(); toast('店員「謝謝光臨！食材放進冰箱囉！」'); drawMarket(); };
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
    if (!PAN[I.id]) return; if (handUnits().length >= 8) { toast('備料盤拿不下了，先放去砧板或鍋子'); return; }
    PAN[I.id]--; if (!PAN[I.id]) delete PAN[I.id]; savePan(); const b = makeBatch(I); b.st = null; b.g.visible = false; SND.plop(); tray(); toast('拿了一個' + nameOf(I) + '（備料盤 ' + handUnits().length + ' 樣）'); drawFridge();
  }
  function openShop(k) { closeShops(); shopOpen = k; shopM.classList.add('on'); blocked = true; drawMarket(); }
  function closeShops() { shopM.classList.remove('on'); shopF.classList.remove('on'); shopOpen = null; blocked = false; if ($('#help').classList.contains('on')) blocked = true; }
  function openFridge() { shopF.classList.add('on'); blocked = true; drawFridge(); }
  // ----- 右上角的控制與儀表（每個場景不同；都是手動，沒有自動完成） -----
  function ctx() {
    ctxEl.innerHTML = ''; const v = viewName;
    const btn = (txt, fn, on) => { const b = el('button', 'ctlbtn' + (on ? ' on' : ''), ctxEl, txt); b.onclick = () => { fn(); ctx(); }; return b; };
    const tool=(name,key,h)=>btn(name,()=>{mode=mode===key?'':key;hint(mode?h:VIEWS[v].h)},mode===key);
    if(v==='over')btn('牛排時蔬試玩',async()=>{
      if(batches.length)return toast('先完成這道菜，再試牛排');
      hint('正在準備牛排和物理引擎…');
      try{document.body.dataset.rapier=await loadPhysics()}
      catch(e){console.warn(e);hint('物理引擎未載入，請重試');return}
      if(batches.length||viewName!=='over')return;
      steak=true;
      for(const id of ['beef_sirloin','asparagus','asparagus','asparagus','carrot','cherry_tomato','cherry_tomato','cherry_tomato'])toHand(makeBatch(BY[id]));
      guide.start('steak');
      setView('cut');hint('先拿刀切配菜，再到爐台煎牛排，往上滑能翻面');
    });
    if(v==='table'&&steak){
      btn('照燒醬',()=>holdTool(BY.teriyaki)).classList.toggle('want',guide.wantsSauce());
      btn('黑胡椒',()=>holdTool(BY.pepper_black));
      btn('成品特寫',()=>portrait());
    }
    if(v==='over')btn('蛋炒飯試玩',()=>{
      if(batches.length)return toast('先完成這道菜，再試蛋炒飯');
      for(const id of ['egg','scallion','rice']){
        const b=makeBatch(BY[id]);if(id==='rice'){b.texture='冷飯';b.d=.7}toHand(b);
      }
      setView('cut');hint('點下方雞蛋，敲開後繞圈打散，再切蔥');
    });
    if(v==='stove'){
      tool('倒油','oil','在左鍋劃圈鋪油');
      btn('盛起左鍋',()=>storeFood(ST.pan));
    }
    if (v==='stove'||v==='fry'||v==='oven'){
      if(v==='oven')btn(OV.open?'關上烤箱':'打開烤箱',toggleDoor,OV.open);
      el('div','gauge',ctxEl,'<span id="g1"></span><i><em id="g1b"></em></i>');
    }
    if (v === 'rice') { btn(RC.lidOpen ? '🍚 蓋上鍋蓋' : '🍚 掀開鍋蓋', toggleLid, RC.lidOpen); btn('🔘 按下開關', pressSwitch, RC.on); el('div', 'gauge', ctxEl, '<span id="g1"></span><i><em id="g1b"></em></i>'); }
  }
  function gauges() {
    const g1 = $('#g1'); if (!g1) return; const b = $('#g1b');
    if(viewName==='stove'){
      g1.textContent='煎 '+Math.round(HE.pan.on*100)+'%　煮 '+Math.round(HE.pot.on*100)+'%';
      b.style.width=100*Math.max(HE.pan.v,HE.pot.v)+'%';
    }else if (viewName === 'fry') { const t = Math.round(25 + 155 * HE.fry.v); g1.textContent='油溫 '+t+'°C　火力 '+Math.round(HE.fry.on*100)+'%'; b.style.width = HE.fry.v * 100 + '%'; }
    else if (viewName === 'oven') { g1.textContent = OV.temp ? '設定 ' + OV.temp + '°C（現在 ' + Math.round(Math.max(25,OV.v*250)) + '）' : '烤箱關著'; b.style.width = OV.v * 100 + '%'; }
    else if (viewName === 'rice') { g1.textContent = RC.on ? '煮飯中⋯' : '內鍋水 ' + Math.round(RC.inner * 100) + '%（紅線 50%）・外鍋 ' + Math.round(RC.outer * 100) + '%'; b.style.width = (RC.on ? RC.t / RC.dur : RC.inner) * 100 + '%'; }
  }
  const SCN = { market: 'market', fridge: 'fridge', table: 'table' };
  function view(v) {
    document.body.dataset.view=v;
    const V = VIEWS[v] || {}; document.querySelectorAll('#scenes button').forEach(b => b.classList.toggle('on', b.dataset.v === (SCN[v] || (v === 'market' ? 'market' : 'over'))));
    $('#back').classList.toggle('on', v !== 'over' && v !== 'market'); $('#done').classList.toggle('on', v === 'table');
    if (v === 'market') { $('#tagb').textContent = '買食材'; $('#tagt').textContent = '市場'; } else { $('#tagb').textContent = V.b || ''; $('#tagt').textContent = V.t || ''; }
    hint(V.h || ''); ctx(); refresh(); tray(); if (v === 'fridge') { $('#hint').style.display = 'none'; }
  }
  document.addEventListener('click', e => { const a = e.target.closest('[data-a]'); const sv = e.target.closest('#scenes [data-v]'); if (sv && !a) { setView(sv.dataset.v); return; } if (!a) return; const k = a.dataset.a;
    if (k === 'view') setView(a.dataset.v); else if (k === 'back') setView('over'); else if (k === 'shopx') { closeShops(); setView('over'); }
    else if (k === 'drop') { dropTool(); hint('放回去了'); guide.view(); }
    else if (k === 'done') serve(); else if (k === 'book') { judge.book(); blocked = true; }
    else if (k === 'help') { $('#help').classList.add('on'); blocked = true; } else if (k === 'helpx') { $('#help').classList.remove('on'); blocked = false; }
    else if (k === 'again') { judge.close(); blocked = false; clearAll(); } else if (k === 'back_') { judge.close(); blocked = false; }
    else if (k === 'home') { try { if (parent !== window) parent.postMessage('ktx', location.origin); else if(location.protocol==='file:')setView('over');else location.href = '../../'; } catch (er) {} } });
  return { tray, hint, toast, tool: tool_, refresh, target() {}, openShop, closeShops, openFridge, ctx, gauges, view, blocked: () => blocked || shopOpen || judge.open(), setBlocked: v => { blocked = v; }, drawFridge };
})();
function clearAll() { finishPhysics();for(const k in turned)delete turned[k];steak=false;guide.stop(); oilLevel=0;slick.visible=false; dropTool(); for (const b of [...batches]) removeBatch(b); for (const k of ['_drop', '_dust', '_flake', '_gold']) if (plateOwner[k]) { plateOwner.g.remove(plateOwner[k]); plateOwner[k] = null; } plateOwner.sauce = {};
  HE.pan.on=HE.pot.on=HE.fry.on=HE.pan.v=HE.pot.v=HE.fry.v=0; OV.v=OV.temp=0; OV.open = false; RC.lidOpen = false; RC.on = false; RC.inner = RC.outer = 0; FRY.byT = 0.36; CASH = Math.max(CASH, START_CASH); LS.set('izakaya-kitchen-cash', CASH);
  ui.tray(); ui.refresh(); setView('over'); ui.hint(VIEWS.over.h); }

// ---------- 上菜：拍一張盤子的照片，交給客人評 ----------
function portrait(){
  finishPhysics();dropTool();
  const dialog=document.createElement('dialog');
  dialog.style.cssText='border:none;background:#fff6df;border-radius:16px;padding:8px;text-align:center';
  const pic=snapPlate();pic.style.cssText='display:block;width:min(75vh,82vw);height:auto;border-radius:12px';
  dialog.append(pic);
  const back=el('button','ctlbtn',dialog,'繼續擺盤');
  back.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);dialog.showModal();
}
function snapPlate() {
  contactLight();
  const s = ST.plate, cam = new THREE.PerspectiveCamera(34, 1, 0.05, 20); cam.position.set(s.x, steak?1.93:2.17, s.z + (steak?1.39:1.02)); cam.lookAt(s.x, 0.02, s.z + 0.02); const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const effects=[BUB,guide.root,...puffs.map(p=>p.s)].filter(o=>o.visible);
  effects.forEach(o=>o.visible=false);
  renderer.setRenderTarget(rt); renderer.render(scene, cam); const buf = new Uint8Array(512 * 512 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 512, 512, buf); renderer.setRenderTarget(null); rt.dispose();
  effects.forEach(o=>o.visible=true);
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), id = x.createImageData(512, 512); for (let y = 0; y < 512; y++) id.data.set(buf.subarray((511 - y) * 2048, (512 - y) * 2048), y * 2048); x.putImageData(id, 0, 0); return c;
}
function serve() { finishPhysics();
  if (!ST.plate.batches.length) return; dropTool();
  const items = ST.plate.batches.map(b => ({ id: b.I.id, lv: lvOf(b), m: b.hist.slice(), d: +b.d.toFixed(2), cd: +(b.cd || 0).toFixed(2), n: pcsOf(b), bat: b.bat, sauce: { ...b.sauce } }));
  const sauce = { ...plateOwner.sauce }; for (const b of ST.plate.batches) for (const k in b.sauce) sauce[k] = (sauce[k] || 0) + b.sauce[k];
  const spots = ST.plate.batches.flatMap(b=>b.mix?(b===b.mix.list[0]?[[b.cx-b.mix.rad*.6,b.cz,b.mix.high],[b.cx+b.mix.rad*.6,b.cz,b.mix.high]]:[]):b.meshes.map(m=>{
    const p=center(m.geometry).multiplyScalar(b.size).applyQuaternion(b.g.quaternion);
    return [b.cx+p.x,b.cz+p.z,.05];
  }));
  const img = snapPlate(); ui.setBlocked(true); SND.fan(); const G=ST.plate.batches.find(b=>b.mix)?.mix;
  judge.show({ items, sauce, spots, img, mix:G&&G.list.length>1&&G.name, steak:steak&&items.some(i=>i.id==="beef_sirloin"&&i.m.includes("pan"))&&items.some(i=>["asparagus","carrot","cherry_tomato"].includes(i.id)), fried:!!G&&G.name==='蛋炒飯' });
}

// ---------- 示範擺盤 ----------
const guide=createGuide({scene,plate:ST.plate,batches,makeBatch,removeBatch,BY,center,axisOf,ui,SND,el,wake,isTable:()=>viewName==='table',busy:physicsBusy,
  sizeOn:b=>{stageScale(b,ST.plate);return b.size}});

// ---------- 開始 ----------
resize(); addEventListener('resize', resize);
function bindCanvas(){
  canvas.addEventListener('pointerdown',onDown);
  if(!renderer.software)canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    // 直接換畫布，不重建場景，也不重讀錢包或冰箱。
    freshCanvas();renderer=canvasRenderer(canvas);document.body.dataset.renderer='canvas';
    bindCanvas();resize();wake();frame(performance.now());
    ui.toast('已切換相容模式，料理進度保留');
  },{once:true});
}
// 物理引擎約 0.9MB，畫面出來後在背景載入；載不到就用原本的擺放方式，照樣能做菜
setTimeout(()=>loadPhysics().then(v=>{document.body.dataset.rapier=v}).catch(e=>console.warn('physics',e)),300);
bindCanvas(); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
curCam.p.set(...VIEWS.over.p); curCam.l.set(...VIEWS.over.l); camTo = { p: curCam.p.clone(), l: curCam.l.clone() }; viewName = 'over'; applyCam();
ui.view('over'); ui.tray(); frame(performance.now()); requestAnimationFrame(loop);
if (location.protocol==='file:') $('[data-a=home]').textContent='‹ 廚房';
if (!LS.get('izakaya-kitchen-help2',false)) { $('#help').classList.add('on'); ui.setBlocked(true); try { localStorage.setItem('izakaya-kitchen-help2', '1'); } catch (e) {} }
window.__kt = { knifeBox, cut: (x0, z0, x1, z1) => ST.board.batches.reduce((n, b) => n + cutBatch(b, new THREE.Vector3(ST.board.x + x0, 0, ST.board.z + z0), new THREE.Vector3(ST.board.x + x1, 0, ST.board.z + z1)), 0), guide, physicsBusy, ST, batches, BY, PAN, RC, OV, HE, FRY, FR, HITS, view: setView, proj, makeBatch, put, toHand, hand: inHand, cashSet: v => { CASH = v; }, pantryAdd: (id, n) => { PAN[id] = (PAN[id] || 0) + (n || 1); }, pcs: pcsOf, camera, lvOf, setBlocked: v => ui.setBlocked(v), judge, finish: finishPhysics };
