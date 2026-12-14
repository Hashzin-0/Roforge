# Scripted muscle sculpt for the standard R6 body (no ZBrush): real geometry, not a painted texture.
# Each body part = rounded box with a dense grid -> every vertex is pushed along its normal by a muscle field
# (smooth super-ellipsoid bulges minus Gaussian grooves along segments) -> decimated to a triangle budget ->
# weighted 1.0 to its R6 bone. The groove field + measured concavity are stored as a colour attribute
# "MuscleLine" so the cel lines of the texture sit exactly in the geometry's grooves (bake_lines.py).
#
# usage: blender -b --factory-startup --python sculpt_body.py -- <in.blend | rig> <preset.json> <out.blend> [strength]
#   in.blend: a file that already holds the standard rig (Object_4 armature, Object_19 body), e.g. a character build;
#   "rig" starts from the skill's copy of the standard R6 rig.
# Rig space = the mesh-local stud space every anime-clothing script uses: Z up, front -Y, torso x -1..1 z 0..2.
import bpy, bmesh, sys, json, math, os
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, PRESET, OUT = argv[0], argv[1], argv[2]
P = json.load(open(PRESET))
K = float(argv[3]) if len(argv) > 3 else float(P.get("strength", 1.0))
CLOTH_SKILL = os.environ.get("R6_SKILL_DIR", os.path.expanduser("~/.claude/skills/anime-clothing")).replace("\\", "/") + "/"
if SRC == "rig":
    bpy.ops.wm.open_mainfile(filepath=CLOTH_SKILL + "assets/standard_r6_rigged.blend")
    bpy.data.objects["Sketchfab_model"].rotation_euler[0] = math.radians(90)
    ico = bpy.data.objects.get("Icosphere")
    if ico: ico.hide_render = True; ico.hide_viewport = True
else:
    bpy.ops.wm.open_mainfile(filepath=SRC)
ARM = bpy.data.objects["Object_4"]; OLD = bpy.data.objects["Object_19"]
ROUND, GRID = P["round"], P["grid"]

PARTS = {   # name: (box min, box max, preset section, bone, mirror)
    "Body_Torso": ((-1, -0.5, 0), (1, 0.5, 2), "torso", "Torso_00", False),
    "Body_Arm_L": ((1, -0.5, 0), (2, 0.5, 2), "arm", "Left Arm_02", False),
    "Body_Arm_R": ((-2, -0.5, 0), (-1, 0.5, 2), "arm", "Right Arm_03", True),
    "Body_Leg_L": ((0, -0.5, -2), (1, 0.5, 0), "leg", "Left Leg_04", False),
    "Body_Leg_R": ((-1, -0.5, -2), (0, 0.5, 0), "leg", "Right Leg_05", True),
}


def smooth_interp(x, xs, ys):
    """C1 cubic Hermite through the profile keys (finite-difference tangents): no kinks -> no horizontal ripples."""
    xs = np.asarray(xs, float); ys = np.asarray(ys, float); n = len(xs)
    m = np.zeros(n)
    for i in range(n):
        a, b = max(i - 1, 0), min(i + 1, n - 1); m[i] = (ys[b] - ys[a]) / (xs[b] - xs[a])
    x = np.clip(x, xs[0], xs[-1]); i = np.clip(np.searchsorted(xs, x) - 1, 0, n - 2)
    h = xs[i + 1] - xs[i]; t = (x - xs[i]) / h
    h00 = 2 * t**3 - 3 * t**2 + 1; h10 = t**3 - 2 * t**2 + t; h01 = -2 * t**3 + 3 * t**2; h11 = t**3 - t**2
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1]

def expand(section, mirror):
    """bumps/grooves as arrays; sym entries get an X-mirrored twin; a mirrored part flips every X."""
    B, G = [], []
    for b in P[section]["bumps"]:
        c = np.array(b["c"], float); r = np.array(b["r"], float); e = [(c, r)]
        if b.get("sym"): e.append((c * [-1, 1, 1], r))
        for c2, r2 in e:
            if mirror: c2 = c2 * [-1, 1, 1]
            B.append((c2, r2, b["h"], b.get("p", 2)))
    for g in P[section]["grooves"]:
        a = np.array(g["a"], float); bb = np.array(g["b"], float); e = [(a, bb)]
        if g.get("sym"): e.append((a * [-1, 1, 1], bb * [-1, 1, 1]))
        for a2, b2 in e:
            if mirror: a2, b2 = a2 * [-1, 1, 1], b2 * [-1, 1, 1]
            G.append((a2, b2, g["w"], g["g"]))
    return B, G

def field(X, B, G):
    """X: (N,3) surface points -> bump sum, groove sum (both >= 0)."""
    up = np.zeros(len(X)); dn = np.zeros(len(X))
    for c, r, h, pw in B:
        q = (np.abs((X - c) / r) ** pw).sum(1) ** (1.0 / pw)
        up += h * np.clip(1 - q * q, 0, None) ** 2
    for a, b, w, g in G:
        ab = b - a; t = np.clip(((X - a) @ ab) / (ab @ ab), 0, 1)
        s = np.linalg.norm(X - (a + t[:, None] * ab), axis=1)
        dn += g * np.exp(-(s / w) ** 2)
    return up, dn

