/* 路人（2026/12/23 作者：「有時候人太少，加一些不是常客的人，類似 npc 中的 npc」）
   沒有名字、不進圖鑑、不開人物卡，只負責讓島上有人氣。圖是遊戲原本 8 張走路圖換髮色、衣服色，加帽子、書包、提袋、圍巾（沒有用 AI 生圖）。
   - 從路的遠處走進來、走到看不見的地方才離開：玩家不會看到人憑空出現或消失
   - 只在玩家附近活動，手機最多 6 個、電腦 10 個；人數和種類跟著時間變
   - 會做的事：看告示板、看噴水池、看海、兩個人站著聊天、小孩追著跑、慢跑、碼頭釣魚；玩家走近會點個頭，點他會冒一句話
   - face：用哪一張臉；同時在場的盡量不同臉（兩個小學生例外，他們一起出現） */
import { Sprite, SpriteMaterial, Vector3 } from 'three';

export const WALKERS = [
  { id: 'w01', name: '上班族小姐', face: 0, h: 1.68, sp: 1.6, at: [[7, 9.5], [12, 13.5], [17.5, 23]], say: ['下班了，先走一圈再回家～', '今天想吃熱的', '鞋子好磨腳…'], src: 'img/w01-walk-6802a0cf.webp' },
  { id: 'w02', name: '女大學生', face: 0, h: 1.62, sp: 1.6, at: [[10, 23]], say: ['這袋是伴手禮，不能先吃', '作業…晚點再說', '這邊拍照好好看～'], src: 'img/w02-walk-ed23d6ca.webp' },
  { id: 'w03', name: '高中男生', face: 1, h: 1.66, sp: 1.8, at: [[7, 8.5], [15.5, 22.5]], say: ['肚子好餓', '考試終於考完了！', '等等要去買冰'], src: 'img/w03-walk-5f2eef95.webp' },
  { id: 'w04', name: '慢跑的人', face: 1, h: 1.7, sp: 3.3, at: [[5.5, 10], [16.5, 22]], say: ['再跑一圈！', '呼…呼…你好！', '今天風很舒服～'], src: 'img/w04-walk-fe957e0b.webp' },
  { id: 'w05', name: '買菜的太太', face: 2, h: 1.6, sp: 1.3, at: [[8, 12], [15.5, 19]], say: ['今天的蔥好便宜', '晚餐煮什麼好呢', '袋子有點重～'], src: 'img/w05-walk-c02581ba.webp' },
  { id: 'w06', name: '戴草帽的太太', face: 2, h: 1.62, sp: 1.2, at: [[8, 17.5]], say: ['太陽好大，記得戴帽子', '那邊的花開了喔', '慢慢走最舒服～'], src: 'img/w06-walk-889e2391.webp' },
  { id: 'w07', name: '釣客大叔', face: 3, h: 1.64, sp: 1.3, at: [[2.5, 11], [15, 20.5]], say: ['噓，魚會跑掉', '昨天釣到這～麼大的', '今天浪剛剛好'], src: 'img/w07-walk-eb9e48f4.webp' },
  { id: 'w08', name: '來玩的爸爸', face: 3, h: 1.68, sp: 1.4, at: [[9.5, 20.5]], say: ['小孩跑去哪了？', '難得放假～', '腳有點痠了'], src: 'img/w08-walk-79f6900c.webp' },
  { id: 'w09', name: '戴黃帽的小學生', face: 4, h: 1.18, sp: 2.0, at: [[7, 8.5], [14.5, 18]], say: ['來抓我啊！', '我的帽子很好認吧', '今天沒有作業！'], src: 'img/w09-walk-86d49c93.webp' },
  { id: 'w10', name: '背書包的小學生', face: 4, h: 1.22, sp: 2.0, at: [[7, 8.5], [14.5, 18]], say: ['等等我啦！', '書包好重喔', '你看，有蟲！'], src: 'img/w10-walk-f5bef69a.webp' },
  { id: 'w11', name: '送貨員', face: 5, h: 1.68, sp: 2.0, at: [[8, 19]], say: ['借過一下～', '下一家是哪裡啊…', '今天包裹好多！'], src: 'img/w11-walk-f3313f67.webp' },
  { id: 'w12', name: '園丁', face: 5, h: 1.66, sp: 1.3, at: [[6, 17]], say: ['草剪短一點比較清爽', '別踩到花喔～', '剛澆完水'], src: 'img/w12-walk-2a887f2b.webp' },
  { id: 'w13', name: '旅行的小姐', face: 6, h: 1.62, sp: 1.4, at: [[9, 21.5]], say: ['第一次來這座島！', '海在哪個方向呢？', '想住下來了～'], src: 'img/w13-walk-d101fdc2.webp' },
  { id: 'w14', name: '圍圍巾的小姐', face: 6, h: 1.64, sp: 1.4, at: [[9, 24], [0, 2.5]], say: ['晚上會有點涼', '聽說今天海邊風很大～', '等朋友中～'], src: 'img/w14-walk-c86c869e.webp' },
  { id: 'w15', name: '散步的老先生', face: 7, h: 1.5, sp: 1.0, at: [[5, 10], [15, 18.5]], say: ['早睡早起身體好', '每天走這條路', '年輕人，慢慢來'], src: 'img/w15-walk-fd697e8a.webp' },
  { id: 'w16', name: '圍圍巾的老先生', face: 7, h: 1.5, sp: 1.0, at: [[5, 10.5], [16, 20]], say: ['這長椅坐起來不錯', '以前這裡都是草地呢', '你也是來散步的？'], src: 'img/w16-walk-a01da80c.webp' },
];
const EXTRA = [[5, 9, ['早安～', '早上的空氣真好']], [11, 13.5, ['吃飽了嗎？', '該吃午餐了～']], [16.5, 19, ['夕陽好漂亮', '準備吃晚餐囉～']], [20, 24, ['晚安～', '星星出來了']], [0, 5, ['睡不著，出來走走', '好安靜喔…']]];
/* 幾點最多幾個人（以手機 6 個為準，電腦按比例） */
const CROWD = [[0, 1], [5, 1], [6, 3], [7.5, 5], [10, 5], [15, 6], [19, 6], [21, 5], [22.5, 3], [24, 1]];
const crowdAt = h => { for (let i = 1; i < CROWD.length; i++) if (h <= CROWD[i][0]) { const [a, x] = CROWD[i - 1], [b, y] = CROWD[i]; return x + (y - x) * (h - a) / (b - a); } return 1; };
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const TAU = Math.PI * 2;

