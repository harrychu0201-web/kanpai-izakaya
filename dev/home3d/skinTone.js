import { Color, SRGBColorSpace } from 'three';
import { hash } from './guests.js';

// 每個固定造型各有自己的色票。訪客按原本的外觀種子選色，不受生成順序影響。
const tones = {
  night:0xf1c1ba, mei:0xf7cac3, misaki:0xf8c6c0, ren:0xe9bab4, hinata:0xf9cbc2,
  taizo:0xe1b4ae, nakamura:0xeebfb8, chiyo:0xf2c5bf, soichiro:0xdfada6,
  reiko:0xf9cdc7, riko:0xf2c0b9, emily:0xdaaba5, kuroda:0xf2c5be,
  sachiko:0xe5b6af, ryuji:0xf6c7c0, kazuo:0xe7b6af,
  mob0:0xe1afa9, mob1:0xf3c2ba, mob2:0xf8cbc5, mob3:0xedbcb5,
  mob4:0xebbbb3, mob5:0xd8aaa4, mob6:0xf2c3bd, mob7:0xeabeb8,
  w01:0xf2c2bb, w02:0xe1b1ab, w03:0xf7c8c1, w04:0xd9a9a3,
  w05:0xedbab3, w06:0xf8cbc4, w07:0xe9b5ae, w08:0xf6c6be,
  w10:0xe2b3ad, w11:0xeebdb5, w12:0xf9cdc6, w13:0xe6b6af,
  w14:0xd6a7a1, w15:0xefc2bb, w16:0xe6b6af
};
const palette = Object.values(tones);
const base = new Color(1,.74,.64);
export function skinTint(id, seed = 0) {
  const tone = tones[id] ?? palette[seed % palette.length];
  // 同一位角色固定使用相同的隨機偏移，微調明度與冷暖，不隨出場順序改變。
  const h = hash('skin:' + (id ?? seed));
  const light = (h & 255) / 255 * 6 - 3;
  const warm = ((h >>> 8) & 255) / 255 * 8 - 4;
  const c = new Color().setRGB(
    ((tone >> 16) + light + warm * .5) / 255,
    (((tone >> 8) & 255) + light) / 255,
    ((tone & 255) + light - warm) / 255, SRGBColorSpace);
  return c.setRGB(c.r / base.r, c.g / base.g, c.b / base.b);
}

// 臉貼圖含眉眼和腮紅。只染暖色皮膚，保留白色眼神光和深色線條。
export function tintPortrait(shader, tint) {
  shader.uniforms.skinTint = {value:tint};
  shader.fragmentShader = 'uniform vec3 skinTint;\n' + shader.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
    vec3 texelSkin = diffuseColor.rgb;
    float maskSkin = smoothstep(.12,.48,texelSkin.r) * smoothstep(.015,.115,texelSkin.r-texelSkin.b);
    diffuseColor.rgb *= mix(vec3(1.),skinTint,maskSkin);`);
  // 讓臉跟著日夜受光，陰影仍看得見眼睛，直射時保留臉頰的色階。
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
    outgoingLight = outgoingLight * .69 + diffuseColor.rgb * .24;
    #include <opaque_fragment>`);
}
