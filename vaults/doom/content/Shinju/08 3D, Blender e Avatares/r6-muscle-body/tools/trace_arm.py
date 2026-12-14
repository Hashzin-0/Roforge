# Trace an R6 arm from a 4-panel height map (prep_heightmap.py with PREP_NAMES=front,back,outer,inner) onto ONE dense
# superellipsoid arm block, the same method as trace_torso.py (unwrapped perimeter strip, frequency split, capped grooves,
# no-undercut limit, corner blending). The sheet is the RIGHT arm; the left arm is its mirror.
# usage: blender -b --factory-startup --python trace_arm.py -- <rig|in.blend> <maps_dir> <out.blend> [grid=0.008] [budget=0]
# Image orientation, each view seen from outside its face (right arm, rig space, front -Y, outer side -X):
#   front: image right = +X (inner)   back: image right = -X (outer)   outer: image right = -Y (front)   inner: image right = +Y (back)
import bpy, bmesh, sys, json, math, os
import numpy as np
from mathutils import Vector
argv = sys.argv[sys.argv.index("--") + 1:]
SRC, MAPS, OUT = argv[0], argv[1].rstrip("/\\") + "/", argv[2]
GRID = float(argv[3]) if len(argv) > 3 else 0.008
BUDGET = int(argv[4]) if len(argv) > 4 else 0
E_ = lambda k, d: float(os.environ.get(k, d))
CLOTH = os.environ.get("R6_SKILL_DIR", os.path.expanduser("~/.claude/skills/anime-clothing")).replace("\\", "/") + "/"
if SRC == "rig":
    bpy.ops.wm.open_mainfile(filepath=CLOTH + "assets/standard_r6_rigged.blend")
    bpy.data.objects["Sketchfab_model"].rotation_euler[0] = math.radians(90)
    ico = bpy.data.objects.get("Icosphere")
    if ico: ico.hide_render = True; ico.hide_viewport = True
else:
    bpy.ops.wm.open_mainfile(filepath=SRC)
RIG = bpy.data.objects["Object_4"]; OLD = bpy.data.objects["Object_19"]
VIEWS = ("front", "back", "outer", "inner")
DETAIL = E_("TRACE_DETAIL_MIX", "0.5")
MAP = {}
for k in VIEWS:
    m = np.load(MAPS + k + ".npy"); lo_ = np.load(MAPS + k + "_lo.npy"); MAP[k] = lo_ + DETAIL * (m - lo_)
PR = json.load(open(MAPS + "profile.json"))
Hs = min(MAP[k].shape[0] for k in VIEWS)

