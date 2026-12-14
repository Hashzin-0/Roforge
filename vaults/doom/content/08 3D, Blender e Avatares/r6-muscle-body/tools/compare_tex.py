# Prove a pipeline change gives the SAME result: compare every texture PNG in two tex folders pixel by pixel.
# usage: python compare_tex.py <tex_dir_a> <tex_dir_b> [name_filter]
import sys, os, numpy as np
from PIL import Image
a, b = sys.argv[1], sys.argv[2]; flt = sys.argv[3] if len(sys.argv) > 3 else ""
worst = 0; n = 0
for f in sorted(os.listdir(a)):
    if not f.endswith(".png") or flt not in f or not os.path.exists(os.path.join(b, f)): continue
    x = np.asarray(Image.open(os.path.join(a, f)).convert("RGB"), np.int16); y = np.asarray(Image.open(os.path.join(b, f)).convert("RGB"), np.int16)
    if x.shape != y.shape: print(f"{f:<28} SIZE DIFFERS {x.shape} vs {y.shape}"); worst = 999; continue
    d = np.abs(x - y); diff = int((d.max(2) > 0).sum()); mx = int(d.max()); worst = max(worst, mx); n += 1
    print(f"{f:<28} max diff {mx:3d}/255   pixels differing {diff:7d} ({100 * diff / d[..., 0].size:.3f}%)   mean {d.mean():.4f}")
print("COMPARED", n, "textures | WORST max diff", worst, "| IDENTICAL" if worst == 0 else "")
