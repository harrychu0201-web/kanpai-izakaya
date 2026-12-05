/* 和果子屋 3D — 冷菓廚房「照手指反應」的操作（2026/12/05）
   黑蜜：拿起片口按住淋，淋到盅外在桌上積一灘。黃豆粉：拿起粉罐撒，蕨餅一塊塊沾上，撒到外面積粉、同一處越堆越高。
   蜜豆：拖過去倒進餡蜜，放偏了一顆顆掉在桌上彈跳滾動，可以撿起來或拖去丟。打烊時全部清掉。 */
import * as THREE from 'three';

const V3 = THREE.Vector3, TAU = Math.PI * 2;
const BR = 0.05, BMAX = 40, PMAX = 40, DMAX = 60, NEED = 0.6;

export function createColdPlay(o) {
  const { MD, D, BY, kit, trOf, tray, trayWorld, toast, floatText, flyTo, L } = o;
  const M = MD.M;
  const root = new THREE.Group(); kit().g.add(root);
  const beans = [], puddles = new Map(), mounds = new Map();
  let hand = null; // 手上拿著的東西 { type, o, p, into, off, warned }

  const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.raycast = () => {}; return m; };
  const S = k => kit().S[k];
  const nearSt = (p, k, rx, rz) => { const s = S(k); return s && Math.abs(p.x - s.position.x) < rx && Math.abs(p.z - s.position.z) < rz; };
  const onPrep = p => nearSt(p, 'prep', 0.76, 0.5);
  const intoGlass = p => onPrep(p) || nearSt(p, 'glass', 0.42, 0.42);
  const surfY = p => (onPrep(p) ? BY + 0.102 : BY + 0.012);

  // ---------- 蜜豆 ----------
  const beanGeo = new THREE.SphereGeometry(BR, 18, 14); beanGeo.scale(1.15, 0.86, 1);
  const beanMat = new THREE.MeshPhysicalMaterial({ color: 0x4a171c, roughness: 0.22, clearcoat: 0.85 });
  function newBean(p) {
    const m = mesh(beanGeo, beanMat); m.position.copy(p); m.rotation.set(Math.random() * 3, Math.random() * 3, 0); root.add(m);
    const b = { m, v: new V3(), held: false }; beans.push(b);
    while (beans.length > BMAX) root.remove(beans.shift().m);
    return b;
  }
  function removeBean(b) { const i = beans.indexOf(b); if (i >= 0) beans.splice(i, 1); root.remove(b.m); }
  const SOLIDS = [['agar', .32, .32, .3], ['an', .34, .34, .32], ['matcha', .22, .22, .48], ['warabip', .34, .34, .32], ['kinako', .34, .34, .32], ['beans', .34, .34, .32], ['fruit', .32, .32, .3], ['ice', .34, .32, .4], ['syrup', .28, .28, .26], ['shells', .32, .32, .25], ['mould', .45, .3, .2], ['pot', .32, .32, .26], ['glass', .3, .3, .42], ['trash', .32, .32, .5]];
  function physics(dt) {
    for (let step = 0; step < 3; step++) {
      const h = dt / 3;
      for (const b of beans) {
        if (b.held) continue;
        const p = b.m.position, v = b.v, py = p.y; v.y -= 12 * h; p.addScaledVector(v, h);
        const gy = surfY(p) + BR * 0.86;
        if (p.y <= gy) { p.y = gy; v.y = v.y < -0.7 ? -v.y * 0.35 : 0; const f = Math.exp(-3 * h); v.x *= f; v.z *= f; }
        for (const [k, hx, hz, ht] of SOLIDS) {
          const s = S(k); if (!s) continue;
          const dx = p.x - s.position.x, dz = p.z - s.position.z, ox = hx + BR - Math.abs(dx), oz = hz + BR - Math.abs(dz), top = BY + ht + BR;
          if (ox <= 0 || oz <= 0 || p.y >= top) continue;
          const sx = dx >= 0 ? 1 : -1, sz = dz >= 0 ? 1 : -1;
          if (py >= top - 0.02) { p.y = top; v.y = Math.max(0.9, -v.y * 0.35); if (ox < oz) v.x = sx * 1.1; else v.z = (p.z > 2 ? -1 : 1) * 1.1; continue; }
          if (ox < oz) { p.x = s.position.x + sx * (hx + BR); v.x = sx * Math.abs(v.x) * 0.4; } else { p.z = s.position.z + sz * (hz + BR); v.z = sz * Math.abs(v.z) * 0.4; }
        }
        if (Math.abs(p.x) > 4.95) { p.x = Math.sign(p.x) * 4.95; v.x *= -0.4; }
        if (p.z < 0.72 || p.z > 3.48) { p.z = Math.max(0.72, Math.min(3.48, p.z)); v.z *= -0.4; }
        b.m.rotation.x += v.z * h / BR; b.m.rotation.z -= v.x * h / BR;
      }
      for (let i = 0; i < beans.length; i++) for (let j = i + 1; j < beans.length; j++) {
        const a = beans[i], b = beans[j]; if (a.held || b.held) continue;
        const d = b.m.position.clone().sub(a.m.position), l = d.length(); if (l >= BR * 2) continue;
        d.y = 0; if (d.lengthSq() < 1e-6) d.set(Math.cos(j), 0, Math.sin(j)); d.normalize().multiplyScalar((BR * 2 - l) / 2);
        a.m.position.sub(d); b.m.position.add(d); a.v.addScaledVector(d, -5); b.v.addScaledVector(d, 5);
      }
    }
  }

  // ---------- 桌上的黑蜜灘、黃豆粉堆 ----------
  const syrupMat = M.syrup(0x1a0b05, 0.92);
  function blobGeo(seed) {
    const g = new THREE.CircleGeometry(1, 36), p = g.attributes.position;
    for (let i = 1; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), k = 1 + 0.14 * Math.sin(a * 3 + seed) + 0.08 * Math.sin(a * 5 + seed * 2); p.setXY(i, x * k, y * k); }
    g.rotateX(-Math.PI / 2); return g;
  }
  function cell(map, max, p, size, make) {
    const key = Math.round(p.x / size) + ',' + Math.round(p.z / size);
    let c = map.get(key);
    if (!c) {
      c = { a: 0, m: make() }; c.m.position.set(p.x, surfY(p), p.z); root.add(c.m); map.set(key, c);
      if (map.size > max) { const k0 = map.keys().next().value; root.remove(map.get(k0).m); map.delete(k0); }
    }
    return c;
  }
  function addPuddle(p, amt) {
    const c = cell(puddles, PMAX, p, 0.2, () => { const m = mesh(blobGeo(Math.random() * 9), syrupMat); m.position.y = 0; return m; });
    c.a = Math.min(2.2, c.a + amt); const r = 0.045 + Math.sqrt(c.a) * 0.15; c.m.scale.set(r, 1, r); c.m.renderOrder = 2;
  }
  const powderMat = M.powder('#d4a55a');
  const moundGeo = new THREE.SphereGeometry(1, 24, 10, 0, TAU, 0, Math.PI / 2);
  { const p = moundGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.09 * Math.sin(x * 9 + z * 7) + 0.05 * Math.sin(z * 15); p.setXYZ(i, x * k, y * (1 - 0.35 * Math.hypot(x, z)), z * k); } moundGeo.computeVertexNormals(); }
  function addMound(p, amt) {
    const c = cell(mounds, DMAX, p, 0.17, () => { const m = mesh(moundGeo, powderMat); m.rotation.y = Math.random() * TAU; return m; });
    c.a = Math.min(2.4, c.a + amt); const r = 0.05 + Math.min(c.a, 1.4) * 0.085; c.m.scale.set(r, 0.008 + c.a * 0.085, r);
  }

  // ---------- 手上的器具 ----------
  function pitcher() { const g = new THREE.Group(); const body = new THREE.Group(); D.potP(body, 'kuromitsu'); body.scale.setScalar(0.85); body.position.set(-0.24, -0.15, 0); g.add(body); return g; }
  function shaker() {
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const pts = [[0, 0], [0.11, 0], [0.13, 0.02], [0.135, 0.2], [0.12, 0.24], [0, 0.24]].map(a => new THREE.Vector2(a[0], a[1]));
    body.add(mesh(new THREE.LatheGeometry(pts, 36), M.wood('#c89a5c', '#7a4a24')));
    for (const y of [0.045, 0.19]) { const ring = mesh(new THREE.TorusGeometry(0.135, 0.008, 8, 36), M.brass()); ring.rotation.x = Math.PI / 2; ring.position.y = y; body.add(ring); }
    const lid = mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.045, 36), M.brass()); lid.position.y = 0.262; body.add(lid);
    const hole = new THREE.MeshBasicMaterial({ color: 0x2a1a0a });
    for (let i = 0; i < 13; i++) { const r = i ? (i < 6 ? 0.035 : 0.075) : 0, a = i * (i < 6 ? TAU / 5 : TAU / 7); const h = mesh(new THREE.CircleGeometry(0.009, 10), hole); h.rotation.x = -Math.PI / 2; h.position.set(Math.cos(a) * r, 0.286, Math.sin(a) * r); body.add(h); }
    body.position.y = -0.14; body.rotation.z = 0; g.userData.body = body; return g;
  }
  const stream = mesh(new THREE.CylinderGeometry(0.014, 0.02, 1, 10), M.syrup(0x1a0b05)); stream.visible = false; root.add(stream);
  const grainGeo = new THREE.SphereGeometry(0.011, 6, 4);
  const grains = Array.from({ length: 28 }, (_, i) => { const m = mesh(grainGeo, powderMat); m.visible = false; root.add(m); return { m, t: i / 28, dx: 0, dz: 0 }; });

  function start(key, p) {
    cancel();
    if (key === 'syrup' || key === 'kinako') {
      const t = key === 'syrup' ? pitcher() : shaker(); root.add(t);
      hand = { type: key, o: t, p: p.clone(), into: 0, onT: 0, off: 0, t: 0, warned: false };
    } else if (key === 'beans') {
      const set = []; for (let i = 0; i < 5; i++) { const b = newBean(p); b.held = true; set.push(b); }
      hand = { type: 'beans', set, p: p.clone() };
    } else return false;
    move(p); return true;
  }
  function pickBean(b, p) { cancel(); b.held = true; hand = { type: 'beans', set: [b], p: p.clone(), loose: true }; move(p); }
  const OFFS = [[0, 0, 0], [0.09, 0.01, 0.03], [-0.085, 0.015, 0.04], [0.03, 0.05, -0.05], [-0.035, 0.06, -0.01]];
  function move(p) {
    if (!hand) return;
    hand.p.copy(p);
    if (hand.type === 'beans') hand.set.forEach((b, i) => b.m.position.set(p.x + OFFS[i][0], BY + 0.58 + OFFS[i][1], p.z + OFFS[i][2]));
  }
  function stopFx() { stream.visible = false; grains.forEach(g => (g.m.visible = false)); }
  function end(overTrash, cancelled) {
    const h = hand; if (!h) return; hand = null; stopFx();
    if (h.type !== 'beans') { root.remove(h.o); return; }
    if (overTrash && !cancelled) { const t = S('trash').position.clone().add(new V3(0, 0.5, 0)); h.set.forEach(b => { const i = beans.indexOf(b); if (i >= 0) beans.splice(i, 1); flyTo(b.m, t, 0.25, () => root.remove(b.m), 0.3); }); return; }
    const tr = trOf();
    if (!cancelled && tr.dish === 'anmitsu' && tr.parts.indexOf('beans') < 0 && intoGlass(h.p)) { h.set.forEach(removeBean); o.addPart('beans'); floatText('蜜豆倒進去了', trayWorld(), 'ok'); return; }
    h.set.forEach(b => { b.held = false; b.v.set((Math.random() - 0.5) * (h.set.length > 1 ? 1.3 : 0.3), 0, (Math.random() - 0.5) * (h.set.length > 1 ? 1.3 : 0.3)); });
  }
  function cancel() { if (hand) end(false, true); }

  function pour(dt) {
    const h = hand; if (!h || h.type === 'beans') return;
    const p = h.p; h.t += dt;
    const sy = surfY(p), top = BY + 0.74;
    h.o.position.set(p.x, top, p.z);
    const tr = trOf();
    if (h.type === 'syrup') {
      h.o.rotation.z = -Math.min(0.62, h.t * 3);
      if (h.t < 0.18) return;
      const len = top - 0.1 - sy; stream.visible = true; stream.scale.set(1 + Math.sin(h.t * 23) * 0.16, len, 1 + Math.cos(h.t * 19) * 0.16); stream.position.set(p.x + 0.03, sy + len / 2, p.z);
      const q = new V3(p.x + 0.03, p.y, p.z);
      if (tr.dish === 'anmitsu' && intoGlass(p)) {
        if (tr.parts.indexOf('syrup') < 0) { h.into += dt; if (h.into >= 0.7) { o.addPart('syrup'); floatText('黑蜜淋好了', trayWorld(), 'ok'); } }
      } else {
        if (!h.warned && intoGlass(p)) { h.warned = true; toast('先點「玻璃盅」開始擺餡蜜'); }
        addPuddle(q, dt * 0.9);
      }
    } else {
      const b = h.o.userData.body; h.o.rotation.z = Math.PI * Math.min(0.86, h.t * 4.5); b.position.x = Math.sin(h.t * 34) * 0.012;
      if (h.t < 0.18) return;
      grains.forEach(g => {
        g.t += dt * 2.4; if (g.t >= 1 || !g.m.visible) { g.t %= 1; g.dx = (Math.random() - 0.5) * 0.2; g.dz = (Math.random() - 0.5) * 0.17; g.m.visible = true; }
        g.m.position.set(p.x + g.dx * (0.35 + g.t), top - 0.15 - (top - 0.15 - sy) * g.t * g.t, p.z + g.dz * (0.35 + g.t));
      });
      const q = new V3(p.x + (Math.random() - 0.5) * 0.12, p.y, p.z + (Math.random() - 0.5) * 0.1);
      if (o.coat(p, dt)) h.onT += dt; else addMound(q, dt * 1.25);
    }
  }

  return {
    NEED, start, move, end, cancel, pickBean,
    holding: () => hand && hand.type,
    beans: () => beans.filter(b => !b.held),
    step(dt) { if (!dt) return; pour(dt); physics(dt); },
    clear() { cancel(); beans.splice(0).forEach(b => root.remove(b.m)); [puddles, mounds].forEach(map => { map.forEach(c => root.remove(c.m)); map.clear(); }); },
    count: () => ({ beans: beans.length, puddles: puddles.size, mounds: mounds.size }),
  };
}
