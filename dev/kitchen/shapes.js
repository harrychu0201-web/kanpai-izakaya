/* 招牌菜試玩廚房：食材的 3D 長相（2026-12-17）
   做法：315 種食材分成約 90 種「造型」（data.js 的 arch），每種造型照真實構造用程式捏出來：
   - 肉塊：瘦肉＋白色脂肪層（五花是一層層、牛排外圈有油花、肋排帶骨頭）
   - 魚片：肉色帶白色肌理線，一面是魚皮（銀灰／紅）
   - 蝦：一節一節的殼、尾扇、觸鬚；蟹：殼＋兩隻螯＋腳
   - 圓的蔬果用側面輪廓轉出來（LatheGeometry），切開的面是果肉顏色（副色）
   - 葉菜是起伏的薄片、有葉脈顏色；菇有傘和柄
   顏色放在頂點上，加一點雜訊色差；生熟、焦色、裹粉由 src.js 的材質處理（不換模型）。
   切法：每劃一刀升一級：整個 → 對半 → 塊 → 片 → 絲 → 末。不同造型切出來的樣子不同（透抽切成圈、葉菜撕成片、蛋是打開）。
   不能切的（飯、麵、魚卵、豆子堆）劃了只會撥散。 */
import * as THREE from 'three';

export function createShapes(MD) {
  const { lathe, rbox, wobble, xf, fbm } = MD;
  const V3 = THREE.Vector3, TAU = Math.PI * 2;
  let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const rr = (a, b) => a + (b - a) * R();
  const C = h => new THREE.Color(h);
  const NI = g => (g.index ? g.toNonIndexed() : g);
  // 依位置上色（fn 回傳 Color），再加一點雜訊色差，看起來不像塑膠
  function paint(g, fn, vary = 0.08) {
    g = NI(g); const p = g.attributes.position, a = new Float32Array(p.count * 3), v = new V3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const c = fn(v, i).clone(); const k = 1 + (fbm(v.x * 31 + 3, v.z * 31 + v.y * 17) - 0.5) * 2 * vary; c.multiplyScalar(k); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
  }
  const solid = (g, h, vary) => { const c = C(h); return paint(g, () => c, vary); };
  function merge(list) {
    list = list.map(NI); let n = 0; list.forEach(g => { if (!g.attributes.normal) g.computeVertexNormals(); n += g.attributes.position.count; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let o = 0;
    list.forEach(g => { const c = g.attributes.position.count; pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); if (g.attributes.color) col.set(g.attributes.color.array, o * 3); else col.fill(1, o * 3, (o + c) * 3); o += c; });
    const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(pos, 3)); r.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); r.setAttribute('color', new THREE.BufferAttribute(col, 3)); return r;
  }
  // 雜訊凹凸（手作、天然的不規則）
  // amp：最多凸出／凹進原本大小的幾成（0.1＝一成）；sc：起伏的密度
  function bumpy(g, amp, sc, ph = 0) { g.computeBoundingBox(); const bb = g.boundingBox, c = bb.getCenter(new V3()); const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(c); const n = fbm(v.x * sc + ph + 50, v.z * sc + v.y * sc * 0.7 + ph + 50) - 0.5; v.multiplyScalar(1 + amp * n * 1.6).add(c); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
  const sph = (r, w = 14, h = 10) => new THREE.SphereGeometry(r, w, h);
  const cyl = (a, b, h, s = 14) => new THREE.CylinderGeometry(a, b, h, s);
  // 起伏的薄片（葉子、海苔、餅皮）：雙面
  function sheet(w, d, nx, ny, zfn, wfn) {
    const g = new THREE.PlaneGeometry(w, d, nx, ny), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i); if (wfn) { const t = y / d + 0.5; x *= wfn(t); } p.setXYZ(i, x, y, zfn ? zfn(x, y) : 0); }
    g.rotateX(-Math.PI / 2); g.computeVertexNormals(); const b = g.clone(); b.scale(1, -1, 1).translate(0, -0.004, 0); const ix = b.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } b.computeVertexNormals();
    return merge([g, b]);
  }
  // 沿曲線的管子（蝦身、香腸、麵條）
  const tube = (pts, r, seg = 24, rs = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))), seg, r, rs, false);
  const lerpC = (a, b, k) => C(a).lerp(C(b), k);

  // ---------- 每種造型的「整個」 ----------
  // 回傳 { g: 幾何, s: 大小（給切塊用）, inner: 切面顏色, flat: 是否扁平類, cut: 切法家族 }
  function whole(I) {
    const r0 = I.raw, a0 = I.acc || lerpC(I.raw, '#ffffff', 0.35).getHexString().replace(/^/, '#');
    sd = 7 + [...I.id].reduce((a, c) => a + c.charCodeAt(0), 0);
    if(I.arch==='steak'){
      // Flattened lobes, a tapered fat cap and fine intramuscular veins.
      const g=new THREE.SphereGeometry(1,96,56),p=g.attributes.position;
      const curve=(x,n)=>Math.sign(x)*Math.abs(x)**n;
      for(let i=0;i<p.count;i++){
        const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
        const x=.154*curve(a,.7)+.012*c;
        const z=.097*curve(c,.76)*(1-.26*a+.08*Math.sin(33*x))+.01*Math.sin(26*x);
        const y=.029*curve(b,.38)*(1+.1*Math.sin(43*x+9*z)+.07*Math.cos(62*z)+.045*Math.sin(x*219+z*67));
        p.setXYZ(i,x,y,z);
      }
      g.computeVertexNormals();
      return {g:paint(g,v=>{
        const x=v.x,z=v.z;
        const edge=z+.078-.028*Math.sin(x*17)-.006*Math.cos(x*66);
        const vein=Math.abs(Math.sin(x*65+z*42+Math.sin(64*z)*.75+Math.cos(115*x)*.25));
        const fat=edge<0?.92:vein<.115?.76:vein<.2?.32:.02;
        return lerpC(r0,'#ffe2be',fat).multiplyScalar(.81+.18*Math.sin(x*89+z*106));
      },.24),s:.19,inner:'#d27969',cut:'solid'};
    }
    if(I.id==='asparagus'){
      const parts=[];
      const stem=new THREE.CylinderGeometry(.011,.016,.255,16,24).rotateZ(-Math.PI/2);
      parts.push(paint(stem,v=>lerpC('#d4e885','#467523',.52+v.x*3).multiplyScalar(.83+.17*Math.cos(9*Math.atan2(v.y,v.z)))));
      for(let i=0;i<20;i++){
        const a=i*2.4,t=i/20,d=.009*(1-t);
        const bud=sph(.006,8,6).scale(2.8,1,1).rotateZ(-.18).rotateX(a).translate(.121+t*.04,d*Math.cos(a),d*Math.sin(a));
        parts.push(solid(bud,i%3?'#639036':'#777232'));
      }
      return {g:merge(parts),s:.035,inner:'#cae885',cut:'solid'};
    }
    if(I.id==='cherry_tomato'){
      const fruit=sph(.038,30,20).scale(1.06,.94,1);
      const parts=[paint(fruit,v=>lerpC('#b9140b','#ff5a19',.46+v.y*12),.08)];
      for(let i=0;i<5;i++)parts.push(solid(sph(.004).scale(4,.48,1).rotateZ(-.22).translate(.009,.035,0).rotateY(i*1.257),'#506929'));
      return {g:merge(parts),s:.076,inner:'#ff7042',cut:'solid'};
    }
    switch (I.arch) {
      case 'slab': case 'steak': {
        const L = I.arch === 'steak' ? 0.3 : 0.32, W = I.arch === 'steak' ? 0.22 : 0.18, H = I.arch === 'steak' ? 0.06 : 0.05;
        const g = bumpy(rbox(L, H, W, 0.018, 8), 0.25, 9, R() * 9);
        const fat = I.acc ? C(I.acc) : null, lean = C(r0);
        return { g: paint(g, v => { if (!fat) return lean; if (I.id === 'pork_belly') return Math.sin(v.y * 160) > 0.35 ? fat : lean; const edge = Math.abs(v.z) > W / 2 - 0.022 || (fbm(v.x * 40, v.z * 40) > 0.66); return edge ? fat : lean; }), s: 0.2, inner: I.acc || r0, cut: 'solid' };
      }
      case 'rib': { const meat = bumpy(rbox(0.3, 0.06, 0.16, 0.02, 7), 0.2, 8); const bones = [0, 1, 2].map(i => solid(xf(cyl(0.013, 0.015, 0.26, 8), { r: [0, 0, Math.PI / 2], p: [0.02, 0.012, -0.05 + i * 0.05] }), '#efe4cf')); return { g: merge([paint(meat, v => (Math.abs(v.z) > 0.06 ? C(I.acc || '#f4e6d4') : C(r0))), ...bones]), s: 0.2, inner: r0, cut: 'solid' }; }
      case 'poultry': { const g = bumpy(new THREE.SphereGeometry(0.15, 18, 10).scale(1.2, 0.32, 0.85), 0.2, 7); return { g: paint(g, v => (v.y > 0.012 ? C(I.acc || '#f2dcc0') : C(r0))), s: 0.2, inner: r0, cut: 'solid' }; }
      case 'wing': { const a = bumpy(new THREE.CapsuleGeometry(0.035, 0.09, 4, 10).rotateZ(Math.PI / 2).translate(-0.06, 0, 0), 0.15, 9), b = bumpy(new THREE.CapsuleGeometry(0.03, 0.08, 4, 10).rotateZ(Math.PI / 2 - 0.5).translate(0.06, 0.02, 0.03), 0.15, 9), t = new THREE.ConeGeometry(0.028, 0.06, 8).rotateZ(-1.6).translate(0.14, 0.05, 0.05); return { g: merge([a, b, t].map(x => paint(x, () => C(I.acc || r0)))), s: 0.14, inner: r0, cut: 'solid' }; }
      case 'drum': { const m = bumpy(lathe([[0, -0.1], [0.04, -0.09], [0.06, -0.03], [0.055, 0.03], [0.025, 0.07], [0.015, 0.1], [0.02, 0.13], [0, 0.135]], 16), 0.15, 9); m.rotateZ(Math.PI / 2); return { g: paint(m, v => (v.x < -0.085 ? C('#efe4cf') : C(I.acc || r0))), s: 0.15, inner: r0, cut: 'solid' }; }
      case 'sheet': { const id = I.id; const w = id === 'nori' || id === 'kombu' ? 0.24 : 0.28, d = id === 'nori' ? 0.2 : 0.09; const g = sheet(w, d, 14, 6, (x, y) => 0.008 * Math.sin(x * 40 + y * 9) + (id === 'bacon' ? 0.01 * Math.sin(x * 25) : 0)); return { g: paint(g, v => (I.acc && (Math.sin(v.z * 110 + v.x * 6) > 0.4) ? C(I.acc) : C(r0)), 0.12), s: 0.16, inner: r0, flat: 1, cut: 'flat' }; }
      case 'mince': { const g = bumpy(sph(0.11, 22, 14).scale(1.15, 0.5, 1), 0.6, 26); return { g: paint(g, v => lerpC(r0, '#ffffff', fbm(v.x * 70, v.z * 70) > 0.62 ? 0.35 : 0), 0.18), s: 0.13, inner: r0, cut: 'mince' }; }
      case 'organ': { const g = bumpy(sph(0.07, 16, 12).scale(1.3, 0.55, 1), 0.3, 9); return { g: solid(g, r0, 0.1), s: 0.1, inner: r0, cut: 'solid' }; }
      case 'long': { // 紅蘿蔔、小黃瓜、茄子、香腸、白蘿蔔、牛蒡、地瓜、櫛瓜、苦瓜、蟹肉棒
        const id = I.id; const L = { daikon: 0.42, burdock: 0.44, eggplant: 0.3, bitter_melon: 0.3, sausage: 0.2, crab_stick: 0.18 }[id] || 0.3; const r = { daikon: 0.06, burdock: 0.018, eggplant: 0.055, sweet_potato: 0.055, sausage: 0.028, crab_stick: 0.02, cucumber: 0.03 }[id] || 0.042;
        const detail=["carrot","cucumber","daikon","eggplant","zucchini"].includes(id), steps=detail?72:12;
        const taper = ['carrot', 'daikon', 'burdock'].includes(id), pts = [];
        for (let i = 0; i <= steps; i++) { const t = i / steps; const prof = taper ? (t < 0.08 ? Math.sin(t / 0.08 * Math.PI / 2) : 1 - Math.pow(Math.max(0, t - 0.08) / 0.92, 1.6) * 0.92) : Math.sin(Math.min(1, t * 8, (1 - t) * 8) * Math.PI / 2) * (id === 'eggplant' ? 0.75 + 0.35 * t : 1); pts.push([r * Math.max(0.05, prof), -L / 2 + t * L]); }
        let g = lathe(pts, detail?32:18); if (id === 'bitter_melon') g = bumpy(g, 0.5, 60); else bumpy(g, 0.08, 14); g.rotateZ(Math.PI / 2); if (id === 'banana' || id === 'sausage') g.rotateY(0);
        const parts = [paint(g,v=>{
          const a=Math.atan2(v.z,v.y),t=v.x/L+.5;
          if(id==='carrot'||id==='daikon'){
            const ridge=Math.sin(v.x*373+Math.sin(v.x*124)*2+Math.sin(a*3)*.6);
            const scar=Math.max(0,ridge)*Math.max(0,Math.cos(a*2+v.x*90));
            return lerpC(r0,id==='carrot'?'#ffc06a':'#9bbd64',id==='carrot'?.06+.42*scar**3:Math.max(0,t-.62)*1.7).multiplyScalar(.82+.15*t+.07*ridge);
          }
          if(id==='cucumber'||id==='zucchini'){
            const stripe=Math.pow(.5+.5*Math.sin(a*11+Math.sin(v.x*44)*.6),5);
            return lerpC('#174829','#a9cf52',.07+.26*stripe+.26*t+.3*(R()>.94));
          }
          return C(id==='crab_stick'&&v.y>.005?I.acc:r0);
        },.12)];
        if(id==='carrot'||id==='daikon'){
          for(let k=-2;k<=2;k++){
            const stem=tube([[L/2-.01,0,k*.003],[L/2+.007,.002,k*.005],[L/2+.03+R()*.019,.009*R(),k*.012]],.0038,6,7);
            parts.push(paint(stem,v=>lerpC('#a6b93a','#437926',Math.min(1,Math.max(0,(v.x-L/2)*26))),.15));
          }
          for(let k=0;k<32;k++){
            const t=.12+R()*.72,theta=(R()-.5)*2.5;
            const r0=r*(1-Math.pow((t-.08)/.92,1.6)*.92),x=L*(.5-t);
            const arc=Array.from({length:6},(_,j)=>{
              const a=theta+(j-2.5)*.095;
              return [x+.0015*Math.cos(5*a),r0*Math.cos(a),r0*Math.sin(a)];
            });
            parts.push(solid(tube(arc,.00055+R()*.00045,5,4),id==='carrot'?(k%3?'#e36218':'#ffc47c'):'#e4cea3'));
          }
        }
        if (id === 'eggplant') parts.push(solid(xf(new THREE.ConeGeometry(r * 0.8, 0.05, 8, 1, true), { r: [0, 0, -Math.PI / 2], p: [L / 2 - 0.01, 0, 0] }), '#3a5a2a'));
        return { g: merge(parts), s: r * 2.2, inner: a0, cut: 'round' };
      }
      case 'round': case 'apple': case 'pear': case 'peach': case 'citrus': case 'pepper': case 'garlic': case 'truffle': case 'lychee': case 'passion': case 'fig': case 'avocado': case 'mango': case 'coconut': case 'kiwi': case 'dragon': case 'date': {
        const A = I.arch, id = I.id;
        const r = { round: id === 'onion' || id === 'red_onion' ? 0.07 : id === 'pumpkin' ? 0.12 : id === 'tomato' ? 0.065 : 0.065, apple: 0.07, pear: 0.07, peach: 0.065, citrus: id === 'grapefruit' ? 0.085 : id === 'lime' ? 0.045 : 0.06, pepper: 0.065, garlic: 0.045, truffle: 0.04, lychee: 0.035, passion: 0.045, fig: 0.045, avocado: 0.06, mango: 0.07, coconut: 0.1, kiwi: 0.045, dragon: 0.07, date: 0.025 }[A];
        let prof;
        if (A === 'pear' || A === 'fig' || A === 'avocado') prof = t => (t < 0.55 ? Math.sin(Math.acos(1 - t / 0.55 * 1.0)) : 0.62 * Math.sin(Math.acos((t - 0.55) / 0.45))) * (t < 0.55 ? 1 : 1);
        else if (A === 'mango' || A === 'date') prof = t => Math.sin(t * Math.PI) * 0.9;
        else if (A === 'pepper') prof = t => Math.pow(Math.max(0, Math.sin(Math.max(.03, Math.min(.97, t)) * Math.PI)), .42) * (1.04 - .2 * Math.abs(t - .62)); // 圓肩、往下略收
        else if (A === 'garlic' || (A === 'round' && (id === 'onion' || id === 'red_onion'))) prof = t => Math.pow(Math.sin(t * Math.PI), 0.8) * (t > 0.7 ? 1 - (t - 0.7) * 2.6 : 1);
        else prof = t => Math.sin(t * Math.PI);
        const sy = { apple: 0.92, citrus: id === 'mandarin' ? 0.75 : 0.92, pumpkin: 0.7, round: id === 'pumpkin' ? 0.7 : (id === 'potato' || id === 'sweet_potato' || id === 'taro' ? 0.75 : 0.9), mango: 1.4, date: 1.6, pear: 1.3, avocado: 1.3, fig: 1.15, dragon: 1.25 }[A === 'round' ? 'round' : A] || 0.95;
        const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, th = t * Math.PI, rnd0 = A === 'mango' || A === 'date' || A === 'pepper' || A === 'garlic' || (A === 'round' && (id === 'onion' || id === 'red_onion')); const base = rnd0 ? prof(t) : Math.sin(th); const shp = A === 'pear' || A === 'fig' || A === 'avocado' ? 1 - 0.38 * Math.max(0, t - 0.45) / 0.55 : A === 'apple' ? 1 + 0.06 * Math.sin(th * 2 - 0.4) : A === 'peach' ? 1 - 0.05 * Math.cos(th) : 1; pts.push([r * Math.max(0.001, base * shp), -Math.cos(th) * r * sy]); }
        if (A === 'apple') { pts[pts.length - 1][1] -= r * 0.18; pts[pts.length - 2][1] -= r * 0.05; pts[0][1] += r * 0.1; }
        if (A === 'pepper') { pts.unshift([0, pts[0][1] + r * 0.12], [r * 0.6, pts[0][1] - r * 0.02]); pts.push([0, pts[pts.length - 1][1] - r * 0.02]); } // 底部往內凹、上下封口：沒封口的話切開看不到裡面
        let g = lathe(pts, A === 'pepper' ? 48 : 24);
        if (A === 'pepper' || id === 'pumpkin') { const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), k = id === 'pumpkin' ? 1 + 0.07 * Math.cos(a * 8) : .84 + .2 * Math.pow(Math.abs(Math.sin(a * 1.5)), .7); /* 甜椒三瓣，瓣與瓣中間一道凹溝 */ p.setXYZ(i, v.x * k, v.y, v.z * k); } g.computeVertexNormals(); }
        if (A === 'garlic') { const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), k = 1 + 0.12 * Math.abs(Math.sin(a * 4)); p.setXYZ(i, v.x * k, v.y, v.z * k); } g.computeVertexNormals(); }
        if (A === 'truffle' || A === 'lychee' || id === 'potato' || id === 'taro' || A === 'passion' || id === 'ginger') bumpy(g, A === 'lychee' ? 0.5 : 0.35, A === 'lychee' ? 120 : 40);
        else bumpy(g, 0.05, 10);
        if (A === 'citrus') bumpy(g, 0.1, 160);
        const top = r * sy; const parts = [paint(g, v => {
          if(id==='tomato')return lerpC('#94100a','#e0301a',.46+.32*v.y/top+.13*Math.sin(Math.atan2(v.x,v.z)*7));
          if(id==='onion'||id==='red_onion')return lerpC(r0,'#ffefcc',.12+.29*Math.pow(Math.cos(Math.atan2(v.x,v.z)*16),6));
          if (A === 'peach' || A === 'apple') return lerpC(r0, A === 'peach' ? '#f6d06a' : (I.acc && id === 'green_apple' ? '#e8d84a' : '#f0c040'), Math.max(0, Math.min(1, (fbm(v.x * 20, v.z * 20) - 0.45) * 2.5 + (v.y < 0 ? 0.3 : 0))) * 0.6);
          if (A === 'mango') return lerpC('#e84a1e', r0, Math.min(1, (v.y / top + 1) * 0.7));
          if (A === 'dragon') return C(r0);
          if (A === 'coconut') return lerpC(r0, '#3a2414', fbm(v.x * 60, v.y * 60));
          if (A === 'kiwi' || id === 'potato') return lerpC(r0, '#5a3e24', fbm(v.x * 90, v.y * 90 + v.z * 30) * 0.5);
          if (id === 'watermelon') return C(r0);
          return C(r0);
        }, 0.07)];
        // 蒂頭、梗、葉
        if (['apple', 'pear', 'peach'].includes(A) || id === 'persimmon' || id === 'tomato' || A === 'pepper' || id === 'pumpkin') parts.push(solid(xf(cyl(0.006, 0.009, 0.04, 6), { p: [0, top + 0.012, 0], r: [0.2, 0, 0.15] }), A === 'pepper' || id === 'tomato' || id === 'pumpkin' ? '#3e6a2a' : '#5a3a1e'));
        if (id === 'tomato' || id === 'persimmon') for (let i = 0; i < 5; i++) parts.push(solid(xf(new THREE.ConeGeometry(0.012, 0.045, 3).scale(1, 1, 0.25), { r: [Math.PI / 2 - 0.25, i * TAU / 5, 0], p: [Math.sin(i * TAU / 5) * 0.02, top - 0.002, Math.cos(i * TAU / 5) * 0.02] }), '#3e7a2a'));
        if (A === 'dragon') for (let i = 0; i < 14; i++) { const a = i * 2.39, y = -0.7 + (i / 14) * 1.5; parts.push(solid(xf(new THREE.ConeGeometry(0.018, 0.06, 3).scale(1, 1, 0.3), { p: [Math.cos(a) * r * 0.85 * Math.sqrt(1 - y * y * 0.7), y * r * sy, Math.sin(a) * r * 0.85 * Math.sqrt(1 - y * y * 0.7)], r: [0, -a, -1.0] }), '#8ac83a')); }
        if (id === 'onion' || id === 'red_onion' || A === 'garlic') parts.push(solid(xf(new THREE.ConeGeometry(0.008, 0.035, 5), { p: [0, top + 0.01, 0] }), '#c8a870'));
        return { g: merge(parts), s: r * 1.8, inner: a0, cut: 'round', melonish: id === 'watermelon' };
      }
      case 'melon': { const id = I.id; const r = id === 'watermelon' ? 0.14 : id === 'papaya' ? 0.08 : 0.11; const sy = id === 'watermelon' ? 0.85 : id === 'papaya' ? 1.5 : 0.95; const pts = []; for (let i = 0; i <= 18; i++) { const th = i / 18 * Math.PI; pts.push([r * Math.max(0.001, Math.sin(th)), -Math.cos(th) * r * sy]); } const g = lathe(pts, 28); bumpy(g, 0.03, 8);
        return { g: paint(g, v => { const a = Math.atan2(v.z, v.x); if (id === 'watermelon') return Math.sin(a * 9 + Math.sin(v.y * 40) * 0.9) > 0.2 ? C('#1e3e1a') : C('#4e8a3a'); if (id === 'melon' || id === 'cantaloupe') return fbm(v.x * 70, v.y * 70 + v.z * 70) > 0.55 ? C('#efe8d0') : C(r0); return C(r0); }, 0.06), s: r * 1.4, inner: a0, cut: 'round' }; }
      case 'pineapple': { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([0.075 * Math.max(0.2, Math.sin(t * Math.PI) * 1.1), -0.11 + t * 0.22]); } const g = lathe(pts, 24); const leaves = []; for (let i = 0; i < 9; i++) leaves.push(solid(xf(new THREE.ConeGeometry(0.014, 0.12, 3).scale(1, 1, 0.3), { p: [Math.cos(i * 2.4) * 0.015, 0.16, Math.sin(i * 2.4) * 0.015], r: [Math.cos(i * 2.4) * 0.4, 0, Math.sin(i * 2.4) * 0.4] }), '#4a7a2e'));
        return { g: merge([paint(g, v => { const a = Math.atan2(v.z, v.x) * 6, y = v.y * 60; return (Math.sin(a + y) * Math.sin(a - y)) > 0.3 ? C('#7a5a1e') : C(r0); }, 0.08), ...leaves]), s: 0.13, inner: a0, cut: 'round' }; }
      case 'banana': { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([-0.13 + t * 0.26, 0.05 * Math.sin(t * Math.PI), 0]); } const g = tube(pts, 0.026, 20, 6); const s = g.attributes.position; return { g: merge([paint(g, v => (Math.abs(v.x) > 0.12 ? C('#4a3a1e') : C(r0)), 0.06)]), s: 0.05, inner: a0, cut: 'round' }; }
      case 'seaweed': { const parts = []; for (let k = 0; k < 3; k++) { const g = sheet(I.id === 'wakame' ? 0.05 : 0.07, 0.3, 4, 24, (x, y) => 0.014 * Math.sin(y * 40 + k) + 0.01 * Math.sin(x * 90), t => 0.55 + 0.35 * Math.sin(t * 9 + k) * (I.id === 'wakame' ? 1 : 0.3)); xf(g, { r: [0, 0.5 + k * 0.5, 0], p: [rr(-0.03, 0.03), k * 0.006, rr(-0.03, 0.03)] }); parts.push(paint(g, v => lerpC(r0, '#6a7a3a', Math.max(0, fbm(v.x * 60, v.z * 60) - 0.5)), 0.1)); } return { g: merge(parts), s: 0.1, inner: r0, flat: 1, cut: 'flat' }; }
      case 'leaf': case 'herbleaf': {
        if(I.arch==='leaf'){
          const parts=[],frill=['lettuce','kale','cabbage'].includes(I.id);
          for(let k=0;k<3;k++){
            const g=new THREE.PlaneGeometry(1,1,32,32),p=g.attributes.position,colors=[];
            for(let i=0;i<p.count;i++){
              const u=p.getX(i)*2,t=p.getY(i)+.5,w=Math.abs(u);
              const ripple=Math.sin(u*17+t*31+k)*Math.cos(t*19-u*8);
              const span=.004+.065*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.58)*(.52+t);
              const x=u*span*(1+(frill?.16:.05)*ripple*w);
              const vein=Math.pow(Math.max(0,Math.cos((t-w*.14-w*w*.05)*42)),8);
              const y=.01*k+.023*w*w+.008*Math.sin(t*7+k)+.004*vein+(frill?.014:.006)*w*w*ripple;
              p.setXYZ(i,x,y,.125-.25*t+.006*w*ripple);
              const col=lerpC(r0,'#f5ffc4',Math.min(.91,.63*(1-t)**3+.29*vein*(1-w)+.68*Math.exp(-w*19))).multiplyScalar(.76+.27*t+.12*ripple);
              colors.push(col.r,col.g,col.b);
            }
            g.computeVertexNormals();g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
            g.translate(0,0,-.10).rotateY((k-1)*.38).translate(0,0,.11);
            parts.push(NI(g));
          }
          return {g:merge(parts),s:.12,inner:r0,flat:1,cut:'flat'};
        }
        const big = I.arch === 'leaf', n = big ? 1 : 5, parts = [];
        for (let k = 0; k < n; k++) { const L = big ? 0.26 : I.arch === 'seaweed' ? 0.16 : 0.07, W = big ? 0.2 : I.arch === 'seaweed' ? 0.05 : 0.04; const g = sheet(W, L, 8, 10, (x, y) => (big ? 0.03 * Math.sin(x * 30) * Math.sin(y * 18) + 0.05 * (x / W) ** 2 : 0.006 * Math.sin(y * 60)), t => Math.max(0.05, Math.sin(t * Math.PI) * (1 + (I.id === 'kale' ? 0.12 * Math.sin(t * 50) : 0))));
          paint(g, v => (Math.abs(v.x) < (big ? 0.006 : 0.0018) || (big && Math.abs(Math.abs(v.x) - Math.abs(Math.sin(v.z * 34)) * W * 0.16 - 0.01) < 0.0035 && Math.abs(v.x) < W * 0.32) ? C(I.acc || lerpC(r0, '#f2f4d8', 0.55)) : C(r0)), 0.12);
          xf(g, { r: [0, k * 1.2, big ? 0 : 0.15], p: [big ? 0 : rr(-0.03, 0.03), k * 0.006, big ? 0 : rr(-0.03, 0.03)] }); parts.push(g); }
        return { g: merge(parts), s: big ? 0.12 : 0.06, inner: r0, flat: 1, cut: 'flat' };
      }
      case 'stalk': case 'lotus': case 'knob': case 'chili': case 'okra': case 'pod': case 'bean': case 'corn': case 'floret': {
        const A = I.arch, id = I.id;
        if(id==='scallion'){
          const parts=[];
          for(const side of [0,-1,1]){
            const g=new THREE.CylinderGeometry(side?.004:.012,side?.011:.019,side?.18:.32,18,20).rotateZ(-Math.PI/2);
            const p=g.attributes.position;
            for(let i=0;i<p.count;i++){
              const x=p.getX(i)+(side?.052:0), t=(x+.16)/.32;
              const width=1+.24*Math.exp(-((t-.09)**2)/.006);
              p.setXYZ(i,x,p.getY(i)*width+.003*Math.sin(t*6),p.getZ(i)*width+.006*Math.sin(t*5)+side*(.005+.036*t*t));
            }
            g.computeVertexNormals();
            parts.push(paint(g,v=>lerpC('#fff9db',side===1?'#5da532':'#19753d',Math.min(1,Math.max(0,(v.x+.105)*5.8))).multiplyScalar(.94+.09*Math.sin(v.z*1200)),.045));
          }
          return {g:merge(parts),s:.045,inner:'#c0e783',cut:'solid'};
        }
        if (A === 'stalk') { const L = id === 'leek' ? 0.4 : id === 'celery' ? 0.32 : 0.28, r = id === 'leek' ? 0.026 : id === 'asparagus' ? 0.012 : 0.014; const st = cyl(r, r * 1.1, L, 10, 1).rotateZ(Math.PI / 2); const g = NI(cyl(r, r * 1.1, L, 10)); g.rotateZ(Math.PI / 2); return { g: merge([paint(g, v => lerpC(I.acc || '#f2f4e2', r0, Math.min(1, Math.max(0, (v.x / L + 0.5) * 1.8 - 0.4))), 0.06), id === 'asparagus' ? solid(xf(new THREE.ConeGeometry(r * 1.4, 0.04, 8), { r: [0, 0, -Math.PI / 2], p: [L / 2 + 0.018, 0, 0] }), '#4a7a2e') : solid(sph(0.001), r0)]), s: r * 2.5, inner: I.acc || r0, cut: 'round' }; }
        if (A === 'lotus') { const g = cyl(0.055, 0.055, 0.16, 20); g.rotateZ(Math.PI / 2); return { g: solid(g, r0, 0.08), s: 0.1, inner: '#f2ead6', cut: 'round', holes: 1 }; }
        if (A === 'knob') { const parts = []; for (let i = 0; i < 4; i++) parts.push(paint(bumpy(new THREE.CapsuleGeometry(0.022, 0.04, 4, 8).rotateZ(1.5 + i * 0.6).translate(i * 0.03 - 0.045, 0, (i % 2) * 0.02), 0.3, 30), () => C(r0), 0.15)); return { g: merge(parts), s: 0.05, inner: I.acc || '#f2e4a8', cut: 'round' }; }
        if (A === 'chili') { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([-0.06 + t * 0.12, 0.02 * Math.sin(t * 2.5), 0]); } const g = tube(pts, 0.011, 12, 8); const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = (v.x + 0.06) / 0.12; const k = Math.max(0.15, 1 - t * 0.85); p.setY(i, 0.02 * Math.sin(t * 2.5) + (v.y - 0.02 * Math.sin(t * 2.5)) * k); p.setZ(i, v.z * k); } g.computeVertexNormals(); return { g: merge([solid(g, r0, 0.05), solid(xf(cyl(0.004, 0.009, 0.025, 6), { r: [0, 0, Math.PI / 2], p: [-0.072, 0, 0] }), '#3e6a2a')]), s: 0.02, inner: '#f2e8c0', cut: 'round' }; }
        if (A === 'okra') { const g = new THREE.ConeGeometry(0.018, 0.1, 5, 4); g.rotateZ(-Math.PI / 2); return { g: merge([solid(g, r0, 0.08), solid(xf(cyl(0.012, 0.014, 0.02, 8), { r: [0, 0, Math.PI / 2], p: [-0.06, 0, 0] }), '#6a8a3a')]), s: 0.03, inner: '#e8f0c0', cut: 'round', star: 1 }; }
        if (A === 'pod' || A === 'bean') { const n = A === 'pod' ? 5 : 6, parts = []; for (let k = 0; k < n; k++) { const L = A === 'bean' ? 0.12 : 0.08; const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([-L / 2 + t * L, 0.012 * Math.sin(t * Math.PI), 0]); } const g = tube(pts, A === 'bean' ? 0.007 : 0.011, 10, 6); g.scale(1, 1, A === 'pod' ? 0.6 : 1); if (A === 'pod') { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.003 * Math.sin(p.getX(i) * 110)); g.computeVertexNormals(); } xf(g, { r: [0, rr(0, 3), 0], p: [rr(-0.03, 0.03), k * 0.012, rr(-0.03, 0.03)] }); parts.push(solid(g, r0, 0.08)); } return { g: merge(parts), s: 0.03, inner: r0, cut: 'round' }; }
        if (A === 'corn') { // 玉米：芯外面一圈 12 排玉米粒，每粒鼓起來、粒與粒之間凹下去；尖端收細
          const L = .21, rows = 12, along = 20, g = new THREE.CylinderGeometry(.034, .034, L, rows * 4, along * 3, false).rotateZ(Math.PI / 2), p = g.attributes.position, v = new V3();
          const bump = v => Math.pow(Math.abs(Math.sin(Math.atan2(v.z, v.y) * rows / 2)), .5) * Math.pow(Math.abs(Math.sin((v.x / L + .5) * Math.PI * along)), .5);
          for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = v.x / L + .5, k = (.84 + .2 * bump(v)) * Math.pow(Math.max(.02, 1 - Math.pow(Math.abs(t * 2 - 1), t > .5 ? 3.2 : 9)), .5); p.setXYZ(i, v.x, v.y * k, v.z * k); } g.computeVertexNormals();
          return { g: paint(g, v => lerpC('#b9780f', r0, Math.min(1, bump(v) * 1.5)), .06), s: .05, inner: r0, cut: 'round', kernels: 1 }; }
        if (A === 'floret') { const parts = [solid(xf(cyl(0.02, 0.026, 0.1, 10), { p: [0, -0.02, 0] }), I.acc || '#7aa84a')]; for (let i = 0; i < 9; i++) { const a = i * 2.4, rr0 = i ? 0.04 : 0; parts.push(paint(bumpy(sph(0.034, 12, 8), 0.5, 140), () => C(r0), 0.15).translate(Math.cos(a) * rr0, 0.045 - (i ? 0.012 : 0), Math.sin(a) * rr0)); } return { g: merge(parts), s: 0.06, inner: I.acc || r0, cut: 'chunk' }; }
        break;
      }
      case 'mushroom': case 'kingoyster': { const king = I.arch === 'kingoyster'; const cap = lathe(king ? [[0, 0], [0.035, 0.004], [0.04, 0.02], [0.03, 0.035], [0, 0.04]] : [[0, -0.005], [0.04, -0.002], [0.055, 0.012], [0.05, 0.028], [0.03, 0.042], [0, 0.046]], 24); const stem = lathe(king ? [[0.025, -0.15], [0.032, -0.08], [0.03, 0], [0, 0]] : [[0.014, -0.05], [0.016, -0.02], [0.013, 0], [0, 0]], 14);
        return { g: merge([paint(cap, v => (v.y < 0.004 ? C(I.acc || '#e8dcc4') : (I.id === 'shiitake' && fbm(v.x * 160, v.z * 160) > 0.67 ? C('#d8c8a8') : C(r0))), 0.1), solid(stem, I.acc || '#e8dcc4', 0.05)]), s: 0.07, inner: I.acc || '#e8dcc4', cut: 'round' }; }
      case 'enoki': case 'shimeji': { const parts = [], n = I.arch === 'enoki' ? 22 : 9; for (let i = 0; i < n; i++) { const a = rr(0, TAU), d = rr(0, 0.035), L = I.arch === 'enoki' ? rr(0.12, 0.16) : rr(0.05, 0.07); const tip = [Math.cos(a) * (d + 0.02), L, Math.sin(a) * (d + 0.02)]; parts.push(solid(tube([[Math.cos(a) * d * 0.4, 0, Math.sin(a) * d * 0.4], [tip[0] * 0.6, L * 0.6, tip[2] * 0.6], tip], I.arch === 'enoki' ? 0.0035 : 0.006, 6, 5), I.acc || '#f2ecdc', 0.05)); parts.push(solid(xf(sph(I.arch === 'enoki' ? 0.006 : 0.016, 8, 6).scale(1, 0.6, 1), { p: tip }), r0, 0.08)); } const m = merge(parts); m.rotateZ(Math.PI / 2 - 0.2); return { g: m, s: 0.05, inner: '#f2ecdc', cut: 'chunk' }; }
      case 'maitake': { const parts = []; for (let i = 0; i < 12; i++) { const g = sheet(0.05, 0.04, 6, 4, (x, y) => 0.01 * Math.sin(x * 60), t => Math.sin(t * Math.PI)); xf(g, { r: [rr(-0.5, 0.2), rr(0, TAU), rr(-0.4, 0.4)], p: [rr(-0.04, 0.04), rr(0, 0.05), rr(-0.04, 0.04)] }); parts.push(paint(g, v => lerpC(r0, '#e8dcc4', Math.max(0, -v.y * 30)), 0.12)); } return { g: merge(parts), s: 0.05, inner: '#e8dcc4', flat: 1, cut: 'flat' }; }
      case 'woodear': { const g = sheet(0.1, 0.08, 10, 8, (x, y) => 0.018 * Math.sin(x * 50) * Math.cos(y * 40) + 0.02 * (x * x + y * y) * 30, t => Math.sin(t * Math.PI) * 0.9 + 0.1); return { g: solid(g, r0, 0.1), s: 0.06, inner: r0, flat: 1, cut: 'flat' }; }
      case 'egg': case 'qegg': { const q = I.arch === 'qegg', r = q ? 0.022 : 0.04, pts = []; for (let i = 0; i <= 18; i++) { const th = i / 18 * Math.PI, y = -Math.cos(th); pts.push([r * Math.sin(th) * (1 - 0.13 * (y + 1) / 2) , y * r * 1.28]); } const g = lathe(pts, 20);
        return { g: paint(g, v => (q && fbm(v.x * 300, v.y * 300 + v.z * 200) > 0.6 ? C('#5a4a3a') : C(r0)), 0.04), s: r * 2, inner: I.acc, cut: 'egg' }; }
      case 'block': case 'ball': case 'mochi': case 'bar': case 'marsh': case 'wafer': {
        const A = I.arch, id = I.id;
        if (A === 'ball') { const g = bumpy(sph(0.055, 20, 14), 0.06, 10); return { g: solid(g, r0, 0.04), s: 0.08, inner: r0, cut: 'chunk' }; }
        if (A === 'mochi') { const g = bumpy(sph(0.05, 18, 12).scale(1.1, 0.7, 1), 0.06, 10); return { g: solid(g, r0, 0.03), s: 0.08, inner: r0, cut: 'chunk' }; }
        if (A === 'marsh') { const g = rbox(0.04, 0.035, 0.04, 0.014, 5); const parts = [0, 1, 2, 3].map(i => solid(g.clone().translate((i % 2) * 0.05 - 0.025, 0, (i >> 1) * 0.05 - 0.025), r0, 0.03)); return { g: merge(parts), s: 0.04, inner: r0, cut: 'chunk' }; }
        if (A === 'bar') { const g = rbox(0.18, 0.018, 0.1, 0.004, 4); const sq = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) sq.push(rbox(0.04, 0.008, 0.044, 0.004, 3).translate(-0.066 + i * 0.044, 0.012, -0.024 + j * 0.048)); return { g: merge([solid(g, r0, 0.04), ...sq.map(s => solid(s, r0, 0.04))]), s: 0.05, inner: r0, cut: 'chunk' }; }
        if (A === 'wafer') { const g = rbox(0.12, 0.03, 0.05, 0.004, 4); return { g: paint(g, v => (Math.abs(Math.sin(v.x * 260)) < 0.25 || Math.abs(Math.sin(v.z * 260)) < 0.25 ? lerpC(r0, '#a8703a', 0.5) : C(r0)), 0.05), s: 0.05, inner: '#f2e8d0', cut: 'chunk' }; }
        const dims = { butter: [0.12, 0.04, 0.06], tofu: [0.14, 0.06, 0.1], firm_tofu: [0.14, 0.06, 0.1], fried_tofu: [0.1, 0.05, 0.08], cheddar: [0.12, 0.06, 0.08], parmesan: [0.1, 0.07, 0.08], blue_cheese: [0.11, 0.06, 0.08], cream_cheese: [0.12, 0.05, 0.07], tempeh: [0.14, 0.035, 0.09], rice_cake: [0.12, 0.03, 0.07] }[id] || [0.12, 0.05, 0.08];
        const g = rbox(dims[0], dims[1], dims[2], id === 'tofu' ? 0.006 : 0.01, 6); if (id === 'firm_tofu') bumpy(g, 0.04, 80); if (id === 'parmesan') bumpy(g, 0.12, 40);
        return { g: paint(g, v => { if (id === 'blue_cheese' && fbm(v.x * 90, v.z * 90 + v.y * 50) > 0.64) return C(I.acc); if (id === 'tempeh' && fbm(v.x * 200, v.z * 200) > 0.55) return C(I.acc); if (id === 'fried_tofu') return Math.abs(v.y) > dims[1] / 2 - 0.004 || Math.abs(v.x) > dims[0] / 2 - 0.004 || Math.abs(v.z) > dims[2] / 2 - 0.004 ? C(r0) : C(I.acc); if (id === 'parmesan' && v.y > dims[1] / 2 - 0.006) return C('#d8b060'); return C(r0); }, id === 'tofu' ? 0.03 : 0.07), s: Math.min(dims[0], dims[2]) * 0.9, inner: id === 'fried_tofu' ? I.acc : r0, cut: 'chunk' };
      }
      case 'fillet': { const sal = I.id === 'salmon', g = bumpy(rbox(0.3, 0.045, 0.13, 0.02, sal ? 34 : 9), 0.15, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = (x + 0.15) / 0.3; p.setZ(i, p.getZ(i) * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.75 + 0.6))); p.setY(i, p.getY(i) * (0.5 + 0.5 * Math.sin(t * Math.PI))); } g.computeVertexNormals();
        return { g: paint(g, v => (sal && v.y >= -.012 ? (Math.sin(v.x * 150 + Math.abs(v.z + .01) * 95) > .88 ? C('#ffd9bd') : lerpC('#e85a24', '#f47e42', fbm(v.x * 30, v.z * 30))) : v.y < -0.008 && I.acc ? C(I.acc) : (Math.abs(Math.sin(v.x * 70 + Math.abs(v.z) * 25)) < 0.12 ? lerpC(r0, '#ffffff', 0.55) : C(r0))), 0.06), s: 0.12, inner: r0, cut: 'solid' }; }
      case 'wholefish': { const L = I.id === 'anchovy' ? 0.12 : 0.28, g = new THREE.SphereGeometry(L / 2, 22, 10).scale(1, 0.22, 0.13); const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = v.x / (L / 2); const k = t > 0.5 ? 1 - (t - 0.5) * 1.2 : 1; p.setXYZ(i, v.x, v.y * k, v.z * k); } g.computeVertexNormals(); const tail = solid(sheet(0.05, 0.04, 2, 2, null, t => Math.abs(t - 0.5) * 2 + 0.1).rotateZ(Math.PI / 2).rotateX(Math.PI / 2).translate(L / 2 + 0.015, 0, 0), '#6a7a88', 0.1);
        return { g: merge([paint(g, v => (v.y > 0.004 ? lerpC(r0, '#3a4a5e', 0.55) : C(I.acc || '#e8e8e8')), 0.08), tail, solid(xf(sph(0.008, 8, 6), { p: [-L / 2 + 0.025, 0.006, 0.014] }), '#1a1a1a')]), s: 0.07, inner: '#f2e2d8', cut: 'solid' }; }
      case 'shrimp': { const n = 7, parts = []; for (let s = 0; s < n; s++) { const a = -0.4 + s * 0.48, rad = 0.06; const g = bumpy(sph(0.026 - s * 0.0022, 10, 7).scale(1.1, 0.85, 1), 0.06, 20, s); xf(g, { p: [Math.cos(a) * rad, 0, Math.sin(a) * rad] }); parts.push(paint(g, v => (v.y > 0.006 ? (s % 2 ? C(r0) : lerpC(r0, '#ffffff', 0.12)) : C(I.acc || '#f6e6da')), 0.05)); }
        const a = -0.4 + n * 0.48; for (const d of [-1, 1]) parts.push(solid(xf(new THREE.ConeGeometry(0.016, 0.05, 3).scale(1, 0.3, 1), { r: [0, d * 0.5, Math.PI / 2], p: [Math.cos(a) * 0.06 + 0.012, 0, Math.sin(a) * 0.06 + d * 0.008] }), lerpC(r0, '#d8402a', 0.5)));
        for (const d of [-1, 1]) parts.push(solid(tube([[0.055, 0, -0.035], [0.11, 0.01, -0.06 + d * 0.02], [0.18, 0.02, -0.04 + d * 0.05]], 0.0016, 8, 3), lerpC(r0, '#d8402a', 0.4)));
        return { g: merge(parts), s: 0.05, inner: '#f6ece6', cut: 'solid' }; }
      case 'crab': { const body = bumpy(sph(0.08, 18, 10).scale(1.25, 0.45, 1), 0.08, 12); const parts = [paint(body, v => (v.y > 0 ? C(r0) : C(I.acc || '#f6e6da')), 0.1)]; for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) parts.push(solid(tube([[s * 0.06, 0, -0.03 + i * 0.03], [s * 0.13, 0.03, -0.05 + i * 0.04], [s * 0.17, -0.02, -0.06 + i * 0.05]], 0.009, 8, 5), r0, 0.1)); parts.push(solid(xf(bumpy(sph(0.03, 10, 8).scale(1.4, 0.8, 1), 0.1, 20), { p: [s * 0.08, 0.01, 0.11], r: [0, s * 0.6, 0] }), r0, 0.1)); } if (I.id === 'lobster') { parts.length = 0; const b = new THREE.CapsuleGeometry(0.04, 0.2, 4, 12); b.rotateZ(Math.PI / 2); parts.push(paint(b, v => (Math.abs(Math.sin(v.x * 60)) < 0.15 ? lerpC(r0, '#000', 0.3) : C(r0)), 0.08)); for (const s of [-1, 1]) parts.push(solid(xf(bumpy(sph(0.035, 10, 8).scale(1.6, 0.7, 0.9), 0.1, 20), { p: [-0.18, 0, s * 0.06], r: [0, s * 0.4, 0] }), r0, 0.1)); }
        return { g: merge(parts), s: 0.06, inner: '#f8efe4', cut: 'solid' }; }
      case 'shell': case 'scallop': { if (I.arch === 'scallop') { const g = cyl(0.035, 0.038, 0.035, 20); bumpy(g, 0.04, 30); return { g: solid(g, r0, 0.05), s: 0.06, inner: r0, cut: 'chunk' }; } const half = (up) => { const g = sph(0.045, 16, 8, 0, TAU, 0, Math.PI / 2).scale(1.2, 0.45 * up, 1); const pp = g.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), z = pp.getZ(i); pp.setY(i, pp.getY(i) + 0.003 * Math.sin(Math.atan2(z, x) * 14) * up); } g.computeVertexNormals(); return g; };
        const top = half(1).translate(0, 0.004, 0), bot = half(-1); return { g: merge([paint(top, v => (I.id === 'mussel' ? C(r0) : lerpC(r0, '#7a6a5a', Math.max(0, fbm(v.x * 80, v.z * 80) - 0.4) * 1.5)), 0.1), solid(bot, r0, 0.1), solid(xf(sph(0.03, 12, 6).scale(1.2, 0.5, 0.9), { p: [0, 0.002, 0] }), I.acc || '#f4e3c8', 0.05)]), s: 0.05, inner: I.acc || '#f4e3c8', cut: 'chunk' }; }
      case 'squid': { const body = lathe([[0, -0.16], [0.02, -0.15], [0.04, -0.08], [0.042, 0.04], [0.035, 0.08], [0.03, 0.09], [0, 0.09]], 16); body.rotateZ(Math.PI / 2); const fins = solid(sheet(0.1, 0.05, 4, 2, null, t => 1 - Math.abs(t - 0.5) * 2).translate(-0.13, 0, 0), r0, 0.05); const arms = []; for (let i = 0; i < 6; i++) arms.push(solid(tube([[0.09, 0, (i - 2.5) * 0.01], [0.14, 0.01, (i - 2.5) * 0.02], [0.19, -0.005, (i - 2.5) * 0.03]], 0.004, 8, 4), r0, 0.05));
        return { g: merge([paint(body, v => (fbm(v.x * 100, v.z * 100) > 0.62 ? lerpC(r0, '#c87a6a', 0.4) : C(r0)), 0.04), fins, ...arms]), s: 0.07, inner: r0, cut: 'ring' }; }
      case 'tentacle': { const parts = []; for (let i = 0; i < 3; i++) { const pts = []; for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push([-0.12 + t * 0.24, 0, (i - 1) * 0.04 + 0.04 * Math.sin(t * 6 + i) * t]); } const g = tube(pts, 0.016, 20, 8); const p = g.attributes.position, v = new V3(); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const t = (v.x + 0.12) / 0.24, k2 = 1 - t * 0.75, c = pts[Math.min(10, Math.round(t * 10))]; p.setXYZ(k, v.x, v.y * k2, c[2] + (v.z - c[2]) * k2); } g.computeVertexNormals(); parts.push(paint(g, v => (v.y < -0.004 ? (fbm(v.x * 300, v.z * 300) > 0.55 ? C('#f8f0ea') : C(I.acc || '#f2e6e0')) : C(r0)), 0.08)); }
        return { g: merge(parts), s: 0.035, inner: I.acc || '#f2e6e0', cut: 'round' }; }
      case 'roe': case 'grape': case 'berry': case 'seedpile': case 'natto': case 'rice': case 'chip': case 'sprinkle': {
        const A = I.arch, id = I.id; const n = { roe: id === 'sea_urchin' ? 7 : 40, grape: 16, berry: 9, seedpile: 160, natto: 50, rice: 260, chip: 18, sprinkle: 90 }[A]; const parts = [];
        const unit = { roe: id === 'sea_urchin' ? 0.022 : id === 'cod_roe' ? 0.03 : 0.011, grape: id === 'sea_grape' ? 0.007 : 0.022, berry: id === 'cherry_tomato' ? 0.024 : id === 'red_bean' || id === 'black_bean' || id === 'chickpea' ? 0.012 : id === 'pea' ? 0.01 : 0.016, seedpile: 0.006, natto: 0.008, rice: 0.006, chip: 0.012, sprinkle: 0.004 }[A];
        if (A === 'rice' || A === 'seedpile') { const RR = A === 'rice' ? 0.095 : 0.06, HH = A === 'rice' ? 0.055 : 0.025; const m = lathe([[0, 0], [RR, 0], [RR * 0.95, HH * 0.25], [RR * 0.7, HH * 0.75], [RR * 0.35, HH * 0.97], [0, HH]], 24); parts.push(paint(bumpy(m, 0.12, 40), () => lerpC(r0, '#000000', 0.08), 0.06)); for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * RR * 0.95, t = d / RR, y = HH * Math.max(0, 1 - t * t) * 0.98; const g = A === 'rice' ? new THREE.CapsuleGeometry(unit * 0.45, unit, 2, 5) : sph(unit, 5, 4).scale(1, I.id === 'lentil' ? 0.5 : 1, 1); xf(g, { r: [R() * 3, R() * 3, R() * 3], p: [Math.cos(a) * d, y, Math.sin(a) * d] }); parts.push(paint(g, () => C(r0), A === 'rice' ? 0.05 : 0.12)); } return { g: merge(parts), s: unit * 2, inner: I.acc || r0, cut: 'pile', pile: 1 }; }
        for (let i = 0; i < n; i++) { const d = Math.sqrt(R()) * (A === 'rice' ? 0.1 : A === 'seedpile' ? 0.07 : A === 'grape' ? 0.04 : A === 'roe' ? 0.05 : 0.055), a = R() * TAU; const h = (A === 'rice' ? 0.07 : A === 'grape' ? 0.07 : 0.03) * (1 - d / 0.11) * R() + (A === 'grape' ? 0.05 * (1 - d * 10) : 0);
          let g; if (A === 'rice') g = new THREE.CapsuleGeometry(unit * 0.45, unit, 2, 5); else if (A === 'chip') g = id === 'choc_chip' ? new THREE.ConeGeometry(unit, unit * 1.4, 8) : rbox(unit * 1.6, unit, unit * 1.2, unit * 0.3, 2); else if (A === 'sprinkle') g = new THREE.CapsuleGeometry(unit * 0.5, unit * 1.6, 2, 5); else if (id === 'cod_roe') g = new THREE.CapsuleGeometry(unit, unit * 3, 4, 8).rotateZ(Math.PI / 2); else if (id === 'sea_urchin') g = new THREE.CapsuleGeometry(unit * 0.5, unit * 2.5, 4, 8).rotateZ(Math.PI / 2); else if (A === 'seedpile') g = sph(unit, 5, 4).scale(1, id === 'lentil' ? 0.5 : 1, 1); else g = sph(unit, 10, 8).scale(1, id === 'chickpea' ? 1 : 0.95, 1.1);
          xf(g, { r: [R() * 3, R() * 3, R() * 3], p: [Math.cos(a) * d, h, Math.sin(a) * d] });
          const col = A === 'sprinkle' ? ['#f27aa8', '#7ac8f2', '#f2d24a', '#8ad86a', '#fbfbf8'][i % 5] : A === 'roe' && id === 'salmon_roe' ? lerpC(r0, '#ffd0a0', 0) : r0;
          parts.push(paint(g, v => (A === 'roe' && id === 'salmon_roe' && v.y - h > unit * 0.5 ? C('#ffb080') : C(col)), A === 'rice' ? 0.04 : 0.1));
          if (id === 'strawberry' || A === 'berry' && id === 'cherry_tomato') {}
        }
        return { g: merge(parts), s: unit * 2, inner: I.acc || r0, cut: A === 'berry' || A === 'grape' ? 'berry' : 'pile', pile: 1 };
      }
      case 'strawberry': case 'raspberry': case 'cherry': {
        const A = I.arch, parts = []; const n = A === 'cherry' ? 4 : 5;
        for (let k = 0; k < n; k++) { let g; if (A === 'strawberry') { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([0.03 * Math.sin(Math.pow(t, 0.7) * Math.PI) * (0.6 + 0.4 * t), -0.035 + t * 0.07]); } g = lathe(pts, 16); } else if (A === 'raspberry') { g = bumpy(sph(0.018, 12, 10).scale(1, 1.15, 1), 0.6, 300); } else g = sph(0.02, 14, 10);
          xf(g, { r: [A === 'cherry' ? 0 : Math.PI / 2 + rr(-0.3, 0.3), rr(0, TAU), 0], p: [rr(-0.05, 0.05), 0.02, rr(-0.05, 0.05)] });
          parts.push(paint(g, v => (A === 'strawberry' && fbm(v.x * 400, v.y * 400 + v.z * 300) > 0.7 ? C('#f2e070') : C(r0)), 0.06));
          if (A === 'strawberry') { const cx = g.boundingSphere ? 0 : 0; }
          if (A === 'cherry') parts.push(solid(tube([[0, 0, 0], [0.005, 0.03, 0.005], [0.02, 0.05, 0]], 0.0018, 6, 3).translate(g.attributes.position.getX(0), 0.04, g.attributes.position.getZ(0)), '#4a6a2a'));
        }
        return { g: merge(parts), s: 0.035, inner: A === 'strawberry' ? '#f2c4c4' : r0, cut: 'berry' };
      }
      case 'noodle': { const parts = [], n = I.id === 'udon' ? 14 : I.id === 'somen' || I.id === 'rice_noodle' || I.id === 'glass_noodle' ? 34 : 24, th = { udon: 0.007, soba: 0.0032, ramen: 0.0035, spaghetti: 0.0035, rice_noodle: 0.0022, glass_noodle: 0.002, somen: 0.0018 }[I.id] || 0.003;
        for (let i = 0; i < n; i++) { const pts = []; const a0 = R() * TAU; for (let k = 0; k < 9; k++) { const t = k / 8, a = a0 + t * rr(5, 9), rad = 0.02 + 0.07 * Math.abs(Math.sin(t * 3 + i)); pts.push([Math.cos(a) * rad, 0.004 + t * 0.03 * (1 - Math.abs(t - 0.5) * 2) + R() * 0.012, Math.sin(a) * rad]); } parts.push(solid(tube(pts, th, 40, 4), r0, 0.04)); }
        if (I.id === 'ramen') for (const p of parts) { const q = p.attributes.position; for (let k = 0; k < q.count; k++) q.setY(k, q.getY(k) + 0.0035 * Math.sin(q.getX(k) * 300)); }
        return { g: merge(parts), s: 0.06, inner: r0, cut: 'pile', pile: 1, noodle: 1 }; }
      case 'shred': { const parts = [], n = I.id === 'bean_sprout' ? 24 : 40; for (let i = 0; i < n; i++) { const a = R() * TAU, L = I.id === 'bean_sprout' ? 0.08 : 0.04; const p0 = [rr(-0.05, 0.05), R() * 0.02, rr(-0.05, 0.05)]; const g = tube([p0, [p0[0] + Math.cos(a) * L * 0.5, p0[1] + 0.006, p0[2] + Math.sin(a) * L * 0.5], [p0[0] + Math.cos(a + 0.4) * L, p0[1], p0[2] + Math.sin(a + 0.4) * L]], I.id === 'bean_sprout' ? 0.0028 : 0.002, 6, 4); parts.push(solid(g, r0, 0.06)); if (I.id === 'bean_sprout') parts.push(solid(xf(sph(0.006, 6, 5).scale(1.3, 1, 1), { p: p0 }), '#e8e070', 0.05)); } return { g: merge(parts), s: 0.02, inner: r0, cut: 'pile', pile: 1 }; }
      case 'bread': { const g = rbox(0.14, 0.03, 0.14, 0.006, 6); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z < -0.03) p.setX(i, p.getX(i) * (1 + 0.15 * Math.cos((z + 0.07) / 0.04 * Math.PI))); } g.computeVertexNormals(); return { g: paint(g, v => (Math.abs(v.y) < 0.012 && (Math.abs(v.x) > 0.06 || Math.abs(v.z) > 0.06) || Math.abs(v.x) > 0.064 || Math.abs(v.z) > 0.064 ? C(I.acc) : C(r0)), 0.08), s: 0.08, inner: r0, flat: 1, cut: 'chunk' }; }
      case 'baguette': { const g = new THREE.CapsuleGeometry(0.04, 0.28, 4, 14); g.rotateZ(Math.PI / 2); g.scale(1, 0.8, 1); return { g: paint(g, v => (v.y > 0.02 && Math.abs(Math.sin(v.x * 40 - v.z * 25)) < 0.18 ? C(I.acc) : C(r0)), 0.1), s: 0.08, inner: I.acc, cut: 'round' }; }
      case 'croissant': { const parts = []; for (let i = 0; i <= 6; i++) { const t = i / 6, a = Math.PI * (0.15 + t * 0.7), r = 0.032 * Math.sin(t * Math.PI) + 0.01; parts.push(solid(xf(sph(r, 12, 8).scale(0.9, 0.75, 1.05), { p: [Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08 - 0.05], r: [0, -a, 0] }), i % 2 ? r0 : lerpC(r0, '#f6d090', 0.4), 0.08)); } return { g: merge(parts), s: 0.06, inner: '#f6e2b0', cut: 'chunk' }; }
      case 'bun': { const g = lathe([[0, 0], [0.05, 0], [0.058, 0.015], [0.05, 0.04], [0.03, 0.055], [0, 0.06]], 20); return { g: solid(g, r0, 0.03), s: 0.08, inner: r0, cut: 'chunk' }; }
      case 'bagel': { const g = new THREE.TorusGeometry(0.045, 0.022, 10, 24); g.rotateX(Math.PI / 2); g.scale(1, 0.75, 1); return { g: paint(g, v => (v.y > 0 ? C(r0) : C(lerpC(r0, '#f6e2b0', 0.5))), 0.06), s: 0.06, inner: '#f6e2b0', cut: 'chunk' }; }
      case 'penne': { const parts = []; for (let i = 0; i < 18; i++) { const g = new THREE.CylinderGeometry(0.006, 0.006, 0.035, 10, 1, true); g.rotateZ(Math.PI / 2); xf(g, { r: [R() * 3, R() * 3, 0], p: [rr(-0.05, 0.05), R() * 0.02, rr(-0.05, 0.05)] }); parts.push(solid(g, r0, 0.05)); } return { g: merge(parts), s: 0.02, inner: r0, cut: 'pile', pile: 1 }; }
      case 'wrapper': { const r = I.id === 'pizza_dough' ? 0.16 : I.id === 'tortilla' || I.id === 'crepe' ? 0.14 : I.id === 'spring_skin' ? 0.12 : 0.06; const n = r < 0.08 ? 3 : 1, parts = []; for (let k = 0; k < n; k++) { const g = new THREE.CircleGeometry(r, 36, 0, TAU); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), d = Math.hypot(x, y) / r; p.setXYZ(i, x * (1 + 0.04 * Math.sin(a * 5)), y * (1 + 0.04 * Math.sin(a * 5)), 0.004 * Math.sin(a * 7) * d); } g.rotateX(-Math.PI / 2); g.translate(rr(-0.01, 0.01), k * 0.003, rr(-0.01, 0.01)); parts.push(paint(g, v => (I.acc && fbm(v.x * 70, v.z * 70) > 0.66 ? C(I.acc) : C(r0)), 0.05)); }
        const m = merge(parts); return { g: merge([m, solid(xf(new THREE.CylinderGeometry(r, r, 0.006, 36), { p: [0, -0.003, 0] }), r0, 0.03)]), s: r * 0.8, inner: r0, flat: 1, cut: 'flat' }; }
      case 'dollop': case 'scoop': case 'paste': { if (I.arch === 'scoop') { const g = bumpy(sph(0.045, 18, 12), 0.15, 25); return { g: solid(g, r0, 0.04), s: 0.06, inner: r0, cut: 'pile' }; } const pts = []; for (let i = 0; i <= 18; i++) { const t = i / 18; pts.push([0.05 * (1 - t) * (0.8 + 0.2 * Math.cos(t * 40)), t * 0.07]); } const g = lathe(pts, 18); const p = g.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x) + v.y * 60; const k = 1 + 0.08 * Math.sin(a * 2); p.setXYZ(i, v.x * k, v.y, v.z * k); } g.computeVertexNormals(); return { g: solid(g, r0, 0.03), s: 0.05, inner: r0, cut: 'pile' }; }
      case 'sprig': case 'anise': case 'blossom': case 'nut': case 'walnut': case 'cashew': case 'seed': case 'flake': {
        const A = I.arch, parts = [];
        if (A === 'sprig') { parts.push(solid(tube([[-0.07, 0, 0], [0, 0.006, 0.004], [0.07, 0, 0]], 0.0018, 10, 4), '#5a4a2a')); for (let i = 0; i < 24; i++) { const t = -0.06 + i * 0.0055; const g = I.id === 'rosemary' ? new THREE.CapsuleGeometry(0.0015, 0.018, 2, 4) : I.id === 'dill' ? new THREE.CapsuleGeometry(0.0006, 0.02, 2, 3) : sph(0.004, 5, 4).scale(1.4, 0.5, 1); xf(g, { r: [0, 0, (i % 2 ? 1 : -1) * 0.9], p: [t, 0.004, (i % 2 ? 1 : -1) * 0.006] }); parts.push(solid(g, I.raw, 0.1)); } return { g: merge(parts), s: 0.02, inner: I.raw, cut: 'flat' }; }
        if (A === 'anise') { for (let i = 0; i < 8; i++) { const g = sph(0.009, 8, 6).scale(2.2, 0.8, 0.9); xf(g, { r: [0, i * TAU / 8, 0], p: [Math.cos(-i * TAU / 8) * 0.018, 0, Math.sin(-i * TAU / 8) * 0.018] }); parts.push(solid(g, I.raw, 0.12)); } const m = merge(parts); return { g: m, s: 0.03, inner: I.raw, cut: 'pile' }; }
        if (A === 'blossom') { for (let k = 0; k < 4; k++) for (let i = 0; i < 5; i++) { const g = sheet(0.012, 0.016, 2, 2, null, t => Math.sin(t * Math.PI) + 0.2); xf(g, { r: [0.4, i * TAU / 5, 0], p: [Math.cos(-i * TAU / 5) * 0.008 + (k % 2) * 0.04, k * 0.002, Math.sin(-i * TAU / 5) * 0.008 + (k >> 1) * 0.04] }); parts.push(solid(g, I.raw, 0.1)); } return { g: merge(parts), s: 0.02, inner: I.raw, cut: 'pile' }; }
        const n = A === 'seed' ? 60 : A === 'flake' ? 30 : 9, u = A === 'seed' ? 0.004 : A === 'flake' ? 0.02 : 0.012;
        for (let i = 0; i < n; i++) { let g; if (A === 'walnut') g = bumpy(sph(u * 1.3, 10, 8).scale(1.1, 0.7, 0.9), 0.5, 200); else if (A === 'cashew') g = new THREE.TorusGeometry(u, u * 0.6, 6, 10, Math.PI * 1.1); else if (A === 'flake') { g = sheet(u, u * 0.8, 3, 3, (x, y) => 0.004 * Math.sin(x * 200)); } else g = sph(u, 8, 6).scale(1.5, 0.6, 0.9);
          xf(g, { r: [R() * 3, R() * 3, R() * 3], p: [rr(-0.045, 0.045), R() * 0.02, rr(-0.045, 0.045)] }); parts.push(solid(g, A === 'flake' ? lerpC(I.raw, '#ffffff', R() * 0.25) : I.raw, 0.12)); }
        return { g: merge(parts), s: u * 2, inner: I.raw, cut: 'pile', pile: 1 };
      }
    }
    // 沒定義到的：不規則一塊（不該出現，留著保險）
    return { g: solid(bumpy(sph(0.05, 14, 10), 0.2, 10), r0), s: 0.06, inner: r0, cut: 'chunk' };
  }

  // ---------- 切開後的一小塊 ----------
  // level：1 對半、2 塊、3 片、4 絲、5 末；回傳 { g, n }（一塊的幾何、幾塊）
  function piece(I, W, level) {
    const s = W.s, raw = C(I.raw), inner = C(W.inner || I.raw);
    const fam = W.cut;
    if (fam === 'pile' || level <= 0) return null;
    if (fam === 'egg') { // 打開＝荷包蛋的樣子（蛋白攤開＋蛋黃）
      const q = I.arch === 'qegg'; const w = new THREE.CircleGeometry(q ? 0.03 : 0.065, 24); const p = w.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), d = Math.hypot(x, y); p.setXYZ(i, x * (1 + 0.15 * Math.sin(a * 3 + 1)), y * (1 + 0.12 * Math.sin(a * 2)), 0.008 * (1 - d / 0.07)); } w.rotateX(-Math.PI / 2);
      const yolkC = C(I.acc || '#f2b01e'); const y = sph(q ? 0.011 : 0.02, 14, 10).scale(1, 0.62, 1).translate(0.004, 0.006, 0);
      if (I.id === 'century_egg' || I.id === 'duck_egg' || I.id === 'onsen_egg') { const g = sph(0.035, 16, 10, 0, TAU, 0, Math.PI / 2); g.scale(1, 1.2, 1); const cap = new THREE.CircleGeometry(0.035, 20).rotateX(-Math.PI / 2); return { g: merge([solid(g, I.id === 'century_egg' ? '#4a3a1e' : '#f8f4ea', 0.06), paint(cap, v => (Math.hypot(v.x, v.z) < 0.018 ? yolkC : C(I.id === 'century_egg' ? '#3a2a1a' : '#f8f4ea')), 0.05)]), n: 2, egg: 0 }; }
      return { g: merge([solid(w, '#fbfbf6', 0.03), solid(y, yolkC, 0.03)]), n: 1, egg: 1, white: 1 };
    }
    if (fam === 'ring' && level >= 3) { const g = new THREE.TorusGeometry(s * 0.45, s * 0.12, 6, 18); g.rotateX(Math.PI / 2); g.scale(1, 0.6, 1); return { g: solid(g, I.raw, 0.05), n: level >= 4 ? 16 : 9 }; }
    if (fam === 'berry') { if (level < 2) return null; const g = sph(s * 0.5, 12, 8, 0, TAU, 0, Math.PI / 2); g.rotateX(Math.PI / 2); g.translate(0, 0, 0); return { g: merge([solid(g, I.raw, 0.05), paint(new THREE.CircleGeometry(s * 0.5, 14), v => lerpC(W.inner || I.raw, '#ffffff', Math.max(0, 0.3 - Math.hypot(v.x, v.y) / s)), 0.05)]).rotateX(Math.PI / 2), n: 10 }; }
    if (fam === 'flat') { // 撕成片 → 切絲 → 碎末
      if (level <= 2) { const n = level === 1 ? 3 : 6, w0 = s * (level === 1 ? 1.0 : 0.65); const g = sheet(w0, w0 * 0.8, 5, 4, (x, y) => 0.008 * Math.sin(x * 50 + y * 30), t => 0.7 + 0.3 * Math.sin(t * 9)); return { g: paint(g, v => (Math.abs(v.x) < 0.004 && I.arch === 'leaf' ? C(I.acc || lerpC(I.raw, '#f2f4d8', 0.55)) : raw), 0.12), n }; }
      if (level <= 4) { const L = Math.max(0.07, s * 1.1), g = sheet(level === 3 ? 0.018 : 0.01, L, 1, 6, (x, y) => 0.006 * Math.sin(y * 40)); return { g: solid(g, I.raw, 0.12), n: level === 3 ? 14 : 26 }; }
      const g = sheet(0.02, 0.016, 1, 1); return { g: solid(g, I.raw, 0.15), n: 40 };
    }
    // 實心的東西：對半 → 塊 → 片 → 絲 → 末
    if (level === 1) { const g = sph(s * 0.62, 16, 10, 0, TAU, 0, Math.PI / 2); g.scale(1, 0.7, 1); const cap = new THREE.CircleGeometry(s * 0.62, 18).rotateX(Math.PI / 2); return { g: bumpy(merge([solid(g, I.raw, 0.08), paint(cap, v => lerpC(W.inner || I.raw, I.raw, Math.pow(Math.hypot(v.x, v.z) / (s * 0.62), 6)), 0.08)]), 0.06, 20), n: 2, flipUp: 1 }; }
    if (level === 2) { const g = bumpy(rbox(s * 0.55, s * 0.42, s * 0.5, s * 0.08, 3), 0.15, 30); return { g: paint(g, v => (v.y > s * 0.15 ? raw : inner), 0.1), n: 6 }; }
    if (level === 3 && fam === 'solid') { // 肉、魚切片：長方形的薄片（生魚片、燒肉片），切面看得到油花或魚肉紋
      const g = bumpy(rbox(s * 0.62, Math.max(0.01, s * 0.11), s * 0.36, 0.006, 3), 0.06, 40); const fish = I.arch === 'fillet';
      return { g: paint(g, v => { if (fish && v.y < -0.003 && I.acc) return C(I.acc); if (fish && Math.abs(Math.sin(v.x * 90 + v.z * 40)) < 0.16) return lerpC(I.raw, '#ffffff', 0.5); if (!fish && I.acc && (Math.abs(v.z) > s * 0.13 || fbm(v.x * 60, v.z * 60) > 0.68)) return C(I.acc); return raw; }, 0.06), n: 8 }; }
    if (level === 3) { if (fam === 'round' || fam === 'solid') { const r = s * 0.42; const g = new THREE.CylinderGeometry(r, r, Math.max(0.006, s * 0.09), 22); bumpy(g, 0.05, 30); return { g: paint(g, v => { const d = Math.hypot(v.x, v.z) / r; if (W.holes && d < 0.75 && [0, 1, 2, 3, 4, 5].some(k => Math.hypot(v.x - Math.cos(k) * r * 0.5, v.z - Math.sin(k) * r * 0.5) < r * 0.16)) return C('#5a4a3a'); if (W.kernels) return d > 0.55 ? C(I.raw) : C('#f2ecc8'); if (W.star) return d > 0.85 ? raw : (Math.abs(Math.sin(Math.atan2(v.z, v.x) * 2.5)) < 0.3 && d < 0.5 ? C('#f8f8e8') : inner); return d > 0.86 ? raw : lerpC(W.inner || I.raw, '#ffffff', d < 0.25 && fam === 'round' ? 0.15 : 0); }, 0.06), n: 9 }; } const g = rbox(s * 0.7, Math.max(0.006, s * 0.1), s * 0.45, 0.003, 2); return { g: paint(g, v => (Math.abs(v.z) > s * 0.18 ? raw : inner), 0.08), n: 9 }; }
    if (level === 4) { const g = new THREE.BoxGeometry(Math.max(0.06, s * 0.9), 0.012, 0.012, 4, 1, 1); return { g: paint(g, v => (v.y > 0 ? raw : inner), 0.1), n: 22 }; }
    const g = bumpy(sph(0.012, 7, 5).scale(1.2, 0.7, 1), 0.3, 120); return { g: paint(g, (v, i) => (i % 3 ? inner : raw), 0.12), n: 40 };
  }
  return { whole, piece, merge, paint, solid, sheet, tube, bumpy };
}
