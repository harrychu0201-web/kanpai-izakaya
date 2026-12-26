/* 走路、跑步（2026/12/26 重寫）：島上每個人都用這一份，居民、捏的角色、小美小夜不要各寫各的。
   起因：Harry「一頓一頓」→ 只把曲線改平滑後「還是有點不自然」。根本問題有五個：腳踝不會轉（腳掌像木板）、手肘不會彎、
   肩膀跟腳同一邊往前（真人相反）、腿前後劈得一樣開、短腿硬用走的姿勢追快的速度。
   做法：先決定腳掌在地上的位置（踩到地就跟著地面往後退，不滑），再反推大腿、膝蓋、腳踝的角度。
   1. 走：腳跟先著地 → 整隻踩平 → 腳跟先離地、腳尖最後離開；身體在單腳站直時最高。
   2. 跑：腳落在身體附近，膝蓋彎著接住；身體在踩地時最低、兩腳離地時最高；手肘彎起來前後擺，身體前傾。
   3. 走或跑只看「每秒走幾個腿長」（x）：超過 3 個腿長就自動換成小跑。
   4. 步伐用實際走的距離 d 推進；起步、停下用 k 過渡。檢查：node tools/gait_test.mjs
   5. 2026/12/26 Harry「看一下其他作品」→ 量了 KayKit（大頭短腿，CC0）和 Mixamo 的走跑，也看了動森：同樣速度，人家一秒只踏 2～3 步，
      靠騰空彈出去；手肘留在身體後面、往外張；跑步時全身前倒、後腳踢高、骨盆轉很多；轉彎往內傾（pose.turn）。不要再把步數調快。
   長度都用角色自己的單位；unit 是換成 root（chibiStep 乘 p.h*.9 之前）的倍率。
   thigh 髖到膝、sole 膝到地、ankle 腳踝離地、toe／heel 腳掌前後離腳踝多遠（heel 是負的）。 */
