import { skinTint, tintPortrait } from './skinTone.js';
import { fitHead, chinLift } from './headProfile.js';
// 固定造型共用島上的身高與朝向規則。只在選用後載入，保留玩家自訂欄位。
import { wardrobe } from "./wardrobe.js";
import { portrait } from "./portrait.js";
import { Color, Box3, Vector3, Matrix4, Sphere, Skeleton, SkinnedMesh, MeshStandardMaterial, BufferGeometry, Float32BufferAttribute, Uint8BufferAttribute } from 'three';
import { makeGait } from './gait.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// 輕量版（tools/bake_looks.mjs 由 mei-6d779be7、night-1d2c8720 減面），不要改回原檔：手機一個人就比十個居民還重
const urls = { mei: 'img/av/look-mei-c2de4379.glb', night: 'img/av/look-night-7eb9ff08.glb' };
const cache = new Map();
export const isLook = id => id === 'mei' || id === 'night';

async function getScene(id) {
  if (!cache.has(id)) {
    cache.set(id, new GLTFLoader().loadAsync(urls[id]).then(g => g.scene)
      .catch(err => { cache.delete(id); throw err; }));
  }
  return (await cache.get(id)).clone(true);
}

/* 八九十塊零件併成一個網格：每個頂點記著跟哪個關節動，關節照舊直接轉，一個人只畫兩次（身體、臉）。形狀只算一次，之後共用 */
const JOINTS = ['hips', 'spine', 'Head', ...['left', 'right'].flatMap(s => ['UpperArm', 'LowerArm', 'UpperLeg', 'LowerLeg', 'Foot'].map(k => s + k))], fused = new Map();
function fuse(model, id, tint) {
  model.updateMatrixWorld(true);
  const bones = JOINTS.map(k => model.getObjectByName(k)), parts = [];
  model.traverse(o => { if (o.isMesh && !o.material.map) parts.push(o); });
  if (!fused.has(id)) {
    const apron = [], skirt = [];
    const P = [], N = [], C = [], S = [], W = [], I = [], v = new Vector3();
    for (const o of parts) {
      let b = 0; for (let a = o; a; a = a.parent) { const i = bones.indexOf(a); if (i >= 0) { b = i; break; } }
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld), { position: p, normal: n, color: k } = g.attributes, c = o.material.color.clone(), at = P.length / 3, flip = o.matrixWorld.determinant() < 0;
      if (o.parent.name==='hips' && /^(Apron|Petal|Seal)/.test(o.name))
        for(let i=0;i<p.count;i++) apron.push(at+i);
      if(o.name==='Skirt') for(let i=0;i<p.count;i++)skirt.push(at+i);
      const ear = !o.userData.hair && /^part\d+$/.test(o.name) && c.r > .7 && c.b < .7 && bones[b].name === 'Head';
      if (ear || o.material.name === 'Skin') c.multiply(tint);
      for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); v.fromBufferAttribute(n, i).normalize(); N.push(v.x, v.y, v.z); C.push(c.r * (k ? k.getX(i) : 1), c.g * (k ? k.getY(i) : 1), c.b * (k ? k.getZ(i) : 1)); S.push(b, 0, 0, 0); W.push(255, 0, 0, 0); }
      const x = g.index.array; for (let i = 0; i < x.length; i += 3) I.push(at + x[i], at + x[flip ? i + 2 : i + 1], at + x[flip ? i + 1 : i + 2]);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('normal', new Float32BufferAttribute(N, 3)); g.setAttribute('color', new Float32BufferAttribute(C, 3));
    g.setAttribute('skinIndex', new Uint8BufferAttribute(S, 4)); g.setAttribute('skinWeight', new Uint8BufferAttribute(W, 4, true)); g.setIndex(I); // 坐下時用同一個網格的變形目標，不能改到同款站立角色的頂點。
    if(apron.length||skirt.length){
      const seat=g.attributes.position.clone(), unit=.46;
      for(const i of apron){
        const x=seat.getX(i)/unit,y=seat.getY(i)/unit,z=seat.getZ(i)/unit;
        const a=Math.max(0,Math.min(1,(1.43-y)/.32)), d=Math.max(0,1.12-y);
        seat.setXYZ(i,unit*x*(1+.06*a),unit*(y*(1-a)+(1.075+z*1.08-d*.13)*a),unit*(z*(1-a)+(.235+d*1.06+z*.2)*a));
      }
      if(apron.length){
        // 長褲坐下時收進圍裙，褲管仍跟著膝關節。
        for(let i=0;i<seat.count;i++){
          if(!JOINTS[S[i*4]].endsWith('UpperLeg'))continue;
          const y=seat.getY(i)/unit;
          if(y<.92)seat.setY(i,unit*(.92+(y-.92)*.77));
        }
      }
      for(const i of skirt){
        const y=seat.getY(i)/unit,z=seat.getZ(i)/unit,t=1.285-y;
        const w=Math.max(0,Math.min(1,(z+.12)/.24)),h=Math.min(1,t*6);
        const front=Math.min(.72,.24+t*.82),lift=1.33-.08*t-Math.max(0,t-.54)*1.32;
        seat.setY(i,unit*(y*(1-h)+h*((.935-.06*t)*(1-w)+w*lift)));
        seat.setZ(i,unit*(z*(1-h)+h*(front*w+(.18*t-.18)*(1-w)+.14*z)));
      }
      g.morphAttributes.position=[seat];
    }
    g.computeBoundingSphere(); fused.set(id, g);
  }
  const geo = fused.get(id), skin = new SkinnedMesh(geo, new MeshStandardMaterial({ vertexColors: true, roughness: .85, metalness: 0, side: 2 })), inv = new Matrix4().copy(model.matrixWorld).invert();
  for (const o of parts) o.parent.remove(o);
  model.add(skin); skin.applyMatrix4(inv); skin.updateMatrixWorld(true); skin.bind(new Skeleton(bones), new Matrix4());
  skin.boundingSphere = new Sphere(geo.boundingSphere.center.clone(), geo.boundingSphere.radius * 1.5);
  return skin;
}

