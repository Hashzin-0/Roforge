# Classic Luffy outfit pieces over the sculpted body (sandals, head and face excluded), each as a dense HIGH version
# (for painting + baking) and an all-QUAD LOW version (for Roblox):
#   Cloth_SleeveR/L  red 3/4 sleeves fitted to the arm sculpt, flared ruffled cuff
#   Cloth_ShortsR/L  blue knee shorts fitted to the leg sculpt, slight flare at the hem
#   Cloth_FurR/L     fluffy white cuff ring at the shorts hem
#   Cloth_Sash       yellow waist band + Cloth_SashKnot (his left front) + Cloth_SashTail hanging over his left leg
#   Cloth_Buttons    4 yellow buttons on the vest's right lapel (flat colour, no texture)
# Writes <out>_high.blend (highs named like the lows, for bake_paint.py) and <out>_low.blend.
# usage: blender -b --factory-startup --python make_outfit.py -- <painted_high_body.blend> <low_body.blend> <vest_low.blend> <out_prefix>
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index("--") + 1:]
HIGHF, LOWF, VESTF, OUTP = a
bpy.ops.wm.open_mainfile(filepath=HIGHF)
RIG = bpy.data.objects["Object_4"]
BODY = ["Body_Torso", "Body_ArmR", "Body_ArmL", "Body_LegR", "Body_LegL"]
for n in BODY:   # rig space, no parents/modifiers while building (the rig object is scaled + rotated)
    o = bpy.data.objects[n]; o.parent = None; o.matrix_world.identity()
    for m in list(o.modifiers): o.modifiers.remove(m)
with bpy.data.libraries.load(LOWF, link=False) as (s, d): d.objects = list(BODY)
LOW = {}
for n_, o in zip(BODY, d.objects): o.name = n_ + "_LOWSRC"; LOW[n_] = o   # appended names get .001 (highs already exist)
with bpy.data.libraries.load(VESTF, link=False) as (s, d): d.objects = ["Cloth_Vest"]
VEST = d.objects[0]
for o in list(LOW.values()) + [VEST]:
    o.parent = None; o.matrix_world.identity()
    for m in list(o.modifiers): o.modifiers.remove(m)
SC = bpy.context.scene.collection
NEW = []   # (low, high, bone)

def arrays(me):
    n = len(me.vertices); P = np.zeros(n * 3); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
    N = np.zeros(n * 3); me.vertices.foreach_get("normal", N); N = N.reshape(-1, 3)
    E = np.zeros(len(me.edges) * 2, int); me.edges.foreach_get("vertices", E); E = E.reshape(-1, 2)
    return P, N, E
def smoother(E, n):
    deg = np.bincount(E.ravel(), minlength=n).astype(float)
    def avg(x):
        acc = np.zeros_like(x); np.add.at(acc, E[:, 0], x[E[:, 1]]); np.add.at(acc, E[:, 1], x[E[:, 0]]); return acc / np.maximum(deg, 1)[:, None]
    return avg
def new_obj(name, me):
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); SC.objects.link(ob); return ob
def wrap(lo, target, lift=0.015):
    sw = lo.modifiers.new("Wrap", 'SHRINKWRAP'); sw.target = target; sw.wrap_method = 'NEAREST_SURFACEPOINT'
    bpy.context.view_layer.objects.active = lo; bpy.ops.object.modifier_apply(modifier=sw.name)
    lo.data.update()
    for v in lo.data.vertices: v.co = v.co + v.normal * lift

