---
tags: [roblox, game-systems, camera, first-person, fps]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/reference/engine/enums/CameraMode
  - https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode
---
# Roblox Camera Modes and Field of View

Each player client has its own `Workspace.CurrentCamera`. The built-in camera can handle ordinary third-person and first-person control; custom camera code is needed only when the game's camera behavior requires it. `CameraType = Scriptable` transfers camera movement responsibility to the experience, including updating `Focus` each frame. [Customize the camera](https://create.roblox.com/docs/workspace/camera) · [Camera reference](https://create.roblox.com/docs/reference/engine/classes/Camera)

## First-person choices

- `Player.CameraMode = Enum.CameraMode.LockFirstPerson` keeps the default camera in first person. Roblox makes the player's character parts invisible to that player except for equipped Tools. This is the simplest starting point for a shooter that does not need a custom camera rig. [Camera guide](https://create.roblox.com/docs/workspace/camera)
- `Enum.CameraMode.Classic` keeps the normal zoomable camera. `CameraMinZoomDistance` and `CameraMaxZoomDistance` bound zoom in studs; the server can set the player's defaults, or edit `StarterPlayer` defaults for future players. [Player reference](https://create.roblox.com/docs/reference/engine/classes/Player) · [Camera guide](https://create.roblox.com/docs/workspace/camera)
- Use `Scriptable` for a camera that must follow a nonstandard rig or trajectory. Keep an explicit owner for `CFrame`, `CameraSubject`, and `Focus`; two scripts writing camera state create hard-to-debug drift.

## Field of view

`Camera.FieldOfView` is vertical FOV, clamped from 1 to 120 degrees and defaulting to 70. Roblox warns that very low or high FOV can disorient players. `FieldOfViewMode` controls which measurement remains constant when the viewport changes: Vertical, Diagonal, or MaxAxis. Choose the mode deliberately and test on portrait and landscape screens. [Camera reference](https://create.roblox.com/docs/reference/engine/classes/Camera) · [FieldOfViewMode](https://create.roblox.com/docs/reference/engine/enums/FieldOfViewMode)

For an FPS target, keep the engine's default camera for look control unless the design needs a full custom rig. Treat any hip-fire, ADS, sprint, or injury FOV numbers as game-design values to test, not Roblox-required settings. See [[ADS Input and FOV Transitions for Roblox FPS]].

## Update timing

`RunService:BindToRenderStep()` can order a client camera effect relative to Roblox's camera update. The documented camera priority is 200; a larger number runs later. Keep render-bound callbacks short because rendering waits for them. Use a per-frame callback only for a visual that must track camera motion, and always unbind it when the weapon or character ends. [RunService reference](https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep) · [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler)

**Back:** [[Game Systems Index]]
