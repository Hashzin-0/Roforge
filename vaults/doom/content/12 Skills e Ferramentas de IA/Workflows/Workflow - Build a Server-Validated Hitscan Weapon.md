---
tags: [workflow, roblox, combat, weapon, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/players/tools
---
# Workflow - Build a Server-Validated Hitscan Weapon

## Goal

Create a weapon with responsive client feedback and server-authoritative ammo, hit validation, damage, and elimination credit.

## Tools

- Tool or action input and a client camera/reticle
- LocalScript for input and cosmetic feedback
- RemoteEvent for shot requests/results
- Server weapon configuration and hit validation
- `Workspace:Raycast()` and `RaycastParams`
- [[FPS Recoil Spread and Shot Contracts]] and [[FPS Camera and Weapon Feel Test Matrix]]
- [[FPS Hit Timing and Bounded Lag Compensation]] and [[Workflow - Choose and Test an FPS Hit-Time Policy]]
- Optional alternative: [[Server-Validated Client-Proposed Hitscan Rays]] and [[Workflow - Validate a Client-Proposed Hitscan Ray]]

## Steps

1. **Define the weapon config.** Set stable weapon ID, range, fire interval, magazine, reload time, damage, teams, and animation/VFX IDs on the server. **Done when:** no gameplay values come from a client payload.
2. **Build input and immediate effects.** Detect activation locally, play a local muzzle flash/recoil, and send origin/aim data once per accepted input. A local hit guess stays provisional. This workflow's baseline keeps the server computing the ray; choose client-proposed hit results only through a separate documented target decision. **Done when:** the weapon responds immediately without local damage changes or confirmed-hit UI.
3. **Validate the request.** Server checks equipped weapon, character/alive state, ammo, reload state, cooldown, and origin proximity. **Done when:** invalid state and spam requests are rejected with no ammo or damage changes.
4. **Validate the shot.** Use a current-state server raycast as the documented baseline; check filters, static obstruction, target proximity, team, and alive state. If the measured target later needs a custom historical hit test, follow [[Workflow - Choose and Test an FPS Hit-Time Policy]] and keep it a separate, server-validated policy. **Done when:** shots cannot pass through static walls or damage a target the server cannot validate under the selected hit-time rule.
5. **Apply and replicate results.** Server decrements ammo, applies damage, updates kill credit, and broadcasts the accepted impact. **Done when:** every client sees the same outcome and the server log records one hit.
6. **Test edge cases.** Check reload timing, latency, respawn, tool switching, target death, walls, two clients, camera cleanup, ADS cancel, and stale character references. **Done when:** no duplicate hit, free ammo, stuck FOV, lingering render binding, or false confirmed hit appears.

## Quality checks

- The client sends a request rather than a target-to-damage command.
- Server tolerance for latency is measured and bounded.
- Cosmetic predicted hits are corrected if the server rejects them.
- Hit markers and score are driven only by the accepted server result.
- All actions are tested with simulated network delay.

## Pitfalls

- Trusting `Touched` on a client-owned part.
- Letting the client choose damage or fire rate.
- Raycasting through the shooter's own character.
- Replicating every camera frame instead of one shot request.

## Lessons from tests


**Back:** [[Workflow Index]]
