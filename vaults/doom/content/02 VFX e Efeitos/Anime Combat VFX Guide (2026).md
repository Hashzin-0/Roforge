---
tags: [guide, vfx]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/resources/weapons-kit
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128
  - https://devforum.roblox.com/t/serious-punch-recreation-creation-overview-part-3/3630207
  - https://devforum.roblox.com/t/how-could-i-implement-drawn-impact-frames/2591414
  - https://devforum.roblox.com/t/can-i-create-subtractive-blending-with-beams/889244
  - "[[Reference Breakdown - Pro Sword Slash Kits]]"
  - "[[Reference Breakdown - Event VFX, Auras and Slash Packs]]"
  - "[[Reference Breakdown - Love Skill, Beam, Aura and Anime Character Packs]]"
  - "[[Hit Slash and Melee Impact Recipes]]"
  - "[[Aura and Magic Effect Recipes]]"
  - "[[VFX-Pack-Study]]"
  - "[[anime-vfx-study]]"
  - "[[VFX Systems]]"
---
# Anime Combat VFX Guide (2026)

This guide covers combat effects in the anime battlegrounds style: sword slashes, hit impacts, parries, charged abilities and body auras. It merges eight notes built from frame-by-frame clip studies and property dumps of pro and open-source VFX packs, then checks the engine rules against the 2026 docs. Most numbers here are **pack** values (measured in real effects) or **start** values (tuning points). Engine limits are in [[VFX Engine Guide (2026)]]. The studied packs are learning material only: copy values, never their textures, meshes, sounds or IDs, and never anime names or looks.

## 1. The core rules

1. **Wind-up is pose, not particles.** Keep anticipation quiet so the hit reads by contrast.
2. **The peak lasts 1–2 frames.** A big flat image, not a growing sphere.
3. **Break up at once.** The big shape splits into embers, ink and sparks that fly out and shrink.
4. **Air clears in 0.5 s.** Only ground marks (rings, cracks, scorch, smoke) linger, about 1 s.
5. **Fire all layers together.** Lifetimes (0.01–1.4 s) and size curves make the sequence, not staggered delays.
6. **Follow the blade.** Trails and sparks ride blade attachments. A fixed sprite stack reads as a disconnected flash.
7. **Two colours plus black and white.** All-bright effects look cheap. Black is a colour.
8. **Time to animation markers.** Each beat fires on a `KeyframeMarker` of the clip.

## 2. Timing (measured at 30 fps)

| Move | Wind-up | Peak | Fade |
|---|---|---|---|
| Fire punch | 0.30 s pose only | full-screen burst, **one frame** (0.33→0.37 s) | gone by 0.50 s, sparks + floor ring left |
| Fire slash | pose only | 1 frame, fills ~60% of screen | ember clumps +0.13 s, embers +0.27 s, clean +0.5 s |
| Red slash string | 2 small arcs 0.10–0.15 s | stars 0.25–0.30 s, biggest arc 0.50 s | 4 beats in 0.75 s, ink drifts |
| Ultimate explosion | **1.3 s charge** | soft fireball 1.4 s, hard spiky blast 1.5 s | crater decal + smoke ~1 s |

| Layer | Start duration |
|---|---|
| Impact frame (flat star) | **0.005–0.06 s** |
| Contact flash | 0.04–0.08 s |
| Sparks | 0.15–0.30 s |
| Trail segment | 0.10–0.35 s |
| Smoke / dust | 0.30–0.70 s |
| Screen darken | 1–3 frames |
| Hit-stop | 0.03–0.08 s |

## 3. One hit: the layer stack

