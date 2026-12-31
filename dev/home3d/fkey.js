/* 星燈鎮所有「可以做的事」的按鈕都在這裡（2026/12/27 門口和屋裡；2027/1/1 Harry「有些功能性按鈕沒有一樣的規格」後全部收進來）。
   1. 走近才出現的單一動作 → 圓鈕：const b = fk('代號')，再 b.set('圖示', '字', '完整說明')；字三個以內，沒事做就 b.set('')。
      在「跳」的左上角，同時有兩件事會自動並排，最多兩顆，先後照 fk 的第二個參數（小的先）。
   2. 同一個地方要選好幾樣（營火、水裡、村屋）→ 並排長鈕：class="fkb"，內容用 fkb('圖示', '字')。
   3. 全螢幕畫面的離開 → 一樣是圓鈕：fkdock(畫面) 拿到 fk，b.set('door', '離開')，固定在右下角。
   不要自己寫按鈕樣式、不要放 emoji、不要用 proj() 貼在 3D 物件上（鏡頭一靠近就跑出畫面）。tools/check_buttons.py 會擋。
   大小和高度只改下面這段樣式，全部地方一起變。電腦的鈕比較大、離底部比較遠；手機（高 520 以下）維持 Harry 說剛好的位置。 */
const ICON = {
  home: '<path d="M4 11.500L12 4l8 7.500M6 10v10h12V10M10 20v-5.500h4V20"/>',
  chat: '<path d="M4 5h16v11h-9l-4.500 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>',
  story: '<path d="M12 7c-2.500-2-5.500-2-8.500-1.500V18c3-.5 6-.5 8.500 1.500 2.500-2 5.500-2 8.500-1.500V5.500C17.500 5 14.500 5 12 7zM12 7v12.500"/>',
  walk: '<circle cx="13" cy="4.500" r="1.800"/><path d="M12.500 8.500l-1.500 6 3 2.500 1 4.500M11 14.500l-1.500 3-3 3.500M12.500 8.500L8.500 10l-1.500 3M12.500 8.500l3 3 3 .5"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
  letter: '<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M3.500 7l8.500 6.500L20.500 7"/>',
  scope: '<path d="M3 11.500l12.500-6 2.500 5-12.500 6zM15 6l3-1.500 3 6-3 1M11 14l-3.500 7M12 13.500l4 7.500"/>',
  boat: '<path d="M3 14.500h18l-3 5H6zM11 14.500V3.500l7 8.500h-7M8.500 6.500L5 12h3.500"/>',
  shore: '<path d="M12 3v10M8 9.500l4 4 4-4M3 17c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0M3 21c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0"/>',
  wing: '<path d="M2.500 10L12 4.500 21.500 10 12 12zM12 12v6M8 11.200l4 6.800 4-6.800"/><path d="M9.500 20.500h5"/>',
  grass: '<path d="M12 20.500V8M12 14c-4 0-6-2.500-6-6 4 0 6 2.500 6 6zM12 11c0-4 2-6.500 6-7 0 4-2 7-6 7zM5 20.500h14"/>',
  fruit: '<path d="M12 8c-2-2-7-1.500-7 4 0 5 3.500 8.500 5.500 8.500.8 0 1-.5 1.500-.5s.7.5 1.500.5c2 0 5.500-3.500 5.500-8.500 0-5.500-5-6-7-4zM12 8c0-2.500 1-4 3-4.500"/>',
  wheat: '<path d="M12 21V9M12 9c-2-1.500-2-4 0-6 2 2 2 4.500 0 6zM12 14c-3 0-4.500-1.500-4.500-4.500C10.500 9.500 12 11 12 14zM12 14c3 0 4.500-1.500 4.500-4.500C13.500 9.500 12 11 12 14zM12 18.500c-3 0-4.500-1.500-4.500-4.500 3 0 4.500 1.500 4.500 4.500zM12 18.500c3 0 4.500-1.500 4.500-4.500-3 0-4.500 1.500-4.500 4.500z"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18"/>',
  bath: '<path d="M3 13h18c0 4.500-3 7-9 7s-9-2.500-9-7zM8 10c-1.500-1.500 1.500-2.500 0-4.500M12 10c-1.500-1.500 1.500-3.500 0-6M16 10c-1.500-1.500 1.500-2.500 0-4.500"/>',
  fire: '<path d="M12 3c.5 3.500 5.500 5.500 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2.200-4.500.3 1.500 1 2.200 1.800 2.500C10 8.500 10.500 5.500 12 3zM5 21h14"/>',
  bird: '<path d="M3 13c3 0 4.500-1 6-3.500C10.500 7 12.500 5.500 15 5.500c2 0 3.500 1.500 3.500 3.500l2.500 1-2.500 1.500c0 4-3 6.500-7 6.500-4 0-7-2-8.500-5zM11 18v3M14 17.500V21"/><path d="M15.500 9h.01"/>',
  fish: '<path d="M3 12c2.500-4 6-5.500 9.500-5.500 3 0 5 1.500 6 3.500L21.500 7v10L18.500 14c-1 2-3 3.500-6 3.500C9 17.500 5.500 16 3 12z"/><path d="M8 11h.01"/>',
  water: '<path d="M5 10h9v9.500H5zM14 12.500l5.500-4M18 7l3 3M7 10c0-3 1-4.500 3-4.500s3 1.500 3 4.500"/>',
  hammer: '<path d="M4.500 20.500l8-9M9.500 7.500l3.500-4 7 6-3.500 4zM13 3.500l-4-.5"/>',
  turn: '<path d="M5 12a7 7 0 1 1 2 5M5 12l-2.500-2.500M5 12l3-2.500"/>',
  camera: '<rect x="3" y="7" width="18" height="12.500" rx="2.500"/><path d="M8.500 7L10 4.500h4L15.500 7"/><circle cx="12" cy="13" r="3.500"/>',
  box: '<path d="M4 8l8-4 8 4v8.500l-8 4-8-4zM4 8l8 4 8-4M12 12v8.500"/>',
  dango: '<circle cx="8" cy="16" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="16" cy="8" r="3"/><path d="M18.500 5.500L21 3M5.800 18.200L3 21"/>',
  wood: '<circle cx="7.5" cy="16" r="4"/><path d="M7.5 16h.01"/><circle cx="16.5" cy="16" r="4"/><path d="M16.5 16h.01"/><circle cx="12" cy="8.2" r="4"/><path d="M12 8.2h.01"/>',
  dive: '<path d="M12 4v10M8 10.500l4 4 4-4M4 20h16"/>',
  rise: '<path d="M12 20V10M8 13.500l4-4 4 4M4 4h16"/>',
  cup: '<path d="M5 9h11v6a4.500 4.500 0 0 1-4.500 4.500h-2A4.500 4.500 0 0 1 5 15zM16 10.500h2a2.500 2.500 0 0 1 0 5h-2M8.500 6.500c-1-1 1-1.700 0-3M12 6.500c-1-1 1-1.700 0-3"/>',
  rain: '<path d="M7 14.500a4 4 0 0 1 .3-8 5 5 0 0 1 9.500 1A3.600 3.600 0 0 1 17 14.500zM8.500 17.500l-1 3M12.500 17.500l-1 3M16.500 17.500l-1 3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700"/>',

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
.i3key.s2{translate:-118% 0}@media (max-width:560px){.i3key.s2{translate:0 -118%}}
.fkb{display:flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:999px;background:#fbf4e4;color:#4a4034;box-shadow:0 3px 12px #5a402040;font:inherit;font-size:17px;font-weight:700;line-height:1.2;min-height:50px;padding:0 18px;white-space:nowrap;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;pointer-events:auto}
.fkb svg{width:24px;height:24px;flex:none}.fkb:active{transform:scale(.95);background:#f3dcae}.fkb:disabled{opacity:.48}.fkb.hot{background:#efc981}.fkb.bad{background:#e9a88c}.fkb[hidden]{display:none}
.fkrow{display:flex;gap:10px;flex-wrap:wrap-reverse;justify-content:flex-end}
.fknote{background:#fbf4e4e0;color:#4a4034;font-size:14px;font-weight:700;border-radius:999px;padding:5px 13px;white-space:nowrap;align-self:center}
@media (max-height:520px){.i3pad{width:74px;height:74px;margin-bottom:0}.i3pad.k{height:128px}.i3key{width:64px;height:64px;right:68px;bottom:64px;font-size:14px;gap:1px;box-shadow:0 0 0 3px #fffaf0,0 3px 14px #3a281860}.i3key svg{width:25px;height:25px}}
`;
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
export const fkb = (k, t) => svg(k) + `<span>${t}</span>`;
export function fkcss() { if (!document.getElementById('fkcss')) { const s = document.createElement('style'); s.id = 'fkcss'; s.textContent = FKCSS; document.head.appendChild(s); } }
/* 全螢幕畫面用：在 host 右下角放一個框，回傳 fk */
export function fkdock(host) { const d = document.createElement('div'), p = document.createElement('div'); d.className = 'fkdock'; p.className = 'i3pad'; d.appendChild(p); host.appendChild(d); return fkeys(p, 'fk'); }
/* pad：放按鈕的框；attr：'i3'（島上）或 'h3'（屋裡）。回傳 fk(代號, 先後) → 按鈕，用 b.set(圖示或 '', 字, 完整說明) 亮或滅 */
export function fkeys(pad, attr) {
  fkcss();
  const all = [];
  const lay = () => { const on = all.filter(q => q._s); all.forEach(q => { const i = on.indexOf(q); q.classList.toggle('on', i >= 0 && i < 2); q.classList.toggle('s2', i === 1); }); pad.classList.toggle('k', !!on.length); };
  return (act, pr = all.length) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'i3key'; b.dataset[attr] = act; b._p = pr; pad.appendChild(b); all.push(b); all.sort((p, q) => p._p - q._p); b._s = '';
    b.set = (k, t, full) => { const s = k ? k + t + (full || '') : ''; if (b._s === s) return; b._s = s;
      if (k) { b.innerHTML = svg(k) + `<span>${t}</span>`; b.setAttribute('aria-label', full || t); } lay(); };
    return b;
  };
}
