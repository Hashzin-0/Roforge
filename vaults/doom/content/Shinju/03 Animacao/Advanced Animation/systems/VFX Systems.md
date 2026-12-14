---
title: VFX hub
date: 2026-10-20
tags: [system, vfx, hub]
---
> [!tip] Updated guide: [[Anime Combat VFX Guide (2026)]]

# VFX hub

Start here for any visual effect. This page holds the style rules, the build recipe and the current slash. The details live in the linked notes.

## Parry / guard hit-stop (2026-10-21)

**User:** yes to the tiny freeze. At the moment of contact both fighters' animations hold still, then resume at their own speed; sparks, flame, light, shake and sound keep running.

- `Config.Defense.parryStop = 0.06`, `guardStop = 0.03` (also used on a guard break).
- `DefenseController.holdStill(model, t)`: on `Defended`, each client pauses only **its own character's** tracks (defender or attacker), which replicates; NPCs hold on the server. **Fix 2026-10-21:** v1 also paused the attacker on every client; for the server-run SparringDummy the server's own hold replicated first, the client stored speed 0 and "restored" 0, so the enemy froze after a guard (user's video).
- `SparringDummy` (server-animated): parry = hold `parryStop`, then the bounce-back; guard/break = hold `guardStop`, then carry on at its 0.8 speed.
- The idle/walk cycle keeps running (LocomotionController drives it every frame), so a guard while walking doesn't stall the legs.
- **Tested:** guard ×2 and parry ×2 against the dummy: the dummy's swing, the player's Guard/GuardHit/attack tracks read speed 0 right after contact and are back to normal 0.12 s later; 0 errors. Backups `*_preHitStop` (DefenseController, SparringDummy, CombatConfig).

## Parry v3: scorching flame + mixed sparks (2026-10-21)

**User:** no ring VFX (rings removed); "make more sparks with different color and different speed"; "make it like flame, scorching flame, whitish and red" (their Sekiro deflect frames 21.59/21.74: a hot white-orange fire flash with streaks bursting out).

- **Flame** (texture `flame_burst` 116008344250895, `vfx_lines.flame_burst`: ragged fire tongues around a white-hot core), colour by life white → pale gold (0.08) → orange (0.25) → red (0.5) → dark red, LightEmission 0.6:
  - parry `Scorch` (one flare locked on the contact, 1 → 3.4 → 4 studs, 0.14 s), `Flames` (7 puffs licking towards the attacker, 6-16 st/s, rising), `Licks` (5 fast small tongues, 0.03 s later);
  - guard: a smaller `Scorch` (2.8) and 3 `Flames`.
- **Spark layers, each its own colour, speed and weight:** `Core` (white-hot, 60-95), `Rays` (white, every direction), `Steel` (cool white-blue, 55-85, very short), `Burst` (white → orange → red, 32-68), `Gold` (pale gold, 25-45), `Burst2` (second wave, 20-45), `Crimson` (deep red, heavy, 10-20, strong gravity, 0.02 s later), `Embers` (falling), `Glints` (tiny twinkling specks hanging in the air). Guard got `Gold` + `Crimson` layers too.
- Pictures: [sparks](../references/media/parry_v3_sparks.webp), [flame](../references/media/parry_v3_flame.webp).
- **Tested:** SparringDummy: guard, guard, parry, parry; 0 errors; nothing left in `CombatFX`. Backup `ForgeFX_preFlame`.

## Parry v2 + guard v2 (2026-10-21)

**User:** "make parry vfx more dramatic, add more visual effects plus impact"; guard should get the (previous) parry sparks; a little screen shake on guard.

- **Guard** = the v1 parry template (white-hot → orange → dark-red burst, embers, flash, smoke), thrown back at the attacker, PointLight 5 (range 9), Forge camera kick **0.15**.
- **Parry v2** = all of that, bigger, plus:
  - `Flash`: a spiky **starburst** sprite (texture 76090073708149, `vfx_lines.starburst`), 5.2 studs, 0.09 s;
  - ~~flash rings~~: removed the same day, the user said **no ring VFX** (texture 140423138006639 stays unused);
  - `Rays`: 12 long white streaks in every direction (90-130 st/s, 0.07-0.1 s);
  - `Burst` 50 bigger streaks + `Burst2`, a slower second wave of 22 (0.035 s later); `Embers` 30, living to 0.8 s; `Smoke` 5;
  - camera kick **0.75**, PointLight **8** (range 14, 0.2 s);
  - the defender's screen pulses (Lighting `ParryPulse` ColorCorrection: brightness +0.08, contrast +0.12, saturation -0.08, back to 0 in 0.2 s).
- Config `FX.Defend = { parryLight 8, guardLight 5, pulse 0.08, ... }`. Pictures: [parry flash](../references/media/parry_v2_flash.webp), [parry with the rings, since removed](../references/media/parry_v2_rings.webp), [guard](../references/media/guard_v2_sparks.webp).
- **Tested:** SparringDummy with real server timing: guard, guard, parry, parry; 0 errors; `CombatFX` empty and the pulse back to 0 afterwards. Backups `ForgeFX_preParryV2`, `CombatFX_preParryV2`.

## Parry and guard sparks (2026-10-21, VFX Forge)

**Ask:** Souls-like sparks for the RMB parry (deflect) and guard, from [[Parry-and-Guard|Parry and guard]] (Sekiro: a big radial orange burst plus a white flash on a deflect; small sparks with no burst on a guard).

**Where:** `CombatFX.defend(character, result, pos, dir)`, called by `DefenseController` on `SoulsCombat.Defended` (parry / guard / break) instead of the generic `FX.hit` block. The effect sits **where the blades meet**: the point on the defender's blade nearest the server's hit point (clamped to 30-90 % of the blade). Templates `ForgeFX.ParrySparks` / `GuardSparks`, played by Forge; a holder part in `workspace.CombatFX` is removed after 1.2 s (every particle is dead by then: nothing lingers, nothing lands on the ground). Block sound from `Sounds.Hits.Block` (guard at 0.8 volume).

| | Parry (also guard break) | Guard (chip hit) |
|---|---|---|
| Direction | thrown back at the attacker (±72°) | slides up our blade towards the tip (±40°) |
| Flash | white-hot star 3.4 + warm glow, 0.07-0.1 s | small amber glow 0.05 s |
| Sparks | `Core` 10 white-hot streaks (60-95 st/s, 0.05-0.09 s), `Burst` 34 streaks white→orange→dark red (32-68 st/s, gravity, 0.12-0.3 s), `Embers` 20 falling specks (0.3-0.6 s) | `Slide` 14 amber/gold streaks (6-13 st/s, drag 5, gravity), `Grit` 8 specks |
| Extras | faint dark smoke wisp, Forge camera kick (amp 0.4, falloff 22 studs) | none |
| Light | orange-white PointLight 6, range 10, 0.16 s | amber 1.6, range 5, 0.08 s |

Config `FX.Defend` (light strengths and colours). Streaks use `Squash` -1.6 (see Learnings). Pictures: [parry flash](../references/media/parry_sparks_flash.webp), [parry burst](../references/media/parry_sparks_burst.webp), [guard](../references/media/guard_sparks.webp).

**Tested:** against the SparringDummy with real server timing: guard, guard, parry, parry, 0 errors, `workspace.CombatFX` empty afterwards. Visuals checked in slow motion, frozen mid-burst. Backups: `CombatFX_preSparks`, `CombatConfig_preSparks`, `DefenseController_preSparks`.

## Heavy1 thrust v4: the Elden Ring swept sheet (2026-10-20)

**User:** v3 "doesn't even look similar"; copy 1:1 the Elden Ring heavy thrusting sword charged attack (Hopezera "All Heavy Thrusting Sword Weapon Moveset Showcase", youtu.be/GekOdVu4tNI, 5:43-5:48; thrusts at 5:44.9 and 5:46.9).

**What the reference really is (frame by frame at 1080p):** no flash, no burst, no sparks, no rings. The blade leaves **one swept sheet** between hilt and tip for ~4-5 frames (~0.15 s): a crisp bright white line on the tip's path, a translucent grey-white streaky body (streaks run along the motion), fading towards the hilt, its old end fraying. It reads big because the blade swings out to the right of the body and up before driving forward at head height. Frames: [ER 5:44.8-5:45.0](../references/media/thrust_er_ref_344.webp), [ER 5:46.7-5:46.9](../references/media/thrust_er_ref_346.webp).

**Built (VFX Forge):** `ForgeFX.ThrustTrail` = a Trail between blade base and tip + 0.15 (`thrust_trail` texture 85077692792361, Lifetime 0.16, Transparency 0.05 → 0.6 by age, colour 232/236/242), on from `SwingStart` to `SwingEnd`, removed after its lifetime. `ThrustRelease` and `ThrustImpact` (v3 sheet, flash, jet, sparks, kick) were deleted (backup `ForgeFX_thrustV3`, `CombatFX_thrustV3`, `CombatConfig_thrustV3`). The silver charge sheen (`ThrustCharge`) and ChargeGlint stay. Config `FX.Thrust = { tipReach 0.15, charged 1.25, life 0.16 }`.

**Tested:** real input (held charged Heavy1, then a light attack): trail on for 0.16 s, cleaned up, 0 errors. Slow motion: [behind](../references/media/thrust_v4_ours_behind.webp), [side](../references/media/thrust_v4_ours_side.webp).

**Found:** the effect matches, the **motion doesn't**: our Heavy1Charged keeps the blade low in front of the body and drives straight, so from the behind camera the sheet is a sliver hidden by the torso. The ER thrust swings the blade out to the right and up first. Matching it needs the animation changed (asked the user).

## Heavy1 thrust v3: VFX Forge, the white sheet (2026-10-20)

**Reference:** the user's video, Entelechy "Heavy thrusting sword moveset experiment" (youtu.be/7k_jbxho1nI), 0:16-0:18. At full extension a translucent white sheet is swept along the blade, widest at the tip, its back edge fraying into streaks; a hard white flash at the point; it dissolves into thin wisps and hanging sparks in ~0.2 s. The red-pink charge glow there was swapped for silver (user's choice). Only the VFX changed: the animation, damage and timing are untouched.

