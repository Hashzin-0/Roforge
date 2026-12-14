# Roblox / mobile low-poly version of a sculpted, painted R6 body: all-QUAD cages shrink-wrapped onto the high sculpt,
# one shared UV atlas, the paint (SkinPaint colour attribute) and the sculpt detail (tangent normal map) baked from high
# to low. Rig, weights and part names are kept, so the low parts drop in for the high ones.
# usage: blender -b --factory-startup --python lowpoly_bake.py -- <painted.blend> <out_low.blend> <tex_dir> [step=0.125] [res=1024]
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT, TEX = a[0], a[1], a[2].rstrip("/\\") + "/"
STEP = float(a[3]) if len(a) > 3 else 0.125
RES = int(a[4]) if len(a) > 4 else 1024
os.makedirs(TEX, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=SRC)
RIG = bpy.data.objects["Object_4"]
# part: centre, half size, superellipsoid exponents (side, vertical; top exponent for legs), bone
PARTS = {"Body_Torso": ((0, 0, 1), (1.0, 0.5, 1.0), 7, 9, 9, "Torso_00"),
         "Body_ArmR": ((-1.5, 0, 1), (0.5, 0.5, 1.0), 7, 8, 8, "Right Arm_03"), "Body_ArmL": ((1.5, 0, 1), (0.5, 0.5, 1.0), 7, 8, 8, "Left Arm_02"),
         "Body_LegR": ((-0.5, 0, -1), (0.5, 0.5, 1.0), 7, 8, 16, "Right Leg_05"), "Body_LegL": ((0.5, 0, -1), (0.5, 0.5, 1.0), 7, 8, 16, "Left Leg_04")}
PARTS = {k: v for k, v in PARTS.items() if k in bpy.data.objects}

def quad_box(half, step, lines=None):
    """closed all-quad box surface. lines[k] = sorted loop positions along axis k (-half..+half); default: even `step`."""
    if lines is None:
        lines = [np.linspace(-h, h, max(2, int(round(2 * h / step))) + 1) for h in half]
    n = [len(l) - 1 for l in lines]
    bm = bmesh.new(); cache = {}
    def vert(p):
        k = tuple(round(c, 6) for c in p)
        if k not in cache: cache[k] = bm.verts.new(k)
        return cache[k]
    for ax in range(3):
        u, v = [i for i in range(3) if i != ax]
        for sgn in (-1, 1):
            g = [[None] * (n[v] + 1) for _ in range(n[u] + 1)]
            for i in range(n[u] + 1):
                for j in range(n[v] + 1):
                    p = [0, 0, 0]; p[ax] = sgn * half[ax]; p[u] = lines[u][i]; p[v] = lines[v][j]
                    g[i][j] = vert(p)
            for i in range(n[u]):
                for j in range(n[v]):
                    q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                    bm.faces.new(q)   # winding fixed below by recalc_face_normals
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def guided_lines(hi, ctr, half, counts, sym_x=False):
    """MUSCLE-GUIDED LOOPS (review 2026-11-30: even grids blur the muscles at low counts). Loops along each axis are
    spaced by how much the sculpt bends there: |cavity| of the high mesh, gathered from the faces that axis runs across,
    so ab rows, the linea alba, pec edges and spine get edges ON the grooves and flat zones get few. 35% stays even so
    the rounded corners keep enough loops."""
    me = hi.data; n = len(me.vertices)
    P = np.zeros(n * 3); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
    N = np.zeros(n * 3); me.vertices.foreach_get("normal", N); N = N.reshape(-1, 3)
    E = np.zeros(len(me.edges) * 2, int); me.edges.foreach_get("vertices", E); E = E.reshape(-1, 2)
    deg = np.bincount(E.ravel(), minlength=n).astype(float)
    S = P.copy(); el = float(np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1).mean())
    for _ in range(int(20 * (0.012 / el) ** 2)):
        acc = np.zeros_like(S); np.add.at(acc, E[:, 0], S[E[:, 1]]); np.add.at(acc, E[:, 1], S[E[:, 0]]); S = S + 0.5 * (acc / np.maximum(deg, 1)[:, None] - S)
    w = np.abs(np.einsum("ij,ij->i", S - P, N))
    L = (P - np.array(ctr)) / np.array(half)                      # -1..1 inside the block
    sel = [np.abs(N[:, 1]) > 0.6, np.abs(N[:, 0]) > 0.6, np.abs(N[:, 2]) < 0.6]   # axis x: front/back, y: sides, z: all walls
    out = []
    for k in range(3):
        bins = 240; hst, _ = np.histogram(np.clip(L[sel[k], k], -1, 1), bins=bins, range=(-1, 1), weights=w[sel[k]])
        if k == 0 and sym_x: hst = hst + hst[::-1]
        g = np.exp(-0.5 * (np.arange(-6, 7) / 2.0) ** 2); hst = np.convolve(hst, g / g.sum(), "same")
        dens = 0.35 / bins + 0.65 * hst / max(hst.sum(), 1e-9)
        cdf = np.concatenate([[0], np.cumsum(dens)]); cdf /= cdf[-1]
        pos = np.interp(np.linspace(0, 1, counts[k] + 1), cdf, np.linspace(-1, 1, bins + 1)) * half[k]
        pos[0], pos[-1] = -half[k], half[k]; out.append(pos)
    return out

