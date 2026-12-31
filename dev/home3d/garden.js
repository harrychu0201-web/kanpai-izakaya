/* 家門口種朝顏（2026/12/25 作者看過樣圖後「試試看」）。
   玩家會看到的：
   - 門口有一個空盆和灑水壺 → 挑顏色 → 種子落進土裡、土蓋起來、拿水壺澆水 → 隔天來會看到它長大的那一下
   - 第 2 天發芽、第 4 天爬藤長花苞、第 6 天開花；開花那天整天都開著，之後早上開、下午收起來
   - 花開著的時候，會有一位鄰居站在花旁邊，路過的人也會停下來看
   原則：不會枯、沒有期限、不澆水也照樣長；澆水只是好玩。
   資料：D.pot = { p 種下那天, c 顏色, w 上次澆水那天, s 已經看過的階段, b 第一次開花那天 }（天＝遊戲的日期編號，兩台裝置合併在 index.html homeLifeMerge） */
import { Group, Mesh, Sprite, SpriteMaterial, MeshBasicMaterial, CircleGeometry, SphereGeometry, InstancedMesh, Object3D, AdditiveBlending, Vector3 } from 'three';
import { asagao, canMesh, HUES } from './asagao.js';

export const SEEDS = [['ai', '藍色'], ['momo', '粉紅色'], ['sora', '水藍色']];
const GROW = [0, 1, 3, 5], OPEN = [4, 15], SCALE = 1.5, SOIL = .36 * SCALE;
const NEWS = ['', '發芽了！', '長出花苞了！', '朝顏開花了！'];
const LINES = ['這是你種的吧？開得真好', '看到它，心情都變好了', '我也想種一盆～', '早起看花最舒服了'];
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), ez = k => k * k * (3 - 2 * k), back = k => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ h >>> 13) >>> 0; };

