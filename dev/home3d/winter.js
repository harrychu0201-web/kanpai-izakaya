/* 冬天的積雪（2026/12/31）：屋頂、石頭、樹、石板共用同一份季節數值，不另外蓋模型，也不多畫一次。
   真的積雪照片看到的：
   1. 雪只留在朝上的面，坡面越陡越薄，屋簷邊會露出瓦的顏色；
   2. 屋簷下、攤子裡、招牌底下沒有雪；
   3. 有人走的石板被踩開，雪留在石縫和邊上，露出的石頭比平常深、偏暖；
   4. 樹頂白、底下還是深色，所以樹看得出立體，不會整棵變淡。 */
export const WINTER = { season: { value: 0 }, ht: { value: null }, box: { value: null } };
const HEAD = `
uniform float wSeason; uniform sampler2D wHT; uniform vec4 wBox;
float wHash(vec2 p){ return fract(sin(dot(p, vec2(12.71, 31.17))) * 4375.85); }
float wNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), f.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), f.x), f.y); }
`;
/* 接在法線算好之後、打光之前 */
const COMMON = `
if (wSeason > 2.5) {
  vec3 wN = normalize((vec4(normal, 0.) * viewMatrix).xyz);
  vec3 wP = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz;
  float wn = wNoise(wP.xz * 1.7) * .6 + wNoise(wP.xz * 5.3 + wP.y) * .4;
`;
const BODY = {
  roof: `
  float wUp = wP.y - texture2D(wHT, (wP.xz - wBox.xy) / wBox.zw).r;
  float wA = smoothstep(.30, .62, wN.y + (wn - .5) * .42) * smoothstep(2.12, 2.4, wUp);`,
  full: `
  float wA = smoothstep(.22, .60, wN.y + (wn - .5) * .34);`,
  leaf: `
  float wA = smoothstep(.12, .62, wN.y + (wn - .5) * .30) * .96;`,
  herb: `
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .25, .17), .72);
  float wA = smoothstep(.30, .85, wN.y + (wn - .5) * .9) * .7;`,
  road: `
  float wL = dot(diffuseColor.rgb, vec3(.3, .59, .11));
  float wBig = wNoise(wP.xz * .42 + 3.1) * .62 + wn * .38;
  float wSeam = 1. - smoothstep(.34, .47, wL);
  diffuseColor.rgb *= vec3(.80, .745, .70);
  float wA = max(smoothstep(.60, .74, wBig), wSeam * smoothstep(.30, .52, wBig)) * .93;`
};
const TAIL = `
  vec3 wC = mix(vec3(.60, .72, .90), vec3(.93, .955, 1.), smoothstep(.25, .85, wN.y * .72 + wn * .3));
  diffuseColor.rgb = mix(diffuseColor.rgb, wC, clamp(wA, 0., 1.));
}
`;
export function snowy(mat, kind) {
  if (!mat || mat.__snow) return mat;
  Object.defineProperty(mat, '__snow', { value: kind });
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey.bind(mat);
  mat.onBeforeCompile = (s, r) => {
    prev && prev.call(mat, s, r);
    s.uniforms.wSeason = WINTER.season; s.uniforms.wHT = WINTER.ht; s.uniforms.wBox = WINTER.box;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + COMMON + BODY[kind] + TAIL);
  };
  mat.customProgramCacheKey = () => key() + 'snow' + kind;
  return mat;
}
