// 示範擺盤（2026-12-25 Harry 選 C「一次只教一樣」）：現在該放的東西才有影子，下面那一格也框起來，放好再換下一樣。
// 只是示範：東西一律玩家自己放、自己轉，不會自動擺好；不照著擺也能上菜，點照片就收起來。
// 位置以盤心為原點（x 右、z 靠近玩家），yaw 都是 0 或 45 度的倍數：玩家點一下食材就轉 45 度，不用猜。
import * as T from 'three';
export const PLATINGS = {
  steak: { photo: './plating-steak.webp', steps: [
    { id: 'beef_sirloin', name: '牛排', say: '牛排放左邊一點，不要放正中間', y: .012, near: .13, at: [[-.13, .05, 0]] },
    { id: 'asparagus', name: '蘆筍', say: '蘆筍斜斜靠在牛排上', y: .15, near: .12, turn: true, at: [[.02, -.05, Math.PI / 4], [.08, .01, Math.PI / 4], [.14, .07, Math.PI / 4]] },
    { id: 'cherry_tomato', name: '小番茄', say: '小番茄聚在牛排後面', y: .02, near: .13, at: [[-.31, -.32, 0], [-.13, -.38, 0], [.05, -.43, 0]] },
    { sauce: true, name: '醬汁', say: '點「照燒醬」，沿著影子畫一道', arc: [.43, 74, 18] },
  ] },
};
export function createGuide({ scene, plate, batches, makeBatch, removeBatch, BY, center, axisOf, sizeOn, ui, SND, el, wake, isTable, busy }) {
  const root = new T.Group(); root.visible = false; scene.add(root);
  const card = el('div', '', document.body, ''); card.id = 'guide';
  const KEY = 'izakaya-kitchen-guide'; let shut = false; try { shut = localStorage.getItem(KEY) === '0'; } catch (e) {}
  const fillM = new T.MeshBasicMaterial({ color: 0xffdf78, transparent: true, opacity: .5, depthTest: false, depthWrite: false, side: T.DoubleSide });
  const lineM = new T.MeshBasicMaterial({ color: 0xc93a20, transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide });
  let plan = null, step = -1, marks = [], filled = [], arcPts = [], arcHit = new Set(), next = 0, wrong = '';

  // 食材從上面看的外輪廓（每個方向最外面的點連起來），凹進去的地方也跟著凹
  function outline(id) {
    const b = makeBatch(BY[id]), g = b.meshes[0].geometry, c = center(g).clone(), k = sizeOn(b), p = g.attributes.position, n = 72, far = new Float32Array(n);
    const put = (x, z) => { const r = Math.hypot(x, z), a = Math.floor((Math.atan2(z, x) / Math.PI / 2 + 1) * n) % n; if (r > far[a]) far[a] = r; };
    for (let i = 0; i < p.count; i += 3) for (let j = 0; j < 3; j++) { // 沿著每條邊取點：只看頂點會缺角
      const a = i + j, e = i + (j + 1) % 3, x0 = (p.getX(a) - c.x) * k, z0 = (p.getZ(a) - c.z) * k, x1 = (p.getX(e) - c.x) * k, z1 = (p.getZ(e) - c.z) * k, m = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .012) + 1;
      for (let q = 0; q <= m; q++) put(x0 + (x1 - x0) * q / m, z0 + (z1 - z0) * q / m); }
    removeBatch(b);
    const pts = []; for (let i = 0; i < n; i++) if (far[i]) pts.push([far[i] * Math.cos((i + .5) / n * Math.PI * 2), far[i] * Math.sin((i + .5) / n * Math.PI * 2)]);
    return pts;
  }
  function hull(pts) {
    const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = q => { const h = []; for (const v of q) { while (h.length > 1 && cr(h.at(-2), h.at(-1), v) <= 0) h.pop(); h.push(v); } h.pop(); return h; };
    return [...half(s), ...half(s.reverse())];
  }
  function flat(pos) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); return g; }
  function mark(pts, y) { // 淡黃的影子＋紅色虛線
    const g = new T.Group(), fill = [], line = [], n = pts.length;
    const tri = T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(...p)), []); for (const t of tri) for (const i of t) fill.push(pts[i][0], y, pts[i][1]);
    let L = 0; const w = .0045;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(d / .008));
      for (let j = 0; j < m; j++, L += d / m) { if (L % .05 > .032) continue; const u = j / m, v = (j + 1) / m, px = -(b[1] - a[1]) / d * w, pz = (b[0] - a[0]) / d * w, x0 = a[0] + (b[0] - a[0]) * u, z0 = a[1] + (b[1] - a[1]) * u, x1 = a[0] + (b[0] - a[0]) * v, z1 = a[1] + (b[1] - a[1]) * v;
        line.push(x0 + px, y, z0 + pz, x0 - px, y, z0 - pz, x1 + px, y, z1 + pz, x1 + px, y, z1 + pz, x0 - px, y, z0 - pz, x1 - px, y, z1 - pz); } }
    const f = new T.Mesh(flat(fill), fillM), l = new T.Mesh(flat(line), lineM); f.renderOrder = 20; l.renderOrder = 21; g.add(f, l); root.add(g); return g;
  }
  function wipe() { for (const m of marks) { root.remove(m); m.children.forEach(c => c.geometry.dispose()); } marks = []; }
  const cache = {};
  function draw() {
    wipe(); const s = plan?.steps[step]; if (!s) return;
    if (s.sauce) {
      const [r, a0, a1] = s.arc, side = q => Array.from({ length: 15 }, (_, i) => { const t = i / 14, a = (a0 + (a1 - a0) * t) * Math.PI / 180, w = .012 + .016 * Math.sin(t * Math.PI); return [(r + q * w) * Math.cos(a), (r + q * w) * Math.sin(a)]; });
      arcPts = side(0); marks = [mark([...side(1), ...side(-1).reverse()], .02)];
    } else {
      const base = cache[s.id] || (cache[s.id] = s.turn ? hull(outline(s.id)) : outline(s.id));
      marks = s.at.map(([x, z, yaw]) => mark(base.map(([u, v]) => [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)]), s.y));
    }
    filled = marks.map(() => false);
  }
  // 盤子上這種食材的每一塊：中心和長邊方向
  function pieces(id) {
    const v = new T.Vector3(), out = [];
    for (const b of plate.batches) if (b.I.id === id) for (const m of b.meshes) {
      b.g.updateMatrixWorld(true); b.g.localToWorld(v.copy(center(m.geometry)));
      out.push({ x: v.x - plate.x, z: v.z - plate.z, a: axisOf(m.geometry).a + b.g.rotation.y, whole: b.meshes.length === 1 && !b.part });
    }
    return out;
  }
  function look(s) { // 回傳每個影子放好了沒
    if (s.sauce) return [arcHit.size >= arcPts.length * .7];
    const list = pieces(s.id), ok = s.at.map(() => false); wrong = '';
    const pair = []; s.at.forEach((t, i) => list.forEach((p, j) => { const d = Math.hypot(p.x - t[0], p.z - t[1]); if (d < s.near) pair.push([d, i, j]); }));
    pair.sort((a, b) => a[0] - b[0]); const used = new Set();
    for (const [, i, j] of pair) { if (ok[i] || used.has(j)) continue; used.add(j);
      if (s.turn && list[j].whole) { let d = Math.abs(list[j].a - s.at[i][2]) % Math.PI; d = Math.min(d, Math.PI - d); if (d > .45) { wrong = '點一下' + s.name + '，把它轉斜'; continue; } }
      ok[i] = true; }
    if (!wrong && list.length > ok.filter(Boolean).length) wrong = s.name + '再往影子靠近一點，不照著擺也可以';
    return ok;
  }
  const have = s => s.sauce ? 1 : batches.filter(b => b.I.id === s.id).reduce((n, b) => n + b.meshes.length, 0);
  const need = s => s.sauce ? 1 : Math.min(s.at.length, have(s));
  function go(i, first) {
    while (plan.steps[i] && !have(plan.steps[i])) i++; // 手邊根本沒有的就不教
    step = i; draw(); wake(); ui.tray();
    ui.hint(plan.steps[i] ? plan.steps[i].say : '擺好了！喜歡的話就完成上菜');
    if (!plan.steps[i] && !first) SND.fan?.();
  }
  function face() {
    card.className = shut ? 'shut' : ''; card.innerHTML = shut ? '<button>看示範</button>' : `<button aria-label="收起示範"><img alt="擺好的樣子" src="${plan?.photo || ''}"><span>點照片可收起</span></button>`;
    card.querySelector('button').onclick = () => { shut = !shut; try { localStorage.setItem(KEY, shut ? '0' : '1'); } catch (e) {} SND.tap(); face(); show(); };
  }
  function show() {
    const on = !!plan && isTable(); card.style.display = on ? 'block' : 'none'; root.visible = on && !shut; root.position.set(plate.x, plate.y, plate.z);
    if (on && !shut) { if (step < 0) go(0, true); else ui.hint(plan.steps[step] ? plan.steps[step].say : '擺好了！喜歡的話就完成上菜'); }
    ui.tray(); wake();
  }
  return {
    root,
    start(k) { plan = PLATINGS[k] || null; step = -1; arcHit = new Set(); face(); show(); },
    stop() { if (!plan) return; plan = null; step = -1; wipe(); show(); },
    view: () => { if (plan) show(); },
    wants: id => root.visible && plan?.steps[step]?.id === id,
    wantsSauce: () => root.visible && !!plan?.steps[step]?.sauce,
    dot(I, p) { if (!root.visible || !plan?.steps[step]?.sauce) return; const x = p.x - plate.x, z = p.z - plate.z; arcPts.forEach((a, i) => { if (Math.hypot(a[0] - x, a[1] - z) < .075) arcHit.add(i); }); },
    // 拿在手上時影子淡一點，才看得到手上的東西
    tick(now, holding) {
      if (!root.visible) return; fillM.opacity = holding ? .3 : .5; lineM.opacity = holding ? .7 : 1;
      if (busy()) wake(); if (holding) this.told = ''; if (now < next || holding || busy()) return; next = now + 180;
      const s = plan.steps[step]; if (!s) return;
      const ok = look(s), n = ok.filter(Boolean).length, was = filled.filter(Boolean).length;
      ok.forEach((v, i) => { marks[i].visible = !v; });
      if (n > was) SND.ding();
      filled = ok;
      if (n >= need(s)) return go(step + 1);
      if (n !== was) ui.hint(n ? `${s.name}放好 ${n} 個了，還有 ${need(s) - n} 個` : s.say); else if (wrong && wrong !== this.told) ui.hint(wrong);
      this.told = wrong; if (n !== was) wake();
    },
    get step() { return step; }, get on() { return root.visible; }, get plan() { return plan; },
  };
}
