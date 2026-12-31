#!/bin/bash
# 重新產生 games/block-island/vendor/three-cannon.js（只在升級套件時需要）
# 版本固定：three@0.188.0、cannon-es@0.20.0（皆 MIT，授權檔放在 games/block-island/vendor/）
set -e
D=$(mktemp -d); cd "$D"
npm init -y >/dev/null; npm i -s three@0.188.0 cannon-es@0.20.0 esbuild@0.28.2 >/dev/null
R=$(git -C "$OLDPWD" rev-parse --show-toplevel 2>/dev/null || echo "$OLDPWD")
cp "$R/tools/vendor/block-island/entry.js" .
npx esbuild entry.js --bundle --minify --format=iife --global-name=LIB3D --legal-comments=none --target=es2020,safari15 --outfile="$R/games/block-island/vendor/three-cannon.js"
cp node_modules/three/LICENSE "$R/games/block-island/vendor/LICENSE-three.txt"
cp node_modules/cannon-es/LICENSE "$R/games/block-island/vendor/LICENSE-cannon-es.txt"
