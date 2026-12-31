import {Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshLambertMaterial,MeshBasicMaterial,DoubleSide,Vector3,Color,CylinderGeometry,SphereGeometry,TorusGeometry,BoxGeometry,RingGeometry,InstancedMesh,Object3D,TubeGeometry,CatmullRomCurve3} from 'three';

// Keep the land grid unchanged. Only manual movement can enter the southern bay.
export const bay=(x,z)=>z>27 && z<62 && x>-95 && x<94;
export function seaStep(x,z,dx,dz,wet){
  if(!wet)return 1;
  const edge=Math.min(dx>0?94-x:dx<0?x+95:99,dz>0?62-z:99);
  return Math.max(.16, Math.min(1,edge/5))*(1-.44*wet);
}
export function sailboat(){
  const boat=new Group(), pts=[], colors=[], c=new Color();
  // Bake painted planks, rigging and curved canvas into a single static mesh.
  function tri(a,b,d,color){
    pts.push(...a,...b,...d); c.set(color);
    for(let i=0;i<3;i++)colors.push(c.r,c.g,c.b);
  }
  function sheet(f,n,m,tint){
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const p=(a,b)=>f((i+a)/n,(j+b)/m),color=tint(i,j);
      tri(p(0,0),p(1,0),p(1,1),color);tri(p(0,0),p(1,1),p(0,1),color);
    }
  }
  function add(g,color,x=0,y=0,z=0,rx=0,ry=0){
    g.rotateX(rx).rotateY(ry).translate(x,y,z);
    const a=g.attributes.position, v=i=>new Vector3().fromBufferAttribute(a,g.index?g.index.getX(i):i).toArray();
    for(let i=0;i<(g.index||a).count;i+=3)tri(v(i),v(i+1),v(i+2),color);
    g.dispose();
  }
  const rope=(r,col,...p)=>add(new TubeGeometry(new CatmullRomCurve3(p.map(q=>new Vector3(...q))),p.length*3,r,6,false),col);
  const wood=0x955137, gold=0xffc36b, trim=0xffedce, sea=0x226478, red=0xdc5738;
  const w=u=>.99*(1-.55*(1-u)**4-u**4), y=u=>.59+.26*u**5+.1*(1-u)**5,z=u=>4.6*u-2.3;
  const paint=[0x713929,0x9c5338,0xb66842,0xd88652,sea,0x337f8c,trim,red];
  for(const s of [-1,1]){
    sheet((u,v)=>[s*w(u)*(.18+.82*Math.sqrt(v)), -.35+(y(u)+.35)*v,z(u)],24,8,(_,j)=>paint[j]);
    rope(.052,wood,...Array.from({length:13},(_,i)=>[s*w(i/12),y(i/12),z(i/12)]));
    rope(.017,0x674132,[s*.92,.62,-.42],[s*.44,2.1,-.12],[0,4.15,.16]);
    rope(.028,trim,[s*.89,.63,-1],[s*1.05,.26,-.45],[s*.99,.61,.22]);
    add(new TorusGeometry(.25,.074,7,28),trim,s*.995,.49,-.68,0,Math.PI/2);
    for(let i=0;i<4;i++)add(new TorusGeometry(.25,.078,7,5,.46).rotateZ(i*Math.PI/2-.23),red,s*.995,.49,-.68,0,Math.PI/2);
    rope(.033,wood,[s*.7,.69,-1.66],[s*.8,.73,.64]);
    add(new BoxGeometry(.17,.052,.67),0xc37a46,s*.73,.71,-1.34);
  }
  sheet((u,v)=>[(v*2-1)*w(u)*.94,y(u)-.145,z(u)],24,12,(_,j)=>[0x97583c,0xb67548,0xc38554][j%3]);
  sheet((u,v)=>[(u*2-1)*w(0)*(.18+.82*Math.sqrt(v)),-.35+(y(0)+.35)*v,-2.3],1,8,(_,j)=>paint[j]);
  for(const d of [-1.46,-.28,.93])add(new BoxGeometry(1.58,.095,.31),0xe0a260,0,.63,d);
  add(new CylinderGeometry(.04,.067,3.91,10),wood,0,2.4,.16);
  rope(.037,wood,[0,1.18,.19],[0,1.18,-1.99]);
  rope(.018,wood,[0,4.16,.16],[0,.85,2.3]);
  for(const s of [-1,1]){
    sheet((u,v)=>[.32*Math.sin(Math.PI*u)*(1-v),1.23+v*(s<0?2.81:2.42)+.14*u*(1-v),.16+s*(.08+u*(1-v)*(s<0?1.98:1.65))],14,16,
      (i,j)=>j===1||j===3?sea:j===2?gold:i%5===0?0xf5dfba:0xfff7e1);
  }
  tri([0,4.38,.16],[0,4.08,.16],[.09,4.17,-.61],red);
  add(new CylinderGeometry(.025,.025,.65),wood,0,1.06,2.08);
  for(const h of [1.1,1.4])add(new CylinderGeometry(.12,.15,.06,8),sea,0,h,2.08);
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(pts,3));g.setAttribute('color',new Float32BufferAttribute(colors,3));g.computeVertexNormals();
  boat.add(new Mesh(g,new MeshLambertMaterial({vertexColors:true,side:DoubleSide})));
  const lamp=new Mesh(new CylinderGeometry(.11,.11,.28,8),new MeshBasicMaterial({color:0xffdb83}));
  lamp.position.set(0,1.25,2.08); boat.add(lamp);
  boat.rotation.y=.22;
  return boat;
}

export function wake(scene,level){
  const group=new Group(), dummy=new Object3D();
  scene.add(group);
  const mat=new MeshBasicMaterial({color:0xe1ffff,transparent:true,opacity:.75,depthWrite:false});
  const drops=new InstancedMesh(new SphereGeometry(1,5,4),mat,24);
  drops.frustumCulled=false; drops.renderOrder=4;group.add(drops);
  const rings=Array.from({length:4},()=>{
    const m=new Mesh(new RingGeometry(.95,1,32),mat.clone());
    m.rotation.x=-Math.PI/2;m.renderOrder=4;m.visible=false;group.add(m);return m;
  });
  let next=0, last=-1;
  return (p,t)=>{
    const wet=!p.diving&&p.depth>.015 && !p.jy;
    if(wet && t-last>(p.moving?.29:1.15)){
      const m=rings[next++%4];last=t;m.visible=true;
      m.position.set(p.x,level+.035,p.z);m.userData.start=t;m.userData.splash=p.moving;
    }
    let n=0;
    for(const m of rings){
      if(!m.visible)continue;
      const a=t-m.userData.start;
      if(a>=1.12){m.visible=false;continue}
      m.material.opacity=.65*(1-a/1.12);m.scale.setScalar(.19+a*.89);
      if(m.userData.splash && a<.38)for(let i=0;i<8;i++){
        const b=i*2.4, r=.18+a*(.5+i*.13);
        dummy.position.set(m.position.x+r*Math.cos(b),level+.04+4.6*a*(.38-a),m.position.z+r*Math.sin(b));
        dummy.scale.set(.026,.045,.026);dummy.updateMatrix();drops.setMatrixAt(n++,dummy.matrix);
      }
    }
    drops.count=n;if(n)drops.instanceMatrix.needsUpdate=true;
  };
}