const TAU = Math.PI * 2, clamp1 = x => Math.max(0, Math.min(1, x)), ease = x => { x = clamp1(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
/* 慢慢起來、慢慢放下，頭尾速度都是 0，pk 是最高的時間點 */
const hump = (q, pk) => q <= 0 || q >= 1 ? 0 : Math.sin(Math.PI * Math.pow(q, Math.log(.5) / Math.log(pk))) ** 2;
const herm = (a, ta, b, tb, q) => { const q2 = q * q, q3 = q2 * q; return a * (2 * q3 - 3 * q2 + 1) + ta * (q3 - 2 * q2 + q) + b * (3 * q2 - 2 * q3) + tb * (q3 - q2); };
export function makeGait({ seed = 0, thigh: T, sole, ankle, toe = 0, heel = 0, unit = 1, kind = '' }) {
  const old = kind === 'old', LEG = T + sole, ah = ankle == null ? sole * .22 : ankle, Sh = sole - ah, FULL = T + Sh, ball = Math.max(.02 * LEG, toe * .72), hl = Math.min(-.02 * LEG, heel * .8);
  const look = Math.abs(seed * 7.13) % 1, pace = 1.04 - .08 * look;
  const g = { k: 0, run: 0, drop: 0, fwd: 0, twist: 0, pel: 0, sway: 0, side: 0, lean: 0, gaze: 0, roll: 0, head: 0, legs: [{ f: 0, knee: 0, foot: 0 }, { f: 0, knee: 0, foot: 0 }], arms: [{ f: 0, out: 0, el: 0 }, { f: 0, out: 0, el: 0 }] };
  let u = look, lt = null, x = 0;
  const R = i => { const q = Math.sin(i * 127.1 + seed * 311.7) * 43758.5; return q - Math.floor(q); }, at = i => { const q = R(i); return q < .4 ? 0 : q < .7 ? -.5 : .5; };
  /* 腳踩在地上：s 0 剛著地～1 腳尖離地。回傳腳踝（相對髖關節下方的地面）和腳掌翹的角度（腳尖朝上為正） */
  let D = .6, st = 0, front = .53, p0 = .3, p1 = .8;
  const stance = s => { const c = st * (front - s), e = Math.max(0, (s - .45) / .55), p = p0 * (1 - ease(s / .24)) - p1 * e * e * (1.35 - .35 * e), o = p > 0 ? hl : ball, C = Math.cos(p), S = Math.sin(p); return [c + o - o * C - ah * S, -o * S + ah * C, p]; };
  /* moving 有沒有在走、d 這一格走了多遠（root 單位）、t 秒、still 坐著／躺著 */
  return (moving, d, t, still, pose = {}) => {
    const dt = lt == null ? 0 : Math.min(.1, Math.max(0, t - lt)); lt = t;
    const walk = moving && !still, own = Math.min(.3, d || 0) / unit / LEG;   /* 走了幾個腿長 */
    g.k += ((walk ? 1 : 0) - g.k) * Math.min(1, dt * (walk ? 9 : 7)); if (still) g.k = 0; const k = g.k;
    if (walk && dt) x = x < .05 ? own / dt : x + (own / dt - x) * Math.min(1, dt * 9);
    const J = ease((x - 2.7) / .8), F = clamp1((x - 4.7) / 4.5), bank = Math.max(-1, Math.min(1, pose.turn || 0)), air = still ? 0 : pose.air || 0, gr = 1 - air; g.run = J;
    const fc = mix((.62 + .27 * x) * (old ? 1.15 : 1) * pace, mix(1.2, 1.42, F), J);   /* 一秒幾個循環（兩步） */
    D = mix(old ? .6 : .56, mix(.24, .15, F), J); st = x * D / fc * LEG; front = mix(.53, .42, J); p0 = mix(old ? .12 : .32, .06, J) * clamp1(x / 1.5); p1 = mix(old ? .5 : .8, .95, J) * clamp1(x / 1.5);
    if (walk && x > .05) u = (u + own * fc / x) % 1;
    /* 髖關節高度 */
    const a0 = stance(0), reach = a0[1] + Math.sqrt(Math.max(.2, (FULL * .975) ** 2 - a0[0] ** 2)), top = Math.min(ah + FULL * .985, reach + LEG * .085);
    const hw = Math.min(reach, top) + Math.max(0, top - reach) * (.5 + .5 * Math.cos(2 * TAU * (u - D * .5))), am = LEG * mix(.075, .095, F), hj = ah + FULL * mix(.9, .87, F) + am - am * Math.cos(2 * TAU * (u - D * .52));
    const Hh = mix(hw, hj, J), land = ah + FULL * mix(.9, .87, F) + am - am * Math.cos(2 * TAU * D * .48), lean = mix(old ? .09 : .035, mix(.15, .33, F), J) * clamp1(x / 2);
    const E1 = stance(1), E0 = stance(.99), N0 = stance(0), N1 = stance(.01), sc = (1 - D) / D * 100;
    for (let i = 0; i < 2; i++) {
      const w = (u + i * .5) % 1; let a;
      if (w < D) a = stance(w / D);
      else { const q = (w - D) / (1 - D), h = j => herm(E1[j], (E1[j] - E0[j]) * sc * (j === 1 ? .7 : mix(.85, .6, J)), N0[j], (N1[j] - N0[j]) * sc * mix(.85, .22, J), q); a = [h(0), h(1), herm(-p1, -p1 * .5, p0, 0, q)]; a[1] += LEG * mix(old ? .02 : .045, mix(.33, .5, F), J) * hump(q, mix(.42, .36, J)); a[1] = Math.max(a[1], ah * .9) + J * Math.max(0, Hh - land); }   /* 騰空時腳跟著身體一起上去，不然會直直伸著等落地 */
      const dx = a[0], dy = Hh - a[1], z = FULL * .955, over = Math.hypot(dx, dy) - z, r = Math.max(Math.abs(T - Sh) + .01, over > 0 ? z + FULL * .043 * (1 - Math.exp(-over / (FULL * .043))) : z + over);   /* 快伸直時慢慢收住，膝蓋不會喀一下鎖死 */
      const kn = Math.PI - Math.acos(Math.max(-1, Math.min(1, (T * T + Sh * Sh - r * r) / (2 * T * Sh)))), f = Math.atan2(dx, dy) + Math.acos(Math.max(-1, Math.min(1, (T * T + r * r - Sh * Sh) / (2 * T * r))));
      const L = g.legs[i]; L.f = (f + lean) * k * gr + air * (i ? -.12 : .62); L.knee = kn * k * gr + air * (i ? .95 : 1.05); L.foot = Math.max(-.75, Math.min(.85, f - kn - a[2])) * k * gr + air * .35;
      const arm = g.arms[i], sw = Math.cos(TAU * (u - .05 + (i ? 0 : .5))), lag = Math.cos(TAU * (u - .11 + (i ? 0 : .5)));
      arm.f = (mix((old ? .18 : .34) * sw - .1, mix(.42, .55, F) * sw - mix(.34, .5, F), J) * k) * gr + air * .5;
      arm.el = (.1 + k * mix(.32 + .2 * lag, mix(1.05, 1.35, F) + .22 * lag, J)) * (still ? 0 : 1) * gr + air * .3;
      arm.out = still ? 0 : .08 + k * mix(.06, mix(.24, .36, F), J) + air * .55;
    }
    const c = Math.cos(TAU * (u - .02)), s = Math.sin(TAU * (u - D * .5 + .25));   /* s：重心移到哪一腳上 */
    g.drop = (LEG - Hh) * unit * k * gr; g.fwd = -Math.sin(lean) * Hh * unit * k * gr * .8; g.lean = lean * k;
    g.pel = -mix(.12, mix(.26, .34, F), J) * c * k; g.twist = mix(.24, mix(.5, .6, F), J) * c * k;   /* 骨盆跟腳、肩膀跟手，方向相反 */
    g.sway = (-mix(old ? .035 : .03, .03, J) * s - bank * mix(.06, mix(.12, .2, F), J)) * k * gr; g.side = mix(.02, .01, J) * s * k;
    g.roll = mix(.018, .012, J) * Math.sin(TAU * (u - .07)) * k; g.head = (-lean * mix(.7, .6, J) + mix(.012, .03, J) * Math.cos(2 * TAU * (u - D * .5 - .07))) * k;   /* 頭保持看前面，身體起伏時慢半拍 */
    { const q = t * .23 + seed * 3, n = Math.floor(q); g.gaze = (at(n - 1) + (at(n) - at(n - 1)) * ease((q - n) * 5)) * (1 - .55 * J); }   /* 邊走邊看旁邊，不要一直盯正前方 */
    return g;
  };
}
