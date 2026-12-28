# 配音工具（BreezyVoice 台灣腔）

遊戲裡的語音都是預先錄好的 mp3（`common/voice/*.mp3`），清單在 `common/voice/list.js`（台詞 → 檔名）。
`common/voice.js` 會比對台詞（忽略標點和空白），有錄音就播，沒有就用平板內建 TTS。所以**新台詞不錄也能動**，只是會變成機器聲。

## 加新台詞的流程
1. 寫一個 lines json（範例在 `lines/`）：
   ```json
   [{"id": "d-baby-xxx", "key": "遊戲裡 Kid.say() 的字串", "text": "實際要念的字（通常同 key）"}]
   ```
   - `id`：檔名，英文小寫連字號；前綴慣例：`v-` 車名、`d-` 恐龍、`x-` 雜項、遊戲縮寫開頭
   - `key` 要和程式裡 `Kid.say(...)` 的字串一致（標點可以不同）
2. 合成 wav（CPU 很慢，一句約 2～4 分鐘，要用背景執行、timeout 設長）：
   ```bash
   python gen_batch.py <BreezyVoice 目錄> <model 目錄> <wav 輸出目錄> <lines.json> 2
   ```
   已經存在的 wav 會跳過，被中斷可以直接重跑接著做。
3. 轉成 mp3、更新 list.js 和 sw.js：
   ```bash
   python3 tools/voice/build_voice.py <wav 輸出目錄> <lines.json ...>
   ```
   會保留 list.js 裡原有的項目。腳本最後會自動跑 `tools/offline/build_sw.py` 更新離線清單。

mp3 處理：音調 ×1.12、速度 ×1.08（比較像跟小朋友說話）、去頭尾靜音、音量標準化，64k 單聲道。需要有 rubberband 的 ffmpeg。

## 第一次安裝（雲端容器每次都是新的，要重裝；大約 10～20 分鐘）
放在 scratchpad 之類的暫存位置，**不要放進 repo**（模型好幾 GB）。
```bash
git clone --depth 1 https://github.com/mtkresearch/BreezyVoice
uv venv -p python3.11 venv && . venv/bin/activate
uv pip install torch==2.3.1 torchaudio==2.3.1 conformer==0.3.2 diffusers==0.32.0 hydra-core==1.3.2 HyperPyYAML==1.2.2 \
  inflect==7.3.1 librosa==0.10.2 lightning==2.2.4 omegaconf==2.3.0 onnxruntime==1.16.3 "protobuf==4.25" "pydantic==2.7.0" \
  soundfile==0.12.1 WeTextProcessing==1.0.3 opencc-python-reimplemented g2pw transformers huggingface_hub "numpy<2" matplotlib wget gdown rich wheel
uv pip install --no-build-isolation --no-deps openai-whisper==20231117
```
- 模型：從 Hugging Face `MediaTek-Research/BreezyVoice` 下載 `hift.pt campplus.onnx flow.decoder.estimator.fp32.onnx flow.encoder.fp32.zip flow.pt llm.pt speech_tokenizer_v1.onnx cosyvoice.yaml configuration.json` 到 `model/`（大檔可能下載中斷，要重試）
- G2PW 注音模型：`G2PWModel-v2-onnx.zip`（Hugging Face `YC-Chen/g2pW`）解壓成 `BreezyVoice/G2PWModel`
- 執行時要 `export PYTHONUTF8=1`
- 參考聲音用 BreezyVoice 內建的 `data/example.wav`（使用者不提供自己的聲音樣本）
