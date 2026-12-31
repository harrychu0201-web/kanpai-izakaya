/* 星燈鎮加蓋（2026/12/31 Harry：「建築物密度可不可以高一點」「順便做其他有功能的設施」）
   五間店（都有事可以做）＋五棟住家＋房子之間的小東西。位置照給 Harry 看過的示意圖 1～10。
   真實構造：町屋＝石頭牆腳、木柱和橫樑、灰泥牆、格子窗、一樓出簷的瓦、二樓欄杆和木窗、屋瓦逐排壓。
   不會動的都掛在 shopG 底下，跟街景一起合併、遠處自動換簡單版（lean.js）；會動的（茶、花、籤筒、煙火）在 live() 才加。
   新增一間：SHOPS 加一行＋front 加擺設＋open()/act() 加玩法。 */
import { AdditiveBlending, Group, Mesh, MeshBasicMaterial, PlaneGeometry, TorusGeometry, Points, PointsMaterial, BufferGeometry, Float32BufferAttribute, Sprite, SpriteMaterial, Vector3, Color, CatmullRomCurve3, TubeGeometry } from 'three';

export const SHOPS = [
  { k: 'tea', x: -66, z: -24, n: '茶屋', label: '喝茶', ic: 'sit', two: 1, wall: '#ecd9b4', roof: '#6f7a62', cloth: '#7d9a6c' },
  { k: 'flower', x: -55, z: -24, n: '花店', label: '挑花', ic: 'pick', two: 0, wall: '#f3ddd0', roof: '#b9735c', cloth: '#e0a0a0' },
  { k: 'photo', x: -44, z: -24, n: '照相館', label: '拍照', ic: 'sign', two: 1, wall: '#cfdcd6', roof: '#6b7f8c', cloth: '#7fa3ae' },
  { k: 'omikuji', x: 67, z: -24, n: '開運籤舖', label: '抽籤', ic: 'pick', two: 0, wall: '#f4e6c8', roof: '#8d6a64', cloth: '#c9694f' },
  { k: 'hanabi', x: 77, z: -24, n: '煙火舖', label: '放煙火', ic: 'lamp', two: 1, wall: '#d9c4a4', roof: '#66707f', cloth: '#8a7fa6' },
];
/* 住家只有外觀，還沒有人住。牆、屋頂、門、窗每棟都不同 */
export const HOMES = [
  { x: -64.5, z: 7.6, f: 2, n: '柿子之家', ex: { wall: '#f29a38', roof: 'hip', roofC: '#8a5a34', door: 'grid', doorC: '#6b3f1f', win: 'shoji', porch: 1, fence: 'none', garden: 'pots' } },
  { x: 75.6, z: 7.6, f: 2, n: '海風之家', ex: { wall: '#6fb6ea', roof: 'gable', roofC: '#2f6bb8', door: 'round', doorC: '#f4efe2', win: 'round', porch: 1, fence: 'none', garden: 'flower' } },
  { x: -52, z: -42.6, f: 0, n: '竹影之家', ex: { wall: '#7cc06a', roof: 'gable', roofC: '#3a3a44', door: 'grid', doorC: '#6b3f1f', win: 'shoji', porch: 0, fence: 'wood', garden: 'tree' } },
  { x: 24, z: -42.6, f: 0, n: '花見之家', ex: { wall: '#f29ab8', roof: 'round', roofC: '#d8452f', door: 'arch', doorC: '#6b3f1f', win: 'arch', porch: 1, fence: 'white', garden: 'flower' } },
  { x: 72, z: -42.6, f: 0, n: '朝日之家', ex: { wall: '#f6cf4a', roof: 'gable', roofC: '#3f8f4f', door: 'arch', doorC: '#3f8f4f', win: 'square', porch: 1, fence: 'hedge', garden: 'pots' } },
];
const TEA = [['焙茶', '#a8683a', '烤過的香氣慢慢散開，肩膀跟著鬆下來。'], ['抹茶', '#8aa84e', '先苦後甘，剛好配一點風。'], ['櫻花茶', '#eeb2b4', '花瓣在杯子裡慢慢打開。']];
const FLOWER = [['春日粉', ['#e8a0a0', '#f6efe2', '#f0c3c0']], ['向日黃', ['#f0cf7a', '#e9a84e', '#f6efe2']], ['夜空紫', ['#c9a6cf', '#8fa8c0', '#f6efe2']]];
const BACK = ['櫻花', '海邊', '星空'];
const LUCK = [['大吉', '好事已經在路上了。', '去廣場走一圈，跟第一個遇到的人打招呼'], ['大吉', '想做的事，今天很順手。', '到睡蓮池釣一條魚'], ['中吉', '慢一點，反而比較快。', '在長椅上坐一會兒'], ['中吉', '有人正想著你。', '去按一戶鄰居的門鈴'], ['小吉', '小小的收穫，也算收穫。', '到海邊撿一個貝殼'], ['小吉', '換條路走，會看到不一樣的東西。', '沿著上山的路走一段'], ['吉', '今天適合把心放空。', '去茶屋點一杯沒喝過的茶'], ['吉', '留個紀念吧。', '到照相館拍一張照'], ['末吉', '好運在晚一點的時候。', '天黑以後去放一次煙火'], ['末吉', '先苦後甘。', '買……不，挑一束花帶回家門口']];
LUCK[9][2] = '挑一束花擺在家門口';
const FIRE = [['牡丹', 0], ['垂柳', 1], ['愛心', 2]];

