// 漁村南坡。海面中央留白，從村口能望見兩端的燈。
export function harbor({H,WL,bench,seats,box,cyl,sph,glowS,winMat,solidC,sound}) {
  const x=159,z=34,y=H(x,z);
  const oak='#79503b', cedar='#a66942', cream='#ffe3ad', red='#b84e36', blue='#386066';
  const light=winMat('#ffe7ae','#ffb64b');
  const first=seats.length;
  bench(x,z,0,y);
  for(const s of seats.slice(first))s.harbor=true;
  // 椅背搭著一條織毯，海風裡垂下的流蘇朝村子這側。
  const bx=x+.52;
  box(.49,.056,.18,blue,bx,y+1.15,z-.30);
  box(.49,.53,.045,blue,bx,y+.905,z-.383);
  for(const h of [.70,.74,1.06])box(.49,.021,.052,cream,bx,y+h,z-.383);
  for(const angle of [0,Math.PI/2,Math.PI/4,-Math.PI/4]){
    const thread=box(.018,angle===0?.21:.13,.01,cream,bx,y+.90,z-.41);
    thread.rotation.z=angle;
  }
  for(let i=0;i<9;i++)cyl(.012,.017,.08,cream,bx-.21+i*.052,y+.612,z-.383,null,5);
  for(const d of [-1,1]){
    const X=x+d*1.78;
    solidC.push([X,z,.29]);
    cyl(.31,.23,.4,cedar,X,y+.19,z,null,10);
    cyl(.33,.33,.075,cream,X,y+.39,z,null,10);
    cyl(.30,.30,.04,oak,X,y+.43,z,null,10);
    for(let i=0;i<13;i++){
      const u=i*2.4,r=.07+.018*i,px=X+Math.sin(u)*r,pz=z+Math.cos(u)*r;
      const py=y+.54+.16*Math.sin(i*7)**2;
      sph(.10,i%2?'#75905d':'#536a43',px,y+.52,pz,null,1,1.45,1,true);
      sph(.074,[cream,'#fce5dc','#e69176'][i%3],px,py+.06,pz,null,1,.91,1,true);
    }
  }
  function lamp(X,Z,h){
    const Y=H(X,Z);
    solidC.push([X,Z,.16]);
    cyl(.085,.11,h+.18,oak,X,Y+h/2-.09,Z,null,8);
    for(const v of [.17,h-.17])cyl(.113,.113,.075,blue,X,Y+v,Z,null,8);
    cyl(.22,.16,.1,oak,X,Y+h,Z,null,6);
    cyl(.174,.174,.36,light,X,Y+h+.21,Z,null,6);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      cyl(.015,.015,.37,oak,X+.17*Math.sin(a),Y+h+.21,Z+.17*Math.cos(a),null,5);
    }
    cyl(.05,.255,.17,blue,X,Y+h+.47,Z,null,6);
    sph(.045,cream,X,Y+h+.58,Z);
    glowS(X,Y+h+.21,Z,1.85,null,'#ffbe72');
  }
  for(const side of [-1,1]){
    lamp(x+side*2.35,z,1.84);
    // 船纜向兩旁延伸，前面留通路。
    const X=x+side*2.35;
    for(let i=1;i<=2;i++){
      const u=X+side*i*1.45;
      cyl(.093,.105,1.02,oak,u,y+.35,z,null,9);
      cyl(.11,.11,.12,cream,u,y+.66,z,null,9);
      for(let j=0;j<6;j++){
        const f=(j+.5)/6;
        const strand=cyl(.026,.026,.27,cream,u-side*1.45*(1-f),y+.66-.17*Math.sin(f*Math.PI),z,null,6);
        strand.rotation.z=Math.PI/2-side*.36*Math.cos(f*Math.PI);
      }
      for(let k=0;k<4;k++)solidC.push([u-side*k*.3625,z,.085]);
    }
    for(let j=0;j<9;j++){
      const X=x+side*(2.65+j*.34),Z=z-.34-.25*Math.sin(j*2);
      const r=.17+.13*(1+Math.sin(j*4+side));
      sph(r,j%2?'#687276':'#96786a',X,H(X,Z),Z,null,1.25,.76,1,true);
    }
  }
  for(const [dx,dz] of [[-2,10],[2,13],[-1.9,19],[2.1,24],[-2.1,29]])lamp(x+dx,dz,.64);
  // 海岬的小燈塔，位於可走範圍外。
  const a=x-8.5,b=77;
  for(let j=0;j<15;j++){
    const u=j*2.4,r=1.45+.45*Math.cos(j*7);
    sph(r,j%2?'#5b5860':'#64555a',a+Math.sin(u)*j*.48,WL+.48-j*.09,b+Math.cos(u)*j*.29,null,1.6,1,1.1,true);
  }
  cyl(1.55,2.25,2,oak,a,.59,b);
  for(let i=0;i<5;i++)cyl(1.32-i*.11,1.43-i*.11,1.15,i===3?red:cream,a,2.14+i*1.15,b,null,16);
  for(const h of [3,5.5])box(.32,.56,.2,blue,a,h,b-(h===3?1.29:1.04));
  cyl(1.34,1,.32,blue,a,7.45,b);
  cyl(.78,.78,1.42,light,a,8.25,b,null,8);
  for(let i=0;i<8;i++){
    const t=i*Math.PI/4;
    cyl(.055,.055,1.5,blue,a+.78*Math.sin(t),8.25,b+.78*Math.cos(t),null,6);
  }
  cyl(.12,1.17,.85,red,a,9.36,b);
  cyl(.04,.08,.74,blue,a,10,b);
  glowS(a,8.25,b-1,7,null,'#ffb65a');
  // 岸線的礁石分成兩叢，視線中央仍然看得出去。
  for(const side of [-1,1])for(let j=0;j<8;j++){
    const r=.15+.47*Math.sin(j*2)**2;
    sph(r,j%2?'#716264':'#887876',x+side*(2.6+.73*j),WL+.02,41+Math.sin(j*4)*1.4,null,1.52,.77,1,true);
  }
  // 海浪只接既有音效總線。離座時淡出，無額外音檔或計時器。
  let wave;
  function stop(){
    if(!wave)return;
    const {source,gain,ctx}=wave,t=ctx.currentTime;
    gain.gain.setTargetAtTime(0,t,.09);
    source.stop(t+.48);
    wave=null;
  }
  function listen(){
    stop();
    const bus=sound?.();
    if(!bus)return;
    const {ctx,out}=bus,source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
    const buffer=ctx.createBuffer(1,ctx.sampleRate*13,ctx.sampleRate),data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++){
      const u=i/data.length*Math.PI*2;
      data[i]=(Math.random()*2-1)*(.43+.29*Math.sin(2*u+.55*Math.sin(u))+.09*Math.sin(5*u));
    }
    source.buffer=buffer;source.loop=true;
    filter.type='lowpass';filter.frequency.value=950;
    gain.gain.value=0;gain.gain.setTargetAtTime(.18,ctx.currentTime,.7);
    source.connect(filter).connect(gain).connect(out);source.start();
    wave={source,gain,ctx};
  }
  function quiet(hidden){
    if(wave)wave.gain.gain.setTargetAtTime(hidden?0:.18,wave.ctx.currentTime,.14);
  }
  return {listen,stop,quiet};
}
