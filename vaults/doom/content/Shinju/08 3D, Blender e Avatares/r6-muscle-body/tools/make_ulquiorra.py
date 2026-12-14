# ULQUIORRA CIFER (Bleach, Espada 4) - test of features never tried before (user 2026-12-01):
#   * a Hollow HOLE all the way through the body: prep_hole.py cuts the body (config "body_prep"), the top gets a matching
#     round hole (GOJO_HOLE) so you can see straight through
#   * his "4" tattoo on the LEFT chest: painted skin field (SKIN_SCAR=ulq4, paint_skin.py)
#   * the Arrancar outfit (make_arrancar.py) with a V opening at the front (GOJO_V) that shows the hole + the 4, and a
#     tall collar OPEN at the front (GOJO_COLLAR_GAP). Hip length (user pick: no skirt look).
# usage: blender -b --factory-startup --python make_ulquiorra.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import os
for k, v in (("GOJO_HOLE", "0,1.58,0.22"), ("GOJO_HOLE_THRU", "0"), ("GOJO_V", "0.95,0.60"), ("GOJO_COLLAR_GAP", "0.97"), ("GOJO_COLLAR_TOP", "2.24"), ("ARR_ZIP_TOP", "1.03"), ("ARR_EXTRAS", "0")):
    os.environ.setdefault(k, v)
_a = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_arrancar.py")).read()
exec(_a)
