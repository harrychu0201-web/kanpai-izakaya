/* 翻譯前處理：build 時把程式裡「玩家看得到的中文」自動換成 __L('原句')，原始碼照常寫中文就好。
   名字一定要用 __L：以前用 L，跟 src.js 函式裡的區域變數 L 撞名，v1121 走到還鞋就卡死（2026/12/23）。
   樣板字串 `第 ${n} 晚` 的 key 是「第 {0} 晚」。畫在招牌、貼圖上的字（fillText）不換。
   用法：node i18n-pre.mjs <node_modules> <輸出資料夾> [--keys 檔案]   缺翻譯會列出來並結束碼 1 */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const [nm, out, , kf] = process.argv.slice(2), acorn = createRequire(path.resolve(nm) + '/x.js')('acorn'), here = path.dirname(new URL(import.meta.url).pathname);
const DO = ['src.js', 'grand.js', 'data.js', 'odd.js'], CJ = /[\u3400-\u9fff\u3040-\u30ff]/, keys = new Set();
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(here).filter(f => f.endsWith('.js') && !/^yuya-/.test(f))) {
  let s = fs.readFileSync(path.join(here, f), 'utf8').replace(/'\.\.\/wagashi3d\//g, `'${path.join(here, '../wagashi3d')}/`);
  if (DO.includes(f)) {
    const ed = [], ast = acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module' });
    const lit = v => `__L(${JSON.stringify(v)}`;
    const tx = (a, b) => { // 把 a..b 之間（樣板的 ${} 裡面）的替換套上去後拿出來
      let r = '', p = a; for (const e of ed.filter(e => e[0] >= a && e[1] <= b).sort((x, y) => x[0] - y[0])) { r += s.slice(p, e[0]) + e[2]; p = e[1]; } for (let i = ed.length - 1; i >= 0; i--) if (ed[i][0] >= a && ed[i][1] <= b) ed.splice(i, 1); return r + s.slice(p, b); };
    const walk = (n, par) => { if (!n || typeof n.type !== 'string') return;
      if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'fillText') return;
      if (n.type === 'ImportDeclaration') return;
      if (n.type === 'Property' && !n.computed) { walk(n.value, n); return; }
      if (n.type === 'Literal' && typeof n.value === 'string' && CJ.test(n.value)) { if (par.type === 'MemberExpression' && par.object === n) return; keys.add(n.value); ed.push([n.start, n.end, lit(n.value) + ')']); return; }
      for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(c => c && c.type && walk(c, n)); else if (v && v.type && k !== 'loc') walk(v, n); }
      if (n.type === 'TemplateLiteral' && n.quasis.some(q => CJ.test(q.value.cooked))) { const a = n.expressions.map(e => tx(e.start, e.end)), raw = n.quasis.map((q, i) => q.value.cooked + (i < a.length ? `\u0001${i}\u0002` : '')).join(''); // 標籤留著，只翻標籤中間的字
        const back = t => t.replace(/[`\\]|\$(?=\{)/g, '\\$&').replace(/\u0001(\d+)\u0002/g, (_, i) => '${' + a[i] + '}'); const r = raw.split(/(<[^>]*>)/).map(t => { if (t[0] === '<' || !CJ.test(t)) return back(t); const lead = t.match(/^(\s|\u0001\d+\u0002(?=\s*$))*/)[0], l = []; t = t.slice(lead.length); const key = t.replace(/\u0001(\d+)\u0002/g, (_, i) => { l.push(a[i]); return `{${l.length - 1}}`; }); keys.add(key); return back(lead) + '${' + lit(key) + l.map(x => `, (${x})`).join('') + ')}'; }).join(''); ed.push([n.start, n.end, '`' + r + '`']); } };
    walk(ast, {}); s = "import { L as __L } from './i18n.js';\n" + tx(0, s.length);
  }
  fs.writeFileSync(path.join(out, f), s);
}
if (kf) fs.writeFileSync(kf, JSON.stringify([...keys], null, 1));
const m = fs.existsSync(path.join(here, 'i18n.js')) ? await import(path.join(here, 'i18n.js')) : { DICT: {} }, miss = [...keys].filter(k => !m.DICT[k] || ['zh-Hans', 'en', 'ja', 'ko', 'id'].some(l => !m.DICT[k][l]));
if (miss.length) { console.error(`缺翻譯 ${miss.length} 句，例如：`, miss.slice(0, 5)); process.exitCode = 1; }
