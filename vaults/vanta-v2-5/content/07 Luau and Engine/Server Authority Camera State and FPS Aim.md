---
tags: [roblox, engine, server-authority, camera, fps, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
---
# Server Authority Camera State and FPS Aim

Roblox's Server Authority full-release announcement replaces the old camera `InputAction` path. `Player.InputContexts.CameraContext.CameraAction` is no longer available or synchronized. Use `Player:GetCameraState()` for the current camera state in a Server Authority game. [Full-release camera API change](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993) · [Player API](https://create.roblox.com/docs/reference/engine/classes/Player)

## What the method returns

`Player:GetCameraState()` returns a `CameraState` dictionary with `CFrame`, `FieldOfView`, and `ViewportSize`. The method requires Server Authority. A client can call it only for `Players.LocalPlayer`; a server can call it for any `Player`. Roblox lists aim/look-direction logic in server-authoritative gameplay as a server-side use. [GetCameraState](https://create.roblox.com/docs/reference/engine/classes/Player)

The `CFrame` is replicated with that player's input stream, alongside movement and actions. `FieldOfView` and `ViewportSize` use ordinary client-to-server property replication. They are not synchronized with the input stream and can update on a different cadence. Treat the fields as separate timing signals; don't assume all three describe one atomic simulation frame. [Camera state replication](https://create.roblox.com/docs/reference/engine/classes/Player)

## Use camera direction as input, not proof

On the server, the camera transform can supply a view direction for a shot request:

```lua
local cameraState = player:GetCameraState()
local aimDirection = cameraState.CFrame.LookVector
```

This is aim input from the client. It does not prove the player may fire, that the claimed target is valid, or that damage should apply. Validate the active match and life, equipped weapon, ammo, reload state, cadence, origin policy, range, obstruction, target state, and hit plausibility on the server. Raycast and apply damage from the server's accepted shot; ignore any client-selected target as an instruction. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[FPS Recoil Spread and Shot Contracts]]

Use `CFrame.LookVector` for a direction signal. Keep FOV, viewport size, reticle placement, and viewmodel alignment in presentation logic. A client changing its viewport or FOV must not change the server's damage, ammo, or score decision. If aim is predicted locally, show only provisional feedback until the server accepts the shot. [Camera state](https://create.roblox.com/docs/reference/engine/classes/Player) · [[Server Authority Model and Prediction]]

## Migration and test plan

When evaluating Server Authority, search custom input setup and scripts for `CameraContext` and `CameraAction`. Remove dependencies on the old camera action and check the current default camera path and any custom camera. The release notes describe the breaking change; the current `Player` reference documents `GetCameraState()` and its return fields. [Full release](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993) · [Player API](https://create.roblox.com/docs/reference/engine/classes/Player)

Test the camera state on client and server, with FOV changes, viewport resizing, ADS, respawn, and poor network conditions. Verify that the CFrame stays aligned with the accepted input frame, and that separately replicated FOV or viewport changes do not authorize hits. These are planned checks; this vault has no measured Server Authority FPS run yet. Use [[Workflow - Evaluate Server Authority for a Roblox FPS]] and its conditional cases in [[FPS Port Test Matrix]].

**Back:** [[Roblox Engine and Luau Index]]
