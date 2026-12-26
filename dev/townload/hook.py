import re
p='/tmp/w/devcopy/home3d/island.js';s=open('/home/claude/repo/dev/home3d/island.js',encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:70];s=s.replace(a,b,n)
for fn in ('mergeStatic','colorMerge'):
    s,n=re.subn(r'(function %s\([^)]*\) \{)'%fn,r'\1 return;',s,count=1);print(fn,n)
# 房子記號
i=s.index('function buildHouse(ex, name) {');j=s.index("    g.userData.door = new Vector3(0, 0, dz + 2.4);",i);b=s[i:j]
b=b.replace("const bz = -.6;\n","const bz = -.6; const MK = g.userData.mk = []; const mk = n => MK.push([n, g.children.length]); mk('base'); (window.__BL = window.__BL || []).push(g); g.userData.dim = [5.4, 4.2, 3, .35, -.6, 1.88, (ex.roof === 'gable' || !['flat', 'round', 'hip'].includes(ex.roof)) ? 1 : 0];\n",1)
for c,n in (('/* 屋頂 */','roof'),('/* 地基石頭 */','stone'),('/* 瓦片：一排壓一排 */','tile'),('/* 門 */','door'),('/* 窗 */','door'),('/* 門前平台 */','fin'),('/* 信箱 */','fin'),('/* 圍籬 */','fin'),('/* 庭院 */','fin'),('/* 名牌 */','fin')):
    assert b.count(c)==1,c;b=b.replace(c,"mk('%s');"%n)
s=s[:i]+b+s[j:]
i=s.index('function shopBuild(s) {');j=s.index("    g.traverse(m => { if (m.isMesh) m.userData.shop = s; });",i);b=s[i:j]
b=b.replace("const wood = '#a87a50', dkw = '#8a6040';","const wood = '#a87a50', dkw = '#8a6040'; const MK = g.userData.mk = []; const mk = n => MK.push([n, g.children.length]); mk('base'); (window.__BL = window.__BL || []).push(g); g.userData.dim = [6.6, 5, 3.4, .3, -.2, 1.75, 1];",1)
for c,n in (("tileGable(g, pal[1]",'tile'),('/* 門口的小遮雨篷','fin'),("const win = new Mesh",'door'),("const nm = new Mesh",'fin')):
    assert b.count(c)==1,(c,b.count(c));b=b.replace(c,"mk('%s'); %s"%(n,c))