**Built with VFX Forge** (the user's rule from now on, see [[VFX-Master-Prompt|VFX master prompt]]): templates in `ReplicatedStorage.SoulsCombat.ForgeFX`, played by `ReplicatedStorage.EmitModule` (`Forge.emit(power, attachment)`), wired in `CombatFX` (`forge()` clones a template onto the grip, lays its beams along the blade, cleans up on `Finished`).

| Stage | Marker | Template | What |
|---|---|---|---|
| Anticipation/buildup | `ThrustBuild` | `ThrustCharge` | silver `Sheen` beam gathering along the blade (0.5 s), `Motes` lifting off; the existing white ChargeGlint flashes at release |
| Release | `SwingStart` | `ThrustRelease` | `Wedge` sheet (texture `thrust_sheet` 87830264995791, Width0 0.15→0.4 hilt, Width1 0.7→2.3 tip, holds then fades over 0.3 s), `Core` line, `Fray` streaks back, `Wisps` |
| Impact | `Impact` | `ThrustImpact` | `Flash` star, `Jet` ahead, `Spikes` back and out, `Sparks`, `Puff`, Forge camera `Kick` (amp 0.45, falloff 25), PointLight 3 for 0.14 s |

Config: `CombatConfig.FX.Thrust = { wedgeBack 2.6, wedgeAhead 0.3, charged 1.25, light 3 }`. Colour: white-grey silver (228-245), "like air". No rings anywhere.

**Tested:** slow motion (side view: sheet + flash match the reference at 0:16.9), real input (held charged Heavy1: charge, release and impact all emitted, everything cleaned up, no errors). From the normal behind-the-back camera the sheet is foreshortened, so the flash/jet carry the read there.

Backups: `ServerStorage.Backups.CombatFX_thrustV2`, `CombatConfig_thrustV2`. Textures: `vfx_lines.thrust_sheet`, `air_wisp` (99134169669913).

## Where everything is

- [[Combat-FX|Combat sound and VFX]]: the trail, blood, sparks, flash, shake, sounds and marker timing (the full history).
- [[VFX-References|VFX references]]: the videos the user sent (Anatomy of a Slash, Nightreign hits, and others).
- [[VFX-Video-Notes|VFX video notes]]: Anatomy of a Slash + Anatomy of a Projectile (impact rules).
- [[VFX-Pack-Study|VFX pack study]]: the 7 open-source Roblox packs, how they work, and what we take or leave.
- [[08-VFX|research/08 VFX]]: facts and checks (the 4-layer slash, Roblox particle rules).
- **Code:** `ReplicatedStorage.SoulsCombat.CombatFX` (effects) and `CombatConfig.FX` (all numbers).
- **Textures:** `SoulslikeAnim/vfx.py` (Blender) and `SoulslikeAnim/vfx_lines.py` (PIL, no Blender). PNGs are in `SoulslikeAnim/vfx/`.

## Style rules (user, 2026-10-15 and 2026-10-20)

- Elden Ring / triple-A soulslike: realistic medieval steel. Not fantasy and not overstimulating.
- No neon, no heavy bloom, no big particle clouds, nothing that blocks the screen.
- Every effect follows the character and the real blade, and fires on the clip's markers.
- Build it in stages: **anticipation → buildup → impact → follow-through → clean fade.**
- Small, expensive details only where they fit: dust, grit, a glint, a 2-frame flash, a little warm light on sparks.
- No orange ember burst on flesh (that's Nightreign's look).
- Optimised: few emitters, short lives, everything cleaned up, smaller extras on low graphics settings.

## Heavy1 thrust v2: the arrowhead (2026-10-20, current)

**User on v1:** "facing the other way, rotate it 180°, it shouldn't be circles". They sent 5 references and said to copy the last one most of all. Later: "you don't have to make it in Blender, Roblox is still better."

**The references:**

| Reference | What it shows | What we took |
|---|---|---|
| ![](../references/media/thrust_ref_arrow.webp) (most important) | A long thin line behind, a grey tapered core, a white arrowhead with its point forward, spikes thrown back and out, small flecks | The whole shape, as one texture |
| ![](../references/media/thrust_ref_cinematic.webp) | A cinematic thrust: the air cone wide behind the tip, a white burst exploding at the point, sparks | Flecks back and out at full extension; the burst at the tip, not ahead of it |
| ![](../references/media/thrust_ref_bluesword.webp) | Streaks flaring back from the tip along the blade (wide at the hilt) | The air lines fanning back off the tip |
| (stick-figure sheet) | Thrust frames 7–9: a narrow forward streak, then a burst at the point | Grow → full extension → burst timing |

**Before:** v1 put circles ahead of the tip that grew forward, which read backwards and looked like hoops.

**v2 (built in Roblox; the one texture is drawn in Python, no Blender):**
- `thrust_burst.png` 136670350061303 (`vfx_lines.py`): the last reference's shape, drawn in grey and white with a thin dark outline.
  ![texture](../references/media/thrust_burst_texture.webp)
- **The arrowhead:**
  - a camera-facing Beam on the grip (it rides with the sword and foreshortens correctly from behind);
  - the point sits 0.4 studs ahead of the tip and the tail reaches 2 studs back along the blade;
  - **measured:** the texture's top row lands at **Attachment1**, so the beam runs back → point;
  - it grows in over 0.07 s from `SwingStart`, flares 1.5× at `Impact`, then fades over 0.15 s.
- **Air lines** (from v1): 12 lines fanning back off the tip.
- **At `Impact`:** a short jet ahead plus 10 flecks thrown back and out (EmissionDirection Back, 55° spread).
- **Charge (`ThrustBuild`):** faint streaks drawn **in** onto the tip (an inward sphere-shell emitter that follows the tip). No rings anywhere now.
- Settings: `CombatConfig.FX.Thrust` (`burstWidth` 1.6, `flare` 1.5, …).

![v2](../references/media/thrust_v2_arrowhead.webp)

**Tests:**
- Slow motion: the arrowhead points forward at the tip, the thin line runs back along the blade, spikes go back and out.
- Real input, a held charged Heavy1 (through the controller): build 1, glint 1, arrowhead 1, flecks 1; no errors.
- Backups: `ServerStorage.Backups.*_thrustRings` (v1).

## Heavy1 thrust VFX v1 (2026-10-20, replaced by v2: rings read backwards)

**User:** "the first heavy attack is bad, the second is good: don't change the second, only the first." They asked for a thrust effect: a narrow forward streak, a distortion wave, a compressed-air ring on the tip during the charge, and a short forward shockwave at full extension. White/silver, air being pierced, not magic; timed by markers. Their sketch shows air lines streaming back off the tip:

![sketch](../references/media/thrust_user_sketch.webp)

**Code:**
- `CombatFX` `startThrust` / `FX.thrustBuild` / `FX.thrustImpact`, used for swings whose name starts with "Heavy1".
- Heavy2 and the light attacks are unchanged.
- Settings: `CombatConfig.FX.Thrust`.

**Timing (markers):**
1. **`ThrustBuild`** (a new marker in Heavy1Charged at 0.28 s, re-published as **97289111903195**; `soulsanim` adds it on rebuilds): compressed-air rings form on the tip and contract onto it (size 1.1 → 0.35, 7 a second, faint) until the thrust starts.
   ![pressure](../references/media/thrust_pressure_ring.webp)
2. **`SwingStart`** (the blade accelerates):
   - **air lines:** 12 thin camera-facing lines on the grip stream back from the tip along the blade, fanning out (the sketch). They grow in 0.06 s and fade in 0.16 s, and ride with the sword.
   - **distortion rings:** 3 translucent rings left in the air along the blade, expanding to 1.4 studs.
   - the camera-facing edge line marks the tip's path (the narrow forward streak).
   ![lines](../references/media/thrust_air_lines.webp)
3. **`Impact`** (full extension): the **shockwave**, two rings square to the blade, thrown forward at 10 studs/s (drag 6) and expanding to 3.4 studs over 0.22 s, plus a short jet of air streaks ahead of the point. A charged thrust is ×1.25.
   ![shock](../references/media/thrust_shockwave.webp)

- `CombatController` wires `ThrustBuild`, `ChargeGlint` and `Impact` on every character's Animator (own and other players'), so everyone sees them in sync.
- A tapped Heavy1 has no build, but gets the lines, the rings and the shockwave.

