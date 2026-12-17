# Trace a torso from prepared height maps (prep_heightmap.py) onto ONE dense rounded R6 torso mesh.
#  1. silhouette: the side view's front/back outline per height pushes the chest forward / back out (clamped);
#     the front view's outline per height sets the width taper.
#  2. relief: every vertex moves along its normal by amp * (height - panel median), sampled from the front, back and
#     side maps with triplanar weights (|normal|^4), so corners blend instead of seaming. Top/bottom faces stay flat.
# usage: blender -b --factory-startup --python trace_torso.py -- <rig|in.blend> <maps_dir> <out.blend> [amp=0.25] [grid=0.012] [budget=0]
import bpy, bmesh, sys, json, math, os
import numpy as np
from mathutils import Vector
argv = sys.argv[sys.argv.index("--") + 1:]
SRC, MAPS, OUT = argv[0], argv[1].rstrip("/\\") + "/", argv[2]
AMP = float(argv[3]) if len(argv) > 3 else 0.25
GRID = float(argv[4]) if len(argv) > 4 else 0.012
BUDGET = int(argv[5]) if len(argv) > 5 else 0
ROUND, SIL_MAX = float(os.environ.get("TRACE_ROUND", "0.18")), 0.14   # rounder corners: cleaner rounded-rectangle outline
CLOTH = os.environ.get("R6_SKILL_DIR", os.path.expanduser("~/.claude/skills/anime-clothing")).replace("\\", "/") + "/"
if SRC == "rig":
    bpy.ops.wm.open_mainfile(filepath=CLOTH + "assets/standard_r6_rigged.blend")
    bpy.data.objects["Sketchfab_model"].rotation_euler[0] = math.radians(90)
    ico = bpy.data.objects.get("Icosphere")
    if ico: ico.hide_render = True; ico.hide_viewport = True
else:
    bpy.ops.wm.open_mainfile(filepath=SRC)
ARM = bpy.data.objects["Object_4"]; OLD = bpy.data.objects["Object_19"]
MAP = {k: np.load(MAPS + k + ".npy") for k in ("front", "back", "side")}
# FREQUENCY SPLIT (diagnosis 2026-11-29): height = large-form layer + DETAIL x (map - large-form layer). The large forms
# carry the volume with gentle slopes; the AI's few-pixel brightness jumps only survive at reduced strength.
DETAIL = float(os.environ.get("TRACE_DETAIL_MIX", "0.35"))
for k in ("front", "back", "side"):
    if os.path.exists(MAPS + k + "_lo.npy"):
        lo_ = np.load(MAPS + k + "_lo.npy"); MAP[k] = lo_ + DETAIL * (MAP[k] - lo_)
PR = json.load(open(MAPS + "profile.json"))

RIM = 0.02   # skip the outline shading ChatGPT draws around each view (it made a raised frame round every face)
def sample(img, u, v):
    """bilinear; u right, v up, both 0..1 (remapped inside the drawn rim)."""
    u = RIM + (1 - 2 * RIM) * np.clip(u, 0, 1); v = RIM + (1 - 2 * RIM) * np.clip(v, 0, 1)
    H, W = img.shape; x = u * (W - 1); y = (1 - v) * (H - 1)
    x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); x1 = np.minimum(x0 + 1, W - 1); y1 = np.minimum(y0 + 1, H - 1)
    fx = x - x0; fy = y - y0
    return (img[y0, x0] * (1 - fx) + img[y0, x1] * fx) * (1 - fy) + (img[y1, x0] * (1 - fx) + img[y1, x1] * fx) * fy

