// 爆滿彩蛋（2026/12/14 使用者要求）：料一直加到爆 → 跳過煎翻刷醬，直接出一座料山 → 吐槽
// 爆點每一份不一樣（16～22 把；至少 16 是因為「冰箱清空燒」要能放 9 樣料）
import * as THREE from 'three';
import { L } from './i18n.js';

export const LIM_MIN = 16, LIM_MAX = 22, WARN = 4; // 爆點前 4 把開始警告
export const rollLimit = () => LIM_MIN + Math.floor(Math.random() * (LIM_MAX - LIM_MIN + 1));
export const handfuls = mix => Object.values(mix).reduce((a, b) => a + b, 0);

// 吐槽：看加最多的是哪一種；很雜（最多的不到三分之一）就用綜合台詞
const GUEST = {
  cab: '老闆，我點的不是生菜沙拉吧？', ten: '整座山都是炸麵衣？！', gin: '好紅！光看我就在流口水了', oni: '我是來吃大阪燒還是來吃蔥的？',
  ebi: '這是大阪燒？這是蝦子的聚會吧！', ika: '這麼多圈圈，魷魚全家都到了嗎？', tako: '章魚燒店走錯棚了喔？', corn: '這是爆米花的前身嗎！',
  chz: '起司多到我看不見盤子了！', mochi: '這麼多麻糬，我要嚼到打烊嗎？', kim: '光用看的舌頭就麻了！', mnt: '明太子不用錢嗎？！', mix: '麵糊表示：我只是個陪襯',
};
// 沒有客人時老闆自己吐槽
const SELF = {
  cab: '我是開大阪燒店，不是開菜園啊',
  ten: '天かす整包倒完了…',
  gin: '紅薑比麵糊還多，好紅啊',
  oni: '今天的蔥，一次用完了',
  ebi: '這不是大阪燒，是蝦子的聚會',
  ika: '魷魚全家都到齊了',
  tako: '章魚燒店看到會哭',
  corn: '再加熱就要變爆米花了',
  chz: '起司的本月預算沒了',
  mochi: '這一份要嚼到打烊',
  kim: '整間店都是泡菜味了',
  mnt: '明太子很貴耶…',
  mix: '麵糊呢？麵糊去哪了？',
};
const BOSS = ['我也不知道它怎麼長成這樣的…', '份量滿分，形狀請不要問', '碗比我先放棄了', '這份叫做誠意！'];
export function roast(mix) {
  const [k, n] = Object.entries(mix).sort((a, b) => b[1] - a[1])[0];
  const key = n / handfuls(mix) < 0.34 ? 'mix' : k;
  return { self: L(SELF[key]), guest: L(GUEST[key]), boss: L(BOSS[Math.floor(Math.random() * BOSS.length)]) };
}

export function createBoom({ scene, M, PGEO, PMAT, MIX }) {
  const root = new THREE.Group(); scene.add(root);
  const spill = {}; // 掉到桌上的料
  const R = Math.random, o = new THREE.Object3D(), col = new THREE.Color();
  function inst(k, n, parent) { const im = new THREE.InstancedMesh(PGEO[k], PMAT, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; parent.add(im); return im; }
  function put(im, j, x, y, z, s, tilt) { o.position.set(x, y, z); o.rotation.set((R() - .5) * tilt, R() * 6.3, (R() - .5) * tilt); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(j, o.matrix); im.setColorAt(j, col.setHSL(0, 0, 0.86 + R() * 0.14)); }
  // 快爆了：每加一把，有幾塊掉到碗旁邊
  function drop(k, cx, cz) {
    const S = spill[k] || (spill[k] = { im: inst(k, 40, root), n: 0 }); if (!S.n) S.im.count = 0;
    for (let i = 0; i < 3 && S.n < 40; i++) { const a = 0.4 + R() * 2.4, d = 0.8 + R() * 0.25; put(S.im, S.n++, cx + Math.cos(a) * d, 0.02, cz + Math.sin(a) * d, 1.1, 0.4); }
    S.im.count = S.n; S.im.instanceMatrix.needsUpdate = true; if (S.im.instanceColor) S.im.instanceColor.needsUpdate = true;
  }
  // 盤子上的料山：照玩家實際加的比例堆
  function mound(mix, x0, z0) {
    clear();
    const tex = M.tex(256, 256, (x, w, h) => { x.fillStyle = '#d9a050'; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { x.fillStyle = `rgba(${R() < .5 ? '150,80,25' : '95,45,15'},${.15 + R() * .4})`; x.beginPath(); x.arc(R() * w, R() * h, 1.5 + R() * 7, 0, 7); x.fill(); } });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(0.5, 0.5); tex.offset.set(0.5, 0.5);
    const sh = new THREE.Shape(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.283, r = 0.99 + 0.07 * Math.sin(a * 2 + 1) + 0.045 * Math.sin(a * 5 + 2) + 0.02 * Math.sin(a * 11), x = Math.cos(a) * r, y = Math.sin(a) * r * 0.82; i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
    const base = M.mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.035, bevelSegments: 4 }).rotateX(-Math.PI / 2), M.std(0xffffff, { map: tex, roughness: 0.45 })); base.position.set(x0, 0.04, z0); root.add(base);
    const heap = new THREE.Group(); root.add(heap);
    const T = handfuls(mix);
    for (const [k, c] of Object.entries(mix)) {
      const big = k === 'ebi' || k === 'ika' || k === 'tako', n = Math.max(8, Math.round((big ? 260 : 800) * c / T)), im = inst(k, n, heap);
      for (let j = 0; j < n; j++) { const a = R() * 6.283, d = Math.sqrt(R()), top = 1.25 * Math.pow(Math.max(0, 1 - d * d), 0.9), y = top * (j % 2 ? 0.8 + R() * 0.2 : R()); put(im, j, x0 + Math.cos(a) * d * 0.72, 0.1 + y, z0 + Math.sin(a) * d * 0.72, big ? 1.4 : 1.3, 1.6); }
      const out = inst(k, 7, root); for (let j = 0; j < 7; j++) { const a = R() * 6.283, d = 1.02 + R() * 0.33; put(out, j, x0 + Math.cos(a) * d, 0.07, z0 + Math.sin(a) * d, 1.15, 0.4); }
    }
    return heap;
  }
  function clear() {
    for (let i = root.children.length - 1; i >= 0; i--) { const c = root.children[i]; root.remove(c); c.traverse(m => { if (m.isInstancedMesh) m.dispose(); else if (m.isMesh) { m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); }
    for (const k in spill) delete spill[k];
  }
  return { drop, mound, clear };
}
