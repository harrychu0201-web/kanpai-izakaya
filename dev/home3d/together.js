/* 和朋友一起逛島（2026/12/26 Harry）：把連線進來的朋友畫在島上。
   連線本身在 index.html 的 TG（直接互傳；連不上才走資料庫），這裡只負責兩件事：
   ・state()：把自己現在的樣子壓成一小串數字，給 TG 送出去
   ・update()：把收到的位置排隊、晚 0.13 秒播，中間補平，網路抖一下也不會一格一格跳
   串列：[x, z, 面向, 走路0/1, 第幾次跳, 第幾次揮手, 場景(0島 1家 2店), 坐的[x,z,高,面向,坐1躺2]或0] */
import {mount} from './country.js';
// 第九欄可省略：[潛水1、攀爬2、單車3、馬4、船5、滑翔6，深度/坡度/高度，朝向]
const LAG = .13, num = (v, a, b) => (typeof v === 'number' && isFinite(v) ? Math.max(a, Math.min(b, v)) : 0);
export function clean(s) { if (!Array.isArray(s)) return null; const q = Array.isArray(s[7]) ? s[7] : null;
  const x=v=>num(v,-262,258),z=v=>num(v,-439,81);
  const out=[x(s[0]),z(s[1]),num(s[2],-20,20),s[3]?1:0,num(s[4],0,1e9),num(s[5],0,1e9),num(s[6],0,2),
    q?[x(q[0]),z(q[1]),num(q[2],-2,100),num(q[3],-20,20),q[4]===2?2:1]:0];
  const a=s[8],m=a?.[0];
  if(!q&&!out[6]&&Array.isArray(a)&&Number.isInteger(m)&&m>=1&&m<=6)
    out.push([m,num(a[1],0,[0,60,1.58,0,0,0,130][m]),num(a[2],-20,20)]);
  return out;
}
function release(p){
  const r=p.ride;if(!r)return;
  r.body.removeFromParent();
  // 小艇與滑翔翼共用場景資源，只有車馬是獨立建立。
  if(r.step)r.body.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
  p.ride=null;
}