def build(name, lo, hi, section, bone, mirror):
    lo, hi = np.array(lo, float), np.array(hi, float); size = hi - lo
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    n = int(math.ceil(size.max() / GRID))
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n, use_grid_fill=True)
    X = np.array([v.co[:] for v in bm.verts]) * size + (lo + hi) / 2
    # rounded box: project onto a box shrunk by ROUND, then out along the corner normal
    ilo, ihi = lo + ROUND, hi - ROUND
    Q = np.clip(X, ilo, ihi); Nr = X - Q; L = np.linalg.norm(Nr, axis=1, keepdims=True); L[L == 0] = 1
    Nn = Nr / L; X = Q + Nn * ROUND
    # silhouette profile: width (sx) and depth (sy) multipliers along height -> V-taper, chest depth, thigh/calf mass
    prof = P[section].get("profile")
    if prof:
        cx = (lo[0] + hi[0]) / 2
        sx = smooth_interp(X[:, 2], prof["z"], prof["sx"]); sy = smooth_interp(X[:, 2], prof["z"], prof["sy"])
        X[:, 0] = cx + (X[:, 0] - cx) * sx; X[:, 1] = X[:, 1] * sy
        if "push_y" in prof:   # forward/back lean of a section (e.g. chest forward, glutes back)
            X[:, 1] += smooth_interp(X[:, 2], prof["z"], prof["push_y"])
    B, G = expand(section, mirror)
    up, dn = field(X, B, G)
    # keep hands / feet clean: fade the muscle field out under hand_z / foot_z
    zcut = P[section].get("hand_z", P[section].get("foot_z"))
    if zcut is not None:
        fade = np.clip((X[:, 2] - zcut) / 0.12, 0, 1); up *= fade; dn *= fade
    disp = K * (up - dn)
    X = X + Nn * disp[:, None]
    for v, p in zip(bm.verts, X): v.co = Vector(p)
    # concavity per vertex (mean neighbour displacement above own) -> line strength
    idx = {v: i for i, v in enumerate(bm.verts)}
    conc = np.zeros(len(X))
    for v in bm.verts:
        nb = [idx[e.other_vert(v)] for e in v.link_edges]
        if nb: conc[idx[v]] = disp[nb].mean() - disp[idx[v]]
    gmax = max(g for *_, g in G) if G else 1
    LN = P.get("lines", {"conc_lo": 0.0015, "conc_hi": 0.007, "groove_w": 0.45})
    cl = np.clip((conc - LN["conc_lo"]) / (LN["conc_hi"] - LN["conc_lo"]), 0, 1)
    gl = np.clip(dn / (gmax + 1e-9), 0, 1) ** 1.5 * LN["groove_w"]
    line = np.clip(np.maximum(cl * cl * (3 - 2 * cl), gl), 0, 1)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ca = me.color_attributes.new("MuscleLine", 'FLOAT_COLOR', 'POINT')
    for i, l in enumerate(line): ca.data[i].color = (l, l, l, 1.0)
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    ob.parent = ARM; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    tris = sum(len(p.vertices) - 2 for p in me.polygons)
    budget = P["budget_tris"]["torso" if section == "torso" else section]
    if tris > budget:
        d = ob.modifiers.new("Decimate", 'DECIMATE'); d.ratio = budget / tris; d.use_collapse_triangulate = True
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier=d.name)
    ob.vertex_groups.new(name=bone).add(list(range(len(me.vertices))), 1.0, 'REPLACE')
    ob.modifiers.new("Armature", 'ARMATURE').object = ARM
    ob.visible_shadow = False
    after = sum(len(p.vertices) - 2 for p in me.polygons)
    print("PART", name, "tris", tris, "->", after, "disp range", round(float(disp.min()), 3), round(float(disp.max()), 3))
    return ob

for o in [o for o in bpy.data.objects if o.name.startswith("Body_")]: bpy.data.objects.remove(o, do_unlink=True)
made = [build(n, *spec) for n, spec in PARTS.items()]

# skin material: base colour = skin x line colour (attribute), emission copy for the unlit preview path
sk = np.array(P["skin_rgb"]) / 255; ln = np.array(P["line_rgb"]) / 255
lin_ = lambda c: tuple(((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)
mat = bpy.data.materials.get("Body_Sculpt") or bpy.data.materials.new("Body_Sculpt"); mat.use_nodes = True
nt = mat.node_tree; nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial"); bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
at = nt.nodes.new("ShaderNodeVertexColor"); at.layer_name = "MuscleLine"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = 'RGBA'
mix.inputs[6].default_value = lin_(sk); mix.inputs[7].default_value = lin_(ln)
nt.links.new(at.outputs["Color"], mix.inputs[0]); nt.links.new(mix.outputs[2], bs.inputs["Base Color"])
bs.inputs["Roughness"].default_value = 0.9; nt.links.new(bs.outputs[0], out.inputs[0])
for ob in made: ob.data.materials.clear(); ob.data.materials.append(mat)
OLD.hide_render = True; OLD.hide_set(True)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("SCULPTED", OUT, "strength", K)
