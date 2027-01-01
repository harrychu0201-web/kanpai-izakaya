import * as T from 'three';
import {field,shore} from './days.js';

// A shared noise bed, shaped at the listener. No audio starts before the game's sound bus is available.
export function atmosphere(sound){
  let bank,wait=0,silent=0;
  function stop(){
    if(!bank)return;
    for(const [src,f,g] of bank.layers){src.stop();src.disconnect();f.disconnect();g.disconnect()}
    bank=null;wait=0;
  }
  function mix(dt,levels){
    wait-=dt;if(wait>0)return;wait=.2;
    silent=levels.some(x=>x>.0001)?0:silent+1;
    if(silent>8){stop();return}
    const bus=sound?.();
    if(bank&&(bank.ctx!==bus?.ctx||bank.out!==bus?.out))stop();
    if(!bus||(!bank&&!levels.some(x=>x>0))||bus.ctx.state!=='running'){stop();return}
    const {ctx,out}=bus;
    if(!bank){
      const noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),samples=noise.getChannelData(0);
      for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1;
      // Sparse, decaying impacts under the roof, using the existing sound effect bus.
      const taps=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate),drops=taps.getChannelData(0);
      for(let j=0;j<84;j++){
        const start=Math.floor(Math.random()*(drops.length-ctx.sampleRate*.05)),amp=.16+.8*Math.random();
        for(let n=0;n<ctx.sampleRate*.045;n++)drops[start+n]+=samples[(start+n)%samples.length]*amp*Math.exp(-n*135/ctx.sampleRate);
      }
      const layers=[['highpass',2300],['lowpass',480],['bandpass',1020],['bandpass',380],['bandpass',1680]].map(([type,hz],i)=>{
        const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
        src.buffer=i===4?taps:noise;src.loop=true;f.type=type;f.frequency.value=hz;f.Q.value=.65;g.gain.value=0;
        src.connect(f).connect(g).connect(out);src.start(0,i*.86);return [src,f,g];
      });
      bank={ctx,out,layers};
    }
    bank.layers.forEach(([,f,g],i)=>{
      const a=g.gain;a.cancelScheduledValues(ctx.currentTime);a.setTargetAtTime(levels[i],ctx.currentTime,.37);
    });
  }
  return {mix,stop};
}

