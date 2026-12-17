import bpy,math
from pathlib import Path
from mathutils import Vector
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'06_Models/Blender/SHINOBI_NPC_SYSTEM_Textured.blend'))
s=bpy.context.scene
s.render.engine='BLENDER_WORKBENCH'
s.display.shading.light='STUDIO'
s.display.shading.color_type='TEXTURE'
for m in bpy.data.materials:
 if m.use_nodes and m.name.endswith('_Atlas'):
  m.node_tree.nodes.active=next(n for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.label=='ALB')
s.display.shading.show_shadows=True
s.display.shading.show_cavity=True
s.display.shading.cavity_type='BOTH'
s.display.shading.background_type='WORLD'
s.world=bpy.data.worlds.new('ReviewWorld');s.world.color=(.055,.055,.055)
s.render.resolution_x=960;s.render.resolution_y=720;s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG'
cam=bpy.data.cameras.new('ReviewCamera');o=bpy.data.objects.new('ReviewCamera',cam);s.collection.objects.link(o);s.camera=o;cam.type='ORTHO';cam.ortho_scale=8.5
for name,pos in [('front',(0,-15,2.7)),('three_quarter',(8,-15,5.5)),('back',(0,15,2.7)),('side',(15,0,2.7))]:
 o.location=pos;o.rotation_euler=(Vector((0,0,2.7))-o.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=str(ROOT/'10_Quality_Assurance'/('textured_'+name+'.png'));bpy.ops.render.render(write_still=True)
for coll in [c for c in s.collection.children if c.name.startswith('NPC-')]:
 for other in [c for c in s.collection.children if c.name.startswith('NPC-')]:other.hide_render=other!=coll
 rig=next(r for r in coll.objects if r.type=='ARMATURE')
 x=rig.location.x;cam.ortho_scale=6.4;o.location=(x+15,0,2.7);o.rotation_euler=(Vector((x,0,2.7))-o.location).to_track_quat('-Z','Y').to_euler()
 name='informant' if 'Informant' in coll.name else 'resident'
 s.render.resolution_x=480;s.render.resolution_y=720;s.render.filepath=str(ROOT/'10_Quality_Assurance'/('side_'+name+'.png'));bpy.ops.render.render(write_still=True)
print('REVIEW_RENDER_OK')