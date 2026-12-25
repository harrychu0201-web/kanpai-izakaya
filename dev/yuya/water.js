/* 湯池的水：高度場漣漪（CPU 格子）＋染料格子（湯料化開、被攪動推著走）＋自己寫的水面 shader。
   倒影：後牆是平面，所以反射光線直接打到牆面算出壁畫的哪一點，不用另外畫一次場景（手機省）。 */
import * as THREE from 'three';
export function createWater({ X0, X1, Z0, Z1, wallZ, wallY0, wallY1, wallX }) {
  const NX = 76, NZ = 40, DX = 72, DZ = 36, LX = X1 - X0, LZ = Z1 - Z0;
  let h = new Float32Array(NX * NZ), v = new Float32Array(NX * NZ);
  const geo = new THREE.PlaneGeometry(LX, LZ, NX - 1, NZ - 1); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const pos = geo.attributes.position, nor = geo.attributes.normal; pos.setUsage(THREE.DynamicDrawUsage); nor.setUsage(THREE.DynamicDrawUsage);
  // 染料：預乘的 r,g,b 和濃度 d；vx,vz 流速
  const N = DX * DZ; let d = [0, 1, 2, 3].map(() => new Float32Array(N)), d2 = [0, 1, 2, 3].map(() => new Float32Array(N));
  let vx = new Float32Array(N), vz = new Float32Array(N), vx2 = new Float32Array(N), vz2 = new Float32Array(N);
  const buf = new Uint8Array(N * 4), dye = new THREE.DataTexture(buf, DX, DZ); dye.magFilter = dye.minFilter = THREE.LinearFilter; dye.needsUpdate = true;
  // 池底的卵石先畫成一張可以接起來的圖，水面就不用每個像素現算
  function pebbles() { const S = 512, n = 16, b = new Uint8Array(S * S * 4), pt = []; let sd = 9; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n * n; i++) pt.push([.15 + .7 * r(), .15 + .7 * r(), r()]); const cl = (v, a, c) => v < a ? a : v > c ? c : v;
    for (let y = 0, k = 0; y < S; y++) for (let x = 0; x < S; x++, k += 4) { const u = x / S * n, v = y / S * n, iu = u | 0, iv = v | 0; let a = 9, c = 9, id = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = pt[(iv + j + n) % n * n + (iu + i + n) % n], d = Math.hypot(iu + i + q[0] - u, (iv + j + q[1] - v) * 1.25); if (d < a) { c = a; a = d; id = q[2]; } else if (d < c) c = d; } let e = cl((c - a) / .5, 0, 1); e = (.62 + .5 * e * e * (3 - 2 * e)) * (1.25 - .75 * a); const C = id > .88 ? [.155, .17, .155] : [.045 + .075 * id, .095 + .095 * id, .105 + .08 * id]; for (let z = 0; z < 3; z++) b[k + z] = cl(C[z] * e * 255, 0, 255); b[k + 3] = 255; }
    const t = new THREE.DataTexture(b, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; }
  const U = {
    dye: { value: dye }, mural: { value: null }, time: { value: 0 }, wall: { value: new THREE.Vector4(wallZ, wallY0, wallY1, wallX) },
    ext: { value: new THREE.Vector4(X0, Z0, LX, LZ) }, guest: { value: new THREE.Vector4(0, -.35, 0, 0) }, lamp: { value: new THREE.Color('#ffcf8a') }, ceil: { value: new THREE.Color('#5a3a26') }, foam: { value: 0 }, night: { value: 0 }, hot: { value: 0 }, flash: { value: new THREE.Color(0, 0, 0) }, rock: { value: 0 }, pebT: { value: pebbles() }, lampP: { value: new THREE.Vector3() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `varying vec3 wp;varying vec3 nn;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;nn=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp float;varying vec3 wp;varying vec3 nn;uniform sampler2D dye;uniform sampler2D mural;uniform float time,foam,night,hot,rock;uniform sampler2D pebT;uniform vec3 lampP;uniform vec4 wall,ext,guest;uniform vec3 lamp,ceil,flash;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float caus(vec2 p){float t=time*.55;vec2 q=p*3.2;float a=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.3+t+float(i)*1.7),cos(q.x*1.25-t*.9+float(i)*2.3))*.62;a+=1./(.35+abs(sin(q.x)+cos(q.y))*2.6);}return pow(a/3.,1.7);}
// 露天岩石池：輪廓和 rock.js 的 edge() 同一條公式；池底是大小不一的卵石
float edge(vec2 p){vec2 q=(p-vec2(0.,.35))/vec2(2.44,1.8);float t=atan(q.y,q.x);return length(q)/(1.+.05*sin(3.*t+1.)+.035*sin(5.*t+2.2));}
vec3 peb(vec2 p){return texture2D(pebT,p*.35).rgb*vec3(.62,.96,1.04);}
void main(){
 float eg=0.;if(rock>.5){eg=edge(wp.xz);if(eg>1.12)discard;}
 vec3 V=normalize(cameraPosition-wp);
 vec2 fl=vec2(ns(wp.xz*5.+time*.5)-ns(wp.xz*5.+vec2(.35,0)+time*.5),ns(wp.zx*5.-time*.42)-ns(wp.zx*5.+vec2(.35,0)-time*.42))*.16;
 vec3 nrm=normalize(vec3(nn.x+fl.x,nn.y,nn.z+fl.y));
 // 池底磁磚
 vec3 rf=refract(-V,nrm,.75);float tt=(-.72-wp.y)/min(rf.y,-.2);vec3 f=wp+rf*tt;
 vec2 g=f.xz/.21;vec2 gi=floor(g),gf=fract(g);float gr=smoothstep(.0,.07,gf.x)*smoothstep(.0,.07,gf.y)*smoothstep(1.,.93,gf.x)*smoothstep(1.,.93,gf.y);
 float hh=hs(gi);vec3 tile=mix(vec3(.10,.42,.50),vec3(.20,.60,.62),hh);if(hs(gi+7.)>.86)tile=vec3(.62,.82,.78);if(hs(gi+31.)>.965)tile=vec3(.86,.55,.25);
 tile=mix(vec3(.55,.68,.66),tile,gr);if(rock>.5)tile=peb(f.xz)*mix(1.,.55,smoothstep(.75,1.02,eg))+vec3(.0,.04,.05);if(rock>.5)tile=mix(tile,vec3(.012,.105,.125),.42);tile*=rock>.5?.7+.5*caus(f.xz+nrm.xz*.6):.66+.4*caus(f.xz+nrm.xz*.6);
 vec2 uv=vec2((wp.x-ext.x)/ext.z,(wp.z-ext.y)/ext.w);vec4 dc=texture2D(dye,uv+nrm.xz*.05);
 float den=dc.a*2.;vec3 dcol=dc.a>.004?dc.rgb/dc.a:vec3(.8);dcol=pow(clamp(dcol,0.,1.),vec3(2.2));
 float thick=clamp(1.-exp(-den*2.1),0.,.97);
 float lit=.80+.9*nrm.x*.5-nrm.z*.9+.16*caus(wp.xz*.55+nrm.xz);
 vec3 body=dcol*clamp(lit,.45,1.35)*mix(vec3(1.,.93,.84),vec3(.80,.84,1.),night*.6);
 vec3 col=mix(tile*mix(vec3(1.),dcol*1.25,clamp(den*1.6,0.,1.)),body,thick);
 // 客人的影子和身體邊緣的水圈
 vec2 gd=(wp.xz-guest.xy)/vec2(1.,.62);float r=length(gd);if(guest.w>.01){col*=1.-.42*guest.w*smoothstep(.95,.2,r);float ring=sin((r-time*.35)*26.)*exp(-pow((r-.62)*4.,2.));nrm.xz+=normalize(gd+.0001)*ring*.05*guest.w;}
 // 倒影
 vec3 R=reflect(-V,nrm);vec3 rc=ceil;
 if(R.z<-.01){float t=(wall.x-wp.z)/R.z;vec3 q=wp+R*t;float vy=(q.y-wall.y)/(wall.z-wall.y);float ux=(q.x+wall.w)/(2.*wall.w);
  if(vy>0.&&vy<1.)rc=texture2D(mural,vec2(clamp(ux,.0,1.),vy)).rgb;else if(vy<=0.)rc=vec3(.42,.52,.52);else rc=mix(ceil,texture2D(mural,vec2(clamp(ux,0.,1.),.99)).rgb,night);}
 float nv=max(dot(nrm,V),0.);float fr=.05+.62*pow(1.-nv,3.2);fr*=mix(1.,.72,thick);
 col=mix(col,rc,clamp(fr,0.,.8));
 // 雪見燈籠的倒影：左右窄、上下拉長
 if(rock>.5){vec3 L=normalize(lampP-wp);float dx=(R.x/max(-R.z,.05)-L.x/max(-L.z,.05)),dy=R.y-L.y;col+=vec3(1.,.55,.18)*exp(-dx*dx*46.)*exp(-dy*dy*7.)*.85*step(R.z,-.02);col=mix(col,col*.55,smoothstep(.9,1.04,eg));}
 // 燈的亮點
 vec3 L1=normalize(vec3(-1.9,2.3,-1.0)-wp),L2=normalize(vec3(1.9,2.3,-1.0)-wp);float s=(pow(max(dot(R,L1),0.),240.)+pow(max(dot(R,L2),0.),240.))*(1.-rock);col+=lamp*s*.9;
 col+=flash*(.18+.5*pow(max(R.y,0.),2.))*fr*2.;
 // 泡泡
 if(foam>.01){vec2 p=wp.xz*7.;float c=1e3;vec2 ip=floor(p);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(i),float(j));vec2 cc=o+vec2(hs(ip+o),hs(ip+o+9.))-fract(p);float rr=length(cc)-.28*hs(ip+o+3.);c=min(c,rr);}float mask=smoothstep(1.-foam,1.-foam+.35,ns(wp.xz*1.6+3.)+.25*foam);vec3 fc=vec3(.95,.95,1.)*(.86+.16*smoothstep(.45,.0,c));col=mix(col,fc,mask*.94);}
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false;
  const cl = (a, b, c) => a < b ? b : a > c ? c : a;
  function drop(x, z, r, amt) { const gx = (x - X0) / LX * (NX - 1), gz = (z - Z0) / LZ * (NZ - 1), rr = r / LX * (NX - 1); for (let j = Math.max(1, gz - rr * 2 | 0); j < Math.min(NZ - 1, gz + rr * 2 + 1); j++) for (let i = Math.max(1, gx - rr * 2 | 0); i < Math.min(NX - 1, gx + rr * 2 + 1); i++) { const q = ((i - gx) ** 2 + (j - gz) ** 2) / (rr * rr); v[j * NX + i] += amt * Math.exp(-q); } }
  function hAt(x, z) { const i = cl((x - X0) / LX * (NX - 1), 0, NX - 1.01), j = cl((z - Z0) / LZ * (NZ - 1), 0, NZ - 1.01), a = i | 0, b = j | 0, u = i - a, w = j - b, k = b * NX + a; return (h[k] * (1 - u) + h[k + 1] * u) * (1 - w) + (h[k + NX] * (1 - u) + h[k + NX + 1] * u) * w; }
  function slope(x, z) { const e = .09; return [(hAt(x + e, z) - hAt(x - e, z)) / (2 * e), (hAt(x, z + e) - hAt(x, z - e)) / (2 * e)]; }
  function di(x, z) { return [cl((x - X0) / LX * DX - .5, 0, DX - 1.01), cl((z - Z0) / LZ * DZ - .5, 0, DZ - 1.01)]; }
  function add(x, z, col, amt, r) { const [gx, gz] = di(x, z), rr = r / LX * DX; const c = new THREE.Color(col).convertLinearToSRGB(); for (let j = Math.max(0, gz - rr * 2 | 0); j < Math.min(DZ, gz + rr * 2 + 1); j++) for (let i = Math.max(0, gx - rr * 2 | 0); i < Math.min(DX, gx + rr * 2 + 1); i++) { const a = amt * Math.exp(-((i - gx) ** 2 + (j - gz) ** 2) / (rr * rr)), k = j * DX + i; d[0][k] += c.r * a; d[1][k] += c.g * a; d[2][k] += c.b * a; d[3][k] += a; } }
  function push(x, z, ux, uz, r) { const [gx, gz] = di(x, z), rr = r / LX * DX; for (let j = Math.max(1, gz - rr * 2 | 0); j < Math.min(DZ - 1, gz + rr * 2 + 1); j++) for (let i = Math.max(1, gx - rr * 2 | 0); i < Math.min(DX - 1, gx + rr * 2 + 1); i++) { const a = Math.exp(-((i - gx) ** 2 + (j - gz) ** 2) / (rr * rr)), k = j * DX + i; vx[k] += ux * a; vz[k] += uz * a; } }
  function vel(x, z) { const [i, j] = di(x, z), k = (j | 0) * DX + (i | 0); return [vx[k], vz[k]]; }
  let acc = 0, fr = 0;
  const S = 1 / 60;
  function waveStep() {
    for (let j = 1; j < NZ - 1; j++) for (let i = 1, k = j * NX + 1; i < NX - 1; i++, k++) v[k] += ((h[k - 1] + h[k + 1] + h[k - NX] + h[k + NX]) * .25 - h[k]) * .42;
    let mv = 0, mh = 0; for (let k = 0; k < h.length; k++) { mv += v[k]; mh += h[k]; } mv /= h.length; mh /= h.length; // 水量守恆：平均水位不會越來越低
    for (let k = 0; k < h.length; k++) { v[k] = (v[k] - mv) * .982; h[k] = cl((h[k] - mh + v[k]) * .9985, -.24, .24); }
    for (let i = 0; i < NX; i++) { h[i] = h[i + NX]; h[(NZ - 1) * NX + i] = h[(NZ - 2) * NX + i]; } for (let j = 0; j < NZ; j++) { h[j * NX] = h[j * NX + 1]; h[j * NX + NX - 1] = h[j * NX + NX - 2]; }
  }
  function dyeStep(dt) {
    const sx = dt / LX * DX, sz = dt / LZ * DZ;
    const samp = (A, x, y) => { x = cl(x, 0, DX - 1.01); y = cl(y, 0, DZ - 1.01); const a = x | 0, b = y | 0, u = x - a, w = y - b, k = b * DX + a; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - w) + (A[k + DX] * (1 - u) + A[k + DX + 1] * u) * w; };
    const sum0 = tot();
    for (let j = 0, k = 0; j < DZ; j++) for (let i = 0; i < DX; i++, k++) {
      // 一直有很慢的迴流，顏色會自己慢慢化開
      const bx = Math.sin(j / DZ * 6.28 + U.time.value * .13) * .05, bz = Math.sin(i / DX * 9.4 + U.time.value * .11) * .035;
      const x = i - (vx[k] + bx) * sx, y = j - (vz[k] + bz) * sz; for (let c = 0; c < 4; c++) d2[c][k] = samp(d[c], x, y); vx2[k] = samp(vx, x, y) * .975; vz2[k] = samp(vz, x, y) * .975;
    }
    const D = .055; for (let c = 0; c < 4; c++) { const A = d2[c], B = d[c]; for (let j = 0, k = 0; j < DZ; j++) for (let i = 0; i < DX; i++, k++) B[k] = A[k] + D * ((i ? A[k - 1] : A[k]) + (i < DX - 1 ? A[k + 1] : A[k]) + (j ? A[k - DX] : A[k]) + (j < DZ - 1 ? A[k + DX] : A[k]) - 4 * A[k]); }
    const sum1 = tot(), kf = sum1 > 1e-4 ? cl(sum0 / sum1, .9, 1.1) : 1; if (kf !== 1) for (let c = 0; c < 4; c++) for (let k = 0; k < N; k++) d[c][k] *= kf; // 攪動時顏色不會憑空變淡
    [vx, vx2] = [vx2, vx];[vz, vz2] = [vz2, vz];
  }
  function tot() { let s = 0; const A = d[3]; for (let k = 0; k < N; k++) s += A[k]; return s; }
  function upload() { for (let k = 0; k < N; k++) { const a = d[3][k], m = a > 2 ? 2 / a : 1; for (let c = 0; c < 3; c++) buf[k * 4 + c] = cl(d[c][k] * m * 127.5, 0, 255); buf[k * 4 + 3] = cl(a * m * 127.5, 0, 255); } dye.needsUpdate = true; }
  function step(dt) {
    U.time.value += dt; acc = Math.min(acc + dt, .05); while (acc >= S) { waveStep(); acc -= S; }
    const P = pos.array, Q = nor.array, ix = (NX - 1) / LX / 2, iz = (NZ - 1) / LZ / 2;
    for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++, k++) { P[k * 3 + 1] = h[k]; const a = h[i ? k - 1 : k], b = h[i < NX - 1 ? k + 1 : k], c = h[j ? k - NX : k], e = h[j < NZ - 1 ? k + NX : k]; Q[k * 3] = (a - b) * ix; Q[k * 3 + 1] = 1; Q[k * 3 + 2] = (c - e) * iz; }
    pos.needsUpdate = nor.needsUpdate = true;
    if (++fr % 2 === 0) { dyeStep(Math.min(dt * 2, .06)); upload(); }
  }
  function mean() { let s = [0, 0, 0, 0]; for (let c = 0; c < 4; c++) { const A = d[c]; for (let k = 0; k < N; k++) s[c] += A[k]; } const a = s[3]; return { d: a / N, c: a > .01 ? new THREE.Color(s[0] / a, s[1] / a, s[2] / a).convertSRGBToLinear() : new THREE.Color('#9fd6d2') }; }
  function evenness() { const m = tot() / N; if (m < .01) return 1; let s = 0; const A = d[3]; for (let k = 0; k < N; k++) s += Math.abs(A[k] - m); return cl(1 - s / N / m / 1.4, 0, 1); }
  function blend(k) { const m = [0, 0, 0, 0]; for (let c = 0; c < 4; c++) { for (let i = 0; i < N; i++) m[c] += d[c][i]; m[c] /= N; for (let i = 0; i < N; i++) d[c][i] += (m[c] - d[c][i]) * k; } }
  function clear() { h.fill(0); v.fill(0); d.forEach(a => a.fill(0)); vx.fill(0); vz.fill(0); U.foam.value = 0; upload(); }
  return { mesh, U, drop, hAt, slope, add, push, vel, step, mean, evenness, blend, clear };
}
