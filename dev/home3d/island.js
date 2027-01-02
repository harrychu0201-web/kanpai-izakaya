import { createFrameBudget } from './performance.js';
import {sceneryWalk} from './walkScenery.js';
import {stroll} from './stroll.js';
import { harbor } from './harbor.js';
import { villageHomes } from './villageHomes.js';
import { newTown } from './newtown.js';
import { villages, clearings } from './highlands.js';
import {ARM} from './qprops.js';
import {roaming,gradient,pace,coastRange} from './roam.js';
import {sailboat, wake} from './seaside.js';
import { townBoard } from './notices.js';
import { beach } from './beach.js';
/* 我的島（3D 開放地圖）— 像《朋友收集 夢想生活》／動森那樣的明亮小島小鎮。
   中央噴水池廣場、道路、一排排彩色小屋（自己的房子外觀可以設計）、店鋪造景、海邊沙灘碼頭。
   時間跟著現實走：白天、傍晚、夜晚（路燈和窗戶會亮）。
   操作：拖曳轉鏡頭（左右＋上下）、滾輪／兩指縮放；搖桿或 WASD 走路，推到底或按住 Shift 快走，右下「跳」或空白鍵跳；點一下不會自己走過去（室內是 src.js 的 start）。 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, AmbientLight, Group, Mesh,
  BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, ConeGeometry, CircleGeometry, IcosahedronGeometry, TorusGeometry, RingGeometry, ShapeGeometry, Shape,
  MeshBasicMaterial, MeshLambertMaterial, CanvasTexture, TextureLoader, SRGBColorSpace, Sprite, SpriteMaterial, BufferGeometry, Float32BufferAttribute,
  BackSide, DoubleSide, RepeatWrapping, AdditiveBlending, Vector3, Vector2, Raycaster, Plane, PCFShadowMap, ExtrudeGeometry,
  TubeGeometry, CatmullRomCurve3, InstancedMesh, Object3D, Matrix4, Points, PointsMaterial, Box3,
} from 'three';
import { makeLean, glowBatch } from './lean.js';
import { legMat, legLoad, legTick } from './legs.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NPCS, KIND } from '../town3d/npcs.js';
import { makeCrowd, shuffle, spreadNode } from './crowd.js';
import { ctex, rrect, GLOW, FONT } from './models.js';
import { makeChibi, specKey, CHIBI_ON } from './chibi.js';
import { enterRoom } from './interiors.js';
import { lifeUI, neighborState, FISH, POND as POND_FISH, SHELLS } from './life.js';
import { resident, styles, tall, TALL } from './residents.js';
import { guestStyle, lookOf, lookLoader, lookUrl, sitOn2D, sitTick } from './guests.js';
import { makeWalkers, sayBub } from './walkers.js';
import { makeGarden } from './garden.js';
import { fkeys } from './fkey.js';
import { camWalls } from './camwall.js';
import { makeHop, jump, jumpTick } from './hop.js';
import { makeTogether, TOGCSS } from './together.js';
import { campPlace, makeCamp } from './camp.js';
import { makeCampFun, FUNCSS } from './campfun.js';
import { lilies } from './lily.js';
import { makeFishing } from './fishing.js';
import { makeQuests, QCSS } from './quests.js';
import { AV_ON, makeAvatar, avatarEditor } from './avatar.js';

import { snowy } from './winter.js';
import { starTower, TOWER } from './startower.js';
import { makeEnv, H, WL, BOUNDS, PATHS, CABINS } from './env.js';
import { NATURE_URL, NATURE_SIZE } from './nature.js';
import { kit } from './kit.js';
import { cbox, lathe, latheL, pebble, hedge, tileG, dull, SOFTM } from './soft.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ───────── 房子外觀的選項（存在 data.ex） ───────── */
export const EXO = {
  wall: [['#e8553f', '番茄紅'], ['#f29a38', '橘子'], ['#f6cf4a', '檸檬黃'], ['#7cc06a', '草綠'], ['#6fd1c0', '薄荷'], ['#6fb6ea', '天空藍'], ['#4a72c8', '海藍'], ['#9a6ad6', '葡萄紫'], ['#f29ab8', '櫻花粉'], ['#f4efe2', '奶油白'], ['#8a6a4a', '原木']],
  roof: [['gable', '三角屋頂'], ['flat', '平頂'], ['round', '圓拱'], ['hip', '四角屋頂']],
  roofC: [['#d8452f', '紅'], ['#2f6bb8', '藍'], ['#3f8f4f', '綠'], ['#5a4a6a', '深紫'], ['#3a3a44', '黑瓦'], ['#f2b630', '黃'], ['#f4efe2', '白'], ['#8a5a34', '木']],
  door: [['round', '圓窗門'], ['grid', '格子門'], ['arch', '拱門']],
  doorC: [['#e8553f', '紅'], ['#f4efe2', '白'], ['#2f6bb8', '藍'], ['#3f8f4f', '綠'], ['#f2b630', '黃'], ['#6b3f1f', '木頭'], ['#5a4a6a', '紫']],
  win: [['square', '方窗'], ['round', '圓窗'], ['arch', '拱窗'], ['shoji', '和風格窗']],
  porch: [[1, '木平台'], [0, '不要']],
  fence: [['none', '不要'], ['white', '白籬笆'], ['hedge', '矮樹叢'], ['wood', '竹籬']],
  garden: [['flower', '花圃'], ['pots', '盆栽'], ['tree', '小樹'], ['none', '不要']],
};
/* 我的島風格標準（docs/ISLAND_STYLE.md）：玩家存檔裡的顏色代號不變，畫出來時換成同色相、柔一點的顏色 */
export const SOFT = { wall: { '#e8553f': '#dd9478', '#f29a38': '#edbb84', '#f6cf4a': '#f0d793', '#7cc06a': '#b8cc97', '#6fd1c0': '#a9d1c3', '#6fb6ea': '#aecfda', '#4a72c8': '#8fa8c0', '#9a6ad6': '#c2adcc', '#f29ab8': '#f0c3c0', '#f4efe2': '#f6eeda', '#8a6a4a': '#c39f76' },
  roofC: { '#d8452f': '#c4694c', '#2f6bb8': '#6b8fa3', '#3f8f4f': '#7d9a6c', '#5a4a6a': '#8d7684', '#3a3a44': '#77706c', '#f2b630': '#d9a85a', '#f4efe2': '#dccba8', '#8a5a34': '#a8794f' },
  doorC: { '#f4efe2': '#f3e8d2', '#e8553f': '#c9694f', '#2f6bb8': '#6b8fa3', '#3f8f4f': '#7d9a6c' } };
const softC = (k, v) => { const c = (SOFT[k] && SOFT[k][v]) || v; return dull(c, ...(k === 'roofC' ? [1.24, 0] : k === 'wall' ? [1.035, 0.015] : [1.075, 0])); };
export const EXO_NAMES = { wall: '牆壁', roof: '屋頂', roofC: '屋頂顏色', door: '門', doorC: '門的顏色', win: '窗戶', porch: '門前平台', fence: '圍籬', garden: '庭院' };
export const defaultEx = () => ({ wall: '#f29ab8', roof: 'gable', roofC: '#d8452f', door: 'round', doorC: '#f4efe2', win: 'square', porch: 1, fence: 'white', garden: 'flower' });

/* ───────── 島的配置 ───────── */
const IX = 46, IZ = 34;                 // 草地半寬、半深
const SAND = 7;                         // 草地外面的沙灘寬
const IXE = 70;                         // 東邊草地的邊界（2026/11/29 往東擴建；以後有新東西繼續加大這個值）
const CX = (IXE - IX) / 2, HX = (IX + IXE) / 2;   // 擴建後整座島的中心 x、半寬
const FASHION = { x: 48, z: -24 };
const STALL = { x: 15, z: -7.6 };        // 小賣部（鎮中心）
const ROADS = [                         // [x1,z1,x2,z2]，寬 4
  [-74,0,-36,0],[-74,-18,-36,-18],[-74,16,-36,16],[-74,-35,-74,16],
  [-74,-35,84,-35],[-36,-35,-36,-18],[0,-35,0,-28],[36,-35,36,-18],[60,-35,60,-18],
  [60,-18,84,-18],[60,0,84,0],[60,16,84,16],[84,-35,84,16],
  [-36, 0, 36, 0], [0, -28, 0, 16], [-36, -18, 36, -18], [-36, 16, 36, 16], [-36, -18, -36, 16], [36, -18, 36, 16],
  [36, 0, 60, 0], [36, -18, 60, -18], [36, 16, 60, 16], [60, -18, 60, 16],
];
const RW2 = 2;                          // 路半寬
const PLAZA_R = 11;
const HOUSES = [                        // 住家：x, z, 朝向（0 朝 +z、2 朝 -z）, 誰
  { x: -15, z: -7.6, f: 0, own: 1 }, { x: -63, z: -7.6, f: 0, npc: 'chiyo' }, { x: 74, z: -7.6, f: 0, npc: 'hinata' }, { x: -65, z: -42.6, f: 0, npc: 'taizo' },
  { x: -24, z: -42.6, f: 0, npc: 'misaki' }, { x: -48, z: 7.6, f: 2, npc: 'kazuo' }, { x: 23, z: 7.6, f: 2, npc: 'riko' }, { x: 48, z: -42.6, f: 0, npc: 'ren' },
  // 一般住戶沿用島上的路人，門牌和庭院固定。
  { x: -26, z: -7.6, f: 0, npc: 'mob0', label: '結衣的家', yard: ['#f29ab8','white','flower'] },
  { x: 26, z: -7.6, f: 0, npc: 'mob2', label: '木村小姐的家', yard: ['#f4efe2','hedge','pots'] },
  { x: 47, z: -7.6, f: 0, npc: 'mob3', label: '松本師傅的家', yard: ['#8a6a4a','wood','flower'] },
  { x: -15, z: 7.6, f: 2, npc: 'mob5', label: '阿勇的家', yard: ['#6fd1c0','white','pots'] },
  { x: -26, z: 7.6, f: 2, npc: 'mob7', label: '佐佐木爺爺的家', yard: ['#6fb6ea','hedge','flower'] },
];
const SHOPS = [{ x: -22, z: -24, k: 'izakaya', n: '居酒屋' }, { x: -8, z: -24, k: 'ramen', n: '拉麵屋台' }, { x: 10, z: -24, k: 'sushi', n: '海風壽司' }, { x: 24, z: -24, k: 'bar', n: '月影酒吧' }];

const CSS = FUNCSS + `
.i3hud{position:absolute;right:max(14px,var(--sa-right,env(safe-area-inset-right,0px)));top:96px;display:flex;flex-direction:column;gap:12px;z-index:3}
.townBook:not([hidden]){display:grid;place-items:center;position:absolute;inset:0;background:#4a403466;z-index:25;pointer-events:auto;color:#4a4034}
.townBook section{display:grid;grid-template-columns:43% 57%;width:min(730px,96%,186vh);height:min(444px,94%);overflow:hidden;background:#fbf4e4;border:2px solid #e4d5b6;box-shadow:0 8px 28px #4a403455;border-radius:19px;text-align:left}
.townBook .chart{width:100%;height:100%;min-height:0;background:#8cc6c0}
.townBook .guide{padding:clamp(6px,2vh,16px);display:flex;flex-direction:column;gap:1vh;overflow:auto}
.townBook header{display:flex;align-items:center;gap:10px;font-size:clamp(18px,5vh,26px);font-weight:900}
.townBook small{color:#a8573c;font-size:14px}
.townBook button{font:inherit;font-weight:bold;cursor:pointer;background:#fffaf0;color:#4a4034;border:1px solid #e0cfab;border-radius:11px;min-height:34px}
.townBook header button{margin-left:auto;width:36px;line-height:1}
.townBook header [data-stroll]{width:auto;font-size:14px;white-space:nowrap;padding:4px 9px;color:white;background:#366758}
.townBook header{flex-wrap:wrap;gap:5px}
.townBook .destinations{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1}
.townBook .destinations button{text-align:left;display:flex;align-items:center;gap:6px;font-size:clamp(12px,2vw,17px)}
.townBook .destinations .chosen{background:#efc981;border-color:#d9ad5c}.townBook .route>button:last-child{background:#5a754b;border-color:#4d6640;color:#fffaf0}
.townBook .destinations b{font-size:13px;border:1px solid #c4694c;background:#fff3dc;color:#a8573c;padding:3px;border-radius:50%;width:24px;text-align:center}
.townBook .route{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:14px}.townBook .route div{grid-column:span 2}
.townBook .nbTrip{font-size:12px;min-height:36px;padding:1px 5px;color:#6b5338;background:#fbf0d8}
.townBook[hidden]{display:none}.townBook button{min-height:44px}.townBook .guide{min-height:0}.townBook section{grid-template-rows:minmax(0,1fr)}
.home3 .twtop{background:none}
.i3tb{flex:none;min-width:44px;min-height:44px;border:0;background:transparent;color:#fff3d6;font-size:28px;line-height:1;padding:0 4px;border-radius:50%;text-shadow:0 2px 4px #000a;cursor:pointer}
.i3tb.on{background:#fff3d633}
/* 右側按鈕：和頂部 🕐👁 一樣無外框無底色，圖示＋文字（「完成」維持原本樣式） */
.home3 .i3hud .h3b:not([data-i3=done]){min-width:56px;min-height:56px;border:0;border-radius:14px;background:transparent;box-shadow:none;padding:0;color:#fff;font-size:14px;text-shadow:0 1px 3px #000,0 0 6px #000c}
.home3 .i3hud .h3b:not([data-i3=done]) i{font-size:32px}
.i3info{position:absolute;left:max(12px,var(--sa-left,env(safe-area-inset-left,0px)));top:92px;background:#ffffffe6;color:#3a2a1a;border:3px solid #3a2a1a;border-radius:16px;padding:6px 14px;font-size:15px;line-height:1.35;z-index:3;pointer-events:none;box-shadow:0 4px 0 #0003}
.i3info b{font-size:19px;display:block}
.i3pan{position:absolute;left:0;right:0;bottom:0;background:#fff8eaf2;border-top:4px solid #3a2a1a;z-index:5;padding:6px max(10px,var(--sa-right,env(safe-area-inset-right,0px))) 10px max(10px,var(--sa-left,env(safe-area-inset-left,0px)));display:none;color:#3a2a1a}
.i3pan.on{display:block}
.i3row{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 2px;scrollbar-width:thin}
.i3opt{flex:none;min-width:76px;min-height:64px;border:3px solid #3a2a1a;border-radius:14px;background:#fff;color:#3a2a1a;font-weight:800;font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px 8px}
.i3opt i{display:block;width:30px;height:22px;border-radius:7px;border:2px solid #0003}
.i3opt.on{background:#ffd27a;outline:3px solid #ff9a2a}
.i3joy{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:#ffffff26;border:3px solid #ffffffaa;pointer-events:none;z-index:2;display:none}
.i3joy i{position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;background:#ffffffe0;box-shadow:0 2px 6px #0004}
.i3joy.rest{display:block;opacity:.55}.i3joy.on{display:block;opacity:1}
.home3 .i3joy.fast{border-color:#efc981;box-shadow:0 0 0 5px #efc98155}.i3joy.fast i{background:#efc981}
/* 右手拇指區（2026/12/25）：聊聊、釣魚、任務、營火、起來都疊在「跳」上面，不要再各自用 absolute 放到底下中間 */
.i3dock{position:absolute;right:max(20px,var(--sa-right,env(safe-area-inset-right,0px)));bottom:max(18px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));display:flex;flex-direction:column;align-items:flex-end;gap:12px;z-index:4;max-width:min(400px,48%);pointer-events:none}
.i3dock>*{pointer-events:auto}.i3dock .fkrow{pointer-events:none}
.i3jump{width:84px;height:84px;border:0;border-radius:50%;background:#fbf4e4f0;color:#4a4034;box-shadow:0 2px 10px #5a402040;font:inherit;font-size:22px;font-weight:700;display:none;place-items:center;padding:0;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}
.i3jump.on{display:grid}.i3jump:active,.i3jump.hit{transform:scale(.92);background:#f3dcae}
.lf-fishing .i3dock,.i3shot .i3dock{display:none}
@keyframes i3bob{0%,100%{margin-top:0}50%{margin-top:-6px}}
@media (max-height:520px){.i3dock{gap:9px}.i3jump{width:74px;height:74px;font-size:20px}.i3hud{top:64px;gap:8px}.i3info{top:64px;font-size:12px;padding:4px 10px}.i3info b{font-size:15px}.i3opt{min-width:64px;min-height:50px;font-size:11.5px;border-width:2px}.i3opt i{width:24px;height:16px}}
`;

/* 我的島介面（2026/12/23，風格標準見 docs/ISLAND_STYLE.md）：米色小圓鈕＋選單，不用粗黑框；
   2026/12/26：常用的直接放畫面上（右上一排、左邊中間時間和布置），選單只留偶爾用的；.cz 也套到屋裡的卡片，.czi 只在島上 */