ADAPT = os.environ.get("LOW_ADAPT") == "1"
NT = [int(x) for x in os.environ.get("LOW_N_TORSO", "20,8,22").split(",")]; NL = [int(x) for x in os.environ.get("LOW_N_LIMB", "8,8,18").split(",")]
lows = []
for name, (ctr, half, NX, MZ, MT, bone) in PARTS.items():
    hi = bpy.data.objects[name]; hi.name = name + "_HIGH"
    # work in rig space with no parents: the rig object is scaled 0.31 and rotated, and the high part's Armature modifier
    # made the wrap land in the wrong space (first run squashed every part to a third of its height)
    hi.parent = None; hi.matrix_world.identity()
    for m_ in list(hi.modifiers): hi.modifiers.remove(m_)
    st = float(os.environ.get("LOW_STEP_TORSO" if name == "Body_Torso" else "LOW_STEP_LIMB", STEP))   # per-part density
    bm = quad_box(half, st, guided_lines(hi, ctr, half, NT if name == "Body_Torso" else NL, sym_x=(name == "Body_Torso")) if ADAPT else None)
    A, B, C = half
    for vt in bm.verts:
        x, y, z = vt.co; mz = MT if z > 0 else MZ
        F = ((abs(x / A) ** NX + abs(y / B) ** NX) ** (mz / NX) + abs(z / C) ** mz) ** (-1.0 / mz)
        vt.co = Vector((x * F + ctr[0], y * F + ctr[1], z * F + ctr[2]))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    lo = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(lo)
    sw = lo.modifiers.new("Wrap", 'SHRINKWRAP'); sw.target = hi; sw.wrap_method = 'NEAREST_SURFACEPOINT'
    bpy.context.view_layer.objects.active = lo; bpy.ops.object.modifier_apply(modifier=sw.name)
    lows.append((lo, hi, bone))

NOBAKE = os.environ.get("LOW_NOBAKE") == "1"   # geometry only (no UVs / bake)
# one shared atlas for every part (one texture asset in Roblox)
def bake_all():
    global nt, tc, tn
    bpy.ops.object.select_all(action='DESELECT')
    for lo, _, _ in lows: lo.select_set(True)
    bpy.context.view_layer.objects.active = lows[0][0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(50), island_margin=0.012, area_weight=0.0, scale_to_bounds=False)
    bpy.ops.uv.pack_islands(margin=0.012, rotate=True)
    bpy.ops.object.mode_set(mode='OBJECT')

    col = bpy.data.images.new("Body_Color", RES, RES); col.colorspace_settings.name = 'sRGB'
    nrm = bpy.data.images.new("Body_Normal", RES, RES); nrm.colorspace_settings.name = 'Non-Color'
    mat = bpy.data.materials.new("Body_Skin"); mat.use_nodes = True; nt = mat.node_tree; bs = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexImage"); tc.image = col; tn = nt.nodes.new("ShaderNodeTexImage"); tn.image = nrm
    nm = nt.nodes.new("ShaderNodeNormalMap"); nt.links.new(tc.outputs[0], bs.inputs["Base Color"]); nt.links.new(tn.outputs[0], nm.inputs["Color"]); nt.links.new(nm.outputs[0], bs.inputs["Normal"])
    bs.inputs["Roughness"].default_value = 0.85
    for lo, _, _ in lows: lo.data.materials.append(mat)
    hm = bpy.data.materials.new("High_Paint"); hm.use_nodes = True; ht = hm.node_tree
    at = ht.nodes.new("ShaderNodeAttribute"); at.attribute_name = "SkinPaint"; em = ht.nodes.new("ShaderNodeEmission")
    ht.links.new(at.outputs["Color"], em.inputs[0]); ht.links.new(em.outputs[0], ht.nodes["Material Output"].inputs["Surface"])
    for _, hi, _ in lows: hi.data.materials.clear(); hi.data.materials.append(hm)

    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'
    bk = sc.render.bake; bk.use_selected_to_active = True; bk.cage_extrusion = 0.06; bk.max_ray_distance = 0.15; bk.margin = 8
    for kind, img in (("EMIT", col), ("NORMAL", nrm)):
        nt.nodes.active = tc if kind == "EMIT" else tn
        for i, (lo, hi, _) in enumerate(lows):
            bk.use_clear = (i == 0)
            bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
            bpy.ops.object.bake(type=kind, normal_space='TANGENT') if kind == "NORMAL" else bpy.ops.object.bake(type=kind)
        img.filepath_raw = TEX + img.name + ".png"; img.file_format = 'PNG'; img.save(); img.pack()
        print("BAKED", kind)
if not NOBAKE: bake_all()

for lo, hi, bone in lows:
    lo.parent = RIG; lo.matrix_parent_inverse.identity(); lo.matrix_basis.identity()
    lo.vertex_groups.new(name=bone).add(list(range(len(lo.data.vertices))), 1.0, 'REPLACE')
    lo.modifiers.new("Armature", 'ARMATURE').object = RIG
    bpy.data.objects.remove(hi, do_unlink=True)
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'
bpy.ops.wm.save_as_mainfile(filepath=OUT)
tot = 0
for lo, _, _ in lows:
    q = len(lo.data.polygons); tris = sum(len(p.vertices) - 2 for p in lo.data.polygons); tot += tris
    print("LOW", lo.name, "quads", q, "all quads", all(len(p.vertices) == 4 for p in lo.data.polygons), "tris", tris)
print("TOTAL TRIS", tot)
