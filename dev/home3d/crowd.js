/* 島上有多少人（2026/12/26 Harry：「人太多了」→「做個浮動的範圍」）
   人數跟著時間走，再加一點隨機；要調多少人只改這張表。
   格式＝[最少, 最多]，順序是 來訪的玩家、路人、閒晃的常客；出門的鄰居和小故事的角色不算在內。
   手機合計：清晨深夜 6～7、白天 8～10、傍晚 11～13；電腦 9～10、12～14、17～19 */
const TABLE = {
  phone: { quiet: [[3, 4], [1, 1], [2, 2]], day: [[4, 5], [2, 2], [2, 3]], dusk: [[5, 6], [3, 4], [3, 3]] },
  desk: { quiet: [[4, 5], [2, 2], [3, 3]], day: [[5, 6], [3, 4], [4, 4]], dusk: [[7, 8], [5, 6], [5, 5]] },
};
export const tierOf = h => h < 6.5 || h >= 22.5 ? 'quiet' : h >= 16.5 && h < 20.5 ? 'dusk' : 'day';
const roll = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1));

/* 來訪玩家和常客上島時決定一次；路人隨時間變，換時段才重抽，不會一直加加減減 */
export function makeCrowd(phone) {
  const T = TABLE[phone ? 'phone' : 'desk']; let tier = '', walk = 0;
  return {
    guests: h => roll(T[tierOf(h)][0]), regulars: h => roll(T[tierOf(h)][2]),
    walkers(h) { const k = tierOf(h); if (k !== tier) { tier = k; walk = roll(T[k][1]); } return walk; },
  };
}
export const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* 來訪玩家散開：每次挑離大家最遠的路口附近；廣場 18 格內最多 max 位（已經坐在那裡的也算） */
export function spreadNode(nodes, taken, max) {
  const inPlaza = p => Math.hypot(p.x, p.z) < 18, full = taken.filter(inPlaza).length >= max; let best = [], n = nodes.map((q, i) => i).filter(i => nodes[i].n.length && !(full && inPlaza(nodes[i])));
  best = n.map(i => [i, Math.min(60, ...taken.map(p => Math.hypot(p.x - nodes[i].x, p.z - nodes[i].z)))]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return best[Math.floor(Math.random() * best.length)][0];
}