| Layer | Life (s) | Count | Key values | ZOffset |
|---|---|---|---|---|
| Impact frame | 0.005–0.06 | 1–2 | Speed 0.001, Rotation −360..360, Size 0→16–22, LightEmission 1, Brightness 10–100 | +10 |
| Hit ring | 0.05–0.2 | 1–2 | Size 0→max→half, `LockedToPart` to follow the target | +1 |
| Slash sprites | 0.05–0.3 | 1 each, 3–5 textures | `VelocityPerpendicular`, Grid4x4 OneShot | +1 |
| Sparks | 0.2–0.7 | 20–24 | Size 0.05–0.08, Speed 15–30, Drag 5, Accel (0,−10,0), LE 0.5–0.7, **Br 120–130** | +3 |
| Streak sparks | 0.3–1.9 | 50–70 | `VelocityParallel`, Squash curve | +3 |
| Needle star | 0.05 | 1 | flash texture squashed into a long thin needle | +3 |
| Smoke puffs | 0.4–1.4 | 1–15 | Grid4x4 OneShot, Size 0→6–13 ease-out, dark `#545454` LE 0 behind | −0.05 to −3 |
| Debris / rocks | 0.5–1.7 | 10–35 | Speed 40–100, Drag 3–7, Accel Y −31, LE 0, Br 0.2–0.5 | 0 |
| Shock rings | 0.3–2 | 1–10 | flat, Size 0→20–50 ease-out | +4 |

Pro kits use **20–30 layers** for a showpiece hit. A competitive game hit should stay at **3–5 layers, 1–10 particles each, 0.1–0.3 s**, at the blade tip's contact point. 17 layers carried a whole "Haki" moment.

### Minimum contact spark (start)

| Layer | Values |
|---|---|
| Star | `sparkles_main.dds`, `Rate 0`, `Emit(1)`, life 0.04–0.08 s, Brightness 2, warm white |
| Streaks | `SquareParticle.png`, `VelocityParallel`, Squash 3, `Emit(3)`, Speed 14–22, life 0.15–0.30, Drag 4–6, Accel (0,−30,0), Spread (85,85), LE 1, gold→orange |

Put both on one impact Attachment aimed from the hit normal. Roblox's weapons kit defaults to **3 hit particles** and aligns marks to the surface normal. [Weapons kit](https://create.roblox.com/docs/resources/weapons-kit)

## 4. Sword slash: three ways

| Method | How | Good for | Cost / risk |
|---|---|---|---|
| **A. Flipbook sprite stack** | 8–10 slash sprites, `VelocityPerpendicular`, Speed 0.001, Grid4x4 OneShot, life 0.3, Size 10–17.5 constant, Rotation fanned 90–240°, RotSpeed −180 to −360 | Big anime showpiece arcs | Does not follow the real blade |
| **B. Blade trails** | Trail between hilt-side and tip attachments, on only during active frames, life 0.1–0.25 | Fast M1 strings; always on the blade | Edge-on cuts show as a thin line |
| **C. Smear on the measured arc** | Fit the tip path (SwingStart→SwingEnd) to a plane and circle; each frame, turn a 4×4 smear sheet so its head sits on the blade angle and the tail length matches the angle swept | Accurate and readable | Most code; needs per-clip arc data |

Add a **camera-facing edge line** on the tip path to any method, so the cut reads edge-on (width 0.2, life 0.15).

**Swept beam crescent (on top of A):** holder with attachments ±11.9 studs, `CurveSize0 = CurveSize1 = 15.8`, `FaceCamera`, Segments 40–50. Tween `Width0` 30→0 and `Width1` 0 over **0.225–0.25 s Linear**, while rotating the holder **−175° about Y in 0.18–0.25 s**. Stack 3–5 beams on tilted pairs; band with Transparency `0:1, 0.19:1, 0.34:0, 0.71:0, 0.73:1` for rims.

**Slash sprite colour:** paint white/grey/black value bands into the texture, tint with one `Color`, keep LE **0** with Brightness 1–30 for a hard cel look. One glow layer at LE 1, Transparency 0.93, Br 20. Colour over life: 3-hue gradient (violet `#7b70f8` → blue `#5586c6` → cream `#fddf9e`) or one dark tint pushed with Brightness 10–30.

