/* 走路（2026/12/24 作者看過三版影片選「C 參考動森」）：島上每個人都用這一份，居民、捏的角色、小美小夜不要各寫各的。
   大頭小身體照真人的步伐走會很怪，所以是小碎步、腳跟往後翹、手往兩側張開、身體左右搖。
   要守住的三件事：
   1. 踩在地上那隻腳跟著地面往後退，抬起來往前那隻才彎膝（以前寫反，看起來像倒著走）。
   2. 步伐用實際走的距離 d 推進，不用時間，腳才不會在地上滑。
   3. 起步、停下用 k 過渡，不能一格就彈回站姿。
   長度都用角色自己的單位；unit 是換成 root（chibiStep 乘 p.h*.9 之前）的倍率。 */
const TAU = Math.PI * 2, ease = x => x * x * (3 - 2 * x), clamp1 = x => Math.max(0, Math.min(1, x));
export function makeGait({ seed = 0, thigh, sole, toe = 0, heel = 0, unit = 1, kind = '' }) {
  const old = kind === 'old', kid = kind === 'kid', LEG = thigh + sole;
  const look = Math.abs(seed * 7.13) % 1, pace = .92 + .16 * look;
  const g = { k: 0, run: 0, drop: 0, twist: 0, sway: 0, side: 0, lean: 0, gaze: 0, roll: 0, legs: [{ f: 0, knee: 0 }, { f: 0, knee: 0 }], arms: [{ f: 0, out: 0 }, { f: 0, out: 0 }] };
  let u = look, lt = null, v = 0;
  const R = i => { const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5; return x - Math.floor(x); }, at = i => { const x = R(i); return x < .4 ? 0 : x < .7 ? -.5 : .5; };
  /* moving 有沒有在走、d 這一格走了多遠（root 單位）、t 秒、still 坐著／躺著 */
  return (moving, d, t, still) => {
    const dt = lt == null ? 0 : Math.min(.1, Math.max(0, t - lt)); lt = t;
    const walk = moving && !still; d = Math.min(.3, d || 0);
    g.k += ((walk ? 1 : 0) - g.k) * Math.min(1, dt * (walk ? 9 : 7)); if (still) g.k = 0; const k = g.k;
    if (walk && dt) v += (d / dt - v) * Math.min(1, dt * 8);
    const run = g.run = clamp1((v - 1.05) / .55);
    const A = (old ? .25 : kid ? .36 : .31) * pace + .16 * run + .04 * Math.min(1, v) + .12 * clamp1(v - 1.6), DUTY = .56 - .06 * run;
    if (walk) u = (u + Math.min(d * DUTY / (2 * LEG * Math.sin(A) * unit), dt * 2.8)) % 1;   /* 跑很快時腳步密度封頂，不然會像縫紉機 */
    const c = Math.cos(TAU * u), s = Math.sin(TAU * (u + .02));
    let low = 9;
    for (let i = 0; i < 2; i++) {
      const w = (u + i * .5) % 1; let f, bend = 0;
      if (w < DUTY) f = Math.asin(Math.sin(A) * (1 - 2 * w / DUTY));
      else { const q = (w - DUTY) / (1 - DUTY); f = A * (2 * ease(q) - 1); bend = Math.sin(Math.PI * Math.pow(q, .62)) * (old ? .95 : kid ? 1.35 : 1.2 + .2 * run); }
      const L = g.legs[i]; L.f = (f + bend * .46) * k; L.knee = (bend + .05) * k;
      const a = L.knee - L.f, y0 = -thigh * Math.cos(L.f) - sole * Math.cos(a); low = Math.min(low, y0 - toe * Math.sin(a), y0 - heel * Math.sin(a));
      const arm = g.arms[i]; arm.f = Math.cos(TAU * (u - .06 + (i ? 0 : .5))) * (old ? .14 : .26 + .12 * run) * k + .05 * k;
      arm.out = still ? 0 : (old ? .2 : .3) + k * (old ? .06 : .16 + .12 * run) + k * .07 * Math.cos(2 * TAU * u);
    }
    g.drop = k > .001 ? (LEG + low) * unit - (old ? .008 : kid ? .03 : .02) * k * Math.abs(s) : 0;   /* 身體要降多少，腳才剛好踩到地 */
    g.twist = -.12 * c * k; g.sway = -(old ? .05 : kid ? .085 : .07) * (1 - .4 * run) * s * k; g.side = .02 * s * k; g.lean = (old ? .05 : .02 + .09 * run) * k;
    g.roll = (old ? .02 : .045) * Math.sin(TAU * (u - .07)) * k;
    { const q = t * .23 + seed * 3, n = Math.floor(q); g.gaze = (at(n - 1) + (at(n) - at(n - 1)) * ease(Math.min(1, (q - n) * 5))) * (1 - .55 * run) + .04 * c * k; }   /* 邊走邊看旁邊，不要一直盯正前方 */
    return g;
  };
}
