---
tags: [vfx, weapon, aura, showcase, reference, breakdown, leaked-study-only]
updated: 2026-11-01
sources:
  - SoulGaia (1).rbxm (read with Lune only)
  - project folder: the pack dump folder
  - Full probes in a temporary probe folder (fx.luau, fxsum.luau, anim.luau)
---
# Reference Breakdown - SoulGaia Weapon Showcase

Two weapons, **SoulCarver** (a blue sword) and **Gaia's Wrath** (a green axe), each with an always-on "equipped" aura. It is a showcase file, not a combat kit: no hit, no burst, no Emit script.

**Rights.** Unknown source and licence. Study only. Don't reuse its meshes, textures, ids, shirts or animations.

## Setup
- `Weapons` holds **4 models: each weapon twice.** One copy is in the hand of an R6 rig, and one is a bigger standalone display copy with a `Spin` script.
  - SoulCarver display = rig copy × **1.333** (blade 6.73 → 8.98 studs).
  - Gaia's Wrath display = rig copy × **1.5** (4.34 → 6.52).
  - `Model:ScaleTo` scaled all the VFX too (sizes, speeds, beam widths, curve sizes, attachment positions, light ranges). That is why the values are odd, such as 0.978 = 0.7335 × 1.333. Gaia's rig values are round (0.5, 0.25, 1), so it was authored at rig scale.
- **Rigs:** R6, HumanoidRootPart **Anchored**, Humanoid DisplayDistanceType None, Shirt + Pants + face. The weapon is a **Motor6D from Right Arm** (`Sword`: C0 (0.05, −1.0, 0.01), `GaiasWrath`: C0 (0, −1.1, 0) rot (0, −90, 90), C1 (0.35, −0.75, 0)). With a Motor6D the walk clip can animate the weapon itself, which Gaia's Walk does (X −12.5° to 0.3°).
- **Clips** (`AnimSaves` KeyframeSequences only, no Animation ids, no script plays them; baked Linear):

| Rig | Clip | Length | Keyframes | Priority |
|---|---|---|---|---|
| SoulCarver | Idle | 3.0 s | 121 (40 fps) | Idle |
| SoulCarver | Walk | 1.333 s | 81 (60 fps) | Movement |
| Gaia's Wrath | Idle | 3.0 s | 121 | Idle |
| Gaia's Wrath | Walk | 1.333 s | 81 | Movement |

## How the weapons are built
- **SoulCarver:**
  - The `Sword` MeshPart is textured (`94013970954942`, Plastic, CanCollide/CanQuery/CanTouch all false).
  - **A second MeshPart, `Neon`, uses the same mesh with X squashed to 0.001** (Neon `#6581ff`). It is a flat glowing cross-section inside the blade, so you get a lit core and edge silhouette from one extra part.
- **Gaia's Wrath:** one MeshPart, Material **Wood**, Color `#000000`, RenderFidelity **Precise**. It has a full PBR SurfaceAppearance (Color, Normal, Roughness, Metalness), tinted by SA Color `#b3ffa6`.
- **Emitter volumes are invisible welded boxes** (T=1, no collide). SoulCarver has `top` (0.52 × 5.6 × 0.49 along the blade) and `btm` (0.52 × 2.76 × 1.55 at the hilt). Gaia has `axe` (0.90 × 1.73 × 2.45), `handle` (0.90 × 5.97 × 1.31) and `gem` (0.90 × 1.39 × 1.0). With `Shape=Box` each emitter fills its own region of the weapon.
- **Beams hang off nested Attachments** (`Attachment > beamamams > MAIN > 1..4`). Whether Roblox places an Attachment inside an Attachment relative to its parent is **not verified**. Test it before copying the pattern.

## Budget per weapon
| Weapon | ParticleEmitters | Beams | PointLights | Brightness (median) | Lifetime (typical) | Live particles (Rate × life) |
|---|---|---|---|---|---|---|
| SoulCarver | 17 | 5 | 2 | 1 | 1–2 s | about 200 |
| Gaia's Wrath | 29 | 17 | 6 | 0.3 | 2 s | about 165 |

The file totals (92 PE, 44 beams, 16 lights) are these numbers × 2 copies.

## SoulCarver layers (display scale; rig = × 0.75)
Shared values: FacingCamera, LightInfluence 0, ZOffset 3 (smoke at −1). **Palette:** blue `#3762ff` → `#84b5ff` → **gold `#ffdc82` / `#fbdb86`** → `#81b2ff` → `#3762ff` over life, so the blue particles flash gold at mid-life.

