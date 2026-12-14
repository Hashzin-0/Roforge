import bpy, sys
from mathutils import Vector
glb, out = sys.argv[-2:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb); sc = bpy.context.scene
sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'FLAT'; sh.color_type = 'TEXTURE'; sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x = 660; sc.render.resolution_y = 820
sc.world = bpy.data.worlds.new("W"); sc.world.color = (.55, .55, .57); cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'
print("SHOT", len([o for o in sc.objects if o.type == 'MESH']), "meshes", sum(len(p.vertices) - 2 for o in sc.objects if o.type == 'MESH' for p in o.data.polygons), "tris")
for nm, at, d, sz in (("front",(0,0,.15),(0,1,0),1.85), ("q34",(0,0,.15),(-.7,1,-.12),1.85), ("side",(0,0,.15),(1,0,0),1.85), ("back",(0,0,.15),(0,-1,0),1.85), ("torso",(0,0,.36),(0,1,0),.95), ("hip",(0,0,-.02),(-.4,1,-.1),.85), ("feet",(0,0,-.5),(-.5,1,-.4),.8), ("hand",(.47,0,.12),(-.5,1,-.1),.6)):
    d = Vector(d).normalized(); cam.data.ortho_scale = sz; cam.location = Vector(at) - d * 8; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = out + nm + ".png"; bpy.ops.render.render(write_still=True)
