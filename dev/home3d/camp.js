/* 西灘營火晚會（2026/12/23 作者同意）：晚上來訪的玩家到營火旁圍坐、烤糰子，天亮回到原本的地方。
   - 真的走過去：玩家看得到的人用走的；看不到的直接換位置，不會在眼前憑空消失或出現
   - 每張椅子留位子給玩家；南邊那根漂流木整根留空
   真實構造（漂流木）：被海水磨圓的樹幹，兩頭粗細不同、微彎、頂面坐久磨平；表面灰白、有順著長度的深色裂紋，鋸口看得到年輪，留一截斷枝。
   真實構造（烤糰子）：竹籤手把粗、尖端細而且露出來；三顆不太圓的糰子貼著串，兩端顏色深，表面有烤網壓出的焦痕，愈烤愈金黃。
   火焰：一片永遠面向鏡頭的著色器火舌（根部藍黃、上面橘紅、邊緣撕裂），加往上飄的火星。 */
import { Group, Mesh, BufferGeometry, BufferAttribute, CylinderGeometry, SphereGeometry, PlaneGeometry, Points, MeshStandardMaterial, MeshMatcapMaterial, ShaderMaterial, AdditiveBlending, Sprite, SpriteMaterial, Color, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { sitOn2D } from './guests.js';

export const CAMP = { x: -60, z: 33 };
const F = CAMP;
/* 椅子：[離營火的 x, z, 種類]；g = 給訪客坐的位子順序 */
const BENCH = [[0, -2.5], [2.52, .3], [-2.42, .6]], LOGS = [[2.15, -2.05, 1.7, 3], [-2.15, -1.9, 1.75, 8], [0, 2.75, 2.1, 5]];
const TAU = Math.PI * 2;
export const isCampTime = h => h >= 18.5 || h < 4.5;

function driftwood(len, seed) {
  let s = seed * 97 + 13; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const NL = 30, NR = 26, pos = [], col = [], idx = [], bend = .05 + r() * .06, ra = .23, rb = .185, ph = r() * 6, bark = (k, a) => Math.sin(k * 7 + ph) + Math.sin(a * 2 + k * 3 + ph * 2) + Math.sin(k * 19 + a * 3) * .5, crack = Array.from({ length: NR }, () => r());
  const A = new Color('#7d6047'), B = new Color('#33241a'), C = new Color('#9c7d5e'), K = new Color('#4a3527'), c = new Color();
  for (let i = 0; i <= NL; i++) { const k = i / NL, x = (k - .5) * len, end = Math.min(1, Math.min(k, 1 - k) * 9 + .86), cy = Math.sin(k * Math.PI) * bend, cz = Math.sin(k * 4 + ph) * .03;
    for (let j = 0; j < NR; j++) { const a = j / NR * TAU, q = (ra + (rb - ra) * k) * end * (1 + Math.sin(a * 3 + k * 5 + ph) * .05 + (crack[j] > .72 ? -.07 : 0) + (r() - .5) * .03); let y = Math.sin(a) * q; if (y > q * .78) y = q * .78 + (y - q * .78) * .25;
      pos.push(x, cy + y, cz + Math.cos(a) * q); c.copy(A).lerp(crack[j] > .72 ? B : C, crack[j] > .72 ? .85 : r() * .55); const bk = bark(k, a); if (bk > .55) { c.copy(K).lerp(B, r() * .6); const up = 1.09; pos[pos.length - 1] = cz + (pos[pos.length - 1] - cz) * up; pos[pos.length - 2] = cy + (pos[pos.length - 2] - cy) * up; } if (Math.sin(a) < -.5) c.lerp(B, .5);   /* 還沒剝落的樹皮，比木頭高一點 */ col.push(c.r, c.g, c.b); } }
  for (let i = 0; i < NL; i++) for (let j = 0; j < NR; j++) { const a = i * NR + j, b = i * NR + (j + 1) % NR; idx.push(a, b, a + NR, b, b + NR, a + NR); }
  /* 鋸口年輪 */
  for (const e of [0, 1]) { const st = e ? NL * NR : 0, base = pos.length / 3, x = (e - .5) * len, cy = 0, cz = Math.sin(e * 4 + ph) * .03, RN = [1, .8, .62, .42, .22], T = ['#6d5a4a', '#d3b58c', '#b08a5e', '#dcc29b', '#9c7448'];
    RN.forEach((k, n) => { c.set(T[n]); for (let j = 0; j < NR; j++) { const q = (st + j) * 3; pos.push(x + (e ? 1 : -1) * .004 * n, cy + (pos[q + 1] - cy) * k, cz + (pos[q + 2] - cz) * k); col.push(c.r, c.g, c.b); } });
    pos.push(x + (e ? 1 : -1) * .02, cy, cz); c.set('#7d5836'); col.push(c.r, c.g, c.b); const mid = pos.length / 3 - 1;
    for (let n = 0; n < RN.length - 1; n++) for (let j = 0; j < NR; j++) { const a = base + n * NR + j, b = base + n * NR + (j + 1) % NR; e ? idx.push(a, b, a + NR, b, b + NR, a + NR) : idx.push(b, a, a + NR, b, a + NR, b + NR); }
    for (let j = 0; j < NR; j++) { const a = base + 4 * NR + j, b = base + 4 * NR + (j + 1) % NR; e ? idx.push(a, b, mid) : idx.push(b, a, mid); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3)); g.setIndex(idx);
  /* 斷枝 */
  const t = new CylinderGeometry(.035, .06, .2, 7, 1); t.rotateX(-.9); t.rotateY(.5); t.translate(len * .27, .17, -.2); const tc = new Float32Array(t.attributes.position.count * 3); c.set('#8a7767'); for (let i = 0; i < tc.length; i += 3) { tc[i] = c.r; tc[i + 1] = c.g; tc[i + 2] = c.b; } t.setAttribute('color', new BufferAttribute(tc, 3)); t.deleteAttribute('uv'); t.deleteAttribute('normal');
  const out = mergeGeometries([g, t]); out.computeVertexNormals(); return out;
}

/* 進島時先擺好東西、登記座位和碰撞（要在建立找路格子之前呼叫） */
export function campPlace({ scene, H, SEATS, solidC }) {
  const mat = new MeshStandardMaterial({ vertexColors: true, roughness: .95, metalness: 0, side: 2 }), seats = [];
  const seat = (dx, dz, along, y, own) => { const ang = Math.atan2(-dx, -dz), x = F.x + dx + Math.cos(ang) * along, z = F.z + dz - Math.sin(ang) * along, q = Math.hypot(x - F.x, z - F.z), st = { x, z, y: H(x, z) + y, hd: Math.atan2(F.x - x, F.z - z), k: 'sit', ax: x + (F.x - x) / q * .85, az: z + (F.z - z) / q * .85, camp: 1, own }; SEATS.push(st); seats.push(st); return st; };
  for (const [dx, dz] of BENCH) { seat(dx, dz, -.42, .42); seat(dx, dz, .42, .42); const q = Math.atan2(-dx, -dz); for (const a of [-.55, 0, .55]) solidC.push([F.x + dx + Math.cos(q) * a, F.z + dz - Math.sin(q) * a, .22]); }
  LOGS.forEach(([dx, dz, len, sd], i) => { const m = new Mesh(driftwood(len, sd), mat), ang = Math.atan2(-dx, -dz), x = F.x + dx, z = F.z + dz; m.position.set(x, H(x, z) + .17, z); m.rotation.y = ang; m.castShadow = m.receiveShadow = true; scene.add(m);
    if (i < 2) seat(dx, dz, 0, .36); else { seat(dx, dz, -.48, .36, 1); seat(dx, dz, .48, .36, 1); }
    for (const a of [-.6, 0, .6]) solidC.push([x + Math.cos(ang) * a, z - Math.sin(ang) * a, .2]); });
  /* 訪客先坐：中間長椅、兩根斜的漂流木、左右長椅，再來才坐第二位 */
  return { seats, order: [seats[0], seats[6], seats[7], seats[2], seats[5], seats[1], seats[3]] };
}

/* C：{ scene, camera, me, guests, H, findPath, rgt, env, bubT, toast, max, hour } */
export function makeCamp(C, place) {
  const { scene, H, me } = C, gy = H(F.x, F.z), v3 = new Vector3(), U = { uT: { value: 0 }, uN: { value: 0 }, uH: { value: 1 } }, crew = [];
  let fireS = 1, hush = false, on = null, told = false, chatT = 3;
  /* ── 火 ── */
  const flame = new Mesh(new PlaneGeometry(1.75, 1.7), new ShaderMaterial({ defines: { GLOWADD: '' }, uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending, side: 2, vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uT; uniform float uN; uniform float uH; varying vec2 vU;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec2 p = vec2((vU.x - .5) * 2., vU.y); float t = mod(uT, 400.);
        float w = n(vec2(p.x * 2.2, p.y * 2.4 * uH - t * 1.9)) * .6 + n(vec2(p.x * 5., p.y * 5. * uH - t * 3.3)) * .4;
        p.x += (w - .5) * (.7 + (uH - 1.) * .55) * p.y; float f = -1.;
        /* 五根高低不同、各自伸縮的火舌疊在一起 */
        for (int i = 0; i < 5; i++) { float k = float(i), ox = (k - 2.) * .2 + sin(t * (1.1 + k * .23) + k * 2.) * .05, H = (i == 2 ? .96 : (i == 1 || i == 3) ? .74 : .5) * (.86 + .14 * sin(t * (3.1 + k * .7) + k * 1.9)), W = i == 2 ? .42 : .34, y = p.y / H;
          float b = 1. - abs(p.x - ox * (1. - y * .35)) / (W * pow(max(0., 1. - y), .75) * (.75 + y * .6) + .015); f = max(f, b - y * .25 + (w - .5) * .7 - smoothstep(.82, 1.02, y) * 2.); }
        /* 火變大時中間要有明暗、分得出一根根火舌，不能變成一整片光 */
        float B = clamp((uH - 1.) * 2., 0., 1.), gap = n(vec2(p.x * 4.5 + 7., p.y * 2.2 * uH - t * 2.4)); f -= B * smoothstep(.45, .8, gap) * (.25 + p.y * .75);
        float a = smoothstep(.0, .22, f) * smoothstep(0., .07, p.y);
        vec3 c = mix(vec3(.85, .07, .0), vec3(1., .3, .02), smoothstep(.05, .4, f)); c = mix(c, vec3(1., .62, .12), smoothstep(.42, .72, f - p.y * .3)); c = mix(c, vec3(1., .85, .45), smoothstep(.75, 1., f - p.y * .6));
        gl_FragColor = vec4(c * a * a * mix(.95, .92, uN) * (1. - B * .38), 1.);\n#ifdef TONE_MAPPING\ngl_FragColor.rgb *= vec3(.62, .42, .4);\n#endif\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }));
  flame.position.set(F.x, gy + .87, F.z); flame.renderOrder = 4; scene.add(flame);
  const SN = 26, sp = new Float32Array(SN * 3), sd = new Float32Array(SN * 2); for (let i = 0; i < SN; i++) { sp[i * 3] = (Math.random() - .5) * .5; sp[i * 3 + 2] = (Math.random() - .5) * .5; sd[i * 2] = Math.random(); sd[i * 2 + 1] = .16 + Math.random() * .2; }
  const sg = new BufferGeometry(); sg.setAttribute('position', new BufferAttribute(sp, 3)); sg.setAttribute('sd', new BufferAttribute(sd, 2));
  const sparks = new Points(sg, new ShaderMaterial({ defines: { GLOWADD: '' }, uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: `attribute vec2 sd; uniform float uT; varying float vA; void main(){ float k = fract(uT * sd.y + sd.x); vec3 p = position * (1. + k * 1.6); p.y = .5 + k * 3.4; p.x += sin(k * 9. + sd.x * 40.) * .22 * k + k * .5; vA = smoothstep(0., .08, k) * (1. - k); vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(9., 46. / -m.z); }`,
    fragmentShader: `uniform float uN; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1., .5, .12) * vA * (1. - d * 2.) * 2.2 * uN, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }));
  sparks.position.set(F.x, gy, F.z); sparks.frustumCulled = false; sparks.renderOrder = 4; scene.add(sparks);
  /* 原本營火模型裡那塊不會動的火收起來 */
  function ready() { for (const g of C.env.groups) if (g.name === 'Bonfire_Lit') for (const m of g.meshes) if (m.im.material.name === 'FireGlow') m.im.material.visible = false; }

  /* ── 烤糰子 ── */
  /* 糰子：三顆串在竹籤上，籤尖露出來；表面有烤網的焦痕，烤愈久愈金黃 */
  const RAW = new Color('#f6dcae'), GOLD = new Color('#dd9340'), BURN = new Color('#8e4a1e'), BLACK = new Color('#5c4d46'), stickM = new MeshStandardMaterial({ vertexColors: true, roughness: .9, emissive: new Color('#5a3c1c'), emissiveIntensity: .5 });
  const stickG = (() => { const g = new CylinderGeometry(.007, .024, 1, 7, 8); g.translate(0, .5, 0); const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i); q.set('#d9b27a').lerp(new Color('#7a5230'), Math.max(0, (y - .9) * 6)); c[i * 3] = q.r; c[i * 3 + 1] = q.g; c[i * 3 + 2] = q.b; } g.setAttribute('color', new BufferAttribute(c, 3)); return g; })();
  const mochiG = (() => { const g = new SphereGeometry(.108, 18, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(x * 31 + z * 17) * .03 + Math.sin(y * 23) * .025; p.setXYZ(i, x * k, y * .92 * k, z * k); } g.computeVertexNormals(); return g; })();
  const mochiT = C.ctex(128, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b9854c'); g.addColorStop(.2, '#ffffff'); g.addColorStop(.75, '#f4e3c8'); g.addColorStop(1, '#a9743f'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const X = i * 16 + 6; x.strokeStyle = 'rgba(92,46,16,.85)'; x.lineWidth = 4.5; x.beginPath(); x.moveTo(X, 16 + (i % 3) * 3); x.lineTo(X + 6, 46 - (i % 2) * 5); x.stroke(); } x.fillStyle = 'rgba(120,64,24,.5)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc((i * 37) % w, 14 + (i * 23) % 36, 2 + i % 3, 0, 7); x.fill(); } });
  /* 圓球的明暗直接畫在材質球上（不受旁邊的火過曝）：左上反光、邊緣深，看起來才是圓的、有刷醬 */
  const ball = C.ctex(128, 128, (x, w, h) => { const g = x.createRadialGradient(50, 42, 4, 64, 64, 66); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, '#eadfd2'); g.addColorStop(.72, '#a88a70'); g.addColorStop(1, '#4a2c1a'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.ellipse(46, 34, 11, 6, -.5, 0, 7); x.fill(); });
  function giveStick(p, my, right) {   /* my：玩家自己坐的位子；right：竹籤拿在右手 */
    if (p.stick) return p.stick; const st = my || p.camp.seat, dx = F.x - st.x, dz = F.z - st.z, q = Math.hypot(dx, dz), a = right ? new Vector3(st.x + dx / q * .5 - dz / q * .2, st.y + p.h * .3, st.z + dz / q * .5 + dx / q * .2) : new Vector3(st.x + dx / q * .34 + dz / q * .12, st.y + p.h * .2, st.z + dz / q * .42 - dx / q * .16), b = new Vector3(F.x - dx / q * .72, gy + .86, F.z - dz / q * .72), len = a.distanceTo(b);
    const g = new Group(); g.position.copy(a); g.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize()); const s = new Mesh(stickG, stickM); s.scale.y = len; g.add(s);
    const m = new MeshMatcapMaterial({ color: RAW.clone(), map: mochiT, matcap: ball }), food = [0, 1, 2].map(i => { const f = new Mesh(mochiG, m); f.position.y = len - .21 - i * .182; f.rotation.y = i * 1.9; g.add(f); return f; });
    scene.add(g); p.stick = { g, m, food, k: .15 + Math.random() * .6, q0: g.quaternion.clone(), a0: a.clone(), dir: b.clone().sub(a).normalize(), len, eat: 0, pull: 0 }; return p.stick;
  }
  function dropStick(p) { if (!p.stick) return; if (p === me && small) small.visible = false; scene.remove(p.stick.g); p.stick.m.dispose(); p.stick = null; }
  function cook(k) { const c = new Color(); if (k < .7) c.copy(RAW).lerp(GOLD, k / .7); else if (k < 1) c.copy(GOLD).lerp(BURN, (k - .7) * 3.3); else c.copy(BURN).lerp(BLACK, Math.min(1, (k - 1) * 4)); return c; }
  /* 烤過頭會著火：糰子上面一小撮火 */
  let small = null;
  function tickStick(p, t, fire) { const s = p.stick; if (!s) return; s.g.rotation.setFromQuaternion(s.q0); s.g.rotateY(t * .9); s.g.position.copy(s.a0).addScaledVector(s.dir, -s.pull * s.len * .62); s.g.position.y += s.pull * .28; s.m.color.copy(cook(s.k));
    if (!small) { small = new Mesh(flame.geometry, flame.material); small.scale.setScalar(.34); small.renderOrder = 5; scene.add(small); } small.visible = fire; if (fire) { small.position.copy(s.a0).addScaledVector(s.dir, s.len - .4); small.position.y += .3; small.rotation.y = flame.rotation.y; } }
  function roast(p, dt, t) {
    const s = p.stick; s.g.rotation.setFromQuaternion(s.q0); s.g.rotateY(t * .5 + p.ph); s.g.rotateX(Math.sin(t * .9 + p.ph) * .018);
    if (s.eat > 0) { s.eat -= dt; s.food[0].visible = s.eat > 5.8; s.food[1].visible = s.eat > 4.6; s.food[2].visible = s.eat > 3.4; if (s.eat <= 0) { s.k = .1; s.food.forEach(f => f.visible = true); } return; }
    s.k += dt / 34 * fireS; if (s.k < .7) s.m.color.copy(RAW).lerp(GOLD, s.k / .7); else s.m.color.copy(GOLD).lerp(BURN, (s.k - .7) * 1.1);
    if (s.k >= 1) { s.eat = 6.5; p.hop = 1; }
  }

  /* ── 去營火、回家 ── */
  const seen = (x, z) => { for (const y of [.2, 1.8]) { v3.set(x, y + H(x, z), z).project(C.camera); if (v3.z < 1 && Math.abs(v3.x) < 1.12 && Math.abs(v3.y) < 1.12) return Math.hypot(x - me.x, z - me.z) < 48; } return false; };
  const spare = C.guests.filter(p => !C.fishing(p)).slice(0, C.max);
  /* 走進來／離開的地方：營火周圍 13～38 格、走得到、玩家看不到，越近越好 */
  const GATES = []; for (const r of [13, 17, 21, 26, 32, 38]) for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = F.x + Math.cos(a) * r, z = F.z + Math.sin(a) * r; if (!C.blocked(x, z, .5)) GATES.push([x, z]); }
  const gate = i => { let n = i % 3; for (const g of GATES) if (!seen(g[0], g[1]) && C.findPath(g[0], g[1], F.x, F.z + 1.7)) { if (n-- <= 0) return g; } return null; };
  function sit(p) { const st = p.camp.seat; p.camp.act = 'sit'; p.camp.path = null; p.x = st.x; p.z = st.z; p.gy = st.y - p.h * .3; sitOn2D(p, st.y, st.hd); p.state = 'stay'; p.stay = 1; p.face = (F.x - p.x) * C.rgt.x + (F.z - p.z) * C.rgt.z > 0 ? 1 : -1; if (p.camp.i % 5 !== 3) giveStick(p); }
  function walkTo(p, x, z, act) { p.gy = null; p.sit = 0; p.stay = 1; p.state = 'stay'; p.camp.act = act; p.camp.path = C.findPath(p.x, p.z, x, z) || [[x, z]]; }
  function home(p) { const b = p.camp.back; Object.assign(p, b); if (p.townSeat) { p.townSeat.guest = p; sitOn2D(p, p.townSeat.y, p.townSeat.hd); } p.camp = null; const i = crew.indexOf(p); if (i >= 0) crew.splice(i, 1); }
  function start(first) {
    spare.forEach((p, i) => { if (p.camp) { if (p.camp.act !== 'leave') return; crew.splice(crew.indexOf(p), 1); const b = p.camp.back; p.camp = null; p.keep = b; }
      const st = place.order.find(s => !s.guest && s !== C.mySeat()); if (!st) return; if (C.talking() === p) C.closeCard();
      const back = p.keep || { x: p.x, z: p.z, gy: p.gy == null ? null : p.gy, sit: p.sit || 0, stay: p.stay || 0, state: p.stay ? 'stay' : 'idle', t: 1, node: p.node }; p.keep = null; if (p.townSeat) p.townSeat.guest = null;
      st.guest = p; p.camp = { seat: st, back, i, act: '', path: null, wait: i * 2.2 }; crew.push(p);
      if (first) { sit(p); return; }
      if (!seen(p.x, p.z)) { if (!seen(st.x, st.z)) { sit(p); return; } const e = gate(i); if (e) { p.x = e[0]; p.z = e[1]; } }
      walkTo(p, st.ax, st.az, 'come'); });
  }
  function stop() { for (const p of crew.slice()) { dropStick(p); plain(p); p.camp.seat.guest = null; if (C.talking() === p) C.closeCard(); if (!seen(p.x, p.z)) { home(p); continue; } const st = p.camp.seat; if (p.camp.act === 'sit') { p.x = st.ax; p.z = st.az; } const e = gate(p.camp.i) || GATES[GATES.length - 1 - p.camp.i]; p.camp.wait = p.camp.i * .8; walkTo(p, e[0], e[1], 'leave'); } }
  function walk(p, dt) {
    const c = p.camp; p.moving = false; if (p.state === 'talk') return; if (c.wait > 0) { c.wait -= dt; return; }
    const n = c.path && c.path[0]; if (!n) { if (c.act === 'come') sit(p); else if (!seen(p.x, p.z)) home(p); else if (!c.far) { c.far = 1; walkTo(p, -30, 19, 'leave'); } else home(p); return; }
    const dx = n[0] - p.x, dz = n[1] - p.z, d = Math.hypot(dx, dz); if (d < .12) { c.path.shift(); return; }
    const s = Math.min(d, 1.9 * dt); p.x += dx / d * s; p.z += dz / d * s; p.moving = true; p.ph += dt * 9.5; const sd = dx * C.rgt.x + dz * C.rgt.z; if (Math.abs(sd) / d > .08) p.face = sd > 0 ? 1 : -1;
    if (!seen(p.x, p.z)) { if (c.act === 'leave') home(p); else if (!seen(c.seat.x, c.seat.z)) sit(p); }
  }
  const puffM = new SpriteMaterial({ map: C.bubT, transparent: true, depthWrite: false }), puff = new Sprite(puffM); puff.visible = false; scene.add(puff); let puffP = null, puffT = 0;

  function update(dt, t, first) {
    U.uT.value = t; const night = C.env.night; U.uN.value = night;
    const want = isCampTime(C.hour()); if (want !== on) { const f = on === null; on = want; if (want) start(f || first); else if (!f) stop(); }
    for (const p of crew.slice()) { if (p.camp.act !== 'sit') { walk(p, dt); continue; } if (p.state !== 'talk') p.face = (F.x - p.x) * C.rgt.x + (F.z - p.z) * C.rgt.z > 0 ? 1 : -1; if (p.nod > 0) p.nod -= dt; if (p.stick) roast(p, dt, t); }
    const near = Math.hypot(me.x - F.x, me.z - F.z) < 45;
    chatT -= dt; if (chatT <= 0 && near) { const S = crew.filter(p => p.camp.act === 'sit' && p.state !== 'talk'); chatT = 2 + Math.random() * 2.4; if (S.length > 1) { const a = S[Math.floor(Math.random() * S.length)], b = S[(S.indexOf(a) + 1) % S.length]; puffP = a; puffT = 1.5; b.nod = .9; } }
    if (puffP && (puffT -= dt) > 0 && puffP.camp) { const k = Math.min(1, (1.5 - puffT) * 7, puffT * 7); puff.visible = near && !hush; puff.scale.set(.72 * k + .001, .63 * k + .001, 1); puff.position.set(puffP.x, puffP.y + puffP.h + (puffP.camp.i % 2 ? 1.2 : .85), puffP.z); } else puff.visible = false;
    if (on && !told && C.loaded() && !near && crew.length) { told = true; C.toast('🔥 大家在西邊沙灘圍著營火～'); }
  }
  /* 鏡頭定好之後：火舌轉向鏡頭 */
  function late(cam) { flame.rotation.y = Math.atan2(cam.x - F.x, cam.z - F.z); const v = Math.hypot(cam.x - F.x, cam.z - F.z) < 80; flame.visible = v; sparks.visible = v && U.uN.value > .05; const fl = 1 + Math.sin(U.uT.value * 11) * .035 + Math.sin(U.uT.value * 6.3) * .035;
    for (const p of crew) { const sat = p.camp.act === 'sit'; if (p.stick) p.stick.g.visible = Math.hypot(p.x - cam.x, p.z - cam.z) < 45;
      if (sat && p.sitM) p.sitM.material.color.setRGB(1.02 * fl, .84 * fl, .66 * fl);   /* 火光照在身上 */
      if (sat && p.tag) { p.tag.scale.set(1.7, .37, 1); p.tag.position.y += (p.camp.i % 2) * .4 - .06; } } }
  function setFire(k) { fireS = k; const h = 1 + (k - 1) * .62; U.uH.value = h; flame.scale.set(1 + (k - 1) * .5, h, 1); flame.position.y = gy + .85 * h + .02; C.env.fireK(k); }
  function plain(p) { if (p.sitM) p.sitM.material.color.setRGB(1, 1, 1); if (p.tag) p.tag.scale.set(2.2, .48, 1); }
  const back = place.seats.filter(q => q.own);
  return { F, giveStick, dropStick, tickStick, cook, setFire, freeSeat: () => back.find(q => !q.guest) || place.seats.find(q => !q.guest), photoSeat: i => back[i || 0], hush(v) { hush = v; }, update, late, ready, crew, info: () => ({ on, crew: crew.map(p => ({ n: p.guest.name, act: p.camp.act, x: +p.x.toFixed(1), z: +p.z.toFixed(1), stick: !!p.stick, k: p.stick ? +p.stick.k.toFixed(2) : null })), free: place.seats.filter(s => !s.guest).length }), dispose() { crew.forEach(dropStick); } };
}