lo, hi = np.array([-1, -0.5, 0.0]), np.array([1, 0.5, 2.0]); size = hi - lo
bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=int(math.ceil(size.max() / GRID)), use_grid_fill=True)
X = np.array([v.co[:] for v in bm.verts]) * size + (lo + hi) / 2
Q = np.clip(X, lo + ROUND, hi - ROUND); Nr = X - Q; L = np.linalg.norm(Nr, axis=1, keepdims=True); L[L == 0] = 1
N = Nr / L; X = Q + N * ROUND
# SUPERELLIPSOID BASE (8-angle check 2026-11-29): a rounded box (flat + circular arc) has a curvature jump at every
# tangent line -> lines down the corners and a lid round the top in every lit view. A superellipsoid
# ((|x/a|^n + |y/b|^n)^(m/n) + |z/c|^m = 1) changes curvature gradually everywhere and still reads as the R6 block.
if os.environ.get("TRACE_BASE_SHAPE", "super") == "super":
    NX, MZ = float(os.environ.get("TRACE_SUPER_N", "7")), float(os.environ.get("TRACE_SUPER_M", "9"))
    a_, b_, c_ = 1.0, 0.5, 1.0; P0 = np.array(X0_box if False else [v.co[:] for v in bm.verts]) * size   # cube grid, centred
    S_ = np.abs(P0[:, 0] / a_) ** NX + np.abs(P0[:, 1] / b_) ** NX
    Fv = S_ ** (MZ / NX) + np.abs(P0[:, 2] / c_) ** MZ
    P1 = P0 * (Fv ** (-1.0 / MZ))[:, None]
    S1 = np.abs(P1[:, 0] / a_) ** NX + np.abs(P1[:, 1] / b_) ** NX + 1e-12
    gx = S1 ** (MZ / NX - 1) * np.abs(P1[:, 0] / a_) ** (NX - 1) * np.sign(P1[:, 0]) / a_
    gy = S1 ** (MZ / NX - 1) * np.abs(P1[:, 1] / b_) ** (NX - 1) * np.sign(P1[:, 1]) / b_
    gz = np.abs(P1[:, 2] / c_) ** (MZ - 1) * np.sign(P1[:, 2]) / c_
    G_ = np.stack([gx, gy, gz], 1); N = G_ / np.maximum(np.linalg.norm(G_, axis=1, keepdims=True), 1e-12)
    X = P1 + (lo + hi) / 2
    pr_ = None
# BASE FAIRING (8-angle check 2026-11-29): flat face -> circular arc keeps the normal continuous but the curvature jumps,
# which reads as a line down every corner and a lid round the top. Smooth positions + normals in a widened band around
# the tangent lines so curvature changes gradually (flat faces untouched).
bm.verts.ensure_lookup_table(); bm.edges.ensure_lookup_table()
E0 = np.array([(e.verts[0].index, e.verts[1].index) for e in bm.edges]); deg0 = np.bincount(E0.ravel(), minlength=len(X)).astype(float)
def avg0(a):
    acc = np.zeros_like(a); np.add.at(acc, E0[:, 0], a[E0[:, 1]]); np.add.at(acc, E0[:, 1], a[E0[:, 0]]); return acc / np.maximum(deg0, 1)[:, None]
band0 = np.clip((1 - np.max(np.abs(N), axis=1)) / 0.02, 0, 1)[:, None]
for _ in range(int(os.environ.get("TRACE_FAIR_WIDEN", "10"))): band0 = np.maximum(band0, avg0(band0))   # reach a few rings onto the flats
for _ in range(int(os.environ.get("TRACE_FAIR_ITERS", "0" if os.environ.get("TRACE_BASE_SHAPE", "super") == "super" else "40"))):
    X = X + band0 * 0.5 * (avg0(X) - X); N = N + band0 * 0.5 * (avg0(N) - N)
N = N / np.linalg.norm(N, axis=1, keepdims=True)
X0 = X.copy()                                   # pre-shape coordinates = map lookup coordinates
v = X0[:, 2] / 2.0; zs = np.linspace(0, 1, len(PR["side"]["left"]))

