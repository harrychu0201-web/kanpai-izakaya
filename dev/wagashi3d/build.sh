#!/bin/sh
# 建置和果子屋 3D 試作：dev/wagashi3d/src.js（＋three）→ wagashi-<hash>.js（全域 Wagashi3D），並更新 wagashi.html 的檔名與客人立繪清單。
# 用法：先在別的資料夾 npm i three esbuild，再：  ./build.sh /path/to/node_modules
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
OUT=$(mktemp)
"$NM/.bin/esbuild" src.js --bundle --minify --format=iife --global-name=Wagashi3D --target=es2019 --legal-comments=none --alias:three="$NM/three/build/three.module.js" --outfile="$OUT"
H=$(sha1sum "$OUT" | cut -c1-8)
# 上一版的 js 一定要留著：玩家瀏覽器會把舊的 wagashi.html 快取 10 分鐘，舊檔刪掉就整家店打不開（2026-12-04）
PREV=$(grep -o 'wagashi-[0-9a-f]*\.js' wagashi.html | head -1)
for f in wagashi-*.js; do [ "$f" = "$PREV" ] || [ "$f" = "wagashi-$H.js" ] || rm -f "$f"; done
cp "$OUT" "wagashi-$H.js"; chmod 644 "wagashi-$H.js"
sed -i "s#wagashi-[0-9a-f]*\.js#wagashi-$H.js#" wagashi.html
# 客人立繪清單（img/<名字>-<表情>-<hash>.webp），robot 不用
CH=$(cd ../../img && ls *-ok-*.webp | sed 's/-ok-.*//' | grep -v '^robot$' | while read n; do
  printf '"%s":{' "$n"; first=1
  for f in ok walk happy worry angry; do p=$(ls ${n}-${f}-*.webp 2>/dev/null | head -1); [ -n "$p" ] && { [ $first = 1 ] || printf ','; printf '"%s":"../../img/%s"' "$f" "$p"; first=0; }; done
  printf '},'; done | sed 's/,$//')
python3 - "$CH" <<'PY'
import sys,re
s=open('wagashi.html',encoding='utf-8').read()
s=re.sub(r'/\*CH\*/.*?/\*CH\*/','/*CH*/{'+sys.argv[1]+'}/*CH*/',s,flags=re.S)
open('wagashi.html','w',encoding='utf-8').write(s)
PY
echo "dev/wagashi3d/wagashi-$H.js"; ls -l "wagashi-$H.js"
