---
tags: [workflow, roblox, integration, vertical-slice, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
---
# Workflow - Integrate a Roblox Game Vertical Slice

## Goal

Connect one complete player journey across server systems, saved data, UI, map, assets, lighting, VFX, animation, audio, input modes, accessibility, and evidence capture.

## Tools

- A written player journey and acceptance criteria
- [[Roblox Feature Contract Template]] and [[Roblox Asset Manifest Template]]
- Versioned project/source and recoverable Studio test place
- Server system contracts, UI state tables, and asset inventory
- [[Roblox Vertical Slice Integration Test Matrix]] and the relevant target-specific test matrix
- Studio playtest, multi-client/device simulation, Output, and screenshot capture
- [[Workflow - Self-Check a Roblox Build]] evidence log

## Steps

1. **Choose one journey.** Define entry, main action, success, failure/death, reward, and exit/next action for one target mode. **Done when:** one player story has observable start and end conditions.
2. **Create a cross-system contract table.** For every event, record the authoritative owner, client request, validated result, UI state, asset/effect cue, and persistence requirement. **Done when:** each subsystem has named inputs, outputs, and failure handling.
3. **Lock stable IDs and shared data.** Define player, item, enemy, tower/weapon, animation, effect, and setting IDs and their versioned configuration. **Done when:** UI labels, scripts, assets, and test cases point to the same IDs.
4. **Prove the server path first.** Implement the minimum authoritative state transitions and negative request validation before adding polish. **Done when:** forged, duplicate, stale, or out-of-order requests cannot award or mutate state.
5. **Connect one UI route.** Build the screens, HUD, loading, empty, disabled, error, and result states for that journey. **Done when:** every visible control has an action and every state has a real data source.
6. **Connect the playable space and assets.** Import or build only the models needed for the route; check scale, pivots, collision, sightlines, and spawn/exit paths. **Done when:** the entire journey can be traversed without missing assets or blocked interaction.
7. **Add synchronized presentation.** Trigger animation markers, VFX, positional audio, music/UI mix, and camera feedback from explicit state events. **Done when:** effects occur once for the correct accepted event and do not conceal gameplay or objectives.
8. **Apply input and accessibility rules.** Map actions for keyboard, touch, and controller; persist only intended settings and honor reduced-motion behavior. **Done when:** the same core action and exit path work on each target input profile.
9. **Run the integration matrix.** Use [[Roblox Vertical Slice Integration Test Matrix]] with the target-specific FPS, TD, or shop matrix. Test the full journey in solo client/server, multi-client when interactions require it, device profiles, and relevant network conditions. **Done when:** every applicable common and target-specific case has a result and test IDs cover normal, rejected, interruption/death, reconnect, and cleanup paths; unrun cases remain marked Not run.
10. **Capture evidence and regressions.** Record build revision, mode, action, expected/actual state, Output interval, screenshot, and untested paths. **Done when:** the handoff can be repeated from a clean start and every remaining defect has an owner/next action.
11. **Retest after changes.** Re-run the affected test and all dependent journey checks after a system contract, data schema, asset, or shared UI change. **Done when:** the evidence log identifies the exact passing revision and preserves any earlier failure.

## Quality checks

- Server authority is clear for all durable, competitive, and purchase-related state.
- UI and effects consume the same accepted event rather than maintaining duplicate state.
- Asset IDs, map collision, spawn paths, and animation/effect references resolve in the test build.
- Audio, motion, UI focus, and visual contrast remain usable with accessibility settings enabled.
- Client/server, multi-client, and device evidence are labeled by actual test mode.

## Pitfalls

- Building each subsystem in isolation and connecting them only at the end.
- Letting a client visual prediction become an authoritative score, reward, or purchase.
- Reusing stale catalog IDs or schemas between UI, server, and assets.
- Treating a clean Output panel or one screenshot as end-to-end success.
- Claiming an integration pass for paths, devices, or player counts not exercised.

## Lessons from tests


**Back:** [[Workflow Index]]
