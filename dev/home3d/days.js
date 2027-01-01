// 只接手兩人的空閒時段。受邀同行、登門都由 familiar 優先處理。
export const shore={x:154.8,z:30.3,radius:5.2};
export const field={x:170.25,z:-117.95};
export function routine(h){
  const pair=h>=10&&h<13?2:h>=16&&h<19?10:null;
  return [h<6?6:h<10?2:h<13?0:h<16?1:h<18?3:h<20?5:9,pair??(h<9?3:h<17?7:6),pair??(h<10?1:h<18?2:5)];
}
export function releaseWalk(p){
  if(!p?.together)return;
  p.together=null;p.sit=false;p.pose=null;p.poseHd=undefined;p.place=null;p.goal=null;p.moving=false;
}
// 各自沿一側走。雨勢改變時從當前位置折返，談話時兩人一起停步。
export function advance(p,i,at,dt,time,rain,paused,H,blocked){
  const sea=at===10,site=sea?shore:field,side=i===1?-1:1;
  const x=site.x+side*.565;
  if(p.together!==at||p.gone){
    p.together=at;p.gone=false;p.x=p.lx=x;p.z=p.lz=site.z+(sea?1.85:1.1);p.goal=null;p.wasNear=false;
  }
  p.moving=false;
  const target=sea||rain?0:1.62-1.42*Math.cos(time*.64);
  const diff=site.z+target-p.z;
  const step=Math.sign(diff)*Math.min(Math.abs(diff),dt*(rain?2.22:sea?.85:1.13));
  const z=p.z+step;
  if(!paused&&Math.abs(step)>.0001&&((sea&&z-site.z<.53)||!blocked(x,z,.21))&&Math.abs(H(x,z)-H(p.x,p.z))<.28){
    p.z=z;p.ph=(p.ph||0)+Math.abs(step)*7;p.moving=true;
  }
  p.y=H(x,p.z);
  const settled=Math.abs(p.z-site.z)<.025;
  if(sea&&settled){
    p.sit=true;p.sitY=p.y+.55;p.pose='sit';p.poseHd=-side*(.43+.18*Math.sin(time*.8));
    p.sitF=[Math.sin(p.poseHd),Math.cos(p.poseHd)];p.y+=.55-(p.ch?.hipH||.5)*p.h*.9;
  }else{
    p.sit=false;p.pose=null;p.poseHd=undefined;p.hd2=p.moving?(step>0?0:Math.PI):-side*1.18;
  }
  return settled;
}
