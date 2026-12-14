---
tags: [roblox, audio, fps, port-map, ambience, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-3D-audio
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/effects
  - https://create.roblox.com/docs/production/publishing/accessibility
---
> [!tip] Updated guide: [[Game Audio Guide (2026)]]
# FPS Port Ambient Audio Layer Recipe

This unbuilt recipe adds environmental audio options to [[FPS Port Weapon, Footstep, and Impact Audio]], which covers reactive combat cues. Test 004's saved warehouse image records visual composition only; it does not establish an authored ambience track, sound asset, gain, or 3D mix. These are starting values and options, not a selected game direction. Do not use an asset until its owner, experience permissions, and license are checked.

## Choose a spatial approach later

| Option | Setup | Tradeoff |
|---|---|---|
| Quiet 2D bed | One looping ambient `AudioPlayer` routed through an `AudioFader` to `AudioDeviceOutput`. Start player `Volume = 0.15`, fader `Volume = 1`, and `Looping = true`. | Gives every player a stable low-level bed and avoids source-direction changes. It cannot locate a dock, ship, or warehouse source in 3D. |
| Localized zones | Give each chosen environment layer an `AudioPlayer`, `AudioEmitter`, and `Wire`; place each emitter at its authored source. Start with the sourced distance curve below. | Gives direction and distance cues; requires a loop without an obvious seam and a later mix review where zones overlap. |
| Sparse hybrid | Keep one quieter 2D bed, then add only a few authored 3D sources such as wind at an exposed quay or machinery inside the warehouse. Start the 2D bed at `Volume = 0.08` and each 3D player at `Volume = 0.12`. | Preserves continuity while adding location. More simultaneous layers can mask footsteps and weapon cues, especially on phone speakers. |

The 2D and hybrid gains are authored starting proposals. `AudioPlayer.Volume` is a multiplier with a documented 0–10 range; source loudness varies, so compare at the same source asset and device. An `AudioFader.Volume = 1` is a neutral starting multiplier; the documented fader range is 0–3. For a basic 2D route, connect player → fader → device output with one Wire per adjacent pair; the Creator Hub describes Wires carrying streams between audio objects. A later player ambience slider can scale the fader from 1 down to 0. Do not route critical hit or result cues through the ambient fader. [Audio objects](https://create.roblox.com/docs/audio/objects) · [AudioPlayer](https://create.roblox.com/docs/reference/engine/classes/AudioPlayer) · [AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader) · [Audio effects](https://create.roblox.com/docs/audio/effects)

## Localized-loop recipe

1. Select a loop that is legally usable and whose start/end points do not produce a click or obvious restart. Roblox's 3D-audio tutorial calls for matching the loop endpoints; do not assume any uploaded track loops seamlessly.
2. Add an `AudioPlayer`, an `AudioFader`, an `AudioEmitter`, and two `Wire` objects to the chosen authored source. Connect player → fader → emitter, setting each Wire's `SourceInstance` and `TargetInstance` to the adjacent pair. Set `Looping = true` on the player and start fader `Volume = 1`.
3. Set the emitter's distance curve to `{0: 1, 20: 0.8, 40: 0.4, 80: 0}`. These points are the exact example from the Creator Hub 3D-audio tutorial: full level through 0 studs, then 0.8/0.4/0 at 20/40/80 studs. They are a reproducible starting curve, not a measured port-map range.
4. Start each positional player at `Volume = 0.12` and its fader at `Volume = 1`. Compare only after checking the source asset's recorded loudness; reduce the player gain or ambient fader if ambience masks steps or accepted weapon cues.
5. Begin with acoustic simulation off for the mix comparison. If the later target opts into occlusion, diffraction, or reverb, enable `AcousticSimulationEnabled` on both the emitter and the active listener; the API says both switches are required. Record the authored geometry and compare open quay, behind-container, warehouse-interior, doorway, and outside-wall positions. [Add 3D audio](https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-3D-audio) · [AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter)
6. Keep the listener setup aligned with the FPS audio graph. The existing target note flags a naming difference between the Audio objects guide and current SoundService reference; check the actual Studio property/version before configuring the final listener.
7. Review the mix at normal, low, and muted ambience levels. Critical gameplay information also needs a visual/text cue; Roblox accessibility guidance warns against making necessary information audio-only.

## Port placement and layer options

The proposed warehouse shell in [[FPS Port Warehouse Interior Aisle and Rack Recipe]] is centered at the local origin, with its main aisle along Z. If that shell is adopted, compare one low-level machinery bed emitter near the warehouse center against two quieter emitters near opposite ends; compare against no warehouse layer. For the exposed quay, compare one broad wind bed against a separate localized ship/machinery cue. These placements are hypotheses for later spatial listening. No exact target coordinates, tracks, or final layer count are selected here.

Run each alternative with footsteps, weapon reports, impact cues, and hit-confirmation feedback active. Compare a single loop against sparse layers for masking, audible loop seams, zone transitions, camera rotation, overlapping emitters, mute behavior, and mobile-speaker intelligibility. Record device, asset ID/provenance, gain, attenuation curve, acoustic-simulation setting, active voice count, and map revision in the later target run. Do not treat the proposed curve or gains as tested values.

Use [[Workflow - Build and Verify FPS Port Audio]] and the planned FPS-AUDIO cases in [[FPS Port Test Matrix]]. No asset was imported, no Studio scene changed, and no audio was playtested for this note.

**Back:** [[Sound and Music Index]]
