// 三個展區共用背包物種代號。館藏只記錄已捐贈的種類。
export function donate(l,k,items) {
  if (!Object.hasOwn(items,k) || !(l.bag[k]>0) || l.museum?.[k]) return false;
  if (!--l.bag[k]) delete l.bag[k];
  (l.museum ||= {})[k]=1;
  return true;
}
export const galleryCSS = `
.lf .reef{position:relative;overflow:hidden;height:clamp(94px,27vh,210px);border:5px solid #315763;border-radius:18px;background:radial-gradient(ellipse at 30% -40%,#e9fff8,transparent 57%),linear-gradient(#47bebe,#18577a 88%,#e7ca91 89%);margin:4px 0 8px}
.reef:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,transparent 0 10%,#fff1 11% 13%,transparent 16% 21%)}
.reef svg{position:absolute;bottom:0;width:100%;height:100%}
.reef .swimmer{width:13%;height:29%;animation:drift var(--speed) linear infinite;animation-delay:var(--delay)}
@keyframes drift{0%{left:-14%;transform:scaleX(1)}49.99%{left:102%;transform:scaleX(1) translateY(12px)}50%{left:102%;transform:scaleX(-1)}100%{left:-14%;transform:scaleX(-1) translateY(-10px)}}
.reef .specimen{position:absolute;bottom:14%;font-size:clamp(22px,5vh,40px)}
.reef strong{position:absolute;inset:0;display:grid;place-items:center;color:white;text-shadow:0 1px 4px #164259}
.lf .catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:0 16px}
.lf .catalog .lfr{min-height:46px}
.lf .catalog button{background:#ffda90;font-size:14px;padding:0 8px}
@media(prefers-reduced-motion:reduce){.reef .swimmer{animation:none;left:var(--x)}}
`;
function swimmer(k,i) {
  const color=({tai:'#ff9480',kintai:'#ffd750',kinkoi:'#ffc749',kingyo:'#ff673c',nishiki:'#fff2d9',fugu:'#ffdb85',maguro:'#799aca',saba:'#68c5d1',unagi:'#817268',koi:'#f99559'})[k]||'#a4d8e1';
  const body=k==='tako'?'<text x="22" y="37" font-size="39">🐙</text>':`
    <path d="M24 22L4 8Q9 21 4 36Z" fill="${color}"/>
    <path d="M31 16L35 3L51 15" fill="${color}"/>
    <ellipse cx="43" cy="22" rx="25" ry="${k==='unagi'?5:k==='fugu'?19:13}" fill="${color}"/>
    <path d="M40 22L29 29L30 21" fill="#fff9"/>
    ${k==='nishiki'?'<circle cx="45" cy="17" r="7" fill="#ea624a"/>':''}
    <circle cx="58" cy="20" r="3" fill="#14364b"/>`;
  return `<svg class="swimmer" viewBox="0 0 74 44" style="top:${i%4*17}%;--x:${(i*37)%83}%;--speed:${10+i*1.7}s;--delay:-${2+i*3.7}s">${body}</svg>`;
}
export function gallery(l,groups,tab,pending,head,note) {
  const owned=l.museum||{}, list=groups[+tab], count=group=>group.filter(([k])=>owned[k]).length;
  const tabs=['海水','淡水','潮間帶'].map((name,i)=>`<button data-lf="tab" data-k="${i}" class="${+tab===i?'on':''}">${name} ${count(groups[i])}/${groups[i].length}</button>`).join('');
  const art=list.filter(([k])=>owned[k]).map(([k,n,icon],i)=>tab==='2'?`<span class="specimen" style="left:${6+i*15}%">${icon}</span>`:swimmer(k,i)).join('');
  const rows=[...list].sort(([a],[b])=>Number(!owned[b]&&l.bag[b]>0)-Number(!owned[a]&&l.bag[a]>0)).map(([k,n,ic])=>
    `<div class="lfr"><span class="nm">${n}<small>背包 ×${l.bag[k]||0}</small></span>${owned[k]?'✓ 已入館':l.bag[k]>0?pending===k?`<button data-lf="give" data-k="${k}">確認捐 1 份</button><button data-lf="cancel">取消</button>`:`<button data-lf="ask" data-k="${k}">捐贈</button>`:tab==='2'?'海灘拾取':tab==='1'?'睡蓮池釣獲':'海邊釣獲'}</div>`).join('');
  return head('海洋博物館',`館藏 ${count(groups.flat())}／${groups.flat().length}`)+`<div class="lfh tabs">${tabs}</div><div class="lfb"><div class="reef">
    <svg viewBox="0 0 600 150" preserveAspectRatio="none"><path d="M0 128Q75 109 200 136T600 120V150H0Z" fill="#ecd4a1"/>
    ${[18,50,520,560,590].map((x,i)=>`<path d="M${x} 130 q-30 -33 0 -${46+i*9} q-4 23 15 40Z" fill="#228474"/><circle cx="${x}" cy="${20+i*9}" r="4" fill="none" stroke="#baffff"/>`).join('')}</svg>
    ${art||'<strong>捐出第一份收藏，讓這裡熱鬧起來吧！</strong>'}</div>${note||'每種只收一份，捐出後會留在館內。'}<div class="catalog">${rows}</div></div>`;
}
