// 大阪燒工坊的接客模式（2026/12/13 使用者：客人點單、用原本的 3D 流程親手做再端給他，依有沒有照要求給反應和付錢）
// 一天 3 位客人，時鐘不自己跑：每送出一份往前跳一段，第 3 份送完就是 00:30。原本的自由做法不受影響。
import { MIXN, TOPS } from './data.js';

const CLOCK = ['16:00', '18:50', '21:40', '00:30'];
const PER_DAY = CLOCK.length - 1;
const GUESTS = [
  ['misaki', '佐藤 美咲'], ['ren', '高橋 蓮'], ['hinata', '小林 日向'], ['taizo', '源 大造'], ['nakamura', '中村 課長'], ['chiyo', '山本 千代'], ['soichiro', '西園寺 宗一郎'],
  ['reiko', '白鳥 麗子'], ['riko', '桃井 莉子'], ['emily', '艾蜜莉'], ['kuroda', '黑田 鏡'], ['sachiko', '浜田 幸子'], ['ryuji', '鬼塚 龍二'], ['kazuo', '森 和夫'],
];
const WANT = ['cab', 'chz', 'mochi', 'corn', 'ika', 'tako', 'kim', 'mnt', 'oni', 'ten', 'ebi'];
const AVOID = ['ebi', 'gin', 'oni', 'kim', 'mochi', 'ika', 'corn'];
const TOPPING = { kat: '柴魚片', nori: '海苔粉', tgin: '紅薑絲', mayo: '美乃滋' };

