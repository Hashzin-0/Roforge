---
tags: [start, moc]
updated: 2026-11-25
---
# Combat VFX Vault: START HERE

> [!important] For Claude
> This vault teaches you to build **Roblox combat/skill VFX** (hits, slashes, fireballs, explosions, fire, smoke, lightning, water, shockwaves) at the quality of the **"100+ Combat VFX Pack"**, without having that pack. Everything needed is in here:
> - the measured rules
> - layer recipes with real texture ids
> - all 96 pack effects as rebuildable data
> - three finished effects the user approved
> - the runtime code
> - the Studio workflow
>
> **Read these before building anything:**
> 1. [[Quality Bar]]
> 2. [[User Taste]]
> 3. [[Layer Cookbook]]
> 4. [[Studio Workflow]]
>
> Then build, verify with [[Verification]], and fix what you see.

## What "good" means here (one paragraph)
- **One effect, densely layered:** 15–30 emitters, each with its **own texture**.
- **Authored in white** and tinted afterwards. Fire is the exception: deep red-orange at very high Brightness.
- **Snappy:** median particle life about 0.4 s, and everything fires at t=0.
- **Smooth 11-key size curves** with big random envelopes.
- **Violent then frozen:** streaks at speed 150–900 with drag 8–16, and tiny sparks at Brightness 25–55.
- **A ~100-stud flash frame** lasting 0.05 s.
- **Shock rings** made of several different arc textures, spun at random, some in slow-mo (TimeScale 0.6–0.8).
- **Debris** with real gravity.
- **Realistic, partly world-lit smoke** that ages from light to grey.

Never stack several finished effects into a mega-ultimate. Never go minimal. Details are in [[Quality Bar]].

## How to work (the loop)
1. **Pick the concept**: one clear idea, such as "fire punch hit" or "water geyser".
2. **Find references** in [[Pack Effects Index]] and rebuild one or two to look at ([[Studio Workflow#Rebuild an effect from data]]).
3. **Choose layers** from [[Layer Cookbook]] and textures from [[Texture Library]], keeping each texture with its own settings.
4. **Build** the template in Studio with `execute_luau`: Part → Attachments → emitters with `EmitCount` / `EmitDelay` / `EmitDuration` attributes ([[Emit Convention]]).
5. **Play** it with `VfxPlayer` (runtime in [[Emit Convention]] and `03 Runtime/`).
6. **Verify** with freeze-frame captures at 0.1 / 0.3 / 1.0 s ([[Verification]]). Fix overexposure, tiny or invisible layers, cartoony smoke and orientation mistakes.
7. **Loop it** in Edit for the user, and add a Play preview script.

## Vault map
| Folder | What |
|---|---|
| 01 Rules | [[Quality Bar]] (the measured formula) · [[User Taste]] (what was liked and rejected) |
| 02 Craft | [[Layer Cookbook]] · [[Curves Timing and Motion]] · [[Colour Light and Fire]] · [[Smoke and Atmosphere]] · [[Beams Trails and Procedural]] |
| 03 Runtime | [[Emit Convention]] + `VfxPlayer.lua`, `FireballPlayer.lua` |
| 04 Workflow | [[Studio Workflow]] · [[Verification]] · [[Dimensions/04 Know-how/VFX notes/04 Workflow/Gotchas]] |
| 05 Textures | [[Texture Library]] (the pack vocabulary by role) · [[All Packs Texture Library]] · [[All Textures (raw)]] · [[Labeled Flipbooks]] |
| 06 Pack Effects | [[Pack Effects Index]]: 96 pack effects as data files |
| 07 Our Effects | [[Our Effects]]: TestHit, Fireball (+ Explosion), EmberBurst as data, all approved by the user |
| 08 Reference | [[100+ Pack Deep Study]] · [[Role Recipes (all packs)]] · [[Other Packs Craft (Brigade style)]] · [[Ball trails (QBE launch set)]] · raw per-effect recipes of five packs |
| Tools | `VfxBuilder.lua` (data → instances) · `VfxSerializer.lua` (instances → data) · `PackGalleryTool.lua` · python parser for `.rbxl`/`.rbxm` files |

## Hard rules (also in [[User Taste]])
- Quality is **one dense effect**, not many effects at once and not minimal.
- Smoke must look **realistic and dynamic**, never cartoony puffs with outlines (unless the effect is explicitly cel-ink anime).
- No blown-out white blobs: tone the hot layers until the colour survives.
- The user's Luau style applies to code you write: no comments; variable style per their CLAUDE.md.