s=s[:i]+b+s[j:]
rep("env.update(dt, me.x, me.z, S.camD || S.dist); env.render(dt);","env.update(window.__fz ? 0 : dt, me.x, me.z, S.camD || S.dist); env.render(dt);")
m=re.search(r"camera\.position\.copy\(camPos\); camera\.lookAt\(lookV\);",s);assert m
rep(m.group(0),m.group(0)+" if (window.__v) { camera.position.set(...__v[0]); camera.lookAt(...__v[1]); camera.fov = __v[2]; camera.updateProjectionMatrix(); }")
hook=r'''
  window.__town = (cx, cz) => {
    const W1 = '#e2bb84', W2 = '#d3a76c', W3 = '#efcd9b', skip = new Set([env.sky, env.water, env.terrain, env.clouds, env.hemi, env.sun, env.sun.target]);
    const beam = (q, a, b, t, c) => { const A = new Vector3(...a), B = new Vector3(...b), m = box(t, A.distanceTo(B), t, c || W1, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, q); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), B.clone().sub(A).normalize()); };
    const wp = new Vector3(), D2 = (x, z) => Math.hypot(x - cx, (z - cz) * .9);
    const BL = __BL.filter(g => g.parent && g.visible).map(g => { const mk = g.userData.mk, ch = g.children.slice(), P = {}; mk.forEach(([n, a], i) => { P[n] = (P[n] || []).concat(ch.slice(a, i + 1 < mk.length ? mk[i + 1][1] : ch.length)); });
      const [w, d, h, y0, bz, ry, gab] = g.userData.dim, X = w / 2 - .1, Z = d / 2 - .1, top = y0 + h, rz = d / 2 + .5, t = 1.25, F = [0, 1, 2].map(() => { const q = new Group(); g.add(q); return q; });
      for (const z of [-Z, Z]) beam(F[0], [-X, y0 + .1, bz + z], [X, y0 + .1, bz + z], .24 * t, W2); for (const x of [-X, 0, X]) beam(F[0], [x, y0 + .1, bz - Z], [x, y0 + .1, bz + Z], .24 * t, W2);
      for (let i = 0; i < 6; i++) for (const z of [-Z, Z]) beam(F[0], [-X + i * X * .4, y0, bz + z], [-X + i * X * .4, top, bz + z], .2 * t, W1); for (const x of [-X, X]) for (const z of [-Z / 3, Z / 3]) beam(F[0], [x, y0, bz + z], [x, top, bz + z], .19 * t, W1);
      for (const z of [-Z, Z]) { beam(F[1], [-X - .12, top, bz + z], [X + .12, top, bz + z], .26 * t, W2); beam(F[1], [-X, y0 + .1, bz + z], [-X * .6, top - .1, bz + z], .12 * t, W3); beam(F[1], [X, y0 + .1, bz + z], [X * .6, top - .1, bz + z], .12 * t, W3); } for (const x of [-X, 0, X]) beam(F[1], [x, top, bz - Z], [x, top, bz + Z], .26 * t, W2); for (const x of [-X, X]) beam(F[1], [x, y0 + 1.4, bz - Z], [x, y0 + 1.4, bz + Z], .12 * t, W3);
      if (gab) { beam(F[1], [-X - .35, top + ry, bz], [X + .35, top + ry, bz], .24 * t, W2); for (const x of [-X, 0, X]) beam(F[1], [x, top, bz], [x, top + ry, bz], .18 * t, W1); for (let i = 0; i <= 8; i++) { const x = -w / 2 - .25 + i * (w + .5) / 8; for (const s of [-1, 1]) beam(F[1], [x, top + ry + .08, bz], [x, top - .02, bz + s * rz], .13 * t, W3); } }
      const sc = F[2], x0 = -w / 2 - 1.3, x1 = -w / 2 - .5; for (const x of [x0, x1]) for (const z of [bz - Z, bz, bz + Z]) cyl(.065, .065, top + 1.5, '#b9a58a', x, (top + 1.5) / 2, z, sc, 8); for (const y of [1.7, 3.3]) box(.8, .08, d + .6, '#d6aa73', (x0 + x1) / 2, y, bz, sc); for (let i = 0; i < 3; i++) box(2.6, .2, .26, [W1, W2, W3][i], w / 2 - .4, .12 + (i > 1 ? .2 : 0), d / 2 + 1.2 + (i % 2) * .32, sc);
      const T = P.tile || [], ty = T.map(m => m.position.y).sort((a, b) => a - b), mid = ty[ty.length >> 1] || 0, lo = T.filter(m => m.position.y < mid), base = P.base || [], wall = base.slice(1).concat(P.door || []);
      const fd = [base[0], ...(P.stone || [])].filter(Boolean), all = [...ch, ...F];
      g.updateWorldMatrix(true, false); wp.setFromMatrixPosition(g.matrixWorld);
      return { g, x: wp.x, z: wp.z, d: D2(wp.x, wp.z), all, ph: [[], [...fd, F[0], F[2]], [...fd, F[0], F[1], F[2]], [...fd, F[0], F[1], F[2], ...wall], [...fd, F[2], ...wall, ...(P.roof || []), ...lo], [...fd, ...wall, ...(P.roof || []), ...T], all.filter(m => !F.includes(m))].map(a => new Set(a)) }; });
    const bs = new Set(BL.map(b => b.g)), inst = [], road = [], deco = [], ppl = [];
    scene.children.slice().forEach(o => { if (skip.has(o) || bs.has(o) || o.isLight || !o.visible) return; let sk = 0, im = 0; o.traverse(q => { if (q.isSkinnedMesh) sk = 1; if (q.isInstancedMesh) im = 1; }); if (sk || o.isSprite) { ppl.push(o); return; } if (im || (o.isMesh && !o.position.lengthSq() && !o.userData.keep)) { inst.push(o); return; } if (o.isMesh && Math.abs(o.position.y - .05) < .02) road.push(o); else deco.push(o); });
    const dist = o => { o.updateWorldMatrix(true, false); wp.setFromMatrixPosition(o.matrixWorld); return D2(wp.x, wp.z); };
    BL.sort((a, b) => a.d - b.d); BL.forEach((b, i) => b.s = 2 + Math.min(6, Math.floor(i * .62)));
    const N = 18; road.forEach(o => o.userData.s = Math.min(4, 1 + Math.floor(dist(o) / 17))); deco.forEach(o => o.userData.s = Math.min(14, 9 + Math.floor(dist(o) / 11)));
    window.__info = { inst: inst.map(o => [o.type, o.name, o.children.length]), road: road.length, deco: deco.length, ppl: ppl.length, BL: BL.map(b => [b.x, b.z, b.s]) };
    window.__stage = k => { ppl.forEach(o => { o.scale.setScalar(1e-4); o.traverse(q => { q.layers.set(9); q.castShadow = false; }); }); scene.traverse(o => { if (o.isSprite && !o.userData.glow) o.layers.set(9); }); inst.forEach(o => o.visible = k >= N - 1); road.forEach(o => o.visible = k >= o.userData.s); deco.forEach(o => o.visible = k >= o.userData.s); BL.forEach(b => { const q = Math.max(0, Math.min(6, k - b.s + 1)); b.g.visible = q > 0; b.g.traverse(o => { if (o.isSprite && o.userData.glow) o.layers.set(q > 2 ? 0 : 9); }); b.all.forEach(m => m.visible = b.ph[q].has(m)); }); (window.__LT || []).forEach(l => { if (l.userData.oy === undefined) l.userData.oy = l.position.y; l.position.y = k >= 12 ? l.userData.oy : -900; }); env.shadowDirty && env.shadowDirty(); };
    window.__fixp = () => { let n = 0; for (const o of deco.slice()) if (o.visible && o.userData.s > 0) { deco.splice(deco.indexOf(o), 1); ppl.push(o); n++; } const LT = []; scene.traverse(o => { if (o.isPointLight || o.isSpotLight) LT.push(o); }); window.__LT = LT; return [n, LT.length]; };
    return N;
  };
'''
a="  function shopBuild(s) {";assert s.count(a)==1
s=s.replace(a,hook+a);open(p,'w',encoding='utf8').write(s)