export function createShop(C) {
  const { el, ov, SV, save, imgs } = C;
  const R = () => Math.random(), pick = a => a[Math.floor(R() * a.length)];
  const S = { on: false, i: 0, total: 0, order: null, last: null };
  const img = (who, mood) => '../../img/' + imgs[who + '-' + mood];
  const money = n => '¥' + Math.round(n).toLocaleString('en-US');
  const ticket = el('div', 'tkt', document.body); ticket.style.display = 'none';

  function makeOrder(prev) {
    // 一半機率是來過的熟客
    const pool = GUESTS.filter(g => g[0] !== prev), old = pool.filter(g => regs()[g[0]]);
    const [who, name] = pick(old.length && R() < 0.5 ? old : pool);
    const no = R() < 0.35 ? 'ebi' : pick(AVOID);
    const want = pick(WANT.filter(k => k !== no));
    const n = R() < 0.5 ? 2 : 1;
    const top = pick(Object.keys(TOPPING));
    return { who, name, want, n, no, top };
  }
  const wantTxt = o => MIXN[o.want] + (o.n > 1 ? '×2' : '');
  const noTxt = o => (o.no === 'ebi' ? '蝦仁（過敏）' : MIXN[o.no]);
  const speech = o => `「我要${o.n > 1 ? MIXN[o.want] + '多一點（兩把）' : '加' + MIXN[o.want]}，上面放${TOPPING[o.top]}！<br>${o.no === 'ebi' ? '蝦子會過敏，千萬不要放喔' : MIXN[o.no] + '不要放喔'}～」`;

  // 熟客：記得上次做得怎樣（存在主存檔 okf.reg）
  const MEM = {
    bad: ['上次放了我不要的料…這次拜託了', '上次那個我不能吃的…你還記得吧？'], fly: ['上次它飛起來那一下，我笑到現在', '今天還會表演飛天嗎？'],
    burn: ['上次那個焦的…這次拜託了', '上次有點焦，今天火小一點喔'], raw: ['上次裡面還沒熟，今天煎久一點喔', '上次是半熟流心版…'],
    miss: ['上次少了我要的料喔', '這次不要漏掉我點的喔'], great: ['上次那份超好吃，我又來了！', '我跟朋友炫耀過上次的照片了'],
  };
  const regs = () => (SV.reg && typeof SV.reg === 'object' ? SV.reg : (SV.reg = {}));
  function remember(who, r, j) {
    regs()[who] = j.bad ? 'bad' : r.flip === 'fly' ? 'fly' : r.b1 > 1.12 ? 'burn' : r.b1 < 0.28 ? 'raw' : !j.gotWant || !j.gotTop ? 'miss' : r.score >= 75 ? 'great' : '';
    save();
  }
  // 翻面飛出去：客人探頭大笑
  function flew() {
    if (!S.on) return;
    const d = el('div', 'peek', document.body, '<span>噗哈哈哈！飛起來了！</span>');
    d.prepend(S.happy);
    setTimeout(() => d.remove(), 2600);
  }
  const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  // 客人拍的照片：成品＋客人＋一句話，可以分享出去
  async function share() {
    const { o, photo, say } = S.last, [a, b] = await Promise.all([loadImg(photo), loadImg(img(o.who, 'happy'))]);
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), F = '"Noto Sans CJK TC","Noto Sans TC",sans-serif';
    x.fillStyle = '#2a170e'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#fff6e0'; x.fillRect(60, 60, 960, 830); x.drawImage(a, 90, 90, 900, 675);
    x.fillStyle = '#4a2a14'; x.textAlign = 'center'; x.font = `900 44px ${F}`; x.fillText(`${o.name}拍的大阪燒`, 540, 848);
    const bh = 430, bw = bh * b.width / b.height; x.drawImage(b, 50, 1350 - bh, bw, bh);
    x.textAlign = 'left'; x.fillStyle = '#fff6e0'; x.font = `900 46px ${F}`;
    let line = '', y = 1010; for (const ch of `「${say}」`) { if (x.measureText(line + ch).width > 1010 - (bw + 90)) { x.fillText(line, bw + 80, y); line = ch; y += 66; } else line += ch; } x.fillText(line, bw + 80, y);
    x.fillStyle = '#ffc27a'; x.font = `900 36px ${F}`; x.fillText('乾杯！居酒屋', bw + 80, 1220); x.font = `28px ${F}`; x.fillText('harrychu0201-web.github.io/kanpai-izakaya', bw + 80, 1275);
    const url = c.toDataURL('image/jpeg', 0.9);
    const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.9)), file = new File([blob], 'okonomiyaki.jpg', { type: 'image/jpeg' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: '我的大阪燒被客人拍照了！https://harrychu0201-web.github.io/kanpai-izakaya/' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    el('div', 'cardv', ov, `<img src="${url}" alt=""><p>長按圖片可以存到相簿，或按下載</p><div class="rb"><a download="okonomiyaki.jpg" href="${url}"><button>⬇ 下載</button></a><button data-a="cardx">關閉</button></div>`);
  }

  function open() { S.on = true; S.i = 0; S.total = 0; S.last = null; next(); }
  function next() {
    S.order = makeOrder(S.order && S.order.who); ticket.style.display = 'none';
    C.backdrop();
    const o = S.order;
    S.happy = new Image(); S.happy.src = img(o.who, 'happy'); // 先載好，翻面飛出去時要馬上看得到
    ov.className = 'ov on shop'; ov.innerHTML = `<img class="guest" src="${img(o.who, 'ok')}" alt="">
      <div class="scard"><div class="who"><b>${o.name}</b><span>🕓 ${CLOCK[S.i]}・第 ${S.i + 1} / ${PER_DAY} 位</span></div>
      ${memoryLine(o)}<div class="say">${speech(o)}</div>
      <div class="tags"><i>${wantTxt(o)}</i><i>${TOPPING[o.top]}</i><i class="no">✕ ${noTxt(o)}</i></div>
      <div class="rb"><button data-a="scook" class="go">好，開始做 →</button><button data-a="sclose">打烊</button></div></div>`;
  }
  function memoryLine(o) { const m = MEM[regs()[o.who]]; return m ? `<div class="mem">🔁 熟客：「${pick(m)}」</div>` : ''; }
  function showTicket() {
    const o = S.order; ticket.innerHTML = `${wantTxt(o)}　${TOPPING[o.top]}　<em>✕${MIXN[o.no]}</em>`; ticket.style.display = '';
  }
  function cook() { C.start(); showTicket(); place(); }
  // 點單放在左邊步驟框正下方；步驟說明會換行，位置跟著框的高度走
  function place() {
    if (ticket.style.display === 'none') return;
    const h = C.hud.getBoundingClientRect();
    ticket.style.visibility = h.height ? '' : 'hidden';
    if (h.height) ticket.style.top = Math.round(h.bottom + 6) + 'px';
  }

  function judge(r) {
    const o = S.order;
    const gotWant = (r.mix[o.want] || 0) >= o.n;
    const gotTop = o.top === 'kat' ? r.kat > 0 : o.top === 'nori' ? r.nori >= 0.05 : o.top === 'tgin' ? r.tgin > 0 : r.mayoCov > 0.02;
    const bad = !!r.mix[o.no];
    const met = (gotWant ? 1 : 0) + (gotTop ? 1 : 0);
    const pay = bad ? 0 : Math.round((8000 + r.score * 150 + met * 3000 + (met === 2 ? 3000 : 0)) / 100) * 100;
    const mood = bad ? 'angry' : met === 2 && r.score >= 60 ? 'happy' : met >= 1 && r.score >= 40 ? 'ok' : 'worry';
    return { gotWant, gotTop, bad, met, pay, mood, perfect: !bad && met === 2 && r.score >= 85 };
  }
  function comment(r, j) {
    const o = S.order;
    if (j.bad) return o.no === 'ebi' ? '蝦、蝦子！！臉好癢～我不是說會過敏嗎！' : `我不是說${MIXN[o.no]}不要放嗎！`;
    if (!j.gotWant) return `咦，我的${MIXN[o.want]}呢${o.n > 1 ? '…我說兩把耶' : ''}？`;
    if (!j.gotTop) return `少了${TOPPING[o.top]}啦，下次記得喔`;
    if (r.flip === 'fly') return '料是對的…可是它剛剛是不是飛過？';
    if (r.b1 > 1.12) return '有照我說的，就是焦了一點…';
    if (r.b1 < 0.28) return '裡面還是糊的耶…';
    if (j.perfect) return '太完美了！我要拍照！';
    return pick(['就是這個味道～', '照我說的做，讚啦！', '好吃！下次還要來']);
  }

  function served(r) {
    const o = S.order, j = judge(r), photo = C.photo();
    if (j.pay) C.pay(j.pay);
    S.total += j.pay; S.i++; S.last = { r, j, o, photo, say: comment(r, j) };
    ticket.style.display = 'none';
    remember(o.who, r, j);
    show();
  }
  function show() {
    const { r, j, o, photo, say } = S.last, end = S.i >= PER_DAY;
    const mark = v => (v ? '✅' : '❌'), star = k => '★'.repeat(r.stars[k]) + `<u>${'★'.repeat(5 - r.stars[k])}</u>`;
    const allergy = j.bad && o.no === 'ebi', src = img(o.who, j.mood);
    ov.className = 'ov on shop'; ov.innerHTML = `<div class="gwrap${allergy ? ' allergy' : ''}"><img class="guest" src="${src}" alt="">${allergy ? `<i style="-webkit-mask-image:url(${src});mask-image:url(${src})"></i>` : ''}</div>${j.perfect ? '<div class="flash"></div>' : ''}
      <div class="rcard scard res"><div class="who"><b>${o.name}</b><span>🕓 ${CLOCK[S.i]}</span></div>
      <div class="say">「${say}」</div>
      <div class="mid"><img src="${photo}" alt=""><div class="chk">
        <div>${mark(j.gotWant)} ${wantTxt(o)}</div><div>${mark(j.gotTop)} ${TOPPING[o.top]}</div><div>${mark(!j.bad)} 沒放${MIXN[o.no]}</div>
        <div class="st">火候 ${star('cook')}</div><div class="st">醬汁 ${star('sauce')}</div><div class="st">形狀 ${star('shape')}</div></div></div>
      <div class="pay">${j.pay ? `餐費＋小費 <b>${money(j.pay)}</b>` : '<b class="zero">生氣走掉了，沒付錢</b>'}<small>今天共 ${money(S.total)}</small></div>
      <div class="rb">${end ? '<button data-a="sclose" class="go">打烊</button>' : '<button data-a="snext" class="go">下一位客人 →</button><button data-a="sclose">打烊</button>'}${j.perfect ? '<button data-a="sshare">📸 分享照片</button>' : '<button data-a="book">📖 圖鑑</button>'}</div></div>`;
  }
  function summary() {
    const n = S.i; ticket.style.display = 'none'; C.backdrop();
    ov.className = 'ov on pz'; ov.innerHTML = `<div class="bk small"><h2>打烊了 🏮</h2><p>招待了 ${n} 位客人</p><p class="tot">收入 <b>${money(S.total)}</b></p>
      <div class="rb col"><button data-a="shop" class="go">再開一天</button><button data-a="totitle">回標題</button></div></div>`;
    S.on = false;
  }
  function close() { S.on = false; ticket.style.display = 'none'; }

  function act(a) {
    if (a === 'shop') open();
    else if (a === 'scook') cook();
    else if (a === 'snext') next();
    else if (a === 'sclose') summary();
    else if (a === 'sshare') share();
    else return false;
    return true;
  }
  return { S, act, open, close, served, show, place, flew };
}
