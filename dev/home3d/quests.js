/* 我的島的小故事（2026/12/23 作者同意；共 12 個，互相牽連）。
   最高原則（作者原話的意思）：這座島是讓人放鬆的，玩家不解任務也沒關係。
   - 不跳通知、沒有紅點、沒有期限、沒有「還剩幾個」；沒解也不會少掉任何原本能玩的東西
   - 棧橋壞的是另外加的「貨船段」，釣魚、撿貝殼照舊；劇情人物就站在島上，想聊才聊
   - 想回頭看聽過什麼：🎒 背包 →「📖 島日記」，只寫已經碰到的事
   資料：D.q = { s:{故事:進度數字}, f:{看過／撿到的東西} }，數字只增不減；兩台裝置合併取大的（index.html homeLifeMerge）。
   牽連：pier → candy、lamp、parcel、board；lamp＋letter → 晚上麗子上山 → song、map → feast；foot ⇄ hat；feast 來的人看你幫過誰。 */
import { Group, Mesh, PlaneGeometry, CircleGeometry, MeshBasicMaterial, Sprite, SpriteMaterial, AdditiveBlending, Points, PointsMaterial, BufferGeometry, Float32BufferAttribute, InstancedMesh, Matrix4, Quaternion, Vector3, Euler, Color } from 'three';
import * as P3 from './qprops.js';
import { WALKERS } from './walkers.js';
import { NPCS } from '../town3d/npcs.js';
import { sitOn2D, sitTick } from './guests.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ARM = P3.ARM, TOP = .31;
/* 地點 */
const LAMPS = [[-9.6, -89.5], [-14.6, -105], [-14, -122], [-20.4, -121]], STONE = [47.6, -169.6], SIGN = [-1.6, -76.2], LETTER = [-49.5, 38.2], PLOT = [-42.4, 5], KID = [-31.6, 24.6], FEAST = [62, -187.4], SONG = [-31, 37.6];
const TENT = { shota: [-64.9, 28.9], ren: [-69.6, 26.2] };
/* 三張老照片：站的地方、朝哪裡看 */
const SHOTS = [{ k: 'p1', at: [59.6, 2], to: [66, 2], n: '海邊的鳥居' }, { k: 'p2', at: [-53.4, 36.4], to: [-66, 29], n: '沙灘的帳篷' }, { k: 'p3', at: [-16.6, -115.6], to: [-18, -123], n: '山頂的燈', night: 1 }];
export const shotSrc = i => `img/q-photo-${i + 1}.webp`;

/* 誰：spr＝常客（NPCS）、w＝路人的圖 */
const WHO = {
  taizo: { spr: 'taizo', n: '大造' }, chiyo: { spr: 'chiyo', n: '千代' }, prof: { spr: 'soichiro', n: '宗一郎' }, reiko: { spr: 'reiko', n: '麗子' }, naka: { spr: 'nakamura', n: '課長' }, ren: { spr: 'ren', n: '蓮' }, shota: { spr: 'mob4', n: '翔太', role: '第一次自己露營', img: 'img/q-shota-a3338b36.webp' }, yong: { spr: 'mob5', n: '阿勇' },
  kid: { w: 'w10', n: '小光', role: '追著帽子跑的人', img: 'img/q-kid-fd4dbb16.webp' }, gard: { w: 'w12', n: '園丁', role: '照顧島上的花' }, angl: { w: 'w07', n: '釣客大叔', role: '釣過「這～麼大的」' }, trav: { w: 'w13', n: '旅行的小姐', role: '帶著三張老照片' }, post: { w: 'w11', n: '送貨員', role: '第一次來這座島' },
};
const DOORN = { chiyo: '千代', hinata: '日向', taizo: '大造', misaki: '美咲', kazuo: '和夫', riko: '莉子', ren: '蓮' };
const BOX = [['木盒', '貼著耳朵聽：滴答、滴答。紙條寫著「慢五秒，請修到準」', 'kazuo'], ['保冷箱', '冰冰的。貼紙寫著「拍照前不准讓它融化！！」', 'riko'], ['大麻袋', '一整袋毛豆。備註欄寫著「月底吃的」', 'hinata']];

