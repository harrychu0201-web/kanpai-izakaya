import {slots, goods, item, stock, checkout} from './fashion.js';
import { fitHead, chinLift } from './headProfile.js';
/* 捏角色（2026/11/29）：我的島的人物改用 VRoid 格式的 3D Q 版角色，玩家可以自己捏。
   零件庫 AVLIB：每一個 .vrm 是作者在 VRoid 捏好的一個角色，拆成「髮型、臉、上衣、下身、鞋子」五種零件；
   玩家從不同角色挑零件組合，再用調色盤改髮色、眼睛、膚色、衣服顏色。
   - 骨架一律用「身體」那一個角色（av.p.body），其他角色的零件依骨頭名稱接上去（VRoid 的骨頭名稱都一樣）。
     所以作者在 VRoid 捏零件角色時，體型滑桿要全部一樣，衣服才會貼合。
   - Q 版比例：載入後放大頭、縮短手腳（骨頭縮放），不用作者在 VRoid 裡捏到很 Q。
   - 改顏色的零件：貼圖先轉成淡灰階，再乘上玩家選的顏色（原本的明暗細節留著）。
   - 每個人的材質各自一份（顏色不同），幾何和貼圖共用。
   存檔格式 av = { v:1, p:{ body, hair, face, top, bot, shoe }（零件來自第幾號角色的 id）, c:{ hair, eye, skin, top, bot, shoe }, hl:頭髮長度 b/s/m/l, f:{ 捏臉、身材各項 -2～+2，見 FD } }
   沒有存過的人（NPC、還沒捏的玩家）用 randomAv(種子) 產生。 */
