/* 走路（2026/12/24 作者看過三版影片選「C 參考動森」）：島上每個人都用這一份，居民、捏的角色、小美小夜不要各寫各的。
   大頭小身體照真人的步伐走會很怪，所以腳跟往後翹、身體微微搖。
   2026/12/25 Harry：手張得開開的、自己走路像企鵝 → 手垂在身邊前後擺、少搖；步伐隨速度變大；run 只在快走時才有（玩家由 pose.run 指定）。
   要守住的三件事：
   1. 踩在地上那隻腳跟著地面往後退，落地微屈、推蹬後收腿（以前寫反，看起來像倒著走）。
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
  return (moving, d, t, still, pose = {}) => {
    const dt = lt == null ? 0 : Math.min(.1, Math.max(0, t - lt)); lt = t;
    const walk = moving && !still; d = Math.min(.3, d || 0);
    g.k += ((walk ? 1 : 0) - g.k) * Math.min(1, dt * (walk ? 9 : 7)); if (still) g.k = 0; const k = g.k;
    if (walk && dt) v += (d / dt - v) * Math.min(1, dt * 8);
    const big = clamp1((v - 1.05) / .55), run = g.run = pose.run != null ? pose.run : big, air = still ? 0 : pose.air || 0, gr = 1 - air;
    const A = (old ? .25 : kid ? .36 : .31) * pace + .32 * big + .04 * Math.min(1, v) + .12 * clamp1(v - 1.6), DUTY = .56 - .06 * big - .12 * run;   /* 快走時有一小段兩腳都離地 */
    if (walk) u = (u + Math.min(d * DUTY / (2 * LEG * Math.sin(A) * unit), dt * 2.8)) % 1;   /* 跑很快時腳步密度封頂，不然會像縫紉機 */
    // 玩家鏡頭取用同一個支撐期，居民和室內動作保持原樣。
    const player = pose.stride;
    if (player) { player.phase = TAU * u; player.time = t; }
    const c = Math.cos(TAU * u), s = Math.sin(TAU * (u + .02));
    let low = 9;
    for (let i = 0; i < 2; i++) {
      const w = (u + i * .5) % 1; let f, bend = 0;
      // 支撐期中央仍按路程後移，兩端用短弧接到擺腿，換向時速度連續。
      if (w < DUTY) {
        const p = 1 - 2 * w / DUTY, end = Math.max(0, Math.abs(p) - .82);
        f = Math.asin(Math.sin(A) * (p - Math.sign(p) * end * end / .36));
      } else {
        const q = (w - DUTY) / (1 - DUTY);
        f = Math.asin(.91 * Math.sin(A)) * (2 * ease(q) - 1);
        // 抬腿略早於半步，起落兩端的彎膝速度都為零。
        const lift = Math.sin(Math.PI * (q + .20 * q * (1 - q)));
        bend = lift * lift * (player ? .62 + .42 * run : old ? .80 : kid ? 1.1 : .90 + .30 * run);
      }
      // 落地承重時微屈再伸直，後腳離地前就開始收腿。跑步沿用原曲線。
      if (run < 1) {
        const load = Math.sin(Math.PI * Math.min(1, w / (.50 * DUTY)));
        const start = .78 * DUTY, peak = DUTY + .34 * (1 - DUTY);
        const swing = w < peak ? clamp1((w - start) / (peak - start)) : (1 - w) / (1 - peak);
        const flex = .19 * load * load + ease(swing) * (old ? .80 : kid ? 1.1 : .98);
        bend += (flex - bend) * (1 - run);
      }
      const L = g.legs[i]; L.f = (f + bend * .46) * k * gr + air * (i ? -.12 : .62); L.knee = (bend + .05) * k * gr + air * (i ? .95 : 1.05);
      const a = L.knee - L.f, y0 = -thigh * Math.cos(L.f) - sole * Math.cos(a); low = Math.min(low, y0 - toe * Math.sin(a), y0 - heel * Math.sin(a));
      const arm = g.arms[i]; arm.f = (Math.cos(TAU * (u - .06 + (i ? 0 : .5))) * (old ? .2 : .4 + .22 * run) * k + .05 * k) * gr + air * .5;
      arm.out = still ? 0 : .04 + k * (.01 + .02 * run) + air * .55;
    }
    // 把換腳時的尖峰壓平，保留腳跟地面的高度關係。
    const ground = (LEG + low) * unit;
    const bounce = Math.sin(TAU * (u - DUTY * .5));
    g.drop = k > .001 ? (ground * (.55 + .20 * run) + k * ((player ? .006 + .004 * run : .012) * bounce * bounce - .010 + .004 * big - .008 * run)) * gr : 0;
    g.twist = -.12 * c * k; g.sway = -(old ? .008 : .007) * s * k * gr; g.side = .006 * s * k; g.lean = (old ? .05 : .02 + .09 * run) * k;
    g.roll = (old ? .004 : .005) * Math.sin(TAU * (u - .07)) * k;
    { const q = t * .23 + seed * 3, n = Math.floor(q); g.gaze = (at(n - 1) + (at(n) - at(n - 1)) * ease(Math.min(1, (q - n) * 5))) * (1 - .55 * run) + .04 * c * k; }   /* 邊走邊看旁邊，不要一直盯正前方 */
    return g;
  };
}
