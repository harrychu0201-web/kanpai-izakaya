import { POSES, TUNE } from './gaitPoses.js';
/* 走路、跑步（2026/12/26 第三次重寫）：島上每個人都用這一份，居民、捏的角色、小美小夜不要各寫各的。
   【調樣子請改 gaitPoses.js】這裡只管：照走的距離推進、走換跑、讓腳踩在地上不滑、起步停下、轉彎、跳。
   經過：公式算的走法改了三版 Harry 都說怪 → 他發現「沒有膝蓋」：褲管整條只跟大腿動（修在 bend.js）→「上半身不會移動」：胸口只轉 3 度、腰是硬的。
   現在用動作師做好的走、跑（姿勢表），再依角色腿長算步數：同樣速度，步伐大步數就少，腳不滑。
   長度都用角色自己的單位；unit 是換成 root（chibiStep 乘 p.h*.9 之前）的倍率。
   thigh 髖到膝、sole 膝到地、ankle 腳踝離地、toe／heel 腳掌前後離腳踝多遠（heel 是負的）。 */
const TAU = Math.PI * 2, RAD = Math.PI / 180, clamp1 = x => Math.max(0, Math.min(1, x)), ease = x => { x = clamp1(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const N = 16, avg = a => a.reduce((s, v) => s + v, 0) / N;
/* 16 格中間補順（頭尾相接的三次曲線） */
function at(a, u) { const q = ((u % 1) + 1) % 1 * N, i = Math.floor(q), f = q - i, p0 = a[(i + N - 1) % N], p1 = a[i % N], p2 = a[(i + 1) % N], p3 = a[(i + 2) % N]; return p1 + .5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))); }
/* 某一種走法在 u 這一刻的姿勢（弧度）；amp 步伐大小 */
function sample(P, M, T, u, amp, o) {
  const lg = T.leg * amp, far = (T.stride || 0) * amp;
  for (let i = 0; i < 2; i++) {
    const w = u + i * .5, L = o.legs[i], A = o.arms[i], f0 = at(P.thigh, w), k0 = at(P.knee, w), f = M.thigh + (f0 - M.thigh) * lg + far * Math.cos(TAU * w), k = Math.max(0, k0 * T.knee * mix(1, amp, .5));
    L.f = f * RAD; L.knee = k * RAD; L.foot = (at(P.foot, w) + (f - f0) * .75 - (k - k0)) * RAD; L.out = at(P.thighOut, w) * RAD;   /* 腳掌跟著補，踩地時才是平的 */
    A.f = (M.arm + (at(P.arm, w) - M.arm) * T.arm * amp) * RAD; A.tw = (M.armTurn + (at(P.armTurn, w) - M.armTurn) * T.arm) * RAD; A.out = at(P.armOut, w) * RAD; A.el = at(P.elbow, w) * T.elbow * RAD;
  }
  const c = T.chestLean, h = T.head;
  o.hl = at(P.hipLean, u) * RAD + T.lean * RAD; o.ht = at(P.hipTurn, u) * lg * RAD; o.hr = at(P.hipTilt, u) * RAD;
  o.cl = (M.chestLean + (at(P.chestLean, u) - M.chestLean) * c) * RAD; o.ct = at(P.chestTurn, u) * T.chestTurn * RAD; o.cr = at(P.chestTilt, u) * T.chestTilt * RAD;
  o.nl = (M.headNod + (at(P.headNod, u) - M.headNod) * h - T.lean) * RAD; o.nt = at(P.headTurn, u) * T.chestTurn * RAD; o.nr = at(P.headTilt, u) * h * RAD; o.hop = Math.max(0, at(P.hop, u)) * T.hop / 100;
  return o;
}
const blank = () => ({ legs: [{ f: 0, knee: 0, foot: 0, out: 0 }, { f: 0, knee: 0, foot: 0, out: 0 }], arms: [{ f: 0, tw: 0, out: 0, el: 0 }, { f: 0, tw: 0, out: 0, el: 0 }] });
const MEAN = {}; for (const k in POSES) { MEAN[k] = {}; for (const j in POSES[k]) MEAN[k][j] = avg(POSES[k][j]); }
const BODY = ['hl', 'ht', 'hr', 'cl', 'ct', 'cr', 'nl', 'nt', 'nr', 'hop'];

