---
tags: [roblox, vfx, preview, screenshot, verification]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
---
# VFX Preview Stage and Capture Recipes

Use a repeatable stage to compare an effect's shape, contrast, direction, and size. A clean Edit-mode capture can show placement and one visible frame; it cannot prove animation timing, server authority, runtime cleanup, or target-device performance.

## Two-background stage

Build one neutral stage away from the default SpawnLocation and any spawn decals. The exact dimensions are a convenient first layout, not an engine requirement:

| Object | Proposed setup | Why |
|---|---|---|
| Floor | Anchored `Part`, `48 × 1 × 48` studs, matte charcoal `#20252B`, positioned at `Y = 0` | A dark ground reveals pale spark/flash pixels; matte material avoids specular distraction |
| Light/dark backdrop | Two anchored, noncolliding `16 × 10 × 1` panels side by side at `Z = -6`, one `#11161D`, one `#D8DDE2` | The same effect can be compared against both extremes without changing camera/lighting |
| Effect origin | One visible marker at `(0, 4, 0)` with a 1-stud ruler or grid below it | Keeps scale comparisons consistent and makes the spawn point easy to find |
| Target | Neutral grey R15 dummy centered at the origin for character-scale effects; a 1-stud sphere or cube for world impacts | Prevents a bright default avatar or dummy geometry from becoming the contrast test |
| Cleanup boundary | Keep temporary VFX in a clearly named test folder and delete only that folder after capturing | Makes the test reversible and reduces accidental edits to the target place |

