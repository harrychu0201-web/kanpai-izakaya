/* 招牌菜工房：切開看到的樣子（2026-12-23，Harry 看圖同意要修番茄，其他食材逐一比對後一起改）
   每種食材一個上色函式：u＝離中心多遠（0 中心、1 外皮），a＝角度，x／y＝切面上的左右、高低（-1～1），r＝固定的亂數（種子、油花）。
   真實構造：番茄＝外壁、五條隔膜、膠質裡的種子；檸檬＝皮、白瓤、十瓣；甜椒、辣椒＝空心＋籽；南瓜＝皮、厚肉、瓜囊；
   玉米＝一圈玉米粒包著芯；青蔥＝一層一層；五花肉＝皮、油、肉交錯；鮭魚＝橘肉夾白色油線。 */
import { Color } from 'three';
const C = {}, c = h => C[h] || (C[h] = new Color(h)), mix = (a, b, t) => c(a).clone().lerp(c(b), Math.max(0, Math.min(1, t)));
const wall = (a, k) => Math.abs(Math.cos(a * k / 2)); // 0＝正好在隔膜上，k 條隔膜
const tomato = (u, a, x, y, r) => u > .97 ? c('#a81408') : u > .74 ? mix('#e23a22', '#cf2a16', (u - .74) * 5) : u < .2 ? c('#ee6a4c') : wall(a, 5) < .32 ? c('#e4442c') : r > .74 && u > .34 && u < .68 ? c('#f3cf7c') : c('#b9260f');
export const SECTIONS = {
  tomato: { n: 50, f: tomato }, cherry_tomato: { n: 30, f: tomato },
  lemon: { n: 60, f: (u, a) => u > .96 ? c('#e8c410') : u > .85 ? c('#fff8dc') : u < .1 || wall(a, 10) < .3 ? c('#fff3c0') : mix('#f7dc48', '#eec51e', u) },
  apple: { n: 40, f: (u, a) => u > .97 ? c('#b8201c') : u > .2 && u < .3 && wall(a, 5) > .93 ? c('#4a2412') : u < .32 && wall(a, 5) > .55 ? c('#e6cd86') : mix('#fdf3cc', '#f6e4a8', u) },
  strawberry: { n: 26, f: u => u < .3 ? mix('#fff4ea', '#f9c0ae', u * 3) : u < .8 ? mix('#f9b0a0', '#e0402e', (u - .3) * 2) : c('#c41c16') },
  banana: { n: 30, f: (u, a) => u > .95 ? c('#dcae28') : u > .86 ? c('#fdf6d8') : u > .08 && u < .4 && wall(a, 3) < .35 ? c('#c79a54') : c('#f8e7ac') },
  pumpkin: { n: 48, f: (u, a, x, y, r) => u > .96 ? c('#1f4420') : u > .91 ? c('#b7a23a') : u > .52 ? mix('#e36c04', '#f28f12', (u - .5) * 2) : u > .16 && r > .8 ? c('#fbe9b8') : mix('#a34406', '#c9630c', r) },
  bell_red: { n: 44, f: (u, a, x, y, r) => u > .86 ? c('#c8200f') : u > .79 ? c('#ee8474') : y > .5 && Math.abs(x) < .2 ? c('#f3e6b4') : y > -.05 && Math.abs(x) < .42 && r > .45 ? c('#fdf2c8') : mix('#6e0f0a', '#9c1c12', u) },
  chili: { n: 22, f: (u, a, x, y, r) => u > .7 ? c('#c8201a') : r > .5 ? c('#fbe6a8') : c('#e07a58') },
  eggplant: { n: 40, f: (u, a, x, y, r) => u > .96 ? c('#341640') : u > .3 && u < .75 && r > .86 ? c('#b49a62') : mix('#f6eecb', '#e6dcae', u) },
  corn: { n: 66, f: (u, a) => u < .42 ? mix('#fbf3d4', '#efe0a8', u * 2) : u < .52 ? c('#c9a652') : wall(a, 12) < .3 ? c('#c98e12') : mix('#ffe38a', '#f3b81c', (u - .5) * 2) },
  scallion: { n: 24, f: u => u < .15 ? c('#e9f3c8') : Math.sin(u * 24) > .1 ? c('#fbfdee') : c('#a6cb74') },
  sausage: { n: 34, f: (u, a, x, y, r) => u > .96 ? c('#b8402c') : r > .74 ? c('#fde6d6') : mix('#e98b74', '#dd7560', r) },
  pork_belly: { n: 48, f: (u, a, x, y) => { const h = y + .1 * Math.sin(x * 5); return h < -.72 ? c('#f0c8a0') : h < -.42 ? c('#fff2e4') : h < -.02 ? c('#d46a62') : h < .3 ? c('#fff2e4') : h < .74 ? c('#d97268') : c('#fbe6d6'); } },
  salmon: { n: 64, f: (u, a, x, y) => Math.sin(x * 13 + y * y * 4) > .8 ? c('#ffdcc0') : mix('#ee5f26', '#f47c40', Math.abs(y)) },
  beef_sirloin: { n: 44, f: (u, a, x, y, r) => u > .95 ? c('#f2d8b4') : r > .85 ? c('#f0c4ac') : mix('#b02a2c', '#cc4640', r) },
};
export const LEVELS = [.09, .18, .27, .36, .45, .54, .63, .72, .79, .85, .91, .955, 1];
export const speck = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
