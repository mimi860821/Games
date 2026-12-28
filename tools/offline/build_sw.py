"""產生 sw.js 裡的離線檔案清單（每個檔案的內容雜湊與大小）。

用法（在 repo 根目錄）：
  python3 tools/offline/build_sw.py          更新 sw.js
  python3 tools/offline/build_sw.py --check  只檢查清單是不是最新（不是就回傳 1）

收錄規則：index.html、manifest.webmanifest，以及 games/、common/、icons/ 底下
git 有追蹤或尚未加入但沒被忽略的檔案（副檔名在 EXTS 內）。
games/<名稱>/index.html 會記成 ./games/<名稱>/（網址就是這樣開的）。
新增遊戲、換圖、加錄音後跑一次就好，不用手動改版本號。
"""
import hashlib, json, os, re, subprocess, sys

ROOT = os.path.abspath(os.environ.get('KID_SITE_ROOT') or os.path.join(os.path.dirname(__file__), '..', '..'))
SW = os.path.join(ROOT, 'sw.js')
EXTS = {'.html', '.js', '.css', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif', '.mp3', '.m4a', '.ogg', '.wav',
        '.woff', '.woff2', '.ttf', '.otf', '.json', '.webmanifest', '.ico'}
TOP = ('index.html', 'manifest.webmanifest')
DIRS = ('games/', 'common/', 'icons/')
BEGIN = '// ==== 自動產生：tools/offline/build_sw.py（請勿手改這一段） ===='
END = '// ==== 自動產生結束 ===='


def listed():
    try:
        top = subprocess.run(['git', 'rev-parse', '--show-toplevel'], cwd=ROOT, capture_output=True, check=True, text=True).stdout.strip()
        if os.path.realpath(top) != os.path.realpath(ROOT): raise OSError('不是 repo 根目錄')
        out = subprocess.run(['git', 'ls-files', '-co', '--exclude-standard', '-z'], cwd=ROOT, capture_output=True, check=True).stdout
        return out.decode().split('\0')
    except (OSError, subprocess.CalledProcessError):  # 沒有 git（例如測試用的網站複本）：直接掃資料夾
        return [os.path.relpath(os.path.join(d, n), ROOT).replace(os.sep, '/') for top in DIRS for d, _, ns in os.walk(os.path.join(ROOT, top)) for n in ns] + list(TOP)


def files():
    got = []
    for f in listed():
        if not f or not os.path.isfile(os.path.join(ROOT, f)): continue
        if f in TOP or (f.startswith(DIRS) and os.path.splitext(f)[1].lower() in EXTS): got.append(f)
    return sorted(set(got))


def digest(path):
    with open(path, 'rb') as fh: return hashlib.sha256(fh.read()).hexdigest()[:16]


def manifest():
    m = {}
    for f in files():
        full = os.path.join(ROOT, f); h, n = digest(full), os.path.getsize(full)
        if f == 'index.html': m['./'] = [h, n]
        g = re.fullmatch(r'games/([^/]+)/index\.html', f)
        m['./games/%s/' % g.group(1) if g else './' + f] = [h, n]
    return dict(sorted(m.items(), key=lambda kv: (kv[0] != './', kv[0])))


def block(m, code=''):
    # 版本號 = 檔案清單 + sw.js 自己的程式，兩者任一改變就是新版
    ver = hashlib.sha256((json.dumps(m, sort_keys=True) + '\n' + code).encode()).hexdigest()[:12]
    lines = [BEGIN, f"const VERSION = '{ver}';", '// 路徑: [內容雜湊（SHA-256 前 16 碼）, 位元組]', 'const FILES = {']
    lines += [f"  '{k}': ['{h}', {n}]," for k, (h, n) in m.items()]
    lines += ['};', END]
    return '\n'.join(lines), ver


def main():
    s = open(SW, encoding='utf-8').read()
    a, b = s.find(BEGIN), s.find(END)
    if a < 0 or b < 0: sys.exit('sw.js 找不到自動產生區塊的標記')
    new, ver = block(manifest(), s[:a] + s[b + len(END):])
    t = s[:a] + new + s[b + len(END):]
    if '--check' in sys.argv:
        if t != s: print('sw.js 的離線清單不是最新的，請跑 python3 tools/offline/build_sw.py'); sys.exit(1)
        print('sw.js 離線清單是最新的（版本 %s）' % ver); return
    if t != s: open(SW, 'w', encoding='utf-8').write(t)
    m = manifest()
    print('版本 %s：' % ver + '%d 個路徑、%d 份不同內容、%.1f MB' % (len(m), len({h for h, _ in m.values()}), sum(n for h, n in {v[0]: v for v in m.values()}.values()) / 1e6))


if __name__ == '__main__':
    main()
