/* 第一人稱釣魚（2026/12/26 Harry 看樣圖後「都做吧」）：碼頭和睡蓮池共用。
   拖曳瞄準，拋出後可自由環顧→ 按住集力、放開甩竿 → 等魚 → 咬餌快按 → 按住往右、放開往左，讓指針留在綠色區 → 魚舉到眼前，收進魚簍或放回去。
   竿子、浮標、線、水花、海鷗的模型都在這裡；魚在 fishmodels.js，釣到才做、看完就釋放。魚種、機率、收購價在 life.js，不在這裡改。
   F.st：ready → charge → cast → wait → bite → reel → leap → catch（或 lost → ready） */
import { Group, Mesh, InstancedMesh, Object3D, BufferGeometry, Float32BufferAttribute, MeshLambertMaterial, MeshBasicMaterial, TorusGeometry, SphereGeometry, CylinderGeometry, PlaneGeometry, LatheGeometry, CanvasTexture, SRGBColorSpace, DoubleSide, Vector3, Vector2, Quaternion, Color, Matrix4 } from 'three';
import { makeFish } from './fishmodels.js';
import { fishSound } from './fishsound.js';
const V = (x, y, z) => new Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, rnd = (a, b) => a + Math.random() * (b - a), ease = k => k * k * (3 - 2 * k);

/* ── 竿：竹節微凸、紅線纏繞、金屬導環，越往尾端越細；受力時尾端先彎 ── */
const N = 60, M = 12, GRIP = V(.34, -.62, -1.02), TIP = V(.2, .98, -3), UP = V(0, 1, 0);
function rodPts(bend, tilt, sway) { const d = TIP.clone().sub(GRIP).applyAxisAngle(V(1, 0, 0), tilt).applyAxisAngle(V(0, 0, 1), sway), out = []; for (let i = 0; i <= N; i++) { const k = i / N, q = Math.pow(k, 2.6) * bend, e = Math.pow(k, 7) * bend; out.push(GRIP.clone().addScaledVector(d, k).add(V(-.42 * q - .2 * e, -.42 * q - .32 * e, -.1 * q))); } return out; }
function rodMesh() {
  const g = new BufferGeometry(), pos = new Float32Array((N + 1) * M * 3), col = [], ix = [], c = new Color(), R = [], nodes = [.1, .24, .37, .49, .6, .7, .79, .87, .94], wraps = [.17, .31, .43, .55, .66, .76, .85, .92, .985];
  for (let i = 0; i <= N; i++) { const k = i / N; let r = .034 * (1 - k) + .0075; const nd = Math.min(...nodes.map(n => Math.abs(n - k))), w = wraps.some(n => Math.abs(n - k) < .0095); if (nd < .009) r *= 1.16; if (w) r *= 1.12; R.push(r);
    for (let j = 0; j < M; j++) { c.set(w ? '#a8322a' : nd < .009 ? '#6d4a22' : (i * 7 + j * 3) % 11 < 3 ? '#b98a47' : '#c99b55'); if (k > .8 && !w) c.multiplyScalar(.86); col.push(c.r, c.g, c.b); if (i < N) { const a = i * M + j, b = i * M + (j + 1) % M; ix.push(a, b, a + M, b, b + M, a + M); } } }
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(new Float32Array(pos.length), 3)); g.setAttribute('color', new Float32BufferAttribute(col, 3)); g.setIndex(ix);
  const m = new Mesh(g, new MeshLambertMaterial({ vertexColors: true, emissive: '#3a2610', emissiveIntensity: .35 })); m.frustumCulled = false; const rm = new MeshLambertMaterial({ color: '#d9d4c4' }), rings = wraps.map((k, i) => { const r = new Mesh(new TorusGeometry(.034 - i * .0026, .0045, 6, 16), rm); m.add(r); return r; });
  const t = V(), u = V(), v = V(), side = V(1, 0, .1).normalize(), zz = V(0, 0, 1);
  m.userData.set = (b, tilt, sway) => { const P = rodPts(b, tilt, sway), pa = g.attributes.position, na = g.attributes.normal;
    const fr = i => { t.copy(P[Math.min(N, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize(); u.copy(side).addScaledVector(t, -side.dot(t)).normalize(); v.crossVectors(t, u); };
    for (let i = 0; i <= N; i++) { fr(i); for (let j = 0; j < M; j++) { const a = j / M * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), n = i * M + j, nx = u.x * x + v.x * y, ny = u.y * x + v.y * y, nz = u.z * x + v.z * y; na.setXYZ(n, nx, ny, nz); pa.setXYZ(n, P[i].x + nx * R[i], P[i].y + ny * R[i], P[i].z + nz * R[i]); } }
    pa.needsUpdate = na.needsUpdate = true; rings.forEach((r, i) => { const n = Math.round(wraps[i] * N); fr(n); r.position.copy(P[n]).addScaledVector(u, -(R[n] + .03 - i * .0024)); r.quaternion.setFromUnitVectors(zz, t); }); return P[N]; };
  return m;
}
/* ── 海鷗：白身灰翼黑翼尖，翅膀兩節 ── */
function gull() {
  const g = new Group(), w = new MeshLambertMaterial({ color: '#fdfbf4', emissive: '#8f979c', emissiveIntensity: .45 }), gr = new MeshLambertMaterial({ color: '#a9b6c0', emissive: '#6f7a84', emissiveIntensity: .4, side: DoubleSide }), bk = new MeshLambertMaterial({ color: '#3a3f48', side: DoubleSide }), or = new MeshLambertMaterial({ color: '#eaa23c', emissive: '#8a5a1a', emissiveIntensity: .4 });
  const b = new Mesh(new LatheGeometry([[0, -.62], [.05, -.6], [.1, -.42], [.15, -.12], [.15, .12], [.1, .32], [.095, .42], [.1, .5], [.06, .58], [0, .6]].map(p => new Vector2(...p)), 14), w); b.rotation.x = Math.PI / 2; g.add(b);
  const bl = new Mesh(new CylinderGeometry(.012, .035, .16, 7), or); bl.rotation.x = Math.PI / 2; bl.position.set(0, -.01, .66); g.add(bl); for (const s of [1, -1]) { const e = new Mesh(new SphereGeometry(.016, 6, 5), bk); e.position.set(s * .078, .03, .5); g.add(e); }
  const quad = (p, m) => { const q = new BufferGeometry(), a = []; for (let i = 1; i < p.length - 1; i++) a.push(...p[0], ...p[i], ...p[i + 1]); q.setAttribute('position', new Float32BufferAttribute(a, 3)); q.computeVertexNormals(); return new Mesh(q, m); };
  g.add(quad([[-.05, 0, -.5], [.05, 0, -.5], [.14, 0, -.8], [0, 0, -.76], [-.14, 0, -.8]], w));
  const ws = [1, -1].map(s => { const a = new Group(), o = new Group(); a.position.set(s * .1, .05, .05); a.add(quad([[0, 0, .2], [s * .5, .02, .24], [s * .56, .02, -.06], [0, 0, -.18]], gr)); o.position.set(s * .53, .02, .09); o.add(quad([[0, 0, .15], [s * .4, 0, .02], [s * .52, 0, -.12], [0, 0, -.15]], gr), quad([[s * .4, .003, .02], [s * .72, 0, -.24], [s * .4, .003, -.13]], bk)); a.add(o); g.add(a); return [a, o, s]; });
  g.userData.flap = (t, k) => ws.forEach(([a, o, s]) => { a.rotation.z = s * (Math.sin(t * 7) * .5 * k + .13); o.rotation.z = s * (Math.sin(t * 7 - .9) * .5 * k - .2); }); return g;
}
function foamTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 150; i++) { const a = i * 2.399, r = 20 + (i * 37 % 34) + (i % 7) * 1.4; x.fillStyle = `rgba(255,255,255,${.16 + (i % 5) * .1})`; x.beginPath(); x.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2 + (i * 13 % 6), 0, 7); x.fill(); } const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t; }

