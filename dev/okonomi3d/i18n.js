// 大阪燒工坊的翻譯：key 是繁體中文原句（程式裡 L() 用的字串）。新增玩家看得到的字一定要同時加進這裡。
export const LANG = (() => { const q = new URLSearchParams(location.search).get('lang'); let s = q; if (!s) { try { s = localStorage.getItem('izakaya-lang'); } catch (e) {} } return ['zh-Hans', 'en', 'ja', 'ko', 'id'].includes(s) ? s : 'zh-Hant'; })();
export function L(s, ...a) { const d = LANG !== 'zh-Hant' && DICT[s]; const r = d ? d[LANG] : s; return a.length ? r.replace(/\{(\d)\}/g, (_, i) => a[i]) : r; }
export const DICT = {
"調麵糊": {
"zh-Hans": "调面糊",
"en": "Mix batter",
"ja": "生地を作る",
"ko": "반죽 만들기",
"id": "Aduk adonan"
},
"加料": {
"zh-Hans": "加料",
"en": "Fillings",
"ja": "具を入れる",
"ko": "재료 넣기",
"id": "Isian"
},
"倒上鐵板": {
"zh-Hans": "倒上铁板",
"en": "Pour",
"ja": "鉄板へ流す",
"ko": "철판에 붓기",
"id": "Tuang"
},
"煎": {
"zh-Hans": "煎",
"en": "Grill",
"ja": "焼く",
"ko": "굽기",
"id": "Panggang"
},
"翻面": {
"zh-Hans": "翻面",
"en": "Flip",
"ja": "返す",
"ko": "뒤집기",
"id": "Balik"
},
"刷醬": {
"zh-Hans": "刷酱",
"en": "Sauce",
"ja": "ソース",
"ko": "소스",
"id": "Saus"
},
"撒料": {
"zh-Hans": "撒料",
"en": "Toppings",
"ja": "仕上げ",
"ko": "토핑",
"id": "Taburan"
},
"完成": {
"zh-Hans": "完成",
"en": "Done",
"ja": "完成",
"ko": "완성",
"id": "Selesai"
},
"音效": {
"zh-Hans": "音效",
"en": "Sound",
"ja": "効果音",
"ko": "효과음",
"id": "Suara"
},
"暫停": {
"zh-Hans": "暂停",
"en": "Pause",
"ja": "一時停止",
"ko": "일시정지",
"id": "Jeda"
},
"稠度": {
"zh-Hans": "稠度",
"en": "Thickness",
"ja": "とろみ",
"ko": "농도",
"id": "Kekentalan"
},
"攪拌": {
"zh-Hans": "搅拌",
"en": "Mixing",
"ja": "混ぜ具合",
"ko": "섞기",
"id": "Adukan"
},
"還沒有麵粉": {
"zh-Hans": "还没有面粉",
"en": "No flour yet",
"ja": "粉がまだ",
"ko": "밀가루 없음",
"id": "Belum ada tepung"
},
"太稠": {
"zh-Hans": "太稠",
"en": "Too thick",
"ja": "固すぎ",
"ko": "너무 되직",
"id": "Terlalu kental"
},
"偏稠": {
"zh-Hans": "偏稠",
"en": "A bit thick",
"ja": "少し固い",
"ko": "약간 되직",
"id": "Agak kental"
},
"剛好": {
"zh-Hans": "刚好",
"en": "Just right",
"ja": "ちょうどいい",
"ko": "딱 좋음",
"id": "Pas"
},
"偏稀": {
"zh-Hans": "偏稀",
"en": "A bit runny",
"ja": "少しゆるい",
"ko": "약간 묽음",
"id": "Agak encer"
},
"太稀": {
"zh-Hans": "太稀",
"en": "Too runny",
"ja": "ゆるすぎ",
"ko": "너무 묽음",
"id": "Terlalu encer"
},
"攪過頭了": {
"zh-Hans": "搅过头了",
"en": "Overmixed",
"ja": "混ぜすぎ",
"ko": "너무 저음",
"id": "Kebanyakan diaduk"
},
"滑順": {
"zh-Hans": "滑顺",
"en": "Smooth",
"ja": "なめらか",
"ko": "매끈함",
"id": "Halus"
},
"還有粉塊": {
"zh-Hans": "还有粉块",
"en": "Still lumpy",
"ja": "ダマがある",
"ko": "덩어리 있음",
"id": "Masih bergumpal"
},
"還沒攪": {
"zh-Hans": "还没搅",
"en": "Not mixed",
"ja": "まだ混ぜてない",
"ko": "아직 안 섞음",
"id": "Belum diaduk"
},
"① 點麵粉盒，舀幾匙麵粉進碗（舀越多，大阪燒越大）": {
"zh-Hans": "① 点面粉盒，舀几匙面粉进碗（舀越多，大阪烧越大）",
"en": "① Tap the flour box to scoop flour (more flour, bigger pancake)",
"ja": "① 粉の箱をタップして粉をすくう（多いほど大きくなる）",
"ko": "① 밀가루 통을 눌러 그릇에 퍼 담기 (많을수록 커져요)",
"id": "① Ketuk kotak tepung untuk menyendok (makin banyak, makin besar)"
},
"② 把高湯壺拖到碗上面倒高湯": {
"zh-Hans": "② 把高汤壶拖到碗上面倒高汤",
"en": "② Drag the broth pot over the bowl to pour",
"ja": "② 出汁のポットをボウルの上へドラッグして注ぐ",
"ko": "② 육수 주전자를 그릇 위로 끌어 붓기",
"id": "② Seret teko kaldu ke atas mangkuk untuk menuang"
},
"③ 點雞蛋，打一顆進去（可以不加）": {
"zh-Hans": "③ 点鸡蛋，打一颗进去（可以不加）",
"en": "③ Tap an egg to crack it in (optional)",
"ja": "③ 卵をタップして割り入れる（入れなくてもOK）",
"ko": "③ 달걀을 눌러 깨 넣기 (생략 가능)",
"id": "③ Ketuk telur untuk memecahkannya (boleh dilewati)"
},
"④ 手指在碗裡畫圈攪拌": {
"zh-Hans": "④ 手指在碗里画圈搅拌",
"en": "④ Draw circles in the bowl to mix",
"ja": "④ ボウルの中で指で円を描いて混ぜる",
"ko": "④ 그릇 안에서 손가락으로 원을 그려 섞기",
"id": "④ Putar jari di mangkuk untuk mengaduk"
},
"可以繼續調整，好了就按「下一步」": {
"zh-Hans": "可以继续调整，好了就按「下一步」",
"en": "Adjust more if you like, then tap Next",
"ja": "まだ調整できます。できたら「次へ」",
"ko": "더 조절해도 돼요. 끝나면 ‘다음’",
"id": "Masih bisa diatur. Kalau sudah, ketuk Lanjut"
},
"下一步：加料 →": {
"zh-Hans": "下一步：加料 →",
"en": "Next: fillings →",
"ja": "次へ：具を入れる →",
"ko": "다음: 재료 넣기 →",
"id": "Lanjut: isian →"
},
"麵粉": {
"zh-Hans": "面粉",
"en": "Flour",
"ja": "小麦粉",
"ko": "밀가루",
"id": "Tepung"
},
"高湯": {
"zh-Hans": "高汤",
"en": "Broth",
"ja": "出汁",
"ko": "육수",
"id": "Kaldu"
},
"雞蛋": {
"zh-Hans": "鸡蛋",
"en": "Egg",
"ja": "卵",
"ko": "달걀",
"id": "Telur"
},
"麵粉已經很多了！": {
"zh-Hans": "面粉已经很多了！",
"en": "That's plenty of flour!",
"ja": "粉はもう十分！",
"ko": "밀가루가 이미 많아요!",
"id": "Tepungnya sudah banyak!"
},
"匙": {
"zh-Hans": "匙",
"en": "scoop",
"ja": "杯",
"ko": "스푼",
"id": "sendok"
},
"蛋已經夠了": {
"zh-Hans": "蛋已经够了",
"en": "Enough eggs",
"ja": "卵はもう十分",
"ko": "달걀은 충분해요",
"id": "Telurnya sudah cukup"
},
"碗裡還是空的，先舀麵粉": {
"zh-Hans": "碗里还是空的，先舀面粉",
"en": "The bowl is empty. Scoop flour first",
"ja": "まず粉を入れてください",
"ko": "그릇이 비었어요. 밀가루 먼저",
"id": "Mangkuk masih kosong. Sendok tepung dulu"
},
"快滿出來了！": {
"zh-Hans": "快满出来了！",
"en": "It's about to overflow!",
"ja": "あふれそう！",
"ko": "넘치겠어요!",
"id": "Hampir tumpah!"
},
"攪太久會出筋，就不蓬鬆了喔": {
"zh-Hans": "搅太久会出筋，就不蓬松了喔",
"en": "Mix too long and it won't be fluffy",
"ja": "混ぜすぎるとふんわりしなくなるよ",
"ko": "너무 저으면 폭신하지 않아요",
"id": "Kalau kelamaan diaduk, jadi tidak empuk"
},
"點一下或拖料台上的料，一次一把加進碗裡（想抓幾把就幾把）。加好可以在碗裡畫圈拌一拌": {
"zh-Hans": "点一下或拖料台上的料，一次一把加进碗里（想抓几把就几把）。加好可以在碗里画圈拌一拌",
"en": "Tap or drag a filling into the bowl, a handful each time, as many as you like. Then circle to mix",
"ja": "具はタップかドラッグで一つかみずつ入ります（何回でもOK）。入れたら円を描いて混ぜよう",
"ko": "재료를 누르거나 끌어서 한 줌씩 넣어요 (원하는 만큼). 넣고 나서 원을 그려 섞기",
"id": "Ketuk atau seret isian ke mangkuk, segenggam tiap kali, sesukamu. Lalu putar jari untuk mengaduk"
},
"這份加了": {
"zh-Hans": "这份加了",
"en": "In this one",
"ja": "入れた具",
"ko": "넣은 재료",
"id": "Isinya"
},
"樣": {
"zh-Hans": "样",
"en": "type(s)",
"ja": "種類",
"ko": "가지",
"id": "jenis"
},
"還沒加料，也可以只吃麵糊": {
"zh-Hans": "还没加料，也可以只吃面糊",
"en": "Nothing yet. Plain batter is fine too",
"ja": "まだ何も入ってない（生地だけでもOK）",
"ko": "아직 없음. 반죽만도 괜찮아요",
"id": "Belum ada isian. Polos juga boleh"
},
"下一步：倒上鐵板 →": {
"zh-Hans": "下一步：倒上铁板 →",
"en": "Next: pour →",
"ja": "次へ：鉄板へ →",
"ko": "다음: 철판에 붓기 →",
"id": "Lanjut: tuang →"
},
"拖著碗到鐵板上，麵糊會落在手指上方一點的地方。整塊鐵板哪裡都能倒，邊倒邊移動可以畫出形狀，分開倒會變成好幾塊": {
"zh-Hans": "拖着碗到铁板上，面糊会落在手指上方一点的地方。整块铁板哪里都能倒，边倒边移动可以画出形状，分开倒会变成好几块",
"en": "Drag the bowl over the griddle. Batter lands just above your finger. Move while pouring to shape it; pour apart to make several",
"ja": "ボウルを鉄板へドラッグ。生地は指の少し上に落ちます。動かしながら形を作れます。離して流すと何枚かになります",
"ko": "그릇을 철판으로 끌어요. 반죽은 손가락 조금 위에 떨어져요. 움직이며 모양을 만들고, 따로 부으면 여러 개가 돼요",
"id": "Seret mangkuk ke panggangan. Adonan jatuh sedikit di atas jari. Gerakkan untuk membentuk; tuang terpisah jadi beberapa"
},
"碗裡剩下": {
"zh-Hans": "碗里剩下",
"en": "Left in bowl",
"ja": "残り",
"ko": "남은 반죽",
"id": "Sisa di mangkuk"
},
"開火煎！ →": {
"zh-Hans": "开火煎！ →",
"en": "Start grilling! →",
"ja": "焼く！ →",
"ko": "굽기 시작! →",
"id": "Mulai panggang! →"
},
"拖著碗倒麵糊": {
"zh-Hans": "拖着碗倒面糊",
"en": "Drag to pour",
"ja": "ドラッグで流す",
"ko": "끌어서 붓기",
"id": "Seret untuk menuang"
},
"麵糊倒好了！手指按著鏟子的把手，用鏟面在邊緣推一推、修圓一點（也可以不修），好了就開火": {
"zh-Hans": "面糊倒好了！手指按着铲子的把手，用铲面在边缘推一推、修圆一点（也可以不修），好了就开火",
"en": "Poured! Hold the spatula handle and nudge the edges round (optional), then start grilling",
"ja": "流せました！ヘラの持ち手を押さえて縁を整えよう（しなくてもOK）。できたら火をつけて",
"ko": "다 부었어요! 뒤집개 손잡이를 잡고 가장자리를 둥글게 다듬은 뒤(생략 가능) 불을 켜요",
"id": "Sudah dituang! Tahan gagang spatula dan rapikan tepinya (opsional), lalu mulai panggang"
},
"形狀": {
"zh-Hans": "形状",
"en": "Shape",
"ja": "形",
"ko": "모양",
"id": "Bentuk"
},
"底面在煎了！把豬五花拖到麵糊上，也可以蓋鍋蓋悶一下。邊緣變金黃就可以翻面": {
"zh-Hans": "底面在煎了！把猪五花拖到面糊上，也可以盖锅盖闷一下。边缘变金黄就可以翻面",
"en": "The bottom is cooking! Drag pork belly on top, or cover with the lid. Flip when the edges turn golden",
"ja": "下の面が焼けています！豚バラをのせて、ふたをしてもOK。縁がきつね色になったら返そう",
"ko": "바닥이 익는 중! 삼겹살을 올리고 뚜껑을 덮어도 돼요. 가장자리가 노릇해지면 뒤집기",
"id": "Bagian bawah sedang matang! Seret irisan perut babi ke atasnya, boleh ditutup. Balik saat tepinya keemasan"
},
"熟度（底面）": {
"zh-Hans": "熟度（底面）",
"en": "Doneness (bottom)",
"ja": "焼き加減（下）",
"ko": "익힘 (바닥)",
"id": "Kematangan (bawah)"
},
"豬五花": {
"zh-Hans": "猪五花",
"en": "Pork belly",
"ja": "豚バラ",
"ko": "삼겹살",
"id": "Perut babi"
},
"片": {
"zh-Hans": "片",
"en": "pcs",
"ja": "枚",
"ko": "장",
"id": "lembar"
},
"鍋蓋": {
"zh-Hans": "锅盖",
"en": "Lid",
"ja": "ふた",
"ko": "뚜껑",
"id": "Tutup"
},
"沒蓋": {
"zh-Hans": "没盖",
"en": "Off",
"ja": "なし",
"ko": "안 덮음",
"id": "Terbuka"
},
"拿鏟子翻面 →": {
"zh-Hans": "拿铲子翻面 →",
"en": "Grab spatulas to flip →",
"ja": "ヘラで返す →",
"ko": "뒤집개로 뒤집기 →",
"id": "Balik dengan spatula →"
},
"生": {
"zh-Hans": "生",
"en": "Raw",
"ja": "生",
"ko": "안 익음",
"id": "Mentah"
},
"微黃": {
"zh-Hans": "微黄",
"en": "Pale",
"ja": "うっすら",
"ko": "살짝 노릇",
"id": "Mulai kuning"
},
"快好了": {
"zh-Hans": "快好了",
"en": "Almost",
"ja": "もう少し",
"ko": "거의 됨",
"id": "Hampir"
},
"金黃（最佳）": {
"zh-Hans": "金黄（最佳）",
"en": "Golden (best)",
"ja": "きつね色（最高）",
"ko": "노릇 (최고)",
"id": "Keemasan (pas)"
},
"焦香": {
"zh-Hans": "焦香",
"en": "Toasty",
"ja": "香ばしい",
"ko": "바삭 구수",
"id": "Garing"
},
"焦掉了！": {
"zh-Hans": "焦掉了！",
"en": "Burnt!",
"ja": "焦げた！",
"ko": "탔어요!",
"id": "Gosong!"
},
"蓋著（比較快熟、比較蓬）": {
"zh-Hans": "盖着（比较快熟、比较蓬）",
"en": "On (faster, fluffier)",
"ja": "あり（早く焼けてふんわり）",
"ko": "덮음 (빨리 익고 폭신)",
"id": "Tertutup (lebih cepat, empuk)"
},
"邊緣金黃了，可以翻面囉！": {
"zh-Hans": "边缘金黄了，可以翻面啰！",
"en": "Edges are golden. Time to flip!",
"ja": "縁がきつね色、返しどき！",
"ko": "가장자리가 노릇해요. 뒤집을 때!",
"id": "Tepinya keemasan, saatnya dibalik!"
},
"快焦了！快翻面！": {
"zh-Hans": "快焦了！快翻面！",
"en": "It's burning! Flip now!",
"ja": "焦げそう！早く返して！",
"ko": "타기 직전! 얼른 뒤집어요!",
"id": "Hampir gosong! Cepat balik!"
},
"先把鍋蓋拿起來": {
"zh-Hans": "先把锅盖拿起来",
"en": "Take the lid off first",
"ja": "先にふたを取って",
"ko": "뚜껑 먼저 들어요",
"id": "Angkat tutupnya dulu"
},
"兩支鏟子插好了！手指在畫面上往上滑，一口氣翻過去。太慢會折起來，太用力會飛出去": {
"zh-Hans": "两支铲子插好了！手指在画面上往上滑，一口气翻过去。太慢会折起来，太用力会飞出去",
"en": "Spatulas ready! Swipe up to flip in one go. Too slow and it folds; too hard and it flies",
"ja": "ヘラを差しました！上にスワイプして一気に返そう。遅いと折れて、強すぎると飛びます",
"ko": "뒤집개 준비 완료! 위로 밀어 한 번에 뒤집기. 느리면 접히고, 세면 날아가요",
"id": "Spatula siap! Geser ke atas untuk membalik sekaligus. Terlalu pelan terlipat, terlalu kuat terbang"
},
"朝下": {
"zh-Hans": "朝下",
"en": "Bottom",
"ja": "下の面",
"ko": "아랫면",
"id": "Bawah"
},
"朝上": {
"zh-Hans": "朝上",
"en": "Top",
"ja": "上の面",
"ko": "윗면",
"id": "Atas"
},
"往上滑長一點，一口氣翻過去！": {
"zh-Hans": "往上滑长一点，一口气翻过去！",
"en": "Swipe farther to flip in one go!",
"ja": "もっと長くスワイプして一気に！",
"ko": "더 길게 밀어 한 번에!",
"id": "Geser lebih panjang, balik sekaligus!"
},
"漂亮！完美翻面！": {
"zh-Hans": "漂亮！完美翻面！",
"en": "Beautiful flip!",
"ja": "お見事！完璧！",
"ko": "멋져요! 완벽한 뒤집기!",
"id": "Mantap! Balikan sempurna!"
},
"啊，折起來了…": {
"zh-Hans": "啊，折起来了…",
"en": "Oh, it folded…",
"ja": "あ、折れた…",
"ko": "앗, 접혔어요…",
"id": "Yah, terlipat…"
},
"飛、飛出去了！！": {
"zh-Hans": "飞、飞出去了！！",
"en": "It flew off!!",
"ja": "と、飛んでった！！",
"ko": "나, 날아갔다!!",
"id": "Te-terbang!!"
},
"翻好了！還能再翻，滿意了按「下一步」": {
"zh-Hans": "翻好了！还能再翻，满意了按「下一步」",
"en": "Flipped! Flip again if you like, or tap Next",
"ja": "返せました！何度でもOK。よければ「次へ」",
"ko": "뒤집었어요! 또 뒤집어도 돼요. 좋으면 ‘다음’",
"id": "Sudah dibalik! Boleh balik lagi, atau ketuk Lanjut"
},
"下一步：刷醬 →": {
"zh-Hans": "下一步：刷酱 →",
"en": "Next: sauce →",
"ja": "次へ：ソース →",
"ko": "다음: 소스 →",
"id": "Lanjut: saus →"
},
"火轉小了。按住前面的醬料拖到大阪燒上刷醬、畫美乃滋，想怎麼畫都可以": {
"zh-Hans": "火转小了。按住前面的酱料拖到大阪烧上刷酱、画美乃滋，想怎么画都可以",
"en": "Heat lowered. Drag a sauce onto the okonomiyaki, then brush and draw however you like",
"ja": "火を弱めました。ソースを押したままお好み焼きまで運んで、自由に塗ろう",
"ko": "불을 줄였어요. 소스를 누른 채 오코노미야키로 끌어서 마음껏 발라요",
"id": "Api dikecilkan. Seret saus ke okonomiyaki, lalu oles dan gambar sesukamu"
},
"御好燒醬": {
"zh-Hans": "御好烧酱",
"en": "Okonomi sauce",
"ja": "お好みソース",
"ko": "오코노미 소스",
"id": "Saus okonomi"
},
"美乃滋": {
"zh-Hans": "美乃滋",
"en": "Mayo",
"ja": "マヨネーズ",
"ko": "마요네즈",
"id": "Mayones"
},
"下一步：撒料 →": {
"zh-Hans": "下一步：撒料 →",
"en": "Next: toppings →",
"ja": "次へ：仕上げ →",
"ko": "다음: 토핑 →",
"id": "Lanjut: taburan →"
},
"還沒畫": {
"zh-Hans": "还没画",
"en": "None yet",
"ja": "まだ",
"ko": "아직 없음",
"id": "Belum"
},
"好多": {
"zh-Hans": "好多",
"en": "Lots",
"ja": "たっぷり",
"ko": "잔뜩",
"id": "Banyak"
},
"按住海苔粉、柴魚片、紅薑絲，拖到大阪燒上撒。柴魚片碰到熱氣會跳舞喔": {
"zh-Hans": "按住海苔粉、柴鱼片、红姜丝，拖到大阪烧上撒。柴鱼片碰到热气会跳舞喔",
"en": "Drag aonori, bonito flakes or red ginger onto the okonomiyaki. Bonito flakes dance in the heat",
"ja": "青のり・かつお節・紅しょうがを押したままお好み焼きへ。かつお節は熱で踊ります",
"ko": "파래 가루, 가쓰오부시, 생강채를 끌어다 뿌려요. 가쓰오부시는 열기에 춤춰요",
"id": "Seret aonori, serutan bonito, atau jahe merah ke okonomiyaki. Bonito akan menari kena panas"
},
"海苔粉": {
"zh-Hans": "海苔粉",
"en": "Aonori",
"ja": "青のり",
"ko": "파래 가루",
"id": "Aonori"
},
"柴魚片": {
"zh-Hans": "柴鱼片",
"en": "Bonito flakes",
"ja": "かつお節",
"ko": "가쓰오부시",
"id": "Serutan bonito"
},
"紅薑絲": {
"zh-Hans": "红姜丝",
"en": "Red ginger",
"ja": "紅しょうが",
"ko": "생강채",
"id": "Jahe merah"
},
"起鍋！ →": {
"zh-Hans": "起锅！ →",
"en": "Serve it up! →",
"ja": "盛り付け！ →",
"ko": "접시에 담기! →",
"id": "Angkat! →"
},
"沒撒": {
"zh-Hans": "没撒",
"en": "None",
"ja": "なし",
"ko": "안 뿌림",
"id": "Belum"
},
"一點": {
"zh-Hans": "一点",
"en": "A little",
"ja": "少し",
"ko": "조금",
"id": "Sedikit"
},
"滿滿": {
"zh-Hans": "满满",
"en": "Loads",
"ja": "たっぷり",
"ko": "듬뿍",
"id": "Penuh"
},
"有": {
"zh-Hans": "有",
"en": "Yes",
"ja": "あり",
"ko": "있음",
"id": "Ada"
},
"沒放": {
"zh-Hans": "没放",
"en": "None",
"ja": "なし",
"ko": "없음",
"id": "Tidak ada"
},
"很圓！": {
"zh-Hans": "很圆！",
"en": "Very round!",
"ja": "まんまる！",
"ko": "아주 동글!",
"id": "Bulat sekali!"
},
"還算圓": {
"zh-Hans": "还算圆",
"en": "Fairly round",
"ja": "まあまあ丸い",
"ko": "꽤 동글",
"id": "Cukup bulat"
},
"有點歪": {
"zh-Hans": "有点歪",
"en": "A bit lopsided",
"ja": "ちょっといびつ",
"ko": "살짝 삐뚤",
"id": "Agak miring"
},
"炭烤": {
"zh-Hans": "炭烤",
"en": "Charred",
"ja": "炭焼き",
"ko": "숯불",
"id": "Gosong"
},
"半熟": {
"zh-Hans": "半熟",
"en": "Half-Done",
"ja": "半熟",
"ko": "반숙",
"id": "Setengah Matang"
},
"蓬鬆": {
"zh-Hans": "蓬松",
"en": "Fluffy",
"ja": "ふわふわ",
"ko": "폭신",
"id": "Empuk"
},
"黃金": {
"zh-Hans": "黄金",
"en": "Golden",
"ja": "黄金",
"ko": "황금",
"id": "Emas"
},
"什錦全餐": {
"zh-Hans": "什锦全餐",
"en": "Everything",
"ja": "全部のせ",
"ko": "모둠",
"id": "Komplit"
},
"豚泡菜": {
"zh-Hans": "豚泡菜",
"en": "Pork Kimchi",
"ja": "豚キムチ",
"ko": "돼지김치",
"id": "Babi Kimchi"
},
"麻糬起司": {
"zh-Hans": "麻糬起司",
"en": "Mochi Cheese",
"ja": "もちチーズ",
"ko": "떡 치즈",
"id": "Mochi Keju"
},
"明太子起司": {
"zh-Hans": "明太子起司",
"en": "Mentai Cheese",
"ja": "明太チーズ",
"ko": "명란 치즈",
"id": "Mentai Keju"
},
"海鮮": {
"zh-Hans": "海鲜",
"en": "Seafood",
"ja": "海鮮",
"ko": "해물",
"id": "Seafood"
},
"章魚": {
"zh-Hans": "章鱼",
"en": "Octopus",
"ja": "たこ",
"ko": "문어",
"id": "Gurita"
},
"蝦仁": {
"zh-Hans": "虾仁",
"en": "Shrimp",
"ja": "えび",
"ko": "새우",
"id": "Udang"
},
"魷魚": {
"zh-Hans": "鱿鱼",
"en": "Squid",
"ja": "いか",
"ko": "오징어",
"id": "Cumi"
},
"起司": {
"zh-Hans": "起司",
"en": "Cheese",
"ja": "チーズ",
"ko": "치즈",
"id": "Keju"
},
"玉米": {
"zh-Hans": "玉米",
"en": "Corn",
"ja": "コーン",
"ko": "옥수수",
"id": "Jagung"
},
"泡菜": {
"zh-Hans": "泡菜",
"en": "Kimchi",
"ja": "キムチ",
"ko": "김치",
"id": "Kimchi"
},
"豬肉": {
"zh-Hans": "猪肉",
"en": "Pork",
"ja": "豚玉",
"ko": "돼지고기",
"id": "Babi"
},
"高麗菜": {
"zh-Hans": "高丽菜",
"en": "Cabbage",
"ja": "キャベツ",
"ko": "양배추",
"id": "Kubis"
},
"原味": {
"zh-Hans": "原味",
"en": "Plain",
"ja": "プレーン",
"ko": "플레인",
"id": "Polos"
},
"半月": {
"zh-Hans": "半月",
"en": "Half-Moon",
"ja": "半月",
"ko": "반달",
"id": "Setengah Bulan"
},
"圓月": {
"zh-Hans": "圆月",
"en": "Full-Moon",
"ja": "満月",
"ko": "보름달",
"id": "Purnama"
},
"巨無霸": {
"zh-Hans": "巨无霸",
"en": "Jumbo",
"ja": "特大",
"ko": "왕대",
"id": "Jumbo"
},
"迷你": {
"zh-Hans": "迷你",
"en": "Mini",
"ja": "ミニ",
"ko": "미니",
"id": "Mini"
},
"大阪燒": {
"zh-Hans": "大阪烧",
"en": "Okonomiyaki",
"ja": "お好み焼き",
"ko": "오코노미야키",
"id": "Okonomiyaki"
},
"只有麵糊": {
"zh-Hans": "只有面糊",
"en": "Batter only",
"ja": "生地だけ",
"ko": "반죽만",
"id": "Hanya adonan"
},
"結局": {
"zh-Hans": "结局",
"en": "Ending",
"ja": "結末",
"ko": "결말",
"id": "Akhir"
},
"麵糊": {
"zh-Hans": "面糊",
"en": "Batter",
"ja": "生地",
"ko": "반죽",
"id": "Adonan"
},
"火候": {
"zh-Hans": "火候",
"en": "Doneness",
"ja": "焼き加減",
"ko": "굽기",
"id": "Kematangan"
},
"醬汁": {
"zh-Hans": "酱汁",
"en": "Sauce",
"ja": "ソース",
"ko": "소스",
"id": "Saus"
},
"擺盤": {
"zh-Hans": "摆盘",
"en": "Plating",
"ja": "盛り付け",
"ko": "담음새",
"id": "Penyajian"
},
"分數": {
"zh-Hans": "分数",
"en": "Score",
"ja": "得点",
"ko": "점수",
"id": "Skor"
},
"新紀錄": {
"zh-Hans": "新纪录",
"en": "New best",
"ja": "新記録",
"ko": "신기록",
"id": "Rekor baru"
},
"用料": {
"zh-Hans": "用料",
"en": "Used",
"ja": "具材",
"ko": "재료",
"id": "Bahan"
},
"存成卡片": {
"zh-Hans": "存成卡片",
"en": "Save card",
"ja": "カード保存",
"ko": "카드 저장",
"id": "Simpan kartu"
},
"再做一份": {
"zh-Hans": "再做一份",
"en": "Make another",
"ja": "もう一枚",
"ko": "한 장 더",
"id": "Buat lagi"
},
"圖鑑": {
"zh-Hans": "图鉴",
"en": "Collection",
"ja": "図鑑",
"ko": "도감",
"id": "Koleksi"
},
"離開": {
"zh-Hans": "离开",
"en": "Leave",
"ja": "出る",
"ko": "나가기",
"id": "Keluar"
},
"標題": {
"zh-Hans": "标题",
"en": "Title",
"ja": "タイトル",
"ko": "타이틀",
"id": "Judul"
},
"乾杯！居酒屋・大阪燒工坊": {
"zh-Hans": "干杯！居酒屋・大阪烧工坊",
"en": "Kanpai! Izakaya · Okonomiyaki Studio",
"ja": "乾杯！居酒屋・お好み焼き工房",
"ko": "건배! 이자카야 · 오코노미야키 공방",
"id": "Kanpai! Izakaya · Studio Okonomiyaki"
},
"長按圖片可以存到相簿，或按下載": {
"zh-Hans": "长按图片可以存到图库，或按下载",
"en": "Long-press the image to save it, or tap Download",
"ja": "画像を長押しで保存、またはダウンロード",
"ko": "이미지를 길게 눌러 저장하거나 다운로드",
"id": "Tekan lama gambar untuk menyimpan, atau ketuk Unduh"
},
"下載": {
"zh-Hans": "下载",
"en": "Download",
"ja": "ダウンロード",
"ko": "다운로드",
"id": "Unduh"
},
"關閉": {
"zh-Hans": "关闭",
"en": "Close",
"ja": "閉じる",
"ko": "닫기",
"id": "Tutup"
},
"大阪燒圖鑑": {
"zh-Hans": "大阪烧图鉴",
"en": "Okonomiyaki Collection",
"ja": "お好み焼き図鑑",
"ko": "오코노미야키 도감",
"id": "Koleksi Okonomiyaki"
},
"做過": {
"zh-Hans": "做过",
"en": "Made",
"ja": "作った数",
"ko": "만든 수",
"id": "Dibuat"
},
"份": {
"zh-Hans": "份",
"en": "pcs",
"ja": "枚",
"ko": "장",
"id": "porsi"
},
"最高分": {
"zh-Hans": "最高分",
"en": "Best",
"ja": "最高点",
"ko": "최고점",
"id": "Skor tertinggi"
},
"大阪燒工坊": {
"zh-Hans": "大阪烧工坊",
"en": "Okonomiyaki Studio",
"ja": "お好み焼き工房",
"ko": "오코노미야키 공방",
"id": "Studio Okonomiyaki"
},
"自己調麵糊、挑料、翻面、畫醬。每一份都是獨一無二的": {
"zh-Hans": "自己调面糊、挑料、翻面、画酱。每一份都是独一无二的",
"en": "Mix, fill, flip and sauce it yourself. Every one is one of a kind",
"ja": "生地作りから具選び、返し、ソースまで自分の手で。どれも世界に一枚",
"ko": "반죽, 재료, 뒤집기, 소스까지 직접. 모두 단 하나뿐",
"id": "Aduk, isi, balik, dan beri saus sendiri. Setiap porsi unik"
},
"開門接客": {
"zh-Hans": "开门接客",
"en": "Open for guests",
"ja": "開店して接客",
"ko": "영업 시작",
"id": "Buka kedai"
},
"自由做一份": {
"zh-Hans": "自由做一份",
"en": "Free cooking",
"ja": "自由に作る",
"ko": "자유 요리",
"id": "Masak bebas"
},
"畫質": {
"zh-Hans": "画质",
"en": "Graphics",
"ja": "画質",
"ko": "화질",
"id": "Grafik"
},
"高畫質": {
"zh-Hans": "高清",
"en": "High",
"ja": "高画質",
"ko": "고화질",
"id": "Tinggi"
},
"流暢": {
"zh-Hans": "流畅",
"en": "Smooth",
"ja": "なめらか優先",
"ko": "부드럽게",
"id": "Lancar"
},
"顯示順暢度": {
"zh-Hans": "显示顺畅度",
"en": "Show FPS",
"ja": "FPS表示",
"ko": "FPS 표시",
"id": "Tampilkan FPS"
},
"開": {
"zh-Hans": "开",
"en": "On",
"ja": "オン",
"ko": "켬",
"id": "Aktif"
},
"關": {
"zh-Hans": "关",
"en": "Off",
"ja": "オフ",
"ko": "끔",
"id": "Mati"
},
"繼續": {
"zh-Hans": "继续",
"en": "Resume",
"ja": "続ける",
"ko": "계속",
"id": "Lanjutkan"
},
"重新做這一份": {
"zh-Hans": "重新做这一份",
"en": "Restart this one",
"ja": "作り直す",
"ko": "다시 만들기",
"id": "Ulangi porsi ini"
},
"回標題": {
"zh-Hans": "回标题",
"en": "Back to title",
"ja": "タイトルへ",
"ko": "타이틀로",
"id": "Ke judul"
},
"最卡": {
"zh-Hans": "最卡",
"en": "worst",
"ja": "最大遅延",
"ko": "최대 지연",
"id": "terburuk"
},
"：": {
"zh-Hans": "：",
"en": ": ",
"ja": "：",
"ko": ": ",
"id": ": "
},
"、": {
"zh-Hans": "、",
"en": ", ",
"ja": "、",
"ko": ", ",
"id": ", "
},
"「{0}」": {
"zh-Hans": "「{0}」",
"en": "“{0}”",
"ja": "「{0}」",
"ko": "“{0}”",
"id": "“{0}”"
},
"佐藤 美咲": {
"zh-Hans": "佐藤 美咲",
"en": "Misaki Sato",
"ja": "佐藤 美咲",
"ko": "사토 미사키",
"id": "Misaki Sato"
},
"高橋 蓮": {
"zh-Hans": "高桥 莲",
"en": "Ren Takahashi",
"ja": "高橋 蓮",
"ko": "다카하시 렌",
"id": "Ren Takahashi"
},
"小林 日向": {
"zh-Hans": "小林 日向",
"en": "Hinata Kobayashi",
"ja": "小林 日向",
"ko": "고바야시 히나타",
"id": "Hinata Kobayashi"
},
"源 大造": {
"zh-Hans": "源 大造",
"en": "Taizo Minamoto",
"ja": "源 大造",
"ko": "미나모토 다이조",
"id": "Taizo Minamoto"
},
"中村 課長": {
"zh-Hans": "中村 课长",
"en": "Manager Nakamura",
"ja": "中村課長",
"ko": "나카무라 과장",
"id": "Manajer Nakamura"
},
"山本 千代": {
"zh-Hans": "山本 千代",
"en": "Chiyo Yamamoto",
"ja": "山本 千代",
"ko": "야마모토 지요",
"id": "Chiyo Yamamoto"
},
"西園寺 宗一郎": {
"zh-Hans": "西园寺 宗一郎",
"en": "Soichiro Saionji",
"ja": "西園寺 宗一郎",
"ko": "사이온지 소이치로",
"id": "Soichiro Saionji"
},
"白鳥 麗子": {
"zh-Hans": "白鸟 丽子",
"en": "Reiko Shiratori",
"ja": "白鳥 麗子",
"ko": "시라토리 레이코",
"id": "Reiko Shiratori"
},
"桃井 莉子": {
"zh-Hans": "桃井 莉子",
"en": "Riko Momoi",
"ja": "桃井 莉子",
"ko": "모모이 리코",
"id": "Riko Momoi"
},
"艾蜜莉": {
"zh-Hans": "艾蜜莉",
"en": "Emily",
"ja": "エミリー",
"ko": "에밀리",
"id": "Emily"
},
"黑田 鏡": {
"zh-Hans": "黑田 镜",
"en": "Kagami Kuroda",
"ja": "黒田 鏡",
"ko": "구로다 가가미",
"id": "Kagami Kuroda"
},
"浜田 幸子": {
"zh-Hans": "浜田 幸子",
"en": "Sachiko Hamada",
"ja": "浜田 幸子",
"ko": "하마다 사치코",
"id": "Sachiko Hamada"
},
"鬼塚 龍二": {
"zh-Hans": "鬼冢 龙二",
"en": "Ryuji Onizuka",
"ja": "鬼塚 龍二",
"ko": "오니즈카 류지",
"id": "Ryuji Onizuka"
},
"森 和夫": {
"zh-Hans": "森 和夫",
"en": "Kazuo Mori",
"ja": "森 和夫",
"ko": "모리 가즈오",
"id": "Kazuo Mori"
},
"蝦仁（過敏）": {
"zh-Hans": "虾仁（过敏）",
"en": "Shrimp (allergy)",
"ja": "えび（アレルギー）",
"ko": "새우 (알레르기)",
"id": "Udang (alergi)"
},
"我要{0}多一點（兩把），上面放{1}！": {
"zh-Hans": "我要{0}多一点（两把），上面放{1}！",
"en": "Extra {0}, two handfuls, and {1} on top!",
"ja": "{0}多め（二つかみ）で、上に{1}！",
"ko": "{0} 듬뿍(두 줌), 위에는 {1}!",
"id": "{0} ekstra (dua genggam), atasnya {1}!"
},
"我要加{0}，上面放{1}！": {
"zh-Hans": "我要加{0}，上面放{1}！",
"en": "Add {0}, with {1} on top!",
"ja": "{0}を入れて、上に{1}！",
"ko": "{0} 넣고, 위에는 {1}!",
"id": "Tambah {0}, atasnya {1}!"
},
"蝦子會過敏，千萬不要放喔～": {
"zh-Hans": "虾子会过敏，千万不要放喔～",
"en": "I'm allergic to shrimp, so none at all, please~",
"ja": "えびアレルギーだから、絶対入れないでね～",
"ko": "새우 알레르기라 절대 넣지 마세요~",
"id": "Saya alergi udang, jangan sama sekali ya~"
},
"{0}不要放喔～": {
"zh-Hans": "{0}不要放喔～",
"en": "No {0}, please~",
"ja": "{0}は入れないでね～",
"ko": "{0}는 빼 주세요~",
"id": "Jangan pakai {0} ya~"
},
"🕓 {0}・第 {1} / {2} 位": {
"zh-Hans": "🕓 {0}・第 {1} / {2} 位",
"en": "🕓 {0} · Guest {1} / {2}",
"ja": "🕓 {0}・{1} / {2}人目",
"ko": "🕓 {0} · 손님 {1} / {2}",
"id": "🕓 {0} · Tamu {1} / {2}"
},
"🔁 熟客：「{0}」": {
"zh-Hans": "🔁 熟客：「{0}」",
"en": "🔁 Regular: “{0}”",
"ja": "🔁 常連：「{0}」",
"ko": "🔁 단골: “{0}”",
"id": "🔁 Langganan: “{0}”"
},
"好，開始做 →": {
"zh-Hans": "好，开始做 →",
"en": "OK, start cooking →",
"ja": "はい、作ります →",
"ko": "네, 만들게요 →",
"id": "Oke, mulai masak →"
},
"打烊": {
"zh-Hans": "打烊",
"en": "Close up",
"ja": "閉店",
"ko": "마감",
"id": "Tutup kedai"
},
"上次放了我不要的料…這次拜託了": {
"zh-Hans": "上次放了我不要的料…这次拜托了",
"en": "Last time you added what I didn't want… please don't",
"ja": "前回いらない具が入ってた…今回は頼むね",
"ko": "지난번엔 빼 달라는 걸 넣었죠… 이번엔 부탁해요",
"id": "Kemarin ada yang tidak saya mau… tolong ya"
},
"上次那個我不能吃的…你還記得吧？": {
"zh-Hans": "上次那个我不能吃的…你还记得吧？",
"en": "That thing I can't eat… you remember, right?",
"ja": "私が食べられないやつ…覚えてるよね？",
"ko": "제가 못 먹는 거… 기억하죠?",
"id": "Yang tidak bisa saya makan itu… masih ingat kan?"
},
"上次它飛起來那一下，我笑到現在": {
"zh-Hans": "上次它飞起来那一下，我笑到现在",
"en": "I'm still laughing about the one that flew",
"ja": "前に飛んだやつ、まだ笑ってる",
"ko": "지난번에 날아간 거, 아직도 웃겨요",
"id": "Yang terbang kemarin, saya masih tertawa"
},
"今天還會表演飛天嗎？": {
"zh-Hans": "今天还会表演飞天吗？",
"en": "Any flying tricks today?",
"ja": "今日も飛ばすの？",
"ko": "오늘도 날리나요?",
"id": "Hari ini ada atraksi terbang lagi?"
},
"上次那個焦的…這次拜託了": {
"zh-Hans": "上次那个焦的…这次拜托了",
"en": "Last one was burnt… easy this time",
"ja": "前回は焦げてた…今回はお願いね",
"ko": "지난번 탄 거… 이번엔 부탁해요",
"id": "Kemarin gosong… kali ini tolong ya"
},
"上次有點焦，今天火小一點喔": {
"zh-Hans": "上次有点焦，今天火小一点喔",
"en": "It was a bit burnt last time, go gentle today",
"ja": "前はちょっと焦げてたから、今日は弱火でね",
"ko": "지난번에 살짝 탔으니 오늘은 약불로",
"id": "Kemarin agak gosong, hari ini apinya kecil ya"
},
"上次裡面還沒熟，今天煎久一點喔": {
"zh-Hans": "上次里面还没熟，今天煎久一点喔",
"en": "The middle was raw last time, cook it longer",
"ja": "前は中が生だったから、長めに焼いてね",
"ko": "지난번엔 속이 덜 익었어요. 더 구워 주세요",
"id": "Kemarin tengahnya mentah, panggang lebih lama ya"
},
"上次是半熟流心版…": {
"zh-Hans": "上次是半熟流心版…",
"en": "Last time was the gooey-center edition…",
"ja": "前回は中とろとろ版だったね…",
"ko": "지난번은 반숙 버전이었죠…",
"id": "Kemarin versi tengah lumer…"
},
"上次少了我要的料喔": {
"zh-Hans": "上次少了我要的料喔",
"en": "You left out what I asked for last time",
"ja": "前回は頼んだ具がなかったよ",
"ko": "지난번엔 주문한 재료가 없었어요",
"id": "Kemarin pesanan saya kurang"
},
"這次不要漏掉我點的喔": {
"zh-Hans": "这次不要漏掉我点的喔",
"en": "Don't miss anything this time",
"ja": "今回は忘れないでね",
"ko": "이번엔 빠뜨리지 마세요",
"id": "Kali ini jangan ada yang terlewat ya"
},
"上次那份超好吃，我又來了！": {
"zh-Hans": "上次那份超好吃，我又来了！",
"en": "Last one was amazing, so I'm back!",
"ja": "前のすごくおいしかったから、また来た！",
"ko": "지난번 게 정말 맛있어서 또 왔어요!",
"id": "Yang kemarin enak sekali, saya datang lagi!"
},
"我跟朋友炫耀過上次的照片了": {
"zh-Hans": "我跟朋友炫耀过上次的照片了",
"en": "I showed off last time's photo to my friends",
"ja": "前の写真、友達に自慢したよ",
"ko": "지난번 사진 친구한테 자랑했어요",
"id": "Foto yang kemarin sudah saya pamerkan ke teman"
},
"蝦、蝦子！！臉好癢～我不是說會過敏嗎！": {
"zh-Hans": "虾、虾子！！脸好痒～我不是说会过敏吗！",
"en": "Sh-shrimp!! My face itches! I said I'm allergic!",
"ja": "え、えび！！顔がかゆい～アレルギーって言ったでしょ！",
"ko": "새, 새우!! 얼굴이 가려워~ 알레르기라고 했잖아요!",
"id": "U-udang!! Muka saya gatal! Kan saya bilang alergi!"
},
"我不是說{0}不要放嗎！": {
"zh-Hans": "我不是说{0}不要放吗！",
"en": "I said no {0}!",
"ja": "{0}は入れないでって言ったのに！",
"ko": "{0} 빼 달라고 했잖아요!",
"id": "Kan saya bilang jangan pakai {0}!"
},
"咦，我的{0}呢？": {
"zh-Hans": "咦，我的{0}呢？",
"en": "Huh, where's my {0}?",
"ja": "あれ、{0}は？",
"ko": "어, 제 {0}는요?",
"id": "Lho, {0} saya mana?"
},
"咦，我的{0}呢…我說兩把耶？": {
"zh-Hans": "咦，我的{0}呢…我说两把耶？",
"en": "Huh, my {0}… didn't I say two handfuls?",
"ja": "あれ、{0}…二つかみって言ったよね？",
"ko": "어, {0}… 두 줌이라고 했는데요?",
"id": "Lho, {0} saya… kan saya bilang dua genggam?"
},
"少了{0}啦，下次記得喔": {
"zh-Hans": "少了{0}啦，下次记得喔",
"en": "You forgot the {0}. Next time, remember!",
"ja": "{0}がないよ、次は忘れないでね",
"ko": "{0} 빠졌어요. 다음엔 기억해요",
"id": "{0}-nya kurang, lain kali ingat ya"
},
"料是對的…可是它剛剛是不是飛過？": {
"zh-Hans": "料是对的…可是它刚刚是不是飞过？",
"en": "Right fillings… but did it just fly?",
"ja": "具は合ってる…でも今、飛んでなかった？",
"ko": "재료는 맞는데… 방금 날지 않았어요?",
"id": "Isiannya benar… tapi tadi dia terbang, ya?"
},
"有照我說的，就是焦了一點…": {
"zh-Hans": "有照我说的，就是焦了一点…",
"en": "Just as I asked, only a bit burnt…",
"ja": "注文通りだけど、ちょっと焦げてる…",
"ko": "주문대로인데 살짝 탔네요…",
"id": "Sesuai pesanan, cuma agak gosong…"
},
"裡面還是糊的耶…": {
"zh-Hans": "里面还是糊的耶…",
"en": "The inside is still gooey…",
"ja": "中がまだドロドロ…",
"ko": "속이 아직 덜 익었어요…",
"id": "Dalamnya masih mentah…"
},
"太完美了！我要拍照！": {
"zh-Hans": "太完美了！我要拍照！",
"en": "Perfect! I need a photo!",
"ja": "完璧！写真撮らせて！",
"ko": "완벽해요! 사진 찍을래요!",
"id": "Sempurna! Saya mau foto!"
},
"就是這個味道～": {
"zh-Hans": "就是这个味道～",
"en": "That's the taste~",
"ja": "この味だよ～",
"ko": "바로 이 맛이에요~",
"id": "Ini dia rasanya~"
},
"照我說的做，讚啦！": {
"zh-Hans": "照我说的做，赞啦！",
"en": "Exactly as ordered. Great!",
"ja": "注文通り、最高！",
"ko": "주문 그대로, 최고!",
"id": "Persis pesanan, mantap!"
},
"好吃！下次還要來": {
"zh-Hans": "好吃！下次还要来",
"en": "Delicious! I'll be back",
"ja": "おいしい！また来るね",
"ko": "맛있어요! 또 올게요",
"id": "Enak! Saya akan datang lagi"
},
"沒放{0}": {
"zh-Hans": "没放{0}",
"en": "No {0}",
"ja": "{0}抜き",
"ko": "{0} 빼기",
"id": "Tanpa {0}"
},
"餐費＋小費": {
"zh-Hans": "餐费＋小费",
"en": "Bill + tip",
"ja": "お代＋チップ",
"ko": "식비 + 팁",
"id": "Tagihan + tip"
},
"生氣走掉了，沒付錢": {
"zh-Hans": "生气走掉了，没付钱",
"en": "Stormed off without paying",
"ja": "怒って帰った（支払いなし）",
"ko": "화나서 돈도 안 내고 갔어요",
"id": "Pergi marah tanpa membayar"
},
"今天共 {0}": {
"zh-Hans": "今天共 {0}",
"en": "Today {0}",
"ja": "本日 {0}",
"ko": "오늘 {0}",
"id": "Hari ini {0}"
},
"下一位客人 →": {
"zh-Hans": "下一位客人 →",
"en": "Next guest →",
"ja": "次のお客さん →",
"ko": "다음 손님 →",
"id": "Tamu berikutnya →"
},
"📸 分享照片": {
"zh-Hans": "📸 分享照片",
"en": "📸 Share photo",
"ja": "📸 写真を共有",
"ko": "📸 사진 공유",
"id": "📸 Bagikan foto"
},
"打烊了 🏮": {
"zh-Hans": "打烊了 🏮",
"en": "Closed for the night 🏮",
"ja": "閉店しました 🏮",
"ko": "영업 종료 🏮",
"id": "Kedai tutup 🏮"
},
"招待了 {0} 位客人": {
"zh-Hans": "招待了 {0} 位客人",
"en": "Guests served: {0}",
"ja": "接客したお客さん：{0}人",
"ko": "대접한 손님: {0}명",
"id": "Tamu dilayani: {0}"
},
"收入": {
"zh-Hans": "收入",
"en": "Earnings",
"ja": "売上",
"ko": "수입",
"id": "Pendapatan"
},
"再開一天": {
"zh-Hans": "再开一天",
"en": "Another day",
"ja": "もう一日",
"ko": "하루 더",
"id": "Buka lagi"
},
"{0}拍的大阪燒": {
"zh-Hans": "{0}拍的大阪烧",
"en": "Okonomiyaki, photo by {0}",
"ja": "{0}が撮ったお好み焼き",
"ko": "{0} 님이 찍은 오코노미야키",
"id": "Okonomiyaki foto {0}"
},
"我的大阪燒被客人拍照了！{0}": {
"zh-Hans": "我的大阪烧被客人拍照了！{0}",
"en": "A guest took a photo of my okonomiyaki! {0}",
"ja": "お客さんが私のお好み焼きを撮ってくれた！{0}",
"ko": "손님이 내 오코노미야키를 찍었어요! {0}",
"id": "Tamu memotret okonomiyaki saya! {0}"
},
"乾杯！居酒屋": {
"zh-Hans": "干杯！居酒屋",
"en": "Kanpai! Izakaya",
"ja": "乾杯！居酒屋",
"ko": "건배! 이자카야",
"id": "Kanpai! Izakaya"
},
"噗哈哈哈！飛起來了！": {
"zh-Hans": "噗哈哈哈！飞起来了！",
"en": "Pfft hahaha! It flew!",
"ja": "ぶはは！飛んだ！",
"ko": "푸하하! 날아갔어!",
"id": "Pfft hahaha! Terbang!"
},
"天かす": {
"zh-Hans": "天かす",
"en": "Tempura",
"ja": "天かす",
"ko": "튀김 부스러기",
"id": "Tempura"
},
"紅薑": {
"zh-Hans": "红姜",
"en": "Ginger",
"ja": "紅しょうが",
"ko": "초생강",
"id": "Jahe"
},
"蔥花": {
"zh-Hans": "葱花",
"en": "Scallion",
"ja": "ねぎ",
"ko": "파",
"id": "Bawang"
},
"麻糬": {
"zh-Hans": "麻糬",
"en": "Mochi",
"ja": "もち",
"ko": "떡",
"id": "Mochi"
},
"明太子": {
"zh-Hans": "明太子",
"en": "Mentaiko",
"ja": "明太子",
"ko": "명란",
"id": "Mentaiko"
},
"辣美乃滋": {
"zh-Hans": "辣美乃滋",
"en": "Spicy mayo",
"ja": "辛子マヨ",
"ko": "매운 마요",
"id": "Mayo pedas"
},
"飛天大阪燒": {
"zh-Hans": "飞天大阪烧",
"en": "Flying Okonomiyaki",
"ja": "空飛ぶお好み焼き",
"ko": "하늘을 나는 오코노미야키",
"id": "Okonomiyaki Terbang"
},
"翻面的時候……力氣也太大了吧？": {
"zh-Hans": "翻面的时候……力气也太大了吧？",
"en": "When flipping… that's a lot of muscle, isn't it?",
"ja": "返すとき…力が強すぎない？",
"ko": "뒤집을 때… 힘이 너무 세지 않아요?",
"id": "Saat membalik… tenaganya kebesaran, ya?"
},
"它飛起來的那一瞬間，我看見了自由": {
"zh-Hans": "它飞起来的那一瞬间，我看见了自由",
"en": "The moment it flew, I saw freedom",
"ja": "飛んだ瞬間、自由が見えた",
"ko": "날아오른 순간, 자유를 봤어요",
"id": "Saat ia terbang, saya melihat kebebasan"
},
"鐵板說：你回來啦": {
"zh-Hans": "铁板说：你回来啦",
"en": "The griddle said: welcome back",
"ja": "鉄板「おかえり」",
"ko": "철판: 다녀왔어?",
"id": "Panggangan bilang: selamat datang kembali"
},
"在空中轉了一圈半，落地還有點帥": {
"zh-Hans": "在空中转了一圈半，落地还有点帅",
"en": "One and a half spins, and a stylish landing",
"ja": "一回転半して、着地も決まった",
"ko": "한 바퀴 반 돌고 착지도 멋짐",
"id": "Berputar satu setengah kali, mendaratnya keren"
},
"炭烤大阪燒": {
"zh-Hans": "炭烤大阪烧",
"en": "Charcoal Okonomiyaki",
"ja": "炭焼きお好み焼き",
"ko": "숯불 오코노미야키",
"id": "Okonomiyaki Arang"
},
"有沒有可能……煎太久了？": {
"zh-Hans": "有没有可能……煎太久了？",
"en": "Could it be… grilled too long?",
"ja": "もしかして…焼きすぎ？",
"ko": "혹시… 너무 오래 구웠나?",
"id": "Jangan-jangan… kelamaan dipanggang?"
},
"這不是焦掉，這是炭火風味": {
"zh-Hans": "这不是焦掉，这是炭火风味",
"en": "Not burnt. That's charcoal flavor",
"ja": "焦げじゃない、炭火の風味です",
"ko": "탄 게 아니라 숯불 향이에요",
"id": "Bukan gosong, ini aroma arang"
},
"咬下去會發出喀滋喀滋的聲音": {
"zh-Hans": "咬下去会发出喀滋喀滋的声音",
"en": "It goes crunch-crunch when you bite",
"ja": "かむとバリバリ音がする",
"ko": "씹으면 바삭바삭 소리가 나요",
"id": "Berbunyi kriuk-kriuk saat digigit"
},
"隔壁桌以為我們在烤肉": {
"zh-Hans": "隔壁桌以为我们在烤肉",
"en": "The next table thinks we're having a barbecue",
"ja": "隣の席は焼肉だと思ってる",
"ko": "옆 테이블은 고기 굽는 줄 알아요",
"id": "Meja sebelah mengira kita sedang barbeku"
},
"生生的大阪燒": {
"zh-Hans": "生生的大阪烧",
"en": "Raw Okonomiyaki",
"ja": "生焼けお好み焼き",
"ko": "덜 익은 오코노미야키",
"id": "Okonomiyaki Mentah"
},
"還沒熟就急著翻面會怎樣？": {
"zh-Hans": "还没熟就急着翻面会怎样？",
"en": "What if you flip before it's cooked?",
"ja": "焼ける前に返すとどうなる？",
"ko": "익기 전에 뒤집으면?",
"id": "Bagaimana kalau dibalik sebelum matang?"
},
"麵糊還在流動，它還沒準備好面對世界": {
"zh-Hans": "面糊还在流动，它还没准备好面对世界",
"en": "Still runny. It's not ready to face the world",
"ja": "生地がまだ流れてる。世に出る準備ができてない",
"ko": "반죽이 아직 흘러요. 세상에 나올 준비가 안 됐어요",
"id": "Adonannya masih mengalir. Ia belum siap menghadapi dunia"
},
"外面看起來還行，裡面在冒泡": {
"zh-Hans": "外面看起来还行，里面在冒泡",
"en": "Looks fine outside, bubbling inside",
"ja": "外は良さそう、中はぶくぶく",
"ko": "겉은 괜찮은데 속은 보글보글",
"id": "Luarnya oke, dalamnya masih berbuih"
},
"這叫半熟流心，聽起來比較高級": {
"zh-Hans": "这叫半熟流心，听起来比较高级",
"en": "Call it “molten center.” Sounds fancier",
"ja": "「半熟とろり」と言えば高級っぽい",
"ko": "반숙 촉촉이라고 하면 고급져요",
"id": "Sebut saja “lumer di tengah”, lebih mewah"
},
"摺紙大阪燒": {
"zh-Hans": "折纸大阪烧",
"en": "Origami Okonomiyaki",
"ja": "折り紙お好み焼き",
"ko": "종이접기 오코노미야키",
"id": "Okonomiyaki Origami"
},
"翻面時手軟了一下……": {
"zh-Hans": "翻面时手软了一下……",
"en": "A wobbly wrist on the flip…",
"ja": "返すとき手がゆるんだ…",
"ko": "뒤집을 때 손에 힘이 빠져서…",
"id": "Tangannya lemas saat membalik…"
},
"翻到一半就放棄了，跟我的人生一樣": {
"zh-Hans": "翻到一半就放弃了，跟我的人生一样",
"en": "Gave up halfway through the flip, like my life",
"ja": "返す途中で諦めた。人生みたいに",
"ko": "뒤집다 중간에 포기, 내 인생처럼",
"id": "Menyerah di tengah balikan, seperti hidupku"
},
"對折起來剛好可以拿著走": {
"zh-Hans": "对折起来刚好可以拿着走",
"en": "Folded in half, perfect to go",
"ja": "半分に折れて持ち歩きにぴったり",
"ko": "반으로 접혀서 들고 가기 딱",
"id": "Terlipat dua, pas untuk dibawa"
},
"這是大阪燒，也是可麗餅": {
"zh-Hans": "这是大阪烧，也是可丽饼",
"en": "It's okonomiyaki, and also a crêpe",
"ja": "お好み焼きであり、クレープでもある",
"ko": "오코노미야키이자 크레페",
"id": "Ini okonomiyaki, sekaligus crêpe"
},
"麵糊湯": {
"zh-Hans": "面糊汤",
"en": "Batter Soup",
"ja": "生地スープ",
"ko": "반죽 수프",
"id": "Sup Adonan"
},
"高湯是不是倒太多了？": {
"zh-Hans": "高汤是不是倒太多了？",
"en": "Too much broth, maybe?",
"ja": "出汁を入れすぎた？",
"ko": "육수를 너무 부었나?",
"id": "Kaldunya kebanyakan, ya?"
},
"它在鐵板上流成了一條河": {
"zh-Hans": "它在铁板上流成了一条河",
"en": "It became a river on the griddle",
"ja": "鉄板の上で川になった",
"ko": "철판 위에 강이 흘러요",
"id": "Ia mengalir jadi sungai di panggangan"
},
"用湯匙吃也可以": {
"zh-Hans": "用汤匙吃也可以",
"en": "A spoon works too",
"ja": "スプーンで食べてもいい",
"ko": "숟가락으로 먹어도 돼요",
"id": "Makan pakai sendok juga boleh"
},
"高湯味很足，形狀很自由": {
"zh-Hans": "高汤味很足，形状很自由",
"en": "Very brothy, very free-form",
"ja": "出汁はたっぷり、形は自由",
"ko": "육수 맛 진하고 모양은 자유",
"id": "Kaldunya mantap, bentuknya bebas"
},
"大阪燒磚": {
"zh-Hans": "大阪烧砖",
"en": "Okonomiyaki Brick",
"ja": "お好み焼きレンガ",
"ko": "오코노미야키 벽돌",
"id": "Batu Bata Okonomiyaki"
},
"麵粉放超多，高湯卻很少": {
"zh-Hans": "面粉放超多，高汤却很少",
"en": "Lots of flour, hardly any broth",
"ja": "粉は山盛り、出汁はちょっぴり",
"ko": "밀가루는 잔뜩, 육수는 조금",
"id": "Tepung banyak sekali, kaldu sedikit"
},
"可以拿來蓋房子": {
"zh-Hans": "可以拿来盖房子",
"en": "You could build a house with it",
"ja": "家が建てられそう",
"ko": "집도 짓겠어요",
"id": "Bisa dipakai membangun rumah"
},
"密度很高，一口頂三口": {
"zh-Hans": "密度很高，一口顶三口",
"en": "So dense, one bite counts as three",
"ja": "密度が高くて一口が三口分",
"ko": "밀도가 높아 한 입이 세 입",
"id": "Padat sekali, satu gigitan setara tiga"
},
"咬下去的時候牙齒在思考人生": {
"zh-Hans": "咬下去的时候牙齿在思考人生",
"en": "Your teeth rethink life with each bite",
"ja": "かむたび歯が人生を考える",
"ko": "씹을 때 이가 인생을 고민해요",
"id": "Saat digigit, gigimu merenungi hidup"
},
"冰箱清空燒": {
"zh-Hans": "冰箱清空烧",
"en": "Fridge Cleanout",
"ja": "冷蔵庫一掃焼き",
"ko": "냉장고 털이 구이",
"id": "Pembersih Kulkas"
},
"把料台上的料全部都加進去": {
"zh-Hans": "把料台上的料全部都加进去",
"en": "Put in everything on the counter",
"ja": "台の具を全部入れる",
"ko": "재료대의 재료를 전부 넣기",
"id": "Masukkan semua bahan di meja"
},
"每一口都是不同的驚喜": {
"zh-Hans": "每一口都是不同的惊喜",
"en": "A new surprise in every bite",
"ja": "一口ごとに違うサプライズ",
"ko": "한 입마다 다른 놀라움",
"id": "Setiap gigitan kejutan berbeda"
},
"冰箱說謝謝你": {
"zh-Hans": "冰箱说谢谢你",
"en": "Your fridge says thanks",
"ja": "冷蔵庫がありがとうって",
"ko": "냉장고가 고맙대요",
"id": "Kulkasmu berterima kasih"
},
"這不是大阪燒，這是一場派對": {
"zh-Hans": "这不是大阪烧，这是一场派对",
"en": "This isn't a pancake, it's a party",
"ja": "これはもうお好み焼きじゃなくてパーティー",
"ko": "이건 오코노미야키가 아니라 파티",
"id": "Ini bukan okonomiyaki, ini pesta"
},
"醬汁海嘯": {
"zh-Hans": "酱汁海啸",
"en": "Sauce Tsunami",
"ja": "ソースの津波",
"ko": "소스 쓰나미",
"id": "Tsunami Saus"
},
"醬汁刷到看不見麵糊": {
"zh-Hans": "酱汁刷到看不见面糊",
"en": "Brush sauce until the batter disappears",
"ja": "生地が見えないほどソースを塗る",
"ko": "반죽이 안 보이게 소스 바르기",
"id": "Oles saus sampai adonannya tak terlihat"
},
"醬汁多到可以游泳": {
"zh-Hans": "酱汁多到可以游泳",
"en": "Enough sauce to swim in",
"ja": "泳げるほどのソース",
"ko": "수영해도 될 만큼의 소스",
"id": "Sausnya bisa direnangi"
},
"下面有大阪燒嗎？我相信有": {
"zh-Hans": "下面有大阪烧吗？我相信有",
"en": "Is there a pancake under there? I believe so",
"ja": "下にお好み焼きはある？あると信じてる",
"ko": "밑에 오코노미야키가 있나? 있다고 믿어요",
"id": "Ada okonomiyaki di bawahnya? Saya percaya ada"
},
"御好燒醬的公司會想請你代言": {
"zh-Hans": "御好烧酱的公司会想请你代言",
"en": "The sauce company wants you in their ads",
"ja": "ソース会社からCMの依頼が来そう",
"ko": "소스 회사가 광고 모델로 부르겠어요",
"id": "Pabrik sausnya ingin menjadikanmu bintang iklan"
},
"美乃滋雪原": {
"zh-Hans": "美乃滋雪原",
"en": "Mayo Snowfield",
"ja": "マヨの雪原",
"ko": "마요 설원",
"id": "Padang Salju Mayo"
},
"美乃滋擠到滿出來": {
"zh-Hans": "美乃滋挤到满出来",
"en": "Squeeze mayo until it overflows",
"ja": "あふれるほどマヨをかける",
"ko": "마요가 넘치도록 짜기",
"id": "Semprot mayo sampai meluber"
},
"一片白茫茫，好乾淨": {
"zh-Hans": "一片白茫茫，好干净",
"en": "All white, so pristine",
"ja": "一面真っ白、清らか",
"ko": "온통 하얗고 깨끗해요",
"id": "Putih semua, bersih sekali"
},
"美乃滋星人會很喜歡": {
"zh-Hans": "美乃滋星人会很喜欢",
"en": "Mayo lovers will adore it",
"ja": "マヨラー大歓喜",
"ko": "마요 덕후가 좋아해요",
"id": "Pencinta mayo pasti suka"
},
"這是冬天限定口味": {
"zh-Hans": "这是冬天限定口味",
"en": "A winter-only flavor",
"ja": "冬季限定の味",
"ko": "겨울 한정 맛",
"id": "Rasa edisi musim dingin"
},
"素顏大阪燒": {
"zh-Hans": "素颜大阪烧",
"en": "Bare-Faced Okonomiyaki",
"ja": "すっぴんお好み焼き",
"ko": "민낯 오코노미야키",
"id": "Okonomiyaki Polos"
},
"什麼醬都不刷會怎樣？": {
"zh-Hans": "什么酱都不刷会怎样？",
"en": "What if you add no sauce at all?",
"ja": "何も塗らないとどうなる？",
"ko": "소스를 아예 안 바르면?",
"id": "Bagaimana kalau tanpa saus sama sekali?"
},
"素顏也很有自信": {
"zh-Hans": "素颜也很有自信",
"en": "Confident without makeup",
"ja": "すっぴんでも自信あり",
"ko": "민낯도 당당해요",
"id": "Tanpa riasan pun percaya diri"
},
"原味派的勝利": {
"zh-Hans": "原味派的胜利",
"en": "A win for the plain-flavor camp",
"ja": "素材派の勝利",
"ko": "담백파의 승리",
"id": "Kemenangan kubu rasa asli"
},
"它在等你決定要不要淋醬": {
"zh-Hans": "它在等你决定要不要淋酱",
"en": "It's waiting for your sauce decision",
"ja": "ソースをかけるか、決めるのを待ってる",
"ko": "소스를 뿌릴지 기다리는 중",
"id": "Ia menunggu keputusanmu soal saus"
},
"海苔草原": {
"zh-Hans": "海苔草原",
"en": "Aonori Meadow",
"ja": "青のり草原",
"ko": "파래 초원",
"id": "Padang Aonori"
},
"海苔粉撒好撒滿": {
"zh-Hans": "海苔粉撒好撒满",
"en": "Go all in on the aonori",
"ja": "青のりをたっぷりふる",
"ko": "파래 가루 듬뿍 뿌리기",
"id": "Tabur aonori sepuasnya"
},
"綠得像春天的河堤": {
"zh-Hans": "绿得像春天的河堤",
"en": "Green as a riverbank in spring",
"ja": "春の土手みたいな緑",
"ko": "봄날 강둑처럼 초록",
"id": "Hijau seperti tepi sungai di musim semi"
},
"吃完記得照鏡子看牙齒": {
"zh-Hans": "吃完记得照镜子看牙齿",
"en": "Check your teeth in a mirror after",
"ja": "食べたら鏡で歯をチェック",
"ko": "먹고 나면 거울로 이를 확인",
"id": "Jangan lupa cek gigi di cermin"
},
"海苔粉的香氣先到了": {
"zh-Hans": "海苔粉的香气先到了",
"en": "The aroma of aonori arrives first",
"ja": "青のりの香りが先に届く",
"ko": "파래 향이 먼저 도착",
"id": "Aroma aonori datang duluan"
},
"柴魚之舞": {
"zh-Hans": "柴鱼之舞",
"en": "Bonito Dance",
"ja": "かつお節の舞",
"ko": "가쓰오부시 춤",
"id": "Tarian Bonito"
},
"柴魚片多到可以開舞會": {
"zh-Hans": "柴鱼片多到可以开舞会",
"en": "Enough bonito flakes to host a dance",
"ja": "舞踏会が開けるほどのかつお節",
"ko": "무도회를 열 만큼의 가쓰오부시",
"id": "Serutan bonito cukup untuk pesta dansa"
},
"柴魚片在熱氣上跳得好開心": {
"zh-Hans": "柴鱼片在热气上跳得好开心",
"en": "The flakes dance happily in the steam",
"ja": "かつお節が湯気で楽しそうに踊る",
"ko": "가쓰오부시가 신나게 춤춰요",
"id": "Serutan bonito menari riang di atas uap"
},
"它們在跳舞，你在流口水": {
"zh-Hans": "它们在跳舞，你在流口水",
"en": "They're dancing, you're drooling",
"ja": "向こうは踊り、こっちはよだれ",
"ko": "쟤네는 춤추고 나는 침 흘리고",
"id": "Mereka menari, kamu ngiler"
},
"這份的柴魚片比麵糊還多": {
"zh-Hans": "这份的柴鱼片比面糊还多",
"en": "More bonito than batter",
"ja": "生地よりかつお節が多い",
"ko": "반죽보다 가쓰오부시가 많아요",
"id": "Bonitonya lebih banyak dari adonan"
},
"豚泡菜燒": {
"zh-Hans": "豚泡菜烧",
"en": "Pork Kimchi Okonomiyaki",
"ja": "豚キムチ焼き",
"ko": "돼지김치 구이",
"id": "Okonomiyaki Babi Kimchi"
},
"豬五花加上某種韓國的好朋友": {
"zh-Hans": "猪五花加上某种韩国的好朋友",
"en": "Pork belly plus a friend from Korea",
"ja": "豚バラに韓国の友だちを",
"ko": "삼겹살에 한국 친구를",
"id": "Perut babi plus sahabat dari Korea"
},
"酸辣配豬油，完美的婚姻": {
"zh-Hans": "酸辣配猪油，完美的婚姻",
"en": "Sour heat and pork fat, a perfect marriage",
"ja": "酸っぱ辛さと豚の脂、最高の結婚",
"ko": "새콤매콤과 돼지기름, 완벽한 결혼",
"id": "Asam pedas dan lemak babi, jodoh sempurna"
},
"大阪和首爾握手了": {
"zh-Hans": "大阪和首尔握手了",
"en": "Osaka and Seoul shake hands",
"ja": "大阪とソウルが握手した",
"ko": "오사카와 서울의 악수",
"id": "Osaka dan Seoul berjabat tangan"
},
"配一杯冰啤酒剛剛好": {
"zh-Hans": "配一杯冰啤酒刚刚好",
"en": "Just right with a cold beer",
"ja": "冷たいビールがぴったり",
"ko": "시원한 맥주랑 딱",
"id": "Cocok dengan bir dingin"
},
"麻糬起司燒": {
"zh-Hans": "麻糬起司烧",
"en": "Mochi Cheese Okonomiyaki",
"ja": "もちチーズ焼き",
"ko": "떡치즈 구이",
"id": "Okonomiyaki Mochi Keju"
},
"軟軟的加上會牽絲的": {
"zh-Hans": "软软的加上会牵丝的",
"en": "Something soft plus something stretchy",
"ja": "やわらかいのと、のびるのを",
"ko": "말랑한 것과 쭉 늘어나는 것",
"id": "Yang lembut plus yang mulur"
},
"咬下去拉出一條長長的絲": {
"zh-Hans": "咬下去拉出一条长长的丝",
"en": "One bite, one long cheesy string",
"ja": "かむと長くのびる",
"ko": "베어 물면 쭉 늘어나요",
"id": "Sekali gigit, mulur panjang"
},
"Q 彈又牽絲，罪惡感滿分": {
"zh-Hans": "Q 弹又牵丝，罪恶感满分",
"en": "Chewy, stretchy and wonderfully sinful",
"ja": "もちもちのびのび、背徳感満点",
"ko": "쫄깃하고 쭉쭉, 죄책감 만점",
"id": "Kenyal, mulur, penuh rasa bersalah"
},
"這是關西人的心頭好": {
"zh-Hans": "这是关西人的心头好",
"en": "A Kansai favorite",
"ja": "関西人の大好物",
"ko": "간사이 사람의 최애",
"id": "Favorit orang Kansai"
},
"明太子起司燒": {
"zh-Hans": "明太子起司烧",
"en": "Mentai Cheese Okonomiyaki",
"ja": "明太チーズ焼き",
"ko": "명란치즈 구이",
"id": "Okonomiyaki Mentai Keju"
},
"鹹鹹的魚卵配上起司": {
"zh-Hans": "咸咸的鱼卵配上起司",
"en": "Salty fish roe meets cheese",
"ja": "しょっぱい魚卵にチーズ",
"ko": "짭짤한 알과 치즈",
"id": "Telur ikan asin ketemu keju"
},
"鹹香跟奶香打成一片": {
"zh-Hans": "咸香跟奶香打成一片",
"en": "Salty and creamy get along great",
"ja": "塩気とミルクの香りが仲良し",
"ko": "짭짤함과 고소함이 하나로",
"id": "Gurih asin dan gurih susu berbaur"
},
"博多和大阪的友情": {
"zh-Hans": "博多和大阪的友情",
"en": "A Hakata–Osaka friendship",
"ja": "博多と大阪の友情",
"ko": "하카타와 오사카의 우정",
"id": "Persahabatan Hakata dan Osaka"
},
"明太子在起司裡游泳": {
"zh-Hans": "明太子在起司里游泳",
"en": "Mentaiko swimming in cheese",
"ja": "明太子がチーズの中を泳ぐ",
"ko": "치즈 속을 헤엄치는 명란",
"id": "Mentaiko berenang dalam keju"
},
"海鮮豪華燒": {
"zh-Hans": "海鲜豪华烧",
"en": "Deluxe Seafood Okonomiyaki",
"ja": "豪華海鮮焼き",
"ko": "호화 해물 구이",
"id": "Okonomiyaki Seafood Mewah"
},
"把海裡的朋友都請來（至少兩種）": {
"zh-Hans": "把海里的朋友都请来（至少两种）",
"en": "Invite your sea friends (at least two kinds)",
"ja": "海の仲間を呼ぶ（2種類以上）",
"ko": "바다 친구 초대 (두 가지 이상)",
"id": "Undang teman-teman laut (minimal dua)"
},
"一口吃到整片海": {
"zh-Hans": "一口吃到整片海",
"en": "The whole ocean in one bite",
"ja": "一口で海を丸ごと",
"ko": "한 입에 바다 전체",
"id": "Satu gigitan, seluruh lautan"
},
"蝦子和魷魚在裡面開同學會": {
"zh-Hans": "虾子和鱿鱼在里面开同学会",
"en": "Shrimp and squid holding a reunion inside",
"ja": "えびといかが中で同窓会",
"ko": "새우와 오징어가 안에서 동창회",
"id": "Udang dan cumi reuni di dalamnya"
},
"漁夫看了會點頭": {
"zh-Hans": "渔夫看了会点头",
"en": "A fisherman would nod in approval",
"ja": "漁師もうなずく",
"ko": "어부도 고개를 끄덕여요",
"id": "Nelayan pun mengangguk setuju"
},
"豬五花滿載": {
"zh-Hans": "猪五花满载",
"en": "Pork Belly Overload",
"ja": "豚バラ満載",
"ko": "삼겹살 만선",
"id": "Penuh Perut Babi"
},
"豬五花鋪到看不見麵糊": {
"zh-Hans": "猪五花铺到看不见面糊",
"en": "Cover the batter completely with pork",
"ja": "生地が見えないほど豚バラを",
"ko": "반죽이 안 보이게 삼겹살 깔기",
"id": "Tutupi adonan dengan perut babi"
},
"這是肉，順便有一點大阪燒": {
"zh-Hans": "这是肉，顺便有一点大阪烧",
"en": "It's meat, with a side of pancake",
"ja": "これは肉、ついでにお好み焼き",
"ko": "이건 고기, 덤으로 오코노미야키",
"id": "Ini daging, plus sedikit okonomiyaki"
},
"豬油香飄到門外了": {
"zh-Hans": "猪油香飘到门外了",
"en": "The pork aroma drifts out the door",
"ja": "豚の香りが店の外まで",
"ko": "고기 냄새가 문밖까지",
"id": "Aroma babinya sampai ke luar"
},
"今天就放縱一下吧": {
"zh-Hans": "今天就放纵一下吧",
"en": "Treat yourself today",
"ja": "今日は思いきり甘えよう",
"ko": "오늘은 마음껏 즐겨요",
"id": "Hari ini manjakan diri saja"
},
"清爽高麗菜燒": {
"zh-Hans": "清爽高丽菜烧",
"en": "Light Cabbage Okonomiyaki",
"ja": "あっさりキャベツ焼き",
"ko": "산뜻 양배추 구이",
"id": "Okonomiyaki Kubis Segar"
},
"只加高麗菜、不加肉": {
"zh-Hans": "只加高丽菜、不加肉",
"en": "Cabbage only, no meat",
"ja": "キャベツだけ、肉なし",
"ko": "양배추만, 고기 없이",
"id": "Hanya kubis, tanpa daging"
},
"樸素但很實在": {
"zh-Hans": "朴素但很实在",
"en": "Simple but solid",
"ja": "素朴だけど堅実",
"ko": "소박하지만 알차요",
"id": "Sederhana tapi mantap"
},
"高麗菜的甜味全都出來了": {
"zh-Hans": "高丽菜的甜味全都出来了",
"en": "All the sweetness of the cabbage",
"ja": "キャベツの甘みがしっかり",
"ko": "양배추 단맛이 가득",
"id": "Manisnya kubis keluar semua"
},
"健康到可以拿去給媽媽看": {
"zh-Hans": "健康到可以拿去给妈妈看",
"en": "Healthy enough to show your mom",
"ja": "お母さんに見せられる健康さ",
"ko": "엄마에게 보여줄 만큼 건강",
"id": "Cukup sehat untuk dipamerkan ke ibu"
},
"迷你大阪燒": {
"zh-Hans": "迷你大阪烧",
"en": "Mini Okonomiyaki",
"ja": "ミニお好み焼き",
"ko": "미니 오코노미야키",
"id": "Okonomiyaki Mini"
},
"麵粉只放一點點": {
"zh-Hans": "面粉只放一点点",
"en": "Use just a little flour",
"ja": "粉をほんの少しだけ",
"ko": "밀가루를 아주 조금만",
"id": "Pakai tepung sedikit saja"
},
"一口就吃完了": {
"zh-Hans": "一口就吃完了",
"en": "Gone in one bite",
"ja": "一口で完食",
"ko": "한 입에 끝",
"id": "Habis sekali suap"
},
"可愛到捨不得吃": {
"zh-Hans": "可爱到舍不得吃",
"en": "Too cute to eat",
"ja": "かわいくて食べられない",
"ko": "귀여워서 못 먹겠어요",
"id": "Terlalu imut untuk dimakan"
},
"這是給倉鼠的大阪燒嗎": {
"zh-Hans": "这是给仓鼠的大阪烧吗",
"en": "Is this for a hamster?",
"ja": "ハムスター用？",
"ko": "햄스터용인가요?",
"id": "Ini untuk hamster, ya?"
},
"巨無霸大阪燒": {
"zh-Hans": "巨无霸大阪烧",
"en": "Jumbo Okonomiyaki",
"ja": "特大お好み焼き",
"ko": "왕대 오코노미야키",
"id": "Okonomiyaki Jumbo"
},
"做一份鐵板快放不下的": {
"zh-Hans": "做一份铁板快放不下的",
"en": "Make one that barely fits the griddle",
"ja": "鉄板からはみ出しそうな一枚を",
"ko": "철판이 꽉 차게 만들기",
"id": "Buat yang nyaris tak muat di panggangan"
},
"四個人一起吃都吃不完": {
"zh-Hans": "四个人一起吃都吃不完",
"en": "Four people couldn't finish it",
"ja": "4人でも食べきれない",
"ko": "넷이서도 다 못 먹어요",
"id": "Empat orang pun tak habis"
},
"鐵板說它有點擠": {
"zh-Hans": "铁板说它有点挤",
"en": "The griddle says it's a bit crowded",
"ja": "鉄板がちょっと狭いって",
"ko": "철판이 좀 좁대요",
"id": "Panggangan bilang agak sesak"
},
"這份可以吃到明天": {
"zh-Hans": "这份可以吃到明天",
"en": "This'll last until tomorrow",
"ja": "明日まで食べられる",
"ko": "내일까지 먹겠어요",
"id": "Bisa dimakan sampai besok"
},
"蓬鬆雲朵燒": {
"zh-Hans": "蓬松云朵烧",
"en": "Fluffy Cloud Okonomiyaki",
"ja": "ふわふわ雲焼き",
"ko": "폭신 구름 구이",
"id": "Okonomiyaki Awan Empuk"
},
"蓋上鍋蓋悶一下": {
"zh-Hans": "盖上锅盖闷一下",
"en": "Cover it with the lid for a while",
"ja": "ふたをして蒸し焼きに",
"ko": "뚜껑을 덮어 뜸 들이기",
"id": "Tutup sebentar dengan penutup"
},
"軟綿綿的，像在吃雲": {
"zh-Hans": "软绵绵的，像在吃云",
"en": "So soft, like eating a cloud",
"ja": "ふわふわで雲を食べてるみたい",
"ko": "폭신해서 구름을 먹는 듯",
"id": "Lembut seperti makan awan"
},
"鍋蓋悶出來的蓬鬆感": {
"zh-Hans": "锅盖闷出来的蓬松感",
"en": "That lid-steamed fluffiness",
"ja": "蒸し焼きのふんわり感",
"ko": "뚜껑이 만든 폭신함",
"id": "Empuk berkat dikukus penutup"
},
"用筷子壓下去會彈回來": {
"zh-Hans": "用筷子压下去会弹回来",
"en": "Press with chopsticks and it springs back",
"ja": "箸で押すと戻ってくる",
"ko": "젓가락으로 누르면 튀어 올라요",
"id": "Ditekan sumpit, membal lagi"
},
"滿月大阪燒": {
"zh-Hans": "满月大阪烧",
"en": "Full Moon Okonomiyaki",
"ja": "満月お好み焼き",
"ko": "보름달 오코노미야키",
"id": "Okonomiyaki Purnama"
},
"圓到像滿月，而且煎得剛剛好": {
"zh-Hans": "圆到像满月，而且煎得刚刚好",
"en": "Moon-round and cooked just right",
"ja": "満月のように丸く、焼き加減も完璧",
"ko": "보름달처럼 둥글고 알맞게 굽기",
"id": "Bulat sempurna dan matangnya pas"
},
"圓得像中秋節的月亮": {
"zh-Hans": "圆得像中秋节的月亮",
"en": "Round as a harvest moon",
"ja": "中秋の名月みたいに丸い",
"ko": "추석 보름달처럼 둥글어요",
"id": "Bulat seperti bulan purnama"
},
"老闆說你可以來打工了": {
"zh-Hans": "老板说你可以来打工了",
"en": "The boss says you're hired",
"ja": "店長「バイトに来ない？」",
"ko": "사장님이 알바하러 오래요",
"id": "Bos bilang kamu boleh kerja di sini"
},
"這一份可以拍照放菜單": {
"zh-Hans": "这一份可以拍照放菜单",
"en": "This one belongs on the menu photo",
"ja": "メニュー写真にできる一枚",
"ko": "메뉴판 사진감이에요",
"id": "Layak difoto untuk menu"
},
"經典大阪燒": {
"zh-Hans": "经典大阪烧",
"en": "Classic Okonomiyaki",
"ja": "王道お好み焼き",
"ko": "정통 오코노미야키",
"id": "Okonomiyaki Klasik"
},
"好好做一份正統的": {
"zh-Hans": "好好做一份正统的",
"en": "Make a proper, classic one",
"ja": "正統派をきちんと作る",
"ko": "정석대로 한 장 만들기",
"id": "Buat yang klasik dengan benar"
},
"就是這個味道！": {
"zh-Hans": "就是这个味道！",
"en": "That's the taste!",
"ja": "これぞこの味！",
"ko": "바로 이 맛!",
"id": "Ini dia rasanya!"
},
"外酥內軟，醬香四溢": {
"zh-Hans": "外酥内软，酱香四溢",
"en": "Crisp outside, soft inside, rich with sauce",
"ja": "外はカリッ中はふわ、ソースの香り",
"ko": "겉바속촉, 소스 향 가득",
"id": "Renyah di luar, lembut di dalam, harum saus"
},
"大阪的阿姨看了會說「不錯喔」": {
"zh-Hans": "大阪的阿姨看了会说「不错喔」",
"en": "An Osaka auntie would say “Not bad!”",
"ja": "大阪のおばちゃんも「ええやん」",
"ko": "오사카 아주머니도 “괜찮네”",
"id": "Bibi Osaka pun akan bilang “Lumayan!”"
},
"自由大阪燒": {
"zh-Hans": "自由大阪烧",
"en": "Freestyle Okonomiyaki",
"ja": "自由お好み焼き",
"ko": "자유 오코노미야키",
"id": "Okonomiyaki Bebas"
},
"做什麼都可以": {
"zh-Hans": "做什么都可以",
"en": "Anything goes",
"ja": "何でもあり",
"ko": "뭐든 좋아요",
"id": "Apa saja boleh"
},
"這是一份很有個性的大阪燒": {
"zh-Hans": "这是一份很有个性的大阪烧",
"en": "A pancake with real personality",
"ja": "個性たっぷりの一枚",
"ko": "개성 넘치는 한 장",
"id": "Okonomiyaki yang penuh karakter"
},
"每一口都是你的風格": {
"zh-Hans": "每一口都是你的风格",
"en": "Your style in every bite",
"ja": "一口ごとにあなたらしさ",
"ko": "한 입마다 당신 스타일",
"id": "Setiap gigitan bergaya kamu"
},
"雖然有點怪，但是很好吃": {
"zh-Hans": "虽然有点怪，但是很好吃",
"en": "A bit odd, but delicious",
"ja": "ちょっと変だけど、おいしい",
"ko": "좀 이상하지만 맛있어요",
"id": "Agak aneh, tapi enak"
},
"碗快裝不下了…你確定？": {
"zh-Hans": "碗快装不下了…你确定？",
"en": "The bowl is almost full… sure?",
"ja": "ボウルがもう限界…本当に？",
"ko": "그릇이 넘치겠어요… 정말요?",
"id": "Mangkuknya hampir penuh… yakin?"
},
"爆滿啦！": {
"zh-Hans": "爆满啦！",
"en": "Overflow!",
"ja": "大あふれ！",
"ko": "터졌다!",
"id": "Luber!"
},
"老闆": {
"zh-Hans": "老板",
"en": "Chef",
"ja": "店主",
"ko": "사장님",
"id": "Koki"
},
"硬著頭皮端出去 →": {
"zh-Hans": "硬着头皮端出去 →",
"en": "Serve it anyway →",
"ja": "開き直って出す →",
"ko": "눈 딱 감고 내기 →",
"id": "Sajikan saja →"
},
"料爆滿，沒煎就端出來": {
"zh-Hans": "料爆满，没煎就端出来",
"en": "Overflowed, served uncooked",
"ja": "具があふれて焼かずに提供",
"ko": "재료 폭발, 굽지도 않고 냄",
"id": "Luber, disajikan mentah"
},
"上次那座料山…我還在消化": {
"zh-Hans": "上次那座料山…我还在消化",
"en": "That topping mountain… I'm still digesting it",
"ja": "この前の具の山…まだ消化中です",
"ko": "지난번 재료 산… 아직 소화 중이에요",
"id": "Gunung isian kemarin… masih kucerna"
},
"今天不要再堆一座山了喔": {
"zh-Hans": "今天不要再堆一座山了哦",
"en": "No mountains today, please",
"ja": "今日は山にしないでくださいね",
"ko": "오늘은 산 쌓지 마세요",
"id": "Hari ini jangan bikin gunung lagi ya"
},
"老闆，我點的不是生菜沙拉吧？": {
"zh-Hans": "老板，我点的不是生菜沙拉吧？",
"en": "Chef, I didn't order a salad, did I?",
"ja": "店主、サラダは頼んでませんよね？",
"ko": "사장님, 저 샐러드 시킨 거 아니죠?",
"id": "Koki, aku nggak pesan salad, kan?"
},
"整座山都是炸麵衣？！": {
"zh-Hans": "整座山都是炸面衣？！",
"en": "A whole mountain of tempura crumbs?!",
"ja": "天かすの山！？",
"ko": "튀김 부스러기로 산을?!",
"id": "Segunung remah tempura?!"
},
"好紅！光看我就在流口水了": {
"zh-Hans": "好红！光看我就在流口水了",
"en": "So red! My mouth waters just looking",
"ja": "真っ赤！見るだけでよだれが",
"ko": "새빨개! 보기만 해도 침 나와",
"id": "Merah banget! Lihat saja sudah ngiler"
},
"我是來吃大阪燒還是來吃蔥的？": {
"zh-Hans": "我是来吃大阪烧还是来吃葱的？",
"en": "Is this okonomiyaki or a pile of scallions?",
"ja": "お好み焼き？それともネギを食べに来た？",
"ko": "오코노미야키야, 파 먹으러 온 거야?",
"id": "Ini okonomiyaki atau makan daun bawang?"
},
"這是大阪燒？這是蝦子的聚會吧！": {
"zh-Hans": "这是大阪烧？这是虾子的聚会吧！",
"en": "Okonomiyaki? This is a shrimp convention!",
"ja": "お好み焼き？エビの集会でしょ！",
"ko": "오코노미야키? 새우 정모잖아!",
"id": "Okonomiyaki? Ini reuni udang!"
},
"這麼多圈圈，魷魚全家都到了嗎？": {
"zh-Hans": "这么多圈圈，鱿鱼全家都到了吗？",
"en": "So many rings. Is the whole squid family here?",
"ja": "輪っかだらけ、イカ一家勢ぞろい？",
"ko": "링이 잔뜩, 오징어 가족 다 모였나?",
"id": "Banyak cincin, sekeluarga cumi datang?"
},
"章魚燒店走錯棚了喔？": {
"zh-Hans": "章鱼烧店走错棚了哦？",
"en": "Did a takoyaki stall wander in?",
"ja": "たこ焼き屋と間違えた？",
"ko": "타코야키 가게 잘못 온 거 아니야?",
"id": "Salah masuk dari kedai takoyaki ya?"
},
"這是爆米花的前身嗎！": {
"zh-Hans": "这是爆米花的前身吗！",
"en": "Is this popcorn before popping?!",
"ja": "ポップコーンになる前！？",
"ko": "이거 팝콘 되기 전이야?!",
"id": "Ini cikal bakal popcorn?!"
},
"起司多到我看不見盤子了！": {
"zh-Hans": "起司多到我看不见盘子了！",
"en": "So much cheese I can't see the plate!",
"ja": "チーズで皿が見えない！",
"ko": "치즈 때문에 접시가 안 보여!",
"id": "Kejunya sampai piringnya hilang!"
},
"這麼多麻糬，我要嚼到打烊嗎？": {
"zh-Hans": "这么多麻糬，我要嚼到打烊吗？",
"en": "All that mochi, do I chew until closing?",
"ja": "お餅こんなに、閉店まで噛むの？",
"ko": "떡이 이만큼, 문 닫을 때까지 씹어?",
"id": "Mochi sebanyak ini, kunyah sampai tutup?"
},
"光用看的舌頭就麻了！": {
"zh-Hans": "光用看的舌头就麻了！",
"en": "My tongue tingles just looking!",
"ja": "見るだけで舌がしびれる！",
"ko": "보기만 해도 혀가 얼얼해!",
"id": "Lihat saja lidahku sudah kebas!"
},
"明太子不用錢嗎？！": {
"zh-Hans": "明太子不用钱吗？！",
"en": "Is the mentaiko free?!",
"ja": "明太子はタダなの！？",
"ko": "명란은 공짜야?!",
"id": "Mentaikonya gratis ya?!"
},
"麵糊表示：我只是個陪襯": {
"zh-Hans": "面糊表示：我只是个陪衬",
"en": "Batter says: I'm just an extra",
"ja": "生地「私はただの脇役です」",
"ko": "반죽: 저는 그냥 들러리예요",
"id": "Adonan bilang: aku cuma figuran"
},
"我也不知道它怎麼長成這樣的…": {
"zh-Hans": "我也不知道它怎么长成这样的…",
"en": "No idea how it ended up like this…",
"ja": "どうしてこうなったのか…",
"ko": "저도 왜 이렇게 됐는지…",
"id": "Aku juga nggak tahu kok jadi begini…"
},
"份量滿分，形狀請不要問": {
"zh-Hans": "分量满分，形状请不要问",
"en": "Full marks for size. Don't ask about shape",
"ja": "量は満点、形は聞かないで",
"ko": "양은 만점, 모양은 묻지 마세요",
"id": "Porsi sempurna, bentuk jangan ditanya"
},
"碗比我先放棄了": {
"zh-Hans": "碗比我先放弃了",
"en": "The bowl gave up before I did",
"ja": "ボウルが先に降参した",
"ko": "그릇이 먼저 포기했어요",
"id": "Mangkuknya menyerah duluan"
},
"這份叫做誠意！": {
"zh-Hans": "这份叫做诚意！",
"en": "This is what you call generosity!",
"ja": "これが誠意ってやつ！",
"ko": "이게 바로 정성!",
"id": "Ini namanya ketulusan!"
},
"我是開大阪燒店，不是開菜園啊": {
"zh-Hans": "我是开大阪烧店，不是开菜园啊",
"en": "I run a griddle, not a vegetable farm",
"ja": "うちは畑じゃないんだけど",
"ko": "우리 가게는 밭이 아닌데",
"id": "Aku buka kedai, bukan kebun sayur"
},
"天かす整包倒完了…": {
"zh-Hans": "天かす整包倒完了…",
"en": "There goes the whole bag of crumbs…",
"ja": "天かす一袋なくなった…",
"ko": "튀김 부스러기 한 봉지 끝…",
"id": "Sekantong remah habis…"
},
"紅薑比麵糊還多，好紅啊": {
"zh-Hans": "红姜比面糊还多，好红啊",
"en": "More pickled ginger than batter. So red",
"ja": "生地より紅しょうが、真っ赤だ",
"ko": "반죽보다 생강이 많네, 새빨개",
"id": "Jahenya lebih banyak dari adonan"
},
"今天的蔥，一次用完了": {
"zh-Hans": "今天的葱，一次用完了",
"en": "That was all of today's scallions",
"ja": "今日のネギ、使い切った",
"ko": "오늘 쓸 파를 다 썼네",
"id": "Daun bawang hari ini habis sekaligus"
},
"這不是大阪燒，是蝦子的聚會": {
"zh-Hans": "这不是大阪烧，是虾子的聚会",
"en": "Not okonomiyaki. A shrimp convention",
"ja": "お好み焼きじゃなくてエビの集会だ",
"ko": "오코노미야키가 아니라 새우 정모네",
"id": "Bukan okonomiyaki, ini reuni udang"
},
"魷魚全家都到齊了": {
"zh-Hans": "鱿鱼全家都到齐了",
"en": "The whole squid family showed up",
"ja": "イカ一家、全員集合",
"ko": "오징어 가족 전원 집합",
"id": "Sekeluarga cumi lengkap"
},
"章魚燒店看到會哭": {
"zh-Hans": "章鱼烧店看到会哭",
"en": "A takoyaki stall would cry",
"ja": "たこ焼き屋が泣くぞ",
"ko": "타코야키 가게가 울겠다",
"id": "Kedai takoyaki bisa nangis"
},
"再加熱就要變爆米花了": {
"zh-Hans": "再加热就要变爆米花了",
"en": "One more bit of heat and it's popcorn",
"ja": "火を入れたらポップコーンだ",
"ko": "불 올리면 팝콘 되겠다",
"id": "Dipanaskan jadi popcorn"
},
"起司的本月預算沒了": {
"zh-Hans": "起司的本月预算没了",
"en": "There goes this month's cheese budget",
"ja": "今月のチーズ代が消えた",
"ko": "이번 달 치즈 예산 끝",
"id": "Anggaran keju bulan ini ludes"
},
"這一份要嚼到打烊": {
"zh-Hans": "这一份要嚼到打烊",
"en": "You'd be chewing this until closing",
"ja": "閉店まで噛むことになる",
"ko": "문 닫을 때까지 씹어야겠네",
"id": "Ngunyahnya sampai tutup"
},
"整間店都是泡菜味了": {
"zh-Hans": "整间店都是泡菜味了",
"en": "The whole shop smells of kimchi",
"ja": "店中キムチの匂いだ",
"ko": "가게가 온통 김치 냄새",
"id": "Sekedai bau kimchi"
},
"明太子很貴耶…": {
"zh-Hans": "明太子很贵耶…",
"en": "Mentaiko isn't cheap…",
"ja": "明太子、高いんだぞ…",
"ko": "명란 비싼데…",
"id": "Mentaiko itu mahal…"
},
"麵糊呢？麵糊去哪了？": {
"zh-Hans": "面糊呢？面糊去哪了？",
"en": "Where's the batter gone?",
"ja": "生地はどこ行った？",
"ko": "반죽은 어디 갔지?",
"id": "Adonannya ke mana?"
},
"畫面出了問題": {
"zh-Hans": "画面出了问题",
"en": "Something went wrong",
"ja": "画面に問題が起きました",
"ko": "화면에 문제가 생겼어요",
"id": "Layarnya bermasalah"
},
"這一份要重新做": {
"zh-Hans": "这一份要重新做",
"en": "This one has to be made again",
"ja": "この一枚は作り直しです",
"ko": "이번 것은 다시 만들어야 해요",
"id": "Yang ini harus dibuat ulang"
},
"重新開始": {
"zh-Hans": "重新开始",
"en": "Restart",
"ja": "やり直す",
"ko": "다시 시작",
"id": "Mulai ulang"
}
};
