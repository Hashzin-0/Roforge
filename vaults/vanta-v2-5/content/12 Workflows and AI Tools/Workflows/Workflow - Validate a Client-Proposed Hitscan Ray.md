---
tags: [roblox, workflow, fps, hitscan, security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/workspace/raycasting
---
# Workflow - Validate a Client-Proposed Hitscan Ray

## Goal

Evaluate an optional pattern where the client proposes a ray result for responsive feedback and the server validates the claim before applying any gameplay result. This is a later authorized test-build workflow; it does not replace the server-raycast baseline automatically.

## Tools

- [[Server-Validated Client-Proposed Hitscan Rays]]
- [[FPS Hit Timing and Bounded Lag Compensation]]
- [[Workflow - Build a Server-Validated Hitscan Weapon]] and [[FPS Port Test Matrix]]
- Studio multi-client mode and Network Simulator
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]

## Steps

1. **State the reason for a candidate.** Define the observed delay or hit-feel problem that the server-computed ray baseline does not satisfy. **Done when:** the decision register describes a measurable problem and the fairness tradeoff for shooter and target.
2. **Define a bounded request.** Specify shot/life/weapon IDs, permitted ray count, claimed origin, directions, endpoints, and maximum payload size; apply the per-player remote budget before ray work. **Done when:** every field has a type, server bound, and reject behavior. Use [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. **Keep weapon rules on the server.** Select fire interval, ammo, reload, range, spread, teams, and damage from server configuration. **Done when:** changing client-sent values cannot alter the server's accepted weapon rule.
4. **Check the player and shot sequence.** Verify live match/life, equipped weapon, ammo, reload, server fire cadence, and unique shot ID. **Done when:** a stale life or replayed request cannot add a hit, score, or reward, and duplicate state is scoped and bounded by life.
5. **Rebuild the allowed ray.** Use the allowed camera/aim input and server weapon config to compute valid direction(s); compare client results against them. **Done when:** out-of-arc aim and forged spread are rejected or clamped under a recorded, measured tolerance. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)
6. **Validate origin and endpoint.** Check the claimed origin against the character/weapon and the endpoint against range and server target hitboxes. **Done when:** origin teleporting and distant/fabricated target positions cannot produce a server-accepted hit. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)
7. **Check static server obstruction.** Raycast independently against server-visible static geometry with explicit filters. Keep moving characters out of this static line-of-sight rejection rule; latency can move them between client and server views. Define moving doors, shields, and destructible cover under a separate, explicit timing policy. **Done when:** a client that omits a static wall cannot cause through-wall damage, and the chosen policy for moving cover is documented and tested under latency. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Raycasting](https://create.roblox.com/docs/workspace/raycasting)
8. **Apply one authoritative result.** After validation, let the server decide ammo, damage, score, and elimination, then send the confirmed result to clients. **Done when:** each shot ID causes at most one server result and local hit UI can be corrected after rejection.
9. **Run paired cases.** Compare this candidate with the existing server-raycast baseline under matched inputs, devices, target paths, and network conditions. **Done when:** logs include accepted/rejected claims, false feedback, ping, target outcome, and obstruction evidence for each case.
10. **Record the choice.** Compare latency response, false accepts/rejects, exploit surface, complexity, and target/ shooter fairness. **Done when:** the decision register names the selected pattern, evidence, open risks, owner, and rollback condition. [[Workflow - Capture Roblox Target Decisions and Evidence]]

## Quality checks

- The client sends a bounded claim; the server recomputes allowed direction and owns all outcomes.
- Server checks include player/life/weapon state, origin, target, range, fire cadence, and static obstruction; moving cover has an explicit timing policy.
- Tolerances come from the target's measured behavior, not copied numbers.
- Predicted recoil/tracers stay provisional until a server response confirms the shot.
- Current-state validation and historical rewind are treated as separate choices.

## Pitfalls

- Treating a valid `Player` reference in a client result as proof that the target was hit.
- Trusting client-selected spread, damage, target, or hit zone.
- Checking target distance but forgetting to trace the path for server-side obstruction.
- Treating moving characters or cover as static obstruction can reject legitimate hits under latency; define a separate time policy for dynamic blockers.
- Using camera aim while ignoring the muzzle and close-wall geometry.
- Copying latency tolerances from Roblox's laser-tag sample or another experience.
- Assuming client-reported rays provide historical hitbox rewind.

## Lessons from tests

**Back:** [[Workflow Index]]
