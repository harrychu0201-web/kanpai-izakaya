/* 星燈鎮的房屋零件（2027/1/3 Harry「試試看吧」，樣品：廣場西街五棟）
   起因：主鎮住家的牆身全是同一個 5.4×4.2×3 的長方體，換顏色看起來還是同一棟。
   做法：牆一格 1.35 寬，窗、門、簷、欄杆、樓梯都照這個格子做，拼出窄的、寬的、兩層的、L 形的。
   照真的町屋（奈良井、京都、今井町的照片）：
   1. 一、二樓之間有一整排瓦簷；2. 二樓矮一點，開膠囊形的虫籠窗；3. 一樓整格細直格子；
   4. 奈良井的二樓往外突出，底下一排樑頭，外面整排欄杆；5. 牆腳用彎竹片（犬矢來）擋泥水。
   門固定在 x=0、門面固定在 dz，所以走路、按門鈴、開門、信箱、圍籬都不用改。零件最後照舊併成一塊。
   新增一棟：PLAN 加一筆。body＝量體 [中心x, 中心z, 寬, 深, 底, 高]，f/b/l/r＝每一面由左到右每格放什麼。 */
import { Group, Mesh, BoxGeometry, CircleGeometry, TorusGeometry, Shape, ShapeGeometry, ExtrudeGeometry, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { tileG } from './soft.js';

export const B = 1.35, DZ = 1.52;
const WOOD = '#a87a50', DARK = '#8a6040', CREAM = '#f3e8d2';

export function kit(C) {
  const { box: round, cyl, sph, lam, winMat, emis, leafy, bloom, footStones, tileGable, houseTex, tones } = C;
  /* 細木條看不出圓角，用最省的方塊（12 面，圓角的要 44 面） */
  const box = (w, h, d, m, x, y, z, par, cast) => { if (Math.min(w, h, d) >= .13) return round(w, h, d, m, x, y, z, par, cast); const b = new Mesh(new BoxGeometry(w, h, d), typeof m === 'string' ? lam(m) : m); b.position.set(x, y, z); par.add(b); b.castShadow = cast !== false; b.receiveShadow = true; return b; };
  const sub = (par, x, y, z, ry = 0) => { const g = new Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g); return g; };
  const glass = () => winMat('#bfe0ea'), paper = () => winMat('#fff4dc', '#ffcf7a');

  /* ── 窗：q＝這面牆的群組（x 沿著牆、z 往外），x 格子中心、y 這層樓的底、h 樓高 ── */
  const P = {
    _() {},
    /* 細直格子：整格，底下一截木板 */
    koshi(q, x, y, h) { const t = y + Math.min(2.3, h - .3), b = y + .55, m = (t + b) / 2, H = t - b; box(1.14, H, .05, paper(), x, m, .03, q, false); for (let i = 0; i <= 8; i++) box(i % 8 ? .05 : .1, H + .1, i % 8 ? .09 : .14, i % 8 ? WOOD : DARK, x - .57 + i * .1425, m, .09, q, false); for (const v of [b, b + H * .62, t]) box(1.24, .075, .15, DARK, x, v, .09, q, false); box(1.14, .46, .07, WOOD, x, y + .28, .04, q, false); for (let i = 1; i < 4; i++) box(.03, .44, .09, DARK, x - .57 + i * .285, y + .28, .045, q, false); },
    /* 膠囊形虫籠窗 */
    mushi(q, x, y, h) { const v = y + h * .52, s = new Shape(), r = .25, w = .3; s.moveTo(-w, -r); s.lineTo(w, -r); s.absarc(w, 0, r, -Math.PI / 2, Math.PI / 2); s.lineTo(-w, r); s.absarc(-w, 0, r, Math.PI / 2, Math.PI * 1.5);
      const a = new Mesh(new ShapeGeometry(s, 8), winMat('#4b3b30', '#ffcf7a')); a.position.set(x, v, .035); q.add(a); for (let i = -3; i <= 3; i++) { const u = i * .145, e = Math.max(0, Math.abs(u) - w), hh = Math.sqrt(r * r - e * e); box(.065, hh * 2, .07, CREAM, x + u, v, .06, q, false); }
      const pts = s.getPoints(8).map(p => new Vector3(p.x, p.y, 0)); const e = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts, true), 32, .045, 5, true), lam(CREAM)); e.position.set(x, v, .05); q.add(e); },
    /* 方窗，兩扇木百葉打開靠在牆上 */
    shut(q, x, y, h, k) { const v = y + h * .55, c = k.accent; box(.62, .92, .04, glass(), x, v, .03, q, false); frame(q, x, v, .62, .92); box(.05, .92, .07, WOOD, x, v, .06, q, false); box(.62, .05, .07, WOOD, x, v + .06, .06, q, false); for (const s of [-1, 1]) { box(.3, 1, .05, c, x + s * .5, v, .05, q); for (let i = 0; i < 6; i++) { const m = box(.22, .1, .03, k.accent2, x + s * .5, v - .36 + i * .145, .085, q, false); m.rotation.x = .5; } } sill(q, x, v - .54, .78); },
    /* 圓窗 */
    round(q, x, y, h) { const v = y + h * .56, g = new Mesh(new CircleGeometry(.42, 22), glass()); g.position.set(x, v, .035); q.add(g); const t = new Mesh(new TorusGeometry(.43, .06, 7, 22), lam(WOOD)); t.position.set(x, v, .05); q.add(t); box(.045, .82, .06, WOOD, x, v, .05, q, false); box(.82, .045, .06, WOOD, x, v, .05, q, false); },
    /* 障子窗，上面半捲竹簾 */
    sudare(q, x, y, h) { const v = y + h * .55, H = Math.min(1.15, h * .58); box(.98, H, .04, paper(), x, v, .03, q, false); frame(q, x, v, .98, H); for (const u of [-.25, 0, .25]) box(.035, H, .06, DARK, x + u, v, .05, q, false); box(.98, .035, .06, DARK, x, v, .05, q, false);
      const t = v + H / 2 + .08, L = H * .5; for (let i = 0; i < 9; i++) box(1.1, L / 9 * .8, .035, i % 2 ? '#d9bd84' : '#cdae72', x, t - (i + .5) * L / 9, .17, q, false); const r = cyl(.055, .055, 1.14, '#c2a274', x, t - L - .02, .17, q, 7); r.rotation.z = Math.PI / 2; for (const s of [-.33, .33]) box(.03, L, .045, DARK, x + s, t - L / 2, .18, q, false); },
    /* 突出來的窗台小窗，自己有一片小屋簷 */
    bay(q, x, y, h, k) { const v = y + h * .5; box(1.16, 1.2, .42, lam(CREAM), x, v, .18, q); box(.94, .84, .03, glass(), x, v + .08, .4, q, false); for (const u of [-.49, 0, .49]) box(u ? .09 : .05, 1.1, .08, WOOD, x + u, v + .04, .41, q, false); for (const w of [.52, .12, -.36]) box(1.06, w === .12 ? .05 : .09, .08, WOOD, x, v + w, .41, q, false); for (const s of [-.4, .4]) { const b = box(.09, .34, .09, DARK, x + s, v - .74, .12, q); b.rotation.x = -.6; } eave(q, x, v + .62, 1.36, k.roof, 1, .5); flowers(q, x, v - .5, .5, 1.02); },
    /* 拱窗＋花台 */
    arch(q, x, y, h) { const v = y + h * .5; box(.74, .7, .04, glass(), x, v - .05, .03, q, false); const a = new Mesh(new CircleGeometry(.37, 16, 0, Math.PI), glass()); a.position.set(x, v + .3, .05); q.add(a); for (const s of [-1, 1]) box(.08, .74, .09, WOOD, x + s * .39, v - .05, .05, q, false); const t = new Mesh(new TorusGeometry(.39, .045, 6, 16, Math.PI), lam(WOOD)); t.position.set(x, v + .3, .05); q.add(t); box(.045, 1, .06, WOOD, x, v + .08, .05, q, false); box(.74, .045, .06, WOOD, x, v + .28, .05, q, false); flowers(q, x, v - .5, .17, .86); },
    /* 直木板牆，補沒有窗的格子 */
    board(q, x, y, h) { for (let i = 0; i < 5; i++) box(.245, h - .28, .05, i % 2 ? WOOD : '#b08458', x - .5 + i * .25, y + h / 2, .03, q, false); }
  };
  function frame(q, x, v, w, h) { for (const s of [-1, 1]) { box(.09, h + .16, .1, WOOD, x + s * (w / 2 + .03), v, .05, q, false); box(w + .16, .09, .1, WOOD, x, v + s * (h / 2 + .03), .05, q, false); } }
  function sill(q, x, v, w) { box(w + .1, .08, .2, WOOD, x, v, .1, q); }
  function flowers(q, x, v, z, w) { box(w, .19, .24, '#8a5a34', x, v, z, q); const n = Math.round(w / .26); for (let i = 0; i < n; i++) { const u = x - w / 2 + (i + .5) * w / n; leafy(u, v + .13, z, .13, q); bloom(u, v + .29, z + .04, ['#f6efe2', '#e8a0a0', '#f0cf7a'][i % 3], q, .17); } }

  /* ── 瓦簷：一排壓一排，下面有椽子、外緣圓瓦當 ── */
  function eave(q, x, y, w, col, rows = 2, out = .95, hipL, hipR) { const t = tones(col), n = Math.max(2, Math.round(w / .56)), wd = w / n, a = .36, st = out / rows, tg = tileG(wd, st * 1.5, .12); let s = 7;
    const e = sub(q, x, y, 0); for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const m = new Mesh(tg, lam(t[(s = (s * 13 + 5) % 97) % 4])); m.position.set(-w / 2 + (i + .5) * wd, .02 - r * st * Math.tan(a), r * st); m.rotation.x = a - .05; m.castShadow = m.receiveShadow = true; e.add(m); }
    const end = [-out * Math.tan(a), out]; box(w, .08, out, WOOD, 0, end[0] / 2 - .07, out / 2, e).rotation.x = a; box(w, .09, .08, DARK, 0, end[0] - .09, out - .04, e);
    for (let i = 0; i < n; i++) { const c = cyl(.1, .1, .07, t[0], -w / 2 + (i + .5) * wd, end[0] + .03, out + .06, e, 9); c.rotation.x = Math.PI / 2; }
    box(w, .12, .12, t[0], 0, .1, .04, e); return e; }

  /* ── 欄杆 ── */
  function rail(q, x, y, z, w, h = .62) { const g = sub(q, x, y, z), n = Math.round(w / .22); box(w + .08, .08, .1, WOOD, 0, h, 0, g); box(w, .05, .06, WOOD, 0, .1, 0, g, false); box(w, .04, .05, WOOD, 0, h * .68, 0, g, false); for (let i = 0; i <= n; i++) { const k = i % Math.max(3, Math.round(n / 3)) === 0 || i === n; box(k ? .1 : .045, k ? h + .1 : h, k ? .1 : .045, k ? DARK : WOOD, -w / 2 + i * w / n, h / 2 + (k ? .03 : 0), 0, g, false); } return g; }

  /* ── 犬矢來：彎竹片 ── */
  function inuya(q, x, w) { const cv = new CatmullRomCurve3([new Vector3(0, .82, .05), new Vector3(0, .7, .26), new Vector3(0, .36, .45), new Vector3(0, .02, .5)]), n = Math.round(w / .115); for (let i = 0; i < n; i++) { const m = new Mesh(new TubeGeometry(cv, 4, .05, 3), lam(i % 3 ? '#cdb079' : '#bb9a62')); m.position.x = x - w / 2 + (i + .5) * w / n; m.castShadow = true; q.add(m); } for (const [y, z] of [[.66, .32], [.3, .5]]) box(w, .045, .03, DARK, x, y, z, q, false); }

  /* ── 布篷 ── */
  function awning(q, x, y, w, c, out = .95) { const n = Math.round(w / .34), wd = w / n; for (let i = 0; i < n; i++) { const u = x - w / 2 + (i + .5) * wd, k = i % 2 ? '#f6ecd8' : c; const a = box(wd, .05, out * 1.06, k, u, y - out * .17, out / 2, q); a.rotation.x = .34; const f = cyl(wd / 2, wd / 2, .045, k, u, y - out * .35 - .03, out - .02, q, 12); f.rotation.x = Math.PI / 2; } for (const s of [-1, 1]) { const b = box(.06, .06, out, DARK, x + s * (w / 2 - .06), y - .5, out / 2 - .04, q); b.rotation.x = -.42; } }

  /* ── 外樓梯：沿牆往上，從 z0 爬到 z1 ── */
  function stair(g, x, z0, z1, top, w = .8) { const n = Math.round(top / .25), s = Math.sign(z1 - z0), run = Math.abs(z1 - z0) / n; for (let i = 0; i < n; i++) box(w, .09, run + .08, '#c19263', x, (i + 1) * top / n - .05, z0 + s * (i + .5) * run, g); const L = Math.hypot(z1 - z0, top), a = Math.atan2(top, Math.abs(z1 - z0)) * s; for (const q of [-1, 1]) { const b = box(.09, .22, L, DARK, x + q * w / 2, top / 2 - .08, (z0 + z1) / 2, g); b.rotation.x = -a; } const r = box(.07, .07, L, WOOD, x + w / 2, top / 2 + .72, (z0 + z1) / 2, g); r.rotation.x = -a; for (let i = 0; i <= 4; i++) { const t = i / 4; box(.07, .86, .07, DARK, x + w / 2, top * t + .36, z0 + (z1 - z0) * t, g); } for (const t of [.55, .95]) for (const q of [-1, 1]) box(.11, top * t, .11, DARK, x + q * (w / 2 - .06), top * t / 2 - .05, z0 + (z1 - z0) * t, g); }

  /* ── 屋頂：ax 'x' 屋脊跟街平行，'z' 山牆朝街 ── */
  function gable(par, cx, cz, w, d, top, rise, col, wall, ax) { const q = sub(par, cx, 0, cz, ax === 'z' ? Math.PI / 2 : 0), L = ax === 'z' ? d : w, hw = (ax === 'z' ? w : d) / 2, E = hw + .52, k = rise * .52 / E; const s = new Shape(); s.moveTo(-hw, 0); s.lineTo(-hw, k); s.lineTo(0, rise + .06); s.lineTo(hw, k); s.lineTo(hw, 0);
    const e = new ExtrudeGeometry(s, { depth: L, bevelEnabled: false }); e.translate(0, 0, -L / 2); const m = new Mesh(e, wall); m.rotation.y = Math.PI / 2; m.position.y = top; m.castShadow = m.receiveShadow = true; q.add(m);
    for (const t of [-1, 1]) { const b = box(L + .62, .08, Math.hypot(E, rise), '#b08c66', 0, top + rise / 2 + .02, t * E / 2, q); b.rotation.x = t * Math.atan2(rise, E); }
    /* 山牆：橫樑、短柱、小氣窗 */
    for (const t of [-1, 1]) { const x = t * (L / 2 + .02); box(.1, .16, hw * 2, WOOD, x, top + .08, 0, q, false); box(.1, rise - .2, .14, WOOD, x, top + rise / 2 - .05, 0, q, false); for (const u of [-1, 1]) box(.1, rise * .48, .11, WOOD, x, top + rise * .24, u * hw * .5, q, false); }
    tileGable(q, col, L + .74, E + .06, rise + .1, top, 0); }
  function hip(par, cx, cz, w, d, top, rise, col) { const q = sub(par, cx, 0, cz), a = w / 2 + .55, b = d / 2 + .55, rl = Math.max(.3, a - b), t = tones(col); let s = 11;
    for (const [half, run, ry] of [[a, b, 0], [a, b, Math.PI], [b, a - rl, Math.PI / 2], [b, a - rl, -Math.PI / 2]]) { const g = sub(q, 0, top, 0, ry), end = ry % Math.PI ? 0 : rl, ang = Math.atan2(rise, run), len = Math.hypot(run, rise), rows = Math.round(len / .48); g.position.x = 0;
      const sh = new Shape(); sh.moveTo(-half, 0); sh.lineTo(half, 0); sh.lineTo(end + .01, len); sh.lineTo(-end - .01, len); const u = new Mesh(new ShapeGeometry(sh), lam(col, { side: 2 })); u.rotation.x = ang - Math.PI / 2; u.position.z = run; g.add(u);
      for (let j = 0; j < rows; j++) { const f = (j + .5) / rows, W = 2 * (half + (end - half) * f), n = Math.max(1, Math.round(W / .6)), tg = tileG(.6, len / rows * 1.42, .13); for (let i = 0; i < n; i++) { const m = new Mesh(tg, lam(t[(s = (s * 17 + 3) % 101) % 4])); m.scale.x = W / n / .6; const k = Math.min(1, (j + 1.35) / rows); m.position.set(-W / 2 + (i + .5) * W / n, rise * k + .06, run * (1 - k)); m.rotation.x = ang - .06; m.castShadow = m.receiveShadow = true; g.add(m); } } }
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const A = new Vector3(x * a, top + .08, z * b), E = new Vector3(x * rl, top + rise + .1, 0), v = E.clone().sub(A), m = cyl(.15, .17, v.length(), t[0], (A.x + E.x) / 2, (A.y + E.y) / 2, (A.z + E.z) / 2, q, 8); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), v.normalize()); sph(.2, t[0], A.x, A.y, A.z, q); }
    const r = cyl(.2, .2, rl * 2 + .2, t[0], 0, top + rise + .12, 0, q, 10); r.rotation.z = Math.PI / 2; for (const x of [-1, 1]) sph(.24, t[0], x * (rl + .1), top + rise + .12, 0, q); }

  /* ── 量體：牆、柱、橫樑，四面各自照清單放窗 ── */
  function body(g, K, o) { const [cx, cz, w, d, y, h] = o.at, wall = o.plaster ? lam(o.plaster) : K.wallM; box(w, h, d, wall, cx, y + h / 2, cz, g);
    if (y < .5) { box(w + .3, .32, d + .3, '#b3a68e', cx, .16, cz, g); footStones(sub(g, cx, 0, cz), w, d, 0, K.key + Math.round(w * 9)); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.24, h, .24, WOOD, cx + sx * w / 2, y + h / 2, cz + sz * d / 2, g);
    const F = { f: [0, 0, d / 2, w], b: [Math.PI, 0, -d / 2, w], r: [Math.PI / 2, w / 2, 0, d], l: [-Math.PI / 2, -w / 2, 0, d] };
    for (const k in F) { const [ry, ox, oz, len] = F[k], L = o[k], q = sub(g, cx + ox, 0, cz + oz, ry); if (!o.noBeam) { box(len, .2, .12, WOOD, 0, y + h - .08, .03, q); } if (y >= .5) box(len, .14, .12, WOOD, 0, y + .05, .03, q); if (!L) continue; const n = L.length, st = len / n; for (let i = 0; i < n; i++) { const x = -len / 2 + (i + .5) * st; if (i) box(.12, h, .09, WOOD, x - st / 2, y + h / 2, .02, q, false); const c = L[i]; if (c === 'door') continue; P[c](q, x, y, h, K); } }
    return F; }
  const face = (g, o, k) => { const [cx, cz, w, d] = o.at; return sub(g, cx + (k === 'r' ? w / 2 : k === 'l' ? -w / 2 : 0), 0, cz + (k === 'f' ? d / 2 : k === 'b' ? -d / 2 : 0), { f: 0, b: Math.PI, r: Math.PI / 2, l: -Math.PI / 2 }[k]); };

  /* ── 五棟 ── */
  const G = .32, Y2 = 3.0;      /* 一樓地板、二樓底 */
  const PLAN = {
    /* 阿勇（水電行）：靠廣場的轉角，一樓瓦簷繞三面，二樓縮進去一圈，四角屋頂 */
    mob5(g, K) { const a = { at: [0, -.6, 5.4, 4.2, G, 2.6], f: ['koshi', 'door', 'bay'], l: ['shut', 'koshi', 'round'], r: ['shut', 'board', 'shut'], b: ['shut', '_', 'shut', '_'] }, b = { at: [0, -.75, 4.05, 2.95, Y2, 2], plaster: CREAM, f: ['shut', 'sudare', 'shut'], l: ['shut', 'round'], r: ['mushi', 'mushi'], b: ['mushi', '_', 'mushi'] };
      a.f = ['koshi', 'door', 'bay']; body(g, K, a); body(g, K, b); skirt(g, a, b, K.roof); hip(g, 0, -.75, 4.05, 2.95, Y2 + 2, 1.35, K.roof); const q = face(g, a, 'l'); awning(q, 0, 2.5, 2.5, K.accent, .8); return [a]; },
    /* 佐佐木爺爺：矮矮寬寬的平房，右邊一間往前突出、山牆朝街，門前留緣側 */
    mob7(g, K) { const a = { at: [-.35, -.6, 5.4, 4.2, G, 2.65], l: ['round', 'board', 'shut'], b: ['shut', '_', 'round', 'shut'], f: ['koshi', '_', '_', '_'] }, b = { at: [2.55, .1, 2.7, 5.1, G, 2.5], f: ['arch', 'arch'], r: ['shut', '_', 'sudare', '_'], b: ['_', '_'] };
      body(g, K, a); body(g, K, b); gable(g, -.35, -.6, 5.4, 4.2, G + 2.65, 1.75, K.roof, K.wallM, 'x'); gable(g, 2.55, .1, 2.7, 5.1, G + 2.5, 1.2, K.roof, K.wallM, 'z'); const q = face(g, a, 'f'); inuya(sub(g, -2.35, 0, 1.5), 0, 1.1); chimney(g, -1.9, -1.5, 5.1); return [a, b]; },
    /* 和夫：窄窄高高的町屋，虫籠窗、整排瓦簷、格子、犬矢來，旁邊靠一間小倉庫 */
    kazuo(g, K) { const a = { at: [0, -.9, 4.05, 4.8, G, 2.6], f: ['koshi', 'door', 'koshi'], l: ['board', 'shut', 'board'], r: ['_', 'shut', '_'], b: ['shut', '_', 'shut'] }, b = { at: [0, -.9, 4.05, 4.8, Y2, 1.75], plaster: CREAM, f: ['mushi', 'mushi', 'mushi'], l: ['mushi', '_', 'mushi'], r: ['mushi', '_', 'mushi'], b: ['shut', '_', 'shut'] }, c = { at: [2.85, -1.9, 1.65, 2.6, G, 1.95], f: ['board'], r: ['board', 'board'], noBeam: 1 };
      body(g, K, a); body(g, K, b); body(g, K, c); const q = face(g, a, 'f'); eave(q, 0, Y2 + .12, 4.6, K.roof, 2, .95); inuya(q, -1.35, 1.2); inuya(q, 1.35, 1.2); gable(g, 0, -.9, 4.05, 4.8, Y2 + 1.75, 1.75, K.roof, lam(CREAM), 'x'); const s = face(g, c, 'r'); const e = sub(g, 2.02, 2.95, -1.9, Math.PI / 2); eave(e, 0, 0, 3, K.roof, 3, 1.95); return [a, c]; },
    /* 結衣：左邊兩層、山牆朝街，右邊矮一層，上面是曬得到太陽的露台，外樓梯走上去 */
    mob0(g, K) { const a = { at: [-1.02, -.6, 3.4, 4.2, G, 2.6], f: ['arch', 'door'], l: ['shut', '_', 'round'], b: ['shut', 'shut'] }, b = { at: [-1.02, -.6, 3.4, 4.2, Y2, 2.05], plaster: CREAM, f: ['shut', 'shut'], l: ['round', '_', 'shut'], r: ['_', 'shut', '_'], b: ['round', '_'] }, c = { at: [2.02, -.85, 2.7, 3.7, G, 2.45], f: ['bay', 'sudare'], r: ['_', 'shut', '_'], b: ['shut', '_'] };
      a.f = null; body(g, K, a); body(g, K, b); body(g, K, c); const q = sub(g, 0, 0, 1.5); P.arch(q, -1.72, G, 2.6, K); box(.12, 2.6, .09, WOOD, -.86, G + 1.3, .02, q, false); eave(q, -1.02, Y2 + .1, 3.9, K.roof, 2, .85); gable(g, -1.02, -.6, 3.4, 4.2, Y2 + 2.05, 1.5, K.roof, lam(CREAM), 'z');
      const t = G + 2.45; box(2.95, .14, 3.95, '#c19263', 2.02, t + .05, -.85, g); for (let i = 0; i < 8; i++) box(.03, .03, 3.9, DARK, .75 + i * .36, t + .12, -.85, g, false); rail(sub(g, 2.02, 0, 1.05), 0, t + .1, 0, 2.8); rail(sub(g, 2.02, 0, -2.75, Math.PI), 0, t + .1, 0, 2.8); rail(sub(g, 3.42, 0, 0, Math.PI / 2), .1, t + .1, 0, 2.1);
      stair(g, 3.95, 1.15, -2.2, t + .12); box(.9, .12, .8, '#c19263', 3.9, t + .05, -2.45, g); for (const [x, z, c2] of [[1.1, .7, '#e8a0a0'], [3.05, .6, '#f0cf7a'], [1, -2.3, '#f6efe2']]) { cyl(.2, .15, .3, '#c47d5a', x, t + .27, z, g, 11); leafy(x, t + .55, z, .24, g); for (let i = 0; i < 4; i++) bloom(x + Math.cos(i * 1.6) * .14, t + .78, z + Math.sin(i * 1.6) * .14, c2, g, .17); }
      laundry(g, 2.05, t + .12, -1.1); return [a, c, { at: [3.95, -.7, .9, 3.9] }]; },
    /* 千代：奈良井那種長屋，二樓往外突出半步，整排欄杆掛竹簾 */
    chiyo(g, K) { const a = { at: [0, -.75, 6.6, 3.9, G, 2.5], plaster: null, f: ['koshi', 'koshi', 'door', 'bay', 'koshi'], l: ['board', 'shut', 'board'], r: ['board', 'round', 'board'], b: ['shut', '_', 'board', '_', 'shut'] }, b = { at: [0, -.5, 6.6, 4.4, 2.9, 1.95], plaster: CREAM, f: ['sudare', '_', 'sudare', 'sudare', '_'], l: ['mushi', '_', 'shut'], r: ['shut', '_', 'mushi'], b: ['shut', '_', 'mushi', '_', 'shut'] };
      a.at[1] = -.45; body(g, K, a); b.at[1] = -.2; body(g, K, b); for (let i = 0; i < 11; i++) box(.15, .17, .7, DARK, -3.1 + i * .62, 2.83, 1.75, g); const q = face(g, b, 'f'); box(6.7, .09, .55, '#c19263', 0, 2.98, .26, q); rail(q, 0, 3.03, .48, 6.6, .6); eave(face(g, a, 'f'), 0, 2.78, 0.01, K.roof, 1, .01); gable(g, 0, -.2, 6.6, 4.4, 4.85, 1.7, K.roof, lam(CREAM), 'x'); return [a]; }
  };
  /* 門牌掛的位置（簷上、欄杆外、門旁），才不會被屋簷擋住；step＝門口石階；accent＝百葉和布篷的顏色 */
  const MORE = { mob5: { plate: [0, 3.34, 2.5], accent: '#6f9c94' }, mob7: { plate: [-.62, 2.84, 2.2] }, kazuo: { plate: [0, 3.3, 2.62], step: 1, porch: 0 }, mob0: { plate: [-.9, 3.28, 2.5], step: 1, porch: 0 }, chiyo: { plate: [0, 3.4, 2.62] } };
  /* 二樓縮進去時，一樓四周的瓦簷：四片斜面，角落一根圓脊 */
  function skirt(g, a, b, col) { const [ax, az, aw, ad, ay, ah] = a.at, [bx, bz, bw, bd] = b.at, top = ay + ah, t = tones(col), o = .55, E = [ax - aw / 2 - o, ax + aw / 2 + o, az - ad / 2 - o, az + ad / 2 + o], I = [bx - bw / 2, bx + bw / 2, bz - bd / 2, bz + bd / 2], up = .62; let s = 5;
    for (const [ry, run, w0, w1, c] of [[0, E[3] - I[3], E[1] - E[0], I[1] - I[0], [(E[0] + E[1]) / 2, E[3]]], [Math.PI, I[2] - E[2], E[1] - E[0], I[1] - I[0], [(E[0] + E[1]) / 2, E[2]]], [Math.PI / 2, E[1] - I[1], E[3] - E[2], I[3] - I[2], [E[1], (E[2] + E[3]) / 2]], [-Math.PI / 2, I[0] - E[0], E[3] - E[2], I[3] - I[2], [E[0], (E[2] + E[3]) / 2]]]) { const q = sub(g, c[0], top - .1, c[1], ry), len = Math.hypot(run, up), ang = Math.atan2(up, run), rows = Math.max(2, Math.round(len / .46));
      const sh = new Shape(); sh.moveTo(-w0 / 2, 0); sh.lineTo(w0 / 2, 0); sh.lineTo(w1 / 2, len); sh.lineTo(-w1 / 2, len); const u = new Mesh(new ShapeGeometry(sh), lam('#b08c66', { side: 2 })); u.rotation.x = ang - Math.PI / 2; q.add(u); box(w0, .1, .08, DARK, 0, -.05, -.04, q);
      for (let j = 0; j < rows; j++) { const f = (j + .5) / rows, W = w0 + (w1 - w0) * f, n = Math.round(W / .58), tg = tileG(.58, len / rows * 1.42, .12); for (let i = 0; i < n; i++) { const m = new Mesh(tg, lam(t[(s = (s * 17 + 3) % 101) % 4])); m.scale.x = W / n / .58; const k = Math.min(1, (j + 1.35) / rows); m.position.set(-W / 2 + (i + .5) * W / n, up * k + .05, -run * k); m.rotation.x = ang - .06; m.castShadow = m.receiveShadow = true; q.add(m); } } }
    for (const i of [0, 1]) for (const j of [2, 3]) { const A = new Vector3(E[i], top - .04, E[j]), C2 = new Vector3(I[i], top + up, I[j]), v = C2.clone().sub(A), m = cyl(.13, .15, v.length(), t[0], (A.x + C2.x) / 2, (A.y + C2.y) / 2, (A.z + C2.z) / 2, g, 8); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), v.normalize()); sph(.17, t[0], A.x, A.y, A.z, g); } }
  function chimney(g, x, z, top) { box(.62, 1.5, .62, '#d6b993', x, top - .7, z, g); box(.8, .16, .8, '#a89d8c', x, top + .1, z, g); box(.42, .2, .42, DARK, x, top + .26, z, g); }
  function laundry(g, x, y, z) { for (const s of [-1, 1]) box(.07, 1.5, .07, DARK, x + s * 1, y + .75, z, g); const p = cyl(.03, .03, 2.15, '#c2a274', x, y + 1.46, z, g, 7); p.rotation.z = Math.PI / 2; ['#aecfda', '#f0c3c0', '#f3e8d2'].forEach((c, i) => { const m = box(.5, [.7, .85, .6][i], .035, c, x - .62 + i * .62, y + 1.44 - [.35, .42, .3][i], z, g); m.rotation.y = (i - 1) * .08; }); }

  /* 回傳 null＝這棟沒有設計圖，照舊用 buildHouse */
  function make(id, ex, tools) { const f = PLAN[id]; if (!f) return null; const g = new Group(), M = MORE[id], ac = M.accent || ex.doorC, K = { wallM: C.wallMat(ex.wall), roof: ex.roofC, accent: ac, accent2: tones(ac)[0], key: id.length * 31 + 7 };
    g.userData.foot = f(g, K).map(o => o.at); if (M.step) { box(1.7, .2, .95, '#b9ab92', 0, .1, 1.98, g); box(1.5, .17, .5, '#c6b9a0', 0, .27, 1.76, g); } else box(1.5, .16, .56, '#c19263', 0, .39, 1.8, g); tools.finish(g, DZ, M.plate); return g; }
  return { make, has: id => !!PLAN[id], more: id => MORE[id] };
}
