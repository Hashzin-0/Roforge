# HOLLOW HOLE through the torso (Ulquiorra test, user 2026-12-01: "a hole through his chest", "all the way through").
# Cuts a clean round tunnel front-to-back through Body_Torso with an EXACT boolean (the cylinder's inside becomes the tunnel
# wall, so it is painted + baked like the rest of the skin). Runs on the lab's body_high.blend AND body_low.blend, before
# painting, via the config key "body_prep" (fast_build.py).
# env HOLE = "x,z,radius" in rig units (torso x -1..1, z 0..2; front is -Y). Default = base of the throat, centre.
# usage: blender -b --factory-startup <body.blend> --python prep_hole.py      (saves in place)
import bpy, bmesh, os, math
from mathutils import Matrix
x, z, r = (float(v) for v in os.environ.get("HOLE", "0,1.62,0.15").split(","))
ob = bpy.data.objects["Body_Torso"]
# cutter built in the torso's MESH (rig) space, then given the torso's world matrix so both line up exactly
bm = bmesh.new()
# HOLE_END = y where the hole STOPS (blind hole with a bottom). Default: all the way through (4 units long cutter).
# Ulquiorra: "you only see the hole from the front" + "black on the inside" -> HOLE_END 0.30 (the back is skin-free inside).
yend = float(os.environ.get("HOLE_END", "2.0")); y0 = -2.0; L_ = yend - y0
bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=40, radius1=r, radius2=r, depth=L_)
bmesh.ops.transform(bm, matrix=Matrix.Translation((x, (y0 + yend) / 2, z)) @ Matrix.Rotation(math.pi / 2, 4, 'X'), verts=bm.verts)
cme = bpy.data.meshes.new("HoleCutter"); bm.to_mesh(cme); bm.free()
cut = bpy.data.objects.new("HoleCutter", cme); bpy.context.scene.collection.objects.link(cut)
cut.matrix_world = ob.matrix_world.copy(); cut.hide_render = True
n0 = len(ob.data.polygons)
mod = ob.modifiers.new("Hole", 'BOOLEAN'); mod.operation = 'DIFFERENCE'; mod.solver = 'EXACT'; mod.object = cut
mod.use_hole_tolerant = True
ob.modifiers.move(ob.modifiers.find("Hole"), 0)          # FIRST, before the armature: cut the rest shape
bpy.context.view_layer.objects.active = ob
with bpy.context.temp_override(object=ob, active_object=ob):
    bpy.ops.object.modifier_apply(modifier="Hole")
bpy.data.objects.remove(cut, do_unlink=True); bpy.data.meshes.remove(cme)
# BONE WEIGHTS for the NEW tunnel-wall verts (Ulquiorra v1-v3 bug: the boolean's new verts had NO weight, so the armature left
# them behind and the export stretched them into a fin down the back). The torso is single-bone weighted: give EVERY vert
# weight 1.0 in its main group (the group with the most members before the cut).
if ob.vertex_groups:
    cnt = {g.index: 0 for g in ob.vertex_groups}
    for v in ob.data.vertices:
        for g in v.groups:
            if g.weight > 0.5: cnt[g.group] += 1
    main = ob.vertex_groups[max(cnt, key=cnt.get)]
    main.add(list(range(len(ob.data.vertices))), 1.0, 'REPLACE')
    print("HOLE weights: all", len(ob.data.vertices), "verts -> group", main.name)
wall = sum(1 for v in ob.data.vertices if abs(math.hypot(v.co.x - x, v.co.z - z) - r) < 0.004)
print("HOLE", os.path.basename(bpy.data.filepath), "faces", n0, "->", len(ob.data.polygons), "| tunnel-wall verts:", wall)
bpy.ops.wm.save_mainfile()
