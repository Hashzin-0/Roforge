---
tags: [reference, tools]
---
# Tools index (`<skill>/tools/`)

| Tool | Does |
|---|---|
| `fast_build.py` | the whole pipeline from a config ([[One-Command Build]]) |
| `paint_skin.py`, `bake_paint.py` | painting fields + bake high to low ([[Skin and Scars]], [[Paint Style]]) |
| `paint_multi.py`, `combine_multi.py` | paint one group per process; swap pieces in one session |
| `make_vest.py`, `make_outfit.py`, `make_ichigo.py`, `make_zoro.py`, `make_gojo.py` | outfit builders ([[Clothing Builders]]) |
| `clay_check.py` | clay shape render of the low outfit (about 5 s) |
| `add_head.py` | Studio hair (seat, shell removal, keep-dark, drop-UV, restyle) + calls `face_to_head` ([[Head - Hair]]) |
| `face_to_head.py` | face PNG + painted skin into the head texture ([[Head - Face]]) |
| `clip_check.py` + `clip_report.py` | leak / clip checker, 27 views ([[Leak and Clip Checker]]) |
| `export_roblox.py` | GLB + Studio setup script ([[Export]]) |
| `glb_sheet.py` | renders the GLB for the review sheet |
| `studio_rig.luau` | Studio: scale, look, R6 rig + welds ([[Rigging and StarterCharacter]]) |
| `compare_tex.py` | pixel-compare two texture folders ([[Speed and Usage]]) |
| `eevee_shot.py`, `unlit_only.py` | unlit preview renders |
| `trace_*.py`, `prep_heightmap.py`, `lowpoly_bake.py` | new body shape only ([[Body Rig]]) |
| `add_head_strip_legacy.py` | OLD face-strip head (replaced) |
| `paint_cel.py`, `sculpt_body.py`, `sculpt_v2.py` | rejected experiments |
| `female_warp.py` | male sculpt to the female hourglass ([[Female Rig]]) |
| `make_suit_shell.py`, `region_paint.py`, `make_mirko_parts.py` | raised tight suits, colours by area, stand-off parts ([[Female Rig]]) |
| `r6_swing_test.py` | clash test with real R6 joints |
| `make_arrancar.py`, `make_ulquiorra.py` | Arrancar jacket + hakama, Ulquiorra |
| `prep_hole.py`, `quad_hole.py`, `quad_fix.py` | holes through the body, all-quads cleanup ([[Holes and Booleans]]) |
| `make_wings_horns.py`, `make_fur.py`, `make_tail_claws.py` | wings, horns, fur, tail, claws ([[Wings and Horns]], [[Fur]], [[Tail and Claws]]) |
| `paint_parts.py`, `split_tone_body.py` | paint extra parts; two-tone body ([[Painting Extra Parts]]) |
| `rig_wings_tail.py`, `swing_collision_test.py`, `clear_arm_swing.py` | rig wings / tail, keep arms clear ([[Rigging Wings and Tails]]) |
| `closeups.py`, `shots_wide.py`, `variant_sheet.py` | belt checks, review shots, A/B/C sheets |
| `render_idle.py`, `make_studio_idle.py`, `idle_client.luau` | idle motion, only when asked |

Blender: `"C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup --python X -- args` (ABSOLUTE paths).
