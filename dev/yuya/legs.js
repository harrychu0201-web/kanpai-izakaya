/* 會動的腳：把立繪從褲腳／裙襬切開，上半身照舊，兩條腿和兩隻腳各自會動；鞋子是真的穿在腳上（脫了就是光腳）。
   真實構造：腳＝小腿下緣、腳跟、足弓、五根腳趾（大拇趾最粗、往小趾斜下去）；穿鞋時腳踝從鞋口進去，鞋底把人墊高（木屐約七公分、高跟鞋墊腳跟）。
   座標都是立繪像素（360×450，地面在 443）。正面的四種表情腿的位置相同，共用一組；側面走路的兩條腿借正面的一條來擺，才能前後交替。
   f 正面 [切線, 腳踝, 中線, 左界, 右界, 左腳中心, 右腳中心, 腿根中心]；w 側面 [切線, 腿根中心, 切線以下要留的區塊…]；dx 某表情整個位移 */
import * as THREE from 'three';
const D = {
  nakamura: { f: [372, 416, 180, 120, 236, 141, 217], w: [352, 190, [74, 352, 150, 407]] }, misaki: { f: [372, 409, 180, 138, 224, 164, 196], w: [371, 184], sw: 15 },
  taizo: { f: [352, 409, 180, 122, 246, 150, 218], w: [347, 178] }, chiyo: { f: [415, 415, 186, 120, 250, 161, 212], w: [414, 186] },
  reiko: { f: [383, 403, 181, 128, 236, 157, 208], w: [382, 186], sw: 17 }, ryuji: { f: [342, 412, 181, 102, 258, 136, 226, 208], w: [334, 180] },
  soichiro: { f: [364, 420, 176, 114, 238, 152, 200], cane: 1, w: [352, 176, [246, 352, 290, 446]] }, emily: { f: [326, 408, 179, 112, 232, 150, 210, 198], w: [324, 197], sw: 17 },
  kuroda: { f: [378, 432, 180, 116, 240, 149, 208], w: [336, 177] }, sachiko: { f: [383, 396, 181, 100, 262, 140, 224], w: [370, 186] },
  kazuo: { f: [366, 410, 180, 112, 250, 145, 215], w: [368, 187] }, mob2: { f: [352, 415, 181, 118, 246, 155, 206], w: [352, 190] },
  mob3: { f: [354, 413, 180, 108, 252, 143, 217], w: [352, 189] }, mob5: { f: [364, 398, 180, 112, 250, 145, 215], w: [345, 172, [94, 345, 141, 366]] },
  mob6: { f: [371, 408, 181, 124, 240, 156, 207], w: [369, 187] }, robot: { f: [328, 403, 166, 70, 270, 118, 226, 204], w: [326, 160], dx: { happy: 22 } },
};
const GY = 443, SK = .8, SW = .62, UP = { oxford: .02, sneaker: .028, heel: .05, boots: .016, geta: .074, bunny: .02, duck: 0 }, OPEN = { geta: 1, heel: 1 };
export function createLegs({ EX, P, COAL, front }) {
  const X = x => (x / 360 - .5) * .8, Y = y => .5 - y / 450, GC = {}, TC = {};
  // 立繪上的幾塊長方形拼成一個網格；ox,oy 是原點
  function quads(k, l, ox = 180, oy = 225) { if (GC[k]) return GC[k]; const p = [], u = [], ix = []; for (const [a, b, c, d] of l) { const n = p.length / 3; for (const [x, y] of [[a, b], [c, b], [a, d], [c, d]]) { p.push(X(x) - X(ox), Y(y) - Y(oy), 0); u.push(x / 360, 1 - y / 450); } ix.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return GC[k] = g; }
  // 光腳：手繪線條，跟立繪同一種畫法。hgt 小腿露出來多高；side 側面；shin 只畫小腿（鞋口裡面）
  function footTex(hgt, sw, side, shin, tabi) { const k = [hgt, sw, side, shin, tabi].join(); if (TC[k]) return TC[k]; const q = 4, W = 64, H = hgt + 4, c = document.createElement('canvas'); c.width = W * q; c.height = H * q; const x = c.getContext('2d'); x.scale(q, q); const b = H - 3, m = side ? 22 : 32, h = sw / 2, sk = tabi ? '#fbf8f0' : '#fcd9c0', sd = tabi ? '#d9d5cc' : '#eeb092', ln = '#5b3022';
    x.lineJoin = x.lineCap = 'round'; x.lineWidth = 2.1; x.strokeStyle = ln; x.fillStyle = sk; x.beginPath();
    if (shin === 2) { x.moveTo(m - h * .8, -4); x.quadraticCurveTo(m - h * 1.05, H * .5, m - h * 1.2, b); x.lineTo(m + h * 1.2, b); x.quadraticCurveTo(m + h * 1.05, H * .5, m + h * .8, -4); } else if (shin) { x.moveTo(m - h, -4); x.lineTo(m - h * .92, b - 4); x.lineTo(m + h * .92, b - 4); x.lineTo(m + h, -4); }
    else if (side) { x.moveTo(m - h, -4); x.quadraticCurveTo(m - h * .7, b - 17, m - h - 1, b - 7); x.quadraticCurveTo(m - h - 1.5, b, m - h + 6, b); x.lineTo(m + 24, b); x.quadraticCurveTo(m + 34, b, m + 33, b - 6); x.quadraticCurveTo(m + 31, b - 11.5, m + 23, b - 11); x.quadraticCurveTo(m + h + 3, b - 13, m + h * .85, b - 21); x.lineTo(m + h, -4); }
    else { x.moveTo(m - h, -4); x.quadraticCurveTo(m - h * .75, b - 20, m - h - 4, b - 11); x.quadraticCurveTo(m - 18, b - 1, m - 12, b - .5); x.lineTo(m + 13, b); x.quadraticCurveTo(m + 18, b - 2, m + h + 4, b - 11); x.quadraticCurveTo(m + h * .75, b - 20, m + h, -4); }
    x.fill(); x.stroke(); x.save(); x.clip(); x.fillStyle = sd; x.globalAlpha = .5; if (!side) x.fillRect(m + h * .35, -4, 30, H - 16); else x.fillRect(m - h - 4, -4, h * .7, H - 12); x.fillStyle = '#ff9d86'; x.globalAlpha = .3; if (!shin && !tabi) { x.beginPath(); x.ellipse(side ? m + 24 : m, b - 5, side ? 7 : 13, 4.5, 0, 0, 7); x.fill(); } x.restore();
    if (!shin && !side && !tabi) { // 只描兩側，趾尖一根一根圓起來
      x.fillStyle = sk; x.fillRect(m - 13, b - 7, 27, 5); const t = [[-11.5, 5.4], [-3.4, 4.2], [3.4, 3.9], [9.6, 3.5], [14.8, 3]]; for (const [i, r] of t) { x.fillStyle = sk; x.beginPath(); x.arc(m + i, b - 3.4, r, 0, 7); x.fill(); } x.lineWidth = 1.7; for (const [i, r] of t) { x.beginPath(); x.arc(m + i, b - 3.4, r, .12, 3.02); x.stroke(); x.fillStyle = '#fff4ee'; x.beginPath(); x.ellipse(m + i, b - 2.6, r * .5, r * .4, 0, 0, 7); x.fill(); } }
    else { if (!shin && tabi) { x.beginPath(); if (side) { x.moveTo(m + 21, b - 9); x.lineTo(m + 23, b - 2); } else { x.moveTo(m - 4, b - 1); x.lineTo(m - 3, b - 9); } x.stroke(); } else if (!shin) { x.lineWidth = 1.5; x.fillStyle = sk; x.beginPath(); x.moveTo(m + 24.5, b - .5); x.quadraticCurveTo(m + 22.5, b - 2.5, m + 24, b - 4.5); x.stroke(); } }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = { W, H, m, b }; return TC[k] = t; }
  const shT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 3, 32, 32, 31); g.addColorStop(0, 'rgba(30,14,6,.85)'); g.addColorStop(.55, 'rgba(30,14,6,.5)'); g.addColorStop(1, 'rgba(30,14,6,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), shG = new THREE.PlaneGeometry(1, 1);
  function sprite(t, ro) { const { W, H, m, b } = t.userData, g = GC['f' + W + H + m] || (GC['f' + W + H + m] = (() => { const g = new THREE.PlaneGeometry(W / 450, H / 450); g.translate((W / 2 - m) / 450, (b - H / 2) / 450, 0); return g; })()); const s = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .04, toneMapped: false })); s.renderOrder = ro; return s; }
  // 掛到一張立牌 m 上（m 的幾何要是 .8×1、等比縮放）。full 是整張圖用的幾何
  function rig(m, full) {
    let id = null, pose = '', d, fr, hgt, on = false, key = ''; const M = m.material, lm = new THREE.ShaderMaterial({ transparent: true, vertexShader: M.vertexShader, fragmentShader: M.fragmentShader, uniforms: Object.assign({}, M.uniforms, { map: { value: null } }) }); // 腿一律用正面那張圖，其他效果（燒焦、染色）跟身體共用
    const legs = [-1, 1].map(s => { const j = new THREE.Group(), l = new THREE.Mesh(full, lm), f = new THREE.Group(); l.renderOrder = 9; j.add(l); const sh = new THREE.Mesh(shG, new THREE.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.renderOrder = 3; m.add(j, f, sh); j.visible = f.visible = sh.visible = false; return { s, j, l, f, sh, ins: null, bare: null, shin: null, shoe: null, k: '', up: 0 }; });
    const R = { get on() { return on; }, legs, up: 0, body: 0,
      set(i) { id = i; d = D[i]; fr = d.f; hgt = Math.max(30, GY - fr[1] + 15); key = ''; for (const l of legs) { R.wear(l.s, null); } },
      show(v) { on = v; key = ''; if (!v) { m.geometry = full; for (const l of legs) l.j.visible = l.f.visible = l.sh.visible = false; } },
      // 換姿勢：正面（各種表情）或側面
      pose(mood) { pose = mood; if (!on || !id) return; const side = mood === 'walk', dx = !side && d.dx && d.dx[mood] || 0, k = id + (side ? 'w' : 'f') + dx; lm.uniforms.map.value = side ? front(id) : M.uniforms.map.value; if (key === k) return; key = k; const [h, a, sp, x0, x1, fl, fr2, hr] = fr;
        m.geometry = side ? quads(k, [[0, 0, 360, d.w[0]], ...d.w.slice(2)]) : quads(k, [[0, 0, 360, h], [0, h, x0 + dx, d.cane ? 450 : a], [x1 + dx, h, 360, a]]);
        for (const l of legs) { const L = l.s < 0, sd = side; l.f.children.slice().forEach(c => { if (c.isMesh) { l.f.remove(c); c.material.dispose(); } }); const tabi = id === 'chiyo' && !R.wet, sw = d.sw || 21; l.bare = sprite(footTex(hgt, sw, sd, 0, tabi), sd && L ? 5 : 7); l.shin = sprite(footTex(hgt, sw, sd, 1, tabi), sd && L ? 5 : 7); l.ins = sprite(footTex(50, sw + 4, 0, 2, tabi), 7); l.ins.rotation.x = -.66; l.f.add(l.bare, l.shin, l.ins); l.l.renderOrder = sd && L ? 6 : 8;
          if (sd) { const y0 = Math.min(d.w[0], h) - 10, cx = hr || fr2; l.l.geometry = quads(id + 'L', [[sp, y0, x1, a]], cx, y0); l.hx = X(d.w[1]); l.hy = Y(d.w[0] - 10); l.len = (a - d.w[0] + 10) / 450; l.a0 = Math.atan2(fr2 - cx, a - y0); l.long = a - d.w[0] > 18; }
          else { const cx = L ? fl : fr2; l.l.geometry = quads(k + l.s, [[(L ? x0 : sp) + dx, h - 8, (L ? sp : x1) + dx, a]], cx + dx, h - 8); l.hx = X(cx + dx); l.hy = Y(h - 8); l.len = (a - h + 8) / 450; l.a0 = 0; l.long = a - h > 4; }
          l.j.visible = l.long; l.f.visible = l.sh.visible = true; dress(l); } R.move(0, 0); },
      // 穿上（o＝這隻腳的 3D 鞋）或脫掉（null）
      wear(s, o, k) { const l = legs[s < 0 ? 0 : 1]; if (l.shoe) l.f.remove(l.shoe); l.shoe = o; l.k = o ? k : ''; l.up = o ? UP[k] * SK : 0; if (o) l.f.add(o); if (l.bare) dress(l); },
      bareAll() { R.wear(-1, null); R.wear(1, null); },
      // ph 步伐相位、am 幅度（0 站著）、li 指定哪隻腳抬多高 [左, 右]（立繪高度的比例）
      move(ph, am, li) { if (!on || !id) return; const side = pose === 'walk'; let top = 0; const st = legs.map(l => l.up); R.up = Math.max(st[0], st[1]) * .92;
        for (const l of legs) { const a = ph + (l.s > 0 ? 0 : Math.PI), sn = Math.sin(a), cs = Math.cos(a), ground = Y(GY) - R.up; let lift = (li ? li[l.s < 0 ? 0 : 1] : 0) + Math.max(0, side ? cs : sn) * am * (side ? .05 : .07); const fw = side ? 0 : -cs * am; // 正面走：腳是真的往前跨、往後留，前腳大一點低一點
          if (side) { const len = l.len, th = l.long ? Math.min(.8, Math.asin(Math.min(.9, .135 / len))) * sn * am : 0; l.j.position.set(l.hx, l.hy, l.s < 0 ? -.03 : -.002); l.j.rotation.z = th - l.a0; l.j.scale.y = 1; const x = l.long ? l.hx + Math.sin(th) * len : l.hx + sn * am * .085 + l.s * .012; const drop = l.long ? len * (1 - Math.cos(th)) : 0; top = Math.max(top, 0); l.f.position.set(x, ground + lift + drop * .35, l.s < 0 ? -.031 : -.003); l.f.scale.setScalar(1); l.f.rotation.z = th * .35 - Math.max(0, cs) * am * (sn < 0 ? .62 : -.16); l.f.position.y += Math.max(0, -l.f.rotation.z) * .05; if (l.long) l.j.scale.y = (l.hy - (l.f.position.y + (GY - fr[1]) / 450 + l.up)) / (len * Math.cos(th)); }
          else { lift = Math.max(0, lift - fw * .012); l.f.position.set(l.hx * (1 - .16 * am), ground + lift, -.003 + fw * .1); l.f.scale.setScalar(1 + fw * .13); l.f.rotation.z = 0; l.j.position.set(l.hx * (1 - .1 * am), l.hy, -.001); l.j.rotation.z = 0; l.j.scale.y = Math.max(.2, (l.hy - (ground + lift + l.up + (GY - fr[1]) / 450)) / l.len); }
          l.sh.position.set(l.f.position.x + (side ? .02 : 0), ground + .012, side ? 0 : .025 + fw * .1); const w = Math.max(.35, 1 - lift * 12); l.sh.scale.set((side ? .18 : .14) * (.7 + .3 * w), (side ? .09 : .13) * (.7 + .3 * w), 1); l.sh.material.opacity = w;
          const so = m.material.uniforms ? m.material.uniforms.soot.value : 0; if (l.so !== so) { l.so = so; for (const q of [l.bare, l.shin, l.ins]) q && q.material.color.set(so > .5 ? COAL : 0xffffff); } }
        // 站在鞋底上：整個人墊高
        m.userData.up = R.up; },
      footX(s) { const l = legs[s < 0 ? 0 : 1]; return l.hx; }, };
    function dress(l) { const c = !!l.shoe, open = !c || OPEN[l.k] || l.k === 'duck', side = pose === 'walk'; const hl = c && l.k === 'heel' && !side; l.bare.visible = open && !hl; l.shin.visible = !open || hl; l.ins.visible = hl; l.ins.position.set(0, .03, .068); l.so = -1; if (c) { const o = l.shoe, b = l.k === 'duck'; o.scale.setScalar(b ? .5 : side ? SW : SK); l.up = b ? 0 : UP[l.k] * (side ? SW : SK); if (side) { o.rotation.set(0, Math.PI / 2, 0); o.position.set(b ? .03 : .036, b ? .06 : 0, 0); } else { o.rotation.set(0, l.s * .1 - .1, 0); o.position.set(0, b ? .06 : 0, b ? .06 : .05); } } const y = l.up; l.bare.position.y = l.shin.position.y = y; }
    return R; }
  // 一雙鞋拆成左右兩隻（小鴨只有一隻）
  function pair(k, c) { if (k === 'duck') return [null, wrap(P.make.duck())]; const p = EX.shoes(k, c); return p.children.slice().map(o => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); return wrap(o); }); } const wrap = o => { const g = new THREE.Group(); g.add(o); return g; };
  return { rig, pair, SK, card: new THREE.PlaneGeometry(.8, 1) };
}
