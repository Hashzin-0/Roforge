# 8-angle + high review sheet (every pass must pass this before it is shown): grid of a000..a315 + high, labelled.
# usage: python check_sheet.py <prefix> <out.png>
import sys
from PIL import Image, ImageDraw
pre, out = sys.argv[1], sys.argv[2]
names = ["a000", "a045", "a090", "a135", "a180", "a225", "a270", "a315", "high"]
ims = [Image.open(f"{pre}_{n}.png").convert("RGB").resize((400, 400)) for n in names]
sheet = Image.new("RGB", (400 * 5, 400 * 2), (30, 30, 32)); d = ImageDraw.Draw(sheet)
for i, (n, im) in enumerate(zip(names, ims)):
    x, y = (i % 5) * 400, (i // 5) * 400; sheet.paste(im, (x, y)); d.text((x + 8, y + 6), n, fill=(230, 230, 230))
sheet.save(out); print("SHEET", out)
