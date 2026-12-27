/* 和朋友一起逛島（2026/12/26 Harry）：把連線進來的朋友畫在島上。
   連線本身在 index.html 的 TG（直接互傳；連不上才走資料庫），這裡只負責兩件事：
   ・state()：把自己現在的樣子壓成一小串數字，給 TG 送出去
   ・update()：把收到的位置排隊、晚 0.13 秒播，中間補平，網路抖一下也不會一格一格跳
   串列：[x, z, 面向, 走路0/1, 第幾次跳, 第幾次揮手, 場景(0島 1家 2店), 坐的[x,z,高,面向,坐1躺2]或0] */
const LAG = .13, num = (v, a, b) => (typeof v === 'number' && isFinite(v) ? Math.max(a, Math.min(b, v)) : 0);
export function clean(s) { if (!Array.isArray(s)) return null; const q = Array.isArray(s[7]) ? s[7] : null;
  return [num(s[0], -140, 140), num(s[1], -140, 140), num(s[2], -20, 20), s[3] ? 1 : 0, num(s[4], 0, 1e9), num(s[5], 0, 1e9), num(s[6], 0, 2), q ? [num(q[0], -140, 140), num(q[1], -140, 140), num(q[2], -2, 12), num(q[3], -20, 20), q[4] === 2 ? 2 : 1] : 0]; }

