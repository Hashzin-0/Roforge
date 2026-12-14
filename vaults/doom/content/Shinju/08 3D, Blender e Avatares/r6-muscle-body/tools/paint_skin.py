# Paint anime skin onto a sculpted Body_* mesh as a colour attribute, driven by the REAL geometry (no straight lines,
# no projected picture). Research 2026-11-29: shadows shift hue (warmer / redder), not just darker; a lighter, more
# saturated band at the light/shadow transition; soft highlights on the crests; creases a deeper warm tone, never black.
# usage: blender -b --factory-startup --python paint_skin.py -- <in.blend> <out.blend> [object=Body_Torso,...]
# colours (sRGB 0-255) via env: SKIN_BASE, SKIN_SHADOW, SKIN_DEEP, SKIN_BAND, SKIN_HI as "r,g,b"
import bpy, sys, os, math, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0])
NAMES = (a[2] if len(a) > 2 else "Body_Torso").split(",")
def rgb(k, d): return np.array([float(x) for x in os.environ.get(k, d).split(",")]) / 255.0
BASE = rgb("SKIN_BASE", "246,190,145")      # Luffy: warm tan
SHAD = rgb("SKIN_SHADOW", "222,140,112")    # hue shifted toward red-orange, not grey
DEEP = rgb("SKIN_DEEP", "190,104,92")       # inside creases: deeper and redder, never black
BAND = rgb("SKIN_BAND", "250,166,124")      # warm saturated terminator band
HI = rgb("SKIN_HI", "255,222,190")          # soft crest highlight
L = np.array([float(x) for x in os.environ.get("SKIN_LIGHT", "0,0,1").split(",")]); L /= np.linalg.norm(L)   # LIGHT FROM ABOVE (user favourite 2026-11-29, TERM 0.05): straight down, front and back lit alike
TERM = float(os.environ.get("SKIN_TERM", "0.05")); SOFT = float(os.environ.get("SKIN_SOFT", "0.22"))
def ss(e0, e1, x): t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)
def to_lin(c): return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
for name in NAMES:
    ob = bpy.data.objects[name]; me = ob.data; n = len(me.vertices)
    P = np.zeros(n * 3); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
    N = np.zeros(n * 3); me.vertices.foreach_get("normal", N); N = N.reshape(-1, 3)
    E = np.zeros(len(me.edges) * 2, int); me.edges.foreach_get("vertices", E); E = E.reshape(-1, 2)
    deg = np.bincount(E.ravel(), minlength=n).astype(float)
    def avg(x):
        acc = np.zeros_like(x); np.add.at(acc, E[:, 0], x[E[:, 1]]); np.add.at(acc, E[:, 1], x[E[:, 0]]); return acc / np.maximum(deg, 1)[:, None]
    # CLOTH FOLDS (SKIN_FOLDS=sleeve|vest|shorts|kimono|hakama; user ref: Ulquiorra outfit, 2026-11-30): real fold displacement on the
    # high cloth (so the normal map carries it too) + its own shading and crease darkening on top of the big forms.
    # Valleys are sharp (|sin|), ridges round; fold lines wander and fade so they never read as stripes.
    FMODE = os.environ.get("SKIN_FOLDS"); F = None
    if FMODE:
        rc = me.attributes.get("RestCo")
        if rc is None:
            rc = me.attributes.new("RestCo", 'FLOAT_VECTOR', 'POINT'); rc.data.foreach_set("vector", P.ravel())
        else:
            rc.data.foreach_get("vector", P.ravel()); P = P.reshape(-1, 3); me.vertices.foreach_set("co", P.ravel()); me.update()
            me.vertices.foreach_get("normal", N.ravel())
        N0 = N.copy(); xc = 0.5 * (P[:, 0].min() + P[:, 0].max()); th = np.arctan2(P[:, 1], P[:, 0] - xc); x, y, z = P[:, 0], P[:, 1], P[:, 2]
        def crease_wave(u, period, sharp=0.7): return -np.abs(np.sin(u * np.pi / period)) ** sharp
        FA = float(os.environ.get("SKIN_FOLD_A", "0.022"))
        # v2 STROKE FOLDS (user ref 2026-11-30: tight painted shirt over muscles, "ours I can't even notice"): many separate
        # tapered fold strokes, each a sharp valley with a raised lip on one side (dark crease + bright ridge), placed by
        # rules: radiating from armpits / shoulders / crotch, compression crescents round the limbs, bunching at hems.
        rng = np.random.default_rng(int(os.environ.get("SKIN_FOLD_SEED", "7")) + len(name))
        F = np.zeros(n); LIP = np.zeros(n); DARK = np.zeros(n); CORE = np.zeros(n)
        FW = float(os.environ.get("SKIN_FOLD_W", "3.5"))   # painted shadow spread, x the crease width
        def stroke(c, d, L, w, amp=1.0, core_w=1.0):
            c = np.asarray(c, float); k = int(np.argmin(np.sum((P - c) ** 2, axis=1))); c = P[k]; nn = N[k]
            d = np.asarray(d, float); d = d - d.dot(nn) * nn; d /= max(np.linalg.norm(d), 1e-9); b = np.cross(nn, d)
            R_ = P - c; sa = R_ @ d; q = R_ @ b; off = R_ @ nn
            m = (np.abs(sa) < L / 2) & (np.abs(q) < (FW + 1) * w) & (np.abs(off) < 0.15) & (N @ nn > 0.35)
            if not m.any(): return
            t = sa[m] / (L / 2); tap = np.clip(1 - t * t, 0, 1) ** 1.2; wq = w * (0.25 + 0.75 * tap)
            v = np.clip(1 - np.abs(q[m]) / wq, 0, 1) ** 2
            lip = np.exp(-((q[m] - 1.25 * wq) / (0.7 * wq)) ** 2)
            F[m] = np.minimum(F[m], -FA * amp * tap * v) + 0.45 * FA * amp * tap * lip * (v < 0.05)
            # v3 painted fold (ref: broad shaded folds): the shadow spreads wide on the LOWER side of the crease (light from
            # above), a thin dark core in the crease, a bright narrow ridge on the upper side
            sgn = -1.0 if b[2] > 0 else 1.0; qs = q[m] * sgn                      # qs > 0 = shadow side
            dark = np.clip(1 - qs / (FW * wq), 0, 1) ** 1.4 * (qs > -0.3 * wq) * tap * amp
            core = np.clip(1 - np.abs(q[m]) / (0.35 * wq), 0, 1) ** 1.5 * tap * amp * core_w
            LW_ = float(os.environ.get("SKIN_FOLD_LIPW", "0.45"))   # jacket: ~0.9 = broad lit top on each fold (reads as modelled)
            hl = np.exp(-((qs + (0.45 + LW_) * wq) / (LW_ * wq)) ** 2) * tap * amp
            DARK[m] = np.maximum(DARK[m], dark); CORE[m] = np.maximum(CORE[m], core); LIP[m] = np.maximum(LIP[m], hl)
        def surf_pick(mask_fn, k):
            idx = np.where(mask_fn)[0]; return P[rng.choice(idx, size=min(k, len(idx)), replace=False)] if len(idx) else []
        U = np.array([0, 0, 1.0])
        if FMODE == "sleeve":
            for c in surf_pick(z > 0.82, 26):                     # compression crescents round the arm
                th_ = math.atan2(c[1], c[0] - xc); tang = np.array([-math.sin(th_), math.cos(th_), 0])
                stroke(c, tang + U * rng.uniform(-0.35, 0.35), rng.uniform(0.35, 0.65), rng.uniform(0.035, 0.06), rng.uniform(0.6, 1.0))
            inner = np.sign(-xc)                                  # side facing the torso (armpit)
            for c in surf_pick((z > 1.35) & ((x - xc) * inner > 0.25), 6):   # pulls radiating from the armpit
                stroke(c, np.array([0, rng.uniform(-0.6, 0.6), -1.0]), rng.uniform(0.4, 0.7), rng.uniform(0.035, 0.055), 0.9)
        elif FMODE == "vest":
            for sx in (-1, 1):
                ap = np.array([0.92 * sx, 0, 1.62])               # armpit anchor: diagonal pulls toward the centre-low
                for c in surf_pick((x * sx > 0.45) & (z > 0.85) & (z < 1.85), 9):
                    dvec = np.array([-sx * 0.8, 0, -0.6]) + (c - ap) * np.array([0.3, 0, 0.3])
                    stroke(c, dvec, rng.uniform(0.45, 0.85), rng.uniform(0.04, 0.065), rng.uniform(0.7, 1.0))
            for c in surf_pick((z > 0.15) & (z < 0.7), 12):       # compression bunching above the sash
                stroke(c, np.array([1.0, 0, rng.uniform(-0.25, 0.25)]), rng.uniform(0.35, 0.7), rng.uniform(0.03, 0.05), rng.uniform(0.6, 1.0))
            for c in surf_pick(z > 1.75, 8):                      # shoulder-line folds
                stroke(c, np.array([rng.uniform(-0.4, 0.4), 0, -1.0]), rng.uniform(0.15, 0.3), rng.uniform(0.02, 0.03), 0.7)
        elif FMODE == "jacket":
            WS_ = float(os.environ.get("SKIN_FOLD_WSCALE", "1")); NS_ = float(os.environ.get("SKIN_FOLD_NSCALE", "1"))   # finer, more folds (user: "big brushes, not accurate")   # (user refs 2026-12-01: Gojo uniform, Zoro coat) loose closed jacket: FEW BIG tapered folds,
            # each a wide shadow wedge below and a broad lit lip above, so painted folds read as real geometry. No muscles.
            for sx in (-1, 1):
                ap = np.array([0.95 * sx, 0, 1.55])                   # long diagonal pulls from each armpit to centre-low
                for c in surf_pick((x * sx > 0.35) & (z > 0.75) & (z < 1.6), int(4 * NS_)):
                    dvec = np.array([-sx * 0.75, 0, -0.65]) + (c - ap) * np.array([0.25, 0, 0.25])
                    stroke(c, dvec, rng.uniform(0.7, 1.05), WS_ * rng.uniform(0.07, 0.10), rng.uniform(0.8, 1.0), core_w=0.35)
            for c in surf_pick((z > 1.62) & (z < 1.85) & (np.abs(x) < 0.7), int(3 * NS_)):   # soft sags under the collar
                stroke(c, np.array([1.0, 0, rng.uniform(-0.15, 0.15)]), rng.uniform(0.35, 0.55), WS_ * rng.uniform(0.05, 0.07), 0.8, core_w=0.3)
            for c in surf_pick((z > 0.15) & (z < 0.6), int(5 * NS_)):            # bunching above the hem
                stroke(c, np.array([1.0, 0, rng.uniform(-0.3, 0.3)]), rng.uniform(0.5, 0.85), WS_ * rng.uniform(0.06, 0.09), rng.uniform(0.7, 1.0), core_w=0.3)
            # CONTACT SHADOWS (user 2026-12-01: "a real jacket isn't a flat colour, there are shadows where there should be"):
            # under the collar, armpits / sides, the bottom band and a soft shade under the chest. Edges wobble so they
            # look painted, not like a gradient.
            JS = float(os.environ.get("SKIN_JACKET_SHADE", "1.0"))
            wob = 0.035 * np.sin(x * 9.0 + 1.3) + 0.025 * np.sin(x * 23.0 + y * 7.0)
            ax = np.abs(x - xc)
            under_collar = ss(1.70 + wob, 1.80 + wob, z) * ss(1.98, 1.90, z) * ss(0.75, 0.55, ax)
            pits = ss(0.62 + wob, 0.86, ax) * ss(0.95, 1.25, z) * ss(1.85, 1.6, z)
            sides = ss(0.80 + wob, 0.97, ax) * ss(1.7, 1.3, z)
            bottom = ss(0.42 + wob, 0.18, z) * float(os.environ.get("SKIN_JACKET_BOTTOM", "1"))
            chest = ss(1.18 + wob, 1.08, z) * ss(0.90, 1.12, z) * ss(0.70, 0.45, ax) * float(os.environ.get("SKIN_JACKET_CHEST", "0.55"))
            DARK = np.maximum(DARK, JS * np.clip(np.maximum.reduce([under_collar, pits, sides, bottom, chest]), 0, 1))
        elif FMODE == "shorts":  # v3 (user ref 2026-11-30): soft drapes hanging down and pulling diagonally IN toward the
            # crotch, lighter tops / darker valleys, a waistband line and the fly seam at the front
            inner = np.sign(-xc)
            # v4 (user: shorts "look weird"): FEW, LONG, WIDE soft drapes with almost no hard crease line, fanning from the
            # waist and converging toward the crotch at the bottom-inner side, like the reference pants
            for c in surf_pick((z > -0.55) & (z < -0.15), 7):
                stroke(c, np.array([inner * rng.uniform(0.35, 0.75), 0, -1.0]), rng.uniform(0.6, 0.95), rng.uniform(0.08, 0.12), rng.uniform(0.7, 1.0), core_w=0.2)
            for c in surf_pick((z < -0.80) & (z > -1.02), 5):   # soft bunching above the fur cuff
                th_ = math.atan2(c[1], c[0] - xc); tang = np.array([-math.sin(th_), math.cos(th_), 0])
                stroke(c, tang + U * rng.uniform(-0.2, 0.2), rng.uniform(0.35, 0.55), rng.uniform(0.05, 0.07), rng.uniform(0.5, 0.8), core_w=0.25)
            for ang in np.linspace(-np.pi, np.pi, 9)[:-1]:          # waistband line all round
                cpt = np.array([xc + 0.6 * math.cos(ang), 0.6 * math.sin(ang), -0.10])
                stroke(cpt, np.array([-math.sin(ang), math.cos(ang), 0]), 0.42, 0.012, 1.0)
            stroke(np.array([xc + inner * 0.47, -0.6, -0.25]), U, 0.36, 0.010, 1.0)   # fly seam (front, inner edge)
            # inner-leg shadow (user: "the shorts look connected"): the side facing the other leg falls into shade, with a
            # dark crease where the two legs meet, so the pair reads as two legs, not one skirt
            uin = (x - xc) * inner
            low_ = ss(-0.45, -0.70, z)   # only well below the crotch (the top stays joined); soft, not a blob
            DARK = np.maximum(DARK, ss(0.30, 0.50, uin) * 0.45 * low_)
            CORE = np.maximum(CORE, ss(0.44, 0.49, uin) * 0.45 * low_)
        elif FMODE == "kimono":   # wide hanging kimono sleeve: long soft vertical drapes, a few crescents at the elbow
            for c in surf_pick(z < 1.45, 14):
                stroke(c, np.array([rng.uniform(-0.25, 0.25), rng.uniform(-0.25, 0.25), -1.0]), rng.uniform(0.5, 0.9), rng.uniform(0.06, 0.09), rng.uniform(0.7, 1.0), core_w=0.35)
            for c in surf_pick((z > 1.0) & (z < 1.6), 8):
                th_ = math.atan2(c[1], c[0] - xc); tang = np.array([-math.sin(th_), math.cos(th_), 0])
                stroke(c, tang + U * rng.uniform(-0.3, 0.3), rng.uniform(0.3, 0.5), rng.uniform(0.035, 0.05), 0.8)
        elif FMODE == "hakama":   # pleated wide trousers: crisp vertical pleat lines + long soft drapes, inner-leg shadow
            inner = np.sign(-xc)
            for k in range(7):
                ang = -np.pi + (k + 0.5) * 2 * np.pi / 7
                cpt = np.array([xc + 0.8 * math.cos(ang), 0.8 * math.sin(ang), -0.95])
                stroke(cpt, U + np.array([0.05 * math.cos(ang), 0.05 * math.sin(ang), 0]), 1.55, 0.03, 1.0, core_w=1.0)
            for c in surf_pick((z < -0.3) & (z > -1.6), 9):
                stroke(c, np.array([inner * rng.uniform(0.0, 0.3), 0, -1.0]), rng.uniform(0.6, 1.0), rng.uniform(0.08, 0.12), rng.uniform(0.6, 0.9), core_w=0.2)
            uin = (x - xc) * inner; low_ = ss(-0.45, -0.70, z)   # soft only: 0.45 made dark blotches at the crotch (Ichigo v1)
            DARK = np.maximum(DARK, ss(0.40, 0.56, uin) * 0.18 * low_)
        P = P + N * F[:, None]; me.vertices.foreach_set("co", P.ravel()); me.update()
        N = np.zeros(n * 3); me.vertices.foreach_get("normal", N); N = N.reshape(-1, 3)
        print("FOLDS", name, FMODE, "depth", round(float(-F.min()), 4))
    # multi-scale cavity: how far each point sits below (+) or above (-) its smoothed surroundings
    # smoothing reach must be the same in STUDS on every part: the limbs are denser (grid 0.008 vs the torso's 0.012),
    # so fixed iteration counts made their shading small-scale and blotchy (full-body test 2026-11-29)
    el = float(np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1).mean()); KS = (0.012 / el) ** 2
    cav = {}; S = P.copy(); done = 0
    for k in (6, 24, 80):
        while done < int(k * KS): S = S + 0.5 * (avg(S) - S); done += 1
        cav[k] = np.einsum("ij,ij->i", S - P, N)
    fine = cav[6] / 0.006; mid = cav[24] / 0.018; big = cav[80] / 0.045
    crease = ss(0.10, 0.7, fine) * 0.8 + ss(0.10, 0.7, mid) * 0.6
    CW = float(os.environ.get("SKIN_CREASE_W", "1"))   # cloth: < 1 (muscle creases must not print through fabric as blotches)
    crease = crease * CW          # grooves between muscles
    crest = ss(0.2, 1.0, -mid) * 0.6 + ss(0.2, 1.0, -big) * 0.4            # muscle bellies / tops
    occl = ss(0.0, 1.0, big) * 0.5 * float(os.environ.get("SKIN_OCCL_W", "1"))                                          # broad hollows (under pecs, spine)
    # smooth the normal for lighting: shadow shapes follow the muscle forms, not every tiny bump
    Ns = N.copy()
    for _ in range(int(float(os.environ.get("SKIN_NSMOOTH", "10")) * KS)): Ns = avg(Ns)   # cloth: much larger (big folds only)
    Ns /= np.linalg.norm(Ns, axis=1, keepdims=True)
    if F is not None:   # fold detail on top of the big forms: (fold normal - rest normal), lightly smoothed
        dN = N - N0
        for _ in range(int(2 * KS)): dN = avg(dN)
        Ns = Ns + float(os.environ.get("SKIN_FOLD_SHADE", "1.6")) * dN; Ns /= np.linalg.norm(Ns, axis=1, keepdims=True)
        crease = crease + 1.1 * CORE + float(os.environ.get("SKIN_FOLD_GRAD", "0.75")) * DARK   # dark line + soft shadow gradient
        LIPV = LIP; FDARK = DARK
    ndl = Ns @ L
    # HAND LIFT (Zoro v2 review: "why do the hands look darker than the chest"): the R6 hand block's faces are vertical,
    # so light-from-above put them in shade. SKIN_HAND_LIFT pushes the hand region (arm z < ~0.5) into the lit tone.
    HL = float(os.environ.get("SKIN_HAND_LIFT", "0"))
    if HL and name.startswith("Body_Arm"): ndl = ndl + HL * ss(0.55, 0.25, P[:, 2])
    lit = ss(TERM - SOFT / 2, TERM + SOFT / 2, ndl - 0.35 * occl - 0.25 * crease - (float(os.environ.get("SKIN_FOLD_DARK", "0.3")) * FDARK if F is not None else 0))   # soft-edged 2-tone
    shadow = 1 - lit
    band = np.clip(4 * lit * shadow, 0, 1) ** 1.5                           # terminator glow
    col = BASE[None] * lit[:, None] + SHAD[None] * shadow[:, None]
    col = col * (1 - 0.55 * band[:, None]) + BAND[None] * 0.55 * band[:, None]
    dk = np.clip(crease * (0.55 + 0.45 * shadow), 0, 1)[:, None] ** 1.3
    col = col * (1 - 0.65 * dk) + DEEP[None] * 0.65 * dk
    hi = (np.clip(crest * ss(0.45, 0.9, ndl), 0, 1) * 0.55)[:, None]
    col = col * (1 - hi) + HI[None] * hi
    for _ in range(int(2 * KS)): col = 0.5 * col + 0.5 * avg(col)                    # soft painted blend, no pixel edges
    # PaintField (close-up review 2026-11-30: paint looked blurry/low quality up close): the smooth FIELDS behind the paint,
    # stored raw so bake_paint.py can bake them per texel and draw the colour edges at texture resolution, not vertex spacing
    sfield = ndl - 0.35 * occl - 0.25 * crease - (float(os.environ.get("SKIN_FOLD_DARK", "0.3")) * FDARK if F is not None else 0)
    pf = me.color_attributes.get("PaintField") or me.color_attributes.new("PaintField", 'FLOAT_COLOR', 'POINT')
    hiv_ = np.clip(crest * ss(0.45, 0.9, ndl), 0, 1)
    if F is not None: hiv_ = np.maximum(hiv_, np.clip(LIPV * float(os.environ.get("SKIN_FOLD_HI", "1.0")), 0, 1))   # bright ridge on every fold
    pf.data.foreach_set("color", np.stack([(sfield + 2) / 3, np.clip(crease, 0, 1.5) / 1.5, hiv_, np.ones(n)], 1).ravel())
    if os.environ.get("SKIN_SCAR") == "ulq4" and name == "Body_Torso":
        # ULQUIORRA'S "4" (user 2026-12-01): a thin, elegant 4 on his LEFT chest (+x), drawn as 3 straight strokes (open
        # diagonal, crossbar, long upright) as a distance field. Drawn by bake_paint like Luffy's scar; colours SCAR_*.
        cx, cz, H = (float(v) for v in os.environ.get("SKIN_ULQ4", "0.34,1.30,0.30").split(","))
        Wd = float(os.environ.get("SKIN_ULQ4_W", "0.016"))
        yb = cz - 0.2 * H                                                       # crossbar height
        segs = [((cx + 0.02, cz + H / 2), (cx - 0.10, yb)),                     # diagonal: top down to the crossbar's left end
                ((cx - 0.10, yb), (cx + 0.10, yb)),                             # crossbar
                ((cx + 0.045, cz + H / 2), (cx + 0.045, cz - H / 2))]           # upright, the longest stroke
        fld = np.zeros(n)
        for (ax, az), (bx, bz) in segs:
            vx, vz = bx - ax, bz - az; L2 = vx * vx + vz * vz
            t_ = np.clip(((P[:, 0] - ax) * vx + (P[:, 2] - az) * vz) / L2, 0, 1)
            d = np.hypot(P[:, 0] - (ax + t_ * vx), P[:, 2] - (az + t_ * vz))
            fld = np.maximum(fld, np.clip(1 - d / (2 * Wd), 0, 1))
        IMG = os.environ.get("SKIN_ULQ4_IMG")   # user: "for the 4 just draw it" -> a DRAWN image (alpha) stamped on the chest
        if IMG:
            im_ = bpy.data.images.load(IMG); iw, ih = im_.size
            A_ = np.array(im_.pixels[:], dtype=np.float32).reshape(ih, iw, 4)[..., 3]
            Wd_ = H * iw / ih; u = (P[:, 0] - (cx - Wd_ / 2)) / Wd_; v = (P[:, 2] - (cz - H / 2)) / H
            ins = (u >= 0) & (u < 1) & (v >= 0) & (v < 1)
            fld = np.zeros(n); fld[ins] = A_[(v[ins] * ih).astype(int), (u[ins] * iw).astype(int)]
        fld *= np.clip((-P[:, 1] - 0.25) / 0.1, 0, 1)                          # front only
        if os.environ.get("SKIN_HOLE"):   # user: "the hole should be BLACK on the inside": walls + bottom of the Hollow hole
            hx_, hz_, hr_ = (float(v) for v in os.environ["SKIN_HOLE"].split(","))
            inside = (np.hypot(P[:, 0] - hx_, P[:, 2] - hz_) < hr_ + 0.012) & (P[:, 1] > -0.50)   # behind the front surface
            fld = np.maximum(fld, inside.astype(float))
        sf = me.color_attributes.get("ScarField") or me.color_attributes.new("ScarField", 'FLOAT_COLOR', 'POINT')
        sf.data.foreach_set("color", np.stack([fld, fld, fld, np.ones(n)], 1).ravel())
        print("ULQ4", name, "verts on the 4", int((fld > 0.5).sum()))
    # SCAR (SKIN_SCAR="x"): Luffy's X on the chest as a smooth distance field (1 on the line, falling to 0 at 2x width),
    # stored raw in ScarField so bake_paint.py draws its edges per texel. Strokes taper toward both ends.
    if os.environ.get("SKIN_SCAR") == "x" and name == "Body_Torso":
        # v2 (user reference 2026-11-30): Luffy's X is NOT two straight lines: four broad wedges that FLARE toward the
        # ends and pinch at the crossing, with ragged, torn edges (different on each side), a short band across the middle,
        # big enough to span the open shirt from near the collarbones down past the pecs.
        # v3: a fat bow-tie X (reference side by side): arms widest mid-way, POINTED tips, moderately pinched centre,
        # irregular torn edges (soft waves + a few sharp notches, not a saw-tooth), crossing low at the pec line,
        # taller than wide so it sits inside the open shirt.
        WM = float(os.environ.get("SKIN_SCAR_WM", "0.115")); WC = float(os.environ.get("SKIN_SCAR_WC", "0.065"))   # v5: big X but slimmer arms (v4 at 2.5x read "way too thick")
        C0 = (0.0, float(os.environ.get("SKIN_SCAR_Z", "1.45")))
        arms = [(-0.78, 1.93), (0.78, 1.93), (-0.66, 0.98), (0.66, 0.98)]   # tips: wider than tall, ends tuck under the shirt
        fld = np.zeros(n)
        for k_, (tx, tz) in enumerate(arms):
            dx, dz = tx - C0[0], tz - C0[1]; L_ = math.hypot(dx, dz); ux, uz = dx / L_, dz / L_
            rx, rz = P[:, 0] - C0[0], P[:, 2] - C0[1]
            sa = (rx * ux + rz * uz) / L_; s_ = np.clip(sa, 0, 1); side = rx * (-uz) + rz * ux
            w = (WC + (WM - WC) * ss(0.0, 0.40, s_)) * (1 - ss(0.50, 1.0, s_)) + 0.004
            sd = 1.3 + 2.7 * k_
            rag = np.where(side > 0, 0.11 * np.sin(s_ * 21 + sd) + 0.07 * np.sin(s_ * 43 + 2 * sd) - 0.30 * np.maximum(0, np.sin(s_ * 29 + sd)) ** 10,
                                     0.11 * np.sin(s_ * 19 + 3 * sd) + 0.07 * np.sin(s_ * 47 + sd) - 0.30 * np.maximum(0, np.sin(s_ * 33 + 2 * sd)) ** 10)
            f = np.clip(1 - np.abs(side) / (2 * w * (1 + rag)), 0, 1) * (sa > -0.15) * (sa < 1.0)
            fld = np.maximum(fld, f)
        band_ = np.clip(1 - np.abs(P[:, 2] - C0[1]) / (2 * 0.015), 0, 1) * np.clip(1 - np.abs(P[:, 0]) / 0.55, 0, 1) ** 0.4   # thin line across the crossing
        fld = np.maximum(fld, band_ * 0.9)
        fld *= np.clip((-P[:, 1] - 0.25) / 0.1, 0, 1)                         # front only
        sf = me.color_attributes.get("ScarField") or me.color_attributes.new("ScarField", 'FLOAT_COLOR', 'POINT')
        sf.data.foreach_set("color", np.stack([fld, fld, fld, np.ones(n)], 1).ravel())
        print("SCAR", name, "verts on scar", int((fld > 0.5).sum()))
    # SCAR "zoro" (time-skip Zoro, 2026-11-30): ONE long diagonal slash from his LEFT shoulder (+x, high) to his RIGHT hip
    # (-x, low), slightly bowed, widest in the middle, tapered ends, softly ragged edges, plus short STITCH ticks across it.
    if os.environ.get("SKIN_SCAR") == "zoro" and name == "Body_Torso":
        A_ = np.array([0.86, 1.96]); B_ = np.array([-0.80, 0.22]); W0 = float(os.environ.get("SKIN_SCAR_W", "0.034"))   # v2: thinner line
        d_ = B_ - A_; L_ = np.linalg.norm(d_); u_ = d_ / L_; nrm_ = np.array([-u_[1], u_[0]])
        rx, rz = P[:, 0] - A_[0], P[:, 2] - A_[1]
        s_ = (rx * u_[0] + rz * u_[1]) / L_; side = rx * nrm_[0] + rz * nrm_[1]
        side = side - 0.05 * np.sin(np.clip(s_, 0, 1) * np.pi)                  # gentle bow
        sc_ = np.clip(s_, 0, 1); w = W0 * (0.35 + 0.65 * np.sin(sc_ * np.pi) ** 0.6) + 0.003
        rag = 0.10 * np.sin(sc_ * 37 + 1.3) + 0.06 * np.sin(sc_ * 71 + 0.4)
        fld = np.clip(1 - np.abs(side) / (2 * w * (1 + rag)), 0, 1) * (s_ > -0.02) * (s_ < 1.02)
        # stitches: short ticks across the slash every ~0.085 along it
        # v2 (user: "the scar is stitched up"): v1 ticks were too small to read. Bold cross-stitches: every 0.11 along the
        # slash, a tick ~0.026 wide that crosses it at a slight angle and reaches ~0.085 to each side
        along = s_ * L_ + 0.35 * side; SP = 0.11; ph = (along % SP) / SP
        tick = np.clip(1 - np.abs(ph - 0.5) * SP / 0.013, 0, 1) * np.clip(1 - np.abs(side) / 0.085, 0, 1) ** 0.5 * (s_ > 0.03) * (s_ < 0.97)
        fld = np.maximum(fld, tick)
        fld *= np.clip((-P[:, 1] - 0.25) / 0.1, 0, 1)                         # front only
        sf = me.color_attributes.get("ScarField") or me.color_attributes.new("ScarField", 'FLOAT_COLOR', 'POINT')
        sf.data.foreach_set("color", np.stack([fld, fld, fld, np.ones(n)], 1).ravel())
        print("SCAR zoro", name, "verts on scar", int((fld > 0.5).sum()))
    ca = me.color_attributes.get("SkinPaint") or me.color_attributes.new("SkinPaint", 'FLOAT_COLOR', 'POINT')
    lin = to_lin(np.clip(col, 0, 1)); rgba = np.concatenate([lin, np.ones((n, 1))], 1).ravel()
    ca.data.foreach_set("color", rgba); me.color_attributes.active_color = ca
    me.color_attributes.render_color_index = me.color_attributes.find("SkinPaint")
    print("PAINTED", name, n)
bpy.ops.wm.save_as_mainfile(filepath=a[1])