export function showers({world,H,sound}){
  const parent=world.wing.parent,air=atmosphere(sound),wheel=world.sites[2];
  const root=new T.Group();parent.add(root);
  // The low patches sit on sampled ground. Shallow reflections track the camera and the two lanterns.
  const vertices=[],uv=[],data=[],edges=[];
  for(const site of [shore,field]){
    for(const side of [-1,1]){
      const x=site.x+side*1.74,z=site.z+.56,y=H(x,z);
      for(let j=0;j<5;j++)edges.push([x,site.z-1.05+j*.53,2.34+H(site.x,site.z)]);
      for(const [cx,cz,w,l] of [[x,z,.44,.88],[site.x+side*.94,site.z+1.96,.67,.29]]){
        const put=(u,v)=>{
          const X=cx+u*w,Z=cz+v*l;
          vertices.push(X,H(X,Z)+.026,Z);uv.push(u,v);data.push(side,w,l,H(site.x,site.z)+1.84,site.x+1.28*side,site.z+.78);
        };
        for(let i=0;i<32;i++){
          put(0,0);
          for(const k of [i,i+1]){
            const a=k*Math.PI/16,r=.87+.07*Math.sin(5*a+side)+.06*Math.cos(3*a);
            put(r*Math.cos(a),r*Math.sin(a));
          }
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const buf=new T.InterleavedBuffer(new Float32Array(data),6);
  geo.setAttribute('patchInfo',new T.InterleavedBufferAttribute(buf,3,0));
  geo.setAttribute('lightPos',new T.InterleavedBufferAttribute(buf,3,3));
  const uniforms={time:{value:0},wet:{value:0},rain:{value:0},sun:{value:0}};
  const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`attribute vec3 patchInfo,lightPos;varying vec3 pos,lamp,info;varying vec2 q;
    void main(){pos=(modelMatrix*vec4(position,1.)).xyz;lamp=lightPos;info=patchInfo;q=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader:`uniform float time,wet,rain,sun;varying vec3 pos,lamp,info;varying vec2 q;
    void main(){
      vec2 p=q*info.yz;
      float rim=length(q)+.046*sin(q.x*13.+q.y*5.);
      float a=wet*(1.-smoothstep(.53,.85,rim));
      vec3 eye=normalize(cameraPosition-pos);
      float wave=0.;
      for(int i=0;i<3;i++){
        float n=float(i)+info.x*.31+info.y*13.;
        float t=fract(time*.94+n*.36);
        vec2 offset=.38*vec2(sin(n*4.),cos(n*11.))*info.yz;
        float d=length(p-offset)-t*.36;
        wave+=(1.-smoothstep(.003,.016,abs(d)))*(1.-t)*rain;
      }
      vec2 ray=eye.xz/max(.09,eye.y)+(lamp.xz-pos.xz)/max(.2,lamp.y-pos.y);
      ray.x+=.036*sin(pos.z*52.+time*2.)+.15*wave;
      float glow=exp(-dot(ray,ray)*12.);
      vec3 c=mix(vec3(.064,.103,.16),vec3(.31,.48,.61),sun);
      c+=vec3(.88,.46,.14)*glow+vec3(.36,.43,.51)*wave;
      gl_FragColor=vec4(c,a*min(.93,.25+.42*pow(1.-abs(eye.y),2.)+.57*wave+.44*glow));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const pools=new T.Mesh(geo,mat);pools.renderOrder=1;root.add(pools);
  const lineGeo=new T.BufferGeometry(),v=new T.BufferAttribute(new Float32Array(edges.length*6),3);
  lineGeo.setAttribute('position',v);
  const lines=new T.LineSegments(lineGeo,new T.LineBasicMaterial({color:0xe2f5ff,transparent:true,opacity:.69,depthWrite:false}));
  lines.frustumCulled=false;root.add(lines);
  let wet=0;
  function tick(dt,t,h,sky,me,seat){
    const dist=p=>Math.hypot(me.x-p.x,me.z-p.z);
    const d=Math.min(dist(shore),dist(field)),rain=sky===2;
    wet=rain?Math.min(1,wet+dt*.52):Math.max(0,wet-dt/55);
    root.visible=d<35&&wet>0&&!me.diving;
    if(root.visible){
      uniforms.wet.value=wet*Math.min(1,(35-d)/7);uniforms.time.value=t;
      uniforms.rain.value=rain?1:0;uniforms.sun.value=T.MathUtils.clamp(Math.min(h-5,19-h)/2,0,1);
      lines.visible=rain;
      if(rain){
        edges.forEach(([x,z,y],i)=>{
          const u=(t*(.79+(i%5)*.12)+i*.618)%1;
          const fall=2.31*u*u;
          v.setXYZ(2*i,x,y-fall,z);v.setXYZ(2*i+1,x,y-fall-.025-u*.12,z);
        });v.needsUpdate=true;
      }
    }
    const cover=[shore,field].some(s=>Math.abs(me.x-s.x)<1.67&&Math.abs(me.z-s.z)<1.32&&me.y<H(s.x,s.z)+2.3);
    const near=(m,r)=>Math.max(0,1-m/r)**2;
    const coast=near(Math.hypot(me.x-159,me.z-40),44);
    const mill=near(Math.hypot(me.x-wheel.x-2.28,me.z-wheel.z+2.4),17);
    const ridge=T.MathUtils.clamp((me.y-9)/25,0,1);
    const breeze=.65+.2*Math.sin(.72*t)+.13*Math.sin(1.32*t);
    if(me.diving||seat?.harbor)air.stop();
    else air.mix(dt,[rain?(cover?.009:.021):0,coast*(.084+.053*Math.sin(t*.84)),mill*(.046+.009*Math.cos(t*3.9)),breeze*(ridge*.061+(rain&&cover?.052:0)),rain?near(d,9)*.125:0]);
  }
  function dispose(){air.stop();root.removeFromParent();geo.dispose();mat.dispose();lineGeo.dispose();lines.material.dispose()}
  return {tick,dispose,stop:air.stop};
}
