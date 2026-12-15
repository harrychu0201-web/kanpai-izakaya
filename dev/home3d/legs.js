/* 立牌走路換腳（紙偶切法，2026/12/15 作者同意上線）
   每個人只有一張走路立繪，兩隻腳畫死在同一個姿勢；這裡把兩條腿從立繪切下來，
   走路時各自繞著胯下前後擺、真的交錯換腳，身體永遠蓋在腿上面，切口藏在褲子或裙子底下。
   - 切線：從腳底往上找兩腳還分開的最高處（胯下或裙襬）；切線以下碰到腳底的兩大塊就是兩條腿
   - 腿的邊緣（半透明的描邊）一起算進腿，身體上才不會留下一條細線
   - 少數圖自動切不好（腿和公事包、拐杖黏在一起），在 OVR 手動指定切線、左右分界、不動的區域
   - 我的島、屋內、暖簾街三處共用；遮罩算一次就快取（同一張圖不重算） */
import { CanvasTexture, NearestFilter } from 'three';

/* 手動指定（座標是圖的比例，0～1，左上為 0）：cut 切線高度、split 兩腿左右分界、ex 不跟著腿動的區域 */
const OVR = {
  nakamura: { cut: 340 / 450, split: 195 / 360, ex: [[60 / 360, 290 / 450, 152 / 360, 398 / 450]] },   /* 公事包和後腳黏在一起 */
  soichiro: { cut: 348 / 450, split: 150 / 360, ex: [[236 / 360, 270 / 450, 300 / 360, 1]] },            /* 拐杖不能當成腳 */
  chiyo: { feet: 1 },   /* 和服蓋住腿：只動露出來的腳 */
};
const cache = new Map();

export function legCut(img, src) {
  if (cache.has(src)) return cache.get(src);
  let r = null;
  try { r = cut(img, src); } catch (e) { r = null; }
  cache.set(src, r); return r;
}

