---
title: VFX pack study (7 open-source Roblox packs)
date: 2026-10-20
tags: [reference, vfx, study]
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]

# VFX pack study (2026-10-20)

The user sent 7 `.rbxm` packs from `Downloads` as VFX references. Each was loaded into a temp folder in Studio (`ServerStorage._VFXRefStudy`), its build and scripts were read, and the folder was deleted. **Nothing from these packs is in the game**: no textures, meshes, sounds or scripts.

**Licence:** *Galactic* and *Aquatic* (SemiiDev) forbid use in games ("for learning only"). The other packs state no licence. That is why we study them only and render our own textures (`vfx.py`, `vfx_lines.py`).

## What each pack is

| Pack | What it is | Size | Style |
|---|---|---|---|
| windBreathingSlashOS | anime wind-breathing slash on a dummy, 2 slashes | 60 emitters + 16 beams + 1 mesh per slash | green, stylized |
| glassComboOS | katana combo: trails, 2 glass slashes, a charge, a dash | 40 emitters + 3 beams + 1 mesh per slash | purple-gold, shards |
| chidoriOS | lightning hand: charge + punch | 11–18 emitters, 2 beams | blue lightning |
| auraOS1 (Frieren, Emilia) | idle auras on characters | 44–51 emitters, 15–44 beams | magic |
| cool water emit | water explosion | 89 emitters, camera shake | water |
| GalacticOpenSource | black-hole idle aura | 30 emitters, 160 beams | space (**no game use**) |
| AquaticOpenSource | water idle aura | 19 emitters, 80 beams | water (**no game use**) |

## The techniques (the useful part)

1. **Swept beam arc** (windSlash, glassSlash): a holder part with 2 attachments ±12 studs apart. Beams between them use `CurveSize` ±15 to bend into a half-circle. The holder is tweened through **175° in 0.225 s** (Linear) while every beam's Width tweens to 0. 3–16 stacked beams use different textures and transparency bands (one bright edge, one soft body, one wisp).
2. **One-shot slash sprites:** `VelocityPerpendicular`, speed 0, size 10–17, 4×4 flipbook, life 0.3 s, `Emit(1)`. 5–8 are stacked with small `ZOffset` steps (−0.5 … +0.2) so the layers sort.
3. **`EmitCount` attribute** on every emitter, then one loop calls `Emit(v:GetAttribute("EmitCount"))`. Burst sizes stay data, not code.
4. **Wind ring mesh:** a Neon MeshPart at Transparency 0.97 grows Size0 → Size1 (20 → 35 studs) and spins 45–90° with Quad Out over 0.3–0.5 s, then fades to 1.
5. **Impact flash:** "Star" + "Impact" sprites live **0.03–0.06 s**, size 0 → 15–24, `ZOffset` 4–10 so they draw on top. A frame-long pop, not a glow.
6. **Ground:** smoke puffs with an ease-out size curve (0 → 7–13 studs), rocks and grass with speed 42–104 and **Drag 3–7** (they burst out and stop), leaves.
7. **Character Highlight** pulse: FillTransparency to 0.4–0.6 and back (Circular InOut, reverses) on the slash.
8. **Timing:** each effect is a script labelled with an animation frame ("Frame 40", "Frame 73"). It is the same idea as our KeyframeMarkers.

## What fits our game and what doesn't

The user's style rule: Elden Ring, realistic medieval, not fantasy, not overstimulating.

| Take | Leave |
|---|---|
| Layering: base + bright edge + support + impact | Saturated colours (green, purple, gold) |
| The impact flash is 2–3 frames long | Brightness 10–40 sprites and size-15+ flashes |
| Burst counts as data (`EmitCount`) | 40–90 emitters per effect (we use ≈6–10) |
| Dust and grit thrown out fast, stopped by drag | Leaves, shards, chromatic sparkles |
| A curved arc that follows the swing | A fixed tweened arc that ignores the real blade path. **Ours samples the real tip path instead** ([[VFX Systems|VFX hub]]). |

Related: [[VFX Systems|VFX hub]], [[VFX-References|VFX references]], [[Combat-FX|Combat sound and VFX]], [[08-VFX|research/08 VFX]]
