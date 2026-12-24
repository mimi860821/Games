#!/usr/bin/env python3
"""素材索引產生器：掃描 games/、common/ 與 icons/covers/ 的圖片，產生 docs/ASSET-CATALOG.md 和縮圖總覽。

只讀取素材，不會搬動、刪除、壓縮或改寫任何圖片。可以重複執行：內容沒變的檔案不會被改寫。

用法（在 repo 根目錄）：
    python3 tools/assets/catalog.py            產生／更新
    python3 tools/assets/catalog.py --check    只檢查索引是不是最新（不寫檔；過期就回傳 1）

需要 Pillow（pip install pillow）。
"""
import argparse
import hashlib
import io
import os
import re
import sys
from collections import defaultdict

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SCAN = ['games', 'common', 'icons/covers']     # icons/covers/ 是首頁用的遊戲封面（ART-STYLE.md），還沒有也沒關係
# 特殊分類（不是某一款遊戲）：內部代號 → (索引裡的名稱, 縮圖標題, 資料夾)
SPECIAL = {
    '_covers': ('遊戲封面 `icons/covers/`', 'icons/covers/', 'icons/covers'),
    '_common': ('共用 `common/`', 'common/', 'common'),
}
EXTS = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'}
OUT_MD = 'docs/ASSET-CATALOG.md'
OUT_SHEETS = 'docs/assets'            # 縮圖總覽 docs/assets/<群組>.jpg
THUMB = 96                            # 縮圖邊長
COLS = 10
SPEC = (512, 512)                     # CLAUDE.md 的圖片規格
BIG = 300 * 1024                      # 超過就提醒（不會自動壓縮）
# 縮圖上的字只用英數（檔名、資料夾名），不需要中文字型
FONT_CANDIDATES = [
    '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    '/System/Library/Fonts/Supplemental/Arial.ttf',
    'C:/Windows/Fonts/arial.ttf',
]


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, '/')


def scan():
    files = []
    for top in SCAN:
        if not os.path.isdir(os.path.join(ROOT, top)):
            continue
        for d, dirs, fs in os.walk(os.path.join(ROOT, top)):
            dirs[:] = sorted(x for x in dirs if not x.startswith('.'))
            for f in sorted(fs):
                if os.path.splitext(f)[1].lower() in EXTS:
                    files.append(os.path.join(d, f))
    return files


def group_of(path):
    """所屬：games/<遊戲>/… → 遊戲資料夾名；icons/covers/… → _covers；common/… → _common"""
    r = rel(path)
    if r.startswith('icons/covers/'):
        return '_covers'
    parts = r.split('/')
    return parts[1] if parts[0] == 'games' else '_common'


def is_game(g):
    return not g.startswith('_')


def game_names():
    """遊戲中文名稱（從首頁卡片抓），沒有就用資料夾名"""
    names = {}
    try:
        html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
        for m in re.finditer(r'href="games/([^/"]+)/"[\s\S]{0,400}?<(?:b|h2|h3|span class="name")[^>]*>([^<]+)<', html):
            names.setdefault(m.group(1), m.group(2).strip())
    except OSError:
        pass
    return names


def alpha_info(im):
    """回傳 ('透明', 透明比例) / ('不透明 alpha', 0) / ('無 alpha', 0)"""
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        a = im.convert('RGBA').getchannel('A')
        lo, _ = a.getextrema()
        if lo < 255:
            hist = a.histogram()
            clear = sum(hist[:8])
            return '透明', clear / (im.width * im.height)
        return '有 alpha 但全不透明', 0.0
    return '無透明', 0.0


