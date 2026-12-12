/* 和式蒸籠 新版（2026/12/12 樣品台，照新的 3D 製作流程重做，使用者看過對照圖才換進遊戲）

   一、真實構造拆解（先寫這段，再寫程式）
   - 每一層是「曲げ物」：一片薄檜木板彎成一圈，有真的厚度，上緣看得到木頭斷面。
   - 板子接起來的地方兩端重疊，用櫻樹皮一針一針縫起來（樺縫い），縫線是一排排深褐色的短皮條，微微凸出。
   - 每層下緣外面多套一圈補強木圈（たが），比牆厚一點、顏色深一點，層跟層之間因此有一條陰影縫。
   - 底部是一根根檜木條（すのこ），條跟條之間有空隙讓蒸氣上來；掀蓋往下看得到。
   - 蓋子：短的一圈木牆＋網代編的頂面（中間微微隆起），上面兩根拿蓋子用的木把（桟），把手兩端削成斜角、用小木塊墊高。
   - 底下的鍋：鋁製段付き鍋，鍋口有一圈往外的段差讓蒸籠架著，兩側有金屬耳＋木握把。
   - 用久的痕跡：檜木下半部被蒸氣燻得比較深、接縫處更深，上緣比較淺；每一圈都不是完美的正圓。

   二、尺寸和遊戲裡舊版一樣（站台位置、點擊範圍、蓋子動畫 lidTo 的 0.57、放食物的高度 0.31 都不用改）
   三、對外介面一樣：steamerNew(g, MD) 建在 g 底下，g.userData.lid 是蓋子群組，原點在 y=0.57。 */
import * as THREE from 'three';

const V2 = THREE.Vector2, TAU = Math.PI * 2;

