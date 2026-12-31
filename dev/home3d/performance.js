// One controller per outdoor canvas. Sample before drawing, never resize after a draw.
const scales = [1, 1, 1, .91, .82];

export function createFrameBudget(env) {
  const listeners = new Set();
  let level = 0, view = '', elapsed = 0, frames = 0, fast = 0, still = 0;
  let fps = 0, boosted = false, skip = false, disposed = false;
  let yaw = 0, pitch = 0;
  const detail = () => Math.min(level, 2);
  function clearSamples() {
    elapsed = frames = fast = still = fps = 0;
    boosted = false;
  }
  function change(next) {
    const before = detail();
    level = next;
    if (before !== detail()) for (const apply of listeners) apply(detail());
  }
  function observe(ms) {
    elapsed += ms;
    frames++;
    if (elapsed < 1600) return;
    fps = frames * 1000 / elapsed;
    elapsed = frames = 0;
    const restoring = level > 2 && still >= 1200;
    if (fps < (level < 2 ? 42 : 29)) {
      change(Math.min(4, level + 1));
      fast = 0;
      boosted = false;
    } else if (fps > (restoring ? 38 : 51)) {
      if (++fast >= (restoring ? 1 : 3)) {
        change(Math.max(0, level - 1));
        fast = 0;
      }
    } else fast = 0;
  }
  function tick(ms, mode, w, h, walking, y, p, hidden = false) {
    if (disposed) return;
    const moving = walking || Math.abs(y - yaw) > .002 || Math.abs(p - pitch) > .002;
    yaw = y; pitch = p;
    if (hidden || !(w > 0 && h > 0)) { clearSamples(); return; }
    if (mode !== view || mode === 'fixed') {
      view = mode;
      clearSamples();
      change(mode === 'fixed' ? 0 : Math.min(level, 2));
    } else if (!(ms > 0 && ms <= 250)) {
      clearSamples();
    } else if (!skip) {
      still = moving ? 0 : still + ms;
      observe(ms);
    }
    skip = false;
    if (moving || level) boosted = false;
    else if (still >= 1500 && fps > 51) boosted = true;
    const base = env.pixelRatio() / env.QS.scale;
    const limit = mode === 'eye'
      ? Math.min(base, boosted ? 1.5 : 1.35, Math.sqrt((boosted ? 1750000 : 1500000) / (w * h)))
      : base;
    const target = limit / base * scales[level];
    if (Math.abs(target - env.QS.scale) > .001) {
      env.setScale(target);
      skip = true; // Ignore the frame spent reallocating the drawing buffer.
    }
  }
  function onDetail(apply) {
    if (disposed) return () => {};
    apply(detail());
    listeners.add(apply);
    return () => listeners.delete(apply);
  }
  return {
    tick, onDetail, pause: clearSamples,
    stats: () => ({ view, fps, level, detail: detail(), ratio: env.pixelRatio(), boosted }),
    dispose() { disposed = true; listeners.clear(); }
  };
}