# --- base: superellipsoid block, half sizes 0.5 x 0.5 x 1.0, built in local space (centre of the block at origin)
A, B, C = 0.5, 0.5, 1.0; size = np.array([2 * A, 2 * B, 2 * C])
bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=int(math.ceil(size.max() / GRID)), use_grid_fill=True)
NX, MZ = E_("TRACE_SUPER_N", "7"), E_("TRACE_SUPER_M", "8")
P0_ = np.array([v.co[:] for v in bm.verts]) * size
# legs (review 2026-11-29 "legs look detached"): a squarer TOP edge (higher z exponent above the middle) so the leg meets
# the torso bottom flat instead of two rounded edges leaving a groove ring between them
MZ = np.where(P0_[:, 2] > 0, E_("TRACE_SUPER_MTOP", str(MZ)), MZ)
P0 = np.array([v.co[:] for v in bm.verts]) * size
S_ = np.abs(P0[:, 0] / A) ** NX + np.abs(P0[:, 1] / B) ** NX
P1 = P0 * ((S_ ** (MZ / NX) + np.abs(P0[:, 2] / C) ** MZ) ** (-1.0 / MZ))[:, None]
S1 = np.abs(P1[:, 0] / A) ** NX + np.abs(P1[:, 1] / B) ** NX + 1e-12
gx = S1 ** (MZ / NX - 1) * np.abs(P1[:, 0] / A) ** (NX - 1) * np.sign(P1[:, 0]) / A
gy = S1 ** (MZ / NX - 1) * np.abs(P1[:, 1] / B) ** (NX - 1) * np.sign(P1[:, 1]) / B
gz = np.abs(P1[:, 2] / C) ** (MZ - 1) * np.sign(P1[:, 2]) / C
N = np.stack([gx, gy, gz], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
X0 = P1.copy(); zl = X0[:, 2] + C            # height inside the block, 0 (wrist) .. 2 (shoulder top)
v = zl / 2.0

# --- unwrapped perimeter strip. s runs: front face (outer -> inner), inner face (front -> back), back face (inner -> outer),
# outer face (back -> front). Corners are blended between the two neighbouring views by the angle round the block.
ROUND = E_("TRACE_ROUND", "0.16"); FX = A - ROUND; FY = B - ROUND; QR = math.pi * ROUND / 2
S_IN = 2 * FX + QR; S_BK = S_IN + 2 * FY + QR; S_OUT = S_BK + 2 * FX + QR; PER = S_OUT + 2 * FY + QR
px = 2.0 / (Hs - 1); Ws = int(round(PER / px))
NEU = {k: PR[k].get("neutral", PR[k]["median"]) for k in VIEWS}
def col(k, u):
    img = MAP[k]; W_ = img.shape[1]; x = np.clip(u, 0, 1) * (W_ - 1); i = int(min(math.floor(x), W_ - 2)); f = x - i
    c_ = img[:, i] * (1 - f) + img[:, i + 1] * f
    if len(c_) != Hs: c_ = np.interp(np.linspace(0, 1, Hs), np.linspace(0, 1, len(c_)), c_)
    return c_ - NEU[k]
# local x: -A outer .. +A inner ; local y: -B front .. +B back
F_ = lambda x: col("front", (x + A) / (2 * A))
SM = E_("TRACE_SIDE_MARGIN", "0")   # skip the side panels' edge strips: they draw the front/back profile (the knee in profile made a fin)
I_ = lambda y: col("inner", SM + (1 - 2 * SM) * (y + B) / (2 * B))
B_ = lambda x: col("back", (A - x) / (2 * A))
O_ = lambda y: col("outer", SM + (1 - 2 * SM) * (B - y) / (2 * B))
w_ = lambda t: t * t * (3 - 2 * t)
strip = np.zeros((Hs, Ws)); cw = np.zeros(Ws)
for j in range(Ws):
    sj = (j + 0.5) * px
    if sj < 2 * FX: strip[:, j] = F_(-FX + sj)
    elif sj < S_IN:
        t = (sj - 2 * FX) / QR; strip[:, j] = (1 - w_(t)) * F_(A) * 0 + (1 - w_(t)) * F_(FX + ROUND * math.sin(t * math.pi / 2)) + w_(t) * I_(-FY - ROUND * math.cos(t * math.pi / 2)); cw[j] = 1
    elif sj < S_IN + 2 * FY: strip[:, j] = I_(-FY + (sj - S_IN))
    elif sj < S_BK:
        t = (sj - S_IN - 2 * FY) / QR; strip[:, j] = (1 - w_(t)) * I_(FY + ROUND * math.sin(t * math.pi / 2)) + w_(t) * B_(FX + ROUND * math.cos(t * math.pi / 2)); cw[j] = 1
    elif sj < S_BK + 2 * FX: strip[:, j] = B_(FX - (sj - S_BK))
    elif sj < S_OUT:
        t = (sj - S_BK - 2 * FX) / QR; strip[:, j] = (1 - w_(t)) * B_(-FX - ROUND * math.sin(t * math.pi / 2)) + w_(t) * O_(FY + ROUND * math.cos(t * math.pi / 2)); cw[j] = 1
    elif sj < S_OUT + 2 * FY: strip[:, j] = O_(FY - (sj - S_OUT))
    else:
        t = min((sj - S_OUT - 2 * FY) / QR, 1); strip[:, j] = (1 - w_(t)) * O_(-FY - ROUND * math.sin(t * math.pi / 2)) + w_(t) * F_(-FX - ROUND * math.cos(t * math.pi / 2)); cw[j] = 1
def s_of(xy):
    Q = np.stack([np.clip(xy[:, 0], -FX, FX), np.clip(xy[:, 1], -FY, FY)], 1); d = xy - Q
    th = np.arctan2(d[:, 1], d[:, 0]); out = np.zeros(len(xy))
    ex, ey = np.abs(d[:, 0]) > 1e-9, np.abs(d[:, 1]) > 1e-9
    f = ~ex & (d[:, 1] <= 0); out[f] = Q[f, 0] + FX
    i_ = ex & ~ey & (d[:, 0] > 0); out[i_] = S_IN + Q[i_, 1] + FY
    b = ~ex & (d[:, 1] > 0); out[b] = S_BK + FX - Q[b, 0]
    o = ex & ~ey & (d[:, 0] < 0); out[o] = S_OUT + FY - Q[o, 1]
    c = ex & ey
    m = c & (d[:, 0] > 0) & (d[:, 1] < 0); out[m] = 2 * FX + ROUND * (th[m] + math.pi / 2)
    m = c & (d[:, 0] > 0) & (d[:, 1] > 0); out[m] = S_IN + 2 * FY + ROUND * th[m]
    m = c & (d[:, 0] < 0) & (d[:, 1] > 0); out[m] = S_BK + 2 * FX + ROUND * (th[m] - math.pi / 2)
    m = c & (d[:, 0] < 0) & (d[:, 1] < 0); out[m] = S_OUT + 2 * FY + ROUND * (th[m] + math.pi)
    return out % PER
def blur_cols(a, sig):
    r = int(3 * sig); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); k /= k.sum()
    ap = np.concatenate([a[:, -r:], a, a[:, :r]], 1); return np.stack([np.convolve(row, k, "valid") for row in ap])
