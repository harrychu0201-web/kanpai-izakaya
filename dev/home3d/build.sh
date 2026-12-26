#!/bin/sh
# 建置我的店 3D：dev/home3d/src.js（＋three）→ img/home3d-<hash>.js（立即函式，全域 Home3D）。
# 用法：先在別的資料夾 npm i three@0.187.0 esbuild @pixiv/three-vrm@3.6.0 postprocessing@6.39.6 n8ao meshoptimizer@1.3.0，再 NODE_PATH 指過去：  ./build.sh /path/to/node_modules
set -e
cd "$(dirname "$0")"
NM="${1:-/tmp/build/node_modules}"
OUT=$(mktemp)
"$NM/.bin/esbuild" src.js --bundle --minify --format=iife --global-name=Home3D --target=es2019 --legal-comments=none --loader:.glb=binary --alias:@pixiv/three-vrm="$NM/@pixiv/three-vrm/lib/three-vrm.module.js" --alias:postprocessing="$NM/postprocessing" --alias:meshoptimizer/simplifier="$NM/meshoptimizer/meshopt_simplifier.js" --alias:n8ao="$NM/n8ao" --alias:three/examples="$NM/three/examples" --alias:three="$NM/three/build/three.module.js" --outfile="$OUT"
H=$(sha1sum "$OUT" | cut -c1-8)
# 上一版不刪：還在快取裡的舊頁面會指到它（和果子屋 2026/12/04 踩過）；更早的版本手動清
cp "$OUT" "../../img/home3d-$H.js"
echo "img/home3d-$H.js"; ls -l "../../img/home3d-$H.js"
