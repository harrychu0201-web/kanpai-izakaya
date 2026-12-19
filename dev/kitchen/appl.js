/* 招牌菜工房：廚房電器模型（2026-12-18，Harry 要「像真正的廚房一樣」）
   和果子屋的模型庫（models.js 的 lathe／rbox／材質）照真實構造做；食材與用具另外在 src.js。

   【真實構造拆解】
   ◇ 冰箱（復古雙門，琺瑯奶油色）：外殼是四片牆＋頂＋底＋背板圍出真的箱腔（不是實心方塊）；倒角圓角約 9cm。
     下門大、鉸鍊在右邊、往左開；上門是冷凍庫小門；門把是不鏽鋼直棒＋兩個座；箱腔內：三片玻璃層板、最下面蔬果抽屜、
     頂上一條發亮的燈。門內側有一排小置物格（只做框，不做瓶子）。底下四隻小腳、前面有一條鉻條。
   ◇ 電鍋（大同式）：外鍋是旋轉體——底裙、微微鼓起的鍋身、上緣收口；兩側是黑色電木提把（半圈）；正面是一根開關桿
     （往下壓＝煮、煮完「喀」一聲彈起來）和一顆紅色指示燈；上蓋是鋁製圓頂＋黑色把手；內鍋是鋁製、口緣外翻架在外鍋上；
     內鍋壁有一圈水位線。外鍋和內鍋之間的空隙是「外鍋水」。
   ◇ 電炸鍋（桌上型）：不鏽鋼方槽＋黑色塑膠把手底座；槽裡是一整池油；炸籃是鋼絲網框（網格用貼圖＋邊框做成真的框）、
     黑色長柄往右上方伸；後面有掛鉤，炸籃提起來掛在上面；正面一顆旋鈕＋指示燈。
   ◇ 瓦斯爐：不鏽鋼面板、兩個鑄鐵爐頭（一圈小火孔）、前面兩顆黑旋鈕（轉開有火）。藍色火焰是一圈小錐，轉開才亮。
   ◇ 烤箱：用和果子屋做好的 ovenP（真的有爐腔、門能掀開），旋鈕加大碰撞區方便手指點。
   用久的痕跡：電鍋鍋緣有一圈淡淡的水垢色、炸鍋槽邊有油漬、爐頭中心偏黑。 */
import * as THREE from 'three';

