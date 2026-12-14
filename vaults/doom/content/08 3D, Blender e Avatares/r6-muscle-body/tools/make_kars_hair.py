# KARS HAIR, modelled by Claude (the user, 2026-12-02: "make the hair by yourself"; the catalog Kars hairs are paid UGC the
# account does not own, so Studio cannot load or export them). Look copied from catalog hair 74093200304812 (the user's pick,
# reference only, nothing taken from it): a big mass of long WAVY locks down the back with tips curling outward, a spiky
# crown, swept-back volume over the forehead, a metal headband with 3 gold studs + a centre spike + 2 small side spikes,
# and gold bead earrings. Built like make_fur.py: flat tapered 4-sided blades (all quads), big/under layers first.
# Runs on the character file AFTER add_head.py (face only). Space: STUDS = world / 0.313 (= the builders' rig space:
# torso x -1..1, z 0..2, front -Y; head x/y +-0.6, z 1.9..3.1).
#   Hair_Main  cap shell over the head (face window open) + every lock     (vertex-colour strand shading x light-from-above)
#   Hair_Band  headband strip, stud rims, spikes (metal)
#   Hair_Gold  the 3 headband studs + 2 x 3 earring beads
# R6 rules: below the shoulders every lock stays BEHIND the torso (y >= 0.78) and inside |x| <= 1.0, so swinging arms
# (|x| >= 1.05) and the torso never cut through it.
# usage: blender -b --factory-startup <char_head.blend> --python make_kars_hair.py -- <out.blend>
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector, Matrix
OUT = sys.argv[sys.argv.index("--") + 1]
K = 0.313; rng = np.random.default_rng(7); U = rng.uniform
head = bpy.data.objects["Object_18"]; SC = bpy.context.scene.collection
E_ = lambda k, d: float(os.environ.get(k, d))
def nrm(v): v = np.asarray(v, float); return v / max(np.linalg.norm(v), 1e-9)
lin = lambda c: tuple(((x / 255) / 12.92) if (x / 255) <= 0.04045 else (((x / 255) + 0.055) / 1.055) ** 2.4 for x in c)
# ---------- cap: superellipsoid shell (cube-sphere, all quads), face window + bottom removed
CC = np.array([0.0, 0.04, 2.54]); CR = np.array([0.68, 0.69, 0.66]); NEXP = 3.0
def se_pt(d, R=CR, c=CC):
    d = nrm(d); r = (np.sum(np.abs(d / R) ** NEXP)) ** (-1 / NEXP); return c + d * r