import {
  Group, Color, Vector3, Quaternion, Euler, Box3, CanvasTexture, SRGBColorSpace, WebGLRenderer, Scene, PerspectiveCamera,
  HemisphereLight, DirectionalLight, Mesh, CircleGeometry, MeshBasicMaterial, Skeleton, Bone, Matrix4, BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { VRMLoaderPlugin } from '@pixiv/three-vrm';

import { dress, isLook } from './islandLooks.js';
import { makeGait } from './gait.js';
export const AV_ON = !/[?&]noav/.test(typeof location !== 'undefined' ? location.search : '');

/* 零件庫：作者每傳一個 VRoid 角色，就在這裡加一行。檔案先跑 tools/vrm_simplify.mjs 再跑 tools/vrm_slim.py，放在 img/av/，檔名要帶內容 hash（sw.js 對 img/ 是永久快取，同檔名換內容玩家會拿到舊的） */
export const AVLIB = [
  { id: 's1', url: 'img/av/sample1-fa8db210.vrm', name: '範例 A', tmp: 1 },   // pixiv 官方範例（可商用、可改、可再散布），等作者的角色來了就換掉
];
export const SLOTS = ['hair', 'face', 'top', 'bot', 'shoe'];
export const SLOT_NAMES = { hair: '髮型', face: '臉', top: '上衣', bot: '下身', shoe: '鞋子' };
export const PAL = {
  hair: ['#2a2220', '#5a3a2a', '#8a5a34', '#c8904a', '#ecc98c', '#f2eee6', '#a8a8b0', '#c8283a', '#f08a2a', '#f6a6c6', '#9a7ad8', '#4a7ad8', '#3aa88a'],
  eye: ['#3a2a22', '#6a4a2a', '#3a6ad8', '#3aa8c8', '#3a9a5a', '#c8902a', '#d84a6a', '#8a5ad8', '#a8a8b0'],
  skin: ['#ffffff', '#fff0e6', '#ffe2cc', '#f0c8a6', '#d8a47c', '#a8724c', '#7a4e34'],
  top: ['#ffffff', '#2a2a30', '#d8452f', '#f6a232', '#f4d24a', '#86c2b0', '#3a8a5a', '#5a9ad8', '#22306a', '#9a7ad8', '#f6aac8', '#8a5a3a'],
  bot: ['#2a2a30', '#3a5a8a', '#22306a', '#d8c8a4', '#8a5a3a', '#ffffff', '#5a5a62', '#d8452f', '#f6aac8', '#3a8a5a'],
  shoe: ['#1a1a1a', '#ffffff', '#8a5a34', '#d8452f', '#5a9ad8', '#f4d24a', '#f48ab0'],
};
export const PAL_NAMES = { hair: '髮色', eye: '眼睛', skin: '膚色', top: '上衣顏色', bot: '下身顏色', shoe: '鞋子顏色' };
/* 捏臉、身材（2026/12/01 作者要的「自己調五官、身材」，先給作者測試）：每項 5 段（-2～+2），存在 av.f。
   範圍刻意鎖小（讀檔時也會夾回範圍內）：身材寬度最多 ±12%、身高最多 ±7%，頭身比例不給調，不會變成巨人 */
export const FD = [
  ['es', '眼睛大小', '小', '大', 'face'], ['ed', '眼睛距離', '近', '遠', 'face'], ['eh', '眼睛高低', '低', '高', 'face'], ['ea', '眼角', '下垂', '上揚', 'face'],
  ['bs', '眉毛大小', '小', '大', 'face'], ['bt', '眉毛粗細', '細', '粗', 'face'], ['bh', '眉毛高低', '低', '高', 'face'], ['ba', '眉毛角度', '八字', '上揚', 'face'],
  ['ms', '嘴巴大小', '小', '大', 'face'], ['mh', '嘴巴高低', '低', '高', 'face'], ['ch', '下巴', '尖', '圓', 'face'], ['fw', '臉寬', '窄', '寬', 'face'],
  ['bw', '胖瘦', '瘦', '胖', 'body'], ['ht', '身高', '矮', '高', 'body'],
];
const FD_KEYS = FD.map(x => x[0]);
function faceParams(f) {   /* 存檔的段數 → 臉的參數（以作者選定的 FACE 為中心） */
  const v = k => (f && f[k]) || 0, F = Object.assign({}, FACE);
  F.eye = [FACE.eye[0] * (1 + .07 * v('es')), FACE.eye[1] * (1 + .07 * v('es'))]; F.iris = [FACE.iris[0] * (1 + .07 * v('es')), FACE.iris[1] * (1 + .07 * v('es'))];
  F.eyeDx = .0014 * v('ed'); F.eyeDown = FACE.eyeDown - .0012 * v('eh'); F.eyeRot = .07 * v('ea');
  F.browS = 1 + .1 * v('bs'); F.browT = 1 + .18 * v('bt'); F.browY = .0014 * v('bh'); F.browRot = .08 * v('ba');
  F.mouthS = 1 + .16 * v('ms'); F.mouthY = .0014 * v('mh');
  F.roundW = Math.max(0, FACE.roundW + .07 * v('ch')); F.roundUp = Math.max(0, FACE.roundUp + .01 * v('ch'));   /* 往上收太多下巴會露出嘴巴裡的牙齒，只能小動 */
  return F;
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
export function randomAv(seed) {
  const r = mulberry(typeof seed === 'number' ? seed : hashStr(seed == null ? Math.random() : seed)), pick = a => a[Math.floor(r() * a.length)];
  const p = {}; const ids = AVLIB.map(x => x.id); p.body = ids[0]; for (const s of SLOTS) p[s] = pick(ids);
  const c = {}; for (const k of Object.keys(PAL)) c[k] = pick(k === 'skin' ? PAL.skin.slice(0, 5) : PAL[k]);
  const f = {}; for (const k of FD_KEYS) f[k] = 0; for (const k of ['bw', 'ht']) f[k] = Math.floor(r() * 3) - 1;   /* NPC 只隨機身材（臉的變化每個人要另外算一份網格，NPC 多會卡） */
  return { v: 1, p, c, hl: pick(HL_IDS), f };
}
// 舊款 p、c、f、hl 留在原位，換裝只寫 wear。兩個角色共用全部選項。
const looks = [['mei','小美'],['night','小夜']];
const choices = {
  hair: looks, face: looks,
  top: [...looks,['hood','連帽衫'],['cardigan','圓領開襟衫'],['sailor','水手領上衣'],['knit','高領毛衣']],
  bot: [...looks,['denim','反摺牛仔褲'],['wide','九分寬褲'],['short','及膝短褲'],['cargo','束口工裝褲'],['jeanSkirt','牛仔裙'],['pleats','百褶裙'],['cuff','反摺短褲'],['aline','短版 A 字裙']]
};
export function fixAv(av, seed) {
  if (!av || typeof av !== 'object') av = randomAv(seed);
  const look = isLook(av.look) ? av.look : 'night';
  const w = av.wear || {}, p = {}, c = {}, f = {};
  for (const [k, list] of Object.entries(choices))
    p[k] = list.some(([id]) => id === w.p?.[k]) ? w.p[k] : look;
  for(const [k,id] of Object.entries(w.p||{}))if(item(id)?.slot===k)p[k]=id;
  for (const k of Object.keys(PAL))
    if (typeof w.c?.[k] === 'string' && /^#[0-9a-f]{6}$/i.test(w.c[k])) c[k] = w.c[k];
  for (const k of FD_KEYS) {
    const x = w.f?.[k];
    f[k] = Number.isFinite(x) ? Math.max(-2, Math.min(2, Math.round(x))) : 0;
  }
  return { ...av, look, wear: { p, c, f } };
}

/* ───────── 載入零件庫 ───────── */
const LIB = {};   // id -> Promise<{ scene, bones:{human:rawName}, vrm0 }>
const loader = new GLTFLoader(); loader.register(parser => new VRMLoaderPlugin(parser, { autoUpdateHumanBones: false }));
function slotOf(mat) {
  const n = String((Array.isArray(mat) ? mat[0] : mat).name || '');
  if (/_HAIR/i.test(n)) return 'hair';
  if (/^(Face|Eye|FaceMouth|FaceBrow|FaceEyeline)/i.test(n) || /_(FACE|EYE)\b/i.test(n)) return 'face';
  if (/^Body_.*SKIN/i.test(n)) return 'body';
  if (/^Bottoms/i.test(n)) return 'bot';
  if (/^Shoes/i.test(n)) return 'shoe';
  return 'top';   // 上衣、外套、配件都算上衣
}
/* 哪些材質要換色、換成什麼顏色 */
function tintKey(mat, slot) {
  const n = String((Array.isArray(mat) ? mat[0] : mat).name || '');
  if (slot === 'hair') return 'hair';
  if (/EyeIris/i.test(n)) return 'eye';
  if (/SKIN/i.test(n)) return 'skin';
  if (slot === 'top' || slot === 'bot' || slot === 'shoe') return slot;
  return null;
}
/* 灰階貼圖：保留明暗，最亮的地方接近白色，乘上顏色後就是那個顏色 */
const GRAY = new WeakMap();
function grayTex(tex) {
  if (!tex || !tex.image) return tex; if (GRAY.has(tex)) return GRAY.get(tex);
  const im = tex.image, w = im.width, h = im.height; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d');
  x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, w, h), a = d.data; const L = new Float32Array(w * h); const hist = new Uint32Array(256);
  for (let i = 0, j = 0; i < a.length; i += 4, j++) { const l = .3 * a[i] + .59 * a[i + 1] + .11 * a[i + 2]; L[j] = l; if (a[i + 3] > 20) hist[l | 0]++; }
  let tot = 0; for (const v of hist) tot += v; let acc = 0, hi = 255; for (let k = 255; k >= 0; k--) { acc += hist[k]; if (acc > tot * .12) { hi = Math.max(k, 40); break; } }
  for (let i = 0, j = 0; i < a.length; i += 4, j++) { const v = Math.min(255, Math.pow(L[j] / hi, .8) * 255); a[i] = a[i + 1] = a[i + 2] = v; }
  x.putImageData(d, 0, 0); const t = new CanvasTexture(cv); t.flipY = tex.flipY; t.colorSpace = SRGBColorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.needsUpdate = true;
  GRAY.set(tex, t); return t;
}
/* 臉改可愛（2026/11/30）：VRoid 的臉偏成熟，這裡直接改臉的網格
   - 眼睛（眼白、虹膜、亮點、眼線）以各自眼睛中心放大，往下移一點 → 大圓眼
   - 臉的下半部往兩側鼓、下巴縮短 → 圓臉
   表情 morph 的位移也跟著同比例縮放，眨眼才對得上。 */
/* eye：眼白、眼線放大 [寬, 高]；iris：瞳孔放大（比眼白小 → 四周看得到眼白）；inner：眼線眼頭收圓；smile：平常帶一點笑（Fcl_ALL_Fun） */
/* 2026/12/01 作者選定的臉（截圖確認）：瞳孔大、眼白只在外側露一彎、沒有尖角 */
export const FACE = { eye: [1.4, 1.5], iris: [1.35, 1.45], eyeDown: .003, cheek: 0, chin: .08, roundW: .2, roundUp: .1, roundFrom: .45, flat: 1, smile: .45, inner: .3, whiteW: 1.6, whiteIn: .06, whiteDx: 0 }   // whiteDx：眼白中心往鼻子方向挪（VRoid 的瞳孔網格偏外側）;
export function setFace(o) { Object.assign(FACE, o); }
function cuteFace(scene, F = FACE) {
  const parts = {}; scene.traverse(o => { if (o.isMesh) { const n = String((Array.isArray(o.material) ? o.material[0] : o.material).name || ''); parts[n.replace(/\s.*$/, '')] = o; } });
  const find = re => Object.keys(parts).filter(k => re.test(k)).map(k => parts[k]);
  const white = find(/^EyeWhite/)[0]; if (!white) return;
  const wp = white.geometry.attributes.position, cen = { L: [0, 0, 0, 0], R: [0, 0, 0, 0] };
  for (let i = 0; i < wp.count; i++) { const c = cen[wp.getX(i) > 0 ? 'L' : 'R']; c[0] += wp.getX(i); c[1] += wp.getY(i); c[2] += wp.getZ(i); c[3]++; }
  for (const k in cen) { const c = cen[k]; c[0] /= c[3]; c[1] /= c[3]; c[2] /= c[3]; }
  /* 每隻眼睛眼白的半寬、半高 */
  const hw = { L: 1e-4, R: 1e-4 }, hh = { L: 1e-4, R: 1e-4 };
  for (let i = 0; i < wp.count; i++) { const k = wp.getX(i) > 0 ? 'L' : 'R'; hw[k] = Math.max(hw[k], Math.abs(wp.getX(i) - cen[k][0])); hh[k] = Math.max(hh[k], Math.abs(wp.getY(i) - cen[k][1])); }
  const [ex, ey] = F.eye;
  for (const m of find(/^(EyeWhite|EyeIris|EyeHighlight|FaceEyeline|FaceEyelash)/)) {
    const g = m.geometry, p = g.attributes.position, mp = (g.morphAttributes.position || []);
    const nm = String((Array.isArray(m.material) ? m.material[0] : m.material).name || '');
    const isW = /^EyeWhite/.test(nm), isIris = /^Eye(Iris|Highlight)/.test(nm);
    const sx = isIris ? F.iris[0] : ex, sy = isIris ? F.iris[1] : ey, zf = isW ? 1 : isIris ? 3 : 1.15;
    for (let i = 0; i < p.count; i++) {
      const k = p.getX(i) > 0 ? 'L' : 'R', c = cen[k], dx = p.getX(i) - c[0], dy = p.getY(i) - c[1];
      let nx = dx * sx, ny = dy * sy;
      if (isW) {
        /* 眼白整塊改成乾淨的橢圓：方形→圓形的對應，把眼頭、眼尾的尖角收進來 */
        const u = Math.max(-1, Math.min(1, dx / hw[k])), v = Math.max(-1, Math.min(1, dy / hh[k]));
        nx = u * Math.sqrt(Math.max(0, 1 - v * v / 2)) * hw[k] * sx * .92; ny = v * Math.sqrt(Math.max(0, 1 - u * u / 2)) * hh[k] * sy;
        /* 眼尾下半部再收：VRoid 的眼白在眼尾往下拖一條，留著會像眼淚 */
        if (v < 0) { const out = dx * c[0] > 0 ? Math.abs(u) : Math.abs(u) * .4; nx *= 1 - .55 * (-v) * out; ny *= 1 - .8 * out; }
      } else if (!isIris && dx * c[0] < 0) {
        nx *= 1 - F.inner * Math.pow(Math.max(0, 1 - Math.abs(dy) / hh[k]), 1.5);   /* 眼線的眼頭也收圓 */
      }
      if (F.eyeRot) { const th = F.eyeRot * (c[0] > 0 ? 1 : -1), cs = Math.cos(th), sn = Math.sin(th), rx = nx * cs - ny * sn; ny = nx * sn + ny * cs; nx = rx; }   /* 眼角上揚／下垂：外眼角往上轉 */
      p.setX(i, c[0] + nx + Math.sign(c[0]) * (F.eyeDx || 0)); p.setY(i, c[1] - F.eyeDown + ny);
      /* 放大後邊緣會陷進彎曲的臉皮裡：往前推；瞳孔下半部再往前（臉頰在那裡往前鼓） */
      p.setZ(i, p.getZ(i) + (.0015 + 1.6 * Math.max(0, nx * nx - dx * dx + ny * ny - dy * dy)) * zf + (isIris ? Math.max(0, -dy) * .35 : 0));
    }
    for (const a of mp) for (let i = 0; i < a.count; i++) { let mx = a.getX(i) * sx, my = a.getY(i) * sy;
      if (F.eyeRot) { const th = F.eyeRot * (p.getX(i) > 0 ? 1 : -1), cs = Math.cos(th), sn = Math.sin(th), rx = mx * cs - my * sn; my = mx * sn + my * cs; mx = rx; }
      a.setX(i, mx); a.setY(i, my); }
    p.needsUpdate = true; g.computeBoundingSphere();
    /* 眼白換成純白、不要灰色漸層邊（看起來像在哭） */
    if (isW) for (const mt of (Array.isArray(m.material) ? m.material : [m.material])) { if (mt.isOutline) continue; mt.map = null; if (mt.shadeMultiplyTexture !== undefined) mt.shadeMultiplyTexture = null; if (mt.color) mt.color.setRGB(1, 1, 1); if (mt.shadeColorFactor) mt.shadeColorFactor.setRGB(.96, .97, 1); mt.needsUpdate = true; }
  }
  /* 眼白修成乾淨的橢圓：比瞳孔寬（兩側看得到白）、上下跟瞳孔一樣高，眼尾不會有往下的白色尖角（看起來像在哭） */
  const iris = find(/^EyeIris/)[0];
  if (iris) {
    const ip = iris.geometry.attributes.position, bx = { L: [1e9, -1e9, 1e9, -1e9], R: [1e9, -1e9, 1e9, -1e9] }, iz = { L: [0, 0], R: [0, 0] };
    const im = { L: [0, 0, 0, 1e9], R: [0, 0, 0, 1e9] };   /* 瞳孔頂點的平均位置（當眼白中心）與最後面的 z */
    for (let i = 0; i < ip.count; i++) { const k = ip.getX(i) > 0 ? 'L' : 'R', z = iz[k], q = im[k]; z[0] += ip.getZ(i); z[1]++; q[0] += ip.getX(i); q[1] += ip.getY(i); q[2]++; q[3] = Math.min(q[3], ip.getZ(i)); }
    for (let i = 0; i < ip.count; i++) { const b = bx[ip.getX(i) > 0 ? 'L' : 'R'], x = ip.getX(i), y = ip.getY(i); b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], y); b[3] = Math.max(b[3], y); }
    /* 眼白換成一片新的橢圓（以瞳孔為中心、比瞳孔寬）：兩側都露白、沒有尖角。
       骨架權重沿用原本眼白的；眨眼的 morph 自己做（往上收成一條線），表情名稱照原本的排 */
    const og = white.geometry, osi = og.attributes.skinIndex, osw = og.attributes.skinWeight, op = og.attributes.position;
    const pick = { L: 0, R: 0 }; for (let i = 0; i < op.count; i++) pick[op.getX(i) > 0 ? 'L' : 'R'] = i;
    const N = 40, pos = [], idx = [], si = [], sw = [], nor = [], uv = [], info = [];
    for (const k of ['L', 'R']) {
      const b = bx[k], q = im[k], cx = q[0] / q[2] + F.whiteDx * Math.sign(q[0]) * (b[1] - b[0]) / 2 * F.whiteW, cy = q[1] / q[2], a = (b[1] - b[0]) / 2 * F.whiteW, h = (b[3] - b[2]) / 2 * .97, z = q[3] - .001;
      const base = pos.length / 3, j0 = pick[k];
      const push = (x, y) => { pos.push(x, y, z);   /* 平平一片，放在瞳孔最後面一點 */ nor.push(0, 0, 1); uv.push(0, 0); for (let c = 0; c < 4; c++) { si.push(osi.getComponent(j0, c)); sw.push(osw.getComponent(j0, c)); } info.push(k, cy + h * .15); };
      const RG = 10;   /* 很多圈：眼白的深度才能貼著瞳孔的弧度，不會從中間穿出來 */
      push(cx, cy);
      for (let r = 1; r <= RG; r++) for (let t = 0; t < N; t++) { const an = t / N * Math.PI * 2, f = r / RG; push(cx + Math.cos(an) * a * f, cy + Math.sin(an) * h * f); }
      for (let t = 0; t < N; t++) idx.push(base, base + 1 + t, base + 1 + (t + 1) % N);
      for (let r = 1; r < RG; r++) for (let t = 0; t < N; t++) { const i0 = base + 1 + (r - 1) * N + t, i1 = base + 1 + (r - 1) * N + (t + 1) % N, j0 = i0 + N, j1 = i1 + N; idx.push(i0, j0, i1, i1, j0, j1); }
    }
    const ng = new BufferGeometry();
    ng.setAttribute('position', new Float32BufferAttribute(pos, 3)); ng.setAttribute('normal', new Float32BufferAttribute(nor, 3)); ng.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    ng.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); ng.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); ng.setIndex(idx);
    const names = Object.keys(white.morphTargetDictionary || {}).sort((x, y) => white.morphTargetDictionary[x] - white.morphTargetDictionary[y]);
    ng.morphAttributes.position = names.map(nm => { const d = new Float32Array(pos.length);
      const side = /Close_L$/.test(nm) ? 'L' : /Close_R$/.test(nm) ? 'R' : null, closes = /EYE_Close|ALL_Joy/.test(nm);
      if (closes) for (let i = 0; i < pos.length / 3; i++) { const [k, lid] = [info[i * 2], info[i * 2 + 1]]; if (side && side !== k) continue; d[i * 3 + 1] = lid - pos[i * 3 + 1]; }
      return new Float32BufferAttribute(d, 3); });
    ng.morphTargetsRelative = true;
    const cnt = idx.length; for (const gr of og.groups) ng.addGroup(0, cnt, gr.materialIndex);
    white.geometry = ng; white.updateMorphTargets && white.updateMorphTargets(); og.dispose();
    const g = ng, p = ng.attributes.position;
    p.needsUpdate = true; g.computeBoundingSphere();
  }
  /* 臉型：眼睛以下往兩側鼓（臉頰），下巴往上縮 */
  const eyeY = (cen.L[1] + cen.R[1]) / 2;
  for (const m of find(/^(Face_00|FaceMouth|Face_)/)) {
    const g = m.geometry, p = g.attributes.position;
    let minY = Infinity, xw = 1e-4; for (let i = 0; i < p.count; i++) { minY = Math.min(minY, p.getY(i)); if (Math.abs(p.getY(i) - eyeY) < .01) xw = Math.max(xw, Math.abs(p.getX(i))); }
    const span = Math.max(1e-4, eyeY - minY);
    /* 下巴修圓（2026/12/01 作者：下巴太尖，要圓一點比較可愛）：只動下巴那一段（臉頰不鼓），
       兩側往外撐一點、正中間的尖端往上收，V 形變 U 形。roundW＝撐寬，roundUp＝尖端往上收多少（佔眼睛到下巴的比例） */
    const R = (x, y) => { if (y >= eyeY) return [x, y]; const t = (eyeY - y) / span, s = Math.max(0, Math.min(1, (t - F.roundFrom) / (1 - F.roundFrom))), ss = s * s * (3 - 2 * s);
      return [x * (1 + F.roundW * ss), y + F.roundUp * span * ss * ss * Math.max(0, 1 - Math.abs(x) / (xw * .55))]; };
    if (F.roundW || F.roundUp) {
      /* 表情（笑、張嘴）的位移也要用同一個變形換算，不然張嘴時下唇會掉到下巴外面 */
      for (const a of (g.morphAttributes.position || [])) for (let i = 0; i < a.count; i++) { const x = p.getX(i), y = p.getY(i), q0 = R(x, y), q1 = R(x + a.getX(i), y + a.getY(i)); a.setX(i, q1[0] - q0[0]); a.setY(i, q1[1] - q0[1]); }
      for (let i = 0; i < p.count; i++) { const q = R(p.getX(i), p.getY(i)); p.setX(i, q[0]); p.setY(i, q[1]); }
    }
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y >= eyeY) continue; const t = (eyeY - y) / span; // 0 眼睛高度 → 1 下巴
      p.setX(i, p.getX(i) * (1 + F.cheek * Math.sin(Math.PI / 2 * Math.min(1, t * 1.25))));   /* 越往下越寬，下巴變 U 形 */ p.setY(i, eyeY - (eyeY - y) * (1 - F.chin * t)); }
    p.needsUpdate = true; g.computeBoundingSphere();   // 法線不重算：保留 VRoid 原本的動漫光影
  }
  /* 嘴巴大小、高低（2026/12/01 捏臉）：以嘴巴為中心、圓形範圍內的臉皮和嘴巴一起縮放／上下移（越外圈動越少），張嘴時嘴唇和臉皮的開口才對得上 */
  const mouth = find(/^FaceMouth/)[0];
  if (mouth && ((F.mouthS || 1) !== 1 || F.mouthY)) {
    const mp0 = mouth.geometry.attributes.position; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < mp0.count; i++) { x0 = Math.min(x0, mp0.getX(i)); x1 = Math.max(x1, mp0.getX(i)); y0 = Math.min(y0, mp0.getY(i)); y1 = Math.max(y1, mp0.getY(i)); }
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, rx = (x1 - x0) / 2 * 1.9, ry = rx * .75, ms = F.mouthS || 1, dy = F.mouthY || 0;
    const W = (x, y) => { const d = Math.hypot((x - mx) / rx, (y - my) / ry); if (d >= 1) return [x, y]; const t = 1 - d, w = t * t * (3 - 2 * t);
      return [mx + (x - mx) * (1 + (ms - 1) * w), my + (y - my) * (1 + (ms - 1) * w) + dy * w]; };
    for (const m of find(/^(Face_00|FaceMouth)/)) { const g = m.geometry, p = g.attributes.position;
      for (const a of (g.morphAttributes.position || [])) for (let i = 0; i < a.count; i++) { const x = p.getX(i), y = p.getY(i), q0 = W(x, y), q1 = W(x + a.getX(i), y + a.getY(i)); a.setX(i, q1[0] - q0[0]); a.setY(i, q1[1] - q0[1]); }
      for (let i = 0; i < p.count; i++) { const q = W(p.getX(i), p.getY(i)); p.setX(i, q[0]); p.setY(i, q[1]); }
      p.needsUpdate = true; g.computeBoundingSphere(); }
  }
  /* 眉毛（2026/12/01 捏臉）：每邊以眉毛中心縮放（大小、粗細）、轉角度（外側往上＝上揚）、上下移；表情的位移跟著轉 */
  const brow = find(/^FaceBrow/)[0];
  if (brow && ((F.browS || 1) !== 1 || (F.browT || 1) !== 1 || F.browY || F.browRot)) {
    const g = brow.geometry, p = g.attributes.position, bc = { L: [0, 0, 0], R: [0, 0, 0] };
    for (let i = 0; i < p.count; i++) { const c = bc[p.getX(i) > 0 ? 'L' : 'R']; c[0] += p.getX(i); c[1] += p.getY(i); c[2]++; }
    for (const k in bc) { bc[k][0] /= Math.max(1, bc[k][2]); bc[k][1] /= Math.max(1, bc[k][2]); }
    const sx = F.browS || 1, sy = (F.browS || 1) * (F.browT || 1);
    const T = (x, y, k) => { const c = bc[k], th = (F.browRot || 0) * (k === 'L' ? 1 : -1), cs = Math.cos(th), sn = Math.sin(th); let dx = (x - c[0]) * sx, dy = (y - c[1]) * sy; return [c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs + (F.browY || 0)]; };
    for (const a of (g.morphAttributes.position || [])) for (let i = 0; i < a.count; i++) { const k = p.getX(i) > 0 ? 'L' : 'R', x = p.getX(i), y = p.getY(i), q0 = T(x, y, k), q1 = T(x + a.getX(i), y + a.getY(i), k); a.setX(i, q1[0] - q0[0]); a.setY(i, q1[1] - q0[1]); }
    for (let i = 0; i < p.count; i++) { const q = T(p.getX(i), p.getY(i), p.getX(i) > 0 ? 'L' : 'R'); p.setX(i, q[0]); p.setY(i, q[1]); }
    p.needsUpdate = true; g.computeBoundingSphere(); brow.userData.moved = 1;
  }
  /* 眼睛貼平在臉上（2026/12/01 作者：眼睛有外凸的感覺）：放大後的眼睛原本整片往前推，側面看會凸出臉外。
     改成每個點都貼著臉皮表面、只浮一點點（眼白＜瞳孔＜高光＜眼線，一層疊一層），側面看就跟臉同一個弧度 */
  const skin = find(/^Face_00/)[0];
  if (skin && F.flat) {
    const sp = skin.geometry.attributes.position, C = .002, G = new Map(), key = (i, j) => i * 4096 + j;
    let x0 = Infinity, y0 = Infinity; for (let i = 0; i < sp.count; i++) { x0 = Math.min(x0, sp.getX(i)); y0 = Math.min(y0, sp.getY(i)); }
    for (let i = 0; i < sp.count; i++) { if (sp.getZ(i) < 0) continue; const k = key(Math.floor((sp.getX(i) - x0) / C), Math.floor((sp.getY(i) - y0) / C)); const z = sp.getZ(i); if (!G.has(k) || G.get(k) < z) G.set(k, z); }
    const zAt = (x, y) => { const ci = (x - x0) / C, cj = (y - y0) / C;
      for (let r = 1; r <= 12; r++) { let sw = 0, sz = 0;   /* 附近格子的平均（眼洞裡沒有臉皮，就往外擴大找眼眶邊） */
        for (let i = Math.floor(ci) - r; i <= Math.floor(ci) + r; i++) for (let j = Math.floor(cj) - r; j <= Math.floor(cj) + r; j++) { const v = G.get(key(i, j)); if (v === undefined) continue; const d = Math.hypot(i + .5 - ci, j + .5 - cj), w = 1 / (.3 + d * d); sw += w; sz += v * w; }
        if (sw > 0) return [sz / sw, r]; }
      return null; };
    const LAYER = [[/^EyeIris/, .0035], [/^EyeHighlight/, .0045], [/^EyeWhite/, .0022], [/^(FaceEyeline|FaceEyelash)/, .005]];   /* 層與層要隔 1mm 以上：瞳孔網格比較粗，貼著弧面會往內凹，隔太近眼白會從中間穿出來 */
    const ibx = [[1e9, -1e9, 1e9, -1e9], [1e9, -1e9, 1e9, -1e9]]; let irisD = null;   /* 瞳孔每個點往後退多少；高光跟著瞳孔一起退（維持原本跟瞳孔的前後關係，不會多冒出亮點） */
    for (const [re, off] of LAYER) for (const m of find(re)) {
      const q = m.geometry.attributes.position;
      if (/Highlight/.test(String(re)) && irisD) { for (let i = 0; i < q.count; i++) { let best = 1e9, dz = 0; for (const [x, y, d] of irisD) { const e = (x - q.getX(i)) ** 2 + (y - q.getY(i)) ** 2; if (e < best) { best = e; dz = d; } } q.setZ(i, q.getZ(i) + dz); } q.needsUpdate = true; m.geometry.computeBoundingSphere(); continue; }
      const rec = /Iris/.test(String(re)) ? (irisD = []) : null;
      if (/White/.test(String(re)) && irisD) for (const [x, y] of irisD) { const bb = ibx[x > 0 ? 1 : 0]; bb[0] = Math.min(bb[0], x); bb[1] = Math.max(bb[1], x); bb[2] = Math.min(bb[2], y); bb[3] = Math.max(bb[3], y); }
      for (let i = 0; i < q.count; i++) { const z0 = q.getZ(i); const h = zAt(q.getX(i), q.getY(i)); if (h && (h[1] > 1 || q.getZ(i) > h[0])) q.setZ(i, h[0] + off * F.flat); if (rec) rec.push([q.getX(i), q.getY(i), q.getZ(i) - z0, q.getZ(i)]);
        else if (/White/.test(String(re)) && irisD) { const k = q.getX(i) > 0 ? 1 : 0, b = ibx[k], u = (q.getX(i) - (b[0] + b[1]) / 2) / ((b[1] - b[0]) / 2), v = (q.getY(i) - (b[2] + b[3]) / 2) / ((b[3] - b[2]) / 2);
          if (u * u + v * v < 1.05) { let iz = 1e9; for (const [x, y, , z] of irisD) if ((x - q.getX(i)) ** 2 + (y - q.getY(i)) ** 2 < 2.5e-5) iz = Math.min(iz, z); if (iz < 1e9) q.setZ(i, Math.min(q.getZ(i), iz - .0008)); } }   /* 眼白不能從瞳孔中間穿出來 */ }   /* 原本被臉皮蓋住的部分維持蓋住（正面看起來跟原本一樣）；眼洞裡（附近沒有臉皮）一律貼上來 */
      q.needsUpdate = true; m.geometry.computeBoundingSphere(); }
    /* 眼線閉眼（眨眼、笑）往下移時也要浮在臉皮上，不然轉過角度、放大後閉眼的線會斷成一段一段 */
    for (const m of find(/^(FaceEyeline|FaceEyelash)/)) { const q = m.geometry.attributes.position;
      for (const a of (m.geometry.morphAttributes.position || [])) for (let i = 0; i < a.count; i++) { if (!a.getX(i) && !a.getY(i)) continue; const h = zAt(q.getX(i) + a.getX(i), q.getY(i) + a.getY(i)); if (!h) continue; const need = h[0] + (.005 + (F.eyeRot ? .006 : 0)) * F.flat - q.getZ(i); if (need > a.getZ(i)) a.setZ(i, need); } }
    /* 眉毛移動過：不能陷進額頭裡（額頭是弧面） */
    if (brow && brow.userData.moved) { const q = brow.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const h = zAt(q.getX(i), q.getY(i)); if (h && h[1] <= 2 && q.getZ(i) < h[0] + .0006) q.setZ(i, h[0] + .0006); } q.needsUpdate = true; }
  }
}
/* 頭髮長度（2026/12/01 作者：頭髮短一點；可以選長短）：
   以頭骨為基準（頭會放大 2.1 倍，所以不能用脖子），頭骨以下的頭髮：
   1. 先把最下面那段（VRoid 的髮尾會往外勾）整段剪掉（trim＝保留頭骨以下原本長度的多少），
   2. 剩下的往上收（keep），髮尾再往內收一點（tuck），不會像裙子一樣往外翹。
   只改頭髮網格（綁定姿勢的座標），骨架不動；每種長度做一份幾何，所有人共用。 */
