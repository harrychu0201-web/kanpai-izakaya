/* 「坐下／躺下／起來」按鈕放哪裡（家裡、店裡、島上共用；2026/12/24 作者：第一人稱坐著躺著時按鈕跑到最上面找不到）
   坐著、躺著，或第一人稱時：鏡頭就在座位上，用投影算位置會跳來跳去，所以固定在畫面下方中間；
   下面已經有別的按鈕（甩竿釣魚、營火）就疊在它上面，左下有對話卡就往右讓開。
   其他時候照舊浮在家具上。at() 回傳家具在畫面上的位置（畫布座標）。 */
export function placeSeatBtn(btn, root, dock, at) {
  let l, t = 'auto', b = 'auto', tf = '', an = '';
  if (dock) {
    let up = 0, x = root.clientWidth / 2; const half = btn.offsetWidth / 2, H = root.clientHeight;
    for (const e of root.querySelectorAll('.lfact.on,.i3camp.on')) if (e.offsetHeight) up = Math.max(up, H - e.offsetTop);
    const c = root.querySelector('.h3card.on'); if (c && c.offsetLeft + c.offsetWidth + 10 > x - half) x = c.offsetLeft + c.offsetWidth + 10 + half;
    l = Math.round(x) + 'px'; b = up ? up + 10 + 'px' : 'calc(22px + var(--sa-bottom,env(safe-area-inset-bottom,0px)))'; tf = 'translateX(-50%)'; an = 'none';
  } else { const p = at(); l = p.x + 'px'; t = p.y + 'px'; }
  const s = btn.style; if (s.left !== l) s.left = l; if (s.top !== t) s.top = t; if (btn._b !== b) { btn._b = b; s.bottom = b; } if (s.transform !== tf) s.transform = tf; if (s.animation !== an && btn._an !== an) { btn._an = an; s.animation = an; }
  btn.classList.toggle('dock', dock); btn.classList.add('on');
}
