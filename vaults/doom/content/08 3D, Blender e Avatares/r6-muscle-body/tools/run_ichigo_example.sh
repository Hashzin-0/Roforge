set -e
I=C:/Users/YOU/Downloads/r6-muscle-lab/ichigo; B="/c/Program Files/Blender Foundation/Blender 5.2/blender.exe"; T=C:/Users/YOU/.claude/skills/r6-muscle-body/tools
"$B" -b --factory-startup --python $T/make_ichigo.py -- $I/body_skin.blend $I/body_low.blend $I/outfit 2>&1 | grep -E "OUTFIT|rror"
CLOTH="SKIN_CREASE_W=0 SKIN_OCCL_W=0 SKIN_NSMOOTH=400 SKIN_TERM=-0.2"
BLACK="SKIN_BASE=46,46,58 SKIN_SHADOW=26,26,36 SKIN_DEEP=16,16,24 SKIN_BAND=60,60,76 SKIN_HI=112,116,140 SKIN_HI_MIX=0.75 SKIN_DEEP_MIX=0.75"
WHITE="SKIN_BASE=240,240,236 SKIN_SHADOW=196,200,214 SKIN_DEEP=160,166,186 SKIN_BAND=230,232,238 SKIN_HI=255,255,255"
RED="SKIN_BASE=178,30,40 SKIN_SHADOW=118,16,32 SKIN_DEEP=80,8,22 SKIN_BAND=200,46,52 SKIN_HI=236,100,100"
grp(){ # name colours folds parts
  env $CLOTH $2 ${3:+SKIN_FOLDS=$3} SKIN_FOLD_SHADE=1.5 "$B" -b --factory-startup --python $T/paint_skin.py -- $I/outfit_high.blend $I/outfit_high.blend $4 2>&1 | grep -E "FOLDS|PAINTED|rror" | head -3
}
grp kos "$BLACK" vest Cloth_Kosode
grp slv "$BLACK" kimono Cloth_SleeveR,Cloth_SleeveL
grp hak "$BLACK" hakama Cloth_HakamaR,Cloth_HakamaL
grp wht "$WHITE" "" Cloth_Collar,Cloth_Obi
grp red "$RED" "" Cloth_Strap
bake(){ env $CLOTH $2 BAKE_PARTS=$3 "$B" -b --factory-startup --python $T/bake_paint.py -- $I/outfit_high.blend $I/outfit_low.blend $I/out_$1.blend $I/tex 2>&1 | grep -E "BAKED|rror"; }
bake black "$BLACK" Cloth_Kosode,Cloth_SleeveR,Cloth_SleeveL,Cloth_HakamaR,Cloth_HakamaL
bake white "$WHITE" Cloth_Collar,Cloth_Obi
bake red "$RED" Cloth_Strap
cp $I/body_baked.blend $I/ichigo_v1.blend
C=$T/combine2.py
"$B" -b --factory-startup $I/ichigo_v1.blend --python "$C" -- $I/out_black.blend Cloth_Kosode,Cloth_SleeveR,Cloth_SleeveL,Cloth_HakamaR,Cloth_HakamaL 2>&1 | grep rror || true
"$B" -b --factory-startup $I/ichigo_v1.blend --python "$C" -- $I/out_white.blend Cloth_Collar,Cloth_Obi 2>&1 | grep rror || true
"$B" -b --factory-startup $I/ichigo_v1.blend --python "$C" -- $I/out_red.blend Cloth_Strap 2>&1 | grep rror || true
"$B" -b --factory-startup $I/ichigo_v1.blend --python "$T/unlit_only.py" 2>&1 | grep -E "UNLIT|rror"
"$B" -b --factory-startup $I/ichigo_v1.blend --python "$T/eevee_shot.py" -- $I/preview/v1 2>&1 | grep -E "rror" || true
echo RUN DONE