/* C：{ net:{peers:Map}, me, S, mkPerson, people, standY, jump, toast, scene } */
export function makeTogether(C) {
  const { net, me, S, people } = C, on = new Map(), my = { j: 0, w: 0 }, r2 = v => Math.round(v * 100) / 100, now = () => performance.now() / 1000;
  const T = {
    jumped() { my.j++; }, wave() { if (me.wv > 0) return; my.w++; me.wv = 1.7; },
    /* 站著時自己會轉過來看鏡頭，那個方向不送（不然一直有變化，也不會被當成沒動） */
    state() { const st = S.seat; if (me.moving || my.hd == null) my.hd = me.hd2 != null ? me.hd2 : me.hd || 0; return [r2(me.x), r2(me.z), r2(my.hd), me.moving ? 1 : 0, my.j, my.w, 0, st ? [r2(st.x), r2(st.z), r2(st.y), r2(st.hd), st.k === 'lie' ? 2 : 1] : 0]; },
    taken: st => [...on.values()].some(p => p.seatAt && Math.hypot(p.seatAt[0] - st.x, p.seatAt[1] - st.z) < .3),
    has: p => !!p.net, info: () => [...on].map(([id, p]) => ({ id, x: r2(p.x), z: r2(p.z), y: r2(p.y), jy: r2(p.jy || 0), wv: r2(p.wv || 0), pose: p.pose || '', mv: p.moving, seen: p.grp.visible, ok: !!(p.ch && p.ch.ok) })),
    drop(id) { const p = on.get(id); if (!p) return; on.delete(id); p.gone = true; p.grp.visible = p.sh.visible = false; if (p.tag) p.tag.visible = false; const i = people.indexOf(p); if (i >= 0) people.splice(i, 1); C.scene.remove(p.grp, p.sh, p.tag); if (p.ch && p.ch.dispose) p.ch.dispose(); },
    update(dt) {
      if (me.wv > 0) me.wv -= dt;
      for (const id of [...on.keys()]) if (!net.peers.has(id)) T.drop(id);
      for (const [id, d] of net.peers) {
        let p = on.get(id); const L = d.buf; if (!L.length) continue;
        // 只有新外觀才重建，保留原來的插值佇列及位置。
        if (p && p.outfit !== d.av) { T.drop(id); p = null; }
        if (!p) { const s = L[L.length - 1].s; p = C.mkPerson(me.src, 1.5, { name: d.n || '朋友', nk: 'pal', av: d.av || null, seed: 'pal:' + id }); p.outfit = d.av; p.net = 1; p.x = s[0]; p.z = s[1]; p.hd = p.hd2 = s[2]; p.jn = s[4]; p.wn = s[5]; p.wv = 0; p.sc = s[6]; on.set(id, p); }
        /* 找出 0.13 秒前夾在哪兩筆中間 */
        const t = now() - LAG; while (L.length > 2 && L[1].t <= t) L.shift();
        const a = L[0], b = L[1] || a, k = b === a ? 1 : Math.max(0, Math.min(1, (t - a.t) / Math.max(.001, b.t - a.t))), s = k >= 1 ? b.s : a.s, far = Math.hypot(b.s[0] - a.s[0], b.s[1] - a.s[1]) > 5;
        p.sc = s[6]; p.gone = s[6] !== 0; if (p.tag) p.tag.visible = !p.gone && Math.hypot(p.x - me.x, p.z - me.z) < 45;
        const ox = p.x, oz = p.z, q = s[7];
        if (q) { p.x = q[0]; p.z = q[1]; p.pose = q[4] === 2 ? 'lie' : 'sit'; p.poseHd = q[3]; p.seatAt = q; p.moving = false; p.lx = p.x; p.lz = p.z; p.y = q[4] === 2 ? q[2] + .08 : p.ch ? q[2] - (p.ch.hipH || .5) * p.h * .9 + .06 : q[2] - p.h * .42; }
        else { if (p.seatAt) { p.seatAt = null; p.pose = null; p.poseHd = undefined; }
          p.x = far ? b.s[0] : a.s[0] + (b.s[0] - a.s[0]) * k; p.z = far ? b.s[1] : a.s[1] + (b.s[1] - a.s[1]) * k; const v = Math.hypot(p.x - ox, p.z - oz) / Math.max(dt, .001);
          p.moving = !far && (v > .25 || (!!s[3] && v > .05)); if (far) { p.lx = p.x; p.lz = p.z; } if (p.moving) p.ph += dt * 9; else p.hd2 = s[2];
          p.y = C.standY(p.x, p.z); }
        if (s[4] !== p.jn) { p.jn = s[4]; if (!q) C.jump(p); }
        if (s[5] !== p.wn) { p.wn = s[5]; p.wv = 1.7; }
        if (p.wv > 0) p.wv -= dt;
      }
    },
  };
  return T;
}
export const TOGCSS = `
.tgbar{position:absolute;left:50%;bottom:max(14px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));transform:translateX(-50%);z-index:4;display:none;align-items:center;gap:8px;height:52px;padding:0 7px 0 18px;border-radius:999px;background:#fbf4e4f0;color:#4a4034;box-shadow:0 2px 10px #5a402030;font-size:16px;font-weight:600;white-space:nowrap}
.tgbar.on{display:flex}.tgbar span{max-width:170px;overflow:hidden;text-overflow:ellipsis}.tgbar button{border:0;height:44px;min-width:44px;padding:0 16px;border-radius:999px;background:#efc981;color:#4a3a22;font:inherit;font-weight:700;cursor:pointer}.tgbar button.q{background:#f0e2c4}
.tgask{position:absolute;inset:0;z-index:30;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;background:#2a201466}.tgbox{width:min(420px,82%);max-height:86%;display:flex;flex-direction:column;gap:10px;background:#fbf4e4;color:#4a4034;border-radius:26px;padding:18px;box-sizing:border-box;box-shadow:0 10px 36px #3a281860}.tgbox h3{margin:0;font-size:20px;flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px}.tgbox .tgc{width:44px;padding:0;font-size:20px;line-height:1;border-radius:50%;background:#f0e2c4;color:#4a4034}.tgbox p{margin:6px 0;font-size:16px}.tgls{flex:0 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#d8c49c transparent;display:flex;flex-direction:column;gap:6px}.tgls>div{flex:none;display:flex;align-items:center;gap:10px;min-height:50px;padding:0 6px 0 14px;border-radius:18px;background:#fffaf0;font-size:17px}.tgls i{width:10px;height:10px;border-radius:50%;background:#8aa864;flex:none}.tgls .f{opacity:.6}.tgls .f i{background:#c9bda6}.tgls b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tgls span{font-size:15px;padding-right:10px;color:#85765f}.tgbox button{border:0;min-height:44px;border-radius:999px;padding:0 20px;background:#efc981;color:#4a3a22;font:inherit;font-size:16px;font-weight:700;cursor:pointer}.tgbox .tgx{background:#f0e2c4}
.home3 .h3card.on~.tgbar,.home3.lf-fishing .tgbar,.home3.i3shot .tgbar{display:none}
`;
