import * as THREE from 'three';
import { Pass } from 'postprocessing';

/* 時間性抗鋸齒（TAA）
   1. 每一幀把鏡頭偏移不到一個像素（Halton 序列），同一根草葉的邊緣在不同幀被取樣在不同位置
   2. 用深度把上一幀的結果「對回」這一幀的位置（鏡頭移動也對得上）
   3. 上一幀的顏色先限制在這一幀附近像素的顏色範圍內，避免拖影，再跟這一幀混合 */
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const JIT = Array.from({ length: 8 }, (_, i) => [halton(i + 1, 2) - .5, halton(i + 1, 3) - .5]);

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const FS = `
  uniform sampler2D tCur, tHist, tDepth; uniform mat4 uInvVP, uPrevVP; uniform vec2 uTexel; uniform float uReset, uBlend, uDebug, uMode;
  varying vec2 vUv;
  vec3 safe(vec3 c) { return (any(isnan(c)) || any(isinf(c))) ? vec3(0.) : min(c, vec3(24.)); }   // 擋掉無效值與過亮值
  vec3 toP(vec3 c) { c = safe(c); return c / (1. + max(c.r, max(c.g, c.b))); }           // 亮部壓縮，避免極亮像素主導混合
  vec3 fromP(vec3 c) { return safe(c / max(.04, 1. - max(c.r, max(c.g, c.b)))); }
  vec3 cr(sampler2D t, vec2 uv) {                                           // 5 次取樣的 Catmull-Rom：讀上一幀時不會越讀越糊
    vec2 sz = 1. / uTexel, sp = uv * sz, p1 = floor(sp - .5) + .5, f = sp - p1;
    vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f);
    vec2 w12 = w1 + w2, p0 = (p1 - 1.) * uTexel, p3 = (p1 + 2.) * uTexel, p12 = (p1 + w2 / w12) * uTexel;
    vec3 r = texture2D(t, vec2(p12.x, p0.y)).rgb * w12.x * w0.y + texture2D(t, vec2(p0.x, p12.y)).rgb * w0.x * w12.y + texture2D(t, p12).rgb * w12.x * w12.y
           + texture2D(t, vec2(p3.x, p12.y)).rgb * w3.x * w12.y + texture2D(t, vec2(p12.x, p3.y)).rgb * w12.x * w3.y;
    float ws = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
    return max(r / ws, 0.);
  }
  void main() {
    vec3 raw = texture2D(tCur, vUv).rgb;
    if (uDebug > .5) { bool bad = any(isnan(raw)) || any(isinf(raw)); bool hot = max(raw.r, max(raw.g, raw.b)) > 24.; gl_FragColor = bad ? vec4(1., 0., 1., 1.) : hot ? vec4(0., 1., 1., 1.) : vec4(raw * .2, 1.); return; }
    vec3 c = toP(raw);
    if (uReset > .5) { gl_FragColor = vec4(fromP(c), 1.); return; }
    vec3 n1 = toP(texture2D(tCur, vUv + vec2(uTexel.x, 0.)).rgb), n2 = toP(texture2D(tCur, vUv - vec2(uTexel.x, 0.)).rgb);
    vec3 n3 = toP(texture2D(tCur, vUv + vec2(0., uTexel.y)).rgb), n4 = toP(texture2D(tCur, vUv - vec2(0., uTexel.y)).rgb);
    vec3 mn = min(c, min(min(n1, n2), min(n3, n4))), mx = max(c, max(max(n1, n2), max(n3, n4)));
    float d = texture2D(tDepth, vUv).r;
    if (d > .99999) { gl_FragColor = vec4(fromP(c), 1.); return; }       // 天空：沒有深度，不做對位，直接用這一幀
    vec4 wp = uInvVP * vec4(vUv * 2. - 1., d * 2. - 1., 1.); wp /= wp.w;
    vec4 pc = uPrevVP * wp; vec2 puv = pc.xy / pc.w * .5 + .5;
    if (pc.w <= 0. || any(isnan(puv)) || any(lessThan(puv, vec2(0.))) || any(greaterThan(puv, vec2(1.)))) { gl_FragColor = vec4(fromP(c), 1.); return; }
    vec3 h = clamp(toP(uMode == 1. ? texture2D(tHist, puv).rgb : cr(tHist, puv)), mn, mx);   // 歷史畫面存的是正常亮度，要先壓縮再跟鄰近範圍比
    float motion = length((puv - vUv) / uTexel);                          // 移動越多，越相信這一幀（少拖影）
    float a = mix(uBlend, .35, clamp(motion / 12., 0., 1.));
    gl_FragColor = vec4(fromP(mix(h, c, a)), 1.);
  }`;

export class TAAPass extends Pass {
  constructor(camera) {
    super('TAAPass');
    this.needsDepthTexture = true; this.cam = camera; this.frame = 0; this.reset = true; this.enabledJitter = true;
    this.mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, depthTest: false, depthWrite: false,
      uniforms: { tCur: { value: null }, tHist: { value: null }, tDepth: { value: null }, uInvVP: { value: new THREE.Matrix4() }, uPrevVP: { value: new THREE.Matrix4() }, uTexel: { value: new THREE.Vector2() }, uReset: { value: 1 }, uBlend: { value: .1 }, uDebug: { value: 0 }, uMode: { value: 0 } } });
    this.copy = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }', uniforms: { t: { value: null } }, depthTest: false, depthWrite: false });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.quad.frustumCulled = false;
    this.qs = new THREE.Scene(); this.qs.add(this.quad); this.qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mk = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.hist = [mk(), mk()]; this.read = 0;
    this.vpNow = new THREE.Matrix4(); this.vpPrev = new THREE.Matrix4();
  }
  setDepthTexture(t) { this.mat.uniforms.tDepth.value = t; }
  setSize(w, h) { for (const r of this.hist) r.setSize(w, h); this.mat.uniforms.uTexel.value.set(1 / w, 1 / h); this.reset = true; }
  /* 在畫這一幀之前呼叫：記下不偏移的鏡頭矩陣，然後把鏡頭偏移一點點 */
  jitter(renderer) {
    const cam = this.cam; cam.clearViewOffset(); cam.updateMatrixWorld();
    this.vpNow.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (!this.enabled) return;
    const sz = renderer.getDrawingBufferSize(new THREE.Vector2()); const [jx, jy] = JIT[this.frame++ % JIT.length];
    cam.setViewOffset(sz.x, sz.y, jx, jy, sz.x, sz.y);
  }
  unjitter() { this.cam.clearViewOffset(); }
  render(renderer, inputBuffer, outputBuffer) {
    const U = this.mat.uniforms, w = 1 - this.read;
    U.tCur.value = inputBuffer.texture; U.tHist.value = this.hist[this.read].texture;
    U.uInvVP.value.copy(this.vpNow).invert(); U.uPrevVP.value.copy(this.vpPrev); U.uReset.value = this.reset ? 1 : 0;
    this.quad.material = this.mat; renderer.setRenderTarget(this.hist[w]); renderer.render(this.qs, this.qc);
    this.copy.uniforms.t.value = this.hist[w].texture; this.quad.material = this.copy;
    renderer.setRenderTarget(this.renderToScreen ? null : outputBuffer); renderer.render(this.qs, this.qc);
    this.read = w; this.vpPrev.copy(this.vpNow); this.reset = false;
  }
}