export function steamerNew(g, MD) {
  const { mat, std, tex, add, merge, xf, rbox, fbm, rand } = MD;
  const R = rand(4242);
  const mk = (geo, m, shadow = true) => { const x = new THREE.Mesh(geo, m); x.castShadow = shadow; x.receiveShadow = true; return x; };

  // ---------- 貼圖 ----------
  // 檜木：橫向細木紋（彎木的紋路是繞著圈走的）、下半部被蒸氣燻深、上緣淺
  const hinoki = (key, base, dark, burn) => tex(key, 1024, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const img = x.getImageData(0, 0, w, h), d = img.data, b = new THREE.Color(base), k = new THREE.Color(dark);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = i / w, v = j / h;
      // 木紋：沿 v 方向的細條紋，條紋位置被雜訊推動
      const gr = Math.sin((v * 46 + fbm(u * 6, v * 3) * 5) * Math.PI);
      const fine = fbm(u * 60, v * 8);
      let t = 0.07 * Math.pow(Math.max(0, gr), 8) + 0.06 * fine + 0.08 * fbm(u * 3, v * 1.5);
      t += burn * Math.pow(1 - v, 2.4); // 下緣燻深（車床貼圖 v=0 是下緣）
      const o = (j * w + i) * 4;
      d[o] = (b.r + (k.r - b.r) * t) * 255; d[o + 1] = (b.g + (k.g - b.g) * t) * 255; d[o + 2] = (b.b + (k.b - b.b) * t) * 255;
    }
    x.putImageData(img, 0, 0);
  });
  const hinokiBump = () => tex('seiro2b', 512, 128, (x, w, h) => {
    const img = x.createImageData(w, h), d = img.data;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = j / h, u = i / w; const s = 128 + 18 * Math.sin((v * 46 + fbm(u * 6, v * 3) * 5) * Math.PI) + 40 * (fbm(u * 60, v * 8) - 0.5); const o = (j * w + i) * 4; d[o] = d[o + 1] = d[o + 2] = s; d[o + 3] = 255; }
    x.putImageData(img, 0, 0);
  });
  // 網代編：斜向交錯的薄竹片，每片有自己的深淺
  const ajiro = (bump) => tex(bump ? 'ajiro2b' : 'ajiro2', 512, 512, (x, w, h) => {
    x.fillStyle = bump ? '#333' : '#8a6a3c'; x.fillRect(0, 0, w, h);
    const n = 26, s = w / n; x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 4); x.translate(-w, -h);
    for (let i = 0; i < n * 2; i++) for (let j = 0; j < n * 2; j++) {
      const hor = ((i >> 1) + (j >> 1)) % 2 === 0, l = 0.82 + R() * 0.3;
      const gx = x.createLinearGradient(i * s, j * s, hor ? i * s : (i + 1) * s, hor ? (j + 1) * s : j * s);
      if (bump) { gx.addColorStop(0, '#444'); gx.addColorStop(0.5, '#ddd'); gx.addColorStop(1, '#444'); }
      else { const c = (r, gg, b) => `rgb(${r * l | 0},${gg * l | 0},${b * l | 0})`; gx.addColorStop(0, c(176, 140, 86)); gx.addColorStop(0.5, c(232, 206, 150)); gx.addColorStop(1, c(170, 134, 82)); }
      x.fillStyle = gx; x.fillRect(i * s + 0.7, j * s + 0.7, s - 1.4, s - 1.4);
    }
    x.restore();
  });
  // 櫻樹皮：深紅褐、有橫向的皮目
  const barkTex = () => tex('sakurabark', 64, 64, (x, w, h) => { x.fillStyle = '#4a2214'; x.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { x.fillStyle = R() < 0.5 ? 'rgba(140,70,40,.6)' : 'rgba(20,6,2,.5)'; x.fillRect(0, R() * h, w, 1 + R() * 2); } });

  const wallM = mat('seiro2w', () => std({ map: hinoki('seiro2', '#f5e7c8', '#a87848', 0.34), bumpMap: hinokiBump(), bumpScale: 0.6, roughness: 0.7 }));
  const hoopM = mat('seiro2h', () => std({ map: hinoki('seiro2hp', '#dcbf8a', '#8a5e30', 0.2), bumpMap: hinokiBump(), bumpScale: 0.6, roughness: 0.58 }));
  const innerM = mat('seiro2i', () => std({ map: hinoki('seiro2in', '#d2b07a', '#7a5228', 0.35), roughness: 0.8 }));
  const slatM = mat('seiro2s', () => std({ map: hinoki('seiro2sl', '#d4b47c', '#7a5028', 0.2), roughness: 0.7 }));
  const barM = mat('seiro2bar', () => std({ color: 0xd6b47e, roughness: 0.62, bumpMap: hinokiBump(), bumpScale: 0.4 }));
  const barkM = mat('seiro2k', () => std({ map: barkTex(), roughness: 0.45 }));
  const lidTopM = mat('seiro2a', () => std({ map: ajiro(false), bumpMap: ajiro(true), bumpScale: 1.6, roughness: 0.72 }));
  const alu = mat('seiro2pot', () => std({ color: 0xc4c8cc, metalness: 0.75, roughness: 0.38 }));
  const grip = mat('seiro2g', () => std({ color: 0x3a2416, roughness: 0.5 }));

  // 不是完美正圓：每一圈半徑隨角度微微變化（曲げ物手作）
  const outOfRound = (geo, amp, seed) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + amp * (Math.sin(a * 2 + seed) * 0.6 + Math.sin(a * 3 + seed * 2.3) * 0.4); p.setX(i, x * k); p.setZ(i, z * k); }
    geo.computeVertexNormals(); return geo;
  };
  const lathe = (pts, seg) => new THREE.LatheGeometry(pts.map(p => new V2(p[0], p[1])), seg || 64);

  // ---------- 鍋（段付き鍋）----------
  {
    const pot = lathe([[0, 0.004], [0.36, 0.004], [0.4, 0.012], [0.425, 0.035], [0.43, 0.12], [0.445, 0.135], [0.5, 0.14], [0.505, 0.15], [0.5, 0.158], [0.47, 0.16], [0.465, 0.17], [0.455, 0.176], [0.45, 0.17], [0.41, 0.17]], 64);
    add(g, mk(pot, alu));
    for (const s of [-1, 1]) { // 金屬耳＋木握把
      const ear = rbox(0.06, 0.02, 0.07, 0.008); xf(ear, { p: [s * 0.465, 0.11, 0] }); add(g, mk(ear, alu));
      const cap = rbox(0.05, 0.05, 0.17, 0.02); xf(cap, { p: [s * 0.535, 0.11, 0] }); add(g, mk(cap, grip));
    }
  }

  // ---------- 兩層蒸籠 ----------
  const T = 0.016; // 牆厚
  const ring = (r0, r1, y0, y1, round) => { // 有厚度、上下緣圓角的一圈
    const q = round || 0.004, pts = [[r1, y0 + q], [r1 - q * 0.3, y0], [r0 + q * 0.3, y0], [r0, y0 + q], [r0, y1 - q], [r0 + q * 0.3, y1], [r1 - q * 0.3, y1], [r1, y1 - q], [r1, y0 + q]];
    return lathe(pts, 72);
  };
  const SEAM = Math.PI / 2 + 0.55; // 接縫的角度（朝玩家的左前方，看得到但不正對；+z 朝鏡頭是 π/2）
  for (let k = 0; k < 2; k++) {
    const y0 = 0.182 + k * 0.165, y1 = y0 + 0.158, sd = 1.3 + k * 2.1;
    const tier = new THREE.Group(); g.add(tier);
    // 牆：外側（彎木）＋內側（深色、看得到木頭斷面在上緣）
    const wOut = outOfRound(lathe([[0.47, y0 + 0.032], [0.47, y1 - 0.004], [0.468, y1]], 72), 0.006, sd);
    tier.add(mk(wOut, wallM));
    tier.add(mk(outOfRound(ring(0.47 - T, 0.47, y1 - 0.012, y1, 0.005), 0.006, sd), wallM)); // 上緣斷面
    const wIn = outOfRound(lathe([[0.47 - T, y1 - 0.004], [0.47 - T, y0 + 0.01]], 72), 0.006, sd); wIn.scale(1, 1, 1);
    tier.add(mk(wIn, mat('seiro2iBS', () => std({ map: innerM.map, roughness: 0.8, side: THREE.DoubleSide }))));
    // 下緣補強木圈（たが）：比牆厚，層與層之間形成一條陰影縫
    tier.add(mk(outOfRound(ring(0.462, 0.481, y0, y0 + 0.036, 0.008), 0.006, sd), hoopM));
    // 接縫：重疊的板片（多一層薄板）＋櫻樹皮縫線
    const st = [];
    const n = 7;
    for (let i = 0; i < n; i++) for (let c = 0; c < 2; c++) {
      const a = SEAM - 0.045 + c * 0.09 + (i % 2) * 0.03, y = y0 + 0.048 + i * (y1 - y0 - 0.066) / (n - 1);
      const b = rbox(0.04, 0.011, 0.007, 0.0035, 2); xf(b, { r: [0, -a + Math.PI / 2, 0], p: [Math.cos(a) * 0.4705, y, Math.sin(a) * 0.4705] }); st.push(b);
    }
    tier.add(mk(merge(st), barkM, false));
    // すのこ：一根根木條，條間有縫（只畫在牆裡面，弦長照圓算）
    const sl = [], sy = y0 + (k ? -0.04 : 0.012);
    for (let i = -7; i <= 7; i++) { const z = i * 0.058, half = Math.sqrt(Math.max(0, 0.452 * 0.452 - z * z)) - 0.004; if (half < 0.05) continue; const b = rbox(half * 2, 0.012, 0.044, 0.004, 2); xf(b, { p: [0, sy, z] }); sl.push(b); }
    const bar = rbox(0.03, 0.02, 0.78, 0.006, 2); for (const x of [-0.2, 0.2]) { const b2 = bar.clone(); xf(b2, { p: [x, sy - 0.015, 0] }); sl.push(b2); }
    tier.add(mk(merge(sl), slatM, false));
  }

  // ---------- 蓋子 ----------
  const lid = new THREE.Group(); g.add(lid); g.userData.lid = lid;
  {
    const sd = 5.7, y0 = 0.505, y1 = 0.575;
    lid.add(mk(outOfRound(lathe([[0.48, y0 + 0.004], [0.482, y0 + 0.01], [0.482, y1 - 0.006], [0.479, y1]], 72), 0.006, sd), wallM));
    lid.add(mk(outOfRound(ring(0.462, 0.484, y0, y0 + 0.03, 0.008), 0.006, sd), hoopM)); // 下緣補強圈
    lid.add(mk(outOfRound(ring(0.462, 0.482, y1 - 0.012, y1 + 0.004, 0.006), 0.006, sd), hoopM)); // 上緣壓邊
    // 網代頂面：中間微微隆起
    const top = new THREE.CircleGeometry(0.466, 64, 0, TAU); top.rotateX(-Math.PI / 2);
    { const p = top.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)) / 0.466; p.setY(i, 0.014 * (1 - r * r)); } top.computeVertexNormals(); }
    xf(top, { p: [0, y1 - 0.004, 0] }); outOfRound(top, 0.006, sd); lid.add(mk(top, lidTopM));
    // 蓋子內面（掀開時看得到）
    const under = new THREE.CircleGeometry(0.466, 48); under.rotateX(Math.PI / 2); xf(under, { p: [0, y1 - 0.008, 0] }); lid.add(mk(under, slatM, false));
    // 接縫縫線
    const st = []; for (let i = 0; i < 3; i++) for (let c = 0; c < 2; c++) { const a = SEAM - 1.1 - 0.05 + c * 0.1, y = y0 + 0.022 + i * 0.016; const b = rbox(0.02, 0.011, 0.006, 0.003, 2); xf(b, { r: [0, -a + Math.PI / 2, 0], p: [Math.cos(a) * 0.4845, y, Math.sin(a) * 0.4845] }); st.push(b); }
    lid.add(mk(merge(st), barkM, false));
    // 兩根木把（桟）：斷面是圓角梯形，兩端削斜，墊在小木塊上
    const sh = new THREE.Shape(); sh.moveTo(-0.032, 0); sh.lineTo(0.032, 0); sh.quadraticCurveTo(0.034, 0.03, 0.022, 0.044); sh.lineTo(-0.022, 0.044); sh.quadraticCurveTo(-0.034, 0.03, -0.032, 0);
    for (const s of [-1, 1]) {
      const bar = new THREE.ExtrudeGeometry(sh, { depth: 0.78, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.006, bevelSegments: 3, curveSegments: 6 });
      xf(bar, { p: [0, 0, -0.39] });
      // 兩端削斜
      { const p = bar.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i), e = Math.abs(z) - 0.33; if (e > 0) p.setY(i, y * (1 - Math.min(0.55, e * 6))); } bar.computeVertexNormals(); }
      xf(bar, { p: [s * 0.17, y1 + 0.03, 0] }); lid.add(mk(bar, barM));
      for (const z of [-0.3, 0.3]) { const b = rbox(0.06, 0.024, 0.05, 0.008); xf(b, { p: [s * 0.17, y1 + 0.02, z] }); lid.add(mk(b, barM, false)); }
    }
  }
  // 蓋子原點移到 0.57（跟舊版一樣，lidTo 的動畫不用改）
  lid.children.forEach(c => { c.position.y -= 0.57; }); lid.position.y = 0.57;

  // ---------- 蒸氣（沿用舊版做法，數量與位置不變）----------
  const stm = tex('steam', 128, 128, (x, w) => { const r = x.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, w, w); });
  for (let i = 0; i < 3; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: stm, transparent: true, depthWrite: false })); s.scale.set(0.45, 0.65, 1); s.position.set(-0.28 + i * 0.28, 0.95 + (i % 2) * 0.12, -0.12); s.raycast = () => {}; g.add(s); }
}
