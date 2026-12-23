/* 營火旁自己動手的三件事（2026/12/23 作者選的）：烤糰子、丟木柴、拍合照
   - 烤糰子：坐在營火旁才能烤；顏色自己看，白 → 金黃 → 焦褐 → 焦黑 → 著火，什麼時候吃自己決定
   - 丟木柴：木柴從手上丟出去、落進火裡噴火星，火變大、糰子熟更快；丟太多會「轟」一聲，大家嚇一跳
   - 拍合照：倒數三秒，鏡頭轉到大家前面，拍完交給 index.html 做成相片
   真實構造（木柴）：一段圓木劈成四分之一，外側是粗糙深色樹皮，兩個劈開的平面是淺色木紋，兩端看得到年輪；燒久了從外面開始變黑、發紅、縮小。 */
import { Group, Mesh, BufferGeometry, BufferAttribute, Points, MeshStandardMaterial, ShaderMaterial, AdditiveBlending, Color, Vector3 } from 'three';

/* 三件事各自的開關（各自一個 commit，要拿掉哪個就關哪個） */
const ON = {
  dango: true,
  wood: true,
  photo: true,
};
export const FUNCSS = `.i3camp{position:absolute;left:50%;bottom:max(14px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));transform:translateX(-50%);display:none;gap:10px;z-index:4;width:max-content;max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center}
.i3camp.on{display:flex}.i3cb{display:flex;align-items:center;gap:7px;border:3px solid #3a2a1a;border-radius:999px;background:#fff8ea;color:#3a2a1a;font:inherit;font-weight:900;font-size:17px;min-height:50px;padding:0 18px;box-shadow:0 4px 0 #0004;white-space:nowrap;cursor:pointer}
.i3cb:active{transform:translateY(3px);box-shadow:0 1px 0 #0004}.i3cb.hot{background:#ffd98a}.i3cb.bad{background:#ffb199}.i3cb i{display:flex}.i3cb i b{width:15px;height:15px;border-radius:50%;margin-left:-3px;border:2px solid #3a2a1a}
.i3cnt{position:absolute;inset:0;display:flex;align-items:flex-start;padding-top:10px;box-sizing:border-box;justify-content:center;font-weight:900;font-size:84px;color:#fff;text-shadow:0 4px 0 #3a2a1a,0 0 24px #0009;z-index:40;pointer-events:none}
.i3flash{position:absolute;inset:0;background:#fff;z-index:41;pointer-events:none;transition:opacity .55s}
.i3shot>*:not(canvas):not(.i3cnt):not(.i3flash){visibility:hidden!important}`;

