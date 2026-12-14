# Ichigo Kurosaki shinigami outfit (shihakusho) over the sculpted body, built like make_outfit.py: every piece has a
# dense HIGH (for painting + baking) and an all-QUAD LOW (for Roblox). Head, hair, sword and footwear excluded.
#   Cloth_Kosode      black robe top, deep V neck (apex mid-chest), tucked into the belt; covers the whole torso below
#   Cloth_Collar      white under-robe (juban) band showing inside the V
#   Cloth_SleeveR/L   wide kimono sleeves to the wrist, flaring out (less toward the torso so they never cut into it)
#   Cloth_HakamaR/L   black wide pleated trousers to the ankle; legs split below the crotch, joined above (shorts lesson)
#   Cloth_Obi         white belt band at the waist
#   Cloth_Strap       red sword strap from his right shoulder to his left hip, round the back
# usage: blender -b --factory-startup --python make_ichigo.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
HIGHF, LOWF, OUTP = a
bpy.ops.wm.open_mainfile(filepath=HIGHF)
RIG = bpy.data.objects["Object_4"]
BODY = ["Body_Torso", "Body_ArmR", "Body_ArmL", "Body_LegR", "Body_LegL"]
for n in BODY:
    o = bpy.data.objects[n]; o.parent = None; o.matrix_world.identity()
    for m in list(o.modifiers): o.modifiers.remove(m)
with bpy.data.libraries.load(LOWF, link=False) as (s, d): d.objects = list(BODY)
LOW = {}
for n_, o in zip(BODY, d.objects):
    o.name = n_ + "_LOWSRC"; LOW[n_] = o; o.parent = None; o.matrix_world.identity()
    for m in list(o.modifiers): o.modifiers.remove(m)
SC = bpy.context.scene.collection
NEW = []
def ss(a_, b_, x): t = np.clip((x - a_) / (b_ - a_), 0, 1); return t * t * (3 - 2 * t)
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
    bpy.context.view_layer.objects.active = lo; bpy.ops.object.modifier_apply(modifier=sw.name); lo.data.update()
    for v in lo.data.vertices: v.co = v.co + v.normal * lift
def fitted(name, part, keep, ease, gap, deform, bone, cuts=()):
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
    bm = bmesh.new(); bm.from_mesh(lme)
    for co, no, sel in cuts:   # low quads cut a hem / V as a staircase: slice them exactly on the edge line first
        bm.faces.ensure_lookup_table(); g = [f for f in bm.faces if sel(np.array(f.calc_center_median()[:]))]
        geo = list({e for f in g for e in f.edges}) + g + list({v for f in g for v in f.verts})
        bmesh.ops.bisect_plane(bm, geom=geo, plane_co=co, plane_no=no)
    bm.faces.ensure_lookup_table()
    C = np.array([f.calc_center_median()[:] for f in bm.faces]); FN = np.array([f.normal[:] for f in bm.faces])
    bmesh.ops.delete(bm, geom=[f for f, k in zip(bm.faces, keep(C, FN)) if not k], context='FACES')
    for v_ in bm.verts: v_.co = v_.co + v_.normal * gap
    bm.to_mesh(lme); bm.free()
    for u in list(lme.uv_layers): lme.uv_layers.remove(u)
    for at in list(lme.color_attributes): lme.color_attributes.remove(at)
    lme.materials.clear(); lo = new_obj(name, lme); wrap(lo, hi)
    for ob in (hi, lo):
        Pm, _, _ = arrays(ob.data); Pm = deform(Pm); ob.data.vertices.foreach_set("co", Pm.ravel()); ob.data.update()
    NEW.append((lo, hi, bone)); return lo, hi
def boundary_verts(me):
    bm = bmesh.new(); bm.from_mesh(me); ids = sorted({v.index for e in bm.edges if e.is_boundary for v in e.verts}); bm.free(); return np.array(ids, int)
def snap_edges(lo, hi, fn):
    """low quads cut a diagonal edge as a staircase: move the boundary verts onto the exact edge line, re-project."""
    P, _, _ = arrays(lo.data); ids = boundary_verts(lo.data)
    if len(ids): P[ids] = fn(P[ids]); lo.data.vertices.foreach_set("co", P.ravel()); lo.data.update()
    wrap(lo, hi, 0.015)
