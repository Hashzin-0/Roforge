import bpy,json,math
from pathlib import Path
from mathutils import Matrix,Vector
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM\06_Models\R6_Rebuild')
bpy.ops.wm.open_mainfile(filepath=r'C:\Users\Joaqu\Downloads\R6IKFIX.blend',load_ui=False)
names=['Head','Torso','Left Arm','Right Arm','Left Leg','Right Leg']
rot=Matrix.Rotation(math.pi/2,4,'X')
def fingerprint(mesh,transform=Matrix.Identity(4)):
 return sorted(tuple(round(c,5) for c in transform@v.co) for v in mesh.vertices)
source={n:fingerprint(bpy.data.objects[n].data,rot) for n in names}
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'SHINOBI_NPC_R6_Textured.blend'))
report=[]
for coll in list(bpy.context.scene.collection.children):
 if not coll.name.endswith('_R6'):continue
 rig=next(o for o in coll.objects if o.type=='ARMATURE')
 meshes=[o for o in coll.objects if o.type=='MESH'];name=rig.name.removesuffix('_R6')
 exact={n: any(o.get('source_mesh')=='R6IKFIX.blend:'+n and fingerprint(o.data)==source[n] for o in meshes) for n in names}
 assert all(exact.values()),exact
 offset=rig.location.x
 for o in meshes+[rig]:o.location.x-=offset
 groups={}
 for o in meshes:
  assert len(o.vertex_groups)==1
  groups.setdefault(o.vertex_groups[0].name,[]).append(o)
 assert set(groups)==set(names)
 joined=[]
 for bone,pieces in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in pieces:o.select_set(True)
  active=next(o for o in pieces if o.get('source_mesh'))
  bpy.context.view_layer.objects.active=active;bpy.ops.object.join()
  active.name=bone.replace(' ','')+'_Geo'
  active.data.calc_loop_triangles()
  assert len(active.vertex_groups)==1 and active.vertex_groups[0].name==bone
  assert all(len(v.groups)==1 and abs(v.groups[0].weight-1)<.0001 for v in active.data.vertices)
  joined.append(active)
 rig.animation_data_clear()
 bpy.context.view_layer.update()
 test=next(o for o in joined if o.vertex_groups[0].name=='Right Arm')
 def sample():
  dg=bpy.context.evaluated_depsgraph_get();o=test.evaluated_get(dg)
  return [o.matrix_world@v.co for v in o.data.vertices[:10]]
 a=sample();pb=rig.pose.bones['Right Arm'];pb.rotation_mode='XYZ';pb.rotation_euler.x=.4;bpy.context.view_layer.update();b=sample()
 movement=max((v-w).length for v,w in zip(a,b));pb.rotation_euler.x=0;bpy.context.view_layer.update()
 assert movement>.01,movement
 bpy.ops.object.select_all(action='DESELECT')
 for o in joined+[rig]:o.select_set(True)
 bpy.context.view_layer.objects.active=rig
 f=ROOT/(name+'_R6_Optimized.fbx')
 bpy.ops.export_scene.fbx(filepath=str(f),use_selection=True,apply_scale_options='FBX_SCALE_UNITS',axis_forward='Z',axis_up='Y',add_leaf_bones=False,bake_anim=False,path_mode='COPY',embed_textures=True)
 report.append({'npc':name,'body_meshes_match_source':exact,'export_meshes':len(joined),'bones':len(rig.data.bones),'triangles':sum(len(o.data.loop_triangles) for o in joined),'arm_pose_sample_max_movement':round(movement,4),'fbx':f.name,'bytes':f.stat().st_size})
 for o in joined+[rig]:o.location.x+=offset
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'SHINOBI_NPC_R6_Optimized.blend'))
(ROOT/'R6_QA.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print('R6_QA_OK',json.dumps(report))
