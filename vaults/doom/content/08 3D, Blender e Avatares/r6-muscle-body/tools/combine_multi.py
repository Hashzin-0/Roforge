# FAST PIPELINE: swap baked pieces from several out_*.blend files into the character file in ONE session (was: one
# Blender run per colour group). Same logic as combine2.py: remove the old object of that name, append the new one,
# re-parent to the rig and point its Armature modifier at the rig. Pieces not listed stay exactly as they are.
# usage: blender -b --factory-startup <character.blend> --python combine_multi.py -- <src1.blend>=<A,B> <src2.blend>=<C> ...
import bpy, sys
a = sys.argv[sys.argv.index("--") + 1:]
RIG = bpy.data.objects["Object_4"]
for spec in a:
    src, names = spec.rsplit("=", 1); names = names.split(",")
    for n in names:
        o = bpy.data.objects.get(n)
        if o: bpy.data.objects.remove(o, do_unlink=True)
    with bpy.data.libraries.load(src, link=False) as (s, d): d.objects = [n for n in names if n in s.objects]
    for ob in d.objects:
        bpy.context.scene.collection.objects.link(ob); ob.parent = RIG; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
        for m in ob.modifiers:
            if m.type == 'ARMATURE': m.object = RIG
    for o in [o for o in bpy.data.objects if not o.users_collection]: bpy.data.objects.remove(o)
    print("SWAPPED", src, names)
bpy.ops.wm.save_mainfile()