**Bugs found and fixed while testing:**
- `CFrame.lookAt` along ±Y with the default up vector is degenerate: the rings lay flat. Now a `facing()` helper picks another up vector.
- A cancelled charge left `builds[character]` set, which blocked every later build. Now it checks the attachment still exists.
- A tip-speed peak detector fired the shockwave early: the thrust's tip speed dips between keys (55 → 26 → 59 studs/s). It's now driven by the `Impact` marker.

**Tests:**
- Slow motion: the pressure ring is square to the blade at the tip; the lines fan back from the tip; the shockwave rings sit ahead of the point.
- Real speed, a held charged Heavy1 (through the controller): 1 pressure emitter, 1 glint, 12+ air lines, 3 distortion rings + the shockwave; no errors.
- Backups: `ServerStorage.Backups.*_preThrust`.

## Heavy swing v2: the light smear + more support (2026-10-20, current; Heavy2 and charged Heavy2)

**User** (with an Anatomy of a Slash frame showing the support specks circled): "heavy attack should have the same VFX as the quick attack; the only difference is that heavy will have more support. Use your notes and everything you learned."

![reference: support specks](../references/media/anatomy-slash-support-ref.webp)

- **Same smear as the light attacks:** the Blender smear sprite on the measured arc (`Config.FX.Arcs` Heavy1/Heavy2, used by the charged clips too), plus the camera-facing edge line.
- **Support, heavies only** (`Slash.sprite.support`; following the [[VFX-Video-Notes|VFX video notes]] support layer: low opacity, never outshining the highlight):
  - an **echo** of the smear, 1.13× larger, ImageTransparency 0.62, trailing 12° behind the head (the layered wind arc in the reference);
  - **steel specks** (2 every 12° of swing, at most 16) thrown off the outside of the arc and slightly forward, VelocityParallel, drag 6, life 0.25–0.45 s.