export function createAppliances({ MD, MESH, canvasTex, D }) {
  const { M, mat, std, phys, lathe, rbox, add } = MD;
  const TAU = Math.PI * 2;
  const enamel = () => mat('fr_enamel', () => std({ color: 0x62b699, roughness: 0.28, envMapIntensity: 1.2 }));
  const steelM = () => M.steel();
  const black = () => mat('bakelite', () => std({ color: 0x1c1816, roughness: 0.35 }));
  const hit = (g, r, x, y, z, tag) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); h.position.set(x, y, z); h.userData.tag = tag; h.visible = false; g.add(h); return h; };
  const netTex = () => canvasTex(128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 5; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 8); x.lineTo(w, i * h / 8); x.stroke(); } });

  // ---------- 冰箱 ----------
  function fridgeP(g) {
    const W = 0.9, Dp = 0.7, Hh = 1.62, t = 0.05, en = enamel();
    add(g, MESH(rbox(t, Hh, Dp, 0.02), en), -W / 2 + t / 2, Hh / 2 + 0.06, 0); add(g, MESH(rbox(t, Hh, Dp, 0.02), en), W / 2 - t / 2, Hh / 2 + 0.06, 0);
    add(g, MESH(rbox(W, t, Dp, 0.025), en), 0, Hh + 0.06 - t / 2, 0); add(g, MESH(rbox(W, t, Dp, 0.025), en), 0, 0.06 + t / 2, 0);
    add(g, MESH(rbox(W - 0.04, Hh, t, 0.01), mat('fr_back', () => std({ color: 0xdfe6ea, roughness: 0.6 }))), 0, Hh / 2 + 0.06, -Dp / 2 + t / 2);
    // 箱腔：三片玻璃層板、蔬果抽屜、頂燈
    for (const y of [0.52, 0.82, 1.08]) add(g, MESH(rbox(W - 0.12, 0.012, Dp - 0.12, 0.004), M.glass()), 0, y, 0.02);
    add(g, MESH(rbox(W - 0.14, 0.18, Dp - 0.16, 0.03), mat('fr_drawer', () => phys({ color: 0xcfe4e8, roughness: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 }))), 0, 0.2, 0.02);
    add(g, MESH(new THREE.BoxGeometry(W - 0.2, 0.012, 0.05), mat('fr_lamp', () => std({ color: 0xfff6dc, emissive: 0xfff0c8, emissiveIntensity: 1.6 }))), 0, Hh + 0.01, -0.1);
    add(g, MESH(rbox(W - 0.1, 0.012, 0.01, 0.003), steelM()), 0, 1.2, Dp / 2 - 0.02); // 冷凍庫分隔
    // 冷凍庫小門（不開）
    const fz = new THREE.Group(); fz.position.set(0, 1.42, Dp / 2); g.add(fz); add(fz, MESH(rbox(W, 0.42, 0.06, 0.04), en), 0, 0, 0.0);
    add(fz, MESH(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 10), steelM()), -W / 2 + 0.08, 0, 0.075);
    for (const s of [-1, 1]) add(fz, MESH(new THREE.CylinderGeometry(0.01, 0.01, 0.04, 8), steelM()), -W / 2 + 0.08, s * 0.09, 0.05).rotation.x = Math.PI / 2;
    // 下門：鉸鍊在右邊（x=+W/2），往左開
    const door = new THREE.Group(); door.position.set(W / 2, 0.06, Dp / 2); g.add(door); g.userData.door = door;
    add(door, MESH(rbox(W, 1.12, 0.06, 0.045), en), -W / 2, 0.58, 0);
    add(door, MESH(rbox(W - 0.1, 0.012, 0.05, 0.004), steelM()), -W / 2, 0.14, 0.04); // 鉻條
    add(door, MESH(new THREE.CylinderGeometry(0.013, 0.013, 0.55, 10), steelM()), -W + 0.09, 0.62, 0.085);
    for (const y of [0.4, 0.84]) add(door, MESH(new THREE.CylinderGeometry(0.009, 0.009, 0.05, 8), steelM()), -W + 0.09, y, 0.06).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) add(door, MESH(rbox(W - 0.2, 0.012, 0.07, 0.004), M.glass()), -W / 2, 0.3 + i * 0.28, -0.05); // 門內側置物格
    add(door, MESH(rbox(0.1, 0.03, 0.01, 0.005), M.brass()), -W / 2, 1.0, 0.035); // 小銘牌
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, MESH(new THREE.CylinderGeometry(0.035, 0.03, 0.06, 10), steelM()), sx * 0.36, 0.03, sz * 0.26);
    // 薄鋼板門縫、銘牌、日曆紙與磁釘
    add(g,MESH(rbox(.86,.024,.055,.008),black()),0,1.215,.35);
    const note=canvasTex(128,158,(c,w,h)=>{
      c.fillStyle='#fff0c7';c.fillRect(0,0,w,h);c.fillStyle='#a32e20';c.font='bold 32px serif';c.fillText('仕込',30,52);
      c.fillStyle='#87543c';for(let i=0;i<3;i++)c.fillRect(21,74+i*23,82-i*8,5)
    });
    add(door,MESH(rbox(.231,.278,.009,.003),std({map:note})),-.26,.72,.04).rotation.z=-.13;
    for(let i=0;i<2;i++)add(door,MESH(new THREE.SphereGeometry(.031,16,10),std({color:i?0xffbc1e:0xc33221})),-.27-i*.31,.83-i*.16,.057);
    for(const y of [.52,.82,1.08])add(g,MESH(rbox(.78,.025,.025,.009),std({color:0xe7ffff})),0,y,.305);
    hit(g, 0.45, -0.05, 0.7, 0.3, 'fridge');
  }

  // ---------- 電鍋 ----------
  function riceP(g, st) {
    const bodyM = mat('rc_body', () => std({ color: 0xc63522, metalness: 0.16, roughness: 0.28, envMapIntensity: 1.3 }));
    add(g, MESH(lathe([[0, 0], [0.25, 0], [0.275, 0.02], [0.29, 0.07], [0.31, 0.2], [0.305, 0.34], [0.29, 0.395], [0.28, 0.41], [0.268, 0.4], [0.262, 0.38], [0.262, 0.1], [0.2, 0.09], [0, 0.09]], 48), bodyM));
    // 鍋緣水垢色
    const rim = MESH(new THREE.TorusGeometry(0.274, 0.006, 6, 48), std({ color: 0xb8a888, roughness: 0.7 })); rim.rotation.x = Math.PI / 2; add(g, rim, 0, 0.405);
    for (const s of [-1, 1]) { const h = MESH(new THREE.TorusGeometry(0.07, 0.014, 8, 20, Math.PI), black()); h.rotation.set(0, 0, -s * Math.PI / 2); add(g, h, s * 0.31, 0.3); add(g, MESH(rbox(0.04, 0.05, 0.05, 0.01), black()), s * 0.305, 0.3, 0).rotation.z = 0; }
    add(g, MESH(rbox(0.12, 0.05, 0.012, 0.005), M.brass()), 0, 0.3, 0.305); // 廠牌
    // 外鍋水（掀蓋才看得到的一圈水面，高度依 st.outer）
    const ow = MESH(new THREE.RingGeometry(0.236, 0.262, 40), std({ color: 0xbcd4d8, roughness: 0.05, transparent: true, opacity: 0.75, side: THREE.DoubleSide }), false); ow.rotation.x = -Math.PI / 2; ow.position.y = 0.12; ow.visible = false; g.add(ow); st.owater = ow;
    // 內鍋：鋁製，口緣外翻架在外鍋上
    const inner = new THREE.Group(); g.add(inner); st.potG = inner;
    add(inner, MESH(lathe([[0, 0.12], [0.205, 0.12], [0.225, 0.14], [0.236, 0.3], [0.24, 0.37], [0.275, 0.405], [0.28, 0.412], [0.268, 0.414], [0.234, 0.385], [0.228, 0.3], [0.21, 0.15], [0, 0.145]], 44), mat('rc_pot', () => std({ color: 0xdadde0, metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide }))));
    const ln = MESH(new THREE.TorusGeometry(0.220, 0.005, 4, 48), std({ color: 0xc8281e, roughness: 0.5 })); ln.rotation.x = Math.PI / 2; ln.position.y = 0.27; inner.add(ln);
    const wt = MESH(new THREE.CircleGeometry(0.2, 40), std({ color: 0xd2e4e8, roughness: 0.05, transparent: true, opacity: 0.7, envMapIntensity: 1.5 }), false); wt.rotation.x = -Math.PI / 2; wt.position.y = 0.15; wt.visible = false; inner.add(wt); st.iwater = wt;
    // 開關桿與指示燈
    const sw = new THREE.Group(); sw.position.set(0, 0.17, 0.3); g.add(sw); st.sw = sw;
    add(sw, MESH(rbox(0.07, 0.03, 0.09, 0.012), black()), 0, 0, 0.04); add(sw, MESH(rbox(0.1, 0.014, 0.014, 0.005), steelM()), 0, -0.02, 0.02);
    st.lamp = add(g, MESH(new THREE.SphereGeometry(0.014, 10, 8), std({ color: 0x5a1010, emissive: 0xff2a10, emissiveIntensity: 0.0 })), 0.09, 0.2, 0.298);
    // 上蓋：鋁製圓頂＋黑把手
    const lid = new THREE.Group(); lid.position.y = 0.41; g.add(lid); st.lid = lid;
    add(lid, MESH(lathe([[0, 0.12], [0.07, 0.118], [0.15, 0.1], [0.24, 0.06], [0.285, 0.02], [0.29, -0.005], [0.28, -0.008], [0.23, 0.04], [0.12, 0.09], [0, 0.098]], 44), bodyM));
    add(lid, MESH(new THREE.CylinderGeometry(0.03, 0.036, 0.04, 14), black()), 0, 0.135); add(lid, MESH(new THREE.SphereGeometry(0.034, 14, 10), black()), 0, 0.16);
    hit(lid, 0.18, 0, 0.07, 0, 'lid'); hit(g, 0.1, 0, 0.17, 0.32, 'switch');
  }

  // ---------- 電炸鍋 ----------
  function fryerP(g, st) {
    const sM = mat('fy_steel', () => std({ color: 0xc8ccd0, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.3 }));
    const W = 0.66, Dp = 0.5, Hh = 0.34, t = 0.03;
    add(g, MESH(rbox(W, 0.05, Dp, 0.02), black()), 0, 0.025); // 底座
    add(g, MESH(rbox(t, Hh, Dp, 0.012), sM), -W / 2 + t / 2, 0.05 + Hh / 2); add(g, MESH(rbox(t, Hh, Dp, 0.012), sM), W / 2 - t / 2, 0.05 + Hh / 2);
    add(g, MESH(rbox(W, Hh, t, 0.012), sM), 0, 0.05 + Hh / 2, -Dp / 2 + t / 2); add(g, MESH(rbox(W, Hh, t, 0.012), sM), 0, 0.05 + Hh / 2, Dp / 2 - t / 2);
    add(g, MESH(rbox(W - 0.06, 0.02, Dp - 0.06, 0.008), mat('fy_in', () => std({ color: 0x3a3c3e, metalness: 0.7, roughness: 0.4 }))), 0, 0.07);
    const oil = MESH(new THREE.PlaneGeometry(W - 0.08, Dp - 0.08), phys({ color: 0xffba33, roughness: 0.09, transparent: true, depthWrite:false, opacity: 0.46, clearcoat: 1, envMapIntensity: 1.5 }), false); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.3; g.add(oil); st.oil = oil;
    // 槽口的薄油痕只留在鋼板上，中央能看見網籃和食材。
    const stain=std({color:0x965916,transparent:true,opacity:.38,depthWrite:false});
    for(const side of [-1,1]){
      const edge=MESH(new THREE.PlaneGeometry(.013,Dp-.03),stain,false);
      add(g,edge,side*(W/2-.015),.391,0).rotation.x=-Math.PI/2;
    }
    // 旋鈕＋指示燈
    st.knob = add(g, MESH(new THREE.CylinderGeometry(0.045, 0.05, 0.04, 20), black()), 0.2, 0.13, Dp / 2 + 0.01); st.knob.rotation.x = Math.PI / 2; add(st.knob, MESH(rbox(0.012, 0.03, 0.012, 0.003), M.brass()), 0, 0.025, 0.012);
    st.lamp = add(g, MESH(new THREE.SphereGeometry(0.014, 10, 8), std({ color: 0x5a1010, emissive: 0xff2a10, emissiveIntensity: 0 })), 0.1, 0.13, Dp / 2 + 0.01);
    hit(st.knob.parent, 0.12, 0.2, 0.13, Dp / 2 + 0.05, 'knob');
    // 掛鉤（後面）
    add(g, MESH(rbox(0.3, 0.03, 0.04, 0.01), black()), 0, 0.42, -Dp / 2 - 0.02); add(g, MESH(rbox(0.03, 0.22, 0.04, 0.01), black()), 0, 0.31, -Dp / 2 - 0.02);
    // 炸籃（鋼絲網框＋黑長柄）：整組一起上下
    const bk = new THREE.Group(); g.add(bk); st.basket = bk;
    const nt = netTex(); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(3, 1);
    const net = std({ map: nt, alphaMap: nt, alphaTest: 0.35, metalness: 0.7, roughness: 0.4, color: 0xd0d0d0, side: THREE.DoubleSide });
    const bw = 0.5, bd = 0.38, bh = 0.13; // 框內寬、深、高
    const floor = MESH(new THREE.PlaneGeometry(bw, bd), net); floor.rotation.x = -Math.PI / 2; add(bk, floor, 0, 0.0); const f2 = floor.clone(); f2.material = net;
    for (const s of [-1, 1]) { add(bk, MESH(new THREE.PlaneGeometry(bd, bh), net), s * bw / 2, bh / 2).rotation.y = Math.PI / 2; add(bk, MESH(new THREE.PlaneGeometry(bw, bh), net), 0, bh / 2, s * bd / 2); }
    for (const [x, z, lx, lz] of [[0, bd / 2, bw, 0.014], [0, -bd / 2, bw, 0.014], [bw / 2, 0, 0.014, bd], [-bw / 2, 0, 0.014, bd]]) add(bk, MESH(rbox(lx, 0.014, lz, 0.005), steelM()), x, bh, z);
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) add(bk, MESH(new THREE.CylinderGeometry(0.007, 0.007, bh, 6), steelM()), x * bw / 2, bh / 2, z * bd / 2);
    // 籃右側雙折臂接隔熱柄，提放時不碰後方加熱器。
    for(const z of [-.055,.055])add(bk,MESH(rbox(.195,.017,.016,.006),steelM()),.33,.171,z).rotation.z=.50;
    add(bk,MESH(rbox(.34,.061,.14,.029),black()),.56,.219,0);
    for(let j=0;j<5;j++)add(bk,MESH(rbox(.012,.006,.10,.002),steelM()),.50+j*.033,.249,0);
    hit(bk,.15,.57,.21,0,'basket');hit(bk,.18,0,.05,0,'basket');
  }

  // ---------- 瓦斯爐面 ----------
  function hobP(g, st, xs) {
    const L = (xs[xs.length - 1] - xs[0]) + 1.1;
    add(g, MESH(rbox(L, 0.1, 0.78, 0.03), mat('hob_steel', () => std({ color: 0xaeb2b6, metalness: 0.85, roughness: 0.32 }))), (xs[0] + xs[xs.length - 1]) / 2, 0.05);
    st.flames = []; st.knobs = [];
    xs.forEach((x, i) => {
      add(g, MESH(lathe([[0, 0.1], [0.12, 0.1], [0.14, 0.108], [0.14, 0.125], [0.11, 0.125], [0.1, 0.112], [0, 0.112]], 24), M.iron()), x, 0, 0);
      const fl = new THREE.Group(); fl.position.set(x, 0.12, 0); g.add(fl); st.flames.push(fl);
      for (let k = 0; k < 32; k++) { const a = k * TAU / 32; const c = MESH(new THREE.ConeGeometry(0.016, 0.058, 7), mat('flame', () => std({ color: 0x4a7aff, emissive: 0x3a6aff, emissiveIntensity: 2, transparent: true, opacity: 0.85 })), false); c.position.set(Math.cos(a)*(i?.33:.376),.014,Math.sin(a)*(i?.33:.376)); fl.add(c); }
      fl.visible = false;
      const kb = new THREE.Group(); kb.position.set(x, 0.05, 0.4); g.add(kb); st.knobs.push(kb);
      const cyl = MESH(new THREE.CylinderGeometry(0.056, 0.059, 0.053, 24), black()); cyl.rotation.x = Math.PI / 2; kb.add(cyl); add(kb, MESH(rbox(0.01, 0.03, 0.01, 0.003), M.brass()), 0, 0.028, 0.032);
      hit(g, 0.1, x, 0.05, 0.43, 'knob' + i);
    });
  }
  return { fridgeP, riceP, fryerP, hobP };
}