/* 腳掌前後多長：量小腿以下的零件 */
function legSize(thigh, sole, id, shin) { const g = fused.get(id), p = g.attributes.position, k = g.attributes.skinIndex, ok = ['leftLowerLeg', 'leftFoot'].map(n => JOINTS.indexOf(n)), z = shin.getWorldPosition(new Vector3()).z; let a = 1e9, b = -1e9;
  for (let i = 0; i < p.count; i++) if (ok.includes(k.getX(i))) { a = Math.min(a, p.getZ(i)); b = Math.max(b, p.getZ(i)); } return { thigh, sole, toe: (b - z) * .8, heel: (a - z) * .8 }; }

export async function dress(A, body, mats) {
  const {look,wear}=A.av, {p,c,f}=wear;
  const model=await getScene(look);
  const donor=Object.values(p).some(k=>isLook(k)&&k!==look) ? await getScene(look==='mei'?'night':'mei') : null;
  if (A.disposed) return A;
  const materials = new Map();
  const tint=c.skin?new Color(c.skin).multiply(new Color(1,1/.74,1/.64)):skinTint(look);
  const id=JSON.stringify([look,p,c.hair,c.top,c.bot,c.shoe,c.skin]);
  const face=model.getObjectByName('Portrait');
  const eyes=p.face===look?face:donor.getObjectByName('Portrait');
  const redraw=p.face!==look||c.eye||['es','ed','eh','ea','bs','bt','bh','ba','ms','mh'].some(k=>f[k]);
  const texture=redraw?portrait(face.material.map,eyes.material.map,wear):null;
  const cap=look==='mei'&&p.hair==='night';
  if(cap||f.ch){
    face.geometry=face.geometry.clone();
    const pos=face.geometry.attributes.position;
    for(let i=0;i<pos.count;i++){
      const y=pos.getY(i), jaw=Math.max(0,Math.min(1,(-y-40)/84));
      if(cap&&y>32)pos.setY(i,32+(y-32)*.78);
      if(jaw){pos.setX(i,pos.getX(i)*(1+.065*f.ch*jaw));pos.setY(i,y+2*f.ch*jaw*jaw)}
    }
    face.geometry.computeVertexNormals();
  }
  if(!fused.has(id))wardrobe(model,donor,wear,look);
  const skin=fuse(model,id,tint),geo=skin.geometry;
  geo.userData.users=(geo.userData.users||0)+1;
  A.release=()=>{
    A.release=null;
    texture?.dispose();
    if(cap||f.ch)face.geometry.dispose();
    skin.skeleton.dispose();
    if(!--geo.userData.users){fused.delete(id);geo.dispose()}
  };
  model.traverse(obj => {
    if (!obj.isMesh) return;
    const src = obj.material;
    if (!materials.has(src)) {
      const copy = src.clone();
      if (copy.map) {
        if(texture) copy.map=texture;
        copy.onBeforeCompile = shader => tintPortrait(shader,tint);
      }
      copy.userData.wasT = copy.transparent;
      copy.userData.dw = copy.depthWrite;
      mats.push(copy);
      materials.set(src, copy);
    }
    obj.material = materials.get(src);
  });
  const node = key => model.getObjectByName(key);
  const hips = node('hips'), spine = node('spine'), head = node('Head');
  const limbs = ['left','right'].map((side,i) => ({
    sign: i ? -1 : 1, arm: node(side+'UpperArm'), elbow: node(side+'LowerArm'),
    leg: node(side+'UpperLeg'), knee: node(side+'LowerLeg'), foot: node(side+'Foot')
  }));
  const bounds = new Box3().setFromObject(model, true);
  const Y = key => node(key).getWorldPosition(new Vector3()).y;   // 趁還沒放大就量，用模型自己的單位
  const legs = legSize(Y('leftUpperLeg') - Y('leftLowerLeg'), Y('leftLowerLeg') - bounds.min.y, id, node('leftLowerLeg'));
  const scale = (1+.035*f.ht) / (.9 * (bounds.max.y - bounds.min.y));
  A.hipH = (hips.getWorldPosition(new Vector3()).y - bounds.min.y) * scale;
  const width=1+.06*f.bw;
  body.scale.set(scale*width,scale,scale*width);
  head.scale.x*=(1+.035*f.fw)/width;
  head.scale.z/=width;
  body.position.y = -bounds.min.y * scale;
  body.add(model);
  fitHead(head, .073, .042);
  A.mat.transparent = A.mat.transparent;
  A.mat.opacity = A.mat.opacity;
  const base = body.position.y, gait = makeGait({ ...legs, unit: scale });
  // 這兩個模型的手臂垂在身側，肘膝各自有轉軸。
  A.update = (moving, phase, t, pose = {}) => {
    if(skin.morphTargetInfluences)skin.morphTargetInfluences[0]=pose.sit?1:0;
    const rest = pose.sit || pose.lie, g = gait(moving, pose.d, t, rest, pose);
    const breath = Math.sin(t * 2.1);
    limbs.forEach(({ sign, arm, elbow, leg, knee, foot }, i) => {
      const a = g.arms[i];
      const wv = (pose.waveL ? !i : i) && pose.wave > 0 && !pose.lie ? Math.min(1, (1.7 - pose.wave) * 6, pose.wave * 5) : 0;
      arm.rotation.set(pose.sit ? -.56 : pose.can && !i ? -1.05 : -a.f, 0, sign * (pose.sit ? .35 : rest ? .26 : .11 + a.out + .018 * breath), 'ZXY');
      elbow.rotation.x = pose.sit ? -.46 : pose.can && !i ? -.16 * g.k : -g.k * (.25 + .35 * Math.max(0, a.f));
      elbow.rotation.z = 0; if (wv) { arm.rotation.x *= 1 - wv; arm.rotation.z += (sign * 2.35 - arm.rotation.z) * wv; elbow.rotation.x *= 1 - wv; elbow.rotation.z = sign * wv * (.35 + .42 * Math.sin(t * 13)); }   /* 揮手 */
      leg.rotation.x = pose.sit ? -1.48 : -g.legs[i].f;
      knee.rotation.x = pose.sit ? pose.low ? .12 : 1.48 : g.legs[i].knee;
      foot.rotation.x = 0;
    });
    // 只轉脊椎，讓肩膀略微帶頭，保留原本的跑步和跳躍姿勢。
    const walkTilt = .08 * g.k * (1 - g.run) * (1 - (pose.air || 0));
    spine.rotation.set(walkTilt + g.k * .03 + .008 * breath, g.twist, 0);
    head.rotation.set(pose.sleep ? .16 : .012 * breath - chinLift - walkTilt * .45, -g.twist * .5, g.roll);
    body.rotation.set(rest ? 0 : g.lean, 0, g.sway);
    body.position.set(g.side, base - g.drop, 0);
    if(pose.climb){
      const beat=Math.sin(pose.grip),lean=Math.max(.09,Math.min(.43,1.35-(pose.incline||1.12)));
      body.rotation.set(lean,0,.048*beat);body.position.set(.039*beat,base+.019*Math.cos(2*pose.grip),-.065);
      spine.rotation.set(.19,0,.05*beat);head.rotation.set(-.32-lean-chinLift,.07*beat,0);
      limbs.forEach(({sign,arm,elbow,leg,knee})=>{
        const reach=sign*Math.sin(pose.grip+.24);
        arm.rotation.set(-1.77-.62*reach,0,sign*.41,'XYZ');
        elbow.rotation.set(-.56+.33*reach,0,-sign*.21);
        leg.rotation.x=-.75+.53*reach;knee.rotation.x=.87-.53*reach;
      });
    }else if(pose.swim){
      const tilt=pose.dive ? .97 : 0, lean=pose.dive ? .18 : moving ? .58 : .13, pull=.5-.5*Math.cos(pose.stroke);
      body.rotation.set(tilt,0,0); body.position.set(0,base+.26*tilt,-.52*tilt);
      spine.rotation.set(lean,0,.05*Math.sin(pose.stroke));
      head.rotation.set(-lean-.63*tilt-chinLift,0,0);
      limbs.forEach(({sign,arm,elbow,leg,knee})=>{
        const kick=sign*Math.sin(2*pose.stroke);
        const sweep=pose.dive?.5-.5*Math.cos(pose.stroke+sign*.65):pull;
        arm.rotation.set(-1.6+1.21*sweep,0,sign*(.22+1.1*sweep),'XYZ');
        elbow.rotation.set(-.16-.85*sweep,0,-sign*.52*sweep);
        leg.rotation.x=.8*lean+.34*kick;
        knee.rotation.x=.32-.26*kick;
      });
    }
  };
  A.ok = true;
  return A;
}
