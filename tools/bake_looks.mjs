// 主角造型（小美、小夜）的輕量版：原檔 10 萬～17 萬面，手機一個人就比十個居民還重。
// 在 repo 根目錄執行：NODE_PATH 指到裝了 @gltf-transform/core、@gltf-transform/functions 4.5.1、meshoptimizer 1.3.0 的 node_modules。
// 保留臉部貼圖、髮絲的頂點色和關節名稱；換檔後同步 dev/home3d/islandLooks.js 的 urls。原檔留著，要重烘用。
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
const need = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/x.js' : import.meta.url), load = async n => import(need.resolve(n));
const { NodeIO } = await load('@gltf-transform/core'), { simplify, weld, prune } = await load('@gltf-transform/functions'), { MeshoptSimplifier } = await load('meshoptimizer');
await MeshoptSimplifier.ready;
for (const [key, file, ratio] of [['mei', 'mei-6d779be7', .2], ['night', 'night-1d2c8720', .34]]) {
  const d = await new NodeIO().read('img/av/' + file + '.glb'), root = d.getRoot(); let i = 0;
  for (const n of root.listNodes()) { const p = n.getMesh()?.listPrimitives()[0]; if (!p) continue; if (!n.getName()) n.setName('part' + i++); if (!p.getMaterial().getBaseColorTexture()) p.setAttribute('TEXCOORD_0', null); }
  await d.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio, error: .006 }), prune());
  const b = await new NodeIO().writeBinary(d), h = createHash('sha1').update(b).digest('hex').slice(0, 8), out = `img/av/look-${key}-${h}.glb`; fs.writeFileSync(out, b);
  console.log(out, b.length, root.listMeshes().reduce((a, m) => a + m.listPrimitives()[0].getIndices().getCount() / 3, 0));
}
