import bpy, sys
from mathutils import Vector
out=sys.argv[-1]; sc=bpy.context.scene
for e in ('BLENDER_EEVEE','BLENDER_EEVEE_NEXT'):
    try: sc.render.engine=e; break
    except Exception: pass
sc.view_settings.view_transform='Standard'; sc.world=sc.world or bpy.data.worlds.new("W"); sc.world.use_nodes=False; sc.world.color=(0.17,0.17,0.18)
for o in sc.objects:
    if o.type=='MESH': o.hide_render = not o.name.startswith(("Body_","Cloth_","Head_","Hair_"))   # Head_/Hair_: add_head.py face + hair
    if o.name=="Object_18": o.hide_render=False
bpy.context.view_layer.update()
cam=bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera=cam; cam.data.type='ORTHO'
def shot(name,c,d,scale,rx,ry):
    sc.render.resolution_x=rx; sc.render.resolution_y=ry; cam.data.ortho_scale=scale
    cam.location=c-d*4; cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); sc.render.filepath=out+name; bpy.ops.render.render(write_still=True)
pts=[o.matrix_world@Vector(k) for o in sc.objects if o.type=='MESH' and not o.hide_render for k in o.bound_box]
lo=Vector([min(p[i] for p in pts) for i in range(3)]); hi=Vector([max(p[i] for p in pts) for i in range(3)]); c=(lo+hi)/2; H=hi.z-lo.z
shot("_front.png",c,Vector((0,1,0)),max(H,(hi.x-lo.x)*1.2)*1.08,900,1100)
shot("_q34.png",c,Vector((-0.6,1,0)).normalized(),max(H,(hi.x-lo.x)*1.2)*1.08,900,1100)
shot("_back.png",c,Vector((0,-1,0)),max(H,(hi.x-lo.x)*1.2)*1.08,900,1100); shot("_side.png",c,Vector((1,0,0)),max(H,(hi.x-lo.x)*1.2)*1.08,900,1100)
print("ENGINE",sc.render.engine)
