# One comparison sheet per tuning round (user 2026-12-01: "we're going back and forth, let's find a solution"):
# the REFERENCE next to several labelled variants at the same angle, so the user picks a letter instead of one
# guess per round.
# usage: python variant_sheet.py <out.png> <reference.png> <label>=<render.png> [<label>=<render.png> ...]
import sys
from PIL import Image, ImageDraw, ImageFont
out, ref, items = sys.argv[1], sys.argv[2], [a.split("=", 1) for a in sys.argv[3:]]
H = 560
def font(sz):
    for f in ("C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/arial.ttf", "DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(f, sz)
        except OSError: pass
    return ImageFont.load_default()
F = font(34)
def load(p, crop=False):
    im = Image.open(p).convert("RGB")
    if crop:   # preview renders have wide empty margins: keep the character
        w, h = im.size; im = im.crop((int(w * 0.06), int(h * 0.04), int(w * 0.94), int(h * 0.97)))
    return im.resize((int(im.width * H / im.height), H), Image.LANCZOS)
tiles = [("REFERENCE", load(ref))] + [(lab, load(p, True)) for lab, p in items]
W = sum(t.width for _, t in tiles) + 20 * (len(tiles) + 1)
sheet = Image.new("RGB", (W, H + 80), (30, 30, 34)); d = ImageDraw.Draw(sheet); x = 20
for lab, t in tiles:
    sheet.paste(t, (x, 70)); d.text((x + 6, 18), lab, fill=(255, 220, 120) if lab == "REFERENCE" else (235, 235, 245), font=F)
    x += t.width + 20
sheet.save(out); print("sheet", out, sheet.size)