export const HL_IDS = ['s', 'm', 'l'];   /* 2026/12/01 作者：沒有要西瓜頭這個選項，拿掉（舊存檔的 b 會變回短髮） */
export const HL_NAMES = { b: '西瓜頭', s: '短髮', m: '中長髮', l: '長髮' };
/* l 長髮：最長到胸口（2026/12/01 作者：不要長到屁股）。b 西瓜頭：剪線往上移到耳朵（up），整圈剪短 */
export const HAIRLEN = { b: { keep: .05, trim: .2, tuck: .3, up: .03, u: .1, lock: .03 }, s: { keep: .13, trim: .4, tuck: .24, u: .18, lock: .05 }, m: { keep: .24, trim: .5, tuck: .2, u: .16, lock: .05 }, l: { keep: .35, trim: .6, tuck: .18, u: .14, lock: .05 } };   /* u＝後面比兩側長多少，lock＝每撮圓髮尾之間的分線深度 */
export const HAIR = { at: 'head' };
function hairPrep(vrm) {   /* 載入時記下原本的頭髮形狀和剪的位置 */
  const nb = vrm.humanoid.getRawBoneNode(HAIR.at) || vrm.humanoid.getRawBoneNode('neck'); if (!nb) return;
  vrm.scene.updateMatrixWorld(true); const hc = nb.getWorldPosition(new Vector3());
  vrm.scene.traverse(o => { if (!o.isMesh || !/_HAIR/i.test(String((Array.isArray(o.material) ? o.material[0] : o.material).name || ''))) return;
    const g = o.geometry; g.userData.hcut = [hc.x, hc.y, hc.z]; g.userData.hvar = {}; });
}
function hairGeo(g, hl) {
  const L = HAIRLEN[hl]; if (!L || !g.userData.hcut) return g;
  if (g.userData.hvar[hl]) return g.userData.hvar[hl];
  const [cx, cut0, cz] = g.userData.hcut, cut = cut0 + (L.up || 0), n = g.clone(), p = n.attributes.position = n.attributes.position.clone();
  let lo = cut; for (let i = 0; i < p.count; i++) lo = Math.min(lo, p.getY(i));
  const span = Math.max(1e-4, cut - lo);
  /* 剪線高度：每個點依它繞頭一圈的角度決定 */
  const tri = new Float32Array(p.count);
  /* 2026/12/01 作者：不要尖尖的（像被狗啃），要一絲一絲的滑順感 →
     整體是後面長、兩側短一點的平順 U 形；每一撮的髮尾是圓的，撮與撮之間只留很淺的分線（|sin| 的形狀：尾端圓、縫是細線） */
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i) - cx, p.getZ(i) - cz), u = a / Math.PI * 9;
    const back = .5 - .5 * Math.cos(a), lock = Math.abs(Math.sin(Math.PI * u));
    tri[i] = cut - span * L.trim * (1 + (L.u || 0) * (back - .5) - (L.lock || 0) * (1 - lock)); }
  const gone = new Uint8Array(p.count); for (let i = 0; i < p.count; i++) gone[i] = p.getY(i) < tri[i] ? 1 : 0;
  /* 三角形三個點都在剪線以下才拿掉；跨在剪線上的那排把低的點拉到剪線上 */
  if (n.index) { const ix = n.index.array, keep = [], groups = n.groups.length ? n.groups : [{ start: 0, count: ix.length, materialIndex: 0 }]; n.clearGroups();
    for (const gr of groups) { const st = keep.length; for (let t = gr.start; t < gr.start + gr.count; t += 3) { const a = ix[t], b = ix[t + 1], c = ix[t + 2]; if (gone[a] && gone[b] && gone[c]) continue; keep.push(a, b, c); } n.addGroup(st, keep.length - st, gr.materialIndex); }
    n.setIndex(keep); }
  const sc = L.keep / L.trim;
  for (let i = 0; i < p.count; i++) { let y = p.getY(i); if (y >= cut) continue; if (y < tri[i]) y = tri[i];
    const t = Math.min(1, (cut - y) / (span * L.trim)), k = 1 - L.tuck * t * t;   /* 髮尾往內收（平方：只收尾端，中段不擠在一起） */
    p.setY(i, cut + (y - cut) * sc); p.setX(i, cx + (p.getX(i) - cx) * k); p.setZ(i, cz + (p.getZ(i) - cz) * k); }
  p.needsUpdate = true; n.computeBoundingSphere();
  /* 表情 morph 不影響頭髮；照原本的 morph 共用 */
  return (g.userData.hvar[hl] = n);
}
export function loadLib(id) {
  if (LIB[id]) return LIB[id];
  const def = AVLIB.find(x => x.id === id) || AVLIB[0];
  return (LIB[id] = new Promise((ok, no) => loader.load(def.url, g => {
    const vrm = g.userData.vrm; if (!vrm) { no(new Error('not vrm')); return; }
    const vrm0 = vrm.meta && vrm.meta.metaVersion === '0';
    const bones = {}; for (const k of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot', 'leftShoulder', 'rightShoulder', 'leftHand', 'rightHand']) { const n = vrm.humanoid.getRawBoneNode(k); if (n) bones[k] = n.name; }
    const faceRaw = []; vrm.scene.traverse(o => { if (o.isMesh && /^(Face|Eye)/.test(String((Array.isArray(o.material) ? o.material[0] : o.material).name || ''))) faceRaw.push({ o, g: o.geometry.clone(), dict: Object.assign({}, o.morphTargetDictionary || {}) }); });
    cuteFace(vrm.scene);
    hairPrep(vrm);
    vrm.scene.traverse(o => {
      if (!o.isMesh) return; o.userData.slot = slotOf(o.material); o.userData.tint = tintKey(o.material, o.userData.slot);
      if (o.userData.tint && o.userData.tint !== 'skin') { const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) { if (m.map) m.map = grayTex(m.map); if (m.shadeMultiplyTexture) m.shadeMultiplyTexture = grayTex(m.shadeMultiplyTexture); } }
    });
    /* 眨眼、笑的 morph 名稱（VRoid：Fcl_EYE_Close、Fcl_ALL_Joy） */
    /* VRoid 新版會匯出「約束骨」（袖子、肩膀跟著手臂轉的輔助骨，VRMC_node_constraint），要自己算，不然手放下來袖子還是平舉 */
    const J = g.parser.json, cons = [];
    (J.nodes || []).forEach(n => { const c = n.extensions && n.extensions.VRMC_node_constraint && n.extensions.VRMC_node_constraint.constraint; if (!c) return; const t = c.aim ? 'aim' : c.roll ? 'roll' : c.rotation ? 'rot' : null; if (!t) return; const d = c[t === 'rot' ? 'rotation' : t]; const sn = J.nodes[d.source] && J.nodes[d.source].name; if (!sn) return; cons.push({ node: n.name, t, src: sn, axis: d.aimAxis || d.rollAxis || '', w: d.weight == null ? 1 : d.weight }); });
    ok({ scene: vrm.scene, bones, vrm0, cons, faceRaw, faceVar: {} });
  }, undefined, no)));
}
export function preloadAv() { return Promise.all(AVLIB.map(x => loadLib(x.id))); }

