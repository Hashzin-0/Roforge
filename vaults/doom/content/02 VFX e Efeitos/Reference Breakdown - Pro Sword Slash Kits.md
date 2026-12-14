---
tags: [vfx, slash, sword, reference, breakdown]
updated: 2026-11-01
sources: [windBreathingSlashOS.rbxm, glassComboOS.rbxm, chidoriOS.rbxm, auraOS1.rbxm (Vanta's reference files, open-source learning kits)]
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Reference Breakdown - Pro Sword Slash Kits

Vanta sent these as the quality bar for a sword slash. They were read with Lune (`VFX/Reference Dumps/dump-rbxm-effects.luau`), and the raw layer dumps are in `VFX/Reference Dumps/`. The open-source kits are for **learning only**; don't reuse their textures or ship them. The same artist made the wind slash and the glass combo, and both use one system.

## The system (what makes it look pro)
1. **Fire everything in one frame.** One script line per hit: `for each ParticleEmitter: Emit(EmitCount attribute)`. Nothing is staggered by delays. The sequence you see comes from **different lifetimes** (0.03–1.4 s) and **size curves**.
2. **The slash is flipbook sprites, not a trail.** About 8–10 slash layers, all `VelocityPerpendicular`, `Speed` ≈ 0.001 (it gives the sprite a facing), `FlipbookLayout = Grid4x4`, `FlipbookMode = OneShot`, `Lifetime = 0.3`. Each is a different slash drawing ("Layered Slash whitegreyblack", "Grey Slash", "Shaded Slash", "Slash28", "Jagged Slash", "Small Slash", "Glowing Slash").
   - **Size 10–17.5 studs** and constant over life; the flipbook animates the shape.
   - **Each layer is at a different `Rotation`** (90, 120, 135, 140, 150, 160, 180, 200, 240) with **`RotSpeed` −180 to −360**, and some at +800. The spinning sprite sweeps the arc. Fanned rotations make it a thick, layered crescent.
   - **Transparency** `0:1, 0.2:0, 0.7:0, 1:1` (glass), or `0:0, 0.5:0, 1:1` (wind).
   - **Values are layered** inside each texture (white / grey / black bands), so one Color tints them all. LightEmission is mostly **0** with **Brightness 1–30**, which gives a hard cel look. One or two layers run at LightEmission 1 as glow (the Glowing Slash sits at Transparency 0.93, Brightness 20).
   - **Colour comes from a 3-hue gradient over life** (glass: violet `#7b70f8` → blue `#5586c6` → cream `#fddf9e`), or from a single dark tint driven hard with Brightness (wind: `#2d5825` at Brightness 10–30).
3. **A curved Beam crescent sweep on top.** A `beamSlash` attachment holds pairs of attachments at ±11.9 studs, with `CurveSize0 = CurveSize1 = 15.8` (glass −14.9). That draws a half-circle arc, with `FaceCamera`, `Segments` 40–50.
   - **Script:** set `Width0`/`Width1` from attributes (Width0 30, Width1 0, ×3 multiplier in wind), then tween both to **0 over 0.225–0.25 s** (Linear). At the same time, rotate `beamSlash` **−175° about Y over 0.18–0.25 s**. Wind does that sweep twice in a row.
   - **Stacked beams:** 3–5 beams on slightly tilted attachment pairs, giving a thick core plus thin offset arcs. Transparency gradients along the beam band it (`0:1, 0.19:1, 0.34:0, 0.71:0, 0.73:1`) to make rims.
4. **Impact flash:** `Star` sprites of `Size 0 → 16–22` in **0.03–0.06 s**, Brightness 10, **ZOffset 10** (always on top), LightEmission 1. A big soft "Blurred Spec" glow 18 studs across lasts 0.6 s at Transparency 0.85–1.
5. **Debris and specks fly out** (Speed 40–100, Drag 3–7, Acceleration −31 Y): rocks (LightEmission 0, Brightness 0.2), shards (glass), leaves/grass (wind), ember specs.
6. **Smoke** is flipbook puffs (`Grid4x4` OneShot), FacingCamera, size grows 0 → 6–13 over 0.4–0.7 s on an ease-out curve. White puffs at LightEmission 1 / Brightness 0.001–0.05 are a faint veil; dark grey `#545454` puffs at LightEmission 0 sit behind at ZOffset −0.05.
7. **Ground swirl:** a Neon wind-swirl **mesh** at Transparency 0.97 grows `0 → (34,7,34)` over 0.3–0.5 s (Quad Out) while rotating 45–180° about Y, then fades out.
8. **The target reacts:** a `Highlight` on the dummy tweens `FillTransparency → 0.4–0.6` and back (Circular InOut, reverses, 0.2–0.3 s).
9. **The sword glows first:** at the wind-up frame (frame 2), beams on the katana tween their width up over 0.25 s. At the slash frame they switch off. Combo body trails switch on for the dash.
10. **It's timed to animation frames:** the scripts are labelled "Frame 40 / Frame 52 / Frame 89". Each beat fires on a keyframe marker of the attack animation.

## Rules to copy
- Use the flipbook slash plus rotation spread plus RotSpeed for the arc. Don't draw the arc with a Trail.
- Give each hit about **20–30 layers**, all emitted together, with lifetimes doing the timing.
- Keep the impact flash on top (ZOffset 10) and short (0.03–0.06 s).
- Pair saturated energy with grey/dark smoke and rocks.
- Make the target react (Highlight) and the ground react (swirl mesh).

## Round 2 references (auras, Haki, StarProjectiles)
Dumps: `Reference Dumps/MEGA_AURA_PACK.txt`, `Aquatic_Aura.txt`, `Conquerors_Haki_VFX.txt`, `arise_ye.txt`, `StarProjectiles.txt`.

| Kit | Layers | Median life | Median brightness | Notes |
|---|---|---|---|---|
| Aquatic aura | 19 PE + 80 beams | 2.0 s | **0.25** | All `LockedToPart`, all LightEmission 1, 17/19 flipbooks, Rate-driven (not bursts). Scrolling beams carry the shape. |
| MEGA aura pack | 605 PE / 115 beams over many auras | 1.0 s | 10 | Mostly flipbooks (433), 382 locked to parts, burst EmitCount median 9 |
| Conquerors Haki | **17** | 0.45 s | 15 | One burst each (EmitCount 1), mostly LightEmission 0, 9 VelocityPerpendicular flat rings |
| StarProjectiles (full combat kit) | — | — | — | A client `Replicator` with modules: `Effects` (clone template, `Emit(EmitCount)` after `EmitDelay`, Debris), `ImpactFrame` (two ColorCorrection frames: 0.02 s then 0.04 s), `ColorFade`, `Highlight`, `CamShake`, FastCast for projectiles |

**Lessons (Vanta's verdict on the first rebuild: "cheap, too many things, doesn't follow the sword"):**
1. **The swing belongs to the sword.** Trails on blade attachments (hilt→tip), and embers and sparks emitted from blade attachments only while swinging. The arc then traces the real blade path. A fixed-position slash sprite stack reads as a disconnected flash.
2. **Keep the hit small and punctual.** 3–5 layers, 1–10 particles each, about 0.1–0.3 s, placed at the blade tip's contact point. Add the screen beat: a 2-frame ColorCorrection impact frame plus a target Highlight.
3. **Fewer layers beat more.** Haki does a whole moment in 17 layers. Glow layers stay low (Brightness ≤ 2 for auras).

Current build (2026-11-01): `workspace.PreviewKatana.Pivot` holds Edge, Wisp and Shadow trails plus Embers/TipSparks; `ReplicatedStorage.VFX.KatanaHit` holds Star, Glow, Sparks and Dark plus a light; `Lighting.HitPunch` is the impact frame. 

**Back:** [[VFX Index]]