- The tip specks and the wisp at swing start (`Trails.strong`/`heavy`), the impact and the charge glint are unchanged.
- The streak trail and blade afterimages from earlier today are removed (backup `ServerStorage.Backups.*_heavyStreaks`).

![heavy smear with support (slow motion, from above)](../references/media/heavy_smear_support.webp)

**Tests:**
- Slow motion: Heavy2Charged shows the smear, the echo arc and specks outside the arc.
- Heavy1 (a thrust) is mostly edge-on: the edge line and specks show along the thrust.
- Real speed, holding heavy: 2 heavies, each with a smear and an echo; peak 26 beams + guis; no errors.

**Known:**
- Heavy2's tip path isn't a clean circle (radius 3.3–5.5, 1.1 studs off-plane), so the smear only approximates it, and the edge line shows the tip's real curl at the start.
- Heavy1 is a thrust, so a crescent smear barely shows. If the user wants a visible thrust effect, it needs its own straight smear render.

## Heavy swing + charge glint (2026-10-20, streak trail replaced by v2 above; the glint is current)

**User spec** (with a Ghost of Tsushima glint screenshot): a sharp, directional heavy trail that follows the real blade, with a thin bright core, subtle layered trails and a brief afterimage. Sparks only when they fit, stronger than a light attack, and no cartoon crescents. Plus a white metallic **charge glint** just before release, fired by a `ChargeGlint` marker. No red, no aura.

