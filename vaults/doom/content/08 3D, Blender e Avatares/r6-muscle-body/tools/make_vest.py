# Open vest (Luffy-style) fitted over the SCULPTED torso, in two versions:
#   Cloth_Vest_HIGH - from the dense sculpt: relief eased like cloth (bridges the grooves, keeps the big forms), always a
#                     GAP outside the skin along each skin normal (v1 lesson: tangential drift let skin poke through)
#   Cloth_Vest      - all-quad low version: the low torso's faces in the same region, pushed out and wrapped onto the high vest
# usage: blender -b --factory-startup --python make_vest.py -- <painted_high.blend> <low_body.blend> <out.blend>
import bpy, bmesh, sys, os, numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
HIGHF, LOWF, OUT = a
OPEN = float(os.environ.get("VEST_OPEN", "0.40")); HEM = float(os.environ.get("VEST_HEM", "0.10")); GAP = float(os.environ.get("VEST_GAP", "0.035"))
bpy.ops.wm.open_mainfile(filepath=HIGHF)
RIG = bpy.data.objects["Object_4"]; TOR = bpy.data.objects["Body_Torso"]
def keep_mask(x, y, z, nz):
    return (z > HEM) & ~((y < -0.15) & (np.abs(x) < OPEN)) & ~((nz > 0.5) & (np.abs(x) < 0.42) & (np.abs(y) < 0.30))
me0 = TOR.data; NV = len(me0.vertices)
P = np.zeros(NV * 3); me0.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
Nn = np.zeros(NV * 3); me0.vertices.foreach_get("normal", Nn); Nn = Nn.reshape(-1, 3)
E = np.zeros(len(me0.edges) * 2, int); me0.edges.foreach_get("vertices", E); E = E.reshape(-1, 2)
deg = np.bincount(E.ravel(), minlength=NV).astype(float)
def avg(x):
    acc = np.zeros_like(x); np.add.at(acc, E[:, 0], x[E[:, 1]]); np.add.at(acc, E[:, 1], x[E[:, 0]]); return acc / np.maximum(deg, 1)[:, None]
S = P.copy()
for _ in range(int(os.environ.get("VEST_EASE", "60"))): S = S + 0.5 * (avg(S) - S)
fill = np.maximum(np.einsum("ij,ij->i", S - P, Nn), 0)[:, None]
g = GAP + fill
for _ in range(8): g = np.maximum(0.5 * g + 0.5 * avg(g), GAP)
SV = P + Nn * g
keep = keep_mask(P[:, 0], P[:, 1], P[:, 2], Nn[:, 2])
bm = bmesh.new(); bm.from_mesh(me0); bm.verts.ensure_lookup_table()
for v_, p in zip(bm.verts, SV): v_.co = Vector(p)
bmesh.ops.delete(bm, geom=[v_ for v_ in bm.verts if not keep[v_.index]], context='VERTS')
hme = bpy.data.meshes.new("Cloth_Vest_HIGH"); bm.to_mesh(hme); bm.free()
for at in list(hme.color_attributes): hme.color_attributes.remove(at)
for p in hme.polygons: p.use_smooth = True
hv = bpy.data.objects.new("Cloth_Vest_HIGH", hme); bpy.context.scene.collection.objects.link(hv)
hv.parent = RIG; hv.matrix_parent_inverse.identity(); hv.matrix_basis.identity()
# low: same region of the low torso (all quads), pushed out, wrapped onto the high vest
with bpy.data.libraries.load(LOWF, link=False) as (src, dst):
    dst.objects = ["Body_Torso"]
lt = dst.objects[0]; lme = lt.data.copy(); lme.name = "Cloth_Vest"
bm = bmesh.new(); bm.from_mesh(lme); bm.faces.ensure_lookup_table()
cen = np.array([f.calc_center_median()[:] for f in bm.faces]); fn = np.array([f.normal[:] for f in bm.faces])
kf = keep_mask(cen[:, 0], cen[:, 1], cen[:, 2], fn[:, 2])
bmesh.ops.delete(bm, geom=[f for f, k in zip(bm.faces, kf) if not k], context='FACES')
for v_ in bm.verts: v_.co = v_.co + v_.normal * GAP
bm.to_mesh(lme); bm.free()
for u in list(lme.uv_layers): lme.uv_layers.remove(u)
lme.materials.clear()
lv = bpy.data.objects.new("Cloth_Vest", lme); bpy.context.scene.collection.objects.link(lv)
hv_tmp_parent = hv.parent; hv.parent = None; hv.matrix_world.identity()
sw = lv.modifiers.new("Wrap", 'SHRINKWRAP'); sw.target = hv; sw.wrap_method = 'NEAREST_SURFACEPOINT'
bpy.context.view_layer.objects.active = lv; bpy.ops.object.modifier_apply(modifier=sw.name)
lme.update(); LIFT = float(os.environ.get("VEST_LOW_LIFT", "0.015"))   # low skin quads can bulge past the high skin between samples (skin poked through v1)
for v_ in lme.vertices: v_.co = v_.co + v_.normal * LIFT
hv.parent = RIG; hv.matrix_parent_inverse.identity(); hv.matrix_basis.identity()
lv.parent = RIG; lv.matrix_parent_inverse.identity(); lv.matrix_basis.identity()
lv.vertex_groups.new(name="Torso_00").add(list(range(len(lme.vertices))), 1.0, 'REPLACE')
lv.modifiers.new("Armature", 'ARMATURE').object = RIG
bpy.data.objects.remove(lt, do_unlink=True)
for o in [o for o in bpy.data.objects if o.name.startswith("Body_") and o.name != "Body_Torso"]: pass
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("VEST high verts", len(hme.vertices), "| low quads", len(lme.polygons), "all quads", all(len(p.vertices) == 4 for p in lme.polygons), "tris", sum(len(p.vertices) - 2 for p in lme.polygons))
