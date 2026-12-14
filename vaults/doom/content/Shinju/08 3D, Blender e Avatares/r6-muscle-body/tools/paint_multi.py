# FAST PIPELINE (2026-11-30): paint SEVERAL colour groups in ONE Blender session (was: one Blender run + one 130 MB
# load/save per group). It runs the exact paint_skin.py code for each group with that group's environment, so the
# result is identical to the old one-run-per-group way (paint_skin's random folds are seeded per piece name).
# usage: blender -b --factory-startup <in.blend> --python paint_multi.py -- <out.blend> <groups.json>
#   groups.json = [{"env": {"SKIN_BASE": "52,92,66", ...}, "parts": "Cloth_Coat,Cloth_SleeveR"}, ...]
import bpy, sys, os, json
a = sys.argv[sys.argv.index("--") + 1:]; OUT, GJ = a[0], a[1]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "paint_skin.py")).read()
src = src.replace("bpy.ops.wm.open_mainfile(filepath=a[0])", "pass", 1).replace("bpy.ops.wm.save_as_mainfile(filepath=a[1])", "pass", 1)
assert src.count("pass") >= 2
base_env = dict(os.environ)
for g in json.load(open(GJ)):
    os.environ.clear(); os.environ.update(base_env); os.environ.update({k: str(v) for k, v in g["env"].items()})
    sys.argv = ["blender", "--", "unused_in", "unused_out", g["parts"]]
    exec(compile(src, "paint_skin.py", "exec"), {"__name__": "__paint__"})
os.environ.clear(); os.environ.update(base_env)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("PAINT_MULTI done", OUT)
