#!/usr/bin/env bash
# 準備增量更新實測用的五個網站版本（放在 $1，預設 test-output/offline-bench/sites）
#   old  = origin/main（舊版 games-v94 離線程式）
#   new  = 目前工作目錄
#   img  = new 再改一張圖（小河的小鴨）
#   game = img 再新增一款遊戲 river2（複製小河、圖片都改過）
#   big  = new 把動物小鎮 150 張共用圖都改一個像素（中斷測試用）
set -euo pipefail
cd "$(dirname "$0")/../../.."
S=${1:-test-output/offline-bench/sites}; rm -rf "$S"; mkdir -p "$S/old" "$S/new"
OLD=${OLD_REF:-origin/main}
git archive "$OLD" index.html manifest.webmanifest sw.js games common icons | tar -x -C "$S/old"
git ls-files -co --exclude-standard index.html manifest.webmanifest sw.js games common icons | tar -cf - -T - | tar -x -C "$S/new"
cp -r "$S/new" "$S/img"
python3 - "$S" <<'PY'
import sys, glob, re, shutil
from PIL import Image
S = sys.argv[1]
def poke(p, xy, c): im = Image.open(p).convert('RGBA'); im.load()[xy] = c; im.save(p)
poke(S + '/img/games/river/img/duck.png', (256, 256), (255, 0, 0, 255))
shutil.copytree(S + '/img', S + '/game')
shutil.copytree(S + '/game/games/river', S + '/game/games/river2')
for p in glob.glob(S + '/game/games/river2/img/*.png'): poke(p, (2, 2), (9, 9, 9, 9))
h = S + '/game/games/river2/index.html'; open(h, 'w').write(re.sub(r'<title>[^<]*', '<title>小河二號', open(h).read(), 1))
h = S + '/game/index.html'; s = open(h).read(); m = re.search(r'\s*<a[^>]*href="games/river/"[\s\S]*?</a>', s)
open(h, 'w').write(s.replace(m.group(0), m.group(0) + m.group(0).replace('games/river/', 'games/river2/'), 1))
shutil.copytree(S + '/new', S + '/big')
for p in glob.glob(S + '/big/games/town/img/*.png'): poke(p, (1, 1), (1, 2, 3, 4))
PY
for d in img game big; do KID_SITE_ROOT="$S/$d" python3 tools/offline/build_sw.py; done
echo "完成：$S"
