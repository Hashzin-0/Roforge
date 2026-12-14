---
tags: [pipeline, qa, checker]
---
# Leak and clip checker

User rule: "a checker that always checks for anything that clips". **Never call a character done with leaks.**

- `clip_check.py` (Blender renders) + `clip_report.py` (analysis, system Python). Runs inside [[One-Command Build]] after the head.
- Flag colours:
  - **MAGENTA** = covered skin that shows;
  - **GREEN** = allowed skin (hands below `HANDS_Z`, the head, `ALLOW` boxes);
  - **CYAN** = `UNDER` layers that must stay hidden.
- Every blob over `MIN_PX` is boxed red on `<lab>/check/<out>_views.png` and logged.

## Views (27)
1. 8 distant ortho views around + 2 from below.
2. **Close-ups:** 6 at waist height looking slightly up, 3 at chest height under the collar, at higher resolution. Added because the user found leaks in Studio that the distant views missed.
3. **Posed test:** two walk poses (legs ±40°, arms ±48°, pose-bone Z) × front, back and both sides. It caught [[Gojo]] v4's open trouser tops.

## Options (config `check`)
- `HANDS_Z`: allowed arm skin below this rig-z (≈ sleeve hem + 0.1–0.2).
- `HEAD_HIDE_BELOW`: head skin below this fraction is flagged, for collar characters (Gojo 0.22).
- `ALLOW`: rig-space boxes (e.g. a V-neck chest).
- `UNDER`: piece names. `MIN_PX`: 25.
- `POSE_TEST`, `POSE_DEG`.

## What it found so far
- A waist skin ring where the jacket and skirt only touched (24 leaks → 2 → CLEAN).
- Head skin under an open collar bottom.
- Bare leg tops when the legs swing.
- Skin up a flared cuff.

Fixes: [[R6 Animation Rules]].
