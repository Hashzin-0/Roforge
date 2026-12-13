---
tags: [roblox, genre, fps, viewmodel, camera, assets]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/players/tools
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Viewmodel and First-Person Visibility

Roblox's default `LockFirstPerson` mode hides the player's character parts locally but leaves equipped Tools visible. A Tool uses a `Handle` as its grip point by default, and `Tool.Grip` controls its held transform. Start with this built-in path before adding a separate arms-and-weapon viewmodel. [Camera guide](https://create.roblox.com/docs/workspace/camera) · [In-game tools](https://create.roblox.com/docs/players/tools)

## Built-in Tool pass

1. Put one `Handle` part or mesh inside the Tool; position the grip with the `Tool.Grip` CFrame.
2. Attach muzzle, sight, and animation marker attachments to stable weapon parts. Align the first-person sight and muzzle against the screen center and camera ray.
3. Use Roblox first person to check the Tool at actual display size. Fix clipping, near-plane cuts, oversized hands, muzzle crossing the reticle, and tool animation before building another rig.
4. Keep the server Tool and its equip/ammo state authoritative. A camera cosmetic cannot decide whether a shot hits. See [[FPS Recoil Spread and Shot Contracts]].

The grip pose is project-specific and the Creator Hub recommends experimenting with it. The local first-person composition may need different offsets than the third-person grip; record that offset in the asset manifest and verify both views. [In-game tools](https://create.roblox.com/docs/players/tools)

## Optional local viewmodel

If a separate viewmodel is necessary, build it as a client-only visual rig that follows `Workspace.CurrentCamera` after the default camera updates. A common pattern is an anchored local model with a stable pivot, moved once per rendered frame relative to the camera. Roblox documents `BindToRenderStep()` ordering, but does not provide a universal first-person viewmodel framework; rig topology, parenting, offset, and animation setup are project choices and must be verified. [RunService](https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep)

`BasePart.LocalTransparencyModifier` changes visibility only for that client and does not replicate. It is appropriate for a local visibility adjustment, not a server gameplay decision. The default first-person camera already hides the character, so avoid duplicating that behavior unless the design needs visible arms or a custom body. Restore the intended local visibility when leaving first person, dying, unequipping, or changing camera. [BasePart reference](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Camera guide](https://create.roblox.com/docs/workspace/camera)

Keep render-step work small. Unbind on unequip and respawn, and reacquire `Workspace.CurrentCamera` if the camera object changes. Do not make per-frame remote calls. A cosmetic viewmodel is not trusted for target selection, ammo, hit validation, or damage; the server still validates the shot. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Use [[FPS Camera and Weapon Feel Test Matrix]] and [[Workflow - Build and Verify FPS Camera and Weapon Feel]] before marking an alignment verified.

**Back:** [[Genres Index]]