/* C：{ own, D, scene, root, me, x, z, H, GLOW, ctex, day(), hour(), save(), toast(s), card(標題,小字,內文,按鈕), closeCard(), look(yaw,pitch,dist), who(id) 站在花旁邊的人, ids 鄰居代號 } */
export function makeGarden(C) {
  const { D, scene, me } = C, X = C.x, Z = C.z, g = new Group(); g.position.set(X, C.H(X, Z), Z); scene.add(g);
  { const s = new Mesh(new CircleGeometry(.72, 24), new MeshBasicMaterial({ map: C.ctex(64, 64, c => { const q = c.createRadialGradient(32, 32, 12, 32, 32, 32); q.addColorStop(0, 'rgba(30,36,16,.6)'); q.addColorStop(1, 'rgba(30,36,16,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.set(.05, .015, .03); g.add(s); }
  const day = () => +C.day() || 0, pot = () => D.pot || null, age = () => Math.max(0, day() - pot().p);
  const grown = () => { if (!pot()) return -1; let s = 0; GROW.forEach((d, i) => { if (age() >= d) s = i; }); return s; };
  function stage() { const s = grown(); if (s < 3) return s; const p = pot(), h = C.hour(); return p.b == null || p.b === day() || (h >= OPEN[0] && h < OPEN[1]) ? 3 : 4; }
  let plant = null, shown = '', A = null, dead = false;
  function show(st) { const k = st + ':' + (pot() ? pot().c : ''); if (k === shown) return; shown = k; if (plant) { g.remove(plant); plant.geometry.dispose(); } plant = asagao(st, pot() && HUES[pot().c] ? pot().c : 'ai'); plant.scale.setScalar(SCALE); g.add(plant); }
  /* 灑水壺平常放在盆子旁邊 */
  const can = canMesh(), REST = new Vector3(-.78, .01, .12), hand = new Vector3(), v = new Vector3(); if (C.own) { can.scale.setScalar(1.35); can.position.copy(REST); can.rotation.y = 2.5; g.add(can); }
  const ND = 18, drops = new InstancedMesh(new SphereGeometry(.027, 5, 4), new MeshBasicMaterial({ color: '#a9e2f4' }), ND), O = new Object3D(); drops.frustumCulled = false; drops.visible = false; g.add(drops);
  const seeds = [0, 1, 2].map(() => { const m = new Mesh(new SphereGeometry(.03, 7, 5), new MeshBasicMaterial({ color: '#3a2a22' })); m.scale.set(1, .8, .75); m.visible = false; g.add(m); return m; });
  const wet = new Mesh(new CircleGeometry(.225 * SCALE, 20), new MeshBasicMaterial({ color: '#1c100a', transparent: true, opacity: 0, depthWrite: false })); wet.rotation.x = -Math.PI / 2; wet.position.y = SOIL + .035; g.add(wet);
  const spark = [...Array(9)].map((_, i) => { const s = new Sprite(new SpriteMaterial({ map: C.GLOW, color: ['#fff3b0', '#ffffff', '#ffd9ec'][i % 3], blending: AdditiveBlending, transparent: true, depthWrite: false })); s.visible = false; g.add(s); return s; }); let sparkT = 9;
  const burst = () => { sparkT = 0; };

  /* 走到盆子右邊、面向盆子 */
  const STAND = [X + 1.12, Z + .78], face = () => Math.atan2(X - me.x, Z - me.z);
  function begin(kind, key) { if (A || dead) return; C.closeCard(); A = { kind, key, t: 0, x0: me.x, z0: me.z, d: 0 }; C.look(0, .42, 5.6); }
  function sow(c) { if (!C.own || A || !HUES[c]) return; begin('sow', c); }
  const WALK = .7;
  function tick(dt) {
    const a = A; a.t += dt; const k = cl(a.t / WALK, 0, 1), px = me.x, pz = me.z; me.x = a.x0 + (STAND[0] - a.x0) * k; me.z = a.z0 + (STAND[1] - a.z0) * k; me.moving = k < 1 && Math.hypot(me.x - px, me.z - pz) > .002; if (me.moving) me.ph += dt * 9; if (k >= 1) me.hd2 = face();
    let t = a.t - WALK - .15;
    if (a.kind === 'sow') {
      /* 三顆種子從手上一顆顆落進土裡 */
      seeds.forEach((m, i) => { const q = cl((t - .15 - i * .28) / .5, 0, 1); m.visible = q > 0 && t < 1.55; const an = i * 2.1; const ex = Math.cos(an) * .1, ez2 = Math.sin(an) * .1; m.position.set(.66 + (ex - .66) * q, 1.05 + (SOIL + .05 - 1.05) * q + Math.sin(q * Math.PI) * .32, .6 + (ez2 - .6) * q); m.rotation.x = q * 9; });
      me.can = t > 0 && t < 1.2 ? 1 : 0;
      if (t > 1.55 && !a.set) { a.set = 1; D.pot = { p: day(), c: a.key, w: day(), s: 0 }; C.save(); show(0); }
      if (a.set && plant) { const q = cl((t - 1.55) / .35, 0, 1); plant.scale.set(SCALE * (1 + Math.sin(q * Math.PI) * .05), SCALE * (1 - Math.sin(q * Math.PI) * .06), SCALE * (1 + Math.sin(q * Math.PI) * .05)); }
      t -= 2.0;
    }
    pour(t);
    if (t > 2.75) { me.can = 0; if (a.kind === 'water') { pot().w = day(); C.save(); C.toast(grown() < 3 ? '喝飽了，明天再來看看～' : '花瓣上都是水珠，好漂亮～'); } else C.toast('種好了，明天再來看看～'); burst(); A = null; C.look(null); }
  }
  /* 拿起水壺 → 傾斜 → 水灑下去、葉子跟著抖 → 放回原位 */
  function pour(t) {
    const up = ez(cl(t / .45, 0, 1)), dn = ez(cl((t - 2.25) / .45, 0, 1)), h = up * (1 - dn), tilt = ez(cl((t - .45) / .3, 0, 1)) * (1 - ez(cl((t - 1.95) / .3, 0, 1)));
    if (t > 0) me.can = h > .1 ? 1 : 0; hand.set(.66, .92, .62);
    can.position.lerpVectors(REST, hand, h); can.position.y += Math.sin(h * Math.PI) * .25; can.rotation.set(0, 2.5 + (2.43 - 2.5) * h, -.62 * tilt, 'YXZ');
    const on = t > .7 && t < 2.15; drops.visible = t > .7 && t < 2.6;
    if (drops.visible) { can.updateMatrix(); v.set(.4, .33, 0).applyMatrix4(can.matrix); for (let i = 0; i < ND; i++) { const c = (t * 2.3 + i / ND) % 1, born = t - c / 2.3, ok = born > .7 && born < 2.1; const an = i * 2.4, r = .03 + (i % 5) * .035, tx = Math.cos(an) * r * 1.4, tz = Math.sin(an) * r * 1.4; O.position.set(v.x + (tx - v.x) * c + Math.cos(an) * .02, v.y + (SOIL + .03 - v.y) * c * c, v.z + (tz - v.z) * c); O.scale.set(ok ? 1 : 0, ok ? 1.7 : 0, ok ? 1 : 0); O.updateMatrix(); drops.setMatrixAt(i, O.matrix); } drops.instanceMatrix.needsUpdate = true; }
    if (on && plant) plant.rotation.z = Math.sin(t * 24) * .012; else if (plant) plant.rotation.z = 0;
    if (t > .8) wetK = Math.max(wetK, cl((t - .8) / 1, 0, 1));
  }
  let wetK = 0, P = null;
  /* 長大的那一下：縮一下 → 彈開成新的樣子 */
  function pop(to) { P = { t: 0, to }; }

  /* 說話 */
  let say = null, sayT = 0, cool = 0, last = -1;
  function speak(p, text) { if (say) { scene.remove(say); say.material.map.dispose(); say.material.dispose(); } say = new Sprite(new SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, map: C.bubble(text) })); say.renderOrder = 31; say.userData.p = p; scene.add(say); sayT = 3.6; }
  const line = () => { let i = Math.floor(Math.random() * LINES.length); if (i === last) i = (i + 1) % LINES.length; last = i; const h = C.hour(); return i === 3 && h > 10 ? LINES[0] : LINES[i]; };
  const open = () => !!pot() && stage() === 3 && pot().s >= 3;
  /* 哪一位鄰居來看花：每兩小時換一位，晚上沒有人 */
  const guest = () => { const h = C.hour(); if (!open() || h < 6 || h >= 20) return null; const k = hash(day() + ':pot:' + (h >> 1)); if (k % 10 > 7) return null; for (let i = 0; i < C.ids.length; i++) { const id = C.ids[((k >>> 8) + i) % C.ids.length]; if (!C.taken(id)) return id; } return null; };

  function update(dt, cam) {
    if (dead) return; const dm = Math.hypot(me.x - X, me.z - Z);
    if (A) tick(dt * (api.slow || 1));
    else {
      const p = pot(), s = grown();
      if (P) { P.t += dt; const k = P.t / .22; if (k < 1) plant.scale.set(SCALE * (1 + .1 * k), SCALE * (1 - .3 * k), SCALE * (1 + .1 * k)); else { if (!P.sw) { P.sw = 1; show(P.to); burst(); } const q = cl((P.t - .22) / .75, 0, 1), y = q >= 1 ? 1 : back(q); plant.scale.set(SCALE * (.86 + .14 * y), SCALE * (.55 + .45 * y), SCALE * (.86 + .14 * y)); if (q >= 1) P = null; } }
      else if (p && C.own && s > (p.s || 0)) { if (!shown) show(p.s || 0); if (dm < 7.5 && C.ready()) { p.s = s; if (s === 3) p.b = day(); C.save(); C.toast(NEWS[s]); pop(s); C.changed(); } }
      else show(stage());
      const w = p && p.w === day() ? 1 : 0; wetK += (w - wetK) * Math.min(1, dt * 2);
    }
    wet.material.opacity = wetK * .34;
    if (sparkT < 1.5) { sparkT += dt; spark.forEach((s, i) => { const q = cl(sparkT / 1.3 - (i % 3) * .08, 0, 1), an = i * 2.4; s.visible = q > 0 && q < 1; const r = .25 + q * .55; s.position.set(Math.cos(an) * r, .75 + (i % 4) * .28 + q * .5, Math.sin(an) * r); const z = Math.sin(q * Math.PI) * .42; s.scale.set(z + .001, z + .001, 1); }); } else if (spark[0].visible || spark[8].visible) spark.forEach(s => { s.visible = false; });
    cool -= dt; const w = guest(), p = w && C.who(w); if (p && !p.gone && cool <= 0 && dm < 5 && !A && !P && C.ready()) { cool = 40; speak(p, line()); }
    if (say) { sayT -= dt; const q = say.userData.p; say.visible = sayT > 0 && !q.gone; if (say.visible) { const d = Math.max(7, Math.hypot(q.x - cam.x, cam.y - 1, q.z - cam.z)), s = d * .27, k = Math.min(1, (3.6 - sayT) * 8, sayT * 6); say.scale.set(s * k + .001, s * .2625 * k + .001, 1); say.position.set(q.x, q.y + q.h + s * .13 + .12, q.z); } }
  }
  /* 說話時把他平常的「…」泡泡收起來 */
  const late = () => { if (say && say.visible && say.userData.p.bub) say.userData.p.bub.visible = false; };
  /* 靠近時的按鈕 */
  function near() {
    if (!C.own || A || P || C.carded()) return null; if (Math.hypot(me.x - X, me.z - Z) > 1.9) return null; const p = pot();
    if (!p) return { label: ['grass', '種花'], fn: pick }; if (p.w !== day()) return { label: ['water', '澆水'], fn: () => begin('water') };
    return p.s >= 3 ? { label: ['grass', '種新的'], fn: pick } : null;
  }
  function pick() { C.card('朝顏的種子', pot() ? '現在這盆會換掉' : '第 6 天開花，早上開得最漂亮', '想種哪一種顏色？', SEEDS.map(([k, n]) => `<button class="h3n" type="button" data-seed="${k}"><i style="display:inline-block;width:16px;height:16px;border-radius:50%;vertical-align:-2px;margin-right:6px;background:${HUES[k].limb};box-shadow:inset 0 0 0 3px ${HUES[k].edge}"></i>${n}</button>`).join('')); }
  const onSeed = e => { const b = e.target.closest('[data-seed]'); if (b && C.root.contains(b)) sow(b.dataset.seed); }; C.root.addEventListener('click', onSeed);
  if (!C.own && !pot()) g.visible = false;
  show(pot() ? (C.own && grown() > (pot().s || 0) ? pot().s || 0 : stage()) : -1);
  const api = { update, late, near, guest, open, line, speak, x: X, z: Z, get busy() { return !!A; }, who() { const w = guest(), p = w && C.who(w); return p ? { id: w, d: +Math.hypot(p.x - X, p.z - Z).toFixed(1), gone: !!p.gone, vis: p.grp.visible } : null; }, probe: () => ({ st: stage(), grown: grown(), shown, busy: A && A.kind, at: A ? +A.t.toFixed(2) : 0, pop: !!P, pot: pot(), guest: guest(), tris: plant.userData.tris, say: !!(say && say.visible) }), dispose() { dead = true; C.root.removeEventListener('click', onSeed); } };
  return api;
}
