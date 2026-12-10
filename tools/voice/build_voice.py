"""把 vout/*.wav 做成 D 版本（調高音調、加快）mp3 放進 common/voice/，並寫 list.js、更新 sw.js。
用法：python3 build_voice.py <wav 資料夾> <lines json ...>
（wav 資料夾裡是 gen_batch.py 產生的 <id>.wav）"""
import json, os, re, subprocess, sys
G = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); WAV = os.path.abspath(sys.argv[1]); OUT = G + '/common/voice'
os.makedirs(OUT, exist_ok=True)
keys = {'an-quiz': '聽聽看，是誰在叫？', 'an-ok-dog': '對了，是小狗'}
for f in sys.argv[2:]:
    for l in json.load(open(f)): keys[l['id']] = l['key']
# 保留已經在 list.js 的
lp = OUT + '/list.js'
old = {}
if os.path.exists(lp):
    old = json.loads(re.search(r'=\s*(\{.*\});', open(lp).read(), re.S).group(1))
inv = {v: k for k, v in old.items()}
for i, k in keys.items():
    w = os.path.join(WAV, i + '.wav'); m = os.path.join(OUT, i + '.mp3')
    if not os.path.exists(w): continue
    if not os.path.exists(m) or os.path.getmtime(m) < os.path.getmtime(w):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-af', 'rubberband=pitch=1.12:tempo=1.08:formant=preserved,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '64k', m], check=True)
    inv[i] = k
lst = {k: i for i, k in inv.items() if os.path.exists(os.path.join(OUT, i + '.mp3'))}
open(lp, 'w').write('// 自動產生：遊戲台詞 → 錄音檔（common/voice/*.mp3）\nwindow.KID_VOICE_LIST = ' + json.dumps(lst, ensure_ascii=False, indent=0) + ';\n')
s = open(G + '/sw.js').read()
s = re.sub(r"  './common/voice(/[^']+|\.js)',\n", '', s)
add = "  './common/voice.js',\n  './common/voice/list.js',\n" + ''.join(f"  './common/voice/{i}.mp3',\n" for i in sorted(set(lst.values())))
s = s.replace("  './common/kid.js',\n", "  './common/kid.js',\n" + add)
open(G + '/sw.js', 'w').write(s)
print(len(lst), 'clips')