const CSS = `
.fv{position:absolute;inset:0;z-index:9;display:none;color:#4a4034;font-weight:700;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.fv.on{display:block}
.fv>*{position:absolute;box-sizing:border-box;box-shadow:0 2px 10px #5a402040;background:#fbf4e4f2;transition:opacity .2s}
.fv>.off{opacity:0;pointer-events:none}
.fv .fvp{left:max(20px,var(--sa-left,env(safe-area-inset-left,0px)));top:max(18px,var(--sa-top,env(safe-area-inset-top,0px)));border-radius:999px;padding:9px 22px;font-size:18px;white-space:nowrap}
.fv .fvp.mid{left:50%;transform:translateX(-50%)}
.fv .fvp em{font-style:normal;color:#b4552c;margin-left:10px}
.fv .fvp.hey{background:#efc981;font-size:22px}
.fv .fvc{left:max(20px,var(--sa-left,env(safe-area-inset-left,0px)));top:max(18px,var(--sa-top,env(safe-area-inset-top,0px)));width:276px;border-radius:18px;padding:10px 16px 12px}
.fv .hd{display:flex;justify-content:space-between;align-items:baseline;font-size:16px;white-space:nowrap}.fv .hd b{font-size:20px;color:#b4552c}
.fv .tr{position:relative;height:18px;border-radius:9px;background:#d9cdb4;margin:7px 0 6px}
.fv .tr i{position:absolute;top:0;bottom:0;border-radius:9px;background:#8dbb6a}.fv .tr u{position:absolute;top:-4px;bottom:-4px;width:8px;margin-left:-6px;border-radius:5px;background:#fff;border:2px solid #4a4034;box-sizing:content-box}
.fv .bad .tr u{background:#e0603c}.fv .bad .hd span{color:#c0452a}
.fv .pr{height:6px;border-radius:3px;background:#d9cdb4;overflow:hidden}.fv .pr i{display:block;height:100%;background:#6fb0c4}
.fv .fvw .pr{height:14px;border-radius:7px;margin-top:6px}.fv .fvw .pr i{background:#e0a24a}
.fv button{border:0;color:#4a4034;font:inherit;font-weight:700;cursor:pointer;touch-action:none}
.fv .fvb{right:max(24px,var(--sa-right,env(safe-area-inset-right,0px)));bottom:max(22px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));width:122px;height:122px;border-radius:50%;font-size:22px;line-height:1.25;padding:0;white-space:pre-line}.fv .fvb.h{background:#efc981;transform:scale(.95)}.fv .fvb.hey{background:#efc981;animation:fvhey .28s infinite alternate}@keyframes fvhey{to{transform:scale(1.09)}}
.fv .fvq{left:max(20px,var(--sa-left,env(safe-area-inset-left,0px)));bottom:max(22px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));border-radius:999px;padding:0 22px;min-height:50px;font-size:17px}
.fv .fvk{right:max(24px,var(--sa-right,env(safe-area-inset-right,0px)));bottom:max(22px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));border-radius:999px;padding:0 26px;min-height:54px;font-size:19px;background:#efc981}
.lf-fv .i3hud,.lf-fv .i3joy,.lf-fv .i3info,.lf-fv .i3dock,.lf-fv .h3top,.lf-fv .twtop,.lf-fv .i3door{display:none!important}`;

