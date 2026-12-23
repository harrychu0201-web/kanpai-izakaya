// B＋C：用模型靜止時的座標畫髮絲及衣紋，讓紋理跟著關節走。
// 不做全螢幕深度取樣，改用角色自己的法線估算輪廓，避免影響島景和 UI。
import { Float32BufferAttribute, MeshLambertMaterial, DoubleSide, Vector3 } from 'three';

export const FABRIC=0, HAIR=1, SKIN=2, FACE=3;
export function softMaterial(mat) {
  const paint = mat.onBeforeCompile;
  const key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => 'island-bc1:'+key;
  mat.onBeforeCompile = (sh, renderer) => {
    paint.call(mat,sh,renderer); // 保留島民各自的五官及眨眼
    sh.vertexShader = 'attribute vec4 restPart; varying vec4 vRestPart;\n'+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvRestPart=restPart;');
    sh.fragmentShader = 'varying vec4 vRestPart;\n'+sh.fragmentShader
      .replace('#include <opaque_fragment>', surface+'\n#include <opaque_fragment>');
  };
  return mat;
}

// 主角共用 GLB，靜止座標只需建立一次。島民在合併各部件時建立相同欄位。
export function prepareLook(model) {
  model.updateMatrixWorld(true);
  const v = new Vector3(), head = model.getObjectByName('Head');
  model.traverse(o=>{
    if(!o.isMesh || o.geometry.attributes.restPart)return;
    const m=o.material, c=m.color;
    const inHead=o.parent===head || o.parent.parent===head;
    const part=m.map ? FACE : m.name==='Skin'||(inHead && !m.vertexColors && c.r>.65) ? SKIN : inHead ? HAIR : FABRIC;
    const pos=o.geometry.attributes.position, data=new Float32Array(pos.count*4);
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld).toArray(data,4*i);
      data[4*i+3]=part;
    }
    o.geometry.setAttribute('restPart',new Float32BufferAttribute(data,4));
  });
}
export function lookMaterial(src) {
  return softMaterial(new MeshLambertMaterial({color:src.color,map:src.map,side:DoubleSide,
    vertexColors:src.vertexColors,transparent:src.transparent,depthWrite:src.depthWrite}));
}

const surface = `
{
  vec3 p=vRestPart.xyz;
  float k=vRestPart.w;
  vec3 n=normal;
  float facing=abs(dot(n,normalize(vViewPosition)));
  float d=dot(n,normalize(vec3(-.57,.81,.63)));
  float wrap=smoothstep(-.95,1.,d);
  vec3 baseTone=pow(max(diffuseColor.rgb,vec3(.0001)),vec3(.454545));
  vec3 tint=baseTone;
  // 依每像素涵蓋的模型寬度淡出細節，減少遠景鋸齒與摩爾紋。
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  float lineWidth=clamp(1.35*fwidth(facing),.105,.38);
  float edge=1.-smoothstep(.025,lineWidth+.025,facing);
  if(k>1.5){
    float fringe=k>2.5?smoothstep(1.08,1.25,p.y):.18;
    tint*=mix(vec3(.94,.805,.78),vec3(1.055,1.03,1.),wrap);
    if(k>2.5){
      float eyeMask=(1.-smoothstep(.069,.096,length(vec2(abs(p.x)-.094,p.y-1.108))))*step(.11,p.z);
      tint=mix(tint,(baseTone-.5)*1.09+.5,eyeMask);
    }
    tint*=1.-vec3(.09,.165,.14)*fringe;
  }else if(k>.5){
    vec3 dome=normalize(p-vec3(0.,1.25,0.));
    float sun=dot(dome,normalize(vec3(-.6,.82,.33)));
    float strand=sin(p.x*440.+p.z*184.+sin(p.y*14.+p.x*26.)*5.);
    float arc=p.y+.53*p.x*p.x;
    vec3 matte=baseTone*(.81+.26*sun+.24*wrap);
    matte+=vec3(.137,.105,.081)*pow(max(0.,sun),3.);
    vec3 cel=baseTone*(.64+.38*smoothstep(-.05,.08,d)+.13*smoothstep(.61,.76,d));
    tint=mix(matte,cel,.38);
    tint+=vec3(.061,.042,.038)*smoothstep(1.345,1.37,arc)*(1.-smoothstep(1.40,1.43,arc))*wrap;
    tint+=.012*strand*(1.-smoothstep(.002,.007,footprint));
  }else{
    vec2 weave=p.xy+p.z*vec2(.32,.13);
    float thread=sin(weave.y*1050.)*sin(weave.x*880.);
    tint*=.76+.52*wrap;
    tint+=.029*thread*(1.-smoothstep(.001,.003,footprint));
    tint*=1.-.18*smoothstep(.84,.98,p.y);
  }
  // 淺色頭髮與白襯衫保留原本的色階，避免加亮後整片變白。
  if(k<1.5){
    float bright=smoothstep(.56,.95,max(baseTone.r,max(baseTone.g,baseTone.b)));
    tint=mix(tint,baseTone*(.80+.18*wrap),bright*.92);
  }
  tint=mix(tint,vec3(.207,.11,.085),edge*(k>1.5?.52:.69));
  vec3 lit=pow(clamp(tint,0.,1.),vec3(2.2));
  // 留下場景光源的色溫和陰影，避免逆光下整張臉變黑。
  vec3 lightRatio=clamp(outgoingLight/max(diffuseColor.rgb,vec3(.0001)),vec3(.035),vec3(1.35));
  outgoingLight=lit*mix(vec3(1.),lightRatio,k>1.5?.26:.38);
}
`;