# 1. silhouette from the outlines
sl, sr = np.array(PR["side"]["left"]), np.array(PR["side"]["right"])     # side view: front = image left (chest bulge)
front_off = -(np.median(sl) - sl); back_off = sr - np.median(sr)        # + = sticks out past the typical outline
front_off = np.clip(front_off, -SIL_MAX, SIL_MAX); back_off = np.clip(back_off, -SIL_MAX, SIL_MAX)
front_off *= float(os.environ.get("TRACE_FRONT_SIL", "0.0"))   # full push flattened the pec tops into a plane (review 2026-11-29)
fl, fr = np.array(PR["front"]["left"]), np.array(PR["front"]["right"])
width = (fr - fl) / max(fr - fl); sx = np.interp(v, zs, width)
fo = np.interp(v, zs, front_off); bo = np.interp(v, zs, back_off)
wy_f = np.clip(-X0[:, 1] / 0.5, 0, 1) ** 1.5; wy_b = np.clip(X0[:, 1] / 0.5, 0, 1) ** 1.5
# the chest push follows the muscles, not the whole width: weight it by the front map's own brightness (pec domes),
# fade it at the left/right edges and over the top 0.2 studs (an even push made a flat slab with a lip, review 2026-11-29)
# front outline push is OFF by default (TRACE_FRONT_SIL=0): an even push made a flat slab, a brightness-weighted one
# made goggle bumps (review 2026-11-29). The front height map alone carries the chest; the back outline push is kept.
X[:, 1] += -fo * wy_f + bo * wy_b
X[:, 0] *= sx

# 2. relief. Height-map system v3 (review 2026-11-29): the mask is separate from height (prep_heightmap erodes the
# torso mask and fills the rim/background from the interior, so black never pulls geometry in); neutral grey (panel
# median) = base surface; raised height and groove depth are scaled separately and groove depth is CAPPED (dark creases
# stay shallow and crisp, never trenches); continuity comes only from the corner band, not global smoothing.
UP = float(os.environ.get("TRACE_UP", "0.24")); DOWN = float(os.environ.get("TRACE_DOWN", "0.30")); CAP = float(os.environ.get("TRACE_CAP", "0.06"))
def to_studs(d):
    return np.where(d > 0, d * UP, -CAP * np.tanh(np.clip(-d, 0, None) * DOWN / CAP))