function cut(img, src) {
  const W = img.width, Hh = img.height; if (!W || !Hh) return null;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
  const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, W, Hh).data;
  const N = W * Hh, A = new Uint8Array(N), F = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const a = d[i * 4 + 3]; A[i] = a > 100 ? 1 : 0; F[i] = a > 6 ? 1 : 0; }
  const rowN = Y => { let n = 0; for (let X = 0; X < W; X++) n += A[Y * W + X]; return n; };
  let foot = Hh - 1; while (foot > 0 && rowN(foot) < 3) foot--; let top = 0; while (top < Hh && rowN(top) < 3) top++;
  const tall = foot - top; if (tall < 20) return null;
  const key = (String(src).match(/([a-z0-9]+)-walk/) || [])[1], ov = OVR[key];
  const lab = new Uint8Array(N);   /* 0 不是腿、1 左腿、2 右腿 */
  let cutY;
  if (ov) {
    cutY = Math.round(ov.cut * Hh); const sx = ov.split * W;
    const inEx = (X, Y) => (ov.ex || []).some(b => X >= b[0] * W && X <= b[2] * W && Y >= b[1] * Hh && Y <= b[3] * Hh);
    for (let Y = cutY; Y < Hh; Y++) for (let X = 0; X < W; X++) { const i = Y * W + X; if (A[i] && !inEx(X, Y)) lab[i] = X < sx ? 1 : 2; }
  } else {
    const runs = Y => { let r = 0, pv = 0; for (let X = 0; X < W; X++) { const v = A[Y * W + X]; if (v && !pv) r++; pv = v; } return r; };
    let y = foot - 2, last = 0, miss = 0;
    while (y > foot - tall * .45) { if (runs(y) >= 2) { last = y; miss = 0; } else if (++miss >= 3 && last) break; y--; }
    cutY = last || Math.round(foot - tall * .2);
    /* 站姿的圖兩腳併攏，只在鞋子那裡分開：改從衣服下襬（寬度突然變寬的地方）切，整條腿才會動 */
    if (foot - cutY < tall * .1 && !(ov && ov.feet)) {
      const wid = Y => { let a = -1, b = -1; for (let X = 0; X < W; X++) if (A[Y * W + X]) { if (a < 0) a = X; b = X; } return a < 0 ? 0 : b - a; };
      const ws = []; for (let Y = Math.round(foot - tall * .12); Y < Math.round(foot - tall * .05); Y++) ws.push(wid(Y)); ws.sort((a, b) => a - b);
      const base = ws[ws.length >> 1] || 0; let hem = 0;
      for (let Y = Math.round(foot - tall * .06); Y > foot - tall * .3; Y--) if (wid(Y) > base * 1.35) { hem = Y + 1; break; }
      cutY = !hem ? Math.round(foot - tall * .2) : foot - hem >= tall * .08 ? hem : cutY;
    }
    const cl = new Int32Array(N), size = [0], st = []; let n = 0;
    for (let Y = cutY; Y <= foot; Y++) for (let X = 0; X < W; X++) {
      const i = Y * W + X; if (!A[i] || cl[i]) continue;
      n++; size.push(0); cl[i] = n; st.push(i);
      while (st.length) {
        const j = st.pop(), jx = j % W, jy = (j - jx) / W; size[n]++;
        if (jx > 0 && A[j - 1] && !cl[j - 1]) { cl[j - 1] = n; st.push(j - 1); }
        if (jx < W - 1 && A[j + 1] && !cl[j + 1]) { cl[j + 1] = n; st.push(j + 1); }
        if (jy > cutY && A[j - W] && !cl[j - W]) { cl[j - W] = n; st.push(j - W); }
        if (jy < Hh - 1 && A[j + W] && !cl[j + W]) { cl[j + W] = n; st.push(j + W); }
      }
    }
    const band = Math.max(3, Math.round(tall * .04)), hit = new Set();
    for (let Y = foot - band; Y <= foot; Y++) for (let X = 0; X < W; X++) { const l = cl[Y * W + X]; if (l) hit.add(l); }
    const ids = [...hit].sort((a, b) => size[b] - size[a]).slice(0, 2); if (!ids.length) return null;
    if (ids.length === 1) {   /* 兩腳畫在一起：從中間切開 */
      let s = 0, c = 0; for (let i = cutY * W; i < N; i++) if (cl[i] === ids[0]) { s += i % W; c++; }
      const cx = c ? s / c : W / 2; for (let i = cutY * W; i < N; i++) if (cl[i] === ids[0]) lab[i] = i % W < cx ? 1 : 2;
    } else {
      const mean = id => { let s = 0, c = 0; for (let i = cutY * W; i < N; i++) if (cl[i] === id) { s += i % W; c++; } return c ? s / c : 0; };
      const [l, r] = mean(ids[0]) < mean(ids[1]) ? ids : [ids[1], ids[0]];
      for (let i = cutY * W; i < N; i++) lab[i] = cl[i] === l ? 1 : cl[i] === r ? 2 : 0;
    }
  }
  /* 腿的半透明描邊也算進腿（往外長 2 格，只長到有顏色的地方），身體才不會留一圈細線 */
  for (let k = 0; k < 2; k++) {
    const nx = lab.slice();
    for (let Y = cutY; Y < Hh; Y++) for (let X = 0; X < W; X++) {
      const i = Y * W + X; if (lab[i] || !F[i]) continue;
      const v = (X > 0 && lab[i - 1]) || (X < W - 1 && lab[i + 1]) || (Y > cutY && lab[i - W]) || (Y < Hh - 1 && lab[i + W]);
      if (v) nx[i] = v;
    }
    lab.set(nx);
  }
  /* 胯下位置、兩腳張開的角度 */
  let s1 = 0, c1 = 0, s2 = 0, c2 = 0, f1 = 0, g1 = 0, f2 = 0, g2 = 0, b1 = 0, b2 = 0;
  const near = Math.min(foot, cutY + 6);
  for (let i = cutY * W; i < N; i++) { const Y = (i / W) | 0; if (lab[i] === 1) b1 = Y; else if (lab[i] === 2) b2 = Y; }   /* 各自的腳底（抬起來的腳不在最底下） */
  for (let Y = cutY; Y <= foot; Y++) for (let X = 0; X < W; X++) {
    const l = lab[Y * W + X]; if (!l) continue;
    if (Y <= near) { if (l === 1) { s1 += X; c1++; } else { s2 += X; c2++; } }
    if (l === 1 && Y >= b1 - 8) { f1 += X; g1++; } else if (l === 2 && Y >= b2 - 8) { f2 += X; g2++; }
  }
  if (!g1 || !g2) return null;   /* 只看得到一條腿：不做 */
  const cx = c1 && c2 ? (s1 / c1 + s2 / c2) / 2 : (f1 / g1 + f2 / g2) / 2;
  const piv = cutY - tall * .05, a0 = Math.atan(((f2 / g2 - f1 / g1) / 2) / Math.max(1, foot - piv));
  const m = document.createElement('canvas'); m.width = W; m.height = Hh;
  const mc = m.getContext('2d'), md = mc.createImageData(W, Hh);
  for (let i = 0; i < N; i++) { const l = lab[i]; if (!l) continue; md.data[i * 4] = l === 1 ? 255 : 0; md.data[i * 4 + 1] = l === 2 ? 255 : 0; md.data[i * 4 + 3] = 255; }
  mc.putImageData(md, 0, 0);
  const mt = new CanvasTexture(m); mt.generateMipmaps = false; mt.minFilter = mt.magFilter = NearestFilter;
  const am = Math.abs(a0) < .25 ? .25 * (a0 < 0 ? -1 : 1) : a0;
  return { mask: mt, cx: cx / W, cut: 1 - cutY / Hh, piv: 1 - piv / Hh, foot: 1 - foot / Hh, asp: W / Hh, am };
}

