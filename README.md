# WeedDetect-DZ (WEED-002) — ARC'26 WeedDetect-AI 2026

Submission by **Team WeedDetect-DZ** (`BOUCHAREB ELAYECHE` · `BesmaInfoEnergy`) for **ARC'26 — WeedDetect-AI 2026** (Numidia Institute of Technology, Algiers):
- **Track A**: Weed Species Classification (9 classes, `256x256` RGB)
- **Track B**: Robust and Efficient Weed Recognition (`6.12 MB` ONNX, `3.57 ms` CPU batch=1)
- **Optional**: Multilingual Field Weed Recognition Assistant (Arabic, Algerian Darja, Tamazight, French, English)

---

## Verified Results (DeepWeeds Split 0)

| Metric | Value |
| :--- | :--- |
| **Backbone** | `MobileNetV3-Small` (`mobilenetv3_small_100`, 9 classes) |
| **ONNX Weight Size** | `6.12 MB` (FP32, opset 13) |
| **Median CPU Latency (batch=1)** | `3.57 ms` (`~280 FPS`, ONNX Runtime `CPUExecutionProvider`) |
| **Validation Macro-F1** | `0.9311` |
| **Test Macro-F1 (Track A, single pass)** | `0.9263` |
| **Test Macro-F1 (Track B, mirror TTA)** | `0.9296` |

---

## 1. Python Training, ONNX Export & CSV Inference (`python/train_and_eval.py`)

### Installation
```bash
pip install torch timm onnx onnxruntime onnxscript scikit-learn pandas pillow gdown
```

### Execution
```bash
python python/train_and_eval.py
```

Running `python/train_and_eval.py` automatically:
1. Clones `AlexOlsen/DeepWeeds` and downloads `images.zip` (`17,509` RGB images).
2. Trains `mobilenetv3_small_100` on `train_subset0.csv` with sqrt-balanced class weights, label smoothing (`0.05`), and Track B robustness augmentations (horizontal flip, brightness/contrast jitter, Gaussian sensor noise).
3. Evaluates Macro-F1 on `val_subset0.csv` and `test_subset0.csv`.
4. Exports `weeddetect_track_b.onnx` (`6.12 MB`), measures isolated ONNX Runtime CPU batch-1 latency & peak RSS memory, and generates `track_a_predictions.csv` and `track_b_predictions.csv` (9-class probabilities summing strictly to `1.000000`).

---

## 2. Field Weed Recognition Assistant (Web Application)

The multilingual web application runs `weeddetect_track_b.onnx` (`256x256` RGB) directly in the browser via **ONNX Runtime WebAssembly** (offline-ready, zero backend required) in **5 languages**: **Français**, **العربية**, **الدارجة الجزائرية**, **ⵜⴰⵎⴰⵣⵉⵖⵜ (Tamazight)**, and **English**.

### Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`, navigate to **WeedDetect-AI → 01. Live Vision Demo**, and load `weeddetect_track_b.onnx`.