TP = int(os.environ.get("TRACE_TP", "6"))
wf = np.clip(-N[:, 1], 0, None) ** TP; wb = np.clip(N[:, 1], 0, None) ** TP; ws = np.abs(N[:, 0]) ** TP; wt = np.abs(N[:, 2]) ** TP
ws_sum = wf + wb + ws + wt + 1e-9
# chest: hold the pec volume out to the outer front corners (sample the pec at |x| <= HOLD), so the chest turns around the
# rounded corners into the sides instead of tapering in early like a narrow ribcage
HOLD = float(os.environ.get("TRACE_PEC_HOLD", "1.0"))
band = np.clip((X0[:, 2] - float(os.environ.get("TRACE_BAND_LO", "1.14"))) / float(os.environ.get("TRACE_BAND_FADE", "0.12")), 0, 1) * np.clip((1.97 - X0[:, 2]) / 0.10, 0, 1)
xs = X0[:, 0]; xf = xs * (1 - band) + np.sign(xs) * np.minimum(np.abs(xs), HOLD) * band
hf = to_studs(sample(MAP["front"], (xf + 1) / 2, v) - PR["front"].get("neutral", PR["front"]["median"]))
hb = to_studs(sample(MAP["back"], (1 - X0[:, 0]) / 2, v) - PR["back"].get("neutral", PR["back"]["median"]))
hs = to_studs(sample(MAP["side"], X0[:, 1] + 0.5, v) - PR["side"].get("neutral", PR["side"]["median"])) * float(os.environ.get("TRACE_SIDE_AMP", "0.6"))
# UNWRAP (diagnosis 2026-11-29): three separate planar projections meet at the box corners with different values, so a
# border always survives. Instead, one continuous strip is built around the torso (perimeter coordinate s, height z):
# front / side / back columns on their flat faces, a smooth cross-fade over each rounded corner, then blurred in strip
# space with wrap-around (extra blur on the corner columns) -> height AND slope continue round the body by construction.
if os.environ.get("TRACE_UNWRAP", "1") == "1":
    A_, B_ = 1.0, 0.5; FX, FY = A_ - ROUND, B_ - ROUND; QR = math.pi * ROUND / 2
    S_R = FX + QR; S_BACK = S_R + 2 * FY + QR; S_L = S_BACK + 2 * FX + QR; PER = S_L + 2 * FY + QR + FX
    def s_of(xy):
        Q = np.stack([np.clip(xy[:, 0], -FX, FX), np.clip(xy[:, 1], -FY, FY)], 1); d = xy - Q; th = np.arctan2(d[:, 1], d[:, 0])
        sx, sy = np.abs(d[:, 0]) > 1e-9, np.abs(d[:, 1]) > 1e-9; out = np.zeros(len(xy))
        f = ~sx & (d[:, 1] <= 0); out[f] = np.where(Q[f, 0] >= 0, Q[f, 0], PER + Q[f, 0])
        b = ~sx & (d[:, 1] > 0); out[b] = S_BACK + (FX - Q[b, 0])
        r = sx & ~sy & (d[:, 0] > 0); out[r] = S_R + (Q[r, 1] + FY)
        l = sx & ~sy & (d[:, 0] < 0); out[l] = S_L + (FY - Q[l, 1])
        c = sx & sy
        fr = c & (d[:, 0] > 0) & (d[:, 1] < 0); out[fr] = FX + ROUND * (th[fr] + math.pi / 2)
        br = c & (d[:, 0] > 0) & (d[:, 1] > 0); out[br] = S_R + 2 * FY + ROUND * th[br]
        bl = c & (d[:, 0] < 0) & (d[:, 1] > 0); out[bl] = S_BACK + 2 * FX + ROUND * (th[bl] - math.pi / 2)
        fl = c & (d[:, 0] < 0) & (d[:, 1] < 0); out[fl] = S_L + 2 * FY + ROUND * (th[fl] + math.pi)
        return out % PER
    Hs = MAP["front"].shape[0]; px = 2.0 / (Hs - 1); Ws = int(round(PER / px))
    def col(img, u, neutral):
        W_ = img.shape[1]; x = np.clip(u, 0, 1) * (W_ - 1); i = int(min(math.floor(x), W_ - 2)); f = x - i
        c_ = img[:, i] * (1 - f) + img[:, i + 1] * f
        if len(c_) != Hs: c_ = np.interp(np.linspace(0, 1, Hs), np.linspace(0, 1, len(c_)), c_)   # panels differ by a few px
        return c_ - neutral
    NF, NB, NS = [PR[k].get("neutral", PR[k]["median"]) for k in ("front", "back", "side")]
    SAMP = float(os.environ.get("TRACE_SIDE_AMP", "0.6")); strip = np.zeros((Hs, Ws)); cw = np.zeros(Ws)
    SU0 = float(os.environ.get("TRACE_SIDE_U0", "0.2")); ABW = float(os.environ.get("TRACE_ABS_WIDEN", "1.0"))   # off: the sideways stretch made the abs read like a quilted mattress (review 2026-11-29)
    zr_ = 2.0 * (1 - np.arange(Hs) / (Hs - 1)); ZAB = np.clip((1.16 - zr_) / 0.10, 0, 1)
    for j in range(Ws):
        sj = (j + 0.5) * px
        def F(x):   # abs zone (rows below the pec line): sample stretched sideways -> broader, fuller ab blocks
            base_ = col(MAP["front"], (x + 1) / 2, NF)
            if ABW < 1.0: base_ = base_ * (1 - ZAB) + col(MAP["front"], (x * ABW + 1) / 2, NF) * ZAB
            return base_
        def Bk(x): return col(MAP["back"], (1 - x) / 2, NB)
        def Sd(y): return col(MAP["side"], SU0 + (1 - SU0) * (y + 0.5), NS) * SAMP   # skip the abs-in-profile strip at the side image's front edge
        def arc(cx, cy, t0, frac):
            t = t0 + frac * math.pi / 2; return cx + ROUND * math.cos(t), cy + ROUND * math.sin(t)
        w_ = lambda fr: fr * fr * (3 - 2 * fr)
        if sj < FX: strip[:, j] = F(sj)
        elif sj < S_R:
            fr = (sj - FX) / QR; x, y = arc(FX, -FY, -math.pi / 2, fr); strip[:, j] = (1 - w_(fr)) * F(x) + w_(fr) * Sd(y); cw[j] = 1
        elif sj < S_R + 2 * FY: strip[:, j] = Sd(-FY + (sj - S_R))
        elif sj < S_BACK:
            fr = (sj - S_R - 2 * FY) / QR; x, y = arc(FX, FY, 0, fr); strip[:, j] = (1 - w_(fr)) * Sd(y) + w_(fr) * Bk(x); cw[j] = 1
        elif sj < S_BACK + 2 * FX: strip[:, j] = Bk(FX - (sj - S_BACK))
        elif sj < S_L:
            fr = (sj - S_BACK - 2 * FX) / QR; x, y = arc(-FX, FY, math.pi / 2, fr); strip[:, j] = (1 - w_(fr)) * Bk(x) + w_(fr) * Sd(y); cw[j] = 1
        elif sj < S_L + 2 * FY: strip[:, j] = Sd(FY - (sj - S_L))
        elif sj < S_L + 2 * FY + QR:
            fr = (sj - S_L - 2 * FY) / QR; x, y = arc(-FX, -FY, math.pi, fr); strip[:, j] = (1 - w_(fr)) * Sd(y) + w_(fr) * F(x); cw[j] = 1
        else: strip[:, j] = F(sj - PER)
    def blur_cols(a, sig):   # gaussian along s with wrap-around
        r = int(3 * sig); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); k /= k.sum()
        ap = np.concatenate([a[:, -r:], a, a[:, :r]], 1); return np.stack([np.convolve(row, k, "valid") for row in ap])
    def blur_rows(a, sig):
        r = int(3 * sig); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); k /= k.sum()
        ap = np.concatenate([np.repeat(a[:1], r, 0), a, np.repeat(a[-1:], r, 0)], 0); return np.stack([np.convolve(c_, k, "valid") for c_ in ap.T]).T
    DBG = {"strip_raw": strip.copy()} if os.environ.get("TRACE_DUMP") else None
    # PEC LIFT (review 2026-11-29: side view looked like drooping pecs). In the front chest columns, from the pec line up
    # to the collarbone the height may not fall away: running max upward, tapering toward the top -> mass sits high,
    # the defined lower edge stays where it is.
    LIFT = float(os.environ.get("TRACE_PEC_LIFT", "0.75"))
    if LIFT > 0:
        zr = 2.0 * (1 - np.arange(Hs) / (Hs - 1))                      # strip row -> z
        rows = np.where((zr > 1.20) & (zr < 1.97))[0]                 # top -> bottom order
        sc = (np.arange(Ws) + 0.5) * px
        colw = np.maximum(np.clip((S_R + 0.10 - sc) / 0.25, 0, 1), np.clip((sc - (S_L + 2 * FY - 0.10)) / 0.25, 0, 1))   # soft column fade (a hard cut left a notch)
        front_cols = colw > 0
        sub = strip[rows][:, front_cols]
        run = np.maximum.accumulate(sub[::-1], axis=0)[::-1]           # max of everything below each row (within band)
        taper = np.clip(1 - (zr[rows] - 1.45) / (1.97 - 1.45) * 0.70, 0.30, 1.0)[:, None]   # tapers off toward the top face (no lip)
        lifted = np.maximum(sub, run * taper)
        wz = np.clip((zr[rows] - 1.20) / 0.10, 0, 1)[:, None]           # no change right at the pec line
        strip[np.ix_(rows, np.where(front_cols)[0])] = sub + (lifted - sub) * wz * LIFT * colw[front_cols][None, :]
    # NO UNDERCUT: going DOWN a column, height may not fall faster than DROP (studs per stud) -> the lower pec edge and
    # any other overhang slope down instead of casting an undercut shadow in side views
    DROP = float(os.environ.get("TRACE_MAX_DROP", "0.9")); lim = DROP * px / UP
    for r in range(1, Hs): strip[r] = np.maximum(strip[r], strip[r - 1] - lim)
    strip = blur_rows(blur_cols(strip, 2.0), 2.0)
    wide = blur_rows(blur_cols(strip, 14.0), 6.0)
    kk = np.hanning(161); kk /= kk.sum()                          # wide, smooth fade of the extra corner blur (no switch-on line)
    cwb = np.convolve(np.concatenate([cw[-80:], cw, cw[:80]]), kk, "valid")[:Ws]
    cwb = np.clip(cwb * 1.4, 0, 1)
    strip = strip * (1 - cwb) + wide * cwb                     # corners: wider blur so slope matches across the turn
    # BACK WRAP (review 2026-11-29, 135/225 views): only the two BACK corners. Per row, across a zone from the side face
    # (SIDE_M studs before the arc) to the back face (BACK_M studs past it), the height is replaced by a C1 Hermite curve
    # that matches value AND slope at both ends: the back keeps its volume, the upper-back ledge and the lat edge ease
    # through the corner into the flank with no step. Front corners and the middle of the back are untouched.
    if os.environ.get("TRACE_BACK_WRAP", "1") == "1":
        # v2: a row-by-row Hermite fill stretched edge values into horizontal bands. Instead: inside each back corner zone,
        # blend toward a strong blur ALONG s (round the body) with a hann-shaped weight, and ease raised height a little.
        SIDE_M = float(os.environ.get("TRACE_BW_SIDE", "0.20")); BACK_M = float(os.environ.get("TRACE_BW_BACK", "0.16"))
        SIG = float(os.environ.get("TRACE_BW_SIGMA", "26")); EASE = float(os.environ.get("TRACE_BW_EASE", "0.30"))
        wz = np.zeros(Ws)
        for sa, sb in ((S_R + 2 * FY - SIDE_M, S_BACK + BACK_M), (S_BACK + 2 * FX - BACK_M, S_L + SIDE_M)):
            ja, jb = int(round(sa / px)), int(round(sb / px)); n = jb - ja
            wz[np.arange(ja, jb) % Ws] = np.maximum(wz[np.arange(ja, jb) % Ws], np.sin(np.linspace(0, np.pi, n)) ** 2 * 0 + np.hanning(n + 2)[1:-1] ** 0.6)
        along = blur_cols(strip, SIG)
        strip = strip * (1 - wz) + along * wz
        strip = np.where(strip > 0, strip * (1 - EASE * wz), strip)
    if DBG is not None: DBG["strip_final"] = strip.copy(); DBG["per"] = PER; DBG["px"] = px
    sv = s_of(X0[:, :2]) / PER * Ws - 0.5; zv = (1 - v) * (Hs - 1)
    j0 = np.floor(sv).astype(int); fj = sv - j0; j0 %= Ws; j1 = (j0 + 1) % Ws
    i0 = np.clip(np.floor(zv).astype(int), 0, Hs - 2); fi = zv - i0
    dval = (strip[i0, j0] * (1 - fj) + strip[i0, j1] * fj) * (1 - fi) + (strip[i0 + 1, j0] * (1 - fj) + strip[i0 + 1, j1] * fj) * fi
    if DBG is not None: DBG["dval"] = dval.copy()
    hf = hb = hs = to_studs(dval); wf = np.ones(len(dval)); wb = ws = np.zeros(len(dval)); ws_sum = np.ones(len(dval))
    print("UNWRAP strip", strip.shape, "perimeter", round(PER, 3))
