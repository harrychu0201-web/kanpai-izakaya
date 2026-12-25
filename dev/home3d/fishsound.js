/* 釣魚的聲音（2026/12/26）：全部當場合成，不下載音檔。
   接遊戲原本的音效總線（index.html 的 SND.sfx），關掉音效或調音量都跟著；沒開音效就不建任何聲音，不會打斷玩家自己的音樂。
   get() 回傳 { ctx, out } 或 null。 */
export function fishSound(get) {
  let nb = null, nbCtx = null, tn = 0, tickT = 0, creakT = 0;
  const on = f => (...a) => { let s = null; try { s = get && get(); } catch (_) { } if (!s) return; try { f(s.ctx, s.out, s.ctx.currentTime + .004, ...a); } catch (e) { console.warn('fishSound', e); } };
  const buf = x => { if (nb && nbCtx === x) return nb; const n = x.sampleRate * 2, b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; nb = b; nbCtx = x; return b; };
  /* 雜訊經過濾波：pts [[秒, 頻率, 音量], …] */
  const air = (x, o, t, type, q, pts) => { const n = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(), end = pts[pts.length - 1][0]; n.buffer = buf(x); f.type = type; f.Q.value = q; pts.forEach(([s, hz, v], i) => { const k = i ? 'exponentialRampToValueAtTime' : 'setValueAtTime'; f.frequency[k](hz, t + s); g.gain[k](Math.max(.0002, v), t + s); }); n.connect(f); f.connect(g); g.connect(o); n.start(t, Math.random() * (1.9 - Math.min(1.8, end))); n.stop(t + end + .02); };
  const note = (x, o, t, type, f0, f1, d, v, a = .004) => { const s = x.createOscillator(), g = x.createGain(); s.type = type; s.frequency.setValueAtTime(f0, t); if (f1 !== f0) s.frequency.exponentialRampToValueAtTime(f1, t + d * .8); g.gain.setValueAtTime(.0002, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0004, t + d); s.connect(g); g.connect(o); s.start(t); s.stop(t + d + .03); };
  /* 水滴、氣泡：音高往上滑，才像「咚」不是「嗶」 */
  const drop = (x, o, t, f, v, d = .11) => note(x, o, t, 'sine', f, f * 2.1, d, v, .006);
  const splash = (x, o, t, k) => { air(x, o, t, 'bandpass', .7, [[0, 700, .02], [.018, 1500, .34 * k], [.12 + .1 * k, 900, .12 * k], [.3 + .3 * k, 480, .0004]]); air(x, o, t + .02, 'highpass', .5, [[0, 3200, .01], [.03, 4200, .09 * k], [.22 + .2 * k, 5200, .0004]]); for (let i = 0; i < 2 + k * 3; i++) drop(x, o, t + .05 + Math.random() * (.2 + .22 * k), 420 + Math.random() * 620, .05 + .05 * k, .07 + Math.random() * .06); };
  /* 撥弦：和遊戲其他地方的三味線同一種味道 */
  const pluck = (x, o, t, f, v, d = .55) => { note(x, o, t, 'triangle', f, f, d, v); note(x, o, t, 'sine', f * 2.003, f * 2.003, d * .55, v * .4); air(x, o, t, 'highpass', .5, [[0, 2600, v * .3], [.02, 2600, .0004]]); };
  const wood = (x, o, t, f, v) => { note(x, o, t, 'sine', f, f * .82, .06, v, .002); air(x, o, t, 'bandpass', 3, [[0, f * 2.2, v * .8], [.022, f * 2, .0004]]); };
  return {
    charge: on((x, o, t) => { wood(x, o, t, 620, .16); air(x, o, t, 'bandpass', 5, [[0, 520, .05], [.4, 760, .2], [1.1, 1250, .0004]]); }),
    cast: on((x, o, t, p) => { air(x, o, t + .03, 'bandpass', 1.3, [[0, 420, .01], [.13, 1500 + 900 * p, .32 + .16 * p], [.24, 1000, .12], [.42, 520, .0004]]); const n = 12 + Math.round(p * 12); for (let i = 0; i < n; i++) { const q = i / n; wood(x, o, t + .22 + .72 * Math.pow(q, 1.25), 1500 - 420 * q, .045 * (1 - q * .7)); } }),
    plop: on((x, o, t) => { drop(x, o, t, 300, .42, .15); drop(x, o, t + .07, 520, .16, .1); splash(x, o, t + .01, .35); }),
    nibble: on((x, o, t) => { drop(x, o, t, 560, .16, .08); drop(x, o, t + .09, 640, .1, .07); }),
    bite: on((x, o, t) => { drop(x, o, t, 240, .4, .16); splash(x, o, t, .45); for (const [s, f] of [[.04, 1318.5], [.16, 1760], [.62, 1318.5], [.74, 1760]]) { note(x, o, t + s, 'sine', f, f, .42, .16); note(x, o, t + s, 'sine', f * 2.76, f * 2.76, .14, .035); } }),
    hook: on((x, o, t) => { air(x, o, t, 'bandpass', 1.5, [[0, 700, .02], [.05, 2000, .26], [.2, 900, .0004]]); splash(x, o, t + .03, .6); }),
    fight: on((x, o, t, s) => splash(x, o, t, .25 + s * .1)),
    /* 收線：每格呼叫。按住時棘輪答答答，越緊越快越高；太緊時竹竿吱嘎 */
    reel(dt, hold, m, tight) { tickT -= dt; creakT -= dt; if (hold && tickT <= 0) { tickT = (.108 - m * .00055) * (.88 + Math.random() * .24); tick(m); } if (!hold && tickT <= -.12) { tickT = .1; slip(); } if (tight && creakT <= 0) { creakT = .3 + Math.random() * .16; creak(); } },
    splash: on((x, o, t) => { drop(x, o, t, 260, .3, .16); splash(x, o, t, 1.7); splash(x, o, t + .16, .8); }),
    toss: on((x, o, t) => { drop(x, o, t, 220, .4, .18); splash(x, o, t, .85); }),
    catch: on((x, o, t, best) => { const f = [587.3, 698.5, 880, 1174.7]; f.forEach((q, i) => pluck(x, o, t + i * .105, q, .17)); pluck(x, o, t + .32, 587.3, .07, .8); if (best) [1396.9, 1760].forEach((q, i) => pluck(x, o, t + .52 + i * .11, q, .14, .7)); }),
    junk: on((x, o, t) => { wood(x, o, t, 360, .3); pluck(x, o, t + .16, 587.3, .13); pluck(x, o, t + .34, 493.9, .13, .7); }),
    keep: on((x, o, t) => { wood(x, o, t, 640, .24); wood(x, o, t + .075, 500, .2); air(x, o, t, 'bandpass', 1, [[0, 1200, .02], [.03, 1500, .14], [.16, 800, .0004]]); }),
    snap: on((x, o, t) => { air(x, o, t, 'highpass', .7, [[0, 1800, .5], [.05, 2600, .0004]]); note(x, o, t, 'triangle', 1500, 210, .3, .22, .002); lose(x, o, t + .28); }),
    lost: on((x, o, t) => { splash(x, o, t, .4); lose(x, o, t + .16); }),
  };
  function lose(x, o, t) { pluck(x, o, t, 659.3, .12, .4); pluck(x, o, t + .15, 523.3, .12, .7); }
  function tick(m) { on((x, o, t) => wood(x, o, t, (880 + m * 8) * (.95 + Math.random() * .1), (++tn % 4 ? .1 : .17) * (.8 + Math.random() * .4)))(); }
  function slip() { on((x, o, t) => wood(x, o, t, 700 + Math.random() * 80, .08))(); }
  function creak() { on((x, o, t) => { const s = x.createOscillator(), f = x.createBiquadFilter(), g = x.createGain(), b = 92 + Math.random() * 26; s.type = 'sawtooth'; s.frequency.setValueAtTime(b, t); s.frequency.linearRampToValueAtTime(b * 1.35, t + .2); f.type = 'bandpass'; f.frequency.value = 760; f.Q.value = 5; g.gain.setValueAtTime(.0002, t); g.gain.linearRampToValueAtTime(.7, t + .05); g.gain.exponentialRampToValueAtTime(.0004, t + .24); s.connect(f); f.connect(g); g.connect(o); s.start(t); s.stop(t + .27); })(); }
}
