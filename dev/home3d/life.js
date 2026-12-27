import { gallery, galleryCSS, donate } from './gallery.js';
/* 我的島的生活玩法（2026/11/29）：釣魚（按住收線）、撿貝殼、背包／圖鑑、小賣部（收購、今日限定、神祕福袋）、鄰居在不在家。
   資料放在島的存檔 D.life：bag 背包數量、dex 累計取得數、sold 今天賣了多少、sh 今天撿過哪些、buy 今天買過的限定品。
   帶回家布置的東西放進 D.home.inv。只在自己的島上可以用。 */

/* [代號, 名字, 圖, 收購價, 權重, 力氣 1～5] */
export const FISH = [
  ['aji', '竹筴魚', '🐟', 300, 30, 1], ['iwashi', '沙丁魚', '🐟', 220, 30, 1], ['saba', '鯖魚', '🐟', 450, 20, 2], ['fugu', '河豚', '🐡', 900, 10, 2],
  ['tako', '章魚', '🐙', 1300, 8, 3], ['tai', '鯛魚', '🐠', 1800, 6, 3], ['maguro', '黑鮪魚', '🐟', 6000, 2, 5], ['kintai', '黃金鯛', '✨', 12000, 0.6, 5],
];
/* 睡蓮池的淡水魚（2026/12/02）：同樣的收線玩法，魚種和海邊不同 */
export const POND = [
  ['kingyo', '金魚', '🐠', 250, 32, 1], ['funa', '鯽魚', '🐟', 350, 28, 1], ['koi', '鯉魚', '🐟', 800, 18, 2], ['unagi', '鰻魚', '🐍', 1600, 10, 3],
  ['nishiki', '錦鯉', '🎏', 3000, 5, 3], ['kinkoi', '黃金錦鯉', '🌟', 10000, 0.8, 4],
];
/* 身長（公分，最小、最大）：只用來記錄最大的一條，不影響收購價（2026/12/26） */
export const CM = { aji: [12, 40], iwashi: [10, 25], saba: [20, 50], fugu: [15, 70], tako: [30, 90], tai: [20, 90], maguro: [80, 280], kintai: [25, 95], kingyo: [4, 20], funa: [10, 35], koi: [25, 90], unagi: [30, 100], nishiki: [25, 90], kinkoi: [30, 95] };
const JUNK = [['boot', '釣到舊靴子…左腳的'], ['bottle', '釣到空酒瓶…喝光了']], JUNK_P = .07;
export const SHELLS = [
  ['sakura', '櫻貝', '🌸', 150, 30], ['hotate', '扇貝', '🐚', 250, 28], ['makigai', '海螺', '🐚', 400, 18],
  ['hoshisuna', '星砂', '⭐', 650, 12], ['hitode', '海星', '⭐', 550, 10], ['shinju', '珍珠貝', '🦪', 3000, 3],
];
const ALL = {}; FISH.concat(POND).forEach(f => ALL[f[0]] = { n: f[1], i: f[2], v: f[3], fish: 1 }); SHELLS.forEach(s => ALL[s[0]] = { n: s[1], i: s[2], v: s[3] });
export const SELL_CAP = 20000;
export const BAG_PRICE = 3000;
/* 小賣部限定家具 [代號, 名字, 圖, 價錢] */
export const LIMITED = [['v_lamp', '貝殼燈', '🐚', 8000], ['v_flag', '大漁旗', '🚩', 9000], ['v_turtle', '海龜擺飾', '🐢', 12000], ['v_wheel', '船舵掛飾', '☸️', 10000], ['v_castle', '沙堡', '🏰', 7000]];
const GOLD = ['v_gold', '金色招財魚', '🏆', 30000];
/* 福袋內容與機率（畫面上照實寫出來） */
export const BAG_ODDS = [['魚或貝殼 1 個', 55], ['退回一些錢（¥800～¥2,500）', 25], ['一般住家家具 1 件', 15], ['限定家具 1 件', 4.5], ['金色招財魚', 0.5]];
const PLAIN = [['flamp', '立燈'], ['cactus', '仙人掌'], ['teddy', '泰迪熊'], ['books', '書堆'], ['mug', '馬克杯']];

const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return h >>> 0; };
const rand = s => hash(s) / 4294967296;
const pickW = (list, r) => { const sum = list.reduce((a, x) => a + x[4], 0); let t = r * sum; for (const x of list) { t -= x[4]; if (t <= 0) return x; } return list[list.length - 1]; };
const yen = n => '¥' + Math.round(n).toLocaleString('en-US');

