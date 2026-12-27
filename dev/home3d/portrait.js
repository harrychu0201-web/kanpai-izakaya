import { CanvasTexture, SRGBColorSpace } from 'three';

// 兩張 Portrait 的 UV 座標相同，原圖由下往上。先分出眼、眉、嘴，再合成一張貼圖。
function layer(w = 800, h = w) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el.getContext('2d', { willReadFrequently: true });
}
function source(map) {
  const ctx = layer();
  ctx.drawImage(map.image, 0, 0, 800, 800);
  return ctx;
}
export function portrait(map, eyes, { f, c }) {
  const ctx = source(map),
    eye = eyes === map ? ctx : source(eyes);
  const rgb = c.eye
    ?.slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16));
  function feature(src, x, y, w, h, dx, dy, sx, sy, angle, iris = false) {
    const temp = layer(w, h),
      pic = src.getImageData(x, y, w, h),
      data = pic.data;
    // 用上下緣的膚色補回被移走的五官，保留外圍原有的腮紅。
    const bg = ctx.getImageData(x, y, w, h),
      px = bg.data;
    for (let i = 0; i < w; i++) {
      const a = i * 4,
        b = ((h - 1) * w + i) * 4;
      for (let j = 0; j < h; j++) {
        const k = (j * w + i) * 4,
          t = j / (h - 1),
          edge = Math.min(1, i / 6, (w - 1 - i) / 6, j / 6, (h - 1 - j) / 6);
        for (let n = 0; n < 3; n++) px[k + n] += edge * (px[a + n] * (1 - t) + px[b + n] * t - px[k + n]);
        data[k + 3] = Math.round(255 * edge);
        if (iris && rgb) {
          const rx = (i - w / 2) / 51,
            ry = (j - h / 2 + 3) / 64;
          const mask = Math.max(0, Math.min(1, (1 - rx * rx - ry * ry) * 9));
          const l = (data[k] + data[k + 1] + data[k + 2]) / 765;
          const amount = mask * Math.min(1, (1 - l) * 3, l * 5);
          for (let n = 0; n < 3; n++)
            data[k + n] += amount * ((rgb[n] * 0.88 + 28) * Math.min(1.45, l * 2.35) - data[k + n]);
        }
      }
    }
    temp.putImageData(pic, 0, 0);
    ctx.putImageData(bg, x, y);
    ctx.save();
    ctx.translate(x + w / 2 + dx, y + h / 2 + dy);
    ctx.rotate(angle);
    ctx.scale(sx, sy);
    ctx.drawImage(temp.canvas, -w / 2, -h / 2);
    ctx.restore();
  }
  // 先取出全部來源，避免放大後覆寫相鄰圖層。
  const original = source(map);
  for (const q of [-1, 1]) {
    const cx = 373 + q * 119;
    feature(original, cx - 74, 369, 148, 49, 0, 6 * f.bh, 1 + 0.1 * f.bs, 1 + 0.18 * f.bt, q * 0.08 * f.ba);
    feature(
      eye === ctx ? original : eye,
      cx - 91,
      181,
      182,
      164,
      q * 6 * f.ed,
      5 * f.eh,
      1 + 0.07 * f.es,
      1 + 0.07 * f.es,
      q * 0.07 * f.ea,
      true,
    );
  }
  feature(original, 327, 120, 92, 55, 0, 5 * f.mh, 1 + 0.16 * f.ms, 1 + 0.16 * f.ms, 0);
  const texture = new CanvasTexture(ctx.canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.flipY = map.flipY;
  return texture;
}