def blur_rows(a, sig):
    r = int(3 * sig); k = np.exp(-0.5 * (np.arange(-r, r + 1) / sig) ** 2); k /= k.sum()
    ap = np.concatenate([np.repeat(a[:1], r, 0), a, np.repeat(a[-1:], r, 0)], 0); return np.stack([np.convolve(c_, k, "valid") for c_ in ap.T]).T
UP, DOWN, CAP = E_("TRACE_UP", "0.16"), E_("TRACE_DOWN", "0.20"), E_("TRACE_CAP", "0.03")
lim = E_("TRACE_MAX_DROP", "0.9") * px / UP          # no undercut going down (deltoid / biceps lower edges)
for r in range(1, Hs): strip[r] = np.maximum(strip[r], strip[r - 1] - lim)
BL = E_("TRACE_BLUR", "2.0"); strip = blur_rows(blur_cols(strip, BL), BL)   # legs: 4 (a faint map raised 3x amplified JPEG grain)
wide = blur_rows(blur_cols(strip, 10.0), 5.0)
kk = np.hanning(81); kk /= kk.sum()
cwb = np.clip(np.convolve(np.concatenate([cw[-40:], cw, cw[:40]]), kk, "valid")[:Ws] * 1.4, 0, 1)
strip = strip * (1 - cwb) + wide * cwb
sv = s_of(X0[:, :2]) / PER * Ws - 0.5; zv = (1 - v) * (Hs - 1)
j0 = np.floor(sv).astype(int); fj = sv - j0; j0 %= Ws; j1 = (j0 + 1) % Ws
i0 = np.clip(np.floor(zv).astype(int), 0, Hs - 2); fi = zv - i0
d = (strip[i0, j0] * (1 - fj) + strip[i0, j1] * fj) * (1 - fi) + (strip[i0 + 1, j0] * (1 - fj) + strip[i0 + 1, j1] * fj) * fi
h = np.where(d > 0, d * UP, -CAP * np.tanh(np.clip(-d, 0, None) * DOWN / CAP))
# top (shoulder) keeps relief over the rounded cap but fades on the flat top; bottom (wrist cut) fades to flat
h *= np.clip(zl / E_("TRACE_BOT_FADE", "0.14"), 0, 1) ** 1.5 * np.clip((2.0 - zl) / E_("TRACE_TOP_FADE", "0.10"), 0, 1) ** 1.2
h *= np.clip((1 - np.abs(N[:, 2])) / 0.35, 0, 1)    # no relief on the flat top / bottom cut faces themselves
bm.verts.ensure_lookup_table(); bm.edges.ensure_lookup_table()
E = np.array([(e.verts[0].index, e.verts[1].index) for e in bm.edges]); deg = np.bincount(E.ravel(), minlength=len(h)).astype(float)
def nb_avg(a):
    acc = np.zeros(len(a)); np.add.at(acc, E[:, 0], a[E[:, 1]]); np.add.at(acc, E[:, 1], a[E[:, 0]]); return acc / np.maximum(deg, 1)
