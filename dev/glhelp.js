/* 3D 打不開時的說明卡（2026/12/20 作者電腦的 Chrome 停用 WebGL，招牌菜工房整片空白）
   所有 3D 畫面共用：招牌菜工房、和果子屋、大阪燒工坊、暖簾街、我的島。
   GLH.ok()         這個瀏覽器能不能畫 3D（會真的建一個 WebGL 畫布試）
   GLH.card(opts)   蓋一張全螢幕說明卡；opts.back = 按鈕要做的事，opts.label = 按鈕字
   GLH.html(lang)   只拿卡片內文（遊戲本體自己放進原本的提示框） */
(function () {
  var TX = {
    'zh-Hant': ['瀏覽器的 3D 功能被關掉了', '這個畫面要用 3D 顯示，通常照下面做就會好：', ['把瀏覽器所有視窗都關掉，再重新打開', 'Chrome：設定 → 系統 → 打開「可用時使用圖形加速」，按「重新啟動」', '還是不行：更新顯示卡驅動程式，或換一個瀏覽器'], '回去'],
    'zh-Hans': ['浏览器的 3D 功能被关掉了', '这个画面要用 3D 显示，通常照下面做就会好：', ['把浏览器所有窗口都关掉，再重新打开', 'Chrome：设置 → 系统 → 打开「使用图形加速功能（如果可用）」，按「重新启动」', '还是不行：更新显卡驱动程序，或换一个浏览器'], '回去'],
    en: ['3D is turned off in your browser', 'This screen needs 3D. Usually this fixes it:', ['Close every browser window, then open the browser again', 'Chrome: Settings → System → turn on "Use graphics acceleration when available", then Relaunch', 'Still not working: update your graphics driver, or try another browser'], 'Back'],
    ja: ['ブラウザの 3D 機能がオフになっています', 'この画面は 3D を使います。たいてい次の方法で直ります：', ['ブラウザのウィンドウをすべて閉じて、もう一度開く', 'Chrome：設定 → システム →「グラフィック アクセラレーションが使用可能な場合は使用する」をオンにして「再起動」', 'それでも駄目なら：グラフィックドライバーを更新するか、別のブラウザで試す'], '戻る'],
    ko: ['브라우저의 3D 기능이 꺼져 있어요', '이 화면은 3D가 필요해요. 보통 아래처럼 하면 해결돼요:', ['브라우저 창을 모두 닫고 다시 열기', 'Chrome: 설정 → 시스템 → "가능한 경우 그래픽 가속 사용" 켜고 "다시 시작"', '그래도 안 되면: 그래픽 드라이버를 업데이트하거나 다른 브라우저로 시도'], '돌아가기'],
    id: ['Fitur 3D di browser kamu sedang mati', 'Layar ini butuh 3D. Biasanya cara ini berhasil:', ['Tutup semua jendela browser, lalu buka lagi', 'Chrome: Setelan → Sistem → nyalakan "Gunakan akselerasi grafis jika tersedia", lalu Luncurkan ulang', 'Masih belum bisa: perbarui driver kartu grafis, atau coba browser lain'], 'Kembali']
  };
  function lang(l) {
    if (!l) { try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('izakaya-lang'); } catch (e) {} }
    return TX[l] ? l : 'zh-Hant';
  }
  var okv = null;
  function ok() {
    if (okv !== null) return okv;
    try { var c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); okv = !!g; if (g && g.getExtension('WEBGL_lose_context')) g.getExtension('WEBGL_lose_context').loseContext(); } catch (e) { okv = false; }
    return okv;
  }
  function html(l) {
    var t = TX[lang(l)];
    return '<b class="glh-t">' + t[0] + '</b><p class="glh-p">' + t[1] + '</p><ol class="glh-ol"><li>' + t[2].join('</li><li>') + '</li></ol>';
  }
  var CSS = '.glh{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;background:#f4e6cf;padding:16px;font-family:"Hiragino Sans","Noto Sans TC","Noto Sans CJK TC",sans-serif;color:#3a1e0c}' +
    '.glh>div{max-width:560px;width:100%;max-height:100%;overflow:auto;background:#fff8ec;border:2px solid #5a3420;border-radius:18px;padding:16px 20px;box-shadow:0 6px 20px rgba(80,40,10,.25)}' +
    '.glh-t{display:block;font-size:20px;margin-bottom:6px}.glh-p{margin:0 0 6px;font-size:16px}.glh-ol{margin:0 0 12px;padding-left:22px;font-size:16px;line-height:1.5}' +
    '.glh button{min-height:48px;min-width:140px;border-radius:14px;border:0;background:linear-gradient(#e8963a,#c9661c);color:#fff;font-size:17px;font-weight:900;cursor:pointer}';
  function card(o) {
    o = o || {};
    if (document.querySelector('.glh')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement('div'); d.className = 'glh';
    d.innerHTML = '<div>' + html(o.lang) + (o.back ? '<button type="button">' + (o.label || TX[lang(o.lang)][3]) + '</button>' : '') + '</div>';
    (document.body || document.documentElement).appendChild(d);
    var b = d.querySelector('button'); if (b) b.onclick = o.back;
  }
  window.GLH = { ok: ok, card: card, html: html };
})();
