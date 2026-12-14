# Step 2 of the LEAK / CLIP CHECKER (see clip_check.py). System Python (numpy, scipy, PIL).
# MAGENTA blobs = covered skin that shows, CYAN = an under-layer poking out. Blobs under MIN_PX are AA specks.
# usage: python clip_report.py <out_prefix> [min_px=25]   -> <out_prefix>_views.png, report, exit 1 on leaks
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import label
PRE = sys.argv[1]; MIN_PX = int(sys.argv[2]) if len(sys.argv) > 2 else 25
files = json.load(open(PRE + "_views.json")); report = []; tiles = []
for name, f in files:
    px = np.asarray(Image.open(f).convert("RGB")).astype(np.float32) / 255; Hh = px.shape[0]
    mag = (px[..., 0] > 0.6) & (px[..., 1] < 0.35) & (px[..., 2] > 0.6); cya = (px[..., 0] < 0.35) & (px[..., 1] > 0.6) & (px[..., 2] > 0.6)
    found = []
    for kind, mask in (("SKIN", mag), ("UNDER-LAYER", cya)):
        lab, n = label(mask)
        for k in range(1, n + 1):
            ys, xs = np.where(lab == k)
            if len(ys) >= MIN_PX:
                hz = 1 - ys.mean() / Hh
                where = "head/collar" if hz > 0.78 else "chest" if hz > 0.62 else "waist" if hz > 0.46 else "thigh" if hz > 0.25 else "lower leg/feet"
                found.append((kind, int(len(ys)), where, (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))))
    report.append((name, found)); tiles.append(px)
TW, TH = 250, 320; sheet = Image.new("RGB", (TW * 5, TH * ((len(files) + 4) // 5)), (20, 20, 22)); dr = ImageDraw.Draw(sheet)
for i, (px, (name, found)) in enumerate(zip(tiles, report)):
    s = TW / px.shape[1]; im = Image.fromarray((px * 255).astype(np.uint8)).resize((TW, int(px.shape[0] * s))); x0, y0 = (i % 5) * TW, (i // 5) * TH; sheet.paste(im, (x0, y0))
    for kind, n, w, (a, b, c, d) in found: dr.rectangle([x0 + a * s - 4, y0 + b * s - 4, x0 + c * s + 4, y0 + d * s + 4], outline=(255, 30, 30), width=3)
    dr.text((x0 + 6, y0 + 6), name + ("  OK" if not found else f"  {len(found)} leak(s)"), fill=(255, 255, 255))
sheet.save(PRE + "_views.png")
bad = [r for r in report if r[1]]
for v, f in report: print("CHECK", v, "OK" if not f else "; ".join(f"{k} {n}px at {w}" for k, n, w, _ in f))
print("CLIPCHECK", "CLEAN" if not bad else f"{sum(len(f) for _, f in bad)} LEAKS in {len(bad)}/{len(report)} views", "->", PRE + "_views.png")
sys.exit(1 if bad else 0)
