---
tags: [roblox, workflow, tower-defense, audio, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
---
# Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio

## Goal

Add light interface and round-state audio that matches real Toy Room TD input and server results, then verify it with touch, mouse, controller, muted, and peak-wave conditions. This is future implementation work; the workflow has not been run.

## Tools

- Roblox Studio with the versioned Toy Room TD place
- Current `GuiButton`/`GuiObject` input events and the modular 2D audio objects
- Rights-cleared or Creator Store audio assets
- [[Toy Room TD UI and Wave Feedback Audio]], [[Target Input Mapping for FPS TD and Collection UI]], and [[FPS and Tower Defense Target Feedback Events]]
- [[Toy Room TD Test Matrix]], [[Roblox Asset Manifest Template]], and [[Workflow - Capture Roblox Target Decisions and Evidence]]
- Mouse/keyboard, touch, Controller Emulator, phone speakers, headphones, and MicroProfiler

## Steps

1. Confirm the target screen/action list, input paths, server request/result IDs, round/wave generations, reward aggregation, and which states require audio.
   - **Done when:** each sound candidate is mapped to one local action or server-confirmed state, with accepted, rejected, pending, and silent states distinguished.
2. Set up a global 2D UI audio graph with separate `UIFeedback` and `UIAlerts` routes and player-adjustable settings.
   - **Done when:** graph wiring, AudioPlayer readiness/playback, fader values, mute handling, and output path are recorded and a sample plays on the target client.
3. Add local focus/activation feedback using `SelectionGained` and `Activated` only for the selected input rules; leave hover and placement preview silent by default.
   - **Done when:** controller focus and mouse/touch activation each trigger no more than one intended input cue, while a button press cannot be mistaken for a successful server action.
4. Connect placement and upgrade feedback to the server's accepted/rejected response, keyed by request ID and actor.
   - **Done when:** accepted cues play once, rejected cues state the visible reason, and preview changes or duplicate/stale requests play no false success cue.
5. Connect wave countdown, start, boss, clear/reward, fail, and terminal win/loss events to wave/round generations.
   - **Done when:** countdown cancels on early start/reset, boss plus wave start is coalesced, aggregate rewards play once, and terminal results replace duplicate stingers.
6. Enforce event dedupe, UI action debounce, priority order, notification reserve, sound cutoff/drop behavior, and optional alert music fader automation.
   - **Done when:** rapid clicks/focus changes and clustered events stay within caps, no stale cue is queued, and boss/leak/result cues remain distinguishable.
7. Tune the proposed fader multipliers and cue durations against actual source audio at normal, low, and muted settings.
   - **Done when:** recorded values preserve clarity on phone speakers/headphones and muted users still receive complete text/icon/state information.
8. Verify mouse, touch, and gamepad focus paths for selection, placement, upgrade, wave start, cancel/back, modal close, and result actions.
   - **Done when:** focus remains visible/recoverable, `Activated` is not duplicated by focus sounds, and every accepted/rejected result matches the server state.
9. Run planned `TD-UI-AUDIO` cases during quiet intermission and waves 11, 13, and 15 with enemy/tower sound layers active.
   - **Done when:** each executed case records build, device/input, request/result IDs, cue route and count, active voices, expected/actual result, and capture; all unexecuted cases remain planned.
10. Update the target screens, asset manifest, UI/audio indexes, decision register, feedback guide, and test matrix with measured results and unresolved values.
   - **Done when:** every cue has an authorized asset and a traceable event, every critical state has a non-audio companion, and no proposal is recorded as verified.

## Quality checks

- Local input cues show only local navigation/activation and never imply server success.
- Placement, upgrade, wave, reward, and round sounds follow authoritative state and deduplicate by request/event generation.
- Panel focus, countdown, accepted/rejected, wave/boss, and terminal result cues do not overlap or repeat excessively.
- High-priority UI alerts remain audible through routine tower/enemy sound, while their visual state is also clear.
- Music/effects/UI settings are independent and respect mute/low volume without hiding gameplay facts.
- The controller focus ring, selected object, pending state, error reason, objective health, wave, and rewards remain readable.
- All `TD-UI-AUDIO` cases stay planned/unrun until a later authorized Studio build.

## Pitfalls

- Treating `GuiButton.Activated` as proof of placement, upgrade, wave start, or reward acceptance.
- Playing both focus and activation cues for one controller press or playing a success cue before the server result.
- Sounding on every invalid placement preview, currency value update, defeated enemy reward tick, or countdown second.
- Playing separate wave-clear, reward, and win stingers for one terminal event.
- Allowing a duplicate or late server response to play after the player leaves a panel or starts another round.
- Letting rapid focus navigation produce a continuous click sound or hiding the selected-object outline.
- Relying on volume ducking or color/sound instead of a visible text, icon, timer, health, or currency state.
- Testing UI audio alone and missing masking from the 12-tower/peak enemy mix.

## Lessons from tests

**Back:** [[Workflow Index]]
