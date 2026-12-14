# LEAK / CLIP CHECKER (user rule 2026-11-30: "a checker that always checks for things like that, anything that clips").
# Renders the finished character from 10 angles with flag colours, then counts what a player should NOT see:
#   MAGENTA = body skin that should be covered (skin showing at the waist, through a sleeve, a gap between pieces)
#   GREEN   = skin that is ALLOWED to show (hands below the sleeve hem, the head, extra ALLOW boxes, e.g. Zoro's V-neck)
#   CYAN    = UNDER-layer cloth that must stay hidden (env UNDER=Cloth_PantsR,... ; e.g. haramaki poking through the coat)
#   grey    = everything else (cloth, hair)
# Step 1 of 2 (Blender has no scipy/PIL): renders <out>_<view>.png + <out>_views.json. Step 2: `python clip_report.py <out>`
# finds the leaks, writes <out>_views.png (leaks boxed in red) and exits 1 if anything leaks. fast_build runs both.
# body mesh co = rig space (torso x -1..1, z 0..2; arms |x| 1..2; legs z -2..0), the same space the builders use.
# usage: [POSE_TEST=1 POSE_DEG=40] [HANDS_Z=0.16] [HEAD_HIDE_BELOW=0.25 (collar characters)] [ALLOW="x0,y0,z0,x1,y1,z1;..."] [UNDER=Cloth_A,Cloth_B] [MIN_PX=25]
#        blender -b --factory-startup <character.blend> --python clip_check.py -- <out_prefix> ; python clip_report.py <out_prefix>
import bpy, sys, os, math, numpy as np
from mathutils import Vector
PRE = sys.argv[sys.argv.index("--") + 1]
HANDS_Z = float(os.environ.get("HANDS_Z", "0.16")); MIN_PX = int(os.environ.get("MIN_PX", "25"))
ALLOW = [tuple(float(v) for v in b.split(",")) for b in os.environ.get("ALLOW", "").split(";") if b.strip()]
UNDER = set(x for x in os.environ.get("UNDER", "").split(",") if x)
sc = bpy.context.scene
def flat(name, rgb):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*rgb, 1); o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(e.outputs[0], o.inputs[0])
    m.use_backface_culling = False; return m
GREY, CYAN = flat("ChkGrey", (0.35, 0.35, 0.38)), flat("ChkCyan", (0.0, 1.0, 1.0))
# body: per-face flag via vertex colour -> material index (magenta or green)
MAG, GRN = flat("ChkMag", (1.0, 0.0, 1.0)), flat("ChkGrn", (0.0, 1.0, 0.0))
def allowed(o, co):
    if o.name.startswith("Body_Arm") and co.z < HANDS_Z: return True
    return any(b[0] <= co.x <= b[3] and b[1] <= co.y <= b[4] and b[2] <= co.z <= b[5] for b in ALLOW)
for o in sc.objects:
    if o.type != 'MESH': continue
    if o.hide_render: continue
    me = o.data
    if o.name.startswith("Body_"):
        me.materials.clear(); me.materials.append(MAG); me.materials.append(GRN)
        for p in me.polygons:
            c = sum((me.vertices[v].co for v in p.vertices), Vector()) / len(p.vertices); p.material_index = 1 if allowed(o, c) else 0
    elif o.name == "Object_18":      # head: allowed, EXCEPT below HEAD_HIDE_BELOW (fraction of head height) when a collar should hide it
        me.materials.clear(); me.materials.append(GRN); me.materials.append(MAG)
        hhb = float(os.environ.get("HEAD_HIDE_BELOW", "0"))
        if hhb > 0:
            dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg); em = ev.to_mesh(); W_ = o.matrix_world
            zs = [(W_ @ v.co).z for v in em.vertices]; z0, z1 = min(zs), max(zs)
            for p, ep in zip(me.polygons, em.polygons):
                cz = sum(zs[v] for v in ep.vertices) / len(ep.vertices); p.material_index = 1 if (cz - z0) / (z1 - z0) < hhb else 0
            ev.to_mesh_clear()
    elif o.name.startswith(("Head", "Hair")):
        me.materials.clear(); me.materials.append(GREY)
    else:
        me.materials.clear(); me.materials.append(CYAN if o.name in UNDER else GREY)
