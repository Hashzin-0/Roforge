# Worked example 2: time-skip Zoro (2026-11-30)

The lab is `C:/Users/YOU\Downloads\r6-muscle-lab\zoro\`. Swords were excluded on purpose.

## Files
| File | What it is |
|---|---|
| `zoro_v3.blend` | Body + outfit, no head. |
| `zoro_v3_head.blend` | Plus the catalog face and the real Studio hair. |
| `zoro_v3_head_edit.blend` | The user's working copy, open in their Blender. |
| `zoro_v4_userface_backup.blend` | The user's own face art, plus double-sided hair. **Latest.** |
| `checkpoints/v3_before_fast_pipeline/` | Blend, textures, previews and a snapshot of the tools. |

## Build
- **Script:** `tools/run_zoro_example.sh` (`V=vN`, add `skin` to repaint the body).
- **Builder:** `tools/make_zoro.py`. It runs `make_ichigo.py`'s helpers, then adds Zoro's pieces.
- **Config for the fast driver:** `tools/configs/zoro.json`.

**Skin and scar**
- Tan skin: 224,170,124 / 184,120,88 / 138,80,62 / 234,186,138 / 246,212,170, with `SKIN_HAND_LIFT=0.6`.
- `SKIN_SCAR=zoro`: one long diagonal slash from his left shoulder to his right hip, with cross-stitches.

**Outfit pieces**

| Piece | Build |
|---|---|
| Coat | Very deep open V (apex 0.62, top width 0.86). |
| Lapel | Dark-green band along the V. |
| Sleeves | Full length, hem at 0.16. |
| Skirt | Flared, legs split below the crotch, hem at −1.70. |
| Boots | Black, top at −1.38. |
| Haramaki | Light green, FITTED to the torso at gap 0.016, FRONT ONLY. |
| Sash | Maroon, slung at an angle (from −0.10 to 0.36, tilt 0.09), held inside \|x\| ≤ 1.045, with a knot on his left front hip and 2 long pleated tails. |

**Totals:** about 9.4k outfit tris + the 8,736 body = about 18k, plus the hair at 1,309.

## User corrections, in order (don't repeat them)
1. **The haramaki clipped outside the coat.** A ring sized from the max radius over a z-range pokes through. Fit it to the body under the coat instead.
2. **The sash was messed up.** v1 was a flat band 0.64 tall that cut into the arms, with stubby tails. Fixed by narrowing it, tilting it, keeping it inside the torso width, adding a knot and long tails.
3. **The hands looked darker than the chest.** Light from above put the vertical hand faces in shade. `SKIN_HAND_LIFT` fixes it.
4. **The scar must be stitched.** Bold cross-ticks every 0.11. Still small on screen: an open item.
5. **A skin strip showed at the leg tops under the sash.** Lower the sash's bottom edge to −0.10.
6. **Two green dots on the back.** The haramaki poked through the coat; the fix was front only.
7. **Never rebuild the hair yourself.** Export the real catalog hair from Studio (File > Export as .obj), as the anime-clothing skill does.
8. **The hair floated.** The Studio placement lost its attachment along with the scam scripts. Fixed with drop 0.3, back 0.12 and scale 1.06. In Studio the hair sits 0.2 up, 0.12 back, at 106%.
9. **Light-green hair, painted in our style.** A z-gradient of 70,134,82, then 122,192,112, then 180,230,152, times a light touch of the texture's strand detail.
10. **Black holes at the temples.** Make the hair double-sided with a darker inside (in Roblox: `DoubleSided = true`).
11. **"For the face you don't need Roblox".** The user's own face PNG (transparent) replaced the catalog face. Prefer user face art.

## Head
- **Face:** the user's art at `head/face_user_src.png`. The earlier catalog face was decal 9463721520, image 9463721508.
- **Hair:** clean mesh 6764054307.
  - Asset 121590199848767 carried a SCAM script. Never use it; only its mesh was kept.
  - In Studio: `Workspace.ZoroHeadOptions.Zoro_Head_FINAL...`.
- **Head build:** `HAIR_DROP_STUDS=0.3 HAIR_BACK_STUDS=0.12 HAIR_SCALE=1.06 HAIR_OBJ=head/studio_export/zoro_place.obj blender -b zoro_v3.blend --python tools/add_head.py -- <face.png> <out.blend>`

## Blender MCP (user's interactive Blender)
- Open a COPY of the file, so the original stays a backup. Check `bpy.data.is_dirty` and the object count before opening anything.
- Blender 5.2's viewport shading enum is only WIREFRAME / SOLID / RENDERED; there is no MATERIAL preview.
  - For textures, use RENDERED with EEVEE.
  - For SOLID, set `color_type=TEXTURE`, `light=FLAT` and the colour image node active in every material.
- The MCP window screenshot can lag. Render a close-up camera from the session instead.

## Open items
- **Scar stitches:** still small. Make the ticks wider on screen.
- **Hair fringe:** a small gap above the forehead from the side. The user is fixing it in Blender. Copy their final values onto the Studio dummy.
- **Not yet done:** the Roblox export and Studio test.
- **The fast pipeline** (`tools/fast_build.py` + `paint_multi.py`, `combine_multi.py`, `clay_check.py`, `compare_tex.py`) is written but NOT validated.
  - First run: RAM ran out (only about 4 GB free with Studio + browser open), and Blender crashed with ACCESS_VIOLATION.
  - A memory-aware scheduler was added; the user cancelled the rerun.
  - Old-pipeline timings: full build about 1,091 s (cloth paint 651 s = 75%), fix round about 867 s.
  - **VALIDATED 2026-11-30:** a full rebuild (`--skin`, lab `zoro_valid`) gave all 16 colour textures **IDENTICAL** to v3 (max diff 0).
  - Time was 1,114 s vs the old 1,091 s. With only about 2.7 GB free RAM the scheduler runs it nearly one job at a time, so it is NOT faster on this PC. It speeds up only when more RAM is free (close Studio/browser).
  - The real saving is usage: one command per round, `--only` fix rounds, and one review sheet.
