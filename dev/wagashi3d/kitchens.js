/* 和果子屋 3D — 新品項與額外廚房（2026-12-02 晚）
   商店買了新商品 → 該商品所屬的廚房就會多一間（左邊按鈕切換），每道新品都有自己的手作小遊戲：
   蒸籠廚房（柏餅、栗子／茶饅頭）、燒烤廚房（最中、銅鑼燒、鯛魚燒／今川燒）、烤箱廚房（卡斯特拉、復古硬布丁）、
   冷菓廚房（水羊羹／抹茶羊羹、蕨餅、餡蜜／蜜豆、冰淇淋最中）、糖飴廚房（巧克力香蕉／蘋果糖）。
   做好的東西放進跟主廚房共用的展示櫃（src.js 的 toCase），客人點單、收錢、上架／下架都跟原本的四道菜一樣。
   小遊戲有四種：停格（gauge，在綠區停下）、控溫（heat，拖火力桿／畫圈攪拌，讓溫度待在綠帶）、切塊（cut，刀子來回掃，對準等分線）、連點（rush）。
   計時烹調（cook）是背景進行：放進去之後可以去做別的，時間到點它。 */
import * as THREE from 'three';
import { createDishes } from './dishes.js';
import { createColdPlay } from './cold.js';

export const KITS = [
  { id: 'steam', e: '🧺', n: '蒸籠廚房', s: '蒸籠' },
  { id: 'yaki', e: '🔥', n: '燒烤廚房', s: '燒烤' },
  { id: 'oven', e: '🎂', n: '烤箱廚房', s: '烤箱' },
  { id: 'cold', e: '🧊', n: '冷菓廚房', s: '冷菓' },
  { id: 'candy', e: '🍬', n: '糖飴廚房', s: '糖飴' },
];
// shelf＝放在展示櫃幾秒後變質（再乘保鮮倍率）；sell＝基本售價；sc＝進展示櫃的縮放
export const PRODUCTS = [
  { k: 'kashiwa', e: '🍃', n: '柏餅', kit: 'steam', price: 2200, sell: 210, shelf: 75, sc: 1.1, d: '米粉糰包紅豆、折起來、包上柏葉，放進蒸籠蒸到剛好（端午的味道）', stale: '蒸太久變硬了' },
  { k: 'kurimanju', e: '🌰', n: '饅頭', full: '栗子饅頭／茶饅頭', kit: 'steam', price: 3000, sell: 260, shelf: 80, sc: 1.15, d: '揉麵、包紅豆，控制蒸籠的火候；加栗子是栗子饅頭，揉麵前加抹茶粉是茶饅頭', stale: '變乾了' },
  { k: 'monaka', e: '🥠', n: '最中', kit: 'yaki', price: 2800, sell: 240, shelf: 90, sc: 1.1, d: '烤出酥脆的最中皮，填上紅豆餡夾起來', stale: '皮受潮了' },
  { k: 'dorayaki', e: '🥞', n: '銅鑼燒', kit: 'yaki', price: 2600, sell: 230, shelf: 80, sc: 1.1, d: '銅板上烤兩片鬆餅，冒泡時翻面，夾上紅豆餡', stale: '變乾了' },
  { k: 'taiyaki', e: '🐟', n: '鯛魚燒', full: '鯛魚燒／今川燒', kit: 'yaki', price: 2400, sell: 200, shelf: 70, sc: 1.15, d: '麵糊、紅豆餡、麵糊，抓時機翻面；用圓模就是今川燒', stale: '皮變軟了' },
  { k: 'castella', e: '🧈', n: '卡斯特拉', kit: 'oven', price: 4800, sell: 360, shelf: 110, sc: 0.8, d: '烤箱控溫烤出蓬鬆蛋糕，再用刀切成漂亮的等分', stale: '變乾了' },
  { k: 'pudding', e: '🍮', n: '硬布丁', full: '復古硬布丁', kit: 'oven', price: 5000, sell: 420, shelf: 100, sc: 1.1, d: '隔水控溫烤布丁，淋上焦糖用噴槍炙燒', stale: '焦糖化掉了' },
  { k: 'yokan', e: '🟫', n: '水羊羹', full: '水羊羹／抹茶羊羹', kit: 'cold', price: 3200, sell: 280, shelf: 90, sc: 0.85, d: '倒進模具等它凝固（別太早也別太晚），再精準切塊；加抹茶粉是抹茶羊羹', stale: '出水了' },
  { k: 'warabi', e: '🫧', n: '蕨餅', kit: 'cold', price: 3500, sell: 300, shelf: 70, sc: 1.05, d: '邊煮邊攪拌顧火候，切塊後沾滿黃豆粉', stale: '變硬了' },
  { k: 'anmitsu', e: '🍨', n: '餡蜜', full: '餡蜜／蜜豆', kit: 'cold', price: 4200, sell: 380, shelf: 80, sc: 1.0, d: '玻璃盅裡自由擺盤：寒天、蜜豆、水果、紅豆餡、冰淇淋、黑蜜，種類越豐富越高分', stale: '冰淇淋融了' },
  { k: 'icemonaka', e: '🍦', n: '冰淇淋最中', kit: 'cold', price: 4500, sell: 340, shelf: 14, sc: 1.1, d: '最中皮夾冰淇淋，馬上交給客人，不然會融化', stale: '融化了' },
  { k: 'chocobanana', e: '🍌', n: '糖衣水果', full: '巧克力香蕉／蘋果糖', kit: 'candy', price: 3800, sell: 320, shelf: 90, sc: 0.8, d: '水果串竹籤，裹上巧克力或糖漿，放上冷卻架判斷凝固時機', stale: '糖衣出汗了' },
];
export const PROD = Object.fromEntries(PRODUCTS.map(p => [p.k, p]));