def analyse(path):
    raw = open(path, 'rb').read()
    info = {
        'path': rel(path), 'group': group_of(path), 'name': os.path.basename(path),
        'bytes': len(raw), 'sha': hashlib.sha256(raw).hexdigest(), 'ext': os.path.splitext(path)[1].lower(),
        'w': None, 'h': None, 'mode': '', 'alpha': '向量圖', 'clear': 0.0, 'bbox': None, 'thumb': None,
    }
    if info['ext'] == '.svg':
        m = re.search(rb'viewBox="\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)', raw)
        if m:
            info['w'], info['h'] = round(float(m.group(1))), round(float(m.group(2)))
        return info
    with Image.open(io.BytesIO(raw)) as im:
        im.load()
        info['w'], info['h'], info['mode'] = im.width, im.height, im.mode
        info['alpha'], info['clear'] = alpha_info(im)
        rgba = im.convert('RGBA')
        if info['alpha'] == '透明':
            info['bbox'] = rgba.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
        t = rgba.copy()
        t.thumbnail((THUMB, THUMB), Image.LANCZOS)
        info['thumb'] = t
    return info


def usage(items):
    """哪些遊戲用到這張圖（只看 games/*/index.html 的文字，動態組出的檔名用「檔名字串」比對，僅供參考）"""
    htmls = {}
    for g in sorted(os.listdir(os.path.join(ROOT, 'games'))):
        f = os.path.join(ROOT, 'games', g, 'index.html')
        if os.path.isfile(f):
            htmls[g] = open(f, encoding='utf-8', errors='replace').read()
    try:
        home = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    except OSError:
        home = ''
    for it in items:
        if it['group'] == '_common':
            it['used'] = []
            continue
        if it['group'] == '_covers':
            it['used'] = ['首頁'] if it['path'] in home else []
            continue
        folder = os.path.dirname(it['path'])               # games/town/img
        sub = folder.split('/', 2)[2] if folder.count('/') >= 2 else ''   # img
        stem = os.path.splitext(it['name'])[0]
        used = []
        for g, h in htmls.items():
            if g == it['group']:
                continue
            if f"../{it['group']}/{sub}/{it['name']}" in h:
                used.append(g)
            elif f"../{it['group']}/{sub}/" in h and re.search(r"""['"`]""" + re.escape(stem) + r"""['"`]""", h):
                used.append(g + '?')
        it['used'] = used


def groups_of(items):
    return {i['group'] for i in items}


def fmt_size(b):
    return f'{b / 1024:.0f} KB' if b < 1024 * 1024 else f'{b / 1024 / 1024:.1f} MB'


def font(size):
    for f in FONT_CANDIDATES:
        if os.path.exists(f):
            try:
                return ImageFont.truetype(f, size)
            except OSError:
                pass
    return ImageFont.load_default()