/* 捏臉：同一組段數只算一次（用原始網格重跑一次 cuteFace），回傳 材質名 → 網格 */
function faceVariant(lib, f) {
  const key = FD_KEYS.filter(k => FD.find(x => x[0] === k)[4] === 'face').map(k => (f && f[k]) || 0).join(',');
  if (!/[1-9]/.test(key)) return null;   /* 全部 0：用載入時做好的 */
  if (lib.faceVar[key]) return lib.faceVar[key];
  const grp = new Group(), out = {};
  for (const r of lib.faceRaw) { const m = new Mesh(r.g.clone(), r.o.material); m.morphTargetDictionary = Object.assign({}, r.dict); grp.add(m); }
  cuteFace(grp, faceParams(f));
  grp.traverse(o => { if (o.isMesh) out[String((Array.isArray(o.material) ? o.material[0] : o.material).name || '').replace(/\s.*$/, '')] = o.geometry; });
  return (lib.faceVar[key] = out);
}
/* 胖瘦：在綁定姿勢裡，每個點沿著它跟的骨頭「往骨頭軸心的垂直方向」撐開／縮小（手腳變粗細、身體變寬窄，長度不變）。
   身體、衣服、鞋子用同一個算法，衣服會一起變，不會被身體穿出來；頭、脖子、手掌、腳掌不動 */
