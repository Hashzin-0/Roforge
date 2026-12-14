---
title: Movement sounds
date: 2026-10-13
tags: [system, audio, animation]
---

# Movement sounds

Medieval soulslike foley: hard boots on stone, short low-mid impacts, quiet leather/cloth, and an occasional chain-mail tick. Every sound plays on the exact frame of the animation.

**v2 (2026-10-13):** the user rejected v1 ("sounds like walking on grass"; crouch and jump bad). Their brief asks for:
- grounded boot impacts, not cartoonish, no booming bass;
- subtle armor, leather and cloth;
- left/right differences;
- intensity that follows speed and force;
- takeoff, landing and heavy landing as separate sounds;
- nothing playing that the animation doesn't do.

Their references were Elden Ring and Bloodborne footsteps, including concrete-footstep videos and an Elden Ring ambient walking tour on different surfaces.

## How it works

- `ReplicatedStorage.SoulsMovement.SoundLibrary`:
  - `SOUNDS`: kind → recordings, each with `start` (where the hit is in the file), `gain` and optional `maxLen` (cut with a short fade).
  - `CUES`: one moment as layers of `{ kind, volume, delay, chance }`, e.g. a walk step = boot + 25% chain tick + 30% cloth.
  - `EVENTS`: clip → `{ time, cue, foot }`.
- Left and right feet differ slightly: pitch 0.975 / 1.02, volume 1.0 / 0.92. Random pitch ±4% and volume ±10%, and the same recording never plays twice in a row.
- Landings get louder with the impact speed. LocomotionController sets the humanoid attribute `LandImpact`; the scale is 55 studs/s = 1x, clamped 0.6-1.5.
- `StarterPlayerScripts.MovementSounds` watches the Souls_* tracks. It fires the cues when a track's time passes an event, gated on `WeightTarget` so no doubled steps.
- Soft ground (grass, sand, snow, mud) plays quieter and duller.

## Stop fix (2026-10-13)

The user heard a step about 0.1 s after letting go of the keys. Cause: the walk loop keeps playing at full weight during the short stop slide (until the body slows below 0.6 studs/s), so its steps kept firing.

- LocomotionController sets the humanoid attribute `HasMoveInput`.
- MovementSounds silences gait loops (`SoundLibrary.GAIT_LOOPS`) while there is no input.
- WalkStop is silent.
- Tested over 4 walks: silence after release, apart from a step that lands in the same frame you let go. The sprint stop keeps its skid on purpose.

## Cues

| Moment | Layers |
|---|---|
| Walk step | stone boot (7 recordings), 25% quiet chain tick, 30% cloth |
| Sprint step | firmer run boot (9 recordings), 50% chain, 40% cloth |
| Crouch step | light careful boot + cloth |
| Crouch down / stand up | cloth + small chain + a light foot shift (replaced the bad v1 "clothes movement") |
| Jump takeoff | run boot push + second foot + cloth + chain (replaced the cartoonish v1 "jump whoosh") |
| In the air | quiet cloth at the tuck |
| Landing | two boots 35 ms apart + short low-mid body thump + chain + cloth, scaled by impact |
| Heavy landing | stronger boots + body thump + fuller thud + more chain and cloth |
| Dodge | cloth swish + push boot + chain, then the plant steps |
| Sprint stop | skid + boot + chain |

## Sounds (free Creator Store audio, analysed with AudioAnalyzer)

- Boots: concrete_plain_step 01-04 and 06-08 (walk), concrete_plain_step_run 01-09 (sprint), concrete_plain_step_light 01/02/04/05/06 (crouch). Ids are in SoundLibrary.
- Spectral centroid shows the difference: concrete steps 0.04-0.07 (solid thock), the v1 ground/dirt steps 0.17 (bright crunch = "grass").
- Chain mail: PSE Chain Mail 2 / 5 / 6, sliced at their onsets (0.21 / 0.78 / 0.61 s), 0.3 s long.
- Cloth: Fabric 1 / 3 (very quiet files, gain about 2.7).
- Body thump: PSE Body Impact 2. Heavy: PSE Body Fall Thud 2.
- Swish: cloth fast whoosh, leather whoosh soft. Skid: PSE body slide on dirt.

## Tested (2026-10-13)

- All 31 recordings load.
- Sprint steps land within 0.01 s of foot contact; crouch steps within 0.08 s; jump takeoff at 0.18 s and the landing layers exactly at touchdown.
- A 30-stud drop played the heavy cue at 1.3-1.5x volume, on contact.

## User feedback (2026-10-13)

- Keep the sprint-stop skid ("I like it").
- Likes the chain-mail layer on every animation. Armor is planned and will go with it.
- Surface-specific footsteps: later, once the map exists.

## Next / ideas

- Surface sets like Elden Ring (stone, dirt, grass, wood, water), picked from FloorMaterial and terrain material. Needs dirt, grass and wood recordings.
- Armor clinks that scale with what the character wears, once there is armor.
- Server or replicated playback, so other players hear it.
- Your own sounds: upload in Studio (Asset Manager → Import) and put the ids in `SoundLibrary.SOUNDS`.

Related: [[Movement-Animations|Movement animations]], [[Quickstep-Dodge|Quickstep dodge]]
