---
tags: [roblox, workflow, tower-defense, audio, enemy-ai]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioListener
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
---
# Workflow - Build and Verify Toy Room TD Enemy Audio

## Goal

Plan and later integrate a restrained enemy audio system tied to server-owned Toy Room TD state, then verify its mix, accessibility, lifecycle, and device behavior. This workflow is future work; it was not run during the research pass.

## Tools

- Roblox Studio with the versioned Toy Room TD place and current audio-object API
- Creator Store audio or source audio with documented usage rights
- [[Toy Room TD Enemy Audio and Spatial Mix]], [[Toy Room TD Enemy Animation and Movement Sync]], and [[Toy Room TD Fixed-Lane Enemy Movement]]
- [[Toy Room TD Test Matrix]], [[Roblox Asset Manifest Template]], and [[Workflow - Capture Roblox Target Decisions and Evidence]]
- MicroProfiler, multi-client testing, phone speakers, and headphones

## Steps

1. Confirm enemy model IDs, state/event names, server event IDs and wave generations, animation state mapping, listener candidate, and audio asset provenance before making cues.
   - **Done when:** all five role rows map to a server state/event and each candidate asset has a source and permission record or is explicitly marked unselected.
2. Choose the current modular audio object graph for world emitters and direct-to-output HUD alerts; inspect the installed Studio version for listener property naming and default behavior.
   - **Done when:** the place records its listener position, source/emitter/listener/output connections, category routes, and why each cue is positional or global.
3. Author or select the minimum cue set for spawn, hit, defeat, leak, and boss warning; leave locomotion and turn silent unless a documented comparison justifies them.
   - **Done when:** each event has an approved short cue or an explicit silent policy, with visual-only information preserved for critical states.
4. Build the event router around authoritative state/event IDs and wave generations; enforce priority, duplicate suppression, per-enemy cooldown, global voice cap, swarm aggregation, and low-priority drop behavior.
   - **Done when:** repeated, delayed, stale, terminal, and reused-model events cannot replay an old cue or change gameplay state.
5. Connect world cues to their approved emitters and HUD cues to the global output route; add category faders/mute and a visual companion for every critical alert.
   - **Done when:** camera pan/zoom affects only intended positional cues, category controls behave independently, and muted audio leaves readable state feedback.
6. Tune distance attenuation at near/far view bounds, then compare camera and character listener candidates on the board.
   - **Done when:** the chosen listener and curve are recorded with measured camera/board distances, and no critical enemy cue disappears at a supported camera state.
7. Play peak mixed waves 11, 13, and 15; inspect routine voice count, boss/leak alert priority, swarm aggregation, masking, and MicroProfiler audio work.
   - **Done when:** named captures record active voices, discarded low-priority events, device/quality setting, and no audio overload that hides route, health, or tower feedback.
8. Verify on phone speakers, headphones, low volume, muted audio, landscape/portrait, and the supported graphics range; check accessibility and visual redundancy.
   - **Done when:** the same critical state can be understood with sound lowered or muted, and cue localization is useful rather than misleading on each tested setup.
9. Run the planned `TD-AUDIO` cases for every role/state, concurrency, permissions, event cleanup, mix controls, and device readability.
   - **Done when:** every executed case records build revision, device, audio assets, listener/emitter positions, event IDs, expected/actual result, and capture; unrun cases remain marked planned/unrun.
10. Update the asset manifest, cutlist, decision register, target note, and matrix with chosen asset IDs, rights, measured settings, open issues, and rejected options.
   - **Done when:** another builder can trace each cue from event to authorized asset and measured route, and no proposed value is presented as tested evidence.

## Quality checks

- The server owns enemy/wave/leak/reward state; audio is only client presentation.
- Boss warning and leak cues cannot be suppressed by routine enemy sounds and both have visual companions.
- Ordinary enemy voices obey caps, cooldowns, event deduplication, and cleanup on terminal/despawn/reset.
- Swarm sounds represent a group, never one continuously playing voice per unit.
- Camera panning/zooming and device speakers do not make important audio disappear or imply a false hit/location.
- Asset permissions/provenance are recorded; unverified IDs are not shipped.
- All `TD-AUDIO` cases remain planned/unrun until executed in a later authorized build phase.

## Pitfalls

- Using positional audio for a warning the player must hear at every board distance.
- Letting a local marker or client-only cue decide damage, leak, wave completion, or reward.
- Starting one sound for every hit, defeat, wheel, footstep, or swarm member in a dense wave.
- Choosing attenuation by a generic stud number without testing the camera's real vertical distance and zoom range.
- Trusting a sample asset ID without checking legal rights and experience permission.
- Suppressing sound while also removing the visual state change, or using color alone as the redundant cue.
- Reusing a pooled emitter/player while an old event or marker listener can still trigger it.
- Assuming a Studio desktop headphone pass proves phone-speaker clarity or low-volume accessibility.

## Lessons from tests

**Back:** [[Workflow Index]]