/* C：island.js 給的東西 { scene, camera, me, npcs, mkPerson, NODES, findPath, blocked, pier, rod, unrod, hour, ctex, rrect, FONT, bubT, max, taken } */
export function makeWalkers(C) {
  const { me, NODES } = C, all = new Map(), live = [], v3 = new Vector3();
  let spawnT = 2, dead = false;
  const dMe = (x, z) => Math.hypot(x - me.x, z - me.z);
  const seen = (x, z, m) => { let hit = false; for (const y of [.2, 1.8]) { v3.set(x, y, z).project(C.camera); if (v3.z < 1 && Math.abs(v3.x) < 1 + m && Math.abs(v3.y) < 1 + m) hit = true; } return hit; };

  /* ── 去哪裡做什麼 ── */
  const SPOTS = [];
  const spot = (k, slots, look) => { const ok = slots.filter(s => !C.blocked(s[0], s[1], .3)); if (ok.length < (k === 'chat' ? 2 : 1)) return; const [x, z] = ok[0]; let n = -1, bd = 1e9; NODES.forEach((q, i) => { if (!q.n.length) return; const d = Math.hypot(q.x - x, q.z - z); if (d < bd) { bd = d; n = i; } }); SPOTS.push({ k, slots: ok, look, n, who: ok.map(() => null), way: null }); };
  spot('look', [[3.1, -4.05], [4.05, -3.1]], [4.6, -4.6]);                                                   /* 告示板 */
  for (const a of [.55, 1.75, 2.6, 3.7, 4.4]) spot('look', [[Math.cos(a) * 4.6, Math.sin(a) * 4.6]], [0, 0]);   /* 噴水池邊 */
  for (const [x, z] of [[-4.2, 8.4], [4.4, 8.2], [-8.8, 3], [8.9, -3.2], [-21, 1.3], [21, -1.3], [-13, 16.6], [14, 15.6], [31, 1.2], [-12, -17.2], [13, -17], [44, -1.2]]) spot('chat', [[x - .62, z], [x + .62, z + .12]], null);
  for (const [x, z] of [[-9, 29.5], [3, 30.5], [17, 29.5], [-24, 29]]) spot('look', [[x, z], [x + 1.1, z + .2]], [x, z + 30]);   /* 看海 */
  if (C.pier) spot('fish', [[C.pier[0] + .45, C.pier[3] - 4]], null);
  const wayTo = s => s.way || (s.way = C.findPath(NODES[s.n].x, NODES[s.n].z, s.slots[0][0], s.slots[0][1]) || [s.slots[0]]);

  /* ── 沿著路走 ── */
  function road(a, b) { if (a === b) return [a]; const pv = new Map([[a, a]]), q = [a]; for (let h = 0; h < q.length; h++) { const c = q[h]; if (c === b) break; const ns = NODES[c].n.slice().sort(() => Math.random() - .5); for (const n of ns) if (!pv.has(n)) { pv.set(n, c); q.push(n); } } if (!pv.has(b)) return [a]; const out = [b]; let c = b; while (c !== a) { c = pv.get(c); out.push(c); } return out.reverse(); }
  const steps = (ids, side) => ids.map(i => [NODES[i].x + side + rnd(-.25, .25), NODES[i].z + side + rnd(-.25, .25)]);
  /* 目前站的地方回到路上：從景點原路走回去 */
  function back(p) { const s = p.spot; if (!s) return []; const w = wayTo(s).slice(0, -1).reverse(); return w; }
  function leaveSpot(p) { const s = p.spot; if (s) { const i = s.who.indexOf(p); if (i >= 0) s.who[i] = null; p.node = s.n; } p.spot = null; if (p.rod) { C.unrod(p.rod); p.rod = null; } }
  function goSpot(p, s, i) { const pre = back(p); leaveSpot(p); s.who[i] = p; p.path = pre.concat(steps(road(p.node, s.n), p.side), wayTo(s).slice(0, -1), [s.slots[i]]); p.node = s.n; p.spot = s; p.slot = i; p.act = 'go'; }
  function goAway(p) { const pre = back(p); leaveSpot(p); let best = -1, bs = -1; NODES.forEach((q, i) => { if (!q.n.length || i === p.node) return; const s = dMe(q.x, q.z) + (seen(q.x, q.z, .1) ? 0 : 25) + rnd(0, 14); if (s > bs) { bs = s; best = i; } }); p.path = pre.concat(steps(road(p.node, best), p.side)); p.node = best; p.act = 'leave'; }

  /* ── 下一件事 ── */
  function plan(p) {
    if (p.left-- <= 0) { goAway(p); return; }
    if (p.wd.id === 'w04') { let best = p.node, bs = -1; for (let k = 0; k < 6; k++) { const i = Math.floor(Math.random() * NODES.length); if (!NODES[i].n.length || i === p.node) continue; const s = Math.hypot(NODES[i].x - p.x, NODES[i].z - p.z) - dMe(NODES[i].x, NODES[i].z) * .6; if (s > bs) { bs = s; best = i; } } p.path = steps(road(p.node, best), p.side); p.node = best; p.act = 'go'; return; }   /* 慢跑：不停下來 */
    const free = [];
    for (const s of SPOTS) { const i = s.who.indexOf(null); if (i < 0 || s === p.spot) continue; if (s.k === 'fish' && p.wd.id !== 'w07') continue;
      const d = dMe(s.slots[0][0], s.slots[0][1]); if (d > 45) continue; let w = Math.exp(-d / 10); if (s.k === 'fish') w *= 30; if (s.k === 'chat') { const q = s.who.find(Boolean); w *= q ? (q.wd.face === p.wd.face ? 0 : 14) : .7; } if (w > 0) free.push([s, i, w]); }
    if (!free.length) { goAway(p); return; }
    let r = Math.random() * free.reduce((a, f) => a + f[2], 0); for (const f of free) if ((r -= f[2]) <= 0) { goSpot(p, f[0], f[1]); return; } goSpot(p, free[0][0], free[0][1]);
  }
  function arrive(p) {
    p.path = null; const s = p.spot; if (p.act === 'leave') { p.act = 'out'; return; } if (!s) { plan(p); return; }
    if (s.k === 'chat') { p.act = 'chat'; p.t = rnd(14, 22); p.turn = 0; } else if (s.k === 'fish') { p.act = 'fish'; p.t = rnd(60, 140); p.rod = C.rod(p, -1); p.lookAt = [p.x - 9, p.z]; } else { p.act = 'look'; p.t = rnd(6, 14); p.lookAt = s.look; }
  }

  /* ── 進場 ── */
  const inHours = (d, h) => d.at.some(a => h >= a[0] && h <= a[1]);
  const want = () => Math.max(1, Math.round(crowdAt(C.hour()) * C.max / 6));
  function choose() { const h = C.hour(), faces = new Set(live.map(p => p.wd.face).concat(C.taken())); const ok = WALKERS.filter(d => inHours(d, h) && !(C.off && C.off(d.id)) && !live.some(p => p.wd === d)); const fresh = ok.filter(d => d.face === 4 ? !live.some(p => p.wd.face === 4) : !faces.has(d.face)); if (fresh.length) return pick(fresh); const mine = new Set(live.map(p => p.wd.face)), soft = ok.filter(d => !mine.has(d.face)); return soft.length ? pick(soft) : ok.length && C.max > 6 ? pick(ok) : null;   /* 臉不夠時才跟某位常客同臉（髮色衣服不同），路人之間不重複；電腦人多，最後才放寬 */ }
  function person(d) { let p = all.get(d.id); if (!p) { p = C.mkPerson(d.src, d.h, d.id); p.wd = d; p.d = { id: d.id, spr: d.id, name: d.name }; p.wk = 1; all.set(d.id, p); C.npcs.push(p); } return p; }
  function put(d, x, z, node) { const p = person(d); Object.assign(p, { x, z, node, gone: false, sp: d.sp * rnd(.92, 1.08), side: rnd(-1.1, 1.1), state: 'wk', act: 'go', path: null, spot: null, t: 0, left: d.id === 'w04' ? 4 : 2 + Math.floor(Math.random() * 3), hold: 0, nod: 0, nodCd: rnd(0, 6), wait: 0, chase: null, gy: null, mate: null, dest: undefined, run: 0, met: 0, h2: 0, hop: 0, stuck: 0, puff: 0, lookAt: null }); live.push(p); return p; }
  function gateway() { let best = -1, bs = 1e9; NODES.forEach((q, i) => { if (!q.n.length) return; const d = dMe(q.x, q.z); if (d < 16 || (d < 60 && seen(q.x, q.z, .15))) return; const s = d + rnd(0, 18); if (s < bs) { bs = s; best = i; } }); return best; }
  function enter() {
    const d = choose(); if (!d) return; const g = gateway(); if (g < 0) return;
    const p = put(d, NODES[g].x + rnd(-.6, .6), NODES[g].z + rnd(-.6, .6), g);
    if (d.face === 4) { const d2 = WALKERS.find(q => q.face === 4 && q !== d); if (!live.some(q => q.wd === d2)) { const k = put(d2, p.x - .9, p.z + .5, g); k.side = p.side; startKids(p, k); return; } }
    plan(p);
  }
  /* 兩個小學生：一起跑到噴水池邊，追著繞圈，最後停下來笑，再一起離開 */
  const RING = 5.05;
  function startKids(a, b) { const near = dMe(0, 0) < 42; let n = -1, bd = 1e9; NODES.forEach((q, i) => { if (!q.n.length) return; const d = Math.hypot(q.x, q.z) + Math.hypot(q.x - a.x, q.z - a.z) * .05; if (d < bd) { bd = d; n = i; } }); [a, b].forEach((p, i) => { p.left = 0; p.mate = i ? a : b; if (!near) { goAway(p); return; } const q = NODES[n], ang = Math.atan2(q.z, q.x); p.path = steps(road(p.node, n), a.side).concat([[Math.cos(ang) * RING, Math.sin(ang) * RING]]); p.node = n; p.act = 'kids'; p.run = 1.25; p.wait = i * .5; }); }
  function kidRun(p, dt) { const c = p.chase; c.a += c.dir * p.sp * 1.6 / RING * dt * (c.lead ? 1 : 1.06); const x = Math.cos(c.a) * RING, z = Math.sin(c.a) * RING; move(p, x, z, dt, 9); c.t -= dt; if (c.t <= 0) { p.chase = null; p.act = 'laugh'; p.t = 3.2; p.hop = 1; } }

  /* ── 走路 ── */
  function move(p, x, z, dt, sp) { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < 1e-3) return 0; const s = Math.min(d, sp * dt); p.x += dx / d * s; p.z += dz / d * s; p.moving = true; p.ph += dt * (4 + Math.min(sp, p.sp * 1.6) * 3); const sd = dx * C.rgt.x + dz * C.rgt.z; if (Math.abs(sd) / d > .08) p.face = sd > 0 ? 1 : -1; return d; }
  const facePt = (p, x, z) => { p.hd2 = Math.atan2(x - p.x, z - p.z); const sd = (x - p.x) * C.rgt.x + (z - p.z) * C.rgt.z; if (Math.abs(sd) > .12) p.face = sd > 0 ? 1 : -1; };
  function step(p, dt) {
    p.moving = false; const dm = dMe(p.x, p.z);
    if (p.hold > 0) { p.hold -= dt; facePt(p, me.x, me.z); if (p.nod > 0) p.nod -= dt; return; }
    p.nodCd -= dt; if (p.nod > 0) { p.nod -= dt; if (p.act !== 'kids' && p.wd.id !== 'w04') { facePt(p, me.x, me.z); return; } }
    else if (dm < 2.4 && p.nodCd <= 0 && !p.chase) { p.nod = .9; p.nodCd = 45; }
    if (p.chase) { kidRun(p, dt); return; }
    if (p.path && p.path.length) {
      if (p.wait > 0) { p.wait -= dt; return; }
      const [x, z] = p.path[0], sp = p.sp * (p.run || 1);
      /* 玩家擋在前面：停一下，等不到就繞過去 */
      if (dm < .8 && (me.x - p.x) * (x - p.x) + (me.z - p.z) * (z - p.z) > 0) { p.stuck = (p.stuck || 0) + dt; if (p.stuck < 1.2) return; } else if (dm > 1.4) p.stuck = 0;
      if (move(p, x, z, dt, sp) < .12) { p.path.shift(); if (!p.path.length) { if (p.act === 'kids') { p.path = null; p.run = 0; const a = Math.atan2(p.z, p.x), first = !p.mate.chase; p.chase = { a, dir: first ? (p.dir0 = Math.random() < .5 ? 1 : -1) : p.mate.chase.dir, t: first ? rnd(12, 17) : p.mate.chase.t + .4, lead: first }; } else arrive(p); } }
      return;
    }
    if (p.act === 'out') { if (dm > 60 || !seen(p.x, p.z, .06)) bye(p); else goAway(p); return; }
    p.t -= dt;
    if (p.act === 'chat') { const s = p.spot, o = s.who.find(q => q && q !== p), both = o && o.act === 'chat'; if (o) facePt(p, o.x, o.z); if (both) { if (!p.met) { p.met = 1; p.t = o.met ? o.t : rnd(12, 20); if (o.met) p.t = o.t; p.talkT = o.met ? 1.4 : 0; } p.talkT -= dt; if (p.talkT <= 0) { p.puff = 1.3; p.talkT = rnd(2.4, 3.4); if (Math.random() < .3) o.nod = .7; } } else if (o && p.t < 4) p.t = 4; if (p.t <= 0) { p.met = 0; if (both) p.nod = .8; plan(p); } return; }
    if (p.act === 'laugh') { if (p.mate) facePt(p, p.mate.x, p.mate.z); if (p.t < 1.6 && !p.h2) { p.h2 = 1; p.hop = 1; } if (p.t <= 0) { p.h2 = 0; p.spot = null; const a = p.mate; if (a && a.act === 'leave' && a.dest !== undefined) { p.path = steps(road(p.node, a.dest), p.side + .7); p.node = a.dest; p.act = 'leave'; } else { goAway(p); p.dest = p.node; } } return; }
    if (p.lookAt) facePt(p, p.lookAt[0], p.lookAt[1]); if (p.t <= 0) plan(p);
  }
  function bye(p) { leaveSpot(p); p.gone = true; p.x = p.z = -999; p.dest = undefined; p.run = 0; p.met = 0; if (p.puffS) p.puffS.visible = false; const i = live.indexOf(p); if (i >= 0) live.splice(i, 1); }

  /* ── 說話泡泡：點他才冒一句；聊天時只有「…」 ── */
  const puffM = new SpriteMaterial({ map: C.bubT, transparent: true, depthWrite: false });
  let say = null;
  function sayTex(text) { return C.ctex(640, 168, (x, w, h) => { x.font = `900 46px ${C.FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; const tw = Math.min(w - 16, x.measureText(text).width + 76), l = (w - tw) / 2; x.fillStyle = '#fffaf0'; x.strokeStyle = '#2a1810'; x.lineWidth = 7; x.lineJoin = 'round'; C.rrect(x, l, 8, tw, 104, 40); x.fill(); x.stroke(); x.beginPath(); x.moveTo(w / 2 - 20, 111); x.lineTo(w / 2 - 6, 150); x.lineTo(w / 2 + 20, 111); x.closePath(); x.fill(); x.beginPath(); x.moveTo(w / 2 - 20, 112); x.lineTo(w / 2 - 6, 150); x.lineTo(w / 2 + 20, 112); x.stroke(); x.fillStyle = '#2a1810'; x.fillText(text, w / 2, 62, w - 60); }); }
  function poke(p) {
    const h = C.hour(), ex = EXTRA.find(e => h >= e[0] && h < e[1]), pool = p.wd.say.concat(ex ? ex[2] : []).filter(s => s !== p.last); p.last = pick(pool); p.hold = p.chase ? 0 : 3.4; p.nod = .8;
    if (!say) { say = new Sprite(new SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false })); say.renderOrder = 31; C.scene.add(say); } else if (say.material.map) say.material.map.dispose();
    say.material.map = sayTex(p.last); say.material.needsUpdate = true; say.userData = { p, t: 3.4 }; return p.last;
  }

  /* ── 每一格 ── */
  function update(dt, cam) {
    if (dead) return; spawnT -= dt;
    if (spawnT <= 0) { spawnT = rnd(2.5, 6); if (live.length < want()) enter(); }
    for (const p of live.slice()) { step(p, dt); if (!p.gone && dMe(p.x, p.z) > 62 && !seen(p.x, p.z, .1)) bye(p); }
  }
  /* 畫完人之後：太遠不畫、泡泡跟著頭頂 */
  function late(dt, cam, fov) {
    for (const p of live) { const d = Math.hypot(p.x - cam.x, p.z - cam.z), v = d < 60; p.grp.visible = v; p.sh.visible = v;
      if (p.puff > 0) { p.puff -= dt; if (!p.puffS) { p.puffS = new Sprite(puffM); C.scene.add(p.puffS); } p.puffS.visible = v && p.puff > 0; const k = Math.min(1, (1.3 - p.puff) * 7, p.puff * 7); p.puffS.scale.set(.72 * k + .001, .63 * k + .001, 1); p.puffS.position.set(p.x, p.y + p.h + .42, p.z); } }
    if (say && say.userData.p) { const u = say.userData; u.t -= dt; const on = u.t > 0 && !u.p.gone; say.visible = on; if (on) { const d = Math.max(7, Math.hypot(u.p.x - cam.x, cam.y - 1, u.p.z - cam.z)), s = d * .27, k = Math.min(1, (3.4 - u.t) * 8, u.t * 6); say.scale.set(s * k + .001, s * .2625 * k + .001, 1); say.position.set(u.p.x, u.p.y + u.p.h + s * .13 + .12, u.p.z); } else u.p = null; }
  }
  /* 剛進島：載入畫面還蓋著，先擺一部分人在附近，一打開就有人 */
  function seed() {
    const n = Math.ceil(want() * .7), chat = SPOTS.filter(s => s.k === 'chat').sort((a, b) => dMe(...a.slots[0]) - dMe(...b.slots[0])).find(s => dMe(...s.slots[0]) > 3.5);
    for (let i = 0; i < n; i++) { let d = null; for (let k = 0; k < 8 && (!d || d.face === 4 || (i < 2 && d.id === 'w04')); k++) d = choose(); if (!d || d.face === 4) continue;
      if (i < 2 && n > 2 && chat && d.id !== 'w04') { const k = chat.who.indexOf(null); if (k >= 0) { const p = put(d, chat.slots[k][0], chat.slots[k][1], chat.n); p.spot = chat; chat.who[k] = p; arrive(p); continue; } }
      const q = NODES.map((v, j) => j).filter(j => NODES[j].n.length && dMe(NODES[j].x, NODES[j].z) > 5 && dMe(NODES[j].x, NODES[j].z) < 34); if (!q.length) continue; const j = pick(q); plan(put(d, NODES[j].x + rnd(-1, 1), NODES[j].z + rnd(-1, 1), j)); }
  }
  return { update, late, poke, seed, live, SPOTS, want, enter, startKids, put, plan, person, dispose() { dead = true; if (say && say.material.map) say.material.map.dispose(); }, info() { return live.map(p => ({ id: p.wd.id, face: p.wd.face, act: p.act, x: +p.x.toFixed(1), z: +p.z.toFixed(1), kid: !!p.chase, seen: seen(p.x, p.z, 0) })); }, seen, bye, saying: () => say && say.visible && say.userData.p ? say.userData.p.last : '' };
}