for _ in range(int(E_("TRACE_SMOOTH", "2"))): h = 0.5 * h + 0.5 * nb_avg(h)
corner = 1 - np.max(np.abs(N), axis=1); wc = np.clip(corner / 0.12, 0, 1)
for _ in range(int(E_("TRACE_CORNER_SMOOTH", "6"))): h = h + wc * 0.6 * (nb_avg(h) - h)
X = X0 + N * h[:, None]
me_by = {}
PART = os.environ.get("TRACE_PART", "arm")   # leg: same block, placed at x +-0.5, z -2..0 (sheet = RIGHT leg, inner side faces +X)
SIDES = (("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")) if PART == "arm" else (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04"))
ZOFF = C if PART == "arm" else C - 2.0
for side, xc, grp in SIDES:
    P = X.copy()
    if side == "L": P[:, 0] *= -1                    # mirror: inner side faces the torso on both arms
    P[:, 0] += xc; P[:, 2] += ZOFF
    EXT = E_("TRACE_TOP_EXTEND", "0")   # legs: the top tucks up into the torso's rounded bottom (no visible gap)
    if EXT: P[:, 2] += EXT * np.clip((P[:, 2] - (ZOFF + C - 0.4)) / 0.4, 0, 1)
    b2 = bm.copy()
    b2.verts.ensure_lookup_table()
    for vt, p in zip(b2.verts, P): vt.co = Vector(p)
    if side == "L": bmesh.ops.reverse_faces(b2, faces=b2.faces[:])
    name = ("Body_Arm" if PART == "arm" else "Body_Leg") + side
    for o in [o for o in bpy.data.objects if o.name == name]: bpy.data.objects.remove(o, do_unlink=True)
    me = bpy.data.meshes.new(name); b2.to_mesh(me); b2.free()
    ca = me.color_attributes.new("MuscleLine", 'FLOAT_COLOR', 'POINT')
    dark = np.clip(-h / CAP, 0, 1) ** 1.5
    for i, l in enumerate(dark): ca.data[i].color = (l, l, l, 1.0)
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob.parent = RIG; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    tris = sum(len(p.vertices) - 2 for p in me.polygons)
    if BUDGET and tris > BUDGET:
        dm = ob.modifiers.new("Decimate", 'DECIMATE'); dm.ratio = BUDGET / tris
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier=dm.name)
    ob.vertex_groups.new(name=grp).add(list(range(len(me.vertices))), 1.0, 'REPLACE')
    ob.modifiers.new("Armature", 'ARMATURE').object = RIG
bm.free()
OLD.hide_render = True; OLD.hide_set(True)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("TRACED", PART.upper(), OUT, "relief", round(float(h.min()), 3), round(float(h.max()), 3))