**Heavy swing** (`CombatFX.startHeavy`; used for every attack whose swing name starts with "Heavy"; light attacks keep the smear sprite):
- **Three camera-facing streaks** sampled from the real blade path (grip-interpolated, up to 4 sub-samples a frame):
  - the tip: a bright white core, 0.26 studs, emission 0.6;
  - 78 % of the blade: a fainter steel line;
  - 55 % of the blade: a fainter steel line.
- The widths follow the blade speed, and the lives are 0.12 / 0.10 / 0.08 s.
- On a charged heavy everything is × 1.3.
- **Afterimage:** up to 3 pale clones of the Blade mesh where it's fastest, each fading out in 0.14 s.
- **Sparks:** 3, only when the tip skims the ground (with the dust).
- Settings: `CombatConfig.FX.Heavy`.

![heavy trail (slow motion)](../references/media/heavy_trail_v1.webp)

**Charge glint** (`FX.chargeGlint`):
- **The marker:** `ChargeGlint` sits in Heavy1Charged at 0.77 s and Heavy2Charged at 0.55 s, 0.04 s before the build ends (`soulsanim._charged_spec` adds it on rebuilds).
- **Re-published:** Heavy1Charged 99560521005096 and Heavy2Charged 90029158898302 (`PublishedAnims`, `published_ids.json`).
- **Who sees it:** `CombatController` wires the marker on every player's Animator, own and others, so everyone sees it on the same frame. A rushed build (released early, track at 3× speed) gets no glint.
- **What it does:**
  - a narrow white highlight runs from guard to tip in 0.07 s, with a soft halo;
  - a silver afterimage of the whole edge fades over 0.16 s;
  - a sharp star (`glint_star` 81738530574904, `vfx_lines.py`: a long thin streak turned on screen to lie along the blade, plus a short cross) shows at the tip;
  - a 0.1 s cool-white point light.
- The lines are held 0.1 studs in front of the blade towards the camera, so the steel never hides them from any angle.

![glint run](../references/media/heavy_glint_run.webp)
![glint star](../references/media/heavy_glint_star.webp)

**Tests:**
- Real speed, a held charged Heavy: 1 glint, the heavy trail (peak 47 beams), 2 afterimages, everything cleaned up, no errors.
- A tapped heavy: no glint (as intended).
- A light attack still uses the smear sprite.
- Backups: `ServerStorage.Backups.*_preHeavyFX` (CombatFX, CombatConfig, CombatController).

## Blood rollback (2026-10-20): Roblox moderation

Roblox moderation flagged the uploaded `blade_coat.png` (99044309576181) as gore ("excessive use of blood"), and the user's **account got a Terms of Use warning**. User: "remove blood and bring back the old blood VFX".

**Done (same day, after the user re-activated):**
- `CombatFX` and `CombatConfig` restored from `*_preBloodV2`: slash v4 + impact v4, blood v1, `blood = 1.8`.
- `CombatController` and `CombatService` restored from `*_preBladeBlood`.
- The removed versions are kept as `*_bloodV2_removed` (disabled).
- **Tested:** in a combo on a dummy the only textures spawned were blood v1 (132408677699189, 137370602277349), the impact flash, the streak and dust. No beams on the blade, effects cleaned up, no errors.

**Plan that was followed:**
1. Restore `CombatFX` and `CombatConfig` from `ServerStorage.Backups.*_preBloodV2`. That is slash v4 + impact v4 with blood v1 (spurt 132408677699189, drop 137370602277349; uploaded 2026-10-15, not flagged).
2. Restore `CombatController` and `CombatService` from `*_preBladeBlood` (the part/attacker args are unused after the rollback).
3. No blade blood.

**Assets to archive in the Creator Dashboard** (user, Creator Hub → Development Items → Decals/Images), so they can't draw more strikes:
- blood_spray 129315793316554
- blood_streak 96052536792974
- blood_splat 125447987903351
- blade_blood 137585983712495
- blade_spot 82484267969253
- blade_coat 99044309576181 (already moderated)

**Rule from now on:** never upload blood or gore images. Use mist, sparks or dust instead, and ask the user before anything red or bloody.

