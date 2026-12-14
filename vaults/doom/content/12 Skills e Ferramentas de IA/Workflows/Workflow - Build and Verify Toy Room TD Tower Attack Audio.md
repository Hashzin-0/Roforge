---
tags: [roblox, workflow, tower-defense, audio, combat]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/audio/effects
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Workflow - Build and Verify Toy Room TD Tower Attack Audio

## Goal

Integrate concise, distinct sound signatures for the four proposed TD tower roles and verify that only server-confirmed attack/effect events trigger them. This is for a later authorized Studio build; it was not run during research.

## Tools

- Roblox Studio and the versioned Toy Room TD place
- Creator Store sound assets or documented source audio rights
- [[Toy Room TD Tower Attack Audio Signatures and Layering]], [[Toy Room TD Enemy Audio and Spatial Mix]], and [[Tower Defense Attack Effects and Status Rules]]
- [[Toy Room TD Test Matrix]], [[Roblox Asset Manifest Template]], and [[Workflow - Capture Roblox Target Decisions and Evidence]]
- MicroProfiler, multi-client testing, low-volume/mute checks, phone speakers, and headphones

## Steps

1. Confirm the selected tower damage/effect policy, attack intervals, rate-buff formula, and server attack/result event IDs for all four roles.
   - **Done when:** the server contract names when each attack commits and resolves, and support/slow effects have explicit transition events rather than inferred client state.
2. Compute the expected maximum attack-event rate from the approved tower cap and attack intervals; decide the presentation sampling and priority policy before importing audio.
   - **Done when:** the written maximum includes the actual aura interpretation, per-tower cooldown, global rate/voice caps, and event-drop behavior.
3. Select or create the minimum distinct short assets for Popper, Lobber launch/impact, Bubble launch/slow, and Train support; record source and permission.
   - **Done when:** every cue has a stable key, event type, target source, usage rights, and explicit fallback or silent policy.
4. Build the modular audio graph and category controls; compare world-positioned attack cues with selected-tower/non-positional feedback.
   - **Done when:** all AudioPlayer/Wire/Emitter or output routes, Faders, listener choice, and category settings are documented and pass a basic playback check.
5. Connect cues to server-committed attack/result messages; use animation markers only for optional alignment after the matching server event.
   - **Done when:** rejected attacks, empty target scans, stale IDs, failed projectiles, unapplied slows, and inactive aura states cannot produce a success cue.
6. Add event deduplication, old-round rejection, per-tower cooldowns, the global tower cap, shared tower/enemy voice limit, and high-priority alert handling.
   - **Done when:** cue playback is sampled or dropped as designed without delaying an old cue, duplicating one event, or suppressing boss/leak alerts.
7. Run all four towers at maximum placement and attack rates, then test the Tower Train aura, Bubble refresh, and Block Lobber instant/travel result paths.
   - **Done when:** captured event, sound, target health, status state, aura membership, and tower cadence agree under the chosen server contract.
8. Compare selected-tower, near/far spatial, camera pan/zoom, phone-speaker, headphone, low-volume, muted, and dense-wave mixes.
   - **Done when:** tower signatures remain distinct without masking route/enemy/alert information, and visible attack/status feedback remains adequate when muted.
9. Run the planned `TD-TOWER-AUDIO` cases and record audio, networking, and performance evidence on named devices.
   - **Done when:** executed cases include build revision, event IDs, active voices, cue counts/drops, device, expected/actual result, and capture; all other cases remain planned/unrun.
10. Update the target, cutlist, event guide, asset manifest, decision register, audio indexes, and matrix with chosen cues, measurements, rejected variants, and remaining gaps.
   - **Done when:** every attack sound traces to a committed server result and authorized asset, and every untested value remains labeled as a proposal.

## Quality checks

- The server selects targets, commits attacks, resolves damage, applies slow/aura, and owns reward/leak state.
- Launch, impact, status, and support sounds match their actual event; no cue implies a hit that did not occur.
- Rate limiting bounds attack sound even at twelve towers and while the Train's buff is active.
- Tower and enemy world sounds share a tested cap; boss/wave/leak alerts remain distinct.
- Muting audio does not hide damage, slow, aura, placement, or accepted/rejected state.
- Reused tower/event IDs cannot play a stale cue from an old round.
- All `TD-TOWER-AUDIO` cases remain planned/unrun until a later Studio pass.

## Pitfalls

- Playing a sound every time the Button Popper attack timer fires and creating a constant rapid rattle.
- Playing a Block Lobber impact cue when only its cosmetic projectile reached a position, without a server impact result.
- Cueing Bubble slow when the target was immune, invalid, or already in a refresh period.
- Playing a Toy Train sound on every aura scan or each recipient attack.
- Adding a separate network event for every shot and amplifying a sound spam problem into network work.
- Letting priority sampling suppress server-confirmed state or letting the local client choose an arbitrary sound asset.
- Treating a camera-positioned emitter as equally audible across every board zoom or device.
- Testing only a few towers and missing the maximum-cap attack rate.

## Lessons from tests

**Back:** [[Workflow Index]]