/* 裝到立牌材質上（MeshBasicMaterial）；p.legU 是這個人的參數 */
export function legMat(mat, p) {
  const U = { uLeg: { value: [.5, 0, 0, 0] }, uAsp: { value: 1 }, uRot: { value: [0, 0] }, uMask: { value: null } }; p.legU = U; p.legC = null;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = 'uniform vec4 uLeg; uniform float uAsp; uniform vec2 uRot; uniform sampler2D uMask;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      #ifdef USE_MAP
      vec2 u0 = vMapUv; vec4 body = texture2D(map, u0); vec4 col = body;
      if (uLeg.y > uLeg.w + .005) {
        vec4 mk0 = texture2D(uMask, u0); body.a *= 1. - max(mk0.r, mk0.g); col = vec4(0.);
        vec2 P = vec2(u0.x * uAsp, 1. - u0.y), pv = vec2(uLeg.x * uAsp, 1. - uLeg.z), q = P - pv;
        float rmp = clamp((uLeg.y - u0.y) / (.35 * (uLeg.y - uLeg.w)), 0., 1.), w = .25 + .75 * rmp;
        for (int k = 0; k < 2; k++) {
          float a = -(k == 0 ? uRot.x : uRot.y) * w;
          vec2 s = vec2(cos(a) * q.x - sin(a) * q.y, sin(a) * q.x + cos(a) * q.y) + pv, us = vec2(s.x / uAsp, 1. - s.y);
          if (us.x < 0. || us.x > 1. || us.y < 0. || us.y > 1.) continue;
          vec4 m = texture2D(uMask, us); vec4 c = texture2D(map, us); c.a *= (k == 0 ? m.r : m.g);
          float oa = c.a + col.a * (1. - c.a); col.rgb = oa > 0. ? (c.rgb * c.a + col.rgb * col.a * (1. - c.a)) / oa : col.rgb; col.a = oa;
        }
        float ob = body.a + col.a * (1. - body.a); col.rgb = ob > 0. ? (body.rgb * body.a + col.rgb * col.a * (1. - body.a)) / ob : body.rgb; col.a = ob;
      }
      diffuseColor *= col;
      #endif`);
  };
  mat.customProgramCacheKey = () => 'legs1';
}

/* 圖載好後呼叫 */
export function legLoad(p, img, src) {
  if (!p.legU) return; const C = legCut(img, src); p.legC = C;
  const U = p.legU;
  if (!C) { U.uLeg.value = [.5, 0, 0, 0]; return; }
  U.uLeg.value = [C.cx, C.cut, C.piv, C.foot]; U.uAsp.value = C.asp; U.uMask.value = C.mask;
}

/* 每一幀：走路時兩腿前後交錯（ph 每 2π 走兩步，兩腳併攏時身體最高，配合原本的上下晃） */
export function legTick(p, walk) {
  if (!p.legU) return; const C = p.legC;
  const f = C && walk ? -(C.am * Math.cos(p.ph) - C.am) : 0; const r = p.legU.uRot.value; r[0] = -f; r[1] = f;
}
