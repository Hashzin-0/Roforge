---
tags: [roblox, game-systems, fps, weapons, security, game-feel]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep
  - https://create.roblox.com/docs/reference/engine/classes/Camera
---
# FPS Recoil, Spread, and Shot Contracts

Keep perceived recoil separate from the server's shot decision. The client can immediately play a local recoil and muzzle effect for responsiveness. The server owns weapon configuration, ammo, cadence, spread/hit validation, target checks, damage, and the accepted result. A client-provided target is evidence to validate, never an instruction to damage. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[Combat, Hitboxes, and Guns]]

## Keep the parts of the shot in agreement

Represent each shot as a server-owned weapon ID, shot sequence/life ID, server-approved muzzle or camera-origin policy, aim direction, fire timestamp/cadence, and resulting server ray. Validate the character, equipped weapon, ammo, reload state, origin proximity, range, obstruction, team, and target state. Do not replicate each camera frame; send one bounded shot request per accepted input. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Raycasting](https://create.roblox.com/docs/workspace/raycasting)

If camera aim and weapon muzzle do not start at the same point, check the path from the muzzle to the intended shot direction so a close wall cannot be bypassed by a camera ray. For a hitscan game, choose one documented authority rule: the server resolves the shot from its validated aim data and current world state, then sends the accepted impact. If latency requires prediction, the client may show a provisional cosmetic cue; only the server result changes health, score, or a confirmed hit marker.

## Recoil and spread as tunable game data

Store values in the server weapon definition, not in client payloads. Example fields: `hipSpreadDegrees`, `adsSpreadDegrees`, `movingSpreadMultiplier`, `jumpSpreadMultiplier`, `pitchKickDegrees`, `yawKickRangeDegrees`, `recoilReturnRate`, and `adsRecoilScale`. Recoil camera movement is a client presentation; spread and accepted damage remain server-owned.

For a first balance pass, keep hip and ADS spread distinct, increase spread while moving only if the game rewards stopping to aim, and let the recoil return without erasing player camera input. Clamp accumulated recoil and reset or transform it deliberately on weapon switch, ADS state change, death, and respawn. These are design patterns; Roblox does not prescribe specific shooter recoil numbers.

Keep the server's hit-time policy explicit. The current-state raycast in the hitscan workflow is the baseline; Server Authority movement rollback does not itself rewind target hitboxes to the shooter's view time. If latency tests justify a custom history query, record the time source, server-owned rewind bounds, obstruction policy, and timestamp-abuse tests before adopting it. See [[FPS Hit Timing and Bounded Lag Compensation]] and [[Workflow - Choose and Test an FPS Hit-Time Policy]]. [Server Authority](https://create.roblox.com/docs/projects/server-authority)

An untested starting hypothesis for a low-kick port rifle is 0.30° stationary hip spread, 0.18° ADS spread, 1.5× moving spread, 0.45° upward camera kick per accepted shot, ±0.18° yaw kick, and 0.16-second return response. These numbers are not balanced or playtested. Tune one variable at a time and record accuracy, time-to-kill, missed shots, target range, and control comfort. A spring/damped return can use delta time, but its constants must be tuned with the gamepad and touch camera paths too.

For camera timing and reduced motion, use [[Roblox Camera Modes and Field of View]] and [[ADS Input and FOV Transitions for Roblox FPS]]. For reticle states, use [[FPS Reticle and Shot Feedback]].

Keep each local recoil/tracer response provisional and correlate the server result to that shot's life, round, and weapon context. Use [[FPS Shot Acknowledgments and Feedback Reconciliation]] and [[Workflow - Reconcile FPS Shot Feedback]] for delayed and stale responses.

**Back:** [[Game Systems Index]]