export function lifeOf(D) { const L = D.life || (D.life = {}); L.bag = L.bag || {}; L.dex = L.dex || {}; return L; }

/* ───── 鄰居在不在家：每天每兩小時決定一次（晚上大多在家） ───── */
export const SPOTS = [['廣場', 5.2, 5.6], ['海邊', -4, 33], ['碼頭', 10, 36.5], ['小賣部', 17.5, -2.6], ['店鋪街', 2.5, -20.5]];
export function neighborState(id, day, hour) {
  const slot = `${day}:${hour >> 1}:${id}`, night = hour >= 19 || hour < 8;
  const home = rand(slot) < (night ? .85 : .5);
  return { home, spot: home ? null : SPOTS[hash(slot + 's') % SPOTS.length], invite: rand(slot + 'i') < (id.startsWith('mob') ? .2 : .6) };
}

/* ───── 今天沙灘上的貝殼 ───── */
const BEACH = [[-34, 37], [-27, 36], [-21, 39], [-12, 37], [-7, 39.5], [1, 36], [5, 39], [17, 37], [27, 39], [33, 36], [40, 38], [48, 37], [55, 39], [60, 36]];
export function todayShells(day) {
  return BEACH.map(([x, z], i) => { const r = rand(`${day}:sh:${i}`); if (r > .72) return null; const bottle = i === hash(`${day}:bottle`) % BEACH.length;
    return { i, x: x + (rand(`${day}:x:${i}`) - .5) * 3, z: z + (rand(`${day}:z:${i}`) - .5) * 1.6, k: bottle ? 'bottle' : pickW(SHELLS, rand(`${day}:k:${i}`))[0] }; }).filter(Boolean);
}
export function limitedToday(day) {
  const a = hash(`${day}:lim`) % LIMITED.length, b = (a + 1 + hash(`${day}:lim2`) % (LIMITED.length - 1)) % LIMITED.length;
  const out = [LIMITED[a], LIMITED[b]]; if (rand(`${day}:gold`) < .12) out.push(GOLD); return out;
}

const CSS = galleryCSS + `
.lf{position:absolute;inset:0;z-index:8;display:none;align-items:center;justify-content:center;background:#0006;color:#3a2a1a}
.lf.on{display:flex}
.lfc{font-size:15px;line-height:1.4;background:#fff8ea;border:4px solid #3a2a1a;border-radius:20px;width:min(720px,94%);max-height:94%;display:flex;flex-direction:column;overflow:hidden}
.lfh{display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:3px solid #3a2a1a;flex:none}
.lfh.tabs{padding:5px 10px}.lfh.tabs button{flex:1}
.lfh b{font-size:20px;margin-right:auto;white-space:nowrap}
.lf button{border:3px solid #3a2a1a;border-radius:14px;background:#fff;color:#3a2a1a;font-weight:900;font-size:16px;min-height:46px;min-width:52px;padding:2px 12px;cursor:pointer}
.lf button.on{background:#ffd27a}.lf button:disabled{opacity:.45}
.lfb p{margin:4px 0}.lfb{overflow-y:auto;padding:4px 12px 10px;-webkit-overflow-scrolling:touch}
.lfr{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:2px dashed #e0cfae}
.lfr .ic{font-size:28px;width:38px;text-align:center}.lfr .nm{margin-right:auto;font-weight:900}.lfr small{display:block;font-weight:600;color:#8a6a4a}
.lfdex{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.lfdex span{border:2px solid #3a2a1a;border-radius:10px;padding:4px 8px;background:#fff;font-size:14px}.lfdex span.no{opacity:.4}
.lf-fishing .i3hud,.lf-fishing .i3joy,.lf-fishing .i3info{display:none!important}
.lfact{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:4;display:none;border:3px solid #3a2a1a;border-radius:999px;background:#ffd27a;color:#3a2a1a;font-weight:900;font-size:22px;min-height:56px;padding:0 26px;box-shadow:0 4px 0 #0004;white-space:nowrap}
.lfact.on{display:block}
.lffish{position:absolute;inset:0;z-index:9;display:none;color:#fff;text-shadow:0 2px 4px #000}
.lffish.on{display:block}
.lffish .top{position:absolute;left:50%;top:52px;transform:translateX(-50%);width:min(380px,56%);text-align:center;font-weight:900;font-size:19px}
.lffish small{font-size:13px}
.lffish .bar{height:14px;border:2px solid #fff;border-radius:999px;overflow:hidden;background:#0007;margin-top:2px;text-align:left}
.lffish .bar i{display:block;height:100%;width:0;background:#6fd16f}
.lffish .bar.t i{background:#ffd23a}.lffish .bar.t.hot i{background:#ff5a4a}
.lffish button{position:absolute;border:4px solid #3a2a1a;font-weight:900;color:#3a2a1a;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;text-shadow:none}
.lffish .reel{right:max(24px,var(--sa-right,env(safe-area-inset-right,0px)));bottom:24px;width:140px;height:140px;border-radius:50%;background:#ffd27a;font-size:24px}
.lffish .reel.hold{background:#ff9a2a;transform:scale(.95)}
.lffish .quit{left:max(16px,var(--sa-left,env(safe-area-inset-left,0px)));bottom:20px;min-width:110px;min-height:56px;border-radius:16px;background:#fff8ea;font-size:17px}
`;

