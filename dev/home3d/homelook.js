/* 屋裡的樣子（2026/12/26 Harry：「你可以看一下室內」→ 家和店都做，先做我的家）
   真的房間白天看到的：窗光斜斜落在地上、有窗格的影子；牆角和牆腳比較暗；家具底下的影子最深、往外變淡。
   晚上：檯燈照到的地方是一圈暖光，離燈遠的角落明顯變暗；窗外是深藍的，玻璃上有一點月光。
   屋外用跟島上同一套圓潤的樹、草、石板路、木燈籠（soft.js），不要再放尖角樹。
   三次重點：不加真的點光源（沿用原本兩盞，搬到檯燈的位置），影子只在家具有動時重畫，手機才不會變重。 */
import { CanvasTexture, SRGBColorSpace, Mesh, PlaneGeometry, BufferGeometry, Float32BufferAttribute, MeshBasicMaterial, MeshLambertMaterial, Group, AdditiveBlending, RepeatWrapping, CylinderGeometry, Color, PCFShadowMap } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { tree, bush, hedge, cbox, lathe, rock } from './soft.js';

const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mix = (a, b, k) => '#' + new Color(a).lerp(new Color(b), k).getHexString();

/* C：{ scene, renderer, RW, RD, WH, DX, hour, NIGHT, dusk, hemi, sun, warm:[a,b], doorL, GLOW } */
export function makeHomeLook(C) {
  const { scene, RW, RD, DX, NIGHT: N, hour } = C, night = N > .5, dusk = !night && hour > 16.4, r = rng(7), root = new Group(); scene.add(root);
  const add = (g, m, x, y, z, p) => { const o = new Mesh(g, m); o.position.set(x, y, z); (p || root).add(o); return o; };

  /* ── 屋外：草地、石板路、樹、樹籬、木燈籠 ── */
  const gt = tex(512, 512, (x, w, h) => { x.fillStyle = '#a2b862'; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const px = r() * w, py = r() * h, R = 40 + r() * 90; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const g = x.createRadialGradient(px + ox, py + oy, 2, px + ox, py + oy, R); const c = i % 2 ? '140,166,78' : '178,198,112'; g.addColorStop(0, `rgba(${c},.34)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(px + ox - R, py + oy - R, R * 2, R * 2); } }
    x.lineCap = 'round'; for (let i = 0; i < 900; i++) { const px = r() * w, py = r() * h; x.strokeStyle = i % 3 ? 'rgba(120,150,62,.42)' : 'rgba(204,218,140,.45)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 1, py - 5, px + (r() - .5) * 7, py - 8 - r() * 4); x.stroke(); } });
  gt.wrapS = gt.wrapT = RepeatWrapping; gt.repeat.set(16, 16);
  const ground = add(new PlaneGeometry(160, 160), new MeshLambertMaterial({ map: gt, color: night ? '#647cae' : '#ffffff' }), DX, -.03, RD / 2); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  const st = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) { const w = 1.05 + (r() - .5) * .08, g = cbox(w, .1, .82, .05); g.translate(DX - .57 + i * 1.14 + (j % 2 ? .07 : -.07), 0, RD + .75 + j * .9); const n = g.attributes.position.count, k = new Color(mix('#cfc3ab', '#b9ab92', r())), a = new Float32Array(n * 3); for (let q = 0; q < n; q++) { a[q * 3] = k.r; a[q * 3 + 1] = k.g; a[q * 3 + 2] = k.b; } g.setAttribute('color', new Float32BufferAttribute(a, 3)); st.push(g); }
  const path = add(mergeGeometries(st), new MeshLambertMaterial({ vertexColors: true, color: night ? '#a5aecb' : '#ffffff' }), 0, 0, 0); path.receiveShadow = true;
  const put = (o, x, z, s, ry) => { o.position.set(x, -.03, z); o.scale.setScalar(s); o.rotation.y = ry || 0; tone(o); root.add(o); return o; };
  /* 屋裡的燈會照到屋外的樹（點光源不會被牆擋住）→ 晚上屋外的植物自己壓暗、偏藍 */
  const veg = new Map(), tone = o => { if (night) o.traverse(m => { if (!m.isMesh) return; if (!veg.has(m.material)) { const c = m.material.clone(); c.color.set('#5f74a0'); veg.set(m.material, c); } m.material = veg.get(m.material); }); return o; };
  const T = [tree('green', 3), tree('pink', 1), tree('green', 5)];
  [[-3.6, -2.2, 0, 1.15], [1.6, -3.4, 1, 1.1], [RW * .62, -3.1, 2, 1.2], [RW + 3.2, -1.6, 1, 1.05], [-4.6, 4.2, 1, 1.1], [RW + 4.4, 4.6, 0, 1.15], [-3.4, RD + 3.4, 2, 1], [RW + 3.4, RD + 3.8, 1, 1]].forEach(([x, z, k, s], i) => put(T[k].clone(), x, z, s, i * 1.7));
  const B = [bush(1, '#ee9a98'), bush(2, '#e9d9a0'), bush(3)];
  [[-1.1, RD + .9, 0, .9], [1.2, RD + 1, 2, .8], [RW + 1, RD + 1, 1, .9], [RW - 1.4, RD + 1.1, 0, .8], [-1.3, 2.4, 2, 1], [RW + 1.4, 1.8, 0, 1], [RW + 1.5, 6.2, 2, .9], [-1.4, 6, 1, .85]].forEach(([x, z, k, s], i) => put(B[k].clone(), x, z, s, i * 2.1));
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { const g = hedge(3, .7, .7); g.position.set(DX + sx * (3.3 + i * 3.1), -.03, RD + 5.6); root.add(tone(g)); }
  put(rock(1), -1.9, RD + 2.1, .34, 1); put(rock(3), DX + 2.1, RD + 2.4, .26, 2);
  const glowM = new MeshBasicMaterial({ map: C.GLOW, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  const wood = new MeshLambertMaterial({ color: '#94704f' }), paper = new MeshBasicMaterial({ color: night ? '#ffdf9c' : dusk ? '#ffe9bd' : '#f6ead0' }), tile = new MeshLambertMaterial({ color: '#c4694c' });
  for (const sx of [-1, 1]) { const g = new Group(); g.position.set(DX + sx * 1.75, 0, RD + 3.1); root.add(g); add(cbox(.36, .14, .36, .05), new MeshLambertMaterial({ color: '#a8987e' }), 0, .06, 0, g); add(new CylinderGeometry(.06, .08, 1, 8), wood, 0, .62, 0, g); add(cbox(.44, .08, .44, .03), wood, 0, 1.14, 0, g); add(cbox(.36, .4, .36, .06), paper, 0, 1.38, 0, g); for (const a of [-1, 1]) for (const b of [-1, 1]) add(cbox(.05, .42, .05), wood, a * .18, 1.38, b * .18, g); const rf = add(lathe([[.36, -.02], [.42, .02], [.36, .08], [.14, .22], [0, .3]], 16, 4), tile, 0, 1.6, 0, g); rf.rotation.y = 0;
    if (night || dusk) { const p = add(new PlaneGeometry(5, 5), glowM, 0, .05, 0, g); p.rotation.x = -Math.PI / 2; } }

  /* ── 光 ── */
  scene.fog.color.set(night ? '#1d2a44' : dusk ? '#f0c3a0' : '#cfe6ea'); C.renderer.setClearColor(scene.fog.color, 1); scene.fog.near = 26; scene.fog.far = 70;
  C.hemi.color.set(night ? '#e4cfc8' : dusk ? '#ffe4c8' : '#fff8ec'); C.hemi.groundColor.set(night ? '#7a5548' : '#c9a67c'); C.hemi.intensity = night ? 1.15 : dusk ? 1.7 : 2.2;
  C.sun.color.set(night ? '#ffe4c6' : dusk ? '#ffb877' : '#fff0d2'); C.sun.intensity = night ? .8 : dusk ? 1.7 : 2;
  C.sun.position.set(DX - 6, night ? 13 : 11, RD / 2 - 6); C.sun.target.position.set(DX, 0, RD / 2); scene.add(C.sun.target);
  const R = C.renderer; R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap; R.shadowMap.autoUpdate = false; C.sun.castShadow = true; const sc = C.sun.shadow; sc.mapSize.set(1024, 1024); sc.radius = 5; sc.bias = -.0006; sc.normalBias = .03; const ext = Math.max(RW, RD) * .78 + 1; Object.assign(sc.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 34 }); sc.camera.updateProjectionMatrix();
  /* 店：燈一直開著，外面再亮，屋裡都是燈籠的暖色，牆角沉下去 */
  if (C.shop) { C.hemi.color.set(night ? '#f0c8a4' : dusk ? '#ffdab4' : '#ffeacf'); C.hemi.groundColor.set(night ? '#6a4230' : '#9a6c48'); C.hemi.intensity = night ? 1.1 : dusk ? 1.45 : 1.75; C.sun.color.set(night ? '#ffd2a0' : dusk ? '#ffb877' : '#ffe6c2'); C.sun.intensity = night ? .85 : dusk ? 1.25 : 1.45; }
  C.doorL.intensity = night ? 5 : 0;

  /* ── 屋裡：牆腳和牆角的暗、窗光 ── */
  const ao = add(new PlaneGeometry(RW, RD), new MeshBasicMaterial({ map: tex(256, Math.round(256 * RD / RW), (x, w, h) => { const d = w / RW * 1.15; for (const [a, b, c, e, X, Y, W, H] of [[0, 0, d, 0, 0, 0, d, h], [w, 0, w - d, 0, w - d, 0, d, h], [0, 0, 0, d, 0, 0, w, d], [0, h, 0, h - d * .7, 0, h - d, w, d]]) { const g = x.createLinearGradient(a, b, c, e); g.addColorStop(0, 'rgba(82,44,22,.42)'); g.addColorStop(.35, 'rgba(82,44,22,.15)'); g.addColorStop(1, 'rgba(82,44,22,0)'); x.fillStyle = g; x.fillRect(X, Y, W, H); } }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), RW / 2, .024, RD / 2); ao.rotation.x = -Math.PI / 2;
  const beamT = tex(256, 256, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.filter = 'blur(7px)'; x.fillStyle = '#fff'; for (const [a, b] of [[34, 34], [134, 34], [34, 134], [134, 134]]) x.fillRect(a, b, 88, 88); x.filter = 'none'; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const beamM = new MeshBasicMaterial({ map: beamT, color: night ? '#1c2742' : dusk ? '#8a5228' : '#5f4a28', blending: AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
  const skyT = tex(256, 192, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h), c = night ? ['#16244c', '#2f4677'] : dusk ? ['#8fa5cf', '#f7b98c'] : ['#8cc8e6', '#dff1ee']; g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (night) { x.fillStyle = '#fff6d8'; for (let i = 0; i < 22; i++) { x.globalAlpha = .5 + r() * .5; x.beginPath(); x.arc(r() * w, r() * h * .6, 1 + r() * 1.2, 0, 7); x.fill(); } x.globalAlpha = 1; x.beginPath(); x.arc(196, 44, 17, 0, 7); x.fill(); x.fillStyle = '#20315c'; x.beginPath(); x.arc(188, 39, 15, 0, 7); x.fill(); }
    else { x.fillStyle = dusk ? 'rgba(255,226,196,.8)' : 'rgba(255,255,255,.9)'; for (const [a, b, s] of [[58, 52, 1], [186, 34, .7]]) for (const [dx, dy, q] of [[0, 0, 15], [16, -7, 18], [34, 0, 14]]) { x.beginPath(); x.arc(a + dx * s, b + dy * s, q * s, 0, 7); x.fill(); } }
    const hl = night ? ['#25395a', '#1f3148'] : dusk ? ['#a99a78', '#7f8a58'] : ['#a9c79a', '#86ab62']; hl.forEach((c2, k) => { x.fillStyle = c2; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= w; i += 8) x.lineTo(i, h - 46 + k * 22 - Math.sin(i * .018 + k * 2.2) * 15); x.lineTo(w, h); x.fill(); }); });
  const skyM = new MeshBasicMaterial({ map: skyT }), decor = [];
  /* 窗戶的位置會被玩家搬動：布置有變就重算 */
  function sync(placed, IT) {
    for (const o of decor.splice(0)) { o.parent && o.parent.remove(o); o.geometry.dispose(); }
    for (const e of placed) { if (e.k !== 'wwin') continue;
      const sk = new Mesh(new PlaneGeometry(1.48, 1.08), skyM); sk.position.set(0, 1.65, .042); e.g.add(sk); decor.push(sk);
      const { x, z } = e.g.position, a = e.r * Math.PI / 2, nx = Math.sin(a), nz = Math.cos(a), tx = Math.cos(a), tz = -Math.sin(a), sh = e.r === 0 || e.r === 2 ? .55 : -.35, P = [], n0 = .75, n1 = 2.55;   /* 光斜斜進來 */
      for (const [u, v] of [[-.72, n0], [.72, n0], [-.78, n1], [.78, n1]]) P.push(x + tx * (u + sh * v * .5) + nx * v, .034, z + tz * (u + sh * v * .5) + nz * v);
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('uv', new Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2)); g.setIndex([0, 2, 1, 1, 2, 3]); const b = new Mesh(g, beamM); b.renderOrder = 1; root.add(b); decor.push(b); }
    /* 兩盞暖光跟著真的檯燈、立燈 */
    const L = placed.filter(e => IT[e.k].lit && e.k !== 'tv').sort((a, b) => (b.k === 'flamp') - (a.k === 'flamp')).slice(0, 2);
    C.warm.forEach((w, i) => { const e = L[i], k = night ? 1 : dusk ? .4 : .1; w.color.set(C.shop ? '#ffc68c' : '#ffc07c'); w.decay = 1.05; if (C.shop) { const f = night ? 1 : dusk ? .8 : .5; if (i || !e) w.position.set(RW * (e || !i ? .5 : .75), 2.55, RD * .3); else w.position.set(e.g.position.x * .8 + RW * .1, e.g.position.y + 1.5, e.g.position.z * .8 + RD * .1); w.distance = 11; w.intensity = (i || !e ? 7.5 : 5) * f; return; } if (e) { w.position.set(e.g.position.x, e.g.position.y + (e.k === 'flamp' ? 1.7 : .75), e.g.position.z); w.position.x += (RW / 2 - w.position.x) * .1; w.position.z += (RD / 2 - w.position.z) * .1; w.distance = 10; w.intensity = (e.k === 'flamp' ? 5.6 : 4) * k; } else { w.position.set(RW * (i ? .7 : .3), 2.6, RD * .5); w.distance = 10; w.intensity = 9 * k; } });
    const gk = C.shop ? (night ? .7 : dusk ? .6 : .38) : night ? .45 : dusk ? .4 : .16; for (const e of placed) for (const q of e.g.userData.glows || []) { const u = q.userData; if (u.o1 == null) u.o1 = u.o0 || q.material.opacity; u.o0 = u.o1 * gk; }
    for (const e of placed) e.g.traverse(m => { if (m.isMesh && m.material && m.material.isMeshLambertMaterial) { m.castShadow = IT[e.k].L !== 'wall' && IT[e.k].L !== 'rug'; m.receiveShadow = true; } });
    R.shadowMap.needsUpdate = true;
  }
  return { night, dusk, sync, root };
}
/* 牆：下面和兩端的牆角暗一點、上面收一條木邊；晚上整面沉下來 */
export function shadeWall(x, w, h, shop) { const e = Math.min(90, w * .12); for (const [a, b, X] of [[0, e, 0], [w, w - e, w - e]]) { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, 'rgba(110,66,36,.30)'); g.addColorStop(1, 'rgba(110,66,36,0)'); x.fillStyle = g; x.fillRect(X, 0, e, h); } const g = x.createLinearGradient(0, h, 0, h - 60); g.addColorStop(0, 'rgba(110,66,36,.28)'); g.addColorStop(1, 'rgba(110,66,36,0)'); x.fillStyle = g; x.fillRect(0, h - 60, w, 60); x.fillStyle = shop ? '#5f3c28' : '#a87a50'; x.fillRect(0, h - 9, w, 9); }

/* ── 介面：跟戶外同一套米色圓鈕（docs/ISLAND_STYLE.md） ── */
const P = { closet: '<rect x="4" y="3" width="16" height="17" rx="2"/><path d="M12 3v17M9 10v3m6-3v3M6 20v2m12-2v2"/>', name: '<path d="M4 5.500h16v9H4z"/><path d="M8 10h8M9 14.500V20M15 14.500V20"/>', build: '<path d="M4.500 4h12a1.500 1.500 0 0 1 1.500 1.500v2A1.500 1.500 0 0 1 16.500 9h-12A1.500 1.500 0 0 1 3 7.500v-2A1.500 1.500 0 0 1 4.500 4z"/><path d="M18 6.500h2.500V12H11.500v3M10 15h3v6h-3z"/>', board: '<path d="M4 5.500h16v11H12l-4.500 4v-4H4z"/><path d="M8 9.500h8M8 12.500h5"/>', fp: '<path d="M2.500 12S6 5.800 12 5.800 21.500 12 21.500 12 18 18.200 12 18.200 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', main: '<path d="M13.500 4H5.500v16h8M10 12h10.500M17 8.500l3.500 3.500-3.500 3.500"/>', done: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' };
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
const bt = (attr, k, n, on) => `<button class="hk${on ? ' on' : ''}" type="button" ${attr}><i>${ico(k)}</i>${n}</button>`;
export const homeHud = (mode, own, host, fp, shop) => mode === 'build' ? `<button class="hdone" type="button" data-h3="done">${ico('done')}完成</button>` : (own ? bt('data-h3="build"', 'build', '布置') + (shop ? bt('data-h3="rename"', 'name', '店名') : bt('data-h3="closet"', 'closet', '衣櫃')) : '') + (host ? '' : bt('data-h3="board"', 'board', own ? '留言板' : '留言')) + bt('data-h3="fp"', 'fp', '視角', fp) + bt('data-act="h3back"', 'main', '回首頁');
export const HOMECSS = `
.home3.hin .twtop{display:none}
.home3.hin .h3info{left:max(16px,var(--sa-left,env(safe-area-inset-left,0px)));top:14px;display:flex;align-items:center;gap:10px;height:52px;box-sizing:border-box;max-width:46%;background:#fbf4e4f0;color:#4a4034;border:0;border-radius:999px;padding:0 20px 0 16px;box-shadow:0 2px 10px #5a402030;font-size:17px;line-height:1;white-space:nowrap}
.home3.hin .h3info i{flex:none;width:11px;height:11px;border-radius:50%;background:#e3a94f}.home3.hin .h3info i.n{background:#7d8cb0}
.home3.hin .h3info b{font-size:19px;font-weight:700;display:inline}.home3.hin .h3info span{flex:none;color:#85765f}
.home3.hin .h3hud{right:max(16px,var(--sa-right,env(safe-area-inset-right,0px)));top:12px;flex-direction:row;align-items:flex-start;gap:14px;z-index:7}
.hk{border:0;background:none;padding:0;margin:0;font:inherit;width:66px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fffaf0;font-size:15px;font-weight:700;line-height:1.15;white-space:nowrap;text-shadow:0 1px 2px #3a2818,0 0 4px #3a2818,0 0 7px #3a281899}
.hk i{width:66px;height:66px;border-radius:50%;background:#fbf4e4f0;color:#4a4034;box-shadow:0 2px 10px #5a402030;display:grid;place-items:center;transition:transform .12s}.hk svg{width:32px;height:32px}.hk:active i{transform:scale(.93)}.hk.on i{background:#f3dcae}
.hdone{border:0;height:66px;border-radius:999px;display:flex;align-items:center;gap:8px;padding:0 26px 0 20px;font-size:21px;font-weight:700;background:#5f7d50;color:#fffaf0}.hdone svg{width:32px;height:32px}
.home3.hin .h3bp{background:#fbf4e4f5;border-top:0;border-radius:24px 24px 0 0;box-shadow:0 -4px 20px #5a402030}
.home3.hin .h3tab{border:0;background:#f0e2c4;color:#6a5640;font-weight:600}.home3.hin .h3tab.on{background:#efc981;color:#4a3a22}
.home3.hin .h3tabs>span{color:#8a5a1c!important}
.home3.hin .h3it{border:2px solid transparent;background:#fffaf0;color:#5a4a36}.home3.hin .h3it.cur{outline:0;border-color:#dfae5c;background:#fff3d8}
.home3.hin :is(.h3top,.h3hint){background:#fbf4e4f0;color:#4a4034;border:0;box-shadow:0 2px 10px #5a402030}
.home3.hin .h3sel .h3b{border:0;background:#fbf4e4;color:#4a4034;font-weight:700;box-shadow:0 3px 12px #5a402040}.home3.hin .h3sel .h3b.hot{background:#efc981}
.home3.hin .h3pan{border:0;background:#fbf4e4;color:#4a4034;border-radius:26px;box-shadow:0 10px 36px #3a281860}
.home3.hin .h3pan :is(input,textarea){border:2px solid #dcc79c;border-radius:14px;background:#fffaf0;color:#4a4034}
@media (max-height:520px){.home3.hin .h3info{height:40px;top:12px;font-size:14px;padding:0 16px 0 13px;gap:8px}.home3.hin .h3info b{font-size:15.500px}.home3.hin .h3hud{gap:10px;top:10px}.hk,.hk i{width:50px}.hk i{height:50px}.hk{font-size:12.500px;gap:2px}.hk svg{width:26px;height:26px}.hdone{height:52px;font-size:17px;padding:0 20px 0 14px}}
`;
