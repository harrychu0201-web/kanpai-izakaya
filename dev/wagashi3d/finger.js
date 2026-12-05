/* 和果子屋 3D — 手指示範動畫（2026/12/06）：需要拖曳的地方用同一隻手指示範
   spec：{ id, kind:'slide'|'swipe'|'circle', a:[x,y], b:[x,y], r }（畫面座標） */
export function createFinger(root, el) {
  const e = el('div', 'wg-finger', root); e.textContent = '👆'; e.style.display = 'none';
  let id = '', t = 0, queue = [];
  const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const LOOP = 1.9;
  function draw(s) {
    const k = (t % LOOP) / LOOP; let x, y, op = 1, sc = 1;
    if (s.kind === 'slide') { // 按下 → 拖過去 → 放開
      const m = ease(Math.max(0, Math.min(1, (k - 0.18) / 0.6)));
      x = s.a[0] + (s.b[0] - s.a[0]) * m; y = s.a[1] + (s.b[1] - s.a[1]) * m;
      sc = k < 0.12 ? 1.3 - k * 2.5 : k > 0.86 ? 1 + (k - 0.86) * 2 : 1; op = k < 0.1 ? k * 10 : k > 0.86 ? (1 - k) / 0.14 : 1;
    } else if (s.kind === 'swipe') { x = s.a[0] + Math.sin(k * Math.PI * 4) * s.r; y = s.a[1]; }
    else { x = s.a[0] + Math.cos(k * Math.PI * 4) * s.r; y = s.a[1] + Math.sin(k * Math.PI * 4) * s.r * 0.62; }
    e.style.transform = `translate(${x - 17}px,${y - 4}px) scale(${sc})`; e.style.opacity = op; e.style.display = 'block';
  }
  return {
    // 只示範一次：list 是回傳 spec 的函式，一段接一段
    once(kit, list) { queue = list.map((f, i) => ({ kit, f, id: 'once-' + kit + i + '-' + Math.random() })); },
    step(dt, spec, kit, off) {
      if (off) { e.style.display = 'none'; id = ''; return; }
      if (queue.length && queue[0].kit !== kit) queue = [];
      const q = !spec && queue[0];
      if (q) spec = Object.assign({ id: q.id }, q.f());
      if (!spec) { e.style.display = 'none'; id = ''; return; }
      if (spec.id !== id) { id = spec.id; t = 0; } else t += dt;
      if (q && t >= LOOP) { queue.shift(); e.style.display = 'none'; id = ''; return; }
      draw(spec);
    },
    clear() { queue = []; },
  };
}
// 「第一次遇到才示範」記在這台裝置
export function firstTime(key) {
  try { const o = JSON.parse(localStorage.getItem('izakaya-wagashi3d-hints') || '{}'); if (o[key]) return false; o[key] = 1; localStorage.setItem('izakaya-wagashi3d-hints', JSON.stringify(o)); return true; } catch (e) { return false; }
}