| Where | Layer | Texture | Flipbook | Rate | Life | Speed | Size | Transparency | LE / Br |
|---|---|---|---|---|---|---|---|---|---|
| Blade + hilt boxes | `4` soul flame | `16511093402` | Grid8x8 OneShot, TimeScale 0.4 | 14 / 8 | 1–2 | 0.49–0.98, spread 30 | 0.978 ± 0.293, Squash 0.1, Rot 180 | 1 → 0 @0.72 → 0.98 | 1 / 0.6 |
| Blade + hilt | `1` dark smoke | `12306745644` | Grid8x8 OneShot, ts 0.4 | 15 / 13 | 1–1.5 | 0.98–1.47 | 2.32 → 3.91 (± 0.39) | min 0.81 | **0** / 1, `#3762ff`, Z −1 |
| Blade + hilt | `2` veil | `11841348746` | Grid4x4 OneShot, ts 0.4 | 10 / 10 | 1–1.5 | 0.98–1.47 | 0.96 → 1.37, Squash −0.2 | min 0.09 | 1 / **0.01**, `#7baeff` |
| Blade + hilt | `4.5` haze | `110170832236629` | none | 20 / 10 | 1–2 | 0.49–0.98 | 1.96 ± 0.59 | min 0.855 | 1 / 0.7, `#3d6aff` |
| Sword volume | `1` core flicker | `115913466314441` | none | 3 | 0.2–0.4 | ~0 | 0 → 0.59 → 0 | 0 | 1 / 6 |
| Sword volume | `1.5` big soft glow | `110170832236629` | none | 3 | 0.3–0.6 | ~0 | 0 → 2.25 → 0 | 0 | 1 / **0.015** |
| Sword volume | `2` specks | `117136016778083` | none | 10 | 1–2 | 0.49–0.98, spread 30 | max 0.029 | 0 | 1 / 3 |
| Guard attachment | `out` sparks | `96193744320513` | Grid4x4 OneShot, ts 0.4 | 10 | 1–2 | 3.9–4.9, full spread, **Drag 3.5** | max 0.127 | 0 | 1 / 2, `#abd6ff → #3762ff` |
| Guard | `top` rising sparks | `96193744320513` | Grid4x4, ts 0.2 | 10 | 1–2 | 3.9–4.9, spread 10, Acc (0, 0, 0.29) | max 0.127 | 0 | 1 / 2, blue with 2 gold flashes |
| Guard, **LockedToPart** | `glare` | `93559306649303` | none | 2 | 2 | 0 | 2.45 | pulse (below) | 1 / 1, `#416aff` |
| Guard, locked | `glare2` | `82520136124245` | none | 2 | 2 | 0 | 3.91, Rot −25 | pulse | 1 / 0.3, `#7bb0ff` |
| Guard, locked | `glare4` | `109092514690122` | Grid4x4 OneShot, ts 0.4 | 2 | 2 | 0 | 0.39 → 3.42 | 0 → 1 | 1 / 2 |
| Guard, locked | `glow` | `74837398172309` | none | 3 | 2 | 0 | 0.31 → 0.68 | pulse | 1 / 1, `#85b6ff → #428aff` |

**Pulse curve** (the glares): Transparency `0:1, 0.19:0.69, 0.30:0.27, 0.48:0, 0.55:0.03, 0.68:0.27, 0.79:0.69, 1:1`. It is a bell, so with Rate 2 and Life 2 the guard glow "breathes" with no script.

**Beams (all texture `12278581364`, Stretch, TextureSpeed 0.5, LE 1, LI 1, Br 1):**
| Beam | Span | Width | Curve | Segments | Colour | Transparency | FaceCamera |
|---|---|---|---|---|---|---|---|
| `MAIN` 1→2, 2→3, 3→4 (a chain up the blade, 1.65–1.9 studs each, 5.1 total) | 3 links | 0.685 constant | **alternates −0.978 / +0.978 / −0.978** | 30 | `#78acff` with gold `#ffc26c` bands at 0.23–0.37 and 0.69–0.77 | 0, last link fades 0 → 1 | false |
| 2 wisps from the guard (1.6 and 2.5 studs) | | 0.29 → 0.98 / 0.69 | ±0.978 | 10 | `#c9e3ff → #78acff → #446eff → #416aff` | 0 → 1 along length | true |

The alternating curve sign turns 3 straight links into an S-wave energy line that runs up the blade, with gold "rune" bands scrolling at 0.5.

**Lights:** 2 at the guard, no shadows. `#5084ff` Br **12** Range **1** (hot core) and `#3877ff` Br **0.3** Range **2** (soft spill).

