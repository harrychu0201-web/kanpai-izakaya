// 和果子屋版面調整面板：只有網址帶 ?tune 才會呼叫。只做預覽與匯出數值，不改遊戲存檔、不改正常店面。
const KEY = 'wg3-tune-v1';
const SIZE = ['s', '大小', 0.6, 1.5, 0.01, 1], POS = [['x', '左右', -2, 2], ['y', '高低', -1, 1], ['z', '前後', -1.5, 1.5]].map(a => [...a, 0.01, 0]);
const TABS = [
  ['cam', '鏡頭', [['h', '鏡頭高度', 0.4, 1.8, 0.01, 1], ['d', '鏡頭遠近', 0.6, 1.6, 0.01, 1], ['l', '視線高低', -1.5, 1.5, 0.01, 0]]],
  ['case', '展示櫃', [SIZE, ...POS]], ['bench', '工作台', [SIZE, ...POS]], ['cust', '客人', [SIZE, ...POS]],
];
export function setupTune({ root, V, apply }) {
  const def = () => Object.fromEntries(TABS.map(([k, , rows]) => [k, Object.fromEntries(rows.map(r => [r[0], r[5]]))]));
  const load = () => { const d = def(); try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; for (const k in d) for (const f in d[k]) if (Number.isFinite(s[k] && s[k][f])) d[k][f] = s[k][f]; } catch (e) {} return d; };
  Object.assign(V, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(V)); } catch (e) {} };
  const st = document.createElement('style');
  st.textContent = '.tn{position:absolute;right:6px;top:6px;width:270px;z-index:20;background:#fffaf0f2;border:3px solid #3a2416;border-radius:14px;padding:6px;color:#3a2416;font-weight:800;font-size:13px}.tn.left{right:auto;left:6px}.tn.min{width:auto}.tn.min .bd{display:none}.tn .r{display:flex;gap:4px;margin:3px 0}.tn button{flex:1;min-height:44px;min-width:44px;border:2px solid #3a2416;border-radius:10px;background:#fff6e0;font-weight:900;color:#3a2416;font-size:13px}.tn button.on{background:#f29aa8}.tn label{display:flex;align-items:center;gap:6px;height:44px}.tn label span{width:62px}.tn label input{flex:1;min-width:0;height:44px}.tn label b{width:36px;text-align:right}.tn textarea{width:100%;box-sizing:border-box;height:110px;font-size:12px;-webkit-user-select:text;user-select:text}';
  document.head.appendChild(st);
  const p = document.createElement('div'); p.className = 'tn'; root.appendChild(p);
  let tab = 'cam', out = '', min = false, left = false;
  function draw() {
    p.className = 'tn' + (min ? ' min' : '') + (left ? ' left' : '');
    const rows = TABS.find(t => t[0] === tab)[2];
    const tools = `<button data-a="min">${min ? '打開面板' : '收起'}</button>`;
    p.innerHTML = min ? `<div class="r">${tools}</div>` : `<div class="r">${TABS.map(t => `<button data-t="${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</button>`).join('')}</div>`
      + (out ? '<div class="msg"></div><textarea readonly></textarea>' : rows.map(([f, n, a, b, s]) => `<label><span>${n}</span><input type="range" data-f="${f}" min="${a}" max="${b}" step="${s}" value="${V[tab][f]}"><b>${V[tab][f].toFixed(2)}</b></label>`).join(''))
      + `<div class="r">${tools}<button data-a="side">換邊</button><button data-a="export">匯出</button><button data-a="reset">重設</button></div>`;
    if (out && !min) { p.querySelector('textarea').value = out; p.querySelector('.msg').textContent = note; }
  }
  let note = '';
  p.addEventListener('input', e => { const f = e.target.dataset.f; if (!f) return; V[tab][f] = +e.target.value; e.target.nextElementSibling.textContent = V[tab][f].toFixed(2); out = ''; save(); apply(); });
  p.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { tab = b.dataset.t; out = ''; }
    else if (b.dataset.a === 'min') min = !min;
    else if (b.dataset.a === 'side') left = !left;
    else if (b.dataset.a === 'reset') { Object.assign(V, def()); out = ''; save(); apply(); }
    else if (b.dataset.a === 'export') {
      out = '和果子版面 ' + JSON.stringify(V); note = '請長按下面文字全選複製';
      const done = () => { note = '已複製，貼給 Claude 就可以'; draw(); };
      if (navigator.clipboard) navigator.clipboard.writeText(out).then(done, () => {});
    }
    draw();
  });
  draw(); apply();
}
