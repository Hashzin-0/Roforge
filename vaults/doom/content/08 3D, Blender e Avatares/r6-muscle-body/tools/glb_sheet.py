# Review render of an exported character GLB, exactly what goes to Roblox: unlit flat texture (Workbench FLAT + TEXTURE),
# front / q34 / back + TOP + a LIT (material-preview-like) view + a head close-up. fast_build.py stitches them into ONE sheet (one image to review = less usage).
# usage: blender -b --factory-startup --python glb_sheet.py -- <char.glb> <out_prefix>
import bpy, sys
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=sys.argv[-2])
sc=bpy.context.scene; sc.render.engine='BLENDER_WORKBENCH'; sh=sc.display.shading; sh.light='FLAT'; sh.color_type='TEXTURE'
sc.view_settings.view_transform='Standard'
for m in bpy.data.materials: m.use_backface_culling=False
pts=[o.matrix_world@Vector(c) for o in sc.objects if o.type=='MESH' for c in o.bound_box]
lo=Vector([min(p[i] for p in pts) for i in range(3)]); hi=Vector([max(p[i] for p in pts) for i in range(3)]); c=(lo+hi)/2
cam=bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera=cam; cam.data.type='ORTHO'; cam.data.ortho_scale=(hi.z-lo.z)*1.1
sc.render.resolution_x=700; sc.render.resolution_y=900; sc.render.film_transparent=False
sc.world=bpy.data.worlds.new("W"); sc.world.color=(0.2,0.2,0.22)
for nm,d in (("front",Vector((0,1,0))),("q34",Vector((-0.7,1,0)).normalized()),("back",Vector((0,-1,0)))):
    cam.location=c-d*5; cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); sc.render.filepath=sys.argv[-1]+nm+".png"; bpy.ops.render.render(write_still=True)
cam.location=c+Vector((0,0,5)); cam.rotation_euler=(0,0,0); sc.render.filepath=sys.argv[-1]+"top.png"; bpy.ops.render.render(write_still=True)   # TOP view: holes/open tops show here
# LIT view = what a lit viewer shows (Blender Material Preview, Roblox Studio): EEVEE, the GLB's own materials, sun + sky.
# If this does not match the flat views, the export is wrong (user 2026-12-01).
sc.render.engine='BLENDER_EEVEE'; sc.world.use_nodes=True; bg=sc.world.node_tree.nodes["Background"]; bg.inputs[1].default_value=1.0
sun=bpy.data.objects.new("Sun",bpy.data.lights.new("Sun",'SUN')); sc.collection.objects.link(sun); sun.rotation_euler=(0.7,0.2,0.5); sun.data.energy=3.0
d=Vector((-0.7,1,0)).normalized(); cam.location=c-d*5; cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); sc.render.filepath=sys.argv[-1]+"lit.png"; bpy.ops.render.render(write_still=True)
sc.render.engine='BLENDER_WORKBENCH'
hz=hi.z-(hi.z-lo.z)*0.13; cam.data.ortho_scale=(hi.z-lo.z)*0.32; sc.render.resolution_x=sc.render.resolution_y=700     # head close-up
for nm,d in (("head",Vector((-0.45,1,0)).normalized()),):
    hc=Vector((c.x,c.y,hz)); cam.location=hc-d*5; cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); sc.render.filepath=sys.argv[-1]+nm+".png"; bpy.ops.render.render(write_still=True)
print("MESHES",len([o for o in sc.objects if o.type=='MESH']))
