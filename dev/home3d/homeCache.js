// 只保留本次登島的主住宅。分批建立，進門時接手未完成的步驟。
export function homeCache(tw, island, options, build, key, current) {
  let entry, timer, failed = false;
  function release() {
    const e = entry;
    if (!e) return;
    entry = null;
    cancelAnimationFrame(e.raf);
    e.steps.return();
    if (e.room) e.room.dispose();
    else if (e.renderer) { e.renderer.dispose(); e.renderer.forceContextLoss(); }
    e.root.remove();
  }
  function prepare() {
    const root = document.createElement('div'), cv = document.createElement('canvas');
    root.className = 'home3 roomCache';
    root.style.cssText = 'position:absolute;inset:0;visibility:hidden;pointer-events:none';
    root.inert = true;
    cv.className = 'twcv';
    root.append(cv); tw.append(root);
    const opts = options();
    const e = entry = { root, cv, key: key(), data: JSON.parse(JSON.stringify(opts.data)), raf: 0 };
    e.busy = () => document.hidden || island.walkState?.().moving;
    e.steps = build({ ...opts, root, cv, data: e.data, warm: e });
    return e;
  }
  function advance(e) {
    const step = e.steps.next();
    if (step.done) e.room = step.value;
  }
  function position() {
    return island.walkState?.() || island.probe().me;
  }
  function batch(e) {
    if (entry !== e || e.room) return;
    if (!tw.isConnected || island.dead) { stop(); return; }
    e.raf = 0;
    if (!current() || document.hidden || island.walkState?.().moving) return;
    try {
      const end = performance.now() + 4;
      do { advance(e); } while (!e.room && performance.now() < end);
      if (!e.room) e.raf = requestAnimationFrame(() => batch(e));
    } catch (err) { failed = true; release(); console.warn('住宅預載失敗', err); }
  }
  function stop() { clearInterval(timer); release(); }
  timer = setInterval(() => {
    if (!tw.isConnected || island.dead) { stop(); return; }
    if (!current() || document.hidden || failed || !island.loaded) return;
    const pos = position();
    // 新舊島主住宅的地塊中心（門口約在 z=-5.5）。
    const distance = Math.hypot(pos.x + 15, pos.z + 7.6);
    if (entry && (distance > 36 || entry.room?.usable === false)) { release(); return; }
    if (distance >= 26 || pos.moving || pos.ent || entry?.room || entry?.raf) return;
    try { batch(entry || prepare()); }
    catch (err) { failed = true; release(); console.warn('住宅預載失敗', err); }
  }, 400);
  return {
    stop, release,
    enter() {
      if (entry && (key() !== entry.key || entry.room?.usable === false)) release();
      const e = entry || prepare();
      cancelAnimationFrame(e.raf);
      while (!e.room) advance(e);
      e.root.style.visibility = ''; e.root.style.pointerEvents = ''; e.root.inert = false;
      e.room.wake();
      return { room: e.room, data: e.data };
    },
    leave(room) {
      if (!entry || entry.room !== room) return false;
      room.park();
      entry.root.style.visibility = 'hidden'; entry.root.style.pointerEvents = 'none'; entry.root.inert = true;
      entry.key = key();
      return true;
    }
  };
}
