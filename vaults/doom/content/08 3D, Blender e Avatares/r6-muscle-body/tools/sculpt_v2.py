# Muscle sculpt engine v2 (torso first). Lesson from v1 (user review 2026-11-29): bumps ADDED onto a flat box read as
# "shapes pulled and pinched out of one block". v2 builds the body FROM muscles:
#   1. the part's box is sunk inward by `inset`, so no flat box face is left showing;
#   2. every muscle is its own volume (rotated super-ellipsoid with a dome profile: rounded top, steep edge);
#   3. muscles are combined with a smooth MAX (not a sum): each keeps its own form and a crease forms where two meet;
#   4. optional extra grooves and fibre striations are cut afterwards.
# usage: blender -b --factory-startup --python sculpt_v2.py -- <rig|in.blend> <preset.json> <out.blend> [parts=torso] [decimate=0|1]
import bpy, bmesh, sys, json, math, os
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, PRESET, OUT = argv[0], argv[1], argv[2]
PARTS_ON = (argv[3] if len(argv) > 3 else "torso").split(",")
DECIMATE = len(argv) > 4 and argv[4] == "1"
P = json.load(open(PRESET))
CLOTH = os.environ.get("R6_SKILL_DIR", os.path.expanduser("~/.claude/skills/anime-clothing")).replace("\\", "/") + "/"
if SRC == "rig":
    bpy.ops.wm.open_mainfile(filepath=CLOTH + "assets/standard_r6_rigged.blend")
    bpy.data.objects["Sketchfab_model"].rotation_euler[0] = math.radians(90)
    ico = bpy.data.objects.get("Icosphere")
    if ico: ico.hide_render = True; ico.hide_viewport = True
else:
    bpy.ops.wm.open_mainfile(filepath=SRC)
ARM = bpy.data.objects["Object_4"]; OLD = bpy.data.objects["Object_19"]

PARTS = {"torso": ("Body_Torso", (-1, -0.5, 0), (1, 0.5, 2), "Torso_00", False)}

def rot_matrix(deg):
    rx, ry, rz = [math.radians(a) for a in deg]
    Rx = np.array([[1, 0, 0], [0, math.cos(rx), -math.sin(rx)], [0, math.sin(rx), math.cos(rx)]])
    Ry = np.array([[math.cos(ry), 0, math.sin(ry)], [0, 1, 0], [-math.sin(ry), 0, math.cos(ry)]])
    Rz = np.array([[math.cos(rz), -math.sin(rz), 0], [math.sin(rz), math.cos(rz), 0], [0, 0, 1]])
    return Rz @ Ry @ Rx

def smooth_interp(x, xs, ys):
    xs = np.asarray(xs, float); ys = np.asarray(ys, float); n = len(xs); m = np.zeros(n)
    for i in range(n):
        a, b = max(i - 1, 0), min(i + 1, n - 1); m[i] = (ys[b] - ys[a]) / (xs[b] - xs[a])
    x = np.clip(x, xs[0], xs[-1]); i = np.clip(np.searchsorted(xs, x) - 1, 0, n - 2)
    h = xs[i + 1] - xs[i]; t = (x - xs[i]) / h
    return (2*t**3 - 3*t**2 + 1) * ys[i] + (t**3 - 2*t**2 + t) * h * m[i] + (-2*t**3 + 3*t**2) * ys[i+1] + (t**3 - t**2) * h * m[i+1]

FASCIA = 0.0
def muscles(section, mirror):
    out = []
    for m in P[section]["muscles"]:
        c = np.array(m["c"], float); r = np.array(m["r"], float); rot = m.get("rot", [0, 0, 0])
        twins = [(c, rot)]
        if m.get("sym"): twins.append((c * [-1, 1, 1], [rot[0], -rot[1], -rot[2]]))
        for cc, rr in twins:
            if mirror: cc, rr = cc * [-1, 1, 1], [rr[0], -rr[1], -rr[2]]
            out.append(dict(name=m["name"], c=cc, r=r, R=rot_matrix(rr), h=m["h"], p=m.get("p", 2.0),
                            edge=m.get("edge", 0.5), fib=m.get("fibres")))
    return out