## Gaia's Wrath layers (display scale; rig = × 0.667)
**Palette:** greens `#17ff74 #1baf54 #3dff84 #72ff87 #9eff99 #22ff6c`, plus small warm accents: `#ffb682` axe glow, `#da572c` embers, `#ff6257` red specks, `#af3323` leaf glow, `#b62df1` purple leaf specks, and **blue `#599bff` specks on the axe**.

| Group | Layers (texture: key values) |
|---|---|
| **Axe-head glows** (LockedToPart, all Rate 2, Life 2, Speed 0) | `idk` `82520136124245` size 4.5, Br 2, `#9eff99`, Rot −30 · `glow.1` `110170832236629` 1.75→1.88, **LE 0**, `#22ff6c` · `glow.2` 0.43→0.6, `#ffb682`, Br 0.2 · `glow.3` `128155420706506` 1.12, Br 1 · `glow.4` `93559306649303` **Rate 80, Life 0.057**, size 1.88, T 0.9, Squash −1 (a constant flicker) · `glow.5` `106379455793964` Grid8x8 0.58→1.5, Br 0.01 · `glow.6` `84480977450301` Grid8x8 **VelocityPerpendicular** 0.525 · `glow.7` `6673021984` grey `#9c9c9c` 2.25, Br 0.03 |
| **Axe box** | `axe.1` smoke `12306745644` Grid8x8 OneShot, ts 0.5, Rate 15, Life 2, 1.7→3, T min 0.845, LE 0, Br 0.3, `#17ff74`, Z −1 · `axe.2` `79388589869302` 1.57, Br 0.1, falls (Acc 0, −0.15, 0.075) · `axe.3` / `axe.3.5` `96982024985822` specks 0.075 / 0.045, **Br 80** / 0.4, `#599bff`, RotSpeed ±40, falling · `axe.4` `117136016778083` specks 0.02, rising (Acc 0, 0.525, 0.05), spread 70 |
| **Handle box** | `handle.1` `88576269340950` 0.22→0.30→0, Br 5, life 0.6–1.3 · `handle.2` `115261483158962` 1.5, Squash 0.3, rising 0.45 · `handle.3` `73613964881357` Grid8x8 0.15 ± 0.1, **Br 333**, life 2–4 (white-hot pin points) · `handle.4` `89542622117050` red specks 0.1, Br 13 · `handle.5` = axe.4 at Rate 5 · `handle.6` `14660231220` Grid4x4 0.75, Rate 8 · `handle.7` embers `9143341648` Grid4x4 0.15→0, `#da572c`, LE 0.4, rising (0, 0.75, 0.375), spread 50 |
| **Gem box** | `gem.1` = axe.1 smoke at Rate 4 · `gem.2` 1.5, Br 0.05 · `gem.3` `89855641853500` 0.28→0.45→0.18, life 0.2–0.5, Br 3 · `gem.5` / `gem.6` motes `12160798454` / `14735002879`, Drag 1, **Acc (0, 2.25, 0.225)**, RotSpeed ±40, Br 0.01 / 14 · two **VelocityParallel** streaks `15783804541` (Grid4x4 1.09→1.88) and `129922860680208` (Squash 0.5→1.57) |
| **Leaf** | `79388589869302` red glow 0.975 (locked) · `96982024985822` purple specks, Br 8, falling |

**Beams (17):**
| Group | Count | Texture | Width | Curve (0 / 1) | Segments | LE / Br | Notes |
|---|---|---|---|---|---|---|---|
| Vines up the handle | 6 (3 strands × 2 links, about 1.6 + 2.3 studs) | `82166128669811` | 1.12 | −0.375 / 0.15, then 0.45 / 0.75 | 20 | **0** / 0.2 | `#5aff8e`, `#74ffa7`. Link 1 fades in, link 2 fades out, so a strand looks like one tapering vine |
| Gem front / back / middle | 8 | `82502536124113`, `10240434007`, `98638101596972`, `14248246434`, `74683040935161` | 1.5→0.75, 0.975→0.45, 1.5→2.25, 3 | 0.75 / 0 | 5 | 1 / **0.004–0.1** | TextureSpeed 0.07–0.1 (slow drift), about 4-stud span, FaceCamera false on front/back |
| Axe-edge fan | 3 (CENTER → 2, 3, 4, about 2.6–3.4 studs) | `96365508456313` | **0.525 → 6** | ±0.375 / −0.75 | 30 | 1 / 0.1–0.2 | Gradient `#69ffa7 → #a4ec7d → #fd3c57 → #ff3856`. A point opens into a 6-stud fan, so the edge burns green to red |