**Trail stack per blade (pack):** a full-width trail (6.4–8 studs), an offset half trail (4 studs), two 1-stud rim trails. `TextureMode Stretch`, `WidthScale [0:1, 0.792:0.562, 1:0]`, LE 0, LI 0, Br 15–20. Pair one white and one black trail.

**Fixes found in testing:** sample the arc between frames from the grip CFrame in root space (`lastRel:Lerp(rel, a)`), up to 6 sub-points a frame, or the arc goes angular (tips move 4–7 studs per frame). Peak live beams: 99 with ribbons, 36 with the smear sprite.

## 5. Screen and body reaction

| Beat | Values |
|---|---|
| Impact frame (screen) | ColorCorrection: one frame 0.02 s, then a second 0.04 s. Brightness down, Contrast and Saturation up, snap back. |
| Inverted frame | 1 frame pure black-and-white for ultimates |
| Hand-drawn impact frame | Full-screen ImageLabel or flipbook fired by script on the hit event [DevForum](https://devforum.roblox.com/t/how-could-i-implement-drawn-impact-frames/2591414) |
| Target Highlight | `FillTransparency` → 0.4–0.6 and back, Circular InOut, 0.2–0.3 s |
| Hit-stop | Freeze both rigs' tracks (speed 0) 0.06 s on parry, 0.03 s on guard; each client pauses only its own character |
| Camera | 0.1 s shake + 2–4° FOV punch (dash/impact up to +3–8, ease back 0.2–0.4 s). Respect `GuiService.ReducedMotionEnabled`. |
| Ground | Neon swirl mesh at Transparency 0.97 grows 0→(34,7,34) over 0.3–0.5 s Quad Out while spinning 45–180°; plus a ring, crack or scorch decal |
| Weapon wind-up | Blade beams widen over 0.25 s at the wind-up frame, switch off on the slash |
| Light | Short PointLight on metal hits only: Br 1.6–8, Range 5–14, 0.08–0.2 s |
| Sound | Hit, whoosh and bass on the peak frame |

Highlights cap at **255 per client** and disabled ones still count. Reuse one per character. [Highlight](https://create.roblox.com/docs/reference/engine/classes/Highlight)

## 6. Colour tricks

- **Glow + dark twin.** Same texture twice: LE 1 on top, an LE 0 (Br 0 for pure black) copy just behind at lower ZOffset. Found in 6 of 10 kits. Reads on bright skies.
- **Negative LightEmission ink.** Packs use LE −0.2 to −5 (one kit to −40) with Brightness 10–30 and a dark hue (`#c11518`, `#9a0f11`, `#440003`). It gives deep, solid colour. **Not in the docs** (a 2020 forum post reports it works on particles, not Beams). Test it on your target devices. [DevForum](https://devforum.roblox.com/t/can-i-create-subtractive-blending-with-beams/889244)
- **Brightness drives colour.** `LightInfluence 0` on all energy; Brightness only applies at LI 0. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)
- **Flicker inside one life.** Gradient dark → bright → dark → bright makes a wisp blink once.
- **Transparency keys above 1** (e.g. `1.5 → 0.5 → 1.5` at 0 / 0.5 / 0.75) give a late, short pop. Set by script; Studio's editor clamps to 0–1. Docs do not define values over 1.
- **Palettes seen:** red + black ink; orange-yellow fire, white core; cyan + purple; green + black + white; blue + white.

## 7. Charged ability (charge → crackle → blast)

| Time | Stage | What |
|---|---|---|
| 0 s | Charge (1.3 s) | Disc-shape ring emitters, `Speed −9.3` (tangent), LockedToPart, ZOffset 8.5–11; inward rings Speed −48.9, Size 0→19–29, Drag 15 |
| 0.1 s | Crackle (1.3 s) | Lightning Grid8x8 OneShot, Br 50, size blinks 0→12.6→1.4→9.7→0; pink + black spark and ring twins |
| 1.7 s | Blast | 0.01–0.165 s impact plates (one at LE −4), flash Squash −2→3 over 0.2 s, rings, crescents, black shock ring, goo, purple + black smoke, scene-lit grey dust (LI 0.4–0.9, TimeScale 0.3–0.85) |

Fire the stages from markers or `EmitDelay`. Inside each stage, fire everything at once. **Cost warning:** the studied ring ran ~4,300 particles/s; cut ring parts from 17 to 6–8 or Rate to a third. The docs cap each emitter at 400/s (100 on mobile). [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters)

Simple version (start): charge 0.4–0.8 s of slow inward particles (`ShapeInOut = Inward`), release with one `Emit()` flash + small outward set, stop charge particles on release.

## 8. Parry and guard

| | Parry | Guard |
|---|---|---|
| Where | point on the defender's blade nearest the hit, clamped 30–90% of blade | same |
| Direction | back at the attacker ±72° | up the blade ±40° |
| Flash | white-hot star 3.4–5.2 studs, 0.07–0.1 s | amber glow 0.05 s |
| Sparks | Core 10 (60–95 st/s, 0.05–0.09 s), Burst 34 white→orange→dark red (32–68, 0.12–0.3 s), Embers 20 (0.3–0.6 s) | Slide 14 gold (6–13, Drag 5), Grit 8 |
| Light | PointLight 6–8, range 10–14, 0.16–0.2 s | 1.6–5, range 5–9 |
| Screen | ColorCorrection +0.08 bright, +0.12 contrast, −0.08 sat, back in 0.2 s | camera kick 0.15 |

Streak sparks get each their own colour, speed and gravity for depth (white-hot, steel blue, gold, crimson heavy). Remove the holder after 1.2 s.

## 9. Body aura

| Type | Recipe |
|---|---|
| Low-cost cosmetic (start) | 2 emitters (torso, feet), Rate 4, Life 0.8, Speed 0.8–1.5, Spread 18, LE 0.35, LI 0.5, Size 0.12→0.22→0.06, Transparency 0.15→0.35→1 ≈ 6–7 alive |
| Flicker aura (pack) | ~16 layers, ~170 particles/s total, all lives ≤ 1.2 s (median 0.47), 11/16 at LE −0.22 to −2.4 with Br 4–85, motifs rise (Accel Y +45), specks fall (−40), double-pulse sizes `0→5.1→0→4.6→0` |
| Power-up aura (pack) | 25 rate-driven layers, all lives ≤ 0.9 s; dark copy LE 0 at ZOffset 0.8 + glow copy LE 1 at ZOffset 1; speed lines at Br 0 (draw black); outline-only Highlight (Fill 1, Outline 0, AlwaysOnTop) |
| Flame aura (pack) | `VelocityParallel` flames, Accel Y 150–475, Size `0, 0.1:0, 0.39:4.8, 0.9:0` (spawns late), TimeScale 0.5, VelocityInheritance 1 |

Use `LockedToPart` so the aura moves with the body. Start only after the server confirms the state. On stop or death: `Enabled = false`, let particles expire, then clean up. With Reduced Motion on, swap orbit and spin for a static colour cue. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## 10. Build effects as data

Store each effect as a model of attachments and emitters. Put attributes on each emitter and play them with one runner.

| Attribute | Meaning |
|---|---|
| `EmitCount` | particles per `Emit()`; 0 = rate only |
| `EmitDelay` | seconds before firing (missing = 0) |
| `EmitDuration` | if > 0, keep `Enabled` on this long |
| `TimeScale_Start/_End/_Duration` | optional slow-motion ramp |

```lua
local function play(fx: Instance)
	for _, e in fx:GetDescendants() do
		if not e:IsA("ParticleEmitter") then continue end
		task.delay(e:GetAttribute("EmitDelay") or 0, function()
			local n = e:GetAttribute("EmitCount") or 0
			if n > 0 then e:Emit(n) end
			local dur = e:GetAttribute("EmitDuration") or 0
			if dur > 0 then
				e.Enabled = true
				task.delay(dur, function() e.Enabled = false end)
			end
		end)
	end
end
```

Clone, `PivotTo` the hit CFrame, play, and remove after the longest `delay + Lifetime.Max + 0.5`. Run on clients; the server only confirms the hit. Never let the effect decide damage.

## 11. Textures

- Hand-drawn: tapered crescents, spiky starbursts, ink splats, clumpy flames.
- Big arcs can be thin crescent MeshParts with a texture, tweened in scale and rotation.
- Make your own sheets. Grid4x4 OneShot is the default; custom rectangular sheets are allowed since Oct 2025 (see [[VFX Engine Guide (2026)]]).
- A fresh upload can show blank on first use, and a Beam shows solid white until loaded. Preload all FX textures at start.
- **Moderation:** a blood-heavy texture drew a Terms of Use warning on a test account. Use mist, sparks or dust for flesh hits.

## Self-check before showing anyone

- Peak in 1–2 frames, wind-up quiet?
- At least 4 layer types (impact frame, shape, sparks, ground)?
- Dark or ink layer present; reads on bright sky and dark floor?
- Air clear by 0.5 s (ultimates excepted)?
- Follows the blade and fires on markers?
- Under 400/s per emitter, and fine with 6 players casting at once?

## What changed / what's new in 2025-2026

- **Custom flipbook layouts** (Oct 2025): rectangular, non-power-of-two slash sheets, 1–64 columns and rows. A long crescent no longer wastes a square cell. Old emitters may start animating; review them. [Announcement](https://devforum.roblox.com/t/client-beta-optimize-your-particle-animations-with-custom-flipbook-layouts/4005128)
- **Mesh flipbooks** shown in a 2025 community breakdown: swap a mesh texture each step (60 fps over 1 s) with frames preloaded in Workspace. Useful for big mesh slashes. [DevForum](https://devforum.roblox.com/t/serious-punch-recreation-creation-overview-part-3/3630207)
- **Unified Lighting** (Jul 2025) changes how hit PointLights look; test flashes in both `LightingStyle` values. See [[VFX Engine Guide (2026)]].
- No new combat-specific VFX API was found for 2025-2026. The anime look still comes from flipbooks, layering and screen effects.

## Where the older notes disagreed

- **Many layers vs few.** The pro kits say 20–30 layers per hit; the rebuild lessons say 3–5. **Both:** 20–30 for showcase ultimates, 3–5 for repeated M1 hits in a crowd.
- **Slash as sprite vs trail.** One note said never draw the arc with a Trail; a later lesson said the swing belongs to the blade. **The later lesson wins for gameplay:** the arc must follow the real blade (method B or C). Sprite stacks suit set-piece moves.
- **Aura brightness.** One note said keep aura glow at Br ≤ 2. Later packs run Br 4–85 because most layers are negative-LE ink, not glow. **Rule:** keep additive (LE ≥ 0.5) layers dim; ink layers can run bright.
- **Slash sprite Speed** 0 vs 0.001: use **0.001** so the sprite has a facing.
- **Squash for streaks.** Notes used −1.6 and +1 to +3. The docs say positive = thinner and taller. Pick the sign that stretches your texture along motion, then check in Studio.
- **Style.** One project used realistic soulslike rules (no neon, dust and grit only). That is a per-game style, not a rule for anime combat.

## Go deeper

- [[Reference Breakdown - Pro Sword Slash Kits]]
- [[Reference Breakdown - Event VFX, Auras and Slash Packs]]
- [[Reference Breakdown - Love Skill, Beam, Aura and Anime Character Packs]]
- [[Hit Slash and Melee Impact Recipes]]
- [[Aura and Magic Effect Recipes]]
- [[VFX-Pack-Study]]
- [[anime-vfx-study]]
- [[VFX Systems]]
- [[VFX Engine Guide (2026)]]
