#!/usr/bin/env bash
# 上線前檢查。平常用 --fast（語法 + 版本號），遊戲情境只跑改到的部分（check_game.py --only …），見 CLAUDE.md。
# 用法：tools/check.sh          整套（含全部 headless Chrome 真實點擊；平常不用）
#       tools/check.sh --fast   只跑語法 + sw.js 版本號（幾秒）
set -uo pipefail
cd "$(dirname "$0")/.."
fail=0
FAST=0; [ "${1:-}" = "--fast" ] && FAST=1

echo "▶ 1/3 語法"
if git grep -nE "^(<<<<<<<|>>>>>>>) " -- . ; then echo "❌ 檔案裡還有合併衝突記號，不能上線"; exit 1; fi
node tools/syntax_check.js || fail=1
node tools/lbmerge_test.js || fail=1   # 排行榜上傳合併規則（防止成績被蓋掉）
node tools/wgsave_test.js || fail=1    # 和果子屋存檔（搬移、讀壞、舊版升級）
python3 -I tools/check_buttons.py || fail=1    # 星燈鎮的動作按鈕都走 fkey.js

echo "▶ 2/3 sw.js 版本號"
cur=$(sed -n "s/^const CACHE='izakaya-v\([0-9]*\)'.*/\1/p" sw.js | head -1)
if git fetch --depth=1 origin main >/dev/null 2>&1; then
  remote=$(git show origin/main:sw.js | sed -n "s/^const CACHE='izakaya-v\([0-9]*\)'.*/\1/p" | head -1)
  # 除了文件與工具以外，有任何遊戲檔案和遠端不同，版本號就必須比遠端大
  changed=$(git diff --name-only origin/main -- . ':!tools' ':!CLAUDE.md' ':!AGENTS.md' ':!HANDOFF.md' ':!MEMORY.md' ':!TASKS.md' ':!CHANGELOG.md' ':!README.md' ':!.github' ':!.claude' | grep -v '^sw.js$' || true)
  if [ -n "$changed" ] && [ "$cur" -le "$remote" ]; then
    echo "  ✗ 遊戲檔案有改（$(echo "$changed" | tr '\n' ' ')），但 sw.js 是 v$cur，遠端已經是 v$remote。請先跑 tools/bump_sw.sh"
    fail=1
  else
    echo "  ✓ sw.js v$cur（遠端 v$remote）"
  fi
else
  echo "  ✗ 抓不到遠端 main，無法確認版本號有沒有撞號"; fail=1
fi

if [ "$FAST" -eq 1 ]; then
  echo "▶ 3/3 遊戲檢查：--fast 模式，略過（只驗了語法與版本號）"
else
  echo "▶ 3/3 遊戲檢查（headless Chrome・真實點擊；視機器快慢約 3～25 分鐘，慢的機器月影酒吧情境就要 6 分鐘，不設逾時、跑完為止）"
  # 開跑前先清掉殘留的 chrome 程序（不然頁面載入會卡住）。不設逾時：以前 8 分鐘逾時會把慢機器上正常在跑的檢查砍掉，重跑也一樣被砍，白白浪費時間。
  pkill -f 'chrome.*--headless' >/dev/null 2>&1 || true
  python3 -u -I tools/check_game.py || fail=1
fi

if [ "$fail" -ne 0 ]; then echo; echo "❌ check.sh 失敗：修好後再跑一次。"; exit 1; fi
echo; if [ "$FAST" -eq 1 ]; then echo "✅ check.sh --fast 通過（未跑遊戲檢查）"; else echo "✅ check.sh 全部通過"; fi
