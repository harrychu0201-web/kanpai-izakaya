// 沙灘地標沿步行方向左右錯開。只使用場景共用材質和靜態合併。
export function beach({scene,Group,H,box,cyl,sph,glowS,winMat,KEEP,solidC}) {
  const wood='#a96138', cream='#fff0ce', mint='#65cbb9', pink='#fa8878', sand='#eab672';
  const light=winMat(cream,'#ffbe57');
  function place(x,z,angle,r) {
    const g=new Group();
    g.position.set(x,H(x,z),z); g.rotation.y=angle; scene.add(g);
    KEEP.push([x,z,1.8]);
    if(r) solidC.push([x,z,r]);
    return g;
  }
  const castle=place(-19.8,23.2,-1.25,.8);
  cyl(.51,.65,.42,sand,0,.19,0,castle);
  for(const [x,z,h] of [[0,0,.92],[.38,.28,.6],[-.38,.28,.6],[0,-.45,.7]]) {
    cyl(.19,.25,h,sand,x,h/2,z,castle);
    cyl(.22,.19,.09,'#ffd697',x,h,z,castle);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      box(.09,.1,.085,sand,x+.17*Math.sin(a),h+.07,z+.17*Math.cos(a),castle).rotation.y=a;
    }
  }
  sph(.15,'#865234',0,.1,.6,castle,1,1.45,.25);
  cyl(.014,.014,.56,wood,0,1.2,0,castle,6);
  box(.32,.17,.025,winMat(pink,'#ff6355'),.16,1.39,0,castle);
  cyl(.18,.13,.3,pink,-.83,.15,.1,castle);
  cyl(.19,.19,.035,cream,-.83,.3,.1,castle);
  box(.04,.5,.04,mint,-.8,.48,.1,castle).rotation.z=-.28;
  const mat=place(-11,28.2,.24,0);
  box(2.6,.05,1.95,cream,0,.015,0,mat);
  for(let i=-4;i<=4;i++) box(.14,.009,1.95,pink,i*.28,.044,0,mat);
  for(let i=-3;i<=3;i++) box(2.6,.009,.115,'#ffb191',0,.05,i*.27,mat);
  for(const x of [-.72,.72]) sph(.37,x<0?mint:pink,x,.14,.36,mat,1,.36,.84);
  box(.65,.37,.42,wood,.63,.23,-.53,mat);
  box(.7,.06,.47,sand,.63,.44,-.53,mat);
  for(const x of [.45,.81]) box(.045,.405,.48,'#753f26',x,.26,-.53,mat);
  cyl(.29,.25,.04,cream,0,.08,0,mat);
  for(const x of [-.12,.1]) sph(.12,'#ff7154',x,.18,0,mat);
  function lantern(g,x,y,z) {
    cyl(.13,.13,.32,light,x,y,z,g,10);
    for(const d of [-.18,.18]) cyl(.15,.15,.05,wood,x,y+d,z,g,10);
    glowS(x,y,z,1.45,g,'#ffb454');
  }
  lantern(castle,.87,.24,.24);
  lantern(mat,-.88,.27,-.55);
  const cart=place(-1,24.2,-1.1,1.15);
  box(2,.83,.94,wood,0,.59,0,cart);
  box(2.2,.1,1.09,sand,0,1.04,0,cart);
  for(const x of [-.91,.91]){
    cyl(.055,.055,1.25,wood,x,1.68,-.36,cart,8);
    cyl(.27,.27,.12,'#673821',x,.27,.5,cart).rotation.x=1.57;
    cyl(.12,.12,.14,sand,x,.27,.5,cart).rotation.x=1.57;
    lantern(cart,x,1.86,.35);
  }
  for(let i=-4;i<=4;i++){
    const c=i%2?cream:mint,x=i*.26;
    box(.26,.11,1.52,c,x,2.28,0,cart).rotation.x=.18;
    sph(.13,c,x,2.1,.74,cart,1,1,.31);
    box(.25,.44,.04,c,x*.8,.77,.49,cart);
  }
  for(const [x,c] of [[-.48,pink],[0,mint],[.48,'#ffcf51']]){
    cyl(.19,.09,.16,cream,x,1.17,.14,cart);
    sph(.17,c,x,1.28,.14,cart);
  }
}
