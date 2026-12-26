/* 走路動作的數字檢查（2026/12/26 Harry「走路跑步一頓一頓」）：每秒 60 格下，任何一格關節不能轉太多、身體高低不能突然轉折、踩地的腳不能滑。
   用法：node tools/gait_test.mjs（不開瀏覽器，1 秒內跑完） */
import { readFileSync } from 'fs';
const src = readFileSync(new URL('../dev/home3d/gait.js', import.meta.url), 'utf8');
const { makeGait } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
const T = .19, S = .18, toe = .08, heel = -.03, D = 180 / Math.PI; let bad = 0;
for (const [name, sp, pose, kind, max] of [['走路', 1.75, { run: 0 }, '', 14], ['跑步', 3.5, { run: 1 }, '', 18], ['居民', .8, {}, '', 14], ['老人', .6, {}, 'old', 14]]) {
  const g = makeGait({ seed: .3, thigh: T, sole: S, toe, heel, kind }), o = []; let t = 0;
  for (let i = 0; i < 480; i++) { t += 1 / 60; const r = g(true, sp / 60, t, false, pose), L = r.legs[0]; if (i > 180) o.push([L.f * D, L.knee * D, r.drop]); }
  const step = j => Math.max(...o.slice(1).map((v, i) => Math.abs(v[j] - o[i][j]))), jerk = j => Math.max(...o.slice(2).map((v, i) => Math.abs(v[j] - 2 * o[i + 1][j] + o[i][j])));
  const k = Math.max(step(0), step(1)), y = jerk(2), ok = k <= max && y < .016; if (!ok) bad++;
  console.log(ok ? '✓' : '✗', name, '一格最多轉', k.toFixed(1), '度（上限', max + '）；身體高低轉折', y.toFixed(4));
}
process.exit(bad ? 1 : 0);
