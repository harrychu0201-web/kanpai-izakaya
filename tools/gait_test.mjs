/* 走路動作的數字檢查（2026/12/26 Harry「走路跑步一頓一頓」）：每秒 60 格下，關節一格不能轉太多、踩地的腳不能滑也不能陷進地、身體起伏不能突然轉折、肩膀要跟腳反方向。
   用法：node tools/gait_test.mjs（不開瀏覽器，1 秒內跑完） */
import { readFileSync } from 'fs';
const rd = f => readFileSync(new URL('../dev/home3d/' + f, import.meta.url), 'utf8');
const src = rd('gaitPoses.js') + rd('gait.js').replace(/^import .*$/m, '');   /* 姿勢表和公式接在一起讀 */
const { makeGait, POSES } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
for (const [m, P] of Object.entries(POSES)) for (const [k, v] of Object.entries(P)) if (v.length !== 16 || v.some(q => !Number.isFinite(q))) { console.log('✗ 姿勢表', m, k, '要剛好 16 個數字，現在', v.length); process.exit(1); }
const T = .19, S = .18, ankle = .045, toe = .08, heel = -.03, D = 180 / Math.PI, H0 = T + S, SH = S - ankle; let bad = 0;
for (const [name, sp, kind, max] of [['慢慢走', .5, '', 22], ['平常走', .87, '', 26], ['慢跑', 1.9, '', 40], ['快跑', 3.48, '', 48], ['老人', .55, 'old', 22]]) {   /* 腳滑放到 28%：起跳、落地那幾格本來就會帶到；快跑騰空久是故意的 */
  const g = makeGait({ seed: .3, thigh: T, sole: S, ankle, toe, heel, kind }), o = []; let t = 0;
  for (let i = 0; i < 480; i++) { t += 1 / 60; const r = g(true, sp / 60, t, false, {}), L = r.legs[0], f = L.f - r.lean, a = f - L.knee, p = a - L.foot;   /* 腳踝、腳尖、腳跟在地面座標的位置；p 腳尖朝上為正 */
    const ax = T * Math.sin(f) + SH * Math.sin(a), ay = H0 * Math.cos(r.sway) * Math.cos(r.lean) - r.drop - T * Math.cos(f) - SH * Math.cos(a), pt = z => [ax + z * Math.cos(p) + ankle * Math.sin(p), ay + z * Math.sin(p) - ankle * Math.cos(p)];
    if (i > 180) o.push([L.f * D, L.knee * D, L.foot * D, r.drop, pt(toe * .85), pt(heel * .85), r.legs[1].f, r.twist, r.arms[0].f, L.f]); }
  const step = j => Math.max(...o.slice(1).map((v, i) => Math.abs(v[j] - o[i][j]))), jerk = j => Math.max(...o.slice(2).map((v, i) => Math.abs(v[j] - 2 * o[i + 1][j] + o[i][j])));
  let sink = 0, slip = [], fl = 0; for (let i = 1; i < o.length; i++) { let on = 0; for (const c of [4, 5]) { sink = Math.min(sink, o[i][c][1]); if (o[i][c][1] < .003 && o[i - 1][c][1] < .003) { on = 1; slip.push(Math.abs((o[i][c][0] - o[i - 1][c][0]) * 60 + sp) / sp); } } fl += on; }
  slip.sort((a, b) => a - b); const med = slip[slip.length >> 1], k = Math.max(step(0), step(1), step(2)), opp = (() => { const m = o.reduce((q, v) => q + v[7], 0) / o.length, n = o.reduce((q, v) => q + v[9], 0) / o.length; return o.reduce((q, v) => q + (v[7] - m) * (v[9] - n), 0) > 0; })();   /* 左腿往前時胸口要往左轉（右肩往前） */
  const ok = k < max && jerk(3) < .016 && med < .28 && sink > -.012 && opp; if (!ok) bad++;
  const R = j => Math.min(...o.map(v => v[j])).toFixed(0) + '～' + Math.max(...o.map(v => v[j])).toFixed(0);
  console.log(ok ? '✓' : '✗', name, '一格最多轉', k.toFixed(1), '度｜腳滑', (med * 100).toFixed(0) + '%', '｜陷進地', sink.toFixed(3), '｜踩地', (fl / o.length * 100).toFixed(0) + '%', '｜起伏轉折', jerk(3).toFixed(4), '｜大腿', R(0), '膝', R(1), '踝', R(2), '｜肩膀方向', opp ? '對' : '反');
}
process.exit(bad ? 1 : 0);