## Blood v2.1 + blade blood (2026-10-20, rolled back)

**User:** "too much blood. The sword should pick up some blood. Make the blood gush out from the part you hit, but not too much."

**Less blood:**
- `Config.FX.blood` 1.8 → **1.0**;
- gush size 2.3 → 1.5 × √amount, then a second pump at 0.6 size after 0.13 s (instead of the double gush);
- flying drops 8 → 4 × amount, fine spray 8 → 3, mist 3 → 2;
- **one** ground splat (1.2 studs).

**Gushes from the struck part:**
- the wound is an Attachment on the struck body part (`info.part`, else the nearest visible part), so the blood leaves from that part and moves with it;
- the direction is out of the part (centre → hit point) plus the slash tangent;
- the wound drips for 0.7 s;
- `CombatController` now passes `part` and `attacker` to `FX.hit`;
- `CombatService` adds the attacker to `HitFX`, so observers see the attacker's blade get bloody too.

**Blade blood** (`bloodyBlade`): two Beams lying on the blade's flats (the Blade mesh is width X, length Y, thickness Z).
- Each flesh hit adds 0.35 (0.5 on strong hits), up to 1.
- It dries off over 25 s × level.
- Over 0.4 level the tip drips.
- Settings are in `Config.FX.BladeBlood`.

**Coat versions:**
- **Coat v1:** the whole blade. The user said "no, it needs to be on the tip, like a red spot".
- **Spot:** `blade_spot` 82484267969253 on the last 0.85 studs.

  ![spot](../references/media/blade_blood_spot_v1.webp)

- **Then the user sent a reference:** a sword with the front half coated red, solid at the tip, a ragged edge further back and drops behind. So: `blade_coat` 99044309576181 (`vfx_lines.py`), meant to cover the last 1.6 studs at full width, with the point cut into the texture.
  - It was being tested live when **Studio disconnected (the place closed)**.
  - The source still uses the spot: swap `Textures.bladeBlood` to the coat id and the attachment length 0.85 → 1.6, widths both `blade.Size.X * 0.95`.

**Also:**
- All FX textures are now preloaded at start, because a Beam shows solid white until its texture has loaded.
- Backups: `ServerStorage.Backups.*_preBladeBlood` (CombatFX, CombatConfig, CombatController, CombatService).

## Blood v2 (2026-10-20)

**User:** "change the bleed animation, make it more realistic and better looking" (after approving slash v4).

**Before:** blood v1 (`vfx.py`) was a metaball blob that grew and broke into lumps without really flying.

![v1](../references/media/blood_v1_textures.webp)

**Textures** (`SoulslikeAnim/vfx_blood.py`, Blender, run with `blender-launcher.exe -b --python vfx_blood.py`):
- **How they're made:** a small ballistic simulation drives the metaballs.
  - The wound pumps for the first 30 % of the clip, so a connected stream forms.
  - Each particle has drag (2.2) and gravity (4.5); 70 % are a core gush (±11°) and 30 % a fine wide spray (±26°).
  - Every ball is stretched along its own velocity (motion blur), and close balls merge.
  - Material: wet, dark arterial red (roughness 0.12, coat 0.4).
- `blood_spray` 129315793316554: 4×4, the wound at the left middle, spraying to +x and falling.
- `blood_streak` 96052536792974: one flying drop, stretched vertically.
- `blood_splat` 125447987903351: a ground splatter seen from above (a pool, spikes, satellite drops thrown to +x).

![v2 textures](../references/media/blood_v2_textures.webp)

