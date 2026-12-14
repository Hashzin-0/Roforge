---
name: studify-dimstuds
description: "Studify" = KespryPi's Studify 2.0 Blender add-on (Roblox's real studs). On parts, use the StudifyCurrentBold MaterialVariant baked by the add-on, never hand-made or other stud variants
metadata:
  type: feedback
---

When the developer says "studify", they mean **KespryPi's Studify 2.0 Blender add-on**: Roblox's own stud textures (eras 2013 R stamps / Current / HD), per-face surfaces, Stud Strength.

The add-on is at `C:\Users\james\Downloads\Studify 2.0` (zip next to it). It's installed into Blender 5.3 (`C:\Program Files\Blender Foundation\Blender 5.3`, add-on in `%APPDATA%\Blender Foundation\Blender\5.3\scripts\addons\studify`). Drive it headless through its modules: `studify.material.enable_studs`, `pick_era`, `mat.studify.*`, and `studify.studuv.fit_stud_uv`.

Rejected on 2026-11-15, in order:
- the place's `Studs` / `Universal` variants;
- `DimStuds` ("not studify");
- my own generated round studs ("bullshit studs").

What was accepted as proper:
- **For flat part props** (the roclicks way: parts, studs as a texture): the MaterialVariants **`StudifyStudsSoft`** (studs) and **`StudifyWeld`** (weld). It's a seamless 4x4-stud tile rendered BY Studify (Current era, Studs, real size, painted light, plastic grain, Stud Strength 2), baked by `.ai/showroom/blender/studify_tile.py`, with StudsPerTile 4. `StudifyCurrent` is strength 1.
- **For meshes:** bake through Studify per mesh into a SurfaceAppearance (`.ai/showroom/blender/studify_pads.py` is a working example), like the mobs and the MINI TURRET.

**Why:** the developer installed Studify and wanted it used, and roclicks' stud-model pages ("studs are a texture, not geometry"; parts + MaterialVariant studs) were the method they pointed at ("the most important part of the website"). Read `.ai/roclicks/pages/resources/tricks/stud-models-with-lune.md` and `.../building/stud-style-and-materials.md` before any stud work.

**How to apply:**
- Use a Studify-made texture for studs.
- Judge it on a player-height close render.
- Fresh image uploads take ~30 s to render in Studio.

Related: [[roclicks-site]].

**Depth comes from geometry too (2026-11-15, "the studs look blended in ... remember how you built the scenery for the cutscene"):** a normal map alone stays flat under the lobby's soft daylight. Build it the way the intro hangar was built (`.ai/intro/hangar_lib.luau`, `hangar_shell.luau`):
- courses that alternately step back (0.2-0.35) in two shades;
- tiles over dark grout;
- dark grooves between bands;
- proud pilasters with caps.

Never a single smooth slab. Painting the shading into the colour map looked overdone: dark rings and noisy grain.

**Settled on 2026-11-15, after the developer's green-stud reference ("this is the type of shading") and then "way too detailed and shaded":**
- **Studs:** `StudifyStudsSoft`. Studify's clean Studs normal at Normal Strength 1.5, plus shading painted into the colour map by `.ai/showroom/blender/paint_studs.py` (args `0.93 0.7 0.18 0.015 0.006 0.08 0.68 1.10`): light from the upper right, edges darker bottom-left, a slight drop shadow, blurred so each stud reads as one simple raised square. The strong version (edge 1.3, shadow 0.45) was too much.
- **Weld:** `StudifyWeld`, the same pipeline on Studify's Weld surface.

**Surfaces by role**, per roclicks' stud-surfaces page and the studify skill:
- Weld on the structure: posts, pilasters, caps, frames, trims, crates, slabs.
- Studs on big fills and floors.
- Faces under one stud tall stay plain. Studs are one stud across, so thinner faces cut them into dark fragments.