# region switches for isolated tests: TRACE_REGIONS = all | chest,abs,sides,back (comma list)
REG = set(os.environ.get("TRACE_REGIONS", "all").split(","))
if "all" not in REG:
    abs_zone = np.clip((1.30 - X0[:, 2]) / 0.08, 0, 1)   # overlaps the chest band (both were 0 at the pec line -> trough)
    front_half = np.clip((0.45 - X0[:, 1]) / 0.9, 0, 1) ** 2   # soft: a narrow fade read as a line on the side
    not_back = np.clip((0.42 - X0[:, 1]) / 0.30, 0, 1) ** 2     # front + both sides, back switched off
    lat = not_back if "sides" in REG else front_half
    rf = ((band if "chest" in REG else 0) + (abs_zone if "abs" in REG else 0)) * lat
    hf = hf * np.clip(rf, 0, 1); hs = hs * (band if "chest" in REG else 0) + hs * (abs_zone if "sides" in REG else 0)
    if "back" not in REG: hb = hb * 0
h = (wf * hf + wb * hb + ws * hs) / ws_sum
bm.verts.ensure_lookup_table(); bm.edges.ensure_lookup_table()
E = np.array([(e.verts[0].index, e.verts[1].index) for e in bm.edges]); deg = np.bincount(E.ravel(), minlength=len(h)).astype(float)
def nb_avg(h):
    acc = np.zeros(len(h)); np.add.at(acc, E[:, 0], h[E[:, 1]]); np.add.at(acc, E[:, 1], h[E[:, 0]]); return acc / np.maximum(deg, 1)
