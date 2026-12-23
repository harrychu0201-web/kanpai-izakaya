#!/bin/sh
# 建置湯屋：src.js（＋three、和果子屋的模型庫）→ yuya-<hash>.js，並更新 yuya.html 的檔名。
# 用法：先在別的資料夾 npm i three esbuild acorn，再：  ./build.sh /path/to/node_modules
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
OUT=$(mktemp)
PRE="$(mktemp -d)"; node i18n-pre.mjs "$NM" "$PRE"   # 把中文換成 L()；缺翻譯會停在這裡
"$NM/.bin/esbuild" "$PRE/src.js" --bundle --minify --format=iife --target=es2019 --legal-comments=none --alias:three="$NM/three/build/three.module.js" --outfile="$OUT"
H=$(sha1sum "$OUT" | cut -c1-8)
# 上一版的 js 留著：瀏覽器可能還快取著舊的 yuya.html（同和果子屋 2026-12-04 的坑）
PREV=$(grep -o 'yuya-[0-9a-f]*\.js' yuya.html | head -1)
for f in yuya-*.js; do [ -e "$f" ] || continue; [ "$f" = "$PREV" ] || [ "$f" = "yuya-$H.js" ] || rm -f "$f"; done
cp "$OUT" "yuya-$H.js"; chmod 644 "yuya-$H.js"
sed -i "s#yuya-[0-9a-f]*\.js#yuya-$H.js#" yuya.html
rm -f "$OUT"
echo "yuya-$H.js $(wc -c < yuya-$H.js) bytes"
