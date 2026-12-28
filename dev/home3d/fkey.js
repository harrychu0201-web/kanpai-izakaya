/* 功能鍵：走到東西旁邊才浮出的圓鈕，島上、我的家、我的店、鄰居家共用這一份（2026/12/27）。
   「旁邊有東西可以做」的按鈕一律走這裡，不要用 proj() 把按鈕貼在 3D 物件上：
   鏡頭一靠近或切到第一人稱，按鈕就會跑到畫面最上面甚至畫面外（門鈴、出門、起來都出過事）。
   新增一種：ICON 加一個圖、fk('代號')，再呼叫 set('圖示', '字')；字三個以內。檢查：check_game.py 的 islanddoors。
   大小和高度只改下面這段樣式，全部地方一起變。電腦的鈕比較大、離底部比較遠；手機（高 520 以下）維持 Harry 說剛好的位置。 */
const ICON = {
  board: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M6 17v4m12-4v4M7 9h10M7 13h6"/>',
  pick: '<path d="M7.600 13.200V6.300a1.500 1.500 0 0 1 3 0V11M10.600 10.500V4.300a1.500 1.500 0 0 1 3 0V11M13.600 11V5.500a1.500 1.500 0 0 1 3 0V12M16.600 12V8.300a1.500 1.500 0 0 1 3 0V14.500c0 4-2.600 6.700-6.300 6.700-3 0-4.700-1.200-6.200-3.600L4.400 13.600a1.550 1.550 0 0 1 2.600-1.700l.9 1.300"/>',
  sit: '<rect x="4" y="4.500" width="16" height="6" rx="1.500"/><path d="M4 7.500h16M7 10.500v4M17 10.500v4"/><path d="M2.500 14.500h19M5.500 14.500V20M18.500 14.500V20"/>',
  lie: '<path d="M3 6v13M3 15.500h18V19M21 15.500v-2a3 3 0 0 0-3-3h-7.500v5"/><circle cx="6.700" cy="11.500" r="1.900"/>',
  up: '<path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.800 2H4.200zM12 5V3M10 21h4"/>',
  door: '<path d="M4 21h16M6.500 21V4.500A1.500 1.500 0 0 1 8 3h8a1.500 1.500 0 0 1 1.500 1.500V21"/><path d="M14.300 11.500v1.800"/>',
  lamp: '<path d="M12 2.500V5M9 5h6M9 19h6M12 19v3"/><path d="M9 5c-3 2-4 4.500-4 7s1 5 4 7M15 5c3 2 4 4.500 4 7s-1 5-4 7M5.500 10h13M5.500 14h13"/>',
  cart: '<path d="M4 9.500l1.500-5.500h13L20 9.500zM4 9.500a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0 2.700 2.700 0 0 0 5.300 0M5.500 13v7.500h13V13"/>',
  sign: '<path d="M12 21V3M5 5h12l3 2.800-3 2.700H5zM7 21h10"/>' };
export const FKCSS = `
.i3pad{position:relative;width:84px;height:84px;margin-bottom:9vh;flex:none;pointer-events:none!important}.i3pad.k{height:164px}
.i3pad.z:not(.k){display:none}.i3pad>*{pointer-events:auto}.i3pad .i3jump{position:absolute;right:0;bottom:0}
.i3key{position:absolute;right:74px;bottom:70px;width:94px;height:94px;border:0;border-radius:50%;background:#efc981;color:#4a3a22;box-shadow:0 0 0 4px #fffaf0,0 5px 18px #3a281870;font:inherit;font-size:19px;font-weight:700;line-height:1.1;padding:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.i3key svg{width:37px;height:37px}.i3key.on{display:flex;animation:i3pop .18s ease-out}.i3key:active{transform:scale(.92);background:#e6b965}@keyframes i3pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.fkdock{position:absolute;right:max(20px,var(--sa-right,env(safe-area-inset-right,0px)));bottom:max(18px,var(--sa-bottom,env(safe-area-inset-bottom,0px)));z-index:4;pointer-events:none}
@media (max-height:520px){.i3pad{width:74px;height:74px;margin-bottom:0}.i3pad.k{height:128px}.i3key{width:64px;height:64px;right:68px;bottom:64px;font-size:14px;gap:1px;box-shadow:0 0 0 3px #fffaf0,0 3px 14px #3a281860}.i3key svg{width:25px;height:25px}}
`;
/* pad：放按鈕的框；attr：'i3'（島上）或 'h3'（屋裡）。回傳 fk(代號) → 按鈕，用 b.set(圖示或 '', 字) 亮或滅。同一時間只亮一顆，由呼叫的人排先後 */
export function fkeys(pad, attr) {
  if (!document.getElementById('fkcss')) { const s = document.createElement('style'); s.id = 'fkcss'; s.textContent = FKCSS; document.head.appendChild(s); }
  const all = [];
  return act => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'i3key'; b.dataset[attr] = act; pad.appendChild(b); all.push(b); b._s = '';
    b.set = (k, t) => { const s = k ? k + t : ''; if (b._s === s) return; b._s = s;
      if (k) b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg><span>${t}</span>`;
      b.classList.toggle('on', !!k); pad.classList.toggle('k', all.some(q => q._s)); };
    return b;
  };
}