HL = E_("KARS_HAIRLINE", "2.84")        # front hairline height (brows sit ~2.66)
def in_window(p): return p[1] < -0.28 and p[2] < HL
LOCKS = []                               # (verts list of rings, shade per ring-vertex)
bm = bmesh.new()
cube = bmesh.ops.create_cube(bm, size=2.0)
bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=6, use_grid_fill=True)
for v in bm.verts: v.co = Vector(se_pt(np.array(v.co[:])))
bm.faces.ensure_lookup_table()
kill = [f for f in bm.faces if in_window(np.array(f.calc_center_median()[:])) or f.calc_center_median().z < 1.99]
bmesh.ops.delete(bm, geom=kill, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
for v in bm.verts:   # the open window's rim tucks in to the head so you can't see into the gap
    if v.is_boundary and v.co.z > 2.05:
        p = np.array(v.co[:]); v.co = Vector(CC + (p - CC) * 0.90)
cap_shade = {v.index: 0.80 for v in bm.verts}
capme = bpy.data.meshes.new("cap"); bm.to_mesh(capme); bm.free()
# ---------- locks
def catmull(P, n):
    P = np.asarray(P, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(P[-2]); return np.array(out)
def resample(C, n):
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; s = np.linspace(0, L[-1], n)
    return np.array([np.interp(s, L, C[:, j]) for j in range(3)]).T
HEDGE_HI, HEDGE_LO, HTIP = E_("HAIR_EDGE_HI", "1.55"), E_("HAIR_EDGE_LO", "0.55"), E_("HAIR_TIP_DARK", "0.40")
def ss_(a, b, x): t = min(max((x - a) / (b - a), 0.0), 1.0); return t * t * (3 - 2 * t)
def lock(ctrl, w, face, tone, n=12, th=0.32, sub=6):
    C = resample(catmull(ctrl, sub), n); T = np.gradient(C, axis=0); rings = []; sh = []; k = np.linspace(0, 1, n)
    for c, t, s in zip(C, T, k):
        t = nrm(t); u = np.cross(t, face); u = nrm(u) if np.linalg.norm(u) > .05 else nrm(np.cross(t, [1, 0, 0])); v = np.cross(t, u)
        r = w * max((0.70 + 1.2 * s) if s < .25 else (1 - ((s - .25) / .75) ** 1.25), 0.025)
        rings.append([c + r * u, c + r * th * v, c - r * u, c - r * th * v])
        root = 0.78 + 0.22 * min(s / 0.3, 1)
        tip = 1 - HTIP * ss_(0.70, 1.0, s)          # v2 retexture (catalog 74093200304812 look): dark tips,
        b = tone * root * tip                        # one LIGHT edge (the strand line) + one dark edge per lock
        sh.append([b * HEDGE_HI, b * 1.0, b * HEDGE_LO, b * 0.78])
    LOCKS.append((rings, sh))
def wave(C, amp, ph, axis, cyc=2.0):
    C = np.array(C, float); s = np.linspace(0, 1, len(C))
    return C + np.outer(amp * np.clip(s * 2.5, 0, 1) * np.sin(ph + s * cyc * 2 * np.pi), axis)
def r6_safe(C, yb):   # R6: below the arm-swing height every lock stays inside |x| 1.0; below the shoulders it stays behind the back
    C = C.copy(); low = C[:, 2] < 2.25; C[low, 0] = np.clip(C[low, 0], -1.0, 1.0)
    back = C[:, 2] < 2.08; C[back, 1] = np.maximum(C[back, 1], yb - 0.02); return C
# BACK MASS (v2: fatter, S-waves, wide puff at head height like catalog 74093200304812): 3 layers, under = darker + longer
for lay, (cnt, tone, zr, wid, yb) in enumerate(((16, 0.62, 2.25, 0.27, 0.78), (15, 0.82, 2.48, 0.24, 0.85), (13, 1.0, 2.72, 0.20, 0.92))):
    for i in range(cnt):
        a = math.radians(-120 + 240 * (i + 0.5) / cnt + U(-4, 4))       # 0 = back centre, +-90 = sides
        dirx, diry = math.sin(a), math.cos(a)
        root = se_pt((dirx, diry, (zr - CC[2]) / 0.7)) - np.array([dirx, diry, 0]) * 0.04
        side = abs(dirx)
        xb = np.clip(dirx * (0.50 + 0.50 * side), -0.98, 0.98)
        zend = U(0.15, 0.75) - 0.15 * (lay == 0)
        out = np.array([dirx, diry, 0]) * (0.30 + 0.08 * lay)
        puff = np.array([dirx * (0.76 + 0.24 * side), max(yb, diry * 0.95), 2.48 - 0.04 * lay])   # wide at head height (above arm swing)
        over = np.array([np.clip(dirx * 0.95, -0.98, 0.98), yb + 0.02, 2.12])
        ctrl = [root, root + out + [0, 0, 0.10], puff, over, [xb * 0.95, yb, 1.60], [xb, yb, 1.00], [xb, yb, zend + 0.28]]
        curl = np.sign(dirx) if side > 0.15 else rng.choice([-1, 1])
        ctrl.append([xb + curl * U(0.20, 0.32), yb + U(0.0, 0.08), zend + U(0.10, 0.22)])   # hooked tip curling out and up
        C = catmull(ctrl, 5)
        C = wave(C, U(0.10, 0.16), U(0, 6.28), [1, 0, 0], U(1.6, 2.4))
        C = r6_safe(C, yb)
        lock(C, wid * U(0.9, 1.15), nrm([dirx * 0.3, 1.0, 0.15]), tone * U(0.92, 1.06), n=18)
# CROWN SPIKES: a few thick short locks up / back / out from the top
for i in range(7):
    a = math.radians(-65 + 130 * i / 6 + U(-6, 6)); dirx, diry = math.sin(a), math.cos(a)
    root = se_pt((dirx * 0.55, diry * 0.55 - 0.1, 1.0)) - [0, 0, 0.06]
    tip = root + np.array([dirx * 0.34, 0.22 + diry * 0.22, 0.22 + U(0, 0.12)])
    lock([root, (root + tip) / 2 + [0, 0, 0.07], tip], 0.17 * U(0.9, 1.1), nrm([dirx, diry, 0.6]), 1.04 * U(0.94, 1.04), n=8)
# SWEPT-BACK FRONT VOLUME: from the hairline up and back over the top (above the headband), lying close to the cap
for i in range(8):
    x0 = -0.50 + 1.0 * i / 7 + U(-0.03, 0.03)
    root = se_pt((x0, -1.0, (HL + 0.12 - CC[2]) / 0.7)) + [0, 0.05, 0]
    ctrl = [root, root + [x0 * 0.1, -0.04, 0.18], [x0 * 1.1, 0.0, 3.22 + U(0, 0.06)], [x0 * 1.3, 0.45, 3.18 + U(-0.04, 0.05)], [x0 * 1.5, 0.82, 2.95 + U(-0.1, 0.1)]]
    lock(ctrl, 0.17 * U(0.9, 1.1), nrm([x0 * 0.4, -0.3, 1.0]), 1.0 * U(0.94, 1.04), n=12)
# TEMPLE LOCKS framing the face: down the sides of the head, ending on the scarf top with an outward curl
for sg in (-1, 1):
    for j in range(3):
        y0 = -0.36 + 0.17 * j
        root = se_pt((sg, y0 / 0.69, (2.86 - CC[2]) / 0.66)) + [sg * 0.01, 0, 0]
        ctrl = [root, [sg * 0.74, y0, 2.62], [sg * (0.76 + 0.02 * j), y0 + 0.04, 2.40], [sg * 0.80, y0 + 0.08, 2.24], [sg * (0.92 + U(0, 0.06)), y0 + 0.10, 2.25 + U(0, 0.08)]]
        lock(wave(catmull(ctrl, 5), 0.04, U(0, 6), [0, 1, 0]), 0.13 * U(0.9, 1.1), [sg, 0, 0], 0.92 * U(0.94, 1.04), n=12)
# ---------- build Hair_Main mesh (cap + locks), vertex colour = strand shade
bm = bmesh.new(); bm.from_mesh(capme); sh_layer = bm.verts.layers.float.new("shade")
for v in bm.verts: v[sh_layer] = 0.85
for rings, sh in LOCKS:
    vs = [[bm.verts.new(Vector(p * 1.0)) for p in ring] for ring in rings]
    for ring_v, ring_s in zip(vs, sh):
        for v, s in zip(ring_v, ring_s): v[sh_layer] = s
    for a_, b_ in zip(vs, vs[1:]):
        for i in range(4): bm.faces.new((a_[i], a_[(i + 1) % 4], b_[(i + 1) % 4], b_[i]))
    bm.faces.new(vs[0][::-1]); bm.faces.new(vs[-1])
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
def finish_mesh(name, bm, cols, shade_layer=None):
    bm.verts.index_update(); me = bpy.data.meshes.new(name); bm.to_mesh(me)
    ca = me.color_attributes.new("HairShade", 'FLOAT_COLOR', 'POINT')
    if shade_layer is not None:
        bm.verts.ensure_lookup_table()
        for v in bm.verts: s = min(v[shade_layer], 1.8); ca.data[v.index].color = (s, s, s, 1)
    else:
        for d in ca.data: d.color = (1, 1, 1, 1)
    bm.free(); me.transform(Matrix.Scale(K, 4)); me.uv_layers.new(name="UVMap")
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); SC.objects.link(ob)
    # unlit: light-from-above z-gradient (world z) x strand shade; double-sided, darker inside (Roblox: DoubleSided)
    m = bpy.data.materials.new(name + "_Mat"); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; Lk = nt.links
    for n_ in list(N): N.remove(n_)
    out = N.new("ShaderNodeOutputMaterial"); em = N.new("ShaderNodeEmission"); geo = N.new("ShaderNodeNewGeometry"); sep = N.new("ShaderNodeSeparateXYZ")
    zs = [v.co.z for v in me.vertices]; mr = N.new("ShaderNodeMapRange"); mr.inputs[1].default_value = min(zs); mr.inputs[2].default_value = max(zs)
    rp = N.new("ShaderNodeValToRGB"); el = rp.color_ramp.elements; el[0].color = lin(cols[0]) + (1,); el[1].color = lin(cols[2]) + (1,); e = el.new(0.55); e.color = lin(cols[1]) + (1,)
    vc = N.new("ShaderNodeVertexColor"); vc.layer_name = "HairShade"
    mul = N.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
    Lk.new(geo.outputs["Position"], sep.inputs[0]); Lk.new(sep.outputs["Z"], mr.inputs[0]); Lk.new(mr.outputs[0], rp.inputs[0])
    Lk.new(rp.outputs[0], mul.inputs[6]); Lk.new(vc.outputs[0], mul.inputs[7])
    ins = N.new("ShaderNodeMix"); ins.data_type = 'RGBA'; ins.blend_type = 'MULTIPLY'; ins.inputs[7].default_value = (0.55, 0.55, 0.6, 1)
    Lk.new(geo.outputs["Backfacing"], ins.inputs[0]); Lk.new(mul.outputs[2], ins.inputs[6]); Lk.new(ins.outputs[2], em.inputs[0]); Lk.new(em.outputs[0], out.inputs[0])
    m.use_backface_culling = False; me.materials.append(m)
    ob.parent = head; ob.matrix_parent_inverse = head.matrix_world.inverted()
    print("HAIRPIECE", name, "tris", sum(len(p.vertices) - 2 for p in me.polygons), "quads", all(len(p.vertices) == 4 for p in me.polygons))
    return ob
HC = [tuple(int(x) for x in c.split(",")) for c in os.environ.get("HAIR_COLS", "34,16,34;74,36,70;128,72,118").split(";")]
finish_mesh("Hair_Main", bm, HC, sh_layer)
# ---------- headband: strip over the forehead hairline round to the sides, stud rims, 3 spikes
def torus(bm, c, u, v, n, R, r, NU=16, NV=5):
    c, u, v, n = (np.asarray(x, float) for x in (c, u, v, n)); vs = []
    for i in range(NU):
        a = 2 * math.pi * i / NU; d = u * math.cos(a) + v * math.sin(a)
        vs.append([bm.verts.new(Vector(c + d * (R + r * math.cos(2 * math.pi * j / NV)) + n * (r * math.sin(2 * math.pi * j / NV)))) for j in range(NV)])
    for i in range(NU):
        for j in range(NV): bm.faces.new((vs[i][j], vs[(i + 1) % NU][j], vs[(i + 1) % NU][(j + 1) % NV], vs[i][(j + 1) % NV]))
BZ0, BZ1 = HL - 0.01, HL + 0.10
bm = bmesh.new(); NBND = 26; rows = []
for z, dr in ((BZ0, -0.02), (BZ0, 0.035), (BZ1, 0.035), (BZ1, -0.02)):
    row = []
    for i in range(NBND):
        b = math.radians(-96 + 192 * i / (NBND - 1)); d = np.array([math.sin(b), -math.cos(b), (z - CC[2]) / 0.66])
        p = se_pt(d); p = p + nrm([p[0] - CC[0], p[1] - CC[1], 0]) * dr; p[2] = z; row.append(bm.verts.new(Vector(p)))
    rows.append(row)
for r0, r1 in zip(rows, rows[1:]):
    for i in range(NBND - 1): bm.faces.new((r0[i], r0[i + 1], r1[i + 1], r1[i]))
for r_ in (rows[0], rows[-1]): pass
def band_pt(bdeg, z, dr):
    b = math.radians(bdeg); p = se_pt(np.array([math.sin(b), -math.cos(b), (z - CC[2]) / 0.66])); return p + nrm([p[0], p[1] - CC[1], 0]) * dr, nrm([p[0], p[1] - CC[1], 0])
ZM = (BZ0 + BZ1) / 2; STUDS = []
for bdeg, rad in ((-17, 0.062), (0, 0.075), (17, 0.062)):
    p, n_ = band_pt(bdeg, ZM, 0.05); STUDS.append((p, n_, rad))
    u_ = nrm(np.cross([0, 0, 1], n_)); torus(bm, p - n_ * 0.005, u_, [0, 0, 1], n_, rad * 1.05, 0.022)
def cone(bm, base, axis, r0, L, seg=8):
    axis = nrm(axis); u_ = nrm(np.cross(axis, [0, 1, 0] if abs(axis[1]) < 0.9 else [1, 0, 0])); v_ = np.cross(axis, u_); rings = []
    for s, r in ((0, r0), (0.45, r0 * 0.62), (0.8, r0 * 0.25), (1.0, r0 * 0.02)):
        c = np.asarray(base) + axis * L * s; rings.append([bm.verts.new(Vector(c + r * (u_ * math.cos(2 * math.pi * k / seg) + v_ * math.sin(2 * math.pi * k / seg)))) for k in range(seg)])
    for a_, b_ in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((a_[k], a_[(k + 1) % seg], b_[(k + 1) % seg], b_[k]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
p, n_ = band_pt(0, BZ1, 0.0); cone(bm, p + [0, 0.03, -0.02], [0, 0.18, 1.0], 0.075, E_("KARS_SPIKE", "0.55"))
for sg in (-1, 1):
    p, n_ = band_pt(sg * 30, BZ1, 0.0); cone(bm, p + [0, 0.02, -0.02], [sg * 0.35, 0.15, 1.0], 0.05, 0.26)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
finish_mesh("Hair_Band", bm, [(70, 72, 92), (120, 124, 146), (176, 180, 200)])
# ---------- gold: studs + earrings (3 beads hanging below each ear)
bm = bmesh.new()
def bead(c, r, flat=None):
    res = bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=1.0)
    for v in res["verts"]:
        q = np.array(v.co[:]) * r
        if flat is not None: q = q - flat * (q @ flat) * 0.55
        v.co = Vector(np.asarray(c) + q)
for p, n_, rad in STUDS: bead(p + n_ * 0.03, rad * 0.82, n_)
for sg in (-1, 1):
    for z, r in ((2.42, 0.045), (2.33, 0.055), (2.23, 0.048)): bead([sg * 0.73, -0.10, z], r)
finish_mesh("Hair_Gold", bm, [(150, 104, 34), (206, 160, 62), (246, 214, 120)])
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("KARS HAIR saved", OUT, "locks", len(LOCKS))
