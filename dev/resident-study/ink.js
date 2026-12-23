// 樣品台用的細墨線，從景深差取外輪廓和衣物交接處，在縮圖前合成。
import * as T from 'three';
export function ink(renderer) {
 const size=renderer.getDrawingBufferSize(new T.Vector2());
 const rt=new T.WebGLRenderTarget(size.x,size.y,{depthTexture:new T.DepthTexture(size.x,size.y)});
 const stage=new T.Scene(),eye=new T.Camera();
 const material=new T.ShaderMaterial({
   uniforms:{pic:{value:rt.texture},distMap:{value:rt.depthTexture},px:{value:new T.Vector2(1/size.x,1/size.y)}},
   vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
   varying vec2 st;uniform sampler2D pic,distMap;uniform vec2 px;
   void main(){
    vec4 col=texture2D(pic,st);float z=texture2D(distMap,st).x,outline=0.,occ=0.;
    for(int i=0;i<12;i++){
      float a=float(i)*.523599;
      vec2 d=vec2(cos(a),sin(a))*px;
      float gap=z-texture2D(distMap,st+d*3.6).x;
      outline=max(outline,smoothstep(.0016,.0058,gap));
      float dz=z-texture2D(distMap,st+d*12.).x;
      occ+=smoothstep(.002,.012,dz)*(1.-smoothstep(.017,.032,dz))/12.;
    }
    vec3 c=pow(max(col.rgb,vec3(0.)),vec3(.454545));
    c=mix(c,vec3(.30,.145,.09),occ*.29);
    c=mix(c,vec3(.245,.115,.089),outline*(1.-col.a*.48));
    float opacity=max(col.a,outline);
    gl_FragColor=vec4(c*opacity,opacity);
   }`
 });
 stage.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
 return (scene,camera)=>{
   renderer.setRenderTarget(rt);renderer.render(scene,camera);
   renderer.setRenderTarget(null);renderer.render(stage,eye);
 };
}
