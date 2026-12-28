const notes = [
  ['阿勇','今天有風，紙角我多釘了一顆圖釘。這次一定牢！'],
  ['千代','傍晚來廣場坐坐吧。我留了靠花圃的位子。'],
  ['大造','在西灘撿到一枚像小月亮的貝殼，放在長椅上了。'],
  ['阿勇','噴水池的水花剛好把我的鞋洗乾淨了。只有左腳。'],
  ['千代','昨晚在海邊數星星，數到第七顆就睡著了。'],
  ['大造','碼頭上看得到一群小魚，腳步放輕些。']
];

export function townBoard(root, cb, own, demo, data={}) {
  const d = document.createElement('dialog');
  d.className = 'townNotes';
  d.setAttribute('aria-label','廣場便條板');
  d.innerHTML = `<style>
  .townNotes{box-sizing:border-box;width:min(940px,96vw);height:min(680px,94dvh);max-width:96vw;max-height:94dvh;margin:auto;border:7px solid #794128;border-radius:18px;padding:14px;color:#492f22;background:repeating-linear-gradient(0deg,#d59960 0 35px,#ca8952 36px 38px);font:bold 16px/1.5 sans-serif;touch-action:pan-y}
  .townNotes[open]{display:flex;flex-direction:column;gap:10px;animation:pinZoom .35s cubic-bezier(.18,.8,.25,1)}
  @keyframes pinZoom{from{transform:translate(var(--dx,0),var(--dy,0)) scale(.2);opacity:.3}}
  .townNotes::backdrop{background:#16253899}
  .townNotes header,.townNotes form{display:flex;justify-content:space-between;align-items:center;gap:8px}
  .townNotes header{font-size:20px}
  .townNotes button,.townNotes input{border:0;border-radius:12px;padding:9px 12px;background:#fff9df;color:inherit;font:inherit;cursor:pointer}
  .townNotes input{min-width:0;flex:1;cursor:text}
  .townNotes button[type=submit]{background:#285951;color:white}
  .townNotes section{display:grid;flex:1;align-content:start;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));overflow:auto;gap:14px;padding:9px;touch-action:pan-y}
  .townNotes article{position:relative;padding:18px 14px 12px;background:#ffefaf;box-shadow:1px 4px 5px #62351255;transform:rotate(-1deg);overflow-wrap:anywhere;white-space:pre-wrap;text-align:left}
  .townNotes article:nth-child(even){background:#ffdbd5;transform:rotate(1deg)}
  .townNotes article:nth-child(3n){background:#e1f5eb}
  .townNotes article:nth-child(3n+2):before{background:#35786a}
  .townNotes article:before{content:'';position:absolute;top:5px;left:48%;width:10px;height:10px;border-radius:50%;background:#bd452d;box-shadow:1px 2px 1px #6226}
  .townNotes small{display:block;color:#784829;font-size:13px;margin-bottom:5px}
  .townNotes .bulletin button{float:right;font-size:14px;padding:6px 10px;background:#f4d5a0}
  .townNotes output{font-size:14px}
  @media(max-height:480px){.townNotes{padding:7px 12px}.townNotes[open]{gap:4px}.townNotes button,.townNotes input{padding:6px 9px}.townNotes section{gap:9px}}
  @media(prefers-reduced-motion:reduce){.townNotes[open]{animation:none}}
  </style><header>✦ 廣場便條板<button aria-label="關閉">×</button></header><section></section><output aria-live="polite"></output><form><input maxlength="60" aria-label="留言" placeholder="留張便條（60 字內）"><button type="submit">貼上</button></form>`;
  root.append(d);
  const list=d.querySelector('section'), status=d.querySelector('output'), form=d.querySelector('form'), input=form.querySelector('input');
  const editor=own && !demo && !!cb.save;
  if(editor){
    input.maxLength=120;
    input.placeholder='寫便條（最多 120 字）';
    input.setAttribute('aria-label','便條內容');
    form.querySelector('button').textContent='貼便條';
  } else if (!cb.post || demo || own) form.remove();
  const items=()=>Array.isArray(data.announcements)
    ? data.announcements.filter(n=>n && typeof n.msg==='string' && Number.isFinite(n.t)).slice(0,5) : [];
  function update(next){
    const previous=data.announcements;
    data.announcements=next;
    try {cb.save(data,true);}
    catch {data.announcements=previous;status.textContent='便條儲存失敗，請重試';return false;}
    refresh();
    list.scrollTop=0;
    return true;
  }
  d.querySelector('button').onclick=()=>d.close();
  let request=0;
  function pin(name,msg) {
    const a=document.createElement('article'), label=document.createElement('small');
    label.textContent=name;
    a.append(label,document.createTextNode(msg));
    list.append(a);return a;
  }
  async function refresh(sent=false) {
    const id=++request, now=new Date();
    const day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
    list.replaceChildren();
    const current=items();
    if(editor) form.querySelector('button').disabled=current.length>=5;
    for(const item of current){
      const card=pin('鎮主　'+new Date(item.t).toLocaleDateString('zh-TW'),item.msg);
      card.className='bulletin';
      if(editor){
        const remove=document.createElement('button');
        remove.type='button'; remove.textContent='撤下';
        remove.onclick=()=>{
          if(remove.textContent==='確認撤下')update(items().filter(n=>n!==item));
          else {remove.textContent='確認撤下';setTimeout(()=>remove.textContent='撤下',3500);}
        };
        card.prepend(remove);
      }
    }
    for(const i of [day,day-1]){
      const [name,msg]=notes[i%notes.length];
      pin(name+' · '+(i===day?'今天':'昨天'),msg);
    }
    const hint=editor?(current.length>=5?'便條已滿，請先撤下一則':'便條 '+current.length+'/5 · 來訪者可見'):'';
    status.textContent=cb.msgs?'讀取留言中…':hint||'尚未連線';
    if(!cb.msgs)return;
    try {
      const rows=await cb.msgs();
      if(id!==request)return;
      for(const m of [...rows].reverse()) if(m.msg) pin(m.name+' · '+new Date(m.t).toLocaleDateString('zh-TW'),m.msg);
      status.textContent=hint|| (demo?'示範小鎮 · 範例留言':sent?'已貼上，也能在屋內看到':'與屋內留言簿同步');
    } catch {if(id===request)status.textContent=(sent?'已送出。':'')+'留言讀取失敗，請重新開啟';}
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    const msg=input.value.trim();
    if(!msg || input.disabled)return;
    if(editor){
      const current=items();
      if(current.length<5 && update([{msg,t:Date.now()},...current]))input.value='';
      return;
    }
    input.disabled=form.querySelector('button').disabled=true;
    status.textContent='張貼中…';
    try {await cb.post({msg});input.value='';await refresh(true);list.scrollTop=0;}
    catch {status.textContent='未能貼上，請確認連線和留言權限';}
    finally {input.disabled=form.querySelector('button').disabled=false;}
  };
  return {open(point){
    for(const [key,size] of [['x',innerWidth],['y',innerHeight]]){
      const v=point?.[key];
      d.style.setProperty('--d'+key,((v>=0 && v<=size)?v-size/2:0)+'px');
    }
    d.showModal();refresh();list.scrollTop=0;
  },get active(){return d.open},dispose(){request++;d.remove()}};
}
