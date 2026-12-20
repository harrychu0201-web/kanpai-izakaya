// 沒有 WebGL 2 的電腦仍使用相同的 Three.js 場景、相機與網格。
// 在 CPU 上投影三角形，依深度著色，最後一次寫入 Canvas 2D。
// 暫存貼圖像素與頂點工作區，縮圖及上菜照片使用獨立緩衝區。
import * as T from 'three';

export function canvasRenderer(canvas) {
  const ctx = canvas.getContext('2d', {alpha:false});
  if (!ctx) throw new Error('Canvas 2D unavailable');
  const maps = new WeakMap(), targets = new WeakMap();
  const clip = new T.Matrix4(), view = new T.Matrix4(), norm = new T.Matrix3();
  const local = new T.Matrix4(), world = new T.Matrix4(), inst = new T.Color();
  const sprite = new T.PlaneGeometry(), frustum = new T.Frustum();
  let target=null, main, pixels, depths, w, h, cx, cy, fx, fy, near;
  // 各頂點依序為畫面坐標、深度倒數、色彩、UV、相機空間坐標。
  const N=11;
  let v=new Float32Array(4096*N);
  const gamma = a=>a<=.00313?3294*a:269*Math.pow(a,1/2.4)-14;
  function surface(width,height) {
    return {image:ctx.createImageData(width,height),z:new Float32Array(width*height)};
  }
  function texture(map) {
    if(!map||!map.image?.getContext)return null;
    if(!maps.has(map)) {
      const c=map.image;
      maps.set(map,c.getContext('2d').getImageData(0,0,c.width,c.height));
    }
    return maps.get(map);
  }
  function project(i) {
    const iz=1/v[i+10];
    v[i]=cx+fx*v[i+8]*iz; v[i+1]=cy-fy*v[i+9]*iz; v[i+2]=iz;
    v[i+6]*=iz;v[i+7]*=iz;
  }
  // 檯面與牆面的大三角形在特寫時會穿過近裁切面。
  function intersect(out,a,b) {
    const t=(near-v[a+10])/(v[b+10]-v[a+10]);
    for(let i=3;i<10;i++)v[out+i]=v[a+i]+(v[b+i]-v[a+i])*t;
    v[out+6]=v[a+6]*v[a+10]*(1-t)+v[b+6]*v[b+10]*t;
    v[out+7]=v[a+7]*v[a+10]*(1-t)+v[b+7]*v[b+10]*t;
    v[out+10]=near;project(out);
  }
  const polygon=new Int32Array(4);
  function clipped(a,b,c,extra,mat,tex) {
    let count=0,prev=c;
    for(const cur of [a,b,c]){
      if((v[prev+10]>=near)!==(v[cur+10]>=near)){
        intersect(extra,prev,cur);polygon[count++]=extra;extra+=N;
      }
      if(v[cur+10]>=near)polygon[count++]=cur;
      prev=cur;
    }
    for(let i=2;i<count;i++)triangle(polygon[0],polygon[i-1],polygon[i],mat,tex);
  }
  function triangle(a,b,c,mat,tex) {
    const x=v[a],y=v[a+1],x1=v[b],y1=v[b+1],x2=v[c],y2=v[c+1];
    const area=(x1-x)*(y2-y)-(x2-x)*(y1-y);
    if(Math.abs(area)<.001||area>0&&mat.side===T.FrontSide||area<0&&mat.side===T.BackSide)return;
    const l=Math.max(0,Math.ceil(Math.min(x,x1,x2)-.5)),r=Math.min(w-1,Math.floor(Math.max(x,x1,x2)-.5));
    const top=Math.max(0,Math.ceil(Math.min(y,y1,y2)-.5)),bottom=Math.min(h-1,Math.floor(Math.max(y,y1,y2)-.5));
    if(l>r||top>bottom)return;
    const bx=(y2-y)/area,by=(x-x2)/area,dx=(y-y1)/area,dy=(x1-x)/area;
    const opacity=mat.opacity,write=mat.depthWrite,threshold=mat.alphaTest;
    const tw=tex?.width,th=tex?.height,buf=tex?.data;
    for(let j=top;j<=bottom;j++){
      let B=(l+.5-x)*bx+(j+.5-y)*by,C=(l+.5-x)*dx+(j+.5-y)*dy;
      for(let i=l;i<=r;i++,B+=bx,C+=dx){
        const A=1-B-C;
        if(A<-.000001||B<-.000001||C<-.000001)continue;
        const z=A*v[a+2]+B*v[b+2]+C*v[c+2],p=i+j*w;
        if(z<depths[p])continue;
        let R=A*v[a+3]+B*v[b+3]+C*v[c+3],G=A*v[a+4]+B*v[b+4]+C*v[c+4],U=A*v[a+5]+B*v[b+5]+C*v[c+5],alpha=opacity;
        if(tex){
          const tx=(A*v[a+6]+B*v[b+6]+C*v[c+6])/z,ty=(A*v[a+7]+B*v[b+7]+C*v[c+7])/z;
          const t=4*(Math.floor((tx-Math.floor(tx))*tw)+Math.floor((ty-Math.floor(ty))*th)*tw);
          alpha*=buf[t+3]/255;
          if(alpha<=threshold)continue;
          R*=buf[t]/255;G*=buf[t+1]/255;U*=buf[t+2]/255;
        }
        const o=p*4;
        if(write)depths[p]=z;
        pixels[o]=R*alpha+pixels[o]*(1-alpha);
        pixels[o+1]=G*alpha+pixels[o+1]*(1-alpha);
        pixels[o+2]=U*alpha+pixels[o+2]*(1-alpha);
        pixels[o+3]=255;
      }
    }
  }
  function mesh(geo,matrix,mat,cam,instance,billboard){
    const {position:pos,normal,uv,color}=geo.attributes,tex=texture(mat.map);
    const total=pos.count,extra=total*N;
    if(v.length<extra+N*2)v=new Float32Array(extra+N*2);
    view.multiplyMatrices(cam.matrixWorldInverse,matrix);
    const m=view.elements,n=norm.getNormalMatrix(matrix).elements;
    if(billboard) {
      const size=Math.hypot(m[0],m[1],m[2]);
      m[0]=m[5]=size;m[1]=m[2]=m[4]=m[6]=0;
    }
    const col=mat.color,em=mat.emissive,light=mat.emissiveIntensity||0;
    const food=mat.userData.U,metal=mat.metalness||0;
    const cr=col.r*(instance?.r??1),cg=col.g*(instance?.g??1),cb=col.b*(instance?.b??1);
    for(let i=0;i<total;i++){
      const j=i*N,x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      v[j+8]=m[0]*x+m[4]*y+m[8]*z+m[12];v[j+9]=m[1]*x+m[5]*y+m[9]*z+m[13];
      v[j+10]=-(m[2]*x+m[6]*y+m[10]*z+m[14])||1e-7;
      let R=cr,G=cg,B=cb;
      if(color&&mat.vertexColors){R*=color.getX(i);G*=color.getY(i);B*=color.getZ(i)}
      if(food){
        const k=food.uCook.value,t=food.uCookCol.value;
        const value=Math.min(1.2,Math.max(.35,(R*.3+G*.59+B*.11)/food.uRawL.value));
        const brown=food.uBrown.value,char=food.uChar.value,pale=food.uPale.value;
        R+=(t.x*value-R)*k;G+=(t.y*value-G)*k;B+=(t.z*value-B)*k;
        const L=.08+R*.3+G*.59+B*.11;
        R+=(L-R)*pale+(.58-R)*brown;G+=(L-G)*pale+(.33-G)*brown;B+=(L-B)*pale+(.12-B)*brown;
        R+=(.04-R)*char;G+=(.022-G)*char;B+=(.012-B)*char;
      }
      let shade=1,gloss=0;
      if(normal&&!billboard&&!mat.isMeshBasicMaterial){
        const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i);
        const X=n[0]*nx+n[3]*ny+n[6]*nz,Y=n[1]*nx+n[4]*ny+n[7]*nz,Z=n[2]*nx+n[5]*ny+n[8]*nz;
        const len=Math.sqrt(X*X+Y*Y+Z*Z)||1;
        const key=Math.max(0,(-.42*X+.79*Y+.44*Z)/len);
        shade=.72+.35*key+.04*Y/len;
        gloss=metal*.08*key+Math.pow(Math.max(0,(-.29*X+.68*Y+.67*Z)/len),28)*.28*(1-(mat.roughness||0));
      }
      v[j+3]=gamma(R+gloss+(em?.r||0)*light)*shade;
      v[j+4]=gamma(G+gloss+(em?.g||0)*light)*shade;
      v[j+5]=gamma(B+gloss+(em?.b||0)*light)*shade;
      if(tex&&uv){v[j+6]=uv.getX(i)*mat.map.repeat.x;v[j+7]=(1-uv.getY(i))*mat.map.repeat.y}
      project(j);
    }
    const index=geo.index?.array,count=index?index.length:total;
    for(let i=0;i<count;i+=3){
      const a=(index?index[i]:i)*N,b=(index?index[i+1]:i+1)*N,c=(index?index[i+2]:i+2)*N;
      if(v[a+10]>=near&&v[b+10]>=near&&v[c+10]>=near)triangle(a,b,c,mat,tex);
      else if(v[a+10]>=near||v[b+10]>=near||v[c+10]>=near)clipped(a,b,c,extra,mat,tex);
    }
  }
  function render(scene,camera) {
    scene.updateMatrixWorld();camera.updateMatrixWorld();
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(clip);
    const out=target?targets.get(target):main;
    pixels=out.image.data;depths=out.z;w=out.image.width;h=out.image.height;
    near=camera.near;cx=w*.5;cy=h*.5;fx=cx*camera.projectionMatrix.elements[0];fy=cy*camera.projectionMatrix.elements[5];
    depths.fill(0);pixels.fill(0);
    if(scene.background?.isColor){
      const bg=scene.background.getHex();
      new Uint32Array(pixels.buffer).fill(0xff000000|((bg&255)<<16)|(bg&65280)|(bg>>16));
    }
    const transparent=[];
    const draw=o=>{
      if(o.isInstancedMesh){
        for(let i=0;i<o.count;i++){
          o.getMatrixAt(i,local);world.multiplyMatrices(o.matrixWorld,local);
          if(o.instanceColor)o.getColorAt(i,inst);
          mesh(o.geometry,world,o.material,camera,o.instanceColor?inst:null,false);
        }
      }else mesh(o.isSprite?sprite:o.geometry,o.matrixWorld,o.material,camera,null,o.isSprite);
    };
    scene.traverseVisible(o=>{
      if(!(o.isMesh||o.isSprite)||!o.material.visible||o.material.opacity<=0)return;
      if(o.isMesh&&o.frustumCulled&&!frustum.intersectsObject(o))return;
      if(o.material.transparent)transparent.push(o);else draw(o);
    });
    transparent.sort((a,b)=>a.renderOrder-b.renderOrder||camera.position.distanceToSquared(b.position)-camera.position.distanceToSquared(a.position));
    transparent.forEach(draw);
    if(!target)ctx.putImageData(out.image,0,0);
  }
  return {
    software:true,render,
    setSize(width,height){
      const k=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2200000/(width*height)));
      canvas.width=Math.max(1,Math.round(width*k));canvas.height=Math.max(1,Math.round(height*k));
      main=surface(canvas.width,canvas.height);
    },
    setRenderTarget(t){
      target=t;
      if(t&&!targets.has(t))targets.set(t,surface(t.width,t.height));
    },
    readRenderTargetPixels(t,x,y,width,height,buf){
      const src=targets.get(t).image.data;
      for(let j=0;j<height;j++)buf.set(src.subarray(j*width*4,(j+1)*width*4),(height-1-j)*width*4);
    }
  };
}