/* C：{ net:{peers:Map}, me, S, mkPerson, people, standY, jump, toast, scene } */
export function makeTogether(C) {
  const { net, me, S, people } = C, on = new Map(), my = { j: 0, w: 0 }, r2 = v => Math.round(v * 100) / 100, now = () => performance.now() / 1000;
  const T = {
    jumped() { my.j++; }, wave() { if (me.wv > 0) return; my.w++; me.wv = 1.7; },
    /* 站著時自己會轉過來看鏡頭，那個方向不送（不然一直有變化，也不會被當成沒動） */
    state() { const st = S.seat; if (me.moving || my.hd == null) my.hd = me.hd2 != null ? me.hd2 : me.hd || 0; const out=[r2(me.x), r2(me.z), r2(my.hd), me.moving ? 1 : 0, my.j, my.w, 0, st ? [r2(st.x), r2(st.z), r2(st.y), r2(st.hd), st.k === 'lie' ? 2 : 1] : 0];
      const o=C.outing();
      if(o.exploring){out[6]=1;out[7]=0;return out}
      if(st)return out;
      const m=o.sailing?5:o.flying?6:o.rideMode?o.rideMode+2:me.diving?1:me.climbing?2:0;
      if(m)out.push([m,r2(m===1?C.water.position.y-1.12-me.y:m===2?me.incline:m===6?me.y:0),r2(m===2?me.climbAngle:me.poseHd??my.hd)]);
      return out;
    },
    dispose(){for(const id of on.keys())T.drop(id)},
    afterSwim(p,t){
      const [m,value,hd]=p.action||[0];
      p.diving=m===1&&p.swim&&p.depth>2.05;
      p.climbing=m===2&&!p.swim;
      if(p.diving){p.y=Math.max(C.water.position.y+.16-p.depth,C.water.position.y-1.12-value);if(p.tag)p.tag.visible=false}
      if(p.climbing){p.climbAngle=hd;p.incline=value;p.grip=(p.grip??.52)+p.travel*3.21/Math.max(.45,Math.cos(value))}
      if(m<3)return;
      if(!p.ride){
        p.ride=m<5?mount(m===4):{body:(m===5?C.world().skiff:C.world().wing).clone()};
        p.ride.distance=0;C.scene.add(p.ride.body);
      }
      const r=p.ride,b=r.body;
      b.visible=true;p.swim=false;p.depth=p.lift=0;
      if(m===6){p.y=Math.max(p.y,value);b.position.set(p.x,p.y,p.z);b.scale.setScalar(1);b.rotation.z=0;return}
      r.distance+=p.travel;
      const y=m===5?-.5+.046*Math.sin(t*1.9):p.y+(m===4?.045*Math.sin(r.distance*5.6):0);
      b.position.set(p.x,y,p.z);b.rotation.y=hd;r.step?.(r.distance);
      p.pose='sit';p.poseHd=hd;p.y=y+(m===5?.59:m===4?1.465:1.04)-(p.ch?.hipH||.5)*p.h*.9;
    },
    taken: st => [...on.values()].some(p => p.seatAt && Math.hypot(p.seatAt[0] - st.x, p.seatAt[1] - st.z) < .3),
    has: p => !!p.net, info: () => [...on].map(([id, p]) => ({ id, x: r2(p.x), z: r2(p.z), y: r2(p.y), jy: r2(p.jy || 0), wv: r2(p.wv || 0), pose: p.pose || '', mv: p.moving, seen: p.grp.visible, ok: !!(p.ch && p.ch.ok) })),
    drop(id) { const p = on.get(id); if (!p) return; on.delete(id); release(p); p.sh.material?.dispose();p.tag?.material.map?.dispose();p.tag?.material.dispose(); p.gone = true; p.grp.visible = p.sh.visible = false; if (p.tag) p.tag.visible = false; const i = people.indexOf(p); if (i >= 0) people.splice(i, 1); C.scene.remove(p.grp, p.sh, p.tag); if (p.ch && p.ch.dispose) p.ch.dispose(); },
    update(dt) {
      if (me.wv > 0) me.wv -= dt;
      for (const id of [...on.keys()]) if (!net.peers.has(id)) T.drop(id);
      for (const [id, d] of net.peers) {
        let p = on.get(id); const L = d.buf; if (!L.length||L[L.length-1].s[6]){T.drop(id);continue}
        // 只有新外觀才重建，保留原來的插值佇列及位置。
        if (p && p.outfit !== d.av) { T.drop(id); p = null; }
        if (!p) { const s = L[L.length - 1].s; p = C.mkPerson(me.src, 1.5, { name: d.n || '朋友', nk: 'pal', av: d.av || null, seed: 'pal:' + id }); p.outfit = d.av; p.net = 1; p.x = s[0]; p.z = s[1]; p.hd = p.hd2 = s[2]; p.jn = s[4]; p.wn = s[5]; p.wv = 0; p.sc = s[6]; on.set(id, p); }
        /* 找出 0.13 秒前夾在哪兩筆中間 */
        const t = now() - LAG; while (L.length > 2 && L[1].t <= t) L.shift();
        const a = L[0], b = L[1] || a, k = b === a ? 1 : Math.max(0, Math.min(1, (t - a.t) / Math.max(.001, b.t - a.t))), far = Math.hypot(b.s[0] - a.s[0], b.s[1] - a.s[1]) > 5||a.s[6]!==b.s[6], s = far||k>=1?b.s:a.s;
        if(s[6]){T.drop(id);continue}
        if(p.action?.[0]!==s[8]?.[0])release(p);
        if(p.action){p.pose=null;p.poseHd=undefined}
        p.action=s[8];
        if(!far&&p.action&&p.action[0]===b.s[8]?.[0]){
          const [m,value,hd]=p.action;
          p.action=[m,value+(b.s[8][1]-value)*k,hd];
        }
        p.sc = s[6]; p.gone = s[6] !== 0; if (p.tag) p.tag.visible = !p.gone && Math.hypot(p.x - me.x, p.z - me.z) < 45;
        const ox = p.x, oz = p.z, q = s[7];
        if (q) { p.x = q[0]; p.z = q[1]; p.pose = q[4] === 2 ? 'lie' : 'sit'; p.poseHd = q[3]; p.seatAt = q; p.moving = false; p.lx = p.x; p.lz = p.z; p.y = q[4] === 2 ? q[2] + .08 : p.ch ? q[2] - (p.ch.hipH || .5) * p.h * .9 + .06 : q[2] - p.h * .42; }
        else { if (p.seatAt) { p.seatAt = null; p.pose = null; p.poseHd = undefined; }
          p.x = far ? b.s[0] : a.s[0] + (b.s[0] - a.s[0]) * k; p.z = far ? b.s[1] : a.s[1] + (b.s[1] - a.s[1]) * k; const v = Math.hypot(p.x - ox, p.z - oz) / Math.max(dt, .001);
          p.moving = !far && (v > .25 || (!!s[3] && v > .05)); if (far) { p.lx = p.x; p.lz = p.z; } if (p.moving) p.ph += dt * 9; else p.hd2 = s[2];
          p.y = C.standY(p.x, p.z); }
        p.travel=far?0:Math.min(1,Math.hypot(p.x-ox,p.z-oz));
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
