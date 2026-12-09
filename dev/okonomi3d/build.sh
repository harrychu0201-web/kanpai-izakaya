#!/bin/sh
# 建置大阪燒工坊：dev/okonomi3d/src.js（＋three）→ okonomi-<hash>.js，並更新 okonomi.html 的檔名。
# 用法：先在別的資料夾 npm i three esbuild，再：  ./build.sh /path/to/node_modules
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
OUT=$(mktemp)
"$NM/.bin/esbuild" src.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --alias:three="$NM/three/build/three.module.js" --outfile="$OUT"
H=$(sha1sum "$OUT" | cut -c1-8)
# 上一版的 js 留著：玩家瀏覽器可能還快取著舊的 okonomi.html（同和果子屋 2026-12-04 的坑）
PREV=$(grep -o 'okonomi-[0-9a-f]*\.js' okonomi.html | head -1)
for f in okonomi-*.js; do [ -e "$f" ] || continue; [ "$f" = "$PREV" ] || [ "$f" = "okonomi-$H.js" ] || rm -f "$f"; done
cp "$OUT" "okonomi-$H.js"; chmod 644 "okonomi-$H.js"
sed -i "s#okonomi-[0-9a-f]*\.js#okonomi-$H.js#" okonomi.html
rm -f "$OUT"
echo "okonomi-$H.js $(wc -c < okonomi-$H.js) bytes"
