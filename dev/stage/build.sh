#!/bin/sh
# 建置樣品台：dev/stage/src.js（＋three、和果子屋的 models.js／dishes.js）→ stage.js
# 用法：先在別的資料夾 npm i three esbuild，再：  ./build.sh /path/to/node_modules
# 樣品台只給作者和 Claude 看，不在遊戲裡，不用 bump sw.js。
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
"$NM/.bin/esbuild" src.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --alias:three="$NM/three/build/three.module.js" --outfile=stage.js
ls -l stage.js
