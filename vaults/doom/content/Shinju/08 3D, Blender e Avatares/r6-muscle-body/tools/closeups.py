# blender -b --factory-startup --python closeups.py -- <glb> <out_prefix>
import bpy, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
glb, out = sys.argv[-2:]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'FLAT'; sh.color_type = 'TEXTURE'; sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x = sc.render.resolution_y = 640; sc.world = bpy.data.worlds.new("W"); sc.world.color = (0.2, 0.2, 0.22)
O = {o.name.split("_", 1)[1]: o for o in sc.objects if o.type == 'MESH'}
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'
def shot(nm, at, d, size, hide=()):
    for k, o in O.items(): o.hide_render = any(k.startswith(h) for h in hide)
    d = Vector(d).normalized(); cam.location = Vector(at) - d * 5; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); cam.data.ortho_scale = size
    sc.render.filepath = out + nm + ".png"; bpy.ops.render.render(write_still=True)
shot("face", (0, 0, 0.78), (0, 1, 0), 0.5); shot("facebare", (0, 0, 0.78), (0, 1, 0), 0.5, ("Hair",)); shot("face34", (0, 0, 0.78), (-0.6, 1, 0), 0.5)
shot("hole", (0, 0, 0.49), (0, 1, 0), 0.32); shot("holeL", (0, 0, 0.49), (0.6, 1, -0.3), 0.32); shot("holeR", (0, 0, 0.49), (-0.6, 1, 0.3), 0.32)
shot("beltB", (0, 0, 0), (0, -1, 0), 0.9); shot("beltBL", (0, 0, 0), (0.7, -1, -0.5), 0.9); shot("beltS", (0, 0, 0), (1, 0, 0), 0.9, ("Body_Arm", "Cloth_Sleeve")); shot("beltF", (0, 0, 0), (0, 1, 0), 0.9)
shot("four", (0, 0, 0.32), (0, 1, 0), 0.75, ("Cloth_Jacket", "Cloth_Collar")); shot("backtop", (0, 0, 0.45), (0, -1, 0), 0.75, ("Hair",))
# belt: rays from outside; only rays whose FIRST belt hit is on the near side count (the arch lets rays through)
def tree(o): return BVHTree.FromPolygons([o.matrix_world @ v.co for v in o.data.vertices], [list(p.vertices) for p in o.data.polygons])
B = tree(O["Cloth_Sash"]); T = {k: tree(O[k]) for k in ("Cloth_Jacket", "Cloth_PantsR", "Cloth_PantsL", "Body_Torso", "Body_LegR", "Body_LegL")}; bad = []; n = 0; gaps = []
for z in np.arange(-0.11, 0.09, 0.004):
    for a in np.radians(np.arange(0, 360, 1.0)):
        d = Vector((np.cos(a), np.sin(a), 0)); o = d + Vector((0, 0, z)); h = B.ray_cast(o, -d)
        if h[0] is None or h[3] > 1.0: continue
        n += 1; m = min(((t.ray_cast(o, -d)[3] or 9), k) for k, t in T.items())
        (bad.append((round(np.degrees(a)), round(z, 3), m[1], round((h[3] - m[0]) / 0.313, 3))) if m[0] < h[3] - 1e-5 else gaps.append((m[0] - h[3]) / 0.313))
print("BELTRAY rays", n, "pokes", len(bad), bad[:6], "| gap median", round(float(np.median(gaps)), 3), "max", round(float(np.max(gaps)), 3))
