import bpy, sys
src, names = sys.argv[-2], sys.argv[-1].split(",")
RIG = bpy.data.objects["Object_4"]
for n in names:
    o = bpy.data.objects.get(n)
    if o: bpy.data.objects.remove(o, do_unlink=True)
with bpy.data.libraries.load(src, link=False) as (s, d): d.objects = [n for n in names if n in s.objects]
for ob in d.objects:
    bpy.context.scene.collection.objects.link(ob); ob.parent = RIG; ob.matrix_parent_inverse.identity(); ob.matrix_basis.identity()
    for m in ob.modifiers:
        if m.type == 'ARMATURE': m.object = RIG
for o in [o for o in bpy.data.objects if not o.users_collection]: bpy.data.objects.remove(o)
bpy.ops.wm.save_mainfile()