function firewood() {
  const L = .62, R = .15, NL = 6, NA = 7, pos = [], col = [], idx = [], c = new Color(), rnd = i => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
  const v = (x, y, z, a, b, k) => { c.set(a).lerp(new Color(b), k); pos.push(x, y, z); col.push(c.r, c.g, c.b); return pos.length / 3 - 1; }, quad = (a, b, d, e) => idx.push(a, b, d, b, e, d);
  /* 樹皮：四分之一圓弧，凹凸不平 */
  const bark = []; for (let i = 0; i <= NL; i++) { const row = []; for (let j = 0; j <= NA; j++) { const a = j / NA * Math.PI / 2, q = R * (1 + (rnd(i * 13 + j) - .5) * .16 + (j % 2 ? .05 : -.03)); row.push(v((i / NL - .5) * L, Math.sin(a) * q - R * .42, Math.cos(a) * q - R * .42, '#4a3324', '#2c1c12', rnd(i * 7 + j * 3))); } bark.push(row); }
  for (let i = 0; i < NL; i++) for (let j = 0; j < NA; j++) quad(bark[i][j], bark[i + 1][j], bark[i][j + 1], bark[i + 1][j + 1]);
  /* 兩個劈開的平面：順著長度的木紋 */
  for (const s of [0, 1]) { const rows = []; for (let i = 0; i <= NL; i++) { const row = []; for (let j = 0; j <= 5; j++) { const q = j / 5 * R, n = (rnd(i * 5 + j * 11 + s) - .5) * .012, x = (i / NL - .5) * L; row.push(s ? v(x, q - R * .42, n - R * .42, '#d8ac72', '#a97743', j % 2 ? .8 : rnd(j + i) * .3) : v(x, n - R * .42, q - R * .42, '#d8ac72', '#a97743', j % 2 ? .8 : rnd(j * 3 + i) * .3)); } rows.push(row); } for (let i = 0; i < NL; i++) for (let j = 0; j < 5; j++) quad(rows[i][j], rows[i + 1][j], rows[i][j + 1], rows[i + 1][j + 1]); }
  /* 兩端年輪 */
  for (const e of [-1, 1]) { const x = e * L / 2, ring = [0, .3, .5, .7, .86, 1].map((k, n) => Array.from({ length: NA + 1 }, (_, j) => { const a = j / NA * Math.PI / 2; return v(x, Math.sin(a) * R * k - R * .42, Math.cos(a) * R * k - R * .42, n % 2 ? '#b98650' : '#e0b880', '#6b4526', n === 5 ? .9 : 0); })); for (let n = 0; n < 5; n++) for (let j = 0; j < NA; j++) quad(ring[n][j], ring[n + 1][j], ring[n][j + 1], ring[n + 1][j + 1]); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* C：{ root, scene, me, H, camp, seat(), sitOn(st), standUp(), toast, busy(), snap(cb, cam), canShoot } */
export function makeCampFun(C) {
  const { scene, me, camp } = C, F = camp.F, gy = C.H(F.x, F.z), bar = document.createElement('div'); bar.className = 'i3camp'; C.root.appendChild(bar);
  const mk = (k, h) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'i3cb'; b.dataset.i3 = 'cf' + k; b.innerHTML = h; bar.appendChild(b); return b; };
  const bD = mk('dango', ''), bW = mk('wood', '🪵 丟木柴'), bP = mk('photo', '📷 拍合照');
  const bU = mk('up', '🧍 起來'); let dLab = '', shot = null;
  /* ── 丟木柴 ── */
  const WG = firewood(), logs = [], fly = []; let cool = 0, boom = 0, size = 1;
  const BN = 130, bs = new Float32Array(BN * 3), BU = { uB: { value: 9 }, uK: { value: 1 } }; for (let i = 0; i < BN; i++) { const a = Math.random() * 6.28, r = Math.pow(Math.random(), 1.6) * 1.25; bs[i * 3] = Math.cos(a) * r; bs[i * 3 + 1] = 1.6 + Math.random() * 4.2; bs[i * 3 + 2] = Math.sin(a) * r; }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(bs, 3));
  const burstP = new Points(bg, new ShaderMaterial({ uniforms: BU, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: 'uniform float uB; uniform float uK; varying float vA; varying float vL; void main(){ float l = .9 + fract(position.y * 7.3) * .8; float t = uB; vec3 p = position * t * uK; p.y -= 2.3 * t * t; p.x += sin(t * 7. + position.z * 9.) * .07 * t; vL = clamp(t / l, 0., 1.); p.y += .5; vA = step(t, l) * (1. - t / l); vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(9., (9. + pow(fract(position.x * 9.1), 3.) * 34.) * (1. - vL * .55) / -m.z); }',
    fragmentShader: 'varying float vA; varying float vL; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(mix(vec3(1., .62, .2), vec3(1., .16, .02), vL) * vA * (1. - d * 2.) * 3., 1.); }' })); burstP.position.set(F.x, gy, F.z); burstP.frustumCulled = false; burstP.visible = false; scene.add(burstP);
  const burst = k => { BU.uB.value = 0; BU.uK.value = k; };
  function toss() {
    if (cool > 0) return; cool = .55; const m = new MeshStandardMaterial({ vertexColors: true, roughness: .92, emissive: new Color('#ff4a10'), emissiveIntensity: 0, side: 2 }), uC = { value: 0 }, o = new Mesh(WG, m);
    /* 燒起來：從表面一塊塊變焦黑，焦黑的邊緣透出紅光 */
    m.onBeforeCompile = h => { h.uniforms.uC = uC; h.vertexShader = 'varying vec3 vP;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position;'); h.fragmentShader = 'varying vec3 vP; uniform float uC;\n' + h.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat q = sin(vP.x * 34. + sin(vP.y * 52. + vP.z * 31.) * 1.7) * .5 + sin(vP.z * 47. + vP.y * 39. + vP.x * 13.) * .5; float ch = smoothstep(-.35, .35, q + uC * 3.2 - 1.3); diffuseColor.rgb *= mix(1., .07, ch); totalEmissiveRadiance *= ch * (1. - ch) * 5. + ch * .12;'); }; m.customProgramCacheKey = () => 'campwood'; o.castShadow = true; const q = Math.hypot(F.x - me.x, F.z - me.z) || 1;
    o.scale.setScalar(.82); m.color.setScalar(1.7);   /* 從右手邊丟出去，不會被自己的頭擋住 */
    const ux = (F.x - me.x) / q, uz = (F.z - me.z) / q; o.userData = { t: 0, uC, a: new Vector3(me.x + ux * .4 - uz * .5, me.y + me.h * .42, me.z + uz * .4 + ux * .5), ang: Math.random() * 6.28 }; scene.add(o); fly.push(o); me.hop2 = .35;
  }
  function land(o) {
    const u = o.userData, r = .2; o.position.set(F.x + Math.cos(u.ang) * r, gy + .2 + Math.min(logs.length, 4) * .05, F.z + Math.sin(u.ang) * r); o.rotation.set(0, -u.ang, -.72);   /* 靠著柴堆斜立，上端朝中間 */ u.life = 26 + Math.random() * 5; u.max = u.life; logs.push(o); size += .12;
    if (logs.length >= 6) { boom = 3.2; burst(1.55); camp.crew.forEach((p, i) => { if (p.camp.act === 'sit') { p.hop = 1; p.nod = .9; } }); C.toast('🔥 轟！火太大了啦～'); logs.slice(0, 3).forEach(l => { l.userData.life = Math.min(l.userData.life, 4); }); } else burst(1);
  }
  /* ── 烤糰子 ── */
  let S = null, eat = 0, hold = false, lastSt = null;
  const stage = k => k < .5 ? 0 : k < .88 ? 1 : k < 1.15 ? 2 : 3, TXT = ['還有點生，再烤一下比較好～', '外酥內軟，剛剛好！', '有點焦，但是很香～', '變成黑炭了…大家都笑了'];
  function dango() {
    if (eat > 0) return; if (!C.seat() || !C.seat().camp) { const st = camp.freeSeat(); if (!st) return; C.sitOn(st); }
    if (!S) { S = camp.giveStick(me, C.seat(), 1); S.k = 0; S.st = C.seat(); lastSt = null; return; }
    if (S.k < .12) return; S.res = stage(S.k); eat = 1.7;
  }
  function endStick() { if (S) { camp.dropStick(me); S = null; } eat = 0; me.hold = 0; }
  const css = c => '#' + c.getHexString();
  function label() {
    const s = S ? stage(S.k) : -1, h = !S ? '🍡 烤糰子' : eat > 0 ? '😋 吃…' : `<i>${`<b style="background:${css(camp.cook(S.k))}"></b>`.repeat(3)}</i>吃掉`;
    const key = S ? s + '|' + Math.round(S.k * 24) + '|' + (eat > 0) : '-'; if (key === dLab) return; dLab = key; bD.innerHTML = h; bD.classList.toggle('hot', s === 1); bD.classList.toggle('bad', s >= 2);
  }
  /* ── 拍合照 ── */
  function photo() {
    if (shot) return; const old = { seat: C.seat(), x: me.x, z: me.z }, st = camp.photoSeat(1); if (old.seat) { if (old.seat !== st) C.standUp(); } if (C.seat() !== st) C.sitOn(st); endStick(); me.poseHd = 0;   /* 坐在前面的漂流木、臉轉向鏡頭 */
    const n = document.createElement('div'); n.className = 'i3cnt'; C.root.appendChild(n); C.root.classList.add('i3shot'); shot = { t: 0, n, old, st }; camp.crew.forEach(p => { const s = p.stick; if (s) { s.eat = 0; s.food.forEach(f => { f.visible = true; }); } });
  }
  function endPhoto() { const { n, old, st } = shot; n.remove(); shot = null; C.root.classList.remove('i3shot'); C.standUp(); if (old.seat) C.sitOn(old.seat); else { me.x = old.x; me.z = old.z; me.lx = me.x; me.lz = me.z; } }
  const camPos = new Vector3(F.x + .35, gy + 2.55, F.z + 7.3), camAt = new Vector3(F.x + .05, gy + .86, F.z);

  function act(a) { if (a === 'cfdango') dango(); else if (a === 'cfwood') toss(); else if (a === 'cfphoto') photo(); else if (a === 'cfup') C.standUp(); else return false; return true; }
  function update(dt, t) {
    cool -= dt; const near = Math.hypot(me.x - F.x, me.z - F.z), sat = camp.crew.filter(p => p.camp.act === 'sit').length;
    const on = near < 6.8 && !C.busy(); bar.classList.toggle('on', on); C.root.classList.toggle('i3campon', on); bD.style.display = ON.dango ? '' : 'none'; bW.style.display = ON.wood ? '' : 'none'; bP.style.display = ON.photo && sat ? '' : 'none'; bU.style.display = C.seat() && C.seat().camp ? '' : 'none';
    const cs = C.seat() && C.seat().camp ? C.seat() : null; if (cs !== lastSt) { lastSt = cs; if (cs && !shot) C.look(Math.atan2(cs.x - F.x, cs.z - F.z) + .5, .27, 4.2); }   /* 一坐下鏡頭就轉到肩膀旁邊，自己的頭才不會擋住火和糰子 */
    /* 木柴 */
    for (const o of fly.slice()) { const u = o.userData; u.t += dt / .62; const k = Math.min(1, u.t); o.position.set(u.a.x + (F.x - u.a.x) * k, u.a.y + (gy + .35 - u.a.y) * k + Math.sin(k * Math.PI) * .62, u.a.z + (F.z - u.a.z) * k); o.rotation.set(k * 5, u.ang, k * 7.5); if (k >= 1) { fly.splice(fly.indexOf(o), 1); land(o); } }
    for (const o of logs.slice()) { const u = o.userData; u.life -= dt; const k = 1 - u.life / u.max; o.material.color.setScalar(1.2 - k * .5); u.uC.value = Math.min(1, (u.max - u.life) / 7) * .72 + k * .28; o.material.emissiveIntensity = .75 + Math.sin(t * 5 + u.ang) * .2; o.scale.setScalar(Math.max(.05, Math.min(1, u.life / 5) * (.82 - k * .25))); if (u.life <= 0) { logs.splice(logs.indexOf(o), 1); scene.remove(o); o.material.dispose(); } }
    boom = Math.max(0, boom - dt); const want = 1 + logs.length * .17 + (boom > 0 ? .75 : 0); size += (want - size) * Math.min(1, dt * (want > size ? 6 : 1.4)); camp.setFire(shot ? Math.min(size, 1.12) : size);
    BU.uB.value += dt; burstP.visible = BU.uB.value < 1.8;
    /* 糰子 */
    if (S && (C.seat() !== S.st)) endStick();
    if (S) { me.hold = 1; if (eat > 0) { eat -= dt; const e = 1.7 - eat; S.food[0].visible = e < .35; S.food[1].visible = e < .8; S.food[2].visible = e < 1.25; S.pull = Math.min(1, e * 5); if (eat <= 0) { const r = S.res; endStick(); C.toast((r === 1 ? '😋 ' : r === 3 ? '🖤 ' : '🍡 ') + TXT[r]); if (r === 1) me.joy = 2; if (r === 3) camp.crew.forEach((p, i) => { if (p.camp.act === 'sit') { p.hop = .5 + (i % 2) * .5; p.nod = .9; } }); } }
      else { S.k = Math.min(1.7, S.k + dt / 15 * (.75 + size * .25 + (boom > 0 ? 1.2 : 0))); S.pull = 0; }
      if (S) camp.tickStick(me, t, S.k > 1.32 && eat <= 0); }
    if (me.joy > 0) me.joy -= dt;
    label();
    if (shot) { if (!hold) shot.t += dt; const left = 3 - Math.floor(shot.t); const x = left > 0 ? String(left) : ''; if (shot.n.textContent !== x) shot.n.textContent = x; me.poseHd = 0; if (shot.t > 2.5 && !shot.j) { shot.j = 1; me.joy = 2; camp.crew.forEach((p, i) => { if (i % 2) p.hop = .5; }); }
      if (shot.t > 3.02 && !shot.done) { shot.done = 1; C.snap(cv => { const f = document.createElement('div'); f.className = 'i3flash'; C.root.appendChild(f); requestAnimationFrame(() => { f.style.opacity = 0; }); setTimeout(() => f.remove(), 700); endPhoto(); C.photo(cv, sat + 1); }); } }
  }
  return { act, update, cam: () => shot ? { pos: camPos, at: camAt } : null, shooting: () => !!shot, get dead() { return 0; }, info: () => ({ k: S ? +S.k.toFixed(2) : null, eat: +eat.toFixed(2), logs: logs.length, size: +size.toFixed(2), shot: !!shot, bar: bar.classList.contains('on') }), test: { k(v) { if (S) S.k = v; }, cam(a, b) { camPos.set(F.x + a[0], gy + a[1], F.z + a[2]); camAt.set(F.x + b[0], gy + b[1], F.z + b[2]); }, hold(v) { hold = v; }, seat(i) { me.x = 0; C.sitOn(camp.photoSeat(i)); me.poseHd = 0; } } };
}