# SLOPE LIMIT (diagnosis 2026-11-29): the maps imply slopes up to 72 deg (25% of the front over 45 deg) because the AI
# draws a muscle edge as a brightness jump over a few pixels. Cap the steepness geometrically: a point may not rise more
# than SU studs per stud above any neighbour (round-shouldered bellies) nor sink more than SD (soft V creases).
EL = np.linalg.norm(X0[E[:, 0]] - X0[E[:, 1]], axis=1)
SU = float(os.environ.get("TRACE_SLOPE_UP", "0.55")); SD = float(os.environ.get("TRACE_SLOPE_DOWN", "0.75"))
for _ in range(int(os.environ.get("TRACE_SLOPE_ITERS", "0"))):
    lo = np.full(len(h), np.inf); np.minimum.at(lo, E[:, 0], h[E[:, 1]] + SU * EL); np.minimum.at(lo, E[:, 1], h[E[:, 0]] + SU * EL)
    hi = np.full(len(h), -np.inf); np.maximum.at(hi, E[:, 0], h[E[:, 1]] - SD * EL); np.maximum.at(hi, E[:, 1], h[E[:, 0]] - SD * EL)
    h = np.maximum(np.minimum(h, lo), hi)
# flat attachment faces: relief fades to 0 over the top and bottom 0.18 studs
TOPF = float(os.environ.get("TRACE_TOP_FADE", "0.32"))   # taller top fade: upper chest/back rising to the edge made a saddle in high views
h *= np.clip(X0[:, 2] / 0.18, 0, 1) ** 1.5 * np.clip((2.0 - X0[:, 2]) / TOPF, 0, 1) ** 1.2
# corner band: slightly less relief for a clean outline, except the raised chest (it must wrap round the corner)
corner = 1 - np.max(np.abs(N), axis=1)
keep = (h > 0) & (band > 0.3)
h = np.where(keep, h, h * (1 - np.clip(corner / 0.25, 0, 1) * 0.30))
for _ in range(int(os.environ.get("TRACE_SMOOTH", "2"))):      # light: only removes sampling steps
    h = 0.5 * h + 0.5 * nb_avg(h)