export function lifeUI(ctx) {
  const { root, D, cb, toast } = ctx;
  if (!document.getElementById('lfcss')) { const s = document.createElement('style'); s.id = 'lfcss'; s.textContent = CSS; document.head.appendChild(s); }
  const mk = (tag, cls) => { const e = document.createElement(tag); e.className = cls; root.appendChild(e); return e; };
  const pan = mk('div', 'lf'), act = mk('button', 'lfact'), fishEl = mk('div', 'lffish'); act.type = 'button';
  const L = () => lifeOf(D);
  const day = () => String(cb.today ? cb.today() : Math.floor(Date.now() / 864e5));
  const commit = () => { try { cb.save && cb.save(D); } catch (_) { } };
  const coins = () => cb.coins ? cb.coins() : 0;
  const add = k => { const l = L(); l.bag[k] = (l.bag[k] || 0) + 1; l.dex[k] = (l.dex[k] || 0) + 1; };
  const home = () => { const h = D.home; h.inv = h.inv || {}; return h; };
  const giveItem = k => { const h = home(); h.inv[k] = (h.inv[k] || 0) + 1; };
  const sold = () => { const l = L(); if (!l.sold || l.sold.d !== day()) l.sold = { d: day(), v: 0 }; return l.sold; };

  /* ───── 貝殼 ───── */
  const shellList = () => { const l = L(), d = day(), got = l.sh && l.sh.d === d ? l.sh.got : []; return todayShells(d).filter(s => !got.includes(s.i)); };
  function pick(i) {
    const s = shellList().find(x => x.i === i); if (!s) return false;
    const l = L(), d = day(); if (!l.sh || l.sh.d !== d) l.sh = { d, got: [] };
    if (s.k === 'bottle') {
      const money = 300 + (hash(d + ':money') % 13) * 100; if (!(cb.collect && cb.collect(money))) { toast('瓶子打不開，晚點再試'); return false; }
      const msg = ['今天的海很漂亮喔～', '撿到的人會有好運！', '幫我跟島上的大家問好', '謝謝你願意彎腰撿起我'][hash(d + ':msg') % 4];
      toast(`🍾 漂流瓶：「${msg}」裡面有 ${yen(money)}！`);
    } else { add(s.k); toast(`撿到 ${ALL[s.k].i} ${ALL[s.k].n}！放進背包了`); }
    l.sh.got.push(i); commit(); return true;
  }

  /* ───── 面板 ───── */
  let pending = '', view = '', tab = 'sell', note = '';
  function close() { pending = ''; view = ''; pan.classList.remove('on'); pan.innerHTML = ''; }
  const head = (title, extra) => `<div class="lfh"><b>${title}</b>${extra || ''}<button type="button" data-lf="close" aria-label="關閉">✕</button></div>`;
  function draw() {
    const l = L(), top = pan.querySelector('.lfb'), sc = top ? top.scrollTop : 0;
    const have = Object.keys(ALL).filter(k => l.bag[k] > 0);
    let h = '';
    if (view === 'museum') h = gallery(l,[FISH,POND,SHELLS],tab,pending,head,note);
    else if (view === 'bag') {
      const rows = have.map(k => `<div class="lfr"><span class="ic">${ALL[k].i}</span><span class="nm">${ALL[k].n} ×${l.bag[k]}<small>收購價 ${yen(ALL[k].v)}</small></span><button type="button" data-lf="deco" data-k="${k}">🏠 帶回家布置</button></div>`).join('') || '<p>背包是空的～去碼頭釣魚，或到沙灘撿貝殼吧！</p>';
      const n = Object.keys(ALL).filter(k => l.dex[k]).length;
      const dt = ctx.diary ? `<div class="lfh tabs"><button type="button" class="${tab !== 'diary' ? 'on' : ''}" data-lf="tab" data-k="sell">🐚 收集</button><button type="button" class="${tab === 'diary' ? 'on' : ''}" data-lf="tab" data-k="diary">📖 島日記</button></div>` : '';
      h = head('🎒 背包', `<span>💰 ${yen(coins())}</span>`) + dt + (tab === 'diary' ? `<div class="lfb">${ctx.diary()}</div>` : `<div class="lfb">${note}${rows}<p><b>圖鑑 ${n}／${Object.keys(ALL).length}</b></p><div class="lfdex">${Object.keys(ALL).map(k => l.dex[k] ? `<span>${ALL[k].i} ${ALL[k].n}${l.big && l.big[k] ? `<small> 最大 ${l.big[k]} 公分</small>` : ''}</span>` : '<span class="no">？？？</span>').join('')}</div></div>`);
    } else if (view === 'stall') {
      const tabs = [['sell', '💰 收購'], ['lim', '⭐ 今日限定'], ['bag', '🎁 福袋']].map(([k, n]) => `<button type="button" class="${tab === k ? 'on' : ''}" data-lf="tab" data-k="${k}">${n}</button>`).join('');
      let body = '';
      if (tab === 'sell') {
        const left = Math.max(0, SELL_CAP - sold().v);
        body = `<p>今天還可以收購 <b>${yen(left)}</b>（每天上限 ${yen(SELL_CAP)}）</p>` + (have.map(k => `<div class="lfr"><span class="ic">${ALL[k].i}</span><span class="nm">${ALL[k].n} ×${l.bag[k]}<small>一個 ${yen(ALL[k].v)}</small></span><button type="button" data-lf="sell" data-k="${k}" data-n="1" ${ALL[k].v > left ? 'disabled' : ''}>賣 1 個</button><button type="button" data-lf="sell" data-k="${k}" data-n="999" ${ALL[k].v > left ? 'disabled' : ''}>全賣</button></div>`).join('') || '<p>背包裡沒有可以賣的東西～</p>');
      } else if (tab === 'lim') {
        const b = l.buy && l.buy.d === day() ? l.buy.got : [];
        body = '<p>每天換貨，買到的放進家裡的「🐚 海邊」分頁</p>' + limitedToday(day()).map(([k, n, i, p]) => `<div class="lfr"><span class="ic">${i}</span><span class="nm">${n}<small>${yen(p)}</small></span><button type="button" data-lf="buy" data-k="${k}" ${b.includes(k) || coins() < p ? 'disabled' : ''}>${b.includes(k) ? '今天買過了' : coins() < p ? '錢不夠' : '買下'}</button></div>`).join('');
      } else {
        body = `<div class="lfr"><span class="ic">🎁</span><span class="nm">神祕福袋<small>一袋 ${yen(BAG_PRICE)}（用遊戲錢）</small></span><button type="button" data-lf="luck" ${coins() < BAG_PRICE ? 'disabled' : ''}>打開一袋</button></div><p>可能開到：<br>${BAG_ODDS.map(([n, p]) => `${n}　${p}%`).join('<br>')}</p>`;
      }
      h = head('🛒 小賣部', `<span>💰 ${yen(coins())}</span>`) + `<div class="lfh tabs">${tabs}</div><div class="lfb">${note}${body}</div>`;
    }
    pan.innerHTML = `<div class="lfc">${h}</div>`; pan.classList.add('on'); const nb = pan.querySelector('.lfb'); if (nb) nb.scrollTop = sc;
  }
  const say = s => { note = `<p><b>${s}</b></p>`; };
  function open(v, t) { view = v; tab = t || 'sell'; note = ''; draw(); }
  function sell(k, n) {
    const l = L(), it = ALL[k], s = sold(); const c = Math.min(n, l.bag[k] || 0, Math.floor((SELL_CAP - s.v) / it.v));
    if (c <= 0) return say('今天收購額滿了，明天再來～');
    if (!(cb.collect && cb.collect(c * it.v))) return say('現在沒辦法收錢（還沒有遊戲存檔）');
    l.bag[k] -= c; if (!l.bag[k]) delete l.bag[k]; s.v += c * it.v; commit(); say(`賣出 ${it.n} ×${c}，收到 ${yen(c * it.v)}！`);
  }
  function buy(k) {
    const g = limitedToday(day()).find(x => x[0] === k); if (!g) return; const l = L(), d = day(); if (!l.buy || l.buy.d !== d) l.buy = { d, got: [] };
    if (l.buy.got.includes(k)) return;
    if (!(cb.buy && cb.buy(g[3]))) return say('錢不夠～');
    l.buy.got.push(k); giveItem(k); commit(); say(`買到${g[1]}了！回家按「🔨 布置」→「🐚 海邊」就能擺`);
  }
  function luck() {
    if (!(cb.buy && cb.buy(BAG_PRICE))) return say('錢不夠～');
    const r = Math.random() * 100; let t;
    if (r < 55) { const k = Math.random() < .5 ? pickW(FISH, Math.random())[0] : pickW(SHELLS, Math.random())[0]; add(k); t = `開到 ${ALL[k].i} ${ALL[k].n}！`; }
    else if (r < 80) { const m = 800 + Math.floor(Math.random() * 18) * 100; cb.collect && cb.collect(m); t = `開到 ${yen(m)}！`; }
    else if (r < 95) { const p = PLAIN[Math.floor(Math.random() * PLAIN.length)]; giveItem(p[0]); t = `開到家具「${p[1]}」，已經放進家裡的背包`; }
    else { const g = r < 99.5 ? LIMITED[Math.floor(Math.random() * LIMITED.length)] : GOLD; giveItem(g[0]); t = `✨ 大獎！開到「${g[1]}」！`; }
    commit(); say('🎁 ' + t);
  }
  function deco(k) {
    const l = L(); if (!(l.bag[k] > 0)) return; l.bag[k]--; if (!l.bag[k]) delete l.bag[k];
    giveItem((ALL[k].fish ? 'f_' : 's_') + k); commit(); say(`${ALL[k].n} 帶回家了！進屋按「🔨 布置」→「🐚 海邊」就能擺`);
  }
  pan.addEventListener('click', e => {
    const b = e.target.closest('[data-lf]'); if (!b || b.disabled) return; const a = b.dataset.lf, k = b.dataset.k;
    if (a === 'close') return close();
    if (view === 'museum') {
      if (a === 'give' && pending === k && donate(L(),k,ALL)) {
        commit(); say(ALL[k].n + ' 已入館，謝謝你！');
      }
      pending = a === 'ask' ? k : '';
      if (a === 'tab' || a === 'give') pan.querySelector('.lfb').scrollTop = 0;
    }
    if (a === 'tab') { tab = k; note = ''; } else if (a === 'sell') sell(k, +b.dataset.n); else if (a === 'buy') buy(k); else if (a === 'luck') luck(); else if (a === 'deco') deco(k);
    draw();
  });

  /* ───── 釣魚：甩竿 → 等浮標沉下去 → 點一下上鉤 → 按住收線（拉力滿了會斷線，放太鬆魚會跑） ───── */
  let F = null;
  fishEl.innerHTML = `<div class="top"><div class="msg"></div><div class="bars"><small>收線進度</small><div class="bar p"><i></i></div><small>釣線拉力（滿了會斷）</small><div class="bar t"><i></i></div></div></div><button type="button" class="reel"></button><button type="button" class="quit">收竿離開</button>`;
  const msg = fishEl.querySelector('.msg'), bars = fishEl.querySelector('.bars'), pI = fishEl.querySelector('.bar.p i'), tBar = fishEl.querySelector('.bar.t'), tI = tBar.firstChild, reel = fishEl.querySelector('.reel');
  function setF(st, text, btn) { F.st = st; F.t = 0; msg.textContent = text; reel.textContent = btn; bars.style.display = st === 'reel' ? '' : 'none'; }
  function cast() { F = { hold: false, list: F && F.list || spot }; setF('wait', '浮標飄著……等它沉下去', '等待中'); F.wait = 2 + Math.random() * 4; }
  let spot = FISH;
  function startFish(pond) { spot = pond ? POND : FISH; F = null; close(); fishEl.classList.add('on'); root.classList.add('lf-fishing'); cast(); }
  function stopFish() { F = null; root.classList.remove('lf-fishing'); fishEl.classList.remove('on'); reel.classList.remove('hold'); }
  function press() {
    if (!F) return;
    if (F.st === 'bite') { const f = pickW(F.list, Math.random()); F.f = f; F.p = 30; F.ten = 25; F.surge = 0; F.next = 1.2 + Math.random() * 1.5; F.hold = true; setF('reel', '上鉤了！按住收線', '按住收線'); reel.classList.add('hold'); }
    else if (F.st === 'reel') { F.hold = true; reel.classList.add('hold'); }
    else if (F.st === 'wait') { setF('end', '太早拉了，魚被嚇跑了', '再甩一竿'); }
    else if (F.st === 'end') cast();
  }
  const release = () => { if (F) F.hold = false; reel.classList.remove('hold'); };
  reel.addEventListener('pointerdown', e => { e.preventDefault(); try { reel.setPointerCapture(e.pointerId); } catch (_) { } press(); });
  reel.addEventListener('pointerup', release); reel.addEventListener('pointercancel', release); reel.addEventListener('contextmenu', e => e.preventDefault());
  fishEl.querySelector('.quit').addEventListener('click', stopFish);
  const kd = e => { if (F && e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); } }, ku = e => { if (F && e.code === 'Space') release(); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  /* 第一人稱釣魚（fishing.js）用：抽哪一條、記錄、收進背包。甩得越遠越容易遇到大條的 */
  let force = null;
  function roll(pond, far) { const j = force ? JUNK.find(q => q[0] === force) : Math.random() < JUNK_P && JUNK[Math.random() < .5 ? 0 : 1]; if (j) { force = null; return { k: j[0], junk: j[1], s: 1, rel: .5 }; }
    const f = force && ALL[force] ? FISH.concat(POND).find(q => q[0] === force) : pickW(pond ? POND : FISH, Math.random()); force = null; const rel = Math.min(1, Math.pow(Math.random(), 1.7) * .8 + (far || 0) * .2 * Math.random()), c = CM[f[0]]; return { k: f[0], n: f[1], s: f[5], rel, cm: Math.round(c[0] + (c[1] - c[0]) * rel) }; }
  function caught(r) { if (r.junk) return {}; const l = L(); l.big = l.big || {}; const best = (l.dex[r.k] || 0) > 0 && r.cm > (l.big[r.k] || 0); l.dex[r.k] = (l.dex[r.k] || 0) + 1; l.big[r.k] = Math.max(l.big[r.k] || 0, r.cm); commit(); return { best }; }
  function keep(r) { const l = L(); l.bag[r.k] = (l.bag[r.k] || 0) + 1; commit(); }
  function tick(dt) {
    if (!F) return; F.t += dt;
    if (F.st === 'wait' && F.t > F.wait) setF('bite', '❗ 浮標沉下去了！', '拉！');
    else if (F.st === 'bite' && F.t > 1.4) setF('end', '慢了一步，魚溜走了', '再甩一竿');
    else if (F.st === 'reel') {
      const s = F.f[5]; F.next -= dt; F.surge -= dt;
      if (F.next <= 0) { F.surge = .5 + s * .12; F.next = 1.6 + Math.random() * 2.2; }
      const wild = F.surge > 0;
      if (F.hold) { F.ten += (24 + s * 7 + (wild ? 20 + s * 8 : 0)) * dt; F.p += (32 - s * 3) * (wild ? .3 : 1) * dt; }
      else { F.ten -= 55 * dt; F.p -= (1.5 + s * .7) * (wild ? 2 : 1) * dt; }
      F.ten = Math.max(0, F.ten); F.p = Math.min(100, F.p);
      msg.textContent = wild ? '💦 魚在掙扎！先放開一下' : (s >= 4 ? '是大傢伙！慢慢收' : '按住收線');
      pI.style.width = Math.max(0, F.p) + '%'; tI.style.width = Math.min(100, F.ten) + '%'; tBar.classList.toggle('hot', F.ten > 72);
      if (F.ten >= 100) { release(); setF('end', '啪！線斷了……拉太緊了', '再甩一竿'); }
      else if (F.p <= 0) { release(); setF('end', '魚掙脫跑掉了', '再甩一竿'); }
      else if (F.p >= 100) { release(); const f = F.f; add(f[0]); commit(); setF('end', `釣到 ${f[2]} ${f[1]}！（收購價 ${yen(f[3])}）`, '再甩一竿'); }
    }
  }
  return {
    act, tick, open, close, pick, shellList, startFish, stopFish, roll, caught, keep, ext: null, force(k) { force = k; },
    get fishing() { return !!F; }, get busy() { return !!F || !!view || !!(this.ext && this.ext.on); },
    probe() { return { view, tab, fish: F ? { st: F.st, p: F.p, ten: F.ten, surge: F.surge > 0, msg: msg.textContent } : null }; },
    dispose() { root.classList.remove('lf-fishing'); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); pan.remove(); act.remove(); fishEl.remove(); },
  };
}
