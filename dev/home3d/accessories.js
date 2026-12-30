import { TorusGeometry, BoxGeometry } from 'three';
// 在融合前掛到既有關節。頭部沿用 Portrait 的模型座標，其餘跟隨身體骨架。
export function accessories({ node, mesh, puff, band, line }, p, c) {
  const head = node('Head'),
    sp = node('spine'),
    gold = '#edb456',
    cream = '#fff0cc',
    red = '#ac4558',
    leather = '#834e34',
    pine = '#38766b';
  const box = (joint, col, x, y, z, w, h, d) => mesh(joint, new BoxGeometry(w, h, d), col, x, y, z);
  if (p.hat === 'beret') {
    band(head, '#7d3445', 99, 39, 148, 158, 1.02);
    puff(head, red, -10, 139, -5, 166, 64, 158).rotation.z = 0.13;
    puff(head, '#78384b', -21, 200, -6, 10, 10, 10);
  } else if (p.hat === 'straw') {
    band(head, '#ecc27e', 88, 15, 204, 206);
    band(head, '#ebbd78', 130, 84, 117, 150);
    puff(head, '#f3ce91', 0, 168, 0, 119, 24, 119);
    band(head, pine, 105, 21, 143, 152);
  }
  if (p.glasses) {
    const col = p.glasses === 'round' ? '#774331' : '#646879';
    for (const q of [-1, 1]) {
      const ring = mesh(head, new TorusGeometry(42, p.glasses === 'round' ? 3.8 : 2.6, 7, 36), col, q * 55, -54, 137);
      ring.scale.y = p.glasses === 'round' ? 0.92 : 0.73;
      line(
        head,
        col,
        [
          [q * 96, -50, 137],
          [q * 122, -46, 89],
          [q * 130, -48, 43],
        ],
        2.7,
      );
    }
    line(
      head,
      col,
      [
        [-14, -51, 137],
        [0, -46, 142],
        [14, -51, 137],
      ],
      3,
    );
  }
  if (p.pin) {
    if (p.pin === 'bow') for (const q of [-1, 1]) puff(head, red, 99 + q * 16, 19, 133, 19, 14, 9).rotation.z = q * 0.35;
    else
      for (let i = 0; i < 6; i++)
        puff(head, cream, 99 + 14 * Math.sin(i * 1.047), 19 + 14 * Math.cos(i * 1.047), 133, 10, 10, 8);
    puff(head, gold, 99, 19, 142, 9, 9, 6);
  }
  if (p.ears)
    for (const q of [-1, 1]) {
      puff(head, gold, q * 132, -83, 59, 6, 6, 6);
      puff(head, p.ears === 'drops' ? '#49aea2' : cream, q * 132, -94, 59, 8, p.ears === 'drops' ? 13 : 8, 8);
    }
  if (p.neck) {
    const path = [
      [-0.17, 0.63, 0.18],
      [0, 0.37, 0.246],
      [0.17, 0.63, 0.18],
    ];
    line(sp, gold, path, 0.009);
    if (p.neck === 'beads')
      for (let i = -6; i <= 6; i++)
        puff(sp, cream, i * 0.026, 0.37 + 0.006 * i * i, 0.246 - 0.002 * i * i, 0.021, 0.021, 0.021);
    else puff(sp, gold, 0, 0.353, 0.25, 0.05, 0.063, 0.02);
  }
  if (p.scarf) {
    const col = p.scarf === 'mint' ? '#58a899' : '#ba4543';
    puff(sp, col, 0, 0.625, 0.018, 0.264, 0.094, 0.249);
    const tag = box(sp, col, 0.123, 0.495, 0.246, 0.132, 0.29, 0.051);
    tag.rotation.z = 0.18;
    for (let i = 0; i < 2; i++)
      box(sp, cream, 0.103 + i * 0.007, 0.395 + i * 0.037, 0.274, 0.133, 0.016, 0.009).rotation.z = 0.18;
  }
  if (p.bag) {
    const pack = p.bag === 'pack',
      tote = p.bag === 'tote',
      cross = p.bag === 'satchel';
    const joint = tote ? node('leftLowerArm') : sp,
      col = pack ? pine : tote ? cream : cross ? '#ba7543' : red;
    const x = pack ? 0 : tote ? 0.14 : 0.32,
      y = pack ? 0.24 : tote ? -0.795 : 0.035,
      z = pack ? -0.31 : tote ? 0.05 : 0.202,
      w = pack ? 0.48 : tote ? 0.4 : 0.31,
      h = pack ? 0.53 : tote ? 0.36 : 0.26;
    if (pack)
      for (const q of [-1, 1])
        line(
          sp,
          leather,
          [
            [q * 0.17, 0.25, -0.27],
            [q * 0.218, 0.65, 0],
            [q * 0.21, 0.45, 0.189],
            [q * 0.28, 0.12, 0.13],
            [q * 0.22, 0.09, -0.24],
          ],
          0.027,
        );
    else if (tote) {
      for (const q of [-1, 1])
        line(
          joint,
          leather,
          [
            [x - 0.115, y + 0.15, z + q * 0.07],
            [x - 0.115, y + 0.32, z + q * 0.05],
            [0.043, -0.37, 0.025],
            [x + 0.095, y + 0.32, z + q * 0.05],
            [x + 0.115, y + 0.15, z + q * 0.07],
          ],
          0.019,
        );
    } else
      line(
        sp,
        leather,
        [
          [cross ? -0.212 : 0.223, 0.62, 0.108],
          [cross ? -0.02 : 0.254, 0.36, 0.272],
          [x, 0.115, z + 0.054],
        ],
        0.024,
      );
    box(joint, col, x, y, z, w, h, 0.15);
    if (tote) {
      box(joint, pine, x, y - h * 0.4, z, w + 0.005, h * 0.2, 0.154);
      box(joint, leather, x, y + h * 0.49, z, w + 0.006, 0.024, 0.154);
      for (const q of [-1, 1]) box(joint, leather, x + q * 0.115, y + 0.1, z + 0.078, 0.032, 0.15, 0.014);
    } else {
      puff(joint, col, x, y + h * 0.44, z, w * 0.502, h * 0.23, 0.078);
      box(joint, pack ? '#65a795' : leather, x, y - 0.035, z + (pack ? -0.09 : 0.087), w * 0.79, h * 0.46, 0.044);
      puff(joint, gold, x, y, z + (pack ? -0.12 : 0.12), 0.025, 0.025, 0.014);
    }
  }
  for (const side of ['left', 'right']) {
    const foot = node(side + 'Foot');
    if (p.shoe === 'boots') {
      band(foot, c.shoe || leather, 0.061, 0.268, 0.132, 0.146, 1.08);
      band(foot, cream, 0.183, 0.054, 0.145, 0.145, 1.06);
      puff(foot, c.shoe || leather, 0, -0.092, 0.056, 0.152, 0.129, 0.23);
    } else if (p.shoe === 'sneakers') {
      puff(foot, c.shoe || pine, 0, -0.092, 0.056, 0.152, 0.129, 0.23);
      puff(foot, cream, 0, -0.105, 0.208, 0.135, 0.095, 0.084);
      for (const dz of [0.05, 0.1, 0.15]) box(foot, cream, 0, 0.031 - dz * 0.174, dz, 0.172, 0.018, 0.022);
    }
  }
  if (p.top === 'varsity') {
    for (const q of [-1, 1])
      line(
        sp,
        cream,
        [
          [q * 0.24, 0.55, 0.15],
          [q * 0.185, 0.46, 0.189],
          [q * 0.135, 0.417, 0.211],
        ],
        0.018,
      );
    puff(sp, gold, 0.147, 0.31, 0.21, 0.069, 0.069, 0.016);
    band(sp, cream, -0.13, 0.024, 0.347, 0.347, 0.716);
  }
  if (p.top === 'sweater') {
    for (let i = -2; i <= 2; i++)
      for (let j = 0; j < 4; j++)
        box(sp, cream, i * 0.108, 0.303, 0.24 - i * i * 0.014, 0.018, 0.111, 0.018).rotation.z = (j * Math.PI) / 4;
  }
  for (const side of ['left', 'right']) {
    const leg = node(side + 'UpperLeg');
    if (p.bot === 'patch') {
      box(leg, side === 'left' ? '#819bb1' : '#a3704e', 0, -0.35, 0.175, 0.16, 0.146, 0.02);
      for (const q of [-1, 1])
        for (let i = -1; i <= 1; i++) box(leg, cream, i * 0.046, -0.35 + q * 0.055, 0.187, 0.026, 0.009, 0.005);
    }
  }
}