export function newTown(C) {
  const { scene, H, box, cyl, sph, glowS, winMat, emis, leafy, bloom, lam, footStones, tileGable, houseTex, signTex, ctex, buildHouse, collectStatic, solids, solidC, KEEP, seatAt, SEATS, walls, HW, HD, FONT } = C;
  const wood = '#a87a50', dark = '#8a6040', cream = '#f6ecd8';
  const lots = [], S = {};

  /* ── 小東西 ── */
  const put = (x, z, ry = 0) => { const g = new Group(); g.position.set(x, H(x, z), z); g.rotation.y = ry; g.userData.shopG = 1; scene.add(g); return g; };
  function pot(x, y, z, g, c = '#c47d5a', f = '#e8a0a0', s = 1) { cyl(.24 * s, .17 * s, .36 * s, c, x, y + .18 * s, z, g, 12); cyl(.27 * s, .27 * s, .06 * s, c, x, y + .36 * s, z, g, 12); leafy(x, y + .52 * s, z, .26 * s, g); bloom(x - .1 * s, y + .74 * s, z + .06, f, g, .17 * s); bloom(x + .12 * s, y + .68 * s, z - .04, '#f6efe2', g, .15 * s); }
  function bamboo(x, z, len, ry) { const g = put(x, z, ry), n = Math.round(len / .3); for (let i = 0; i <= n; i++) { const h = 1.02 + Math.sin(i * 2.3) * .06; cyl(.055, .06, h, i % 3 ? '#c2a274' : '#b3925f', -len / 2 + i * len / n, h / 2, 0, g, 7); } for (const y of [.32, .8]) { const r = cyl(.045, .045, len + .16, '#9c7b4b', 0, y, .075, g, 7); r.rotation.z = Math.PI / 2; } for (let i = 0; i <= n; i += 3) box(.09, .1, .16, '#6b5334', -len / 2 + i * len / n, .8, .04, g, false);
    const c = Math.cos(ry), s = Math.sin(ry); for (let i = 0; i <= len / .5; i++) { const u = -len / 2 + i * .5; solidC.push([x + u * c, z - u * s, .2]); } }
  function laundry(x, z, ry, cs) { const g = put(x, z, ry); for (const q of [-1.5, 1.5]) { cyl(.055, .075, 2.1, dark, q, 1.05, 0, g, 8); box(.09, .09, .5, dark, q, 2.02, 0, g); cyl(.2, .24, .12, '#a8967a', q, .06, 0, g, 12); } const p = cyl(.035, .035, 3.3, '#c2a274', 0, 2.09, 0, g, 7); p.rotation.z = Math.PI / 2;
    cs.forEach((c, i) => { const u = -1.08 + i * .72; if (i % 2) { box(.52, .72, .045, c, u, 1.7, .01, g); for (const q of [-1, 1]) { const a = box(.25, .24, .045, c, u + q * .33, 1.9, .01, g); a.rotation.z = q * .5; } } else { const t = box(.56, .94, .035, c, u, 1.6, 0, g); t.rotation.x = .035; box(.57, .07, .04, cream, u, 1.27, .02, g, false); } for (const q of [-.18, .18]) box(.035, .12, .07, '#c4694c', u + q, 2.08, .02, g, false); });
    for (const q of [-1.5, 1.5]) solidC.push([x + q * Math.cos(ry), z - q * Math.sin(ry), .24]); }
  function bike(x, z, ry, c) { const g = put(x, z, ry); const rod = (a, b, r, m) => { const t = new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(...a), new Vector3(...b)]), 1, r, 6), lam(m)); t.castShadow = true; g.add(t); };
    for (const q of [-.58, .58]) { const w = new Mesh(new TorusGeometry(.35, .035, 6, 20), lam('#5f5650')); w.position.set(q, .37, 0); w.castShadow = true; g.add(w); for (let i = 0; i < 4; i++) { const s = box(.66, .012, .012, '#d8cdb8', q, .37, 0, g, false); s.rotation.z = i * Math.PI / 4; } cyl(.05, .05, .1, '#d8cdb8', q, .37, 0, g, 8).rotation.x = Math.PI / 2; }
    rod([-.58, .37, 0], [-.2, .84, 0], .028, c); rod([-.58, .37, 0], [-.05, .36, 0], .028, c); rod([-.05, .36, 0], [-.22, .92, 0], .03, c); rod([-.05, .36, 0], [.42, .82, 0], .035, c); rod([.58, .37, 0], [.38, 1.02, 0], .03, c); rod([.38, 1.02, -.24], [.38, 1.02, .24], .022, '#8a7f74'); sph(.12, dark, -.23, .95, 0, g, 1.35, .5, .8);
    box(.36, .24, .34, '#c2a274', .66, .93, 0, g); for (const q of [-1, 1]) box(.38, .035, .37, dark, .66, .93 + q * .11, 0, g, false); for (let i = 0; i < 3; i++) sph(.09, ['#d0593c', '#e8a63c', '#b0c652'][i], .57 + i * .09, 1.08, (i % 2 - .5) * .12, g); solidC.push([x, z, .5]); }
  function crates(x, z, ry) { const g = put(x, z, ry); for (const [u, y, a] of [[0, 0, .06], [.74, 0, -.1], [.32, .5, .16]]) { const q = new Group(); q.position.set(u, y, 0); q.rotation.y = a; g.add(q); for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { box(.64, .13, .04, k % 2 ? '#c19263' : wood, 0, .09 + k * .155, s * .25, q); box(.04, .13, .5, k % 2 ? wood : '#c19263', s * .31, .09 + k * .155, 0, q); } for (const s of [-1, 1]) for (const t of [-1, 1]) box(.06, .48, .06, dark, s * .29, .24, t * .23, q, false); box(.58, .04, .46, dark, 0, .04, 0, q, false); } solidC.push([x + .35, z, .62]); }
  function steps(x, z0, z1) { const n = Math.max(1, Math.round(Math.abs(z1 - z0) / .72)), g = put(x, z0); for (let i = 0; i < n; i++) { const m = cyl(.36 + (i % 3) * .035, .4, .07, ['#bcab92', '#cbbca2', '#b0a088'][i % 3], Math.sin(i * 1.9) * .11, .035, (z1 - z0) * i / n, g, 9); m.scale.x = 1.22; m.rotation.y = i * 1.3; m.castShadow = false; } }

  /* ── 店面：木柱、灰泥牆、格子窗、一樓簷瓦、二樓欄杆 ── */
  function shop(s, i) {
    const g = put(s.x, s.z), W = 6.6, D = 5, bz = -.2, top = s.two ? 5.7 : 3.6, wallM = lam('#fff', { map: houseTex(s.wall) });
    box(W + .5, .3, D + .7, '#cdbb98', 0, .15, 0, g); footStones(g, W, D, bz, i * 37 + 11); box(W, top - .3, D, wallM, 0, .3 + (top - .3) / 2, bz, g);
    const f = bz + D / 2;
    for (const x of [-W / 2, W / 2]) for (const z of [f, bz - D / 2]) box(.3, top, .3, wood, x, top / 2 + .1, z, g);
    for (const x of [-.95, .95]) box(.2, 2.75, .2, wood, x, 1.6, f + .03, g);
    box(W + .3, .26, .3, wood, 0, 3.4, f + .03, g); box(W + .2, .18, .2, dark, 0, .44, f + .03, g);
    for (const z of [-1.5, .9]) for (const q of [-1, 1]) box(.12, top - .4, .2, wood, q * (W / 2 + .02), top / 2 + .1, bz + z, g);
    /* 側面和背面的窗，從旁邊小路走過也有東西看 */
    for (const q of [-1, 1]) { const u = q * (W / 2 + .05); box(.05, 1.1, 1.3, winMat('#cfe0dc', '#ffcf7a'), u, 1.95, bz - .3, g, false); for (const z of [-.68, 0, .68]) box(.1, 1.24, .08, dark, u + q * .02, 1.95, bz - .3 + z, g, false); for (const y of [1.36, 1.95, 2.54]) box(.1, .08, 1.44, dark, u + q * .02, y, bz - .3, g, false); const e = box(.5, .08, 1.7, s.roof, u + q * .2, 2.78, bz - .3, g); e.rotation.z = -q * .28; }
    { const u = bz - D / 2 - .05; for (const x of [-1.6, 1.6]) { box(1.4, 1, .05, winMat('#cfe0dc', '#ffcf7a'), x, 2, u, g, false); for (const q of [-.74, 0, .74]) box(.08, 1.14, .1, dark, x + q, 2, u - .02, g, false); for (const y of [1.46, 2.54]) box(1.56, .08, .1, dark, x, y, u - .02, g, false); } }
    /* 正面兩扇格子窗 */
    for (const x of [-2.05, 2.05]) { box(1.95, 1.6, .05, winMat('#dfe9e2', '#ffd58a'), x, 1.78, f + .03, g, false); for (let k = 0; k <= 6; k++) box(k % 6 ? .045 : .1, 1.7, .1, k % 6 ? wood : dark, x - .97 + k * .324, 1.78, f + .08, g, false); for (const y of [.95, 1.95, 2.6]) box(2.04, .075, .12, dark, x, y, f + .08, g, false); box(2.15, .1, .36, wood, x, .9, f + .18, g); }
    box(1.7, 2.3, .06, '#4a3222', 0, 1.5, f + .02, g, false); box(1.45, 2.05, .04, winMat('#6b4a30', '#ffc46e'), 0, 1.42, f + .06, g, false);
    /* 一樓出簷：一片片瓦 */
    { const tones = [0, .035, -.035].map(d => { const h = {}; const c = new Color(s.roof); c.getHSL(h); return '#' + new Color().setHSL(h.h, h.s, h.l + d).getHexString(); }); for (let r = 0; r < 3; r++) for (let k = 0; k < 13; k++) { const m = box(.56, .11, .62, tones[(k * 5 + r * 2) % 3], -3.42 + k * .57 + (r % 2 ? .06 : 0), 3.5 - r * .17, f + .3 + r * .42, g); m.rotation.x = .36; } for (let k = 0; k < 13; k++) { const m = cyl(.13, .13, .1, tones[0], -3.42 + k * .57, 3.08, f + 1.46, g, 10); m.rotation.x = Math.PI / 2; } box(7.5, .1, .12, dark, 0, 3.02, f + 1.36, g); for (const x of [-3.3, 3.3]) { const b = box(.11, .11, 1.25, dark, x, 2.86, f + .66, g); b.rotation.x = -.45; } }
    if (s.two) { /* 二樓：窗、欄杆、窗簾邊的燈光 */
      for (const x of [-2, 0, 2]) { box(1.5, 1.15, .05, winMat('#efe6d0', '#ffcf7a'), x, 4.68, f + .03, g, false); for (const q of [-.78, -.26, .26, .78]) box(.07, 1.26, .1, dark, x + q, 4.68, f + .06, g, false); for (const y of [4.08, 4.7, 5.28]) box(1.64, .07, .1, dark, x, y, f + .06, g, false); }
      box(W + .1, .1, .6, wood, 0, 3.86, f + .3, g); box(W + .1, .1, .1, wood, 0, 4.5, f + .55, g); for (let k = 0; k <= 16; k++) box(k % 4 ? .055 : .11, .66, k % 4 ? .055 : .11, k % 4 ? wood : dark, -3.28 + k * .41, 4.18, f + .55, g, false);
      for (const x of [-2.6, 2.6]) pot(x, 3.9, f + .28, g, '#8fa8a0', i % 2 ? '#f0cf7a' : '#e8a0a0', .8); }
    tileGable(g, s.roof, W + .9, 3.15, s.two ? 1.55 : 1.8, top + .1, bz);
    for (const q of [-1, 1]) for (let r = 0; r < 5; r++) box(.1, .36, 4.9 - r * 1.02, r % 2 ? s.wall : wallM, q * (W / 2 - .06), top + .22 + r * .32, bz, g);
    /* 暖簾、招牌、燈籠 */
    const nt = ctex(256, 96, (x, w, h) => { for (let k = 0; k < 4; k++) { x.fillStyle = s.cloth; x.fillRect(2 + k * 64, 0, 60, h - (k % 2) * 5); } x.fillStyle = '#fff6e4'; x.beginPath(); x.arc(128, 44, 29, 0, 7); x.fill(); x.fillStyle = s.cloth; x.font = `900 36px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.n[0], 128, 46); });
    const nr = new Mesh(new PlaneGeometry(1.75, .66), new MeshBasicMaterial({ map: nt, transparent: true, side: 2 })); nr.position.set(0, 2.42, f + .2); g.add(nr); const rl = cyl(.035, .035, 1.95, dark, 0, 2.76, f + .2, g, 7); rl.rotation.z = Math.PI / 2;
    const sy = 3.78, sz = f + 1.02; box(3.3, .86, .12, dark, 0, sy, sz, g); const sg = new Mesh(new PlaneGeometry(3.1, .7), new MeshBasicMaterial({ map: signTex(s.n) })); sg.position.set(0, sy, sz + .07); g.add(sg);
    for (const q of [-1, 1]) { const x = q * 1.22; sph(.23, emis('#f0a878'), x, 2.36, f + .5, g, 1, 1.25, 1); for (const y of [-.3, .3]) cyl(.11, .11, .07, '#5f4636', x, 2.36 + y, f + .5, g, 10); } glowS(0, 2.3, f + .8, 3.4, g);
    front[s.k](g, f, s);
    solids.push([s.x - 3.5, s.z - 3, s.x + 3.5, s.z + 2.5]); lots.push([s.x - 3.9, s.z - 3.3, s.x + 3.9, s.z + 4.4]);
    s.face = { x: s.x, z: s.z + 2.95 };
  }
  const front = {
    tea(g, f) { /* 紅布長凳、和傘、茶釜 */
      for (const q of [-1, 1]) for (const z of [-.2, .2]) box(.11, .46, .11, dark, 2.4 + q * .85, .23, f + 1.2 + z, g); box(2, .1, .62, wood, 2.4, .5, f + 1.2, g); box(1.94, .05, .66, '#c9624c', 2.4, .57, f + 1.2, g); box(1.94, .24, .035, '#b8553f', 2.4, .45, f + 1.53, g);
      cyl(.045, .055, 3, dark, 3.5, 1.5, f + 1.55, g, 8); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, m = box(.72, .045, 1.32, i % 2 ? '#c9624c' : '#d57a62', 3.5 + Math.sin(a) * .68, 2.88, f + 1.55 + Math.cos(a) * .68, g); m.rotation.order = 'YXZ'; m.rotation.y = a; m.rotation.x = .32; } sph(.1, dark, 3.5, 3.14, f + 1.55, g);
      const q = -2.3; box(1.3, .62, .75, wood, q, .6, f + .85, g); box(1.45, .08, .88, '#c19263', q, .95, f + .85, g); sph(.3, '#5f5a56', q - .2, 1.24, f + .85, g, 1, .84, 1); cyl(.14, .17, .07, '#77706c', q - .2, 1.49, f + .85, g, 12); sph(.05, dark, q - .2, 1.56, f + .85, g); for (let i = 0; i < 3; i++) cyl(.085, .065, .13, ['#8aa84e', '#f3e8d2', '#aecfda'][i], q + .22 + (i % 2) * .2, 1.06, f + .7 + i * .13, g, 10);
      solids.push([SHOPS[0].x + 1.3, SHOPS[0].z + f + .9, SHOPS[0].x + 3.6, SHOPS[0].z + f + 1.6]); seatAt(g, 2.05, 1.2 + f, .6, 'sit', 2.05, 2.15 + f); S.teaSeat = SEATS[SEATS.length - 1]; S.cup = [SHOPS[0].x + 2.75, .6, SHOPS[0].z + f + 1.2]; },
    flower(g, f) { /* 兩側階梯花架，一桶一桶的花 */
      const cs = ['#e8a0a0', '#f0cf7a', '#f6efe2', '#c9a6cf', '#e9907a', '#8fa8c0'];
      for (const q of [-1, 1]) for (let r = 0; r < 3; r++) { const x = q * 2.25, y = .2 + r * .34, z = f + 1.35 - r * .42; box(2.1, .07, .44, r % 2 ? wood : '#c19263', x, y, z, g); for (const s of [-1, 1]) box(.07, y, .36, dark, x + s * .98, y / 2, z, g); for (let i = 0; i < 4; i++) { const u = x - .75 + i * .5, c = cs[(i + r * 2 + (q > 0 ? 3 : 0)) % 6]; cyl(.17, .13, .3, i % 2 ? '#aebfbd' : '#c47d5a', u, y + .19, z, g, 11); leafy(u, y + .42, z, .2, g); for (let k = 0; k < 4; k++) bloom(u + Math.cos(k * 1.7) * .11, y + .62 + (k % 2) * .07, z + Math.sin(k * 1.7) * .1, c, g, .17); } }
      for (let i = 0; i < 9; i++) { const x = -3 + i * .75, l = .2 + (i % 3) * .14; for (let k = 0; k < 3; k++) sph(.11, k % 2 ? '#96bd5e' : '#77a34a', x + Math.sin(k + i) * .05, 2.94 - k * l * .55, f + 1.32, g, 1, .8, .7); bloom(x, 2.8 - l, f + 1.4, cs[i % 6], g, .15); } },
    photo(g, f) { /* 三腳架老相機、相框牆；布景在店左邊 */
      const x = 2.35, z = f + 1.25; for (let i = 0; i < 3; i++) { const a = i * 2.094, m = cyl(.03, .04, 1.3, dark, x + Math.sin(a) * .22, .6, z + Math.cos(a) * .22, g, 7); m.rotation.order = 'YXZ'; m.rotation.y = a; m.rotation.x = -.34; } box(.5, .46, .32, wood, x, 1.42, z, g); box(.56, .08, .38, dark, x, 1.67, z, g); for (let i = 0; i < 4; i++) box(.42 - i * .03, .38 - i * .03, .06, i % 2 ? '#5f5650' : '#77706c', x, 1.42, z + .2 + i * .06, g, false); const l = cyl(.13, .15, .16, '#c9a05a', x, 1.42, z + .48, g, 16); l.rotation.x = Math.PI / 2; const e = cyl(.09, .09, .02, '#3f5560', x, 1.42, z + .57, g, 14); e.rotation.x = Math.PI / 2;
      for (let i = 0; i < 5; i++) { const u = -3 + i * .46, y = 1.35 + (i % 2) * .55; box(.4, .48, .05, i % 2 ? dark : '#c9a05a', u, y, f + .2, g); box(.3, .37, .03, ['#aecfda', '#f0c3c0', '#b8cc97', '#f0d793', '#c2adcc'][i], u, y, f + .235, g, false); }
      pot(-1.45, .02, f + 1.2, g); solidC.push([SHOPS[2].x + x, SHOPS[2].z + z, .45]); },
    omikuji(g, f) { /* 小鳥居、籤箱、綁籤的架子 */
      for (const q of [-1, 1]) { cyl(.13, .15, 3, '#c4694c', q * 1.55, 1.5, f + 1.55, g, 12); cyl(.2, .22, .22, '#77706c', q * 1.55, .11, f + 1.55, g, 12); } box(3.9, .2, .3, '#c4694c', 0, 2.62, f + 1.55, g); box(4.3, .22, .36, '#c4694c', 0, 3.02, f + 1.55, g); box(4.5, .1, .44, '#77706c', 0, 3.17, f + 1.55, g);
      for (let i = 0; i < 13; i++) { const m = sph(.09, i % 2 ? '#d9bd84' : '#c9a86a', -1.2 + i * .2, 2.46 - Math.sin(i / 12 * Math.PI) * .16, f + 1.6, g, 1.35, .9, .9); m.rotation.z = .6; } for (const x of [-.7, 0, .7]) for (let k = 0; k < 3; k++) box(.14, .15, .02, '#fffaf0', x + (k % 2) * .07, 2.17 - k * .13, f + 1.63, g, false);
      const q = 2.55; for (const s of [-1, 1]) box(.1, 1.5, .1, dark, q + s * .8, .75, f + 1.1, g); for (let r = 0; r < 3; r++) { box(1.6, .035, .035, '#c2a274', q, .62 + r * .36, f + 1.1, g, false); for (let i = 0; i < 9; i++) { const m = box(.055, .23, .03, i % 4 ? '#fffaf0' : '#f0c3c0', q - .68 + i * .17, .56 + r * .36, f + 1.13, g, false); m.rotation.z = Math.sin(i * 3 + r) * .22; } }
      box(1.15, .9, .7, wood, -2.45, .47, f + 1.05, g); box(1.3, .09, .84, '#c9694f', -2.45, .95, f + 1.05, g); S.tube = [SHOPS[3].x - 2.45, 1.0, SHOPS[3].z + f + 1.05]; solidC.push([SHOPS[3].x - 2.45, SHOPS[3].z + f + 1.05, .7], [SHOPS[3].x - 1.55, SHOPS[3].z + f + 1.55, .22], [SHOPS[3].x + 1.55, SHOPS[3].z + f + 1.55, .22], [SHOPS[3].x + 2.55, SHOPS[3].z + f + 1.1, .7]); },
    hanabi(g, f) { /* 煙火筒架、彩色火藥球、線香花火 */
      for (let i = 0; i < 5; i++) { const x = -3 + i * .42, h = .72 + (i % 3) * .2; cyl(.17, .19, h, ['#c9694f', '#6b8fa3', '#d9a85a', '#8d7684', '#7d9a6c'][i], x, h / 2 + .03, f + 1.15, g, 14); for (const y of [.18, h - .1]) cyl(.195, .195, .07, cream, x, y, f + 1.15, g, 14); cyl(.12, .12, .02, '#4a3a34', x, h + .035, f + 1.15, g, 12); } box(2.2, .09, .1, dark, -2.15, .42, f + 1.38, g);
      const q = 2.3; box(2, .7, .7, wood, q, .37, f + 1.1, g); box(2.12, .08, .84, '#c19263', q, .75, f + 1.1, g); for (let i = 0; i < 6; i++) { const u = q - .75 + i * .3, c = ['#c9694f', '#f0cf7a', '#6b8fa3'][i % 3]; sph(.14, c, u, .92, f + 1.0 + (i % 2) * .22, g); const t = new Mesh(new TorusGeometry(.14, .02, 5, 14), lam(cream)); t.position.set(u, .92, f + 1.0 + (i % 2) * .22); g.add(t); }
      solidC.push([SHOPS[4].x - 2.2, SHOPS[4].z + f + 1.15, .9], [SHOPS[4].x + 2.3, SHOPS[4].z + f + 1.1, .9]); },
  };
  SHOPS.forEach(shop);
  for (const h of HOMES) { const g = buildHouse(h.ex, h.n); g.position.set(h.x, H(h.x, h.z), h.z); g.rotation.y = h.f === 2 ? Math.PI : 0; g.userData.shopG = 1; scene.add(g); const s = h.f === 2 ? -1 : 1, zc = h.z - s * .6; solids.push([h.x - HW / 2 - .2, zc - HD / 2 - .2, h.x + HW / 2 + .2, zc + HD / 2 + .2]); const a = h.z - s * 3.4, b = h.z + s * 5.2; lots.push([h.x - HW / 2 - 1.6, Math.min(a, b), h.x + HW / 2 + 1.6, Math.max(a, b)]); }

  /* ── 房子之間：竹籬、曬衣架、腳踏車、木箱、踏石 ── */
  bamboo(-60.5, -25.4, 3.2, 0); bamboo(-49.5, -25.4, 3.2, 0); bamboo(72, -25.4, 2.4, 0);
  laundry(-60.5, -28.2, .12, ['#aecfda', '#f0c3c0', '#f0d793', '#b8cc97']); laundry(-45.4, -44, -.15, ['#f3e8d2', '#8fa8c0', '#e0a0a0', '#f0d793']); laundry(71, 10.9, .1, ['#b8cc97', '#f3e8d2', '#c2adcc', '#aecfda']); laundry(30.6, -44, .1, ['#f0c3c0', '#aecfda', '#f3e8d2', '#d9a85a']);
  bike(-60.4, -22.6, .25, '#6b8fa3'); bike(72, -22.7, -.3, '#c9694f'); bike(19, -39.6, .5, '#7d9a6c'); crates(-50.1, -22.8, .1); crates(-58.9, 7.4, .4); crates(80.2, 8.4, -.3);
  for (const [x, z] of [[-52, -38], [24, -38], [72, -38]]) steps(x, z, z + 1); steps(-60.5, -24.6, -21); steps(-49.5, -24.6, -21);
  for (const [x, z, c, f] of [[-61.8, -24.6, '#c47d5a', '#e8a0a0'], [-59.2, -24.5, '#8fa8a0', '#f0cf7a'], [-50.9, -24.5, '#c47d5a', '#c9a6cf'], [-48.2, -24.6, '#8fa8a0', '#e8a0a0'], [71.2, -24.6, '#c47d5a', '#f0cf7a'], [72.8, -24.6, '#8fa8a0', '#e8a0a0']]) pot(x, 0, z, put(0, 0), c, f);

  /* 照相布景：木框站在店右側的空地 */
  const BX = SHOPS[2].x - 5.4, BZ = SHOPS[2].z + 3.1;
  for (const l of lots) KEEP.push([(l[0] + l[2]) / 2, (l[1] + l[3]) / 2, 4.6]); KEEP.push([-60.5, -25, 2.6], [-49.5, -25, 2.6], [72, -25, 2.4], [BX, BZ, 2]);

  /* ───────── 會動的：整座島合併好以後才加 ───────── */
  function live(L) {
    const { me, S: IS, toast, infoCard, closeCard, sitOn, own, home, camera, sound, photo, night, GLOW } = L;
    const KEY = 'h3newtown'; let sv = {}; try { sv = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { } const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(sv)); } catch (_) { } };
    const btn = (a, t) => `<button class="h3n" type="button" data-i3="${a}">${t}</button>`;
    const snd = f => { let s = null; try { s = sound && sound(); } catch (_) { } if (s) try { f(s.ctx, s.out, s.ctx.currentTime + .01); } catch (_) { } };
    const tone = (hz, d, v, at = 0, type = 'sine', to = hz) => snd((x, o, t) => { const n = x.createOscillator(), g = x.createGain(); n.type = type; n.frequency.setValueAtTime(hz, t + at); n.frequency.exponentialRampToValueAtTime(to, t + at + d); g.gain.setValueAtTime(.0002, t + at); g.gain.exponentialRampToValueAtTime(v, t + at + .02); g.gain.exponentialRampToValueAtTime(.0002, t + at + d); n.connect(g); g.connect(o); n.start(t + at); n.stop(t + at + d + .03); });

    /* 茶：杯子放上長凳，熱氣往上飄 */
    const cup = new Group(); cup.position.set(...S.cup); cup.visible = false; scene.add(cup); cyl(.2, .2, .025, dark, 0, .02, 0, cup, 16); cyl(.105, .075, .17, '#f3e8d2', 0, .12, 0, cup, 14); const teaM = lam('#a8683a', {}).clone(); cyl(.09, .09, .012, teaM, 0, .2, 0, cup, 14);
    const steam = [0, 1, 2, 3].map(i => { const s = new Sprite(new SpriteMaterial({ map: GLOW, color: '#fff8ea', transparent: true, depthWrite: false, opacity: 0 })); s.userData.k = i / 4; cup.add(s); return s; }); let teaT = 0;

    /* 花：陶瓶擺在自己家門口 */
    const vase = new Group(); vase.position.set(home.x + 1.9, H(home.x + 1.9, home.door.z + .8), home.door.z + .8); scene.add(vase); vase.visible = false;
    function setVase(i) { while (vase.children.length) { const c = vase.children[0]; vase.remove(c); c.traverse(m => m.isMesh && m.geometry.dispose()); } vase.visible = i != null && !!FLOWER[i]; if (!vase.visible) return; cyl(.19, .13, .24, '#8fa8a0', 0, .13, 0, vase, 14); cyl(.12, .2, .22, '#a5bab3', 0, .35, 0, vase, 14); cyl(.16, .12, .06, '#8fa8a0', 0, .48, 0, vase, 14); for (let k = 0; k < 9; k++) { const a = k * 2.4, r = k ? .1 + (k % 3) * .07 : 0; if (k % 3 === 0) leafy(Math.cos(a) * .14, .56, Math.sin(a) * .14, .17, vase); bloom(Math.cos(a) * r, .82 + (k % 4) * .07 - r * .3, Math.sin(a) * r, FLOWER[i][1][k % 3], vase, .24); } }
    if (own && sv.fl != null) setVase(sv.fl);

    /* 照相布景：三張畫，換著用 */
    const paint = i => ctex(512, 384, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); (i === 0 ? ['#cfe4ea', '#f7e6e2'] : i === 1 ? ['#a9d5e2', '#eaf3e6'] : ['#33406b', '#8d7aa0']).forEach((c, k) => g.addColorStop(k, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); const R = (() => { let s = 7 + i; return () => (s = s * 16807 % 2147483647) / 2147483647; })(); const dot = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
      if (i === 0) { x.fillStyle = '#b8cc97'; x.beginPath(); x.ellipse(256, 410, 420, 120, 0, 0, 7); x.fill(); x.strokeStyle = '#8a6040'; x.lineCap = 'round'; for (const [a, b, c, d, e] of [[-10, 400, 70, 60, 34], [50, 170, 190, 90, 15], [525, 400, 450, 60, 34], [465, 190, 330, 95, 15]]) { x.lineWidth = e; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 + 12, (b + d) / 2, c, d); x.stroke(); } for (let k = 0; k < 230; k++) { const s = k % 2, a = R() * 200 + (s ? 0 : 312), b = R() * R() * 190; dot(a, b, 9 + R() * 13, ['#f0b8c0', '#f7d3d6', '#e8a0ae'][k % 3]); } for (let k = 0; k < 34; k++) dot(R() * w, 170 + R() * 200, 3 + R() * 3, '#f0b8c0'); }
      else if (i === 1) { x.fillStyle = '#7dbdc4'; x.fillRect(0, 190, w, 110); x.strokeStyle = '#d8eeea'; x.lineWidth = 4; for (let k = 0; k < 6; k++) { x.beginPath(); for (let a = 0; a <= w; a += 8) x.lineTo(a, 206 + k * 16 + Math.sin(a / 26 + k) * 3); x.stroke(); } x.fillStyle = '#f0dfb4'; x.beginPath(); x.moveTo(0, 306); x.quadraticCurveTo(250, 268, w, 312); x.lineTo(w, h); x.lineTo(0, h); x.fill(); for (const [a, b] of [[90, 70], [350, 52], [440, 104]]) for (const [p, q, r] of [[0, 0, 26], [28, 6, 20], [-27, 8, 18]]) dot(a + p, b + q, r, '#fffaf0'); x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(396, 192); x.lineTo(396, 122); x.lineTo(440, 184); x.fill(); x.fillStyle = '#c4694c'; x.beginPath(); x.moveTo(366, 194); x.lineTo(446, 194); x.lineTo(430, 214); x.lineTo(380, 214); x.fill(); dot(84, 338, 14, '#e8a07a'); dot(420, 346, 10, '#f0c3c0'); }
      else { for (let k = 0; k < 130; k++) dot(R() * w, R() * 280, 1 + R() * 2.4, k % 5 ? '#fff6dc' : '#ffd98c'); dot(400, 78, 36, '#ffe7b0'); dot(384, 70, 32, '#46507a'); x.fillStyle = '#4b4a6a'; x.beginPath(); x.moveTo(0, 330); for (const [a, b] of [[80, 262], [150, 316], [250, 240], [340, 318], [430, 270], [512, 322]]) x.lineTo(a, b); x.lineTo(w, h); x.lineTo(0, h); x.fill(); for (let k = 0; k < 15; k++) { x.fillStyle = '#5f536a'; x.fillRect(k * 36 - 4, 336 + (k % 3) * 8, 27, 50); x.fillStyle = '#ffd98c'; x.fillRect(k * 36 + 4, 348 + (k % 3) * 8, 8, 9); } } });
    const PT = [0, 1, 2].map(paint), bg = new Group(); bg.position.set(BX, H(BX, BZ), BZ); scene.add(bg); const pm = new MeshBasicMaterial({ map: PT[0], color: '#ece4d8' }), pp = new Mesh(new PlaneGeometry(3.4, 2.55), pm); pp.position.set(0, 1.52, .06); bg.add(pp); box(3.4, 2.55, .06, '#c19263', 0, 1.52, 0, bg); for (const q of [-1, 1]) { box(.13, 2.95, .13, dark, q * 1.76, 1.47, 0, bg); const b = box(.09, 1.6, .09, dark, q * 1.76, .72, -.42, bg); b.rotation.x = .55; box(3.6, .12, .13, dark, 0, q > 0 ? 2.86 : .2, .02, bg); }
    const cp = new Vector3(BX, 1.55, BZ + 4.7), ca = new Vector3(BX, 1.18, BZ); let shot = null; const num = document.createElement('div'); num.style.cssText = 'position:absolute;left:76%;top:34%;transform:translateX(-50%);font:900 64px sans-serif;color:#fffaf0;text-shadow:0 2px 0 #4a3a22,0 0 14px #4a3a2299;pointer-events:none;z-index:6'; 

    /* 籤筒：搖一搖，掉出一支 */
    const tube = new Group(); tube.position.set(...S.tube); scene.add(tube); const tb = cyl(.17, .19, .56, '#c4694c', 0, .3, 0, tube, 6); tb.rotation.y = .3; for (const y of [.06, .55]) cyl(.2, .2, .06, '#d9a85a', 0, y, 0, tube, 6).rotation.y = .3; cyl(.13, .13, .02, '#4a3222', 0, .59, 0, tube, 10); const stick = box(.045, .5, .02, '#e8cf9c', .02, .5, 0, tube); let omT = 0;

    /* 煙火：最多六發，用同一組點 */
    const DIR = 130, TR = 5, N = DIR * TR, MAX = 6, tex = ctex(32, 32, x => { const g = x.createRadialGradient(16, 16, 1, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffffffd0'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); });
    const shells = Array.from({ length: MAX }, () => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('color', new Float32BufferAttribute(new Float32Array(N * 3), 3)); const m = new Points(g, new PointsMaterial({ size: 1.25, blending: AdditiveBlending, toneMapped: false, map: tex, vertexColors: true, transparent: true, depthWrite: false, fog: false })); m.frustumCulled = false; m.visible = false; m.userData.keep = 1; scene.add(m); return { m, v: new Float32Array(N * 3), t: 9, on: false }; });
    const SX = SHOPS[4].x + 2, SZ = -17.4, fp = new Vector3(SX - 5.2, 1.5, SZ + 1.5), fa = new Vector3(SX + 34, 11.5, SZ - 5); let show = 0;   /* 站在路口朝東邊海上的天空看，前面沒有房子 */
    const queue = []; const HUE = [[.02, .12], [.55, .62], [.9, .13], [.36, .16], [.76, .93]];
    function launch(kind, dx, dz, y) { const s = shells.find(q => !q.on); if (!s) return; const p = SHOPS[4]; Object.assign(s, { on: true, t: 0, up: 1.05, kind, burst: false, x: p.x + 36 + dz, z: SZ - 4 + dx, y0: 1, y1: y }); const hue = HUE[Math.random() * HUE.length | 0], c = new Color(), C3 = s.m.geometry.attributes.color;
      for (let i = 0; i < N; i++) { const j = i / TR | 0, tl = i % TR; let a, b, d; if (kind === 2) { const u = j / DIR * 6.283, r = .92 + Math.random() * .1; d = Math.sin(u) ** 3 * r; b = (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) / 16 * r; a = 0; c.setHSL(.95, 1, .5 + Math.random() * .1); } else { const w = Math.acos(1 - 2 * (j + .5) / DIR), u = j * 2.39996, r = j % 3 ? 1 : .58; a = Math.sin(w) * Math.cos(u) * r; b = Math.cos(w) * r; d = Math.sin(w) * Math.sin(u) * r; if (kind === 1) c.setHSL(.11, 1, .5 + Math.random() * .14); else c.setHSL(j % 3 ? hue[0] : hue[1], 1, .5); } c.multiplyScalar(2.1 * (1 - tl / TR) ** 1.6); s.v[i * 3] = a; s.v[i * 3 + 1] = b; s.v[i * 3 + 2] = d; C3.setXYZ(i, c.r, c.g, c.b); } C3.needsUpdate = true; s.m.visible = true; tone(420, .9, .025, 0, 'sine', 1250); }
    function fire(k, n) { closeCard(); for (let i = 0; i < n; i++) queue.push({ t: i * .62, k: n > 1 ? i % 3 : k, x: n > 1 ? (i % 3 - 1) * 11 : 0, y: 15 + (i * 5 % 4) }); show = 1; me.x = SX; me.z = SZ; me.lx = SX; me.lz = SZ; me.moving = false; if (night() < .4 && !S.dayTip) { S.dayTip = 1; toast('天黑以後放更漂亮喔'); } }

    const go = {
      tea() { infoCard('茶屋', '坐下來喝一杯', '今天想喝哪一種？', TEA.map((q, i) => btn('nt-tea-' + i, q[0])).join('')); },
      flower() { if (!own) { toast('請回自己的星燈鎮挑花'); return; } infoCard('花店', '挑一束擺在家門口', '想換隨時再來。', FLOWER.map((q, i) => btn('nt-flower-' + i, q[0])).join('')); },
      photo() { infoCard('照相館', '選一個布景', '站好，數到三就拍。', BACK.map((q, i) => btn('nt-photo-' + i, q)).join('')); },
      omikuji() { const d = new Date().toDateString(); if (sv.om && sv.om.d === d) return luck(sv.om.i, 1); infoCard('開運籤舖', '一天一支', '心裡想一件事，再搖籤筒。', btn('nt-omikuji-0', '搖一搖')); },
      hanabi() { infoCard('煙火舖', '抬頭看天空', '要放哪一種？', FIRE.map((q, i) => btn('nt-hanabi-' + i, q[0])).join('') + btn('nt-hanabi-9', '連發')); },
    };
    function luck(i, again) { const q = LUCK[i] || LUCK[0]; infoCard(q[0], again ? '今天的籤' : '抽到了！', `「${q[1]}」<br>今日推薦：${q[2]}`); }
    function endShot() { shot = null; num.remove(); }
    return {
      doors: SHOPS.map(s => ({ stall: 1, face: s.face, inw: -1, kind: 'nt-' + s.k, ic: s.ic, label: s.label, name: s.n })),
      open(k) { if (shot || omT || show) return; IS.tgt = null; go[k.slice(3)](); },
      act(a) { const m = /^nt-(\w+)-(\d)$/.exec(a); if (!m) return false; const i = +m[2];
        if (m[1] === 'tea') { closeCard(); sitOn(S.teaSeat); if (IS.seat !== S.teaSeat) return true; teaM.color.set(TEA[i][1]); cup.visible = true; teaT = 0; toast(TEA[i][2]); tone(1250, .5, .03); tone(1660, .6, .02, .12); }
        else if (m[1] === 'flower') { sv.fl = i; keep(); setVase(i); infoCard('花店', FLOWER[i][0], '包好了！已經送到你家門口，回家時看看。'); tone(784, .3, .04); tone(1046, .45, .04, .13); }
        else if (m[1] === 'photo') { closeCard(); pm.map = PT[i]; me.x = BX; me.z = BZ + .95; me.lx = me.x; me.lz = me.z; me.moving = false; shot = { t: 0 }; C.root.appendChild(num); }
        else if (m[1] === 'omikuji') { closeCard(); omT = .001; }
        else if (m[1] === 'hanabi') fire(i, i === 9 ? 6 : 1);
        return true; },
      cam: () => shot ? { pos: cp, at: ca } : show ? { pos: fp, at: fa } : null,
      busy: () => !!shot,
      tick(dt, t) {
        if (cup.visible) { teaT += dt; for (const s of steam) { const k = (teaT * .32 + s.userData.k) % 1; s.position.set(Math.sin(t * 1.3 + s.userData.k * 9) * .05, .26 + k * .62, 0); s.scale.setScalar(.12 + k * .3); s.material.opacity = Math.sin(k * Math.PI) * .3; } if (IS.seat !== S.teaSeat) cup.visible = false; }
        if (omT) { omT += dt; tube.rotation.z = Math.sin(omT * 26) * .24 * Math.min(1, (1.35 - omT) * 4); tube.position.y = S.tube[1] + Math.abs(Math.sin(omT * 13)) * .12; stick.position.y = .5 + Math.max(0, omT - .9) * .55; if (Math.floor(omT / .16) !== Math.floor((omT - dt) / .16)) tone(700 + Math.random() * 500, .05, .03, 0, 'triangle'); if (omT > 1.35) { omT = 0; tube.rotation.z = 0; tube.position.y = S.tube[1]; const i = Math.random() * LUCK.length | 0; sv.om = { d: new Date().toDateString(), i }; keep(); luck(i); me.joy = 1.6; tone(880, .5, .04); tone(1318, .7, .04, .14); } } else if (stick.position.y > .5) stick.position.y = Math.max(.5, stick.position.y - dt * .2);
        if (shot) { shot.t += dt; me.x = BX; me.z = BZ + .95; me.moving = false; me.hd = me.hd2 = 0; const n = 3 - Math.floor(shot.t), s = n > 0 ? String(n) : ''; if (num.textContent !== s) { num.textContent = s; if (s) tone(660, .1, .03); } if (shot.t > 2.4 && !shot.j) { shot.j = 1; me.joy = 1.6; } if (shot.t > 3.05 && !shot.d) { shot.d = 1; tone(1500, .05, .05, 0, 'square'); IS.snap = c => { endShot(); photo(c, 1); }; } }
        if (show) { me.x = SX; me.z = SZ; me.moving = false; me.hd = me.hd2 = Math.PI / 2; if (!queue.length && !shells.some(q => q.on)) { show = 0; me.lx = me.x; me.lz = me.z; } }
        for (const q of queue.slice()) if ((q.t -= dt) <= 0) { queue.splice(queue.indexOf(q), 1); launch(q.k, q.x + (Math.random() - .5) * 3, (Math.random() - .5) * 5, q.y); }
        for (const s of shells) { if (!s.on) continue; s.t += dt; const P = s.m.geometry.attributes.position; if (s.t < s.up) { const k = 1 - (1 - s.t / s.up) ** 2, y = s.y0 + (s.y1 - s.y0) * k; for (let i = 0; i < N; i++) { const l = i / N; P.setXYZ(i, s.x + Math.sin(i * 7) * .05, y - l * l * 2.6 * (1 - s.t / s.up + .15), s.z); } s.m.material.opacity = .85; } else { if (!s.burst) { s.burst = true; if (show) me.joy = .7; tone(105, .55, .16, .06, 'sine', 38); if (s.kind === 1) for (let i = 0; i < 5; i++) tone(2300 + i * 260, .05, .012, .5 + i * .11, 'triangle'); } const q = s.t - s.up, life = s.kind === 1 ? 3.4 : 2.3, R0 = s.kind === 2 ? 6.6 : 8.4; for (let i = 0; i < N; i++) { const u = Math.max(0, q - (i % TR) * (s.kind === 1 ? .15 : .07)), R = R0 * (1 - Math.exp(-2.7 * u)), G = (s.kind === 1 ? 1.15 : .5) * u * u; P.setXYZ(i, s.x + s.v[i * 3] * R, s.y1 + s.v[i * 3 + 1] * R - G, s.z + s.v[i * 3 + 2] * R); } s.m.material.opacity = Math.max(0, 1 - (q / life) ** 2.2) * (q > life * .6 ? .72 + .28 * Math.sin(t * 34) : 1); if (q > life) { s.on = false; s.m.visible = false; } } P.needsUpdate = true; }
      },
      info: () => ({ tea: cup.visible, vase: vase.visible, shot: !!shot, om: sv.om || null, fire: shells.filter(s => s.on).length }),
    };
  }
  return { lots, live, icons: [...SHOPS, ...HOMES] };
}
