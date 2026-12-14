import bpy,json
from pathlib import Path
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM\06_Models\R6_Rebuild')
report=[]
for name in ['VillageInformant','VillageResident']:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 f=ROOT/(name+'_R6_Optimized.fbx')
 bpy.ops.import_scene.fbx(filepath=str(f))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];rigs=[o for o in bpy.context.scene.objects if o.type=='ARMATURE']
 for o in meshes:o.data.calc_loop_triangles()
 assert len(meshes)==6 and len(rigs)==1
 assert all(o.data.uv_layers and any(m.type=='ARMATURE' for m in o.modifiers) for o in meshes)
 report.append({'npc':name,'meshCount':len(meshes),'rigCount':len(rigs),'boneCount':len(rigs[0].data.bones),'triangles':sum(len(o.data.loop_triangles) for o in meshes),'uvMeshes':sum(bool(o.data.uv_layers) for o in meshes),'weightedMeshes':sum(bool(o.vertex_groups) for o in meshes),'result':'Blender FBX reimport passed'})
(ROOT/'R6_FBX_REIMPORT.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report))
