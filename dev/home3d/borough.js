/* 町屋構造。坡屋頂沿屋脊覆兩面陶瓦，逐排壓住下排，收邊深色滴水瓦，
   屋脊半圓筒扣住斜面。煙囪砌磚，上緣雙層出挑，孔口燻黑。
   窗邊木百葉由兩根挺框夾住斜葉片，窗楣承遮雨篷，門前棕櫚墊鑲深邊。
   街燈用青銅抱箍連接燈柱與琥珀玻璃；噴泉池以銅箍收邊。 */
import { Color, Group, Mesh, TorusGeometry } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Combine the solid painted parts of each facade into one vertex-coloured mesh.
export function cottage(g,ex,top,bz,dz,box,cyl,lam) {
 const trim=new Group(), wood='#684034',ivory='#ffedc9',bronze='#385454';
 const shade=(c,v)=>'#'+new Color(c).multiplyScalar(v).getHexString();
 const b=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,trim);
 if (ex.roof==='gable'){
  const angle=Math.atan2(1.9,2.6), len=Math.hypot(1.9,2.6);
  for(const side of [-1,1]){
   for(let row=0;row<8;row++){
    const t=(row+.5)/8;
    b(6.14,.092,len/8+.032,shade(ex.roofC,[.83,.93,1,.88][row%4]),0,top+1.92-t*1.9,bz+side*t*2.6).rotation.x=side*angle;
    b(6.17,.061,.067,shade(ex.roofC,.52),0,top+1.91-(row+1)*1.9/8,bz+side*(row+1)*2.6/8).rotation.x=side*angle;
   }
   for(let j=-8;j<=8;j++){
    const cap=cyl(.046,.046,len,shade(ex.roofC,1.16),j*.37,top+1.033,bz+side*1.30,trim,6);
    cap.rotation.x=side*(angle+Math.PI/2);
   }
   b(6.26,.135,.17,wood,0,top-.06,bz+side*2.6);
   b(6.28,.062,.18,ivory,0,top+.014,bz+side*2.6);
  }
  const ridge=cyl(.148,.148,6.32,shade(ex.roofC,.55),0,top+1.9,bz,trim,12);
  ridge.rotation.z=Math.PI/2;
  for(let j=0;j<6;j++) b(.64,.19,.58,j%2?'#955042':'#be6847',1.94,top+1.28+j*.204,bz-.66);
  b(.8,.14,.74,ivory,1.94,top+2.47,bz-.66);b(.48,.02,.42,'#412e30',1.94,top+2.55,bz-.66);
 }
 if(ex.roof==='hip'){
  // Matching courses wrap all four sloping faces.
  for(let row=1;row<=7;row++){
   const f=row/7, x=.6+2.55*f,z=2.55*f,y=top+1.67-1.7*f;
   for(const side of [-1,1]){
    b(2*x+.07,.068,.096,shade(ex.roofC,.66),0,y,bz+side*z);
    b(.096,.068,2*z+.07,shade(ex.roofC,.66),side*x,y,bz);
   }
  }
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const rib=cyl(.084,.1,3.99,shade(ex.roofC,.62),sx*1.875,top+.85,bz+sz*1.275,trim,8);
   rib.quaternion.setFromUnitVectors(rib.up,rib.up.clone().set(2.55*sx,-1.7,2.55*sz).normalize());
  }
  b(1.34,.17,.22,shade(ex.roofC,.58),0,top+1.68,bz);
 }else if(ex.roof==='round'){
  for(let j=-4;j<=4;j++){
   const hoop=new Mesh(new TorusGeometry(2.56,.046,5,24,Math.PI),lam(shade(ex.roofC,.65)));
   hoop.position.set(j*.71,top,bz);hoop.rotation.y=Math.PI/2;hoop.scale.y=.72;trim.add(hoop);
  }
 }else if(ex.roof==='flat'){
  for(const sign of [-1,1]){
   b(5.75,.1,.12,wood,0,top+1.03,bz+sign*2.05);
   for(let j=-4;j<=4;j++)b(.065,.45,.065,bronze,j*.68,top+.84,bz+sign*2.05);
  }
 }
 for(const sign of [-1,1]){
  const x=sign*1.75;
  for(const edge of [-1,1]){
   const sx=x+edge*.765;
   b(.276,1.1,.09,bronze,sx,2.05,dz+.075);
   for(let i=0;i<6;i++) b(.224,.12,.064,'#549289',sx,1.66+i*.155,dz+.13).rotation.x=-.3;
  }
  b(1.94,.095,.43,wood,x,2.74,dz+.16).rotation.x=.12;
  b(1.96,.055,.46,ivory,x,2.8,dz+.16).rotation.x=.12;
  if(ex.garden!=='none'){
   for(let j=0;j<5;j++){
    const xx=x-.44+j*.22,yy=1.58+.036*Math.sin(13*j+x);
    b(.03,.24,.04,'#416435',xx,1.45,dz+.39);
    for(const h of [-1,1])b(.13,.053,.07,'#5a883e',xx+.049*h,1.47,dz+.39).rotation.z=h*.48;
    const petal=j%2?'#f4983d':'#e74567';
    for(let k=0;k<5;k++){
     const a=k*1.25664;
     const p=cyl(.044,.03,.052,petal,xx+Math.cos(a)*.055,yy+Math.sin(a)*.055,dz+.421,trim,5);
     p.rotation.x=1.1;
    }
    cyl(.038,.032,.07,'#ffde68',xx,yy,dz+.445,trim,6).rotation.x=1.57;
   }
  }
  if (ex.garden!=='none')for(let i=0;i<5;i++)b(.13,.105,.045,'#cf9354',x-.4+i*.2,1.275,dz+.51);
  cyl(.055,.055,3.09,bronze,sign*2.63,1.72,dz+.19,trim,8);
  for(const y of [.42,2.96])cyl(.076,.076,.09,'#cc975b',sign*2.63,y,dz+.19,trim,8);
 }
 const y=Number(ex.porch) ? .326 : .038;
 b(1.38,.04,.78,wood,0,y,dz+.65);
 for(let j=-6;j<=6;j++)b(.095,.012,.63,j%2?'#bd8544':'#d19b59',j*.094,y+.026,dz+.65);
 trim.updateMatrixWorld(true);
 const parts=[];
 for(const m of trim.children){
  const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry;
  geo.applyMatrix4(m.matrixWorld);
  const col=geo.attributes.normal.clone(),c=m.material.color;
  for(let j=0;j<col.count;j++)col.setXYZ(j,c.r,c.g,c.b);
  geo.setAttribute('color',col); parts.push(geo);
 }
 const batch=new Mesh(mergeGeometries(parts),lam('#ffffff',{vertexColors:true}));
 batch.castShadow=batch.receiveShadow=true;g.add(batch);
}
export function ring(parent,r,t,y,material){
 const m=new Mesh(new TorusGeometry(r,t,6,48),material);m.rotation.x=Math.PI/2;m.position.y=y;parent.add(m);return m;
}