/* C：{ scene, camera, me, npcs, H, WL, D, save, S, hour, findPath, blocked, mkPerson, walk, card, closeCard, right, toast, sitOn, seats, notice, lampSpots, regrid, resync, nodes, ctex, GLOW, FONT, myName, mobile, doors, loadUrl } */
export function makeQuests(C) {
  const { scene, me, npcs, H, WL, D, S, ctex, FONT, GLOW } = C, q = D.q || (D.q = {}); q.s = q.s || {}; q.f = q.f || {};
  const s = k => q.s[k] || 0, f = k => !!q.f[k];
  let dirty = true;
  const set = (k, n) => { if (s(k) >= n) return; q.s[k] = n; dirty = true; C.save(); };
  const flag = k => { if (f(k)) return; q.f[k] = 1; dirty = true; C.save(); };
  const night = () => { const h = C.hour(); return h >= 18.9 || h < 4.6; }, late = () => { const h = C.hour(); return h >= 20.9 || h < 4.6; }, dusk = () => { const h = C.hour(); return h >= 16.4 && h < 19.3; }, evening = () => { const h = C.hour(); return h >= 17 && h < 23; };
  const dMe = (x, z) => Math.hypot(me.x - x, me.z - z);
  /* 站的位置跟著房子、布告欄走，不寫死座標：房子搬家（2026/12/26 擴島）後人還站在舊家門口過 */
  const byHome = (id, x, z) => { const d = C.doors && C.doors().find(q => q.h && q.h.npc === id); return d ? [d.h.x + 2.4, d.h.z + (d.h.f === 2 ? -5.5 : 5.5)] : [x, z]; };
  const byBoard = (dx, dz) => { const p = C.notice && C.notice.position; return [(p ? p.x : 4.6) + dx, (p ? p.z : -4.6) + dz]; };
  const give = (k, n) => { try { const h = D.home; if (!h) return; h.inv = h.inv || {}; h.inv[k] = (h.inv[k] || 0) + 1; C.save(); C.toast(`收到「${n}」，可以擺在家裡`); } catch (_) { } };

  /* ═════════ 台詞 ═════════ 一行＝[誰, 說什麼]；字串＝旁白；{c:[[選項, 接下來]…]}；{img}；函式＝做一件事（可回傳要接著演的） */
  const I = 'me', N = null;
  const LINES = {
    taizo() {
      const p = s('pier');
      if (p === 5) return [[I, '大造爺爺，棧橋是阿勇弄壞的……他是想把它修好。'], ['taizo', '……我知道。'], [I, '你知道？！'], ['taizo', '那種釘法全島只有他。每一根都往右邊歪。'], ['taizo', '叫我一聲不就好了。我又不會罵人。'], () => set('pier', 6), ['taizo', '走。叫他把工具帶著。']];
      if (p === 6) return [['taizo', '年輕人，你也來搭把手。'], ['yong', '我、我這次會釘直的……'], ['taizo', '歪了也沒關係，歪了再釘一根。']];
      if (p < 5) return [['taizo', '木頭又沒來。三天了。'], ['taizo', '山上那幾盞燈都歪了，沒木頭，我連榔頭都不想拿。'], [I, '貨船沒來嗎？'], () => set('pier', 1), ['taizo', '來是來了，停在外面靠不了岸。……你去棧橋看看就知道。']];
      if (s('lamp') === 0) return [['taizo', '木頭來了。聞聞看，杉木，好味道。'], ['taizo', '雲上丘的四盞燈我想扶正。我一個人，手不夠。'], () => set('lamp', 1), ['taizo', '不急。我先慢慢走上去，你散步散到了，就幫我扶一下。']];
      if (s('lamp') === 1) return [['taizo', '山路上兩盞，山頂兩盞。'], ['taizo', '木頭會動，跟人一樣。歪了扶一把就好，不用罵它。']];
      return [['taizo', '晚上燈亮的時候再上來看看。'], ['taizo', '……我說的是你。那個走三步就要停一步的教授，也叫他來。']];
    },
    yong() {
      const p = s('pier');
      if (p < 4) return [['yong', '哇！……你、你沒看到我。'], ['yong', '我馬上就走。馬上。'], '（他沒有要走的意思）'];
      if (p === 4) return [[I, '阿勇。'], ['yong', '……是棧橋的事，對不對。'], ['yong', '我只是看到有一塊鬆鬆的，想偷偷鎖緊，給大家一個驚喜。'], ['yong', '鎖緊一塊，隔壁就翹起來。我鎖隔壁，然後整排都……'], ['yong', '三天了，我每天睡覺前都會聽到「啪」那一聲。'], '（你把工具箱還給他）', ['yong', '大造先生一定會罵死我。'], [I, '一起去跟他說？'], () => set('pier', 5), ['yong', '你、你先去。你講完，我再出現。']];
      if (p === 5) return [['yong', '你去了嗎？他有沒有很兇？'], ['yong', '……不要告訴我。先不要。']];
      if (p === 6) return [['yong', '（深呼吸）好。這次先敲敲看聲音，再鎖。'], ['taizo', '嗯。學得滿快。']];
      if (s('board') === 0) return [['yong', '廣場的布告欄歪了，大造先生叫我修。'], ['yong', '我說「馬上好」，然後在這裡站了一個小時。'], { c: [
        ['最後那根釘子是直的', [['yong', '……欸？'], ['yong', '對欸。棧橋最後那一根，是我釘的，是直的！'], () => set('board', 1), ['yong', '好。你幫我扶著。']]],
        ['弄壞了也沒關係啦', [['yong', '你這樣說我更緊張了！'], '（他吸了一口氣，把袖子捲起來）', () => set('board', 1), ['yong', '……不過謝啦。你幫我扶著。']]],
        ['那我來修好了', [['yong', '不行！'], ['yong', '……欸。我剛剛是不是很自然就說不行了？'], () => set('board', 1), ['yong', '那、那就我來。你幫我扶著。']]]] }];
      if (s('board') === 1) return [['yong', '扶好喔。……你有扶好嗎？']];
      return [['yong', '布告欄不會掉啦。'], ['yong', '……這次沒有「大概」。']];
    },
    chiyo() {
      if (s('pier') < 7) return [['chiyo', '哎呀，口袋空了。奶奶的口袋，好多年沒空過了。'], ['chiyo', '我訂了一箱檸檬糖，在船上。船呢，在海上。'], () => set('pier', 1), ['chiyo', '沒關係，糖不會跑，慢慢等。']];
      if (s('candy') === 0) return [['chiyo', '糖到了！來，手伸出來。'], '（酸酸甜甜的，檸檬口味）', ['chiyo', '另外兩顆，你散步的時候遇到課長和蓮，幫我給他們。'], () => set('candy', 1), ['chiyo', '他們三天沒講話了。嘴巴裡有甜的，話就會出來。']];
      if (s('candy') < 3) return [['chiyo', '課長先，再來是蓮。大人比較難開口。']];
      return [['chiyo', '你看，兩個人都坐在那裡，也沒講什麼。'], ['chiyo', '沒講什麼，才是和好了。來，再一顆。']];
    },
    prof() {
      const l = s('letter');
      if (l === 3) return [[I, '教授，她回信了。'], '（他拆信的手在抖）', ['prof', '「教授，你走在我後面三步，走了十一年。」'], ['prof', '「下次，走旁邊。」'], '（他把那一行讀了三遍）', ['prof', '……背面還畫了東西。這是地圖？'], () => { set('letter', 4); }, { map: 1 }, ['prof', '這個你拿著吧。我、我得去買一雙走得快一點的鞋。']];
      if (l === 2) return [['prof', '不急，不急。我在這裡看荷花就好。'], '（他一直在看山的方向）'];
      if (l === 1) return [[I, '這封信是你的嗎？掉在西邊的沙灘上。'], ['prof', '……是從船上吹下來的吧。字都糊了。也好，也好。'], [I, '收件人還看得到：白鳥麗子。'], ['prof', '！！'], ['prof', '……她以前晚上都會去雲上丘看燈。燈歪了以後，就不去了。'], () => set('letter', 2), ['prof', '哪天燈亮了、你剛好遇到她，能不能幫我交給她？我……我在這裡等就好。']];
      if (l >= 4) return [['prof', '一步、兩步……原來走在旁邊，月亮也看得比較清楚。']];
      return [['prof', '郵差今天……啊，沒有，我不是在等什麼。'], ['prof', '只是託船寄了一封信。三天了，沒有回音。'], [I, '寄給誰？'], () => set('pier', 1), ['prof', '學、學術上的信。']];
    },
    naka() {
      const c = s('candy');
      if (c === 1) { const ask = { c: [
        ['他說你很兇', [['naka', '……我知道。'], '（他把糖果紙折得很小、很小）', ['naka', '你剛剛說的，再說一次別的。'], () => [ask]]],
        ['他的報告，你其實覺得不錯吧', [['naka', '你、你怎麼知道。'], ['naka', '……格式很漂亮。比我以前寫的好。'], ['naka', '這句話我練了三天，看到他就變成「重寫」。'], () => set('candy', 2), ['naka', '你先幫我跟他說一聲。我……我等一下自己再說一次。']]],
        ['他躲在帳篷後面哭', [['naka', '什麼？！'], '（他已經衝出去三步，又走回來）', ['naka', '……你騙我的吧。'], () => [ask]]]] };
        return [[I, '千代奶奶給你的糖。'], ['naka', '……檸檬口味。'], ['naka', '蓮呢？……我沒有在問。'], ask]; }
      if (c === 2) return [['naka', '格式很漂亮。格式、很漂亮。'], '（他在練習）'];
      if (c >= 3) return [['naka', '今天不談工作。'], ['ren', '課長，報告我明天……'], ['naka', '今天不談工作。'], '（兩個人都笑了一下，很小）'];
      return [['naka', '……蓮那小子，中午又不見了。'], ['naka', '一定又躲在西邊沙灘的帳篷，還跟搭帳篷的翔太訂什麼暗號。'], ['naka', '「蔥雞肉串，多一支」。喊那麼大聲，整個廣場都聽得到。'], () => flag('pw'), ['naka', '我沒有在找他。我是路過。']];
    },
    ren() {
      const c = s('candy');
      if (c === 2) { const ask = { c: [
        ['他說你的格式很漂亮', [['ren', '……格式？'], ['ren', '他有看到格式！！那個我調了兩個小時！'], () => { set('candy', 3); }, ['ren', '糖給我。我、我去廣場一下。']]],
        ['他要你重寫', ['（蓮鑽進帳篷，把拉鍊拉上了）', ['ren', '（裡面傳來聲音）我不在。'], [I, '……開玩笑的。'], () => [ask]]],
        ['他買了蔥雞肉串', [['ren', '……幾支？'], ['ren', '不對，這是陷阱。'], () => [ask]]]] };
        return [[I, '千代奶奶的糖。還有，課長要我傳話。'], ['ren', '我先走了。'], [I, '等一下啦。'], ask]; }
      if (c >= 3) return [['ren', '今天的蔥雞肉串，課長請客。'], ['ren', '他自己說的。我有錄……沒有，我記得很清楚。']];
      return [['ren', '噓——課長在附近嗎？'], ['ren', '我只是想安靜十分鐘。糖也好、肉串也好，什麼都好。'], ['ren', '對了，帳篷那個翔太，好像藏了很重的東西。走路「哐啷哐啷」的。']];
    },
    shota() {
      const p = s('pier');
      if (p >= 4) return [['shota', '晚上把手電筒關掉，石頭會把帳篷照成綠色的。'], ['shota', '超酷。你也可以進來看。暗號還是一樣。']];
      const truth = [[I, '是這個嗎？'], ['shota', '哇——！真的會發光！'], ['shota', '……我答應過不能講的。'], ['shota', '可是你走那麼遠幫我拿。'], ['shota', '是阿勇哥。他想偷偷把棧橋修好，給大家驚喜。'], ['shota', '結果越修越壞、越修越壞，然後就……啪。'], ['shota', '他叫我保管工具，說他沒臉拿。'], () => set('pier', 4), ['shota', '他躲在居酒屋旁邊的巷子。不要說是我講的喔。']];
      if (p >= 2) return f('stone') ? truth : [['shota', '找到了嗎？北邊樹林，路走到底就看得到喔。'], ['shota', '……沒有也沒關係啦。那邊真的滿暗的。']];
      const ok = [['shota', '通過！'], [I, '你後面那個是……工具箱？'], ['shota', '不是。是野餐盒。'], [I, '野餐盒裡為什麼有鋸子？'], ['shota', '……切麵包的。'], [I, '麵包呢？'], ['shota', '……'], ...(f('stone') ? truth : [['shota', '好啦！你幫我拿會發光的石頭，我就告訴你。'], ['shota', '在北邊樹林最裡面。我自己也可以去，只是……那邊有點暗。'], () => set('pier', 2), ['shota', '你有空再去就好。我又沒有很急。']])];
      const ask = { c: [...(f('pw') ? [['蔥雞肉串，多一支', ok]] : []), ['芝麻開門', [['shota', '那個暗號太舊了，我阿公在用的。'], () => [ask]]], ['我只是路過', [['shota', '路過的更要講暗號。'], () => [ask]]], ['先走開', []]] };
      return [['shota', '站住！暗號！'], ask];
    },
    reiko(p) {
      if (p && p.singing) { return s('song') ? [['reiko', '又來聽？坐吧。浪的節拍，今天剛剛好。']] : ['（有人在唱歌。很輕，像是怕吵醒海）', ['reiko', '……哎呀，被聽到了。'], ['reiko', '好久沒在人前唱了。我都唱給浪聽，浪不會鼓掌，也不會先走。'], { c: [['很好聽', [['reiko', '嘴真甜。跟誰學的。'], () => sung()]], ['我會幫你保密', [['reiko', '好孩子。'], () => sung()]]] }]; }
      if (s('letter') === 2) return [['reiko', '燈亮了呢。我就想，今晚該上來走走。'], [I, '有你的信。從海裡來的。'], '（她看著糊掉的字，笑了很久）', ['reiko', '「麗子小姐，今晚的月色……」後面全化開了。'], ['reiko', '十一年，他終於寫了，還掉到海裡。這個人真是的。'], () => set('letter', 3), ['reiko', '幫我帶這張回去吧，親愛的。不用跑，慢慢走。']];
      return [['reiko', '這裡的燈，比較暖。'], ['reiko', '一個人看也好，兩個人看也好。']];
    },
    kid() {
      if (s('hat') >= 2) return s('foot') >= 3 ? [['kid', '園丁大哥說，花開了要第一個叫我來看！']] : [['kid', '園丁大哥人很好耶。他說花自己會站起來。']];
      if (f('hat')) return [[I, '是這頂嗎？'], ['kid', '！！！在哪裡找到的？！'], [I, '掛在山路的路牌上。'], ['kid', '它自己去爬山了耶。'], '（他把帽子戴好，又摸了一下，確定它還在）', ['kid', '……那個，我追帽子的時候，踩到園丁大哥的花。'], () => { set('hat', 2); give('v_castle', '小光堆的沙堡'); }, ['kid', '我想去跟他說對不起。你走前面，好不好？']];
      return [['kid', '我的黃帽子被風吹走了……'], ['kid', '往山那邊飛。我追了好遠，後來就看不到了。'], () => set('hat', 1), ['kid', '你散步的時候，可以幫我看一下樹上嗎？']];
    },
    gard() {
      if (s('foot') >= 3) return [['gard', '你看，站起來了。'], ['gard', '花跟人一樣，被踩一下，會長得更用力。']];
      if (s('hat') >= 2) return s('foot') === 2 ? [['gard', '挖個洞，輕輕扶進去就好。']] : [['kid', '對不起……我在追帽子。'], ['gard', '追到了嗎？'], ['kid', '追到了。'], ['gard', '那就好。'], () => set('foot', 2), ['gard', '來，一起種回去。花自己會站起來。']];
      return [['gard', '昨天才開的花，倒了三棵。'], ['gard', '不是風。你看，有腳印，急急忙忙的，往沙灘那邊去了。'], () => set('foot', 1), ['gard', '我沒有要罵人。就是想知道，他有沒有跌倒。']];
    },
    angl() {
      const p = s('fish');
      if (p >= 3) return [['angl', '（他把手張開，你也把手張開）'], ['angl', '……對，就是這～～～麼大。']];
      if (p === 2) return [[I, '我看到了。這～～～～麼大。'], ['angl', '！！對吧！！'], '（他轉過去，假裝在看浮標）', ['angl', '好久了。第一次有人跟我一樣，把手張這麼開。'], () => { set('fish', 3); give('v_flag', '大漁旗'); }, ['angl', '這面旗子給你。我一直留著，要給看過的人。']];
      return [['angl', '我跟你說，我釣過這～～麼大的。'], '（他把手張開。又張開一點。又張開一點）', ['angl', '沒人信。我老婆也不信。'], ['angl', '傍晚牠會從棧橋最前面游過去。每次我一喊人，牠就走了。'], () => set('fish', 1), ['angl', '算啦。海這麼好看，沒看到魚也不虧。']];
    },
    trav() {
      if (s('photo') >= 2) return [['trav', '我多訂了三天船票。'], ['trav', '阿嬤說過「下次再來」。我想，這次先不要急著走。']];
      if (s('photo') === 1) { const left = SHOTS.filter(x => !f(x.k)); if (left.length) return [['trav', left.length === 3 ? '不急，你剛好散步到再說就好。' : '你找到了！真的一模一樣……'], { imgs: 1 }];
        return [[I, '三個地方都找到了。'], ['trav', '原來她站在這裡啊。'], ['trav', '第三張是晚上，燈亮著。她說過，有人在那盞燈下跟她說「下次再來」。'], ['trav', '她一直沒來成。'], () => { set('photo', 2); }, ['trav', '……我替她來了。']]; }
      return [['trav', '不好意思，你是這裡的人嗎？'], ['trav', '我阿嬤年輕的時候來過這座島，留下三張照片。背面沒寫是哪裡。'], () => set('photo', 1), { imgs: 1 }, ['trav', '你散步的時候要是覺得「咦，好像這裡」，再跟我說就好。']];
    },
    post() {
      const p = s('parcel'), left = BOX.filter((b, i) => !f('k' + i));
      if (p >= 2) return [['post', '這座島的門牌我都記起來了。'], ['post', '不是背號碼，是背人。']];
      if (p === 1) return left.length ? [['post', '不急不急，拿去問問看就好。'], ...left.map(b => `【${b[0]}】${b[1]}`)] : [[I, '三箱都送到了。'], ['post', '你怎麼知道是誰的？！'], [I, '就……平常會聊天。'], () => { set('parcel', 2); give('v_turtle', '海龜擺飾'); }, ['post', '……我也要多聊天。這個給你，船上帶來的。']];
      return [['post', '船終於靠岸了！可是這三箱的字，被海水泡糊了。'], ['post', '問人又不好意思，好像我很不專業……'], ...BOX.map(b => `【${b[0]}】${b[1]}`), () => set('parcel', 1), ['post', '你跟大家比較熟。經過誰家門口的時候，幫我問一下好嗎？']];
    },
  };
  const sung = () => { set('song', 1); return [['reiko', '哪天大家剛好都在，剛好有一盞燈……'], ['reiko', '我就再唱一首。']]; };

  /* ═════════ 對話卡 ═════════ */
  let T = null;
  const portrait = id => { const w = WHO[id]; return w && w.img ? w.img : w ? (w.spr ? C.walk[w.spr] : (WALKERS.find(x => x.id === w.w) || {}).src) : ''; };
  const roleOf = id => { const w = WHO[id]; if (!w) return ''; if (w.role) return w.role; const d = NPCS.find(n => n.spr === w.spr); return d ? d.role : ''; };
  const fullName = id => { const w = WHO[id]; const d = w && w.spr && NPCS.find(n => n.spr === w.spr); return d && !w.img ? d.name : w ? w.n : ''; };
  function say(p, script, id) { C.closeCard(); T = { p, id, st: script.slice() }; if (p) { S.talk = p; p.state = 'talk'; } next(); }
  function next() { while (T) { const x = T.st.shift(); if (x === undefined) { C.closeCard(); return; } if (typeof x === 'function') { const r = x(); if (Array.isArray(r) && T) T.st.unshift(...r); continue; } T.cur = x; draw(x); return; } }
  const photoRow = () => `<div class="qph">${SHOTS.map((x, i) => `<span class="${f(x.k) ? 'ok' : ''}"><img src="${shotSrc(i)}" alt="老照片 ${i + 1}">${f(x.k) ? '<b>找到了</b>' : ''}</span>`).join('')}</div>`;
  function draw(x) {
    let who = '', text = '', btn = `<button class="h3n" type="button" data-i3="q" data-k="next">${T.st.some(y => typeof y !== 'function') ? '嗯嗯 ›' : '好'}</button>`, av = '', role = '';
    if (typeof x === 'string') text = `<span class="qnar">${esc(x)}</span>`;
    else if (Array.isArray(x)) { if (x[0] === 'me') who = C.myName; else { who = fullName(x[0]); role = roleOf(x[0]); av = `<div class="h3av" style="background-image:url('${portrait(x[0])}')"></div>`; } text = '「' + esc(x[1]).replace(/「/g, '『').replace(/」/g, '』') + '」'; }
    else if (x.imgs) text = photoRow();
    else if (x.map) text = `<img class="qmap" src="${mapUrl()}" alt="信背面的地圖">`;
    else if (x.c) { text = '<span class="qnar">要說什麼？</span>'; btn = (x.o || (x.o = x.c.map((_, i) => i).sort(() => Math.random() - .5).sort((a, b) => (x.c[a][1].length ? 0 : 1) - (x.c[b][1].length ? 0 : 1)))).map(i => [x.c[i], i]).map(([o, i]) => `<button class="h3n alt qopt" type="button" data-i3="q" data-k="${i}">${esc(o[0])}</button>`).join(''); }
    C.card.innerHTML = `<div class="h3h">${who ? `${av}<div class="h3nm"><b>${esc(who)}</b><small>${esc(role)}</small></div>` : `<p class="h3t qtop">${text}</p>`}<button class="h3x" type="button" data-i3="close" aria-label="關閉">×</button></div>${who ? `<p class="h3t">${text}</p>` : ''}<div class="h3bt">${btn}</div>`;
    C.card.classList.toggle('r', T.p ? C.right(T.p) : false); C.card.classList.add('on', 'qcard');
    if (T.p && Array.isArray(x) && x[0] !== 'me') { const a = act[x[0]]; if (a) { a.nod = .9; } }
  }
  function click(k) { if (!T) return; if (k !== 'next' && T.cur && T.cur.c) { const o = T.cur.c[+k]; if (!o) return; T.st = o[1].concat(T.st); } next(); }
  function closed() { T = null; C.card.classList.remove('qcard'); }

  /* 麗子畫的地圖：林道走到底，往海的方向，兩塊大石頭中間 */
  let mapU = '';
  function mapUrl() {
    if (mapU) return mapU; const c = document.createElement('canvas'); c.width = 520; c.height = 340; const x = c.getContext('2d'); x.fillStyle = '#f4e8c8'; x.fillRect(0, 0, 520, 340); x.fillStyle = 'rgba(120,170,190,.35)'; x.beginPath(); x.ellipse(430, 60, 150, 90, .4, 0, 7); x.ellipse(120, 300, 110, 50, -.2, 0, 7); x.fill();
    x.strokeStyle = '#4a5a86'; x.fillStyle = '#4a5a86'; x.lineWidth = 4; x.lineCap = x.lineJoin = 'round'; const L = (...p) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke(); };
    const tree = (a, b, k) => { L(a, b + 34 * k, a, b); x.beginPath(); for (let i = 0; i <= 14; i++) { const t = i / 14 * 6.283, r = (22 + (i % 2) * 6) * k; x[i ? 'lineTo' : 'moveTo'](a + Math.cos(t) * r, b - 14 * k + Math.sin(t) * r); } x.stroke(); };
    [[70, 120, 1], [130, 80, 1.1], [60, 210, .9], [235, 70, 1], [150, 190, .8], [250, 170, .9]].forEach(p => tree(...p));
    x.setLineDash([12, 12]); x.beginPath(); x.moveTo(110, 325); x.quadraticCurveTo(120, 240, 190, 235); x.quadraticCurveTo(230, 232, 215, 130); x.stroke(); x.setLineDash([4, 10]); x.strokeStyle = '#c0483a'; x.beginPath(); x.moveTo(215, 128); x.quadraticCurveTo(290, 100, 372, 176); x.stroke(); x.setLineDash([]); L(372, 176, 356, 170); L(372, 176, 370, 158);
    x.strokeStyle = '#4a5a86'; for (const y of [46, 74, 102]) { x.beginPath(); for (let i = 0; i <= 20; i++) x[i ? 'lineTo' : 'moveTo'](370 + i * 7, y + Math.sin(i * .9) * 6); x.stroke(); }
    x.strokeStyle = '#c0483a'; x.lineWidth = 7; L(384, 180, 420, 216); L(420, 180, 384, 216); x.lineWidth = 4; x.strokeStyle = '#4a5a86'; x.strokeRect(438, 206, 58, 15); L(446, 221, 446, 234); L(488, 221, 488, 234); L(456, 200, 456, 190, 462, 186); L(472, 200, 472, 192);
    x.font = `900 25px ${FONT}`; x.fillText('林道走到底，', 250, 284); x.fillText('再往海走一下下', 250, 316); mapU = c.toDataURL(); return mapU;
  }

  /* ═════════ 島日記：只寫碰到過的事 ═════════ */
  function pages() {
    const e = [], p = s('pier'), add = (t, x, extra, done) => e.push({ t, x, extra: extra || '', done: !!done });
    if (p >= 1) add('🌊 靠不了岸的貨船', p >= 7 ? '大造和阿勇一起把棧橋修好了。貨船現在就停在那裡，船上的旗子會跟你打招呼。' : p === 6 ? '大造和阿勇在棧橋上等著，要一起修。' : p === 5 ? '原來是阿勇越修越壞。他請我先去跟大造說。' : p === 4 ? '翔太說了：是阿勇哥。他躲在居酒屋旁邊的巷子。' : p >= 2 ? (f('stone') ? '撿到會發光的石頭了。翔太在西邊沙灘的帳篷。' : '翔太想要北邊樹林最裡面、會發光的石頭。') : `木頭、糖、信，全都卡在外海的船上，因為棧橋外面那段壞了。${f('pw') ? '課長說溜嘴的暗號：「蔥雞肉串，多一支」。' : ''}`, '', p >= 7);
    else if (f('pw')) add('🏕️ 帳篷的暗號', '課長說溜嘴的：「蔥雞肉串，多一支」。', '', true);
    if (s('candy') >= 1) add('🍬 三天沒講話', s('candy') >= 3 ? '課長和蓮坐在廣場，沒講什麼。奶奶說這樣才是和好了。' : s('candy') === 2 ? '課長說：格式很漂亮。這句話要帶給躲在帳篷那邊的蓮。' : '千代奶奶給了兩顆檸檬糖：先給課長，再給蓮。', '', s('candy') >= 3);
    if (s('lamp') >= 1) add('🏮 雲上丘的燈', s('lamp') >= 2 ? '四盞燈都站好了。每天晚上都會亮。' : `大造要把山上的燈扶正，山路兩盞、山頂兩盞。${lampsUp() ? '已經扶好 ' + lampsUp() + ' 盞。' : ''}`, '', s('lamp') >= 2);
    if (s('letter') >= 1) add('✉️ 泡過水的信', s('letter') >= 4 ? '「下次，走旁邊。」信的背面有一張地圖，教授送我了。' : s('letter') === 3 ? '麗子回信了，要拿給池塘邊的教授。' : s('letter') === 2 ? '麗子喜歡晚上去雲上丘看燈。等燈亮了，也許會遇到她。' : '在西邊沙灘撿到的。收件人：白鳥麗子。寄件人那邊糊掉了，聞起來像舊書。', s('letter') >= 4 ? `<img class="qmap" src="${mapUrl()}" alt="地圖">` : '', s('letter') >= 4);
    if (s('hat') >= 1 || f('hat')) add('👒 黃色的帽子', s('hat') >= 2 ? '小光的帽子回家了。' : s('hat') === 1 ? (f('hat') ? '帽子找到了！小光在南邊的沙灘。' : '小光的帽子被風吹走，往山那邊飛了。') : '掛在山路的路牌上，黃黃的一頂。不知道是誰的。', '', s('hat') >= 2);
    if (s('foot') >= 1) add('🌷 花圃的腳印', s('foot') >= 3 ? '花種回去了，小光也道歉了。' : s('foot') === 2 ? '一起把三棵花種回去吧。' : '花被踩倒了。急急忙忙的腳印，往沙灘那邊去。', '', s('foot') >= 3);
    if (s('fish') >= 1) add('🐟 這～～麼大', s('fish') >= 3 ? '我也看過了。真的，這～～～麼大。' : s('fish') === 2 ? '看到了！！要去跟釣客大叔說。' : '釣客大叔說，傍晚時大魚會從棧橋最前面游過去。', '', s('fish') >= 3);
    if (s('photo') >= 1) add('📷 三張老照片', s('photo') >= 2 ? '旅行的小姐替阿嬤來過了。' : '是在島上的哪裡拍的呢？', photoRow(), s('photo') >= 2);
    if (s('parcel') >= 1) add('📦 名字糊掉的包裹', s('parcel') >= 2 ? '三箱都送到了。' : BOX.filter((b, i) => !f('k' + i)).map(b => `【${b[0]}】${b[1]}`).join('<br>') || '都送到了，跟送貨員說一聲。', '', s('parcel') >= 2);
    if (s('board') >= 1) add('🔨 阿勇再試一次', s('board') >= 2 ? '布告欄修好了，沒有「大概」。' : '幫阿勇扶著廣場的布告欄。', '', s('board') >= 2);
    if (s('song') >= 1) add('🎵 海邊的歌', '麗子晚上會一個人在南邊沙灘唱歌。', '', true);
    if (s('feast') >= 1) add('🍢 地圖上沒有的地方', '樹林走到底的那片海邊。傍晚去，大家常常都在。', '', true);
    return e;
  }
  /* 拉板用：只列還在進行的，標題不帶圖示 */
  const now = () => pages().filter(q => !q.done).map(q => [q.t.replace(/^\S+\s/, ''), q.x]);
  function diary() {
    return `<p class="qdh">想到再看就好，沒有一件是急的。</p>${pages().map(q => `<div class="qd"><b>${q.t}</b><p>${q.x}</p>${q.extra}</div>`).join('') || '<p>還沒有寫什麼。跟島上的人聊聊天，或是散散步吧～</p>'}`;
  }

  /* ═════════ 東西 ═════════ */
  const add3 = (m, x, y, z, ry) => { m.position.set(x, y, z); if (ry) m.rotation.y = ry; scene.add(m); return m; };
  const text = (str, w, h, bg, size) => ctex(w, h, x => { if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); } x.fillStyle = '#2f1d12'; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = str.split('\n'); x.font = `900 ${size}px ${FONT}`; L.forEach((t, i) => x.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * size * 1.2, w - 20)); });
  const glow = (x, y, z, size, col) => { const g = new Sprite(new SpriteMaterial({ map: GLOW, blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0, color: col || '#ffffff' })); g.scale.set(size, size, 1); g.position.set(x, y, z); g.renderOrder = 3; scene.add(g); return g; };
  const O = {};   /* 目前場上的東西 */
  const drop = k => { const m = O[k]; if (!m) return; (Array.isArray(m) ? m : [m]).forEach(o => { scene.remove(o); o.traverse && o.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }); O[k] = null; };
  const need = (k, on, make) => { if (on && !O[k]) O[k] = make(); else if (!on && O[k]) drop(k); return O[k]; };
  const paperOn = new MeshBasicMaterial({ color: '#efe2c0' }), paperOff = new MeshBasicMaterial({ color: '#a59a7c' });
  const reds = ['#f0a07c', '#eebf86', '#eda894'].map(c => { const m = new MeshBasicMaterial({ color: c }); m.userData.c = new Color(c); return m; });
  const CREAM = new Color('#efe2c0'), WARM = new Color('#ffcb78');
  const lampsUp = () => [0, 1, 2, 3].filter(i => f('l' + i)).length;
  const boat = P3.cargoBoat(text('第八 乾杯丸', 512, 102, null, 74)); const DOCK = [3.4, 55.35], FAR = [27, 76]; boat.rotation.order = 'YXZ'; scene.add(boat);
  const boatP = { x: 0, z: 0, ry: 0 }; const berth = () => { const on = s('pier') >= 7; boatP.x = on ? DOCK[0] : FAR[0]; boatP.z = on ? DOCK[1] : FAR[1]; boatP.ry = on ? 0 : -.55; }; berth();
  const lampG = LAMPS.map(([x, z], i) => { const g = P3.hillLamp(paperOff); g.children[1].material = f('l' + i) ? paperOn : paperOff; add3(g, x, H(x, z) - .05, z, [.3, -.2, .5, 1.1][i]); g.rotation.order = 'YXZ'; g.userData.t = f('l' + i) ? 0 : [.3, -.26, .34, -.3][i]; g.rotation.z = g.userData.t; g.userData.gl = glow(x, H(x, z) + 1.95, z, 2.6); return g; });
  const litSpot = new Set(); const spotLamp = i => { if (litSpot.has(i)) return; litSpot.add(i); C.lampSpots.push([LAMPS[i][0], H(...LAMPS[i]) + 1.95, LAMPS[i][1]]); };
  LAMPS.forEach((_, i) => f('l' + i) && spotLamp(i));
  add3(P3.waysign(text('雲上丘', 512, 126, null, 84), text('北境林道', 512, 126, null, 84)), SIGN[0], H(...SIGN) - .05, SIGN[1], .12);
  add3(P3.flowerPlot(), PLOT[0], H(...PLOT), PLOT[1]);
  /* 腳印：從花圃一路到沙灘 */
  const footT = ctex(64, 64, x => { x.fillStyle = 'rgba(74,48,26,.85)'; x.beginPath(); x.ellipse(32, 22, 11, 16, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(32, 50, 8, 9, 0, 0, 7); x.fill(); });
  const WAY = [[PLOT[0] + .3, PLOT[1] + .2], [-41.6, 9], [-41.2, 15], [-39, 20.4], [-35, 23], [KID[0] - .9, KID[1]]];
  function footprints() { const pts = []; let left = 0; for (let i = 0; i < WAY.length - 1; i++) { const [ax, az] = WAY[i], [bx, bz] = WAY[i + 1], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bx - ax, bz - az); for (let t = left; t < L; t += .62) { const k = t / L, sd = pts.length % 2 ? .13 : -.13; pts.push([ax + (bx - ax) * k + Math.cos(a) * sd, az + (bz - az) * k - Math.sin(a) * sd, a]); left = t + .62 - L; } } const m = new InstancedMesh(new PlaneGeometry(.26, .4).rotateX(-Math.PI / 2).rotateY(Math.PI), new MeshBasicMaterial({ map: footT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), pts.length), M = new Matrix4(), Q = new Quaternion(), up = new Vector3(), one = new Vector3(1, 1, 1); pts.forEach(([x, z, a], i) => { up.set(H(x - .3, z) - H(x + .3, z), .6, H(x, z - .3) - H(x, z + .3)).normalize(); Q.setFromUnitVectors(new Vector3(0, 1, 0), up).multiply(new Quaternion().setFromEuler(new Euler(0, a, 0))); m.setMatrixAt(i, M.compose(new Vector3(x, H(x, z) + .035, z), Q, one)); }); m.frustumCulled = false; m.renderOrder = 1; scene.add(m); return m; }
  const FCOL = ['#ff7a96', '#ffffff', '#ffb43a'];
  let planted = s('foot') >= 3 ? 3 : 0;
  const flowers = () => add3(P3.flowerRow(6, FCOL, [0, 1, 2, 3, 4, 5].map(i => i % 2 === 0 && planted <= i / 2)), PLOT[0], H(...PLOT), PLOT[1]);

  /* 小動畫 */
  const tws = []; const tw = (dur, fn, done, wait) => tws.push({ t: -(wait || 0), dur, fn, done });
  const NB = 60, bp = new Float32Array(NB * 3).fill(-99), bv = [...Array(NB)].map(() => [0, 0, 0, 0]), bc = new Float32Array(NB * 3), bg = new BufferGeometry(); bg.setAttribute('position', new Float32BufferAttribute(bp, 3)); bg.setAttribute('color', new Float32BufferAttribute(bc, 3)); const bpA = bg.attributes.position, bcA = bg.attributes.color;
  const dotT = ctex(32, 32, x => { x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 13, 0, 7); x.fill(); });
  const bits = new Points(bg, new PointsMaterial({ size: .13, map: dotT, alphaTest: .4, vertexColors: true, transparent: true, depthWrite: false })); bits.frustumCulled = false; scene.add(bits); let bi = 0;
  function burst(x, y, z, cols, n, sp, upv) { for (let i = 0; i < n; i++) { const j = bi++ % NB, a = Math.random() * TAU, v = sp * (.4 + Math.random() * .6); bpA.setXYZ(j, x, y, z); bv[j] = [Math.cos(a) * v, (upv || 2) * (.6 + Math.random() * .7), Math.sin(a) * v, 1.1]; const c = new Color(cols[i % cols.length]); bcA.setXYZ(j, c.r, c.g, c.b); } bcA.needsUpdate = true; }
  const flash = () => { const d = document.createElement('div'); d.className = 'qflash'; C.root.appendChild(d); setTimeout(() => d.remove(), 700); };
  const noteT = ['♪', '♫'].map(t => ctex(64, 64, x => { x.font = `900 52px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = '#3a2a5a'; x.strokeText(t, 32, 34); x.fillStyle = '#fff2c8'; x.fillText(t, 32, 34); }));
  const notes = [0, 1, 2, 3, 4].map(i => { const n = new Sprite(new SpriteMaterial({ map: noteT[i % 2], transparent: true, depthWrite: false })); n.visible = false; n.userData.k = i / 5; scene.add(n); return n; });
  let singer = null;

  /* ── 修棧橋：每敲一下，四塊板子落到位 ── */
  const RN = 6; let rep = 0, busy = 0;
  const armFull = () => { const g = new Group(); g.add(P3.armFrame(true)); return g; };
  function layPlanks(a, b, anim) { const g = O.arm; P3.PLANKS.slice(a, b).forEach((p, i) => { const m = P3.plankMesh(p), y = TOP - .05 + p.dy; m.position.set(p.x, y, (ARM.z0 + ARM.z1) / 2); m.rotation.y = p.ry; g.add(m); if (!anim) return; m.visible = false; const rz = (Math.random() - .5) * 1.4; tw(.5, k => { m.visible = true; const e = k < .7 ? Math.pow(k / .7, 2) : 1 - Math.sin((k - .7) / .3 * Math.PI) * .05; m.position.y = y + (1 - e) * 2.4; m.rotation.z = rz * (1 - Math.min(1, e)); }, () => burst(p.x, y + .1, (ARM.z0 + ARM.z1) / 2, ['#e8d2a4', '#caa870'], 5, 1.3, 1.6), i * .13); }); }
  function hammer() {
    if (busy > 0 || s('pier') !== 6) return; busy = .85; me.hop = 1;
    if (!rep) { drop('arm'); drop('float'); O.arm = armFull(); scene.add(O.arm); }
    const n = P3.PLANKS.length; layPlanks(Math.floor(n * rep / RN), Math.floor(n * (rep + 1) / RN), true); rep++;
    const w = rep % 2 ? act.yong : act.taizo; if (w) w.hop = 1; if (act.taizo) act.taizo.nod = .8;
    if (rep < RN) return; busy = 9;
    tw(1.2, () => { }, () => { say(act.yong, [['yong', '……直的。這根是直的！！'], ['taizo', '嗯。你看，斜著下、直著收。'], ['taizo', '下次鬆了，先來敲我的門。'], '（遠遠的，貨船鳴了一聲笛）'], 'yong'); set('pier', 7); C.regrid(); sail(); give('v_wheel', '船舵掛飾'); });
  }
  function sail() { const a = Object.assign({}, boatP); tw(11, k => { const e = ease(k); boatP.x = a.x + (DOCK[0] - a.x) * e; boatP.z = a.z + (DOCK[1] - a.z) * Math.pow(e, .8); boatP.ry = a.ry * (1 - Math.pow(e, 3)); }, () => { berth(); burst(DOCK[0] - 2, 1, DOCK[1] - 1.4, ['#ffffff', '#cfe8f2'], 14, 1.5, 2); }, 1.2); }
  /* ── 布告欄 ── */
  /* 只動板面，柱子不動。stage() 每半秒會重擺一次，所以開始扶（bt>0）之後就不能再碰它 */
  const NP = C.notice && C.notice.children[2], NB0 = NP ? { y: NP.position.y } : null; let bt = 0;
  function boardPose() { if (!NP || bt) return; const off = s('pier') >= 7 && s('board') < 2; NP.rotation.z = off ? .24 : 0; NP.position.y = NB0.y - (off ? .1 : 0); }
  function boardHit() {
    if (busy > 0) return; busy = 1; bt++; const g = NP, z0 = g.rotation.z, y0 = g.position.y; if (act.yong) act.yong.hop = 1; burst(byBoard(-.2, 0)[0], 1.5, byBoard(0, .2)[1], ['#e8d2a4', '#caa870'], 6, 1.2, 1.5);
    const to = [0, .06, Math.PI, Math.PI * 2, Math.PI * 2][bt] || 0; tw(.55, k => { const e = ease(k); g.rotation.z = z0 + (to - z0) * e; g.position.y = y0 + (NB0.y - y0) * e; });
    if (bt === 2) say(act.yong, [['yong', '好了！不會掉啦！'], [I, '……字是倒的。'], ['yong', '啊啊啊啊啊。']], 'yong');
    if (bt >= 4) { tw(.7, () => { }, () => { g.rotation.z = 0; g.position.y = NB0.y; set('board', 2); say(act.yong, [['yong', '……正的。字也是正的。'], ['yong', '我剛剛，是不是沒有說「馬上」？'], ['yong', '我還想做一張桌子。長一點的，坐得下很多人的那種。']], 'yong'); }); }
  }
  /* ── 山燈 ── */
  function lampFix(i) { if (busy > 0) return; busy = 1.1; const g = lampG[i], z0 = g.rotation.z; me.hop = 1; tw(.9, k => { const e = 1 - Math.pow(1 - k, 3) * Math.cos(k * 9); g.rotation.z = z0 * (1 - e); }, () => { g.rotation.z = 0; g.children[1].material = paperOn; burst(LAMPS[i][0], H(...LAMPS[i]) + .3, LAMPS[i][1], ['#b9a37a', '#8f7b58'], 8, 1.2, 1.4); flag('l' + i); spotLamp(i);
    if (lampsUp() === 4) { set('lamp', 2); give('v_lamp', '貝殼燈'); say(act.taizo && dMe(act.taizo.x, act.taizo.z) < 14 ? act.taizo : null, [['taizo', '站好了。四盞都站好了。'], night() ? ['taizo', '……亮了。好久沒看到了。'] : ['taizo', '天暗了就會亮。哪天晚上睡不著，再上來看。']], 'taizo'); } }); }
  /* ── 大魚 ── */
  function fishShow() { if (busy > 0) return; busy = 8; const g = P3.bigFish(), wx = 10, wz = 66; g.scale.setScalar(1.05); g.rotation.order = 'YXZ'; scene.add(g); S.yawT = S.yaw + Math.atan2(Math.sin(Math.PI - S.yaw), Math.cos(Math.PI - S.yaw)); S.pitchT = .2; let up = 0;
    tw(3.2, k => { g.position.set(wx + 13 - k * 13, WL - .62, wz + Math.sin(k * 5) * .6); g.rotation.y = Math.sin(k * 14) * .08; if (Math.random() < .3) burst(g.position.x - 2.2, WL, wz, ['#ffffff', '#cfe8f2'], 1, .6, .8); }, () => { burst(wx, WL, wz, ['#ffffff', '#cfe8f2', '#9fd0e6'], 24, 3.4, 5);
      tw(2, k => { g.position.set(wx - k * 9, WL - .6 + Math.sin(k * Math.PI) * 4.4, wz); g.rotation.z = -Math.cos(k * Math.PI) * .75; g.rotation.x = Math.sin(k * 6) * .2; if (k > .93 && !up) { up = 1; burst(wx - 8.6, WL, wz, ['#ffffff', '#cfe8f2', '#9fd0e6'], 34, 4.4, 6); } }, () => { scene.remove(g); g.traverse(n => n.geometry && n.geometry.dispose()); set('fish', 2); say(null, ['（這～～～～麼大）', [I, '……要去跟大叔說。']]); }); }); }
  /* ── 種花 ── */
  function plant() { if (busy > 0) return; busy = .9; planted++; drop('flowers'); O.flowers = flowers(); burst(PLOT[0] + (planted - 2) * .5, H(...PLOT) + .3, PLOT[1], ['#6b4a2a', '#8a6238', FCOL[planted % 3]], 10, 1.2, 1.8); if (act.kid) act.kid.hop = 1; if (planted >= 3) { set('foot', 3); tw(.8, () => { }, () => say(act.gard, [['gard', '好。水不用太多，跟它說說話就好。'], ['kid', '你要快點長高喔！！'], ['gard', '……它聽得到，不用那麼大聲。']], 'gard')); } }

  /* ═════════ 宴會 ═════════ */
  const FY = () => H(...FEAST), CUSH = ['#b8433c', '#3d5f86', '#c99a3a', '#5f7d4a'];
  const GUESTS = [['taizo', () => 1], ['yong', () => 1], ['reiko', () => 1], ['prof', () => 1], ['chiyo', () => s('candy') >= 3], ['shota', () => 1], ['naka', () => s('candy') >= 3], ['ren', () => s('candy') >= 3], ['kid', () => s('hat') >= 2], ['gard', () => s('foot') >= 3], ['angl', () => s('fish') >= 3], ['trav', () => s('photo') >= 2], ['post', () => s('parcel') >= 2]];
  const SEAT = [...Array(6)].map((_, i) => [-3.25 + i * 1.3, -1.12, 0]).concat([...Array(6)].map((_, i) => [-3.25 + i * 1.3, 1.12, Math.PI])).concat([[-4.35, 0, Math.PI / 2], [4.35, 0, -Math.PI / 2]]);
  const ORDER = [2, 3, 1, 4, 0, 5, 7, 6, 10, 11, 12, 13, 8], MINE = 9;   /* 玩家坐靠近自己走來的那一側中間 */
  const feastReady = () => s('letter') >= 4;
  const feastOn = () => feastReady() && (s('feast') === 0 || evening()) && dMe(...FEAST) < 46;
  const seatPos = i => { const [x, z, hd] = SEAT[i], X = FEAST[0] + x, Z = FEAST[1] + z; return { x: X, z: Z, y: H(X, Z) + .13, hd }; };
  let mySeat = null;
  function feastSet() {
    const g = new Group(), y = FY(), t = P3.feast(s('board') >= 2); t.position.y = y; g.add(t); SEAT.forEach((_, i) => { const p = seatPos(i), c = P3.cushion(CUSH[i % 4]); c.position.set(p.x - FEAST[0], p.y - .13, p.z - FEAST[1]); c.rotation.y = p.hd + Math.sin(i * 7) * .12; g.add(c); });
    const st = P3.lanternString([[-5.4, -3], [0, -3.7], [5.4, -3], [6.2, 2.4]], reds, (x, z) => H(FEAST[0] + x, FEAST[1] + z), y); st.position.y = y; g.add(st); g.position.set(FEAST[0], 0, FEAST[1]); scene.add(g);
    if (!mySeat) { const p = seatPos(MINE); mySeat = { x: p.x, z: p.z, y: p.y, hd: p.hd, k: 'sit', ax: p.x, az: p.z + .95, feast: 1 }; C.seats.push(mySeat); for (const x of [-2.7, 0, 2.7]) C.lampSpots.push([FEAST[0] + x, y + 1.9, FEAST[1] - .2, 1.9]); C.env.clearGrass(...FEAST, 6, 3.4); } return g;
  }
  function feastTalk() {
    const has = GUESTS.filter(g => g[1]()).map(g => g[0]), miss = GUESTS.length - has.length, L = [];
    L.push(['yong', s('board') >= 2 ? '桌子是我做的！！……大造先生只幫我修了一隻腳。' : '本來想做一張桌子，還在練習。先坐野餐布啦！'], ['taizo', '坐。湯要涼了。']);
    if (has.includes('chiyo')) L.push(['chiyo', '你看你，瘦了。這顆先吃。'], ['ren', '課長，這支蔥雞肉串給你。'], ['naka', '……多一支啊。好。']);
    if (has.includes('angl')) L.push(['angl', '我跟你們說，那條魚這～～麼大。'], [I, '是真的，我看過。'], '（全桌安靜了一秒，然後所有人都把手張開）');
    if (has.includes('kid')) L.push(['kid', '我的帽子也有自己的坐墊！']); if (has.includes('gard')) L.push(['gard', '桌上的花，是站起來的那三棵。']);
    if (has.includes('post')) L.push(['post', '第一次有人送貨送到一半，被叫坐下來吃飯。']); L.push(['shota', '我可以把石頭放在桌上當燈嗎？'], '（教授坐在麗子旁邊。不是後面三步，是旁邊）');
    if (s('song')) L.push(['reiko', '那我唱一首吧。'], () => { singer = act.reiko; }, '（浪聲、碗筷聲，還有一首很慢、很慢的老歌）'); else L.push(['reiko', '有海、有燈、有人。夠了。']);
    if (miss) L.push('（桌邊還有幾個坐墊空著，不急，晚點也會有人來）');
    L.push([has.includes('trav') ? 'trav' : 'shota', has.includes('trav') ? '大家看這邊——這次，我來拍。' : '我來拍！大家看這邊！'], () => { flash(); if (!s('feast')) { set('feast', 1); give('v_photo', '大家的合照'); } for (const id of has) if (act[id]) act[id].hop = 1; }, '（喀嚓）', '（沒有人在趕時間）', () => { singer = null; }); return L;
  }

  /* ═════════ 人站在哪裡 ═════════ 回傳 [x, z, 其他]；null＝交給島上平常的樣子 */
  function where(id) {
    if (feastOn()) { const i = GUESTS.findIndex(g => g[0] === id); return i >= 0 && GUESTS[i][1]() ? Object.assign([0, 0], { seat: ORDER[i] }) : null; }
    const p = s('pier'), h = C.hour(), day = h >= 7 && h < 20;
    switch (id) {
      case 'taizo': return p === 6 ? [9.4, 50.2] : p >= 7 ? (s('lamp') === 0 ? byHome('taizo', 28.4, -3) : s('lamp') === 1 ? [-15.7, -119.6] : null) : byHome('taizo', 28.4, -3);
      case 'yong': return p < 6 ? [-15.2, -26] : p === 6 ? [10.7, 50.4] : s('board') < 2 ? byBoard(1.3, 1.4) : null;
      case 'chiyo': return p < 7 || s('candy') < 3 ? byHome('chiyo', -23.6, -3) : null;
      case 'prof': return s('letter') < 4 ? [55, 4.2] : night() && s('lamp') >= 2 ? [-17.6, -125.2] : null;
      case 'reiko': return late() && s('letter') >= 3 ? Object.assign([...SONG], { sing: 1 }) : s('letter') === 2 && s('lamp') >= 2 && night() ? [-16.3, -124.8] : s('letter') >= 4 && night() && s('lamp') >= 2 ? [-16.6, -125.2] : null;
      case 'naka': return s('candy') < 3 ? [-5.6, -5] : day ? [-5.8, -5.1] : null;
      case 'ren': return s('candy') < 3 ? TENT.ren : day ? [-4.7, -5.7] : null;
      case 'shota': return day || p < 4 ? TENT.shota : null;
      case 'kid': return s('hat') < 2 ? KID : s('foot') < 3 || day ? [PLOT[0] + 1.6, PLOT[1] + .9] : null;
      case 'gard': return s('foot') < 3 || day ? [PLOT[0] - 1.5, PLOT[1] + .7] : null;
      case 'angl': return s('fish') < 3 || (h >= 5 && h < 20) ? [7.1, 38.4] : null;
      case 'trav': return s('photo') < 2 ? [3.6, 10.4] : night() && s('lamp') >= 2 ? [-20.9, -119.4] : null;
      case 'post': return p >= 7 && (s('parcel') < 2 || day) ? [12.9, 40.6] : null;
    } return null;
  }

  /* ═════════ 演員 ═════════ */
  const act = {}, v3 = new Vector3();
  const seen = (x, z) => { for (const y of [.2, 1.7]) { v3.set(x, y + H(x, z), z).project(C.camera); if (v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1) return dMe(x, z) < 46; } return false; };
  function hideTwin(spr, on) { if (!spr) return; for (const p of npcs) if (!p.q && !p.wk && !p.guest && p.d && p.d.spr === spr) { if (on && !p.gone) { p.gone = true; p.qh = 1; p.x = p.z = -999; } else if (!on && p.qh) { p.qh = 0; if (p.stay) C.resync(); else { const nd = C.nodes[p.node]; p.gone = false; p.x = nd.x; p.z = nd.z; p.state = 'idle'; p.t = 1; } } } }
  function place(p, T) { p.gone = false; p.path = null; p.T = T; if (T.seat != null) { const st = seatPos(T.seat); Object.assign(p, { x: st.x, z: st.z, gy: st.y - p.h * .3 }); sitOn2D(p, st.y, st.hd); } else { p.sit = 0; p.gy = null; if (p.sitM) p.sitM.visible = false; if (p.m) p.m.visible = true; p.x = T[0]; p.z = T[1]; } p.singing = !!T.sing; }
  const same = (a, b) => a && b && a.seat === b.seat && a[0] === b[0] && a[1] === b[1];
  function cast() {
    for (const id in WHO) { const w = WHO[id], T = where(id); let p = act[id];
      if (T) { if (!p) { const x = T.seat != null ? FEAST[0] : T[0], z = T.seat != null ? FEAST[1] : T[1]; hideTwin(w.spr, true); if (dMe(x, z) > 70) continue; const d = w.spr ? NPCS.find(n => n.spr === w.spr) : WALKERS.find(n => n.id === w.w); p = act[id] = C.mkPerson(w.spr ? C.walk[w.spr] : d.src, d.h, w.spr || w.w); p.d = { id: 'q-' + id, spr: w.spr || w.w, name: w.n, role: '' }; p.q = id; p.sp = 0; p.state = 'stay'; p.stay = 1; npcs.push(p); place(p, T); continue; }
        hideTwin(w.spr, true);
        if (p.gone) { place(p, T); continue; }
        if (!same(T, p.T)) { if (p.state === 'talk') continue; const gx = T.seat != null ? seatPos(T.seat).x : T[0], gz = T.seat != null ? seatPos(T.seat).z : T[1]; if (!seen(p.x, p.z) && !seen(gx, gz)) place(p, T); else if (!p.path || p.goal !== T.seat + ',' + T[0] + ',' + T[1]) { p.goal = T.seat + ',' + T[0] + ',' + T[1]; p.gT = T; p.path = C.findPath(p.x, p.z, gx, gz) || [[gx, gz]]; } } }
      else if (p && !p.gone) { if (p.state === 'talk') continue; if (seen(p.x, p.z)) continue; p.gone = true; p.x = p.z = -999; p.sit = 0; p.T = null; hideTwin(w.spr, false); }
      else if (!p) hideTwin(w.spr, false); }
  }
  function walk(p, dt) { if (!p.path) return; if (p.state === 'talk') return; const n = p.path[0]; if (!n) { place(p, p.gT); return; } const dx = n[0] - p.x, dz = n[1] - p.z, d = Math.hypot(dx, dz), st = Math.min(d, 2.3 * dt); p.sit = 0; p.gy = null; if (d < .12) { p.path.shift(); return; } p.x += dx / d * st; p.z += dz / d * st; p.moving = true; p.ph += dt * 11; const sd = dx * S.rgt.x + dz * S.rgt.z; if (Math.abs(sd) > .05) p.face = sd > 0 ? 1 : -1; if (!seen(p.x, p.z) && dMe(p.x, p.z) > 14) place(p, p.gT); }

  /* ═════════ 走近時的一顆按鈕 ═════════ */
  const yawTo = (a, b) => Math.atan2(-(b[0] - a[0]), -(b[1] - a[1]));
  function near() {
    if (T || busy > .2) return null; const L = [], put = (x, z, r, label, fn, pick) => { const d = dMe(x, z); if (d < r) L.push([d, { label, fn, pick }]); };   /* pick：用「拾取」功能鍵 */
    if (s('pier') < 1) put(8.7, 52.3, .75,   /* 範圍小、看過就不再出現：棧橋前端本來就是釣魚的地方 */ ['eye', '看看', '看看壞掉的棧橋'], () => say(null, ['（外面這段整個塌了，板子漂得到處都是）', '（牌子上寫著：修理中，馬上好。字有點抖）', '（遠遠的海面上停著一艘貨船，進不來）', () => { set('pier', 1); }]));
    if (s('pier') === 6) put(9, 51.4, 3.2, rep ? ['hammer', `敲 ${rep}／${RN}`, `再敲一下（${rep}／${RN}）`] : ['hammer', '修橋', '一起修棧橋'], hammer);
    if (!f('stone')) put(...STONE, 2.3, ['pick', '拾取', '撿起會發光的石頭'], () => { flag('stone'); burst(STONE[0], H(...STONE) + .3, STONE[1], ['#8ff0c4', '#e9fff4'], 14, 1, 2); say(null, ['（握在手心裡，涼涼的，像在呼吸一樣一亮、一暗）', ...(s('pier') === 2 ? [] : ['（好漂亮。說不定有人會喜歡）'])]); }, 1);
    if (!f('hat')) put(SIGN[0], SIGN[1], 2.3, ['pick', '拾取', '拿下路牌上的帽子'], () => { flag('hat'); say(null, ['（黃色的帽子，帽帶上寫著「小光」）']); }, 1);
    if (s('letter') === 0) put(...LETTER, 2, ['pick', '拾取', '撿起沙灘上的信'], () => { set('letter', 1); say(null, ['（信封泡過水，字都暈開了）', '（收件人還認得出來：白鳥麗子 小姐）', '（寄件人那邊糊掉了。聞起來，有一點舊書的味道）']); }, 1);
    if (s('lamp') === 1) LAMPS.forEach((p, i) => { if (!f('l' + i)) put(p[0], p[1], 2.4, ['lamp', '扶正', '把燈扶正'], () => lampFix(i)); });
    if (s('board') === 1) put(...byBoard(-.4, .4), 2.9, bt === 2 ? ['turn', '轉回來'] : ['hammer', '幫忙', '幫忙扶著'], boardHit);
    if (s('foot') === 2) put(...PLOT, 2.8, ['grass', '種花', '把花種回去'], plant);
    if (s('fish') === 1 && dusk()) put(10.6, 52.3, 1.3, ['sit', '看海', '坐在棧橋前面看海'], fishShow);
    if (s('photo') === 1) SHOTS.forEach((x, i) => { if (f(x.k)) return; put(x.at[0], x.at[1], 3.4, ['camera', '比對', `好像是第 ${i + 1} 張照片`], () => shoot(x, i)); });
    if (s('parcel') === 1) for (const d of C.doors()) if (d.h && d.h.npc && BOX.some((b, i) => !f('k' + i))) put(d.face.x, d.face.z, 2.4, ['box', '問包裹', `問問${DOORN[d.h.npc] || ''}：是你的包裹嗎？`], () => askDoor(d.h.npc));
    if (feastOn() && O.feast) put(FEAST[0], FEAST[1] + 1.1, 6.4, s('feast') ? ['sit', '坐一下', '一起坐一下'] : ['dango', '一起吃', '坐下來一起吃'], () => { if (mySeat) C.sitOn(mySeat); say(null, s('feast') ? [['taizo', '來啦。坐。'], ['reiko', '今天的浪，節拍比較慢。'], '（有人幫你盛了一碗湯）'] : feastTalk()); });
    for (const id in act) { const p = act[id]; if (!p.gone && p.T && p.T.seat == null && !p.path) { const d = dMe(p.x, p.z); if (d < 2.5) L.push([d + 9, { label: ['chat', '聊聊', `跟${WHO[id].n}聊聊`], fn: () => talk(p) }]); } }
    L.sort((a, b) => a[0] - b[0]); return L.length ? L[0][1] : null;
  }
  function shoot(x, i) {
    if (x.night && s('lamp') < 2) return say(null, ['（照片裡的燈是亮著的。現在燈歪歪的，不太像）']);
    if (x.night && !night()) return say(null, ['（位置沒錯。不過照片裡是晚上，燈亮著）']);
    const want = yawTo(x.at, x.to), d = Math.abs(Math.atan2(Math.sin(S.yaw - want), Math.cos(S.yaw - want)));
    if (d > .85) { S.yawT = S.yaw + Math.atan2(Math.sin(want - S.yaw), Math.cos(want - S.yaw)); }
    flash(); flag(x.k); say(null, [`（${x.n}。跟照片裡一模一樣）`, ...(SHOTS.every(y => f(y.k)) ? ['（三個地方都找到了。旅行的小姐在廣場南邊）'] : [])]);
  }
  const NOPE = { chiyo: '不是我的。來，吃顆糖再走。', taizo: '我沒訂。……放著占地方。', misaki: '改到第九版了……啊，不是，這不是我的。', ren: '（門裡面）不在。', kazuo: '不是我的。……不過你走路的節奏，慢了半拍。', riko: '不是～但是等等，先讓我拍一張！', hinata: '不是我的……裡面是吃的嗎？不是喔……' };
  const YEP = { kazuo: '我的懷錶！……嗯，修好了。準得讓人想哭。', riko: '我的限定冰淇淋！！還沒化！！你是英雄！！', hinata: '毛豆！一整袋！我這個月有救了！！' };
  function askDoor(id) { const n = DOORN[id], left = BOX.map((b, i) => [b, i]).filter(([, i]) => !f('k' + i)); const sayer = t => `${n}：「${t}」`;
    say(null, [`（${n}家門口。要問哪一箱？）`, { c: left.map(([b, i]) => [b[0], b[2] === id ? [sayer(YEP[id]), () => { flag('k' + i); burst(me.x, me.y + 1.6, me.z, ['#ffd34a', '#ff8a5a', '#ffffff'], 12, 1.4, 2.4); return left.length === 1 ? ['（三箱都送到了。跟送貨員說一聲吧）'] : []; }] : [`【${b[0]}】${b[1]}`, sayer(NOPE[id] || '不是我的喔。')]]).concat([['先不用', []]]) }]); }
  function talk(p) { const id = p.q; if (!LINES[id]) return; if (p.T && p.T.seat != null) { say(p, [[id, ['嗯，好吃。', '坐著坐著，天就暗了。', '再一碗吧。', '這裡真好。'][Math.floor(Math.random() * 4)]]], id); return; } say(p, LINES[id](p), id); }

  /* ═════════ 每一格 ═════════ */
  let slow = 0, lastFar = null;
  function stage() {
    const pr = s('pier'), nr = dMe(...FEAST) < 90;
    if (!rep || pr >= 7) { if (pr >= 7) { if (!O.arm) { O.arm = armFull(); scene.add(O.arm); layPlanks(0, P3.PLANKS.length, false); } } else if (!O.arm) { O.arm = add3(P3.armFrame(false), 0, 0, 0); } }
    need('float', pr < 7 && !rep, () => P3.floaters().map(m => { scene.add(m); return m; }));
    need('sign', pr < 7, () => add3(P3.signpost(text('修理中\n馬上好', 400, 220, '#fff4dc', 78), .82, .46, { ph: 1.15, y: .92 }), 8.72, .3, 52.9, .5));
    need('tools', pr < 4, () => add3(P3.toolbox(), TENT.shota[0] - 1, H(TENT.shota[0] - 1, TENT.shota[1] - .8), TENT.shota[1] - .8, .4));
    need('stone', !f('stone') && dMe(...STONE) < 80, () => { const g = P3.glowStones(); g.scale.setScalar(1.35); return add3(g, STONE[0], H(...STONE), STONE[1]); });
    need('hat', !f('hat'), () => { const h = P3.hat(); h.rotation.set(.12, .4, .22); return add3(h, SIGN[0], H(...SIGN) + 1.9, SIGN[1]); });
    need('letter', s('letter') === 0, () => { const e = P3.envelope(); e.scale.setScalar(1.25); return add3(e, LETTER[0], H(...LETTER) + .02, LETTER[1], .7); });
    need('foot', s('foot') < 3, footprints); need('flowers', true, flowers);
    need('box', pr >= 7 && s('parcel') < 1 && busy <= 0, () => [0, 1, 2].map(i => add3(P3.parcel(i), 13.7 + i * .72, H(13.7 + i * .72, 41.3 - i * .2), 41.3 - i * .2, i * .5 - .4)));
    need('feast', feastReady() && nr, feastSet);
    boardPose();
  }
  function update(dt, t) {
    busy = Math.max(0, busy - dt); slow -= dt;
    if (dirty || slow <= 0) { const d = dirty; dirty = false; slow = .5; stage(); cast(); if (d) C.shadow(); }
    for (let i = tws.length - 1; i >= 0; i--) { const w = tws[i]; w.t += dt; if (w.t < 0) continue; const k = Math.min(1, w.t / w.dur); w.fn(k); if (k >= 1) { tws.splice(i, 1); w.done && w.done(); } }
    for (const id in act) walk(act[id], dt);
    /* 碎屑 */
    for (let i = 0; i < NB; i++) { const v = bv[i]; if (v[3] <= 0) continue; v[3] -= dt; v[1] -= 8 * dt; if (v[3] <= 0) bpA.setXYZ(i, 0, -99, 0); else bpA.setXYZ(i, bpA.getX(i) + v[0] * dt, bpA.getY(i) + v[1] * dt, bpA.getZ(i) + v[2] * dt); } bpA.needsUpdate = true;
    /* 船、漂流的板子 */
    boat.position.set(boatP.x, WL + .12 + Math.sin(t * .9) * .07, boatP.z); boat.rotation.set(Math.sin(t * .7) * .022, boatP.ry, Math.sin(t * .8 + 1) * .014);
    if (O.float) O.float.forEach((m, i) => { m.position.y = WL + .03 + Math.sin(t * 1.1 + i * 2) * .05; m.rotation.x = Math.sin(t * .9 + i) * .06; m.rotation.z = Math.cos(t * .8 + i) * .05; });
    if (O.stone) { const k = .5 + Math.sin(t * 1.6) * .5, u = O.stone.userData; u.mat.emissiveIntensity = (.35 + k * .55) * (1 + S.night * 1.6); u.gl = u.gl || glow(STONE[0], H(...STONE) + .3, STONE[1], 2.4, '#7af0c0'); u.gl.visible = true; u.gl.material.opacity = (.16 + k * .16) * (1 + S.night); } else if (stoneGl) stoneGl.visible = false; if (O.stone && O.stone.userData.gl) stoneGl = O.stone.userData.gl;
    if (O.hat) O.hat.rotation.z = .22 + Math.sin(t * 2.1) * .05;
    /* 燈 */
    const n = S.night || 0; paperOn.color.copy(CREAM).lerp(WARM, n).multiplyScalar(1 + n * 1.7); reds.forEach((m, i) => m.color.copy(m.userData.c).multiplyScalar(1 + n * (1.5 + Math.sin(t * 1.3 + i * 2) * .08)));
    lampG.forEach((g, i) => { const o = f('l' + i) ? n * .5 : 0, gl = g.userData.gl; gl.visible = o > .02; if (gl.visible) { const d = gl.position.distanceTo(C.camera.position); gl.material.opacity = o * clamp((d - 2.5) / 4.5, 0, 1); } });
    /* 音符 */
    const who = singer || (act.reiko && !act.reiko.gone && act.reiko.singing ? act.reiko : null);
    notes.forEach((m, i) => { m.visible = !!who; if (!who) return; const k = (m.userData.k + t * .13) % 1; m.position.set(who.x + Math.sin(k * 7 + i) * .5 + k * .7, who.y + who.h + .1 + k * 1.9, who.z + Math.cos(k * 5 + i) * .3); m.scale.setScalar(.42 * Math.min(1, k * 6)); m.material.opacity = Math.min(1, (1 - k) * 2.5); });
  }
  let stoneGl = null;
  function lateTick(cam, t) { for (const id in act) { const p = act[id]; if (p.gone) continue; const v = Math.hypot(p.x - cam.x, p.z - cam.z) < 60; p.grp.visible = v; p.sh.visible = v && !p.sit; if (p.bub) p.bub.visible = v && p !== S.talk && !p.sit; if (p.sitM) sitTick(p, cam, t); } }
  function late2(cam, t) { lateTick(cam, t); }

  /* 路人裡被借來演故事的，不要同時有兩個 */
  const uses = spr => { for (const k in WHO) if (WHO[k].spr === spr && where(k)) return true; return false; };   /* 這位鄰居正在演故事 */
  const offDuty = id => { for (const k in WHO) if (WHO[k].w === id) return !!where(k); return false; };
  return {
    update, late: late2, near, talk, click, closed, diary, now, picks: () => ({ stone: STONE, hat: SIGN, letter: LETTER }), off: offDuty,
    deck: (x, z) => s('pier') >= 7 && x >= ARM.x0 + .1 && x <= ARM.x1 && z >= ARM.z0 + .1 && z <= ARM.z1 - .1,
    onDeck: (x, z) => s('pier') >= 7 && x >= ARM.x0 - .2 && x <= ARM.x1 && z >= ARM.z0 - .2 && z <= ARM.z1 + .2,
    block(x, z, r) { for (const p of LAMPS) if (Math.hypot(x - p[0], z - p[1]) < .34 + r) return true; if (Math.hypot(x - SIGN[0], z - SIGN[1]) < .14 + r) return true; if (Math.abs(x - PLOT[0]) < 1 + r && Math.abs(z - PLOT[1]) < .7 + r) return true; if (O.feast && Math.abs(x - FEAST[0]) < 3.8 + r && Math.abs(z - FEAST[1]) < .6 + r) return true; return false; },
    get talking() { return !!T; }, get show() { return busy > 2; }, get busy() { return busy > 0; },
    uses, info: () => ({ s: Object.assign({}, q.s), f: Object.keys(q.f), act: Object.keys(act).filter(k => !act[k].gone).map(k => ({ id: k, x: +act[k].x.toFixed(1), z: +act[k].z.toFixed(1), sit: !!act[k].sit, walk: !!act[k].path })), rep, busy: +busy.toFixed(1), tw: tws.length, card: T ? { cur: T.cur && T.cur.c ? T.cur.c.map(o => o[0]) : T.cur, left: T.st.length } : null }),
    P: { LAMPS, STONE, SIGN, LETTER, PLOT, KID, FEAST, SONG, TENT, SHOTS, BOX, where },
  };
}
export const QCSS = `
.h3card.qcard{width:min(520px,calc(56% - 6px))}
.qcard .qtop{flex:1;min-width:0;margin:0;align-self:center}.qcard .h3h:has(img){align-items:flex-start}.qcard .qmap,.qcard .qph{margin:0}
.qnar{color:#7a5a3a}.qopt{flex:1 1 calc(50% - 6px);text-align:left;line-height:1.25;padding:4px 14px!important;min-height:50px!important;border-radius:14px!important}
.qph{display:flex;gap:8px}.qph span{position:relative;flex:1;border:3px solid #fff;box-shadow:0 1px 5px #0005;background:#fff;transform:rotate(-1.5deg)}.qph span:nth-child(2){transform:rotate(1deg)}.qph img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;filter:sepia(.45) contrast(.92)}.qph .ok img{filter:none}.qph b{position:absolute;right:3px;bottom:3px;font-size:12px;background:#ffd27a;border-radius:8px;padding:0 6px}
.qmap{display:block;width:min(300px,100%);border-radius:6px;box-shadow:0 1px 6px #0004;margin:2px auto}
.qflash{position:absolute;inset:0;background:#fff;z-index:20;pointer-events:none;animation:qfl .7s ease-out forwards}@keyframes qfl{0%{opacity:.95}100%{opacity:0}}
.qd{border-bottom:2px dashed #e0cfae;padding:6px 0}.qd p{margin:2px 0}.qdh{color:#8a6a4a}.qd .qph{max-width:380px;margin-top:4px}
`;