const ICO = { walkbook:'<path d="M3 4h7l2 2 2-2h7v16h-7l-2 1-2-1H3Z M12 6v15"/>', invite: '<circle cx="9" cy="8" r="3.300"/><path d="M3 19.500c.4-3.600 2.800-5.500 6-5.500s5.600 1.900 6 5.500M18.500 7.500v6M15.500 10.500h6"/>',
  diary: '<path d="M12 6.500C10 5 7 4.500 4 4.800v13.400c3-.3 6 .2 8 1.700 2-1.500 5-2 8-1.700V4.800c-3-.3-6 .2-8 1.700zM12 6.500v13.400"/>', down: '<path d="M6 9l6 6 6-6"/>',
  atlas:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>', bag: '<path d="M9 5.500V4.200A1.700 1.700 0 0 1 10.700 2.500h2.600A1.700 1.700 0 0 1 15 4.200v1.300" /><path d="M5.500 11.500A6 6 0 0 1 11.500 5.500h1a6 6 0 0 1 6 6V19a2.500 2.500 0 0 1-2.500 2.500H8A2.500 2.500 0 0 1 5.500 19z" fill="#d98a5c"/><path d="M5.500 13H4.300A1.300 1.300 0 0 0 3 14.300v3.400A1.300 1.300 0 0 0 4.300 19h1.200M18.500 13h1.200a1.300 1.300 0 0 1 1.300 1.300v3.400a1.300 1.300 0 0 1-1.300 1.300h-1.200" fill="#c47d5a"/><path d="M8.500 14.500h7V21.500h-7z" fill="#f0cf93"/><path d="M8.500 10.500h7"/>', menu: '<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>', edit: '<rect x="4" y="3.500" width="13" height="5.500" rx="1.500"/><path d="M17 6.200h3v5.300h-8.500V14.500"/><path d="M10 14.500h3v6h-3z"/>', avatar: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-4 3.6-6 7.5-6s6.900 2 7.500 6"/>', home: '<path d="M4 11.500 12 4.500l8 7M6 10v10h12V10M10 20v-5.500h4V20"/>', shopin: '<path d="M4 9.500 5.500 4h13L20 9.500M4 9.500c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M5.500 12v8h13v-8"/>', stats: '<path d="M5 20V11M12 20V5M19 20v-6"/>', time: '<circle cx="12" cy="12" r="8.200"/><path d="M12 7.500V12l3 2"/>', fp: '<path d="M2.500 12S6 5.800 12 5.800 21.500 12 21.500 12 18 18.200 12 18.200 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', qual: '<rect x="3.500" y="5" width="17" height="11.500" rx="2"/><path d="M9 20h6M12 16.500V20"/>', exit: '<path d="M13.500 4H5.500v16h8M10 12h10.500M17 8.500l3.500 3.500-3.500 3.500"/>', done: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' };
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const CZCSS = `
.home3.czi .twtop{display:none}
.home3.czi .i3info{left:max(16px,var(--sa-left,env(safe-area-inset-left,0px)));top:14px;display:flex;align-items:center;gap:10px;background:#fbf4e4f0;color:#4a4034;border:0;border-radius:999px;padding:0 20px 0 16px;height:52px;box-shadow:0 2px 10px #5a402030;font-size:17px;line-height:1}
.home3.czi .i3info i{width:11px;height:11px;border-radius:50%;background:#e3a94f}.home3.czi .i3info i.n{background:#7d8cb0}
.home3.czi .i3info b{font-size:19px;font-weight:700;display:inline}.home3.czi .i3info span{color:#85765f}
.home3.czi .i3hud{right:max(16px,var(--sa-right,env(safe-area-inset-right,0px)));top:12px;flex-direction:row;gap:14px;z-index:7}
.home3.czi .i3hud .czb{min-width:0;width:66px;height:66px;border:0;border-radius:50%;background:#fbf4e4f0;color:#4a4034;box-shadow:0 2px 10px #5a402030;display:grid;place-items:center;padding:0;cursor:pointer;transition:transform .12s}
.home3.czi .i3hud .czb:active{transform:scale(.93)}.home3.czi .i3hud .czb.on{background:#f3dcae}
.home3.czi .i3hud .czb svg{width:32px;height:32px}
.home3.czi .i3hud{align-items:flex-start}
.home3.czi .i3side{position:absolute;left:max(16px,var(--sa-left,env(safe-area-inset-left,0px)));top:84px;display:flex;flex-direction:column;gap:12px;z-index:3}
.home3.czi .h3card.on~.i3side,.home3.lf-fishing .i3side,.home3.i3shot .i3side{display:none!important}
.home3.czi .czk{border:0;background:none;padding:0;margin:0;font:inherit;width:66px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fffaf0;font-size:15px;font-weight:700;line-height:1.15;white-space:nowrap;text-shadow:0 1px 2px #3a2818,0 0 4px #3a2818,0 0 7px #3a281899}
.home3.czi .czk i{width:66px;height:66px;border-radius:50%;background:#fbf4e4f0;color:#4a4034;box-shadow:0 2px 10px #5a402030;display:grid;place-items:center;transition:transform .12s}
.home3.czi .czk svg{width:32px;height:32px}.home3.czi .czk:active i{transform:scale(.93)}.home3.czi .czk.on i,.home3.czi .czk[aria-pressed=true] i{background:#f3dcae}
.home3.czi .i3info b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.home3.czi .i3info span{flex:none}.home3.czi .i3info i{flex:none}.home3.czi .i3info{box-sizing:border-box;max-width:calc(100% - 590px)}
.home3.czi .i3hud .czb.done{width:auto;border-radius:999px;display:flex;align-items:center;gap:8px;padding:0 26px 0 20px;font-size:21px;font-weight:700;background:#7d9a6c;color:#fffaf0}
.czm{position:absolute;right:max(16px,var(--sa-right,env(safe-area-inset-right,0px)));top:112px;z-index:7;display:none;width:min(480px,72%);background:#fbf4e4f7;color:#4a4034;border-radius:26px;box-shadow:0 8px 28px #5a402040;padding:16px}
.czm.on{max-height:calc(100% - 96px);box-sizing:border-box;overflow:auto;display:block;animation:czin .16s ease-out}@keyframes czin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.czm .g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.czm button{border:0;background:transparent;color:inherit;border-radius:18px;min-height:88px;font-size:18px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:6px 2px;cursor:pointer;white-space:nowrap}
.czm button:active,.czm button.on{background:#f3e2bd}.czm button svg{width:34px;height:34px;color:#7a6248}
.czm small{font-size:15px;font-weight:500;color:#7d6747;line-height:1;margin-top:-3px}
.home3.cz .h3door{border:0;background:#fbf4e4;color:#4a4034;font-weight:700;box-shadow:0 3px 12px #5a402040}
.home3.cz .h3door:after{border-top-color:#fbf4e4;bottom:-14px}
.home3.cz .h3card{border:0;background:#fbf4e4;color:#4a4034;border-radius:24px;box-shadow:0 6px 24px #5a402040;padding:14px 16px}
.home3.cz .h3av{border:0;background-color:#efdfbd}.home3.cz .h3k{border:0;color:#fffaf0;font-weight:600}
.home3.cz .h3x{border:0;background:#f0e2c4;color:#7a6248;font-weight:400}
.home3.cz .h3n{border:0;background:#efc981;color:#4a3a22;font-weight:700;box-shadow:none}.home3.cz .h3n.alt{background:#f0e4ca}
.home3.cz .h3toast{border:0;background:#fbf4e4;color:#4a4034;border-radius:999px;font-weight:600;box-shadow:0 3px 14px #5a402040;padding:10px 24px}
.home3.cz .i3pan{background:#fbf4e4f5;border-top:0;border-radius:24px 24px 0 0;box-shadow:0 -4px 20px #5a402030;color:#4a4034}
.home3.cz .i3pan .h3tab{border:0;background:#f0e2c4;color:#6a5640;font-weight:600}.home3.cz .i3pan .h3tab.on{background:#efc981;color:#4a3a22}
.home3.cz .i3opt{border:2px solid transparent;background:#fffaf0;color:#5a4a36;font-weight:600}.home3.cz .i3opt i{border:0;border-radius:9px}.home3.cz .i3opt.on{background:#fff3d8;outline:0;border-color:#dfae5c}
.home3.cz .lf{background:#4a382455}.home3.cz .lfc{border:0;background:#fbf4e4;color:#4a4034;box-shadow:0 10px 36px #3a281860;border-radius:26px}
.home3.cz .lfh{border-bottom:1px solid #e4d5b6;padding:10px 16px}.home3.cz .lf button{border:0;background:#f0e2c4;color:#5a4a36;font-weight:700}.home3.cz .lf button.on{background:#efc981}
.home3.cz .lfr{border-bottom:1px solid #eadcc0}.home3.cz .lfdex span{border:0;background:#fffaf0}
/* 日記拉板（2026/12/26 Harry 看示意圖同意）：平常一小顆，點一下或往下拉打開，只列正在進行的小故事 */
.home3.czi .i3dia{position:absolute;top:14px;z-index:5;width:136px;background:#fbf4e4f0;color:#4a4034;border-radius:26px;box-shadow:0 2px 10px #5a402030;overflow:hidden;display:none;transition:width .18s}
.home3.czi .i3dia.has{display:block}.home3.czi .i3dia.on{width:270px}
.home3.czi .i3dia .hd{width:100%;height:52px;border:0;background:none;color:inherit;font:inherit;font-size:17px;font-weight:700;display:flex;align-items:center;gap:8px;padding:0 16px;cursor:pointer;touch-action:none;white-space:nowrap}
.home3.czi .i3dia .hd svg{width:24px;height:24px;flex:none}.home3.czi .i3dia .hd svg:last-child{width:18px;height:18px;margin-left:auto;transition:transform .18s}.home3.czi .i3dia.on .hd svg:last-child{transform:rotate(180deg)}
.home3.czi .i3dia .bd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .18s}.home3.czi .i3dia.on .bd{grid-template-rows:1fr}
.home3.czi .i3dia .in{overflow:hidden;min-height:0}.home3.czi .i3dia .ls{max-height:min(46vh,330px);overflow-y:auto;padding:4px 18px 0;border-top:1px solid #e4d5b6;touch-action:pan-y}
.home3.czi .i3dia .ls b{display:block;font-size:18px;margin-top:8px;line-height:1.3}.home3.czi .i3dia .ls p{margin:3px 0 0;font-size:16px;line-height:1.45;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.home3.czi .i3dia .all{width:100%;min-height:48px;border:0;background:none;color:#7a6248;font:inherit;font-size:16px;font-weight:700;cursor:pointer}
.home3 .h3card.on~.i3dia,.home3.lf-fishing .i3dia,.home3.i3shot .i3dia,.home3 .i3dia.ed{display:none!important}
.home3.cz .i3joy{border:2px solid #fffaf0aa}
@media (max-height:520px){.home3.cz .h3card{padding:10px 14px}.home3.czi .i3hud{gap:10px;top:10px}.home3.czi .czk,.home3.czi .czk i{width:50px}.home3.czi .czk{font-size:12.5px;gap:2px}.home3.czi .czk i{height:50px}.home3.czi .czk svg{width:26px;height:26px}.home3.czi .i3side{top:66px;gap:7px 10px;display:grid;grid-template-rows:auto auto;grid-auto-flow:column}.home3.czi .i3hud .czb.done{height:52px;font-size:17px;padding:0 20px 0 14px}.home3.czi .i3hud .czb.done svg{width:26px;height:26px}
.home3.czi .i3info{height:40px;top:12px;font-size:14px;padding:0 16px 0 13px;gap:8px}.home3.czi .i3info b{font-size:15.500px}.czm{top:86px;width:min(400px,60%);padding:10px 12px;border-radius:22px}.czm button{min-height:70px;font-size:15px;gap:4px}.czm button svg{width:27px;height:27px}.czm small{font-size:12.500px}}
@media (max-height:520px){.home3.czi .i3dia{top:12px;width:100px;border-radius:20px}.home3.czi .i3dia.on{width:178px}.home3.czi .i3dia .hd{height:40px;font-size:14px;gap:6px;padding:0 12px}.home3.czi .i3dia .hd svg{width:20px;height:20px}.home3.czi .i3dia .hd svg:last-child{width:15px;height:15px}
.home3.czi .i3dia .ls{padding:2px 12px 0;max-height:min(38vh,150px)}.home3.czi .i3dia .ls b{font-size:15px;margin-top:6px}.home3.czi .i3dia .ls p{font-size:13.500px}.home3.czi .i3dia .all{min-height:44px;font-size:14px}.home3.czi .i3info{max-width:calc(100% - 450px)}}
@media (max-height:520px) and (max-width:720px){.home3.czi .i3dia.on{width:160px}}
/* 很窄的螢幕：島名後面的時間先不顯示，讓位給日記 */
@media (max-width:640px){.home3.czi .i3info span{display:none}.home3.czi .i3info{max-width:calc(100% - 430px)}}
/* 很矮的螢幕：左邊兩顆改橫排，不要疊到走路搖桿 */
@media (max-height:376px){.home3.czi .i3side{grid-template-rows:auto;gap:10px}}
`;
/* 第一人稱偏好：在島上、屋內之間切換場景時保留（同一次開遊戲內有效） */
export const FPPREF = { v: false };
let NATURE = null;
function natureGlb(onP) {
  if (NATURE) return NATURE;
  /* 2026/12/10 修：線上 GitHub Pages 用 gzip 傳，content-length 只有壓縮後 2MB，舊寫法讀到超過就停、後半截丟掉 → 模型壞掉。
     改成每塊都收、最後拼起來；進度用檔案實際大小算 */
  return NATURE = fetch(NATURE_URL).then(async r => { if (!r.ok) throw new Error('HTTP ' + r.status); if (!r.body) return r.arrayBuffer();
    const rd = r.body.getReader(), parts = []; let k = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); k += value.length; onP(Math.min(k / NATURE_SIZE, 1)); }
    const out = new Uint8Array(k); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer; })
    .catch(e => { NATURE = null; throw e; });
}
export function island(o) {
  const cv = o.cv, root = o.root, cb = o.cb || {}, own = !!o.own;
  const D = o.data || {}; D.ex = Object.assign(defaultEx(), D.ex || {});
  if (!document.getElementById('i3css')) { const s = document.createElement('style'); s.id = 'i3css'; s.textContent = CSS + QCSS; document.head.appendChild(s); }
  if (!document.getElementById('togcss')) { const s = document.createElement('style'); s.id = 'togcss'; s.textContent = TOGCSS; document.head.appendChild(s); }
  if (!document.getElementById('czcss')) { const s = document.createElement('style'); s.id = 'czcss'; s.textContent = CZCSS; document.head.appendChild(s); }
  o.root.classList.add('cz', 'czi');
  if (!document.getElementById('h3css') && o.css) { const s = document.createElement('style'); s.id = 'h3css'; s.textContent = o.css; document.head.appendChild(s); }
  const mobile = Math.min(screen.width, screen.height) < 600;
  /* 建立 WebGL：有些電腦/瀏覽器對 high-performance 或抗鋸齒設定會拒絕，逐一降級再試，全失敗才丟出最後一個錯 */
  let renderer = null, glErr = null;
  for (const pp of ['high-performance', 'default', 'low-power']) {
    try { renderer = new WebGLRenderer({ canvas: cv, antialias: true, stencil: false, powerPreference: pp, preserveDrawingBuffer: !!o.test }); break; } catch (e) { glErr = e; }
  }
  if (!renderer) throw glErr || new Error('WebGL context');
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 2, .3, 2600);
  const TL = new TextureLoader(); const loadTex = (url, f) => TL.load(url, t => { t.colorSpace = SRGBColorSpace; f && f(t); });
  const woody = c => { const h = {}; new Color(c).getHSL(h, SRGBColorSpace); return h.h > .03 && h.h < .115 && h.s > .3 && h.l < .68 ? dull(c, 0.905, 0) : dull(c, 1.05, 0); };
  const MC = {}, MCF = {}; const lamF = c => MCF[c] || (MCF[c] = new MeshLambertMaterial({ color: c, flatShading: true })); const lam = (c, op) => { if (op) return new MeshLambertMaterial(Object.assign({ color: c }, op)); return MC[c] || (MC[c] = new MeshLambertMaterial({ color: typeof c === 'string' ? woody(c) : c })); };
  const bas = (c, op) => new MeshBasicMaterial(Object.assign({ color: c }, op || {}));
  const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
  const casters = [];
  function box(w, h, d, m, x, y, z, par, cast) { const b = new Mesh(cbox(w, h, d), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); (par || scene).add(b); if (cast !== false) { b.castShadow = true; } b.receiveShadow = true; return b; }
  function cyl(rt, rb, h, m, x, y, z, par, seg) { const b = new Mesh(new CylinderGeometry(rt, rb, h, seg || 14), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); (par || scene).add(b); b.castShadow = true; b.receiveShadow = true; return b; }
  function sph(r, m, x, y, z, par, sx, sy, sz, flat) { const b = new Mesh(flat ? pebble(Math.round(Math.abs(x * 7 + z * 13)), 1).clone().scale(r, r, r) : new SphereGeometry(r, r < .13 ? 6 : r < .34 ? 9 : 16, r < .13 ? 4 : r < .34 ? 6 : 12), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); if (sx) b.scale.set(sx, sy, sz); (par || scene).add(b); b.castShadow = true; return b; }

  /* 效能（2026/11/26 島上很卡）：島上原本有一千多個小零件，每個都要單獨畫一次（手機一幀畫一千多次就會卡）。
     不會動的零件依材質合併成一個網格：同一棟房子內合併；路燈、樹幹、長椅等依材質＋區塊（24 格）合併，畫面外的區塊照樣不畫。
     會動的（門、噴水池的水、船、雲、會搖的樹冠、草花）和頂點上色的不合併。 */
  const _m4 = new Matrix4(), _inv = new Matrix4();
  function collectStatic(obj, skip, out) { if (skip.has(obj)) return; if (obj.isMesh && obj.material !== SOFTM.leaf && !obj.isInstancedMesh && !Array.isArray(obj.material) && !obj.geometry.attributes.color && !obj.userData.keep) out.push(obj); for (const c of obj.children) collectStatic(c, skip, out); }
  function mergeStatic(root, meshes, keyFn) {
    root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert();
    const buckets = new Map();
    for (const m of meshes) { _m4.multiplyMatrices(_inv, m.matrixWorld); if (_m4.determinant() <= 0) continue; const k = keyFn(m); let b = buckets.get(k); if (!b) buckets.set(k, b = []); b.push(m); }
    for (const list of buckets.values()) {
      if (list.length < 2) continue;
      let n = 0; const gs = list.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); if (!g.attributes.normal) g.computeVertexNormals(); _m4.multiplyMatrices(_inv, m.matrixWorld); g.applyMatrix4(_m4); n += g.attributes.position.count; return g; });
      const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let o3 = 0, o2 = 0;
      for (const g of gs) { const c = g.attributes.position.count; P.set(g.attributes.position.array, o3); N.set(g.attributes.normal.array, o3); if (g.attributes.uv) U.set(g.attributes.uv.array, o2); o3 += c * 3; o2 += c * 2; g.dispose(); }
      const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new Float32BufferAttribute(U, 2));
      const f = list[0], mm = new Mesh(geo, f.material); mm.castShadow = f.castShadow; mm.receiveShadow = f.receiveShadow; mm.userData = f.userData; mm.renderOrder = f.renderOrder; root.add(mm);
      for (const m of list) m.parent.remove(m);
    }
  }
  const VCM = {}, isPlain = m => m.material.isMeshLambertMaterial && !m.material.map && !m.material.transparent && !m.material.vertexColors;
  function colorMerge(root, meshes, bucketFn, uni) {   /* uni：整座島的街景，會不會投影、是不是硬邊都併在一起，少畫好幾次 */
    root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert(); const buckets = new Map();
    for (const m of meshes) { _m4.multiplyMatrices(_inv, m.matrixWorld); if (_m4.determinant() <= 0) continue; const mt = m.material, k = (uni ? '' : (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '') + (mt.flatShading ? 'f' : '')) + mt.side + '@' + bucketFn(m); let b = buckets.get(k); if (!b) buckets.set(k, b = []); b.push(m); }
    for (const [k, list] of buckets) {
      let n = 0; const gs = list.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); if (!g.attributes.normal || uni && m.material.flatShading) g.computeVertexNormals(); _m4.multiplyMatrices(_inv, m.matrixWorld); g.applyMatrix4(_m4); n += g.attributes.position.count; return [g, m.material.color]; });
      const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let o3 = 0;
      for (const [g, c] of gs) { const cnt = g.attributes.position.count; P.set(g.attributes.position.array, o3); N.set(g.attributes.normal.array, o3); for (let i = 0; i < cnt; i++) { C[o3 + i * 3] = c.r; C[o3 + i * 3 + 1] = c.g; C[o3 + i * 3 + 2] = c.b; } o3 += cnt * 3; g.dispose(); }
      const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new Float32BufferAttribute(N, 3)); geo.setAttribute('color', new Float32BufferAttribute(C, 3));
      const f = list[0], fl = !uni && f.material.flatShading, mk = (fl ? 'f' : '') + f.material.side, mat = VCM[mk] || (VCM[mk] = snowy(new MeshLambertMaterial({ vertexColors: true, flatShading: fl, side: f.material.side }), 'roof'));
      const mm = new Mesh(geo, mat); mm.castShadow = uni || f.castShadow; mm.receiveShadow = uni || f.receiveShadow; root.add(mm);
      for (const m of list) m.parent.remove(m);
    }
  }
  const matKey = m => m.material.uuid + (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '');
  const lamps = [];   // 夜晚會亮的光暈
  function glowS(x, y, z, s, par, col) { const sp = new Sprite(new SpriteMaterial({ map: GLOW, blending: AdditiveBlending, transparent: true, depthWrite: false, depthTest: true, opacity: 0 })); sp.userData.glow = 1; sp.frustumCulled = false; sp.renderOrder = 3; if (col) sp.material.color.set(col); sp.scale.set(s, s, 1); sp.position.set(x, y, z); (par || scene).add(sp); lamps.push(sp); return sp; }
  const EMIS = [], LAMPSP = [], FBS = [], KEEP = [];   // 御覽版：夜晚發亮的燈、路燈位置、花壇、不長植物的地方
  const emis = c => { if (EMC[c]) return EMC[c]; const m = EMC[c] = new MeshBasicMaterial({ color: c }); m.userData.base = new Color(c); EMIS.push(m); return m; };
  const WMC = {}, EMC = {}; const nightMats = [];  // 夜晚變亮的窗戶材質（MeshBasic，白天顏色暗一點）
  function winMat(day, night) { const wk = day + '|' + (night || ''); if (WMC[wk]) return WMC[wk]; const m = WMC[wk] = new MeshBasicMaterial({ color: day }); m.userData.day = new Color(day); m.userData.night = new Color(night || '#ffd98a'); nightMats.push(m); return m; }

  /* （御覽版）天空、光、海、沙灘、草地改由 env.js 負責，等小鎮蓋好之後才建立 */
  let boatG = null;
  /* 路 */
  /* 路：暖色石板（圓角石塊錯開排，像動森的石板路） */
  const roadT = ctex(256, 256, (x, w, h) => { x.fillStyle = '#c9b796'; x.fillRect(0, 0, w, h); const r = mulberry(8);
    for (let j = 0; j < 4; j++) for (let i = -1; i < 4; i++) { const v = (r() * 18 | 0) - 9, sx = i * 64 + (j % 2 ? 32 : 0) + 3, sy = j * 64 + 3; x.fillStyle = `rgb(${236 + v},${222 + v},${196 + v})`; rrect(x, sx, sy, 58, 58, 14); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)'; rrect(x, sx + 4, sy + 4, 50, 22, 10); x.fill(); x.fillStyle = 'rgba(120,90,50,.08)'; rrect(x, sx + 4, sy + 36, 50, 18, 8); x.fill(); } });
  const curbM = lam('#efe2c6');
  /* 廣場：彩色地磚、噴水池、花壇、長椅、布告欄 */
  const plazaT = ctex(512, 512, (x, w, h) => { x.fillStyle = '#e9b98a'; x.fillRect(0, 0, w, h); x.translate(256, 256); for (let r = 250; r > 40; r -= 26) { x.strokeStyle = r % 52 ? '#f4d2a6' : '#d99a6a'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); } for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.strokeStyle = '#f7e2c0'; x.lineWidth = 4; x.beginPath(); x.moveTo(50, 0); x.lineTo(250, 0); x.stroke(); } });
  { const r = mulberry(5), cols = ['#e6cfa6', '#dcc194', '#eed9b4', '#d2b586'];
    const cob = (x, cx, cy, w, h, rot, q) => { const c = q() , L = 69 + q() * 8, hu = 33 + q() * 8; x.save(); x.translate(cx, cy); x.rotate(rot); const path = k => { x.beginPath(); const n = 10; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, sx = Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), .55), sy = Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), .55), jt = 1 + Math.sin(i % n * 2.4 + c * 9) * .015; x[i ? 'lineTo' : 'moveTo'](sx * w / 2 * k * jt, sy * h / 2 * k * jt); } x.closePath(); }; x.lineJoin = 'round';
      x.fillStyle = `hsl(${hu - 4},24%,63%)`; x.translate(0, 3); path(1); x.fill(); x.translate(0, -3); x.fillStyle = `hsl(${hu},42%,${L}%)`; path(.97); x.fill(); x.fillStyle = `hsla(${hu + 6},40%,88%,.3)`; x.translate(-w * .05, -h * .08); path(.68); x.fill(); x.restore(); };
    /* 整齊石板（2026/12/23 作者要整齊的）：一排四塊、上下排錯開半塊，路口另外鋪一塊方的，兩條路不會疊在一起；兩側是一顆顆排好的路緣石 */
    const PW = 3.5, TL4 = 3.5, q0 = mulberry(23), rows = 6;
    const slab = (x, X, Y, w, h, q) => { const L = 69 + q() * 8, hu = 32 + q() * 7, g = 6; x.fillStyle = `hsl(${hu - 4},24%,63%)`; rrect(x, X + g, Y + g + 4, w - g * 2, h - g * 2, 28); x.fill(); x.fillStyle = `hsl(${hu},42%,${L}%)`; rrect(x, X + g, Y + g - 2, w - g * 2, h - g * 2, 28); x.fill(); x.fillStyle = `hsla(${hu + 5},40%,88%,.3)`; rrect(x, X + g + 8, Y + g + 5, w - g * 2 - 20, h - g * 2 - 22, 20); x.fill(); };
    const paveT = ctex(1024, 1024, (x, w, h) => { x.fillStyle = '#b39c74'; x.fillRect(0, 0, w, h); const rh = h / rows, sw = w / 4; for (let j = 0; j < rows; j++) for (let i = j % 2 ? -1 : 0; i < 4; i++) { let a = i * sw + (j % 2 ? sw / 2 : 0), b = a + sw; a = Math.max(0, a); b = Math.min(w, b); slab(x, a, j * rh, b - a, rh, q0); } });
    const crossT = ctex(1024, 1024, (x, w, h) => { x.fillStyle = '#b39c74'; x.fillRect(0, 0, w, h); const n = 5, c = w / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) slab(x, i * c, j * c, c, c, q0); });
    const curbT = ctex(512, 128, (x, w, h) => { x.fillStyle = '#a89069'; x.fillRect(0, 0, w, h); const n = 4, c = w / n; for (let i = 0; i < n; i++) { x.fillStyle = `hsl(${32 + q0() * 6},30%,${70 + q0() * 7}%)`; rrect(x, i * c + 4, 6, c - 8, h - 12, 22); x.fill(); } });
    const RM = {}, roadM = map => RM[map.uuid] || (map.wrapS = map.wrapT = RepeatWrapping, map.anisotropy = 8, RM[map.uuid] = snowy(new MeshLambertMaterial({ map }), 'road')), uvK = (g, ku, kv) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * ku, u.getY(i) * kv); return g; };
    const flat = (w, l, map, kv, x, z, hor) => { const m = new Mesh(uvK(new PlaneGeometry(w, l), 1, kv), roadM(map)); m.rotation.set(-Math.PI / 2, 0, hor ? Math.PI / 2 : 0); m.position.set(x, .045, z); m.receiveShadow = true; scene.add(m); };
    const curb = (x, z, l, hor) => { const m = new Mesh(uvK(cbox(l, .11, .34, .05), Math.max(1, Math.round(l / 2.2)), 1), roadM(curbT)); m.position.set(x, .05, z); if (!hor) m.rotation.y = Math.PI / 2; m.receiveShadow = true; scene.add(m); };
    const CO = PW / 2 + .15, HR = ROADS.filter(r => r[1] === r[3]), VR = ROADS.filter(r => r[0] === r[2]);
    const NX = []; for (const h of HR) for (const v of VR) if (v[0] >= h[0] && v[0] <= h[2] && h[1] >= v[1] && h[1] <= v[3]) { const k = NX.find(n => n.x === v[0] && n.z === h[1]) || (NX.push({ x: v[0], z: h[1], d: [0, 0, 0, 0] }), NX[NX.length - 1]); if (h[2] > v[0]) k.d[0] = 1; if (h[0] < v[0]) k.d[1] = 1; if (v[3] > h[1]) k.d[2] = 1; if (v[1] < h[1]) k.d[3] = 1; }
    const run = (a, b, at, hor) => { const cuts = NX.filter(n => (hor ? n.z : n.x) === at).map(n => hor ? n.x : n.z).filter(c => c >= a && c <= b).sort((p, q) => p - q), pts = [...new Set([a, ...cuts, b])]; for (let i = 0; i < pts.length - 1; i++) { const gap = c => at === 0 && c === 0 ? PLAZA_R - .1 : cuts.includes(c) ? CO - .15 : 0, p = pts[i] + gap(pts[i]), q = pts[i + 1] - gap(pts[i + 1]), l = q - p; if (l < .5) continue; const m = (p + q) / 2; { const e0 = at === 0 && pts[i] === 0 ? .35 : 0, e1 = at === 0 && pts[i + 1] === 0 ? .35 : 0, L = l + e0 + e1, M = m + (e1 - e0) / 2; flat(PW, L, paveT, L / TL4, hor ? M : at, hor ? at : M, hor); } for (const sd of [-1, 1]) curb(hor ? m : at + sd * CO, hor ? at + sd * CO : m, l, hor); } };
    HR.forEach(r => run(r[0], r[2], r[1], true)); VR.forEach(r => run(r[1], r[3], r[0], false));
    for (const n of NX) { if (!n.x && !n.z) continue; flat(PW, PW, crossT, 1, n.x, n.z, false); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dz], k) => { if (!n.d[k]) curb(n.x + dx * CO, n.z + dz * CO, PW + .6, !!dz); }); }
    { const pt = ctex(2048, 2048, (x, w, h) => { const q = mulberry(61), k = w / 2 / (PLAZA_R + .2); x.clearRect(0, 0, w, h); for (let R = 4.02; R < PLAZA_R - .2; R += .64) { const n = Math.round(6.283 * R / .84); for (let i = 0; i < n; i++) { const a = (i + (Math.round(R / .64) % 2) * .5) / n * 6.283; cob(x, w / 2 + Math.cos(a) * R * k, h / 2 + Math.sin(a) * R * k, .77 * k, .57 * k, a + Math.PI / 2, q); } } }); pt.anisotropy = 8; pt.onUpdate = () => { pt.onUpdate = null; pt.image.width = pt.image.height = 1; };   
      const under = new Mesh(new CircleGeometry(PLAZA_R + .05, 48), snowy(new MeshLambertMaterial({ color: '#b8a27b', polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), 'road')); under.rotation.x = -Math.PI / 2; under.position.y = .05; under.receiveShadow = true; under.userData.keep = 1; scene.add(under);
      const m = new Mesh(new CircleGeometry(PLAZA_R + .2, 48), snowy(new MeshLambertMaterial({ map: pt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), 'road')); m.rotation.x = -Math.PI / 2; m.position.y = .06; m.receiveShadow = true; m.userData.keep = 1; m.renderOrder = -1; scene.add(m); 
      /* 廣場外圈：一顆顆圓角石，四個路口留開 */ { const n = 48, q = mulberry(9), cs = ['#cdbb97', '#c0ab86', '#d6c6a4']; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.2832, k = Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))); if (k * PLAZA_R < 2.25) continue; const s = box(6.2832 * (PLAZA_R + .12) / n - .05, .24, .42, cs[q() * 3 | 0], Math.cos(a) * (PLAZA_R + .12), .1, Math.sin(a) * (PLAZA_R + .12), null, false); s.rotation.y = -a + Math.PI / 2; } } } }
  const water = [];
  { const f = new Group(); scene.add(f);
    const st = lam('#dccba9'), add = (g, m, y) => { const q = new Mesh(g, m); q.position.y = y || 0; q.castShadow = q.receiveShadow = true; f.add(q); return q; };
    add(latheL([[3.62, 0], [3.66, .12], [3.52, .2], [3.46, .5], [3.5, .62], [3.05, .62], [3.0, .4]], 36), lam('#c0ab85', { side: DoubleSide }));
    { const q = mulberry(4), cs = ['#d6c5a3', '#c8b48e', '#ddcfb0'], n = 20; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = box(6.2832 * 3.3 / n - .04, .3, .62, cs[q() * 3 | 0], Math.cos(a) * 3.3, .72, Math.sin(a) * 3.3, f); b.geometry.dispose(); b.geometry = cbox(6.2832 * 3.3 / n - .04, .3, .62, .1); b.rotation.y = -a + Math.PI / 2; } }
    const wt = ctex(256, 256, (x, w, h) => { const gr = x.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, '#a8dfe0'); gr.addColorStop(.55, '#74c4c8'); gr.addColorStop(1, '#57aab4'); x.fillStyle = gr; x.fillRect(0, 0, w, h); const q = mulberry(6); x.lineCap = 'round'; for (let i = 0; i < 34; i++) { const R = 34 + q() * 86, a = q() * 6.283; x.strokeStyle = `rgba(255,255,255,${.22 + q() * .25})`; x.lineWidth = 2.5 + q() * 2; x.beginPath(); x.arc(128, 128, R, a, a + .25 + q() * .5); x.stroke(); } });
    const wm = new Mesh(new CircleGeometry(3.05, 36), new MeshLambertMaterial({ map: wt, emissive: '#8fb8b4', emissiveIntensity: .12 })); wm.rotation.x = -Math.PI / 2; wm.position.y = .66; f.add(wm); water.push(wm);
    add(lathe([[.78, .6], [.72, .78], [.46, 1.0], [.4, 1.45], [.5, 1.85], [.9, 1.98]], 18), st);
    add(lathe([[.3, 1.86], [1.0, 1.93], [1.42, 2.1], [1.5, 2.24], [1.42, 2.32], [1.28, 2.24], [.2, 2.12]], 28), st);
    add(lathe([[.36, 2.15], [.24, 2.4], [.24, 2.7], [.36, 2.98]], 14), st); add(lathe([[.1, 2.92], [.52, 2.98], [.76, 3.12], [.78, 3.22], [.68, 3.26], [.1, 3.14]], 22), st);
    const jetM = new MeshBasicMaterial({ color: '#d3ecf0', transparent: true, opacity: .5, depthWrite: false });
    const jet = new Mesh(new SphereGeometry(.17, 12, 10), jetM); jet.geometry.scale(1, 2.2, 1); jet.position.y = 3.55; f.add(jet); water.push(jet);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const arc = new Mesh(new TorusGeometry(.9, .05, 8, 14, Math.PI * .6), jetM); arc.position.set(Math.cos(a) * .9, 2.2, Math.sin(a) * .9); arc.rotation.set(0, -a, Math.PI * .2); f.add(arc); }
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; flowerBed(Math.cos(a) * 6.1, Math.sin(a) * 6.1, a); }
  }
  function flowerBed(x, z, a) { FBS.push([x, z, 1.1]); const g = new Group(); g.position.set(x, 0, z); g.rotation.y = -a; scene.add(g); const r = mulberry((x * 31 + z * 17 | 0) + 99); for (let i = 0; i < 12; i++) { const t = i / 12 * 6.283; const st = sph(.18 + r() * .11, ['#a8967a', '#978468', '#b8a88b'][i % 3], Math.cos(t) * .92, .1, Math.sin(t) * .66, g, 1.12, .84, 1, true); st.rotation.y = r() * 3; st.receiveShadow = true; } const soil = cyl(.88, .88, .16, '#8a6546', 0, .1, 0, g, 18); soil.scale.z = .7; const cs = ['#f6efe2', '#e8a0a0', '#f0cf7a', '#f6efe2', '#c9a6cf']; for (let i = 0; i < 6; i++) leafy((r() - .5) * 1.2, .26, (r() - .5) * .7, .2 + r() * .08, g); for (let i = 0; i < 11; i++) bloom((r() - .5) * 1.4, .46 + r() * .16, (r() - .5) * .8, cs[r() * 5 | 0], g, .2 + r() * .06); }
  function bloom(x, y, z, c, par, q = .15) { const g = new Group(); g.position.set(x, y, z); g.rotation.set((x * 13 % 1) * .5 - .1, x * 9, (z * 11 % 1) * .5); par.add(g); cyl(.018, .022, .34, '#6f9a4c', 0, -.17, 0, g, 5); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; const pt = sph(q * .5, c, Math.cos(a) * q * .55, 0, Math.sin(a) * q * .55, g, 1, .38, 1); pt.castShadow = false; } sph(q * .3, '#e9b84e', 0, .03, 0, g).castShadow = false; }
  function leafy(x, y, z, q, par) { q *= .85; sph(q, '#77a34a', x, y, z, par, 1, .74, 1); sph(q * .62, '#96bd5e', x + q * .3, y + q * .32, z + q * .2, par, 1, .8, 1); }
  function flowerBed0(x, z, a) { FBS.push([x, z, 1.1]); const g = new Group(); g.position.set(x, 0, z); g.rotation.y = -a; scene.add(g); box(1.6, .45, 1.0, '#c8704a', 0, .22, 0, g); box(1.45, .1, .85, '#5a3a24', 0, .45, 0, g, false); const cs = ['#ff5a7a', '#ffd34a', '#ffffff', '#a07af0', '#ff8a3a']; for (let i = 0; i < 8; i++) { sph(.13, cs[i % 5], -.55 + (i % 4) * .36, .62, -.2 + Math.floor(i / 4) * .4, g); sph(.1, '#8aa85e', -.55 + (i % 4) * .36, .52, -.2 + Math.floor(i / 4) * .4, g); } }

  /* ───────── 房子 ───────── */
  function houseTex(col) { return ctex(128, 128, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 16) { x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(0, j, w, 2); x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, j + 2, w, 2); } }); }
  function signTex(s) { return ctex(512, 128, (x, w, h) => { x.fillStyle = '#fff8ea'; x.strokeStyle = '#3a2a1a'; x.lineWidth = 10; rrect(x, 6, 6, w - 12, h - 12, 24); x.fill(); x.stroke(); x.fillStyle = '#3a2a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 64; x.font = `900 ${fs}px ${FONT}`; while (x.measureText(s).width > w - 60 && fs > 20) { fs -= 2; x.font = `900 ${fs}px ${FONT}`; } x.fillText(s, w / 2, h / 2 + 3); }); }
  /* 建一棟房子：原點在地塊中心，正面朝 +z。body 5.4 寬 × 4.2 深 × 3 高，門前平台 1.6 */
  const HW = 5.4, HD = 4.2, HH = 3;
  const tones = c => { const hsl = {}; new Color(c).getHSL(hsl); return [-.035, 0, .035, .06].map(d => '#' + new Color().setHSL(hsl.h, hsl.s, clamp(hsl.l + d, 0, 1)).getHexString()); };
  /* 斜屋頂瓦片：一排壓一排，加屋脊和兩側封簷板 */
  function tileGable(g, col, W, hw, rise, top, bz) { const tone = tones(col), r = mulberry(17), len = Math.hypot(hw, rise), rows = Math.round(len / .5), nx = Math.round(W / .62), wd = W / nx, bul = .16;
    const at = t => [hw * (1 - t), top + rise * t + Math.sin(t * Math.PI) * bul], tg = tileG(wd, len / rows * 1.42, .13);
    for (const sd of [-1, 1]) for (let j = 0; j < rows; j++) { const t0 = j / rows, t1 = Math.min(1, t0 + 1.35 / rows), [z1, y1] = at(t1), [z0, y0] = at(t0), odd = j % 2;
      for (let i = 0; i < nx + odd; i++) { let x = -W / 2 + (i + (odd ? 0 : .5)) * wd, sx = 1; if (odd && (i === 0 || i === nx)) { sx = .5; x += (i ? -1 : 1) * wd / 4; } const m = new Mesh(tg, lam(tone[r() * 4 | 0])); m.position.set(x, y1 + .05, bz + sd * z1); m.scale.x = sx; m.rotation.order = 'YXZ'; m.rotation.y = sd > 0 ? 0 : Math.PI; m.rotation.x = Math.atan2(y1 - y0, z0 - z1) - .06; m.castShadow = m.receiveShadow = true; g.add(m); } }
    const cap = (R, L, y) => { const q = cyl(R, R, L, tone[0], 0, y, bz, g, 14); q.rotation.z = Math.PI / 2; for (const s of [-1, 1]) sph(R * 1.18, tone[0], s * L / 2, y, bz, g); }; cap(.24, W + .05, top + rise + .08);
    for (const sx of [-1, 1]) for (const sd of [-1, 1]) { const cv = new CatmullRomCurve3([.07, .28, .5, .75, .98].map(t => { const [z, y] = at(t); return new Vector3(sx * W / 2, y - .05, bz + sd * z); })); const pt = cv.getPoints(10), sh = new Shape(); pt.forEach((p, i) => sh[i ? 'lineTo' : 'moveTo']((p.z - bz) * sd, p.y + .13)); pt.slice().reverse().forEach(p => sh.lineTo((p.z - bz) * sd, p.y - .12)); const bg = new ExtrudeGeometry(sh, { depth: .08, bevelEnabled: true, bevelThickness: .035, bevelSize: .035, bevelSegments: 2 }); bg.rotateY(-Math.PI / 2 * sd); const b = new Mesh(bg, lam('#b08c66')); b.position.set(sx * W / 2 + sd * .04, 0, bz); b.castShadow = true; g.add(b); } }
  function footStones(g, w, d, bz, key) { const r = mulberry(key), c = ['#a8967a', '#978468', '#b8a88b'], put = (x, z, al) => { const q = .19 + r() * .16, m = sph(q, c[r() * 3 | 0], x + (r() - .5) * .1, .1, z, g, al ? 1.5 : .8, .8 + r() * .5, al ? .85 : 1.5, true); m.receiveShadow = true; }; for (let x = -w / 2; x <= w / 2 + .1; x += .56) { put(x, bz + d / 2 + .1, 1); put(x, bz - d / 2 - .1, 1); } for (const sx of [-1, 1]) for (let z = -d / 2 + .4; z <= d / 2 - .3; z += .56) put(sx * (w / 2 + .1), bz + z, 0); }
  function doorPart(g, ex, dz, village) { const dc = lam(ex.doorC);
    box(1.5, 2.35, .16, '#a87a50', 0, .35 + 1.12, dz, g);
    const dg = new Group(); { const dark = new Mesh(new PlaneGeometry(1.1, 2.3), new MeshBasicMaterial({ color: '#2a1a10' })); dark.position.set(0, .35 + 1.15, dz + .005); g.add(dark); const warm = new Mesh(new PlaneGeometry(1.0, 2.1), winMat('#5a3a24', '#ffcf7a')); warm.position.set(0, .35 + 1.07, dz + .007); g.add(warm); }
    if (ex.door === 'arch') { box(1.1, 1.75, .14, dc, 0, .35 + .88, dz + .02, dg); const aa = new Mesh(new CircleGeometry(.55, 20, 0, Math.PI), dc); aa.position.set(0, .35 + 1.75, dz + .1); dg.add(aa); }
    else box(1.1, 2.05, .14, dc, 0, .35 + 1.02, dz + .02, dg);
    if (ex.door === 'round') { const pw = new Mesh(new CircleGeometry(.26, 20), winMat('#bfe6ff')); pw.position.set(0, .35 + 1.5, dz + .1); dg.add(pw); const rg = new Mesh(new TorusGeometry(.28, .05, 8, 20), lam('#c8c8d0')); rg.position.set(0, .35 + 1.5, dz + .1); dg.add(rg); }
    else if (ex.door === 'grid') { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const q = new Mesh(new PlaneGeometry(.38, .4), winMat('#e8f4ff', '#ffe0a0')); q.position.set(-.21 + j * .42, .35 + 1.15 + i * .45, dz + .1); dg.add(q); } }
    sph(.06, '#e9c34a', .4, .35 + 1.0, dz + .12, dg);
    { const dp = new Group(); dp.position.set(-.55, 0, dz + .02); g.add(dp); dg.position.set(.55, 0, -(dz + .02)); dp.add(dg); g.userData.doorPivot = dp; g.userData.doorZ = dz; }
    const doorLamp = sph(.16, emis('#fff4d0'), .95, .35 + 2.3, dz + .2, g); if (!village) glowS(.95, .35 + 2.3, dz + .3, 2.2, g);
  }
  function yardPart(g, ex, dz, name, at) {
    /* 門前平台 */
    if (+ex.porch) { box(HW + .6, .3, 1.7, '#c8935a', 0, .15, dz + .85, g); for (let i = 0; i < 9; i++) box(.02, .02, 1.7, '#9a6a3a', -HW / 2 - .1 + i * .7, .31, dz + .85, g, false); box(1.6, .15, .5, '#c8935a', 0, .075, dz + 1.95, g); for (const sx of [-1, 1]) { box(.12, .9, .12, '#f4efe2', sx * (HW / 2 + .15), .75, dz + 1.62, g); box(.12, .9, .12, '#f4efe2', sx * 1.0, .75, dz + 1.62, g); box(HW / 2 - .8, .08, .08, '#f4efe2', sx * (HW / 4 + .58), 1.1, dz + 1.62, g); } }
    /* 信箱 */
    { const mb = new Group(); mb.position.set(HW / 2 + .2, 0, dz + 2.4); g.add(mb); box(.1, 1, .1, '#6b3f1f', 0, .5, 0, mb); box(.4, .32, .55, ex.doorC === '#f4efe2' ? '#e8553f' : ex.doorC, 0, 1.12, 0, mb); box(.05, .25, .05, '#e8553f', .22, 1.3, .1, mb); }
    /* 圍籬 */
    const fz = dz + 2.9, fx = HW / 2 + 1.1;
    if (ex.fence === 'white' || ex.fence === 'wood') { const fc = ex.fence === 'white' ? '#f3ead6' : '#c2a274'; for (const sx of [-1, 1]) { for (let i = 0; i < 6; i++) { const x = sx * (1.3 + i * .55); box(.12, .8, .06, fc, x, .4, fz, g); if (ex.fence === 'white') { sph(.09, fc, x, .8, fz, g, 1, 1, .7); } } box(2.9, .08, .05, fc, sx * 2.65, .55, fz - .04, g, false); box(2.9, .08, .05, fc, sx * 2.65, .25, fz - .04, g, false); } }
    else if (ex.fence === 'hedge') { for (const sx of [-1, 1]) { const h = hedge(2.9, .85, .72); h.position.set(sx * 2.6, 0, fz); h.castShadow = h.receiveShadow = true; g.add(h); } }
    /* 庭院 */
    if (ex.garden === 'flower') { for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { bloom(sx * (2.1 + (i % 3) * .5), .42, dz + 2.0 + Math.floor(i / 3) * .4, ['#f6efe2', '#e8a0a0', '#f0cf7a', '#c9a6cf', '#f6efe2'][i], g, .24); sph(.12, '#3f8a2f', sx * (2.1 + (i % 3) * .5), .14, dz + 2.0 + Math.floor(i / 3) * .4, g); } }
    else if (ex.garden === 'pots') { for (const sx of [-1, 1]) { cyl(.28, .22, .45, '#c8704a', sx * 2.3, .22, dz + 2.1, g); sph(.38, '#8aa85e', sx * 2.3, .7, dz + 2.1, g, 1, 1, 1, true); } }
    else if (ex.garden === 'tree') { cyl(.12, .16, 1.5, '#7a5034', -HW / 2 - .6, .75, dz + 1.6, g); sph(.95, '#93b066', -HW / 2 - .6, 2.0, dz + 1.6, g, 1, 1, 1, true); sph(.6, '#a0ba70', -HW / 2 - .2, 2.4, dz + 1.9, g, 1, 1, 1, true); }
    /* 名牌 */
    if (name) { const nm = new Mesh(new PlaneGeometry(1.8, .45), new MeshBasicMaterial({ map: signTex(name), transparent: true })); if (at) { nm.position.set(at[0], at[1], at[2] + .05); box(1.94, .58, .07, '#8a6040', at[0], at[1], at[2], g); } else nm.position.set(0, .35 + 2.5, dz + .09); g.add(nm); }
  }
  function buildHouse(ex, name, village = false) {
    ex = Object.assign({}, ex, { wall: softC('wall', ex.wall), roofC: softC('roofC', ex.roofC), doorC: softC('doorC', ex.doorC) });
    const g = new Group(); const W = ex.wall, wallM = new MeshLambertMaterial({ map: houseTex(W) });
    if (village) g.userData.wallMaterial = wallM;
    const bz = -.6;
    box(HW + .3, .35, HD + .3, '#b3a68e', 0, .17, bz, g);                                  // 地基
    const body = box(HW, HH, HD, wallM, 0, .35 + HH / 2, bz, g);
    for (const sx of [-1, 1]) box(.3, HH, .3, '#a87a50', sx * HW / 2, .35 + HH / 2, bz + HD / 2, g);   // 白色轉角柱
    box(HW + .3, .26, .26, '#a87a50', 0, .35 + HH, bz + HD / 2 + .02, g);
    /* 屋頂 */
    const rc = lam(ex.roofC), top = .35 + HH;
    if (ex.roof === 'flat') { box(HW + .6, .35, HD + .6, rc, 0, top + .17, bz, g); box(HW + .2, .3, HD + .2, '#f4efe2', 0, top + .5, bz, g); box(1, .7, 1, '#c9b08a', 1.4, top + .9, bz - .6, g); }
    else if (ex.roof === 'round') { const rr = new Mesh(new CylinderGeometry(HD / 2 + .45, HD / 2 + .45, HW + .5, 24, 1, false, 0, Math.PI), rc); rr.rotation.set(0, 0, Math.PI / 2); rr.scale.set(.72, 1, 1); rr.position.set(0, top, bz); rr.castShadow = true; g.add(rr); for (const sx of [-1, 1]) { const cap = new Mesh(new CircleGeometry(HD / 2 + .45, 24, 0, Math.PI), wallM); cap.rotation.y = sx * Math.PI / 2; cap.scale.set(1, .72, 1); cap.position.set(sx * (HW / 2 + .251), top, bz); g.add(cap); } }
    else if (ex.roof === 'hip') { const a = (HW + .9) / 2, b = (HD + .9) / 2, rh = 1.7, rl = Math.max(.3, a - b), P = (x, y, z) => [x, y, z];
      const c1 = P(-a, 0, b), c2 = P(a, 0, b), c3 = P(a, 0, -b), c4 = P(-a, 0, -b), r1 = P(-rl, rh, 0), r2 = P(rl, rh, 0);
      const tri = [c1, c2, r2, c1, r2, r1, /* 前 */ c3, c4, r1, c3, r1, r2, /* 後 */ c2, c3, r2, /* 右 */ c4, c1, r1 /* 左 */];
      const hg = new BufferGeometry(); hg.setAttribute('position', new Float32BufferAttribute(tri.flat(), 3)); hg.computeVertexNormals();
      const p = new Mesh(hg, rc.clone()); p.material.side = DoubleSide; p.position.set(0, top - .05, bz); p.castShadow = true; g.add(p);
      box(2 * a, .12, 2 * b, '#f4efe2', 0, top - .02, bz, g).castShadow = false; }
    else { const sh = new Shape(); const hw = HD / 2 + .5; sh.moveTo(-hw, 0); sh.lineTo(0, 1.9); sh.lineTo(hw, 0); sh.lineTo(-hw, 0); const eg = new ExtrudeGeometry(sh, { depth: HW + .6, bevelEnabled: false }); eg.translate(0, 0, -(HW + .6) / 2); const rm = new Mesh(eg, [lam(ex.wall), rc]); rm.rotation.y = Math.PI / 2; rm.position.set(0, top - .05, bz); rm.castShadow = true; g.add(rm);
      const gsh = new Shape(); gsh.moveTo(-HD / 2, 0); gsh.lineTo(0, 1.55); gsh.lineTo(HD / 2, 0); const gm = new Mesh(new ShapeGeometry(gsh), wallM); gm.rotation.y = Math.PI / 2; for (const sx of [-1, 1]) { const q = gm.clone(); q.rotation.y = sx * Math.PI / 2; q.position.set(sx * (HW / 2 + .001), top, bz); g.add(q); }
      /* 老虎窗：小屋子從屋頂探出來 */ { const wz = bz + HD / 2 - .15; box(1.15, 1.0, 1.2, wallM, 0, top + .85, wz - .55, g); for (const sx of [-1, 1]) { const q = box(.98, .17, 1.5, tones(ex.roofC)[2], sx * .36, top + 1.52, wz - .5, g); q.rotation.z = -sx * .62; box(.1, 1.0, .1, '#a87a50', sx * .56, top + .85, wz + .06, g); } const rw = new Mesh(new CircleGeometry(.3, 20), winMat('#bfe6ff')); rw.position.set(0, top + .92, wz + .07); g.add(rw); const rt = new Mesh(new TorusGeometry(.32, .05, 8, 20), lam('#a87a50')); rt.position.set(0, top + .92, wz + .08); g.add(rt); } }
    /* 地基石頭 */
    footStones(g, HW, HD, bz, (ex.wall.charCodeAt(2) + ex.roofC.charCodeAt(3)) * 7);
    /* 瓦片：一排壓一排 */
    if (ex.roof === 'gable' || !['flat', 'round', 'hip'].includes(ex.roof)) tileGable(g, ex.roofC, HW + .9, HD / 2 + .62, 2.0, top, bz);
    else if (ex.roof === 'hip') { const tn = tones(ex.roofC), r = mulberry(19), a = (HW + .9) / 2 + .1, b = (HD + .9) / 2 + .1, rh = 1.75, rl = Math.max(.3, a - b); for (const [half, run, ry] of [[a, b, 0], [a, b, Math.PI], [b, a - rl, Math.PI / 2], [b, a - rl, -Math.PI / 2]]) { const sg = new Group(); sg.position.set(0, top, bz); sg.rotation.y = ry; g.add(sg); const end = ry % Math.PI ? 0 : rl, ang = Math.atan2(rh, run), len = Math.hypot(run, rh); for (let j = 0; j < 7; j++) { const t = (j + .5) / 7, w = 2 * (half + (end - half) * t), n = Math.max(1, Math.round(w / .62)); for (let i = 0; i < n; i++) { const m = new Mesh(tileG(.62, len / 7 * 1.42, .13), lam(tn[r() * 4 | 0])); m.scale.x = w / n / .62; const t1 = Math.min(1, (j + 1.35) / 7); m.position.set(-w / 2 + (i + .5) * w / n, rh * t1 + .08, run * (1 - t1)); m.rotation.x = ang - .06; m.castShadow = m.receiveShadow = true; sg.add(m); } } }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const A = new Vector3(sx * a, top + .1, bz + sz * b), B = new Vector3(sx * rl, top + rh + .14, bz), m = cyl(.2, .2, A.distanceTo(B), tn[0], (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, g, 8); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), B.clone().sub(A).normalize()); } const rd = cyl(.24, .24, rl * 2 + .3, tn[0], 0, top + rh + .16, bz, g, 10); rd.rotation.z = Math.PI / 2; }
    else if (ex.roof === 'round') { const tn = tones(ex.roofC), r = mulberry(21), R = HD / 2 + .5, n = 11, nx = 12, wd = (HW + .6) / nx; for (let j = 0; j < n; j++) { const a = (j + .5) / n * Math.PI; for (let i = 0; i < nx; i++) { const m = box(wd * .97, .09, R * Math.PI / n * 1.16, tn[r() * 4 | 0], -(HW + .6) / 2 + (i + .5) * wd, top + Math.sin(a) * R * .72 + .04, bz + Math.cos(a) * R, g); m.rotation.x = Math.atan2(Math.cos(a), Math.sin(a) * .72); } } }
    if (ex.roof !== 'flat' && ex.roof !== 'round' && ex.roof !== 'hip') {
      box(.75, 1.5, .75, '#d6b993', HW / 2 - 1, top + 1.5, bz - .7, g); box(.95, .2, .95, '#a89d8c', HW / 2 - 1, top + 2.3, bz - .7, g); }
    const dz = bz + HD / 2 + .02; doorPart(g, ex, dz, village);
    /* 窗 */
    for (const sx of [-1.75, 1.75]) {
      const y = .35 + 1.7;
      if (ex.win === 'round') { const w = new Mesh(new CircleGeometry(.5, 24), winMat('#bfe6ff')); w.position.set(sx, y, dz + .01); g.add(w); const t = new Mesh(new TorusGeometry(.52, .08, 8, 24), lam('#f4efe2')); t.position.set(sx, y, dz + .02); g.add(t); }
      else if (ex.win === 'arch') { const w = new Mesh(new PlaneGeometry(.9, .8), winMat('#bfe6ff')); w.position.set(sx, y - .15, dz + .01); g.add(w); const a = new Mesh(new CircleGeometry(.45, 16, 0, Math.PI), winMat('#bfe6ff')); a.position.set(sx, y + .25, dz + .01); g.add(a); box(1.05, .1, .14, '#a87a50', sx, y - .58, dz + .05, g); }
      else if (ex.win === 'shoji') { const w = new Mesh(new PlaneGeometry(1.1, 1), winMat('#fff4dc', '#ffcf7a')); w.position.set(sx, y, dz + .01); g.add(w); for (let i = -1; i <= 1; i++) { box(.04, 1, .04, '#6b3f1f', sx + i * .36, y, dz + .04, g, false); box(1.1, .04, .04, '#6b3f1f', sx, y + i * .33, dz + .04, g, false); } }
      else { const w = new Mesh(new PlaneGeometry(1.05, .95), winMat('#bfe6ff')); w.position.set(sx, y, dz + .01); g.add(w); box(1.2, .1, .1, '#a87a50', sx, y + .5, dz + .04, g, false); box(1.2, .1, .1, '#a87a50', sx, y - .5, dz + .04, g, false); box(.1, 1.05, .1, '#a87a50', sx - .55, y, dz + .04, g, false); box(.1, 1.05, .1, '#a87a50', sx + .55, y, dz + .04, g, false); box(.06, 1, .06, '#a87a50', sx, y, dz + .04, g, false); box(1.3, .14, .32, '#a87a50', sx, y - .6, dz + .14, g); }
      /* 窗台花箱 */
      if (ex.garden !== 'none') { box(1.0, .2, .25, '#8a5a34', sx, y - .78, dz + .2, g); for (let i = 0; i < 4; i++) { leafy(sx - .36 + i * .24, y - .66, dz + .2, .13, g); bloom(sx - .36 + i * .24, y - .5, dz + .24, ['#f6efe2', '#e8a0a0', '#f6efe2', '#f0cf7a'][i], g, .17); } }
    }
    yardPart(g, ex, dz, name);
    g.traverse(m => { if (m.isMesh) { m.castShadow = m.castShadow || false; m.receiveShadow = true; } });
    g.userData.door = new Vector3(0, 0, dz + 2.4);
    return g;
  }

  /* 用零件拼的房子（kit.js）：有設計圖的住戶才用，門、信箱、圍籬沿用同一套 */
  const KIT = kit({ box, cyl, sph, lam, winMat, emis, leafy, bloom, footStones, tileGable, houseTex, tones, wallMat: c => new MeshLambertMaterial({ map: houseTex(c) }) });
  function kitHouse(id, ex0, name) { const ex = Object.assign({}, ex0, { wall: softC('wall', ex0.wall), roofC: softC('roofC', ex0.roofC), doorC: softC('doorC', ex0.doorC) });
    return KIT.make(id, ex, { finish(g, dz, at) { doorPart(g, ex, dz, false); yardPart(g, ex, dz, name, at); g.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); g.userData.door = new Vector3(0, 0, dz + 2.4); } }); }

  /* ───────── 住家、店鋪 ───────── */
  const houseObjs = [], walls = camWalls();   /* walls：鏡頭會被擋住的房子 */
  const r0 = mulberry(31);
  const npcName = id => { const d = NPCS.find(n => n.id === id || n.spr === id); return d ? d.name.split(' ')[0] : id; };
  function randEx(r) { const pick = a => a[Math.floor(r() * a.length)][0]; return { wall: pick(EXO.wall), roof: pick(EXO.roof), roofC: pick(EXO.roofC), door: pick(EXO.door), doorC: pick(EXO.doorC), win: pick(EXO.win), porch: r() < .75 ? 1 : 0, fence: pick(EXO.fence), garden: pick(EXO.garden) }; }
  function placeHouse(h) {
    if (h.g) { scene.remove(h.g); h.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
    const ex = h.own ? D.ex : h.ex, name = h.own ? (o.houseName || '我的家') : h.label;
    h.g = (!h.own && KIT.has(h.npc) && kitHouse(h.npc, ex, name)) || buildHouse(ex, name); h.g.position.set(h.x, 0, h.z); h.g.rotation.y = h.f === 2 ? Math.PI : 0; scene.add(h.g);
    h.g.traverse(m => { if (m.isMesh) m.userData.house = h; });
    { const ms = []; collectStatic(h.g, new Set([h.g.userData.doorPivot].filter(Boolean)), ms);
      if (h.own) { colorMerge(h.g, ms.filter(isPlain), () => ''); mergeStatic(h.g, ms.filter(m => !isPlain(m)), matKey); h.g.traverse(m => { if (m.isMesh) m.userData.house = h; }); }   /* 自己的家會改外觀，不能跟整座島併在一起；自己這棟先併（原本要畫 44 次） */
      else mergeStatic(h.g, ms, matKey); }
    { const pv = h.g.userData.doorPivot; if (pv) { const ms = []; collectStatic(pv, new Set(), ms); colorMerge(pv, ms.filter(isPlain), () => ''); mergeStatic(pv, ms.filter(m => !isPlain(m)), matKey); if (h.own) pv.traverse(m => { if (m.isMesh) m.userData.house = h; }); } }   /* 門會轉，所以門自己併自己的 */
    const d = h.g.userData.door.clone(); if (h.f === 2) { d.x = -d.x; d.z = -d.z; } h.door = { x: h.x + d.x, z: h.z + d.z };
    const sg = h.f === 2 ? -1 : 1, fz = h.g.userData.doorZ + .6; h.face = { x: h.x, z: h.z + sg * fz }; h.inw = -sg; h.pivot = h.g.userData.doorPivot; walls.add('h' + h.x + ',' + h.z, h.g);
  }
  HOUSES.forEach(h => { const hh = Object.assign({}, h); if (!hh.own) { hh.ex = randEx(r0); const d = NPCS.find(n => n.spr === h.npc || n.id === h.npc); if (h.yard) [hh.ex.wall, hh.ex.fence, hh.ex.garden] = h.yard;
    else hh.label = (d ? d.name.split(' ').pop() : '鄰居') + '的家'; const mo = KIT.more(h.npc); if (mo && mo.porch != null) hh.ex.porch = mo.porch; } houseObjs.push(hh); placeHouse(hh); });
  const myHouse = houseObjs.find(h => h.own);
  function shopBuild(s) {
    const g = new Group(); g.position.set(s.x, 0, s.z); scene.add(g); g.userData.shopG = 1;
    const pal = { izakaya: ['#a87850', '#77706c', '#c4694c', '居酒屋'], ramen: ['#c07a58', '#9a5f48', '#d9a85a', 'ラーメン'], sushi: ['#f4e8d0', '#6f8f98', '#7298a8', '寿司'], bar: ['#b5a2b3', '#6d6078', '#a893b8', 'BAR'] }[s.k];
    const wood = '#a87a50', dkw = '#8a6040';
    box(7, .3, 5.6, '#d8c4a0', 0, .15, 0, g); box(6.6, 3.4, 5, new MeshLambertMaterial({ map: houseTex(pal[0]) }), 0, 2, -.2, g); footStones(g, 6.6, 5, -.2, s.x + 90);
    for (const sx of [-1, 1]) for (const z of [2.3, -2.7]) box(.32, 3.5, .32, wood, sx * 3.3, 2, z, g);
    for (const sx of [-.85, .85]) box(.2, 2.7, .16, wood, sx, 1.6, 2.36, g); box(6.9, .26, .3, wood, 0, 3.62, 2.36, g); box(6.9, .2, .2, wood, 0, .42, 2.36, g);
    tileGable(g, pal[1], 7.7, 3.3, 1.75, 3.7, -.2); for (const sx of [-1, 1]) { const tri = new Shape(); tri.moveTo(-2.9, 0); tri.lineTo(0, 1.6); tri.lineTo(2.9, 0); const q = new Mesh(new ShapeGeometry(tri), lam(pal[0], { side: DoubleSide })); q.rotation.y = Math.PI / 2; q.position.set(sx * 3.32, 3.7, -.2); g.add(q); }
    /* 門口的小遮雨篷：布面一條條，下緣有布邊 */
    for (let i = 0; i < 14; i++) { const x = -3.38 + i * .52, c = i % 2 ? '#f6ecd8' : pal[2]; const a = box(.52, .07, 1.35, c, x, 3.12, 3.0, g); a.rotation.x = .38; const f = cyl(.26, .26, .06, c, x, 2.83, 3.64, g, 14); f.rotation.x = Math.PI / 2; f.scale.set(1, 1, .8); }
    for (const sx of [-1, 1]) { const b = box(.1, .1, 1.3, dkw, sx * 3.45, 2.75, 2.95, g); b.rotation.x = -.5; }
    /* 門口擺設：長板凳、木箱、盆栽 */
    box(1.7, .12, .5, wood, 2.15, .62, 3.35, g); for (const sx of [-.65, .65]) box(.12, .5, .42, dkw, 2.15 + sx, .32, 3.35, g);
    { const cx = -2.35; for (let k = 0; k < 3; k++) box(1.1, .16, .06, k % 2 ? '#c19263' : wood, cx, .2 + k * .19, 3.62, g); for (const sx of [-.52, .52]) box(.06, .56, .6, wood, cx + sx, .38, 3.34, g); for (let k = 0; k < 7; k++) sph(.15, ['#d0593c', '#e8a63c', '#d0593c'][k % 3], cx - .36 + (k % 4) * .24, .64 + (k > 3 ? .1 : 0), 3.24 + (k % 2) * .2, g); }
    for (const sx of [-1, 1]) { cyl(.27, .2, .42, '#c47d5a', sx * 3.05, .3, 2.95, g, 12); leafy(sx * 3.05, .68, 2.95, .32, g); bloom(sx * 3.0, .98, 3.05, '#f6efe2', g, .2); bloom(sx * 3.15, .92, 2.85, '#e8a0a0', g, .18); }
    const sg = new Mesh(new PlaneGeometry(3.7, .8), new MeshBasicMaterial({ map: signTex(s.k === 'izakaya' && D.name ? D.name : pal[3]) })); sg.position.set(0, 4.42, 3.2); g.add(sg); box(3.95, 1.0, .12, wood, 0, 4.42, 3.12, g); for (const sx of [-1.5, 1.5]) box(.12, .7, .12, dkw, sx, 3.95, 3.0, g);
    const win = new Mesh(new PlaneGeometry(2.2, 1.4), winMat('#cfe8f4')); win.position.set(-1.9, 1.7, 2.31); g.add(win); const win2 = win.clone(); win2.position.x = 1.9; g.add(win2); for (const wx of [-1.9, 1.9]) { for (const k of [-1.12, -.37, .37, 1.12]) box(.09, 1.5, .09, wood, wx + k, 1.7, 2.36, g, false); for (const y of [.98, 1.95, 2.42]) box(2.32, .09, .1, wood, wx, y, 2.36, g, false); box(2.4, .1, .34, wood, wx, .93, 2.46, g); }
    box(1.4, 2.3, .1, '#3a2a1a', 0, 1.45, 2.31, g); const nt = ctex(256, 100, (x, w, h) => { for (let i = 0; i < 3; i++) { x.fillStyle = pal[2]; x.fillRect(4 + i * 84, 0, 80, h - 4); } x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 40px ${FONT}`; [...(s.k === 'bar' ? '月影' : s.n.slice(0, 3))].slice(0, 3).forEach((c, i) => x.fillText(c, 44 + i * 84, 44)); });
    const nm = new Mesh(new PlaneGeometry(1.5, .65), new MeshBasicMaterial({ map: nt, transparent: true, side: DoubleSide })); nm.position.set(0, 2.25, 2.42); g.add(nm);
    for (const sx of [-1, 1]) { const lx = sx * 1.12, c = s.k === 'sushi' ? '#f6e3bd' : '#e58a66'; sph(.24, emis(c), lx, 2.28, 2.62, g, 1, 1.25, 1); for (const y of [-.15, 0, .15]) { const t = new Mesh(new TorusGeometry(Math.sqrt(1 - (y / .3) * (y / .3)) * .24, .012, 3, 12), lam('#b86a4e')); t.rotation.x = Math.PI / 2; t.position.set(lx, 2.28 + y, 2.62); g.add(t); } for (const y of [-.31, .31]) cyl(.11, .11, .07, '#5f4636', lx, 2.28 + y, 2.62, g, 10); glowS(lx, 2.28, 2.7, 2.4, g); }
    if (s.k === 'ramen') { for (let i = 0; i < 3; i++) cyl(.25, .22, .6, '#b8714f', -.6 + i * .6, .32, 4.15, g, 12); }
    g.traverse(m => { if (m.isMesh) m.userData.shop = s; });
    { const ms = []; collectStatic(g, new Set(), ms); mergeStatic(g, ms, matKey); }
    s.door = { x: s.x, z: s.z + 3.6 }; s.face = { x: s.x, z: s.z + 2.85 }; s.inw = -1;
    return g;
  }
  SHOPS.forEach(shopBuild);
  /* 東邊新區：睡蓮池、看海鳥居、石燈籠、花圃、長椅 */
  { const g = new Group(); g.position.set(49, 0, 8); scene.add(g);
    cyl(4.4, 4.6, .3, '#b8b0a2', 0, .15, 0, g, 24); cyl(3.9, 3.9, .06, '#7dbdb8', 0, .32, 0, g, 24);
    g.add(lilies(.35, [[-2.2, -.9, .62, .4], [-1.35, -1.5, .5, 2.2], [-2.35, .25, .42, 5], [1.7, 1.2, .68, 3.4], [2.55, .55, .5, 1.1], [1.0, 2.1, .46, 4.4], [.35, -2.75, .5, 1.6], [1.15, -2.45, .38, 5.4], [-.9, 2.5, .52, 2.9], [-1.65, 2.0, .36, .8], [2.7, -1.35, .4, 2.4]],
      [[-1.75, -.62, .36, 'pink'], [1.95, .6, .4, 'pink'], [.72, -2.2, .3, 'white'], [-1.2, 2.05, .3, 'lilac', .7]], [[-2.75, -.35, .2, 'pink'], [1.05, 1.45, .22, 'pink'], [2.35, -1.75, .17, 'white']]));
    const tr = new Group(); tr.position.set(16.5, 0, -6); tr.rotation.y = Math.PI / 2; g.add(tr);   // 鳥居在島最東邊看海（放池邊會擋住釣魚視線）
    for (const x of [-1.5, 1.5]) cyl(.18, .2, 3.4, '#c4694c', x, 1.7, 0, tr, 10); box(4.4, .3, .45, '#c4694c', 0, 3.5, 0, tr); box(3.5, .2, .3, '#c4694c', 0, 2.8, 0, tr); box(4.8, .14, .55, '#2a2a30', 0, 3.72, 0, tr);
    for (const x of [-5.4, 5.4]) { box(.7, .2, .7, '#9a9590', x, .1, -3, g); cyl(.14, .18, .8, '#9a9590', x, .6, -3, g, 8); box(.6, .5, .6, emis('#ffe6a8'), x, 1.25, -3, g); box(.85, .18, .85, '#7a7570', x, 1.6, -3, g); glowS(x, 1.25, -3, 2.4, g); }
    g.userData.shopG = 1; const ms = []; collectStatic(g, new Set(), ms); mergeStatic(g, ms, matKey); }

  // 櫻川小徑的海洋館與廣場小賣部共用木作、燈具和招牌。
  const MUSEUM = { x:-48, z:-7.6 };
  function storefront(site, sea) {
    const fashion=site===FASHION;
    const g = new Group(), wood = sea ? '#225565' : '#83492e', cream='#ffedc7';
    g.position.set(site.x, 0, site.z); scene.add(g); g.userData.shopG = 1;
    const w=sea?7:5.4, side=w/2-.16;
    box(w+.3,.2,4.6,'#cfb69a',0,.1,-.63,g);
    box(w,3.45,2.8,sea?'#99d6ce':'#f7cd87',0,1.8,-1.43,g);
    box(w,.25,4.7,wood,0,3.46,-.62,g);
    tileGable(g,sea?'#287b89':fashion?'#47776d':'#b95335',w+.68,2.55,1.4,3.58,-.62);
    for(const s of [-1,1]){
      box(.26,3.34,.26,wood,s*side,1.78,1.12,g);
      box(.44,.45,.44,'#bda88d',s*side,.39,1.12,g);
      const x=s*(side-.38);
      sph(.21,emis('#ffe095'),x,2.55,1.54,g,1,1.32,1);
      for(const y of [2.28,2.82]) cyl(.14,.14,.08,wood,x,y,1.54,g);
      glowS(x,2.55,1.61,1.7,g);
    }
    const sign = new Mesh(new PlaneGeometry(3.2,.77),new MeshBasicMaterial({map:signTex(sea?'海洋博物館':fashion?'服飾店':'小賣部'),transparent:true}));
    sign.position.set(0,3.63,2.11); g.add(sign);
    box(3.4,.91,.16,wood,0,3.63,2,g);
    if(sea){
      box(2.3,3,1.44,wood,0,1.66,.67,g);
      for(const s of [-1,1]){
        box(.94,2.66,.1,cream,s*.5,1.53,1.42,g);
        box(.79,1.72,.08,'#65b8c6',s*.5,1.83,1.5,g);
        sph(.09,'#c8812c',s*.17,1.31,1.59,g);
        const x=s*2.13;
        box(1.86,2.56,1.15,wood,x,1.63,.58,g);
        box(1.67,2.28,.1,'#297b9b',x,1.63,1.18,g);
        for(let i=0;i<3;i++){
          const fx=x+(i===1?-.28:.22)*s,y=1+i*.61, col=['#ffba4d','#ff8562','#ffe8ae'][i];
          sph(.23,col,fx,y,1.27,g,1.42,.83,.53);
          sph(.13,col,fx-.33*s,y,1.27,g,.7,1.3,.5);
          sph(.036,wood,fx+.17*s,y+.04,1.38,g);
          sph(.048,'#bdebee',fx+.39*s,y+.2,1.27,g);
        }
        box(1.97,.17,.48,cream,x,.49,1.25,g);
      }
    } else if(fashion){
      // 木框櫥窗、條紋遮雨棚和兩側的吊掛樣衣。
      for(let i=0;i<14;i++){
        const x=(i-6.5)*.37,c=i%2?cream:'#72a696';
        box(.37,.1,2.14,c,x,3.11,1,g).rotation.x=.22;
        box(.37,.28,.09,c,x,2.78,2.03,g);
      }
      box(1.44,2.65,.18,wood,0,1.5,.22,g);
      box(1.16,2.38,.1,'#558677',0,1.49,.36,g);
      box(.94,1.35,.1,cream,0,1.84,.44,g);
      sph(.084,'#e2b557',.41,1.08,.53,g);
      for(const q of [-1,1]){
        const x=q*1.62, cloth=q<0?'#c56152':'#58829b';
        box(1.62,2.53,.26,wood,x,1.6,.14,g);
        box(1.43,2.06,.08,'#ffdfaa',x,1.65,.32,g);
        box(1.65,.17,.79,wood,x,.56,.48,g);
        box(1.41,.052,.05,wood,x,2.44,.54,g);
        cyl(.032,.032,.31,wood,x,2.31,.54,g);
        for(const side of [-1,1]){
          box(.57,.055,.06,wood,x+side*.23,2.09,.54,g).rotation.z=-side*.38;
          box(.26,.49,.19,cloth,x+side*.389,1.8,.55,g).rotation.z=side*.43;
        }
        box(.68,.89,.23,cloth,x,1.56,.55,g);
        box(.32,.11,.25,cream,x,1.97,.55,g);
        for(let j=0;j<3;j++)sph(.039,cream,x,1.8-j*.21,.69,g);
        for(let j=0;j<2;j++)box(.84,.13,.44,j?cream:cloth,x,.72+j*.135,.52,g);
      }
    } else {
      for(let i=0;i<14;i++){
        const x=(i-6.5)*.37,c=i%2?cream:'#da684b';
        box(.37,.1,2.14,c,x,3.11,1,g).rotation.x=.22;
        box(.37,.28,.09,c,x,2.78,2.03,g);
      }
      for(const s of [-1,1]){
        const x=s*1.63;
        box(1.48,2.48,.16,wood,x,1.63,.1,g);
        for(let j=0;j<3;j++){
          const y=.96+j*.61;
          box(1.54,.09,.58,'#b77b49',x,y,.32,g);
          for(let i=0;i<5;i++){
            const u=x+(i-2)*.265;
            cyl(.09,.115,.32,['#e39b38','#74a888','#ec735b','#74abc3'][(j+i)%4],u,y+.2,.32,g,8);
            cyl(.095,.095,.07,cream,u,y+.39,.32,g,8);
          }
        }
      }
      box(4.72,.92,.58,wood,0,.65,1.04,g);
      for(let i=-8;i<=8;i++) box(.244,.8,.05,'#c18b53',i*.27,.65,1.35,g);
      box(4.95,.14,.84,'#f6ce90',0,1.16,1.03,g);
      for(const s of [-1,1]){
        box(1.35,.23,.52,'#a16739',s*1.41,1.34,1.09,g);
        for(let i=-2;i<=2;i++) sph(.14,s<0?'#f59733':'#b0c652',s*1.41+i*.24,1.5,1.14,g);
      }
      // 店員的圍裙、頭巾和領巾
      sph(.45,'#488979',0,1.23,.58,g,.92,1.37,.7);
      sph(.42,'#603b32',0,1.96,.53,g);
      sph(.39,'#ffce9d',0,1.89,.64,g);
      sph(.46,'#f1b44a',0,2.19,.55,g,1,.48,1);
      for(const s of [-1,1]){
        sph(.042,'#442b23',s*.14,1.91,1.006,g,1,1.55,.7);
        sph(.082,'#ef947c',s*.23,1.81,.945,g,1,.55,.4);
        sph(.12,'#ffce9d',s*.39,1.29,.96,g);
      }
      sph(.06,'#a24d40',0,1.78,1.018,g,1,.45,.36);
      sph(.13,cream,0,1.48,.87,g);
    }
    walls.add(sea?'museum':fashion?'fashion':'stall',g);
    g.userData.counter=true;
  }
  storefront(FASHION,false); storefront(STALL,false); storefront(MUSEUM,true);
  /* 樹、路燈、長椅、海邊 */
  const solids = [];   // 擋路的方塊 [x1,z1,x2,z2]
  /* 可以坐／躺的位置（2026/12/02）：{x,z 屁股（躺下是腳）的位置, y 座面高, hd 面向, k 'sit'|'lie', ax,az 起身後站的地方} */
  const SEATS = [];
  function seatAt(g, lx, lz, y, k, ax, az) { const c = Math.cos(g.rotation.y), sn = Math.sin(g.rotation.y), w = (x, z) => [g.position.x + x * c + z * sn, g.position.z - x * sn + z * c]; const [x, z] = w(lx, lz), [qx, qz] = w(ax, az); SEATS.push({ x, z, y: y + g.position.y, hd: g.rotation.y, k, ax: qx, az: qz }); }
  const POT = [myHouse.x - 1.9, myHouse.door.z + 1.0];   // 家門口的朝顏盆（garden.js）
  const solidC = [];   // 擋路的圓 [x,z,r]（噴水池、花壇：圓的東西用圓形碰撞，才不會在斜角卡住）
  if (own || D.pot) solidC.push([POT[0], POT[1], .5]);
  houseObjs.forEach(h => { const ft = h.g.userData.foot, sg = h.f === 2 ? -1 : 1; if (ft) { for (const [x, z, w, d] of ft) solids.push([h.x + sg * x - w / 2 - .2, h.z + sg * z - d / 2 - .2, h.x + sg * x + w / 2 + .2, h.z + sg * z + d / 2 + .2]); return; } solids.push([h.x - HW / 2 - .2, h.z - (h.f === 2 ? -.6 : .6) - HD / 2 - .2, h.x + HW / 2 + .2, h.z - (h.f === 2 ? -.6 : .6) + HD / 2 + .2]); });
  SHOPS.forEach(s => solids.push([s.x - 3.5, s.z - 3, s.x + 3.5, s.z + 2.4]));
  for(const [site,r] of [[FASHION,2.7],[STALL,2.7],[MUSEUM,3.5]]) solids.push([site.x-r,site.z-2.85,site.x+r,site.z+1.53]);
  solidC.push([0, 0, 3.6]);
  solidC.push([49, 8, 4.6]); solids.push([65.3, .3, 65.7, .7], [65.3, 3.3, 65.7, 3.7]);
  bench(41.8, 8, Math.PI / 2); bench(55.8, 8, -Math.PI / 2); bench(52, -2.6, 0);
  [[43, 3.4, 0], [55, 12.8, 1], [43.5, 12.6, 2], [55, 3.4, 3], [41, -2.8, 4], [55.5, -6, 5]].forEach(([x, z, a]) => flowerBed(x, z, a));
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; solidC.push([Math.cos(a) * 6.1, Math.sin(a) * 6.1, 1.05]); }
  /* 樹冠：幾顆圓球合成一團，頂端亮、底部暗（頂點顏色），整棵樹輕輕搖 */
  const sway = []; const canopyM = new MeshLambertMaterial({ vertexColors: true });
  const CAN = {};
  function canopyG(pink, seed) { const key = pink + ':' + (seed % 4 + 4) % 4; if (CAN[key]) return CAN[key]; const r = mulberry(31 + (seed % 4 + 4) % 4 * 17 + pink);
    const top = pink ? [1, .78, .86] : [.56, .82, .36], bot = pink ? [.88, .5, .64] : [.22, .5, .2];
    const blobs = [[0, 1.25, 0, 1.45]]; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + r() * .6; blobs.push([Math.cos(a) * (.9 + r() * .3), .75 + r() * .6, Math.sin(a) * (.9 + r() * .3), .8 + r() * .35]); } blobs.push([(r() - .5) * .6, 2.0 + r() * .3, (r() - .5) * .6, .85]);
    const gs = blobs.map(([bx, by, bz, br]) => { const sg = new SphereGeometry(br, 14, 10); sg.translate(bx, by, bz); const p = sg.attributes.position, n = sg.attributes.normal, col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = clamp((p.getY(i) + .2) / 3.0 * .7 + n.getY(i) * .3 + .15, 0, 1), j = (r() - .5) * .04; for (let c = 0; c < 3; c++) col[i * 3 + c] = Math.pow(clamp(bot[c] + (top[c] - bot[c]) * k + j, 0, 1), 2.2); }
      sg.setAttribute('color', new Float32BufferAttribute(col, 3)); return sg; });
    return CAN[key] = mergeGeometries(gs, false); }
  const STREET = [];   /* 御覽版：鎮上的行道樹換成真模型（位置不變），椰子樹交給 env 沿沙灘種 */
  function tree(x, z, s, kind) { if (kind === 'palm') return; STREET.push({ x, z, s, kind, i: STREET.length }); solidC.push([x, z, .5 * s]); }
  const r1 = mulberry(77);
  [[-30, -11.5], [-20, -12.5], [-9, -12.5], [9, -12.5], [20, -12.5], [30, -11.5], [-30, 11.5], [-20, 12.5], [20, 12.5], [30, 11.5]].forEach(([x, z], i) => tree(x, z, .8 + (i % 3) * .1, i % 4 === 0 ? 'pink' : 'round'));
  [[43, -12.5], [54, -12], [39.6, 13], [58, 13], [66, -4], [66, 8]].forEach(([x, z], i) => tree(x, z, .85 + (i % 3) * .1, i % 3 === 0 ? 'pink' : 'round'));
  [[8, 12.2], [-8, 12.2]].forEach(([x, z]) => tree(x, z, .8, 'pink'));
  const LG = {};
  function lampPost(x, z) { LAMPSP.push([x, 1.5, z]); const g = new Group(); g.position.set(x, 0, z); scene.add(g); { const wd = '#94704f', ad = (k, q, m) => { const e = new Mesh(LG[k] || (LG[k] = q()), m); e.castShadow = e.receiveShadow = true; g.add(e); return e; };
      ad('b', () => lathe([[.4, -.02], [.41, .06], [.37, .12], [.24, .15], [.22, .24], [.02, .26]], 16, 5), lam('#ab9b80')); ad('p', () => lathe([[.15, .2], [.115, .5], [.105, .85], [.14, 1.12]], 10), lam(wd));
      ad('t', () => lathe([[.02, 1.1], [.34, 1.1], [.41, 1.15], [.4, 1.22], [.32, 1.25], [.02, 1.25]], 20, 5), lam(wd));
      ad('l', () => lathe([[.3, 1.22], [.35, 1.36], [.365, 1.58], [.35, 1.8], [.3, 1.94]], 16, 5), emis('#ffe0a6'));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.042, .042, .72, wd, sx * .31, 1.58, sz * .31, g, 7);
      ad('h', () => mergeGeometries([1.44, 1.72].map(y => { const t = new TorusGeometry(.36, .02, 5, 20); t.rotateX(Math.PI / 2); const p = t.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), r = Math.hypot(X, Z), k = 1 / Math.pow(Math.pow(Math.abs(X / r), 5) + Math.pow(Math.abs(Z / r), 5), .2); p.setXYZ(i, X * k, p.getY(i) + y, Z * k); } return t; })), lam(wd)).castShadow = false;
      ad('r', () => lathe([[.02, 1.95], [.4, 1.93], [.55, 1.9], [.58, 1.96], [.5, 2.03], [.3, 2.15], [.12, 2.3], [.02, 2.32]], 24, 4), lam(new Color('#b85b42').getHex())); sph(.08, wd, 0, 2.35, 0, g); }
    glowS(0, 1.55, 0, 2.6, g); const pool = new Mesh(new CircleGeometry(3, 20), new MeshBasicMaterial({ map: GLOW, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); pool.rotation.x = -Math.PI / 2; pool.position.y = .08; pool.renderOrder = 3; pool.frustumCulled = false; pool.userData.pool = 1; g.add(pool); lamps.push(pool); pool.userData.k = .35; solids.push([x - .2, z - .2, x + .2, z + .2]); }
  for (const [x, z] of [[-6.2, 6.2], [6.2, 6.2], [-6.2, -6.2], [6.2, -6.2], [-20, 2.6], [20, 2.6], [-20, -2.6], [20, -2.6], [-31, 2.6], [31, -2.6], [-12, -15.4], [12, -15.4], [-12, 18.6], [12, 18.6], [2.6, -12], [-2.6, 11], [44, 2.6], [55, -2.6], [48, -15.4], [48, 18.6]]) lampPost(x, z);
  function bench(x, z, ry, y = 0) { const g = new Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); for (let i = 0; i < 3; i++) box(2.1, .1, .17, i % 2 ? '#c0905f' : '#b5834f', 0, .5, -.19 + i * .2, g); for (let i = 0; i < 2; i++) box(2.1, .19, .08, i ? '#c0905f' : '#b5834f', 0, .8 + i * .24, -.3, g); for (const sx of [-.85, .85]) { box(.14, .46, .5, '#8a6040', sx, .23, 0, g); box(.12, .66, .12, '#8a6040', sx, .82, -.34, g); } const rot = Math.abs(Math.sin(ry)) > .7, hx = rot ? .4 : 1, hz = rot ? 1 : .4; solids.push([x - hx, z - hz, x + hx, z + hz]); seatAt(g, -.5, .02, .56, 'sit', -.5, .85); seatAt(g, .5, .02, .56, 'sit', .5, .85); return g; }
  bench(0, 6.9, Math.PI); bench(0, -6.9, 0); bench(-6.9, 0, Math.PI / 2); bench(6.9, 0, -Math.PI / 2);
  /* 布告欄 */
  const notice = new Group(); notice.position.set(6.5, 0, -3.45); notice.rotation.y = -Math.PI / 4; scene.add(notice);
  {
    for(const u of [-1.16,1.16]) box(.16,2.38,.16,'#69412d',u,1.19,0,notice);
    const t=ctex(768,448,(x,w,h)=>{
      x.fillStyle='#81472a'; x.fillRect(0,0,w,h);
      x.fillStyle='#e0ab70'; x.fillRect(15,15,w-30,h-30);
      x.fillStyle='#56301e';x.font='900 58px '+FONT;x.textAlign='center';x.fillText('✦ 布告欄 ✦',384,90);
      ['#fff2b5','#ffd8cf','#daf3df'].forEach((color,i)=>{
        x.save();x.translate(159+i*225,248);x.rotate([-.09,.05,-.04][i]);
        x.fillStyle='#a56942';x.fillRect(-91,-111,190,244);
        x.fillStyle=color;x.fillRect(-95,-120,190,244);
        x.fillStyle='#915f42';for(let j=0;j<4;j++)x.fillRect(-68,-50+j*35,j===3?78:136,7);
        x.fillStyle='#b43d27';x.beginPath();x.arc(0,-97,13,0,Math.PI*2);x.fill();x.restore();
      });
    });
    const wood=lam('#713e26');
    const b=new Mesh(new BoxGeometry(2.8,1.63,.16),[wood,wood,wood,wood,new MeshBasicMaterial({map:t}),wood]);
    b.position.set(0,1.65,.14);b.castShadow=true;notice.add(b);
    /* 斜放的板子用一排密的小圓擋路：以前用方塊排成階梯，跟花圃夾角會把人勾住（2027/01/01） */
    for(let i=-10;i<=10;i++)solidC.push([6.5+i*.1,-3.45+i*.1,.24]);
  }
  // Cherry walk, hill lane and the east promenade.
  for(const [x,z] of [[-68,-3],[-56,-3],[-52.7,-3],[-42,-3],[-68,3],[-56,3],[-42,3],[-57,-13],[-62,12],[-70,-30],[-58,-30],[-43,-30],[-31,-31],[-15,-31],[14,-31],[31,-31],[41,-31],[56,-31],[67,-31],[78,-31],[66,-12],[80,-12],[80,5],[70,12],[76,12],[-31,6],[31,-8],[-31,-8]]) tree(x,z,1.02,x<0?'pink':'green');
  for(const [x,z] of [[-70,2.8],[-54,2.8],[-40,-2.8],[-60,-32],[-18,-32],[18,-32],[54,-32],[80,-3],[69,3]])lampPost(x,z);
  for(const [x,z] of [[-61,3],[-43,-3],[-15,-38],[42,-38],[71,3],[78,3],[42,-13],[-53,-13]]){
    bench(x,z,z===3?Math.PI:0);flowerBed(x+2.2,z,0);solidC.push([x+2.2,z,.66]);
  }
  /* 海邊：遮陽傘、躺椅、碼頭、小船 */
  function umbrella(x, z, c) { KEEP.push([x, z, 2.2]); const g = new Group(); g.position.set(x, H(x, z), z); scene.add(g); cyl(.05, .05, 2.4, '#f4efe2', 0, 1.2, 0, g, 6); const top = new Mesh(new ConeGeometry(1.5, .7, 12), lam(c, { flatShading: true })); top.position.y = 2.5; top.castShadow = true; g.add(top); const st = new Mesh(new ConeGeometry(1.52, .7, 12, 1, true, 0, Math.PI / 6), lam('#ffffff', { side: DoubleSide })); for (let i = 0; i < 6; i++) { const q = st.clone(); q.rotation.y = i * Math.PI / 3; q.position.y = 2.5; g.add(q); } }
  function lounger(x, z, c) { KEEP.push([x, z, 1.5]); const g = new Group(); g.position.set(x, H(x, z), z); scene.add(g); box(.7, .12, 1.8, c, 0, .35, 0, g); const bk = box(.7, .1, .8, c, 0, .6, -.85, g); bk.rotation.x = .6; for (const sx of [-.3, .3]) for (const sz of [-.7, .7]) box(.05, .3, .05, '#f4efe2', sx, .15, sz, g); seatAt(g, 0, .8, .42, 'lie', .85, .3); }
  umbrella(-18, 28, '#6b8fa3'); lounger(-16.2, 28.4, '#a9d1c3'); lounger(-19.6, 28.8, '#f0c3c0'); umbrella(-4, 30, '#cf7a5c'); lounger(-2.2, 30.2, '#f0d793'); umbrella(22, 29, '#8aa578'); lounger(23.8, 29.3, '#f0c3c0'); umbrella(-30, 27, '#e3c069');
  const beachSites = [];
  beach({scene,Group,H,box,cyl,sph,glowS,winMat,KEEP:beachSites,solidC});
  { const pier = new Group(); pier.position.set(10, 0, IZ + 6); scene.add(pier); box(3, .3, 16, '#b8824a', 0, .15, 6, pier); for (let i = 0; i < 6; i++) for (const sx of [-1.4, 1.4]) cyl(.15, .15, 1.6, '#8a5a34', sx, -.5, -1 + i * 3, pier, 8); for (let i = 0; i < 16; i++) box(3, .02, .05, '#8a5a34', 0, .31, -1.8 + i, pier, false);
    boatG=sailboat(); boatG.position.set(14,WL,IZ+17); scene.add(boatG);
    for(const d of [-1.45,0,1.45])solidC.push([14+.22*d,IZ+17+d,d ? .74 : 1.01]);
  }
  const NT = newTown({ root, scene, H, box, cyl, sph, glowS, winMat, emis, leafy, bloom, lam, footStones, tileGable, houseTex, signTex, ctex, buildHouse, collectStatic, solids, solidC, KEEP, seatAt, SEATS, walls, HW, HD, FONT });   /* 2026/12/31 加蓋（newtown.js） */
  /* 鄰居家、店、小賣部跨棟合併（御覽版：省下大量繪製次數）；點擊改用看不見的外框盒 */
  const PROXY = [];
  // 林間民宅只做外景，沿用原本的屋型，不綁定不存在的居民。
  for (const [i,h] of CABINS.entries()) {
    const {x,y,z,wall,roofC,name} = h;
    const g = buildHouse({wall,roofC,roof:i===3?'hip':'gable',door:'grid',
      doorC:'#6b3f1f',win:i%2?'shoji':'square',porch:0,fence:'none',
      garden:i%2?'flower':'pots'},name);
    g.position.set(x,y,z);
    scene.add(g);walls.add('c'+i,g);
    KEEP.push([x,z+1,7.5]);
    solids.push([x-HW/2-.2,z-.8-HD/2,x+HW/2+.2,z-.4+HD/2]);
    const trim = '#ead4ab';
    for (const angle of [Math.PI/2,-Math.PI/2,Math.PI]) {
      const panel = new Group();
      panel.rotation.y = angle;
      panel.position.set(0,1.95,-.6);
      g.add(panel);
      const depth = (angle===Math.PI ? HD : HW)/2;
      box(1.42,1.08,.09,trim,0,0,depth,panel);
      box(1.28,.94,.05,winMat('#a5c7cc','#ffda99'),0,0,depth+.06,panel);
      box(.06,.96,.05,trim,0,0,depth+.1,panel);
      box(1.32,.06,.05,trim,0,.1,depth+.1,panel);
      for (const side of [-1,1]) {
        box(.32,1.08,.08,'#47685d',side*.89,0,depth+.02,panel);
        for (let slat=-2;slat<=2;slat++)
          box(.26,.105,.04,'#71978a',side*.89,slat*.18,depth+.078,panel,false);
      }
      box(1.6,.1,.32,'#865938',0,-.56,depth+.11,panel);
    }
    if (i!==3) {
      box(.53,1.7,.55,'#98654c',1.52,4.33,-1.4,g);
      box(.65,.16,.67,'#714939',1.52,5.18,-1.4,g);
    }
    for (let j=0;j<6;j++)
      box(.93+.12*Math.cos(j),.06,.51,j%2?'#bcab92':'#cbbca2',.16*Math.sin(j*1.6),.02,2.48+j*.69,g,false).rotation.y=.085*Math.cos(j*2);
    bench(x-3.95,z+3.1,Math.PI/2,y);
  }
  function pickProxy(g, ud) { g.updateMatrixWorld(true); const bb = new Box3().setFromObject(g), sz = bb.getSize(new Vector3()), c = bb.getCenter(new Vector3()); g.traverse(m => { delete m.userData.house; delete m.userData.shop; delete m.userData.stall; });
    if (!ud.house && !ud.shop && !ud.stall) return; const px = new Mesh(new BoxGeometry(sz.x, sz.y, sz.z), new MeshBasicMaterial()); px.visible = false; px.position.copy(c); px.userData = Object.assign({ keep: 1 }, ud); scene.add(px); PROXY.push(px); }
  scene.children.forEach(c => { if (c.userData.shopG) walls.add('s' + c.position.x + ',' + c.position.z, c); });
  const haven = harbor({H,WL,bench,seats:SEATS,box,cyl,sph,glowS,winMat,solidC,sound:cb.sound});
  /* 其他不會動的零件（路緣、路燈、樹幹、長椅、花壇、海邊、碼頭、噴水池石台）：依材質＋區塊合併 */
  { const skip = new Set([boatG, notice, ...water, ...lamps, ...sway.map(q => q[0])]); houseObjs.forEach(h => { if (h.own) skip.add(h.g); else { if (h.pivot) skip.add(h.pivot); pickProxy(h.g, { house: h }); } }); scene.children.slice().forEach(c => { if (c.userData.shopG) { const u = {stall:c.userData.counter}; c.traverse(m => { if (m.userData.shop) u.shop = m.userData.shop; if (m.userData.stall) u.stall = 1; }); pickProxy(c, u); } });
    const ms = []; for (const c of scene.children.slice()) collectStatic(c, skip, ms); const wp = new Vector3();
    const BLK = 64, BL2 = 128;   /* 有貼圖的三角形少，切大塊省次數 */   /* 2026/12/26 原本 24 格一塊：鏡頭放低後一次看到十幾塊，每塊每種材質都要畫一次；放大後多畫的三角形很少 */
    const plain = ms.filter(isPlain), rest = ms.filter(m => !plain.includes(m));
    colorMerge(scene, plain, m => { m.getWorldPosition(wp); return Math.floor(wp.x / BLK) + ',' + Math.floor(wp.z / BLK); }, true);
    mergeStatic(scene, rest, m => { m.getWorldPosition(wp); return matKey(m) + '@' + Math.floor(wp.x / BL2) + ',' + Math.floor(wp.z / BL2); }); }
  /* 碼頭範圍可以走 */
  const PIER = [8.5, IZ + 4, 11.5, IZ + 19];
  let Q = null;   /* 島上的小故事（quests.js），只有自己的島才有 */

  const WIND = { value: 0 };
  // One animated particle batch. Keep the other districts clear.
  const pollen = new Float32BufferAttribute(new Float32Array(96*3),3);
  const pg = new BufferGeometry();pg.setAttribute('position',pollen);
  const petalTex=ctex(32,32,c=>{c.fillStyle='#fff';c.beginPath();c.ellipse(16,16,8,14,.67,0,Math.PI*2);c.fill()});
  const petals=new Points(pg,new PointsMaterial({size:.2,color:'#ffaccb',transparent:true,depthWrite:false,map:petalTex}));
  petals.frustumCulled=false;scene.add(petals);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ───────── 新環境（御覽版）：地形、海、天空、植物都在 env.js ───────── */
  const LOTS = [];   // 房子、店的前院、碼頭：不長草、不種東西
  houseObjs.forEach(h => { const sg = h.f === 2 ? -1 : 1, za = h.z - sg * 3.4, zb = h.z + sg * 5.2; LOTS.push([h.x - HW / 2 - 1.6, Math.min(za, zb), h.x + HW / 2 + 1.6, Math.max(za, zb)]); });
  SHOPS.forEach(s => LOTS.push([s.x - 3.9, s.z - 3.3, s.x + 3.9, s.z + 4.4]));
  LOTS.push([FASHION.x-3,FASHION.z-3.3,FASHION.x+3,FASHION.z+4.4],[MUSEUM.x-4,MUSEUM.z-3.3,MUSEUM.x+4,MUSEUM.z+4.9],[STALL.x - 3, STALL.z - 3.3, STALL.x + 3, STALL.z + 2.2], [PIER[0] - .6, PIER[1] - 3, PIER[2] + .6, PIER[3] + 1], [43.5, 1.5, 54.5, 14.5], [64, -1, 67, 5]);
  LOTS.push(...NT.lots);
  KEEP.push(...FBS, [6.5, -3.45, 1.4], [...TOWER, 7]);
  const onRoad = (x, z, m) => { for (const [x1, z1, x2, z2] of ROADS) { if (x > Math.min(x1, x2) - RW2 - .3 - m && x < Math.max(x1, x2) + RW2 + .3 + m && z > Math.min(z1, z2) - RW2 - .3 - m && z < Math.max(z1, z2) + RW2 + .3 + m) return true; } return false; };
  function townFree(x, z, m) { if (onRoad(x, z, m)) return false; if (Math.hypot(x, z) < PLAZA_R + .6 + m) return false; for (const b of LOTS) if (x > b[0] - m && x < b[2] + m && z > b[1] - m && z < b[3] + m) return false; for (const b of solids) if (x > b[0] - m && x < b[2] + m && z > b[1] - m && z < b[3] + m) return false; for (const c of solidC) if (Math.hypot(x - c[0], z - c[1]) < c[2] + m) return false; for (const c of beachSites) if (Math.hypot(x-c[0],z-c[1]) < c[2]+m) return false; for (const c of KEEP) if (Math.hypot(x - c[0], z - c[1]) < c[2] + m) return false; return true; }
  /* 手機記憶體不夠時，常常是整個網頁直接被關掉，連 webglcontextlost 都不會來，下次又用同樣的畫質再當一次（2026/12/24）。
     在島上時留一個記號，正常離開或切到背景就拿掉；進島時發現記號還在＝上次是突然被關掉，這次從低畫質開始 */
  const runMark = on => { try { if (on) localStorage.setItem('h3run', String(Date.now())); else localStorage.removeItem('h3run'); } catch (_) { } };
  let hushOutside=()=>{};
  const onRun = e => {
    const hidden=e.type==='pagehide'||document.hidden||S.dead||S.indoors;
    haven.quiet(hidden);if(hidden)hushOutside();
    runMark(!hidden);
  };
  try { if (Date.now() - (+localStorage.getItem('h3run') || 0) < 7 * 864e5) { localStorage.setItem('h3lost', String(Date.now())); localStorage.removeItem('h3qm'); } } catch (_) { }
  runMark(!document.hidden); document.addEventListener('visibilitychange', onRun); window.addEventListener('pagehide', onRun); window.addEventListener('pageshow', onRun);
  const env = makeEnv({ renderer, scene, camera, mobile, townFree, keepOut: KEEP, beachSites, streetTrees: STREET, roads: ROADS, lampSpots: LAMPSP });
  const budget = createFrameBudget(env);
  budget.onDetail(env.setDetailPressure);
  const quality = { onDetail: budget.onDetail, stats: budget.stats };
  const walks=sceneryWalk({parent:env.terrain,H,solidC,seats:SEATS,glowS});
  EMIS.push(starTower({parent:env.terrain,H,solidC,seats:SEATS,glowS,emis}));
  const distantBoat=sailboat();
  distantBoat.scale.setScalar(.87);
  env.terrain.add(distantBoat);
  const updateVillageHomes = villageHomes({parent:env.terrain,H,colliders:env.colliders,walls,buildHouse,glowS,box,cyl,sph,winMat,bloom});
  for (const c of env.colliders) solidC.push(c);
  const campAt = campPlace({ scene, H, SEATS, solidC });   /* 西灘營火：座位和漂流木 */

  /* ───────── 人 ───────── */
  /* 3D 角色：面向走路的方向（停下來保持原本方向；聊天時面向對方），身高跟原本立牌一樣 */
  const stride = { phase: 0, time: -1 };
  function chibiStep(p, dt, t, look) {
    if (p.lx !== undefined) { const dx = p.x - p.lx, dz = p.z - p.lz; if (dx * dx + dz * dz > 1e-6) p.hd2 = Math.atan2(dx, dz); p.gd = Math.hypot(dx, dz) / (p.h * .9); }
    p.lx = p.x; p.lz = p.z;
    if (look && look !== p) p.hd2 = Math.atan2(look.x - p.x, look.z - p.z);
    if (p.hd2 !== undefined) { let d = p.hd2 - p.hd; d = Math.atan2(Math.sin(d), Math.cos(d)); p.hd += d * Math.min(1, dt * (p === me && S.lookMe ? 3.5 : 12)); }
    if (p.ch.resident) {
      p.fishing = !!p.rod || !!(p.guest && p.stay && !p.sit && !p.camp);
      p.greeting = !p.converse && p.act!=='chat' && !p.moving && !p.sit && !p.fishing && Math.hypot(p.x-me.x,p.z-me.z)<2.4;
      if (p.greeting) p.hd2 = Math.atan2(me.x-p.x,me.z-p.z);
      if (p.fishing) p.hd2 = (p.rod ? -1 : p.face)*Math.PI/2;
      if (p.sit) p.hd = p.hd2 = Math.atan2(...p.sitF);
    }
    if(p===me&&outing.flying&&!outing.sailing)p.hd=p.hd2=Math.atan2(me.x-(me.prevFlightX??me.x),Math.max(.03,me.z-(me.prevFlightZ??me.z)));
    if (p === me && S.lookMe) p.hd2 = S.lookMe.a;
    if(p.climbing)p.hd=p.hd2=p.climbAngle;
    if (p.pose) { p.hd = p.hd2 = p.poseHd; }
    if (!(p.wv > 0)) p.wL = null; else if (p.wL == null) p.wL = -Math.cos(p.hd) * (camPos.x - p.x) + Math.sin(p.hd) * (camPos.z - p.z) < 0;   /* 揮靠鏡頭的那隻手，才不會被頭擋住 */
    p.m.rotation.order = 'YXZ'; p.m.rotation.y = p.hd; p.m.rotation.x = p.pose === 'lie' ? -Math.PI / 2 : 0; p.m.scale.setScalar(p.h * .9); p.ch.update(p.moving, p.ph * .5, t, { d: p.gd, swim:p.swim, stroke:p.stroke, climb:p.climbing,grip:p.grip,incline:p.incline,dive:p.diving, sit: p.pose === 'sit', lie: p.pose === 'lie', hold: p.hold || p.can, can: p.can, joy: p.joy > 0, stride: p === me ? stride : null, run: p === me ? S.fastK : undefined, air: p.air, wave: p.wv, waveL: p.wL });
    if (p.sq) { const s = p.h * .9; p.m.scale.set(s * (1 + p.sq * .5), s * (1 - p.sq), s * (1 + p.sq * .5)); }
    const op = p.mat.opacity, tr = op < .999; if (p.mat.transparent !== tr) { p.mat.transparent = tr; p.mat.depthWrite = !tr; p.mat.needsUpdate = true; }
  }
  const people = []; const PS = 1.15, NPCK = 1.22;   /* 角色大小：手機、電腦同一比例 */
  const shadowT = ctex(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  function nameTex(name, kind) { return ctex(512, 112, (x, w, h) => { x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 52; x.font = `900 ${fs}px ${FONT}`; const s = String(name || '').slice(0, 16); while (x.measureText(s).width > w - 80 && fs > 22) { fs -= 2; x.font = `900 ${fs}px ${FONT}`; } const tw = Math.min(w - 12, x.measureText(s).width + 56); x.fillStyle = kind === 'me' ? '#ffffffee' : '#2a2a48e0'; x.strokeStyle = kind === 'me' ? '#3a2a1a' : '#c8c0ff'; x.lineWidth = 7; rrect(x, (w - tw) / 2, 14, tw, h - 28, (h - 28) / 2); x.fill(); x.stroke(); x.fillStyle = kind === 'me' ? '#3a2a1a' : '#fff3d6'; x.fillText(s, w / 2, h / 2 + 2); }); }
  const bubT = ctex(128, 112, (x) => { x.strokeStyle = '#2a1810'; x.lineWidth = 6; x.lineJoin = 'round'; x.fillStyle = '#ffffff'; rrect(x, 12, 8, 104, 66, 24); x.fill(); x.stroke(); x.beginPath(); x.moveTo(44, 72); x.lineTo(34, 100); x.lineTo(66, 74); x.closePath(); x.fill(); x.stroke(); x.fillRect(46, 68, 18, 8); x.fillStyle = '#2a1810'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(40 + i * 24, 42, 6, 0, 7); x.fill(); } });
  const S0dead = () => S.dead;
  /* 2D 立牌（沒有 3D 角色、或 3D 角色載入失敗時用） */
  function bill(p, src) { const geo = new PlaneGeometry(1, 1); geo.translate(0, .5, 0); const mat = new MeshBasicMaterial({ transparent: true, alphaTest: .04, color: 0xffffff }); legMat(mat, p); const m = new Mesh(geo, mat); p.grp.add(m); p.m = m; p.mat = mat; p.ch = null; p.ar = .8; p.w = p.h * .8;
    (p.look ? lookLoader(p.look) : f => loadTex(src, f))(t => { if (S0dead()) { t.dispose(); return; } mat.map = t; legLoad(p, t.image, p.look ? 'staff' + p.look.b : src); mat.needsUpdate = true; p.ar = t.image.width / t.image.height; p.w = p.h * p.ar; }); }
  /* 換成某一組捏好的角色（捏角色存檔後即時換） */
  function setAv(p, av, seed) {
    const rev = p.lookRev = (p.lookRev || 0) + 1;
    const A = makeAvatar(av, { seed }); const old = p.ch && p.ch.dispose ? p.ch : null;
    const put = () => { if (p.gone || S0dead() || rev !== p.lookRev) { A.dispose(); return; } if (old) { p.grp.remove(old.root); old.dispose(); } else if (p.m && p.m !== A.root) { p.grp.remove(p.m); } p.grp.add(A.root); p.m = A.root; p.mat = A.mat; p.ch = A; p.ar = .5; p.w = p.h * .5; };
    if (!p.m) { p.grp.add(A.root); p.m = A.root; p.mat = A.mat; p.ch = A; }
    A.root.visible = false; A.ready.then(() => env.prepMats(A.root, 1, false)).catch(e => { if (!A.ok) throw e; }).then(() => { A.root.visible = true; if (p.ch !== A) put(); }).catch(() => { if (p.ch === A) { p.grp.remove(A.root); bill(p, p.src); } });
    return A;
  }
  /* 圖的下緣往上 1/5 是腳；往上是拉長的身體和頭 */
  const castT = ctex(96, 160, (x, w, h) => { x.filter = 'blur(3px)'; const fy = h * .8; x.globalAlpha = 1; x.fillStyle = 'rgba(34,38,30,1)'; x.beginPath(); x.roundRect(33, fy - 66, 30, 68, 14); x.fill(); x.beginPath(); x.ellipse(48, fy - 78, 24, 26, 0, 0, 7); x.fill(); x.filter = 'none'; x.globalCompositeOperation = 'destination-in'; x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; x.filter = 'blur(6px)'; x.fillStyle = 'rgba(26,28,22,.72)'; x.beginPath(); x.ellipse(48, fy, 21, 11, 0, 0, 7); x.fill(); x.filter = 'none'; });
  const castG = new PlaneGeometry(1, 1).translate(0, .3, 0);
  /* 白天順著太陽拉長；晚上固定短影，兩盞燈之間才不會跳邊（M02 共識） */
  function castStep(p) { const s = p.sh; if (!s.visible) return; const L = env.sun, a = L.position.x - L.target.position.x, b = L.position.z - L.target.position.z, c = L.position.y - L.target.position.y, q = Math.hypot(a, b); s.rotation.z = Math.atan2(a, b); s.scale.set(p.h * .82, p.h * 1.3 * (.42 + (clamp(q / Math.max(c, .01), .5, .85) - .42) * (1 - clamp(env.night * 2, 0, 1))), 1); }
  function mkPerson(src, h, opt) {
    opt = opt || {}; const grp = new Group(); scene.add(grp);
    const ck = CHIBI_ON && specKey(src);
    if (opt.bubble) h *= NPCK;   /* 2026/12/01 作者：其他人物看起來太小 */
    var p = { grp, m: null, mat: null, h0: h, h: h * PS, ar: .8, w: h * PS * .8, x: 0, z: 0, y: 0, face: 1, ph: Math.random() * 7, moving: false, hd: Math.random() * 6.28, src, look: opt.look || null };
    const spec = opt.look ? guestStyle(opt.look) : styles[opt.resident];
    p.h = opt.look ? TALL.guest : spec ? tall(spec) : 'av' in opt ? TALL.me : p.h; p.w = p.h * .8;   /* 身高表在 residents.js，大家同一個標準 */
    if (spec) {
      p.m = new Group(); p.mat = {opacity:1}; grp.add(p.m);
      resident(spec,p).then(ch => {
        if (S0dead()) { ch.dispose(); return; }
        grp.remove(p.m); grp.add(ch.root);
        Object.assign(p,{m:ch.root,mat:ch.mat,ch});
      }).catch(err => {
        if (S0dead()) return;
        console.warn('島民模型載入失敗',err);
        grp.remove(p.m); bill(p,src);
        if (p.sit) sitOn2D(p,p.sitY,Math.atan2(...p.sitF));
      });
    } else if (AV_ON && 'av' in opt) setAv(p, opt.av, opt.seed);   /* 捏的 3D 角色（avatar.js）；opt.av 沒存過就用種子隨機 */
    else if (ck) {   /* 3D Q 版角色（chibi.js）；p.m 是角色本體、p.mat 是它的材質（淡出用） */
      const ch = makeChibi(ck); grp.add(ch.root); Object.assign(p, { m: ch.root, mat: ch.mat, ch, ar: .62, w: h * PS * .62 });
    } else bill(p, src);
const sh = new Mesh(castG, new MeshBasicMaterial({ map: castT, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; scene.add(sh); p.sh = sh;
    if (opt.name) { const nt = new Sprite(new SpriteMaterial({ map: nameTex(opt.name, opt.nk), transparent: true, depthTest: false })); nt.renderOrder = 30; nt.scale.set(2.2, .48, 1); scene.add(nt); p.tag = nt; }
    if (opt.bubble) { const bs = new Sprite(new SpriteMaterial({ map: bubT, transparent: true, depthWrite: false })); bs.scale.set(.85, .74, 1); scene.add(bs); p.bub = bs; }
    people.push(p); return p;
  }
  const me = mkPerson(o.me.src, 1.5, Object.assign({ name: o.me.name || '我', nk: 'me' }, AV_ON ? { av: own ? (D.av || null) : (o.me.av || null), seed: 'me:' + (o.me.name || '') } : {})); let S0yaw = .16;
  if (o.spawn === 'door' && myHouse) { me.x = myHouse.face.x; me.z = myHouse.face.z - myHouse.inw * .9; } else if (o.spawn === 'front' && myHouse) { me.x = myHouse.face.x + .8; me.z = myHouse.face.z - myHouse.inw * 1.9; S0yaw = myHouse.f === 2 ? Math.PI : 0; } else if (o.spawn === 'shop') { me.x = SHOPS[0].face.x; me.z = SHOPS[0].face.z + .9; } else { me.x = 0; me.z = 12.4; }

  /* ───────── 碰撞、找路 ───────── */
  function inIsland(x, z) { if (Q && Q.deck(x, z)) return true; if (x >= PIER[0] && x <= PIER[2] && z >= PIER[1] && z <= PIER[3]) return true; if (x < BOUNDS.x0 + 1 || x > BOUNDS.x1 - 1 || z < BOUNDS.z0 + 1 || z > BOUNDS.z1 - 1) return false; return H(x, z) > WL + .12; }
  /* 圓形障礙物分桶（森林、岩石多了，每一步不用全部檢查一次） */
  const BK = 8, bucket = new Map(), bkey = (i, j) => i * 10007 + j;
  for (const c of solidC) { const r = c[2] + 1; for (let i = Math.floor((c[0] - r) / BK); i <= Math.floor((c[0] + r) / BK); i++) for (let j = Math.floor((c[1] - r) / BK); j <= Math.floor((c[1] + r) / BK); j++) { const k = bkey(i, j); if (!bucket.has(k)) bucket.set(k, []); bucket.get(k).push(c); } }
  /* 走路撞到東西就沿著邊滑過去（2026/12/24 作者：搖桿走的時候會卡住）。
     圓的（花圃、樹、噴水池）順著外圍繞；小東西（路燈、布告欄、長椅）看哪一側近就從哪一側繞；整面牆才停下來，斜著推會沿牆滑。
     選了哪一側會記 0.4 秒，才不會左右抖。 */
  function updateSwimmer(p,dt,t){
    const level=env.water.position.y+.02;
    p.depth=coastRange(p.x,p.z)&&!p.pose ? Math.max(0,level-p.y) : 0;
    p.swim=p.depth>(p.swim?1.06:1.15);
    if(!p.swim)p.lift=0;
    if(p.swim){
      p.lift=((p.lift||0)+((p.moving ? .13 : 0)-(p.lift||0))*Math.min(1,dt*7));
      p.y=Math.max(p.y,level-1.14+p.lift+.04*Math.sin(t*3));
      p.stroke=(p.stroke||0)+dt*(p.moving?5.5:2.6);
    }
  }
  const waterTrail=wake(scene,WL);
  function slide(mx, mz) {
    const L = Math.hypot(mx, mz); if (L < 1e-6) return false; const ux = mx / L, uz = mz / L, R = .3, free = (x, z) => !blocked(x, z, R, true), go = (x, z) => { me.x = x; me.z = z; return true; };
    if (free(me.x + mx, me.z + mz)) return go(me.x + mx, me.z + mz);
    if (S.t > (me.sideT || 0)) me.side = 0;
    const turn = (sides, lo, far = 2.41) => { for (let a = .2; a <= far; a += .2) for (const q of sides) { const c = Math.cos(a * q), n = Math.sin(a * q), k = Math.max(lo, c), x = me.x + (mx * c - mz * n) * k, z = me.z + (mx * n + mz * c) * k; if (free(x, z)) { me.side = q; me.sideT = S.t + .4; return go(x, z); } } return false; };
    const both = me.side ? [me.side, -me.side] : [1, -1], px = me.x + mx, pz = me.z + mz;
    const hit = solids.filter(b => px > b[0] - R && px < b[2] + R && pz > b[1] - R && pz < b[3] + R);
    /* 已經選了一側就先把那一側找完（可以退得更後面），才不會卡在兩個東西的夾角裡左右來回（2027/01/01 花圃和公告板） */
    if (!hit.length) { const lo = inIsland(px, pz) ? .55 : .25; return me.side && turn([me.side], lo, 2.81) || turn(both, lo); }
    /* 往兩側各找 2 格，前面有路就繞 */
    for (let d = .2; d <= 2; d += .2) for (const q of both) { const x = me.x - uz * q * d, z = me.z + ux * q * d; if (free(x, z) && free(x + ux * .5, z + uz * .5) && free(x + ux, z + uz) && turn([q], .6)) return true; }
    if (hit.every(b => Math.max(b[2] - b[0], b[3] - b[1]) < 3.5) && turn(both, .55)) return true;
    if (Math.abs(mx) > .15 * L && free(me.x + mx, me.z)) return go(me.x + mx, me.z);
    if (Math.abs(mz) > .15 * L && free(me.x, me.z + mz)) return go(me.x, me.z + mz);
    return false;
  }
  function blocked(x, z, rad, player=false) {
    if(player && z>40){
      const pier=(x,z)=>(x>=PIER[0] && x<=PIER[2] && z<=PIER[3]) || !!Q?.onDeck(x,z);
      if(Q && x<PIER[0] && x>ARM.x0-rad){
        const repaired=Q.deck(ARM.x1,ARM.z0+.5);
        if(!repaired && z>ARM.z0-rad && z<ARM.z1+rad)return true;
        if(repaired && Math.abs(x-3.4)<4.5 && Math.abs(z-55.35)<1.72)return true;
      }
      if(pier(x,z)!==pier(me.x,me.z))return true;
    }
    if (!(player && coastRange(x,z)) && !inIsland(x, z)) return true; if (Q && Q.block(x, z, rad)) return true; for (const b of solids) if (x > b[0] - rad && x < b[2] + rad && z > b[1] - rad && z < b[3] + rad) return true; const L = bucket.get(bkey(Math.floor(x / BK), Math.floor(z / BK))); if (L) for (const c of L) if (Math.hypot(x - c[0], z - c[1]) < c[2] + rad) return true; return false; }
  const CELL = 1, GX0 = BOUNDS.x0, GZ0 = BOUNDS.z0, GW = BOUNDS.x1 - BOUNDS.x0, GH = BOUNDS.z1 - BOUNDS.z0;
  let grid = null;
  function buildGrid() { grid = new Uint8Array(GW * GH); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = blocked(GX0 + i + .5, GZ0 + j + .5, .35) ? 1 : 0; }
  buildGrid();
  function findPath(sx, sz, tx, tz) {
    const ci = x => Math.floor(x - GX0), cj = z => Math.floor(z - GZ0); let si = ci(sx), sj = cj(sz), ti = ci(tx), tj = cj(tz);
    if (ti < 0 || tj < 0 || ti >= GW || tj >= GH) return null;
    if (grid[tj * GW + ti]) { let best = null, bd = 1e9; for (let dj = -3; dj <= 3; dj++) for (let di = -3; di <= 3; di++) { const i = ti + di, j = tj + dj; if (i < 0 || j < 0 || i >= GW || j >= GH || grid[j * GW + i]) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = [i, j]; } } if (!best) return null; [ti, tj] = best; }
    const prev = new Int32Array(GW * GH).fill(-1), start = sj * GW + si, goal = tj * GW + ti; prev[start] = start; const q = [start]; let h = 0;
    while (h < q.length) { const c = q[h++]; if (c === goal) break; const i = c % GW, j = (c / GW) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue; const n = nj * GW + ni; if (prev[n] >= 0 || grid[n]) continue; if (di && dj && (grid[j * GW + ni] || grid[nj * GW + i])) continue; prev[n] = c; q.push(n); } }
    if (prev[goal] < 0) return null; const out = []; let c = goal; while (c !== start) { out.push([GX0 + (c % GW) + .5, GZ0 + ((c / GW) | 0) + .5]); c = prev[c]; } out.reverse();
    /* 拉直：能直走就跳過中間點 */
    const sm = []; let cx = sx, cz = sz, k = 0; while (k < out.length) { let far = k; for (let m = out.length - 1; m > k; m--) { if (clearLine(cx, cz, out[m][0], out[m][1])) { far = m; break; } } sm.push(out[far]); cx = out[far][0]; cz = out[far][1]; k = far + 1; }
    return sm;
  }
  function clearLine(x1, z1, x2, z2) { const d = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(d / .4); for (let i = 1; i <= n; i++) { const t = i / n; if (blocked(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, .3)) return false; } return true; }

  /* ───────── NPC：沿著道路散步 ───────── */
  const NODES = []; const nodeKey = {};
  function node(x, z) { const k = x + ',' + z; if (nodeKey[k] !== undefined) return nodeKey[k]; nodeKey[k] = NODES.length; NODES.push({ x, z, n: [] }); return NODES.length - 1; }
  { const xs = [-74,-63,-48,-36,-26,-15,0,15,26,36,48,60,74,84], zs = [-35,-18,0,16]; for (const z of zs) for (let i = 0; i < xs.length - 1; i++) { const a = node(xs[i], z), b = node(xs[i + 1], z); NODES[a].n.push(b); NODES[b].n.push(a); }
    for (const x of [-74,-36,36,60,84]) for (let i = 0; i < zs.length - 1; i++) { const a = node(x, zs[i]), b = node(x, zs[i + 1]); NODES[a].n.push(b); NODES[b].n.push(a); }
    const top = node(0, -28), north=node(0,-35); NODES[top].n.push(north); NODES[north].n.push(top); const mid = node(0, -18); NODES[top].n.push(mid); NODES[mid].n.push(top); const pn = node(0, -9.5), ps = node(0, 9.5); for (const [a, b] of [[mid, pn], [ps, node(0, 16)], [pn, node(-9.5, 0)], [pn, node(9.5, 0)], [ps, node(-9.5, 0)], [ps, node(9.5, 0)], [node(-9.5, 0), node(-15, 0)], [node(9.5, 0), node(15, 0)]]) { NODES[a].n.push(b); NODES[b].n.push(a); }
    /* 把被廣場切掉的 (0,0) 拿掉 */ const c = nodeKey['0,0']; if (c !== undefined) NODES[c].n.forEach(i => { NODES[i].n = NODES[i].n.filter(v => v !== c); }); if (c !== undefined) NODES[c].n = []; }
  const npcs = [];
  const RESIDENTS = HOUSES.filter(h => !h.own).map(h => h.npc);
  const crowd = makeCrowd(mobile), hourIn = new Date().getHours() + new Date().getMinutes() / 60;   /* 島上多少人：crowd.js */
  const pool = NPCS.filter(d => o.walk && o.walk[d.spr] && d.spr !== 'robot' && d.spr !== 'mob4' && !RESIDENTS.includes(d.spr)).sort(() => Math.random() - .5).slice(0, crowd.regulars(hourIn));
  pool.forEach(d => { const p = mkPerson(o.walk[d.spr], d.h, { bubble: 1, resident:d.spr }); p.d = d; p.sp = d.sp * .9; let ni; do { ni = Math.floor(Math.random() * NODES.length); } while (!NODES[ni].n.length); p.x = NODES[ni].x + rnd(-1, 1); p.z = NODES[ni].z + rnd(-1, 1); p.node = ni; p.state = 'idle'; p.t = rnd(0, 3); npcs.push(p); });
  /* 住戶：不在家的人真的站在他說的地方 */
  const today = () => String(cb.today ? cb.today() : Math.floor(Date.now() / 864e5));
  let G = null;
  const nbState = id => G && G.guest() === id ? { home: false, spot: ['你家門口', POT[0] - 1.2, POT[1] + .3], invite: false, pot: 1 } : neighborState(id, today(), new Date().getHours());
  const outP = {}; let nbSlot = '';
  function syncNeighbors() {
    const key = today() + ':' + (new Date().getHours() >> 1) + ':' + (G && G.guest()); if (key === nbSlot) return; nbSlot = key;
    RESIDENTS.forEach((id, i) => { const d = NPCS.find(n => n.spr === id); if (!d || !o.walk || !o.walk[id]) return; const st = nbState(id); let p = outP[id];
      if (!st.home) { if (!p) { p = outP[id] = mkPerson(o.walk[id], d.h, { bubble: 1, resident:id }); p.d = d; p.sp = 0; p.state = 'stay'; p.stay = 1; npcs.push(p); } p.x = st.spot[1] + (st.pot ? 0 : (i % 3 - 1) * 1.1); p.z = st.spot[2] + (st.pot ? 0 : (i % 2) * .8); p.pot = st.pot; if (st.pot) p.hd = p.hd2 = 1.8; p.gone = false; }
      else if (p) { p.gone = true; p.x = -999; p.z = -999; } });
  }
  syncNeighbors();
  /* 來訪的玩家（非即時）：散步、坐長椅、在碼頭釣魚 */
  const guests = [], usedLook = new Set(), rods = [];
  function addRod(p, dx) { const g = new Group(); const pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push([dx * (.25 + k * 1.75), 1.0 + k * 1.35 - k * k * .25, 0]); }
    for (let i = 0; i < 8; i++) { const a = new Vector3(...pts[i]), b = new Vector3(...pts[i + 1]), m = new Mesh(new CylinderGeometry(.034 - i * .0034, .038 - i * .0034, a.distanceTo(b) + .01, 6), lam(i < 1 ? '#3a2a20' : '#9a6a38')); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.add(m); }
    const tip = pts[8], fy = WL + .1 - .3, line = new Mesh(new CylinderGeometry(.008, .008, 1, 4), bas('#f4f1e6')); line.position.set(tip[0], (tip[1] + fy) / 2, 0); line.scale.y = tip[1] - fy; g.add(line);
    const fl = new Group(); fl.position.set(tip[0], fy, 0); g.add(fl); sph(.13, bas('#e8342a'), 0, 0, 0, fl); sph(.085, bas('#ffffff'), 0, .11, 0, fl); g.position.set(p.x, .3, p.z); scene.add(g); const r = { g, fl, fy, p }; rods.push(r); return r; }
  function unRod(r) { const i = rods.indexOf(r); if (i >= 0) rods.splice(i, 1); scene.remove(r.g); r.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
  shuffle(o.guests || []).slice(0, crowd.guests(hourIn)).forEach((q, i) => {
    const look = lookOf(q.id, usedLook), p = mkPerson('', 1.56, { name: q.name, nk: 'guest', look }); p.d = { spr: 'guest', name: q.name }; p.guest = q; p.sp = rnd(1, 1.5); p.state = 'idle'; p.t = rnd(0, 3);
    const seat = i % 4 === 1 ? SEATS.filter(z => z.k === 'sit' && !z.camp && !z.guest && !SEATS.some(y => y.guest && Math.hypot(y.x - z.x, y.z - z.z) < 1.6)).sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))[0] : null;   /* 廣場附近先坐，一張椅子只坐一位，另一邊留給玩家 */
    if (i === 0 && hourIn >= 6.5 && hourIn < 22.5) { const dx = -1; p.x = PIER[0] + .45; p.z = IZ + 12.4; p.state = 'stay'; p.stay = 1; p.gy = .3; p.face = dx; addRod(p, dx); }
    else if (seat) { seat.guest = p; p.townSeat = seat; p.x = seat.x; p.z = seat.z; p.state = 'stay'; p.stay = 1; p.gy = seat.y - p.h * .3; sitOn2D(p, seat.y, seat.hd); }
    else { const ni = spreadNode(NODES, guests, 2); p.node = ni; p.x = NODES[ni].x + rnd(-1.4, 1.4); p.z = NODES[ni].z + rnd(-1.4, 1.4); }
    guests.push(p); npcs.push(p); });
  function npcNext(p) { const nd = NODES[p.node]; if (!nd.n.length) return; const nx = nd.n[Math.floor(Math.random() * nd.n.length)]; p.node = nx; const t = NODES[nx]; p.tx = t.x + rnd(-1.2, 1.2); p.tz = t.z + rnd(-1.2, 1.2); p.state = 'walk'; }

  /* ───────── 介面 ───────── */
  const el = (tag, cls, html, par) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (par || root).appendChild(e); return e; };
  const ui = []; const U = e => { ui.push(e); return e; };
  const info = U(el('div', 'i3info'));
  const hud = U(el('div', 'i3hud'));
  const menu = U(el('div', 'czm'));
  const hint = U(el('div', 'h3hint'));
  const toastEl = U(el('div', 'h3toast'));
  const card = U(el('div', 'h3card'));
  const side = U(el('div', 'i3side'));   /* 要排在 card 後面：卡片打開時用 CSS 收起來 */
  const dia = U(el('div', 'i3dia' + (own ? ' has' : ''), `<button class="hd" type="button" data-i3="dia" aria-expanded="false">${ico('diary')}日記${ico('down')}</button><div class="bd"><div class="in"><div class="ls"></div><button class="all" type="button" data-i3="diaall">看整本 ›</button></div></div>`));
  const pan = U(el('div', 'i3pan'));
  const joyEl = U(el('div', 'i3joy', '<i></i>'));
  const TOUCH = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window;
  const joyRest = () => { if (S.dead) return; const r = cv.getBoundingClientRect(), rr = root.getBoundingClientRect(); joyEl.style.left = (r.left - rr.left + 110) + 'px'; joyEl.style.top = (r.bottom - rr.top - 110) + 'px'; joyEl.firstChild.style.transform = ''; joyEl.className = 'i3joy' + (TOUCH && S.mode === 'walk' ? ' rest' : ''); };
  /* 功能鍵（fkey.js）：先後是 拾取 → 門 → 任務、釣魚、種花 → 散步景點 → 和居民聊聊 → 椅子 → 布告欄，最多並排兩顆 */
  const pad = el('div', 'i3pad'), fk = fkeys(pad, 'i3'), pickBtn = fk('pick', 0), doorBtn = fk('door', 1), actBtn = fk('act', 2), seatBtn = fk('seat', 5), boardBtn = fk('board', 6);
  const board = townBoard(root,cb,own,o.demo,D);
  const atBoard = () => S.mode==='walk' && !S.ent && !S.seat && !S.avEd && book.hidden && !life?.busy && Math.hypot(me.x-6.5,me.z+3.45)<3;
  function readBoard(){if(atBoard()){closeCard();letGo();board.open(proj(notice.children[2].getWorldPosition(new Vector3())));}}
  function toast(s) { toastEl.textContent = s; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('on'), 2400); }
  const dock = U(el('div', 'i3dock')), jumpBtn = el('button', 'i3jump', '跳'); jumpBtn.type = 'button'; jumpBtn.dataset.i3 = 'jump'; jumpBtn.setAttribute('aria-label', '跳');
  /* 平常的鏡頭（2026/12/26 Harry「視角有點太高，看不到臉」，原本 .6／11 是從頭頂往下看）。別的地方要回到平常鏡頭一律用這個，不要另外寫數字 */
  const CAM0 = { p: .25, d: 9 };
  const S = { dead: false, mode: 'walk', yaw: S0yaw, yawT: S0yaw, pitch: CAM0.p, pitchT: CAM0.p, dist: CAM0.d, distT: CAM0.d, yv: 0, pv: 0, fast: false, fastK: 0, spd: 0, fp: FPPREF.v, fpK: +FPPREF.v, fpP: 0, tgt: null, keys: {}, t: 0, talk: null, last: performance.now(), hourOff: 0, cam: new Vector3(me.x, 1, me.z) };
  const PHASES = [[null, '現在'], [8, '早上'], [13, '中午'], [17.6, '傍晚'], [21, '夜晚']];
  let phaseI = 0;
  function hourNow() { if (PHASES[phaseI][0] !== null) return PHASES[phaseI][0]; const d = new Date(); return d.getHours() + d.getMinutes() / 60; }
  function hudBtns() {
    menu.classList.remove('on'); S.menu = false; side.innerHTML = '';
    dia.classList.toggle('ed', S.mode === 'edit'); if (S.mode === 'edit') { hud.innerHTML = `<button class="czb done" type="button" data-i3="done">${ico('done')}完成</button>`; return; }
    const k = (a, n, x) => `<button class="czk" type="button" data-i3="${a}"${x || ''}><i>${ico(a)}</i>${n}</button>`;
    hud.innerHTML = k('atlas', '地圖') + k('home', own ? '回家' : '他家') + k('shopin', own ? '我的店' : '他的店') + (own ? k('bag', '背包') : '') + k('menu', '選單', ' aria-expanded="false"');
    side.innerHTML = k('time', phaseI ? PHASES[phaseI][1] : '時間') + (own ? k('edit', '布置') : '') + k('fp', '視角', ` aria-pressed="${S.fp}"`);
  }
  /* 日記拉板 */
  function drawDia() { if (!own || !Q) return; const L = Q.now(), h = L.map(([t, x]) => `<b>${t}</b><p>${x}</p>`).join('') || '<p>現在沒有進行中的事～</p>'; if (dia._h !== h) { dia._h = h; dia.querySelector('.ls').innerHTML = h; } }
  function setDia(v) { S.dia = v; if (v) drawDia(); dia.classList.toggle('on', v); dia.querySelector('.in').inert = !v; dia.querySelector('.hd').setAttribute('aria-expanded', v); }
  { const hd = dia.querySelector('.hd'); let y0 = null; dia.querySelector('.in').inert = true;   /* 點一下開關；也可以真的往下拉開、往上推回去 */
    hd.addEventListener('pointerdown', e => { y0 = e.clientY; hd._drag = false; try { hd.setPointerCapture(e.pointerId); } catch (_) { } });
    hd.addEventListener('pointermove', e => { if (y0 === null || hd._drag) return; const d = e.clientY - y0; if (Math.abs(d) > 16) { hd._drag = true; setDia(d > 0); } });
    const end = () => { y0 = null; if (hd._drag) setTimeout(() => { hd._drag = false; }, 60); }; hd.addEventListener('pointerup', end); hd.addEventListener('pointercancel', end);
    const put = () => { dia.style.left = info.offsetLeft + info.offsetWidth + 10 + 'px'; }; if (window.ResizeObserver) new ResizeObserver(put).observe(info); window.addEventListener('resize', put); dia._off = () => window.removeEventListener('resize', put); setTimeout(put, 0); }
  /* 選單：只放偶爾才用的 */
  function drawMenu() { const b = (a, n, sub, on) => `<button type="button" data-i3="${a}" class="${on ? 'on' : ''}">${ico(a)}${n}${sub ? `<small>${sub}</small>` : ''}</button>`;
    menu.innerHTML = `<div class="g" style="grid-template-columns:repeat(${Math.min(4, 2 + (cb.stats ? 1 : 0) + (own && AV_ON ? 1 : 0) + (cb.invite ? 1 : 0))},1fr)">${b('walkbook','旅行手帳')}${cb.invite ? b('invite', '邀朋友') : ''}${cb.stats ? b('stats', '店況') : ''}${own && AV_ON ? b('avatar', '角色') : ''}<button type="button" data-act="h3back">${ico('exit')}回首頁</button></div>`; }
  function setMenu(v) { S.menu = v; if (v) { closeCard(); drawMenu(); } menu.classList.toggle('on', v); const b = hud.querySelector('[data-i3=menu]'); if (b) { b.classList.toggle('on', v); b.setAttribute('aria-expanded', v); } }
  function updInfo() { const h = hourNow(), hh = Math.floor(h), mm = Math.floor((h - hh) * 60), h12 = hh % 12 || 12, seg = h < 5 ? '凌晨' : h < 11 ? '早上' : h < 13 ? '中午' : h < 18 ? '下午' : '晚上'; info.innerHTML = `<i class="${h < 5 || h >= 18.5 ? 'n' : ''}"></i><b>${esc(own ? '星燈鎮' : o.demo ? '示範小鎮' : ((o.owner && o.owner.name) || '好友') + '的星燈鎮')}</b><span>${seg} ${h12}:${String(mm).padStart(2, '0')}</span>`; }
  const stops=[
    ['泉心廣場',0,12,'從噴泉出發，往北找商店街。','泉'],
    ['櫻川小徑',-63,0,'櫻花樹下有長椅，北側是千代的家。','櫻'],
    ['山腳町',-24,-35,'沿街找美咲，或沿北方小路上山。','山'],
    ['東岸花園',74,0,'在花圃歇腳，拜訪日向。','花'],
    ['港灣棧橋',10,43,'沿著木棧橋走到海面上。','帆'],
    ['西灘營地',-60,35,'夜裡沿海岸找營火和帳篷。','火'],
    ['雲上丘',-17,-124,'登上山丘，轉動鏡頭看海。','雲'],
    ['北境林道',46,-168,'點林間小屋圖示，沿路走到屋前。','森']
  ];
  const bookKey='island-postmarks-1';
  let marks=0;try{marks=Number(localStorage.getItem(bookKey))&255}catch{}
  const book=U(el('div','townBook'));book.hidden=true;
  const size=()=>stops.filter((_,i)=>marks&(1<<i)).length;
  let goal=-1;
  function survey(){
    if(!own||S.dead||S.mode!=='walk'||S.avEd||!book.hidden)return;
    stops.forEach(([n,x,z],i)=>{
      if(Math.hypot(me.x-x,me.z-z)>4)return;
      if(goal===i)goal=-1;
      if(marks&(1<<i))return;
      marks|=1<<i;
      try{localStorage.setItem(bookKey,String(marks))}catch{}
      toast(size()===8?'八景集滿 · 島嶼漫遊家':n+' · 收到紀念章 '+size()+'/8');
    });
  }
  const trailNames=['牧場村','山間村','田園村','漁村','山頂'];
  const trailStops=[...villages,[clearings[5][0],clearings[5][1]+11]];  // 走到看得見小鎮的南緣
  const paper=()=>`<svg class="chart" viewBox="-246 -403 492 470" aria-label="島嶼沿岸與實際路線">
    <defs><pattern id="seaLine" patternUnits="userSpaceOnUse" width="23" height="13"><path d="M0 6q6 -5 11 0t12 0" fill="none" stroke="#ffffff35"/></pattern></defs>
    <rect x="-246" y="-403" width="492" height="470" fill="url(#seaLine)"/>
    <path d="M-175 42Q-230 -90 -210 -218Q-199 -369 -80 -364T121 -354Q223 -282 218 -175L203 4Q201 45 170 42Z" fill="#b3c988" stroke="#f5e2b0" stroke-width="6"/>
    <path d="M-94 -177Q-72 -199 -43 -160T6 -144Q44 -174 71 -197T87 -100Q68 -43 26 -72L-27 -67Q-97 -58 -94 -177" fill="#8fae74"/>
    <path d="M-106 -265l49 -64 18 24 39 -58 38 54 23 -23 46 67Z" fill="#dccb9c" stroke="#efe3bf" stroke-width="2"/>
    <path d="M-74 -35V16H84V-35Z" fill="#e6d8a6"/>
    ${PATHS.map(p=>'<polyline points="'+p.map(v=>v.join(',')).join(' ')+'" fill="none" stroke="#fce5ab" stroke-width="2.2" stroke-dasharray="4 2"/>').join('')}
    ${ROADS.map(([x,z,u,v])=>'<path stroke="#fff2cf" stroke-width="3" d="M'+x+' '+z+'L'+u+' '+v+'"/>').join('')}
    ${[...HOUSES,...SHOPS,FASHION,...NT.icons].map(h=>'<path fill="'+(h.own?'#c4694c':'#a87a50')+'" d="M'+h.x+' '+(h.z-4)+'l4 4v4h-8v-4Z"/>').join('')}
    <circle r="5" fill="#7dbdb8" stroke="#fffaf0"/><path d="M10 38v17" stroke="#805338" stroke-width="4"/>
    ${trailStops.map(([x,z],i)=>`<g transform="translate(${x} ${z})" data-trail="${i}" style="cursor:pointer"><title>步行到${trailNames[i]}</title><rect x="-32" y="-15" width="64" height="25" rx="9" fill="#385b48" stroke="#fff7de"/><text fill="#fff7de" font-size="16" font-weight="bold" text-anchor="middle" y="3">${trailNames[i]}</text></g>`).join('')}
    ${CABINS.map((h,i)=>`<g transform="translate(${h.x} ${h.z})" data-cabin="${i}" style="cursor:pointer"><title>步行到${h.name}</title><circle r="11" fill="transparent"/><path fill="#905031" stroke="#fff2cf" stroke-width="1.3" d="M-5 0L0 -5L5 0V5H-5Z"/></g>`).join('')}
    ${stops.map(([n,x,z],i)=>`<g transform="translate(${x} ${z})" data-dest="${i}" style="cursor:pointer"><circle r="13" fill="transparent"/><circle r="8.3" stroke="white" stroke-width="1.4" fill="${marks&1<<i?'#c4694c':'#8a6040'}"/><text y="3.8" text-anchor="middle" font-size="11" font-weight="900" fill="white">${i+1}</text></g>`).join('')}
    <circle cx="${me.x}" cy="${me.z}" r="4.5" fill="#ffbd31" stroke="#702b15" stroke-width="1.8" pointer-events="none"/>
    <text x="-222" y="-366" font-weight="bold" fill="#fff">↑ N</text></svg>`;
  function openAtlas(){
    if(S.ent||S.avEd||Q?.talking||S.mode!=='walk'||life?.busy)return;
    closeCard();letGo();book.hidden=false;
    book.innerHTML='<section>'+paper()+'<div class="guide"><header>島嶼漫遊 <button data-stroll>旅行手帳</button><small>'+(own?size()+'/8 枚':'訪客')+'</small><button data-x aria-label="關閉地圖">×</button></header><div class="destinations">'+stops.map(([n,x,z,t,c],i)=>'<button data-dest="'+i+'"><b>'+((marks&1<<i)&&own?c:i+1)+'</b>'+n+'</button>').join('')+'</div><div class="route"></div></div></section>';
    pick(goal<0?0:goal);
  }
  let selected=0;
  function pick(i){
    selected=i;
    book.querySelectorAll('button[data-dest]').forEach((b,j)=>b.classList.toggle('chosen',i===j));
    const homes=houseObjs.filter(h=>!h.own && (h.z < -35 ? 2 : h.x < -36 ? 1 : h.x > 60 ? 3 : 0)===i);
    book.querySelector('.route').innerHTML='<div>'+stops[i][3]+(i===1||i===0?'<button class="nbTrip" data-counter="'+(i?'museum':'stall')+'">'+(i?'海洋博物館':'小賣部')+'</button>':'')+(i===0&&own?'<button class="nbTrip" data-counter="fashion">服飾店</button>':'')+(homes.length?' · '+homes.map(h=>'<button class="nbTrip" data-house="'+houseObjs.indexOf(h)+'">'+esc(h.label)+'</button>').join(' '):'')+'</div><button data-walk>帶路</button><button data-jump>快速前往</button>';
  }
  book.onclick=e=>{
    const b=e.target.closest('[data-dest],[data-cabin],[data-trail],button');
    if(b?.hasAttribute('data-stroll')){book.hidden=true;outing.open();return}
    if(!b){if(e.target===book)book.hidden=true;return}
    if(b.hasAttribute('data-dest')){pick(+b.dataset.dest);return}
    book.hidden=true;if(b.hasAttribute('data-x'))return;
    const [n,x,z]=stops[selected];
    if(S.seat)standUp();
    if(b.hasAttribute('data-trail')){
      const i=Number(b.dataset.trail);
      goal=-1;
      goTo(...trailStops[i],()=>toast('抵達 '+trailNames[i]));
      return;
    }
    if(b.hasAttribute('data-cabin')){
      const h=CABINS[Number(b.dataset.cabin)];
      goal=-1;
      goTo(h.x,h.z+5,()=>toast('抵達 '+h.name));
      return;
    }
    if(b.dataset.counter){goal=-1;goDoor(DOORS.find(d=>d.kind===b.dataset.counter));return}
    if(b.hasAttribute('data-house')){const d=DOORS[+b.dataset.house];goal=-1;goTo(d.face.x,d.face.z-d.inw*.9,()=>toast(d.name));return}
    if(b.hasAttribute('data-walk')){goal=selected;goTo(x,z,()=>{if(marks&1<<selected)toast('抵達 '+n)});return}
    let dest;
    for(let r=0;r<=4&&!dest;r++)for(let a=0;a<12;a++){
      const dx=x+r*Math.cos(a*Math.PI/6),dz=z+r*Math.sin(a*Math.PI/6);
      if(!blocked(dx,dz,.48)){dest=[dx,dz];break}
    }
    if(!dest){toast('找不到安全落腳處');return}
    goal=-1;S.tgt=null;S.keys={};nearDoor=null;ctl.teleport(...dest);
    me.lx=me.x;me.lz=me.z;S.yaw=S.yawT=0;S.dist=S.distT=11;W?.seed(1);
    toast(n);survey();
  };

  hudBtns(); updInfo(); setTimeout(joyRest, 50); window.addEventListener('resize', joyRest);

  /* 生活玩法（只有自己的島）：釣魚、貝殼、背包、小賣部 */
  const life = own ? lifeUI({ root, D, cb, toast, diary: () => Q ? Q.diary() : '' }) : null;
  /* 家門口種朝顏（garden.js）；別人的島只看得到花 */
  G = makeGarden({ own, D, scene, root, me, x: POT[0], z: POT[1], H, GLOW, ctex, ids: RESIDENTS.filter(id => !id.startsWith('mob')), day: today, hour: hourNow, save, toast, closeCard, who: id => outP[id], taken: id => !!(Q && Q.uses(id)), carded: () => card.classList.contains('on'),
    ready: () => ctl.loaded && S.mode === 'walk' && !S.ent && !S.seat, card: (a, b, c, d) => infoCard(a, b, c, d), changed: () => { nbSlot = ''; syncNeighbors(); }, bubble: t => sayBub({ ctex, rrect, FONT }, t),
    look: (y, p = CAM0.p, d = CAM0.d) => { if (y != null) { while (y - S.yaw > Math.PI) y -= Math.PI * 2; while (S.yaw - y > Math.PI) y += Math.PI * 2; S.yawT = y; } S.pitchT = p; S.distT = d; } });
  nbSlot = ''; syncNeighbors();
  const shellG = new Map(); const shellGeo = new SphereGeometry(.42, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  const SHC = { sakura: '#ff9ac0', hotate: '#ff8a5a', makigai: '#a8703f', hoshisuna: '#ffd23a', hitode: '#e8553f', shinju: '#ffffff', bottle: '#4ab08a' };
  function syncShells() { if (!life) return; const list = life.shellList(), keep = new Set(list.map(q => q.i));
    for (const [i, m] of shellG) if (!keep.has(i)) { scene.remove(m); shellG.delete(i); }
    for (const q of list) if (!shellG.has(q.i)) { let m; if (q.k === 'bottle') { m = new Mesh(new CylinderGeometry(.14, .14, .55, 10), lam(SHC.bottle)); m.rotation.z = 1.35; m.position.set(q.x, H(q.x, q.z) + .2, q.z); } else { m = new Mesh(shellGeo, bas(SHC[q.k])); m.scale.set(1, .55, .8); m.rotation.y = q.x; m.position.set(q.x, H(q.x, q.z) + .06, q.z); for (let r = -2; r <= 2; r++) { const rib = new Mesh(new BoxGeometry(.035, .035, .6), bas('#fff6ea')); rib.position.set(r * .13, .4 - Math.abs(r) * .05, 0); m.add(rib); } } m.userData.beach = q.i; const sp = new Sprite(new SpriteMaterial({ map: GLOW, color: '#fff6c0', blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: .8 })); sp.scale.set(1.5, 1.5, 1); sp.position.y = .45; m.add(sp); scene.add(m); shellG.set(q.i, m); } }
  syncShells();
  const fishing = life ? makeFishing({ scene, camera, root, env, life, sound: cb.sound }) : null; if (life) life.ext = fishing;   /* 第一人稱釣魚（2026/12/26） */
  const FISH_Z = IZ + 15;   // 走到碼頭這麼外面就能甩竿
  let actNow = null;
  const POND = { x: 49, z: 8, r: 4.6 };   // 睡蓮池（東邊新區）：站在池邊就能甩竿
  function actFind() { if (!life || life.busy || S.mode !== 'walk' || S.ent || S.seat) return null; if (G && G.busy) return null; if (Q) { if (Q.talking || Q.show) return null; const n = Q.near(); if (n) return { label: n.label, q: n.fn, pick: n.pick }; } { const n = G && G.near(); if (n) return { label: n.label, q: n.fn }; }
    if (me.x >= PIER[0] && me.x <= PIER[2] && me.z > FISH_Z) return { a: 'fish', label: ['fish', '釣魚', '甩竿釣魚'] };
    if (Math.hypot(me.x - POND.x, me.z - POND.z) < POND.r + 1.6) return { a: 'pond', label: ['fish', '釣魚', '在池邊釣魚'] };
    for (const q of life.shellList()) if (Math.hypot(me.x - q.x, me.z - q.z) < 1.7) return { a: 'shell', i: q.i, pick: 1 };
    return null; }
  function doAct() { const a = actNow; if (!a || !life) return; S.tgt = null; closeCard(); if (a.q) { a.q(); return; }
    /* 眼睛固定在碼頭前緣看海，或站在池邊看池心 */
    if (a.a === 'fish') fishing.start({ eye: new Vector3(clamp(me.x, PIER[0] + 1, PIER[2] - 1), 2.35, PIER[3] - .2), dir: new Vector3(.06, 0, 1).normalize(), wy: WL + .1, pitch: .06, night: S.night > .55 });
    else if (a.a === 'pond') { const dx = me.x - POND.x, dz = me.z - POND.z, n = Math.hypot(dx, dz) || 1, R = POND.r + .5; fishing.start({ eye: new Vector3(POND.x + dx / n * R, H(me.x, me.z) + 1.95, POND.z + dz / n * R), dir: new Vector3(-dx / n, 0, -dz / n), wy: .44, pitch: .24, pond: true, far: POND.r * 1.55 }); }
    else if (life.pick(a.i)) syncShells(); }

  /* 鄰居 */
  let nb = null;
  const NB_HELLO = ['哎呀，你來啦！', '正好在想你呢～', '來得好，剛泡好茶！', '歡迎歡迎～'];
  function ringBell(d) { const h = d.h, st = nbState(h.npc), def = NPCS.find(n => n.spr === h.npc), name = def ? def.name : h.label;
    if (!st.home) { infoCard(h.label, '叮咚～', `沒人應門……門上貼著紙條：「我去<b>${st.spot[0]}</b>了」`); return; }
    nb = { h, def, name, invite: st.invite }; if (h.pivot) { h.pivot.rotation.y = 1.1; S.nbDoor = h.pivot; }
    nbCard(`「${NB_HELLO[Math.floor(Math.random() * NB_HELLO.length)]}」${st.invite ? '<br>「要不要進來坐坐？」' : ''}`); }
  function nbCard(text) { infoCard(nb.name, nb.def ? nb.def.role || '' : '', text, `<button class="h3n" type="button" data-i3="nchat">💬 聊一聊</button>${nb.invite && cb.visit ? '<button class="h3n" type="button" data-i3="nin">🚪 進屋坐坐</button>' : ''}`); }

  /* 外觀編輯 */
  let edTab = 'wall';
  function drawPan() {
    const tabs = Object.keys(EXO).map(k => `<button class="h3tab ${edTab === k ? 'on' : ''}" type="button" data-i3="tab" data-k="${k}">${EXO_NAMES[k]}</button>`).join('');
    const opts = EXO[edTab].map(([v, n]) => { const isC = typeof v === 'string' && v[0] === '#'; return `<button class="i3opt ${String(D.ex[edTab]) === String(v) ? 'on' : ''}" type="button" data-i3="opt" data-v="${v}">${isC ? `<i style="background:${softC(edTab, v)}"></i>` : ''}${esc(n)}</button>`; }).join('');
    pan.innerHTML = `<div class="h3tabs">${tabs}</div><div class="i3row">${opts}</div>`;
  }
  function setMode(m) { S.mode = m; setTimeout(joyRest, 0); closeCard(); S.tgt = null; pan.classList.toggle('on', m === 'edit'); hudBtns(); info.style.display = m === 'edit' ? 'none' : ''; if (m === 'edit') { drawPan(); S.distT = 14; S.pitchT = .5; S.yawT = myHouse.f === 2 ? Math.PI : 0; } else { S.distT = CAM0.d; S.pitchT = CAM0.p; save(); } }
  /* 捏角色：開一個全畫面的編輯器（自己的 WebGL），開著的時候島先不畫 */
  function openAv(first,shop=false) {
    if (S.avEd || !own || !AV_ON) return; closeCard && closeCard();
    S.avEd = avatarEditor({ root, av: D.av, store: shop ? {today:cb.today,coins:cb.coins,buy:cb.outfitBuy} : null, seed: 'me:' + (o.me.name || ''), first, test: !!o.test,
      onSave: av => { S.avEd = null; D.av = av; try { cb.save && cb.save(D, true); cb.avatarChanged?.(); } catch (_) { } setAv(me, av); toast && toast(shop?'已穿上並收進衣櫃':first ? '角色捏好了！之後可以到右上選單的「角色」再改' : '角色已儲存'); },
      onClose: () => { S.avEd = null; } });
  }
  if (own && AV_ON && !D.av) setTimeout(() => { if (!S.dead) openAv(true); }, 700);   /* 第一次來島上：先捏角色 */
  let saveT = 0; function save() { if (!own) return; clearTimeout(saveT); saveT = setTimeout(() => { try { cb.save && cb.save(D); } catch (_) { } }, 500); }

  /* 對話卡 */
  function openCard(p) {
    if (p.q && Q) { S.tgt = null; Q.talk(p); return; }   /* 故事裡的人 */
    closeCard(); S.talk = p; p.state = 'talk';
    if (p.guest) { const q = p.guest, yen = n => '¥' + Math.round(n).toLocaleString('en-US'), L = [q.days ? `開店第 <b>${q.days}</b> 天` : '', q.best ? `單日最高賺 <b>${yen(q.best)}</b>` : '', q.dex ? `扭蛋圖鑑 <b>${q.dex}</b> 種` : ''].filter(Boolean);
      card.innerHTML = `<div class="h3h"><div class="h3av"></div><div class="h3nm"><b>${esc(q.name)}</b><small>來玩的店長（不在線上）</small></div><button class="h3x" type="button" data-i3="close">×</button></div><p class="h3t">${L.join('<br>') || '剛開店沒多久'}</p><div class="h3bt"><button class="h3n" type="button" data-i3="hi">👋 打招呼</button></div>`;
      lookUrl(p.look, u => { const a = card.querySelector('.h3av'); if (a && S.talk === p) { a.style.backgroundImage = `url('${u}')`; a.style.backgroundSize = 'cover'; a.style.backgroundPosition = 'center'; } });
      card.classList.toggle('r', proj(new Vector3(p.x, 1, p.z)).x < rect().left + rect().width / 2); card.classList.add('on'); return; }
    if (!p.deck || !p.deck.length) p.deck = p.d.lines.map(l => ({ kind: l[0], text: l[1] })).sort(() => Math.random() - .5);
    const it = p.deck.pop(), K = KIND[it.kind] || KIND.chat;
    card.innerHTML = `<div class="h3h"><div class="h3av" style="background-image:url('${o.walk[p.d.spr]}')"></div><div class="h3nm"><b>${esc(p.d.name)}</b><small>${esc(p.d.role || '')}</small></div><span class="h3k" style="background:${K.c}">${K.tag}</span><button class="h3x" type="button" data-i3="close">×</button></div><p class="h3t${it.kind === 'mind' ? ' mind' : ''}">${it.kind === 'mind' ? '（' + esc(it.text) + '）' : '「' + esc(it.text) + '」'}</p><div class="h3bt"><button class="h3n" type="button" data-i3="more">再聽一句 ›</button></div>`;
    card.classList.toggle('r', proj(new Vector3(p.x, 1, p.z)).x < rect().left + rect().width / 2); card.classList.add('on');
  }
  function infoCard(title, sub, body, btn) { const keepDoor = S.nbDoor; S.nbDoor = null; closeCard(); S.nbDoor = keepDoor; card.innerHTML = `<div class="h3h"><div class="h3nm"><b>${esc(title)}</b><small>${esc(sub || '')}</small></div><button class="h3x" type="button" data-i3="close">×</button></div><p class="h3t">${body}</p>${btn ? `<div class="h3bt">${btn}</div>` : ''}`; card.classList.remove('r'); card.classList.add('on'); }
  function closeCard() { if (S && S.nbDoor) { S.closing = S.nbDoor; S.nbDoor = null; } card.classList.remove('on'); if (Q) Q.closed(); const p = S.talk; S.talk = null; if (p && p.state === 'talk') { p.state = p.stay ? 'stay' : 'idle'; p.t = rnd(1, 2); } }

  const onClick = e => {
    if(outing.flying||outing.busy)return;
    const b = e.target.closest('[data-i3]'); if (!b || !root.contains(b)) return; const a = b.dataset.i3;
    if (a === 'menu') { setMenu(!S.menu); return; }
    if (S.menu) setMenu(false);
    if(a==='walkbook'){outing.open();return}
    if (a === 'board') return readBoard();
    if (a === 'atlas') { openAtlas(); return; }
    if (a === 'close') closeCard();
    else if (a === 'q' && Q) Q.click(b.dataset.k);
    else if (a === 'more' && S.talk) openCard(S.talk);
    else if (a === 'hi' && S.talk && S.talk.guest) { S.talk.hop = 1; }
    else if (a === 'edit') { if (S.mode === 'walk') setMode('edit'); }
    else if (a === 'avatar') { if (S.mode === 'walk') openAv(false); }
    else if (a === 'done') setMode('walk');
    else if (a === 'tab') { edTab = b.dataset.k; drawPan(); }
    else if (a === 'opt') { const v = b.dataset.v; D.ex[edTab] = /^\d$/.test(v) ? +v : v; placeHouse(myHouse); shFlag = true; drawPan(); save(); }
    else if (a === 'home') { closeCard(); goDoor(DOORS.find(d => d.kind === 'home')); }
    else if (a === 'enter') { closeCard(); doorAct(DOORS.find(d => d.kind === 'home')); }
    else if (a === 'shopin') { closeCard(); goDoor(DOORS.find(d => d.kind === 'shop')); }
    else if (a === 'door') { doorAct(nearDoor); }
    else if (nt.act(a)) { }
    else if (fun && fun.act(a)) { }
    else if (a === 'seat') { if (S.seat) standUp(); else if (nearSeat) sitOn(nearSeat); }
    else if (a === 'pick' || a === 'act') doAct();
    else if (a === 'dia') { if (!b._drag) setDia(!S.dia); }
    else if (a === 'diaall') { closeCard(); S.tgt = null; life && life.open('bag', 'diary'); }
    else if (a === 'bag') { closeCard(); S.tgt = null; life && life.open('bag'); }
    else if (a === 'nchat' && nb) { const ls = nb.def ? nb.def.lines.filter(l => l[0] !== 'mind') : []; nbCard(`「${ls.length ? ls[Math.floor(Math.random() * ls.length)][1] : '今天天氣真好～'}」`); }
    else if (a === 'nin' && nb) { const h = nb.h; closeCard(); if (!S.entering) { S.entering = true; cb.visit(h.npc); } }
    else if (a === 'stats') { try { cb.stats && cb.stats(); } catch (_) { } }
    else if (a === 'invite') { setMenu(false); cb.invite(); }
    else if (a === 'fp') { S.fp = !S.fp; S.yv = S.pv = 0; FPPREF.v = S.fp; side.querySelector('[data-i3=fp]').setAttribute('aria-pressed', S.fp); toast(S.fp ? '第一人稱' : '第三人稱'); }
    else if (a === 'time') { phaseI = (phaseI + 1) % PHASES.length; updInfo(); hudBtns(); toast(phaseI ? `預覽：${PHASES[phaseI][1]}（再按回到現在時間）` : '回到現在時間'); }
  };
  root.addEventListener('click', onClick);
  function enterHouse(kind) { if (S.entering) return; S.entering = true; try { cb.enter && cb.enter(kind || 'home'); } catch (_) { S.entering = false; } }
  /* 門：走到門前功能鍵會變成「開門」；點它、或直接往門裡走就會開門進去 */
  const DOORS = houseObjs.map(h => ({ h, face: h.face, inw: h.inw, pivot: h.pivot, kind: h.own ? 'home' : 'npc', ic: h.own ? 'door' : 'bell', label: h.own ? (own ? '開門' : '拜訪') : '按門鈴', name: h.own ? '' : h.label }))
    .concat(SHOPS.map(s => ({ s, face: s.face, inw: s.inw, kind: s.k === 'izakaya' ? 'shop' : 'closed', ic: s.k === 'izakaya' ? 'lamp' : 'sign', label: s.k === 'izakaya' ? '進店' : '導覽', name: s.n })))
    .concat([{ stall: 1, face:{x:MUSEUM.x,z:MUSEUM.z+2.1},inw:-1,kind:'museum',ic:'sign',label:'入館',name:'海洋博物館' },
      { stall: 1, face:{x:FASHION.x,z:FASHION.z+2.1},inw:-1,kind:'fashion',ic:'cart',label:'試穿',name:'服飾店' },
      { stall: 1, face: { x: STALL.x, z: STALL.z + 2.1 }, inw: -1, kind: 'stall', ic: 'cart', label: '進店', name: '小賣部' }]);
  const nt = NT.live({ me, S, toast, infoCard, closeCard, sitOn: st => sitOn(st), own, home: myHouse, camera, GLOW, sound: cb.sound, night: () => S.night || 0, photo: (c, n) => { try { cb.photo ? cb.photo(c, n) : toast('拍好了！'); } catch (e) { console.warn('photo', e); } } });
  DOORS.push(...nt.doors);
  let nearDoor = null, room = null;
  function doorAct(d) {
    if (!d || S.ent) return;
    if (d.kind.startsWith('nt-')) { nt.open(d.kind); return; }
    if (d.kind === 'npc') { ringBell(d); return; }
    if(d.kind==='fashion'){
      if(!own){toast('請回自己的星燈鎮選購');return}
      S.tgt=null;letGo();openAv(false,true);return;
    }
    if (d.kind === 'museum'||d.kind==='stall') {
      if(!life){toast('請回自己的星燈鎮參觀');return}
      if(room)return;
      closeCard();letGo();
      room=enterRoom({root,renderer,kind:d.kind,groups:[FISH,POND_FISH,SHELLS],
        collection:()=>D.life?.museum||{},busy:()=>life.busy,open:life.open,
        leave(){life.close();room.dispose();room=null;letGo();S.last=performance.now();}});
      return;
    }
    if(d.kind==='closed'){openAtlas();return;}
    closeCard(); S.tgt = null; S.ent = { d, t: 0, x0: me.x, z0: me.z };
    if (S.fp) { S.ent.done = 1; enterHouse(d.kind); }
  }
  function goDoor(d) { goTo(d.face.x, d.face.z - d.inw * .7, () => doorAct(d)); }
  if (String(o.spawn).startsWith('npc:')) { const h = houseObjs.find(q => q.npc === o.spawn.slice(4)); if (h) { me.x = h.face.x; me.z = h.face.z - h.inw * 1.3; S.cam.set(me.x, 1, me.z); } }
  if (o.spawn === 'door' && myHouse && myHouse.pivot) { myHouse.pivot.rotation.y = 1.6; S.closing = myHouse.pivot; }
  let nearSeat = null;
  /* 一起逛的朋友（together.js） */
  const standY = (x, z) => { let y = H(x, z); if (x >= PIER[0] && x <= PIER[2] && z >= PIER[1] && z <= PIER[3]) y = Math.max(y, .3); if (Q && Q.onDeck(x, z)) y = Math.max(y, .36); for (const hh of houseObjs) if (+((hh.own ? D.ex : hh.ex).porch) && Math.abs(x - hh.x) < HW / 2 + .3) { const lz = (z - hh.z) * (hh.f === 2 ? -1 : 1); if (lz > 1.42 && lz < 3.15) y = .3; } return y; };
  const tog = o.net ? makeTogether({ outing:()=>outing, world:()=>walks, water:env.water, net: o.net, me, S, mkPerson, people, standY, jump, scene }) : null;
  function sitOn(st) { if (!st || S.ent || S.mode !== 'walk') return; if (tog && tog.taken(st)) { toast('有人坐了～'); return; } if (SEATS.some(q => q !== st && q.who && q.who === me)) return; closeCard(); S.tgt = null; S.seat = st; me.x = st.x; me.z = st.z; me.moving = false; me.poseHd = st.hd;
    if(st.harbor){
      if(!S.fp){
        S.yawT=S.yaw+Math.atan2(Math.sin(Math.PI-S.yaw),Math.cos(Math.PI-S.yaw));
        S.pitchT=.21; S.distT=camera.aspect<.85 ? 9 : 7;
      }
      try { haven.listen(); } catch (_) { /* 音效不可用仍可坐下 */ }
    }
    if (S.fp) { const tg = st.hd + Math.PI; S.yawT = S.yaw + Math.atan2(Math.sin(tg - S.yaw), Math.cos(tg - S.yaw)); S.fpP = st.k === 'lie' ? .9 : 0; } }
  function standUp() { const st = S.seat; if (!st) return; if(st.harbor)haven.stop(); S.seat = null; me.x = st.ax; me.z = st.az; me.lx = me.x; me.lz = me.z; me.poseHd = undefined; if (S.fpP > .5) S.fpP = 0; }
  function goTo(x, z, fn) { const pth = findPath(me.x, me.z, x, z); if (!pth) { toast('走不過去'); return; } S.tgt = { path: pth, fn }; }

  /* 輸入：拖曳轉鏡頭、點擊走路／互動 */
  const rect = () => cv.getBoundingClientRect();
  const ray = new Raycaster(), ndc = new Vector2(), gplane = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
  const toNdc = (cx, cy) => { const r = rect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height * 2 - 1)); return ndc; };
  const proj = v => { const q = v.clone().project(camera), r = rect(); return { x: (q.x + 1) / 2 * r.width + r.left, y: (1 - q.y) / 2 * r.height + r.top }; };
  const ptrs = new Map(); let pd = null, pinch = null;
  cv.addEventListener('contextmenu', e => e.preventDefault());
  let jd = null;
  cv.addEventListener('pointerdown', e => { if (S.menu) setMenu(false); S.pt = e.pointerType; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    if (e.pointerType === 'touch' && !jd && S.mode === 'walk' && !S.ent) { const r = rect(); if (e.clientX - r.left < r.width * .45) { const rr = root.getBoundingClientRect(); jd = { id: e.pointerId, x: e.clientX, y: e.clientY }; S.tgt = null; S.fast = false; joyEl.className = 'i3joy on'; joyEl.style.left = (e.clientX - rr.left) + 'px'; joyEl.style.top = (e.clientY - rr.top) + 'px'; joyEl.firstChild.style.transform = ''; return; } }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: S.distT, ang: Math.atan2(b.y - a.y, b.x - a.x), yaw: S.yawT }; pd = null; return; }
    pd = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, lx: e.clientX, ly: e.clientY, lt: e.timeStamp }; S.yv = S.pv = 0; });
  cv.addEventListener('pointermove', e => { if (jd && e.pointerId === jd.id) { const dx = e.clientX - jd.x, dy = e.clientY - jd.y, d = Math.hypot(dx, dy), R0 = 50, m = Math.min(1, d / R0) / Math.max(d, 1e-6); S.joy = { x: dx * m, y: dy * m }; joyEl.firstChild.style.transform = `translate(${S.joy.x * R0}px,${S.joy.y * R0}px)`; S.fast = d >= (S.fast ? 40 : 48); joyEl.classList.toggle('fast', S.fast); return; }
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size >= 2) { const [a, b] = [...ptrs.values()]; S.distT = clamp(pinch.dist * pinch.d / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), 7, 40); { let q = Math.atan2(b.y - a.y, b.x - a.x) - pinch.ang; q = Math.atan2(Math.sin(q), Math.cos(q)); pinch.ang += q; turn(-q, 0); } return; }
    if (!pd || pd.id !== e.pointerId) return; if (!pd.moved && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) > 8) pd.moved = 1;
    /* 手指到哪畫面就到哪（2026/12/25 Harry：轉頭好像會延遲）：直接加在 yaw 上，不等 yawT 慢慢追，也不用先滑 8 格 */
    const dx = e.clientX - pd.lx, dy = e.clientY - pd.ly, dt = Math.max(4, e.timeStamp - pd.lt) / 1000; pd.lx = e.clientX; pd.ly = e.clientY; pd.lt = e.timeStamp;
    if (S.fp && S.mode === 'walk') {
      S.yawT = S.yaw;
      turn(-dx * .005, dy * .005);
      S.yv = S.pv = 0;
      return;
    }
    turn(-dx * .007, dy * .005);
    const q = Math.min(1, dt * 30); S.yv += (clamp(-dx * .007 / dt, -5, 5) - S.yv) * q; S.pv += (clamp(dy * .005 / dt, -3, 3) - S.pv) * q; });  /* 2026/11/26 下限 .22→.04：第三人稱可以把鏡頭壓低、抬頭看天空和遠方 */
  function turn(a, b) { S.yaw += a; S.yawT += a; if (S.fp) S.fpP = clamp(S.fpP - b, -1.2, 1.2); else { const p = clamp(S.pitchT + b, .04, 1.3); S.pitch = clamp(S.pitch + p - S.pitchT, .04, 1.3); S.pitchT = p; } }
  const up = e => { if (jd && e.pointerId === jd.id) { S.fast = false; jd = null; S.joy = null; joyRest(); return; } ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!pd || pd.id !== e.pointerId) return; if (!pd.moved) { if (e.type === 'pointerup') tap(e.clientX, e.clientY); S.yv = S.pv = 0; } else if (e.timeStamp - pd.lt > 60) S.yv = S.pv = 0; pd = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); if (!S.fp) S.distT = clamp(S.distT + Math.sign(e.deltaY) * 1.6, 7, 40); }, { passive: false });
  /* 用實體按鍵認方向（按住時切換中英文，放開的字會不一樣）；視窗失去焦點就收不到「放開」，所以切走時全部放開並停下（2026/12/23 人物自己一直走） */
  const keyOf = e => { const m = /^(?:Key([A-Z])|(Arrow\w+))$/.exec(e.code || ''); return (m ? m[1] || m[2] : e.key || '').toLowerCase(); };
  const kd = e => { if(outing.busy){if(e.key==="Escape")outing.close();return}  if (board.active || room || S.indoors) return; if(!book.hidden){if(e.key==="Escape")book.hidden=true;return;} if (!document.contains(cv) || /input|textarea/i.test((e.target && e.target.tagName) || '')) return; const c = keyOf(e); if (c === 'shift') { S.keys.shift = 1; return; } if (e.code === 'Space') { if (S.mode !== 'walk' || S.avEd) return; e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); if (!e.repeat) doJump(); return; } if (/^(arrowleft|arrowright|arrowup|arrowdown|w|a|s|d|q|e)$/.test(c)) { S.keys[c] = 1; if (!/^[qe]$/.test(c)) S.tgt = null; e.preventDefault(); } };
  const ku = e => { delete S.keys[keyOf(e)]; };
  const letGo = () => { S.keys = {}; S.fast = false; S.yv = S.pv = 0; S.tgt = null; jd = null; S.joy = null; joyRest(); }, onHide = () => { if (document.hidden) letGo(); };
  window.addEventListener('blur', letGo); document.addEventListener('visibilitychange', onHide);
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  function groundHit(r, out) { const o2 = r.origin, d = r.direction; let t = 0; for (let i = 0; i < 500 && t < 700; i++) { const st = Math.max(.25, t * .02); t += st; const x = o2.x + d.x * t, y = o2.y + d.y * t, z = o2.z + d.z * t; if (y - Math.max(H(x, z), WL) <= 0) { let a = t - st, b = t; for (let k = 0; k < 10; k++) { const m = (a + b) / 2; if (o2.y + d.y * m - Math.max(H(o2.x + d.x * m, o2.z + d.z * m), WL) > 0) a = m; else b = m; } out.copy(o2).addScaledVector(d, b); return true; } } return false; }
  function personAt(cx, cy) { let best = null, bd = 1e9; for (const p of npcs) { if (p.gone) continue; const f = proj(new Vector3(p.x, 0, p.z)), t = proj(new Vector3(p.x, p.h + .2, p.z)), hh = f.y - t.y; if (hh < 6) continue; const w = Math.max(hh * .38, 26), dx = Math.abs(cx - f.x); if (dx < w && cy > t.y - 10 && cy < f.y + 10) { const d = dx; if (d < bd) { bd = d; best = p; } } } return best; }
  function doJump() { if (outing.mounted||outing.flying||me.climbing||me.swim || S.mode !== 'walk' || S.ent || S.seat || S.talk || (G && G.busy) || (life && life.busy) || (Q && Q.talking) || ((fun && fun.cam()) || nt.cam())) return; if (jump(me)) { hopper.react(S.t); if (tog) tog.jumped(); } }
  jumpBtn.addEventListener('pointerdown', e => { e.preventDefault(); jumpBtn.classList.add('hit'); doJump(); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) jumpBtn.addEventListener(k, () => jumpBtn.classList.remove('hit'));
  jumpBtn.addEventListener('click', e => { if (!e.detail) doJump(); });   /* 用鍵盤或輔助功能按 */
  function tap(cx, cy) {
    if(outing.flying||outing.busy||outing.tap())return;
    if (S.mode === 'edit' || S.ent || (life && life.busy)) return;
    /* 點一下只跟東西互動，不會自己走過去（2026/12/25 Harry：刪掉點一下就走路，不然很難弄） */
    const p = personAt(cx, cy); if (p && p.wk) { W.poke(p); return; }
    if (p) { if (Math.hypot(p.x - me.x, p.z - me.z) < (p.q ? 3.6 : 6) || p.q && p.sit) openCard(p); else { closeCard(); toast('走近一點再聊～'); } return; }
    closeCard();
    ray.setFromCamera(toNdc(cx, cy), camera); if(atBoard() && ray.intersectObject(notice,true).length) return readBoard(); const hs = ray.intersectObjects(PROXY, true); if (hs.length && hs[0].object.userData.stall && nearDoor && nearDoor.stall) { doorAct(nearDoor); return; }
    if (nearSeat && !S.seat && !hs.length && groundHit(ray.ray, hit) && Math.hypot(hit.x - nearSeat.x, hit.z - nearSeat.z) < 1.1) sitOn(nearSeat);
  }

  /* ───────── 日夜（御覽版：天空、太陽月亮、霧、反光交給 env；這裡管路燈光暈、窗戶、燈籠） ───────── */
  let lastH = -1;
  function applyTime(h) {
    const n = env.setTime(h);
    const lit = Math.max(n, env.lampAt(h));   /* 傍晚天還亮就點燈 */
    lamps.forEach(l => { l.userData.o = lit * (l.userData.k || .75); l.material.opacity = l.userData.o; l.visible = lit > .02; });
    nightMats.forEach(m => m.color.copy(m.userData.day).lerp(m.userData.night, lit).multiplyScalar(1 + lit * 1.6));
    EMIS.forEach(m => m.color.copy(m.userData.base).multiplyScalar(1 + lit * 2.4));
    S.night = n;
  }

  /* ───────── 控制介面 ───────── */
  /* 路人（walkers.js）：人數看 crowd.js */
  const camp = makeCamp({ scene, camera, me, guests, H, findPath, blocked, rgt: (S.rgt = S.rgt || new Vector3(1, 0, 0)), env, bubT, ctex, toast, max: mobile ? 5 : 7, hour: hourNow, fishing: p => rods.some(r => r.p === p), mySeat: () => S.seat, talking: () => S.talk, closeCard, loaded: () => ctl.loaded }, campAt);
  const fun = makeCampFun({ root, scene, me, H, camp, seat: () => S.seat, sitOn, standUp, toast, busy: () => S.mode !== 'walk' || !!S.ent || !!S.talk || !!(Q && Q.talking) || !!(life && life.busy), snap: f => { S.snap = f; }, look: (y, p, d) => { if (S.fp) return; while (y - S.yaw > Math.PI) y -= Math.PI * 2; while (S.yaw - y > Math.PI) y += Math.PI * 2; S.yawT = y; S.pitchT = p; S.distT = d; }, photo: (c, n) => { try { cb.photo ? cb.photo(c, n) : toast('拍好了！'); } catch (e) { console.warn('photo', e); } } });
  const W = o.walk ? makeWalkers({ scene, camera, me, npcs, rgt: (S.rgt = S.rgt || new Vector3(1, 0, 0)), mkPerson: (src, h, resident) => mkPerson(src, h * NPCK, {resident}), NODES, findPath, blocked, flower: { x: POT[0], z: POT[1], open: () => !!G && G.open(), line: () => G.line() }, pier: PIER, rod: addRod, unrod: unRod, hour: hourNow, ctex, rrect, FONT, bubT, notice: [notice.position.x, notice.position.z], wide: 1, big: !mobile, crowd: crowd.walkers,
    off: id => !!(Q && Q.off(id)),
    taken: () => npcs.filter(p => !p.gone && !p.wk && p.d && /^mob\d$/.test(p.d.spr)).map(p => +p.d.spr[3]) }) : null;
  /* 島上的小故事（quests.js） */
  if (own) { Q = makeQuests({ env, scene, camera, root, me, npcs, H, WL, D, save, S, hour: hourNow, findPath, blocked, mkPerson: (src, h, resident) => mkPerson(src, h, { bubble: 1, resident }), walk: o.walk || {}, card, closeCard, right: p => proj(new Vector3(p.x, 1, p.z)).x < rect().left + rect().width / 2, toast, sitOn: st => sitOn(st), seats: SEATS, notice, lampSpots: LAMPSP, regrid: buildGrid, resync: () => { nbSlot = ''; syncNeighbors(); }, nodes: NODES, ctex, GLOW, FONT, myName: o.me.name || '我', mobile, doors: () => DOORS, shadow: () => { shFlag = true; } }); buildGrid(); }
  syncNeighbors();   /* 故事角色就位後，再決定誰站在花旁邊 */
  const outing=stroll({fk,newFriend:(id='w06')=>mkPerson(o.walk?.[id]||o.me.src,1.6,{resident:id}),world:walks,root,S,me,H,toast,goTo,sitOn,standUp,letGo,home:myHouse,blocked,closeCard,hour:hourNow,own,camera,journalId:o.journalId,restart:cb.lost,renderer,water:env.water,foliage:env.foliage,sound:cb.sound});
  const roamingWorld=roaming({fk,scene,env,root,S,me,H,toast,blocked});
  hushOutside=outing.hush;
  const ctl = {
    newTown: () => nt.info(), town3: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }),
    quality,
    changeOutfit(av) { if(own&&!S.dead)setAv(me,av); },
    pauseOutside() {
      S.indoors = true;hushOutside();
      letGo(); runMark(false); root.classList.remove('czi');
      if (own && cb.save) cb.save(D, true);
    },
    resumeOutside(spawn) {
      if (S.dead || S.lost || renderer.getContext().isContextLost()) return false;
      const d = S.ent?.d || houseObjs.find(h => h.npc === spawn.slice(4));
      if (!d) return false;
      if (d.pivot) d.pivot.rotation.y = 0;
      S.ent = null; S.entering = S.indoors = false;
      me.mat.opacity = 1; if (me.tag) me.tag.material.opacity = 1;
      me.x = d.face.x; me.z = d.face.z - d.inw * 1.3; me.moving = false;
      S.cam.set(me.x, 1, me.z);
      S.fp = FPPREF.v; S.fpK = +S.fp; S.fpP = 0;
      if (S.fp) S.yaw = S.yawT = d.inw > 0 ? 0 : Math.PI;
      S.last = performance.now();
      root.classList.add('czi'); runMark(!document.hidden);
      side.querySelector('[data-i3=fp]').setAttribute('aria-pressed', S.fp);
      S.camD = null; joyRest();
      return true;
    },
    /* 檢查用：這個點有沒有被東西佔住 */
    blockedAt: (x, z, r) => blocked(x, z, r || .3),
    atlasRoutes() {
      const can = (x,z) => !!findPath(0,12,x,z);
      return { doors: DOORS.map(d=>can(d.face.x,d.face.z-d.inw*.9)), stops: stops.map(([,x,z])=>can(x,z)) };
    },
    quests: Q, walkers: W, walkerAt() { const r = rect(); for (const p of W ? W.live : []) { if (p.act !== 'chat' && p.act !== 'look') continue; const f = proj(new Vector3(p.x, p.y + p.h * .5, p.z)); if (f.x > r.left + 200 && f.x < r.right - 160 && f.y > r.top + 90 && f.y < r.bottom - 40 && personAt(f.x, f.y) === p) return { id: p.wd.id, x: f.x, y: f.y }; } return null; },
    get dead() { return S.dead; }, set dead(v) { if (v) dispose(); }, dispose, kind: 'island',
    tog, tgState: () => tog && tog.state(), tgWave: () => tog && tog.wave(), say: toast,
    life, garden: G, nbState: id => nbState(id),
    goHomeDoor() { const d = DOORS.find(q => q.kind === 'home'); if (d) { me.x = d.face.x; me.z = d.face.z - d.inw * .8; S.cam.set(me.x, 1, me.z); } },
    crowdInfo() { const at = p => +Math.hypot(p.x, p.z).toFixed(1); return { guests: guests.length, regulars: pool.length, want: W ? W.want() : 0, live: W ? W.live.length : 0, fish: guests.filter(p => rods.some(r => r.p === p)).length, plaza: guests.filter(p => !p.camp && at(p) < 18).length }; },
    guestInfo() { return guests.map(p => { const f = proj(new Vector3(p.x, p.y + p.h * .5, p.z)); return { n: p.guest.name, x: +p.x.toFixed(1), z: +p.z.toFixed(1), st: p.state, look: p.look.key, sx: Math.round(f.x), sy: Math.round(f.y), tex: !!p.mat.map }; }); },
    camp: () => camp.info(), fun: () => fun.info(), funTest: fun.test,
    get stars() { return outing.stars; }, get walkSites() { return walks.sites.map(p => [p.x, p.z]); },
    seatIdx(k) { return SEATS.findIndex(q => q.k === k); },
    seatInfo(i) { const st = SEATS[i || 0]; return st ? { x: st.x, z: st.z, ax: st.ax, az: st.az, k: st.k } : null; },
    doors: () => DOORS.map(d => ({ x: d.face.x, z: d.face.z, inw: d.inw, label: d.label, name: d.name })),
    /* 檢查用：從人到鏡頭拉一條線，用真的模型量中間有沒有東西擋住（不是用估的方塊；樹會變透，不算） */
    camCost() { const n = 2000, t0 = performance.now(); for (let i = 0; i < n; i++) walls.reach(S.cam.x, S.cam.y, S.cam.z, Math.sin(i), .25, Math.cos(i), 9, 1.5); return +((performance.now() - t0) / n).toFixed(4); },
    camHit() { const o = new Vector3(S.cam.x, S.cam.y + .4, S.cam.z), v = camera.position.clone().sub(o), L = v.length(), rc = new Raycaster(o, v.normalize(), .05, L); rc.camera = camera; const out = []; scene.traverseVisible(m => { if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || (m.material && m.material.transparent) || people.some(p => { for (let q = m; q; q = q.parent) if (q === p.grp || q === p.m) return true; return false; })) return; let h = []; try { m.raycast(rc, h); } catch (_) { } for (const q of h) { out.push([+q.distance.toFixed(2), m.type, m.name || m.parent?.name || '', m.geometry.type, m.material.color ? m.material.color.getHexString() : '']); break; } }); out.sort((a, b) => a[0] - b[0]); return { d: +S.camD.toFixed(2), L: +L.toFixed(2), p: camera.position.toArray().map(v => +v.toFixed(2)), hit: out.slice(0, 4) }; },
    probe() { const P = v => { const f = proj(v); return { x: Math.round(f.x), y: Math.round(f.y) }; }; return { lf: life ? life.probe() : null, mode: S.mode, avEd: S.avEd ? S.avEd.probe() : null, avOk: people.filter(p => p.ch && p.ch.ok).length, meAv: !!(me.ch && me.ch.ok), activeLook: me.ch?.ok && me.ch.root.visible ? me.ch.av?.look || "custom" : null, myAv: D.av || null, fp: S.fp, fpK: +S.fpK.toFixed(2), me: { x: +me.x.toFixed(2), z: +me.z.toFixed(2) }, seat: S.seat ? { k: S.seat.k, y: +me.y.toFixed(2) } : null, nearSeat: !!nearSeat, seats: SEATS.length, seatBtn: seatBtn.classList.contains('on') ? seatBtn.textContent : '', calls: renderer.info.render.calls, glowNear: (() => { let mx = 0; for (const l of glows) { if (!l.userData.glow) continue; l.getWorldPosition(gwp); if (gwp.distanceTo(camera.position) < 3.5 && l.visible) mx = Math.max(mx, l.material.opacity); } return +mx.toFixed(3); })(), npcH: { me: +me.h.toFixed(2), npc: npcs.length ? +(npcs.reduce((a, p) => a + p.h, 0) / npcs.length).toFixed(2) : 0 }, tris: renderer.info.render.triangles, yaw: +S.yaw.toFixed(2), pitch: +S.pitch.toFixed(2), ex: Object.assign({}, D.ex), night: +(S.night || 0).toFixed(2), card: card.classList.contains('on') ? card.textContent : '', door: doorBtn.classList.contains('on') ? doorBtn.textContent : '', doorXY: doorBtn.classList.contains('on') ? (() => { const b = doorBtn.getBoundingClientRect(); return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) }; })() : null, ent: !!S.ent, myDoor: P(new Vector3(myHouse.door.x, 1.2, myHouse.door.z - 2.8 * (myHouse.f === 2 ? -1 : 1))), myHouse: P(new Vector3(myHouse.x, 2, myHouse.z)), npcs: npcs.map(p => Object.assign({ id: p.d.id, model3D:!!p.ch?.resident, state: p.state }, P(new Vector3(p.x, p.h * .5, p.z)))), npcW: (() => { let mn = null; for (const p of people) { if (p === me || !p.grp.visible || p.ch) continue;   /* 3D 角色本來就有厚度，只量紙片人 */ const c = new Vector3(p.x, p.h * .5, p.z); if (c.distanceTo(camPos) > 30 || c.clone().project(camera).z > 1) continue; p.m.updateMatrixWorld(true); const a = proj(p.m.localToWorld(new Vector3(-.5, .5, 0))), b = proj(p.m.localToWorld(new Vector3(.5, .5, 0))); const ww = Math.hypot(a.x - b.x, a.y - b.y); mn = mn === null ? ww : Math.min(mn, ww); } return mn === null ? null : Math.round(mn); })() }; },
    px(x, y, z) { const f = proj(new Vector3(x, y, z)); return { x: Math.round(f.x), y: Math.round(f.y) }; },
    /* 檢查用（tools/check_game.py）：藏自己、換某個居民的圖、把居民定在某個走路姿勢 */
    fv: fishing, dbgR: renderer, get lean() { return lean; }, camSet(p, d, y) { S.pitch = S.pitchT = p; S.dist = S.distT = S.camD = d; if (y != null) S.yaw = S.yawT = y; }, tiny: () => tinyL.filter(q => q._tiny).length, camInfo() { return [camera.position.toArray(), camera.fov, renderer.info.render.calls, camera.quaternion.toArray()]; },
    moveState() { return { swim:!!me.swim, depth:me.depth, hd: me.hd, look: !!S.lookMe, jy: +(me.jy || 0).toFixed(3), air: +(me.air || 0).toFixed(2), spd: +S.spd.toFixed(2), fast: +S.fastK.toFixed(2), yaw: S.yaw, puffs: hopper.puffs, react: hopper.log(), jump: jumpBtn.classList.contains('on') }; },
    npcAt(i, x, z) { const p = npcs.filter(q => !q.gone && !q.q && !q.wk && !q.rod)[i]; if (!p) return null; Object.assign(p, { x, z, state: 'pose', poseWalk: false, hopT: 0 }); return p.d ? p.d.id : 1; },
    hideMe(v) { S.hideMe = !!v; },
    reskin(i, spr) { const p = npcs.filter(q => !q.gone)[i]; if (!p || !o.walk || !o.walk[spr]) return false;
      if (p.ch?.resident && styles[spr]) return resident(styles[spr],p).then(ch=>{
        if(S.dead){ch.dispose();return false;}
        p.grp.remove(p.m);p.ch.dispose();p.grp.add(ch.root);Object.assign(p,{m:ch.root,mat:ch.mat,ch});return true;
      });
      if(p.ch)return false;
      p.grp.remove(p.m); bill(p, o.walk[spr]); return true; },
    stagePose(i, x, z, ph, walk, face) { const p = npcs.filter(q => !q.gone)[i]; if (!p) return false; Object.assign(p, { x, z, lx:x, lz:z, hd:0, hd2:0, ph, poseWalk: walk, state: 'pose', face: face || 1 }); return p.d.id; },
    legInfo(i) { const p = npcs.filter(q => !q.gone)[i]; return p && p.legC ? { cut: +p.legC.cut.toFixed(3), am: +p.legC.am.toFixed(2) } : null; },
    teleport(x, z) { roamingWorld.reset();me.x = x; me.z = z; me.swim=false;S.cam.set(x, Math.max(env.water.position.y+.2,1 + H(x, z)), z); S.camD = null; }, env, H, setQ(t, sc) { env.setScale(sc); }, fps() { return env.QS.fps; }, heights() { return { me: me.h, all: people.filter(q => q.ch).map(q => q.h) }; },
    /* 檢查用：站在每個小東西前面 1.6 格，正對著它走 3 秒，回報走不過去的 */
    walkFrom(x, z, ux, uz, step, dist) { const k = [me.x, me.z, S.t, me.side, me.sideT]; me.x = x; me.z = z; me.side = 0; for (let i = 0; i < dist / step; i++) { S.t += 1 / 30; slide(ux * step, uz * step); } const e = [me.x, me.z]; [me.x, me.z, S.t, me.side, me.sideT] = k; return e; },
    slideTest() { const k = [me.x, me.z, S.t, me.side, me.sideT], bad = [], T = solidC.filter(c => Math.hypot(c[0], c[1]) < 22 && c[2] < 4).map(c => [c[0], c[1], c[2]]).concat(solids.filter(b => Math.max(b[2] - b[0], b[3] - b[1]) < 3.5 && Math.hypot(b[0], b[1]) < 22).map(b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(b[2] - b[0], b[3] - b[1]) / 2]));
      for (const [x, z, r] of T) for (let a = 0; a < 8; a++) { const ux = Math.cos(a * Math.PI / 4), uz = Math.sin(a * Math.PI / 4), d = r + 1.6; me.x = x - ux * d; me.z = z - uz * d; me.side = 0; if (blocked(me.x, me.z, .3)) continue; let still = 0; for (let i = 0; i < 90 && still < 12; i++) { S.t += 1 / 30; const px = me.x, pz = me.z; slide(ux / 6, uz / 6); still = Math.hypot(me.x - px, me.z - pz) < .02 ? still + 1 : 0; if ((me.x - x) * ux + (me.z - z) * uz > r) break; }
        if (still >= 12 && !solids.some(b => Math.max(b[2] - b[0], b[3] - b[1]) >= 3.5 && me.x + ux * .4 > b[0] - .3 && me.x + ux * .4 < b[2] + .3 && me.z + uz * .4 > b[1] - .3 && me.z + uz * .4 < b[3] + .3)) bad.push([+x.toFixed(1), +z.toFixed(1), a]); }
      [me.x, me.z, S.t, me.side, me.sideT] = k; return bad; },
    resParts() { return people.filter(q => q.ch && q.ch.resident).map(q => { let n = 0; q.m.traverse(o => { if (o.isMesh) n++; }); return n; }); }, dbgHouse() { const h = houseObjs.find(q => !q.own); const out = []; h.g.traverse(m => { if (m.isMesh) out.push([m.material.uuid.slice(0, 4), m.material.type, !!m.geometry.attributes.color, !!m.userData.keep, Array.isArray(m.material), m.parent === h.g]); }); return out; }, dbgCount() { const out = {}; const add = (k, n) => out[k] = (out[k] || 0) + n; scene.children.forEach(c => { let n = 0; c.traverseVisible(m => { if (m.isMesh || m.isSprite || m.isPoints) n++; }); const k = c.userData.env ? 'env' : houseObjs.some(h => h.g === c) ? 'house' : c.userData.shopG ? 'shop' : people.some(p => p.grp === c) ? 'people' : c.isSprite ? 'sprite' : c.isMesh ? (c.material && c.material.map ? 'texMesh' : 'mesh') : c.type; add(k, n); }); return out; }, walkTo(x, z) { goTo(x, z); return !!S.tgt; }, walkState() { return { x: +me.x.toFixed(2), z: +me.z.toFixed(2), y: +me.y.toFixed(3), g: +H(me.x, me.z).toFixed(3), tgt: !!S.tgt, moving: me.moving, door: doorBtn.classList.contains('on') ? doorBtn.textContent : '', ent: !!S.ent, npcFloat: Math.max(0, ...npcs.filter(p => !p.gone).map(p => Math.abs((p.y || 0) - H(p.x, p.z)))) }; }, doorNow() { doorAct(nearDoor); }, resetEnter() { S.ent = null; S.entering = false; if (me.mat) me.mat.opacity = 1; if (me.tag) me.tag.material.opacity = 1; }, setYaw(y) { S.yaw = S.yawT = y; }, setPitch(p) { S.pitch = S.pitchT = p; }, setDist(d) { S.dist = S.distT = d; }, setHour(h) { PHASES[0][0] = h; lastH = -1; },
  };
  function dispose() { if (S.dead) return; budget.dispose(); tog?.dispose(); roamingWorld.dispose(); outing.dispose(); haven.stop(); board.dispose(); room?.dispose(); S.dead = true; runMark(false); document.removeEventListener('visibilitychange', onRun); window.removeEventListener('pagehide', onRun); window.removeEventListener('pageshow', onRun); root.classList.remove('czi'); try { ld.remove(); } catch (_) { } if (S.avEd) { S.avEd.close(); S.avEd = null; } for (const p of people) if (p.ch && p.ch.dispose) p.ch.dispose(); cancelAnimationFrame(S.raf); clearTimeout(saveT); if (own) { try { cb.save && cb.save(D, true); } catch (_) { } }
    if (W) W.dispose(); if (G) G.dispose(); dia._off(); window.removeEventListener('blur', letGo); document.removeEventListener('visibilitychange', onHide); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); root.removeEventListener('click', onClick); window.removeEventListener('resize', joyRest); ui.forEach(e => e.remove()); if (life) life.dispose(); if (fishing) fishing.dispose();
    scene.traverse(ob => { if (ob.geometry) ob.geometry.dispose(); const ms = ob.material ? (Array.isArray(ob.material) ? ob.material : [ob.material]) : []; ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
    try { env.dispose(); renderer.dispose(); renderer.forceContextLoss(); } catch (_) { } }

  /* ───────── 每幀 ───────── */
  let cw = 0, ch = 0, dprv = 0, pr = 1, prFloor = 1, fpsT = 0, fpsN = 0; const glows = lamps.filter(l => l.userData.glow || l.userData.pool), gwp = new Vector3();
  /* 陰影：太陽跟著角色走、不跟鏡頭轉，所以只有角色移動、時間變了或隔一段時間才重畫（不用每幀畫一次） */
  let shFlag = false;
  const fwd = new Vector3(), rgt = S.rgt = S.rgt || new Vector3(1, 0, 0), camPos = new Vector3(), eyeV = new Vector3(), lookV = new Vector3(), lookFP = new Vector3();
  function resize() { const W = Math.max(1, cv.clientWidth), Hh = Math.max(1, cv.clientHeight), dpr = window.devicePixelRatio || 1; if (W === cw && Hh === ch && dpr === dprv) return; cw = W; ch = Hh; dprv = dpr; env.resize(W, Hh); }
  /* 手機畫面記憶體不夠時，系統會把 WebGL 收回（畫面卡住或全黑，看起來像當機）：
     記下來（下次從低畫質開始），顯示提示，自動用低畫質重新開島；30 秒內又爆就停下來讓玩家自己按 */
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (S.lost || S.dead) return; S.lost = true; hushOutside(); if (S.indoors) return;
    try { localStorage.setItem('h3lost', String(Date.now())); localStorage.removeItem('h3qm'); } catch (_) { }
    let again = false; try { again = Date.now() - (+sessionStorage.getItem('h3lostT') || 0) < 30000; sessionStorage.setItem('h3lostT', String(Date.now())); } catch (_) { }
    const box = document.createElement('div'); box.className = 'h3lost';
    box.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(20,16,12,.82);color:#fff;font:600 15px/1.5 sans-serif;text-align:center;z-index:50;padding:20px';
    box.innerHTML = '<div>' + (mobile ? '手機' : '電腦') + '的畫面記憶體不夠，島暫停了</div><div style="font-weight:400;font-size:13px;opacity:.85">已經調輕一點' + (again ? '' : '，馬上重新載入…') + '</div>' + (again ? '<button type="button" style="font:inherit;padding:8px 18px;border-radius:999px;border:0;background:#f2b544;color:#3a2a10">重新載入島</button>' : '');
    root.appendChild(box); const go = () => { box.remove(); if (o.cb && o.cb.lost) o.cb.lost(); };
    if (again) box.querySelector('button').onclick = go; else setTimeout(go, 900); }, false);
  /* 遠到在畫面上不到 5 點的小零件不畫（遠處房子的門把、窗框）：鏡頭放低後看得到整條街，要畫的次數會多一倍（2026/12/26）。
     用圖層關（只關看得到的那層），不動 visible，影子也不受影響；晚上的光暈不收，免得遠處燈光一閃一閃 */
  let tinyL = [], tinyT = 0, tinyR = 0; const tinyV = new Vector3();
  function hideTiny(dt) {
    if ((tinyR -= dt) <= 0) { tinyR = 6; const mv = new Set(people.map(p => p.grp)), out = []; const go = q => { if (mv.has(q)) return; const m = q.material;
      if (q.isMesh && !q.isInstancedMesh && !q.isSkinnedMesh && q.frustumCulled && m && !Array.isArray(m) && m.blending !== AdditiveBlending && !q.userData.glow && !q.userData.pool && !q.userData.walkDetail && (q._tiny || q.layers.isEnabled(0))) { if (!q.geometry.boundingSphere) q.geometry.computeBoundingSphere(); const b = q.geometry.boundingSphere; if (b.radius > 0 && b.radius < 4) out.push(q); }
      for (const c of q.children) go(c); }; go(scene); tinyL = out; }
    if ((tinyT -= dt) > 0) return; tinyT = .2; const k = 2 * ch / (2 * Math.tan(camera.fov * Math.PI / 360));
    for (const q of tinyL) { const b = q.geometry.boundingSphere; if (!b) continue; tinyV.copy(b.center).applyMatrix4(q.matrixWorld); const px = b.radius * q.matrixWorld.getMaxScaleOnAxis() * k / Math.max(1, tinyV.distanceTo(camera.position)), hid = px < (q._tiny ? 6 : 5); if (hid !== !!q._tiny) { q._tiny = hid; hid ? q.layers.disable(0) : q.layers.enable(0); } }
  }
  const smooth01 = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const WALK = 3, FAST = 6, hopper = makeHop({ scene, ctex, H, npcs, me });   /* 每秒走幾格 */
  { const cb2 = root.querySelector('.i3camp'); if (cb2) dock.appendChild(cb2); if (life) life.act.remove();   /* 舊版島才用的長條鈕 */ { const sea = root.querySelector('.seaControls'); if (sea) dock.appendChild(sea); } pad.appendChild(jumpBtn); dock.appendChild(pad); }
  function frame(now) {
    if (S.dead) return; if (!document.contains(cv)) { dispose(); return; } S.raf = requestAnimationFrame(frame); if (S.indoors || S.lost) { budget.pause(); return; }
    if(outing.exploring){hushOutside();budget.pause(); outing.render(now);S.last=now;return} if (outing.busy || board.active || (S.avEd && S.warmed) || !book.hidden) { hushOutside();budget.pause(); S.last = now; return; }   /* 捏角色畫面開著：島暫停 */
    const frameMs = now - S.last;
    const dt = Math.min(.1, (now - S.last) / 1000); S.last = now; S.t += dt; const t = S.t; resize();
    if(room){hushOutside();budget.pause(); room.tick(dt,t);return}
    survey();
    const h = hourNow(); if (Math.abs(h - lastH) > .02) { applyTime(h); lastH = h; updInfo(); }
    if (shFlag) { env.shadowDirty(); shFlag = false; }
    const K = S.keys; if (K.q) S.yawT += dt * 1.8; if (K.e) S.yawT -= dt * 1.8;
    if (!pd && (S.yv || S.pv)) { turn(S.yv * dt, S.pv * dt); const f = Math.exp(-dt * 11); S.yv *= f; S.pv *= f; if (Math.abs(S.yv) + Math.abs(S.pv) < .04) S.yv = S.pv = 0; }   /* 放開只留一點點滑順 */
    S.yaw += (S.yawT - S.yaw) * Math.min(1, dt * 9); S.pitch += (S.pitchT - S.pitch) * Math.min(1, dt * 9); S.dist += (S.distT - S.dist) * Math.min(1, dt * 6);
    const sy = Math.sin(S.yaw), cy = Math.cos(S.yaw); fwd.set(-sy, 0, -cy); rgt.set(cy, 0, -sy);
    /* 玩家移動 */
    const stepX = me.x, stepZ = me.z;
    me.moving = false;
    if(outing.flying) S.tgt=null;
    else if (S.mode === 'walk' && !S.ent && !(life && life.busy)) {
      let vx = 0, vz = 0, lim = 1e9, left = 1e9, fast = false; const ix = (K.arrowright || K.d ? 1 : 0) - (K.arrowleft || K.a ? 1 : 0), iy = (K.arrowup || K.w ? 1 : 0) - (K.arrowdown || K.s ? 1 : 0);
      if (S.seat && ((S.joy && Math.hypot(S.joy.x, S.joy.y) > .15) || ix || iy || S.tgt)) standUp();
      if (S.seat || (G && G.busy)) { S.tgt = null; /* 坐著、種花時不動 */ }
      else if (S.joy && Math.hypot(S.joy.x, S.joy.y) > .15) { vx = rgt.x * S.joy.x - fwd.x * S.joy.y; vz = rgt.z * S.joy.x - fwd.z * S.joy.y; lim = WALK * Math.min(1, Math.hypot(S.joy.x, S.joy.y)); fast = S.fast; }
      else if (ix || iy) { vx = rgt.x * ix + fwd.x * iy; vz = rgt.z * ix + fwd.z * iy; lim = WALK; fast = !!K.shift; }
      else if (S.tgt) { const nx = S.tgt.path[0]; if (!nx) { const fn = S.tgt.fn; S.tgt = null; fn && fn(); } else { const dx = nx[0] - me.x, dz = nx[1] - me.z, d = Math.hypot(dx, dz); if (d < .1) S.tgt.path.shift(); else { vx = dx; vz = dz; lim = FAST; fast = true; left = d; } } }
      const l = Math.hypot(vx, vz); if (l > .01) { S.spd += ((fast ? FAST : lim)*outing.speed - S.spd) * Math.min(1, dt * 12); const stp = Math.min(S.spd * dt * (me.depth ? .64 : pace(gradient(H,me.x,me.z).grade)), left), n = Math.ceil(stp / .3) || 1, mx = vx / l * stp / n, mz = vz / l * stp / n; let moved = false; for (let i = 0; i < n; i++) moved = slide(mx, mz) || moved;   /* 走得快就分小步，才不會穿過薄牆 */
        if (moved) { S.mvz = mz / Math.max(1e-6, Math.hypot(mx, mz)); me.moving = true; me.ph += dt * 10; const sd = (vx / l) * rgt.x + (vz / l) * rgt.z; if (Math.abs(sd) > .2) me.face = sd > 0 ? 1 : -1; } else if (S.tgt) { S.tgt.stuck = (S.tgt.stuck || 0) + dt; if (S.tgt.stuck > .5) { const fn = S.tgt.fn; S.tgt = null; fn && fn(); } }
        if (S.talk && Math.hypot(S.talk.x - me.x, S.talk.z - me.z) > 9) closeCard(); }
    }
    if (!me.moving) S.spd = 0; const fastNow = me.moving && S.spd > 4.6; S.fastK += ((fastNow ? 1 : 0) - S.fastK) * Math.min(1, dt * 9);
    if (life) { life.tick(dt); actNow = outing.flying?null:actFind(); const pk = !!(actNow && actNow.pick), tx = actNow && !pk; actBtn.set(...(tx ? actNow.label : [''])); pickBtn.set(pk ? 'pick' : '', '拾取'); if (S.dia && (S.diaT = (S.diaT || 0) - dt) <= 0) { S.diaT = 1; drawDia(); } }
    S.nbT = (S.nbT || 0) - dt; if (S.nbT <= 0) { S.nbT = 20; syncNeighbors(); syncShells(); }
    { const on = !outing.flying && S.mode === 'walk' && !S.ent && !S.seat && !S.talk && !(life && life.busy) && !(Q && Q.talking); if (on !== S.jbOn) { S.jbOn = on; jumpBtn.classList.toggle('on', on); pad.classList.toggle('z', !on); } }
    /* 門：靠近就浮出提示；往門裡走就自動開門進去 */
    nearDoor = null;
    if (!outing.flying && S.mode === 'walk' && !S.ent && !S.seat) { let bd = 2.6; for (const d of DOORS) { const dd = Math.hypot(me.x - d.face.x, me.z - d.face.z); if (dd < bd) { bd = dd; nearDoor = d; } }
      if (nearDoor && (nearDoor.kind === 'home' || nearDoor.kind === 'shop') && bd < .8 && me.moving && (S.mvz || 0) * nearDoor.inw > .5) doorAct(nearDoor); }
    { const on = nearDoor && !S.ent && !(life && life.busy) && !pickBtn._s; doorBtn.set(on ? nearDoor.ic : '', on ? nearDoor.label : ''); }
    /* 椅子、躺椅：靠近在功能鍵浮出「坐下／躺下」，坐著時同一個位置是「起來」 */
    nearSeat = null;
    if (!outing.flying && S.mode === 'walk' && !S.ent && !S.seat && !(life && life.busy)) { let bd = 1.5; for (const st of SEATS) { if (st.guest || st.feast || (tog && tog.taken(st))) continue; const dd = Math.min(Math.hypot(me.x - st.x, me.z - st.z), Math.hypot(me.x - st.ax, me.z - st.az)); if (dd < bd) { bd = dd; nearSeat = st; } } if (nearDoor && Math.hypot(me.x - nearDoor.face.x, me.z - nearDoor.face.z) < bd) nearSeat = null; }
    { const st = S.seat || nearSeat, on = st && !(S.seat && S.seat.camp) && !doorBtn._s && !pickBtn._s; seatBtn.set(!on ? '' : S.seat ? 'up' : st.k === 'lie' ? 'lie' : 'sit', S.seat ? '起來' : st && st.k === 'lie' ? '躺下' : st?.harbor ? '聽海' : '坐下'); }
    boardBtn.set(atBoard() && !pickBtn._s && !doorBtn._s && !seatBtn._s ? 'board' : '', '布告欄');
    if (S.ent) { const E = S.ent, d = E.d; E.t += dt;
      if (d.pivot) d.pivot.rotation.y = Math.min(1, E.t / .45) * 1.6;
      const k = clamp((E.t - .2) / .75, 0, 1), tx2 = d.face.x, tz2 = d.face.z + d.inw * 1.1; me.x = lerp(E.x0, tx2, k); me.z = lerp(E.z0, tz2, k); me.moving = k > 0 && k < 1; if (me.moving) me.ph += dt * 10;
      me.mat.opacity = 1 - clamp((E.t - .55) / .45, 0, 1); if (me.tag) me.tag.material.opacity = me.mat.opacity;
      if (E.t > 1.05 && !E.done) { E.done = 1; enterHouse(d.kind); } }
    if (S.closing) { S.closing.rotation.y = Math.max(0, S.closing.rotation.y - dt * 2.4); if (S.closing.rotation.y <= 0) S.closing = null; }
    /* 站在門前平台上就墊高一點 */
    me.y = H(me.x, me.z); if (me.x >= PIER[0] && me.x <= PIER[2] && me.z >= PIER[1] && me.z <= PIER[3]) me.y = Math.max(me.y, .3); if (Q && Q.onDeck(me.x, me.z)) me.y = Math.max(me.y, .36);   /* 碼頭木板上 */
    if (!S.seat) for (const hh of houseObjs) { if (+((hh.own ? D.ex : hh.ex).porch) && Math.abs(me.x - hh.x) < HW / 2 + .3) { const lz = (me.z - hh.z) * (hh.f === 2 ? -1 : 1); if (lz > 1.42 && lz < 3.15) me.y = .3; } }
    if (S.seat) { const st = S.seat; me.x = st.x; me.z = st.z; me.pose = st.k; me.y = st.k === 'lie' ? st.y + .08 : me.ch ? st.y - (me.ch.hipH || .5) * me.h * .9 + .06 : st.y - me.h * .42; } else me.pose = null;
    outing.fly(dt);
    outing.tick(dt,t,h,S.mode==='walk'&&!life?.busy&&!Q?.talking&&!G?.busy&&!S.avEd);
    updateSwimmer(me,dt,t);
    roamingWorld.tick(dt,t,S.mode==='walk'&&!outing.busy&&!outing.flying&&!outing.mounted&&!life?.busy&&!Q?.talking&&!G?.busy&&!S.avEd&&!S.talk);
    jumpBtn.style.visibility=me.diving||me.climbing?'hidden':'';
    waterTrail(me,t);
    if(tog){
      tog.update(dt);
      for(const p of people)if(p.net){updateSwimmer(p,dt,t);tog.afterSwim(p,t)}
    }
    /* NPC */

    if (W) W.update(dt);
    if (G) { G.update(dt, camPos); if (G.busy) for (const p of people) if (p !== me && p.z > me.z + .2 && Math.abs(p.x - me.x) < 6 && p.z < camPos.z + 2) (S.gHide = S.gHide || new Set()).add(p); }
    if (camp) camp.update(dt, t, !ctl.loaded);
    if (fun) fun.update(dt, t);
    nt.tick(dt, t);
    if (Q) Q.update(dt, t);
    for (const p of npcs) { if (p.wk) continue; if (p.q) { if (!p.path) p.moving = false; if (p.state === 'talk' && !p.sit) p.face = (me.x - p.x) * rgt.x + (me.z - p.z) * rgt.z > 0 ? 1 : -1; if (p.nod > 0) p.nod -= dt; continue; } p.moving = false;
      if (p.state === 'talk') { p.face = (me.x - p.x) * rgt.x + (me.z - p.z) * rgt.z > 0 ? 1 : -1; continue; }
      if (p.state === 'stay') continue;
      if (p.state === 'pose') { p.moving = !!p.poseWalk; continue; }   /* 檢查用：停在指定的走路姿勢 */
      if (p.state === 'idle') { p.t -= dt; if (p.t <= 0) npcNext(p); continue; }
      const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.hypot(dx, dz); if (d < .1) { p.state = 'idle'; p.t = Math.random() < .3 ? rnd(3, 8) : rnd(.2, 1); continue; }
      const s = Math.min(d, p.sp * dt); p.x += dx / d * s; p.z += dz / d * s; p.moving = true; p.ph += dt * (4 + p.sp * 3); const sd = dx * rgt.x + dz * rgt.z; if (Math.abs(sd) > .05) p.face = sd > 0 ? 1 : -1; }
    for (const p of npcs) p.y = p.gy != null ? p.gy : (p.wk || p.q) && p.x >= PIER[0] && p.x <= PIER[2] && p.z >= PIER[1] && p.z <= PIER[3] ? Math.max(.3, H(p.x, p.z)) : H(p.x, p.z);
    for (const p of npcs) if (p.hop > 0) { p.hop = Math.max(0, p.hop - dt * 1.1); p.y += Math.abs(Math.sin(p.hop * Math.PI * 2)) * .45; }
    for (const r of rods) { r.fl.position.y = r.fy + Math.sin(t * 1.7 + r.p.ph) * .05; r.fl.rotation.z = Math.sin(t * 1.3 + r.p.ph) * .2; }
    /* 站著沒事 4 秒，自己慢慢轉過來看鏡頭（平常都背對，看不到臉）；一走路或轉鏡頭就取消 */
    if (me.moving || pd || pinch || S.yv || S.fp || S.mode !== 'walk' || S.ent || S.seat || S.talk || me.jy || (G && G.busy) || (life && life.busy) || (Q && Q.talking) || ((fun && fun.cam()) || nt.cam())) { S.idT = 0; S.lookMe = null; }
    else if ((S.idT = (S.idT || 0) + dt) > 4 && !S.lookMe) S.lookMe = { a: Math.atan2(camPos.x - me.x, camPos.z - me.z) };
    /* 鏡頭 */
    let tx = S.seat?.harbor && camera.aspect<.85 ? 159 : me.x, tz = me.z; if (S.mode === 'edit') { tx = myHouse.x; tz = myHouse.z + (myHouse.f === 2 ? -1 : 1) * 3.2; }
    S.cam.x += (tx - S.cam.x) * Math.min(1, dt * 8); S.cam.z += (tz - S.cam.z) * Math.min(1, dt * 8); S.cam.y += ((S.mode === 'edit' ? 1.8 : 1.1 + (S.seat ? H(me.x, me.z) : me.y + Math.min(.23,me.depth*.22))) - S.cam.y) * Math.min(1, dt * 4);
    const aspect = cw / ch, dd = S.dist * (aspect < 1.4 ? 1.4 / aspect : 1);
    /* 鏡頭被地形（小丘）或房子擋住就平滑拉近，離開後慢慢退回 */
    const eyeMode = S.fp && S.mode === 'walk' && !(G && G.busy);
    if (eyeMode && S.fpK > .999) {
      S.fpK = 1;
      S.yaw0 = S.yaw;
      S.yawW = 0;
      S.camD ??= dd;
      camPos.copy(S.cam);
    } else { const dy0 = S.yaw - (S.yaw0 ?? S.yaw); S.yaw0 = S.yaw; S.yawW = (S.yawW || 0) + (clamp(dt > 0 ? dy0 / dt : 0, -4, 4) - (S.yawW || 0)) * Math.min(1, dt * 12);
      const cpp = Math.cos(S.pitch), spp = Math.sin(S.pitch); let want = S.mode === 'edit' ? dd : walls.reach(S.cam.x, S.cam.y, S.cam.z, sy * cpp, spp, cy * cpp, dd, S.yawW); for (let i = 1; i <= 24; i++) { const d = dd * i / 24, x = S.cam.x + sy * cpp * d, z = S.cam.z + cy * cpp * d, y = S.cam.y + spp * d, clr = Math.max(H(x,z)+.6, WL+(me.depth ? .06 : .6)) - y; if (d > want) break; if (clr > 0) { want = Math.min(want, Math.max(2.5, d - clr / Math.max(.15, spp + .15))); break; } }
      S.camD = S.camD == null ? want : S.camD + (want - S.camD) * Math.min(1, dt * (want < S.camD ? 12 : 2.5)); camPos.set(S.cam.x + sy * cpp * S.camD, S.cam.y + spp * S.camD, S.cam.z + cy * cpp * S.camD);
      S.camSd = (S.camSd || 0) + ((S.mode === 'edit' ? 0 : walls.side(camPos.x, camPos.y, camPos.z, rgt.x, rgt.z)) - (S.camSd || 0)) * Math.min(1, dt * 8); camPos.x += rgt.x * S.camSd; camPos.z += rgt.z * S.camSd; const gy = Math.max(H(camPos.x, camPos.z), WL) + .5; if (camPos.y < gy) camPos.y = gy; }
    /* 第一人稱：鏡頭放在角色眼睛高度，和第三人稱之間平滑過渡 */
    /* 背後沒空間（站在門口往外看）：鏡頭停在牆前面，升到頭頂上方越過肩膀看出去，不會整片都是後腦勺 */
    const nearK = S.mode === 'edit' ? 0 : smooth01((1.9 - S.camD) / 1.3), up = nearK * 1.05; camPos.y += up;
    S.fpK += ((eyeMode ? 1 : 0) - S.fpK) * Math.min(1, dt * 5);
    const fpK = S.fpK, cpf = Math.cos(S.fpP), spf = Math.sin(S.fpP);
    // 腳步以走過的距離推進。無骨架或模型尚未載入時，慢走縮短步幅。
    const distance = Math.hypot(me.x - stepX, me.z - stepZ);
    const grounded = me.moving && !me.depth && !S.seat && !me.air && !me.jy && !S.ent;
    const weight = grounded ? Math.min(1, distance / Math.max(.001, dt * WALK)) : 0;
    S.bobA = lerp(S.bobA || 0, weight, 1 - Math.exp(-dt * (grounded ? 13 : 16)));
    if (grounded && stride.time < t - dt - .0001)
      stride.phase = (stride.phase + Math.min(distance * Math.PI / (1.05 + .40 * S.fastK), dt * 14)) % (Math.PI * 2);
    const stp = stride.phase, stepAmp = S.bobA * (1 - (me.air || 0));
    const bobY = -Math.cos(2 * stp) * (.017 + .006 * S.fastK) * stepAmp;
    const bobX = Math.sin(stp) * .011 * stepAmp;
    eyeV.set(me.x + rgt.x * bobX, (me.jy || 0) + (S.seat ? S.seat.y + (S.seat.k === 'lie' ? .42 : .82) : me.y + 1.64) + bobY, me.z + rgt.z * bobX);  /* 戶外站姿：標準身高 2.05 的 80% */
    const upK = clamp((.3 - S.pitch) / .26, 0, 1);  /* 鏡頭壓得越低，看的點越往上抬（看得到天空），但抬多少要看鏡頭多遠，近的時候抬太多人會被擠出畫面 */
    lookV.set(S.cam.x, S.cam.y + .4 + upK * Math.min(2.2, S.camD * .11) + up * .8, S.cam.z); lookFP.set(eyeV.x - sy * cpf * 10, eyeV.y + spf * 10, eyeV.z - cy * cpf * 10);
    if(me.depth)camPos.y=Math.max(WL+.22,camPos.y); camPos.lerp(eyeV, fpK); lookV.lerp(lookFP, fpK);
    const meV = fpK < .5 && !S.hideMe && (S.mode === 'edit' || S.camD > .75); me.grp.visible = meV; me.sh.visible = meV && !me.depth; if (me.tag) me.tag.visible = !me.depth && meV && S.camD > 3 && !S.seat?.harbor && !(S.seat && S.seat.camp);   /* 鏡頭貼近時名字牌會大到擋住整個畫面 */
    roamingWorld.camera(camPos,lookV);
    camera.position.copy(camPos); camera.lookAt(lookV);
    const pc = (fun && fun.cam()) || nt.cam() || outing.view(); if (pc) { camPos.copy(pc.pos); camera.position.copy(pc.pos); camera.lookAt(pc.at); me.grp.visible = me.sh.visible = true; }
    const fvOn = fishing && fishing.cam(dt, t); if (fvOn) { camPos.copy(camera.position); if (fishing.hideMe) { me.grp.visible = me.sh.visible = false; if (me.tag) me.tag.visible = false; } }
    if (!window.__h3scale) {
      const fixed = fvOn || pc || S.mode !== 'walk' || (G && G.busy);
      budget.tick(frameMs, fixed ? 'fixed' : eyeMode ? 'eye' : 'walk',
        cw, ch, me.moving, S.yaw, S.pitch, document.hidden);
    }
    if (!fvOn) {
      const fov = pc?.fov || 38 + 27 * (pc ? 0 : fpK > .999 ? 1 : fpK < .001 ? 0 : fpK);
      if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
    }
    if (fpK > .01) { const k = stepAmp * fpK * .4; camera.rotateZ(Math.sin(stp) * .0012 * k); camera.rotateX(-Math.abs(Math.cos(stp)) * .001 * k); }  /* 踏步時畫面跟著微微歪、點一下 */
    /* 人 */
    for (const p of people) { if (p.gone) { p.grp.visible = p.sh.visible = false; if (p.bub) p.bub.visible = false; continue; } if (p !== me) {p.grp.visible=true;p.sh.visible=!p.depth;} legTick(p, p.moving); jumpTick(p, dt, p === me ? hopper.ring : null); const w = p.w, hh = p.h, walk = p.moving, s = Math.sin(p.ph), bob = walk ? Math.abs(s) * .06 : 0, tilt = (walk ? s * .06 : Math.sin(t * 1.6 + p.ph) * .01) - (p.nod > 0 ? Math.sin(clamp(p.nod / .9, 0, 1) * Math.PI) * .2 : 0) - (p.wk && walk && p.wd.id === 'w04' ? .1 : 0), sq = walk ? 1 + Math.cos(p.ph * 2) * .025 : 1 + Math.sin(t * 1.6 + p.ph) * .008;
      if (p.ch) { chibiStep(p, dt, t, p.state === 'talk' ? me : (p === me && S.talk ? S.talk : null)); const jy = p.jy || 0, js = 1 - Math.min(.35, jy * .35); p.grp.position.set(p.x, (p.y || 0) + jy, p.z); p.sh.position.set(p.x, (p.y || 0) + .07, p.z); p.sh.scale.set(hh * .5 * js, hh * .34 * js, 1); }
      else { p.grp.position.set(p.x, (p.y || 0) + bob + (p.jy || 0), p.z); p.m.rotation.set(0, Math.atan2(camPos.x - p.x, camPos.z - p.z), tilt * p.face); p.m.scale.set(w * p.face * (2 - sq), hh * sq, 1); p.sh.position.set(p.x, (p.y || 0) + .07, p.z); p.sh.scale.set(w * .7, w * .4, 1); }
      if (p.tag) p.tag.position.set(p.x, (p.y || 0) + (p.jy || 0) + hh + .35, p.z); if (p.bub) { p.bub.visible = p !== S.talk && !(p.bangT > S.t); p.bub.position.set(p.x, (p.q ? p.y || 0 : 0) + hh + .5 + Math.sin(t * 2.3 + p.ph) * .06, p.z); } }
    if(outing.flying){me.sh.visible=false;if(me.tag)me.tag.visible=false}
    hopper.tick(dt, fastNow && fpK < .5);
    /* 來訪的玩家：太遠不畫，名牌近一點才顯示 */
    for (const p of people) castStep(p);
    for (const p of guests) { const d = Math.hypot(p.x - camPos.x, p.z - camPos.z), v = d < 55; p.grp.visible = v; p.sh.visible = v && !p.sit; p.tag.visible = d < 30 && S.talk !== p; }
    if (W) W.late(dt, camPos);
    for (const p of guests) if (p.sitM && !p.ch) sitTick(p, camPos, t);
    if (camp) { camp.hush(!!pc); camp.late(camPos); }
    if (Q) Q.late(camPos, t);
    if (G) G.late();
    if (S.gHide) { for (const p of S.gHide) { p.grp.visible = p.sh.visible = false; if (p.tag) p.tag.visible = false; if (p.bub) p.bub.visible = false; } if (G && !G.busy) S.gHide = null; else S.gHide.clear(); }   /* 種花時走到鏡頭前面的人先不畫 */
    if (pc) for (const p of people) { if (p.tag) p.tag.visible = false; if (p.bub) p.bub.visible = false; }
    /* 動畫 */
    petals.visible=!reduced&&Math.abs(me.x+56)<31&&Math.abs(me.z)<22;
    if(petals.visible){
      for(let j=0;j<96;j++){const age=(t*.16+j*.618)%1;
        pollen.setXYZ(j,-72+(j*13.65)%31+age*4,5*(1-age),Math.sin(j*3.12)*5+Math.sin(t+j)*.7);}
      pollen.needsUpdate=true;
    }
    water.forEach((w, i) => { if (i === 0) w.rotation.z = t * .3; else w.scale.y = 1 + Math.sin(t * 6) * .08; });
    const bt = boatG; if (bt) { bt.position.y = env.water.position.y+.02 + Math.sin(t * 1.2) * .08; bt.rotation.z = Math.sin(t * .9) * .04; }
    WIND.value = t; for (const [c, ph] of sway) { c.rotation.z = Math.sin(t * 1.1 + ph) * .018; c.rotation.x = Math.cos(t * .9 + ph) * .012; }
    /* 路燈光暈（2026/12/01 閃爍）：鏡頭靠近 6 格內慢慢淡掉、太遠（55 格外）不畫，不會一大片忽然冒出來又消失 */
    if (S.night > .02) for (const l of glows) { if (!l.parent) continue; l.getWorldPosition(gwp); const d = gwp.distanceTo(camPos), k = (l.userData.pool ? 1 : clamp((d - 2.5) / 4.5, 0, 1)) * (l.userData.far ? clamp((420 - d) / 60, 0, 1) * (.42 + .2 * Math.min(1, d / 60)) : clamp((60 - d) / 12, 0, 1)); l.material.opacity = (l.userData.o || 0) * k * (l.userData.glow ? 1.9 : 1); l.visible = k > .01 && !l.userData.pool; }   /* 地上的光已經算進路燈光圖，不用再疊光圈 */
   
    if (!S.warmed) { S.warmed = 1; env.update(dt, me.x, me.z, S.camD || S.dist); env.warmup(); }
    distantBoat.visible=Math.hypot(camera.position.x-159,camera.position.z-34)<95;
    if(distantBoat.visible){
      distantBoat.position.set(166+1.15*Math.sin(.056*t),env.water.position.y+.02+.055*Math.sin(t*1.4),60);
      distantBoat.rotation.set(.031*Math.sin(t),1.19,.042*Math.cos(1.4*t));
    }
    updateVillageHomes(camera.position);
    hideTiny(dt); lean.update(dt, ch); if (glowB) glowB.sync();
    env.see(S.cam.x, S.cam.y + .2, S.cam.z, S.mode === 'walk' && !pc && !fvOn ? 1 - fpK : 0);
    env.update(dt, pc?.fx ?? me.x, pc?.fz ?? me.z, S.camD || S.dist); { const hid = []; if (fpK < .5 && !pc && !fvOn) for (const p of people) if (p !== me && p.grp && p.grp.visible && Math.hypot(p.x - camPos.x, p.z - camPos.z) < 1.2) { p.grp.visible = false; hid.push(p.grp); }   /* 鏡頭剛好退到別人身上：那個人這一格先不畫 */
      { const fd = scene.fog && scene.fog.density; if (pc?.fog && fd) scene.fog.density = fd * pc.fog; roamingWorld.draw(()=>{env.render(dt);}); if (pc?.fog && fd) scene.fog.density = fd; } for (const g of hid) g.visible = true; }
    if (S.snap) { const f = S.snap, c = document.createElement('canvas'), w = cv.width, h = cv.height, r = 3 / 2, sw = Math.min(w, h * r), sh = sw / r; S.snap = null; c.width = 1080; c.height = 720; c.getContext('2d').drawImage(cv, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, 1080, 720); f(c); }   /* 畫完同一格馬上抓，畫面才不會是空的 */
  }
  /* 小鎮變輕（lean.js）：會走動的人、海、草、天空不處理 */
  let glowB = null; const lean = makeLean(scene, camera, { own: () => myHouse && myHouse.g, leaf: SOFTM.leaf });
  async function leanTown() { const no = new Set([...people.map(p => p.grp), env.terrain, env.water, env.sky, env.clouds, env.grass()]), L = []; const go = q => { if (no.has(q)) return; if (q.isMesh) L.push(q); for (const c of q.children) go(c); }; go(scene); glowB = glowBatch(scene, lamps, GLOW); await lean.ground(env.terrain, 128); return lean.run(L); }
  /* 由近畫到遠：被前面的房子擋住的地方，顯示卡就不用再算一次顏色。合併過的街景原點都在島中間，要用自己的範圍算遠近 */
  renderer.setOpaqueSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || (a.object._ld ?? a.z) - (b.object._ld ?? b.z) || a.id - b.id);
  /* 模型載入完才開始畫（御覽版：模型內嵌在頁面裡） */
  env.setTime(hourNow());
  /* 花草樹木模型（4.5MB）：第一次進島才下載，之後瀏覽器記住（sw.js 的 img 快取）；下載時島上顯示進度 */
  /* o.ld：頁面給的載入畫面（index.html 的 islLoad）。set(到哪, 約幾秒) 會先慢慢爬，所以每段卡住之前就要先叫；沒給（預覽頁）就用一行字 */
  const ld = o.ld || (() => { const e = document.createElement('div'); e.className = 'tw3load'; e.style.zIndex = '30'; e.innerHTML = '🏮 正在把島蓋起來…'; root.appendChild(e); return { set() { }, done() { e.remove(); }, fail(m) { e.innerHTML = m; } }; })(); ctl.loaded = false;
  const glbP = o.glb ? Promise.resolve(o.glb) : natureGlb(p => ld.set(.5 + p * .1, .5));
  ctl.ready = glbP.then(buf => new Promise((ok, no) => { if (S.dead) return; ld.set(.7, 3); setTimeout(() => env.load(buf, async st => { if (S.dead) return; applyTime(hourNow()); lastH = hourNow(); updInfo(); resize();
    /* 最花時間的準備（著色器、第一次畫整座島）都在載入畫面還蓋著的時候做完，玩家看到島時就不會頓 */
    try { await leanTown(); } catch (e) { console.warn('lean', e); }
    if (S.dead) return;
    try { await env.prepare(k => k < .84 ? ld.set(.7 + k * .15, .6) : ld.set(.97, 9)); } catch (e) { console.warn('prepare', e); }
    if (S.dead) return; if (!document.contains(cv)) { dispose(); return; }
    if (camp) camp.ready();
    if (W) W.seed();
    S.last = performance.now(); frame(S.last); requestAnimationFrame(() => { ld.done(); ctl.loaded = true; ok(st); }); }, e => { console.error(e); ld.fail('島上的花草樹木載入失敗，請檢查網路後再進來一次'); no(e); }), 30); })).catch(e => { console.error(e); ld.fail('島上的花草樹木載入失敗，請檢查網路後再進來一次'); });
  return ctl;
}
