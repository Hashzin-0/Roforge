# limb-swing collision counts (overlapping triangles) at several angles. usage: blender -b --factory-startup <char.blend> --python swing_collision_test.py
import bpy, math
from mathutils.bvhtree import BVHTree
rig = bpy.data.objects["Object_4"]; ex = lambda *p: [o.name for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith(p)]
def tr(n):
    dg = bpy.context.evaluated_depsgraph_get(); o = bpy.data.objects[n].evaluated_get(dg); return BVHTree.FromPolygons([o.matrix_world @ v.co for v in o.data.vertices], [list(p.vertices) for p in o.data.polygons])
for d in (0, 10, 20, 30, 40, -10, -20, -30, -40):
    for b in rig.pose.bones:
        if "Leg" in b.name or "Arm" in b.name: b.rotation_mode = 'XYZ'; b.rotation_euler.z = math.radians(d) * (1 if ("Left" in b.name) == ("Leg" in b.name) else -1)
    bpy.context.view_layer.update(); T = {n: tr(n) for n in [n for n in ex("Body_Arm", "ClawHand", "Body_Leg", "Wing", "FurBack", "FurHip", "Tail") if n != "TailPlug"]}
    c = lambda A, B: sum(len(T[a].overlap(T[b])) for a in T if a.startswith(A) for b in T if b.startswith(B))
    print("HIT", d, {"arm-wing": c(("Body_Arm", "ClawHand"), "Wing"), "arm-ruff": c(("Body_Arm", "ClawHand"), "FurBack"), "tail-wing": c("Tail", "Wing"), "tail-leg": c("Tail", "Body_Leg"), "hipfur-wing": c("FurHip", "Wing"), "arm-hipfur": c(("Body_Arm", "ClawHand"), "FurHip")})
