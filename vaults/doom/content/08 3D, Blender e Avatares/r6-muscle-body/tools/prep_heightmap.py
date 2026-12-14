# Cut a ChatGPT height-map sheet (front | back | side on black) into per-view height arrays + silhouette profiles.
# usage: python prep_heightmap.py <sheet.png> <out_dir>
#   writes front.npy / back.npy / side.npy (float 0..1, background padded with the nearest torso value, lightly blurred)
#   and profile.json: per-height (bottom -> top, 64 samples) front width ratio and side front/back silhouette offsets.
import sys, json, os, numpy as np
from PIL import Image
from scipy import ndimage
src, out = sys.argv[1], sys.argv[2].rstrip("/\\") + "/"
a = np.asarray(Image.open(src).convert("L")).astype(float) / 255
m = a > 0.08
lab, n = ndimage.label(m)
objs = sorted([s for s in ndimage.find_objects(lab) if (s[0].stop - s[0].start) * (s[1].stop - s[1].start) > 20000], key=lambda s: s[1].start)
names = os.environ.get("PREP_NAMES", "front,back,side").split(",")   # arm sheet: PREP_NAMES=front,back,outer,inner
assert len(objs) == len(names), f"expected {len(names)} panels, found {len(objs)}"
NEUTRAL_BY_VIEW = {"back": 6}   # the back reads best near its darkest grey (its trap/spine area must stay raised, not clamp to a floor)
NEUTRAL_PCT = 25   # base box surface = this percentile of the view (most of the surface is muscle above it)
LO_SIGMA = 30   # px blur of the large-form layer: slopes of this layer stay gentle
ERODE = 8   # px trimmed off each view outline (drawn rounded-edge shading)
DOME = {}   # e.g. {"front": 26}: round flat plateaus. Off by default: on 2026-11-29 it made the front worse (user review); fix the reference instead
prof = {}
for name, s in zip(names, objs):
    sub = a[s].copy(); mk = m[s]
    # pad background with nearest torso pixel (no black bleeding into the rim), then blur JPEG/WebP noise
    # mask separate from height: shrink the torso mask past the drawn outline shading, then fill everything outside it
    # (rim + black background) from the nearest interior pixel -> the background can never pull geometry inward
    mk_e = ndimage.binary_erosion(mk, iterations=ERODE)
    _, (iy, ix) = ndimage.distance_transform_edt(~mk_e, return_indices=True)
    sub = sub[iy, ix]; sub = ndimage.gaussian_filter(sub, 2.5)          # kill 8-bit / WebP banding
    med = float(np.median(a[s][mk_e]))
    sub = sub + 0.7 * (ndimage.gaussian_filter(sub, 18) - med)        # large-form pass: muscle bellies get volume, not plateaus
    # PROFILE CORRECTION (cross-section study 2026-11-29): the AI paints each muscle as a radial gradient, which traces
    # as a pointed cone. Inside the given zones, every point is re-expressed between its local groove floor L and crest
    # U (smoothed grey erosion / dilation), then reshaped: wide crest, gradual rolloff, floor raised (shallow groove).
    ZONES = json.loads(os.environ.get("PROFILE_ZONES", "[]")).get(name, []) if os.environ.get("PROFILE_ZONES") else []
    if ZONES:   # zone = [x0, x1, z0, z1] or [x0, x1, z0, z1, {"win":..,"pow":..,"floor":..,"amp":..,"feather":..}]
        Hh, Ww = sub.shape; PC0 = json.loads(os.environ.get("PROFILE_PARAMS", "{}"))
        out_ = sub.copy()
        for zone in ZONES:
            zx0, zx1, zz0, zz1 = zone[:4]; PC = dict(PC0); PC.update(zone[4] if len(zone) > 4 else {})
            win = int(PC.get("win", 70)); POW = PC.get("pow", 2.2); G = PC.get("floor", 0.35); AMPL = PC.get("amp", 0.85)
            Lm = ndimage.gaussian_filter(ndimage.grey_erosion(sub, size=(win, win)), win / 4)
            Um = ndimage.gaussian_filter(ndimage.grey_dilation(sub, size=(win, win)), win / 4)
            t = np.clip((sub - Lm) / np.maximum(Um - Lm, 1e-4), 0, 1)
            Lr = Lm + G * (Um - Lm)
            shaped = Lr + (Um - Lr) * AMPL * (1 - (1 - t) ** POW)
            c0, c1 = int((zx0 + 1) / 2 * (Ww - 1)), int((zx1 + 1) / 2 * (Ww - 1)); r0, r1 = int((1 - zz1 / 2) * (Hh - 1)), int((1 - zz0 / 2) * (Hh - 1))
            zm = np.zeros_like(sub); zm[r0:r1, c0:c1] = 1; zm = ndimage.gaussian_filter(zm, PC.get("feather", 12))
            out_ = out_ * (1 - zm) + shaped * zm
        sub = out_
    if name in DOME:   # flat-topped plateaus with sharp gaps (common on AI front views) -> rounded muscle bellies
        crease = sub < ndimage.gaussian_filter(sub, 10) - 0.025
        dist = ndimage.distance_transform_edt(~crease); R = DOME[name]
        dome = 1 - (1 - np.clip(dist / R, 0, 1)) ** 2                    # 0 in the crease, rising round to 1 at R px
        dome = ndimage.gaussian_filter(dome, 2.0)
        lf = ndimage.gaussian_filter(sub, 20)
        rounded = lf + 0.30 * (dome - 1) + 0.12
        sub = 0.35 * sub + 0.65 * rounded
    np.save(out + name + ".npy", sub.astype(np.float32))
    np.save(out + name + "_lo.npy", ndimage.gaussian_filter(sub, LO_SIGMA).astype(np.float32))   # large-form layer (frequency split)
    H, Wd = mk.shape
    rows = np.linspace(H - 1, 0, 256).astype(int)     # bottom -> top
    left = np.array([np.argmax(mk[r]) if mk[r].any() else 0 for r in rows], float)
    right = np.array([Wd - 1 - np.argmax(mk[r][::-1]) if mk[r].any() else Wd - 1 for r in rows], float)
    left = ndimage.gaussian_filter1d(left, 6, mode="nearest"); right = ndimage.gaussian_filter1d(right, 6, mode="nearest")   # smooth outline: no kinks -> no bands
    prof[name] = {"left": (left / Wd).round(5).tolist(), "right": (right / Wd).round(5).tolist(), "median": float(np.median(sub[mk_e])), "neutral": float(np.percentile(sub[mk_e], NEUTRAL_BY_VIEW.get(name, NEUTRAL_PCT))), "w": Wd, "h": H}
    print(name, "panel", (s[1].start, s[0].start, s[1].stop, s[0].stop), "median", round(prof[name]["median"], 3))
json.dump(prof, open(out + "profile.json", "w"))
print("PREPPED", out)
