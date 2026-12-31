// 手帳不進訪客可讀的島嶼存檔。主檔一次寫入，照片太大時另存文字進度。
export const legacy='starlight:walks:1';
const check=v=>{if(!v)throw Error('invalid journal')};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const str=v=>typeof v==='string'&&v.length<=1024;
const int=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n;
const list=(v,f,n=128)=>Array.isArray(v)&&v.length<=n&&v.every(f);
const dict=(v,f,n)=>obj(v)&&Object.entries(v).every(([k,x])=>String(+k)===k&&int(+k,n)&&f(x));
export function parse(raw){
  check(typeof raw==='string'&&raw.length<=8000000);
  const d=JSON.parse(raw,(k,v)=>{
    check(!['__proto__','constructor','prototype'].includes(k));return v;
  });
  check(obj(d)&&dict(d.pages,x=>obj(x)&&str(x.caption)&&str(x.date),99));
  check(list(d.photos,x=>obj(x)&&str(x.label)&&str(x.date)&&typeof x.src==='string'&&x.src.length<1000000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(x.src)&&(!('pin' in x)||typeof x.pin==='boolean'),10));
  check(list(d.seen??[],str)&&str(d.met??'')&&int(d.fruit??0,1));
  const l=d.country;
  if(l!=null){
    check(obj(l)&&list(l.plots,p=>p===null||obj(p)&&int(p.watered,1e14),3)&&l.plots.length===3);
    check(int(l.basket,1e9)&&int(l.wool,1e9)&&dict(l.bonds,x=>int(x,3),2));
    check(list(l.festivals,x=>int(x,3))&&list(l.finds,str)&&list(l.handmade??[],x=>int(x,3))&&int(l.season??0,3));
    check(list(l.stars??[],str,12)&&list(l.sights??[],str,20)&&int(l.wishes??0,1e9));
    const b=l.woods;
    if(b!=null){
      check(obj(b)&&dict(b.notes,x=>obj(x)&&str(x.time),99)&&dict(b.choices,x=>int(x,1),2));
      check(dict(b.gifts,x=>x==='basket'||x==='wool',2)&&list(b.mail,m=>obj(m)&&str(m.key)&&str(m.body)&&int(m.i,2)));
      check(list(b.walks,x=>int(x,2),3)&&list(b.welcomed??[],x=>int(x,2),3));
    }
  }
  return d;
}
export function journal(storage,id){
  const key=id?legacy+':user:'+id:legacy, extra=key+':text';
  function commit(d){
    storage.setItem(key,JSON.stringify(d));
    storage.removeItem(extra);
  }
  return {
    commit,
    load(){
      const raw=storage.getItem(key),fallback=storage.getItem(extra);
      const d=raw?parse(raw):{pages:{},photos:[],fruit:0};
      return fallback?{...parse(fallback),photos:d.photos}:d;
    },
    save(d){
      try{commit(d);return true}catch{
        storage.setItem(extra,JSON.stringify({...d,photos:[]}));
        return false;
      }
    },
    old(){return id&&!storage.getItem(key)&&!storage.getItem(extra)&&storage.getItem(legacy)}
  };
}