def fitted(name, part, keep, ease, gap, deform, bone):
    """cloth fitted over a sculpted part: HIGH = eased sculpt + gap along each skin normal; LOW = the low part's faces
    in the same region, wrapped onto the high. deform(P) -> P adds flare / ruffles to both."""
    hi_src = bpy.data.objects[part]; P, N, E = arrays(hi_src.data); avg = smoother(E, len(P))
    S = P.copy()
    for _ in range(ease): S = S + 0.5 * (avg(S) - S)
    g = (gap + np.maximum(np.einsum("ij,ij->i", S - P, N), 0))[:, None]
    for _ in range(8): g = np.maximum(0.5 * g + 0.5 * avg(g), gap)
    V = P + N * g; km = keep(P, N)
    bm = bmesh.new(); bm.from_mesh(hi_src.data); bm.verts.ensure_lookup_table()
    for v_, p in zip(bm.verts, V): v_.co = Vector(p)
    bmesh.ops.delete(bm, geom=[v_ for v_ in bm.verts if not km[v_.index]], context='VERTS')
    hme = bpy.data.meshes.new(name + "_HIGH"); bm.to_mesh(hme); bm.free()
    for at in list(hme.color_attributes): hme.color_attributes.remove(at)
    hi = new_obj(name + "_HIGH", hme)
    lme = LOW[part].data.copy(); lme.name = name
    bm = bmesh.new(); bm.from_mesh(lme); bm.faces.ensure_lookup_table()
    C = np.array([f.calc_center_median()[:] for f in bm.faces]); FN = np.array([f.normal[:] for f in bm.faces])
    kf = keep(C, FN)
    bmesh.ops.delete(bm, geom=[f for f, k in zip(bm.faces, kf) if not k], context='FACES')
    for v_ in bm.verts: v_.co = v_.co + v_.normal * gap
    bm.to_mesh(lme); bm.free()
    for u in list(lme.uv_layers): lme.uv_layers.remove(u)
    lme.materials.clear(); lo = new_obj(name, lme); wrap(lo, hi)
    for ob in (hi, lo):
        Pm, _, _ = arrays(ob.data); Pm = deform(Pm); ob.data.vertices.foreach_set("co", Pm.ravel()); ob.data.update()
    NEW.append((lo, hi, bone)); return lo, hi

def radial(xc, z0, amt_fn):
    def f(P):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); push = amt_fn(P[:, 2], th)
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    return f

# ---- sleeves: 3/4 length, ruffled flare at the cuff
SLV_HEM = float(os.environ.get("OUT_SLEEVE_HEM", "0.72"))
for side, xc, bone in (("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")):
    keep = lambda P, N: P[:, 2] > SLV_HEM
    def amt(z, th, h=SLV_HEM):
        w = np.clip(1 - (z - h) / 0.45, 0, 1) ** 1.6
        return 0.10 * w + 0.03 * w * np.cos(8 * th + 0.7)
    fitted("Cloth_Sleeve" + side, "Body_Arm" + side, keep, 120, 0.035, radial(xc, SLV_HEM, amt), bone)

