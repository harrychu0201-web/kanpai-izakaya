import { WINTER, snowy } from './winter.js';
import { trails, upland, softenTrails, scenery, clearings } from './highlands.js';
/* 新環境（御覽版）：整座大島的地形、海、天空、日夜、光影、植物、後製畫質。
   從「南沙灘樣品」搬過來，改成可以被 island2.js 呼叫的模組。
   座標沿用舊島：小鎮在 x -82～91、z -50～20，海在南邊（+z），碼頭在 x≈10、z 38～54。 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { softLib, SOFTM } from './soft.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ── 雜訊 ── */
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const sm = t => t * t * (3 - 2 * t);
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); const u = sm(xf), v = sm(yf); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); n += a; a *= .5; f *= 2.03; } return s / n; }
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function segDist(px, pz, ax, az, bx, bz) { const vx = bx - ax, vz = bz - az; const t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz))); return Math.hypot(px - ax - vx * t, pz - az - vz * t); }
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };

/* ── 地形配置 ── */
export const WL = -.5;                                         // 海面高度（小鎮地面是 0）
export const TOWN = { x0: -82, x1: 91, z0: -50, z1: 20 };      // 小鎮平地
const SIZE = 528, CX = -2, CZ = -179;                           // 地形網格範圍：x -266～262、z -443～85
export const BOUNDS = { x0:-247, x1:247, z0:-400, z1:56 };
const originalBounds = { x0: -124, x1: 120, z0: -233, z1: 56 };   // 可以走的範圍（找路格子用）
const shoreS = x => 43 + 1.4 * Math.sin(x * .05 + 1) + (fbm(x * .03 + 4, 2.1, 3) - .5) * 3;        // 南岸（沙灘）
const shoreE = z => 106 + 3 * Math.sin(z * .045) + (fbm(z * .035, 8.1, 3) - .5) * 9 + smoothstep(-40, -120, z) * 4;   // 東岸（岩岸）
const shoreW = z => -108 + 5 * Math.sin(z * .035 + 2) + (fbm(z * .03, 3.3, 3) - .5) * 10;           // 西岸
const shoreN = x => -217 + 6 * Math.sin(x * .03) + (fbm(x * .03, 5.5, 3) - .5) * 12;               // 北岸
const rectDist = (x, z) => Math.hypot(Math.max(TOWN.x0 - x, 0, x - TOWN.x1), Math.max(TOWN.z0 - z, 0, z - TOWN.z1));
export const HILL = { x: -18, z: -128, rx: 52, rz: 44, h: 17 };
/* 小路：鎮北路口 → 草原 → 小丘頂；草原 → 東邊森林；小丘 → 西邊繞回小鎮；東路口 → 東岸 → 森林 */
const townPaths = [
  [[-74,-35],[-86,-65],[-94,-102],[-62,-126],[-17,-124]],
  [[84,-18],[91,-54],[84,-90],[60,-68]],
  [[46,-168],[12,-187],[-24,-198],[-60,-179],[-62,-126]],
  [[0, -35], [2, -50], [-4, -74], [-12, -100], [-17, -124]],
  [[-4, -74], [22, -86], [42, -108], [52, -140], [46, -168]],
  [[-12, -100], [-40, -92], [-58, -66], [-50, -44], [-50, -35]],
  [[60, -35], [68, -42], [60, -68], [42, -108]],
];
export const PATHS = [...townPaths,...trails];
// 只查鄰近路段，避免每個地形頂點都掃整張路網。
const bins = new Map(), cell = v => Math.floor(v/32);
for(const line of PATHS) for(let i=1;i<line.length;i++){
  const [a,b]=line[i-1], [c,d]=line[i];
  for(let x=cell(Math.min(a,c)-12);x<=cell(Math.max(a,c)+12);x++)
    for(let z=cell(Math.min(b,d)-12);z<=cell(Math.max(b,d)+12);z++){
      const key=x*1024+z;
      if(!bins.has(key)) bins.set(key,[]);
      bins.get(key).push([a,b,c,d]);
    }
}
const empty=[];
export function pathD(x,z){
  let best=1e9;
  for(const [a,b,c,d] of bins.get(cell(x)*1024+cell(z))||empty)
    best=Math.min(best,segDist(x,z,a,b,c,d));
  return best;
}
/* 離岸距離與「哪一邊的岸」：c>0 是陸地 */
export function coast(x, z) {
  const sS = shoreS(x) - z, bend = smoothstep(-210,-385,z), bay = smoothstep(-75,45,z),
    sE = shoreE(z) - x + 113 - 95*bend - 26*bay + 7*Math.sin(z*.06),
    sW = x - shoreW(z) + 108 - 91*bend - 29*bay + 9*Math.sin(z*.043),
    sN = z - shoreN(x) + 181 - .0017*x*x;
  const c = smin(smin(sS, sE, 12), smin(sW, sN, 12), 12);
  const wE = smoothstep(8, -8, sE - Math.min(sS, sW, sN)), wS = smoothstep(8, -8, sS - Math.min(sE, sW, sN)) * (1 - wE);
  return { c, wE, wS, sS, sE };
}
/* 高度（解析式）。小鎮裡剛好是 0 */
function naturalHeight(x, z) {
  const { c, wE, wS } = coast(x, z);
  if (c <= 0) return Math.max(-8, WL - .09 * -c - .0032 * c * c);
  const slope = lerp(lerp(.05, .024, wS), .3, wE);
  const ramp = WL + c * slope + Math.pow(Math.max(0, c - lerp(12, 24, wS)), 1.3) * .3;
  const td = rectDist(x, z);
  let h = td * .045 * smoothstep(0, 30, td) + (fbm(x * .02 + 1, z * .02, 4) - .42) * 9 * smoothstep(8, 60, td);
  const hd = Math.hypot((x - HILL.x) / HILL.rx, (z - HILL.z) / HILL.rz); if (hd < 1) { const k = 1 - hd * hd; h += k * k * HILL.h; }
  h += wE * smoothstep(3, 12, c) * 2.2 * smoothstep(4, 20, td);     // 東岸北段是小斷崖
  const pd = pathD(x,z);
  h = upland(x,z,h,fbm,pd);
  if (pd < 3.2 && td > 0 && z > -163 && Math.abs(x)<97) h = lerp(h, h * .9 + .05, (1 - smoothstep(1.2, 3.2, pd))*smoothstep(-163,-153,z)*smoothstep(97,92,Math.abs(x)));
  return Math.min(h, ramp);
}
// 林道住戶共用同一批座標，門朝南，避開原有八景與主路。
export const CABINS = [
  [-78,-123,'西杉居','#bc9065','#704632'],
  [-43,-197,'松風舍','#b6885e','#414d46'],
  [22,-190,'白樺屋','#e6cfaa','#72513c'],
  [73,-89,'潮音居','#e4caa1','#45677a'],
  [-48,-89,'山茶屋','#dba978','#a85039']
].map(([x,z,name,wall,roofC]) => ({x,z,name,wall,roofC,y:naturalHeight(x,z)}));

export function Hraw(x,z) {
  const ground = naturalHeight(x,z);
  for (const h of CABINS) {
    const d = Math.max(Math.abs(x-h.x),Math.abs(z-h.z-1));
    if (d < 12) return lerp(h.y,ground,smoothstep(6,12,d));
  }
  return ground;
}
const sandW = (x, z, wS) => lerp(3.5, 22 + (fbm(x * .06, 7.7, 3) - .5) * 5, wS);

/* ── 地形網格（高度用網格的三角形算，人和東西放上去才不會浮起來或陷進去） ── */
let GN = 0, GSTEP = 1, GX0 = 0, GZ0 = 0, GH = null;
export function H(x, z) {
  if (!GH) return Hraw(x, z);
  const fx = (x - GX0) / GSTEP, fz = (z - GZ0) / GSTEP; let i = Math.floor(fx), j = Math.floor(fz);
  if (i < 0 || j < 0 || i >= GN || j >= GN) return Hraw(x, z);
  const u = fx - i, v = fz - j, W = GN + 1, a = GH[j * W + i], b = GH[(j + 1) * W + i], c = GH[(j + 1) * W + i + 1], d = GH[j * W + i + 1];
  return u + v <= 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
}
export const land = (x, z) => H(x, z) > WL + .12;

/* 戶外自動調節，優先調整植被範圍，持續掉幀才調解析度。
   這台裝置上次把畫面記憶體用完（WebGL 被系統收回）時，一週內解析度上限調低一點，不要再斷一次 */
const lowMem = () => { try { return Date.now() - (+localStorage.getItem('h3lost') || 0) < 7 * 864e5; } catch (_) { return false; } };

/* ── 直接畫到螢幕（2026/12/26 Harry「試試看吧」）──
   以前先畫到一張暫存圖，再整個畫面算兩次（調色、反鋸齒）才上螢幕；內建顯示卡最慢的就是這種「每個點都算」的事。
   調色改成每個材質畫的時候順便算，順序跟原本的後製一樣：霧 → 對比 → 暖色 → 色調。 */
