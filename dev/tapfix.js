/* 按鈕要點很多次才有反應（2026/12/24 作者回報）——所有店共用，不要在各店另寫一份。
   原因：手機上手指按下後滑超過約 15px，瀏覽器就不送 click，但按鈕看起來有被按下去。
   做法：放開時手指還在按鈕附近（26px 內、總共滑不到 50px）就補一個 click；瀏覽器自己也送了，那一下吃掉，不會按兩次。
   用 touch 事件而不是 pointer：可以捲動的畫面手指一滑瀏覽器就送 pointercancel，之後收不到 pointerup，但 touchend 還在。
   不補的：滑鼠、清單真的捲動了、兩根手指、自己處理拖曳的東西（pointerdown 有 preventDefault）、.chip（拖食材用）。
   50px 要小於居酒屋換頁的滑動門檻 60px。遊戲頁面要放在最後面載入，排版模式的攔截才會先跑。檢查：--only tapfix。 */
(function () {
  if (window.TAPFIX) return; window.TAPFIX = 1;
  var SEL = 'button,[data-act],[data-bx],[data-tut],[data-vn],[role=button]', p = null, pd = null, eat = 0;
  function on(t, f) { window.addEventListener(t, f, { capture: true, passive: t !== 'click' }); }
  on('pointerdown', function (e) { if (e.isPrimary) pd = e; });
  on('touchstart', function (e) {
    eat = 0; p = null; if (e.touches.length !== 1 || !e.target.closest) return;
    var b = e.target.closest(SEL), t = e.touches[0]; if (b && !b.closest('.chip')) p = { b: b, t: e.target, x: t.clientX, y: t.clientY, e: e, pd: pd };
  });
  on('touchcancel', function () { p = null; });
  on('scroll', function (e) { if (p && (e.target === document || e.target.contains && e.target.contains(p.b))) p = null; });
  on('touchend', function (e) {
    var q = p, m = 26, r, d, t = e.changedTouches[0], x, y; p = null; if (!q || !t || q.e.defaultPrevented || q.pd && q.pd.defaultPrevented) return;
    x = t.clientX; y = t.clientY; d = Math.hypot(x - q.x, y - q.y); if (d < 8 || d > 50 || !q.b.isConnected || q.b.disabled) return;
    r = q.b.getBoundingClientRect(); if (!r.width || x < r.left - m || x > r.right + m || y < r.top - m || y > r.bottom + m) return;
    eat = performance.now();
    (q.t.isConnected ? q.t : q.b).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, view: window, clientX: q.x, clientY: q.y }));
  });
  on('click', function (e) { if (e.isTrusted && eat && performance.now() - eat < 700) { eat = 0; e.stopImmediatePropagation(); e.preventDefault(); } });
})();
