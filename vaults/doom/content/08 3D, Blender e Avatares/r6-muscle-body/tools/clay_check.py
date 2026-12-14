# FAST PIPELINE step 1: SHAPE CHECK before any paint/bake. Clay render (Workbench, studio light, cavity) of the LOW
# outfit pieces on the body, front / side / back + a 3/4, in about a minute. Show this to the user whenever a cloth
# piece's shape changed, and only paint + bake after the shape is right.
# usage: blender -b --factory-startup <outfit_low.blend> --python clay_check.py -- <out_prefix>
import bpy, sys
from mathutils import Vector
pre = sys.argv[-1]; sc = bpy.context.scene
sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading
sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_cavity = True; sh.cavity_type = 'BOTH'
sc.view_settings.view_transform = 'Standard'; sc.display.render_aa = '8'
for o in sc.objects:
    if o.type != 'MESH': continue
    keep = o.name.startswith(("Body_", "Cloth_")) and not o.name.endswith(("_HIGH", "_LOWSRC"))
    o.hide_render = not keep
    o.color = (0.78, 0.66, 0.58, 1) if o.name.startswith("Body_") else (0.60, 0.66, 0.72, 1)
sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.color = (0.17, 0.17, 0.18)
bpy.context.view_layer.update()
pts = [o.matrix_world @ Vector(k) for o in sc.objects if o.type == 'MESH' and not o.hide_render for k in o.bound_box]
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)]); c = (lo + hi) / 2
S = max(hi.z - lo.z, (hi.x - lo.x) * 1.2) * 1.08
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = S
sc.render.resolution_x, sc.render.resolution_y = 600, 740
for n, d in (("front", Vector((0, 1, 0))), ("q34", Vector((-0.6, 1, 0)).normalized()), ("side", Vector((1, 0, 0))), ("back", Vector((0, -1, 0)))):
    cam.location = c - d * 4; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f"{pre}_clay_{n}.png"; bpy.ops.render.render(write_still=True)
print("CLAY", pre)
