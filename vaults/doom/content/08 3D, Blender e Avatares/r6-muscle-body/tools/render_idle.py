# renders the idle loop + collision test over the whole loop. usage: blender -b <rigged.blend> --python render_idle.py -- <out_prefix> <action>
import bpy, sys, math
from mathutils import Vector, Quaternion
from mathutils.bvhtree import BVHTree
out, ACT = sys.argv[-2:]; sc = bpy.context.scene; rig = bpy.data.objects["Object_4"]; rig.animation_data.action = bpy.data.actions[ACT]
for o in sc.objects:
    if o.type == 'MESH': o.hide_render = not o.name.startswith(("Body_", "Wing", "Horn", "Fur", "Tail", "Claw", "Hair_", "Object_18"))
for m in bpy.data.materials:
    if m.node_tree:
        t = [n for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image and 'Normal' not in n.image.name]
        if t: m.node_tree.nodes.active = t[0]
sc.render.engine = 'BLENDER_WORKBENCH'; s = sc.display.shading; s.light = 'FLAT'; s.color_type = 'TEXTURE'; sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x = 520; sc.render.resolution_y = 480
sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.color = (.55, .55, .57)
cam = bpy.data.objects.new("CI", bpy.data.cameras.new("CI")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 3.3
sc.frame_set(1); t = bpy.data.objects["Body_Torso"].evaluated_get(bpy.context.evaluated_depsgraph_get()); c = sum((t.matrix_world @ v.co for v in t.data.vertices), Vector()) / len(t.data.vertices)
def tr(n):
    o = bpy.data.objects[n].evaluated_get(bpy.context.evaluated_depsgraph_get())
    return BVHTree.FromPolygons([o.matrix_world @ v.co for v in o.data.vertices], [list(p.vertices) for p in o.data.polygons])
names = lambda *p: [o.name for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith(p) and o.name != "TailPlug"]; mx = {}
LIMB = ("Left Arm_02", "Right Arm_03", "Left Leg_04", "Right Leg_05")
def swing(d):
    for n in LIMB:
        b = rig.pose.bones[n]; b.rotation_quaternion = b.rotation_quaternion @ Quaternion((0, 0, 1), math.radians(d) * (1 if ("Left" in n) == ("Leg" in n) else -1))
    bpy.context.view_layer.update()
FE = sc.frame_end + 1; foot = []
for f in range(1, FE, 4):
    sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); foot.append([Vector(sum((bpy.data.objects[n].evaluated_get(dg).matrix_world @ v.co for v in list(bpy.data.objects[n].evaluated_get(dg).data.vertices)[:200]), Vector()) / 200) for n in ('ClawFootL', 'ClawFootR') for _ in (0,)][:2] if len(bpy.data.objects['ClawFootL'].data.vertices) >= 200 else [bpy.data.objects[n].evaluated_get(dg).matrix_world @ bpy.data.objects[n].evaluated_get(dg).data.vertices[0].co for n in ('ClawFootL', 'ClawFootR')])
    if f % 8 == 1:
        for sw in (0, 40, -40):
            swing(sw); T = {n: tr(n) for n in names("Body_Arm", "ClawHand", "Body_Leg", "Wing", "Tail", "FurHip")}
            for lab, A, Bq in (("arm-wing", ("Body_Arm", "ClawHand"), "Wing"), ("tail-wing", "Tail", "Wing"), ("tail-leg", "Tail", "Body_Leg"), ("tail-hipfur", "Tail", "FurHip"), ("wing-leg", "Wing", "Body_Leg")):
                k = f"{lab}@{abs(sw)}"; mx[k] = max(mx.get(k, 0), sum(len(T[a].overlap(T[b])) for a in T if a.startswith(A) for b in T if b.startswith(Bq)))
        sc.frame_set(f)
    for nm, d in (("f", (0, 1, 0)), ("b", (.65, -1, -.25))):
        d = Vector(d).normalized(); cam.location = c + Vector((0, 0, .1)) - d * 8; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f"{out}{nm}_{f:03d}.png"; bpy.ops.render.render(write_still=True)
print("FEET drift (studs)", [round(max((p[i] - foot[0][i]).length for p in foot) / .313, 3) for i in (0, 1)])
print("LOOP", ACT, "worst overlaps:", {k: v for k, v in mx.items() if v})
