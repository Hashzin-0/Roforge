---
tags: [roblox, workflow, tower-defense, camera, input, verification]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/input/input-action-system
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# Workflow - Implement and Verify the Toy Room TD Camera

## Goal

Implement and measure a single-owner camera and cross-device placement-input path for the proposed toy-room tower-defense board. This workflow is for a later, explicitly scheduled Studio build phase; it was not executed during the research pass.

## Tools

- Roblox Studio and a versioned copy of the target place
- [[Toy Room TD Camera and Placement Input]] and [[Toy Room TD Playmat Dimensions and Route Blockout]]
- Controller Emulator, device emulation, and named physical mobile/console targets when available
- [[Toy Room TD Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]
- Output and camera/raycast inspection scripts used only in the authorized test place

## Steps

1. Confirm the board revision, stable pad IDs, accepted camera/input decisions, device targets, and deferred-build authorization; keep proposal values distinct from confirmed settings.
   - **Done when:** the run record names the target revision, approved decisions, planned devices, and unrun case IDs before implementation begins.
2. Establish one client controller as the owner of camera `CFrame`, `Focus`, pitch, zoom, and pan state; choose Scriptable control only where the custom behavior requires it.
   - **Done when:** inspection shows no second local system writing those camera properties during the same game state.
3. Compare the fixed board-fit, bounded pan/zoom, perspective, and orthographic candidates on the same measured board geometry.
   - **Done when:** the selected projection, FOV mode or orthographic size, fixed pitch, min/max zoom, and reason are captured for each supported aspect ratio.
4. Fit the full board, route, all legal pads, objective, and HUD in landscape, portrait, and console-safe layouts; then add bounded local inspection and recenter.
   - **Done when:** recorded captures show complete full-board framing at the wide limit, useful local context at the close limit, predictable edge clamps, and a working recenter action.
5. Define semantic pan, zoom, recenter, board-select, placement-confirm, and cancel actions; bind and label them for keyboard/mouse, touch, and gamepad.
   - **Done when:** an input table and on-screen prompts match observed `PreferredInput`, with no control assigned conflicting meanings in one context.
6. Implement separate mouse/touch placement targeting and camera gestures; keep single-tap selection distinct from two-finger pan/pinch and middle-drag distinct from mouse click placement.
   - **Done when:** repeated gesture trials show no unintended tower select, placement, zoom, or camera movement across the tested device list.
7. Align preview rays to the current camera and coordinate space, snap to stable pad IDs, and keep any projected pad targets/range cues updated after camera or viewport changes.
   - **Done when:** known screen coordinates resolve to the expected pad before and after pan, zoom, orientation change, and safe-inset changes, with no stale or offset preview.
8. Send only the proposed stable IDs/transform inputs required by the chosen protocol and validate placement independently on the server.
   - **Done when:** invalid, stale, occupied, out-of-phase, unaffordable, and out-of-bounds requests produce a server rejection without charging currency or creating a tower.
9. Run the planned TD-CAM cases with keyboard/mouse, touch, and Controller Emulator; compare the client preview with server-accepted pad, tower range, and focus state, and verify button prompts for each controller type.
   - **Done when:** the run log contains build revision, input device, viewport/safe inset, camera settings, pad ID, expected/actual result, and evidence for each executed case.
10. Review failures, revise the decision register and matrix, and keep unexecuted cases marked planned/unrun.
   - **Done when:** every tested result is reproducible from its capture/log, remaining failures and open choices are listed, and no unrun case is reported as passing.

## Quality checks

- The camera controller is the only writer of its state and releases bindings/connections when disabled.
- The full-board frame and close inspection both preserve route, objective, and essential HUD readability.
- Bounds and zoom work after orientation/safe-area changes and do not drift when input ends.
- Camera controls do not steal catalog, inspector, modal, text-entry, focus-navigation, placement, or cancel input.
- Placement uses the correct screen/viewport ray coordinate convention; server decisions match the selected stable pad ID and reject client-only claims.
- Range display, ghost pose, pad marker, and server tower origin use the same measured coordinate convention.

## Pitfalls

- Leaving the default camera active while a custom script also writes `CFrame` causes competing camera movement.
- Assuming `ViewportSize`, `ScreenPointToRay`, `ViewportPointToRay`, and UI absolute coordinates share identical inset origins produces shifted touch/click placement.
- Binding a drag to both pan and selection, or using one-finger touch for both board placement and camera movement, creates accidental actions.
- Reusing a controller focus action for pan can strand focus outside the map or move the camera while a menu is open.
- Testing only one viewport misses crop, HUD, safe-area, and ray alignment failures on portrait screens and TVs.
- Treating a green client ghost/range preview as an authorization allows stale or manipulated placement requests.

## Lessons from tests

**Back:** [[Workflow Index]]

