// 在 repo 根目錄執行。依賴 @gltf-transform/core、@gltf-transform/functions 4.5.1 與 meshoptimizer 1.3.0。
// 由已定案的主角產生共用路人模型，保留臉部 UV 及關節。換檔後同步 residents.js 的 files。
import {NodeIO} from '@gltf-transform/core';
import {simplify,weld,prune} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
await MeshoptSimplifier.ready;
for(const [key,file] of [['mei','mei-6d779be7'],['night','night-1d2c8720']]){
  const io=new NodeIO(), d=await io.read('img/av/'+file+'.glb');
  let i=0;
  for(const n of d.getRoot().listNodes()){
    const p=n.getMesh()?.listPrimitives()[0];
    if(!p)continue;
    const mat=p.getMaterial(),id=d.getRoot().listMaterials().indexOf(mat);
    if(!n.getName())n.setName('part'+id+'_'+i++);
    if(!mat.getBaseColorTexture())p.setAttribute('TEXCOORD_0',null);
  }
  await d.transform(weld(),simplify({simplifier:MeshoptSimplifier,ratio:.055,error:.025}),prune());
  const bytes=await io.writeBinary(d),hash=createHash('sha1').update(bytes).digest('hex').slice(0,8);
  const out='img/av/res-'+key+'-'+hash+'.glb';
  fs.writeFileSync(out,bytes);
  console.log(out);
}
