import bpy, json, os
from pathlib import Path
from mathutils import Vector
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'06_Models/Blender/SHINOBI_NPC_SYSTEM.blend'))
out=[]
for coll in bpy.context.scene.collection.children:
 if not coll.name.startswith('NPC-'):continue
 meshes=[o for o in coll.objects if o.type=='MESH']; rig=next(o for o in coll.objects if o.type=='ARMATURE')
 vertices=[o.matrix_world@Vector(v) for o in meshes for v in o.bound_box]
 for o in meshes:o.data.calc_loop_triangles()
 actions=[a.name for a in bpy.data.actions if a.name.startswith(rig.name.removesuffix('_R15'))]
 out.append(dict(collection=coll.name,meshes=len(meshes),triangles=sum(len(o.data.loop_triangles) for o in meshes),bones=len(rig.data.bones),weighted_meshes=sum(bool(o.vertex_groups) and any(m.type=='ARMATURE' and m.object==rig for m in o.modifiers) for o in meshes),uv_meshes=sum(bool(o.data.uv_layers) for o in meshes),dimensions=[round(max(v[i] for v in vertices)-min(v[i] for v in vertices),3) for i in range(3)],actions=actions))
files=[dict(file=str(p.relative_to(ROOT)),bytes=p.stat().st_size) for p in (ROOT/'06_Models').rglob('*') if p.is_file()]
report={'models':out,'files':files,'limitations':['No visual render reviewed','No Roblox import or animation playback tested','Per-object UV only; packed color and PBR maps pending']}
(ROOT/'10_Quality_Assurance'/'BLENDER_STRUCTURAL_CHECK.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report))
