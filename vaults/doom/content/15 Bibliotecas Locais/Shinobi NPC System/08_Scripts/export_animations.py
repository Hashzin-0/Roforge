import bpy,json,math
from pathlib import Path
ROOT=Path(r'C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM')
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'06_Models/Blender/SHINOBI_NPC_SYSTEM_Textured.blend'))
scene=bpy.context.scene
report=[]
for rig in [o for o in bpy.data.objects if o.type=='ARMATURE']:
 name=rig.name.removesuffix('_R15');out=ROOT/'07_Animations'/name;out.mkdir(parents=True,exist_ok=True)
 offset=rig.location.x;rig.location.x=0
 bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig
 rig.animation_data_create()
 for a in sorted([a for a in bpy.data.actions if a.name.startswith(name+'_ANI-')],key=lambda a:a.name):
    rig.animation_data.action=a
    if a.slots: rig.animation_data.action_slot=a.slots[0]
    start,end=map(round,a.frame_range);scene.frame_start=start;scene.frame_end=end
    scene.frame_set(start);base=rig.pose.bones['Head'].matrix.copy()
    scene.frame_set((start+end)//2);mid=rig.pose.bones['Head'].matrix.copy()
    difference=sum(abs(base[i][j]-mid[i][j]) for i in range(4) for j in range(4))
    f=out/(a.name.removeprefix(name+'_')+'.fbx')
    bpy.ops.export_scene.fbx(filepath=str(f),use_selection=True,object_types={'ARMATURE'},axis_forward='Z',axis_up='Y',apply_scale_options='FBX_SCALE_UNITS',add_leaf_bones=False,bake_anim=True,bake_anim_use_all_actions=False,bake_anim_use_nla_strips=False,bake_anim_simplify_factor=0)
    report.append({'character':name,'action':a.name,'frames':[start,end],'headPoseChanges':difference>0.0001,'file':str(f.relative_to(ROOT)),'bytes':f.stat().st_size})
 rig.animation_data.action=None;rig.location.x=offset
(ROOT/'10_Quality_Assurance'/'ANIMATION_EXPORT_CHECK.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print('ANIMATION_EXPORT_OK',json.dumps(report))
