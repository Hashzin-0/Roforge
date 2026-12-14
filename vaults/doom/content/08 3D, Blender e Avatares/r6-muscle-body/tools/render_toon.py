# Lit preview of a sculpted body (front / back / 3-4 / side) so the real depth reads: one sun + soft world,
# EEVEE, Standard view. Unlit (emission) materials elsewhere in the file are left as they are.
# usage: blender -b --factory-startup --python render_toon.py -- <file.blend> <out_prefix> [body_only]
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0])
body_only = len(a) > 2 and a[2] == "body_only"
sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x, sc.render.resolution_y = 700, 900
if body_only:
    for ob in sc.objects:
        if ob.type == 'MESH' and not (ob.name.startswith("Body_") or ob.name == "Object_18"): ob.hide_render = True
sc.world = sc.world or bpy.data.worlds.new("World"); sc.world.use_nodes = True
bg = sc.world.node_tree.nodes.get("Background"); bg.inputs[0].default_value = (0.20, 0.22, 0.27, 1); bg.inputs[1].default_value = 0.9
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 3.2; sun.data.angle = math.radians(8)
pts = [ob.matrix_world @ Vector(c) for ob in sc.objects if ob.type == 'MESH' and ob.visible_get() and not ob.hide_render for c in ob.bound_box]
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
ctr = (lo + hi) / 2
cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = (hi.z - lo.z) * 1.15
for name, ang in (("front", 0), ("back", 180), ("q34", -35), ("side", -90)):
    t = math.radians(ang); d = Vector((math.sin(t), -math.cos(t), 0.12))
    cam.location = ctr + d * 10; cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z', 'Y').to_euler()
    ls = Vector((math.sin(t - 0.6), -math.cos(t - 0.6), 0.9))   # key light from upper camera-left
    sun.rotation_euler = (-ls).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f"{a[1]}_{name}.png"; bpy.ops.render.render(write_still=True)
