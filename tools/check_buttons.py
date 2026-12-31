#!/usr/bin/env python3
"""星燈鎮的按鈕規格（2027/1/1 Harry「有些功能性按鈕沒有一樣的規格」）：
可以做的事一律用 dev/home3d/fkey.js（走近的圓鈕 fk、並排長鈕 fkb、全螢幕離開 fkdock）。
以前只寫在文件裡，新功能照樣各做各的，所以改成擋下來。check.sh --fast 會跑。"""
import pathlib, re, sys
D = pathlib.Path(__file__).resolve().parent.parent / 'dev/home3d'
# 這些檔案本來就有自己的面板、選單、列表（不是走近的動作鈕），可以有 <button>；新檔案不行，除非真的是面板，才加進來
PANEL = {'fkey.js', 'accessories.js', 'avatar.js', 'cozy.js', 'fashion.js', 'fishing.js', 'gallery.js', 'garden.js', 'homelook.js', 'island.js',
         'island_old.js', 'journal.js', 'life.js', 'newtown.js', 'notices.js', 'quests.js', 'src.js', 'stroll.js', 'together.js', 'wardrobe.js', 'campfun.js'}
OLD = ('walkAction', 'lfact', 'i3cb', 'i3door')
bad = []
for f in sorted(D.glob('*.js')):
    if f.name in ('island_old.js', 'life.js', 'seatbtn.js'): continue   # 舊版島（不支援新畫質的裝置）還在用 lfact
    s = f.read_text()
    for w in OLD:
        if re.search(r'\b%s\b' % w, s): bad.append('%s：還在用舊按鈕 %s' % (f.name, w))
    if f.name in PANEL: continue
    for i, l in enumerate(s.split('\n'), 1):
        if re.search(r"createElement\(['\"]button", l) or re.search(r'<button(?![^>]*class="fkb)', l):
            bad.append('%s:%d 自己做了按鈕，請改用 fkey.js 的 fk／fkb／fkdock' % (f.name, i))
if bad:
    print('  ✗ 星燈鎮按鈕規格：'); print('\n'.join('    ' + b for b in bad)); sys.exit(1)
print('  ✓ 星燈鎮按鈕規格')
