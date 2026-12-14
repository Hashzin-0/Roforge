---
tags: [roblox, tower-defense, camera, input, placement, cross-platform]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/input/input-action-system
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/classes/ContextActionService
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# Toy Room TD Camera and Placement Input

This is a proposed client camera and input contract for [[Toy Room Tower Defense Target]] and the coordinate proposal in [[Toy Room TD Playmat Dimensions and Route Blockout]]. The playmat spans X/Z `-50..50`; its suggested initial camera uses a high view, `55°` vertical FOV, and full-board fit. None of the camera controls, bounds, input bindings, projection choices, or placement previews below have been implemented or tested.

## Camera contract

Use one client-side camera controller as the only writer of `Workspace.CurrentCamera.CFrame`, `Focus`, and zoom state. The simplest target candidate is a high, fixed-angle board camera with bounded pan and zoom, plus a recenter action. Keep pitch and rotation fixed for the first pass. This preserves board orientation while allowing a player to inspect pads and towers; the simplest comparison baseline is a fully fixed board-fit camera.

Use the existing map note's `55°` vertical FOV as an untested perspective starting value. Roblox's Camera also supports orthographic projection, which is commonly suitable for isometric-style views. Compare perspective and orthographic framing in Studio before choosing one. If using perspective, deliberately select the `FieldOfViewMode` and fit camera distance on landscape and portrait viewports. If using orthographic, set `OrthographicSize` and `OrthographicMode` deliberately. Roblox documents the camera controls and coordinate spaces; it does not prescribe a tower-defense camera recipe. [Camera customization](https://create.roblox.com/docs/workspace/camera) · [Camera reference](https://create.roblox.com/docs/reference/engine/classes/Camera) · [FieldOfViewMode](https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode)

### Full-board distance estimates for the square map

The map note's `55°` is a **vertical field-of-view value**, not a camera pitch. No Test 003 image records the camera CFrame or pitch. The numbers below are geometric starting estimates for a directly overhead perspective view of the `100 × 100`-stud board. They assume the board plane is perpendicular to the camera look direction, a square safe frame of `s = 0.80`, and the nominal aspect ratios shown; they do not include HUD overlap, notches, wall/prop occlusion, or an oblique view.

With `FieldOfViewMode = Enum.FieldOfViewMode.Vertical` and `FieldOfView = 55`, let `V = 55°`, `a = safe frame width / safe frame height`, and `B = 100` studs. The camera-to-board-plane distance `D` must satisfy both axes:

```text
VisibleHeight = 2 × D × tan(V / 2)
VisibleWidth = a × VisibleHeight
D >= max(B / (2 × s × tan(V / 2)), B / (2 × s × a × tan(V / 2)))
```

| Nominal viewport | Height-only minimum | Width-only minimum | Perspective starting distance | Orthographic `Vertical` size for 80% board fit |
|---|---:|---:|---:|---:|
| Landscape `16:9` | `120.1` studs | `67.5` studs | `120.1` studs | `125.0` studs |
| Portrait `9:16` | `120.1` studs | `213.4` studs | `213.4` studs | `222.2` studs |

For orthographic framing, `OrthographicMode = Enum.OrthographicMode.Vertical` makes the vertical span equal `OrthographicSize`; the portrait view needs a larger vertical span because its horizontal span is narrower. These perspective and orthographic values are alternatives, not a camera selection. Creator Hub defines the FOV modes and orthographic sizing but does not give target-specific framing values. [Camera API](https://create.roblox.com/docs/reference/engine/classes/Camera) · [FieldOfViewMode](https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode) · [OrthographicMode](https://create.roblox.com/docs/reference/engine/enums/OrthographicMode)

If using an angled camera or the actual notched/safe playable region, reproject the four board corners and fit them to the measured safe rectangle; do not reuse the top-down distance as the final value. The current camera API's FOV is based on the camera's fullscreen area, so HUD and inset fit still need device capture. Record CFrame/pitch separately from `FieldOfViewMode` and FOV.

For the custom bounded camera, use `CameraType = Scriptable` and update `Focus` as well as `CFrame`. Preserve one camera owner, smooth user-requested motion locally, and do not run unnecessary render-step work when the camera is idle. Camera state is presentation only; it does not grant placement authority. [Camera customization](https://create.roblox.com/docs/workspace/camera)

### Bounds, zoom, and recenter

- At the widest zoom, fit all four board corners, the A–F route, every pad marker, objective, and required HUD inside the safe playable frame with the proposed 4-stud outer margin visible where possible. Re-evaluate after viewport orientation, safe insets, or HUD layout changes.
- At the closest zoom, keep a useful local portion of the board visible and preserve enough context to identify a nearby route segment and tower pads. Establish numeric near/far distance or orthographic-size limits only after measuring device views; no universal numeric zoom limits are asserted here.
- Clamp the camera focus to the playmat region, using X/Z `-50..50` as the source bounds and the rug margin as the visual edge. At the full-board fit limit, center the view rather than allowing drag to lose the route. At closer zoom, permit bounded inspection and stop further movement at the board edge.
- A single recenter action returns to the playmat center and the full-board fit view. Proposed bindings: `Home` on keyboard, a persistent HUD recenter button on touch/mouse, and `Y` on gamepad. These bindings are project proposals, not Roblox defaults.
- Use `ScreenGui.ScreenInsets` deliberately for interactive HUD controls. Roblox recommends safe insets for important UI. Do not assume `Camera.ViewportSize` equals the full rendered camera area on notched screens; calculate framing against the safe content region actually used by the HUD and verify on target devices. [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

## Semantic input map

Define semantic actions such as `CameraPan`, `CameraZoomIn`, `CameraZoomOut`, `CameraRecenter`, `BoardSelect`, `PlacementConfirm`, and `PlacementCancel`, then bind controls by input context. Prefer the current Input Action System for shared actions and update prompts from `UserInputService.PreferredInput`. Avoid binding one physical control to both camera movement and a gameplay/UI action in the same context. [Input](https://create.roblox.com/docs/input) · [Input Action System](https://create.roblox.com/docs/input/input-action-system) · [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService)

| Device | Pan and zoom proposal | Select/place and cancel proposal | Conflict rule |
|---|---|---|---|
| Keyboard and mouse | Middle-mouse drag pans; wheel changes zoom; `Home` recenters. | Click a catalog card, then click a valid board pad to place; right-click or `Esc` cancels the ghost. | A left click remains selection/placement; only a middle drag pans. Ignore camera actions while typing or interacting with a captured UI control. |
| Touch | Two-finger pan and pinch zoom on the board area; a visible recenter button. | One-finger tap selects a catalog item or a pad; a visible cancel button exits placement. | Do not interpret a one-finger tap/drag as camera pan while a placement ghost is active. Ignore gestures consumed by UI and keep touch controls clear of safe-area edges. |
| Gamepad | Right thumbstick pans; shoulder buttons step zoom; `Y` recenters. | Use focusable catalog controls and focusable pad targets that follow their projected TDPAD locations; semantic Accept/Back actions confirm and cancel (commonly A/B-style face buttons, with device-correct prompts). | Keep standard UI focus navigation available. Disable board camera actions while a modal or text entry has focus; ensure off-screen pad targets can be reached after zoom/pan or recenter. |

These bindings are a coherent Version A proposal and may change after Controller Emulator and device checks. Roblox's Input Action System supports actions bound across hardware; `UserInputService.TouchPan` and `TouchPinch` expose touch gestures, while gamepad input can be checked with Controller Emulator. [Input](https://create.roblox.com/docs/input) · [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [Gamepad input](https://create.roblox.com/docs/input/gamepad)

## Placement preview and ray alignment

1. Keep catalog selection, ghost pose, pad highlight, and range preview local and provisional. The client may use a camera ray to preview a board point, snap it to the stable `TDPAD_01`–`TDPAD_13` IDs, and show an invalid reason.
2. Use `Workspace.CurrentCamera` and the correct ray helper for the coordinate source: use `ScreenPointToRay()` for core-UI screen coordinates; use `ViewportPointToRay()` for viewport coordinates. The viewport helper does not account for Core UI insets, while UI absolute positions use a different inset coordinate system. Convert consistently, especially for touch and safe-area UI. [Camera ray methods](https://create.roblox.com/docs/reference/engine/classes/Camera)
3. Recompute a board hover point when pointer/touch position changes, camera pan/zoom changes, or viewport orientation/safe-area layout changes. Exclude the local ghost, character, and non-target effects from preview raycasts. A miss or a ray blocked by a non-placeable prop must not show a valid pad.
4. Prefer world-space range circles anchored to the candidate tower/pad so they remain aligned naturally as the camera moves. If using screen-space labels or pad buttons, reproject their world positions after camera and viewport changes. Keep range centers and radii tied to the same tower origin/stat data used by the server.
5. Send the proposed stable pad ID and tower ID to the server. The server resolves the canonical transform and independently validates owner, match phase, unlock, cost, occupancy, map revision, allowed pad, path clearance, and placement count before deducting currency or spawning a tower. Client ray hits, colors, and previews never authorize placement. [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[Tower Defense Placement and Targeting]]

For device layouts, let interactive controls adapt to orientation and safe areas. For gamepad, preserve visible focus and a route back to the catalog, pad targets, inspector, and cancel action. Use [[Target Input Mapping for FPS TD and Collection UI]] for shared cross-platform UI rules and [[Tower Defense Placement and Targeting]] for server placement rules.

Use [[Toy Room TD HUD and Tower Panel Layout]] and [[Workflow - Build and Verify Toy Room TD HUD]] for the target-specific wave/status strip, catalog/inspector composition, result state, and focus return behavior. The layout remains untested.

## Planned verification

Add these checks to [[Toy Room TD Test Matrix]] before implementation. They are planned and unrun:

- Compare fixed board-fit, bounded pan/zoom, perspective, and orthographic candidates on the same 100-stud greybox.
- Verify min/max zoom, edge clamps, recenter, and full-board route/objective visibility at landscape, portrait, and console-safe layouts.
- Confirm drag/pinch/pan actions do not trigger placement, tower selection, or UI focus movement; confirm a placement ghost can always be canceled.
- Compare touch and mouse rays against the same known pad under Roblox topbar/device safe insets and after a viewport rotation.
- Confirm controller pan/zoom does not steal GUI navigation; catalog, each reachable pad, inspector, recenter, confirm, and cancel remain focusable.
- Compare the local ghost/range preview with the canonical server pad, range result, and accepted/rejected placement response.

**Back:** [[Game Systems Index]]
