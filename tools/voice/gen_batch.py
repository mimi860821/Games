"""批次合成：python gen_batch.py <BreezyVoice> <model> <out> <lines.json> <threads>；已存在的就跳過"""
import os, sys, json, time
BV, MODEL, OUT, LIST, TH = sys.argv[1:6]
import torch; torch.set_num_threads(int(TH))
sys.path.insert(0, BV); sys.path.insert(0, os.path.join(BV, 'third_party', 'Matcha-TTS')); os.chdir(BV)
import single_inference as si
from g2pw import G2PWConverter
PROMPT_WAV = os.path.join(BV, 'data', 'example.wav')
PROMPT_TEXT = '在密碼學中，加密是將明文資訊改變為難以讀取的密文內容，使之不可讀的方法。只有擁有解密方法的對象，經由解密過程，才能將密文還原為正常可讀的內容。'
lines = [l for l in json.load(open(LIST)) if not os.path.exists(os.path.join(OUT, l['id'] + '.wav'))]
os.makedirs(OUT, exist_ok=True)
cv = si.CustomCosyVoice(MODEL); g2p = G2PWConverter()
for l in lines:
    t = time.time(); tmp = os.path.join(OUT, l['id'] + '.tmp.wav')
    si.single_inference(PROMPT_WAV, l['text'], tmp, cv, g2p, PROMPT_TEXT)
    os.replace(tmp, os.path.join(OUT, l['id'] + '.wav'))
    print('DONE', l['id'], l['text'], round(time.time() - t), 's', flush=True)
print('ALLDONE', flush=True)