const CH = THREE.ShaderChunk, CH0 = { t: CH.tonemapping_fragment, f: CH.fog_fragment, p: CH.tonemapping_pars_fragment, l: CH.lights_fragment_end, lp: CH.lights_pars_begin };
const FOG_IN = CH0.f.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );', 'gl_FragColor.rgb = mix( gl_FragColor.rgb, sRGBTransferEOTF( vec4( fogColor, 1. ) ).rgb, fogFactor );');   /* three 直接畫到螢幕時，霧的顏色給的是 sRGB */
function directChunks(on) {
  CH.tonemapping_fragment = on ? '#ifdef TONE_MAPPING\n' + FOG_IN + '\n#else\n' + CH0.f + '\n#endif\n#ifndef GLOWADD\n' + CH0.t + '\n#elif defined( TONE_MAPPING )\ngl_FragColor.rgb *= vec3( 1.6, 1.15, .72 );\n#endif\n' : CH0.t;   /* 光暈和火：直接畫到螢幕時疊加會偏白偏淡，補回橘色 */ CH.fog_fragment = on ? '' : CH0.f;
  CH.tonemapping_pars_fragment = on ? CH0.p.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec4 sRGBTransferEOTF( in vec4 value ); vec4 sRGBTransferOETF( in vec4 value );
  vec3 CustomToneMapping( vec3 color ) {
    vec3 v = max(sRGBTransferEOTF(vec4((sRGBTransferOETF(vec4(max(color, 0.), 1.)).rgb - .5) * .97 + .5, 1.)).rgb, 0.); float l = dot(v, vec3(.3, .59, .11));
    v = mix(vec3(l), v, 1.12); v *= vec3(1.13, 1.03, .84); v += vec3(.016, .009, 0.) * (1. - l); return ACESFilmicToneMapping(max(v, 0.)); }`) : CH0.p;
  /* 路燈的光先算好、存成一張俯視的圖（方向＋強度），畫的時候每個點只查一次圖，不用逐盞算；整座島的路燈都有光，不限最近 4 盞 */
  CH.lights_pars_begin = on ? CH0.lp + '\n#if defined( STANDARD ) || defined( LAMBERT )\nuniform sampler2D tLamp; uniform vec4 uLampB, uLampK;\n#endif\n' : CH0.lp;
  CH.lights_fragment_end = on ? CH0.l + `
#if defined( STANDARD ) || defined( LAMBERT )
  if (uLampK.w > .01) { vec3 lW = cameraPosition - vViewPosition * mat3(viewMatrix); vec2 lU = (lW.xz - uLampB.xy) / uLampB.zw; vec4 lm = texture2D(tLamp, lU); float lY = lW.y - lm.w; lm.y *= clamp(1. - lY / 1.4, -1., 1.);   // 比燈高的面（燈罩頂）照不到
    float lE = max(dot(normal * mat3(viewMatrix), lm.xyz), 0.) * (1. - smoothstep(2., 6.5, lY)); reflectedLight.directDiffuse += lE * uLampK.w * uLampK.rgb * diffuseColor.rgb * RECIPROCAL_PI; }
#endif
` : CH0.l;
  for (const k of ['physical', 'standard', 'lambert']) { const u = THREE.ShaderLib[k].uniforms; if (on) Object.assign(u, { tLamp: { value: on.tex }, uLampB: { value: on.box }, uLampK: { value: on.k } }); else { delete u.tLamp; delete u.uLampB; delete u.uLampK; } }
}
/* 路燈的俯視光圖。clone 回傳自己：three 會替每個材質複製一份參數，這裡要全部共用同一份 */
function lampMap(lamps) {
  const N = 512, d = new Float32Array(N * N * 4), P = lamps.map(p => [p[0], p[1], p[2], p[3] || 1]), D = 13, xs = P.map(p => p[0]), zs = P.map(p => p[2]), x0 = Math.min(...xs, 0) - D, z0 = Math.min(...zs, 0) - D, w = Math.max(...xs, 1) + D - x0, h = Math.max(...zs, 1) + D - z0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[(j * N + i) * 4 + 3] = H(x0 + (i + .5) / N * w, z0 + (j + .5) / N * h);
  for (const [lx, ly, lz, lk] of P) { const i0 = Math.max(1, Math.floor((lx - D - x0) / w * N)), i1 = Math.min(N - 2, Math.ceil((lx + D - x0) / w * N)), j0 = Math.max(1, Math.floor((lz - D - z0) / h * N)), j1 = Math.min(N - 2, Math.ceil((lz + D - z0) / h * N));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const o = (j * N + i) * 4, dx = lx - (x0 + (i + .5) / N * w), dz = lz - (z0 + (j + .5) / N * h), dy = ly - d[o + 3] - .25, q = Math.max(.6, Math.hypot(dx, dy, dz)); if (q > D) continue; const e = lk / Math.pow(q, 1.7) * Math.pow(1 - Math.pow(q / D, 4), 2) / q; d[o] += dx * e; d[o + 1] += dy * e; d[o + 2] += dz * e; } }
  const hf = new Uint16Array(d.length); for (let i = 0; i < d.length; i++) hf[i] = THREE.DataUtils.toHalfFloat(d[i]);
  const tex = new THREE.DataTexture(hf, N, N, THREE.RGBAFormat, THREE.HalfFloatType); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true; const c = new THREE.Color('#ffbf70'), box = new THREE.Vector4(x0, z0, w, h), k = new THREE.Vector4(c.r, c.g, c.b, 0);
  for (const q of [tex, box, k]) q.clone = () => q; return { tex, box, k };
}

/* ═════════ 環境 ═════════ */
export function makeEnv(o) {
  const { renderer, scene, camera } = o, mobile = !!o.mobile, townFree = o.townFree || (() => true), keepOut = o.keepOut || [];
  const Q = new URLSearchParams(location.search), HIDE = new Set((Q.get('ishide') || '').split(',').filter(Boolean));
  renderer.info.autoReset = false; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const lampM = lampMap(o.lampSpots || []); directChunks(lampM); renderer.toneMapping = THREE.CustomToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const UT = { value: 0 }, WIND = { value: 0 };

  /* 天空：漸層＋太陽＋月亮＋星星，顏色跟著時間換；同一個天空也拿來做反光 */
  const SKYU = { uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uGrd: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() }, uSunK: { value: 1 }, uMoon: { value: new THREE.Vector3(0, 1, 0) }, uNight: { value: 0 }, uStars: { value: 1 } };
  function skyMesh(r, stars) { const g = new THREE.SphereGeometry(r, 48, 24); const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: Object.assign({}, SKYU, { uStars: { value: stars ? 1 : 0 } }),
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 uTop, uMid, uHor, uGrd, uSun, uSunC, uMoon; uniform float uSunK, uNight, uStars; varying vec3 vD;
      float h3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      void main(){ vec3 d = normalize(vD); float y = d.y;
        vec3 c = y > 0. ? mix(uHor, uMid, smoothstep(0., .22, y)) : mix(uHor, uGrd, smoothstep(0., .25, -y)); c = y > 0. ? mix(c, uTop, smoothstep(.2, .85, y)) : c;
        float dusk=1.-smoothstep(.0,.32,abs(normalize(uSun).y));
        c=mix(c, vec3(1.,.49,.26),dusk*.29*(1.-uNight)*(1.-smoothstep(0.,.44,abs(y))));
        float sd = max(dot(d, normalize(uSun)), 0.); c += uSunC * (pow(sd, 8.) * .35 + pow(sd, 400.) * 6.) * uSunK;
        float md = max(dot(d, normalize(uMoon)), 0.); c += vec3(.75,.82,1.) * (smoothstep(.99955, .99975, md) * 3.2 + pow(md, 300.) * .25 + pow(md, 12.) * .04) * uNight;
        if (uStars > .5 && uNight > .01 && y > .02) { vec3 p = d * 260.; vec3 ip = floor(p), fp = fract(p) - .5; float r = h3(ip);
          if (r > .985) { float b = (r - .985) / .015; float s = smoothstep(.42, 0., length(fp)) * (.35 + b * 1.6); c += vec3(.9,.92,1.) * s * uNight * smoothstep(.02, .2, y); } }
        gl_FragColor = vec4(c * 1.15, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    const me = new THREE.Mesh(g, m); me.renderOrder = -1; me.frustumCulled = false; return me; }
  const sky = skyMesh(2000, true); scene.add(sky);
  const pm = new THREE.PMREMGenerator(renderer); const envSc = new THREE.Scene(); envSc.add(skyMesh(100, false)); let envRT = null;
  scene.fog = new THREE.FogExp2('#a6d2f0', .0011);
  const hemi = new THREE.HemisphereLight('#fff3dc', '#b39a6a', .8); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffe6bd', 2.9); sun.castShadow = true; const SS = mobile ? 2048 : 4096; sun.shadow.mapSize.set(SS, SS);
  /* 陰影只用得到「深度」，three 另外配的彩色那張（2048 時 16.8MB）沒人看：先給一張最小格式的，手機省 12.6MB，畫面一樣（2026/12/24 島常常當機） */
  { const sm = sun.shadow.map = new THREE.WebGLRenderTarget(SS, SS, { format: THREE.RedFormat }), dt = sm.depthTexture = new THREE.DepthTexture(SS, SS, THREE.UnsignedIntType); dt.format = THREE.DepthFormat; dt.compareFunction = THREE.LessEqualCompare; dt.minFilter = dt.magFilter = THREE.LinearFilter; }
  const SHC = { x: -2, z: -80 };
  Object.assign(sun.shadow.camera, { left: -175, right: 175, top: 175, bottom: -175, near: 1, far: 900 }); sun.shadow.bias = -.0004; sun.shadow.camera.layers.mask = 3; sun.shadow.intensity = .62; /* 影子鏡頭要自己的圖層：不設的話 three 會拿主鏡頭那一層（只有 31），整張陰影圖是空的，島上什麼影子都沒有 */ sun.shadow.normalBias = .08;
  sun.target.position.set(SHC.x, 0, SHC.z); scene.add(sun, sun.target); sun.layers.enable(31); const shRT = new THREE.WebGLRenderTarget(4, 4); sun.shadow.camera.updateProjectionMatrix();
  /* 雲 */
  function cloudTex(seed) { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); const r = mulberry(seed);
    const puffs = []; for (let i = 0; i < 14; i++) { const x = 70 + r() * 372, y = 150 - Math.sin((x - 70) / 372 * Math.PI) * 70 - r() * 25, s = 34 + r() * 46 * Math.sin((x - 70) / 372 * Math.PI + .2); puffs.push([x, y, s]); }
    for (const [x, y, s] of puffs) { const gr = g.createRadialGradient(x, y + s * .35, s * .2, x, y, s); gr.addColorStop(0, 'rgba(196,212,230,1)'); gr.addColorStop(.8, 'rgba(214,226,240,1)'); gr.addColorStop(1, 'rgba(214,226,240,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
    for (const [x, y, s] of puffs) { const gr = g.createRadialGradient(x - s * .2, y - s * .35, s * .1, x, y - s * .1, s * .9); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.7, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - s * .1, s * .9, 0, 7); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  /* 雲：四張雲畫在同一張圖上，16 朵合成一個網格（一次畫完），整圈慢慢轉 */
  const clouds = new THREE.Group(); clouds.position.set(CX, 0, CZ); scene.add(clouds);
  const cloudMat = new THREE.MeshBasicMaterial({ fog: false, depthWrite: false, transparent: true, opacity: .95, color: new THREE.Color(2.3, 2.3, 2.35) });
  { const r = mulberry(9); const at = document.createElement('canvas'); at.width = 1024; at.height = 512; const ag = at.getContext('2d');
    [1, 2, 3, 4].forEach((sd, i) => ag.drawImage(cloudTex(sd).image, (i % 2) * 512, (i >> 1) * 256)); const tx = new THREE.CanvasTexture(at); tx.colorSpace = THREE.SRGBColorSpace; cloudMat.map = tx;
    const gs = []; for (let i = 0; i < 16; i++) { const a = r() * 6.283, R = 700 + r() * 500, s = 170 + r() * 160; const g = new THREE.PlaneGeometry(s, s / 2); const uv = g.attributes.uv, cx = (i % 4) % 2 * .5, cy = 1 - ((i % 4) >> 1) * .5 - .5; for (let k = 0; k < uv.count; k++) uv.setXY(k, cx + uv.getX(k) * .5, cy + uv.getY(k) * .5);
      const ob = new THREE.Object3D(); ob.position.set(Math.cos(a) * R, 90 + r() * 170, Math.sin(a) * R); ob.lookAt(0, ob.position.y * .6, 0); ob.updateMatrix(); g.applyMatrix4(ob.matrix); gs.push(g); }
    const cm = new THREE.Mesh(mergeGeometries(gs), cloudMat); cm.frustumCulled = false; cm.renderOrder = -1; cm.userData.keep = 1; clouds.add(cm); }

  /* ── 地面貼圖 ── */
  function canvasTex(draw, size = 512, rep = true) { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); draw(g, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; return t; }
  const wrapDraw = (g, S, x, y, f) => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { if (Math.abs(x + dx - S / 2) < S * .75 && Math.abs(y + dy - S / 2) < S * .75) f(x + dx, y + dy); } };
  const TEX_GRASS = canvasTex((g, S) => { const r = mulberry(3); g.fillStyle = '#5f9e3a'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S, s = 30 + r() * 70; wrapDraw(g, S, x, y, (X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, s); gr.addColorStop(0, r() < .5 ? 'rgba(120,178,70,.35)' : 'rgba(70,128,46,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(X - s, Y - s, s * 2, s * 2); }); }
    const cols = ['#7fbf4a', '#6aad3e', '#93cc56', '#4f8f33', '#a7d662', '#5c9c39']; g.lineCap = 'round';
    for (let i = 0; i < 9000; i++) { const x = r() * S, y = r() * S, l = 4 + r() * 9, a = -Math.PI / 2 + (r() - .5) * 1.1; g.strokeStyle = cols[(r() * cols.length) | 0]; g.lineWidth = 1 + r() * 1.4; wrapDraw(g, S, x, y, (X, Y) => { g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a) * l * .5 + 1.5, Y + Math.sin(a) * l * .5, X + Math.cos(a) * l, Y + Math.sin(a) * l); g.stroke(); }); } });
  const TEX_SAND = canvasTex((g, S) => { const r = mulberry(5); g.fillStyle = '#e9cf9a'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) { const x = r() * S, y = r() * S, s = 40 + r() * 90; wrapDraw(g, S, x, y, (X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, s); gr.addColorStop(0, r() < .5 ? 'rgba(250,228,180,.45)' : 'rgba(212,180,128,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(X - s, Y - s, s * 2, s * 2); }); }
    for (let k = 0; k < 14; k++) { const y0 = r() * S; g.strokeStyle = 'rgba(200,166,110,.22)'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= S; x += 8) g.lineTo(x, y0 + Math.sin(x / S * Math.PI * 4 + k) * 6); g.stroke(); }
    for (let i = 0; i < 26000; i++) { const v = r(); g.fillStyle = v < .5 ? 'rgba(170,135,85,.45)' : v < .8 ? 'rgba(255,246,222,.6)' : 'rgba(140,120,100,.4)'; wrapDraw(g, S, r() * S, r() * S, (X, Y) => g.fillRect(X, Y, 1.3, 1.3)); }
    for (let i = 0; i < 140; i++) { const x = r() * S, y = r() * S, s = 1.5 + r() * 3; wrapDraw(g, S, x, y, (X, Y) => { g.fillStyle = ['#cdb89a', '#f4ece0', '#b9a07c'][(r() * 3) | 0]; g.beginPath(); g.ellipse(X, Y, s, s * .7, r() * 3, 0, 7); g.fill(); }); } });
  const TEX_DIRT = canvasTex((g, S) => { const r = mulberry(8); g.fillStyle = '#a9855a'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 50; i++) { const x = r() * S, y = r() * S, s = 30 + r() * 60; wrapDraw(g, S, x, y, (X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, s); gr.addColorStop(0, r() < .5 ? 'rgba(190,156,108,.5)' : 'rgba(130,98,62,.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(X - s, Y - s, s * 2, s * 2); }); }
    for (let i = 0; i < 18000; i++) { g.fillStyle = r() < .5 ? 'rgba(90,66,40,.4)' : 'rgba(220,196,150,.4)'; wrapDraw(g, S, r() * S, r() * S, (X, Y) => g.fillRect(X, Y, 1.5, 1.5)); }
    for (let i = 0; i < 260; i++) { const x = r() * S, y = r() * S, s = 2 + r() * 5; wrapDraw(g, S, x, y, (X, Y) => { g.fillStyle = 'rgba(60,44,30,.35)'; g.beginPath(); g.ellipse(X + 1, Y + 1.5, s, s * .7, 0, 0, 7); g.fill(); g.fillStyle = ['#c8b8a0', '#9c8c78', '#ddd0bc'][(r() * 3) | 0]; g.beginPath(); g.ellipse(X, Y, s, s * .7, r() * 3, 0, 7); g.fill(); }); } });
  const TEX_ROCK = canvasTex((g, S) => { const r = mulberry(12); g.fillStyle = '#8d8a80'; g.fillRect(0, 0, S, S); for (let i = 0; i < 400; i++) { const x = r() * S, y = r() * S, w = 20 + r() * 80, h = 10 + r() * 30; wrapDraw(g, S, x, y, (X, Y) => { g.fillStyle = `rgba(${150 + r() * 40 | 0},${148 + r() * 40 | 0},${138 + r() * 40 | 0},.35)`; g.fillRect(X, Y, w, h); g.fillStyle = 'rgba(60,58,52,.25)'; g.fillRect(X, Y + h, w, 2); }); } for (let i = 0; i < 120; i++) wrapDraw(g, S, r() * S, r() * S, (X, Y) => { g.fillStyle = 'rgba(110,140,70,.35)'; g.beginPath(); g.arc(X, Y, 4 + r() * 10, 0, 7); g.fill(); }); });
  const TEX_MACRO = canvasTex((g, S) => { const im = g.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S, v = y / S; const n = (k, o) => { let s = 0, a = .5, f = k; for (let i = 0; i < o; i++) { s += a * (Math.sin((u * f + .3 * Math.sin(v * f * 6.283 * .5)) * 6.283) * Math.sin((v * f + .2 * Math.cos(u * f * 6.283)) * 6.283) * .5 + .5); a *= .5; f *= 2; } return s; };
    const a = n(2, 4), b = n(3, 3); const o = (y * S + x) * 4; im.data[o] = a * 255; im.data[o + 1] = b * 255; im.data[o + 2] = 128; im.data[o + 3] = 255; } g.putImageData(im, 0, 0); }, 256);
  TEX_MACRO.colorSpace = THREE.NoColorSpace;

  /* ── 地形網格 ── */
  const BOX = new THREE.Vector4(CX - SIZE / 2, CZ - SIZE / 2, SIZE, SIZE);
  const groundSeason=WINTER.season;groundSeason.value=0;WINTER.box.value=BOX;
  let terrain, HT, depthT;
  {
    const N = mobile ? 320 : 420; const g = new THREE.PlaneGeometry(SIZE, SIZE, N, N); g.rotateX(-Math.PI / 2); g.translate(CX, 0, CZ);
    GN = N; GSTEP = SIZE / N; GX0 = CX - SIZE / 2; GZ0 = CZ - SIZE / 2;
    const p = g.attributes.position, hv = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) { const y = Hraw(p.getX(i), p.getZ(i)); p.setY(i, y); hv[i] = y; }
    softenTrails(hv,p,N,GSTEP,pathD);
    GH = hv;   // 之後 H() 都照網格三角形算
    g.computeVertexNormals(); const nn = g.attributes.normal, spl = new Float32Array(p.count * 3);
    const townD = (x, z) => { let d = Math.hypot(x, z) - 6.4; for (const q of (o.roads || [])) d = Math.min(d, segDist(x, z, q[0], q[1], q[2], q[3])); return d; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), C = coast(x, z);
      let sand = 1 - smoothstep(sandW(x, z, C.wS) - 2, sandW(x, z, C.wS) + 2, C.c); sand = Math.max(sand, 1 - smoothstep(WL + .05, WL + .3, y)); sand *= 1 - C.wE * .85;
      const pd = pathD(x, z); const dirt = C.c > 6 && rectDist(x, z) > .5 ? 1 - smoothstep(z < -175 || Math.abs(x)>100 ? 1.9 : 1.2, z < -175 || Math.abs(x)>100 ? 3.6 : 2.6, pd + (fbm(x * .4, z * .4, 2) - .5) * 1.2) : 1 - smoothstep(.8, 1.5, townD(x, z) + (fbm(x * .35, z * .35, 2) - .5) * .5);
      const rock = Math.max(smoothstep(.74, .56, nn.getY(i)), C.wE * (1 - smoothstep(4, 10, C.sE)) * smoothstep(WL, WL + 1.2, y) * smoothstep(3, 10, rectDist(x, z) + 6));
      spl[i * 3] = sand; spl[i * 3 + 1] = dirt; spl[i * 3 + 2] = rock; }
    /* 草地遮罩＋高度：給草葉著色器、水的深淺用（512×512，一格約 0.65 公尺） */
    { const GW = 512, hf = new Uint16Array(GW * GW * 4), dd = new Uint8Array(GW * GW * 4); const f = THREE.DataUtils.toHalfFloat, hs = new Float32Array(GW * GW), st = SIZE / GW;
      for (let j = 0; j < GW; j++) for (let i = 0; i < GW; i++) hs[j * GW + i] = H(BOX.x + (i + .5) * st, BOX.y + (j + .5) * st);
      for (let j = 0; j < GW; j++) for (let i = 0; i < GW; i++) { const x = BOX.x + (i + .5) * st, z = BOX.y + (j + .5) * st, y = hs[j * GW + i];
        const o = (j * GW + i) * 4; dd[o] = clamp((y - WL + 8) / 10, 0, 1) * 255; dd[o + 3] = 255;
        let gm = 0;
        if (y > WL + .3) { const C = coast(x, z), i0 = Math.max(0, i - 1), i1 = Math.min(GW - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(GW - 1, j + 1);
          const sl = Math.hypot(hs[j * GW + i1] - hs[j * GW + i0], hs[j1 * GW + i] - hs[j0 * GW + i]) / (2 * st);
          gm = smoothstep(sandW(x, z, C.wS) - .5, sandW(x, z, C.wS) + 3.5, C.c) * smoothstep(1.4, 2.6, pathD(x, z)) * (1 - C.wE * (1 - smoothstep(6, 12, C.sE))) * (1 - smoothstep(.55, .8, sl));
          if (gm > 0 && !townFree(x, z, .35)) gm = 0;
          gm *= .55 + .45 * fbm(x * .07 + 9, z * .07, 3) * 1.6; }
        hf[o] = f(y); hf[o + 1] = f(Math.min(1, gm)); hf[o + 2] = f(fbm(x * .03, z * .03 + 7, 3)); hf[o + 3] = f(1); }
      HT = new THREE.DataTexture(hf, GW, GW, THREE.RGBAFormat, THREE.HalfFloatType); HT.magFilter = HT.minFilter = THREE.LinearFilter; HT.needsUpdate = true;
      WINTER.ht.value = HT; depthT = new THREE.DataTexture(dd, GW, GW); depthT.magFilter = depthT.minFilter = THREE.LinearFilter; depthT.needsUpdate = true; }
    /* 載入時把「草/沙/泥/岩混色」整片算一次 */
    const BAKE = mobile ? 2048 : 4096;
    const rt = new THREE.WebGLRenderTarget(BAKE, BAKE, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    rt.texture.colorSpace = THREE.SRGBColorSpace; rt.texture.anisotropy = 8;
    const bakeMat = new THREE.ShaderMaterial({
      uniforms: { tG: { value: TEX_GRASS }, tS: { value: TEX_SAND }, tD: { value: TEX_DIRT }, tR: { value: TEX_ROCK }, tM: { value: TEX_MACRO }, uBox: { value: BOX }, uWL: { value: WL } },
      vertexShader: `attribute vec3 splat; varying vec3 vSp; varying vec3 vWp; uniform vec4 uBox;
        void main(){ vSp = splat; vWp = (modelMatrix*vec4(position,1.)).xyz; gl_Position = vec4((vWp.xz - uBox.xy) / uBox.zw * 2. - 1., 0., 1.); }`,
      fragmentShader: `uniform sampler2D tG,tS,tD,tR,tM; uniform float uWL; varying vec3 vSp; varying vec3 vWp;
        void main(){ vec2 wuv = vWp.xz;
          vec4 mac = texture2D(tM, wuv / 70.); vec4 mac2 = texture2D(tM, wuv / 23. + .37);
          float bn = (mac2.r - .5) * .9;
          float sandW = clamp(vSp.x + bn * .35, 0., 1.), dirtW = clamp(vSp.y + bn * .5 - .1, 0., 1.), rockW = clamp(vSp.z + bn * .3, 0., 1.);
          vec3 gA = texture2D(tG, wuv / 5.).rgb, gB = texture2D(tG, wuv / 11. + .5).rgb;
          vec3 gg = mix(gA, gB, .5); float gl = dot(gg, vec3(.3,.59,.11));
          float pt = smoothstep(.42, .62, mac.r * .5 + mac2.r * .5);
          vec3 grass = mix(vec3(.112,.307,.112), vec3(.322,.463,.125), pt) * mix(1., gl / .26, .35);
          float north = max(smoothstep(100.,148.,abs(wuv.x)),smoothstep(175.,225.,-wuv.y));
          grass *= mix(vec3(1.),mix(vec3(.62,.83,.9),vec3(1.36,1.08,.74),smoothstep(.26,.7,mac.g)),north);
          float hills = smoothstep(4.,48.,vWp.y);
          grass = mix(grass,vec3(.064,.258,.187)*(.73+.76*pt),hills*.59);
          float bloom = smoothstep(.52,.71,mac2.g+.17*mac.r-.085);
          grass = mix(grass,vec3(.54,.52,.17),bloom*.24*(1.-hills));
          vec3 sand = mix(texture2D(tS, wuv / 4.5).rgb, texture2D(tS, wuv / 13.).rgb, .4) * (.92 + mac.g * .16) * vec3(1.14,1.0,.82);
          float wet = 1. - smoothstep(uWL - .25, uWL + .55, vWp.y); sand *= mix(1., .68, wet); sand = mix(sand, sand * vec3(.9,.95,1.05), wet);
          vec3 dirt = mix(texture2D(tD, wuv / 3.5).rgb, vec3(.66,.43,.234), .59) * 1.1 * (.92 + mac.r * .16);
          vec3 rock = texture2D(tR, wuv / 6.).rgb * mix(vec3(.74,.79,.89),vec3(1.02,.95,.87),mac2.r);
          float shoulder = smoothstep(.08,.35,dirtW)*(1.-smoothstep(.35,.68,dirtW));
          grass=mix(grass,vec3(.48,.471,.18),shoulder*.41);
          vec2 tile=wuv*vec2(1.8,2.2);
          tile.x+=.5*mod(floor(tile.y),2.);
          vec2 uv=fract(tile)-.5;
          float cobble=1.-smoothstep(.36,.48,length(uv*vec2(.93,1.12)));
          dirt*=.94+.14*cobble*smoothstep(.41,.56,mac.g);
          vec3 col = mix(grass, sand, smoothstep(.35, .65, sandW)); col = mix(col, dirt, smoothstep(.3, .7, dirtW)); col = mix(col, rock, smoothstep(.35, .7, rockW));
          gl_FragColor = vec4(col, 1.);
          #include <colorspace_fragment>
        }`,
      side: THREE.DoubleSide, depthTest: false, depthWrite: false });
    g.setAttribute('splat', new THREE.BufferAttribute(spl, 3));
    { const bs = new THREE.Scene(); bs.add(new THREE.Mesh(g, bakeMat)); const prevRT = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(bs, camera); renderer.setRenderTarget(prevRT); bakeMat.dispose();
      /* 草、沙、泥、岩的原圖已經混進上面那張大圖，之後用不到：馬上還給手機 */
      for (const t of [TEX_GRASS, TEX_SAND, TEX_DIRT, TEX_ROCK, TEX_MACRO]) { t.dispose(); t.image.width = t.image.height = 1; } }
    const TEX_DET = canvasTex((g2, S) => { const r = mulberry(41); g2.fillStyle = '#808080'; g2.fillRect(0, 0, S, S); g2.lineCap = 'round';
      for (let i = 0; i < 40; i++) { const x = r() * S, y = r() * S, q = 30 + r() * 50, v = r() < .5 ? 142 : 116; wrapDraw(g2, S, x, y, (X, Y) => { const gr = g2.createRadialGradient(X, Y, 0, X, Y, q); gr.addColorStop(0, `rgba(${v},${v},${v},.5)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g2.fillStyle = gr; g2.fillRect(X - q, Y - q, q * 2, q * 2); }); }
      for (let i = 0; i < 130; i++) { const x = r() * S, y = r() * S, l = 9 + r() * 6, v = r() < .55 ? 168 : 98; g2.strokeStyle = `rgba(${v},${v},${v},.75)`; g2.lineWidth = 4.5; wrapDraw(g2, S, x, y, (X, Y) => { for (const a of [-.62, 0, .62]) { g2.beginPath(); g2.moveTo(X + a * 5, Y); g2.quadraticCurveTo(X + a * 6, Y - l * .6, X + a * l * 1.1, Y - l * (1 - Math.abs(a) * .35)); g2.stroke(); } }); } }, 512);
    TEX_DET.colorSpace = THREE.NoColorSpace;
    const m = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { groundClock:UT, groundSeason, tB: { value: rt.texture }, tDet: { value: TEX_DET }, uBox: { value: BOX } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix*vec4(transformed,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float groundClock,groundSeason; uniform sampler2D tB, tDet; uniform vec4 uBox; varying vec3 vWp;')
        .replace('#include <map_fragment>', `
          vec3 base = texture2D(tB, (vWp.xz - uBox.xy) / uBox.zw).rgb;
          float det = texture2D(tDet, vWp.xz / 4.4).r;
          float near = 1. - smoothstep(18., 55., length(vWp - cameraPosition));
          float leafMask=smoothstep(.005,.105,base.g-base.r*.84);
          if(groundSeason>2.5){
            float snow=smoothstep(.14,.56,det+.14*clamp(vWp.y/55.,0.,1.));
            // 雪地有起伏：高處亮、凹處偏藍，跟石板和天空分得開
            float drift=.5+.25*sin(vWp.x*.21+1.7*sin(vWp.z*.13))+.25*sin(vWp.z*.29+1.3*sin(vWp.x*.17+2.));
            vec3 snowC=mix(vec3(.46,.61,.86),vec3(.86,.91,.98),smoothstep(.12,.80,drift));
            base=mix(base,snowC*(.84+det*.30),max(snow,.72)*leafMask*.97);
          }else if(groundSeason>1.5){
            base=mix(base,vec3(.57,.34,.12)*(.52+det),leafMask*.46);
          }else if(groundSeason<.5){
            base=mix(base,vec3(.34,.51,.145),leafMask*.21);
          }
          // 陡坡露出的岩壁：一塊塊堆起來的圓角岩塊，跟房子牆腳的疊石同一種感覺。
          // 用平滑的坡面方向判斷，不照單一三角形，岩壁邊緣才不會變成一格一格。
          vec3 slopeN=normalize((vec4(vNormal,0.)*viewMatrix).xyz);
          float wall=(1.-smoothstep(.70,.80,abs(slopeN.y)+(det-.5)*.16+.035*sin(vWp.x*.9+sin(vWp.z*.7)*2.)))*smoothstep(1.5,5.,vWp.y);
          if(wall>.001){
            vec3 rp=vWp*vec3(.34,.56,.34)+.16*sin(vWp.zxy*vec3(1.1,.9,1.3));
            vec3 ri=floor(rp-.5);float f1=9.,f2=9.;vec3 near1=vec3(0.),id1=vec3(0.);
            for(int k=0;k<8;k++){
              vec3 cell=ri+vec3(float(k&1),float((k>>1)&1),float(k>>2));
              vec3 h3=fract(sin(vec3(dot(cell,vec3(12.7,31.1,7.4)),dot(cell,vec3(26.9,18.3,24.6)),dot(cell,vec3(11.3,27.1,12.4))))*4375.5);
              vec3 dv=rp-(cell+.5+(h3-.5)*.62);float dd=length(dv);
              if(dd<f1){f2=f1;f1=dd;near1=dv;id1=h3;}else if(dd<f2)f2=dd;
            }
            // 每塊自己決定要不要露出來：岩壁邊緣是零星的石頭，不是一條切齊的線；石縫裡長草或積雪
            float show=smoothstep(.40,.52,wall+(id1.z-.5)*.62)*smoothstep(.035,.13,f2-f1);
            float up1=clamp(.5+near1.y*1.15,0.,1.);
            vec3 sideN=normalize(near1*vec3(1.,1.3,1.)+slopeN*.42);
            float lit=.5+.5*dot(sideN,normalize(vec3(-.35,.85,.42)));
            vec3 stoneC=mix(vec3(.215,.197,.176),vec3(.520,.475,.405),clamp(id1.x*.34+lit*.72,0.,1.));
            stoneC*=(.62+.38*smoothstep(.03,.30,f2-f1))*(.95+.10*sin(vWp.y*5.+id1.y*30.+vWp.x*.4));
            float top1=smoothstep(.68,.95,up1+(det-.5)*.4)*(groundSeason>2.5?.95:.42);
            stoneC=mix(stoneC,groundSeason>2.5?vec3(.80,.87,.98):vec3(.30,.36,.13),top1);
            wall=show;base*=1.-.34*wall*(1.-show);
            base=mix(base,stoneC,wall);det=mix(det,.5,wall);
          }
          if(vWp.y< -1.){
            vec2 sea=vWp.xz;
            float time=groundClock*.51;
            float a=sin(sea.x*3.6+sin(2.3*sea.y+time)+time);
            float b=sin(sea.y*4.2+.95*sin(2.7*sea.x-time)-time*.74);
            float glint=pow(max(0.,1.-abs(a+b*.79)),5.);
            vec3 pale=mix(vec3(.215,.354,.324),vec3(.684,.634,.411),.55+.23*sin(sea.x*.66+sin(sea.y*.84))+.16*a*b);
            base=mix(base,pale+vec3(.21,.36,.32)*glint,smoothstep(1.,3.,-vWp.y));
          }
          diffuseColor.rgb *= base * mix(1., .55 + det * .9, near);`);
    };
    terrain = new THREE.Mesh(g, m); terrain.userData.season=groundSeason; terrain.receiveShadow = true; terrain.userData.keep = 1; terrain.renderOrder = 5; /* 地面最後畫：被房子和人擋住的地方就不用白畫一次 */ scene.add(terrain);
  }

  /* ── 水 ── */
  const WATER_N = (() => { const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), im = g.createImageData(S, S); const r = mulberry(21);
    const W = []; for (let i = 0; i < 26; i++) { const kx = ((r() * 12) | 0) - 6, ky = ((r() * 12) | 0) - 6; if (!kx && !ky) continue; W.push([kx, ky, .6 / Math.hypot(kx, ky) ** 1.1, r() * 6.283]); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let dx = 0, dy = 0; const u = x / S, v = y / S; for (const [kx, ky, a, ph] of W) { const c2 = Math.cos((kx * u + ky * v) * 6.283 + ph) * a * 6.283; dx += c2 * kx; dy += c2 * ky; } const n = new THREE.Vector3(-dx * .05, -dy * .05, 1).normalize(); const o = (y * S + x) * 4; im.data[o] = (n.x * .5 + .5) * 255; im.data[o + 1] = (n.y * .5 + .5) * 255; im.data[o + 2] = (n.z * .5 + .5) * 255; im.data[o + 3] = 255; }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const WATERU = { uDay: { value: 1 }, uDusk: { value: 0 } };   // uDusk：傍晚海面染成橘色（2026/12/26 Harry 同意）
  let water, waterMats;
  {
    const g = new THREE.PlaneGeometry(3000, 3000, mobile ? 64 : 140, mobile ? 64 : 140); g.rotateX(-Math.PI / 2); g.translate(CX, 0, CZ);
    const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .16, metalness: 0, transparent: true, normalMap: WATER_N, normalScale: new THREE.Vector2(.7, .7), envMapIntensity: .55 });
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uT: UT, uDep: { value: depthT }, uBox: { value: BOX }, uN: { value: WATER_N }, uDay: WATERU.uDay, uDusk: WATERU.uDusk });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying vec3 vW;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec3 wp0 = (modelMatrix * vec4(transformed,1.)).xyz;
          transformed.y += sin(wp0.x*.09+uT*1.1)*.12 + sin(wp0.z*.12-uT*.9)*.1 + sin((wp0.x-wp0.z)*.23+uT*1.7)*.04; vW = (modelMatrix*vec4(transformed,1.)).xyz;`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT, uDay, uDusk; uniform sampler2D uDep, uN; uniform vec4 uBox; varying vec3 vW;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 duv = (vW.xz - uBox.xy) / uBox.zw;
          float dep = (duv.x < 0. || duv.y < 0. || duv.x > 1. || duv.y > 1.) ? -7. : texture2D(uDep, duv).r * 10. - 8.;
          vec3 deep = vec3(.024,.109,.272), mid = vec3(.019,.323,.478), shal = vec3(.132,.645,.565);
          vec3 wc = mix(deep, mid, smoothstep(-6.8, -3.5, dep)); wc = mix(wc, shal, smoothstep(-2.4, -.25, dep)); wc = mix(wc, vec3(.10,.10,.22), uDusk * .5);
          float fN = texture2D(uN, vW.xz * .07 + vec2(uT*.01, -uT*.013)).r;
          float band = smoothstep(-1.7, -.6, dep) * (1. - smoothstep(-.6, -.25, dep));
          #ifdef LOWQ
          float lines = 0.;
          #else
          float lines = smoothstep(.86, .99, sin(dep*7. - uT*1.4 + fN*3.)) * band * .6;
          #endif
          float edge = smoothstep(-.32, -.05, dep);
          float lace=band*pow(max(0.,cos(16.*dep+fN*2.1-uT*1.22)),8.)*.38;
          float foam = clamp(max(lines+lace, edge * (.65 + fN * .5)), 0., 1.);
          diffuseColor.rgb = mix(wc, vec3(.97,.99,1.) * mix(.35, 1., uDay), foam);
          diffuseColor.a = mix(mix(.97, .62, smoothstep(-2.4, -.1, dep)), 1., foam);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat wDist = length(vW - cameraPosition); roughnessFactor = mix(mix(.2, .42, smoothstep(8., 70., wDist)), .9, foam);')
        .replace('#include <normal_fragment_maps>', `
          vec3 n1 = texture2D(uN, vW.xz * .045 + vec2(uT*.012, uT*.008)).xyz * 2. - 1.;
          #ifdef LOWQ
          vec3 n2 = n1;
          #else
          vec3 n2 = texture2D(uN, vW.xz * .11 + vec2(-uT*.017, uT*.011)).xyz * 2. - 1.;
          #endif
          vec3 mapN = normalize(vec3((n1.xy + n2.xy) * .5 * (1. - foam * .8), 1.));
          mapN.xy *= normalScale * (1. - .65 * smoothstep(12., 80., length(vW - cameraPosition)));
          normal = normalize( tbn * mapN );`)
        .replace('#include <tonemapping_fragment>', CH.tonemapping_fragment.replace(CH0.t, '') + '\n  { float gz = 1. - max(dot(normalize(vViewPosition), normal), 0.); gl_FragColor.rgb += uDusk * mix(vec3(1., .30, .06), vec3(1., .46, .16), gz) * .62 * smoothstep(.62, .97, gz + mapN.x * .5 + mapN.y * .35); }\n  gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.4));\n' + CH0.t);
    };
    m.customProgramCacheKey = () => 'waterH';
    const mL = m.clone(); mL.onBeforeCompile = m.onBeforeCompile; mL.customProgramCacheKey = () => 'waterL'; mL.defines = Object.assign({}, m.defines, { LOWQ: '' }); waterMats = [mL];
    water = new THREE.Mesh(g, mL); water.position.y = WL - .02; water.renderOrder = 2; water.userData.keep = 1; scene.add(water);
  }

  /* ── 草葉場 ── */
  let grassField = null;
  let clearAt = null; function clearGrass(x, z, rx, rz) { clearAt = [x, z, rx, rz]; if (grassField) grassField.material.uniforms.uClear.value.set(...clearAt); }
  function makeGrass() {
    /* 2026/12/23 作者看圖選「疏」：地面乾淨、偶爾幾叢短草（密的像雜草）。一片草 1 個三角形，14 片一叢 */
    const N = mobile ? 7000 : 18000, R = mobile ? 22 : 28, TUFT = 8;
    const base = new THREE.BufferGeometry();
    base.setAttribute('position', new THREE.Float32BufferAttribute([-.34, 0, 0, .34, 0, 0, -.5, .5, 0, .5, .5, 0, -.36, .84, 0, .36, .84, 0, 0, 1, 0], 3)); base.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
    const g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.attributes.position = base.attributes.position; g.instanceCount = N;
    const off = new Float32Array(N * 4), r = mulberry(31);
    /* 位置存成 -1～1，畫的時候乘固定的 uP，所以每株草的位置不會變。自動減輕負擔只縮小顯示範圍 uR（2026/12/31：以前位置也乘 uR，一調整腳邊的草全部移位） */
    let cx = 0, cz = 0, ch = 0; for (let i = 0; i < N; i++) { if (i % TUFT === 0) { cx = r() * 2 - 1; cz = r() * 2 - 1; ch = .35 + r() * .65; }
      const a = (i % TUFT) / TUFT * 6.283 + (r() - .5) * .5, d = (.03 + (i % 2) * .05) / R; off[i * 4] = cx + Math.cos(a) * d; off[i * 4 + 1] = cz + Math.sin(a) * d; off[i * 4 + 2] = ch * (.8 + r() * .2) * (i % 2 ? .8 : 1); off[i * 4 + 3] = a; }
    g.setAttribute('off', new THREE.InstancedBufferAttribute(off, 4));
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true,
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uT: { value: 0 }, uCam: { value: new THREE.Vector2() }, uP: { value: R }, uR: { value: R }, uHT: { value: null }, uBox: { value: BOX.clone() }, uLight: { value: new THREE.Color(1, 1, 1) }, uClear: { value: new THREE.Vector4(0, 0, 0, 0) }, wSeason: { value: 0 } }]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        attribute vec4 off; uniform float wSeason; uniform vec4 uClear; uniform float uT, uP, uR; uniform vec2 uCam; uniform sampler2D uHT; uniform vec4 uBox;
        varying float vH; varying vec3 vCol; varying float vShade;
        void main(){
          vec2 rel = mod(off.xy * uP - uCam + uP, 2.*uP) - uP; vec2 wxz = uCam + rel;
          vec2 huv = (wxz - uBox.xy) / uBox.zw; vec4 ht = texture2D(uHT, huv);
          float inside = step(0., huv.x) * step(huv.x, 1.) * step(0., huv.y) * step(huv.y, 1.);
          float dist = length(wxz - cameraPosition.xz);
          float fade = (1. - smoothstep(uR*.45, uR*.95, length(rel)));
          float h = (.17 + off.z * .15) * (.55 + ht.b * .8) * smoothstep(.12, .45, ht.g) * fade * inside;
          if (uClear.z > 0.) { vec2 q = (wxz - uClear.xy) / uClear.zw; h *= smoothstep(.85, 1.15, length(q)); }   /* 鋪了坐墊的地方不長草 */
          if (wSeason > 2.5) h *= off.z > .72 ? .8 : 0.;   /* 冬天大多被雪蓋住，只露出幾叢枯草 */
          float w = (.066 + off.z * .03) * (1. + smoothstep(8., uP, dist) * .5);
          vec3 p = position; vH = p.y;
          float ang = off.w; vec2 dir = vec2(sin(ang), cos(ang));
          float wind = sin(uT*1.8 + wxz.x*.35 + wxz.y*.22) * .5 + sin(uT*3.3 + wxz.x*.9) * .18 + .25;
          float bend = p.y * p.y * (.10 + .2 * wind) * h; float lean = p.y * p.y * (.35 + off.z * .5) * h;
          vec3 wp = vec3(wxz.x + dir.x * p.x * w + dir.y * lean + bend * .5, ht.r + p.y * h * (1. - .18 * p.y) - .03, wxz.y - dir.y * p.x * w + dir.x * lean + bend * .2);
          vec3 tip = mix(vec3(0.125,0.2675,0.0375), vec3(0.17,0.325,0.0525), ht.b);
          vCol = mix(vec3(.095,.205,.030), tip, pow(p.y, .8));
          if (wSeason > 2.5) vCol = mix(vec3(.20,.17,.10), vec3(.55,.52,.44), p.y);
          vShade = .78 + .22 * off.z;
          vec4 mvPosition = viewMatrix * vec4(wp, 1.); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        uniform vec3 uLight; varying float vH; varying vec3 vCol; varying float vShade;
        void main(){ vec3 c = vCol * vShade * 1.35; c += vec3(.07,.07,.01) * smoothstep(.7, 1., vH); gl_FragColor = vec4(c * uLight, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }` });
    mat.uniforms.wSeason = WINTER.season; mat.uniforms.uHT.value = HT; if (clearAt) mat.uniforms.uClear.value.set(...clearAt);
    grassField = new THREE.Mesh(g, mat); grassField.userData.max = N; grassField.userData.R = R; grassField.frustumCulled = false; grassField.userData.keep = 1; scene.add(grassField);
  }

  /* ── 模型擺設 ── */
  function windify(mat, k) { if (mat.userData.w) return; mat.userData.w = 1; const prev = mat.onBeforeCompile; mat.onBeforeCompile = (sh, r) => { prev && prev(sh, r); sh.uniforms.uWind = WIND; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    { vec3 ip = instanceMatrix[3].xyz; float hgt = max(0., position.y); float s = sin(uWind*1.7 + ip.x*.35 + ip.z*.27) + .45*sin(uWind*3.1 + ip.z*.6);
      transformed.x += s * hgt * ${k.toFixed(4)}; transformed.z += cos(uWind*1.3 + ip.x*.2) * hgt * ${(k * .6).toFixed(4)}; }
    #endif`); }; mat.customProgramCacheKey = () => 'wind' + k; }
  const placements = {}, colliders = [], fires = [];
  const put = (name, x, z, { s = 1, rot = null, y = null, tilt = 0, sink = 0 } = {}, rnd = Math.random) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - .5) * tilt, rot ?? rnd() * 6.283, (rnd() - .5) * tilt)); const m = new THREE.Matrix4().compose(new THREE.Vector3(x, (y ?? H(x, z)) - sink, z), q, typeof s === 'number' ? new THREE.Vector3(s, s, s) : s); (placements[name] ||= []).push(m); };
  const impCache = {};
  const cpM = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 v; void main(){ gl_FragColor = texture2D(t, v); }', depthTest: false, depthWrite: false, blending: THREE.NoBlending });
  const cpS = new THREE.Scene(), cpC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); { const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), cpM); q.frustumCulled = false; cpS.add(q); }
  function copyTex(from, to) { cpM.uniforms.t.value = from.texture; renderer.setRenderTarget(to); renderer.render(cpS, cpC); cpM.uniforms.t.value = null; }
  // 遠近兩層植被共用同一季色，保留原來的葉面明暗和樹幹。
  const foliage={value:new THREE.Vector4()};
  const tintLeaves=`uniform vec4 uFoliage;
    vec3 seasonalLeaf(vec3 c){
      float green = smoothstep(.0,.065,c.g-max(c.b,c.r*.83));
      float lum=dot(c,vec3(.3,.59,.11));
      return mix(c,uFoliage.rgb*(.13+lum),green*uFoliage.a);
    }`;
  function impostorOf(name, src) {
    if (impCache[name]) return impCache[name];
    const box = new THREE.Box3().setFromObject(src), size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
    const half = Math.max(size.x, size.z) / 2, W = 256, Hh = Math.max(128, Math.min(512, Math.round(W * size.y / (2 * half))));
    const cam = new THREE.OrthographicCamera(-half, half, size.y / 2, -size.y / 2, .1, 200); cam.position.set(ctr.x, ctr.y, ctr.z + half * 4 + 5); cam.lookAt(ctr);
    const sc = new THREE.Scene(); sc.environment = scene.environment; sc.environmentIntensity = .55;
    sc.add(new THREE.HemisphereLight('#e8f6ff', '#7d9a5a', .55)); const dl = new THREE.DirectionalLight('#fff1d8', 3.1); dl.position.set(ctr.x - .4, ctr.y + 1, ctr.z + 1); dl.target.position.copy(ctr); sc.add(dl, dl.target);
    const bakeImp = () => {
    const rt = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, samples: 4 });
    const cp = src.clone(); sc.add(cp);
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(prev); renderer.setClearColor(0x000000, 1);
    /* 反鋸齒用的暫存（8 張樹共約 42MB）只有畫的當下需要：複製到一般貼圖後馬上還回去 */
    const flat = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, depthBuffer: false }); copyTex(rt, flat); rt.dispose(); renderer.setRenderTarget(prev); sc.remove(cp); return flat; };
    const flat = bakeImp();
    const mat = new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { map: { value: null }, uSize: { value: new THREE.Vector2(half * 2, size.y) }, uY0: { value: box.min.y }, uLight: { value: new THREE.Color(1, 1, 1) }, uSnow: { value: 0 } }]),
      vertexShader: `#include <common>
        #include <fog_pars_vertex>
        uniform vec2 uSize; uniform float uY0; varying vec2 vUv;
        void main(){ vUv = uv; vec3 ip = instanceMatrix[3].xyz; float sc = length(instanceMatrix[0].xyz);
          vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); camR.y = 0.; camR = normalize(camR);
          vec3 wp = ip + camR * (position.x * uSize.x * sc) + vec3(0., (uY0 + position.y * uSize.y) * sc, 0.);
          vec4 mvPosition = viewMatrix * vec4(wp, 1.); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `#include <common>
        #include <fog_pars_fragment>
        ${tintLeaves}
        uniform sampler2D map; uniform vec3 uLight; uniform float uSnow; varying vec2 vUv;
        void main(){ vec4 c = texture2D(map, vUv); if (c.a < .5) discard; vec3 q = c.rgb / max(c.a, .001); float l = dot(q, vec3(.3,.59,.11)), g = smoothstep(.0,.05,q.g - max(q.b, q.r*.83)); ${/^Fir_/.test(name) ? '' : 'q = seasonalLeaf(q);'}
          q = mix(q, vec3(.80,.86,.95) * (.62 + l * .8), uSnow * g * ${/^Fir_/.test(name) ? 'smoothstep(.075, .27, l + (vUv.y - .5) * .12)' : 'smoothstep(.12, .30, l + (vUv.y - .6) * .34)'}); gl_FragColor = vec4(q * uLight, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }` });
    mat.uniforms.uFoliage=foliage;mat.uniforms.map.value = flat.texture; impMats.push(mat);
    mat.userData.full = flat.texture;
    /* 櫻花多拍一張沒有花的，冬天遠看也是枝條 */
    const blooms = []; src.traverse(q => { if (q.userData.bloom) blooms.push(q); });
    if (blooms.length) { blooms.forEach(q => { q.visible = false; }); mat.userData.bare = bakeImp().texture; blooms.forEach(q => { q.visible = true; }); }
    const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, .5, 0);
    return impCache[name] = { mat, geo };
  }
  const impMats = [];
  const IMP_KINDS = /CommonTree|CherryBlossom|PalmTree|^Fir_|^HillTree_/;
  const FOCUS = { value: new THREE.Vector3(0, 0, 60) }; const shrinkMats = {}; const PK = { x: 1e9, z: 0, yaw: 0, t: 0, cf: 0 }, fwd = new THREE.Vector3();
  function addShrink(mat) { if (mat.userData.shrink) return; mat.userData.shrink = 1; const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : () => '';
    mat.onBeforeCompile = (sh, r) => { prev && prev.call(mat, sh, r); sh.uniforms.uFocus = FOCUS; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uFocus;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 ipS = instanceMatrix[3].xyz; transformed *= 1. - smoothstep(uFocus.z - 9., uFocus.z, distance(ipS.xz, uFocus.xy)); }
      #endif`); };
    mat.customProgramCacheKey = () => prevKey() + 'shrink'; mat.needsUpdate = true; }
  /* 樹擋在鏡頭和人中間：擋到的那一塊變成細點透過去，不移動鏡頭（2026/12/27，沿路走時拉近會忽近忽遠）。SEE＝人在鏡頭座標的位置，w 是強度 */
  const SEE = { value: new THREE.Vector4(0, 0, -9, 0) }, seeV = new THREE.Vector3();
  function addSee(mat) { if (mat.userData.see) return; mat.userData.see = 1; const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : () => '';
    mat.onBeforeCompile = (sh, r) => { prev && prev.call(mat, sh, r); sh.uniforms.uFoliage=foliage;
      sh.fragmentShader=tintLeaves+'\n'+sh.fragmentShader.replace('#include <color_fragment>',mat.name === 'SoftFir' ? '#include <color_fragment>' : '#include <color_fragment>\ndiffuseColor.rgb = seasonalLeaf(diffuseColor.rgb);');
      sh.uniforms.uSee = SEE; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uSee;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (uSee.w > .01) { vec3 sP = -vViewPosition; float sT = dot(sP, uSee.xyz) / dot(uSee.xyz, uSee.xyz), sD = length(sP - uSee.xyz * sT) / max(sT, .05);
        float sF = max((1. - smoothstep(2.1, 2.7, sD)) * (1. - smoothstep(.8, .93, sT)), 1. - smoothstep(3.6, 5., -sP.z)) * uSee.w;
        if (sF > .02 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) < sF) discard; }`); };
    mat.customProgramCacheKey = () => prevKey() + 'see'; mat.needsUpdate = true; }
  function see(x, y, z, k) { camera.updateMatrixWorld(); seeV.set(x, y, z).applyMatrix4(camera.matrixWorldInverse); SEE.value.set(seeV.x, seeV.y, Math.min(-.5, seeV.z), k); }
  /* 每一種模型一組：所有擺放位置的矩陣先算好，每幾幀只挑「附近、在鏡頭前面」的塞進去畫（一種模型一次畫完，沒有浪費的頂點） */
  const groups = [];
  function buildInstances(lib) {
    const stats = {}, tmp = new THREE.Matrix4(), pv = new THREE.Vector3(), q = new THREE.Quaternion(), sv = new THREE.Vector3();
    for (const [name, mats] of Object.entries(placements)) {
      const src = lib[name]; if (!src) { console.warn('no model', name); continue; }
      src.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(src.matrixWorld).invert();
      const small = !/Bush/.test(name) && /Grass|Clover|Flower|Plant|Fern|Mushroom/.test(name), tree = IMP_KINDS.test(name), n = mats.length;
      const xs = new Float32Array(n), zs = new Float32Array(n); mats.forEach((m, i) => { xs[i] = m.elements[12]; zs[i] = m.elements[14]; });
      const G = { name, kind: tree ? 'tree' : small ? 'gc' : 'big', meshes: [], xs, zs, n, imp: null, selM: new Int32Array(n), selI: new Int32Array(n) };
      src.traverse(o => { if (!o.isMesh) return;
        const local = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), full = new Float32Array(n * 16);
        mats.forEach((m, i) => tmp.multiplyMatrices(m, local).toArray(full, i * 16));
        let mat = o.material; if (tree) addSee(mat); if (small) { const k2 = name + '|' + mat.uuid; const soft = !!mat.__snow; mat = shrinkMats[k2] ||= mat.clone(); addShrink(mat); if (soft) snowy(mat, 'herb'); }
        const im = new THREE.InstancedMesh(o.geometry, mat, n); im.instanceMatrix.array.set(full); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceMatrix.needsUpdate = true;
        im.castShadow = !small && !/Bush|Pebble|RockPath/.test(name); im.receiveShadow = true; im.frustumCulled = false; im.userData.keep = 1; im.userData.env = 1; scene.add(im); G.meshes.push({ im, full, bloom: o.userData.bloom });
        stats[name] = (stats[name] || 0) + o.geometry.index.count / 3 * n; });
      if (tree) { const { mat, geo } = impostorOf(name, src), full = new Float32Array(n * 16);
        mats.forEach((m, i) => { m.decompose(pv, q, sv); tmp.compose(pv, new THREE.Quaternion(), sv).toArray(full, i * 16); });
        const im = new THREE.InstancedMesh(geo, mat, n); im.instanceMatrix.array.set(full); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.userData.keep = 1; im.userData.env = 1; scene.add(im); G.imp = { im, full }; }
      groups.push(G);
    }
    return stats;
  }
  function fill(pair, sel, k) { const { im, full } = pair, arr = im.instanceMatrix.array; for (let j = 0; j < k; j++) { const i = sel[j] * 16; arr.set(full.subarray(i, i + 16), j * 16); } im.count = k; im.visible = k > 0; im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, k * 16); im.instanceMatrix.needsUpdate = true; }
  /* test(x, z, G) → 0 不畫、1 畫模型、2 畫看板 */
  function compact(G, test) { let a = 0, b = 0; for (let i = 0; i < G.n; i++) { const t = test(G.xs[i], G.zs[i], G); if (t === 1) G.selM[a++] = i; else if (t === 2) G.selI[b++] = i; } for (const pm of G.meshes) fill(pm, G.selM, pm.bloom && WINTER.season.value > 2.5 ? 0 : a); if (G.imp) fill(G.imp, G.selI, b); }

  /* ── 擺設：鎮外的草原、小丘、森林、東岸岩石、沙灘椰子樹、西灘營火 ── */
  const CAMP = { x: -60, z: 33 };
  const outOfKeep = (x, z, m) => { for (const k of keepOut) if (Math.hypot(x - k[0], z - k[1]) < k[2] + m) return false; return true; };
  function layout() {
    const BOUNDS=originalBounds;
    const r = mulberry(7);
    const C = (x, z) => coast(x, z);
    const okGrass = (x, z, m = 0) => { if(z < -199 || clearings.some(([a,b])=>(x-a)**2+(z-b)**2<225)) return false; const c = C(x, z); if (c.c < sandW(x, z, c.wS) + 1.5 + m) return false; if (c.wE > .5 && c.sE < 10) return false; if (pathD(x, z) < 2.6 + m * .3) return false; if (x < BOUNDS.x0 + 2 || x > BOUNDS.x1 - 2 || z < BOUNDS.z0 + 2 || z > BOUNDS.z1 - 2) return false; if (rectDist(x, z) < 6 + m && !townFree(x, z, .6 + m)) return false; return outOfKeep(x, z, .5 + m * .3); };
    const steep = (x, z) => { const e = 1; return Math.hypot(H(x + e, z) - H(x - e, z), H(x, z + e) - H(x, z - e)) / 2 > .7; };
    /* 鎮上原本的行道樹（island2 給位置）換成真模型 */
    for (const t of (o.streetTrees || [])) { put(t.kind === 'pink' ? (t.i % 2 ? 'CherryBlossom_1' : 'CherryBlossom_4') : ['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'CommonTree_5'][t.i % 4], t.x, t.z, { s: t.kind === 'pink' ? .38 * t.s : .72 * t.s, sink: .1, rot: t.i * 1.7 }, r); }
    /* 西灘營火：長椅、帳篷、火把 */
    { const FX = CAMP.x, FZ = CAMP.z; put('Bonfire_Lit', FX, FZ, { s: 3.2, rot: 0 });
      put('Bench_1', FX, FZ - 2.6, { s: 2.6, rot: 0 }); put('Bench_1', FX + 2.5, FZ + .3, { s: 2.6, rot: Math.PI / 2 + .25 }); put('Bench_1', FX - 2.4, FZ + .6, { s: 2.6, rot: -Math.PI / 2 - .2 });
      put('Tent', FX - 7.5, FZ - 4.5, { s: .2, rot: .6 }); put('WoodenTorch_Fire', FX - 4.2, FZ - 6, { s: .52, rot: 0, sink: -.3 }); put('WoodenTorch_Fire', FX + 4.5, FZ - 4.8, { s: .52, rot: 0, sink: -.3 });
      put('Crate', FX - 5, FZ - 1.2, { s: 3.4, rot: .5 }); put('Barrel', FX - 4.2, FZ - 2.2, { s: 4, rot: 0 });
      colliders.push([FX, FZ, 1.1], [FX - 7.5, FZ - 4.5, 2], [FX - 5, FZ - 1.2, .6], [FX - 4.2, FZ - 2.2, .5], [FX - 4.2, FZ - 6, .25], [FX + 4.5, FZ - 4.8, .25]);
      for (const [x, z, k] of [[FX, FZ, 1], [FX - 4.2, FZ - 6, .4], [FX + 4.5, FZ - 4.8, .4]]) fires.push({ x, z, k }); }
    // 保留原有植栽的亂數序列與森林避讓位置，地形佈置完成後再移植。
    const palmStart = colliders.length;
    /* 椰子樹：沿南岸、西岸沙灘 */
    for (let i = 0, n = 0; i < 900 && n < 34; i++) { const x = -104 + r() * 205; let z = shoreS(x) - (2 + r() * 12); const c = C(x, z); if (c.wE > .4 || Math.hypot(x - CAMP.x, z - CAMP.z) < 8 || Math.abs(x - 10) < 6 || !outOfKeep(x, z, 2.5) || !land(x, z) || z < 23) continue; put('PalmTree_' + (1 + (r() * 4 | 0)), x, z, { s: 1.6 + r() * .9, tilt: .12 }, r); colliders.push([x, z, .45]); n++; }
    for (let i = 0, n = 0; i < 600 && n < 16; i++) { const z = -180 + r() * 200, x = shoreW(z) + 3 + r() * 9; if (!land(x, z) || rectDist(x, z) < 10) continue; put('PalmTree_' + (1 + (r() * 4 | 0)), x, z, { s: 1.5 + r() * .8, tilt: .12 }, r); colliders.push([x, z, .45]); n++; }
    const palmCount = colliders.length - palmStart;

    /* 沙灘小石頭、海草 */
    for (let i = 0; i < 140; i++) { const x = -104 + r() * 205, z = shoreS(x) - r() * 13; const c = C(x, z); if (c.wE > .4 || Math.abs(x - 10) < 3 || !outOfKeep(x, z, 1) || z < 24) continue; const k = r(); put(k < .4 ? 'Pebble_Round_1' : k < .7 ? 'Pebble_Round_3' : 'Pebble_Square_2', x, z, { s: .6 + r() * .7 }, r); }
    for (let i = 0; i < 90; i++) { const x = -104 + r() * 205, z = shoreS(x) - sandW(x, 0, 1) * (.55 + r() * .45); if (C(x, z).wE > .4 || !outOfKeep(x, z, 1) || Math.hypot(x - CAMP.x, z - CAMP.z) < 6 || !townFree(x, z, .8)) continue; put(r() < .6 ? 'Grass_Wispy_Short' : 'Grass_Common_Short', x, z, { s: .5 + r() * .3 }, r); }
    /* 東岸岩岸：沿著岸疊大石頭 */
    for (let i = 0; i < (mobile ? 130 : 170); i++) { const z = -192 + r() * 236, x = shoreE(z) + (r() - .65) * 9; const hz = H(x, z); if (hz < WL - 2.5) continue; const big = r() < .5; const s = (big ? .9 : .7) + r() * 1.1; put(big ? 'Rock_Big_' + (1 + (r() * 2 | 0)) : 'Rock_Medium_' + (1 + (r() * 3 | 0)), x, z, { s, sink: .6, tilt: .4 }, r); if (hz > WL) colliders.push([x, z, big ? 1.3 * s : .8 * s]); }
    for (let i = 0; i < 26; i++) { const x = 58 + r() * 26, z = shoreS(x) + 1 + r() * 9; if (z > 52) continue; put('Rock_Medium_' + (1 + (r() * 3 | 0)), x, z, { s: .5 + r() * .8, sink: .5, tilt: .5 }, r); }
    /* 小路鋪石（只在鎮外） */
    for (const P of townPaths) for (let i = 0; i < P.length - 1; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1]; const L = Math.hypot(bx - ax, bz - az); for (let t = 0; t < L; t += 1.6) { const x = lerp(ax, bx, t / L) + (r() - .5) * .6, z = lerp(az, bz, t / L) + (r() - .5) * .6; if (rectDist(x, z) < 2) continue; if (r() < .55) put('RockPath_Round_Small_' + (1 + (r() * 3 | 0)), x, z, { s: 1.05, sink: .04 }, r); } }
    /* 森林：小丘外圍、北邊、東北，鎮附近稀疏 */
    const trees = ['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'CommonTree_5'], NT = mobile ? 230 : 330;
    for (let i = 0, n = 0; i < 20000 && n < NT; i++) { const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0); if (!okGrass(x, z, 3) || steep(x, z)) continue; const td = rectDist(x, z); if (td < 8) continue;
      const f = fbm(x * .028, z * .028 + 5, 3), north = smoothstep(-60, -130, z), hd = Math.hypot((x - HILL.x) / HILL.rx, (z - HILL.z) / HILL.rz);
      let p = (f - .42) * 3 + north * .9 - (hd < .45 ? 1.5 : 0) - (td < 30 ? .7 : 0); if (z > -95 && z < -40 && x > -40 && x < 40) p -= .8;   // 鎮北的草原留空
      if (r() > p) continue; let ok = true; for (const c of colliders) if (Math.hypot(c[0] - x, c[1] - z) < 4) { ok = false; break; } if (!ok) continue;
      const cherry = (z > -110 && f > .55 && n % 3 === 0) || (hd < .7 && n % 4 === 0); put(cherry ? (r() < .5 ? 'CherryBlossom_1' : 'CherryBlossom_4') : trees[(r() * 4) | 0], x, z, { s: cherry ? .42 + r() * .12 : .9 + r() * .45, sink: .12 }, r); colliders.push([x, z, cherry ? .5 : .55]); n++; }
    /* 灌木、花、小草、蕈菇、石頭：鎮外多、鎮上空地少一點 */
    const inTownK = (x, z) => rectDist(x, z) < 1 ? .3 : 1;
    for (let i = 0, n = 0; i < 9000 && n < (mobile ? 170 : 240); i++) { const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0); if (!okGrass(x, z, .6) || r() > inTownK(x, z)) continue; const k = r(); put(k < .5 ? 'Bush_Common_Flowers' : k < .8 ? 'Bush_Large_Flowers' : 'Bush_Long_1', x, z, { s: .6 + r() * .5, sink: .05 }, r); if (rectDist(x, z) < 4) colliders.push([x, z, .5]); n++; }
    const flowers = ['Flower_3_Group', 'Flower_7_Group', 'Flower_3_Group', 'Flower_1_Group'];
    for (let i = 0, n = 0; i < 40000 && n < (mobile ? 420 : 640); i++) { const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0); if (!okGrass(x, z) || r() > inTownK(x, z)) continue; const f = fbm(x * .06 + 3, z * .06, 2), meadow = smoothstep(-36, -50, z) * smoothstep(-120, -100, z); if (f < .55 - meadow * .12) continue; put(flowers[(f * 37 | 0) % 4], x, z, { s: .55 + r() * .35 }, r); n++; }
    const NG = mobile ? 900 : 1600;
    for (let i = 0, n = 0; i < 160000 && n < NG; i++) { const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0); if (!okGrass(x, z, -1) || r() > inTownK(x, z)) continue; if (r() > Math.pow(fbm(x * .09 + 2, z * .09 - 3, 3), 2.2) * 3.2) continue; const k = r();
      put(k < .3 ? 'Grass_Wispy_Short' : k < .55 ? 'Clover_1' : k < .7 ? 'Grass_Common_Short' : k < .85 ? 'Fern_1' : 'Plant_1_Big', x, z, { s: k > .84 ? .3 + r() * .2 : .38 + r() * .28, tilt: .15 }, r); n++; }
    for (let i = 0; i < 160; i++) { const x = BOUNDS.x0 + r() * (BOUNDS.x1 - BOUNDS.x0), z = BOUNDS.z0 + r() * (BOUNDS.z1 - BOUNDS.z0); if (!okGrass(x, z, 1) || rectDist(x, z) < 8) continue; const rock = r() < .5; put(rock ? 'Rock_Medium_' + (1 + (r() * 3 | 0)) : 'Mushroom_Common', x, z, { s: .35 + r() * .45, sink: .15, tilt: .3 }, r); }
    const transplants = [];
    for (const [name, matrices] of Object.entries(placements)) {
      if (name.startsWith('PalmTree_')) transplants.push(...matrices.splice(0).map(m=>[name,m]));
      if (/Grass|Pebble/.test(name)) placements[name] = matrices.filter(m =>
        !o.beachSites?.some(([x,z,d])=>Math.hypot(x-m.elements[12],z-m.elements[14])<d));
    }
    colliders.splice(palmStart,palmCount);
    // 使用獨立種子。落點從海灘各段選最大空隙。
    const pr = mulberry(6801), palms = [];
    const anchors = [[-17,22.8],[-8,32],[-6,22.8],[2,29],[-26,33]];
    function grove(west, count, lo, hi) {
      const sites = [];
      for (let i = 0; i < count * 15; i++) {
        const t = lo + (hi - lo) * (i + pr()) / (count * 15);
        const x = west ? shoreW(t) + 2 + pr() * 6 : t;
        const z = west ? t : 22.1 + pr() * (shoreS(x) - 25.6);
        if (!land(x,z) || !outOfKeep(x,z,1.6) || !townFree(x,z,1.2)) continue;
        if (west ? rectDist(x,z) < 10 : C(x,z).wE > .4 || Math.hypot(x-CAMP.x,z-CAMP.z) < 8 || Math.abs(x-10) < 5) continue;
        if (!west && x > -30 && x < 4 && Math.abs(z-25.7)<1.5) continue;
        if (colliders.some(([u,v,r]) => (x-u)**2+(z-v)**2 < (r+2.5)**2)) continue;
        sites.push({x,z,d:1e6});
      }
      for (let i = 0; i < count && sites.length; i++) {
        const anchor = west ? [0, lo + (i + .5) * (hi-lo) / count] : anchors[i];
        let best = null, score = -Infinity;
        for (const p of sites) {
          if (p.d < 6.4 ** 2) continue;
          const value = anchor ? -((west ? 0 : (p.x-anchor[0])**2) + (p.z-anchor[1])**2) : p.d;
          if (value > score) { best = p; score = value; }
        }
        if (!best) break;
        palms.push(best);
        for (const p of sites) p.d = Math.min(p.d, (p.x-best.x)**2 + (p.z-best.z)**2);
      }
    }
    grove(false, 42, -102, 99);
    grove(true, 16, -180, 20);
    function plant(x,z) {
      const straight = z < 33 && z > 20 ? transplants.findIndex(([name]) => name === "PalmTree_4" || name === "PalmTree_1") : -1;
      const tree = straight < 0 ? transplants.pop() : transplants.splice(straight,1)[0];
      if(tree) {
        const [name,m]=tree;
        m.setPosition(x,H(x,z),z);
        placements[name].push(m);
      } else put('PalmTree_' + (1 + (pr()*4|0)), x,z,{s:1.55+pr()*.75, tilt:.12},pr);
      colliders.push([x,z,.45]);
      const a = pr()*6.283;
      for (let j=0;j<4;j++) {
        const t=a+j*1.58, u=x+.58*Math.cos(t), v=z+.58*Math.sin(t);
        put(['Bush_Common_Flowers','Grass_Wispy_Short','Pebble_Round_3','Flower_7_Group'][j],u,v,
          {s:[.53,.7,1.2,.74][j],sink:.025},pr);
      }
    }
    palms.forEach(p=>plant(p.x,p.z));

  }
  layout();
  const updateSlopes = scenery(terrain,H,mulberry(319),pathD,colliders,put);

  /* ── 畫質：只有一種 ── */
  const TT = { cap: lowMem() ? 1.25 : mobile ? 1.75 : 1.5, grass: .45, near: 36, far: 65, lod: 26, fog: .0022 }, QS = { scale: window.__h3scale || 1, fps: 60 };   /* __h3scale：檢查工具沒有顯示卡，用小一點的畫布跑，遊戲裡不會有 */
  let W = 1, Hh = 1, fogNight = 0;
  const pixelRatio = () => Math.min(window.devicePixelRatio || 1, TT.cap) * QS.scale;
  function resize(w, h) { if (w) { W = w; Hh = h; } renderer.setPixelRatio(pixelRatio()); renderer.setSize(W, Hh, false); camera.aspect = W / Hh; camera.updateProjectionMatrix(); }
  const GRASS = .45;   /* 草的固定密度與鋪設範圍，不隨效能等級變 */
  function applyGrassRange() {
    if (!grassField) return;
    grassField.geometry.instanceCount = Math.round(grassField.userData.max * GRASS);
    grassField.material.uniforms.uP.value = grassField.userData.R * Math.sqrt(GRASS);
    grassField.material.uniforms.uR.value = grassField.userData.R * Math.sqrt(TT.grass);
  }
  function setDetailPressure(level) {
    TT.lod = 26 - 3 * level;
    TT.near = 36 - 4 * level;
    TT.grass = [.45, .36, .28][level];
    PK.x = 1e9;
    applyGrassRange();
  }
  function applyLook() {
    lampVis(); PK.x = 1e9;
    scene.fog.density = TT.fog * (1 + fogNight * .6);
    applyGrassRange();
    resize();
  }
  function setScale(k) { QS.scale = k ?? 1; resize(); }
  let fLast = 0, fMs = 0, fN = 0;
  function pace() { const now = performance.now(), gap = now - fLast; fLast = now; if (gap > 1000) { fMs = fN = 0; return; } fMs += gap; fN++; if (fMs < 1500) return; QS.fps = Math.round(fN * 1000 / fMs); fMs = fN = 0; }

  /* ── 背景準備著色器：一次一小份，不讓畫面停住 ── */
  let dead = false, prepping = 0;
  const pause = () => new Promise(r => { let d = 0; const f = () => { if (!d) { d = 1; r(); } }; requestAnimationFrame(f); setTimeout(f, 120); });
  const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
  function compileOne(ob) { if (dead) return Promise.resolve(); const prt = renderer.getRenderTarget(); renderer.setRenderTarget(null); let p; try { p = renderer.compileAsync(ob, camera, scene); } catch (e) { p = Promise.resolve(); } renderer.setRenderTarget(prt); return within(p, 4000); }
  /* 顏色不同但著色器相同的材質只準備一次 */
  const matKey = m => [m.type, m.onBeforeCompile.toString().length, m.customProgramCacheKey(), JSON.stringify(m.defines || 0), m.side, m.transparent, m.blending, m.alphaTest > 0, m.flatShading, m.vertexColors, m.fog, m.toneMapped, m.premultipliedAlpha, m.isShaderMaterial ? m.uuid : '', ...['map', 'alphaMap', 'normalMap', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'envMap', 'gradientMap', 'matcap', 'lightMap', 'bumpMap'].map(k => m[k] ? 1 : 0), m.map ? m.map.channel + '/' + m.map.colorSpace : ''].join();
  function matJobs(root) { const seen = new Set(), out = []; root.traverse(ob => { if (!(ob.isMesh || ob.isPoints || ob.isLine || ob.isSprite) || !ob.material) return; const k = [].concat(ob.material).map(matKey).join('|') + (ob.isInstancedMesh ? 'i' + !!ob.instanceColor : '') + (ob.isSkinnedMesh ? 's' : '') + (ob.isBatchedMesh ? 'b' : '') + ob.type + Object.keys(ob.geometry.attributes).join() + Object.keys(ob.geometry.morphAttributes || {}).join(); if (seen.has(k)) return; seen.add(k);
    if (ob.isInstancedMesh || ob.isSkinnedMesh || ob.isBatchedMesh) { out.push(ob); return; } const q = ob.isMesh ? new THREE.Mesh(ob.geometry, ob.material) : ob.isSprite ? new THREE.Sprite(ob.material) : new ob.constructor(ob.geometry, ob.material); q.receiveShadow = ob.receiveShadow; out.push(q); }); return out; }
  async function prepMats(root, batch = 2, gentle, onP) { const js = matJobs(root); prepping++; try { const ps = []; for (let i = 0; i < js.length && !dead; i += batch) { for (const q of js.slice(i, i + batch)) ps.push(compileOne(q)); onP && onP(Math.min(1, (i + batch) / js.length)); await pause(); if (gentle) await pause(); } await within(Promise.all(ps), 8000); } finally { prepping--; } }
  /* 進島載入畫面還在的時候全部準備好。只有一種畫質、白天晚上的打光方式也一樣，進島後不用再準備 */
  async function prepare(onP) { scene.traverse(q => { const m = q.material; if (m && !Array.isArray(m) && m.blending === THREE.AdditiveBlending && !m.isShaderMaterial && !(m.defines && 'GLOWADD' in m.defines)) { m.defines = Object.assign({}, m.defines, { GLOWADD: '' }); m.needsUpdate = true; } });
    await prepMats(scene, 6, false, k => onP && onP(k * .85)); onP && onP(1); }
  /* ── 日夜：天空、太陽／月亮、霧、反光、草的亮度 ── */
  const KEY = [ // 時、天頂、中段、地平線、地面反光、太陽色、太陽強度、半球光（天、地、強度）、夜晚程度
    [0, [.004, .007, .028], [.012, .02, .07], [.05, .07, .15], [.03, .04, .06], [.62, .7, 1], 1.0, ['#6a7ab8', '#323848', .9], 1],
    [4.8, [.004, .007, .028], [.012, .02, .07], [.05, .07, .15], [.03, .04, .06], [.62, .7, 1], 1.0, ['#6a7ab8', '#323848', .9], 1],
    [6, [.08, .13, .38], [.4, .4, .62], [.98, .66, .48], [.3, .3, .3], [1, .62, .4], 1.3, ['#c8c8e8', '#6a6a5a', .45], .35],
    [7.5, [.035, .2, .62], [.16, .47, .86], [.55, .8, .96], [.3, .48, .42], [1, .945, .85], 3.1, ['#e8f6ff', '#7d9a5a', .55], 0],
    [16, [.035, .2, .62], [.16, .47, .86], [.55, .8, .96], [.3, .48, .42], [1, .945, .85], 3.1, ['#e8f6ff', '#7d9a5a', .55], 0],
    [17.6, [.08, .16, .5], [.35, .4, .7], [1, .62, .38], [.3, .32, .3], [1, .6, .32], 2.0, ['#ffd8b8', '#6a6a4a', .5], .15],
    [18.8, [.04, .05, .2], [.22, .16, .36], [.7, .32, .3], [.12, .1, .12], [1, .42, .3], .9, ['#8a7ab8', '#2a2a3a', .45], .65],
    [20, [.004, .007, .028], [.012, .02, .07], [.05, .07, .15], [.03, .04, .06], [.62, .7, 1], 1.0, ['#6a7ab8', '#323848', .9], 1],
    [24, [.004, .007, .028], [.012, .02, .07], [.05, .07, .15], [.03, .04, .06], [.62, .7, 1], 1.0, ['#6a7ab8', '#323848', .9], 1]];
  const cA = new THREE.Color(), cB = new THREE.Color(), v3 = new THREE.Vector3();
  const sunDirOf = h => { const t = (h - 6) / 12.6; const el = Math.sin(clamp(t, -.2, 1.2) * Math.PI) * 1.05; const az = lerp(-1.25, 1.25, clamp(t, 0, 1)); return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.max(Math.sin(el), -.3), Math.cos(az) * Math.cos(el) * .9 + .25).normalize(); };
  const moonDirOf = h => { const hh = (h + 12) % 24; const d = sunDirOf(hh); d.x *= -1; d.y = Math.max(d.y, .25); return d.normalize(); };
  /* 路燈的光查算好的圖（lampMap），不逐盞算 */
  function lampVis() { lampM.k.w = lampK; }
  let fireBoost = 1; let lightDir = new THREE.Vector3(), lampK = 0, lastShadowKey = '', nightNow = 0, shadowPending = true;
  function setTime(h) {
    let i = 0; while (i < KEY.length - 2 && h >= KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1);
    const mixA = (k, out) => out.setRGB(lerp(a[k][0], b[k][0], t), lerp(a[k][1], b[k][1], t), lerp(a[k][2], b[k][2], t));
    mixA(1, SKYU.uTop.value); mixA(2, SKYU.uMid.value); mixA(3, SKYU.uHor.value); mixA(4, SKYU.uGrd.value); mixA(5, SKYU.uSunC.value);
    const night = lerp(a[8], b[8], t); nightNow = night;
    const afterglow=smoothstep(15.4,17.8,h)*(1-smoothstep(17.8,19.35,h));
    SKYU.uHor.value.lerp(cA.setRGB(1.36,.56,.26),.34*afterglow);
    SKYU.uMid.value.lerp(cA.setRGB(.58,.29,.49),.26*afterglow);
    SKYU.uSunC.value.lerp(cA.setRGB(1.32,.74,.39),.25*afterglow);
    const sd = sunDirOf(h), md = moonDirOf(h); SKYU.uSun.value.copy(sd); SKYU.uMoon.value.copy(md); SKYU.uNight.value = smoothstep(.3, .9, night); SKYU.uSunK.value = smoothstep(-.12, .05, sd.y);
    /* 主光：白天是太陽、晚上是月光（量化成 15 分鐘一格，陰影不會一直重算） */
    const useMoon = night > .55, dir = useMoon ? md : sd; const key = (useMoon ? 'm' : 's') + Math.round(h * 4);
    if (key !== lastShadowKey) { lastShadowKey = key; lightDir.copy(useMoon ? moonDirOf(Math.round(h * 4) / 4) : sunDirOf(Math.round(h * 4) / 4)); if (!useMoon && lightDir.y < .12) lightDir.y = .12; lightDir.normalize(); sun.position.copy(sun.target.position).addScaledVector(lightDir, 420); shadowPending = true; envDirty = true; }
    sun.color.copy(SKYU.uSunC.value); sun.intensity = lerp(a[6], b[6], t) * (useMoon ? 1 : 1);
    if (useMoon) sun.color.setRGB(.62, .72, 1);
    hemi.color.set(a[7][0]).lerp(cB.set(b[7][0]), t); hemi.groundColor.set(a[7][1]).lerp(cB.set(b[7][1]), t); hemi.intensity = lerp(a[7][2], b[7][2], t);
    scene.fog.color.copy(SKYU.uHor.value).lerp(SKYU.uMid.value, .25+.11*night).multiplyScalar(1.1); fogNight = night; scene.fog.density = TT.fog * (1 + night * .6);
    scene.environmentIntensity = lerp(.55, .2, night); waterMats.forEach(w => w.envMapIntensity = lerp(.55, .35, night)); WATERU.uDay.value = 1 - night * .7; WATERU.uDusk.value = smoothstep(16.4, 17.5, h) * (1 - smoothstep(18.2, 19.1, h));
    const gl = lerp(1, .32, night); if (grassField) grassField.material.uniforms.uLight.value.setRGB(gl * lerp(1, .8, night), gl * lerp(1, .88, night), gl); impMats.forEach(m => m.uniforms.uLight.value.setRGB(gl * .95, gl, gl * (1 + night * .25)));
    cloudMat.color.setRGB(lerp(2.3, .22, night), lerp(2.3, .25, night), lerp(2.35, .38, night));
    lampK = Math.max(0, (Math.max(night, lampAt(h) * .55) - .05) / .95) * 9; lampVis();
    return night;
  }
  let envDirty = true;
  function updateEnvMap() { if (envRT) envRT.dispose(); envRT = pm.fromScene(envSc, 0); scene.environment = envRT.texture; envDirty = false; }

  /* ── 每幀 ── */
  let shadowDone = false, seasonNow = -1;
  const lampAt = h => .85 * smoothstep(16.2, 17.5, h) * (1 - smoothstep(20, 21, h));
  function update(dt, fx, fz, camD) {
    renderer.info.reset(); pace();
    if (WINTER.season.value !== seasonNow) { seasonNow = WINTER.season.value; shadowPending = true; PK.x = 1e9; const w = seasonNow > 2.5; impMats.forEach(m => { m.uniforms.map.value = w && m.userData.bare || m.userData.full; m.uniforms.uSnow.value = w && !m.userData.bare ? 1 : 0; }); }
    updateSlopes(camera.position.x,camera.position.z);
    if (!window.FREEZE) { UT.value += dt; WIND.value += dt; }
    if (envDirty && !(shadowDone && shadowPending)) updateEnvMap();   /* 影子和反光錯開一幀重算 */
    const camFar = Math.max(0, camD - 15), lodD = TT.lod + camFar * .5, farT = TT.far * 1.6 + camFar;
    if (!shadowDone || shadowPending) {   // 整座島的影子一次算好：所有樹和道具放進去，只畫進陰影圖（畫面上不多畫）
      for (const G of groups) compact(G, () => G.kind === 'gc' ? 0 : 1);
      renderer.shadowMap.needsUpdate = true; const pl = camera.layers.mask, prt = renderer.getRenderTarget(); camera.layers.set(31); renderer.setRenderTarget(shRT); renderer.render(scene, camera); renderer.setRenderTarget(prt); camera.layers.mask = pl;
      shadowDone = true; shadowPending = false; PK.x = 1e9;
    }
    {
      FOCUS.value.set(fx, fz, TT.near);
      camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize(); const yaw = Math.atan2(fwd.x, fwd.z), cx = camera.position.x, cz = camera.position.z;
      let dy = Math.abs(yaw - PK.yaw); if (dy > Math.PI) dy = 2 * Math.PI - dy;
      PK.t -= dt;
      if (Math.hypot(fx - PK.x, fz - PK.z) > .6 || dy > .15 || PK.t <= 0 || Math.abs(camFar - PK.cf) > 2) {
        PK.x = fx; PK.z = fz; PK.yaw = yaw; PK.t = .3; PK.cf = camFar;
        const nearR = TT.near + 1, farR = TT.far, cosC = Math.cos(1.25);
        const front = (x, z) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz); return d < 14 || (dx * fwd.x + dz * fwd.z) / d > cosC; };
        for (const G of groups) {
          if (HIDE.has(G.kind) || WINTER.season.value > 2.5 && /Flower_|Mushroom/.test(G.name)) { compact(G, () => 0); continue; }
          if (G.kind === 'gc') compact(G, (x, z) => Math.hypot(x - fx, z - fz) < nearR && front(x, z) ? 1 : 0);
          else if (G.kind === 'big') compact(G, (x, z) => Math.hypot(x - fx, z - fz) < farR && front(x, z) ? 1 : 0);
          else { const far = /^(Fir|HillTree)_/.test(G.name) ? 420 : farT; compact(G, (x, z) => { const d = Math.hypot(x - fx, z - fz); if (!front(x, z)) return 0; return d < lodD ? 1 : d < far ? 2 : 0; }); }   /* 山上的樹從鎮上也要看得到，遠的只畫一張看板 */
        }
      }
    }
    if (grassField) { grassField.material.uniforms.uT.value = UT.value; grassField.material.uniforms.uCam.value.set(camera.position.x * .5 + fx * .5, camera.position.z * .5 + fz * .5); }
    fireLights.forEach((f, i) => { f.intensity = f.userData.k * (6 + Math.sin(UT.value * 13 + i) * 1.2 + Math.sin(UT.value * 7.3 + i * 2) * .9) * (1 + nightNow * (f.userData.k === 1 ? 2.2 : .6)) * (f.userData.k === 1 ? fireBoost : 1); });
    clouds.rotation.y += dt * .0016;
    sky.position.copy(camera.position);
  }
  function draw(dt) {
    renderer.setRenderTarget(null); renderer.render(scene, camera);
  }
  function render(dt) {
    draw(dt);
  }

  /* ── 載入模型 ── */
  const fireLights = []; 
  let stats = null;
  function load(buf, onDone, onFail) {
    new GLTFLoader().parse(buf, '', g => { try {
      const lib = {}; for (const c of g.scene.children) if (c.name.startsWith('M_')) lib[c.name.slice(2)] = c;
      g.scene.traverse(ob => { if (!ob.isMesh) return; const m = ob.material; m.side = THREE.DoubleSide;
        if (/cherry|blossom/i.test(m.name + (q => q ? q.name : '')(m.map)) && !/bark|trunk/i.test(m.name)) { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nfloat lm = dot(diffuseColor.rgb, vec3(.3,.59,.11)); diffuseColor.rgb = mix(vec3(.95,.20,.25), vec3(1.25,.45,.45), smoothstep(.08,.5,lm));'); }; m.customProgramCacheKey = () => 'cherry'; } if (m.transparent || m.alphaMode === 'BLEND') { m.transparent = false; m.alphaTest = .5; m.depthWrite = true; }   /* 沒開 depthWrite，樹後面的草和人會畫到樹葉前面（2026/12/23） */
        if (m.map) m.map.anisotropy = 8;
        m.roughness = Math.max(m.roughness ?? 1, .75); m.metalness = 0;
        const n = (m.name || '') + (ob.name || '');
        if (/Leaves|Grass|Flower|Petal|Clover|Fern|Plant/i.test(n)) windify(m, /Grass|Clover|Fern|Plant|Flower/i.test(n) ? .07 : .012);
        if (/Leaves|Grass|Clover|Fern|Plant|Flower/i.test(n) && !m.userData.lit) { m.userData.lit = 1; m.color.multiplyScalar(1.28); if (/CherryBlossom/i.test(m.name)) m.color.setRGB(1.95, 2.1, .56); }
        if (!m.userData.tint) { m.userData.tint = 1; const T = { Wood: '#6b4a30', LightWood: '#a37a50', DarkWood: '#4a3222', String: '#c8b48a', Green: '#6f8a3c', LightGreen: '#93ab55', WoodSide: '#a37a50' }[m.name]; if (T) m.color.set(T); }
        if (/^Fire/i.test(m.name || '')) ob.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .36, .05).multiplyScalar(1.6), name: 'FireGlow' });
      });
      softLib(lib); windify(SOFTM.leaf, .004); windify(SOFTM.fir, .003);
      if (envDirty) updateEnvMap();
      stats = buildInstances(lib); makeGrass();
      for (const f of fires.filter(q => q.k === 1)) { const pl = new THREE.PointLight('#ffad5a', 6 * f.k, f.k === 1 ? 15 : 9, 1.6); pl.position.set(f.x, H(f.x, f.z) + 1.1, f.z); pl.userData.k = f.k; scene.add(pl); fireLights.push(pl); }
      applyLook(); onDone && onDone(stats);
    } catch (e) { onFail && onFail(e); } }, onFail);
  }
  /* 載入畫面收掉之前：用現在的畫質把整座島真的畫一次（資料先送進顯示卡），玩家看到時就不會頓 */
  function warmup() {
    for (const G of groups) { compact(G, () => 1); if (G.imp) fill(G.imp, G.selM, G.n); }
    draw(0); QS.warm = performance.now();
    shadowPending = true; PK.x = 1e9;
  }
  function shadowDirty() { shadowPending = true; }
  function dispose() { dead = true; directChunks(null); lampM.tex.dispose(); if (envRT) envRT.dispose(); pm.dispose(); }
  return { lampAt, foliage, see, clearGrass, fireK(v) { fireBoost = .6 + v * .4; }, sky, water, terrain, clouds, hemi, sun, colliders, fires, update, render, resize, setTime, load, warmup, prepare, prepMats, get prepping() { return prepping; }, shadowDirty, setScale, setDetailPressure, QS, get stats() { return stats; }, get night() { return nightNow; }, pixelRatio, dispose, grass: () => grassField, groups };
}
