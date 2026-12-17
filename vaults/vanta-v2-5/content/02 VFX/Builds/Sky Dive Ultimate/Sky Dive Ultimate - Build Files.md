---
tags: [vfx, build, ultimate, files]
updated: 2026-11-01
sources: [Studio Place1 ReplicatedStorage.VFX (exported 2026-11-01)]
---
# Sky Dive Ultimate - Build Files

The finished red sky-dive ultimate from Test 006 - Sky Dive Ultimate VFX. Read that note for the beats, the values and the lessons.

| File | What it is |
|---|---|
| `SkyDive.luau` | The ModuleScript (`ReplicatedStorage.VFX.SkyDive`). `SkyDive.play(caster, landPart, {camera, sound})` returns a handle with `setTimeScale` and `stop`. 661 lines. |
| `Step.luau` | The capture stepper: `start(t, view)` and `to(t)` freeze the effect at an exact time. |
| `textures/` | 10 final textures as PNG (Star, Ring, Smoke, Ink and Rock are 4×4 flipbooks; Bolt is 2×2; Arc, Glint, Cracks and Streak are single images or strips). `texture_ids.txt` has their uploaded asset ids. The `.json` files hold the flipbook layout. |
| `texture-source/` | The Codex prompts for each key shape (`*.txt`), `keys.png` (the drawn shapes), `sheets.py` (builds the grow/tear/specks flipbooks and converts brightness to alpha) and `repack_bolt.py`. |
| `rocks/` | `rocks.py` (Blender script for the 4 low-poly rocks), `SkyDiveRocks.fbx` and a preview. |

**To reuse it:**
1. Put the module in `ReplicatedStorage.VFX`.
2. Import the FBX as `ReplicatedStorage.VFX.SkyDiveRocks` (Rock1–Rock4).
3. Keep the texture ids (they are on Vanta's account).
4. Call `SkyDive.play` from a client when the server fires the move.

**Back:** [[VFX Index]]
