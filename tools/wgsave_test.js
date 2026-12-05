// 和果子屋存檔小檢查（不開瀏覽器）：舊進度搬移、讀壞不覆蓋、舊版升級、開新的一局
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = fs.readFileSync(path.join(root, 'dev/wagashi3d/src.js'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert(i >= 0 && j > i, '找不到 ' + a); return s.slice(i, j + b.length); };
const line = (s, a) => { const i = s.indexOf(a); assert(i >= 0, '找不到 ' + a); return s.slice(i, s.indexOf('\n', i)); };
const K = 'izakaya-wagashi3d-v1';
function game(ls, main) {
  const store = new Map(Object.entries(ls));
  const c = { window: {}, lsGet: k => store.has(k) ? store.get(k) : null, lsSet: (k, v) => store.set(k, v) };
  let m = main ? JSON.stringify(main) : null;
  c.wgWallet = { _o: () => m ? JSON.parse(m) : null, _write: o => { m = JSON.stringify(o); } };
  vm.createContext(c);
  vm.runInContext(cut(html, '/*WGSAVE-BEGIN*/', '/*WGSAVE-END*/') + '\n' + line(html, 'function fresh(){') + '\nthis.api={wgSave,wgAdopt,fresh,wgStore:window.wgStore}', c);
  return { ...c.api, store, main: () => JSON.parse(m) };
}
const old = { v: 1, day: 7, own: { dorayaki: 1 }, up: { case: 1 } };
let n = 0; const t = (name, f) => { f(); n++; console.log('  ✓ ' + name); };

t('舊進度搬進主存檔，本機原檔保留', () => {
  const g = game({ [K]: JSON.stringify(old) }, { day: 30, coins: 500 });
  g.wgAdopt();
  assert.strictEqual(g.main().wg.day, 7); assert.strictEqual(g.main().wg.own.dorayaki, 1);
  assert.strictEqual(g.main().coins, 500); assert.strictEqual(g.store.get(K), JSON.stringify(old));
});
t('主存檔已有進度（雲端）不被本機舊檔蓋掉', () => {
  const g = game({ [K]: JSON.stringify(old) }, { day: 30, wg: { day: 20, own: { monaka: 1 } } });
  g.wgAdopt(); assert.strictEqual(g.wgSave().day, 20); assert.strictEqual(g.main().wg.own.monaka, 1);
});
t('開新的一局一起重來，不撿回舊進度', () => {
  const g0 = game({}, null); const f = g0.fresh();
  const g = game({ [K]: JSON.stringify(old) }, f);
  g.wgAdopt(); assert.strictEqual(Object.keys(g.wgSave()).length, 0);
});
t('本機舊檔讀壞：原文另存，有上一份就讀回', () => {
  const g = game({ [K]: '{壞掉', [K + '-prev']: JSON.stringify(old) }, { day: 3 });
  assert.strictEqual(g.wgSave().day, 7); assert.strictEqual(g.store.get(K + '-bad'), '{壞掉'); assert.strictEqual(g.store.get(K), '{壞掉');
});
t('主存檔的 wg 壞掉：另存並讀回上一份', () => {
  const g = game({ [K + '-prev']: JSON.stringify(old) }, { day: 3, wg: 'xx' });
  assert.strictEqual(g.wgSave().day, 7); assert.strictEqual(g.store.get(K + '-bad'), '"xx"');
});
t('儲存會留上一份；壞資料寫不進去', () => {
  const g = game({}, { day: 3, wg: { day: 4 } });
  assert(g.wgStore.put(JSON.stringify({ day: 5 }))); assert.strictEqual(JSON.parse(g.store.get(K + '-prev')).day, 4);
  assert(!g.wgStore.put('{壞')); assert.strictEqual(g.main().wg.day, 5);
});
t('舊版升級：缺的欄位補預設、原有與不認得的欄位保留', () => {
  const c = { localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(c);
  vm.runInContext(line(src, 'const SKEY = ') + '\n' + cut(src, 'function readLocal(', '\n  return v;\n}') + '\nthis.load=loadSave', c);
  const v = c.load({ get: () => JSON.stringify({ day: 9, own: { dorayaki: 1 }, up: { case: 1 }, future: 1 }) });
  assert.strictEqual(v.day, 9); assert.strictEqual(v.own.dorayaki, 1); assert.strictEqual(v.up.case, 1);
  assert.strictEqual(v.up.grill, 0); assert.strictEqual(v.future, 1); assert.deepStrictEqual(Object.keys(v.off), []);
});
console.log('和果子屋存檔檢查通過 ' + n + ' 項');
