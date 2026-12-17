#!/bin/sh
# 建置招牌菜試玩廚房：src.js（＋three、和果子屋的模型庫）→ kitchen-<hash>.js，並更新 kitchen.html 的檔名。
# 用法：先在別的資料夾 npm i three esbuild，再：  ./build.sh /path/to/node_modules
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
OUT=$(mktemp)
"$NM/.bin/esbuild" src.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --alias:three="$NM/three/build/three.module.js" --outfile="$OUT"
H=$(sha1sum "$OUT" | cut -c1-8)
# 上一版的 js 留著：瀏覽器可能還快取著舊的 kitchen.html（同和果子屋 2026-12-04 的坑）
PREV=$(grep -o 'kitchen-[0-9a-f]*\.js' kitchen.html | head -1)
for f in kitchen-*.js; do [ -e "$f" ] || continue; [ "$f" = "$PREV" ] || [ "$f" = "kitchen-$H.js" ] || rm -f "$f"; done
cp "$OUT" "kitchen-$H.js"; chmod 644 "kitchen-$H.js"
sed -i "s#kitchen-[0-9a-f]*\.js#kitchen-$H.js#" kitchen.html
rm -f "$OUT"
echo "kitchen-$H.js $(wc -c < kitchen-$H.js) bytes"
