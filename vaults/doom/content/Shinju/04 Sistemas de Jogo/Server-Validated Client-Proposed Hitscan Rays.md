---
tags: [roblox, game-systems, fps, hitscan, security, networking]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/classes/Player
---
# Server-Validated Client-Proposed Hitscan Rays

Roblox's laser-tag hit-detection tutorial demonstrates a client proposing ray results, then the server checking the data before applying damage. This is different from the server computing every raycast itself and from a custom historical hitbox rewind. Treat each client result as a claim, never a damage instruction. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Validation sequence

1. **Validate request structure.** Check that the shot ID, weapon ID, life ID, ray count, and result fields have expected types and bounded sizes. Roblox's sample checks that each result contains the expected CFrame and Player-or-nil shape. Reject malformed or excessive requests before expensive work. [Official sample](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)
2. **Validate the action context.** The server checks that the player is in a live round/life, holds the selected weapon, has ammo, and is not reloading or firing faster than the server weapon rule. Deduplicate shot IDs and reject stale life IDs. Add a separate remote abuse/cost budget before expensive ray work; see [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. **Recompute allowed shot geometry.** Use server-owned weapon configuration and allowed aim inputs to determine valid direction(s) and spread. The Creator Hub example recomputes the expected spread directions on the server and compares each reported direction within an authored tolerance. Do not use client-supplied damage, spread, range, or cooldown values. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)
4. **Bound the origin.** Check the claimed camera/muzzle origin against the server's current character and weapon state. If camera and muzzle differ, define which ray begins at the camera and which path must clear cover; otherwise a camera ray can imply a shot around a close wall. Roblox's sample checks that the shooter is close to the claimed ray origin. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits) · [[FPS Recoil Spread and Shot Contracts]]
5. **Check endpoint and target plausibility.** Confirm the claimed destination is within range and near the server's eligible target/hitbox. The Creator Hub example checks that the target character is near the reported beam endpoint. Choose target-specific tolerances from measurement; Roblox does not prescribe a universal value. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)
6. **Trace static obstruction on the server.** Independently raycast from the validated origin toward the claimed result using server-visible static geometry and intentional collision filters. Roblox's weapon-security guidance recommends checking static obstructions only: latency can make moving characters occupy different positions on the client and server and cause valid shots to be rejected. Treat moving doors, shields, or destructible cover as a separate target-specific timing policy. Client raycasts may also miss parts that have not streamed to that client, so the server must validate static visibility. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits) · [Raycasting](https://create.roblox.com/docs/workspace/raycasting)
7. **Apply and report the accepted result.** Only the server selects damage, hit zone, ammo use, score, and elimination. Send an accepted/rejected result so client hit feedback can correct its provisional state. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

The sample validates a client-proposed ray against the server's checks; it does not itself preserve historical target positions or solve every latency fairness case. Compare it with [[FPS Hit Timing and Bounded Lag Compensation]]. Use [[Workflow - Validate a Client-Proposed Hitscan Ray]] only when this claim-validation pattern is an intentional candidate; the vault's current baseline remains the server-computed ray in [[Workflow - Build a Server-Validated Hitscan Weapon]].

Do not copy the sample's tolerance numbers into another game. Measure false accepts and false rejects by ping, device, camera/muzzle offset, target size, and obstruction type. Keep all gameplay outcomes server-owned. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)

**Back:** [[Game Systems Index]]
