import * as T from 'three';
// 天象跟著玩家附近的天空，不建立第二張大地圖。
export function skyWalk(parent){
  const bow=new T.Group(),streaks=new T.Group();
  parent.add(bow,streaks);
  for(const [i,color] of [0xff9585,0xffc46e,0xffec9c,0x89d7af,0x85cdea,0xb6a6f7].entries()){
    const mesh=new T.Mesh(new T.RingGeometry(41+i*.85,41.9+i*.85,80,1,0,Math.PI),
      new T.MeshBasicMaterial({color,transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide}));
    bow.add(mesh);
  }
  for(let i=0;i<5;i++){
    const g=new T.PlaneGeometry(.12,5);
    const m=new T.MeshBasicMaterial({color:0xffedc2,transparent:true,depthWrite:false,side:T.DoubleSide});
    const meteor=new T.Mesh(g,m);
    meteor.rotation.z=-.96;streaks.add(meteor);
  }
  let wasRain=false,until=0;
  return (t,h,sky,x,y,z)=>{
    if(wasRain&&sky===1)until=t+75;
    wasRain=sky===2;
    bow.visible=sky===1&&h>6&&h<18&&t<until;
    if(bow.visible)bow.position.set(x,y-5,z-92);
    streaks.visible=sky===1&&(h>18.6||h<5.8);
    if(!streaks.visible)return;
    streaks.position.set(x,y,z);
    streaks.children.forEach((m,i)=>{
      const v=((t+7.13*i)%32)/1.7;
      m.visible=v<1;
      if(m.visible){
        m.position.set(48-17*i-34*v,36+i*2-24*v,64);
        m.material.opacity=.87*Math.sin(v*Math.PI);
      }
    });
  };
}
