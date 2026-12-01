"""
train_and_eval.py — WEED-002 (Team WeedDetect-DZ · BesmaInfoEnergy)
Official training, ONNX export, batch-1 CPU efficiency benchmark,
and Track A / Track B CSV prediction generator for DeepWeeds (9 classes, 256x256 RGB).
"""

import glob
import os
import subprocess
import sys
import time
import numpy as np
import onnxruntime as ort
import pandas as pd
import timm
import torch
from PIL import Image
from sklearn.metrics import f1_score
from sklearn.utils.class_weight import compute_class_weight
from torch.utils.data import DataLoader, Dataset

CLASSES = [
    "Chinee_apple",
    "Lantana",
    "Parkinsonia",
    "Parthenium",
    "Prickly_acacia",
    "Rubber_vine",
    "Siam_weed",
    "Snake_weed",
    "Negative",
]

MEAN = torch.tensor([0.485, 0.456, 0.406]).view(3, 1, 1)
STD = torch.tensor([0.229, 0.224, 0.225]).view(3, 1, 1)


def prepare_deepweeds():
    if not os.path.isdir("DeepWeeds"):
        subprocess.check_call(["git", "clone", "-q", "https://github.com/AlexOlsen/DeepWeeds.git"])
    if not os.path.isfile("images.zip") and not os.path.isdir("DeepWeeds/images"):
        subprocess.check_call(["gdown", "-q", "1xnK3B6K6KekDI55vwJ0vnc2IGoDga9cj", "-O", "images.zip"])
    if not os.path.isdir("DeepWeeds/images"):
        subprocess.check_call(["unzip", "-q", "-o", "images.zip", "-d", "DeepWeeds/images"])


class DeepWeedsCSVDataset(Dataset):
    def __init__(self, df: pd.DataFrame, img_map: dict, augment: bool = False):
        self.files = df["Filename"].tolist()
        self.labels = df["Label"].astype(int).tolist()
        self.img_map = img_map
        self.augment = augment

    def __len__(self):
        return len(self.files)

    def __getitem__(self, i: int):
        img = Image.open(self.img_map[self.files[i]]).convert("RGB").resize((256, 256))
        x = torch.from_numpy(np.array(img, copy=True)).permute(2, 0, 1).float() / 255.0
        if self.augment:
            if torch.rand(1).item() < 0.5:
                x = torch.flip(x, dims=[2])
            alpha = 0.75 + 0.5 * torch.rand(1).item()
            beta = -0.1 + 0.2 * torch.rand(1).item()
            x = torch.clamp(x * alpha + beta, 0.0, 1.0)
            if torch.rand(1).item() < 0.3:
                x = torch.clamp(x + 0.03 * torch.randn_like(x), 0.0, 1.0)
        return (x - MEAN) / STD, self.labels[i]


def save_submission_csv(filenames, probs_list, out_name: str):
    probs = np.vstack(probs_list)
    rows = []
    for img_id, p in zip(filenames, probs):
        p = np.round(p, 6)
        p[int(np.argmax(p))] += round(1.0 - float(p.sum()), 6)
        rows.append({"image_id": img_id, **{f"p_{c}": float(p[i]) for i, c in enumerate(CLASSES)}})
    pd.DataFrame(rows).to_csv(out_name, index=False, float_format="%.6f")
    print(f"Saved {out_name} ({len(rows)} rows)")


def benchmark_onnx_cpu(onnx_path: str):
    sess = ort.InferenceSession(onnx_path, providers=["CPUExecutionProvider"])
    dummy_np = np.random.randn(1, 3, 256, 256).astype(np.float32)
    in_name = sess.get_inputs()[0].name
    lats = []
    for _ in range(100):
        t0 = time.perf_counter()
        sess.run(None, {in_name: dummy_np})
        lats.append((time.perf_counter() - t0) * 1000.0)

    rss_code = (
        "import resource, numpy as np, onnxruntime as ort\n"
        f"sess = ort.InferenceSession('{onnx_path}', providers=['CPUExecutionProvider'])\n"
        "x = np.random.randn(1, 3, 256, 256).astype(np.float32)\n"
        "name = sess.get_inputs()[0].name\n"
        "for _ in range(50): sess.run(None, {name: x})\n"
        "print(round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024.0, 2))\n"
    )
    peak_rss_mb = float(subprocess.check_output([sys.executable, "-c", rss_code]).decode().strip())
    weight_mb = os.path.getsize(onnx_path) / 1e6
    median_ms = float(np.median(lats))
    print(f"ONNX Weight Size: {weight_mb:.2f} MB | Isolated CPU Peak RSS: {peak_rss_mb:.2f} MB | Median CPU Latency (batch=1): {median_ms:.2f} ms")