def checker(w, h, s=8):
    im = Image.new('RGB', (w, h), (255, 255, 255))
    d = ImageDraw.Draw(im)
    for y in range(0, h, s):
        for x in range((y // s) % 2 * s, w, s * 2):
            d.rectangle([x, y, x + s - 1, y + s - 1], fill=(225, 225, 225))
    return im


def sig(items):
    """縮圖總覽的輸入指紋：檔名＋內容雜湊。沒變就不重畫（JPEG 每台電腦壓出來的位元組不一定一樣）"""
    return hashlib.sha256('|'.join(i['path'] + ':' + i['sha'] for i in items).encode()).hexdigest()[:16]


def sheet(group, items, title):
    """一個群組一張縮圖總覽：棋盤格底（看得出透明），下面寫檔名"""
    cell_w, cell_h, head = THUMB + 16, THUMB + 30, 44
    rows = (len(items) + COLS - 1) // COLS
    W = cell_w * min(COLS, len(items)) + 16
    H = head + cell_h * rows + 8
    im = Image.new('RGB', (max(W, 420), H), (250, 247, 240))
    d = ImageDraw.Draw(im)
    d.text((10, 8), f'{title}  ({len(items)})', fill=(70, 50, 30), font=font(22))
    f_small = font(11)
    bg = checker(THUMB, THUMB)
    for i, it in enumerate(items):
        x = 8 + (i % COLS) * cell_w + 4
        y = head + (i // COLS) * cell_h
        im.paste(bg, (x, y))
        if it['thumb'] is not None:
            t = it['thumb']
            ox, oy = x + (THUMB - t.width) // 2, y + THUMB - t.height     # 底部對齊，跟遊戲裡一樣
            im.paste(t, (ox, oy), t)
        else:
            d.text((x + 30, y + 40), 'SVG', fill=(120, 120, 120), font=font(16))
        d.rectangle([x - 1, y - 1, x + THUMB, y + THUMB], outline=(200, 190, 175))
        label = os.path.splitext(it['name'])[0]
        while d.textlength(label, font=f_small) > cell_w - 6 and len(label) > 3:
            label = label[:-2] + '…'
        d.text((x, y + THUMB + 3), label, fill=(60, 60, 60), font=f_small)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=82, optimize=True)
    return buf.getvalue()


def build():
    names = game_names()
    items = [analyse(p) for p in scan()]
    usage(items)
    by_group = defaultdict(list)
    for it in items:
        by_group[it['group']].append(it)
    groups = sorted(by_group, key=lambda g: (not is_game(g), g))
    dups = defaultdict(list)
    for it in items:
        dups[it['sha']].append(it)
    dup_sets = [v for v in dups.values() if len(v) > 1]
    for v in dup_sets:
        for it in v:
            it['dup'] = [o['path'] for o in v if o is not it]

    outputs = {}
    old_md = ''
    if os.path.exists(os.path.join(ROOT, OUT_MD)):
        old_md = open(os.path.join(ROOT, OUT_MD), encoding='utf-8').read()
    sigs = {}
    for g in groups:
        sigs[g] = sig(by_group[g])
        f = os.path.join(ROOT, OUT_SHEETS, g + '.jpg')
        if f'<!-- sheet {g} {sigs[g]} -->' in old_md and os.path.exists(f):
            continue        # 這組圖沒變，縮圖總覽不用重畫
        title = SPECIAL[g][1] if g in SPECIAL else f'games/{g}/'
        outputs[f'{OUT_SHEETS}/{g}.jpg'] = sheet(g, by_group[g], title)

    total = sum(it['bytes'] for it in items)
    L = []
    L.append('# 素材索引（自動產生）')
    L.append('')
    L.append('> ⚠️ 這份檔案由 `python3 tools/assets/catalog.py` 產生，**請不要手動修改**；改了圖片重跑一次就會更新。')
    L.append('> 縮圖總覽在 [`docs/assets/`](assets/)，每個遊戲一張（棋盤格表示透明、圖片底部對齊）；遊戲封面 `icons/covers/` 和共用 `common/` 各自一類。')
    L.append('> 掃描範圍：' + '、'.join(f'`{d}/`' for d in SCAN) + '。')
    L.append('')
    L.append(f'共 **{len(items)}** 張圖、{len(groups)} 個資料夾、合計 {fmt_size(total)}。')
    L.append('')
    L.append('## 總覽')
    L.append('')
    L.append('| 所屬 | 張數 | 大小 | 縮圖總覽 | 其他遊戲有用到 |')
    L.append('|---|---:|---:|---|---|')
    for g in groups:
        its = by_group[g]
        users = sorted({u.rstrip('?') for it in its for u in it.get('used', [])})
        label = SPECIAL[g][0] if g in SPECIAL else f"{names.get(g, g)} `{g}`"
        L.append(f"| {label} | {len(its)} | {fmt_size(sum(i['bytes'] for i in its))} | [{g}.jpg](assets/{g}.jpg) | {', '.join(users) if users else '—'} |")
    L.append('')

    # 提醒
    warn = []
    for it in items:
        if it['ext'] == '.svg':
            continue
        w = []
        if (it['w'], it['h']) != SPEC and it['group'] != '_common':
            w.append(f"{it['w']}×{it['h']}（規格 512×512）")
        if it['alpha'] != '透明' and is_game(it['group']):      # 封面可以不透明
            w.append(f"{it['alpha']}（規格是透明背景）")
        if it['bytes'] > BIG:
            w.append(f"{fmt_size(it['bytes'])}，檔案比較大")
        if w:
            warn.append(f"- `{it['path']}`：" + '；'.join(w))
    if warn:
        warn.insert(0, '跟 CLAUDE.md 圖片規格不同的地方，只是提醒；有些是刻意的（例如塗鴉上色的著色頁是 1000×1000 白底線稿）。')
        warn.insert(1, '')
    L.append('## 重複的圖片（內容完全相同）')
    L.append('')
    if dup_sets:
        L.append('只列出來，不會自動刪除；要整併請另外討論（會影響遊戲的引用路徑）。')
        L.append('')
        for v in dup_sets:
            L.append(f"- {fmt_size(v[0]['bytes'])}：" + '、'.join(f"`{i['path']}`" for i in v))
    else:
        L.append('沒有。')
    L.append('')
    L.append('## 需要注意')
    L.append('')
    L.extend(warn or ['沒有。'])
    L.append('')
    L.append('## 明細')
    L.append('')
    L.append('欄位說明：')
    L.append('- **內容範圍**：不透明像素的外框（左,上,右,下），程式裁切、對齊會用到；底部 512 表示貼齊下緣。')
    L.append('- **其他遊戲**：寫死路徑的引用直接列出；後面有「?」的是用檔名字串比對到的（程式動態組檔名），僅供參考。')
    L.append('')
    for g in groups:
        its = by_group[g]
        title = SPECIAL[g][0] if g in SPECIAL else f"{names.get(g, g)}（`games/{g}/`）"
        L.append(f'### {title}')
        L.append('')
        L.append(f'<!-- sheet {g} {sigs[g]} -->')
        L.append(f'縮圖總覽：[assets/{g}.jpg](assets/{g}.jpg)')
        L.append('')
        L.append('| 預覽 | 檔名 | 路徑 | 尺寸 | 大小 | 透明 | 內容範圍 | 其他遊戲 | 重複 |')
        L.append('|---|---|---|---|---:|---|---|---|---|')
        for it in its:
            size = f"{it['w']}×{it['h']}" if it['w'] else '—'
            tr = it['alpha'] + (f"（{it['clear'] * 100:.0f}% 透明）" if it['alpha'] == '透明' else '')
            bb = ','.join(map(str, it['bbox'])) if it['bbox'] else '—'
            used = ', '.join(it.get('used', [])) or '—'
            dup = '⚠️ ' + ', '.join(f'`{d}`' for d in it['dup']) if it.get('dup') else ''
            L.append(f"| <img src=\"../{it['path']}\" width=\"48\"> | {it['name']} | `{it['path']}` | {size} | {fmt_size(it['bytes'])} | {tr} | {bb} | {used} | {dup} |")
        L.append('')
    outputs[OUT_MD] = ('\n'.join(L) + '\n').encode('utf-8')
    return outputs, items, dup_sets


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--check', action='store_true', help='只檢查是否最新，不寫檔')
    a = ap.parse_args()
    outputs, items, dup_sets = build()
    # 已經不存在的群組，舊的縮圖總覽要拿掉。只刪「上一版索引裡記錄是本工具產生的」縮圖
    # （<!-- sheet 名稱 指紋 --> 標記），別人放進 docs/assets/ 的檔案一律不碰。
    stale = []
    md = os.path.join(ROOT, OUT_MD)
    if os.path.exists(md):
        made = set(re.findall(r'<!-- sheet (\S+) [0-9a-f]+ -->', open(md, encoding='utf-8').read()))
        live = groups_of(items)
        stale = [f'{OUT_SHEETS}/{g}.jpg' for g in sorted(made - live) if os.path.exists(os.path.join(ROOT, OUT_SHEETS, g + '.jpg'))]
    changed = []
    for p, data in outputs.items():
        f = os.path.join(ROOT, p)
        old = open(f, 'rb').read() if os.path.exists(f) else None
        if old != data:
            changed.append(p)
            if not a.check:
                os.makedirs(os.path.dirname(f), exist_ok=True)
                open(f, 'wb').write(data)
    if not a.check:
        for p in stale:
            os.remove(os.path.join(ROOT, p))
    print(f'{len(items)} 張圖，{len(dup_sets)} 組完全重複。')
    if a.check:
        if changed or stale:
            print('索引不是最新：' + ', '.join(changed + stale))
            sys.exit(1)
        print('索引是最新的。')
    else:
        print('更新：' + (', '.join(changed + [s + '（刪除）' for s in stale]) if changed or stale else '沒有變動'))


if __name__ == '__main__':
    main()
