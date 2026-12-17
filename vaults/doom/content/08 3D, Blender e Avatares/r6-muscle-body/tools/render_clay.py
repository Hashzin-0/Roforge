# Grey clay review render (like a sculpting viewport): Workbench, studio light, cavity on, ortho.
# Only the Body_* parts are shown. usage: blender -b --factory-startup --python render_clay.py -- <file.blend> <out_prefix> [views=front,back,q34,side]
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0])
views = (a[2] if len(a) > 2 else "front,q34,back,side").split(",")
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'
sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'SINGLE'; sh.single_color = (0.42, 0.42, 0.44)
sh.show_cavity = __import__('os').environ.get('CLAY_CAVITY', '1') == '1'; sh.cavity_type = 'BOTH'; sh.cavity_ridge_factor = 1.0; sh.cavity_valley_factor = 1.4
sh.curvature_ridge_factor = 0.8; sh.curvature_valley_factor = 1.0; sh.show_specular_highlight = True
if __import__('os').environ.get('CLAY_COLOR') == '1': sh.color_type = 'TEXTURE'
if __import__('os').environ.get('CLAY_COLOR') == 'vertex': sh.color_type = 'VERTEX'   # painted colour attribute
if __import__('os').environ.get('CLAY_LIGHT'): sh.light = __import__('os').environ['CLAY_LIGHT']   # FLAT = paint only   # textured preview, studio-lit (shows colour AND sculpt)
sc.display.render_aa = '16'
sc.view_settings.view_transform = 'Standard'   # AgX/Filmic washed the painted colours out
sc.render.resolution_x, sc.render.resolution_y = 800, 800
sc.world = sc.world or bpy.data.worlds.new("World"); sc.world.color = (0.17, 0.17, 0.18)
for ob in sc.objects:
    if ob.type == 'MESH': ob.hide_render = not ob.name.startswith(tuple(__import__('os').environ.get("CLAY_ONLY", "Body_").split(",")))   # CLAY_ONLY=Body_ArmR: close-up of one part
pts = [ob.matrix_world @ Vector(c) for ob in sc.objects if ob.type == 'MESH' and not ob.hide_render for c in ob.bound_box]
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
ctr = (lo + hi) / 2
cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(hi.z - lo.z, hi.x - lo.x) * 1.25
ANG = {"front": 0, "q34": -35, "back": 180, "side": -90, "q34L": 35, "q34B": -145, "q34BL": 145, "high": -35,
       "a000": 0, "a045": -45, "a090": -90, "a135": -135, "a180": 180, "a225": 135, "a270": 90, "a315": 45}
HIGH = {"high": 0.9}
for name in views:
    t = math.radians(ANG[name]); d = Vector((math.sin(t), -math.cos(t), HIGH.get(name, 0.10)))
    cam.location = ctr + d * 10; cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f"{a[1]}_{name}.png"; bpy.ops.render.render(write_still=True)