def muscle_height(X, m):
    """dome profile: h * (1 - q^p)^edge  -> edge<1 = steep sides / full rounded top (a muscle belly), q = super-ellipsoid radius."""
    L = (X - m["c"]) @ m["R"]                     # into the muscle's own axes
    q = (np.abs(L / m["r"]) ** m["p"]).sum(1) ** (1.0 / m["p"])
    f = FASCIA + m["h"] * np.clip(1 - q ** 2, 0, None) ** m["edge"]     # h = height ABOVE the fascia; meets it at q = 1
    f = np.where(q < 1, f, -1.0)
    if m["fib"]:                                  # fibre striations: shallow ripples along the muscle's local x
        a, freq = m["fib"]; f -= np.where(q < 1, a * (0.5 + 0.5 * np.cos(L[:, 2] / m["r"][2] * math.pi * freq)) * np.clip(1 - q, 0, 1), 0)
    return f

def smax(a, b, k):
    h = np.clip(k - np.abs(a - b), 0, None) / k
    return np.maximum(a, b) + h * h * k * 0.25

def build(key):
    name, lo, hi, bone, mirror = PARTS[key]; S = P[key]
    lo, hi = np.array(lo, float), np.array(hi, float); size = hi - lo
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    n = int(math.ceil(size.max() / S["grid"]))
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n, use_grid_fill=True)
    X = np.array([v.co[:] for v in bm.verts]) * size + (lo + hi) / 2
    R0 = S["round"]; ilo, ihi = lo + R0, hi - R0
    Q = np.clip(X, ilo, ihi); Nr = X - Q; L = np.linalg.norm(Nr, axis=1, keepdims=True); L[L == 0] = 1
    N = Nr / L; X = Q + N * R0                                       # rounded R6 box (the target silhouette)
    pr = S.get("profile")
    if pr:
        cx = (lo[0] + hi[0]) / 2
        X[:, 0] = cx + (X[:, 0] - cx) * smooth_interp(X[:, 2], pr["z"], pr["sx"])
        X[:, 1] = X[:, 1] * smooth_interp(X[:, 2], pr["z"], pr["sy"])
    base = X - N * S["inset"]                                        # sunk core: muscles must rebuild the surface
    global FASCIA; FASCIA = float(S.get("fascia", 0.0))
    M = muscles(key, mirror)
    H = np.full(len(X), float(S.get("fascia", 0.0))); owner = np.full(len(X), -1)   # skin level the muscles rise out of
    for i, m in enumerate(M):
        f = muscle_height(X, m)
        newH = smax(H, f, S["crease_k"])
        owner[f > H] = i; H = newH
    G = np.zeros(len(X))
    for g in S.get("grooves", []):
        a = np.array(g["a"], float); b = np.array(g["b"], float); segs = [(a, b)]
        if g.get("sym"): segs.append((a * [-1, 1, 1], b * [-1, 1, 1]))
        for a2, b2 in segs:
            ab = b2 - a2; t = np.clip(((X - a2) @ ab) / (ab @ ab), 0, 1)
            s = np.linalg.norm(X - (a2 + t[:, None] * ab), axis=1); G += g["g"] * np.exp(-(s / g["w"]) ** 2)
    X = base + N * (H - G)[:, None]
    for v, p in zip(bm.verts, X): v.co = Vector(p)
    # crease strength for the cel-line bake: where the owning muscle changes between neighbours + concavity
    idx = {v: i for i, v in enumerate(bm.verts)}; disp = H - G; line = np.zeros(len(X))
    for v in bm.verts:
        i = idx[v]; nb = [idx[e.other_vert(v)] for e in v.link_edges]
        if nb: line[i] = max(0.0, disp[nb].mean() - disp[i])
    line = np.clip(line / S.get("line_scale", 0.004), 0, 1)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ca = me.color_attributes.new("MuscleLine", 'FLOAT_COLOR', 'POINT')
    for i, l in enumerate(line): ca.data[i].color = (l, l, l, 1.0)
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob.parent = ARM; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    tris = sum(len(p.vertices) - 2 for p in me.polygons)
    if DECIMATE and tris > S["budget_tris"]:
        d = ob.modifiers.new("Decimate", 'DECIMATE'); d.ratio = S["budget_tris"] / tris
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier=d.name)
    ob.vertex_groups.new(name=bone).add(list(range(len(me.vertices))), 1.0, 'REPLACE')
    ob.modifiers.new("Armature", 'ARMATURE').object = ARM
    print("PART", name, "tris", tris, "->", sum(len(p.vertices) - 2 for p in me.polygons), "H max", round(float(H.max()), 3), "muscles", len(M))
    return ob

for o in [o for o in bpy.data.objects if o.name.startswith("Body_")]: bpy.data.objects.remove(o, do_unlink=True)
made = [build(k) for k in PARTS_ON if k in PARTS]
OLD.hide_render = True; OLD.hide_set(True)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("SCULPTED_V2", OUT)
