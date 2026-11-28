// 把 VRM 的網格減面（頭髮、身體、衣服），讓手機上同時有好幾個 3D 角色也跑得動（2026/11/29）。
// 只改三角形的索引（頂點、骨架權重、貼圖座標都不動），有表情 morph 的臉不減。
// 用法：node tools/vrm_simplify.mjs in.vrm out.vrm   （要先 npm i meshoptimizer，NODE_PATH 指到那個 node_modules）
// 之後再跑 tools/vrm_slim.py 壓貼圖、清掉沒用到的資料。
import fs from 'fs';
import { MeshoptSimplifier as MS } from 'meshoptimizer';

const [src, dst] = process.argv.slice(2);
const RATIO = { HAIR: .35, SKIN: .5, CLOTH: .55 };   // 依材質名稱結尾決定留多少三角形
const b = fs.readFileSync(src);
const jl = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + jl).toString('utf8'));
const p = 20 + jl, bl = b.readUInt32LE(p); let BIN = Buffer.from(b.subarray(p + 8, p + 8 + bl));
const CT = { 5121: [Uint8Array, 1], 5123: [Uint16Array, 2], 5125: [Uint32Array, 4], 5126: [Float32Array, 4] };
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
function read(ai) {
  const a = j.accessors[ai], v = j.bufferViews[a.bufferView], [T, sz] = CT[a.componentType], n = NC[a.type];
  const off = (v.byteOffset || 0) + (a.byteOffset || 0), stride = v.byteStride || sz * n, out = new T(a.count * n);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) { const o = off + i * stride + k * sz; out[i * n + k] = sz === 1 ? BIN.readUInt8(o) : sz === 2 ? BIN.readUInt16LE(o) : a.componentType === 5126 ? BIN.readFloatLE(o) : BIN.readUInt32LE(o); }
  return out;
}
await MS.ready;
let before = 0, after = 0;
for (const m of j.meshes) for (const pr of m.primitives) {
  if (pr.targets && pr.targets.length) continue;
  const name = (j.materials[pr.material] || {}).name || ''; const key = Object.keys(RATIO).find(k => name.toUpperCase().includes(k)); if (!key || pr.indices == null) continue;
  const idx = Uint32Array.from(read(pr.indices)), pos = read(pr.attributes.POSITION);
  if (idx.length < 3000) continue;
  const target = Math.floor(idx.length * RATIO[key] / 3) * 3;
  const [ni] = MS.simplify(idx, pos, 3, target, .02, []);
  before += idx.length / 3; after += ni.length / 3;
  while (BIN.length % 4) BIN = Buffer.concat([BIN, Buffer.alloc(1)]);
  const off = BIN.length; BIN = Buffer.concat([BIN, Buffer.from(ni.buffer, ni.byteOffset, ni.byteLength)]);
  j.bufferViews.push({ buffer: 0, byteOffset: off, byteLength: ni.byteLength, target: 34963 });
  j.accessors.push({ bufferView: j.bufferViews.length - 1, componentType: 5125, count: ni.length, type: 'SCALAR' });
  pr.indices = j.accessors.length - 1;
  console.log(`  ${name}: ${idx.length / 3} → ${ni.length / 3} 三角形`);
}
while (BIN.length % 4) BIN = Buffer.concat([BIN, Buffer.alloc(1)]);
j.buffers = [{ byteLength: BIN.length }];
let js = Buffer.from(JSON.stringify(j), 'utf8'); while (js.length % 4) js = Buffer.concat([js, Buffer.from(' ')]);
const head = Buffer.alloc(12); head.write('glTF', 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + js.length + 8 + BIN.length, 8);
const c1 = Buffer.alloc(8); c1.writeUInt32LE(js.length, 0); c1.write('JSON', 4);
const c2 = Buffer.alloc(8); c2.writeUInt32LE(BIN.length, 0); c2.write('BIN\0', 4);
fs.writeFileSync(dst, Buffer.concat([head, c1, js, c2, BIN]));
console.log(`減面：${before} → ${after} 三角形`);
