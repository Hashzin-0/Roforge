---
tags: [vfx, aura, ability, event, character, animation, reference, breakdown]
updated: 2026-11-01
sources: [LoveSkill.rbxm, Love%20Aura.rbxm, goku beam.rbxm, Lucky Block Effect by arnavdabest (1).rbxl, Cyber Event By NovaStormX.rbxm, Gojo_Past.rbxm, Gojo_shibuya (1).rbxm, Higuruma.rbxm, Nobara.rbxm, Megumi.rbxm, ASMR%20Pack.rbxm]
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]
# Reference Breakdown - Love Skill, Beam, Aura and Anime Character Packs

Eleven files from Vanta's Downloads, read with Lune. Raw dumps: the pack dump folder and `scripts/`. Full emitter dumps (every emitter, not only the first 40, with attributes) were made by a probe script into `love.txt`, `aura.txt`, `cyber.txt`, `gojop.txt`, `gojos.txt` and `goku.txt` in the same folder.

This extends [[Reference Breakdown - Pro Sword Slash Kits]] (Vanta's bar) and [[Reference Breakdown - Event VFX, Auras and Slash Packs]]. It doesn't repeat them. New here: a **staged charge-and-blast ability**, an **always-on body aura**, a **tween-only reward reveal**, a **map-swap event built from beams**, anime avatar builds, and baked anime animations.

> [!warning] Rights and security, read first
> - **The anime IP can't be used.** Gojo, Higuruma, Nobara and Megumi (Jujutsu Kaisen) and the goku beam (Dragon Ball) are licensed characters. Their names, looks, outfits and move names can't go in Vanta's games. Only the techniques are useful.
> - **Cyber Event is ripped from a live game.** Its one script starts with `Saved by UniversalSynSaveInstance` (an exploit save tool) and `Decompiled with Konstant V2.1`. Study the recipe only. Never ship its map, meshes or texture ids.
> - Every texture, mesh, clothing and sound id below belongs to someone else. Copy the **values**, never the ids. Make our own textures ([[VFX Texture Creation for Roblox Effects]]).
> - Duplicates: `Megumi (1).rbxm` and `Megumi.rbxm` are byte-identical (md5 `dd914c92…`). `Gojo_shibuya.rbxm` and `Gojo_shibuya (1).rbxm` are byte-identical (md5 `7f4d95b5…`).

## Security verdict per file
| File | Scripts | What they do | Verdict |
|---|---|---|---|
| goku_beam | 0 | — | Clean. An R6 dummy plus one KeyframeSequence. DBZ IP. |
| LoveSkill | 0 | — | Clean. 292 emitters on an R6 dummy, all `Enabled = false`, driven by attributes. Needs an emit runner we write. |
| Love Aura | 0 | — | Clean. An avatar (`HazuDev`) with 16 always-on emitters on the HumanoidRootPart. |
| Lucky Block Effect | 68 | 61 are the open-source Fusion 0.2.0 library plus a custom ProximityPrompt UI. The rest: `LuckyBlockService` (the effect), `LuckyBlockClient`, `CollisionSetup`, and the open-source CameraShaker. | No backdoor. The dumper's `require(... .Value)` flag on Fusion is a false positive. **Logic flaw:** the roll and the reward are picked on the client, with no server check. Fine for a visual demo, unsafe for real rewards. `CollisionSetup` turns off player-to-player collision for the whole game, a hidden side effect. |
| Cyber Event | 1 (decompiled) | An event module: map clone, Atmosphere and Sky swap, recolours, tag-based hide/show, a beacon animation on a remote. It needs missing packages (Trove, Net, Observers, EffectController), and one function failed to decompile (`KONSTANTERROR`). | **Ripped and decompiled.** Highest risk. Study only. |
| Gojo_Past | 0 | — | Clean. 3 R6 rigs, each carrying the same 20 KeyframeSequences (60 total). JJK IP. |
| Gojo_shibuya (1) | 0 | — | Clean. 1 R6 rig with 15 KeyframeSequences. JJK IP. |
| Higuruma / Nobara / Megumi | 0 | — | Clean. R6 avatar models. JJK IP. |
| ASMR Pack | 11 | Squishy toys (Needoh, Butter) with Touched press tweens; Bubble and Keyboard grids built at runtime; a thumbnail-camera self-delete script. | No backdoor. Hardcoded third-party sound ids. Runs tweens on the server (they replicate choppily). Its touch counting double-counts limbs (see section 6). |

## 1. The emit-attribute convention
LoveSkill, Cyber and the earlier event packs all use the same attribute names. No runner script ships with any of them, so the meanings are inferred from the values.

| Attribute | Seen in | Values here | Meaning |
|---|---|---|---|
| `EmitCount` | LoveSkill 292/292, Cyber beacon | 0–100 | Particles per `:Emit()`. **0 means "no burst, Rate only".** |
| `EmitDelay` | LoveSkill 123 of 292, Cyber | 0, 0.1, 1.7 | Seconds before the layer fires. **Missing means 0.** 169 LoveSkill emitters have no EmitDelay at all. |
| `EmitDuration` | LoveSkill, Cyber | 0, 0.1, 0.15, 1.3, 2 | If > 0, turn `Enabled` on for this many seconds, so `Rate` keeps emitting. |
| `TimeScale_Start/_End/_Duration` | LoveSkill 20 layers | 1 → 1 over 0.1 | Tween `TimeScale`. Shipped as a hold (Start = End), like the Events pack. |
| `EmitType=attribute` | LoveSkill 5 layers | — | A grouping tag for the runner. |
| `BaseEmitCount`, `BaseRate` | Cyber beacon 6 layers | 0.675 / 2.7, 14.18 / 35.1 | Probably the values before a quality or scale multiplier. They match on both map sizes, so the meaning isn't proven. |

**Our own runner (written from the convention, not copied):**
```lua
-- fx: a cloned effect model. Fires every emitter by its attributes.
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

## 2. LoveSkill: a charge-then-blast ability (292 emitters)
**Layout.** An R6 dummy `Love`. A transparent 2.15-stud cube `LoveSkill` sits 0.84 studs below the HRP. It holds:
- **17 `Debris` parts** (1.72 × 0.52 × 0.86) in a ring of **radius 9.1 studs**, 1 stud below the cube, each yawed to face outward in 22.5° steps. `Debris65` and `Debris90` sit on the same spot (an author slip). Each part carries the same **12 emitters** (204 total).
- 4 loose emitters on the cube (`15`, `16`, `18`, `19`).
- Attachments: `Attachment` at (2.77, 0.81, 0), out to one side at hand height; `VFX2` at +0.81 (chest); `VFX2.Attachment` at +7.06 (over the head); `VFX` at −1.37 (near the floor); `VFX.Crescents` at +0.31 above that.

**Timeline (from EmitDelay):**

| Time | Stage | Emitters | Where | What it is |
|---|---|---|---|---|
| 0 s | Charge | 204 ring + 4 loose + 2 glows + 2 hearts + 1 star | ring, cube, hand, over head | Dark-pink vortex wall for 1.3 s, sparks pulled inward, a hand glow for 2 s, a heart icon over the head for 1.82 s |
| 0.1 s | Crackle | 15 | chest | A burst (273 particles) plus 1.3 s of Rate (~1,070/s): lightning, sparks, rings, rocks |
| 1.7 s | Blast | 64 | floor | One burst, 829 particles: flash, shock rings, crescents, smoke, dust, sparks, rocks, pink goo |

### Stage A: the vortex ring (12 emitters × 17 parts)
Shared settings: `Shape = Disc`, `EmissionDirection = Left`, **Speed −9.3** (negative, so the particles run along the ring's tangent), `Acceleration (9.96, 24.12, −24.6)` (up and sideways, in world space, so the vortex leans), `SpreadAngle` 18–43, `VelocityParallel`, `LockedToPart = true`, LightInfluence 0, constant Size, `EmitCount 1`, `EmitDuration 1.3`.

| Layer (name) | Texture | Color | Size | Transparency | Life | Rate | LE | Br | ZOffset | Squash | Flipbook |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 11613913346 | 13390196434 | `#31230f → #36212e → #ef98d5 → #31230f → #b86fac` | 1.4 | `0:1, 0.3:0.985, 0.5:0.38, 1:1` | 0.60 | 9.8 | 0.5 | 32.7 | 8.9 | −0.37 | Grid4x4 Loop 26.5 fps, random start |
| Cloud | 105900768863906 | `#642551 → #793379 → #8c3f8c` | 2.59 | `0:1, 0.5:0.475, 1:1` | 0.73 | 9.1 | **−0.9** | 12.7 | 8.7 | −0.7 | — |
| New Project | 87160246794036 | `#31230f → #793379 → #f8b7f8` | 1.18 | `0:1.5, 0.5:0.5, 0.75:1.5, 1:1.5` | 0.70 | 11.9 | 0.11 | **128** | 9 | 0.11 | — |
| download_29 | 87834277333031 | `#31230f → #793379 → #8c3f8c` | 2.71 | `0:1.5, 0.5:0.77, 0.75:1.5` | 0.70 | 14.3 | **2** | 103 | 8.7 | 0.11 | — |
| lightning spark sheet | 9732664178 | same | 2.07 | same | 0.70 | 22.5 | 0.32 | 24.6 | 10 | −0.2 | Grid4x4 OneShot, Rotation 80 |
| realistic_clouds | 14006773822 | `#31230f → #a05489 → #31230f → #a14f93` | 3.15 | `0:1.5, 0.5:0.5, 0.75:1.5` | 0.70 | 13.3 | −0.25 | 14.4 | 8.6 | −0.29 | Grid4x4 OneShot |
| Smoll | 87970239798298 | `#31230f → #f3b8f8 → #31230f → #e2e2e2` | 3.63 | same | 0.70 | 14.3 | 1.11 | 128 | 8.8 | −0.4 | — |
| bg-clouds | 619393574 | `#31230f → #bd74a7 → #e2e2e2` | 2.07 | `0:1.03, 0.5:0.986, 1:1.03` (barely visible) | 0.73 | **67** | −0.8 | 12.7 | 8.7 | −0.59 | — |
| image (57) | 16511790647 | 6-stop dark→pink→cream | 1.18 | `0:1.01, 0.5:0.91, 1:1.01` | 0.76 | 29 | 1.11 | 23 | **11** | 0.9 | Grid8x8 OneShot |
| Cloud (2nd) | 8187308218 | `#642551 → #793379 → #8c3f8c` | 1.66 | `0:1, 0.5:0.42, 1:1` | 0.51 | 31.9 | −0.7 | 11.2 | 8.5 | −0.3 | — |
| fog flipbook | 89816655384560 | `#5f2564 → #673784 → #703f8c` | 2.33 | `0:1, 0.5:0.42, 1:1` | 0.65 | 17.8 | −0.7 | 10.2 | 8.83 | −0.7 | Grid4x4 OneShot |
| Debrisflock | 18450596124 | `#31230f → #f7ace0 → #31230f → #f6a5e9` | 1.18 | `0:1.5, 0.5:0.5, 0.75:1.5` | 0.55 | 12.1 | 1.11 | 63 | 8.8 | −0.2 | — |

What makes it work:
- **Colour flickers inside one particle's life.** The gradients go dark brown `#31230f` → pink → dark → pink, so each wisp blinks once while it lives.
- **Transparency keys above 1.** Values over 1 draw as fully hidden. `1.5 → 0.5 → 1.5` (over 0–0.5–0.75 of life) is only visible from about 0.25 to 0.63 of life. That gives a late, short pop without extra keypoints. Studio's curve editor can't type values over 1, so these were set by a plugin or script.
- **Dark and glow copies mixed in one ring:** LE −0.9 to −0.25 layers at Br 10–14 (ink) next to LE 1.1–2 layers at Br 63–128 (hot pink).
- **ZOffset 8.5–11** keeps the whole ring in front of the body.
- **Cost:** about 253 particles per second per part × 17 parts ≈ **4,300 per second** for 1.3 s, around 2,900 alive at once. That is far over [[VFX Performance Budgets and Cleanup]].

### Stage A: the loose charge emitters, hand glow and heart
| Layer | Texture | Color | Size | Transparency | Life | Rate / EmitCount | Speed, Drag | LE | Br | Z | Orientation, other |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 10477188774 | `#45003e → #df5dd3 → #7b006f → #750069` | `0:0, 0.2:2.22, 1:0` | 0 | 0.2–0.3 | 155 / 2 | 27–160 outward, Drag 8 | −0.5 | 25 | 6 | FacingCamera, Spread 360 |
| 16 | 18815719751 | same | same | 0 | 0.2–0.3 | 155 / 2 | 27–177, Drag 9 | −0.5 | 25 | 6 | Grid2x2 OneShot |
| 18 | 13305806509 | same | 0 → 29.3 ease-out | `0:0.875, 1:1` | 0.3 | 15 / 2 | **−48.9 (inward)**, Drag 15 | 1 | 25 | 6 | Squash 0.06 → 0.99, Spread 360 |
| 19 | 18815614994 | same | 0 → 19.6 ease-out | `0:0.89, 1:1` | 0.3 | 15 / 2 | −48.9, Drag 15 | −0.5 | 25 | 6 | VelocityParallel, Rotation 70, Grid4x4 OneShot |
| glow2 / glwo1 | 98046010009179 | `#ff8de4 → #501839 → #830090` / `#ae4997 → #501839 → #19001b` | 0.001 → 35.3 | `0:0, 1:1` | 0.29 | 14 / 1, **EmitDuration 2** | 10.3, Accel (5.85, 5.85, 5.85) | 1 | 5 | **−4** | Squash −0.2 / −0.5. A glow pair, one light and one dark tint |
| heart ×2 | 117237341935346, 12758468376 | `#ffaaff` | 0 → 9.6 by 0.5 → hold → 9.96 → 0 at 1 | 0 | **1.82** | 16.5 / 1 | 0.0016 | 0 | 5 | 8 | Grid4x4 OneShot, on the +7-stud attachment |
| VFX2.Star | 10598374841 | `#ff35eb → #a620ff` | 0 → 2 → **37.9 at 0.5** → 2 → 0 | `0:1, 0.2:0.12, 0.3–0.7:0, 0.9:0.5, 1:1` | 0.1–0.3 | 50 / 15 | 0.01, Drag 9.6 | 0 | 10 | 8 | A one-frame star spike in the middle of life |

The inward 18/19 rings (Speed −48.9, size growing to 19–29) are the "gathering energy" read. 15/16 throw sparks out at the same time.

### Stage B: the chest crackle (t = 0.1 s, all EmitDuration 1.3)
| Layer | Texture | Color | Size | Life | Rate / EmitCount | Speed, Drag, Accel | LE | Br | Z | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Lightning1 / 2 | 13622252312 / 15958832214 | `#ff35eb → #a620ff` | 20-key **blink**: 0 → 1.3 → 12.6 → 1.4 → 0.5 → 9.7 → 1.7 → 0 | 0.05–0.4 | 200 / 25 | 60–179, Drag 12 | 1 | **50** | 14.1 | VelocityParallel, Grid8x8 OneShot |
| Sparks / SparksB | 14059561458 | pink / **black** | 0 → 1.42 at 0.25 → 0 | 0.15–0.25 | 100 / 25 and 6 | 30–239, Drag 15 | 1 / 0 | 4 / 0 | 9 | Disc Surface, Squash 0 → 1 fast |
| Shockwave2 / 2B | 12043778355 | pink / black | 0 → 14.2 / 16.6 ease-out | 0.1–0.3 | 1 / 15 | 0.001 | 1 / 0.5 | 3 / 0 | 10.5 / **10.93** | flat (VelocityPerpendicular), Squash −0.25 |
| Shockwave / ShockwaveB | 14837899287 | `#e8e8e8` / black | 0 → 19.7 ease-out | 0.1–0.75 | 1 / 7 and 10 | — | 1 / 0 | 5 / 0 | 9 | flat |
| Smoke, 8x8 smoke | 16358073113, 8073306083 | pink | 8.6 → 12.8 | 0.5–0.85 | 20 / 25 | 14–87, Drag 7 | 1 | 2 | 7 | Grid8x8 OneShot |
| Balls | 15423959208 | pink | 0 → 9.9 | 0.25–1 | 50 / 15 | 19–85, Drag 6 | 1 | 5 | 9 | Squash 0 → 1, Grid4x4 |
| Impact | 16151520120 | pink | 0 → 30 at 0.65 → 0 | 0.03–0.14 | 28.8 / 15 | 0.05 | 0 | 7 | **13** | flat, a fast ring flash |
| Stars | 10598374841 | pink | spike 21.6 at 0.5 | 0.1–0.3 | 50 / 15 | 2.7–267, Drag 9.6 | 1 | 10 | 8 | — |
| Rocks1 / Rocks2 | 12333067034 / 10585738016 | `#444444` / `#262626` | 0 → 0.79 → 0 | 0.08–1 | 125 / 30 and 20 | 20–203, Drag 5, **Accel Y −91** | 0 | 0.5 | 8 | RotSpeed ±300, Grid2x2 PingPong |

### Stage C: the floor blast (t = 1.7 s, 64 emitters, 829 particles)
| Family | Layers | Key values |
|---|---|---|
| **Impact-frame plates** | `impat` ×6 | Lifetimes **0.01–0.165 s**. One is LE **−4**, Br 13, Size 0 → 38.7 at 0.2 → 0 in 0.02–0.07 s (a dark star frame). One is a flat 40 → 44.5 plate held at Transparency 0 until 0.165, then gone by 0.207 (a two-frame flash, Squash 0 → −2.1). Streaks fly at Speed 272–535 with Drag 12. |
| Flash | `Flash` (5076152048) | Size 29.4 → 25.2 → 0 over **0.2 s**, VelocityParallel, **Squash −2 → −1.7 → 1.6 → 3** (the flash turns from wide to tall), LE 0, Br 15, ZOffset 7.9 |
| Big ring flash | `imp` (88095928882463) | Size 0 → 29.8 by 0.1 → 35.2, Transparency 0 → 0.68 by 0.5 → 1, Life 0.67, Grid8x8 **Loop 52.8 fps**, LE 0, Br 15 |
| Flat crescents | `Crescents3`, `Wind` | white, VelocityPerpendicular at Speed 0.0005, Size 0 → 26 / 22 (envelope 13 / 8.3, so sizes vary a lot), Transparency `1 → 0.5 at 0.15 → 1`, Life 0.44–2.5, **RotSpeed −135…−34**, EmitCount 6 / 10, LE 0.1, Br 1. A spinning ground swirl made of particles. |
| Black shock ring | `ShockwaveB` | `#000000`, LE 0, Br 0, flat, Size 0 → 30, EmitCount 10. A dark ring under the bright ones. |
| Pink rings | `a` ×3 | `#ff21e3`, Size 0 → 26.6 (Life 0.43) and 10 → 24.9 (Life 0.86); one 0 → 42.6 by 0.11 (Life 0.34). LE 0.5, Br 10, Grid4x4 OneShot. |
| Hot sparks | `e` (138909764951768) | `#f9cef0`, **EmitCount 26**, Speed 222–389, Drag 7, Size blinks 0 → 2.2 → 0.8 → 2 → 0.5 → 0, VelocityParallel Squash 0 → 2.55, LE 1, **Br 45** |
| Spec bursts | `spec` ×7 | EmitCount 10–50, Speed 37–431, Drag 3.9–7.9, LE −1 or 0, **Br 10–25**. One rises (Accel Y +136), one falls (Accel Y −47). One Size blinks 0 → 2.5 → 0.7 → 2.5 → 0. |
| Streak stars | `s` ×8, `t`, `w` ×4 | Speed 38–249, Drag 0–11.5, Accel Y −24 to −48 (they arc down). **LE −5 to −1 at Br 5–35** on the pink `#c91aa5` / `#ff42e4` layers (saturated ink pink). |
| Pink goo | `water`, `New Project (4)` | `#af6cad`, **EmitCount 100 + 50**, Size 0 → 7.9 → 9.1, Transparency `1 → 0 at 0.5 → 1`, Speed 21–62, Drag 1.15, **Accel Y −33**, LE **−5**, Br 15, Grid8x8 OneShot random start |
| Smoke | `Smoke_Flipbook`, `ContrastSmokeBurst`, `8x8 smoke` | `#47134b → #e659ff → #220924` purple (LE 0.5) and a **black** copy (LE 0, Br 2, ZOffset −1.1). Size 9.3 → 13.9 / 14.8 → 22.3, Life 1.5–3, EmitCount 15 each |
| Floor dust (scene-lit) | `Attachment.s/d/w/a` ×12 | grey `#808080` / `#343434` / `#666666`, **LightInfluence 0.4–0.9**, TimeScale 0.3–0.85 (slow motion), Speed 26–91, Drag 2.3–4.7. Ring puffs `w`: Size 0 → 11 by 0.07 → 62.5, Life 0.08–0.2, **RotSpeed 2,048–3,840**. |
| Rocks | `Rocks` | `#565656`, EmitCount 35, Speed 7–42, Drag 1, Accel Y −11.7, Grid2x2 PingPong |

Things to note:
- **OneShot ignores `FlipbookFramerate`.** OneShot plays the sheet once over each particle's life, so the 0.34 and 0.66 fps values on OneShot layers do nothing. Only `imp` (Loop, 52.8 fps) and the ring layer (Loop, 26.5 fps) use their framerate.
- One `Attachment.a` layer has Lifetime 0, Rate 0 and the default `sparkles_main.dds` texture. It is a dead placeholder.
- The ground dust is the only part of the effect that uses LightInfluence. The dust looks like real dirt; the energy stays unlit.

## 3. Love Aura: an always-on body aura (16 emitters)
An R6 avatar (`HazuDev`) with all 16 emitters `Enabled = true` on one HRP attachment and its children (`erm`, `rot`, `Part`). Total Rate ≈ **167 particles per second**. Speed 0.001 on most layers only gives the sprite a facing. LightInfluence 0 on all.

| # | Texture | Color | Size | Transparency | Life | Rate | Speed, Drag, Accel | LE | Br | Z | Other |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 118305486979110 | `#ff424f → #ff5a94 → #ff424f` | 2 | 0 | 0.15–0.4 | 3 | — | **−2.4** | 9.9 | 1.5 | Grid4x4 OneShot |
| 2 | 126174965598771 | `#ff5084 → #ef39ff → #ff5084` | 1 → 6 ease-out, env 1.2 | 1 → 0 by 0.24, hold to 0.73, → 1 | 0.4–0.8 | 4 | — | −0.45 | 8.8 | −0.65 | Grid4x4 OneShot |
| 3 | 9563941378 | `#ff4a56` | 3 → 6, env 1.5 | 1 → 0 by 0.07, hold to 0.17, fade to 1 by 0.92 | 0.4–0.65 | 6 | — | −0.45 | 15 | −0.69 | — |
| 4 | 13603608421 | `#d746ff → #ff5398` | 6, env 1.5 | 0 | 0.45–0.8 | 8 | Spread 360 | −1.22 | 22 | 1.55 | VelocityParallel, Grid8x8 OneShot |
| 5 | 6479321476 | `#ff58bc` | 0 → 2.1 at 0.17 → 0 | 0 | 0.15–0.5 | 12 | 33–160, **Drag 35**, Accel Y 45 | −0.45 | 8.8 | 0.45 | Sparks that shoot out and stop dead |
| 6 (erm) | 127604067697151 | `#ff6198` | 0.88 | 0 | 0.25–0.5 | 3 | — | −2.4 | 8.8 | 0.86 | VelocityPerpendicular, Front, Grid4x4 |
| 7 (rot) | 17454983239 | `#ff7c9f` | 1 → 3 ease-out | 1 → 0 by 0.7 → 1 | 0.4–0.8 | **25** | 12–65, Drag 12, Accel Y 12 | **0.66** | 3.3 | 1.22 | The only real glow layer. Rising wisps, Grid4x4 |
| 8 | 12942158384 | `#ff5381` | 0 → 0.82 → 0 | 0 | 0.25–0.68 | 28 | 14–80, Drag 8.55, Accel Y 32 | 0.2 | 22 | 1.89 | RotSpeed ±500, specks |
| 9 | 12758468376 (heart sheet) | `#ff43b4` | 0 → 0.49 → 1.31 | 0 until 0.75, then fade | 0.2–0.65 | 8 | Drag 12, Accel Y 45 | −0.45 | 18 | 0.44 | Rising hearts, VelocityParallel, Rotation −90 |
| 10 | 117237341935346 (heart) | `#ff4059 → #ff5d7b` | 0 → 0.98 → 2 | 1 → 0 by 0.1, hold to 0.6, → 1 | 0.45–1 | 6 | — | −1.4 | 6.6 | −0.87 | Grid4x4 |
| 11 | 17062452122 | `#ff2e54` | **0 → 5.1 → 0 → 4.6 → 0** | 0 | **0.06–0.25** | 8 | — | 0.44 | **85** | 1.66 | Double-pulse flash. Squash wobbles 0 → 1.07 → −1.36 → 0.9 → −1.3 |
| 12 | 17538052796 | `#ff2a2e → #984eff → #ff2a2e` | 0 → 2.95 → 0 → 2.95 → 0 | 0 | 0.08–0.15 | 6 | — | −0.45 | 22 | −0.87 | Squash 0 → 0.51 → 0 |
| 13 | 112382409744995 | `#b339ff → #ff292d → #b339ff` | 0 → 3.2 → 0 → 2.95 → 0 | 0 | 0.25–1 | 14 | — | 1 | 22 | 1.22 | Grid4x4 |
| 14 | 105267885764797 | `#ff5885` | 0 → 0.71 → 1.69 | 0 until 0.78, then fade | 0.4–1.2 | 6 | 12–22, Drag 12, Accel Y 12 | 1 | 1.65 | −0.44 | Grid8x8 |
| 15 | 102776387242988 | `#ff6980` | 1 | 1 → 0 by 0.22, hold to 0.75, fade | 0.11–0.8 | 16 | Drag 12, Accel Y **65** | −0.22 | 8.8 | −1.65 | Spread ±65, Grid4x4 |
| 16 | 13802408466 | `#ff749e` | 0 → 1.04 → 0 | 0 | 0.4–1.2 | 14 | 22–65, Drag 8, **Accel Y −40** | −0.22 | 4.4 | −0.86 | Falling specks |

What makes it work:
- **11 of 16 layers have negative LightEmission (−0.22 to −2.4) with Brightness 4–85.** That reads as deep saturated pink, not a white glow. Only 3 layers run at LE ≥ 0.66.
- **Every lifetime is ≤ 1.2 s** (median 0.47 s). The aura flickers instead of floating, like the white aura in the event note.
- **Double-pulse sizes (layers 11–13) are the flicker,** without any script.
- Hearts rise (Accel Y 45), specks fall (Accel Y −40), so motion goes both ways around the body.

## 4. goku_beam (DBZ): a baked push animation
An R6 dummy with `AnimSaves` (ObjectValue) holding one KeyframeSequence. No VFX at all; the "beam" is only the pose.

| Length | Keyframes | Rate | Priority | Loop | Easing |
|---|---|---|---|---|---|
| 1.333 s | 81 | 60 per second (every 0.0167 s) | Action | **true** | all Linear |

**What moves:**

| Time | Pose |
|---|---|
| 0–0.33 s | The left arm swings up to −103° and across (−135°). The right arm rolls to 80°. |
| 0.33–0.67 s | The torso twists −37° to −43° and drops 0.7 studs (the hands-at-the-hip wind-up). |
| 0.67–1.0 s | The right arm slides forward 0.75 studs (Torso-relative, Z −0.52) for the push. |
| 1.0–1.33 s | Held still (0.33 s hold). |

The HumanoidRootPart pose never moves. `Loop = true` on a one-shot push snaps from the hold back to the start, so it is probably an authoring slip.

## 5. Gojo (JJK): 35 animations
**Gojo_Past** = 3 R6 rigs (`Gojo Young Skin 1`, `Gojo Young awaken 2`, `Gojo Young 4`), each with the same 20 sequences. **Gojo_shibuya** = 1 rig with 15. "Hollow purple", "Eye gouge" and "Martial Combo" exist in both.

| Sequence | Length (s) | Keyframes | Priority | Loop | Markers / notes |
|---|---|---|---|---|---|
| Hollow purple | 18.5 | 556 | Action | no | — |
| Imaginary hollow purple | 11.63 | 351 | Action | no | `Match1` 0.07, `Mix` 2.05, `2` 6.53, `2.5` 10.13, `3` 10.67 |
| gg (Shibuya) | 25.3 | 1,031 | Action | no | `Blue` 0.5, `Red` 2.1, `RedShot` 2.9, `Fly` 7.5, `PurpleMix` 17.6, `Purple` 18.2, `Explosion` 19.07 |
| gojo domain expansion | 34.52 | 968 | Action | no | — |
| Unlimited void | 30.07 | 21 | Action | no | sparse, hand-keyed |
| Lapse blue maximium | 9.98 | 600 | Action | no | 60 per second |
| Blue Maximum (Shibuya) | 3.73 | 89 | Action | no | `Hit` 2.53 |
| Reversal red | 3.95 | 74 | **Idle** | no | `Teleport` 0.97, `Explode` 1.73, `Teleport2` 2.42 |
| Reversal red maximium / end | 10.0 / 0.7 | 6 / 6 | Action / **Action2** | no | sparse holds |
| Covergence Reversal red | **1,800** | 7 | Action | yes | a 30-minute loop used as a hold pose |
| Convergence reversal red end | 0.9 | 2 | Action | no | — |
| Domain amplification | 0.333 | 2 | Action | yes | a looping hold |
| awaken | 5.7 | 13 | **Action4** | no | Cubic InOut / Out eases (hand-keyed) |
| Martial Combo | 6.5 (Past) / 4.5 (Shibuya) | 196 / 136 | Action | no | Torso moves up to 3.9 studs |
| Eye gouge / victim | 3.3 | 199 / 199 | Action | no | a paired attacker + victim clip; Torso moves 5.4 studs |
| infinity beatdown start / main / victim | 0.32 / 2.33 / 2.4 | 20 / 118 / 136 | Action | no | another paired set |
| Lapse blue | 0.5 | 11 | Action | no | — |
| lmb 1 / 2 / 3 (Shibuya) | 0.48 / 0.35 / 0.65 | 30 / 21 / 40 | Action | no | an M1 string |
| Pull / Pulled (Shibuya) | 1.85 / 8.05 | 112 / 484 | Action | no | — |
| Blue, Test, Untitled (Shibuya) | 1.27 / 1.45 / 1.35 | 77 / 30 / 75 | Action | no | — |
| gojo idle (Shibuya) | 3.0 | 3 | **Core** | yes | 3 keys, Cubic InOut |
| Young gojo idle / Sukuna idle | 3.02 | 182 | Action | no | identical copies |

What this shows:
- **Most clips are baked** at 28–60 keys per second with every pose Linear (an export from an animation plugin). Only the idles, `awaken` and the hold clips are sparse hand-keyed poses with Cubic easing.
- **The HumanoidRootPart is never animated.** All travel is on the Torso pose (up to 5.4 studs in Eye gouge, 3.9 in Martial Combo, 3.75 in Reversal red). The body leaves its collision root, so hitboxes and cameras that follow the HRP will lag behind the visible body.
- **Paired clips** (`Eye gouge` + `Eye gouge victim`, `infinity beatdown` + `victim`) are the same length so both rigs stay in sync.
- **KeyframeMarkers carry the VFX cues** (`Blue`, `Red`, `RedShot`, `Explosion`, `Hit`, `Teleport`). This matches the bar's "timed to animation frames".
- The 13,854 `IntValue Null` children and the `Ease` / `Params` folders are plugin export leftovers. They hold no motion and can be stripped.

## 6. Characters: how the avatars are built
All are **R6**. All heads use the classic `SpecialMesh` Head type at Scale 1.25.

| Avatar | Body | Clothing | Face | Hair and extras | Quirks |
|---|---|---|---|---|---|
| Higuruma | Skin `#ffcc99`; a `CharacterMesh` on the Torso | Shirt + Pants templates | 1 decal | Hair is an `Accessory` with a FileMesh `SpecialMesh` at **Scale 0.01** (exported in cm). A `Judge` part (Transparency 1) on BodyBackAttachment; a `Judge hammer` SpecialMesh at Scale 0.03 **welded to the Left Arm** | **No Left Shoulder Motor6D.** The left arm is welded rigid to the Torso, so animations can't move it. Two leftover `Terrain Joint` ManualWelds on the legs. |
| Nobara | Skin `#ffcc99`; legs set to **Transparency 1** | Shirt + Pants | **4 face decals on a `Face Decals` part**; 3 hidden. An expression swap is one Transparency change. | MeshPart hair, skirt `#24263a`, pouch, all welded | **Mesh legs and back (`RLeg`, `LLeg`, `Back`) use the Pants or Shirt template id as their TextureID.** The 2D clothing wraps a 3D mesh. 7 dead welds with Part1 = nil. |
| Megumi | Skin `#ffcc99` | Shirt + Pants | 2 decals, 1 hidden | Hair is a `MeshPart MainColor` (Fabric) welded to the Head; a collar `Accessory` | Clean build |
| Gojo Young (×3) | Skin + a `Model` of 6 outfit MeshParts welded to the limbs | Shirt + Pants | 1 decal | 2 Accessories (hair, round glasses) | The torso and arm outfit meshes are Transparency 1 (switched off); one pants mesh is duplicated |
| Gojo Shibuya | The root joint is renamed `Root Hip` | Shirt + Pants | **An `FHead` (fake head) part welded to the Head** carries 2 decals (1 hidden) and 4 hair MeshParts | 2 SpecialMesh Handles (not Accessories) welded to the Head | Swap the whole face and hair by swapping `FHead` |
| HazuDev (Love Aura) | BodyColors all `#564236`; a `CharacterMesh` on the RightLeg | Shirt + Pants | default face | **9 Accessories**, all FileMesh SpecialMesh (ears, braids, necklaces, chains) | A `HumanoidDescription` with 9 AccessoryDescriptions, so it can be re-applied |

**Techniques worth knowing:**
- **Face swap by decal stack:** several decals on the same face, all but one at Transparency 1. Nobara has 4, Megumi 2, Shibuya 2.
- **Fake head (`FHead`):** a second head part welded on top. It holds the face and hair, so one part swaps the whole look.
- **Mesh limbs with clothing textures:** a MeshPart leg whose TextureID is the R6 Pants template. You get 3D trousers that still use classic 2D clothing art.
- **Rigid prop arm:** weld the arm instead of using a Motor6D, as Higuruma does. The prop pose is locked, but animations can't move that arm.

## 7. Lucky Block Effect: a tween-only reward reveal
Almost no particles. The feel comes from tweens, a Highlight, a screen flash and camera shake. It runs entirely on the client.

| Beat | Values |
|---|---|
| Prompt | ProximityPrompt on a 3.15-stud MeshPart `#f5cd30`, tagged `LuckyBlock` (found via CollectionService) |
| Wind-up shake | Rocks about its bottom edge on `RenderStepped`: angle = sin(t × speed × π) × intensity. **Intensity 1 → 8 (+0.05 per frame), speed 25 → 50 (+0.5 per frame).** It gets faster and wilder. |
| Wind-up grow | Size × 1.5 over **1 s Quad Out**. A white Highlight (Occluded) tweens Fill 0.8 → 0.3 and Outline 0.5 → 0 at the same time. |
| Pop | Size × 2.5 and Transparency 1 over **0.25 s Exponential Out**. Highlight → 1. A full-screen white Frame fades 0 → 1 over **1.6 s Exponential Out** (the "flashbang"). Camera shake `Hard Bump` = magnitude 2.5, roughness 4, fade-in 0.1, fade-out 0.5, position influence 0.15, rotation influence 1. |
| Slot roll | 21 random items cloned in turn. Each gets a black-fill Highlight (Outline 0.7) and scales 0.5 → 1 over 0.3 s Back InOut. **Wait = 0.05 + progress² × 0.4**, so the roll slows from 0.05 s to 0.45 s per item. A tick sound plays per item. |
| Reveal | The final item fades in (0.15 s Back Out), scales 0.7 → 1 over 1 s, spins 360° in 0.8 s (Quad InOut) and bobs 0.1 studs at 0.75 Hz for 2.2 s. Shake `Hard Bump` again. |
| Sunray (behind the reward) | `Core1`: tex 1075864321, white, Size 3, Transparency `1 → 0 → 1`, Life 2.5, Rate 1.5, LE 1, Br 3.5, ZOffset 1. `Lines1`: tex 1053548563, Size 5.2 → 6.5 (env 1), Transparency `1 → 0.7 → 1`, Life 1, **Rate 100**, Rotation ±360, LE 1, Br 1, ZOffset 0.2. Both LockedToPart. |
| Collect | The item flies to the player on a quadratic Bezier (peak +6 studs) over 0.5 s Quad Out while shrinking to 0. A white Trail (Life 0.4, Transparency 0.3 → 1, Width 1 → 0, LE 1) follows it. On arrival: a white Highlight on the character (Fill 0.5, Outline 0.85 → 1 over 0.6 s), and the collect sound pitch rises **+0.1 per pickup within 5 s, capped at 1.5**. |
| Place lighting | Brightness 1.7, Ambient `#e1cbff`, OutdoorAmbient `#d4daff`; ColorCorrection Br 0.13, Contrast 0.4, Saturation 0.7; Bloom 0.15 / 75 / 2; Atmosphere 0.24 / 0.25, `#ffb897` / `#c5cbff`, Glare 1.25, Haze 1.75 |

## 8. Cyber Event (ripped): an event as a map skin
**How the module switches the world** (read from the decompiled code; don't reuse it):
1. Clone `CyberMap`, or `BiggerCyberMap` on big servers, into Workspace.
2. Park the old `Atmosphere` and the `Cartoon` sky inside the module, then clone in `AtmosphereCyber` and `SkyCyber`. A cleanup list puts them back on stop.
3. Run recolour effects on grass and walls. The wall parts carry an `OriginalColor` attribute (`#1f801d`), so the old colour can be restored.
4. Tag watchers: anything tagged `HideInCyber` is moved out of Workspace; anything tagged `ShowInCyber` is moved in. Both are undone on stop.
5. On a server remote, play the beacon animation, a sound, and `VFX.emit(Beacon)` (the attribute runner from section 1).

| Look | Values |
|---|---|
| Atmosphere | Normal: Density 0.2, Offset 0.25, `#c7c7c7` / `#6a707d`, Glare 0, Haze 0. **Cyber: Density 0.3, Offset 1, Color `#000dff`, Decay `#3889eb`, Glare 2.16, Haze 2.1** |
| Sky | StarCount 0, CelestialBodiesShown false, SunAngularSize 0 |
| Map palette | Neon `#55a2ff` (22 parts), `#0b607a` at T 0.5 (11); SmoothPlastic navy `#283856`, `#192336`, `#101c37`, `#1f7096`, `#33476d`; Glass `#006093` at T 0.25 and black Glass |

**Beams (144 across both maps, 60 on CyberMap; CyberMap shown):**

| Group | Width | CurveSize0 / 1 | Segments | Texture length / speed | LE | Br | ZOffset | Notes |
|---|---|---|---|---|---|---|---|---|
| Building ring outlines | 7–10 | **+17 / −17** (an S-curve) | 16 | 1–2 / **±0.5, ±2** | 1 | 5 | 0 | Attachments at ±9.25. Pairs scroll in **opposite directions**, so data seems to flow both ways. Transparency `1 → 0 at 0.2 → 0 at 0.8 → 1` fades the ends. `#2084ff` |
| Background tower strips | 11–73 | 0 / 0 | 10 | 1–1.25 / ±1 | 1 | 5 | 0 | Straight, `#1a29ff → #177fff` |
| Sky "stuff" sheets | **2,098** | ±1,365 | 50–**300** | 0.1–3 / **0.0015–0.05** | **0** | 15 | −1.5 | Huge, very slow sky texture. `#3892ff` / `#37d0ff` |
| Sky wash | 1,441–3,458 | ±938 | 50 | 1 / 0.01–0.05 | 1 | **0.01–1** | −2 | A faint glow layer behind the sheets |
| Tech clouds | 150–200 | ±1,365 | 100 | **10** / ±0.5, ±1 | 1 | **25** | −1.5 | Bright scrolling bands, `#1064ff` |
| Background tech | 500 | ±938 | 50 | 5 / ±1 | 1 | 0.1 | −2 | — |
| Beacon Bolt | **15 → 0** | 0 | 10 | 2 / **25** | 1 | 15 | 1 | `FaceCamera`, Transparency `0 → 0 at 0.8 → 1`, `#0084ff`. On a skinned `Bone`, so it follows the beacon's animation. |
| Beacon BoltBlack | **60 → 25** | 0 | 10 | 2 / 25 | 0 | **0** | −1 | The black twin: a dark halo behind the bolt |

**Particles (35 per map):**

| Layer | Values |
|---|---|
| `CyberBg.warp` ×16 | Shape **Sphere, Surface**, `ShapeInOut = InAndOut`, sizes **536 / 670 → 804 / 1,206 studs** (envelope 134–402), Transparency peak 0.79–0.92, Life 1–2, Rate 10–15, VelocityPerpendicular, LE 0, Br 3, ZOffset −0.5 to 0, **TimeScale 0.5**, Grid4x4 Loop at 2–7 fps (random start). The player stands inside a slowly warping sphere. |
| `CyberLinger` | Size 50 FacingCameraWorldUp plates (Br 2 and 15, TimeScale 0.25); corner smoke Size 0 → 51.7 at Speed 41–83, Drag 1.5; specs Life 2–4, LE −1, Br 10 |
| `CyberFireflies` ×2 | Rate 60, Life 2, Speed 2, Spread 100, Size 0 → 0.38 → 0, LE 0, Br 15, TimeScale 0.5 |
| Beacon burst (EmitCount 5, EmitDuration 2) | `Shards`: Speed 563–1,125, Drag 7.8, Accel Y −173, Size 0 → 28 → 0, Life 0.15, VelocityParallel, Squash 0.35. `Burst1`: Size 29.5 → 54 flipbook ring, Life 0.1. `Burst2`: 0 → 55.5, Life 0.1. `PixelField`: 0 → 15.5 → 23.9, Life 0.3–0.5, Grid4x4. **Every one has a black twin** (LE 0, Br 0, ZOffset −2). |

## 9. ASMR Pack: squishy toys
| Toy | Press | Release | Extras |
|---|---|---|---|
| Needoh (Glass ball, 5 studs, `#ff98dc` / `#0672ff`) | Size → (X × 1.2, Y × 0.25, Z × 1.2) and a **6° tilt toward the nearest player** over **1 s Sine Out**. While pressed, it follows the player on Heartbeat with `Lerp(target, 1 − exp(−10 × dt))`, which is frame-rate-independent smoothing. | Back to the original over **2 s Elastic Out** (the wobble is the fun part) | Press and release sounds at volume 0.5 |
| Butter (10 × 2.25 × 4.5 slab) | Same, but × 1.12 wide | Same | A top decal |
| Bubble wrap (5 × 6 grid of 3 × 1.3 × 3 Foil pieces) | Each piece drops **0.8 studs** over 0.2 s Cubic Out; a pop sprite (Life 0.125, Size 1.5 → 2, Transparency 1 → 0 at 0.1 → 1, Rate 25) is enabled for 0.15 s | Back up over 0.2 s Cubic Out | A **pool of 8 sound parts**, a random id, pitch 0.8–1.1, RollOff 60. It builds 40 pieces per frame, then yields. |
| Keyboard | Each key gets a random letter A–Z on its SurfaceGui; it drops 0.8 studs over **0.5 s Elastic Out** | 0.5 s Elastic Out | Same pool of 8 sounds |

Lessons:
- The release tween does the work. Short and firm going down, long and elastic coming back.
- **Bug:** the Needoh adds the character once per touching limb, and removes it once per limb that stops touching. Touched counts are fragile; a player can leave it stuck pressed. Track characters in a set, or check overlap with `GetPartsInPart`.
- These tweens run on the server, so clients see them stepped. Doing the press on the client is smoother.

## 10. Compared with the bar
| Bar rule ([[Reference Breakdown - Pro Sword Slash Kits]]) | These packs |
|---|---|
| Fire everything in one frame; lifetimes do the timing | **LoveSkill breaks it on purpose.** It is a 1.7 s charge with three EmitDelay stages (0 / 0.1 / 1.7). Inside each stage it follows the rule. Cyber's beacon also fires at once (EmitDelay 0, EmitDuration 2). |
| 20–30 layers per hit; "fewer layers beat more" (Haki = 17) | LoveSkill uses 64 layers and 829 particles for the blast alone, and 204 for the vortex ring (~4,300 particles per second). Far over the bar and over the "3–5 layers, small and punctual" lesson. Love Aura's 16 always-on layers fit the bar. |
| Impact flash on top (ZOffset 10), 0.03–0.06 s | LoveSkill matches it and goes further: `impat` plates live **0.01–0.165 s**, one at LE −4 (a dark impact frame), one held 2 frames then cut. Stage B's `Impact` ring sits at ZOffset 13 and the lightning at 14.1. |
| Glow plus a dark twin | **Strong in both.** LoveSkill: `SparksB`, `Shockwave2B`, `ShockwaveB` and black smoke at LE 0 / Br 0. Cyber: every beacon layer and the bolt beam has a black twin at ZOffset −1 to −2. |
| Negative LightEmission for ink | Heavy use. LoveSkill 103 of 292 emitters (down to −5); Love Aura 11 of 16. |
| Colour from Brightness, not LE | LoveSkill median Br 15 (ring 23, peaks 128); Love Aura median 8.8 (peak 85). Both above the newer-pack median of 5–10. The round-2 lesson "auras keep glow at Br ≤ 2" doesn't hold here: Love Aura is bright **because** most layers are negative LE ink. |
| Flipbook = Grid4x4 OneShot | Matches: LoveSkill 106 of 128 flipbooks are OneShot, Love Aura 11 of 11. The leftover framerates on OneShot layers do nothing. |
| Flat rings = VelocityPerpendicular at tiny Speed | Matches: LoveSkill crescents and shock rings at Speed 0.0003–0.015; Cyber warp at 0.54. |
| The target and the ground react | LoveSkill has floor dust (scene-lit, slow TimeScale), rocks and a particle crescent swirl, but no target Highlight. Lucky Block is all reaction: Highlight glow, screen flash, two camera shakes, a slowing roll. |
| Timed to animation frames | Gojo's KeyframeMarkers (`Blue`, `RedShot`, `Explosion`, `Hit`, `Teleport`) are exactly that hook. LoveSkill has no animation; its timing lives only in attributes. |

**Cross-pack counts** (same columns as the event note):

| Pack | Emitters | Flipbook | OneShot | LE 0 + Br > 1 | LE < 0 | LightInfluence 0 | Fades in (T starts ≥ 1) | Median life (s) | Median Br |
|---|---|---|---|---|---|---|---|---|---|
| LoveSkill (all) | 292 | 128 | 106 | 13 | 103 | 275 | 231 | 0.70 | 15 |
| LoveSkill ring only | 204 | 85 | 68 | 0 | 85 | 204 | 204 | 0.70 | 23 |
| Love Aura | 16 | 11 | 11 | 0 | 11 | 16 | 5 | 0.47 | 8.8 |
| Cyber (one map) | 35 | 31 | 17 | 24 | 3 | 35 | 23 | 1.5 | 3 |

## How to use this in our games
These are options with tradeoffs, not choices. Vanta decides.
- **Emit runner.** The section 1 runner reads `EmitCount` / `EmitDelay` / `EmitDuration` and defaults missing values to 0. One runner then plays LoveSkill-style staged abilities and bar-style one-frame hits alike.
- **Staged ability (charge → crackle → blast).** It reads clearly for a big ultimate, and the EmitDelay values can sit on animation markers instead. The tradeoff is cost: the ring alone is about 4,300 particles per second. Cutting the 17 ring parts to 6–8, or Rate to a third, keeps the read at a fraction of the cost ([[VFX Performance Budgets and Cleanup]]).
- **Transparency keys above 1** give a late, short pop on a 3–4 key curve. They have to be set from a script or plugin, because Studio's curve editor clamps to 0–1.
- **Colour flicker in the gradient** (dark → bright → dark → bright inside one life) gives wisps a crackle with no flipbook.
- **Double-pulse size and squash wobble** (Love Aura layers 11–13) work for any aura flicker.
- **Body aura recipe:** about 16 layers, ~170 per second, lives ≤ 1.2 s, mostly negative LE with Br 4–85, hearts or motifs rising on Accel Y +45 and specks falling on −40. Swap the motif texture and hue for each aura.
- **Reward-reveal juice (Lucky Block):** the shake ramp, grow, pop, flashbang, `0.05 + p² × 0.4` slot slowdown, spin-bob showcase, Bezier fly-in with a Trail, and a rising collect pitch. All of it is tweens. If it gives real rewards, the roll must happen on the server and the client only plays it.
- **Event as a map skin (Cyber pattern):** clone a themed map, swap Atmosphere and Sky, recolour with an `OriginalColor` attribute, and hide or show tagged parts. Put every change in one cleanup list so stopping the event restores everything. Huge slow beams (Width 2,000+, TextureSpeed 0.0015–0.05) and sphere-surface flipbooks (500–1,200 studs) make the sky.
- **Squishy toys (ASMR):** a short Sine or Cubic press, a long Elastic release, exp-lerp follow, and a pool of 8 pitch-varied sounds. Run the tween on the client and track touches in a set.
- **Characters:** a decal stack or a fake head for expressions; MeshPart limbs textured with the clothing template for 3D outfits. A welded arm locks a prop pose but blocks animation. Keep a Motor6D if the arm must move.
- **Animations:** baked clips at 30–60 keys per second are heavy (Gojo_Past is 60,051 Poses). If Torso travel is used for dashes (up to 5.4 studs), hit checks have to follow the Torso or a marker, not the HRP. Paired attacker/victim clips must be the same length. Put VFX cues on KeyframeMarkers, as Gojo does.

**Back:** [[VFX Index]]