# ---- shorts: to just below the knee, a little loose and flared
SH_HEM = float(os.environ.get("OUT_SHORTS_HEM", "-1.12"))
for side, xc, bone in (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")):
    keep = lambda P, N: (P[:, 2] > SH_HEM) & ~((N[:, 2] > 0.5) & (P[:, 2] > -0.06))     # no hidden top face (inside the torso)
    amt = lambda z, th, h=SH_HEM: 0.05 * np.clip(1 - (z - h) / 0.7, 0, 1)
    fitted("Cloth_Shorts" + side, "Body_Leg" + side, keep, 160, 0.045, radial(xc, SH_HEM, amt), bone)

# ---- ring pieces (fur cuffs, sash band), all quads
def radius_profile(P, xc, zlo, zhi, NB):
    Q = P[(P[:, 2] > zlo) & (P[:, 2] < zhi)]; ang = np.arctan2(Q[:, 1], Q[:, 0] - xc); rad = np.hypot(Q[:, 0] - xc, Q[:, 1])
    idx = np.clip(np.digitize(ang, np.linspace(-np.pi, np.pi, NB + 1)) - 1, 0, NB - 1)
    r = np.array([rad[idx == i].max() if np.any(idx == i) else np.nan for i in range(NB)]); ok = ~np.isnan(r)
    return np.interp(np.arange(NB), np.arange(NB)[ok], r[ok], period=NB)
def ring(name, xc, rings, NB):
    bm = bmesh.new(); ang = np.linspace(-np.pi, np.pi, NB + 1)[:-1] + np.pi / NB
    vs = [[bm.verts.new((xc + math.cos(ang[i]) * r[i], math.sin(ang[i]) * r[i], z)) for i in range(NB)] for z, r in rings]
    for p, q in zip(vs, vs[1:]):
        for i in range(NB): bm.faces.new((p[i], p[(i + 1) % NB], q[(i + 1) % NB], q[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
def high_from(lo, levels, disp):
    """dense copy of a low piece (subdivided) with a displacement disp(P, N) -> offsets along the normal (folds, fluff)."""
    hi = bpy.data.objects.new(lo.name + "_HIGH", lo.data.copy()); SC.objects.link(hi)
    m = hi.modifiers.new("S", 'SUBSURF'); m.levels = levels
    bpy.context.view_layer.objects.active = hi; bpy.ops.object.modifier_apply(modifier=m.name)
    P, N, _ = arrays(hi.data); P = P + N * disp(P, N)[:, None]; hi.data.vertices.foreach_set("co", P.ravel()); hi.data.update()
    return hi

for side, xc, bone in (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")):
    sh = bpy.data.objects["Cloth_Shorts" + side]; SP, _, _ = arrays(sh.data); NB = 32
    base = radius_profile(SP, xc, SH_HEM - 0.02, SH_HEM + 0.10, NB)
    lo = ring("Cloth_Fur" + side, xc, [(SH_HEM + 0.07, base - 0.01), (SH_HEM + 0.04, base + 0.05), (SH_HEM - 0.04, base + 0.075),
                                     (SH_HEM - 0.12, base + 0.055), (SH_HEM - 0.15, base - 0.005)], NB)
    fluff = lambda P, N: 0.014 * np.sin(P[:, 0] * 47 + 1) * np.sin(P[:, 1] * 53) * np.sin(P[:, 2] * 59 + 2) + 0.009 * np.sin(P[:, 2] * 140 + np.arctan2(P[:, 1], P[:, 0] - xc) * 9)
    NEW.append((lo, high_from(lo, 3, fluff), bone))

TP, _, _ = arrays(LOW["Body_Torso"].data); VP, _, _ = arrays(VEST.data); NBS = 64
wr = np.maximum(radius_profile(TP, 0, 0.0, 0.36, NBS), radius_profile(VP, 0, 0.08, 0.36, NBS))
sash = ring("Cloth_Sash", 0.0, [(0.36, wr + 0.0), (0.33, wr + 0.045), (0.18, wr + 0.055), (0.03, wr + 0.045), (0.0, wr + 0.0)], NBS)
folds = lambda P, N: 0.010 * np.sin(P[:, 2] * 70 + 2.5 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 5)) + 0.006 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 23)
NEW.append((sash, high_from(sash, 3, folds), "Torso_00"))

# knot on his left front (+X, -Y) and the tail hanging over his left leg
AZ = math.radians(38); dv = Vector((math.sin(AZ), -math.cos(AZ), 0)); ai = int(((math.atan2(dv.y, dv.x) + math.pi) / (2 * math.pi)) * NBS) % NBS
rk = float(wr[ai]) + 0.08; kc = dv * rk + Vector((0, 0, 0.17)); tang = Vector((-dv.y, dv.x, 0)).normalized()
if tang.x < 0: tang = -tang
def quad_ball(name, centre, ax, sx, sy, sz, cuts=3):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
    for v_ in bm.verts:
        u = v_.co.normalized(); v_.co = centre + ax[0] * (u.x * sx) + ax[1] * (u.y * sy) + ax[2] * (u.z * sz)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
knot = quad_ball("Cloth_SashKnot", kc, (tang, dv, Vector((0, 0, 1))), 0.17, 0.085, 0.14)
NEW.append((knot, high_from(knot, 2, lambda P, N: 0.010 * np.sin(P[:, 2] * 60 + P[:, 0] * 30)), "Torso_00"))
R_, C_ = 12, 4; top = kc + Vector((0, 0, -0.06)); bot = Vector((0.64, -0.68, -1.12)); verts = []
for i in range(R_):
    t = i / (R_ - 1); c = top.lerp(bot, t) + dv * (0.03 * math.sin(t * math.pi)); wdt = 0.26 + 0.14 * t
    for j in range(C_):
        s_ = (j / (C_ - 1) - 0.5) * wdt; verts.append((c + tang * s_)[:])
faces = [(i * C_ + j, i * C_ + j + 1, (i + 1) * C_ + j + 1, (i + 1) * C_ + j) for i in range(R_ - 1) for j in range(C_ - 1)]
tme = bpy.data.meshes.new("Cloth_SashTail"); tme.from_pydata(verts, [], faces); tme.update(); tail = new_obj("Cloth_SashTail", tme)
tail_hi = high_from(tail, 3, lambda P, N: 0.018 * np.sin((P[:, 0] * tang.x + P[:, 1] * tang.y) * 38) * np.clip(-P[:, 2] / 0.6 + 0.4, 0.2, 1))
sol = tail.modifiers.new("T", 'SOLIDIFY'); sol.thickness = 0.022; sol.offset = 0
bpy.context.view_layer.objects.active = tail; bpy.ops.object.modifier_apply(modifier=sol.name)
NEW.append((tail, tail_hi, "Torso_00"))

# buttons on the vest's right lapel (his right = -X), flat yellow, no bake
bts = []
for z in (1.55, 1.28, 1.01, 0.74):
    near = VP[(np.abs(VP[:, 0] + 0.47) < 0.05) & (np.abs(VP[:, 2] - z) < 0.06) & (VP[:, 1] < 0)]
    y = (near[:, 1].min() if len(near) else -0.62) - 0.01
    bts.append(quad_ball("btn", Vector((-0.47, y, z)), (Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))), 0.052, 0.018, 0.052, cuts=1))   # 48 tris each (cuts=3 was 192: heavy for a 5cm button)
bpy.ops.object.select_all(action='DESELECT')
for b in bts: b.select_set(True)
bpy.context.view_layer.objects.active = bts[0]; bpy.ops.object.join(); btn = bpy.context.view_layer.objects.active; btn.name = "Cloth_Buttons"; btn.data.name = "Cloth_Buttons"
bm_ = bpy.data.materials.new("Button_Yellow"); bm_.use_nodes = True; c = (0.87, 0.62, 0.12, 1)
bm_.diffuse_color = c; bm_.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = c; btn.data.materials.append(bm_)

def finish(ob, bone):
    ob.parent = RIG; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    if bone:
        ob.vertex_groups.new(name=bone).add(list(range(len(ob.data.vertices))), 1.0, 'REPLACE'); ob.modifiers.new("Armature", 'ARMATURE').object = RIG
tot = 0
for lo, hi, bone in NEW:
    q = all(len(p.vertices) == 4 for p in lo.data.polygons); t = sum(len(p.vertices) - 2 for p in lo.data.polygons); tot += t
    print("PIECE", lo.name, "tris", t, "all quads", q)
tb = sum(len(p.vertices) - 2 for p in btn.data.polygons); tot += tb; print("PIECE Cloth_Buttons tris", tb)
print("OUTFIT TRIS", tot)
for o in list(LOW.values()) + [VEST]: bpy.data.objects.remove(o, do_unlink=True)
# high file: highs named like the lows; low file: lows (+ buttons)
low_names = [lo.name for lo, _, _ in NEW]; bones = {lo.name: b for lo, _, b in NEW}
for lo, hi, bone in NEW: finish(lo, bone)
finish(btn, "Torso_00")
for n in BODY: bpy.data.objects[n].parent = RIG; bpy.data.objects[n].matrix_parent_inverse.identity(); bpy.data.objects[n].matrix_basis.identity()
for lo, hi, _ in NEW: hi.parent = RIG; hi.matrix_parent_inverse.identity(); hi.matrix_basis.identity()
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_stage.blend")
for n in low_names: bpy.data.objects.remove(bpy.data.objects[n], do_unlink=True)
bpy.data.objects.remove(bpy.data.objects["Cloth_Buttons"], do_unlink=True)
for n in low_names: bpy.data.objects[n + "_HIGH"].name = n
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_high.blend")
bpy.ops.wm.open_mainfile(filepath=OUTP + "_stage.blend")
for n in low_names: bpy.data.objects.remove(bpy.data.objects[n + "_HIGH"], do_unlink=True)
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_low.blend")
print("SAVED", OUTP)