**In game** (`CombatFX.hit`, flesh and armor; amount = the old blood amount × strong 1.4):
1. **Gush:** the spray flipbook (VelocityParallel), size 2.3 × √amount, life 0.45 s. The texture's wound is at its left edge, so the sprite is moved 0.42 × size ahead of the wound. Strong hits get a second gush at a slightly different angle.
2. **Flying drops:** 8 × amount `blood_streak` drops, speed 9–17, gravity −75, stretched along their velocity.
3. **Fine spray:** 8 × amount small drops, faster and wider (35°).
4. **Mist:** a dark red puff at the wound.
5. **Wound drip:** for 0.8 s, drops fall from an attachment on the struck body part (the one nearest the hit), so the drip moves with the enemy.
6. **Ground splats:** 0.28 s later (the drops' flight time), a splat decal goes where the gush lands, 1.6 studs along the spray; strong hits add a second one at 3 studs. They fade after 6 s, at most 10 exist at once, and they're skipped on low graphics.
- The textures carry their own rendered colour (emitter Color white).

![hit](../references/media/blood_v2_hit.webp)
![splats](../references/media/blood_v2_splats.webp)

**Tests:**
- A slow-motion strong hit from the side: a wet gush with highlights, streaking drops and the drip on the body.
- The splats landed on the ground.
- Real speed L1 → L2 → L3: splats appear and clean up; no errors.
- Backups: `ServerStorage.Backups.CombatFX_preBloodV2` and `CombatConfig_preBloodV2`.

## Slash v4 + impact v4 (2026-10-20, current)

**User on v3:** "they don't look like sword swings, you can use Blender". The reference packs use **rendered slash sprites**; ribbons built in Roblox only made lines.

**Textures, rendered in Blender** (`SoulslikeAnim/vfx_slash.py`, run with `blender-launcher.exe -b --python vfx_slash.py`):
- `slash_smear` 109268962263060 (4×4, 1024 px):
  - each frame is a crescent smear with its **head at angle 0** and a tail reaching back **10–160°** (10° per frame);
  - the outer edge sits at 0.9 of the half-size;
  - aggressive taper (thick at the head, thin onto the outer arc);
  - a white highlight edge and a grey streaky body.
- `slash_smear_mirror` 75931515794696: every cell mirrored, for the sprite's back face.
- `impact_slash` 98683562058107 (4×4): a tapered cut flash that opens along +x, throws shards forward and fades.

![flipbooks](../references/media/slash_v4_flipbooks.webp)

**How it's placed** (`CombatFX.startSmear`):
- `CombatConfig.FX.Arcs` holds each attack's swing arc, measured from the clips: the tip path from SwingStart to SwingEnd in HumanoidRootPart space, fitted with a plane and circle. It stores the centre, normal, start direction, radius and sweep.
- At SwingStart, one thin part goes on that arc plane, with SurfaceGuis on the Back face (atlas) and the Front face (mirrored atlas).
- **Every frame** the sprite is turned so its head sits on the blade's real angle around the arc centre, and the flipbook frame shows a tail as long as the angle swept so far. It follows the root through lunges.
- After SwingEnd: a 0.05 s hold, then the tail retracts onto the head and fades over 0.16 s.
- Charged clips use their base arc. A clip with no arc falls back to the v3 ribbons.
- The camera-facing edge line stays, so the cut reads when it's edge-on. Ground dust and the glint are unchanged.

**Impact v4:**
- The cut flash is a FacingCamera flipbook particle, turned on screen to lie along the slash tangent (`WorldToViewportPoint`).
- Size 2.4 × 1.3 × power, life 0.18 s.
- Plus the cross flash, forward shear streaks, outward specks, blood, body flash and shake.

![smear from both sides](../references/media/slash_v4_smear.webp)
![impact](../references/media/impact_v4.webp)

**Tests:**
- Light1 side view: the head is on the blade, the tail is on the arc, and the bright edge is outside.
- Light2 from above (the mirrored face): also correct.
- The impact sprite lies along the cut. **Note:** a freshly uploaded texture can be blank for its first use while Roblox processes it.
- Real speed L1 → L2 → L3: 3 sprites, **peak 36** beams + guis (v3 had 99), 0 left after, no errors.
- Backups: `ServerStorage.Backups.CombatFX_slashV3` and `CombatConfig_slashV3`.

## Slash v3 + impact v3 (2026-10-20, replaced by v4 the same day: "doesn't look like sword swings")

**User on v2:** "looks bad". The rbxm packs *were* the references for the swing, and it should look like them in Elden Ring style. Also study [Anatomy of a Slash](https://www.youtube.com/watch?v=QyI8ZS-G9nw&t=427s) and [Anatomy of a Projectile](https://www.youtube.com/watch?v=SkZOXnp0A60), and make the impact too. Notes: [[VFX-Video-Notes|VFX video notes]], [[VFX-Pack-Study|VFX pack study]].

**Swing: three ribbons built from the real blade path** (sampled every frame, with the in-between points taken from the interpolated grip so the arc stays round):

| Layer | What | Settings (`CombatConfig.FX`) |
|---|---|---|
| Crescent (base) | An in-plane Beam chain (`FaceCamera` off). At the head it spans the blade from 30 % out to the tip; each point thins onto the outer edge as it ages, which gives the aggressive longsword taper. Texture `slash_body`: a white edge, a grey body and dark streaks, alpha-blended (LightEmission 0), so it reads on bright sky and dark ground and looks like smoky steel, not neon. | `Slash.inner` 0.3, `life` 0.2 s × style.cut (light 1, strong 1.25, heavy 1.5), `shrink` 1.3, `flip` −1 |
| Wind lines (support) | An in-plane chain just outside the crescent, drifting 0.9 studs outward and living 1.5× longer (`slash_wisp`) | `wispLife` 1.5, `wispAlpha` 0.35, `wispDrift` 0.9 |
| Edge (highlight) | The camera-facing line on the tip path (from v2), so the cut still reads when it's edge-on | `Cut.width` 0.2, `life` 0.15 |
| Glint, ground dust | As in v2 | — |

The old sheet Trail was removed, because the crescent replaces it. The tip specks and the heavy wisp stay.

![v3 crescent](../references/media/slash_v3_crescent_zoom.webp)

**Impact v3** (`FX.Impact`). It follows both videos: a burst, then a forward direction, then outward particles, all scaled by power (light 1, strong 1.4, heavy 1.8):
1. **Flash:** a 2–3 frame cross flash, 2.2 studs × power.
2. **Impact slash:** a short crescent (body + edge) laid along the slash tangent, thrown forward 2.4 studs × power over 0.14 s, 0.5 studs in front of the body surface.
3. **Shear streaks:** 5 × power velocity-aligned pale streaks flying on along the tangent (speed 28–46 × power, drag 10).
4. **Outward specks:** 4 × power.

Blood, the metal/stone sparks with the warm light, the body flash and the camera shake are unchanged. The old impact streak was removed (the impact slash replaces it).

![impact v3](../references/media/impact_v3_zoom.webp)

**Textures** (`SoulslikeAnim/vfx_lines.py`, PIL): `slash_body` 93037898052280 and `slash_wisp` 80761328029175. They vary only across the ribbon (image X), so the segments join with no seams.

**Tests:**
- Slow motion: Light1 at 0.345 from the side shows a clean crescent with the bright outer edge (`flip` had to be −1). The impact was frozen on a dummy.
- Real speed: L1 → L2 → L3 on a dummy; **peak 99 beams**; 0 effect parts left afterwards; no errors.
- Near-still frames (holds, slow motion) add no samples.
- Backups: `ServerStorage.Backups.CombatFX_slashV2` and `CombatConfig_slashV2`.

## Slash v2 (2026-10-20, replaced by v3 the same day)

**Problem:** the v1 slash (two Trails) barely showed. A Trail lies in the swing plane, so a cut seen edge-on (Light1 from behind the player) shows only a thin line. Against a bright sky the 45 % sheet also vanished.

![v1 from behind](../references/media/slash_v1_light1_back.webp)

**What v2 does, by stage:**

| Stage | Effect | Numbers (`CombatConfig.FX`) |
|---|---|---|
| Anticipation | **Glint:** a small 4-point star (two crossed `impact_streak` sprites) on the blade at 75 % of its length, 0.1 s after the attack starts, while the blade is raised | `Cut.glintDelay` 0.1; size 0.9; life 0.14 s |
| Buildup | wind-up sound (unchanged) | — |
| Swing | **Cut line:** a thin camera-facing ribbon along the blade tip's real path, so it reads from every angle. Its width follows the tip speed, so it is widest at the fastest point and thin at the start and end, and each point thins and fades by its own age. **Sheet:** the existing Trail, now more visible. | `Cut.width` 0.2 studs, `alpha` 0.12, `life` 0.15 s; ×1.25 strong, ×1.5 heavy. Sheet alpha 0.22 / 0.18 / 0.15, LightEmission 0.3 |
| Ground reaction | **Scuff:** when the tip passes within 1.8 studs of the ground faster than 30 studs/s, dust is thrown along the cut, plus 3 grit specks that arc and drop. The dust takes the colour of the ground. At most 4 per swing. | `Cut.groundDist` 1.8 |
| Impact | **Flash:** a 0.06 s crossed flash at the contact point (1.3, or 1.8 on strong hits), only for the first target. On metal, block and stone, a **warm point light** too (range 7, brightness 1.6–2.5 → 0 in 0.12 s). Plus everything from v1: the streak, blood, sparks, body flash and shake. | — |
| Follow-through | the wisp on strong attacks (unchanged); the cut line's tail clears first | — |
| Clean fade | each cut's holder is destroyed when its last point fades (a Debris 3 s safety net) | — |

**How the cut line stays round:** at 60 fps the tip moves up to 4–7 studs per frame (peak 267–414 studs/s). Straight lines between frames would look angular. So the in-between points come from interpolating the **grip CFrame in root space** (`lastRel:Lerp(rel, a)`), which turns around the shoulder, rather than a straight line between tips. It uses up to 6 sub-points per frame (`Cut.step` 0.6 studs).

**Texture:** `edge_line` (`vfx_lines.py`, id 127217709580100). It has a hard core and a soft halo. **Lesson:** a Beam maps the image's X axis *across* the ribbon. The first version had its core along X and drew dashes.

![v2 from the side, frozen at the Impact marker](../references/media/slash_v2_light1_side.webp)

**Low graphics (quality 1–3):** no glint and no ground scuff. The cut line and hits always show.

## Tests (2026-10-20)

- **Slow motion (0.05×, frozen at Light1 0.345):**
  - the arc is continuous and round from behind and from the side;
  - the dashes are gone after the texture fix;
  - the sheet now shows as a faint pale wash.
- **Real speed:**
  - L1 → L2 → L3 on a training dummy while walking, then a jump attack;
  - 3 cuts drawn, 2 ground scuffs, 3 hit flashes;
  - **peak 41 beams** on screen, and every effect part was cleaned up afterwards (0 left);
  - no script errors.
- Low and min tip height during each swing (studs above the ground): L1 0.52, L2 2.76, L3 0.62, Run 0.24, Jump 1.78, H1 1.70, H2 0.66.
  - **Heavy2Charged reaches −0.33:** the tip goes into the floor. That's an animation issue for a later pass.
- **Not tested:** a real phone or gamepad, because only the Studio window was available. The effects take no input and run on every client, and low graphics drops the extras. A device-emulator pass is still open.
- Backups: `ServerStorage.Backups.CombatFX_v1` and `CombatConfig_preSlashV2`.

## Next for VFX

- The user's sword-swing references (they said they'll send them): compare and tune the width, life and sheet.
- The heavy/charged attacks could get a heavier version: a slower, wider cut line and a dust ring at the plant.
- Possible: a slight air distortion. Roblox has no refraction for beams, so this would mean a Glass-material sheet, which needs a mesh the user imports.

Related: [[Combat|Combat]], [[Weapons-Longsword|Weapons: longsword]]