const THICK_ON = { hips: 1, spine: 1, chest: 1, upperChest: 1, leftUpperLeg: 1, rightUpperLeg: 1, leftLowerLeg: 1, rightLowerLeg: 1, leftUpperArm: 1, rightUpperArm: 1, leftLowerArm: 1, rightLowerArm: 1, leftShoulder: .5, rightShoulder: .5 };
const THICK_CHILD = { hips: 'spine', spine: 'chest', chest: 'neck', upperChest: 'neck', leftUpperLeg: 'leftLowerLeg', rightUpperLeg: 'rightLowerLeg', leftLowerLeg: 'leftFoot', rightLowerLeg: 'rightFoot', leftUpperArm: 'leftLowerArm', rightUpperArm: 'rightLowerArm', leftLowerArm: 'leftHand', rightLowerArm: 'rightHand', leftShoulder: 'leftUpperArm', rightShoulder: 'rightUpperArm' };
function thickGeo(m, bw, humanOf) {
  const g = m.geometry; if (!bw || !g.attributes.skinIndex) return g;
  const C = g.userData.thick || (g.userData.thick = {}); if (C[bw]) return C[bw];
  const bones = m.skeleton.bones, inv = m.skeleton.boneInverses, n = bones.length;
  const posOf = j => new Vector3().setFromMatrixPosition(new Matrix4().copy(inv[j]).invert());
  const idxOfName = {}; bones.forEach((b, j) => { idxOfName[b.name] = j; });
  /* 每根骨頭：用哪根人體骨的軸心、撐多少 */
  const info = bones.map((b, j) => { let x = b, h = null; while (x && !(h = humanOf[x.name])) x = x.parent; if (!h || !THICK_ON[h]) return null;
    const hj = idxOfName[x.name], cj = idxOfName[humanOf.__rev[THICK_CHILD[h]]]; if (hj === undefined) return null;
    const P = posOf(hj), D = cj !== undefined ? posOf(cj).sub(P).normalize() : new Vector3(0, 1, 0); if (D.lengthSq() < .5) D.set(0, 1, 0);
    return { P, D, k: (1 + .06 * bw - 1) * THICK_ON[h] }; });
  const ng = g.clone(), p = ng.attributes.position = g.attributes.position.clone(), si = g.attributes.skinIndex, sw = g.attributes.skinWeight, v = new Vector3(), d = new Vector3(), acc = new Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); acc.set(0, 0, 0);
    for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w <= 0) continue; const it = info[si.getComponent(i, c)]; if (!it) continue; d.copy(v).sub(it.P); d.addScaledVector(it.D, -d.dot(it.D)); acc.addScaledVector(d, w * it.k); }
    p.setXYZ(i, v.x + acc.x, v.y + acc.y, v.z + acc.z); }
  p.needsUpdate = true; ng.computeBoundingSphere();
  return (C[bw] = ng);
}
/* ───────── 組一個角色 ───────── */
const Q = new Quaternion(), Q2 = new Quaternion(), E = new Euler(), V = new Vector3();
/* Q 版比例。spine：上半身（連手、頭）一起縮，頭再另外補回到 head；leg、arm：[長度, 粗細] */
const CHIBI = { spine: .85, head: 2.1, leg: [.72, 1], arm: [.8, 1] };   /* 2026/12/01 作者：腳長一點、上半身短一點 */
export function setChibi(o) { Object.assign(CHIBI, o); }
export function makeAvatar(avIn, opt) {
  opt = opt || {};
  const av = fixAv(avIn, opt.seed);
  const root = new Group(); const body = new Group(); root.add(body);
  const mats = []; let opacity = 1, transparent = false;
  /* 給 chibiStep 用的「材質」：改透明度會套到全部材質 */
  const mat = {
    get opacity() { return opacity; }, set opacity(v) { opacity = v; for (const m of mats) m.opacity = v; },
    get transparent() { return transparent; }, set transparent(v) { transparent = v; for (const m of mats) { m.transparent = v || !!m.userData.wasT; m.depthWrite = v ? false : m.userData.dw !== false; } },
    depthWrite: true, set needsUpdate(v) { for (const m of mats) m.needsUpdate = true; },
  };
  const A = { root, mat, av, ready: null, ok: false, rig: null, face: [], blink: 0, nextBlink: 1 + Math.random() * 3 };
  A.ready = (async () => {
    if (isLook(av.look)) return dress(A, body, mats);
    const ids = new Set([av.p.body, ...SLOTS.map(s => av.p[s])]);
    const libs = {}; for (const id of ids) libs[id] = await loadLib(id);
    const base = libs[av.p.body]; const sk = skClone(base.scene); body.add(sk);
    if (base.vrm0) sk.rotation.y = Math.PI;
    const byName = {}; sk.traverse(o => { if (o.isBone || o.type === 'Bone' || o.isObject3D) if (!byName[o.name]) byName[o.name] = o; });
    /* 拿掉不是來自身體這個角色的零件 */
    const drop = []; sk.traverse(o => { if (o.isMesh && o.userData.slot !== 'body' && av.p[o.userData.slot] !== av.p.body) drop.push(o); }); for (const o of drop) o.parent.remove(o);
    /* 接上別的角色的零件：骨頭照名稱對應，身體沒有的骨頭（頭髮的擺動骨）複製過來接在同名的父骨頭下 */
    for (const s of SLOTS) {
      if (av.p[s] === av.p.body) continue; const src = skClone(libs[av.p[s]].scene); src.updateMatrixWorld(true);
      const graft = b => { if (!b) return null; if (byName[b.name]) return byName[b.name]; const par = graft(b.parent && b.parent.isBone ? b.parent : null) || byName[base.bones.head] || sk; const nb = new Bone(); nb.name = b.name; nb.position.copy(b.position); nb.quaternion.copy(b.quaternion); nb.scale.copy(b.scale); par.add(nb); byName[b.name] = nb; return nb; };
      const parts = []; src.traverse(o => { if (o.isSkinnedMesh && o.userData.slot === s) parts.push(o); });
      for (const m of parts) { const bs = m.skeleton.bones.map(b => graft(b)); m.parent.remove(m); sk.add(m); m.bind(new Skeleton(bs, m.skeleton.boneInverses), m.bindMatrix); }
    }
    /* 頭髮長度 */
    sk.traverse(o => { if (o.isMesh && o.userData.slot === 'hair') o.geometry = hairGeo(o.geometry, av.hl); });
    /* 捏臉（五官）、胖瘦 */
    const fv = faceVariant(libs[av.p.face], av.f);
    if (fv) sk.traverse(o => { if (!o.isMesh || o.userData.slot !== 'face') return; const g2 = fv[String((Array.isArray(o.material) ? o.material[0] : o.material).name || '').replace(/\s.*$/, '')]; if (g2) { o.geometry = g2; o.updateMorphTargets && o.morphTargetInfluences && o.morphTargetInfluences.length !== (g2.morphAttributes.position || []).length && o.updateMorphTargets(); } });
    if (av.f.bw) { const humanOf = { __rev: base.bones }; for (const k in base.bones) humanOf[base.bones[k]] = k;
      sk.traverse(o => { if (o.isSkinnedMesh && /^(body|top|bot|shoe)$/.test(o.userData.slot)) o.geometry = thickGeo(o, av.f.bw, humanOf); }); }
    /* 材質一人一份、換顏色 */
    const skin = new Color(av.c.skin);
    sk.traverse(o => {
      if (!o.isMesh) return; o.frustumCulled = false; o.castShadow = false;
      const ms = (Array.isArray(o.material) ? o.material : [o.material]).map(m => { const c = m.clone(); c.userData.wasT = m.transparent; c.userData.dw = m.depthWrite; mats.push(c); return c; });
      o.material = Array.isArray(o.material) ? ms : ms[0];
      if (/^Eye(White|Iris|Highlight)/.test(String((Array.isArray(o.material) ? o.material[0] : o.material).name || ''))) (A.eyes = A.eyes || []).push(o);
      if (/^FaceEyeline/.test(String(ms[0].name || ''))) for (const m of ms) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -8; }   /* 閉眼的線轉了角度後會被笑起來的臉頰蓋掉一段一段：深度稍微往前讓 */   /* 眨眼時藏起來：放大的眼睛眼皮蓋不住 */
      const tk = o.userData.tint; if (!tk) return;
      for (const m of ms) {
        if (m.isMToonMaterial === undefined && !m.color) continue; const isOutline = m.isOutline;
        if (tk === 'skin') { if (m.color && !isOutline) m.color.copy(skin); if (m.shadeColorFactor && !isOutline) m.shadeColorFactor.copy(skin).multiplyScalar(.92); continue; }
        const col = new Color(av.c[tk]);
        if (isOutline) { if (m.outlineColorFactor) m.outlineColorFactor.copy(col).multiplyScalar(.25); continue; }
        if (m.color) m.color.copy(col);
        if (m.shadeColorFactor) { const hsl = {}; col.getHSL(hsl); m.shadeColorFactor.setHSL(hsl.h, Math.min(1, hsl.s * 1.1), hsl.l * .72); }
      }
      if (o.morphTargetDictionary) { const md = o.morphTargetDictionary; const f = k => { for (const n in md) if (n.endsWith(k)) return md[n]; return -1; }; A.face.push({ m: o, close: f('Fcl_EYE_Close'), joy: f('Fcl_ALL_Joy'), fun: f('Fcl_ALL_Fun') }); }
    });
    /* 骨架：記住每根骨頭的靜止姿勢（本地、世界），之後用「世界方向」的旋轉擺姿勢（跟 three-vrm 的 normalized bones 一樣的算法） */
    sk.updateMatrixWorld(true);
    const rig = {}; for (const k in base.bones) { const b = byName[base.bones[k]]; if (!b) continue; const wq = new Quaternion(); b.getWorldQuaternion(wq); sk.getWorldQuaternion(Q); Q.invert(); wq.premultiply(Q); rig[k] = { b, lq: b.quaternion.clone(), wq: wq.clone(), iwq: wq.clone().invert(), lp: b.position.clone() }; }
    A.rig = rig;
    /* 約束骨：記住靜止姿勢（本地旋轉、目標骨的本地旋轉、瞄準軸在父空間的方向） */
    const seen = new Set(); A.cons = [];
    for (const id in libs) for (const c of libs[id].cons) { if (seen.has(c.node)) continue; const n = byName[c.node], sb = byName[c.src]; if (!n || !sb) continue; seen.add(c.node);
      const ax = { PositiveX: [1, 0, 0], NegativeX: [-1, 0, 0], PositiveY: [0, 1, 0], NegativeY: [0, -1, 0], PositiveZ: [0, 0, 1], NegativeZ: [0, 0, -1], X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }[c.axis] || [1, 0, 0];
      A.cons.push({ t: c.t, n, sb, w: c.w, ax: new Vector3(...ax), lq: n.quaternion.clone(), slq: sb.quaternion.clone(), islq: sb.quaternion.clone().invert() }); }
    /* Q 版比例 */
    const sc = (k, s) => { if (rig[k]) rig[k].b.scale.setScalar(s); };
    sc('spine', CHIBI.spine); sc('head', CHIBI.head / CHIBI.spine);
    if (rig.head) fitHead(rig.head.b, .01, .008);
    if (av.f.fw && rig.head) rig.head.b.scale.x *= 1 + .04 * av.f.fw;   /* 臉寬：頭（連頭髮）左右寬一點／窄一點 */
    /* 手腳：沿著骨頭方向縮短、粗細幾乎不變（變短變胖才像 Q 版） */
    const limb = (k, kc, [len, th]) => { const r = rig[k], rc = rig[kc]; if (!r) return; if (!rc) { r.b.scale.setScalar(len); return; } const d = rc.b.position, a = [Math.abs(d.x), Math.abs(d.y), Math.abs(d.z)], i = a.indexOf(Math.max(...a)); const v = [th, th, th]; v[i] = len; r.b.scale.set(v[0], v[1], v[2]); };
    limb('leftUpperLeg', 'leftLowerLeg', CHIBI.leg); limb('rightUpperLeg', 'rightLowerLeg', CHIBI.leg); limb('leftUpperArm', 'leftLowerArm', CHIBI.arm); limb('rightUpperArm', 'rightLowerArm', CHIBI.arm);
    pose(A, false, 0);
    /* 量身高，腳踩地、整體高度 = 1/0.9（chibiStep 會再乘 p.h*0.9） */
    root.updateMatrixWorld(true); const inv = new Matrix4().copy(body.matrixWorld).invert(); const bb = new Box3(); sk.traverse(o => { if (o.isSkinnedMesh) { o.skeleton.update(); o.computeBoundingBox(); const b2 = o.boundingBox.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv); bb.union(b2); } });
    A.bb = [bb.min.toArray().map(v => +v.toFixed(2)), bb.max.toArray().map(v => +v.toFixed(2))];
    const hgt = Math.max(.2, bb.max.y - bb.min.y), s = (1 / .9) / hgt * (1 + .035 * (av.f.ht || 0));   /* 身高 ±7% */ body.scale.setScalar(s); body.position.y = -bb.min.y * s;
    A.hips0 = rig.hips ? rig.hips.b.position.y : 0;
    /* 坐下用（2026/12/02）：髖關節離腳底多高（以 root 為單位；實際高度再乘 p.h*0.9） */
    if (rig.hips) { root.updateMatrixWorld(true); const hp = new Vector3(); rig.hips.b.getWorldPosition(hp); root.worldToLocal(hp); A.hipH = hp.y; } else A.hipH = .5;
    /* 走路用：腿長、腳掌前後（root 單位） */
    { const y = k => { const v = rig[k].b.getWorldPosition(new Vector3()); return root.worldToLocal(v); };
      if (rig.leftUpperLeg && rig.leftLowerLeg && rig.leftFoot) { const a = y('leftUpperLeg'), b = y('leftLowerLeg'), f = y('leftFoot'), foot = Math.max(.02, f.y); A.gait = makeGait({ thigh: a.y - b.y, sole: b.y, toe: f.z - b.z + foot * 1.5, heel: f.z - b.z - foot * .6 }); }
      A.body = body; A.bodyY = body.position.y; }
    A.ok = true; mat.opacity = opacity;
    return A;
  })().catch(e => { console.warn('avatar', e); A.fail = true; throw e; });
  A.update = (moving, ph, t, o2) => { if (!A.ok) return; pose(A, !!moving, t, o2); };
  A.dispose = () => { A.disposed = true; A.release?.(); for (const m of mats) m.dispose(); };
  return A;
}
/* 約束骨（簡化版 VRMC_node_constraint）：aim＝某個軸一直指向目標骨；roll／rotation＝跟著目標骨轉（roll 只取繞某軸的部分） */
const _a = new Vector3(), _b = new Vector3(), _q = new Quaternion(), _q2 = new Quaternion(), _m = new Quaternion(), _I = new Quaternion();
function solveCons(A) {
  A.root.updateMatrixWorld(true);
  for (const c of A.cons) {
    if (c.t === 'aim') {
      const par = c.n.parent; par.updateWorldMatrix(true, false); par.getWorldQuaternion(_q2); _q2.invert();
      _a.copy(c.ax).applyQuaternion(c.lq);                                     // 靜止時瞄準軸（父空間）
      c.n.getWorldPosition(_b); c.sb.getWorldPosition(V); V.sub(_b).applyQuaternion(_q2).normalize();   // 現在要指的方向（父空間）
      if (V.lengthSq() < 1e-8) continue; _q.setFromUnitVectors(_a.normalize(), V);
      _m.copy(_q).multiply(c.lq); c.n.quaternion.copy(c.lq).slerp(_m, c.w);
    } else {
      _q.copy(c.islq).multiply(c.sb.quaternion);                                // 目標骨相對靜止的轉動
      if (c.t === 'roll') { _a.set(_q.x, _q.y, _q.z); const d = _a.dot(c.ax); _q.set(c.ax.x * d, c.ax.y * d, c.ax.z * d, _q.w).normalize(); }
      _m.copy(_I).slerp(_q, c.w); c.n.quaternion.copy(c.lq).multiply(_m);
    }
    c.n.updateMatrixWorld(true);
  }
}
/* 擺姿勢：w=走路程度、ph=步伐相位 */
function setRot(r, x, y, z) { if (!r) return; E.set(x, y, z, 'XYZ'); Q.setFromEuler(E); /* local = rest * inv(restWorld) * Q * restWorld */ Q2.copy(r.iwq).multiply(Q).multiply(r.wq); r.b.quaternion.copy(r.lq).multiply(Q2); }
function pose(A, moving, t, o2) {
  const R = A.rig; if (!R) return; o2 = o2 || {};
  const br = Math.sin(t * 2.2) * .02, arm = 1.18;
  /* 坐下（2026/12/02）：大腿往前抬平、小腿垂下，手放在腿上；躺下：腿伸直、手貼身（整個人躺平由外面轉 root） */
  const sit = !!o2.sit, lie = !!o2.lie, g = A.gait ? A.gait(moving, o2.d, t, sit || lie, o2) : null, w = g ? g.k : 0;
  if (sit) { setRot(R.leftUpperLeg, -1.5, 0, .06); setRot(R.rightUpperLeg, -1.5, 0, -.06); setRot(R.leftLowerLeg, o2.low ? .12 : 1.45, 0, 0); setRot(R.rightLowerLeg, o2.low ? .12 : 1.45, 0, 0); }
  else if (lie) { setRot(R.leftUpperLeg, 0, 0, .04); setRot(R.rightUpperLeg, 0, 0, -.04); setRot(R.leftLowerLeg, 0, 0, 0); setRot(R.rightLowerLeg, 0, 0, 0); }
  else if (g) {   /* 走路動作一律看 gait.js */
  setRot(R.leftUpperLeg, -g.legs[0].f, 0, 0); setRot(R.rightUpperLeg, -g.legs[1].f, 0, 0);
  setRot(R.leftLowerLeg, g.legs[0].knee, 0, 0); setRot(R.rightLowerLeg, g.legs[1].knee, 0, 0);
  }
  /* VRM1：角色面向 +Z，左手在 +X。手臂從 T-pose 放下來，走路時前後擺 */
  if (sit) { setRot(R.leftUpperArm, -.55, 0, -arm + .12); setRot(R.rightUpperArm, -.55, 0, arm - .12); setRot(R.leftLowerArm, 0, -1.1, 0); setRot(R.rightLowerArm, 0, 1.1, 0); }
  else {
  const a = g ? g.arms : [{ f: 0, out: 0 }, { f: 0, out: 0 }];
  setRot(R.leftUpperArm, -a[0].f, 0, -arm + br + a[0].out * .8); setRot(R.rightUpperArm, -a[1].f, 0, arm - br - a[1].out * .8);
  setRot(R.leftLowerArm, 0, -.15 - w * .2, 0); setRot(R.rightLowerArm, 0, .15 + w * .2, 0);
  }
  if (o2.hold) { setRot(R.rightUpperArm, -1.05, .35, arm - .35); setRot(R.rightLowerArm, 0, .75, 0); }   /* 拿著竹籤往前伸 */
  if (o2.wave > 0 && !lie) { const k = Math.min(1, (1.7 - o2.wave) * 6, o2.wave * 5); q = o2.waveL ? -1 : 1, N = o2.waveL ? 'left' : 'right'; setRot(R[N + 'UpperArm'], 0, 0, q * (arm - k * 1.95)); setRot(R[N + 'LowerArm'], 0, q * .15 * (1 - k), -q * k * (.75 + .38 * Math.sin(t * 13))); }   /* 揮手 */
  setRot(R.spine, .03 * w + br * .5, g ? g.twist : 0, 0);
  setRot(R.head, lie ? -.1 : o2.sleep ? .45 : -chinLift - .04 * w + Math.sin(t * 1.3) * .03, Math.sin(t * .7) * .06 * (1 - w) - (g ? g.twist * .5 : 0), g ? g.roll : 0);
  if (g) { A.body.rotation.set(g.lean, 0, g.sway); A.body.position.set(g.side, A.bodyY - g.drop, 0); }
  if(o2.climb){
    A.body.rotation.set(0,0,0);A.body.position.set(0,A.bodyY,0);
    setRot(R.spine,.27,0,.06*Math.cos(o2.grip));
    setRot(R.head,-.32,0,0);
    for(const [side,k] of [['left',1],['right',-1]]){
      const reach=Math.sin(o2.grip)*k;
      setRot(R[side+'UpperArm'],0,-k*1.17,k*(.57+.51*reach));
      setRot(R[side+'LowerArm'],0,-k*.36,k*.28);
      setRot(R[side+'UpperLeg'],-.81+.58*reach,0,k*.18);
      setRot(R[side+'LowerLeg'],.89-.54*reach,0,0);
    }
  }else if(o2.swim){
    const phase=o2.stroke, pull=.5-.5*Math.cos(phase), lean=o2.dive?.28:moving?.61:.12, tilt=o2.dive?.94:0;
    A.body.rotation.set(tilt,0,0); A.body.position.set(0,A.bodyY+.31*tilt,-.55*tilt);
    setRot(R.spine,lean,0,.045*Math.sin(phase));
    setRot(R.head,-lean-.54*tilt-chinLift,0,0);
    for(const [side,k] of [['left',1],['right',-1]]){
      const kick=Math.sin(phase*2)*k;
      setRot(R[side+'UpperArm'],0,-k*(1.38-1.62*pull),-k*(.23+.35*pull));
      setRot(R[side+'LowerArm'],0,-k*(.18+.87*pull),0);
      setRot(R[side+'UpperLeg'],lean*.85+.32*kick,0,k*.14);
      setRot(R[side+'LowerLeg'],.34-.28*kick,0,0);
    }
  }
  if (A.cons && A.cons.length) solveCons(A);
  /* 眨眼 */
  if (A.face.length) { if (t > A.nextBlink) { A.blinkT = t; A.nextBlink = t + 2 + Math.random() * 3.5; } const bt = A.blinkT !== undefined ? (t - A.blinkT) / .16 : 9; const v = bt < 1 ? Math.sin(bt * Math.PI) : 0; const shut = o2.sleep || o2.joy || v > .45; if (A.eyes) for (const e of A.eyes) e.visible = !shut; for (const f of A.face) { if (f.close >= 0) f.m.morphTargetInfluences[f.close] = o2.sleep ? 1 : v; if (f.joy >= 0) f.m.morphTargetInfluences[f.joy] = o2.joy ? 1 : 0; if (f.fun >= 0) f.m.morphTargetInfluences[f.fun] = o2.joy ? 0 : FACE.smile; } }
}