**Lights:** 6, no shadows. Two pairs at the handle ends: `#a1ffcd` Br 7 Range 1–1.5 and `#39ff95` Br 3 Range 1–1.5. The leaf has `#ffab73` Br **13** Range **0.4** and `#ff3752` Br 2 Range 0.8.

## The Spin scripts
```lua
--!strict  (SoulCarver; GaiasWrath is the same with math.rad(-45))
RunService.Heartbeat:Connect(function(dt) m:PivotTo(m:GetPivot() * CFrame.Angles(0, math.rad(45) * dt, 0)) end)
```
- They turn the display model **45°/s about Y** (8 s per turn), the two in opposite directions. It is frame-rate independent because the step is × dt.
- The script checks `PrimaryPart` exists, then rotates the pivot.
- Problems:
  - It is a `Script` with RunContext **Legacy**. In Workspace it runs on the **server** and replicates a CFrame change every frame for a cosmetic.
  - It never disconnects.
  - Nothing malicious: no require-by-id, no HTTP, no getfenv.

## Against the quality bar ([[Reference Breakdown - Pro Sword Slash Kits]])
| Bar rule | SoulGaia |
|---|---|
| Hit = everything Emitted in one frame, lifetimes do the timing | **Not covered.** No bursts, no Emit, nothing timed to animation |
| The swing belongs to the sword (effects on blade attachments) | **Yes.** Every layer lives on the weapon: blade and hilt boxes, guard, axe head, gem |
| Glow layers stay low (Brightness ≤ 2 for auras) | **Yes.** Median Br 1 (SoulCarver) and 0.3 (Gaia). Only pin-point specks go hot (Br 80, 333, 13, 14) |
| Pair saturated energy with grey/dark | **Yes.** LE 0 smoke under LE 1 glow (`1` smoke `#3762ff` LE 0, Z −1; `axe.1` LE 0; grey `glow.7`) |
| Fewer layers beat more (Haki: 17 for a whole moment) | **No for Gaia.** 29 PE + 17 beams for an idle. Low rates keep live particles near 165, but it is many emitters. SoulCarver's 17 is closer |
| Flipbook slash drawings | Flipbooks are used for flame, smoke and sparks (Grid8x8 OneShot at TimeScale 0.2–0.5, slowed down), not for slashes |

**Closest match is the Round 2 Aquatic aura** (Rate-driven, LockedToPart glows, low Brightness), not the slash kits. **Verdict:** a good reference for the weapon's equipped, idle or shop-display state. It has nothing for the attack itself.

## Techniques worth keeping
1. **Same mesh, one axis at 0.001, Neon** = a free glowing core and edge plane inside a blade.
2. **Invisible welded boxes per region** as emitter volumes, so each part of the weapon gets its own layers.
3. **Bell transparency curve + Rate 2 + Life 2 on LockedToPart glares** = a breathing glow with no script.
4. **Alternating CurveSize on a chain of beams** = an S-wave energy line along the blade. Colour bands in the gradient plus TextureSpeed make runes scroll.
5. **Mid-life colour flash** (blue → gold → blue in one ColorSequence) gives sparkle without more emitters.
6. **Point-to-fan beam** (Width 0.5 → 6) along an axe edge, with a green → red gradient.
7. **Light pairs:** a tiny bright light (Br 7–13, Range 0.4–1) plus a wider dim one (Br 0.3–3, Range 1.5–2). It only lights the weapon, never the room.
8. **20-keypoint smoothed curves** (attributes `SMOOTHSEQUENCE_*` from a sequence-smoothing plugin). 20 is the NumberSequence maximum.
9. `TimeScale 0.2–0.5` on flipbook layers slows the flame so it reads as "heavy", not "fire".

## How to use this in our games
- Use it as the **equipped / idle / shop layer** of a weapon. Build the hit separately to the slash-kit rules, and fire the hit layers from the same blade attachments.
- Start from SoulCarver's size (17 PE, 5 beams, 2 lights, about 200 live particles) as the upper limit for one equipped weapon. Gaia's 29 + 17 is the ceiling for a showcase or shop pedestal, not for many players at once.
- **Spin a display model on the client** (LocalScript, or RunContext Client), not with a server Heartbeat.
- **Author at the in-hand scale** with round numbers, then `ScaleTo` for display copies. ScaleTo carries the VFX with it.
- Check nested-Attachment beams in Studio before relying on them. Parenting each Attachment to a part is the safe default.
- Options for Vanta, not decisions: the palette pattern (one main hue + one contrast flash colour, such as blue + gold, or green + red/orange) and whether weapons get an idle aura at all.

**Back:** [[VFX Index]]
