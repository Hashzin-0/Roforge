set -e
# Time-skip Zoro (2026-11-30): tanned skin + diagonal stitched scar, green open coat, haramaki, red sash, black boots.
# Skin is painted part by part (painting all 5 parts in one Blender run crashed with ACCESS_VIOLATION).
Z=C:/Users/YOU/Downloads/r6-muscle-lab/zoro; B="/c/Program Files/Blender Foundation/Blender 5.2/blender.exe"; T=C:/Users/YOU/.claude/skills/r6-muscle-body/tools
R=C:/Users/YOU/.claude/skills/r6-muscle-body/rig
if [ "$1" = "skin" ]; then
  cp $R/base_body_high.blend $Z/body_high.blend; cp $R/base_body_low_quads.blend $Z/body_low.blend; cp $Z/body_high.blend $Z/body_skin.blend
  SKINC="SKIN_BASE=224,170,124 SKIN_SHADOW=184,120,88 SKIN_DEEP=138,80,62 SKIN_BAND=234,186,138 SKIN_HI=246,212,170 SKIN_HAND_LIFT=0.6"
  for p in Body_Torso Body_ArmR Body_ArmL Body_LegR Body_LegL; do env $SKINC SKIN_SCAR=zoro "$B" -b --factory-startup --python $T/paint_skin.py -- $Z/body_skin.blend $Z/body_skin.blend $p 2>&1 | grep -E "SCAR|PAINTED|rror"; done
  env $SKINC SCAR_CORE=236,190,160 SCAR_RIM=150,88,78 SCAR_HI=214,160,134 "$B" -b --factory-startup --python $T/bake_paint.py -- $Z/body_skin.blend $Z/body_low.blend $Z/body_baked.blend $Z/tex 2>&1 | grep -E "BAKED|rror"
fi
"$B" -b --factory-startup --python $T/make_zoro.py -- $Z/body_skin.blend $Z/body_low.blend $Z/outfit 2>&1 | grep -E "PIECE|OUTFIT|rror|Traceback"
CLOTH="SKIN_CREASE_W=0 SKIN_OCCL_W=0 SKIN_NSMOOTH=400 SKIN_TERM=-0.2"
GREEN="SKIN_BASE=52,92,66 SKIN_SHADOW=32,62,48 SKIN_DEEP=20,42,34 SKIN_BAND=64,108,76 SKIN_HI=104,150,108"
DGREEN="SKIN_BASE=38,72,54 SKIN_SHADOW=24,50,38 SKIN_DEEP=14,32,26 SKIN_BAND=48,86,62 SKIN_HI=84,124,92"
LGREEN="SKIN_BASE=124,172,82 SKIN_SHADOW=86,128,60 SKIN_DEEP=60,94,44 SKIN_BAND=140,186,94 SKIN_HI=182,216,132"
MAROON="SKIN_BASE=152,46,66 SKIN_SHADOW=106,26,46 SKIN_DEEP=72,14,32 SKIN_BAND=172,62,80 SKIN_HI=216,112,122"
BLACK="SKIN_BASE=46,46,58 SKIN_SHADOW=26,26,36 SKIN_DEEP=16,16,24 SKIN_BAND=60,60,76 SKIN_HI=112,116,140 SKIN_HI_MIX=0.75 SKIN_DEEP_MIX=0.75"
grp(){ env $CLOTH $2 ${3:+SKIN_FOLDS=$3} SKIN_FOLD_SHADE=1.5 "$B" -b --factory-startup --python $T/paint_skin.py -- $Z/outfit_high.blend $Z/outfit_high.blend $4 2>&1 | grep -E "PAINTED|rror" | head -3; }
grp coat "$GREEN" vest Cloth_Coat
grp slv "$GREEN" sleeve Cloth_SleeveR,Cloth_SleeveL
grp skt "$GREEN" hakama Cloth_SkirtR,Cloth_SkirtL
grp lap "$DGREEN" "" Cloth_Lapel
grp har "$LGREEN" "" Cloth_Haramaki
grp sash "$MAROON" "" Cloth_Sash,Cloth_SashTail
grp boot "$BLACK" "" Cloth_BootR,Cloth_BootL
bake(){ env $CLOTH $2 BAKE_PARTS=$3 "$B" -b --factory-startup --python $T/bake_paint.py -- $Z/outfit_high.blend $Z/outfit_low.blend $Z/out_$1.blend $Z/tex 2>&1 | grep -E "BAKED|rror"; }
bake green "$GREEN" Cloth_Coat,Cloth_SleeveR,Cloth_SleeveL,Cloth_SkirtR,Cloth_SkirtL
bake dgreen "$DGREEN" Cloth_Lapel
bake lgreen "$LGREEN" Cloth_Haramaki
bake maroon "$MAROON" Cloth_Sash,Cloth_SashTail
bake black "$BLACK" Cloth_BootR,Cloth_BootL
cp $Z/body_baked.blend $Z/zoro_${V:-v1}.blend
C=$T/combine2.py
for g in "green Cloth_Coat,Cloth_SleeveR,Cloth_SleeveL,Cloth_SkirtR,Cloth_SkirtL" "dgreen Cloth_Lapel" "lgreen Cloth_Haramaki" "maroon Cloth_Sash,Cloth_SashTail" "black Cloth_BootR,Cloth_BootL"; do
  set -- $g; "$B" -b --factory-startup $Z/zoro_${V:-v1}.blend --python "$C" -- $Z/out_$1.blend $2 2>&1 | grep rror || true
done
"$B" -b --factory-startup $Z/zoro_${V:-v1}.blend --python "$T/unlit_only.py" 2>&1 | grep -E "UNLIT|rror"
"$B" -b --factory-startup $Z/zoro_${V:-v1}.blend --python "$T/eevee_shot.py" -- $Z/preview/${V:-v1} 2>&1 | grep -E "rror" || true
echo RUN DONE
