import { item } from './fashion.js';
import { accessories } from './accessories.js';
import * as T from 'three';
const hair = (o) => o.parent.name === 'Head' && !o.material.map && !(o.material.color.r > 0.7 && o.material.color.b < 0.7);
const upper = (o) => /^(spine|hips)$|Arm$/.test(o.parent.name) && o.name !== 'Throat';
const lower = (o) => /UpperLeg$/.test(o.parent.name);
const tops = ['hood', 'cardigan', 'sailor', 'knit'],
  bottoms = ['denim', 'wide', 'short', 'cargo', 'jeanSkirt', 'pleats', 'cuff', 'aline'];
export function wardrobe(m, d, { p, c }, id) {
  const node = (k) => m.getObjectByName(k),
    sp = node('spine'),
    hip = node('hips');
  const v = tops.indexOf(item(p.top)?.pattern || p.top),
    b = bottoms.indexOf(item(p.bot)?.pattern || p.bot);
  function change(test, choice, generated = false) {
    if (choice === id) return;
    const parts = (a) => {
      const list = [];
      a.traverse((o) => {
        if (o.isMesh && test(o)) list.push(o);
      });
      return list;
    };
    parts(m).forEach((o) => o.removeFromParent());
    if (!generated) for (const o of parts(d)) node(o.parent.name).add(o);
  }
  change(hair, p.hair);
  change(upper, p.top, v >= 0);
  change(lower, p.bot, b >= 0);
  // 原有圍裙、背心下襬和新裙子共用腰線，換下身時讓出空間。
  if (b >= 0) {
    for (const o of [...hip.children]) if (o.isMesh && /^(Apron|Petal|Seal)/.test(o.name)) o.removeFromParent();
    if (b >= 4 && b !== 6) sp.children.find((o) => o.name === 'part36')?.removeFromParent();
  }
  // GLB 原材質與頂點色是共用的，只在副本上調色。
  m.traverse((o) => {
    if (!o.isMesh || o.material.map || o.material.name === 'Skin') return;
    const color = o.material.color,
      k = hair(o)
        ? 'hair'
        : upper(o) && color.r < 0.15
          ? 'top'
          : lower(o)
            ? 'bot'
            : o.material.name === 'Shoes'
              ? 'shoe'
              : null;
    if (!k || !c[k]) return;
    o.material = o.material.clone();
    if (k === 'hair') o.userData.hair = true;
    const target = new T.Color(c[k]),
      a = o.geometry.attributes.color;
    if (k === 'hair' && a) {
      o.geometry = o.geometry.clone();
      const attr = o.geometry.attributes.color;
      for (let i = 0; i < a.count; i++) {
        let l = a.getX(i) * 0.3 + a.getY(i) * 0.6 + a.getZ(i) * 0.1;
        const col = target
          .clone()
          .multiplyScalar(Math.min(1.45, Math.sqrt(l / 0.05)))
          .lerp(new T.Color(1, 0.86, 0.74), Math.min(0.35, l * 0.38));
        attr.setXYZ(i, col.r, col.g, col.b);
      }
    } else o.material.color.copy(target).multiplyScalar(k === 'top' && /collar|Obi|Sash|Knot/.test(o.name) ? 1.38 : 1);
  });

  const fabrics = [
    ['#ba5343', '#f6dfbb', '#e9b150', '#425a76', '#7896a6'],
    ['#568878', '#f7e9cf', '#dfaa56', '#86553f', '#b37c56'],
    ['#425b87', '#fff0d9', '#bd5145', '#b88a58', '#deb884'],
    ['#d99643', '#f6deb5', '#9c4e3b', '#45615b', '#779487'],
  ];
  let [top, base, accent] = fabrics[Math.max(0, v)];
  let [, , , pant, hem] = fabrics[Math.max(0, b) % 4];
  top = c.top || (p.top === 'varsity' ? '#455986' : p.top === 'sweater' ? '#aa4552' : top);
  pant = c.bot || (p.bot === 'tennis' ? '#f8e7ba' : pant);
  const shade = (c, f) => new T.Color(c).multiplyScalar(f);
  if (c.bot) hem = shade(pant, 1.48);

  function mesh(n, g, c, x, y, z) {
    let mat = new T.MeshStandardMaterial({ color: c === 'skin' ? 0xffffff : c });
    if (c === 'skin') {
      mat.name = 'Skin';
      mat.color.setRGB(1, 0.74, 0.64);
    }
    let o = new T.Mesh(g, mat);
    o.position.set(x, y, z);
    n.add(o);
    return o;
  }
  function puff(n, c, x, y, z, a, b, d) {
    let o = mesh(n, new T.SphereGeometry(1, 14, 9), c, x, y, z);
    o.scale.set(a, b, d);
    return o;
  }
  function band(n, c, y, h, a, b, d = 1, x = 0, z = 0) {
    let o = mesh(n, new T.CylinderGeometry(a, b, h, 24), c, x, y, z);
    o.scale.z = d;
    return o;
  }
  function line(n, c, pts, r) {
    mesh(n, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 12, r, 5), c, 0, 0, 0);
  }
  // 帽簷內的髮束收進帽冠，避免帽帶露出頭髮。
  if (p.hat)
    for (const o of node('Head').children) {
      if (!o.isMesh || o.material.map) continue;
      o.geometry = o.geometry.clone();
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const y = a.getY(i);
        if (y < 86) continue;
        const t = Math.min(1, (y - 86) / 15);
        a.setXYZ(i, a.getX(i) * (1 - 0.25 * t), 86 + 0.6 * (y - 86), a.getZ(i) * (1 - 0.29 * t));
      }
      o.geometry.computeVertexNormals();
    }
  accessories({ node, mesh, puff, band, line }, p, c);
  if (v < 0 && b < 0) return;
  const tee = v === 2,
    coat = v === 1,
    hood = v === 0,
    main = tee ? base : top;
  if (v >= 0) {
    band(sp, main, 0.233, 0.79, 0.303, 0.338, 0.7);
    puff(sp, main, 0, 0.57, 0, 0.325, 0.12, 0.209);
    band(sp, top, -0.147, 0.092, 0.342, 0.338, 0.71);
    band(sp, hood ? top : base, 0.664, 0.077, 0.145, 0.166, 0.85);
    if (hood) {
      puff(sp, top, 0, 0.494, -0.184, 0.282, 0.222, 0.126);
      line(
        sp,
        shade(top, 0.76),
        [
          [-0.228, 0.625, -0.23],
          [0, 0.553, -0.307],
          [0.228, 0.625, -0.23],
        ],
        0.017,
      );
      puff(sp, top, 0, 0.65, -0.105, 0.27, 0.084, 0.156);
      puff(sp, shade(top, 0.76), 0, 0.005, 0.217, 0.215, 0.108, 0.028);
    }
    if (tee) for (let y of [0.39, 0.26, 0.13, 0]) band(sp, top, y, 0.055, 0.343 - y * 0.045, 0.345 - y * 0.045, 0.705);
    if (coat) {
      band(sp, shade(top, 0.62), 0.225, 0.76, 0.018, 0.018, 0.6, 0, 0.226);
      for (let i = 0; i < 4; i++) puff(sp, accent, 0, 0.4 - i * 0.144, 0.241, 0.03, 0.03, 0.019);
    }
    if (v === 3) {
      puff(sp, top, 0, 0.657, 0, 0.166, 0.09, 0.15);
      for (let i = 0; i < 5; i++) band(sp, shade(top, 1.3), 0.33 - i * 0.035, 0.012, 0.336, 0.336, 0.69);
    }
  }
  for (let side of ['left', 'right']) {
    let q = side === 'left' ? 1 : -1,
      u = node(side + 'UpperArm'),
      l = node(side + 'LowerArm'),
      th = node(side + 'UpperLeg'),
      sh = node(side + 'LowerLeg');
    if (v >= 0) {
      if (hood) {
        line(
          sp,
          base,
          [
            [q * 0.137, 0.074, 0.239],
            [q * 0.163, 0.021, 0.237],
            [q * 0.198, -0.024, 0.23],
          ],
          0.006,
        );
        line(
          sp,
          base,
          [
            [q * 0.073, 0.671, 0.123],
            [q * 0.081, 0.552, 0.21],
            [q * 0.091, 0.408, 0.221],
          ],
          0.009,
        );
        puff(sp, accent, q * 0.091, 0.408, 0.221, 0.017, 0.029, 0.016);
      }
      if (coat) puff(sp, base, q * 0.083, 0.587, 0.175, 0.073, 0.104, 0.045).rotation.z = q * 0.52;
      if (tee) {
        line(
          sp,
          top,
          [
            [q * 0.14, 0.648, 0.115],
            [q * 0.122, 0.566, 0.181],
            [0, 0.455, 0.219],
          ],
          0.032,
        );
        puff(sp, accent, q * 0.052, 0.447, 0.24, 0.081, 0.04, 0.025).rotation.z = q * 0.54;
      }
      puff(u, p.top === 'varsity' ? base : main, 0, -0.056, 0, 0.113, 0.15, 0.118);
      band(u, main, -0.249, 0.362, 0.112, 0.12);
      puff(u, p.top === 'varsity' ? base : main, 0, -0.408, 0, 0.12, 0.1, 0.12);
      if (tee) {
        band(u, top, -0.383, 0.066, 0.123, 0.123);
        puff(l, 'skin', 0, -0.15, 0, 0.077, 0.213, 0.079);
      } else {
        puff(l, top, 0, -0.116, 0, 0.113, 0.215, 0.113);
        band(l, coat ? base : top, -0.268, 0.088, 0.095, 0.088);
        band(l, coat ? accent : base, -0.246, 0.018, 0.098, 0.098);
      }
    }
    if (b < 0) continue;
    if (b >= 4) {
      puff(th, 'skin', 0, -0.465, 0, 0.092, 0.15, 0.102);
      puff(th, pant, 0, -0.049, 0, 0.174, 0.217, 0.183);
      band(th, pant, -0.216, 0.34, 0.171, 0.152, 1.09);
      puff(th, pant, 0, -0.37, 0, 0.152, 0.097, 0.166);
      if (b === 6) band(th, hem, -0.352, 0.083, 0.169, 0.169, 1.12);
      continue;
    }
    let w = [0.153, 0.171, 0.16, 0.159][b];
    puff(th, pant, 0, -0.049, 0, 0.174, 0.217, 0.183);
    band(th, pant, -0.299, 0.452, 0.171, w, 1.09);
    puff(th, pant, 0, -0.49, 0, w, 0.118, w * 1.09);

    if (b === 2) {
      band(th, hem, -0.478, 0.086, 0.169, 0.169, 1.12);
    } else {
      let h = [0.23, 0.185, 0, 0.261][b],
        end = [0.14, 0.173, 0, 0.105][b];
      band(sh, pant, -h / 2, h, w, end, 1.09);
      band(sh, b === 3 ? pant : hem, -h, 0.069, end + 0.009, end + 0.009, 1.1);
      if (b === 3) {
        puff(th, hem, q * 0.124, -0.295, 0.082, 0.065, 0.118, 0.098);
        puff(th, pant, q * 0.135, -0.236, 0.091, 0.067, 0.049, 0.104);
      }
    }
  }
  if (b >= 0 || v >= 0) puff(hip, c.bot || (b < 0 ? '#372f36' : pant), 0, 0.126, 0, 0.342, 0.226, 0.207);
  if (p.top === 'varsity')
    for (const side of ['left', 'right']) band(node(side + 'UpperArm'), base, -0.247, 0.34, 0.117, 0.126);
  if (p.top === 'mei' && b >= 0) {
    // 原本長圍裙遮住的腰部需補上同色腰帶，走動時上衣和下身之間才不會露空。
    band(hip, c.top || '#453248', 0.327, 0.227, 0.307, 0.331, 0.704);
  }
  if (b >= 4 && b !== 6) {
    const len = b === 4 ? 0.76 : b === 5 ? 0.86 : 0.69;
    function skirt(t, h, c) {
      const g = new T.CylinderGeometry(0.334 + t * 0.16, 0.334 + (t + h) * 0.16, h * len, 96, 8, true);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i),
          k = t + h / 2 - pos.getY(i) / len,
          a = Math.atan2(z, x);
        const fold = (b === 5 ? 1 + 0.048 * Math.cos(16 * a) * k : 1) * (t ? 1.009 : 1);
        pos.setXYZ(i, x * fold * (b === 7 ? 1 - 0.12 * k : 1), pos.getY(i), z * (0.75 - 0.055 * k) * fold);
      }
      g.computeVertexNormals();
      mesh(hip, g, c, 0, 0.245 - (t + h / 2) * len, 0).name = 'Skirt';
    }
    skirt(0, 1, pant);
    skirt(0.89, 0.052, p.bot === 'tennis' ? '#38766b' : hem);
    if (p.bot === 'tennis') skirt(0.82, 0.03, '#38766b');
  }
}
