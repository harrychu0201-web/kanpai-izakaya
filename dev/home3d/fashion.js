// 價格是遊戲日圓。日期沿用星燈鎮的 frDay（UTC+8），每日每類一款，包包兩款。
export const slots = {
  top: '上衣',
  bot: '下身',
  shoe: '鞋子',
  hat: '帽子',
  glasses: '眼鏡',
  pin: '髮飾',
  ears: '耳環',
  neck: '項鍊',
  scarf: '圍巾',
  bag: '包包',
};
export const goods = [
  ['varsity', 'top', '棒球外套', 3200, 'cardigan'],
  ['sweater', 'top', '雪花針織衫', 2800, 'knit'],
  ['tennis', 'bot', '雙線網球裙', 2400, 'aline'],
  ['patch', 'bot', '拼布長褲', 2600, 'denim'],
  ['boots', 'shoe', '栗子短靴', 2800],
  ['sneakers', 'shoe', '雙色球鞋', 2200],
  ['beret', 'hat', '莓果貝雷帽', 1600],
  ['straw', 'hat', '緞帶草帽', 1800],
  ['round', 'glasses', '琥珀圓框', 1200],
  ['wire', 'glasses', '銀灰細框', 1200],
  ['flower', 'pin', '雛菊髮夾', 600],
  ['bow', 'pin', '蝴蝶結髮夾', 700],
  ['pearl', 'ears', '珍珠耳環', 800],
  ['drops', 'ears', '水滴耳環', 900],
  ['pendant', 'neck', '琥珀墜鍊', 1200],
  ['beads', 'neck', '珍珠項鍊', 1400],
  ['plaid', 'scarf', '暖紅圍巾', 1400],
  ['mint', 'scarf', '薄荷領巾', 1100],
  ['pack', 'bag', '森林後背包', 3200],
  ['satchel', 'bag', '焦糖斜背包', 2800],
  ['tote', 'bag', '帆布手提包', 1800],
  ['purse', 'bag', '莓紅側背包', 2400],
].map(([id, slot, name, price, pattern]) => ({ id, slot, name, price, pattern }));
export const item = (id) => goods.find((g) => g.id === id);
export function stock(day) {
  return Object.keys(slots).flatMap((s, i) => {
    const a = goods.filter((g) => g.slot === s),
      j = (day + i) % a.length;
    return s === 'bag' ? [a[j], a[(j + 1) % a.length]] : [a[j]];
  });
}
export function checkout(id, day, av, cb) {
  const owned = av.owned;
  const g = item(id);
  if (!g || !stock(day).includes(g)) return '今天已換新款，請重新試穿';
  if (owned.includes(id)) return '已經買過了';
  if (cb.coins() < g.price) return '日圓不足，沒有扣款';
  owned.push(id);
  if (!cb.buy?.(g.price, av, id)) {
    owned.pop();
    return '無法儲存或已擁有，沒有扣款';
  }
  return '';
}
