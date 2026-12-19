/* 本店後廚。窗櫺有凸緣、窗台與榫接橫木；分幅靛藍暖簾下緣留縫。
 * 赤提燈是上窄下鼓的紙胎，以黑漆口輪和竹骨撐住，染紙沿摺痕透光。
 * 抽屜實木面板留縫，拉手兩端嵌銅座。鹽罐有圈足、肩、頸和木塞。
 * 烤盤由鋼板折出四邊，底部長期受熱略褐。鍋鏟為一片薄鋼連到圓角木柄，雙鉚釘固定。
 * 食器邊緣以窯燒釉、木材用不規則纖維分色。靜態零件按材質合併。 */
import * as THREE from 'three';

export function daylight({scene, MD, MESH, canvasTex, R}){
  const {add,rbox,lathe,std,M}=MD;
  const set=new THREE.Group();scene.add(set);
  const wood=M.wood('#db9950','#bb7239'),pale=M.wood('#f5ce94','#e3a866'),brass=M.brass();
  const box=(p,x,y,z,w,h,d,m,r=.01)=>add(p,MESH(rbox(w,h,d,r,3),m),x,y,z);
  const red=std({color:0xc83822}), navy=std({color:0x253e65}), white=std({color:0xfff8df});
  const ink=map=>new THREE.MeshBasicMaterial({map, toneMapped:false});
  const panel=(p,x,y,z,w,h,m)=>add(p,MESH(new THREE.PlaneGeometry(w,h),m,false),x,y,z);
  const sky=canvasTex(768,360,(g,w,h)=>{
    let v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'#7bc9f0');v.addColorStop(1,'#fffbdf');g.fillStyle=v;g.fillRect(0,0,w,h);
    for(let i=0;i<55;i++){g.fillStyle='#ffffff8a';g.beginPath();g.ellipse(R()*w,88+R()*50,18+R()*35,8+R()*20,0,0,Math.PI*2);g.fill()}
    for(let i=0;i<3;i++){g.fillStyle=['#98b8c8','#769da6','#588e85'][i];g.beginPath();g.moveTo(0,h);for(let j=0;j<=32;j++)g.lineTo(j*24,167+i*42+Math.sin(j*.45+i*2)*27+R()*17);g.lineTo(w,h);g.fill()}
    for(let i=0;i<210;i++){let x=R()*w;g.fillStyle=['#6da547','#accf5b','#d6dc70','#4f995e'][i%4];g.beginPath();g.arc(x,340-Math.pow(x/w-.4,2)*420+R()*67,10+R()*31,0,Math.PI*2);g.fill()}
  });
  panel(set,-2.05,1.23,-1.427,2.78,1.9,ink(sky));
  for(let i=0;i<5;i++)box(set,-3.45+.7*i,1.23,-1.36,i%4?.04:.085,1.98,.09,wood);
  for(let y of [.28,1.15,2.17])box(set,-2.05,y,-1.34,2.92,.064,.11,wood);
  box(set,-2.05,.25,-1.28,3.02,.075,.32,pale);
  const fabric=canvasTex(1024,256,(g,w,h)=>{
    g.fillStyle='#23395d';g.fillRect(0,0,w,h);
    for(let i=0;i<4800;i++){g.fillStyle='#e2f0ff12';g.fillRect(R()*w,R()*h,1+R()*3,1)}
    g.fillStyle='#fff1cb';g.font='900 122px "Noto Serif CJK TC",serif';g.textAlign='center';
    [...'招牌菜工房'].forEach((s,i)=>g.fillText(s,(i+.5)*w/5,177));
    for(let i=1;i<5;i++){g.fillStyle='#162b47';g.fillRect(i*w/5-5,0,10,h)}
    g.fillStyle='#e5b878';g.fillRect(0,226,w,4);
  });
  panel(set,.82,.99,-1.415,2.59,.54,ink(fabric));
  box(set,.82,1.29,-1.39,2.82,.058,.06,wood);
  const paper=canvasTex(256,256,(g,w,h)=>{
    for(let y=0;y<h;y++){const a=1-Math.pow(Math.cos(Math.PI*y/15),6);g.fillStyle='rgb('+(201+53*a)+','+(45+35*a)+',29)';g.fillRect(0,y,w,1)}
    g.fillStyle='#ffefc7';g.font='900 50px "Noto Serif CJK TC",serif';g.textAlign='center';
    g.fillText('乾',128,111);g.fillText('杯',128,167)
  });
  const lantern=std({map:paper,emissive:0x6e1907,roughness:.94});
  for(const x of [-3.81,3.62]){
    const l=new THREE.Group();add(set,l,x,1.02,-1.05);
    const bulb=add(l,MESH(lathe([[.125,0],[.19,.05],[.224,.18],[.23,.38],[.215,.55],[.18,.65],[.13,.69]],36),lantern));
    bulb.rotation.y=Math.PI;
    for(let y of [0,.7])add(l,MESH(new THREE.CylinderGeometry(.143,.143,.067,24),M.iron()),0,y);
    box(l,0,1.12,0,.022,.84,.022,M.iron());
  }
  for(let j=0;j<7;j++){
    let x=j*.982-2.945;
    for(let [y,h] of [[-.295,.21],[-.625,.4]]){
      box(set,x,y,2.003,.96,h,.055,pale,.018);
      for(let side of [-1,1])box(set,x+side*.125,y+.03,2.054,.04,.043,.067,brass);
      box(set,x,y+.03,2.086,.302,.043,.04,wood,.015)
    }
  }
  box(set,2.84,1.01,-1.25,1.29,.07,.29,pale);
  const jars=[red,navy,white];
  for(let i=0;i<4;i++){
    const x=2.4+i*.29;
    add(set,MESH(lathe([[0,0],[.086,0],[.11,.04],[.112,.19],[.095,.22],[.085,.23],[.084,.25],[0,.25]],22),jars[i%3]),x,1.052,-1.25);
    add(set,MESH(new THREE.CylinderGeometry(.10,.096,.048,22),wood),x,1.32,-1.25);
    box(set,x,1.17,-1.137,.083,.095,.012,white,.004)
  }
  const leaves=[0x568c3b,0x88ad39,0x387659].map(color=>std({color}));
  for(const [x,y,z] of [[-3.18,.29,-1.24],[3.20,.005,-.56],[-2.96,.005,.37]]){
    add(set,MESH(lathe([[0,0],[.115,0],[.13,.03],[.157,.22],[.17,.23],[.17,.26],[.15,.26],[.145,.235],[0,.235]],24),white),x,y,z);
    for(let i=0;i<19;i++){
      const t=2.4*i,rad=.03+.1*R(),l=add(set,MESH(new THREE.SphereGeometry(1,9,6),leaves[i%3]),x+rad*Math.sin(t),y+.306+R()*.11,z+rad*Math.cos(t));
      l.scale.set(.057,.15,.017);l.rotation.order='YXZ';l.rotation.set(.44+rad*7,t,.16)
    }
  }
  // Static meshes share textures and geometry buffers. Keep transparent surfaces separate.
  function batch(root){
    const groups=new Map();
    root.updateMatrixWorld(true);
    root.traverse(o=>{if(!o.isMesh||o.material.transparent)return;const m=o.material;if(!groups.has(m))groups.set(m,[]);groups.get(m).push(o)});
    for(const [m,list] of groups){
      if(list.length<2)continue;
      const chunks=list.map(o=>{let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return g.applyMatrix4(o.matrixWorld)});
      const merged=MD.merge(chunks);
      if(merged){for(const o of list)o.removeFromParent();root.add(MESH(merged,m,list[0].castShadow))}
      chunks.forEach(g=>g.dispose())
    }
  }
  batch(set);
  function tray(g){
    const steel=std({color:0x88776c,metalness:.62,roughness:.36});
    box(g,-.08,.32,.03,.793,.022,.56,steel,.01);
    for(const side of [-1,1]){
      box(g,-.08,.34,.03+.27*side,.79,.04,.018,steel,.008);
      box(g,-.08+.388*side,.34,.03,.018,.04,.548,steel,.008);
    }
  }
  function spatula(){
    const g=new THREE.Group(),blade=M.steel();
    box(g,0,0,0,.154,.009,.171,blade,.004);
    box(g,0,.023,.153,.046,.012,.155,blade,.005).rotation.x=-.29;
    box(g,0,.064,.337,.058,.035,.248,wood,.016).rotation.x=-.15;
    for(let i of [-1,1])add(g,MESH(new THREE.CylinderGeometry(.007,.007,.009,12),brass),0,.081+i*.012,.337+i*.078);
    scene.add(g);g.visible=false;return g
  }
  return {tray,spatula}
}