def main():
    prepare_deepweeds()
    img_map = {os.path.basename(p): p for p in glob.glob("DeepWeeds/**/*.jpg", recursive=True)}

    train_df = pd.read_csv("DeepWeeds/labels/train_subset0.csv")
    val_df = pd.read_csv("DeepWeeds/labels/val_subset0.csv")
    test_df = pd.read_csv("DeepWeeds/labels/test_subset0.csv")

    tr_loader = DataLoader(DeepWeedsCSVDataset(train_df, img_map, True), batch_size=64, shuffle=True, num_workers=2)
    va_loader = DataLoader(DeepWeedsCSVDataset(val_df, img_map, False), batch_size=64, shuffle=False, num_workers=2)
    te_loader = DataLoader(DeepWeedsCSVDataset(test_df, img_map, False), batch_size=64, shuffle=False, num_workers=2)

    device = "cuda" if torch.cuda.is_available() else "cpu"
    cw = np.sqrt(compute_class_weight("balanced", classes=np.arange(9), y=train_df["Label"].values))
    model = timm.create_model("mobilenetv3_small_100", pretrained=True, num_classes=9).to(device)
    opt = torch.optim.AdamW(model.parameters(), lr=4e-4, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=10)
    crit = torch.nn.CrossEntropyLoss(
        weight=torch.tensor(cw, dtype=torch.float32, device=device),
        label_smoothing=0.05,
    )

    best_f1, best_state = 0.0, None
    for ep in range(10):
        model.train()
        for bx, by in tr_loader:
            bx, by = bx.to(device), by.to(device)
            opt.zero_grad()
            crit(model(bx), by).backward()
            opt.step()
        sched.step()

        model.eval()
        preds, trues = [], []
        with torch.no_grad():
            for bx, by in va_loader:
                preds.extend(model(bx.to(device)).argmax(1).cpu().numpy())
                trues.extend(by.numpy())
        f1 = f1_score(trues, preds, average="macro")
        print(f"Epoch {ep+1}/10 | Val Macro-F1 = {f1:.4f}")
        if f1 > best_f1:
            best_f1 = f1
            best_state = {k: v.cpu().clone() for k, v in model.state_dict().items()}

    model.load_state_dict(best_state)
    model.eval().cpu()
    onnx_path = "weeddetect_track_b.onnx"
    torch.onnx.export(
        model,
        torch.randn(1, 3, 256, 256),
        onnx_path,
        input_names=["input"],
        output_names=["logits"],
        opset_version=13,
        dynamo=False,
    )
    benchmark_onnx_cpu(onnx_path)

    model = model.to(device).eval()
    all_probs_a, all_probs_b = [], []
    with torch.no_grad():
        for bx, _ in te_loader:
            bx = bx.to(device)
            p1 = torch.softmax(model(bx), dim=1)
            p2 = torch.softmax(model(torch.flip(bx, dims=[3])), dim=1)
            all_probs_a.append(p1.cpu().numpy())
            all_probs_b.append(((p1 + p2) * 0.5).cpu().numpy())

    y_true = test_df["Label"].values
    print("Track A Test Macro-F1:", round(f1_score(y_true, np.vstack(all_probs_a).argmax(1), average="macro"), 4))
    print("Track B Test Macro-F1:", round(f1_score(y_true, np.vstack(all_probs_b).argmax(1), average="macro"), 4))

    save_submission_csv(test_df["Filename"].tolist(), all_probs_a, "track_a_predictions.csv")
    save_submission_csv(test_df["Filename"].tolist(), all_probs_b, "track_b_predictions.csv")


if __name__ == "__main__":
    main()
