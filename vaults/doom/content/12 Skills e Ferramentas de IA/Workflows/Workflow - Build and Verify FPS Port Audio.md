---
tags: [roblox, workflow, fps, audio, port-map]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioListener
  - https://create.roblox.com/docs/reference/engine/classes/SoundService
  - https://create.roblox.com/docs/release-notes/release-notes-727
  - https://create.roblox.com/docs/audio/effects
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Workflow - Build and Verify FPS Port Audio

## Goal

Author, integrate, and verify the FPS port's weapon, reload, footstep, impact, and result sounds without allowing local prediction to claim a server-confirmed hit. This workflow is future Studio work; it was not run.

## Tools

- Roblox Studio with the versioned FPS port place and selected weapon/character revisions
- Rights-cleared or Creator Store source audio
- [[FPS Port Weapon, Footstep, and Impact Audio]], [[FPS Port Match Vertical Slice]], [[FPS Shot Acknowledgments and Feedback Reconciliation]], and [[3D Sound Rolloff and Spatial Mix]]
- [[FPS Port Test Matrix]], [[FPS Port Asset Cutlist]], [[Roblox Asset Manifest Template]], and [[Workflow - Capture Roblox Target Decisions and Evidence]]
- Multi-client/network simulation, headphones, phone speakers, and MicroProfiler

## Steps

1. Confirm the selected weapon cadence and server shot contract, animation marker names, hit/elimination semantics, map collision materials, audio listener, match player count, and asset ownership.
   - **Done when:** each event has an approved state/ID, material source, device/mix owner, and an explicit unresolved decision list before assets are chosen.
2. Build the modular audio graph for own weapon, world emitters, hit feedback, result alerts, movement, and music categories.
   - **Done when:** graph wiring, AudioPlayer assets, output, emitter/listener settings, faders, and local-versus-remote routes are versioned and reviewed.
3. Select/create weapon fire, dry/reload, hit-confirm, elimination, and material impact clips with clear source rights.
   - **Done when:** each stable asset key has a recorded file/asset ID, creator/source, experience permission, duration, and fallback in the manifest.
4. Connect local predicted shot sound and other-player accepted shot audio to the correct `ShotId` and muzzle position; gate hit/elimination sounds on server responses.
   - **Done when:** accepted hits, accepted misses, server rejects, duplicated responses, weapon swaps, and respawns yield the written cue pattern with no double muzzle or false hit cue.
5. Add reload/footstep marker listeners and cleanup on cancel, airborne/death state, weapon switch, character removal, and new life.
   - **Done when:** only valid marker/state pairs emit; connections and moving emitters are removed on each lifecycle transition.
6. Implement material family lookup from `Humanoid.FloorMaterial`, a measured local foot ray, and server `RaycastResult.Material` for shots; define behavior for non-replicated/unknown material values.
   - **Done when:** concrete, metal, wood, optional soft surface, character hit, Air, and unsupported-material paths map to an intentional cue or silence without nil lookups.
7. Compare first-person camera and Character listeners, world attenuation, and acoustic simulation on/off through the authored container/warehouse geometry; record the separate Occlusion and Reverb subcategory settings available in current Studio versions.
   - **Done when:** captures include the listener property/version, global/emitter/listener acoustic switches, Occlusion and Reverb subcategory values, source/receiver geometry, distance curves, and open/blocked/corner audibility.
8. Apply the proposed concurrent voice caps and priority; compare peak players, weapon cadence, movement, and impact bursts with UI/music active.
   - **Done when:** measured active voices and audio profiler traces show clear hit/shot/round cues with low-priority footsteps trimmed before essential feedback.
9. Run FPS-AUDIO cases across local and remote shots/steps, surface materials, rejected/stale responses, death/respawn, devices, mute, and occlusion.
   - **Done when:** each executed case logs build, device, shot/life/round IDs, material, listener/emitter, audio assets, expected/actual result, and capture; unrun cases remain planned.
10. Update the FPS decision register, asset manifest, cutlist, vertical slice, sound indexes, and test matrix with accepted values and remaining uncertainty.
   - **Done when:** every sound traces to a client/server event and authorized asset, the target's weapon/material/occlusion choices are explicit, and no untested setting is recorded as a result.

## Quality checks

- Local weapon audio may be predicted for responsiveness but never confirms hit, damage, ammo, or elimination.
- Hit and elimination confirmation are correlated once per server-accepted shot/life/round result.
- Surface impacts use an authoritative ray result and never infer material from a character mesh.
- Footsteps map to actual grounded animation markers/material, with tested local/remote material sourcing.
- Critical HUD feedback remains audible and visible independent of world attenuation/occlusion.
- Acoustic simulation is compared against attenuation-only and its performance is measured on actual geometry.
- Asset rights, experience permission, device mix, and lifecycle cleanup are recorded.
- All `FPS-AUDIO` cases remain planned/unrun until a later authorized build pass.

## Pitfalls

- Replaying local shot sound when the server acknowledgment arrives.
- Playing hit or kill confirmation for an accepted shot that missed.
- Treating `Humanoid.FloorMaterial` as replicated when selecting a remote character's step sound.
- Mapping material from a decal/texture or applying metal surface impacts to character parts.
- Triggering footsteps from every running update rather than a grounded footfall event.
- Letting acoustic occlusion hide a hit marker or other critical 2D cue.
- Enabling acoustic simulation without checking the SoundService, emitter, and listener switches or profiling peak audio.
- Leaving old reload/footstep markers or emitters connected after weapon switch, death, respawn, or round return.
- Selecting final sound IDs before confirming the weapon, cadence, tone, and asset permissions.

## Lessons from tests

**Back:** [[Workflow Index]]
