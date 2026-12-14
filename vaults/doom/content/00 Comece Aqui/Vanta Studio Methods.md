---
tags: [preferences, methods]
updated: 2026-10-25
---
# Vanta Studio Methods

Back to [[Home]] · [[Dev Team]]

The working methods Vanta Studios uses on every project, each tagged with the project where it was proven. When a method proves itself everywhere, add it here with the project and date.

## Working style
- Build in stages; ask questions only at the end of each stage, and otherwise work freely. *(TIDEBREAK, Nullwave)*
- Low-usage mode: batch related changes, test once, give one short report. *(Nullwave)*
- Track everything in Obsidian (this vault): a CLAUDE handoff, Dev Log, Work Method, Bug Log, Next Steps and Stage notes per project. *(TIDEBREAK, Nullwave, IdleOff 2026-10-17)*
- Record every method Vanta agrees with, so the vault keeps getting smarter. *(IdleOff 2026-10-17)*

## Roblox
- Server-authoritative; validate every remote for type, range, state, ownership and rate. *(TIDEBREAK)*
- Never invent asset, animation or sound IDs. *(TIDEBREAK)*
- Original IP: take the systems from a reference game, never its art or names. *(TIDEBREAK)*
- Honest status words: designed / implemented / Studio-tested / multi-client-tested / release-ready. *(TIDEBREAK)*
- Use every installed plugin or skill the task needs. *(IdleOff 2026-10-17)*
- ✅ [[3D References]] is the style bar for **every** game: read the matching category (and [[VFX References|VFX]] / [[RELL Seas]]) before building, modeling, VFX, UI or animation work in any project. *(all projects, 2026-10-25)*
- ✅ Research is **general reference for every game**, not one project: techniques, pro-studio methods, tutorials and showcases go in the [[Reference Library]]; one-game decisions stay in that game's folder. Read the matching library note before animation, VFX, character or environment work. *(all projects, 2026-10-25)*
- Project-specific rules, which are not global defaults: R6 only *(TIDEBREAK)*; no Roblox Terrain, Parts as terrain *(Nullwave Tundra)*; code in Studio only *(TIDEBREAK, IdleOff)*.

## UI & images
- Design UI in Figma first, then build it 1:1 in Roblox. *(IdleOff 2026-10-17)*
- Images at the best possible quality with zero errors: validate, upscale losslessly, verify they load. *(IdleOff 2026-10-17)*
- Build in small slices; each one is reviewed before the next. *(IdleOff 2026-10-17)*
- ✅ Keep both community simulator UI styles, **Stud UI** and **Check-UI**. Pick one per project and stay consistent. See [[Community Skills]]. *(2026-10-22)*
- ✅ Character creation: Deepwoken-style anime UI (black panels, thin double frames, diamond corners, serif type, animated buttons) with the player seated in a barber chair. *(Hair Pack, 2026-10-25)*

## Blender → Studio
- Procedural Blender models (bmesh, vertex colours) → FBX → Studio Import 3D with *Insert Using Scene Position* and *Anchored* ticked, via computer use. *(Nullwave, TIDEBREAK)*
- Axis mapping: `x_R = −x_B`, `y_R = z_B`, `z_R = y_B`. Props face −Z, and each mesh stays under about 20k triangles. *(Nullwave)*
- Don't call `open_application` for Studio; it opens new instances. *(TIDEBREAK)*
- 🟡 Stylized maps are built as baked Blender mesh kits brought in with Import 3D, not Parts ("i said stylized, not blocky"). Bake headless on a saved copy of the file. *(Sandy dune city, 2026-10-24)*
- 🟡 Cloth that moves in the wind: a separate FBX per cloth type with unique bone-name prefixes. After import, delete the AnimationController/Animator and drive Bone.Transform from a client wind script. *(Sandy dune city, 2026-10-24)*
- 🟡 Cinematic videos: a scripted camera path in play mode, checked against building, prop and terrain bounding boxes before recording, then recorded with ffmpeg screen capture of the viewport. *(Sandy dune city, 2026-10-24)*
- ✅ Bulk Import 3D: list all FBX files in the picker → Import Queue → Start Import; Claude may do it on screen. Fades/alpha need a SurfaceAppearance (AlphaMode Transparency). *(Hair Pack, 2026-10-25)*

## Characters (3D)
- ✅ Detail target is Vorp_al's Roblox Goku ("Making Goku and Vegeta in Roblox!"): soft, rounded cloth, every costume landmark modeled (lapels, knot and tails, emblem), and a painted texture with fold shading and ink lines. Flat colours on boxy shells isn't enough. *(Dev Team 3d-characters, 2026-10-20)*
- When studying videos, keep the audio muted. *(2026-10-20)*
- ✅ Hair: procedural headless-Blender hair (strand locks, twists, braids, locs, curls, flyaway strands) rigged as bone chains; barber-accurate fades (bald line at ear top, ~2 in gradient, line-up). *(Hair Pack, 2026-10-25)*

## Movement (animation and controllers)
- ✅ Movement systems use the **R6** rig by default. *(Dev Team movement-system, 2026-10-21)*
- ✅ Animations in **anime-RPG style** (Type Soul / Deepwoken feel) built on **real human anatomy**. *(2026-10-21)*
- ✅ Animations are made and kept in **Eclipse Animator**. *(2026-10-21)*
- 🟡 Key poses authored in code (PoseLib), then imported into Eclipse for polish and export. *(2026-10-21)*
- ✅ Dynamic hair: client spring-bone sim on PreSimulation with running drag, footstep pendulum, turn flare and root-to-tip wave; study real motion videos before tuning. *(Hair Pack, 2026-10-25)*