function el(tag, cls, parent) { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RAW = new THREE.Color(0xf4e7c4), BURN = new THREE.Color(0x2a1a12);

export function createKitchens(C) {
  const { scene, BY, L, toast, floatText, tween, pop, flyTo, shake, toon, ol, mesh, canvasTex, bowl, root, olMat, screenOf, planePoint } = C;
  const V3 = THREE.Vector3;
  const ZB = 1.32, ZF = 2.64, FX = 0.94; // FX：前排往中間收一點，靠近鏡頭後左右兩端的標籤才不會被切
  // 其他廚房跟主廚房同一組鏡頭：左右往中間收一點，兩端的標籤才不會被切
  const SQ = Math.min(screen.width, screen.height) > 500 ? 0.965 : 0.95; // 手機也跟主廚房同一組鏡頭（2026/12/05），左右收 5% 兩端才不會被切
  const K = {};          // 廚房 id → { g, pick, S, tr, tg, trayPos }
  const cooks = [];      // 背景計時烹調
  const pending = [];    // 展示櫃滿了，先放著的完成品
  let cur = 'main', busy = null, pendT = 0;

  // ---------- 小工具 ----------
  // 2026/12/05：用具、食材、成品全部改用 dishes.js 的精緻模型（不再用方塊、圓柱、壓扁的球拼）
  const D = createDishes(C.MD), MD = C.MD;
  const T = (c, o) => toon(c, o);
  const at = (o, x, y, z) => { o.position.set(x || 0, y || 0, z || 0); return o; };
  function prep(o) { o.traverse(m => { if (m.isMesh && m.material && !Array.isArray(m.material) && m.material !== olMat && m.material.color) { m.material = m.material.clone(); m.userData.c0 = m.material.color.clone(); } }); return o; }
  function tint(o, k) { o.traverse(m => { const c0 = m.userData.c0; if (!c0) return; const c = m.material.color; c.copy(c0); if (k < 1) c.lerp(RAW, (1 - k) * 0.7); else if (k > 1) c.lerp(BURN, Math.min(1, k - 1) * 0.85); }); }
  const mkDish = D.mkDish;
  const { bowlP, jarP, boardP, trashP, steamerP, ovenP, panP, moldP, toasterP, knifeP, potP, rackP, glassP, torchP, mouldP, shellP, fruitP } = D;
  // 半成品放到作業台上：底部貼齊台面
  // 2026/12/05：作業台第一次放東西時托盤剛建立、世界座標還沒算，要先更新，否則東西會被抬到半空中
  function placeOn(tg, o, x, z) { tg.add(o); o.position.set(x || 0, 0, z || 0); tg.updateWorldMatrix(true, false); o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o), base = tg.getWorldPosition(new V3()).y; o.position.y += base - bb.min.y; pop(o); return o; }

  // ---------- 一間廚房 ----------
  function newKit(id) {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    // 2026/12/05：一間廚房可以有兩個作業台（boards），tr／tg／trayPos 都指向目前選的那一個（bi）
    const k = K[id] = { g, pick: [], S: {}, boards: [{ tr: null, tg: null, trayPos: new V3(0, BY + 0.1, ZF) }], bi: 0, cooks: [], hold: null };
    ['tr', 'tg', 'trayPos'].forEach(p => Object.defineProperty(k, p, { get: () => k.boards[k.bi][p], set: v => { k.boards[k.bi][p] = v; } }));
    return k;
  }
  function klabel(text, x, z, w, back) {
    const t = canvasTex(256, 64, (c, W, H) => { c.fillStyle = '#fff8ea'; rr(c, 4, 4, W - 8, H - 8, 18); c.fill(); c.lineWidth = 5; c.strokeStyle = '#3a2416'; c.stroke(); c.fillStyle = '#3a2416'; const tx = L(text); c.font = 'bold ' + Math.min(44, Math.floor(44 * (W - 30) / Math.max(1, (c.font = 'bold 44px "Noto Sans TC",sans-serif', c.measureText(tx).width)))) + 'px "Noto Sans TC",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, W / 2, H / 2 + 2); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ toneMapped: false, map: t, transparent: true }));
    if (back) { m.rotation.x = -0.35; m.position.set(x, BY + 0.2, z); m.material.depthTest = false; m.renderOrder = 5; } else { m.rotation.x = -1.05; m.position.set(x, BY + 0.14, z); }
    m.raycast = () => {}; return m;
  }
  function st(kit, key, x, z, build, lbl, i) {
    if (z === ZF) x *= FX;
    x *= SQ;
    const k = K[kit], g = new THREE.Group(); g.position.set(x, BY, z); build(g); k.g.add(g);
    g.userData.act = 'k:' + kit + '.' + key; g.userData.i = i; k.pick.push(g);
    if (lbl) { const m = klabel(lbl, x, z > 1.5 ? z + 0.56 : z + 0.42, z > 1.5 ? 0.86 : 0.66, z <= 1.5); k.g.add(m); g.userData.lbl = m; }
    g.userData.base = g.position.clone(); k.S[key + (i == null ? '' : i)] = g; return g;
  }
  // 第二個作業台：key 一樣是 prep（i=1），點它就切換到那一個；目前用的那個底下有一圈淡淡的亮框
  const selTex = () => canvasTex(256, 192, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(255,214,120,.95)'; c.shadowColor = 'rgba(255,200,90,1)'; c.shadowBlur = 14; c.lineWidth = 7; rr(c, 14, 14, W - 28, H - 28, 26); c.stroke(); });
  function board2(kit, x, z, build, lbl, w, d, h) {
    const k = K[kit], g = st(kit, 'prep', x, z, build, lbl, 1);
    k.boards.push({ tr: null, tg: null, trayPos: new V3(g.position.x, BY + (h || 0.1), z) });
    const t = selTex();
    k.boards.forEach((b, j) => { const s = k.S[j ? 'prep1' : 'prep']; if (!s || b.sel) return; const m = new THREE.Mesh(new THREE.PlaneGeometry(j ? w : 1.5, j ? d : 0.95).scale(1.12, 1.18, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(s.position.x, BY + 0.012, s.position.z); m.raycast = () => {}; k.g.add(m); b.sel = m; });
    markSel(kit); return g;
  }
  function markSel(kit) { const k = K[kit]; k.boards.forEach((b, j) => { if (b.sel) b.sel.visible = k.boards.length > 1 && j === k.bi; }); }
  const STARTER = { steam: ['rice', 'flour'], oven: ['egg', 'pmix'], candy: ['stick'] };
  // 暫放架：展示櫃滿了，做好的先擺這裡（最多 3 個），一有空位自動補上，也可以點它立刻補
  const HOLDX = [-0.5, 0, 0.5];
  function holdSt(kit, x, z) { const g = st(kit, 'hold', x, z || ZB, D.holdP, '暫放架'); K[kit].hold = { g, items: [] }; return g; }
  function layoutHold(kit) { const h = K[kit].hold; if (!h) return; h.items.forEach((p, j) => { const to = h.g.position.clone().add(new V3(HOLDX[j], 0.2, 0)); flyTo(p.o, to, 0.35, null, 0.5); const s0 = p.o.scale.x, s1 = 0.62 * (PROD[p.kind].sc || 1); tween(0.35, t => p.o.scale.setScalar(s0 + (s1 - s0) * t)); }); }
  function sendPending(p) {
    const j = pending.indexOf(p); if (j >= 0) pending.splice(j, 1);
    if (p.hold) { const h = p.hold, q = h.items.indexOf(p); if (q >= 0) h.items.splice(q, 1); p.extra.age = p.age; layoutHold(p.kit); }
    C.toCase(p.o, p.kind, p.extra);
  }
  function tapHold(kit, o) {
    const h = K[kit].hold; if (!h || !h.items.length) return nope(o, '暫放架：展示櫃滿的時候，做好的會先放這裡');
    if (C.freeCase() < 0) return nope(o, '展示櫃還是滿的，先賣掉一些');
    sendPending(h.items[0]);
  }
  const spos = (kit, key, i) => { const s = K[kit] && K[kit].S[key + (i == null ? '' : i)]; return s ? s.position.clone() : null; };

  // 作業盤上的半成品小圓球
  function tray(kit) { const k = K[kit]; if (!k.tg) { k.tg = new THREE.Group(); k.tg.position.copy(k.trayPos); k.g.add(k.tg); } return k.tg; }
  function blob(kit, kind) { const tg = tray(kit), n = tg.children.length; const m = D.piece[kind](); placeOn(tg, m, ((n % 3) - 1) * 0.26, (n / 3 | 0) * 0.2 - 0.1); return m; }
  function clearTray(kit) { const tg = K[kit].tg; if (tg) tg.children.slice().forEach(c => tg.remove(c)); K[kit].tr = null; }
  const T0 = () => ({ dish: null, parts: [], stage: 0, n: 0 });
  const trOf = kit => K[kit].tr || (K[kit].tr = T0());
  const nope = (o, m) => { if (o) shake(o); toast(m); };

  // ---------- 小遊戲面板（DOM） ----------
  const box0 = el('div', 'wg-game', root); box0.style.display = 'none';
  const setHTML = h => { box0.innerHTML = h; box0.style.display = 'flex'; };
  const hideGame = () => { if (busy && busy.clean) busy.clean(); box0.style.display = 'none'; box0.innerHTML = ''; box0.classList.remove('top'); busy = null; };
  const qTxt = q => q === 2 ? '✨ 完美！' : q === 1 ? '👍 不錯！' : '😅 有點失敗…';
  function startGauge(o) {
    busy = { type: 'gauge', o, v: 0, dir: 1, mode: o.drag ? 'drag' : o.mode || 'pingpong', speed: o.speed || 0.9, zone: o.zone };
    const z = o.zone;
    setHTML(`<div class="gt">${L(o.title)}</div><div class="gbar"><i class="gz" style="left:${z[0] * 100}%;width:${(z[1] - z[0]) * 100}%"></i><i class="gm"></i></div>` + (o.drag ? '' : `<button class="gbtn" data-g="btn">${L(o.btn || '停！')}</button>`));
    if (o.drag) { box0.classList.add('top'); busy.input = o.drag; (o.drag === 'torch' ? torchRig : dipRig)(busy); }
  }
  function endGauge() {
    const g = busy, z = g.zone, mid = (z[0] + z[1]) / 2, half = (z[1] - z[0]) / 2, d = Math.abs(g.v - mid);
    const q = g.v > 0.995 && g.mode !== 'pingpong' ? 0 : g.v >= z[0] && g.v <= z[1] ? (d <= half * 0.5 ? 2 : 1) : 0;
    const cb = g.o.onDone; hideGame(); floatText(qTxt(q), cbPos(), q ? 'ok' : 'bad'); cb(q);
  }
  // 控溫：lever＝上下拖火力桿；stir＝手指在鍋裡畫圈（2026/12/06 取代按住按鈕）
  function startHeat(o) {
    busy = { type: 'heat', o, input: o.stir ? 'stir' : 'lever', t: o.t0 == null ? 0.25 : o.t0, p: 0, out: 0, tot: 0, L: 0, sp: 0, acc: 0, tt: 0, warn: 0, touched: false };
    const b = o.band, bars = `<div class="gbar"><i class="gz" style="left:${b[0] * 100}%;width:${(b[1] - b[0]) * 100}%"></i><i class="gm" style="left:${busy.t * 100}%"></i></div><div class="gbar gprog"><i class="gp"></i></div>`;
    setHTML(`<div class="gt">${L(o.title)}</div>` + (o.stir ? bars : `<div class="grow"><div class="gcol">${bars}</div><div class="glever"><i class="gfill"></i><b class="gknob">🔥</b></div></div>`));
    if (o.stir) { box0.classList.add('top'); stirRig(busy); }
  }
  // ---------- 拖曳手勢（噴槍、浸入、攪拌） ----------
  const sdist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function torchRig(g) {
    const id = 'oven', k = K[id], st0 = k.S.torch, top = k.trayPos.clone().add(new V3(0, 0.3, 0));
    const rig = new THREE.Group(), turn = new THREE.Group(), tilt = new THREE.Group(), body = new THREE.Group(); D.torchP(body);
    body.position.set(0, -0.46, -0.27); tilt.add(body); tilt.rotation.x = 0.75; turn.add(tilt); turn.rotation.y = -Math.PI / 2; rig.add(turn);
    const flame = new THREE.Group(); flame.rotation.x = Math.PI / 2; tilt.add(flame);
    [[0.05, 0.24, 0x3c8cff, 0.85], [0.085, 0.3, 0xff9a2e, 0.55]].forEach(([r, h, c, op]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); m.position.y = h / 2; m.raycast = () => {}; flame.add(m); });
    flame.visible = false; rig.traverse(m => { if (m.isMesh) m.raycast = () => {}; });
    const rest = top.clone().add(new V3(0.55, 0.45, 0)); rig.position.copy(rest); k.g.add(rig);
    const char = new THREE.Mesh(new THREE.CircleGeometry(0.2, 36), new THREE.MeshStandardMaterial({ color: 0x2a0f04, transparent: true, opacity: 0, roughness: 0.25, depthWrite: false })); char.rotation.x = -Math.PI / 2; char.position.copy(k.trayPos).y += 0.272; char.raycast = () => {}; k.g.add(char);
    st0.visible = false;
    g.target = () => screenOf(top);
    g.drag = e => { const p = planePoint(e, top.y); rig.position.set(p.x + 0.18, top.y + 0.21, p.z); g.on = sdist(screenOf.event(e), g.target()) < 75; flame.visible = true; };
    g.lift = () => { g.on = false; flame.visible = false; rig.position.copy(rest); };
    g.tick = () => { char.material.opacity = Math.min(0.85, g.v * 0.9) * (g.v > 0.12 ? 1 : 0); if (flame.visible) flame.scale.set(1, 0.9 + Math.random() * 0.25, 1); };
    g.demo = () => ({ id: 'torch', kind: 'swipe', a: g.target(), r: 46 });
    g.clean = () => { k.g.remove(rig); k.g.remove(char); st0.visible = true; };
  }
  function dipRig(g) {
    const id = 'candy', k = K[id], tr = trOf(id), key = g.o.pot, pot = k.S[key], tg = tray(id);
    const surf = pot.position.clone().add(new V3(0, 0.24, 0)), hover = surf.clone().add(new V3(0, 0.62, 0.12));
    const coat0 = tr.fm.userData.coat; delete tr.fm.userData.coat; // clone 會把 userData 轉成 JSON，先拿掉
    const rig = new THREE.Group(), body = tg.clone(); tr.fm.userData.coat = coat0; body.position.set(0, 0, 0); body.scale.set(1, 1, 1); rig.add(body);
    body.position.y = -tr.fm.position.y; rig.rotation.z = Math.PI;
    const fruit = body.children[tg.children.indexOf(tr.fm)], coat = fruit && fruit.children[tr.fm.children.indexOf(coat0)];
    if (coat) coat.material = MD.M.syrup(key === 'choco' ? 0x3a1a0e : 0xc8101c, key === 'choco' ? null : 0.82);
    rig.traverse(m => { if (m.isMesh) m.raycast = () => {}; }); rig.position.copy(hover); k.g.add(rig); tg.visible = false;
    const goal = hover.clone();
    g.target = () => screenOf(surf);
    g.drag = e => {
      const f = screenOf.event(e), c = g.target(), dx = Math.abs(f[0] - c[0]), dy = f[1] - c[1];
      if (!g.on && dx < 75 && dy > -45 && dy < 130) g.on = true;
      else if (g.on && (dy < -80 || dx > 120)) { g.on = false; if (g.v >= 0.12) return endGauge(); }
      if (g.on) goal.copy(surf).y += 0.07; else { const p = planePoint(e, hover.y); goal.set(p.x, hover.y, p.z); }
    };
    g.lift = () => { g.on = false; goal.copy(hover); };
    g.tick = dt => { rig.position.lerp(goal, Math.min(1, dt * 14)); if (coat) coat.visible = g.v > 0.04; };
    g.demo = () => { const c = g.target(); return { id: 'dip', kind: 'slide', a: [c[0], c[1] - 90], b: [c[0], c[1] + 6] }; };
    g.clean = () => { k.g.remove(rig); tg.visible = true; };
  }
  function stirRig(g) {
    const pot = K.cold.S.pot, sp = pot.userData.spat, base = sp && sp.position.clone();
    const mid = pot.position.clone().add(new V3(0, 0.22, 0));
    g.target = () => screenOf(mid);
    g.drag = e => {
      const f = screenOf.event(e), c = g.target(), d = sdist(f, c);
      if (d > 140 || d < 6) { g.ang = null; return; }
      const a = Math.atan2(f[1] - c[1], f[0] - c[0]);
      if (g.ang != null) { let da = a - g.ang; da -= Math.round(da / (Math.PI * 2)) * Math.PI * 2; g.acc += Math.min(0.8, Math.abs(da)); if (Math.abs(da) > 0.02) g.touched = true; }
      g.ang = a;
      if (sp) sp.position.set(base.x + 0.08 + Math.cos(a) * 0.13, base.y, base.z - 0.02 + Math.sin(a) * 0.11);
    };
    g.lift = () => { g.ang = null; };
    g.demo = () => ({ id: 'stir', kind: 'circle', a: g.target(), r: 34 });
    g.clean = () => { if (sp) sp.position.copy(base); };
  }
  // 手指放開：還沒做到什麼程度就不算失敗，歸位、閃一下提示，可以重來
  function gestureUp(moved, cancelled) {
    const g = busy; if (!g || !g.drag) return;
    g.lift();
    if (g.type === 'gauge') {
      if (g.v >= 0.12) return cancelled ? undefined : endGauge();
      g.v = 0; g.touched = false; const m = box0.querySelector('.gm'); if (m) m.style.left = '0%';
      if (!cancelled) toast('用拖曳的喔');
    } else if (!moved && !cancelled) toast('用拖曳的喔');
  }
  function startCut(o) {
    busy = { type: 'cut', o, v: 0, dir: 1, cuts: [] };
    let ticks = ''; for (let i = 1; i < o.n; i++) ticks += `<i class="gtick" style="left:${i / o.n * 100}%"></i>`;
    setHTML(`<div class="gt">${L(o.title)}</div><div class="gbar gcut">${ticks}<i class="gm blade"></i></div><button class="gbtn" data-g="btn">${L('切！')}</button>`);
  }
  function startRush(o) {
    busy = { type: 'rush', o, n: 0, t: 0 };
    setHTML(`<div class="gt">${L(o.title)}</div><div class="gbar gprog"><i class="gp"></i></div><button class="gbtn" data-g="btn">${L(o.btn || '連點！')}</button>`);
  }
  function cbPos() { return new V3(0, 3.3, 2.0); }
  function stepGame(dt) {
    const g = busy; if (!g) return;
    const m = box0.querySelector('.gm');
    if (g.type === 'gauge') {
      if (g.mode === 'pingpong') { g.v += g.dir * g.speed * dt; if (g.v >= 1) { g.v = 1; g.dir = -1; } if (g.v <= 0) { g.v = 0; g.dir = 1; } }
      else if (g.mode === 'fill') g.v += g.speed * dt;
      else { if (g.on) g.v += g.speed * dt; g.tick(dt); }
      if (m) m.style.left = clamp(g.v, 0, 1) * 100 + '%';
      if (g.mode !== 'pingpong' && g.v >= 1) { g.v = 1; endGauge(); }
    } else if (g.type === 'heat') {
      const o = g.o;
      if (!g.touched || dt <= 0) return; // 還沒動手之前不扣分
      g.tt += dt;
      if (g.input === 'stir') { g.sp += (Math.min(1, g.acc / dt / 7) - g.sp) * Math.min(1, dt * 4); g.acc = 0; g.t = clamp(g.t + ((o.fall || 0.3) - g.sp * ((o.rise || 0.5) + (o.fall || 0.3))) * dt, 0, 1); }
      else { const aim = g.L + 0.16 * Math.sin(g.tt * 1.1) + 0.08 * Math.sin(g.tt * 2.7 + 1); g.t = clamp(g.t + (aim - g.t) * Math.min(1, dt * 1.4), 0, 1); } // 爐火會自己飄，要跟著調
      const b = o.band, inb = g.t >= b[0] && g.t <= b[1]; g.tot += dt;
      if (inb) g.p += dt / o.need; else { g.out += dt; g.p = Math.max(0, g.p - dt / o.need * 0.25); }
      if (g.t > 0.97) { g.p = Math.max(0, g.p - dt / o.need * 0.6); g.warn -= dt; if (g.warn <= 0) { toast(o.invert ? '鍋底都要焦了！快攪拌' : '太燙了！把火拉小'); g.warn = 1.6; } }
      if (m) m.style.left = g.t * 100 + '%';
      const pe = box0.querySelector('.gp'); if (pe) pe.style.width = clamp(g.p, 0, 1) * 100 + '%';
      if (g.p >= 1) { const r = g.out / Math.max(0.1, g.tot), q = r < 0.2 ? 2 : r < 0.5 ? 1 : 0, cb = o.onDone; hideGame(); floatText(qTxt(q), cbPos(), q ? 'ok' : 'bad'); cb(q); }
    } else if (g.type === 'cut') {
      g.v += g.dir * 0.75 * dt; if (g.v >= 1) { g.v = 1; g.dir = -1; } if (g.v <= 0) { g.v = 0; g.dir = 1; }
      if (m) m.style.left = g.v * 100 + '%';
    } else if (g.type === 'rush') {
      g.t += dt; const pe = box0.querySelector('.gp'); if (pe) pe.style.width = clamp(g.n / g.o.need, 0, 1) * 100 + '%';
      if (g.n >= g.o.need || g.t >= g.o.secs) { const cov = clamp(g.n / g.o.need, 0, 1), q = cov >= 1 ? (g.t < g.o.secs * 0.65 ? 2 : 1) : cov >= 0.6 ? 1 : 0, cb = g.o.onDone; hideGame(); floatText(qTxt(q), cbPos(), q ? 'ok' : 'bad'); cb(q, cov); }
    }
  }
  let lv = null; // 正在拖的火力桿
  function setLever(v) { const g = busy; g.L = clamp(v, 0, 1); const f = box0.querySelector('.gfill'), k = box0.querySelector('.gknob'); if (f) f.style.height = g.L * 100 + '%'; if (k) k.style.bottom = g.L * 100 + '%'; }
  box0.addEventListener('pointerdown', e => {
    const le = busy && busy.input === 'lever' && e.target.closest('.glever');
    if (le) { e.stopPropagation(); lv = { id: e.pointerId, y: e.clientY, from: busy.L, h: le.getBoundingClientRect().height, moved: false }; try { le.setPointerCapture(e.pointerId); } catch (_) {} return; }
    const b = e.target.closest('[data-g]'); if (!b || !busy) return; e.stopPropagation();
    const g = busy;
    if (g.type === 'gauge') return endGauge();
    if (g.type === 'rush') { g.n++; return; }
    if (g.type === 'cut') {
      g.cuts.push(g.v); const bar = box0.querySelector('.gcut'), i = document.createElement('i'); i.className = 'gtick done'; i.style.left = g.v * 100 + '%'; bar.appendChild(i);
      if (g.cuts.length >= g.o.n - 1) {
        const c = g.cuts.slice().sort((a, b) => a - b), pts = [0].concat(c, [1]), w = [], n = g.o.n; let err = 0;
        for (let k = 1; k < pts.length; k++) w.push(pts[k] - pts[k - 1]); c.forEach((v, k) => { err += Math.abs(v - (k + 1) / n); }); err /= c.length;
        const q = err < 0.045 ? 2 : err < 0.1 ? 1 : 0, cb = g.o.onDone; hideGame(); floatText(qTxt(q), cbPos(), q ? 'ok' : 'bad'); cb(q, w);
      }
    }
  });
  box0.addEventListener('pointermove', e => {
    if (!lv || lv.id !== e.pointerId || !busy || busy.input !== 'lever') return;
    const d = lv.y - e.clientY; if (Math.abs(d) > 6) { lv.moved = true; busy.touched = true; }
    if (lv.moved) setLever(lv.from + d / lv.h);
  });
  const lvEnd = e => { if (!lv || lv.id !== e.pointerId) return; const m = lv.moved; lv = null; if (!m && busy && e.type === 'pointerup') toast('用拖曳的喔'); };
  box0.addEventListener('pointerup', lvEnd); box0.addEventListener('pointercancel', lvEnd);
  // 手指示範：小遊戲還沒動手時、蕨餅切好還沒沾粉時
  function demo() {
    if (busy) {
      if (!busy.input || busy.touched) return null;
      if (busy.input !== 'lever') return busy.demo();
      const e = box0.querySelector('.glever'); if (!e) return null; const r = e.getBoundingClientRect(), o = root.getBoundingClientRect(), x = r.left - o.left + r.width / 2;
      return { id: 'lever', kind: 'slide', a: [x, r.bottom - o.top - 12], b: [x, r.top - o.top + r.height * 0.45] };
    }
    const tr = cur === 'cold' && K.cold && K.cold.tr;
    if (!tr || tr.dish !== 'warabi' || tr.stage !== 2 || covOf(tr) > 0 || (cold && cold.holding())) return null;
    return { id: 'kinako', kind: 'slide', a: screenOf(spos('cold', 'kinako').add(new V3(0, 0.2, 0))), b: screenOf(K.cold.trayPos.clone().add(new V3(0, 0.12, 0))) };
  }

  // ---------- 計時烹調（背景進行） ----------
  // cfg: ready=[a,b] 到 a 秒可以拿、超過 b 秒燒焦；flip=[a,b] 需要翻面的時間窗；perfect=[a,b] 完美窗
  function addCook(kit, o, pos, cfg, done, key, i) {
    const c = { kit, o, t: 0, cfg, done, flipped: false, flag: 0, burnt: false, key, i };
    o.userData.act = 'k:' + kit + '.cook'; o.userData.ck = c; prep(o); o.position.copy(pos); K[kit].g.add(o); K[kit].pick.push(o); cooks.push(c); pop(o); tint(o, 0); return c;
  }
  function dropCook(c) { const k = K[c.kit]; const j = cooks.indexOf(c); if (j >= 0) cooks.splice(j, 1); const p = k.pick.indexOf(c.o); if (p >= 0) k.pick.splice(p, 1); }
  function tapCook(c) {
    const f = c.cfg, t = c.t;
    if (c.burnt) { if (c.mold) { c.mold.stage = 0; c.mold.cook = false; } dropCook(c); flyTo(c.o, K[c.kit].S.trash ? K[c.kit].S.trash.position.clone().add(new V3(0, 0.6, 0)) : c.o.position, 0.35, () => c.o.parent && c.o.parent.remove(c.o)); toast(f.burnMsg || '燒焦了，丟掉～'); return; }
    if (f.flip && !c.flipped && t >= f.flip[0] && t < f.ready[0]) { c.flipped = true; tween(0.3, k => { c.o.rotation.x = k * Math.PI; }); floatText('翻面！', c.o.position.clone().add(new V3(0, 0.6, 0)), 'ok'); return; }
    if (t < f.ready[0]) { shake(c.o); return toast(f.rawMsg || '還沒好，再等一下'); }
    if (f.guard && !f.guard()) { shake(c.o); return toast('盛盤上已經有別的東西了，先處理它'); }
    let q = f.perfect ? (t >= f.perfect[0] && t <= f.perfect[1] ? 2 : 1) : (t >= f.ready[0] + (f.ready[1] - f.ready[0]) * 0.1 && t <= f.ready[0] + (f.ready[1] - f.ready[0]) * 0.65 ? 2 : 1);
    if (f.flip && !c.flipped) q = Math.max(0, q - 1);
    dropCook(c); c.o.rotation.x = 0; c.done(c, q);
  }
  function stepCooks(dt) {
    cooks.slice().forEach(c => {
      c.t += dt; const f = c.cfg, t = c.t;
      if (c.burnt) return;
      const a = f.ready[0], b = f.ready[1];
      tint(c.o, f.noTint ? 1 : t < a ? t / a : t <= b ? 1 : 1 + Math.min(1, (t - b) / 3));
      if (f.flip && !c.flipped && t >= f.flip[0] && c.flag < 1) { c.flag = 1; floatText('翻面！', c.o.position.clone().add(new V3(0, 0.7, 0)), 'ok'); }
      if (t >= a && c.flag < 2) { c.flag = 2; floatText(f.readyMsg || '好了！', c.o.position.clone().add(new V3(0, 0.7, 0)), 'ok'); }
      if (c.flag >= 2) c.o.scale.setScalar(1 + Math.sin(t * 6) * 0.025);
      if (t > b && b < 900) { c.burnt = true; tint(c.o, 2); c.o.scale.setScalar(1); toast(f.burnMsg || '燒焦了！點它丟掉'); }
    });
  }

  // ---------- 完成：送進展示櫃 ----------
  function finish(kind, o, extra, kit) {
    const q = extra.q == null ? 1 : extra.q; extra.q = q;
    o.userData = {}; K[kit].g.add(o);
    const sc = PROD[kind].sc || 1; extra.sc = sc;
    const w = new V3(); o.getWorldPosition(w);
    if (!C.toCase(o, kind, extra)) {
      const p = { o, kind, extra, kit, age: 0 }, h = K[kit].hold;
      if (h && h.items.length < 3) { p.hold = h; h.items.push(p); layoutHold(kit); floatText('先放到暫放架', h.g.position.clone().add(new V3(0, 0.8, 0)), 'ok'); }
      pending.push(p);
    }
    G_stat(kind);
  }
  function G_stat() { C.G.kmade = (C.G.kmade || 0) + 1; }
  function stepPending(dt) {
    if (!pending.length) return; pending.forEach(p => { if (p.hold) p.age += dt; }); // 放在暫放架上的也會慢慢不新鮮
    pendT -= dt; if (pendT > 0) return; pendT = 1.2;
    const p = pending[0]; if (C.freeCase() < 0) return;
    sendPending(p);
  }
  const qMix = (...a) => Math.max(0, Math.min(2, Math.round(a.reduce((s, v) => s + v, 0) / a.length)));
  const home = (kit) => K[kit].trayPos.clone();

  // ============ 蒸籠廚房 ============
  function buildSteam() {
    const k = newKit('steam'), id = 'steam'; k.trayPos = new V3(-1.45 * FX * SQ, BY + 0.1, ZF);
    const xs = [-4.1, -3.26, -2.42, -1.58, -0.74, 0.1];
    st(id, 'rice', xs[0], ZB, g => bowlP(g, 'rice'), '米粉糰');
    st(id, 'flour', xs[1], ZB, g => bowlP(g, 'flour'), '小麥麵團');
    st(id, 'anko', xs[2], ZB, g => bowlP(g, 'anko'), '紅豆餡');
    st(id, 'leaf', xs[3], ZB, D.leafStack, '柏葉');
    st(id, 'chestnut', xs[4], ZB, D.chestnutBowl, '栗子');
    st(id, 'teapow', xs[5], ZB, jarP, '抹茶粉');
    st(id, 'prep', -1.45, ZF, boardP, '作業台');
    board2(id, -2.95, ZF, g => g.add(MD.cuttingBoard(1.2, 0.85)), '作業台 2', 1.2, 0.85);
    holdSt(id, 1.7, ZF);
    for (let i = 0; i < 2; i++) st(id, 'steamer', 1.6 + i * 1.45, ZB, steamerP, i ? '' : '蒸籠', i);
    st(id, 'trash', 3.9, ZF, trashP, '丟掉');
  }
  function tapSteam(key, o) {
    const id = 'steam', tr = trOf(id), has = x => tr.parts.indexOf(x) >= 0;
    switch (key) {
      case 'rice': if (tr.dish) return nope(o, '作業台上已經有東西了，先做完或丟掉'); tr.dish = 'kashiwa'; tr.parts = ['rice']; blob(id, 'riceDough'); break;
      case 'flour': if (tr.dish) return nope(o, '作業台上已經有東西了，先做完或丟掉'); tr.dish = 'kurimanju'; tr.parts = ['flour']; blob(id, 'flourDough'); break;
      case 'teapow': if (tr.dish !== 'kurimanju' || tr.n > 0 || tr.tea) return nope(o, '抹茶粉要在揉麵之前，加進小麥麵團'); tr.tea = true; D.recolor(tray(id), 0x93a866); floatText('抹茶粉拌進麵團', trayWorld(id), 'ok'); break;
      case 'anko':
        if (tr.dish === 'kashiwa' && tr.parts.length === 1) { tr.parts.push('anko'); blob(id, 'anko'); }
        else if (tr.dish === 'kurimanju' && tr.n >= 3 && !has('anko')) { tr.parts.push('anko'); blob(id, 'anko'); }
        else return nope(o, tr.dish === 'kurimanju' ? '麵團先揉好（點作業台 3 下）' : tr.dish ? '紅豆餡已經放了' : '先放米粉糰或小麥麵團'); break;
      case 'prep':
        if (tr.dish === 'kashiwa' && tr.parts.length === 2 && tr.stage === 0) { tr.stage = 1; floatText('折起來！', trayWorld(id), 'ok'); pop(tray(id)); }
        else if (tr.dish === 'kurimanju' && tr.parts.length && tr.n < 3) { tr.n++; floatText(['揉！', '再揉！', '揉好了！'][tr.n - 1], trayWorld(id), 'ok'); pop(tray(id)); }
        else return toast(tr.dish === 'kashiwa' ? (tr.parts.length < 2 ? '先放紅豆餡' : tr.stage ? '接著點柏葉包起來' : '') : tr.dish === 'kurimanju' ? '麵團揉好了，放紅豆餡（還可以加栗子）' : '先放米粉糰或小麥麵團'); break;
      case 'leaf': if (tr.dish === 'kashiwa' && tr.stage === 1) { tr.stage = 2; blob(id, 'leaf'); floatText('包上柏葉', trayWorld(id), 'ok'); } else return nope(o, tr.dish === 'kashiwa' ? '先放紅豆餡、點作業台折起來' : '柏葉是包柏餅用的'); break;
      case 'chestnut': if (tr.dish === 'kurimanju' && has('anko') && !tr.tea && !has('chestnut')) { tr.parts.push('chestnut'); blob(id, 'chestnut'); } else return nope(o, tr.tea ? '茶饅頭不加栗子' : '先把麵團揉好、包紅豆餡'); break;
      case 'steamer': {
        if (tr.dish === 'kashiwa' && tr.stage === 2) {
          const free = [0, 1].find(j => !cooks.some(c => c.key === 'steamer' && c.i === j)); if (free == null) return nope(o, '蒸籠滿了');
          clearTray(id); const m = mkDish('kashiwa'); m.scale.setScalar(0.9);
          addCook(id, m, spos(id, 'steamer', free).add(new V3(0, 0.52, 0)), { ready: [6, 13], rawMsg: '還在蒸，等它變得透亮', burnMsg: '蒸過頭了！點它丟掉', readyMsg: '蒸好了！', noTint: true }, (c, q) => { finish('kashiwa', c.o, { q }, id); }, 'steamer', free);
        } else if (tr.dish === 'kurimanju' && has('anko')) {
          const v = tr.tea ? 'tea' : has('chestnut') ? 'chestnut' : 'plain'; clearTray(id);
          startHeat({ title: '🌡️ 上下拖火力桿，把蒸籠溫度維持在綠色範圍', band: [0.4, 0.62], need: 6, rise: 0.5, fall: 0.25, onDone: q => { const m = mkDish('kurimanju', { v: v === 'tea' ? 'tea' : 'c' }); m.position.copy(home(id)); finish('kurimanju', m, { q, title: v === 'tea' ? '茶饅頭' : v === 'chestnut' ? '栗子饅頭' : '饅頭' }, id); } });
        } else return nope(o, '先把東西準備好再放蒸籠');
        break;
      }
      case 'trash': return trashTray(id, o);
    }
  }
  const trayWorld = kit => K[kit].trayPos.clone().add(new V3(0, 0.6, 0));
  function trashTray(id, o) { const tr = K[id].tr; if (!tr || !tr.dish) return toast('沒有要丟的東西'); clearTray(id); toast('丟掉了'); }

  // ============ 燒烤廚房 ============
  function buildYaki() {
    const k = newKit('yaki'), id = 'yaki'; k.trayPos = new V3(0.7 * SQ, BY + 0.1, ZB);
    st(id, 'batter', -4.25, ZB, g => bowlP(g, 'batter'), '銅鑼燒麵糊');
    st(id, 'anko', -3.3, ZB, g => bowlP(g, 'anko'), '紅豆餡');
    st(id, 'shell', -2.35, ZB, shellP, '最中皮');
    st(id, 'tbatter', -1.4, ZB, g => bowlP(g, 'tbatter'), '鯛魚燒麵糊');
    st(id, 'tanko', -0.45, ZB, g => bowlP(g, 'tanko'), '鯛魚燒餡');
    st(id, 'plate', 0.7, ZB, g => D.plateP(g, 0.5), '盛盤');
    for (let i = 0; i < 3; i++) st(id, 'pan', -3.9 + i * 0.85, ZF, panP, i ? '' : '銅板', i);
    for (let i = 0; i < 2; i++) st(id, 'toaster', -1.05 + i * 1.0, ZF, toasterP, i ? '' : '烤皮台', i);
    st(id, 'fmold', 1.25, ZF, g => moldP(g, false), '鯛魚模', 0); st(id, 'fmold', 2.15, ZF, g => moldP(g, false), '', 1);
    st(id, 'rmold', 3.05, ZF, g => moldP(g, true), '今川模', 0);
    st(id, 'trash', 3.98, ZF, trashP, '丟掉');
    holdSt(id, 2.6);
    k.molds = [{ key: 'fmold', i: 0, stage: 0, v: 'fish' }, { key: 'fmold', i: 1, stage: 0, v: 'fish' }, { key: 'rmold', i: 0, stage: 0, v: 'imagawa' }];
    k.pl = { kind: null, q: [], anko: false }; k.sel = null;
  }
  const plateWorld = () => spos('yaki', 'plate').add(new V3(0, 0.45, 0));
  function plateShow() {
    const k = K.yaki, tg = tray('yaki'); tg.position.copy(spos('yaki', 'plate')).add(new V3(0, 0.05, 0)); tg.children.slice().forEach(c => tg.remove(c));
    const n = k.pl.q.length, mon = k.pl.kind === 'monaka';
    for (let i = 0; i < n; i++) { const m = mon ? D.shell(0.27, false) : D.piece.pancake(); if (!mon && i === 0 && n > 1) m.rotation.x = Math.PI; at(m, 0, mon ? 0.05 : i === 0 && n > 1 ? 0.13 : 0.04 + (k.pl.anko ? 0.09 : 0), 0); tg.add(m); }
    if (k.pl.anko) { const a = MD.ankoMound(0.24, 0.06, 30); at(a, 0, n > 1 ? 0.13 : mon ? 0.08 : 0.135, 0); tg.add(a); }
  }
  function tapYaki(key, o) {
    const id = 'yaki', k = K[id], pl = k.pl, ix = o && o.userData.i;
    switch (key) {
      case 'batter': {
        const free = [0, 1, 2].find(j => !cooks.some(c => c.key === 'pan' && c.i === j)); if (free == null) return nope(o, '銅板上滿了，先把烤好的拿起來');
        const p = new THREE.Group(); const cake = D.piece.pancake(); p.add(cake); p.scale.setScalar(0.95);
        addCook(id, p, spos(id, 'pan', free).add(new V3(0, 0.12, 0)), { guard: () => !pl.kind || (pl.kind === 'dorayaki' && pl.q.length < 2), ready: [6.5, 10.5], flip: [3, 5.5], rawMsg: '還在烤，看到冒泡就翻面', burnMsg: '鬆餅烤焦了！點它丟掉', readyMsg: '烤好了！' }, (c, q) => { c.o.parent.remove(c.o); if (pl.kind && pl.kind !== 'dorayaki') { toast('盛盤上有別的東西，鬆餅先放一旁'); return; } pl.kind = 'dorayaki'; pl.q.push(q); plateShow(); floatText('放上盛盤', plateWorld(), 'ok'); }, 'pan', free); break;
      }
      case 'shell': {
        const free = [0, 1].find(j => !cooks.some(c => c.key === 'toaster' && c.i === j)); if (free == null) return nope(o, '烤皮台滿了');
        const s = new THREE.Group(); s.add(at(D.shell(0.26, true), 0, 0.04)); s.add(at(D.shell(0.26, true), 0.03, 0.12));
        addCook(id, s, spos(id, 'toaster', free).add(new V3(0, 0.2, 0)), { guard: () => !pl.kind, ready: [3, 7.5], rawMsg: '皮還沒烤脆', burnMsg: '烤焦了！點它丟掉', readyMsg: '烤好了！' }, (c, q) => { c.o.parent.remove(c.o); if (pl.kind && pl.kind !== 'monaka') { toast('盛盤上有別的東西，先放一旁'); return; } pl.kind = 'monaka'; pl.q = [q]; plateShow(); floatText('放上盛盤', plateWorld(), 'ok'); }, 'toaster', free); break;
      }
      case 'anko': {
        if (!pl.kind || pl.anko) return nope(o, pl.anko ? '餡已經放了' : '先烤好鬆餅或最中皮放上盛盤'); pl.anko = true; plateShow(); floatText('填上紅豆餡', plateWorld(), 'ok'); break;
      }
      case 'plate': {
        if (!pl.kind) return toast('盛盤是空的：先烤鬆餅或最中皮');
        if (!pl.anko) return nope(o, '還沒填餡，點紅豆餡');
        if (pl.kind === 'dorayaki' && pl.q.length < 2) return nope(o, '銅鑼燒要兩片鬆餅，再烤一片');
        const kind = pl.kind, q = qMix(...pl.q); pl.kind = null; pl.q = []; pl.anko = false; const tg = tray(id); tg.children.slice().forEach(c => tg.remove(c));
        const m = mkDish(kind); m.position.copy(spos(id, 'plate')).add(new V3(0, 0.05, 0)); finish(kind, m, { q }, id); break;
      }
      case 'tbatter': case 'tanko': {
        const want = key === 'tbatter' ? [0, 2] : [1];
        const cand = k.molds.filter(m => want.indexOf(m.stage) >= 0); if (!cand.length) return nope(o, key === 'tbatter' ? '烤模都滿了，或先填餡' : '先在烤模裡倒一層麵糊');
        let m = k.sel && cand.indexOf(k.sel) >= 0 ? k.sel : null;
        if (!m) m = key === 'tbatter' ? (cand.find(x => x.stage === 2) || cand[0]) : cand[0];
        m.stage++; m.blob && m.blob.parent && m.blob.parent.remove(m.blob);
        const pos = spos(id, m.key, m.i);
        if (m.stage === 1 || m.stage === 2) { const b = D.moldFill(m.v === 'imagawa', m.stage); at(b, pos.x, pos.y + (m.stage === 1 ? 0.155 : 0.17), pos.z); k.g.add(b); m.blob = b; pop(b); }
        else { // 蓋上麵糊 → 開始烤
          const f = mkDish('taiyaki', { v: m.v }); f.scale.setScalar(0.8); m.cook = true; k.sel = null;
          addCook(id, f, pos.clone().add(new V3(0, 0.2, 0)), { ready: [8.5, 13.5], flip: [4.5, 7.5], rawMsg: '還沒烤熟，等翻面的時機', burnMsg: '烤焦了！點它丟掉', readyMsg: '烤好了！' }, (c, q) => { m.stage = 0; m.cook = false; finish('taiyaki', c.o, { q, title: m.v === 'imagawa' ? '今川燒' : '鯛魚燒', v: m.v }, id); }, m.key, m.i);
          cooks[cooks.length - 1].mold = m;
        }
        break;
      }
      case 'fmold': case 'rmold': {
        const m = k.molds.find(x => x.key === key && x.i === (ix || 0));
        if (m && !m.cook) { k.sel = m; toast(m.v === 'imagawa' ? '選了今川模，接著點麵糊' : '選了鯛魚模，接著點麵糊'); } break;
      }
      case 'trash': {
        if (pl.kind) { pl.kind = null; pl.q = []; pl.anko = false; tray(id).children.slice().forEach(c => tray(id).remove(c)); return toast('丟掉了'); }
        const m = k.molds.find(x => x.stage > 0 && !x.cook); if (m) { m.stage = 0; m.blob && m.blob.parent && m.blob.parent.remove(m.blob); return toast('倒掉了'); }
        toast('沒有要丟的東西'); break;
      }
    }
  }

  // ============ 烤箱廚房 ============
  function buildOven() {
    const k = newKit('oven'), id = 'oven'; k.trayPos = new V3(-1.2 * FX * SQ, BY + 0.1, ZF);
    st(id, 'egg', -3.6, ZB, g => bowlP(g, 'egg'), '蛋糕麵糊');
    st(id, 'pmix', -2.45, ZB, g => bowlP(g, 'pmix'), '布丁液');
    st(id, 'caramel', -1.3, ZB, g => potP(g, 'caramel'), '焦糖');
    st(id, 'cherry', -0.15, ZB, g => fruitP(g, 'cherry'), '櫻桃');
    st(id, 'oven', 1.9, ZB, ovenP, '烤箱');
    st(id, 'prep', -1.2, ZF, boardP, '作業台');
    st(id, 'knife', 0.7, ZF, knifeP, '刀子');
    st(id, 'torch', 2.1, ZF, torchP, '噴槍');
    st(id, 'trash', 3.6, ZF, trashP, '丟掉');
    board2(id, 3.55, ZB, D.coolP, '冷卻台', 1.1, 0.8, 0.2);
  }
  function tapOven(key, o) {
    const id = 'oven', tr = trOf(id);
    switch (key) {
      case 'egg': if (tr.dish) return nope(o, '作業台上已經有東西了'); tr.dish = 'castella'; tr.parts = ['egg']; placeOn(tray(id), D.piece.castellaFrame()); pop(tray(id)); floatText('倒進木框', trayWorld(id), 'ok'); break;
      case 'pmix': if (tr.dish) return nope(o, '作業台上已經有東西了'); tr.dish = 'pudding'; tr.parts = ['mix']; placeOn(tray(id), D.piece.puddingCup()); pop(tray(id)); floatText('倒進布丁杯', trayWorld(id), 'ok'); break;
      case 'oven': {
        if (!tr.dish) return nope(o, '先倒麵糊或布丁液');
        if (tr.stage > 0) return nope(o, '已經烤過了');
        const cas = tr.dish === 'castella';
        startHeat({ title: cas ? '🌡️ 上下拖火力桿控溫，烤出蓬鬆蛋糕' : '🌡️ 隔水加熱：上下拖火力桿，溫度要穩', band: cas ? [0.5, 0.7] : [0.32, 0.5], need: cas ? 7 : 6, rise: 0.45, fall: 0.22, onDone: q => { tr.stage = 1; tr.q1 = q; D.bake(tray(id), 0.75); floatText(cas ? '烤好了！接著用刀子切' : '烤好了！淋焦糖再炙燒', trayWorld(id), 'ok'); } });
        break;
      }
      case 'knife':
        if (tr.dish !== 'castella' || tr.stage !== 1) return nope(o, tr.dish === 'castella' ? '還沒烤，先進烤箱' : '刀子是切卡斯特拉的');
        startCut({ title: '🔪 刀子掃到等分線時按「切！」（切 3 刀，分成 4 片）', n: 4, onDone: (q, w) => { const q2 = qMix(tr.q1, q); clearTray(id); const m = mkDish('castella', { w }); m.position.copy(home(id)); finish('castella', m, { q: q2 }, id); } });
        break;
      case 'caramel': if (tr.dish !== 'pudding' || tr.stage !== 1 || tr.car) return nope(o, tr.car ? '焦糖已經淋了' : tr.dish === 'pudding' ? '布丁先烤好' : '焦糖是淋布丁用的'); tr.car = true; { const c = D.piece.caramel(); tray(id).add(c); pop(c); } floatText('淋上焦糖', trayWorld(id), 'ok'); break;
      case 'cherry': if (tr.dish !== 'pudding' || tr.stage !== 1 || tr.cherry) return nope(o, tr.cherry ? '櫻桃放了' : '櫻桃是裝飾布丁用的'); tr.cherry = true; { const c = D.piece.cherry(); at(c, 0, 0.27, 0); tray(id).add(c); pop(c); } floatText('🍒', trayWorld(id), 'ok'); break;
      case 'torch':
        if (tr.dish !== 'pudding' || !tr.car) return nope(o, tr.dish === 'pudding' ? '先淋焦糖' : '噴槍是炙燒布丁焦糖用的');
        startGauge({ title: '🔥 拖著噴槍在布丁上來回烤，到綠色範圍就放手', drag: 'torch', zone: [0.55, 0.82], speed: 0.4, onDone: q => { const q2 = qMix(tr.q1, q, q); const ch = tr.cherry; clearTray(id); const m = mkDish('pudding', { torch: true, cherry: ch }); m.position.copy(home(id)); finish('pudding', m, { q: q2 }, id); } });
        break;
      case 'trash': return trashTray(id, o);
    }
  }

  // ============ 冷菓廚房 ============
  function buildCold() {
    const k = newKit('cold'), id = 'cold'; k.trayPos = new V3(-2.7 * FX * SQ, BY + 0.1, ZF);
    const bx = [-4.4, -3.52, -2.64, -1.76, -0.88, 0, 0.88, 1.76, 2.64, 3.52];
    st(id, 'agar', bx[0], ZB, g => fruitP(g, 'agar'), '寒天');
    st(id, 'an', bx[1], ZB, g => bowlP(g, 'an'), '紅豆餡');
    st(id, 'matcha', bx[2], ZB, jarP, '抹茶粉');
    st(id, 'warabip', bx[3], ZB, g => bowlP(g, 'warabip'), '蕨粉');
    st(id, 'kinako', bx[4], ZB, g => bowlP(g, 'kinako'), '黃豆粉');
    st(id, 'beans', bx[5], ZB, g => bowlP(g, 'beans'), '蜜豆');
    st(id, 'fruit', bx[6], ZB, g => fruitP(g, 'fruit'), '水果');
    st(id, 'ice', bx[7], ZB, D.iceP, '冰淇淋');
    st(id, 'syrup', bx[8], ZB, g => potP(g, 'kuromitsu'), '黑蜜');
    st(id, 'shells', bx[9], ZB, shellP, '最中皮');
    st(id, 'mould', -3.9, ZF, mouldP, '羊羹模');
    st(id, 'prep', -2.7, ZF, boardP, '作業台');
    st(id, 'pot', -1.3, ZF, g => potP(g, 'warabi'), '蕨餅鍋');
    st(id, 'glass', 0.0, ZF, glassP, '玻璃盅');
    st(id, 'knife', 1.3, ZF, knifeP, '刀子');
    st(id, 'plate', 2.6, ZF, g => D.plateP(g, 0.45), '完成');
    st(id, 'trash', 3.9, ZF, trashP, '丟掉');
  }
  function tapCold(key, o) {
    const id = 'cold', tr = trOf(id), has = x => tr.parts.indexOf(x) >= 0;
    const add = (x, kind) => { tr.parts.push(x); blob(id, kind); };
    switch (key) {
      case 'agar':
        if (tr.dish === 'anmitsu') { if (has('agar')) return nope(o, '寒天已經放了'); tr.parts.push('agar'); { const a = D.piece.agar(); a.scale.setScalar(0.8); placeOn(tray(id), a, 0.1 * tr.parts.length - 0.3); } break; }
        if (!tr.dish) { tr.dish = 'yokan'; tr.parts = ['agar']; blob(id, 'agar'); break; }
        return nope(o, '寒天已經放了或作業台有別的東西');
      case 'matcha':
        if (tr.dish === 'yokan' && tr.parts.length === 1 && !tr.tea) { tr.tea = true; D.recolor(tray(id), 0x8fae56); floatText('抹茶羊羹！', trayWorld(id), 'ok'); break; }
        if (tr.dish === 'icemonaka') { tr.flavor = 'matcha'; floatText('抹茶冰淇淋', trayWorld(id), 'ok'); break; }
        return nope(o, '抹茶粉可以加進水羊羹（寒天之後）或冰淇淋最中');
      case 'an':
        if (tr.dish === 'yokan' && tr.parts.length === 1) { add('an', 'anko'); break; }
        if (tr.dish === 'anmitsu') { if (has('an')) return nope(o, '餡已經放了'); tr.parts.push('an'); placeOn(tray(id), D.piece.anko(0.09), 0.12, 0.05); break; }
        if (tr.dish === 'icemonaka') { if (has('an')) return nope(o, '餡已經放了'); tr.parts.push('an'); floatText('填餡', trayWorld(id), 'ok'); break; }
        return nope(o, '先放寒天（水羊羹）、開玻璃盅（餡蜜）或最中皮');
      case 'mould':
        if (tr.dish !== 'yokan' || tr.parts.length < 2 || tr.stage) return nope(o, tr.dish === 'yokan' ? '先放寒天和紅豆餡' : '羊羹模是做水羊羹用的');
        if (cooks.some(c => c.key === 'mould')) return nope(o, '模具裡還有羊羹在凝固');
        { const v = tr.tea ? 'matcha' : 'plain'; clearTray(id); const m = mkDish('yokan', { v: v === 'matcha' ? 'matcha' : 'p', w: [1] }); m.scale.setScalar(0.9);
          addCook(id, m, spos(id, 'mould').add(new V3(0, 0.12, 0)), { ready: [7, 12], perfect: [8, 10], rawMsg: '還沒凝固，太早取出會散掉', burnMsg: '放太久，羊羹變得太硬了', readyMsg: '凝固了！', noTint: true }, (c, q) => { c.o.parent.remove(c.o); startCut({ title: '🔪 切成 4 塊：刀子掃到等分線時按「切！」', n: 4, onDone: (q2, w) => { const m2 = mkDish('yokan', { v: v === 'matcha' ? 'matcha' : 'p', w }); m2.position.copy(home(id)); finish('yokan', m2, { q: qMix(q, q2), title: v === 'matcha' ? '抹茶羊羹' : '水羊羹' }, id); } }); }, 'mould', 0); }
        break;
      case 'warabip':
        if (tr.dish) return nope(o, '作業台上已經有東西了'); tr.dish = 'warabi'; tr.parts = ['warabip']; blob(id, 'warabi'); floatText('放進鍋裡', trayWorld(id), 'ok'); break;
      case 'pot':
        if (tr.dish !== 'warabi' || tr.stage) return nope(o, tr.dish === 'warabi' ? '已經煮好了' : '先放蕨粉');
        startHeat({ title: '🥄 手指在鍋裡畫圈攪拌，維持在綠色範圍（停下來會升溫）', stir: true, band: [0.4, 0.62], need: 6, invert: true, rise: 0.5, fall: 0.3, t0: 0.5, onDone: q => { tr.stage = 1; tr.q1 = q; floatText('煮好了！點刀子切塊', trayWorld(id), 'ok'); } });
        break;
      case 'knife':
        if (tr.dish !== 'warabi' || tr.stage !== 1) return nope(o, tr.dish === 'warabi' ? '先煮好蕨餅' : '刀子是切蕨餅用的');
        startCut({ title: '🔪 切成 3 塊：刀子掃到等分線時按「切！」', n: 3, onDone: q => { tr.stage = 2; tr.q2 = q; const tg = tray(id); tg.children.slice().forEach(c => tg.remove(c)); tr.cut = D.piece.warabiCut(); tr.cov = [0, 0, 0]; wasted = 0; placeOn(tg, tr.cut); floatText('接著撒黃豆粉', trayWorld(id), 'ok'); } });
        break;
      case 'kinako':
        if (tr.dish !== 'warabi' || tr.stage !== 2) return nope(o, tr.dish === 'warabi' ? '先煮好、切塊' : '黃豆粉是蕨餅用的');
        return toast('用拖曳的喔');
      case 'prep':
        if (tr.dish !== 'warabi' || tr.stage !== 2) break;
        if (covOf(tr) < 0.3) return nope(null, '黃豆粉還太少，再多撒一點');
        finishWarabi(false); break;
      case 'glass':
        if (!tr.dish) { tr.dish = 'anmitsu'; tr.parts = []; floatText('玻璃盅準備好：寒天、蜜豆、水果、餡、冰淇淋、黑蜜隨你擺', trayWorld(id), 'ok');
          if (C.first('anmitsu')) { const to = () => screenOf(spos(id, 'glass').add(new V3(0, 0.3, 0))); C.once(id, ['beans', 'syrup'].map(n => () => ({ kind: 'slide', a: screenOf(spos(id, n).add(new V3(0, 0.2, 0))), b: to() }))); toast('也可以按住拖過去喔'); }
          break; }
        if (tr.dish === 'anmitsu') return finishAnmitsu(o);
        return nope(o, '作業台上已經有東西了');
      case 'beans': case 'fruit': case 'ice': case 'syrup':
        if (tr.dish !== 'anmitsu') { if (tr.dish === 'icemonaka' && key === 'ice') { if (has('ice')) return nope(o, '冰淇淋放了'); tr.parts.push('ice'); floatText('夾上冰淇淋', trayWorld(id), 'ok'); break; } if (tr.dish === 'icemonaka' && key === 'fruit') { tr.flavor = 'berry'; floatText('草莓冰淇淋', trayWorld(id), 'ok'); break; } return nope(o, '先點「玻璃盅」開始擺餡蜜'); }
        if (has(key)) return nope(o, '這個已經放了');
        tr.parts.push(key); { const tg = tray(id); const n = tg.children.length; const m = D.piece[{ beans: 'beans', fruit: 'fruitBits', ice: 'ice', syrup: 'syrup' }[key]](); placeOn(tg, m, ((n % 4) - 1.5) * 0.16, 0.04); }
        break;
      case 'shells': if (tr.dish) return nope(o, '作業台上已經有東西了'); tr.dish = 'icemonaka'; tr.parts = ['shell']; placeOn(tray(id), D.shell(0.27, false)); pop(tray(id)); floatText('最中皮', trayWorld(id), 'ok'); break;
      case 'plate':
        if (tr.dish === 'icemonaka') { if (!has('ice')) return nope(o, '先夾冰淇淋'); const v = tr.flavor || 'vanilla'; clearTray(id); const m = mkDish('icemonaka', { v }); m.position.copy(spos(id, 'plate')).add(new V3(0, 0.05, 0)); finish('icemonaka', m, { q: has('an') ? 2 : 1, title: '冰淇淋最中' }, id); return; }
        if (tr.dish === 'anmitsu') return finishAnmitsu(o);
        return nope(o, '作業台是空的或還沒做完');
      case 'trash': return trashTray(id, o);
    }
  }
  // 黃豆粉沾了多少（三塊的平均，0～1）
  const covOf = tr => tr.cov ? tr.cov.reduce((a, v) => a + Math.min(1, v), 0) / 3 : 0;
  function coatAt(p, dt) { // 撒粉的位置在蕨餅上嗎；在的話那一塊多沾一點
    const tr = K.cold && K.cold.tr; if (!tr || tr.dish !== 'warabi' || tr.stage !== 2 || !tr.cut) return false;
    if (Math.abs(p.x - K.cold.trayPos.x) > 0.52 || Math.abs(p.z - K.cold.trayPos.z) > 0.3) return false;
    let best = 0, bd = 9; tr.cut.userData.cubes.forEach((c, i) => { const d = Math.abs(p.x - (K.cold.trayPos.x + c.position.x)); if (d < bd) { bd = d; best = i; } });
    tr.cov[best] = Math.min(1, tr.cov[best] + dt / cold.NEED);
    const cv = tr.cut.userData.cubes[best].userData.cv; cv.visible = true; cv.material.opacity = tr.cov[best];
    if (tr.cov.every(v => v >= 1)) tr.full = true;
    return true;
  }
  let wasted = 0;
  function finishWarabi(full) {
    const id = 'cold', tr = trOf(id), cov = covOf(tr), q = full ? (wasted < 1.5 ? 2 : 1) : cov >= 0.6 ? 1 : 0, q3 = qMix(tr.q1, tr.q2, q, q);
    wasted = 0; clearTray(id); const m = mkDish('warabi', { coat: cov }); m.position.copy(home(id)); floatText(qTxt(q), cbPos(), q ? 'ok' : 'bad'); finish('warabi', m, { q: q3 }, id);
  }
  let cold = null;
  function makeCold() {
    cold = createColdPlay({ MD, D, BY, L, toast, floatText, flyTo, kit: () => K.cold, trOf: () => trOf('cold'), tray: () => tray('cold'), trayWorld: () => trayWorld('cold'),
      addPart: key => tapCold(key, null), coat: (p, dt) => { const on = coatAt(p, dt); if (!on) wasted += dt; return on; } });
  }
  function stepCold(dt) {
    if (!cold) return; cold.step(dt);
    const tr = K.cold.tr; if (tr && tr.full) { tr.full = false; if (cold.holding() === 'kinako') cold.cancel(); finishWarabi(true); }
  }
  function finishAnmitsu(o) {
    const id = 'cold', tr = trOf(id), p = tr.parts.slice(), has = x => p.indexOf(x) >= 0;
    if (!has('agar') || !has('beans') || p.length < 3) return nope(o, '至少要有寒天、蜜豆，再加一種別的');
    const full = has('an') && has('fruit'), n = p.length, q = n >= 6 ? 2 : n >= 4 ? 1 : 0; clearTray(id);
    const m = mkDish('anmitsu', { parts: p }); m.position.copy(spos(id, 'glass')).add(new V3(0, 0.05, 0));
    finish('anmitsu', m, { q, title: full ? '餡蜜' : '蜜豆', n }, id);
  }

  // ============ 糖飴廚房 ============
  function buildCandy() {
    const k = newKit('candy'), id = 'candy'; k.trayPos = new V3(-1.0 * FX * SQ, BY + 0.1, ZF);
    st(id, 'stick', -3.7, ZB, D.stickP, '竹籤');
    st(id, 'banana', -2.6, ZB, D.bananaP, '香蕉');
    st(id, 'apple', -1.5, ZB, g => fruitP(g, 'apple'), '蘋果');
    st(id, 'choco', -0.4, ZB, g => potP(g, 'choco'), '巧克力');
    st(id, 'syrup', 0.7, ZB, g => potP(g, 'syrup'), '糖漿');
    st(id, 'sprinkle', 1.8, ZB, g => bowlP(g, 'sprinkle'), '彩糖');
    st(id, 'prep', -1.0, ZF, boardP, '作業台');
    // 冷卻架：一座架子、三個插孔
    st(id, 'rackbase', 2.3, ZF, rackP, '冷卻架');
    st(id, 'trash', 4.0, ZF, trashP, '丟掉');
    board2(id, -2.7, ZF, boardP, '作業台 2', 1.5, 0.95);
    holdSt(id, 3.3);
  }
  const RACKX = [-0.5, 0, 0.5];
  function tapCandy(key, o) {
    const id = 'candy', tr = trOf(id), has = x => tr.parts.indexOf(x) >= 0;
    switch (key) {
      case 'stick': if (tr.dish) return nope(o, '作業台上已經有東西了'); tr.dish = 'candy'; tr.parts = ['stick']; tray(id).add(at(D.piece.stick(), 0, 0.4)); pop(tray(id)); break;
      case 'banana': case 'apple':
        if (tr.dish !== 'candy' || tr.fruit) return nope(o, tr.fruit ? '水果已經串好了' : '先拿竹籤');
        tr.fruit = key; tr.parts.push(key); { const f = D.piece.fruitOnStick(key); at(f, 0, key === 'apple' ? 0.62 : 0.64); tray(id).add(f); pop(f); tr.fm = f; } break;
      case 'choco': case 'syrup':
        if (tr.dish !== 'candy' || !tr.fruit || tr.coat) return nope(o, tr.coat ? '已經裹好了' : '先把水果串到竹籤上');
        startGauge({ title: '🍫 把水果往下拖進鍋裡，到綠色範圍就拉起來', drag: 'dip', pot: key, zone: [0.5, 0.8], speed: 0.45, onDone: q => { tr.coat = key; tr.cq = q; tr.parts.push(key); if (tr.fm && tr.fm.userData.coat) { const c = tr.fm.userData.coat; c.visible = true; c.material = MD.M.syrup(key === 'choco' ? 0x3a1a0e : 0xc8101c, key === 'choco' ? null : 0.82); } floatText(key === 'choco' ? '裹好巧克力' : '裹好糖衣', trayWorld(id), 'ok'); } });
        break;
      case 'sprinkle': if (tr.dish !== 'candy' || !tr.coat || tr.sp) return nope(o, tr.sp ? '彩糖撒過了' : '先裹糖'); tr.sp = true; floatText('撒上彩糖', trayWorld(id), 'ok'); break;
      case 'rackbase': {
        if (!tr.dish || !tr.coat) return nope(o, tr.dish ? '先裹糖再放冷卻架' : '冷卻架：把裹好糖的水果放上來');
        const free = [0, 1, 2].find(j => !cooks.some(c => c.key === 'rack' && c.i === j)); if (free == null) return nope(o, '冷卻架滿了');
        const fruit = tr.fruit === 'apple' ? 'apple' : 'banana', coat = tr.coat === 'syrup' ? 'syrup' : 'choco', sp = tr.sp, cq = tr.cq; clearTray(id);
        const m = mkDish('chocobanana', { fruit, coat, sprinkle: sp, coatQ: cq }); m.scale.setScalar(0.55); const base = spos(id, 'rackbase').add(new V3(RACKX[free] * 1.2, 0.27, 0));
        addCook(id, m, base, { ready: [5, 9999], perfect: [5, 10], rawMsg: '糖衣還黏手，再放一下', readyMsg: '凝固了！', noTint: true }, (c, q) => { c.o.scale.setScalar(1); const t = fruit === 'apple' ? (coat === 'syrup' ? '蘋果糖' : '巧克力蘋果') : (coat === 'choco' ? '巧克力香蕉' : '糖衣香蕉'); finish('chocobanana', c.o, { q: qMix(q, cq === 0 ? 0 : cq, q), title: t }, id); }, 'rack', free);
        break;
      }
      case 'trash': return trashTray(id, o);
    }
  }

  // ---------- 對外 ----------
  const BUILD = { steam: buildSteam, yaki: buildYaki, oven: buildOven, cold: buildCold, candy: buildCandy };
  const TAP = { steam: tapSteam, yaki: tapYaki, oven: tapOven, cold: tapCold, candy: tapCandy };
  const KT = {
    // 牌子放大 k 倍（跟主廚房看起來一樣大）；燒烤廚房右邊兩個前排牌子靠太近，今川模往左讓一點
    labelScale(k) { for (const id in K) { const S = K[id].S; for (const n in S) { const m = S[n].userData.lbl; if (!m) continue; m.scale.setScalar(k); if (id === 'yaki' && n === 'rmold0') { if (m.userData.x0 == null) m.userData.x0 = m.position.x; m.position.x = m.userData.x0 - (k > 1.05 ? 0.14 : 0); } } } },
    mk: mkDish,
    products: PRODUCTS,
    cur: () => cur,
    busy: () => !!busy,
    demo,
    gesture: () => !!(busy && busy.drag),
    gDrag(e, moved) { const g = busy; if (!g || !g.drag) return; if (moved && g.input !== 'stir') g.touched = true; if (moved) g.drag(e); },
    gUp: gestureUp,
    canSprinkle: () => { const tr = cur === 'cold' && K.cold && K.cold.tr; return !!(tr && tr.dish === 'warabi' && tr.stage === 2); },
    init(owned) { KITS.forEach(kt => { if (PRODUCTS.some(p => p.kit === kt.id && owned[p.k])) BUILD[kt.id](); }); if (K.cold) makeCold(); },
    cold: () => (cur === 'cold' ? cold : null),
    clearSpills() { if (busy && busy.input) hideGame(); if (cold) { cold.clear(); wasted = 0; } },
    kits: () => KITS.filter(k => K[k.id]),
    set(id) {
      if (busy) { toast('先完成手上的動作'); return false; }
      if (id !== 'main' && !K[id]) return false;
      if (cold) cold.cancel();
      cur = id; for (const k in K) K[k].g.visible = k === id; C.mainVis(id === 'main'); return true;
    },
    pickObjs() { return cur === 'main' ? [] : K[cur].pick.slice(); },
    trashObj: () => K[cur].S.trash,
    tap(act, o) {
      const m = act.match(/^([a-z]+)\.(.+)$/); if (!m) return;
      const kit = m[1], key = m[2]; if (kit !== cur) return;
      if (busy) return toast('先完成手上的動作');
      if (key === 'cook') { let ob = o; while (ob && !ob.userData.ck) ob = ob.parent; return ob && tapCook(ob.userData.ck); }
      { const ix = o && o.userData.i; const ck = cooks.find(c => c.kit === kit && c.key === key && (c.i == null ? ix == null : c.i === ix)); if (ck) return tapCook(ck); }
      const k = K[kit];
      if (key === 'hold') return tapHold(kit, o);
      if (k.boards.length > 1) {
        if (key === 'prep') { const ix = (o && o.userData.i) || 0; if (ix !== k.bi) { k.bi = ix; markSel(kit); } }
        else if (STARTER[kit] && STARTER[kit].indexOf(key) >= 0 && k.tr && k.tr.dish) { const j = k.boards.findIndex(b => !b.tr || !b.tr.dish); if (j >= 0) { k.bi = j; markSel(kit); } }
      }
      TAP[kit](key, o);
    },
    step(dt) { stepGame(dt); stepCooks(dt); stepPending(dt); stepCold(dt); },
    shelf: k => PROD[k] ? PROD[k].shelf : 0,
    stale: k => PROD[k] ? PROD[k].stale : '',
    pos(kit, key, i) { return spos(kit, key, i); },
    hint() {
      if (busy) return null;
      if (cur === 'main' || !K[cur]) return null;
      const tr = K[cur].tr; if (!tr || !tr.dish) return null;
      const h = { kashiwa: ['🍃 米粉糰→紅豆餡→作業台折→柏葉→蒸籠（蒸到透亮時點它）'], kurimanju: ['🌰 麵團→（抹茶粉）→作業台揉 3 下→紅豆餡→（栗子）→蒸籠控溫'], castella: ['🧈 烤箱控溫 → 刀子切 4 片'], pudding: ['🍮 烤箱 → 焦糖 →（櫻桃）→ 噴槍炙燒'], yokan: ['🟫 寒天→（抹茶粉）→紅豆餡→羊羹模，等凝固再取出切塊'], warabi: ['🫧 蕨餅鍋畫圈攪拌 → 刀子切 3 塊 → 黃豆粉拖到蕨餅上撒'], anmitsu: ['🍨 玻璃盅自由擺：黑蜜、蜜豆可以按住拖過去；種類越多越高分，點玻璃盅完成'], icemonaka: ['🍦 最中皮→冰淇淋→（餡）→點「完成」盤，趕快交給客人'], candy: ['🍌 竹籤→香蕉或蘋果→巧克力或糖漿→（彩糖）→冷卻架'] }[tr.dish];
      return h || null;
    },
    bookHTML(owned, P) {
      const rows = {
        kashiwa: '<b>柏餅</b>（蒸籠廚房）：米粉糰 → 紅豆餡 → 點作業台折起來 → 柏葉包起來 → 放進蒸籠，蒸到亮光時點它（蒸太久會變糊）',
        kurimanju: '<b>栗子饅頭／茶饅頭</b>（蒸籠廚房）：小麥麵團（想做茶饅頭就先加抹茶粉）→ 作業台揉 3 下 → 紅豆餡 →（栗子）→ 蒸籠：上下拖火力桿，溫度維持在綠帶',
        monaka: '<b>最中</b>（燒烤廚房）：最中皮放烤皮台，烤到酥脆時點它 → 紅豆餡 → 點盛盤完成',
        dorayaki: '<b>銅鑼燒</b>（燒烤廚房）：麵糊倒銅板，冒泡時點一下翻面，烤好再點拿起；做兩片 → 紅豆餡 → 盛盤',
        taiyaki: '<b>鯛魚燒／今川燒</b>（燒烤廚房）：先點烤模選形狀 → 麵糊 → 餡 → 麵糊蓋上，抓時機翻面、烤好再點它',
        castella: '<b>卡斯特拉</b>（烤箱廚房）：蛋糕麵糊 → 烤箱拖火力桿控溫 → 刀子切 3 刀，越平均越高分',
        pudding: '<b>復古硬布丁</b>（烤箱廚房）：布丁液 → 烤箱隔水控溫 → 焦糖 →（櫻桃）→ 拖著噴槍在布丁上來回烤，到綠區放手',
        yokan: '<b>水羊羹／抹茶羊羹</b>（冷菓廚房）：寒天 →（抹茶粉）→ 紅豆餡 → 倒進羊羹模，凝固剛好時取出，再切成 4 塊',
        warabi: '<b>蕨餅</b>（冷菓廚房）：蕨粉進鍋 → 手指在鍋裡畫圈攪拌顧火候 → 刀子切 3 塊 → 把黃豆粉拖到蕨餅上撒（三塊都沾滿就完成）',
        anmitsu: '<b>餡蜜／蜜豆</b>（冷菓廚房）：點玻璃盅，再自由擺寒天、蜜豆、水果、紅豆餡、冰淇淋、黑蜜（黑蜜、蜜豆也可以按住拖過去淋、倒）；種類越多越高分',
        icemonaka: '<b>冰淇淋最中</b>（冷菓廚房）：最中皮 → 冰淇淋（抹茶粉＝抹茶口味、水果＝草莓口味）→（紅豆餡）→ 點「完成」盤；馬上交給客人，不然會融化',
        chocobanana: '<b>巧克力香蕉／蘋果糖</b>（糖飴廚房）：竹籤 → 香蕉或蘋果 → 巧克力或糖漿（把水果往下拖進鍋裡）→（彩糖）→ 放冷卻架，不黏手時點它',
      };
      return PRODUCTS.filter(p => owned[p.k]).map(p => P(rows[p.k])).join('');
    },
    dbg: { K, cooks, pending, getBusy: () => busy, ui: { startGauge, startHeat, startCut, startRush } },
  };
  return KT;
}
