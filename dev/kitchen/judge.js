// 招牌菜試玩廚房：客人評分、菜名、存配方（2026-12-17）
// 評分四項：火候（肉海鮮有沒有熟、有沒有焦）、味道（鹹鮮甜酸辣的搭配、經典組合、地雷組合、醬太多）、擺盤（顏色多樣、有散開、有點綴）、創意（少見的組合）。
// 三位客人各有口味（辣派、甜食派、肉食、健康派…），同一盤菜每個人的反應不一樣。配方只存在這台裝置（之後要上傳排行時才接雲端）。
export function createJudge({ ING, BY, IMGS, el, $ }) {
  const R = Math.random, pick = a => a[Math.floor(R() * a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const GUESTS = [
    ['misaki', '佐藤 美咲', { w: 1.2, d: 1.4 }, '甜食派'], ['ren', '高橋 蓮', { meat: 1.4, o: 1.1 }, '肉食系'], ['hinata', '小林 日向', { veg: 1.3, fruit: 1.2, o: 0.7 }, '健康派'],
    ['taizo', '源 大造', { u: 1.3, s: 1.2, classic: 1.5 }, '老派職人'], ['nakamura', '中村 課長', { s: 1.2, meat: 1.1 }, '下酒菜派'], ['chiyo', '山本 千代', { u: 1.2, x: 0.6, classic: 1.3 }, '清淡派'],
    ['soichiro', '西園寺 宗一郎', { plate: 1.6, rare: 1.3 }, '美食評論家'], ['reiko', '白鳥 麗子', { plate: 1.4, fruit: 1.1 }, '貴婦'], ['riko', '桃井 莉子', { w: 1.3, rare: 1.3 }, '網美'],
    ['emily', '艾蜜莉', { c: 1.3, rare: 1.2 }, '觀光客'], ['kuroda', '黑田 鏡', { h: 1.6, x: 1.3 }, '重口味'], ['sachiko', '浜田 幸子', { veg: 1.2, classic: 1.2 }, '家常派'],
    ['ryuji', '鬼塚 龍二', { meat: 1.5, h: 1.3 }, '大胃王'], ['kazuo', '森 和夫', { sea: 1.5, u: 1.2 }, '海鮮控'],
  ];
  const TAGN = { s: '鹹', w: '甜', a: '酸', h: '辣', u: '鮮', o: '油香', f: '香氣', b: '苦', c: '奶香' };
  // 經典組合（加分）與地雷（扣分，但會讓客人講好笑的話）
  const PAIRS = [['tomato', 'mozzarella'], ['tomato', 'basil'], ['pork_belly', 'ginger'], ['salmon', 'lemon'], ['strawberry', 'whipped'], ['strawberry', 'dark_choc'], ['garlic', 'butter'], ['beef_sirloin', 'pepper_black'], ['wagyu', 'sea_salt'], ['tuna', 'wasabi'], ['tuna', 'soy'], ['chk_thigh', 'teriyaki'], ['egg', 'rice'], ['egg', 'soy'], ['cabbage', 'tonkatsu'], ['shrimp', 'garlic'], ['clam', 'sake'], ['spaghetti', 'tomato_sauce'], ['spaghetti', 'cream_sauce'], ['spaghetti', 'pesto'], ['banana', 'choc_sauce'], ['apple', 'cinnamon'], ['mango', 'sticky_rice'], ['avocado', 'lime'], ['lamb_chop', 'rosemary'], ['lamb_chop', 'cumin'], ['tofu', 'doubanjiang'], ['eggplant', 'miso'], ['ramen', 'bone_broth'], ['udon', 'dashi'], ['soba', 'scallion'], ['oyster', 'lemon'], ['scallop', 'butter'], ['duck_breast', 'orange'], ['chk_wing', 'sriracha'], ['bacon', 'egg'], ['toast', 'butter'], ['ice_cream', 'caramel'], ['mochi', 'anko'], ['matcha_cream', 'anko'], ['croissant', 'ham'], ['potato', 'butter'], ['corn', 'butter'], ['shiitake', 'soy'], ['eel', 'teriyaki'], ['octopus', 'olive_oil'], ['natto', 'rice'], ['kimchi', 'pork_belly']];
  const WEIRD = { d: ['sea', 'meat', 'organ'], x: [] };
  const METH = { pan: '香煎', pot: '燉煮', fry: '酥炸', grill: '炭烤', steam: '清蒸' };
  let openNow = false, last = null;
  const box = $('#judge');

  function evaluate(D) {
    const items = D.items.map(it => ({ ...it, I: BY[it.id] }));
    const sauce = Object.entries(D.sauce).map(([id, n]) => ({ I: BY[id], n }));
    const sauceTotal = sauce.reduce((a, s) => a + s.n, 0);
    const notes = []; // [分數影響, 客人可能講的一句話, 標籤]
    // 火候
    let fire = 80, raw = [], burnt = [], mushy = [], perfect = [];
    for (const it of items) { const I = it.I, cooked = it.m.length > 0;
      if (I.flags.includes('m') && (!cooked || it.d < 0.75)) { raw.push(I.name); fire -= cooked ? 22 : 35; }
      else if (it.cd > 0.25) { burnt.push(I.name); fire -= 12 + it.cd * 25; }
      else if (it.d > 2 && cooked && it.m.some(m => m === 'pot' || m === 'steam')) { mushy.push(I.name); fire -= 10; }
      else if (cooked && it.d >= 0.9 && it.d <= 1.3) { perfect.push(I.name); fire += 8; }
      if (it.m.includes('fry') && it.d >= 0.9 && it.cd < 0.2) fire += 4; }
    // 有東西焦掉、肉沒熟：火候分數有上限（其他做得再好也蓋不過去）
    const maxCd = Math.max(0, ...items.map(i => i.cd || 0)); if (burnt.length) fire = Math.min(fire, 62 - maxCd * 25); if (raw.length) fire = Math.min(fire, 35);
    fire = Math.round(clamp(fire, 0, 100));
    // 味道：所有食材＋醬的味道加總
    const tv = {}; const add = (t, k) => { for (const c of t) tv[c] = (tv[c] || 0) + k; };
    for (const it of items) add(it.I.tags, 1); for (const s of sauce) add(s.I.tags, Math.min(2.5, s.n / 30));
    const tags = Object.entries(tv).filter(([, v]) => v >= 0.6).map(([k]) => k);
    let taste = 50; if (tv.u) taste += 8; if (tv.s || tv.u) taste += 6; else taste -= 10;
    const nt = tags.length; taste += nt >= 2 && nt <= 4 ? 12 : nt > 5 ? -8 : 0;
    const ids = new Set([...items.map(i => i.id), ...sauce.map(s => s.I.id)]);
    const classics = PAIRS.filter(([a, b]) => ids.has(a) && ids.has(b)); taste += Math.min(24, classics.length * 9);
    const sweet = items.filter(i => i.I.flags.includes('d')), savory = items.filter(i => ['meat', 'sea'].includes(i.I.cat));
    const weird = sweet.length && savory.length; if (weird) taste -= 18;
    const strong = [...ids].filter(id => BY[id].flags.includes('x')).length; if (strong >= 3) taste -= 10;
    if (sauceTotal > 500) taste -= 15; if (!sauceTotal && !items.some(i => /s|u/.test(i.I.tags))) taste -= 8;
    if (raw.length) taste -= 15; if (burnt.length) taste -= 8;
    taste = clamp(taste, 0, 100);
    // 擺盤
    const cols = new Set(items.map(i => hueBucket(i.I.cook && i.m.length ? i.I.cook : i.I.raw))); sauce.forEach(s => cols.add(hueBucket(s.I.raw)));
    let plate = 40 + Math.min(30, cols.size * 7);
    const spread = D.spots.length > 1 ? Math.max(...D.spots.map(a => Math.max(...D.spots.map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))))) : 0; if (D.spots.length > 1) plate += spread > 0.25 ? 10 : 2;
    const tall = Math.max(0, ...D.spots.map(s => s[2])); if (tall > 0.05) plate += 8;
    const garnish = [...ids].some(id => ['herbleaf', 'sprig', 'blossom', 'seed', 'flake', 'sprinkle'].includes(BY[id].arch)); if (garnish) plate += 8;
    if (sauceTotal > 40 && sauceTotal < 350) plate += 6; if (sauceTotal > 600) plate -= 12; if (burnt.length) plate -= 8;
    plate = clamp(plate, 0, 100);
    // 創意
    const catSet = new Set(items.map(i => i.I.cat)); let idea = 35 + catSet.size * 8 + Math.min(16, ids.size * 2) + (weird ? 12 : 0) + (classics.length ? -4 : 6) + (items.some(i => i.m.length > 1) ? 10 : 0);
    idea = clamp(idea, 0, 100);
    const total = Math.round(fire * 0.3 + taste * 0.35 + plate * 0.2 + idea * 0.15);
    return { items, sauce, sauceTotal, fire, taste, plate, idea, total, raw, burnt, mushy, perfect, classics, weird, strong, tags, tv, ids, cols: cols.size, garnish, sweet, savory };
  }
  function hueBucket(h) { const c = parseInt(h.slice(1), 16), r = (c >> 16 & 255) / 255, g = (c >> 8 & 255) / 255, b = (c & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx - mn < 0.12) return mx > 0.75 ? 'w' : mx < 0.3 ? 'k' : 'g'; let hh; if (mx === r) hh = ((g - b) / (mx - mn) + 6) % 6; else if (mx === g) hh = (b - r) / (mx - mn) + 2; else hh = (r - g) / (mx - mn) + 4; return 'h' + Math.round(hh); }

  // 菜名：主角＋煮法＋切法＋醬
  function dishName(E) {
    const items = E.items.slice().sort((a, b) => score(b) - score(a)); const main = items[0]; if (!main) return '空盤子';
    function score(i) { return (['meat', 'sea'].includes(i.I.cat) ? 3 : i.I.cat === 'carb' ? 1.5 : 1) + (i.lv === 0 ? 0.4 : 0) + i.n * 0.01 - (i.I.flags.includes('d') && ['meat', 'sea'].includes(i.I.cat) ? 0 : 0); }
    const m = main.m.length ? METH[main.m[main.m.length - 1]] : (main.I.flags.includes('r') && ['sea'].includes(main.I.cat) ? '生' : '');
    const cut = main.lv >= 5 ? '末' : main.lv === 4 ? '絲' : main.lv === 3 ? '片' : main.lv === 2 ? '塊' : '';
    let nm = (main.cd > 0.6 ? '焦炭風' : '') + m + main.I.name + (cut && !main.I.name.endsWith(cut) ? cut : '');
    const second = items.find(i => i !== main && i.I.cat !== main.I.cat); if (second && items.length <= 4) nm += '與' + second.I.name;
    const top = E.sauce.filter(x => ['liquid', 'paste'].includes(x.I.arch)).sort((a, b) => b.n - a.n)[0]; if (top && top.n > 20) nm += '佐' + top.I.name.replace(/醬$/, '') + (/(醬|油|醋|酒|湯|鹽|粉|糖)$/.test(top.I.name) ? '' : '');
    if (top && top.n > 20 && top.I.sub !== '醬' && !/(醬|油|醋|酒|湯|鹽|粉|糖|漿|乳|奶|蜜)$/.test(top.I.name)) nm += '醬';
    if (items.length >= 7) nm = '冰箱清空・' + nm;
    if (E.sweet.length && E.sweet.length === items.length) nm = nm.replace(/^(香煎|燉煮|清蒸)/, '') + '甜點盤';
    return nm.length > 22 ? nm.slice(0, 21) + '…' : nm;
  }

  // 客人的話
  function guestSay(G, E, used) {
    const p = G[2]; let s = E.total; const lines = [];
    if (p.meat) s += (E.items.some(i => i.I.cat === 'meat') ? 10 : -12) * (p.meat - 1) * 2;
    if (p.sea) s += (E.items.some(i => i.I.cat === 'sea') ? 12 : -10) * (p.sea - 1) * 2;
    if (p.veg) s += (E.items.some(i => i.I.cat === 'veg' || i.I.cat === 'mush') ? 8 : -10) * (p.veg - 1) * 3;
    if (p.fruit) s += (E.items.some(i => i.I.cat === 'fruit') ? 8 : 0) * (p.fruit - 1) * 3;
    if (p.d || p.w) s += (E.tv.w ? 10 : -6) * ((p.d || p.w) - 1) * 2;
    if (p.h) s += (E.tv.h ? 14 : -10) * (p.h - 1) * 1.5;
    if (p.x != null && p.x < 1 && E.strong) s -= 12;
    if (p.plate) s += (E.plate - 60) * (p.plate - 1);
    if (p.rare) s += (E.idea - 55) * (p.rare - 1);
    if (p.classic) s += (E.classics.length ? 12 : E.weird ? -14 : 0) * (p.classic - 1) * 2;
    if (p.o && p.o < 1 && E.tv.o > 2) s -= 10;
    s = clamp(Math.round(s), 0, 100);
    if (E.raw.length) lines.push(pick([`等等…${E.raw[0]}還是生的吧？我先放著喔`, `${E.raw[0]}裡面還在流血耶😨`, `這個${E.raw[0]}，是要我自己回家煮嗎？`]));
    else if (E.burnt.length) lines.push(pick([`${E.burnt[0]}有點…炭的味道（咳）`, `焦香是有，只是焦比香多一點`, `這個${E.burnt[0]}，是黑色限定版嗎？`]));
    if (E.weird && !lines.length) lines.push(pick([`甜的配${E.savory[0].I.name}？…意外地，我說不出不好吃`, `這個組合我人生第一次吃到，腦袋在打架`, `老闆你是不是拿錯罐子了😂`]));
    if (E.classics.length) { const [a, b] = E.classics[0]; lines.push(pick([`${BY[a].name}配${BY[b].name}，懂吃！`, `這個${BY[a].name}和${BY[b].name}的搭配，穩`, `經典就是經典～${BY[a].name}和${BY[b].name}很搭`])); }
    if (E.sauceTotal > 500) lines.push(pick(['醬多到可以游泳了', '我是在吃菜還是在喝醬？', '下次醬可以少一半']));
    if (p.h && E.tv.h) lines.push(pick(['辣度有到！再來一盤', '嘶～夠辣，我喜歡'])); if (p.h && !E.tv.h) lines.push('好像少了點辣…有辣油嗎？');
    if ((p.d || p.w) && (E.tv.w >= 1.5 || E.sweet.length)) lines.push(pick(['甜甜的，好幸福～', '這個甜度剛好！']));
    if (p.plate && E.plate >= 75) lines.push(pick(['盤面的層次很有想法', '顏色排得很漂亮，捨不得吃'])); if (p.plate && E.plate < 55) lines.push('擺盤…嗯，很有家的感覺');
    if (p.rare && E.idea >= 75) lines.push(pick(['這個菜單上絕對沒有吧！我要拍照', '這一盤可以拿去比賽']));
    if (p.meat && !E.items.some(i => i.I.cat === 'meat')) lines.push('…肉呢？');
    if (p.veg && E.items.some(i => i.I.cat === 'veg')) lines.push('蔬菜很新鮮，吃起來沒負擔');
    if (E.perfect.length && !E.raw.length && !E.burnt.length) lines.push(pick([`${E.perfect[0]}的熟度剛剛好`, `${E.perfect[0]}火候控制得很好`]));
    if (!lines.length) lines.push(s >= 75 ? pick(['好吃！下次還來', '這盤我會再點', '不錯耶，老闆有一套']) : s >= 50 ? pick(['還不錯，但好像少了點什麼', '可以吃，普通的好吃', '嗯…再加點變化會更好']) : pick(['這…是料理嗎？', '我先喝口水', '老闆今天心情不好嗎？']));
    // 同一盤菜三位客人不要講一樣的話：講過的跳過、沒話講就照分數講一句自己的
    const fresh = lines.filter(l => !used.has(l)); const pickL = fresh.length ? fresh : [s >= 75 ? pick(['好吃！下次還來', '這盤我會再點', '不錯耶，老闆有一套', '可以帶朋友來吃']) : s >= 50 ? pick(['還不錯，但好像少了點什麼', '可以吃，普通的好吃', '嗯…再加點變化會更好']) : pick(['這…是料理嗎？', '我先喝口水', '老闆今天心情不好嗎？'])];
    lines.length = 0; lines.push(...pickL); lines.forEach(l => used.add(l));
    const mood = s >= 75 ? 'happy' : s >= 55 ? 'ok' : s >= 35 ? 'worry' : 'angry';
    return { s, line: lines.slice(0, 2).join('　'), mood };
  }

  // ---------- 存配方（本機） ----------
  const KEY = 'izakaya-kitchen-v1', TKEY = 'izakaya-kitchen-thumbs';
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const thumbs = () => { try { return JSON.parse(localStorage.getItem(TKEY) || '{}'); } catch (e) { return {}; } };
  function saveDish(rec, img) { const L = load(); L.unshift(rec); localStorage.setItem(KEY, JSON.stringify(L.slice(0, 60))); try { const t = thumbs(); t[rec.t] = img; const ks = Object.keys(t).sort().reverse(); for (const k of ks.slice(30)) delete t[k]; localStorage.setItem(TKEY, JSON.stringify(t)); } catch (e) {} }

  function show(D) {
    const E = evaluate(D); const name = D.steak?'香煎牛排佐時蔬':D.fried?(D.items.some(i=>i.id==='scallion')?'蔥香蛋炒飯':'蛋炒飯'):D.mix||dishName(E);
    const gs = []; const pool = GUESTS.slice(); for (let i = 0; i < 3; i++) gs.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
    const used = new Set(); const says = gs.map(G => { const o = guestSay(G, E, used); return { G, ...o }; });
    const avg = Math.round(says.reduce((a, s) => a + s.s, 0) / 3);
    // 配方（之後排行榜上傳的就是這一小段文字，不是圖片）
    const rec = { t: Date.now(), name, sc: avg, r: D.items.map(i => [i.id, i.lv, i.m.join('>'), i.d, i.cd]), s: D.sauce };
    const thumb = D.img.toDataURL('image/jpeg', 0.82); const small = (() => { const c = document.createElement('canvas'); c.width = c.height = 160; c.getContext('2d').drawImage(D.img, 0, 0, 160, 160); return c.toDataURL('image/jpeg', 0.7); })();
    last = { rec, small };
    const bar = (k, v) => `<div class="sb"><span>${k}</span><i><em style="width:${v}%"></em></i><b>${v}</b></div>`;
    const stars = n => '★★★★★'.slice(0, Math.max(1, Math.round(n / 20))) + '<s>' + '★★★★★'.slice(0, 5 - Math.max(1, Math.round(n / 20))) + '</s>';
    box.innerHTML = `<div class="jcard">
      <div class="jl"><img class="snap" src="${thumb}"><input class="dn" maxlength="20" value="${name}" aria-label="菜名"><div class="tot">${stars(avg)} <b>${avg}</b> 分</div>
        ${bar('火候', E.fire)}${bar('味道', E.taste)}${bar('擺盤', E.plate)}${bar('創意', E.idea)}
        <p class="rec">配方 ${D.items.length} 樣食材、${Object.keys(D.sauce).length} 種醬料</p></div>
      <div class="jr">${says.map(o => `<div class="gc ${o.mood}"><img src="../../img/${IMGS[o.G[0] + '-' + o.mood]}" alt=""><div><small>${o.G[1]}・${o.G[3]}</small><p>${o.line}</p><b>${stars(o.s)}</b></div></div>`).join('')}
        <div class="jb"><button data-a="save" class="pri">存成招牌菜</button><button data-a="back_">回去改改看</button><button data-a="again">再做一道</button></div></div></div>`;
    box.classList.add('on'); openNow = true;
    box.querySelector('[data-a=save]').onclick = e => { rec.name = box.querySelector('.dn').value.trim() || name; try { saveDish(rec, small); } catch { e.target.textContent='空間不足，未儲存'; return; } e.target.textContent = '已存起來 ✓'; e.target.disabled = true; };
    return E;
  }
  function book() {
    const L = load(), T = thumbs();
    box.innerHTML = `<div class="jcard book"><h3>我的招牌菜 <small>${L.length} 道（存在這台裝置）</small></h3><div class="bk">${L.length ? L.map(r => `<div class="bi">${T[r.t] ? `<img src="${T[r.t]}">` : '<i>🍽</i>'}<b>${esc(r.name)}</b><span>${r.sc} 分・${r.r.map(x => (BY[x[0]] || {}).name).filter(Boolean).slice(0, 4).join('、')}${r.r.length > 4 ? '…' : ''}</span></div>`).join('') : '<p class="empty">還沒有存過，做一道上菜後按「存成我的招牌菜」</p>'}</div><div class="jb"><button data-a="back_">關閉</button></div></div>`;
    box.classList.add('on'); openNow = true;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function close() { box.classList.remove('on'); openNow = false; }
  return { show, close, open: () => openNow, book, evaluate, dishName };
}
