# Anime CEL skin paint from the real sculpt, in the user's reference style (2026-11-29: Goku-style R6 skin sheet,
# cream statue, Ulquiorra outfit): flat pale base, ONE flat hue-shifted shadow tone with HARD edges, shadow shapes hug
# the edges of every muscle (evenly lit from all sides, no light direction), thick black ink in the deepest creases that
# tapers out, and a few short diagonal hatch strokes on the lit side next to the shadow edge.
# usage: blender -b --factory-startup --python paint_cel.py -- <in.blend> <out.blend> [object=Body_Torso,...]
import bpy, sys, os, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0])
NAMES = (a[2] if len(a) > 2 else "Body_Torso").split(",")
def rgb(k, d): return np.array([float(x) for x in os.environ.get(k, d).split(",")]) / 255.0
BASE = rgb("CEL_BASE", "248,200,160"); SHAD = rgb("CEL_SHADOW", "214,136,108"); INK = rgb("CEL_INK", "38,20,18")
SH_COV = float(os.environ.get("CEL_SHADOW_COV", "36"))   # % of the surface in shadow (reference sheets: ~30-40%)
INK_COV = float(os.environ.get("CEL_INK_COV", "3.5"))    # % of the surface in ink (deepest creases only)
HATCH = float(os.environ.get("CEL_HATCH", "0"))   # off: at vertex resolution strokes alias into dots; needs the image bake
def to_lin(c): return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def step(e, x, w=0.04): return np.clip((x - e) / w + 0.5, 0, 1)   # near-hard edge (w = anti-alias width)
for name in NAMES:
    ob = bpy.data.objects[name]; me = ob.data; n = len(me.vertices)
    P = np.zeros(n * 3); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
    N = np.zeros(n * 3); me.vertices.foreach_get("normal", N); N = N.reshape(-1, 3)
    E = np.zeros(len(me.edges) * 2, int); me.edges.foreach_get("vertices", E); E = E.reshape(-1, 2)
    deg = np.bincount(E.ravel(), minlength=n).astype(float)
    def avg(x):
        x2 = x if x.ndim == 2 else x[:, None]
        acc = np.zeros_like(x2); np.add.at(acc, E[:, 0], x2[E[:, 1]]); np.add.at(acc, E[:, 1], x2[E[:, 0]]); r = acc / np.maximum(deg, 1)[:, None]
        return r if x.ndim == 2 else r[:, 0]
    cav = {}; S = P.copy(); done = 0
    for k in (5, 20, 70):
        while done < k: S = S + 0.5 * (avg(S) - S); done += 1
        cav[k] = np.einsum("ij,ij->i", S - P, N)
    fine, mid, big = cav[5] / 0.005, cav[20] / 0.016, cav[70] / 0.04
    # under-side term: faces turning DOWN get shadow (pec underside, ab lower edges), symmetric front/back = evenly lit
    Ns = N.copy()
    for _ in range(6): Ns = avg(Ns)
    Ns /= np.linalg.norm(Ns, axis=1, keepdims=True)
    under = np.clip(-Ns[:, 2], 0, 1)
    f = 0.55 * mid + 0.35 * big + 0.25 * fine + 0.9 * under
    for _ in range(3): f = 0.5 * f + 0.5 * avg(f)          # smooth field -> clean, designed shadow contours
    SH_T = np.percentile(f, 100 - SH_COV); sw = 0.08 * (np.percentile(f, 95) - np.percentile(f, 5))
    shadow = step(SH_T, f, sw)
    # ink: crease cores only; depth decides thickness, so lines taper out on their own
    g = fine * 0.6 + mid * 0.5
    for _ in range(2): g = 0.5 * g + 0.5 * avg(g)
    INK_T = np.percentile(g, 100 - INK_COV); ink = step(INK_T, g, 0.06 * (np.percentile(g, 95) - np.percentile(g, 5)))
    col = BASE[None] * (1 - shadow[:, None]) + SHAD[None] * shadow[:, None]
    if HATCH:
        # short diagonal strokes, on the lit side just outside the shadow edge, in small clusters
        d1 = np.array([0.74, 0.0, 0.67]); d2 = np.array([-0.67, 0.0, 0.74])
        u = (P @ d1 + 0.6 * P[:, 1]) / 0.022; w = (P @ d2 - 0.4 * P[:, 1]) / 0.11
        stroke = np.clip(1 - np.abs((u % 1.0) - 0.5) / 0.09, 0, 1) > 0.5            # thin parallel lines
        seg = np.abs((w % 1.0) - 0.5) < 0.30                                     # broken into short dashes
        near = (f > SH_T - 3 * sw) & (f < SH_T - sw)                             # lit band next to the shadow
        clus = (np.sin(P[:, 0] * 23.0 + 1.3) * np.sin(P[:, 2] * 19.0 + 0.7) * np.cos(P[:, 1] * 17.0)) > 0.25
        hatch = (stroke & seg & near & clus).astype(float)
        hatch = np.maximum(hatch, 0.5 * avg(hatch))                              # 1-vertex soft edge
        col = col * (1 - 0.85 * hatch[:, None]) + INK[None] * 0.85 * hatch[:, None]
    col = col * (1 - ink[:, None]) + INK[None] * ink[:, None]
    ca = me.color_attributes.get("CelPaint") or me.color_attributes.new("CelPaint", 'FLOAT_COLOR', 'POINT')
    ca.data.foreach_set("color", np.concatenate([to_lin(np.clip(col, 0, 1)), np.ones((n, 1))], 1).ravel())
    me.color_attributes.active_color = ca; me.color_attributes.render_color_index = me.color_attributes.find("CelPaint")
    print("CEL", name, "shadow %.0f%%" % (100 * shadow.mean()), "ink %.1f%%" % (100 * ink.mean()))
bpy.ops.wm.save_as_mainfile(filepath=a[1])