def high_from(lo, levels, disp):
    hi = bpy.data.objects.new(lo.name + "_HIGH", lo.data.copy()); SC.objects.link(hi)
    m = hi.modifiers.new("S", 'SUBSURF'); m.levels = levels
    bpy.context.view_layer.objects.active = hi; bpy.ops.object.modifier_apply(modifier=m.name)
    P, N, _ = arrays(hi.data); P = P + N * disp(P, N)[:, None]; hi.data.vertices.foreach_set("co", P.ravel()); hi.data.update()
    return hi
ident = lambda P: P

# ---- kosode: whole torso, deep V at the front
V_APEX, V_TOP, V_W = 1.18, 2.0, 0.46
vw = lambda z: V_W * np.clip((z - V_APEX) / (V_TOP - V_APEX), 0, 1)
def kos_keep(P, N):
    vcut = (P[:, 1] < -0.1) & (np.abs(P[:, 0]) < vw(P[:, 2]))
    neck = (N[:, 2] > 0.5) & (np.abs(P[:, 0]) < 0.42) & (np.abs(P[:, 1]) < 0.30)
    return ~vcut & ~neck
front = lambda c: c[1] < -0.1 and c[2] > V_APEX - 0.15
vcuts = [((0, 0, V_APEX), (1.0, 0, -V_W / (V_TOP - V_APEX)), front), ((0, 0, V_APEX), (1.0, 0, V_W / (V_TOP - V_APEX)), front)]
klo, khi = fitted("Cloth_Kosode", "Body_Torso", kos_keep, 400, 0.035, ident, "Torso_00", vcuts)

# ---- white under-collar inside the V: a quad ribbon on the chest surface, tucked under the kosode edge
TP, _, _ = arrays(bpy.data.objects["Body_Torso"].data)
def front_y(x, z):
    m = (np.abs(TP[:, 0] - x) < 0.04) & (np.abs(TP[:, 2] - z) < 0.04) & (TP[:, 1] < 0)
    return float(TP[m, 1].min()) if m.any() else -0.6
cv = []; cf = []; ROWS = 14
for side in (-1, 1):
    base = len(cv)
    for i in range(ROWS + 1):
        z = V_APEX - 0.04 + (V_TOP - V_APEX + 0.02) * i / ROWS; w0 = float(vw(z))
        for xo in (w0 - 0.085, w0 - 0.035, w0 + 0.012):
            x = side * xo; cv.append((x, front_y(x, z) - 0.026, z))
    for i in range(ROWS):
        for j in range(2):
            q = (base + i * 3 + j, base + i * 3 + j + 1, base + (i + 1) * 3 + j + 1, base + (i + 1) * 3 + j)
            cf.append(q if side < 0 else q[::-1])
cme = bpy.data.meshes.new("Cloth_Collar"); cme.from_pydata(cv, [], cf); cme.update(); col = new_obj("Cloth_Collar", cme)
NEW.append((col, high_from(col, 2, lambda P, N: 0.004 * np.sin(P[:, 2] * 40)), "Torso_00"))

# ---- wide kimono sleeves to the wrist
SLV_HEM = float(os.environ.get("ICH_SLEEVE_HEM", "0.40"))
for side, xc, bone in (("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")):
    inner = np.sign(-xc)
    def sdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]
        w = np.clip((1.75 - z) / (1.75 - SLV_HEM), 0, 1) ** 1.2
        push = (0.03 + 0.17 * w + 0.012 * w * np.cos(5 * th + 0.4)) * (1 - 0.85 * np.clip(rn[:, 0] * inner, 0, 1))
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    fitted("Cloth_Sleeve" + side, "Body_Arm" + side, lambda P, N: P[:, 2] > SLV_HEM, 160, 0.035, sdef, bone,
           [((0, 0, SLV_HEM), (0, 0, 1.0), lambda c: abs(c[2] - SLV_HEM) < 0.2)])

# ---- hakama: wide to the ankle, pleated, legs split below the crotch
HK_HEM = float(os.environ.get("ICH_HAKAMA_HEM", "-1.82"))
for side, xc, bone in (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")):
    inner = np.sign(-xc)
    def hdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]; cin = np.clip(rn[:, 0] * inner, 0, 1)
        t = np.clip((-0.12 - z) / (-0.12 - HK_HEM), 0, 1) ** 1.3
        out = 0.21 * t * (1 - cin) ** 1.5
        pull = -0.075 * ss(-0.45, -0.70, z) * cin ** 2
        pleat = 0.014 * (0.3 + t) * np.cos(7 * th)
        P = P.copy(); P[:, :2] += rn * (out + pull + pleat)[:, None]; return P
    keep = lambda P, N: (P[:, 2] > HK_HEM) & ~((N[:, 2] > 0.5) & (P[:, 2] > -0.06))
    fitted("Cloth_Hakama" + side, "Body_Leg" + side, keep, 200, 0.045, hdef, bone,
           [((0, 0, HK_HEM), (0, 0, 1.0), lambda c: abs(c[2] - HK_HEM) < 0.2)])