For a first neutral light pass, try `LightingStyle = Soft`, `ClockTime = 14`, `Brightness = 2`, neutral Ambient/OutdoorAmbient, `ExposureCompensation = 0`, and no Atmosphere or post-processing. These are preview-stage starting values. For a cinematic look, switch to a separate scene copy using [[Sunny Cartoon Lighting Preset]], [[Night and Horror Lighting Preset]], [[Sci-Fi Lighting Preset]], or [[Toy Room TD Lighting and Playmat Readability]]; do not silently change the baseline between effect revisions. Current Roblox guidance describes `Soft` as flatter with softer shadows and `Realistic` as the naturalistic option; lighting quality and device level affect the rendered result. [Global lighting](https://create.roblox.com/docs/environment/lighting) · [QualityLevel](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

## Camera views

That test observed that these capture arguments moved its view while `workspace.CurrentCamera` did not; recheck this behavior if the capture tool or host changes.

| View | Proposed `camera_position` | Proposed `look_at_position` | Use |
|---|---|---|---|
| Front three-quarter | `(7, 6, 12)` | `(0, 4, 0)` | Character slash, aura, muzzle, and body-hit shape |
| Front | `(0, 5, 14)` | `(0, 4, 0)` | Beam width, symmetry, and effect scale against both backdrop halves |
| Ground impact | `(7, 11, 12)` | `(0, 0.5, 0)` | Splash ring diameter, surface orientation, and relation to a target |
| Side check | `(14, 5, 0)` | `(0, 4, 0)` | Detect crescent/Beam clipping and attachments that only read head-on |

Keep camera position and look target unchanged while comparing versions. Adjust them only when the actual gameplay camera differs, then record the gameplay view separately. The coordinates above are untested proposals. Use the target first-person/overhead camera as a second pass; a staging close-up can exaggerate an effect that disappears at gameplay distance.

## Static appearance vs motion

1. **Place and frame.** Add the effect to its real Attachment or a clearly named stage anchor. Inspect local Attachment orientation and use the front, quarter, and side checks. **Static capture can prove only this visible placement/view.** [Attachment](https://create.roblox.com/docs/reference/engine/classes/Attachment)
2. **Preview the shape.** A low continuous `Rate` for about one second can show orientation and particle texture before arranging a one-shot trigger. The rate-preview is not evidence that `Emit(count)` looks identical or that the event window is correct. `Enabled = false` stops future particles but leaves existing particles alive; `Clear()` removes the current ones immediately. [ParticleEmitter](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter)
3. **Capture a still.** Use a fixed `camera_position` and `look_at_position`; capture the chosen background and relevant camera angle. Record whether the image is an Edit preview, a Play-mode frame, or a device capture.
5. **Check repeated use and cleanup.** Trigger the effect repeatedly, then disable, clear or expire it according to the design. Inspect that Trails, Beams, transient lights, tweens, and pooled instances do not retain an old attachment, segment, color, or enabled state. [Trail](https://create.roblox.com/docs/reference/engine/classes/Trail) · [Beam](https://create.roblox.com/docs/reference/engine/classes/Beam)
6. **Check graphic settings.** Compare the same scene at low and high quality and on a supported mobile device. A Studio viewport emulation is useful for composition but is not proof of mobile performance. Record device/build/quality and frame or memory evidence separately. [Quality levels](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

## Lighting comparison pass

When an effect needs to survive multiple moods, keep the attachment, effect values, target, camera, and background halves fixed. Change only the Lighting preset and capture the comparison. Run this after the neutral two-background stage; don't begin by stacking color correction or bloom.

| Context | Preset to compare | Readability question |
|---|---|---|
| Bright cartoon | [[Sunny Cartoon Lighting Preset]] | Does the pale core disappear on the bright backdrop or white target? Does the warm spark retain its edge? |
| Dark FPS stress view | [[Night and Horror Lighting Preset]] as a dark stress case, not as the target FPS art choice | Does a cool/amber edge remain visible on charcoal without turning into a full-screen glow? |
| Toy room board | [[Toy Room TD Lighting and Playmat Readability]] | Does the impact shape remain separate from tower colors, route line, enemy silhouette, and board marker? |
| Color-accented/scifi | [[Sci-Fi Lighting Preset]] | Does a colored Beam or particle still have a defined silhouette when ambient and accent hues overlap? |

These are contrast checks, not a mandate that one effect use every palette. Preset values are still proposed until measured in a target. Capture an ungraded neutral frame first; then record the exact preset, graphics quality, and whether post-processing was enabled. Roblox notes that lighting/shading quality can scale differently at lower rendering levels; final readability needs a low-quality and supported-device pass. [Global lighting](https://create.roblox.com/docs/environment/lighting) · [QualityLevel](https://create.roblox.com/docs/reference/engine/enums/QualityLevel)

For color/readability, add a pass over an actual bright target and a dark target; for a HUD-coupled hit effect, capture the reticle and target together. Keep the action and game state readable if the effect is disabled, minimized, or unseen. Reduced-motion behavior should reduce screen shake, excessive blinking, and unnecessary looping; preserve hit/result meaning in a stable UI or sound cue with a visual companion. See [[Screen Shake and Camera Motion with Accessibility Controls]] and [[Workflow - Polish a Gameplay Feedback Event]].

## Evidence labels

| Label | Evidence it supports | Does not establish |
|---|---|---|
| `Recipe proposal` | Numeric values and art direction were written down | Rendering or correctness |
| `Edit static capture` | One visible placement/shape at a named camera and editor state | Motion/timing, game event authority, or runtime cleanup |
| `Play timing capture` | Effect's visible sequence at a named trigger/view | Performance on another quality level/device |
| `Low/high quality capture` | Appearance comparison at recorded graphics levels | All hardware performance or network behavior |
| `Target-device run` | Appearance and measured cost on the recorded hardware/build | Other devices or unrun target cases |

Save only the small evidence image needed to explain a technique and preserve its source/build and capture state. Target-specific FPS, tower-defense, and general VFX cases remain planned unless a test log records the executed run.

See [[Workflow - Build a Layered Roblox VFX Asset]], [[VFX Performance Budgets and Cleanup]], and [[VFX Index]].

**Back:** [[VFX Index]]
