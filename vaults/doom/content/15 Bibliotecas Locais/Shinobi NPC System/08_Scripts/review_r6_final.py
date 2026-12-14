import bpy,json,math
from pathlib import Path
from mathutils import Vector
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM\06_Models\R6_Rebuild')
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'SHINOBI_NPC_R6_Textured.blend'))
scene=bpy.context.scene
scene.render.engine='BLENDER_WORKBENCH'
sh=scene.display.shading;sh.light='STUDIO';sh.color_type='TEXTURE';sh.show_shadows=True;sh.show_cavity=True;sh.cavity_type='BOTH';sh.background_type='WORLD';sh.studiolight_rotate_z=0
for m in bpy.data.materials:
 if m.use_nodes and m.name.endswith('_Atlas'):
  m.node_tree.nodes.active=next(n for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.label=='ALB')
scene.world=bpy.data.worlds.new('ReviewWorld');scene.world.color=(.10,.10,.10)
scene.render.resolution_x=1200;scene.render.resolution_y=820;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG'
cam=bpy.data.cameras.new('Review');o=bpy.data.objects.new('Review',cam);scene.collection.objects.link(o);scene.camera=o;cam.type='ORTHO';cam.ortho_scale=11
for label,position in [('front',(0,-20,3.8)),('three_quarter',(8,-20,7.2)),('back',(0,20,3.8))]:
 o.location=position;o.rotation_euler=(Vector((0,0,2.7))-o.location).to_track_quat('-Z','Y').to_euler()
 scene.render.filepath=str(ROOT/('R6_Final_'+label+'.png'));bpy.ops.render.render(write_still=True)
print('R6_REVIEW_OK')