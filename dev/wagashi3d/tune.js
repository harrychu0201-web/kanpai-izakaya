// 和果子屋版面：BASE＝正式店面的數值（2026/12/04 作者調的）；面板只給作者／管理員（暫停選單）和 ?tune 網址用。
// 面板調的值只存在這台裝置；要給所有人就按匯出，把數值寫進 BASE。
export const BASE = { cam: { h: 0.94, d: 1.01, l: 0.08 }, case: { s: 0.92, x: 0, y: -0.03, z: 0.04 }, bench: { s: 1, x: 0, y: -0.02, z: -0.04 }, cust: { s: 1.1, x: 0, y: -0.07, z: 0.21 } };
const KEY = 'wg3-tune-v2';
const SIZE = ['s', '大小', 0.6, 1.5, 0.01, 1], POS = [['x', '左右', -2, 2], ['y', '高低', -1, 1], ['z', '前後', -1.5, 1.5]].map(a => [...a, 0.01, 0]);
const TABS = [
  ['cam', '鏡頭', [['h', '鏡頭高度', 0.4, 1.8, 0.01, 1], ['d', '鏡頭遠近', 0.6, 1.6, 0.01, 1], ['l', '視線高低', -1.5, 1.5, 0.01, 0]]],
  ['case', '展示櫃', [SIZE, ...POS]], ['bench', '工作台', [SIZE, ...POS]], ['cust', '客人', [SIZE, ...POS]],
];
const def = () => JSON.parse(JSON.stringify(BASE));
// 讀這台裝置的調整；BASE 換過的話舊調整就作廢，才看得到新的正式版面
export function loadTune(own) {
  const d = def(); if (!own) return d;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.base === JSON.stringify(BASE)) for (const k in d) for (const f in d[k]) if (Number.isFinite(s.v[k] && s.v[k][f])) d[k][f] = s.v[k][f]; } catch (e) {}
  return d;
}
export function setupTune({ root, V, apply, done }) {
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ base: JSON.stringify(BASE), v: V })); } catch (e) {} };
  const st = document.createElement('style');
  st.textContent = '.tn{position:absolute;right:6px;top:6px;width:290px;pointer-events:auto;z-index:20;background:#fffaf0f2;border:3px solid #3a2416;border-radius:14px;padding:6px;color:#3a2416;font-weight:800;font-size:13px}.tn.left{right:auto;left:6px}.tn.min{width:auto}.tn.min .bd{display:none}.tn .r{display:flex;gap:4px;margin:3px 0}.tn button{flex:1;min-height:44px;min-width:44px;border:2px solid #3a2416;border-radius:10px;background:#fff6e0;font-weight:900;color:#3a2416;font-size:13px}.tn button.on{background:#f29aa8}.tn label{display:flex;align-items:center;gap:6px;height:44px}.tn label span{width:62px}.tn label input{flex:1;min-width:0;height:44px}.tn label b{width:36px;text-align:right}.tn textarea{width:100%;box-sizing:border-box;height:110px;font-size:12px;-webkit-user-select:text;user-select:text}';
  document.head.appendChild(st);
  const p = document.createElement('div'); p.className = 'tn'; root.appendChild(p);
  let tab = 'cam', out = '', min = false, left = false;
  function draw() {
    p.className = 'tn' + (min ? ' min' : '') + (left ? ' left' : '');
    const rows = TABS.find(t => t[0] === tab)[2];
    const tools = `<button data-a="min">${min ? '打開面板' : '收起'}</button>`;
    p.innerHTML = min ? `<div class="r">${tools}</div>` : `<div class="r">${TABS.map(t => `<button data-t="${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</button>`).join('')}</div>`
      + (out ? '<div class="msg"></div><textarea readonly></textarea>' : rows.map(([f, n, a, b, s]) => `<label><span>${n}</span><input type="range" data-f="${f}" min="${a}" max="${b}" step="${s}" value="${V[tab][f]}"><b>${V[tab][f].toFixed(2)}</b></label>`).join(''))
      + `<div class="r">${tools}<button data-a="side">換邊</button><button data-a="export">匯出</button><button data-a="reset">重設</button>${done ? '<button data-a="done">完成</button>' : ''}</div>`;
    if (out && !min) { p.querySelector('textarea').value = out; p.querySelector('.msg').textContent = note; }
  }
  let note = '';
  p.addEventListener('input', e => { const f = e.target.dataset.f; if (!f) return; V[tab][f] = +e.target.value; e.target.nextElementSibling.textContent = V[tab][f].toFixed(2); out = ''; save(); apply(); });
  p.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { tab = b.dataset.t; out = ''; }
    else if (b.dataset.a === 'min') min = !min;
    else if (b.dataset.a === 'side') left = !left;
    else if (b.dataset.a === 'reset') { Object.assign(V, def()); out = ''; try { localStorage.removeItem(KEY); } catch (_) {} apply(); }
    else if (b.dataset.a === 'done') { p.remove(); st.remove(); done(); return; }
    else if (b.dataset.a === 'export') {
      out = '和果子版面 ' + JSON.stringify(V); note = '請長按下面文字全選複製';
      const done = () => { note = '已複製，貼給 Claude 就可以'; draw(); };
      if (navigator.clipboard) navigator.clipboard.writeText(out).then(done, () => {});
    }
    draw();
  });
  draw(); apply();
}