/* ───────── 捏角色畫面 ───────── */
const ECSS = `.avd{position:absolute;inset:0;z-index:60;display:flex;background:linear-gradient(160deg,#fff6e8,#ffe4ec 60%,#e8f0ff);font-family:inherit;color:#3a2418;touch-action:none}
.avd canvas{flex:1 1 52%;min-width:0;height:100%;display:block;cursor:grab}
.avd .avp{flex:0 0 46%;max-width:440px;display:flex;flex-direction:column;background:#fffaf2f2;border-left:3px solid #f0d2b4;box-shadow:-6px 0 18px #0001}
.avd .avh{display:flex;align-items:center;gap:8px;padding:8px 10px 4px}.avd .avh b{flex:1;font-size:18px}
.avd .avtabs{display:flex;gap:4px;padding:4px 8px;overflow-x:auto;flex:0 0 auto}.avd .avtab{flex:0 0 auto;font-size:13px!important}
.avd .avtab{min-height:44px;padding:0 9px;border-radius:22px;border:2px solid #f0d2b4;background:#fff;font:inherit;font-weight:800;font-size:14px;color:#7a4a2a}
.avd .avtab.on{background:#ff9a5a;border-color:#ff9a5a;color:#fff}
.avd .avbody{flex:1;overflow-y:auto;padding:6px 10px 10px;touch-action:pan-y}
.avd .avsec{font-size:13px;font-weight:800;color:#a0704a;margin:8px 2px 4px}
.avd .avopts{display:flex;flex-wrap:wrap;gap:8px}
.avd .avo{min-width:76px;min-height:48px;padding:4px 10px;border-radius:14px;border:3px solid #f0d2b4;background:#fff;font:inherit;font-weight:800;color:#5a3a22}
.avd .avo.on{border-color:#ff7a3a;background:#fff0e4}
.avd .avo.soon{opacity:.55;border-style:dashed;font-weight:600;font-size:12px}
.avd .avc{width:46px;height:46px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #e8c8a8;padding:0}
.avd .avc.on{box-shadow:0 0 0 4px #ff7a3a}
.avd .avft{display:flex;gap:8px;padding:8px 10px 10px;border-top:2px dashed #f0d2b4}
.avd .avft button{flex:1;min-height:48px;border-radius:16px;border:0;font:inherit;font-weight:900;font-size:16px}
.avd .avsave{background:#ff8a3a;color:#fff}.avd .avcancel{background:#efe4d8;color:#6a4a2a}.avd .avrnd{flex:0 0 60px!important;background:#e8f0ff;color:#3a4a8a}
.avd .avload{position:absolute;left:26%;top:50%;transform:translate(-50%,-50%);font-weight:800;color:#a0704a}
.avd .avrow{display:flex;align-items:center;gap:4px;margin:2px 0 6px}.avd .avrow i{flex:0 0 64px;font-style:normal;font-size:13px;font-weight:800;color:#7a4a2a}
.avd .avs{flex:1;min-width:0;height:44px;border-radius:12px;border:2px solid #f0d2b4;background:#fff;font:inherit;font-size:12px;font-weight:800;color:#8a5a3a;padding:0}
.avd .avs.on{background:#ff9a5a;border-color:#ff9a5a;color:#fff}
.avd .rack{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.avd .rack .avo{padding:7px 2px;line-height:1.3;font-size:15px}
.avd .rack small{display:block;color:#806143;margin-top:3px}
.avd .bill{font-size:14px;text-align:center;color:#694d39;padding:4px}
.avd .avsave:disabled{opacity:.55}
.avd .avtip{position:absolute;left:10px;bottom:10px;font-size:12px;color:#a0806a;pointer-events:none}`;
export function avatarEditor(o) {
  /* o: { root, av, seed, first, onSave(av), onClose() } */
  if (!document.getElementById('avcss')) { const s = document.createElement('style'); s.id = 'avcss'; s.textContent = ECSS; document.head.appendChild(s); }
  const av = fixAv(o.av, o.seed); const orig = JSON.stringify(av);
  const store=o.store, closet=!!o.closet;
  const owned=goods.filter(g=>Array.isArray(av.owned)&&av.owned.includes(g.id));
  const wrap = document.createElement('div'); wrap.className = 'avd'; o.root.appendChild(wrap);
  const cv = document.createElement('canvas'); wrap.appendChild(cv);
  const load = document.createElement('div'); load.className = 'avload'; load.textContent = '角色準備中…'; wrap.appendChild(load);
  const tip = document.createElement('div'); tip.className = 'avtip'; tip.textContent = '拖曳可以轉動角色'; wrap.appendChild(tip);
  const pan = document.createElement('div'); pan.className = 'avp'; wrap.appendChild(pan);
  const renderer = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!o.test }); renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new Scene(); const cam = new PerspectiveCamera(30, 1, .05, 50);
  scene.add(new HemisphereLight(0xffffff, 0xffe0d0, 1.6)); const dl = new DirectionalLight(0xffffff, 1.6); dl.position.set(1.5, 3, 4); scene.add(dl);
  const gnd = new Mesh(new CircleGeometry(.62, 40), new MeshBasicMaterial({ color: 0xf4d2b8, transparent: true, opacity: .55 })); gnd.rotation.x = -Math.PI / 2; gnd.renderOrder = -1; gnd.material.depthWrite = false; scene.add(gnd);
  let cur = null, yaw = .35, dead = false, gen = 0, tab = store?'clothes':closet?'top':'look', zoom = 0, pending = false;
  function rebuild() {
    const my = ++gen;
    pending = true;
    load.style.display = '';
    load.textContent = '角色準備中…';
    pan.querySelector('.avsave').disabled = true; const A = makeAvatar(av); A.root.scale.setScalar(1.5); A.root.rotation.y = yaw;
    A.ready.then(() => { if (dead || my !== gen) { A.dispose(); return; } if (cur) { scene.remove(cur.root); cur.dispose(); } cur = A; scene.add(A.root); pending = false; if(store)ui();else pan.querySelector('.avsave').disabled = false; load.style.display = 'none'; }).catch(() => {
      A.dispose();
      if (dead || my !== gen) return;
      load.textContent = '載入失敗，請重選造型'; });
  }
  const sw = (k, v) => `<button class="avc ${av.wear.c[k] === v ? 'on' : ''}" type="button" data-av="c" data-k="${k}" data-v="${v}" style="background:${v}" aria-label="${PAL_NAMES[k]}"></button>`;
  const part = s => [...(choices[s]||[['',s==='shoe'?'原款':'取下']]),...owned.filter(g=>g.slot===s).map(g=>[g.id,g.name])].map(([id, name]) => `<button type="button" class="avo ${(av.wear.p[s]||'') === id ? 'on' : ''}" data-av="p" data-k="${s}" data-v="${id}">${name}</button>`).join('');
  const colors = k => `<button type="button" class="avo ${av.wear.c[k] ? '' : 'on'}" data-av="c" data-k="${k}" data-v="">原色</button>` + PAL[k].map(v => sw(k,v)).join('');
  const basics = [['look', '造型'], ['hair', '髮型'], ['face', '臉・眼睛'], ['fine', '五官'], ['body', '身材'], ['skin', '膚色'], ['top', '上衣'], ['bot', '下身'], ['shoe', '鞋子']];
  const TABS=store?[['clothes','服裝'],['extras','配飾'],['bags','包包']]:[...(closet?basics.slice(6):basics),['extras','配飾'],['bag','包包']];
  let trial=null,notice='';
  const yen=n=>'¥'+Number(n).toLocaleString('en-US');
  const section=k=>['top','bot','shoe'].includes(k)?'clothes':k==='bag'?'bags':'extras';
  function rack(scroll){
    const day=store.today();
    const items=stock(day).filter(g=>section(g.slot)===tab);
    const bought=g=>owned.includes(g);
    pan.innerHTML=`<div class="avh"><b>服飾店</b><span>持有 ${yen(store.coins())}</span></div>
      <div class="avtabs">${TABS.map(([k,n])=>`<button type="button" class="avtab ${tab===k?'on':''}" data-av="tab" data-k="${k}">${n}</button>`).join('')}</div>
      <div class="avbody"><div class="avsec">今日上架　點選試穿・每天換新款</div>
      <div class="rack">${items.map(g=>`<button class="avo ${trial===g?'on':''}" type="button" data-av="try" data-v="${g.id}">${g.name}<small>${bought(g)?'已在衣櫃':yen(g.price)}</small></button>`).join('')}</div></div>
      <div class="bill" role="status">${notice||(trial?trial.name+' · '+(bought(trial)?'已購買':'購買後立即穿上'):'試穿不會扣款')}</div>
      <div class="avft"><button class="avcancel" type="button" data-av="cancel">離店</button>
      <button class="avsave" type="button" data-av="purchase" ${pending||!trial||bought(trial)?'disabled':''}>${trial&&!bought(trial)?'購買 '+yen(trial.price):'購買'}</button></div>`;
    pan.querySelector('.avbody').scrollTop=scroll;
  }
  /* 一項一列：名稱＋5 顆按鈕（兩端寫字、中間是點，點越大越接近兩端） */
  const row = ([k, nm, lo, hi]) => `<div class="avrow"><i>${nm}</i>${[-2, -1, 0, 1, 2].map(v => `<button class="avs ${av.wear.f[k] === v ? 'on' : ''}" type="button" data-av="f" data-k="${k}" data-v="${v}" aria-label="${nm} ${v}">${v === -2 ? lo : v === 2 ? hi : v === 0 ? '標準' : '•'}</button>`).join('')}</div>`;
  const rows = (grp, ks) => FD.filter(x => x[4] === grp && (!ks || ks.includes(x[0]))).map(row).join('');
  function ui() {
    if(store){rack(pan.querySelector('.avbody')?.scrollTop||0);return}
    const scroll = pan.querySelector(".avtabs")?.scrollLeft || 0;
    let b = '';
    if (tab === 'look') b = `<div class="avsec">選擇角色造型</div><div class="avopts">${looks.map(([id,label]) => {
      const on = av.look === id;
      return `<button type="button" data-av="look" data-v="${id}" class="avo ${on?'on':''}" aria-pressed="${on}">${label}</button>`;
    }).join('')}</div><div class="avsec">兩人都能自由搭配所有髮型和服裝。</div>`;
    else if (tab === 'hair') b = `<div class="avsec">髮型</div><div class="avopts">${part('hair')}</div><div class="avsec">髮色</div><div class="avopts">${colors('hair')}</div>`;
    else if (tab === 'face') b = `<div class="avsec">眼型</div><div class="avopts">${part('face')}</div><div class="avsec">眼睛顏色</div><div class="avopts">${colors('eye')}</div>`;
    else if (tab === 'fine') b = `<div class="avsec">眼睛</div>${rows('face', ['es', 'ed', 'eh', 'ea'])}<div class="avsec">眉毛</div>${rows('face', ['bs', 'bt', 'bh', 'ba'])}<div class="avsec">嘴巴</div>${rows('face', ['ms', 'mh'])}<div class="avsec">臉型</div>${rows('face', ['ch', 'fw'])}`;
    else if (tab === 'body') b = `<div class="avsec">身材（範圍有限制，大家都是 Q 版）</div>${rows('body')}`;
    else if (tab === 'skin') b = `<div class="avsec">膚色</div><div class="avopts">${colors('skin')}</div>`;
    else if (tab==='extras'||tab==='bag'){
      const labels=Object.keys(slots).filter(k=>(tab==='bag'?k==='bag':section(k)==='extras')&&owned.some(g=>g.slot===k));
      b=labels.map(k=>`<div class="avsec">${slots[k]}</div><div class="avopts">${part(k)}</div>`).join('')||'<div class="avsec">到服飾店挑選喜歡的款式，買過就會收進衣櫃。</div>';
    }
    else if (tab === 'shoe') b = `<div class="avopts">${part('shoe')}</div><div class="avsec">鞋子顏色</div><div class="avopts">${colors(tab)}</div>`;
    else b = `<div class="avsec">${SLOT_NAMES[tab]}樣式</div><div class="avopts">${part(tab)}</div><div class="avsec">${PAL_NAMES[tab]}</div><div class="avopts">${colors(tab)}</div>`;
    pan.innerHTML = `<div class="avh"><b>${closet?'我的衣櫃':o.first ? '捏一個自己的角色吧！' : '捏角色'}</b></div><div class="avtabs">${TABS.map(([k, n]) => `<button class="avtab ${tab === k ? 'on' : ''}" type="button" data-av="tab" data-k="${k}">${n}</button>`).join('')}</div><div class="avbody">${b}</div><div class="avft"><button class="avcancel" type="button" data-av="cancel">${o.first ? '先用這樣' : '取消'}</button><button class="avsave" ${pending ? 'disabled' : ''} type="button" data-av="save">✓ 儲存</button></div>`;
    pan.querySelector(".avtabs").scrollLeft = scroll;
  }
  pan.addEventListener('click', e => {
    const b = e.target.closest('[data-av]'); if (!b) return; const a = b.dataset.av;
    if(store && a==='try'){
      const next=stock(store.today()).find(g=>g.id===b.dataset.v);
      if(!next){notice='已換日，請重新選擇';trial=null;ui();return}
      trial=next;notice='';
      av.wear=JSON.parse(orig).wear;
      av.wear.p[trial.slot]=trial.id;
      delete av.wear.c[trial.slot];
      yaw=trial.id==='pack'?Math.PI:trial.slot==='bag'?-.56:.2;
      ui();rebuild();return;
    }
    if(store && a==='purchase'){
      if(dead||pending||!trial)return;
      av.owned=owned.map(g=>g.id);
      notice=checkout(trial.id,store.today(),av,store);
      if(notice){ui();return}
      close();o.onSave(av);return;
    }
    if (a === 'look') {
      if (!isLook(b.dataset.v)) return;
      for (const k in choices) if (av.wear.p[k] === av.look) av.wear.p[k] = b.dataset.v;
      av.look = b.dataset.v;
      ui(); rebuild(); return;
    }
    if (a === 'tab') { tab = b.dataset.k;
      if(store){trial=null;notice='';yaw=.35;av.wear=JSON.parse(orig).wear;pan.querySelector('.avbody').scrollTop=0;ui();rebuild();return}
      ui(); return; }
    if (a === 'c') { if (b.dataset.v) av.wear.c[b.dataset.k] = b.dataset.v; else delete av.wear.c[b.dataset.k]; ui(); rebuild(); return; }
    if (a === 'p') { if(b.dataset.v)av.wear.p[b.dataset.k] = b.dataset.v;else delete av.wear.p[b.dataset.k];
      yaw=b.dataset.v==='pack'?Math.PI:.35;
      const st=pan.querySelector('.avbody').scrollTop;ui();pan.querySelector('.avbody').scrollTop=st;rebuild(); return; }
    if (a === 'f') { av.wear.f[b.dataset.k] = +b.dataset.v; const st = pan.querySelector('.avbody').scrollTop; ui(); pan.querySelector('.avbody').scrollTop = st; rebuild(); return; }
    if (a === 'save') { close(); o.onSave && o.onSave(av); return; }
    if (a === 'cancel') { close(); if (o.first) o.onSave && o.onSave(JSON.parse(orig)); else o.onClose && o.onClose(); }
  });
  let drag = null;
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y0: yaw }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; yaw = drag.y0 + (e.clientX - drag.x) * .012; });
  cv.addEventListener('pointerup', () => { drag = null; }); cv.addEventListener('pointercancel', () => { drag = null; });
  function size() { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const fit = Math.max(1, 1.05 / cam.aspect), zf = tab === 'fine' || tab === 'face'; zoom += ((zf ? 1 : 0) - zoom) * .2;   /* 調五官、臉時鏡頭拉近到臉 */
    cam.position.set(0, 1.0 + .36 * zoom, (3.9 - 2.15 * zoom) * fit); cam.lookAt(0, .86 + .4 * zoom, 0); }
  const t0 = performance.now(); let last = t0;
  function frame(now) { if (dead) return; requestAnimationFrame(frame); if (!document.contains(cv)) { close(); return; } size(); const t = (now - t0) / 1000; last = now; if (cur) { cur.root.rotation.y += (yaw - cur.root.rotation.y) * .25; cur.update(false, 0, t, { joy: false }); } renderer.render(scene, cam); }
  function close() { if (dead) return; dead = true; if (cur) cur.dispose(); renderer.dispose(); wrap.remove(); }
  ui(); rebuild(); requestAnimationFrame(frame);
  return { close, get av() { return av; }, probe: () => ({ ok: !!(!pending && cur && cur.ok), tab, av: JSON.parse(JSON.stringify(av)) }) };
}