sc.render.engine = 'BLENDER_EEVEE'; sc.view_settings.view_transform = 'Standard'
sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.use_nodes = False; sc.world.color = (0.08, 0.08, 0.09)
sc.render.resolution_x, sc.render.resolution_y = 500, 640; sc.render.film_transparent = False
bpy.context.view_layer.update()
pts = [o.matrix_world @ Vector(k) for o in sc.objects if o.type == 'MESH' and not o.hide_render for k in o.bound_box]
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)]); c = (lo + hi) / 2; H = hi.z - lo.z
cam = bpy.data.objects.new("ChkCam", bpy.data.cameras.new("ChkCam")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = H * 1.12
views = []
for i, az in enumerate(range(0, 360, 45)):                       # 8 around (front = looking +Y, the character faces -Y)
    a = math.radians(az); views.append((f"az{az:03d}", Vector((math.sin(a), math.cos(a), 0.0))))
views += [("low_front", Vector((0, 1, 0.45)).normalized()), ("low_back", Vector((0, -1, 0.45)).normalized())]   # from below: hems, skirts
# CLOSE-UP perspective views (user found leaks in Studio the distant ortho views missed): a player's camera close to the
# character, at waist height looking UP at the hem joints, and at chest height looking up under the collar.
CLOSE = []
for az in range(0, 360, 60):
    a_ = math.radians(az); CLOSE.append((f"waist_up{az:03d}", Vector((math.sin(a_), math.cos(a_), 0.22)).normalized(), 0.45))
for az in (300, 0, 60):
    a_ = math.radians(az); CLOSE.append((f"collar_up{az:03d}", Vector((math.sin(a_), math.cos(a_), 0.45)).normalized(), 0.82))
import json
files = []
for name, d in views:
    cam.location = c - d * H * 3; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    f = f"{PRE}_{name}.png"; sc.render.filepath = f; bpy.ops.render.render(write_still=True); files.append([name, f])
cam.data.type = 'PERSP'; cam.data.lens = 24; sc.render.resolution_x, sc.render.resolution_y = 900, 1150   # close views at higher res: small slits count
for name, d, hz in CLOSE:                                  # d points FROM the camera TO the target (as above)
    tgt = Vector((c.x, c.y, lo.z + H * hz)); cam.location = tgt - d * H * 0.80
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    f = f"{PRE}_{name}.png"; sc.render.filepath = f; bpy.ops.render.render(write_still=True); files.append([name, f])
# POSED test (user: gaps that only show when the legs animate - the trouser tops were open). Swing the R6 limbs like a walk
# (pose-bone Z = forward/back for legs and arms on this rig) both ways and look again. POSE_TEST=0 skips it.
if os.environ.get("POSE_TEST", "1") == "1" and "Object_4" in bpy.data.objects:
    rig = bpy.data.objects["Object_4"]; AMP = float(os.environ.get("POSE_DEG", "40")) * math.pi / 180
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = H * 1.12; sc.render.resolution_x, sc.render.resolution_y = 600, 768
    for pname, sgn in (("walkA", 1), ("walkB", -1)):
        for bn, k in (("Left Leg_04", 1), ("Right Leg_05", -1), ("Left Arm_02", -1.2), ("Right Arm_03", 1.2)):
            pb = rig.pose.bones.get(bn)
            if pb: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, sgn * k * AMP)
        bpy.context.view_layer.update()
        for vname, d in (("front", Vector((0, 1, 0.15))), ("side_l", Vector((-1, 0, 0.15))), ("side_r", Vector((1, 0, 0.15))), ("back", Vector((0, -1, 0.15)))):
            d = d.normalized(); cam.location = c - d * H * 3; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
            f = f"{PRE}_{pname}_{vname}.png"; sc.render.filepath = f; bpy.ops.render.render(write_still=True); files.append([f"{pname}_{vname}", f])
    for pb in rig.pose.bones: pb.rotation_euler = (0, 0, 0)
json.dump(files, open(PRE + "_views.json", "w"))
print("CLIPCHECK renders ->", PRE + "_views.json", "| analyse with: python clip_report.py", PRE)