export function makeGait({ seed = 0, thigh: T, sole, ankle, toe = 0, heel = 0, unit = 1, kind = '' }) {
  const old = kind === 'old', LEG = T + sole, ah = ankle == null ? sole * .22 : ankle, Sh = sole - ah, look = Math.abs(seed * 7.13) % 1, EP = LEG * .012;
  const wT = old ? TUNE.old : TUNE.walk;
  /* 給各種角色用的結果（弧度、root 單位）：legs 腿、arms 手、lean/pel/sway 骨盆、cl/twist/cr 胸口、head/hturn/roll 頭、side/drop/fwd 位移 */
  const g = Object.assign(blank(), { k: 0, run: 0, drop: 0, fwd: 0, side: 0, twist: 0, cl: 0, cr: 0, pel: 0, sway: 0, lean: 0, gaze: 0, roll: 0, head: 0, hturn: 0 }), a = blank(), b = blank();
  let u = look, lt = null, x = 0;
  const R = i => { const q = Math.sin(i * 127.1 + seed * 311.7) * 43758.5; return q - Math.floor(q); }, glance = i => { const q = R(i); return q < .4 ? 0 : q < .7 ? -.5 : .5; };
  /* 一隻腳的腳尖、腳跟相對髖關節在哪 */
  const pts = (L, lean) => { const f = L.f - lean, s = f - L.knee, p = s - L.foot, X = T * Math.sin(f) + Sh * Math.sin(s), Y = -T * Math.cos(f) - Sh * Math.cos(s), C = Math.cos(p), S = Math.sin(p); return [toe * .85, heel * .85].map(z => [X + z * C + ah * S, Y + z * S - ah * C]); };
  const low = o => { let s = 0, m = 1e9; for (const L of o.legs) for (const q of pts(L, o.hl)) m = Math.min(m, q[1]); for (const L of o.legs) for (const q of pts(L, o.hl)) s += Math.exp((m - q[1]) / EP); return m - EP * (Math.log(s) - Math.LN2 * .7); };
  /* 踩著地的腳一個循環往後推多遠（幾個腿長）→ 步數 */
  const stride = (P, M, Tn) => { const v = []; let pr = null; for (let i = 0; i <= 96; i++) { const o = sample(P, M, Tn, i / 96, 1, b), m = low(o), q = pts(o.legs[0], o.hl); if (pr) for (let j = 0; j < 2; j++) if (q[j][1] < m + LEG * .03 && pr.q[j][1] < pr.m + LEG * .03 && o.hop < .15) v.push(pr.q[j][0] - q[j][0]); pr = { q: q.map(e => e.slice()), m }; } v.sort((e, f) => e - f); return Math.max(.6, v[v.length >> 1] * 96 / LEG); };
  const sw = stride(POSES.walk, MEAN.walk, wT), sr = stride(POSES.run, MEAN.run, TUNE.run); g.stride = [sw, sr];
  /* moving 有沒有在走、d 這一格走了多遠（root 單位）、t 秒、still 坐著／躺著 */
  return (moving, d, t, still, pose = {}) => {
    const dt = lt == null ? 0 : Math.min(.1, Math.max(0, t - lt)); lt = t;
    const walk = moving && !still, own = Math.min(.3, d || 0) / unit / LEG;   /* 走了幾個腿長 */
    g.k += ((walk ? 1 : 0) - g.k) * Math.min(1, dt * (walk ? 9 : 7)); if (still) g.k = 0; const k = g.k;
    if (walk && dt) x = x < .05 ? own / dt : x + (own / dt - x) * Math.min(1, dt * 9);
    const J = ease((x - 4) / 1.3), bank = Math.max(-1, Math.min(1, pose.turn || 0)), air = still ? 0 : pose.air || 0, gr = 1 - air; g.run = J;
    const amp = Math.max(.62, Math.min(1.1, .62 + .18 * x)), fc = Math.max(x / Math.exp(mix(Math.log(sw * amp), Math.log(sr * (1 + .18 * clamp1((x - 6) / 5))), J)), 1.05 * J);   /* 一秒幾個循環（兩步）；跑再慢也不要變慢動作；快跑大半時間騰空，步數少一點比較好看 */
    if (walk && x > .05) u = (u + own * fc / x) % 1;
    sample(POSES.walk, MEAN.walk, wT, u, amp, a);
    if (J > 0) { sample(POSES.run, MEAN.run, TUNE.run, u, 1, b); for (let i = 0; i < 2; i++) { for (const q in a.legs[i]) a.legs[i][q] = mix(a.legs[i][q], b.legs[i][q], J); for (const q in a.arms[i]) a.arms[i][q] = mix(a.arms[i][q], b.arms[i][q], J); } for (const q of BODY) a[q] = mix(a[q], b[q], J); }
    const H = mix(LEG, -low(a) + a.hop * LEG, k * gr);   /* 髖關節高度：最低的腳剛好踩地，跑步再加騰空 */
    for (let i = 0; i < 2; i++) {
      const L = g.legs[i], A = g.arms[i], l = a.legs[i], r = a.arms[i];
      L.f = l.f * k * gr + air * (i ? -.12 : .62); L.knee = l.knee * k * gr + air * (i ? .95 : 1.05); L.foot = Math.max(-.85, Math.min(.85, l.foot)) * k * gr + air * .35; L.out = l.out * k * gr;
      A.f = r.f * k * gr + air * .5; A.tw = r.tw * k * gr; A.out = r.out * k * gr + (still ? 0 : .08) * (1 - k) + air * .55; A.el = still ? 0 : .1 * (1 - k) + r.el * k * gr + air * .3;
    }
    g.lean = a.hl * k * gr; g.pel = a.ht * k * gr; g.sway = (a.hr - bank * mix(.05, .16, J)) * k * gr;
    g.cl = a.cl * k * gr; g.twist = a.ct * k * gr; g.cr = a.cr * k * gr; g.head = a.nl * k * gr; g.hturn = a.nt * k * gr; g.roll = a.nr * k * gr;
    /* 以髖關節為中心轉（原點在腳底，要補回來） */
    { const cx = Math.cos(g.lean), sx = Math.sin(g.lean), sy = Math.sin(g.pel), cz = Math.cos(g.sway), sz = Math.sin(g.sway), h = LEG * unit; g.side = h * sz * Math.cos(g.pel); g.drop = h * (cz * cx - sz * sy * sx) - H * unit; g.fwd = -h * (cz * sx + sz * sy * cx); }
    { const q = t * .23 + seed * 3, n = Math.floor(q); g.gaze = (glance(n - 1) + (glance(n) - glance(n - 1)) * ease((q - n) * 5)) * (1 - .55 * J); }   /* 邊走邊看旁邊，不要一直盯正前方 */
    return g;
  };
}