wc = np.clip(corner / 0.12, 0, 1)                              # continuity of height AND slope, only where the box turns
for _ in range(int(os.environ.get("TRACE_CORNER_SMOOTH", "8"))):
    h = h + wc * 0.6 * (nb_avg(h) - h)
AMP = 1.0                                                      # h is already in studs
if os.environ.get("TRACE_DUMP"):
    np.savez(os.environ["TRACE_DUMP"], X0=X0, N=N, h_final=h, **(DBG or {}))
X = X + N * h[:, None]
for vt, p in zip(bm.verts, X): vt.co = Vector(p)
me = bpy.data.meshes.new("Body_Torso"); bm.to_mesh(me); bm.free()
ca = me.color_attributes.new("MuscleLine", 'FLOAT_COLOR', 'POINT')
dark = np.clip(-h / CAP, 0, 1) ** 1.5                           # creases (capped depth) -> cel line strength
for i, l in enumerate(dark): ca.data[i].color = (l, l, l, 1.0)
for p in me.polygons: p.use_smooth = True
for o in [o for o in bpy.data.objects if o.name.startswith("Body_")]: bpy.data.objects.remove(o, do_unlink=True)
ob = bpy.data.objects.new("Body_Torso", me); bpy.context.scene.collection.objects.link(ob)
ob.parent = ARM; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
tris = sum(len(p.vertices) - 2 for p in me.polygons)
if BUDGET and tris > BUDGET:
    d = ob.modifiers.new("Decimate", 'DECIMATE'); d.ratio = BUDGET / tris
    bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier=d.name)
ob.vertex_groups.new(name="Torso_00").add(list(range(len(me.vertices))), 1.0, 'REPLACE')
ob.modifiers.new("Armature", 'ARMATURE').object = ARM
OLD.hide_render = True; OLD.hide_set(True)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("TRACED", OUT, "tris", tris, "->", sum(len(p.vertices) - 2 for p in me.polygons), "relief range", round(float(AMP * h.min()), 3), round(float(AMP * h.max()), 3))