# ---- obi (white belt band) round the waist, over the kosode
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
KP, _, _ = arrays(klo.data); NBS = 48
HP = np.vstack([arrays(bpy.data.objects[n].data)[0] for n in ("Cloth_HakamaR", "Cloth_HakamaL")])
wr = np.maximum(radius_profile(KP, 0, -0.05, 0.36, NBS), radius_profile(HP, 0, -0.16, 0.07, NBS))
obi = ring("Cloth_Obi", 0.0, [(0.36, wr + 0.025), (0.32, wr + 0.055), (-0.06, wr + 0.055), (-0.10, wr)], NBS)
NEW.append((obi, high_from(obi, 3, lambda P, N: 0.005 * np.sin(P[:, 2] * 90 + 2 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 4))), "Torso_00"))

# ---- red sword strap: a smooth quad ribbon where a tilted plane (right shoulder -> left hip) meets the kosode, all round
from mathutils.bvhtree import BVHTree
dvec = np.array([1.6, 0, -1.75]); nrm = np.cross(dvec, [0, 1, 0]); nrm /= np.linalg.norm(nrm); cpt = np.array([0, 0, 1.125]); SW = 0.075
kb = bmesh.new(); kb.from_mesh(khi.data); tree = BVHTree.FromBMesh(kb)
e1 = dvec / np.linalg.norm(dvec); e2 = np.cross(nrm, e1); SEG = 48; sv = []
def hit(o, dirn):
    h = tree.ray_cast(Vector(o + dirn * 4), Vector(-dirn))
    return (np.array(h[0][:]), np.array(h[1][:])) if h[0] else (o + dirn * 1.0, dirn)
for k in range(SEG):
    ph = 2 * np.pi * k / SEG; u = math.cos(ph) * e1 + math.sin(ph) * e2
    for off in (-SW, 0.0, SW):
        p, nn = hit(cpt + nrm * off, u); sv.append((p + nn * 0.022)[:])
sf = [(k * 3 + j, k * 3 + j + 1, ((k + 1) % SEG) * 3 + j + 1, ((k + 1) % SEG) * 3 + j) for k in range(SEG) for j in range(2)]
kb.free(); sme = bpy.data.meshes.new("Cloth_Strap"); sme.from_pydata(sv, [], sf); sme.update(); strap = new_obj("Cloth_Strap", sme)
bm_ = bmesh.new(); bm_.from_mesh(sme); bmesh.ops.recalc_face_normals(bm_, faces=bm_.faces); bm_.to_mesh(sme); bm_.free()
NEW.append((strap, high_from(strap, 2, lambda P, N: 0.003 * np.sin(P[:, 2] * 50)), "Torso_00"))

def finish(ob, bone):
    ob.parent = RIG; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    ob.vertex_groups.new(name=bone).add(list(range(len(ob.data.vertices))), 1.0, 'REPLACE'); ob.modifiers.new("Armature", 'ARMATURE').object = RIG
tot = 0
for lo, hi, bone in NEW:
    t = sum(len(p.vertices) - 2 for p in lo.data.polygons); tot += t
    print("PIECE", lo.name, "tris", t, "all quads", all(len(p.vertices) == 4 for p in lo.data.polygons))
print("OUTFIT TRIS", tot)
for o in LOW.values(): bpy.data.objects.remove(o, do_unlink=True)
low_names = [lo.name for lo, _, _ in NEW]
for lo, hi, bone in NEW: finish(lo, bone)
for n in BODY: o = bpy.data.objects[n]; o.parent = RIG; o.matrix_parent_inverse.identity(); o.matrix_basis.identity()
for lo, hi, _ in NEW: hi.parent = RIG; hi.matrix_parent_inverse.identity(); hi.matrix_basis.identity()
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_stage.blend")
for n in low_names: bpy.data.objects.remove(bpy.data.objects[n], do_unlink=True)
for n in low_names: bpy.data.objects[n + "_HIGH"].name = n
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_high.blend")
bpy.ops.wm.open_mainfile(filepath=OUTP + "_stage.blend")
for n in low_names: bpy.data.objects.remove(bpy.data.objects[n + "_HIGH"], do_unlink=True)
bpy.ops.wm.save_as_mainfile(filepath=OUTP + "_low.blend")
print("SAVED", OUTP)
