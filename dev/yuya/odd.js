/* 大浴場的「混湯」和「怪東西」：配方表、每樣東西丟進去的反應台詞、多出來的 3D 模型。
   代號（id）存在存檔 SV.gd.mx 裡，永遠不改名、不刪。
   真實構造：
   杯麵＝上寬下窄的紙杯（杯口一圈捲邊、杯底內縮），鋁箔紙蓋掀開一半往後捲、背面是銀色；裡面湯面上有一團捲麵、一片鳴門卷、半顆蛋。
   西瓜＝不是正圓、頭尾略扁；深綠底、墨綠鋸齒條紋從蒂頭放射到底；蒂頭凹進去、留一截枯藤。剖開＝外皮薄薄一圈綠、白、再來紅肉，籽排成一圈水滴形。 */
import * as THREE from 'three';
export const ODD = {
  chili: { n: '辣椒', c: '#e0452c', T: 3, love: ['ryuji', 'taizo', 'mob5', 'emily'], y: ['好辣好爽！再來！', '這才叫暖身！'], x: ['噴、噴火了！', '辣辣辣辣！'] },
  ramen: { n: '泡麵', c: '#e8a850', T: 1, love: ['kazuo', 'mob6', 'nakamura', 'mob2'], y: ['泡著湯吃泡麵，人生圓滿', '有沒有蛋？有！'], x: ['我頭上有麵條！', '這到底是湯還是湯？'] },
  melon: { n: '西瓜', c: '#ff7a78', T: -1, love: ['emily', 'kazuo', 'mob3', 'chiyo'], y: ['讓我來敲！', '夏天就是要這樣！'], x: ['打到我的頭了！', '籽、籽跑進來了'] },
  ice: { n: '大冰塊', c: '#cfeefc', T: -5, love: ['robot', 'misaki', 'mob2', 'soichiro'], y: ['啊～散熱成功', '夏天就該泡這種'], x: ['好、好、好冷！', '我的腳趾沒感覺了'] },
  cola: { n: '可樂', c: '#6b3218', T: 0, love: ['emily', 'mob6', 'robot', 'mob3'], y: ['再來一次！再來一次！', '比遊樂園好玩！'], x: ['我飛起來了——！', '氣泡跑進鼻子了'] },
  pudding: { n: '布丁', c: '#f5cf6b', T: 0, love: ['kuroda', 'reiko', 'ryuji', 'sachiko'], y: ['這口感，三顆星', '別、別跟別人說我喜歡'], x: ['腳底軟軟的，好可怕', '誰把點心丟進來？'] },
};
/* 混湯：n 要剛好是這幾種。fx 飄出來的東西；s 丟對時客人說的話；h 圖鑑裡還沒發現時的提示 */
export const MIX = [
  { id: 'gold', n: '黃金湯', m: ['duck', 'yuzu'], fx: 'star', s: '整池都在發光！', h: '第一晚就做得出來，兩個都是黃色的' },
  { id: 'lait', n: '咖啡歐蕾湯', m: ['coffee', 'milk'], fx: 'heart', s: '想泡著睡，又想醒著喝', h: '冰箱裡的兩瓶，倒在一起' },
  { id: 'lady', n: '貴婦湯', m: ['milk', 'rose'], fx: 'petal', s: '我今天是女王', h: '白的加上紅的花，麗子會喜歡' },
  { id: 'foam', n: '鴨鴨泡泡浴', m: ['duck', 'milk'], fx: 'bub', s: '呱！', h: '小鴨想游在白白的水裡' },
  { id: 'soda', n: '氣泡柚子湯', m: ['mint', 'yuzu'], fx: 'bub', s: '皮膚在跳舞', h: '酸酸的加上涼涼的' },
  { id: 'gelato', n: '薄荷冰淇淋湯', m: ['milk', 'mint'], fx: 'snow', s: '好想舔一口', h: '夏天甜筒的綠色那球' },
  { id: 'forest', n: '冬至森林湯', m: ['hinoki', 'yuzu'], fx: 'leaf', s: '像在山裡過冬', h: '冬至的果子，放進森林裡' },
  { id: 'garden', n: '庭園湯', m: ['hinoki', 'rose'], fx: 'petal', s: '聽得到鳥叫', h: '有樹，也要有花' },
  { id: 'hotpot', n: '麻辣鍋', m: ['chili', 'ramen'], fx: 'flame', s: '……我們是不是火鍋料？', h: '兩樣怪東西，一鍋煮' },
  { id: 'beach', n: '海水浴場', m: ['duck', 'melon'], fx: 'drop', s: '救生員在哪裡？', h: '去海邊會帶的兩樣東西' },
  { id: 'chill', n: '冰可樂湯', m: ['cola', 'ice'], fx: 'bub', s: '少一根吸管', h: '這樣喝才對味' },
  { id: 'rainbow', n: '彩虹湯', m: ['duck', 'rose', 'yuzu'], fx: 'star', s: '哇————', h: '小鴨、花、果子，三樣一起', rb: 1 },
];
// 大雜燴湯：love 超愛、x 跑掉、m 硬撐
export const STEW = { love: ['mob6', 'kazuo', 'emily', 'ryuji', 'robot', 'nakamura'], y: ['什麼都有，賺到了！', '這才叫料多味美！', '老闆，再加！'], x: ['這是湯還是廚餘？', '我要回家！', '水在看我！'], m: ['我是不是被煮了……', '這是什麼顏色……', '先不要聞……'] };
export const mixOf = l => { const k = l.slice().sort().join(); return MIX.find(m => m.m.join() === k); };
export function createOdd({ MD, MESH, canvasTex, P }) {
  const { M, std, add, lathe, rbox, merge, xf } = MD, G = () => new THREE.Group(), V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
  // 一團捲麵：波浪形的細管繞成一圈一圈
  function noodle(r = .15, n = 5) { const l = []; for (let i = 0; i < n; i++) { const pt = [], R = r * (.35 + .65 * (i + 1) / n), o = i * 1.9; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU, w = Math.sin(a * 11 + o) * .011; pt.push(V(Math.cos(a + o) * (R + w), .012 + Math.sin(a * 7 + o) * .012 + (n - i) * .007, Math.sin(a + o) * (R * .86 + w))); } l.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt, true), 90, .0095, 5, true)); } return MESH(merge(l), std({ color: 0xf3cf7a, roughness: .35 })); }
  const naru = () => { const pt = []; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, r = .062 + (i % 4 < 2 ? .006 : -.004); pt.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)); } const g = new THREE.ExtrudeGeometry(new THREE.Shape(pt), { depth: .014, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 2 }), t = canvasTex(128, 128, x => { x.fillStyle = '#fffaf2'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#f0688a'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 44; i++) { const a = i * .3, r = 5 + i * .92; x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } x.stroke(); }); t.repeat.set(7.4, 7.4); t.offset.set(.5, .5); const m = MESH(g, std({ map: t, roughness: .5 })); m.rotation.x = -Math.PI / 2; return m; };
  const egg = () => { const g = G(); add(g, MESH(lathe([[0, -.045], [.03, -.04], [.052, -.02], [.058, 0], [.0, .001]], 24), std({ color: 0xfffdf6, roughness: .25 })), 0, 0, 0).scale.set(1, 1, 1.25); add(g, MESH(lathe([[0, .008], [.02, .007], [.032, .001]], 20), std({ color: 0xf59a2a, roughness: .15 })), 0, 0, .006); return g; };
  const cupT = () => canvasTex(512, 200, (x, w, h) => { x.fillStyle = '#fbf3e2'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8321e'; x.fillRect(0, 26, w, 104); x.fillStyle = '#f0b63a'; x.fillRect(0, 18, w, 6); x.fillRect(0, 132, w, 6); for (let i = 0; i < 2; i++) { const X = w * (.25 + i * .5); x.fillStyle = '#fff6dc'; x.font = '900 74px "Noto Serif TC","Noto Serif CJK TC",serif'; x.textAlign = 'center'; x.fillText('大碗麵', X, 104); x.fillStyle = '#8a4a2a'; x.font = '800 26px sans-serif'; x.fillText('三分鐘', X, 172); } });
  P.make.ramen = () => { const g = G(); add(g, MESH(lathe([[0, -.16], [.115, -.16], [.12, -.172], [.128, -.17], [.132, -.15], [.178, .085], [.184, .094], [.19, .088], [.186, .078]], 40), std({ map: cupT(), roughness: .6 })), 0, 0, 0).rotation.y = -Math.PI / 2 + .1; add(g, MESH(lathe([[.176, .085], [.165, .04], [0, .04]], 32), std({ color: 0xd08a35, roughness: .12, side: THREE.DoubleSide })), 0, 0, 0); const n = noodle(.13, 5); n.position.y = .042; g.add(n); const e = egg(); e.position.set(.06, .078, .045); e.rotation.x = .3; g.add(e); const k = naru(); k.position.set(-.065, .075, .05); g.add(k);
    // 掀開一半的鋁箔蓋
    const s = new THREE.Shape(); s.absarc(0, 0, .186, 0, Math.PI); const lg = new THREE.ShapeGeometry(s, 24), p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = y / .186 * 1.9; p.setXYZ(i, p.getX(i), .186 * Math.sin(a) * .62, -.186 * (1 - Math.cos(a)) * .3); } lg.computeVertexNormals(); const l = MESH(lg, std({ color: 0xe9e6de, metalness: .55, roughness: .32, side: THREE.DoubleSide })); l.position.set(0, .09, -.03); l.rotation.x = -.25; g.add(l); return g; };
  const skin = () => canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#3f8f3a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { x.fillStyle = i % 2 ? '#5aa64a44' : '#2a6a2a44'; x.fillRect(Math.random() * w, Math.random() * h, 5, 3); } for (let i = 0; i < 9; i++) { const X = (i + .5) * w / 9; x.fillStyle = '#173f1c'; x.beginPath(); for (let y = 0; y <= h; y += 8) x.lineTo(X - (7 + Math.sin(y / h * Math.PI) * 9 + (y / 8 % 2) * 6), y); for (let y = h; y >= 0; y -= 8) x.lineTo(X + (7 + Math.sin(y / h * Math.PI) * 9 + (y / 8 % 2 ? 0 : 6)), y); x.fill(); } });
  let sk; const R = .24, prof = (a, b) => { const l = []; for (let i = 0; i <= 26; i++) { const t = a + (b - a) * i / 26, d = Math.min(1, t / .22); l.push([Math.max(0, Math.sin(t) * R * 1.02), -Math.cos(t) * R * .93 - (t > Math.PI - .22 ? (1 - (Math.PI - t) / .22) * .012 : 0)]); } return l; };
  P.make.melon = () => { const g = G(); sk = sk || skin(); add(g, MESH(lathe(prof(0, Math.PI), 44), std({ map: sk, roughness: .28 })), 0, 0, 0); const c = new THREE.CatmullRomCurve3([V(0, R * .88, 0), V(.008, R * 1.02, .004), V(.04, R * 1.12, .01), V(.075, R * 1.1, .03)]); g.add(MESH(new THREE.TubeGeometry(c, 14, .011, 7), std({ color: 0x8a7a45, roughness: .9 }))); g.rotation.z = .35; return g; };
  P.make.melon2 = () => { const g = G(); sk = sk || skin(); add(g, MESH(lathe(prof(0, Math.PI / 2), 40), std({ map: sk, roughness: .28 })), 0, 0, 0); const t = canvasTex(512, 512, x => { const c = 256, ring = (r, f) => { x.fillStyle = f; x.beginPath(); x.arc(c, c, r, 0, TAU); x.fill(); }; ring(256, '#2f7a34'); ring(244, '#dff0c0'); ring(228, '#ffd9c8'); const q = x.createRadialGradient(c, c, 10, c, c, 216); q.addColorStop(0, '#ff4a4a'); q.addColorStop(.8, '#f2383e'); q.addColorStop(1, '#ff7a70'); ring(214, q); for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? '#ffffff14' : '#a8101a18'; x.fillRect(60 + Math.random() * 390, 60 + Math.random() * 390, 6, 3); } for (let k = 0; k < 2; k++) for (let i = 0; i < 9 + k * 6; i++) { const a = (i + k * .4) / (9 + k * 6) * TAU, r = 92 + k * 62 + (i % 2) * 14; x.save(); x.translate(c + Math.cos(a) * r, c + Math.sin(a) * r); x.rotate(a + Math.PI / 2); x.fillStyle = '#2a120c'; x.beginPath(); x.moveTo(0, 13); x.bezierCurveTo(-10, 8, -8, -9, 0, -10); x.bezierCurveTo(8, -9, 10, 8, 0, 13); x.fill(); x.fillStyle = '#fff9'; x.fillRect(-3, -4, 2, 6); x.restore(); } }); const f = add(g, MESH(new THREE.CircleGeometry(R * 1.015, 44), std({ map: t, roughness: .22 })), 0, .001, 0); f.rotation.x = -Math.PI / 2; return g; };
  P.make.noodle = () => { const g = G(); g.add(noodle(.17, 5)); const k = naru(); k.position.set(.04, .05, .03); g.add(k); return g; };
  P.make.pail = () => P.bucket(.2, .19, 1);
}
