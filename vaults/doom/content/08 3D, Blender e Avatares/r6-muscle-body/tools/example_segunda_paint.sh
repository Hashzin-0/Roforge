#!/bin/bash
# full Segunda paint: body bakes (pale + black), arm merge, parts, assemble, export, renders. usage: seg_paint.sh <tag> [parts]
U=C:/Users/YOU/Downloads/r6-muscle-lab/ulquiorra; L=C:/Users/YOU/Downloads/r6-muscle-lab/segunda
T=C:/Users/YOU/.claude/skills/r6-muscle-body/tools; B="C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"; cd $T; v=$1; mkdir -p $L/tex $L/texb $L/export_$v $L/close_$v
if [ "$2" != parts ]; then
python - <<'PYEOF'
from PIL import Image, ImageDraw
import math
W,H=200,1500; im=Image.new("RGBA",(W,H),(12,12,15,0)); d=ImageDraw.Draw(im)     # the black line running from the hole down to the waist, tapering, with a thin second line
L=[];R=[]
for y in range(0,H,4):
    k=y/H; w=26*(1-.35*k)+4*math.sin(k*19)+3*math.sin(k*43); x=70+4*math.sin(k*7); L.append((x-w,y)); R.append((x+w,y))
d.polygon(L+R[::-1],fill=(12,12,15,255))
L=[];R=[]
for y in range(250,H,4):
    k=(y-250)/(H-250); w=7*math.sin(min(k*3,1)*1.57)+1.5*math.sin(k*31); x=136+5*math.sin(k*8); L.append((x-w,y)); R.append((x+w,y))
d.polygon(L+R[::-1],fill=(12,12,15,255)); im.save("C:/Users/YOU/.claude/skills/r6-muscle-body/references/decals/segunda_drip.png")
PYEOF
pale="SKIN_BASE=240,240,243 SKIN_SHADOW=206,208,218 SKIN_DEEP=160,163,178 SKIN_BAND=240,240,243 SKIN_HI=248,248,250"
black="SKIN_BASE=36,36,43 SKIN_SHADOW=25,25,31 SKIN_DEEP=20,20,25 SKIN_BAND=34,34,41 SKIN_HI=34,34,41"
env $pale HOLE_BLACK=0,1.58,0.22,0.30 "DECAL=segunda_drip.png|0.03,0.70,1.40" BAKE_PARTS=Body_Torso "$B" -b --factory-startup --python bake_paint.py -- $U/torso9.blend $U/body_low_q.blend $L/b_torso.blend $L/tex 2>&1 </dev/null | grep -E "BAKED|DECAL|Error"
env $pale BAKE_PARTS=Body_ArmR,Body_ArmL "$B" -b --factory-startup --python bake_paint.py -- $U/body_skin.blend $U/body_low_q.blend $L/b_armw.blend $L/tex 2>&1 </dev/null | grep -E "BAKED|Error"
env $black BAKE_PARTS=Body_ArmR,Body_ArmL,Body_LegR,Body_LegL "$B" -b --factory-startup --python bake_paint.py -- $U/body_skin.blend $U/body_low_q.blend $L/b_black.blend $L/texb 2>&1 </dev/null | grep -E "BAKED|Error"
fi
cp $L/tc_t4.blend $L/seg_$v.blend
"$B" -b --factory-startup $L/seg_$v.blend --python-expr "
import bpy
for o in list(bpy.data.objects):
    if o.name.startswith(('Cloth_','Hair_','FurWaist','FurArm')): bpy.data.objects.remove(o, do_unlink=True)
import bmesh
b=bmesh.new(); bmesh.ops.create_cube(b,size=1)
for v in b.verts: v.co.x*=.30; v.co.y*=.80; v.co.z=v.co.z*.24-.02
m=bpy.data.meshes.new('TailPlug'); b.to_mesh(m); o=bpy.data.objects.new('TailPlug',m); bpy.context.scene.collection.objects.link(o); r=bpy.data.objects['Object_4']   # black filler where the legs meet (pinhole)
o.parent=r; o.matrix_parent_inverse.identity(); o.matrix_basis.identity(); o.vertex_groups.new(name='Torso_00').add(range(len(m.vertices)),1.0,'REPLACE'); o.modifiers.new('Armature','ARMATURE').object=r
bpy.ops.wm.save_mainfile()" >/dev/null 2>&1 </dev/null
"$B" -b --factory-startup $L/seg_$v.blend --python combine_multi.py -- $L/b_torso.blend=Body_Torso $L/b_black.blend=Body_ArmR,Body_ArmL,Body_LegR,Body_LegL 2>&1 </dev/null | grep -iE "error|traceback"
"$B" -b --factory-startup $L/seg_$v.blend --python split_tone_body.py -- $L/tex $L/seg_$v.blend 2>&1 </dev/null | grep -E "ARMS|Error|line"
"$B" -b --factory-startup $L/seg_$v.blend --python paint_parts.py -- $L/seg_${v}p.blend $L/tex 2>&1 </dev/null | grep -E "PAINTED|Error|line"
"$B" -b --factory-startup $L/seg_${v}p.blend --python export_roblox.py -- $L/export_$v/segunda.glb 2>&1 </dev/null | grep -iE "error|traceback"
"$B" -b --factory-startup --python shots_wide.py -- $L/export_$v/segunda.glb $L/close_$v/ 2>&1 </dev/null | grep -E "SHOT|Error|line"
python - $v <<'PYEOF'
import sys
from PIL import Image
L="C:/Users/YOU/Downloads/r6-muscle-lab/segunda/";v=sys.argv[1]; r=Image.open(L+"refs/37.webp").convert("RGB"); s=Image.new("RGB",(4*600,2*547))
for i,im in enumerate([r.crop((0,0,940,836))]+[Image.open(L+f"close_{v}/{k}.png").convert("RGB") for k in ("front","back","q34","wing","torso","fur","top")]): s.paste(im.resize((600,547)),(i%4*600,i//4*547))
s.save(L+f"close_{v}/sheet.png")
PYEOF
