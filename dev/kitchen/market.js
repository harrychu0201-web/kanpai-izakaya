// 市場四個攤位（2026-12-18）：食材一定要在這裡買，買了放進冰箱，廚房只能用冰箱裡有的。
// [食材代號, 價錢（¥）, 攤上的叫法（可省略）]。醬料、調味粉買一瓶就一直有（不會用完）。
// 代號必須存在於 data.js（src.js 載入時會把找不到的略過，不會壞掉）。
export const STALLS = [
  { k: 'veg', name: '菜攤', icon: '🥬', color: '#4a8a3a', items: [
    ['cabbage', 30], ['spinach', 25], ['bok_choy', 25], ['lettuce', 25], ['carrot', 15], ['potato', 20], ['onion', 15], ['tomato', 25], ['cucumber', 20], ['corn', 25],
    ['broccoli', 30], ['eggplant', 25], ['pumpkin', 30], ['bell_red', 35], ['scallion', 10], ['garlic', 10], ['ginger', 10], ['chili', 10], ['shiitake', 35], ['enoki', 25],
    ['lemon', 15], ['apple', 25], ['strawberry', 60], ['banana', 20]] },
  { k: 'meat', name: '肉．海鮮', icon: '🥩', color: '#a8402a', items: [
    ['pork_belly', 120], ['pork_loin', 90], ['chk_breast', 70], ['chk_thigh', 90], ['chk_wing', 80], ['beef_sirloin', 200], ['pork_mince', 70], ['bacon', 60], ['sausage', 50], ['ham', 40],
    ['salmon', 150], ['shrimp', 120], ['squid', 90], ['clam', 80], ['cod', 130], ['scallop', 160]] },
  { k: 'cvs', name: '超商', icon: '🏪', color: '#2f6aa8', items: [
    ['egg', 10], ['tofu', 25], ['firm_tofu', 25], ['cheddar', 40], ['mozzarella', 50], ['butter', 45], ['milk', 30], ['rice', 25, '白米'], ['udon', 30], ['ramen', 30],
    ['spaghetti', 30], ['toast', 25], ['tortilla', 30], ['dumpling_skin', 25], ['mochi', 40], ['panko', 25]] },
  { k: 'sauce', name: '調味雜貨', icon: '🧂', color: '#8a6a2a', items: [
    ['soy', 30], ['salt', 15], ['sugar', 15], ['pepper_black', 30], ['ketchup', 30], ['mayo', 30], ['sesame_oil', 50], ['olive_oil', 60], ['chili_oil', 40], ['wasabi', 35],
    ['miso', 40], ['mirin', 40], ['honey', 50], ['curry_powder', 40], ['cumin', 35], ['chili_flake', 30], ['sesame_white', 30], ['bonito_flake', 40], ['paprika', 35], ['teriyaki', 35], ['tonkatsu', 35], ['cream', 40]] },
];
export const START_CASH = 600;
