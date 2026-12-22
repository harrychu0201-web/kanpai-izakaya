#!/usr/bin/env python3
"""盲測驗收（2026/12/22 使用者同意）：交件前讓「完全不知道我想畫什麼」的人先認一次。

起因：拉麵看不出是麵、筍乾像三條線、叉燒飯生料像成品，都是玩家投訴才發現。我自己看自己畫的東西，
一定會「腦補」，所以改成找沒看過需求的獨立助手，只問「這是什麼」。認不出來＝沒過，不准上線。

用法：
  python3 tools/blind_review.py 圖1.png 圖2.png ... --out /tmp/blind   # 每張圖編號、縮成玩家實際看到的大小，拼成一張
  會輸出 /tmp/blind/sheet.png 和 /tmp/blind/prompt.txt
然後用 Agent 工具開一個新的助手（不要用 fork，不要給任何遊戲背景），prompt 就是 prompt.txt 的內容，圖路徑附上。
助手回來的答案跟「應該是什麼」逐張對：說不出來、說錯、說得很猶豫的都算沒過，改完重做一次，不准只重新解釋。
--scale 預設 1：用玩家手機上實際的大小，不要放大（放大看起來都像樣）。
"""
import argparse, os, sys
from PIL import Image, ImageDraw


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('images', nargs='+')
    ap.add_argument('--out', default='/tmp/blind')
    ap.add_argument('--scale', type=float, default=1.0)
    ap.add_argument('--cell', type=int, default=220, help='每格最大邊長（玩家實際看到的大小附近）')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    cell = int(a.cell * a.scale)
    cols = min(4, len(a.images))
    rows = (len(a.images) + cols - 1) // cols
    pad, lab = 12, 22
    sheet = Image.new('RGB', (cols * (cell + pad) + pad, rows * (cell + lab + pad) + pad), (40, 40, 40))
    d = ImageDraw.Draw(sheet)
    for i, path in enumerate(a.images):
        im = Image.open(path).convert('RGBA')
        im.thumbnail((cell, cell))
        bg = Image.new('RGBA', im.size, (60, 50, 45, 255))
        bg.alpha_composite(im)
        x = pad + (i % cols) * (cell + pad)
        y = pad + (i // cols) * (cell + lab + pad)
        d.text((x, y), '#%d' % (i + 1), fill=(255, 255, 255))
        sheet.paste(bg.convert('RGB'), (x, y + lab))
    sheet.save(os.path.join(a.out, 'sheet.png'))
    n = len(a.images)
    prompt = (
        '這是一個手機遊戲裡的 %d 張小圖（編號 #1 到 #%d），玩家只會看到這個大小、看一兩秒。'
        '你完全不知道這個遊戲，也不要猜設計者的意圖。請逐張回答：1. 你第一眼覺得這是什麼東西（一個名詞）；'
        '2. 你有多確定（很確定／有點猜／看不出來）；3. 如果是食物，它看起來是生的還是做好的；'
        '4. 一句話講哪裡讓你看不懂或覺得不舒服。只回答你看到的，不要客氣、不要替它解釋。'
        '圖片路徑：%s' % (n, n, os.path.join(a.out, 'sheet.png')))
    open(os.path.join(a.out, 'prompt.txt'), 'w', encoding='utf-8').write(prompt)
    print('已產生', os.path.join(a.out, 'sheet.png'), '和 prompt.txt')


if __name__ == '__main__':
    main()
