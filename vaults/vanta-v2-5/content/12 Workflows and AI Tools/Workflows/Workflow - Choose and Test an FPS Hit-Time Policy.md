---
tags: [roblox, workflow, fps, hitscan, security, latency]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/studio/network-simulator
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
---
# Workflow - Choose and Test an FPS Hit-Time Policy

## Goal

Choose from measured evidence whether the target FPS should keep a current-state server raycast or evaluate a custom, bounded historical hit test. Preserve server authority for every gameplay outcome. This workflow is for a later authorized test build; no target changes are made during research.

## Tools

- [[FPS Hit Timing and Bounded Lag Compensation]]
- [[Workflow - Build a Server-Validated Hitscan Weapon]]
- [[FPS Port Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]
- Studio multi-client testing and current Network Simulator documentation
- [[Workflow - Diagnose a Server Authority Test Run]] when using an optional Server Authority candidate
- [[Roblox Target Decision Register Template]]

## Steps

1. **State the fairness question.** Describe a concrete case such as a target crossing cover between the shooter's view and server arrival. **Done when:** the question says who should receive the benefit and what observable result would count as fair. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
2. **Check current engine capabilities.** Review current Creator Hub and official release sources for hit-rewind support; keep custom rewind separate from Server Authority movement rollback. **Done when:** the decision register names the verified current API or records that no built-in shooter rewind is documented in the checked sources. [Server Authority](https://create.roblox.com/docs/projects/server-authority) · [Full-release notes](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)
3. **Define the server's shot invariants.** Specify match/life, equipped weapon, ammo, reload, cadence, shot sequence, origin, aim, team, obstruction, hit zone, damage, and score ownership. **Done when:** a client claim cannot bypass an invariant or directly set a hit result. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
4. **Choose the baseline timing rule.** Use a server raycast against the current world unless measured target evidence justifies another candidate. Keep local recoil and tracer provisional. **Done when:** the baseline rule and its expected latency tradeoff are written before the first run. [[Workflow - Build a Server-Validated Hitscan Weapon]]
5. **Capture latency and run identity.** Record build, place copy, player/device, scenario, server outcome, `Player:GetNetworkPing()`, and separate inbound/outbound Network Simulator settings. **Done when:** the log captures the round-trip value and network configuration without calling RTT an exact one-way view delay. [Player API](https://create.roblox.com/docs/reference/engine/classes/Player) · [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)
6. **Design a bounded-history candidate only if needed.** If the baseline misses the written fairness goal, define the server's history length, selected time, geometry query, and treatment of moving cover and the shooter's own position. **Done when:** the candidate states its rewind limit and world-state policy, and identifies its remaining evidence gaps.
7. **Reject manipulated time and hit claims.** Test old/future timestamps, invalid shot IDs, duplicate requests, stale life IDs, target claims, and out-of-range origins. **Done when:** the server's recorded reason for every accepted/rejected case matches the written policy and client timestamps cannot choose unbounded history. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
8. **Compare repeatable network conditions.** Run the same encounter under a baseline and representative inbound/outbound latency, jitter, and loss; include moving targets and cover. **Done when:** each run preserves its settings, shot IDs, ray/history result, hit confirmation, and server state. [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)
9. **Measure both players' outcomes.** Compare hit acceptance/rejection, behind-cover hits, time-to-confirmation, false hit feedback, and the shooter's and target's reported experience. **Done when:** the result log includes both sides' outcomes and no single high-ping run determines the policy.
10. **Record the decision and reversal rule.** Compare fairness, exploit surface, performance, and implementation complexity. **Done when:** the decision register names the selected policy, rejected options, evidence, unresolved risks, owner, and the condition for reconsidering it. [[Workflow - Capture Roblox Target Decisions and Evidence]]

## Quality checks

- A current-state server raycast and any historical hitbox query are described as separate policies.
- `GetNetworkPing()` RTT and `GetServerTimeNow()` estimates are not treated as proof of client shot time.
- Server history and the rewind window are controlled by server logic; client-provided times and targets remain untrusted.
- The policy accounts for static and moving obstruction and records the shooter and target's perspective.
- No damage, score, ammo, or elimination comes from client prediction alone.

## Pitfalls

- Assuming Server Authority movement rollback automatically rewinds other players for a hitscan shot.
- Dividing RTT by two and treating it as the exact one-way time a player saw a target.
- Trusting a client timestamp, ping report, target instance, or hit part without bounds and server validation.
- Rewinding target hitboxes while silently mixing historical targets with current moving cover.
- Failing to consider how accepted hits from behind cover feel to the target.
- Choosing rewind limits from another game or community script instead of target evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