/* o：scene, camera, root, env, life（roll／caught／keep）, hour() */
export function makeFishing({ scene, camera, root, env, life, sound }) {
  const snd = fishSound(sound);
  if (!document.getElementById('fvcss')) { const s = document.createElement('style'); s.id = 'fvcss'; s.textContent = CSS; document.head.appendChild(s); }
  const el = document.createElement('div'); el.className = 'fv'; el.innerHTML = '<div class="fvp off"></div><div class="fvc fvw off"><div class="hd"><span>集力</span><b></b></div><div class="pr"><i></i></div></div><div class="fvc fvr off"><div class="hd"><span></span><b></b></div><div class="tr"><i></i><u></u></div><div class="pr"><i></i></div></div><button type="button" class="fvq off">收竿</button><button type="button" class="fvb off"></button><button type="button" class="fvk off">收進魚簍</button>'; root.appendChild(el);
  const $ = q => el.querySelector(q), pill = $('.fvp'), pw = $('.fvw'), pr = $('.fvr'), btn = $('.fvb'), quit = $('.fvq'), keep = $('.fvk'), show = (e, on) => e.classList.toggle('off', !on), txt = (e, s) => { if (e._s !== s) { e._s = s; e.textContent = s; } };
  let A = null, F = null, K = 0, closing = false;   // A 這次站的位置、F 狀態、K 鏡頭過場 0～1

  let G = null;   // 模型第一次甩竿才做
  function build() {
    const rig = new Group(), rm = rodMesh(); rig.add(rm); rig.visible = false; scene.add(rig);
    const lg = new BufferGeometry(); lg.setAttribute('position', new Float32BufferAttribute(new Float32Array(25 * 6), 3)); { const q = []; for (let i = 0; i < 24; i++) { const a = i * 2; q.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } lg.setIndex(q); } const line = new Mesh(lg, new MeshBasicMaterial({ color: '#fffaf0', transparent: true, opacity: .9, side: DoubleSide, depthWrite: false })); line.frustumCulled = false; line.renderOrder = 5; scene.add(line);
    const L = c => new MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .25 }), fl = new Group(), pf = (a, b) => new LatheGeometry(Array.from({ length: 9 }, (_, i) => { const t = a + (b - a) * i / 8; return new Vector2(Math.max(.001, Math.cos(t) * .2), Math.sin(t) * .22); }), 22); fl.add(new Mesh(pf(0, Math.PI / 2), L('#d8392c')), new Mesh(pf(-Math.PI / 2, 0), L('#fff8ea'))); const s = new Mesh(new CylinderGeometry(.022, .028, .42, 8), L('#e8b04a')); s.position.y = .4; fl.add(s); scene.add(fl);
    const ft = foamTex(), rip = [0, 1, 2, 3].map(() => { const m = new Mesh(new PlaneGeometry(2, 2), new MeshBasicMaterial({ map: ft, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide })); m.rotation.x = -Math.PI / 2; m.renderOrder = 4; scene.add(m); return m; });
    const dr = new InstancedMesh(new SphereGeometry(1, 7, 5), new MeshBasicMaterial({ color: '#f2fbfc', transparent: true, opacity: .88 }), 56); dr.frustumCulled = false; scene.add(dr); const D = Array.from({ length: 56 }, () => ({ a: 0, p: V(), v: V(), s: 0 }));
    const birds = [0, 1, 2].map(() => { const b = gull(); b.scale.setScalar(1.45); b.traverse(o => { if (o.material) o.material.fog = false; }); b.visible = false; scene.add(b); return b; });
    G = { rig, rm, line, lg, fl, rip, dr, D, birds, fish: null }; [line, fl, dr, ...rip].forEach(m => m.visible = false);
    try { env && env.prepMats && env.prepMats(rig); } catch (_) { }
  }
  const o3 = new Object3D(), tmp = V(), rt = V(), down = V(0, -1, 0);
  function splash(p, n, pow) { let c = 0; for (const d of G.D) { if (d.a > 0) continue; const a = Math.random() * 6.283, r = Math.random(); d.a = 1; d.p.set(p.x + Math.cos(a) * .12, p.y + .02, p.z + Math.sin(a) * .12); d.v.set(Math.cos(a) * pow * (.25 + r * .5), pow * (.75 + Math.random() * .8), Math.sin(a) * pow * (.25 + r * .5)); d.s = rnd(.03, .085) * (A.pond ? .75 : 1); if (++c >= n) break; } }
  let ripI = 0; function ripple(p, s) { const m = G.rip[ripI++ % 4]; m.userData.k = 0; m.userData.s = s; m.position.set(p.x, A.wy + .045 + (ripI % 4) * .004, p.z); m.rotation.z = Math.random() * 6; }

  /* ── 介面 ── */
  function say(s, hey, mid, em) { const k = s + '|' + (em || ''); if (pill._k !== k) { pill._k = k; pill.textContent = s; if (em) { const e = document.createElement('em'); e.textContent = em; pill.appendChild(e); } } pill.classList.toggle('hey', !!hey); pill.classList.toggle('mid', !!mid); show(pill, !!s); }
  function ui() { const s = F ? F.st : ''; show(pw, s === 'charge'); show(pr, s === 'reel'); const big = ['ready', 'charge', 'wait', 'bite', 'reel', 'lost'].includes(s); show(btn, big); btn.classList.toggle('h', s === 'charge' || s === 'reel' && F.hold); btn.classList.toggle('hey', s === 'bite'); txt(btn, { ready: '按住\n甩竿', charge: '放開\n甩出去', wait: '等魚\n咬餌', bite: '拉！', reel: '按住\n收線', lost: '再甩\n一竿' }[s] || ''); show(quit, ['ready', 'wait', 'reel', 'lost', 'catch'].includes(s) && !(s === 'catch' && F.junk)); txt(quit, s === 'catch' ? (A.pond ? '放回池裡' : '放回海裡') : s === 'reel' ? '放棄' : '收竿'); show(keep, s === 'catch'); txt(keep, F && F.junk ? '丟進垃圾桶' : '收進魚簍'); }
  function go(st, m = {}) { F = Object.assign(F || {}, { st, t: 0 }, m); ui(); }
  const ready = () => {
    A.yaw=clamp(Math.atan2(Math.sin(A.yaw),Math.cos(A.yaw)),A.pond?-.52:-1.14,A.pond?.52:1.14);
    A.dir.copy(A.base).applyAxisAngle(UP,A.yaw); A.view.copy(A.dir);
    go('ready', { hold: false, p: 0, f: null, junk: null }); say('滑動畫面瞄準，按住越久甩得越遠'); };
  const lose = (s, snap) => { snap ? snd.snap() : snd.lost(); splash(G.fl.position, 10, 1.6); go('lost', { hold: false }); say(s); };

  function press() {
    if (!F || closing || K < .6) return; const s = F.st;
    if (s === 'ready') { go('charge', { hold: true, p: 0 }); say(''); snd.charge(); }
    else if (s === 'wait') lose('太早拉了，魚被嚇跑了');
    else if (s === 'bite') hook();
    else if (s === 'reel') { F.hold = true; ui(); }
    else if (s === 'lost') ready();
  }
  function release() { if (!F) return; if (F.st === 'charge') { go('cast', { hold: false, from: null }); snd.cast(F.p); } else if (F.hold) { F.hold = false; ui(); } }
  function hook() { const r = life.roll(A.pond, F.pw); F.f = r; F.junk = r.junk || null; const far = A.pond ? lerp(4, 9, F.pw) : lerp(8, 28, F.pw); go('reel', { hold: true, d: far, d0: far, m: 42, v: 0, c: 46, ct: 46, nx: 1.2, str: 0, grace: 1.1 }); say(''); snd.hook(); splash(G.fl.position, 16, 2.4); ripple(G.fl.position, 1.6); }
  function landed() { const r = F.f; F.res = life.caught(r); if (G.fish) drop(); G.fish = makeFish(r.k); G.fish.scale.setScalar(.01); G.rig.add(G.fish); splash(G.fl.position, 40, 3.2); ripple(G.fl.position, 2.4); ripple(G.fl.position, 1.5); F.lp = G.fl.position.clone(); go('leap', { hold: false }); say(''); snd.splash(); }
  function drop() { G.rig.remove(G.fish); G.fish.userData.free(); G.fish = null; }
  function shown() { go('catch'); const r = F.f; r.junk ? snd.junk() : snd.catch(F.res.best); if (r.junk) say(r.junk, 0, 1); else say(`釣到${r.n}！`, 0, 1, `${r.cm} 公分${F.res.best ? '　新紀錄！' : ''}`); }
  function take() { if (!F || F.st !== 'catch') return; if (!F.junk) life.keep(F.f); snd.keep(); drop(); ready(); }
  function back() { if (!F || closing) return; if (F.st === 'catch') { if (F.junk) return; go('toss', { lp: G.fish.position.clone() }); say('掰掰～'); return; } if (F.st === 'reel') return lose(F.junk ? '線放掉了' : '把魚放走了'); stop(); }

  let drag=null;
  el.addEventListener('pointerdown',e=>{
    if(!F || closing || drag || e.button!==0 || e.target.closest('button'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove',e=>{
    if(!F || drag?.id!==e.pointerId || closing)return;
    const rate=2.5/Math.max(300,Math.min(el.clientWidth,el.clientHeight));
    A.yaw+=(e.clientX-drag.x)*rate;
    A.pitch=clamp(A.pitch-(e.clientY-drag.y)*rate,-.85,1.16);
    drag.x=e.clientX;drag.y=e.clientY;
    if(F.st==='ready'||F.st==='charge'){
      const limit=A.pond?.52:1.14;
      A.yaw=clamp(A.yaw,-limit,limit);
      A.dir.copy(A.base).applyAxisAngle(UP,A.yaw);
    }
    A.view.copy(A.base).applyAxisAngle(UP,A.yaw);
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])
    el.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null});
  btn.addEventListener('pointerdown', e => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (_) { } press(); });
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) btn.addEventListener(k, release);
  quit.addEventListener('click', back); keep.addEventListener('click', take); el.addEventListener('contextmenu', e => e.preventDefault());
  const kd = e => { if (!F || !(e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape')) return; e.preventDefault(); e.stopPropagation(); if (e.repeat) return; if (e.code === 'Escape') back(); else if (F.st === 'catch') take(); else press(); }, ku = e => { if (F && (e.code === 'Space' || e.code === 'Enter')) release(); }, blur = () => {drag=null;release()};
  document.addEventListener('keydown', kd, true); document.addEventListener('keyup', ku); window.addEventListener('blur', blur);

  /* a：{ eye 眼睛位置, dir 水平朝向（單位向量）, wy 水面高, pitch, pond } */
  function start(a) { if (!G) build(); A = a; A.base=a.dir.clone(); A.view=a.dir.clone(); A.yaw=0; closing = false; K = 0; A.bird = rnd(2, 5); root.classList.add('lf-fv', 'lf-fishing'); el.classList.add('on'); G.rip.forEach(m => { m.userData.k = 1; }); G.D.forEach(d => { d.a = 0; }); F = {}; ready(); }
  function stop() { drag=null; closing = true; if (G.fish) drop(); F = null; ui(); say(''); }
  function end() { A = null; closing = false; K = 0; root.classList.remove('lf-fv', 'lf-fishing'); el.classList.remove('on'); [G.rig, G.line, G.fl, G.dr, ...G.rip, ...G.birds].forEach(m => { m.visible = false; }); camera.fov = 38; camera.updateProjectionMatrix(); }

  /* ── 規則 ── */
  function step(dt) { F.t += dt; const s = F.st;
    if (s === 'charge') { F.p = Math.min(1, F.p + dt / 1.25); $('.fvw .pr i').style.width = F.p * 100 + '%'; txt($('.fvw b'), Math.round(A.pond ? lerp(4, 9, F.p) : lerp(8, 28, F.p)) + ' 公尺'); }
    else if (s === 'cast') { if (F.t > 1.05) { F.pw = F.p; splash(G.fl.position, 14, 1.9); ripple(G.fl.position, 1.3); snd.plop(); const w = rnd(2.2, 6.2); go('wait', { w, nib: w > 3 ? rnd(1.2, w - 1.1) : -1 }); say('等魚上鉤…'); } }
    else if (s === 'wait') { if (F.t > F.w) { go('bite'); snd.bite(); say('魚咬了！快按', 1); splash(G.fl.position, 12, 1.7); ripple(G.fl.position, 1.2); } }
    else if (s === 'bite') { if (F.t > 1.6) lose('慢了一步，魚溜走了'); }
    else if (s === 'reel') { const q = F.f.s, w = 42 - q * 3; F.nx -= dt; if (F.nx <= 0) { F.nx = rnd(1.1, 2.4) - q * .08; F.ct = clamp(F.c + rnd(-1, 1) * (26 + q * 7), w / 2 + 6, 94 - w / 2); if (Math.random() < .5) { splash(G.fl.position, 8 + q * 2, 1.4 + q * .25); snd.fight(q); } }
      F.c += clamp(F.ct - F.c, -1, 1) * Math.min(Math.abs(F.ct - F.c), (13 + q * 5) * dt); F.v = clamp(F.v + (F.hold ? 150 : -135) * dt, -62, 62); F.m += F.v * dt; if (F.m < 0 || F.m > 100) { F.m = clamp(F.m, 0, 100); F.v = 0; }
      const hi = F.m > F.c + w / 2, lo = F.m < F.c - w / 2; F.grace -= dt; const sp = A.pond ? 1.35 : 3.3 - q * .12; F.in = !hi && !lo;
      if (F.in) { F.str = Math.max(0, F.str - 40 * dt); F.d -= sp * dt; } else if (F.grace > 0) { } else if (hi) { F.str += (30 + q * 4) * dt; F.d -= sp * .35 * dt; } else { F.str = Math.max(0, F.str - 15 * dt); F.d += sp * (.5 + q * .07) * dt; }
      snd.reel(dt, F.hold, F.m, hi && F.grace <= 0); pr.classList.toggle('bad', !F.in && F.grace <= 0); txt($('.fvr span'), F.in || F.grace > 0 ? '很好，保持住' : hi ? '太緊了，放開！' : '太鬆了，按住！'); txt($('.fvr b'), `還有 ${Math.max(1, Math.ceil(F.d))} 公尺`); const z = $('.tr i').style; z.left = F.c - w / 2 + '%'; z.width = w + '%'; $('.tr u').style.left = F.m + '%'; $('.fvr .pr i').style.width = clamp(1 - F.d / F.d0, 0, 1) * 100 + '%';
      if (F.d <= .6) landed(); else if (F.str >= 100) lose('啪！拉太緊，線斷了', 1); else if (F.d > F.d0 + (A.pond ? 2.5 : 6)) lose('線太鬆，魚跑掉了'); }
    else if (s === 'leap') { if (F.t > .85) shown(); }
    else if (s === 'toss') { if (F.t > .7) { const p = F.wp || G.fl.position; splash(p, 34, 2.6); ripple(p, 2); snd.toss(); drop(); ready(); } } }

  /* ── 每幀：在原本鏡頭算完之後呼叫；回傳 true 表示鏡頭歸釣魚管 ── */
  const p0 = V(), q0 = new Quaternion(), p1 = V(), q1 = new Quaternion(), look = V(), mm = new Matrix4(), end3 = V(), bpos = V(), right = V(); let lastT = 0, rb = .06, rt2 = 0, rs = 0;
  function cam(dt, t) {
    if (!A) return false; p0.copy(camera.position); q0.copy(camera.quaternion); K = clamp(K + (closing ? -dt / .4 : dt / .55), 0, 1); if (closing && K <= 0) { end(); return false; }
    const k = ease(K), asp = camera.aspect, tall = asp < 1.25, bob = A.pond ? 0 : Math.sin(t * .9) * .018; right.set(-A.dir.z, 0, A.dir.x);
    p1.copy(A.eye); p1.y += bob; look.copy(p1).addScaledVector(A.view, 10); look.y -= Math.tan(A.pitch) * 10; mm.lookAt(p1, look, UP); q1.setFromRotationMatrix(mm); camera.position.lerpVectors(p0, p1, k); camera.quaternion.slerpQuaternions(q0, q1, k); camera.fov = lerp(38, tall ? 64 : 48, k); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const { rig, rm, line, lg, fl, rip, dr, D, birds } = G; if (F && !closing && K >= 1) step(dt); else if (F) F.t += dt; const s = F ? F.st : ''; if (!A) return true;
    rig.position.copy(p1); rig.quaternion.copy(q1); rig.updateMatrixWorld(true); const on = !!F && k > .35; rig.visible = on; const sx = tall ? Math.max(.42, asp * .62) : 1; rm.scale.x = sx;
    /* 竿子：集力往後抬、甩出去往前壓再彈回；收線依拉力彎 */
    let tb = .05 + Math.sin(t * 1.1) * .02, tt = Math.sin(t * .8) * .012, ts = 0; if (s === 'charge') { tt = .1 + ease(F.p) * .5; tb = -.12 * F.p; } else if (s === 'cast') { const q = F.t; tt = q < .2 ? lerp(.1 + ease(F.p) * .5, -.34, ease(q / .2)) : -.34 * Math.exp(-(q - .2) * 5) * Math.cos((q - .2) * 11); tb = q < .2 ? -.35 : .4 * Math.exp(-(q - .2) * 5); } else if (s === 'bite') { tb = .42 + Math.sin(t * 34) * .13; } else if (s === 'wait' && F.nib > 0 && F.t > F.nib && F.t < F.nib + .35) tb = .2 + Math.sin(t * 40) * .06; else if (s === 'reel') { tb = .38 + F.m / 100 * .72 + Math.sin(t * 21) * (.018 + F.m * .0004); ts = Math.sin(t * 1.7) * .05; } else if (s === 'leap' || s === 'catch' || s === 'toss') { tt = .75; tb = .1; }
    const kk = s === 'cast' ? 1 : 1 - Math.exp(-dt * 13); rb += (tb - rb) * kk; rt2 += (tt - rt2) * kk; rs += (ts - rs) * kk; const tip = rm.userData.set(rb, rt2, rs).clone(); tip.x *= sx; tip.applyMatrix4(rig.matrixWorld); rm.visible = !(s === 'catch' || s === 'toss' || s === 'leap' && F.t > .25);
    /* 浮標 */
    const wf = p => A.pond ? lerp(3.6, A.far, p) : lerp(8.5, 18, p), lat = p => (A.pond ? -.35 : -.9) - p * .5; const at = (d, l) => bpos.copy(A.eye).addScaledVector(A.dir, d).addScaledVector(right, l).setY(A.wy);
    let lineOn = on, sag = .45; fl.visible = on && !['leap', 'catch', 'toss', 'lost'].includes(s);
    if (s === 'ready' || s === 'charge' || s === 'lost') { fl.position.copy(tip); fl.position.y -= .36; fl.position.addScaledVector(right, Math.sin(t * 2.1) * .04); fl.rotation.set(0, 0, Math.sin(t * 2.1) * .12); fl.scale.setScalar(.3); fl.visible = on; sag = 0; }
    else if (s === 'cast') { const q = clamp((F.t - .12) / .93, 0, 1); if (!F.from) F.from = fl.position.clone(); at(wf(F.p), lat(F.p)); if (q > 0) { fl.position.lerpVectors(F.from, bpos, q); fl.position.y += Math.sin(q * Math.PI) * (1.6 + F.p * 1.8); fl.scale.setScalar(lerp(.3, 1.35, q)); } sag = 0; }
    else if (s === 'wait') { at(wf(F.pw), lat(F.pw)); fl.position.copy(bpos); const nb = F.nib > 0 && F.t > F.nib && F.t < F.nib + .3 ? -.1 : 0; if (nb && !F.nd) { F.nd = 1; snd.nibble(); ripple(bpos, .7); } fl.position.y += .05 + Math.sin(t * 2) * .03 + nb; fl.rotation.set(Math.sin(t * 1.4) * .08, 0, Math.sin(t * 1.8) * .1); fl.scale.setScalar(1.35); if (Math.random() < dt * .5) ripple(bpos, .6); }
    else if (s === 'bite') { fl.position.y = A.wy - .24 + Math.sin(t * 24) * .05; if (Math.random() < dt * 5) ripple(fl.position, .9); sag = .05; }
    else if (s === 'reel') { const q = clamp(F.d / F.d0, 0, 1.25), w = Math.sin(t * 1.15) * (A.pond ? .55 : 1.25) * Math.min(1, F.t); at(lerp(A.pond ? 2.9 : 6.6, wf(F.pw), q), lat(F.pw) * q + w); fl.position.lerp(bpos, 1 - Math.exp(-dt * 7)); fl.position.y = A.wy - .05 + Math.sin(t * 13) * .05; fl.rotation.set(.3, 0, .6 + Math.sin(t * 9) * .15); if (Math.random() < dt * (5 + F.f.s)) { splash(fl.position, 5, 1.5 + F.f.s * .2); } if (Math.random() < dt * 3) ripple(fl.position, 1.5 + F.f.s * .15); sag = F.in ? .03 : F.m < F.c ? .7 : 0; }
    if (F) F.wp = s === 'toss' ? F.wp : null; if (s === 'leap' || s === 'catch' || s === 'toss') lineOn = false; if (s === 'wait' && F.t < .05) F.nd = 0;
    line.visible = lineOn; if (lineOn) { const a = lg.attributes.position; end3.copy(fl.position); end3.y += .3 * fl.scale.x; rt.set(1, 0, 0).applyQuaternion(camera.quaternion); for (let i = 0; i <= 24; i++) { const q = i / 24; tmp.lerpVectors(tip, end3, q); tmp.y -= Math.sin(q * Math.PI) * sag; const ww = tmp.distanceTo(camera.position) * .00135; a.setXYZ(i * 2, tmp.x - rt.x * ww, tmp.y, tmp.z - rt.z * ww); a.setXYZ(i * 2 + 1, tmp.x + rt.x * ww, tmp.y, tmp.z + rt.z * ww); } a.needsUpdate = true; }
    /* 魚：從水裡跳到眼前、拿在手上、丟回去 */
    if (G.fish) { const f = G.fish, big = (.74 + .33 * F.f.rel) * ({ iwashi: 1.3, aji: 1.14, saba: 1.12 }[F.f.k] || 1) * (tall ? Math.max(.42, asp * .72) : 1), hx = 0, hy = -.06 + (f.userData.up || 0) * big, hz = -2.75; if (s === 'leap') { const q = ease(clamp(F.t / .85, 0, 1)); rig.worldToLocal(tmp.copy(F.lp)); f.position.set(lerp(tmp.x, hx, q), lerp(tmp.y, hy, q) + Math.sin(q * Math.PI) * 1.1, lerp(tmp.z, hz, q)); f.scale.setScalar(big * lerp(.8, 1, q)); f.rotation.set(.03, -.2 + (1 - q) * 5, -.1 - (1 - q) * 1.6); }
      else if (s === 'catch') { const sh = Math.exp(-F.t * 1.6) * Math.sin(F.t * 22) * .16; f.position.set(hx, hy + Math.sin(t * 1.7) * .02, hz); f.scale.setScalar(big); f.rotation.set(.03 + sh * .4, -.2 + Math.sin(t * .8) * .1 + sh, -.1 + Math.sin(t * 1.3) * .03); }
      else if (s === 'toss') { const q = clamp(F.t / .7, 0, 1); if (!F.wp) F.wp = at(A.pond ? 4 : 8, 0).clone(); rig.worldToLocal(tmp.copy(F.wp)); f.position.set(lerp(hx, tmp.x, q), lerp(hy, tmp.y, q) + Math.sin(q * Math.PI) * 1.2, lerp(hz, tmp.z, q)); f.rotation.set(0, -.2 - q * 2, -.1 - q * 1.3); }
      F.wg = (F.wg || 0) + dt * (s === 'catch' ? .55 + 1.5 * Math.max(0, Math.sin(t * .9)) ** 6 : 2); f.userData.wag(F.wg); }
    /* 水花、漣漪 */
    dr.visible = true; let n = 0; D.forEach((d, i) => { if (d.a > 0) { d.v.y -= 6.2 * dt; d.p.addScaledVector(d.v, dt); if (d.p.y < A.wy) d.a = 0; else n++; o3.position.copy(d.p); tmp.copy(d.v).normalize(); o3.quaternion.setFromUnitVectors(UP, tmp); const l = Math.min(1.8, d.v.length() * .4); o3.scale.set(d.s, d.s * (1 + l), d.s); } if (d.a <= 0) o3.scale.setScalar(0); o3.updateMatrix(); dr.setMatrixAt(i, o3.matrix); }); dr.instanceMatrix.needsUpdate = true; dr.visible = n > 0;
    for (const m of rip) { const u = m.userData; if (u.k < 1) u.k += dt / 1.3; m.visible = u.k < 1 && on; if (m.visible) { m.scale.setScalar(u.s * (.25 + Math.sqrt(u.k) * .8)); m.material.opacity = (1 - u.k) * .8; } }
    /* 海鷗：碼頭才有，隔一陣子一兩隻飛過去 */
    if (!A.pond && !A.night) { A.bird -= dt; if (A.bird <= 0) { A.bird = rnd(7, 15); const c = Math.random() < .4 ? 2 : 1, dir = Math.random() < .5 ? 1 : -1, y = rnd(2, 4), z = rnd(9, 15); birds.filter(b => !b.visible).slice(0, c).forEach((b, i) => { b.visible = true; b.userData.f = { x: -dir * (z * 1.15 + 3 + i * 3.4), y: y + i * 1.1, z: z + i * 2.6, d: dir, v: rnd(2.6, 3.4), p: Math.random() * 6 }; }); }
      for (const b of birds) { if (!b.visible) continue; const f = b.userData.f; f.x += f.d * f.v * dt; if (Math.abs(f.x) > f.z * 1.15 + 6) { b.visible = false; continue; } b.position.copy(A.eye).addScaledVector(A.dir, f.z).addScaledVector(right, f.x); b.position.y += f.y + Math.sin(t * .7 + f.p) * .5; tmp.copy(b.position).addScaledVector(right, f.d * 5).addScaledVector(A.dir, Math.sin(t * .3 + f.p) * 1.5); b.lookAt(tmp); b.rotateZ(f.d * -.5 + Math.sin(t * .6 + f.p) * .25); b.userData.flap(t + f.p, clamp(.55 + Math.sin(t * .8 + f.p) * .9, .06, 1)); } }
    return true;
  }
  return { start, stop, cam, get on() { return !!A; }, get hideMe() { return K > .3; },
    probe() { return A ? Object.assign({ K: +K.toFixed(2), msg: pill.classList.contains('off') ? '' : pill.textContent, pond: !!A.pond }, F ? { st: F.st, m: F.m, c: F.c, d: F.d, str: F.str, p: F.p, k: F.f && F.f.k, cm: F.f && F.f.cm, junk: !!F.junk } : { st: 'closing' }) : null; },
    /* 檢查用：下一尾固定是哪一種 */
    bird() { if (A) A.bird = 0; },
    dispose() { document.removeEventListener('keydown', kd, true); document.removeEventListener('keyup', ku); window.removeEventListener('blur', blur); root.classList.remove('lf-fv', 'lf-fishing'); el.remove(); } };
}
