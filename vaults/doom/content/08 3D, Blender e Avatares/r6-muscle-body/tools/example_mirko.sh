# usage: build.sh <tag> [body]   ("body" also re-bakes the skin)
K="$(cd "$(dirname "$0")/.." && (pwd -W 2>/dev/null || pwd))"; L="${LAB:-$(cygpath -m "$HOME")/Downloads/r6-muscle-lab/mirko}"; B="C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"; cd $K/tools; v=$1; mkdir -p $L/tex $L/export_$v $L/close_$v
if [ "$2" = body ]; then SKIN_BASE=226,168,128 SKIN_SHADOW=188,122,88 SKIN_DEEP=142,86,64 SKIN_BAND=234,182,142 SKIN_HI=240,196,160 "$B" -b --factory-startup --python bake_paint.py -- $K/rig/female_body_high.blend $K/rig/female_body_low_quads.blend $L/skin.blend $L/tex 2>&1 </dev/null | grep -E "BAKED|Error"; fi
"$B" -b --factory-startup $L/skin.blend --python make_suit_shell.py -- $L/suit_$v.blend 2>&1 </dev/null | grep -E "SUIT|TRIM|Error|line "
"$B" -b --factory-startup $L/suit_$v.blend --python region_paint.py -- configs/mirko_regions.py 226,168,128 188,122,88 142,86,64 $L/a_$v.blend 2>&1 </dev/null | grep -E "REGION|Error|line "
"$B" -b --factory-startup $L/a_$v.blend --python make_mirko_parts.py -- $L/b_$v.blend x 2>&1 </dev/null | grep -E "^WH|ZMIN|Error|line "
"$B" -b --factory-startup $L/b_$v.blend --python paint_parts.py -- $L/c_$v.blend $L/tex 2>&1 </dev/null | grep -E "Error|line "
"$B" -b --factory-startup $L/c_$v.blend --python quad_fix.py -- $L/char_$v.blend 2>&1 </dev/null | grep -E "QF Body|QF TOTAL|Error"
"$B" -b --factory-startup $L/char_$v.blend --python export_roblox.py -- $L/export_$v/mirko.glb 2>&1 </dev/null | grep -iE "error|traceback"
"$B" -b --factory-startup --python mirko_shots.py -- $L/export_$v/mirko.glb $L/close_$v/ 2>&1 </dev/null | grep -E "SHOT|Error"
python -c "
from PIL import Image
D='$L/close_$v/';s=Image.new('RGB',(2000,1240))
for i,k in enumerate(('front','q34','side','back','torso','hip','feet','hand')): s.paste(Image.open(D+k+'.png').convert('RGB').resize((500,620)),(i%4*500,i//4*620))
s.save(D+'sheet.png')"
"$B" -b --factory-startup $L/char_$v.blend --python r6_swing_test.py 2>&1 </dev/null | grep -E "HIT|Error"
