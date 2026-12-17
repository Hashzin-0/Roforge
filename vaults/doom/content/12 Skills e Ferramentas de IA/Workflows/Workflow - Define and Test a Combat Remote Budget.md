---
tags: [roblox, workflow, fps, remote-security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Workflow - Define and Test a Combat Remote Budget

## Goal

Choose server-side weapon cadence, remote abuse limits, request bounds, and shot deduplication for a combat action. This is a future-use workflow for a later authorized test build; it does not provide FPS tuning evidence until the cases are run and recorded.

## Tools

- [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]
- [[Server-Validated Client-Proposed Hitscan Rays]]
- [[Workflow - Validate a Client-Proposed Hitscan Ray]] and [[FPS Port Test Matrix]]
- [[Roblox Playtest and Tuning Run Log Template]] and [[Roblox Target Decision Register Template]]
- Studio multi-client mode, Server & Clients view, and Network Simulator

## Steps

1. **Name the weapon behavior.** Record whether it is semi-auto, automatic, or a bounded burst, including the intended maximum legitimate fire cadence. **Done when:** the server weapon configuration defines fire interval, ammo, reload, and burst rules for each weapon. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
2. **Separate the limits.** Set a weapon gameplay cadence and a per-player remote abuse/cost budget as distinct controls. **Done when:** the decision register explains what each limit blocks and neither relies on an undocumented engine throttle number. [Rate limiting](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. **Tune a burst budget.** Use a server-side limiter such as a token bucket for allowed bursts and expensive work; compare capacity/refill with the fastest legitimate weapon behavior. **Done when:** every rate parameter has a measured target rationale and valid maximum-rate fire remains possible.
4. **Bound the payload.** Define supported fields, identifier size, numeric ranges, and ray count from server weapon configuration. Reject non-finite values, unexpected structures, and oversized ray lists before per-ray checks. **Done when:** no client field can select damage, spread, cooldown, ammo, or an arbitrary work count. [Remote arguments](https://create.roblox.com/docs/scripting/events/remote) · [Performance](https://create.roblox.com/docs/performance-optimization/improve)
5. **Scope shot identity.** Decide the application-level shot ID and active-life scope; deduplicate before geometry work and bound recent-ID memory. **Done when:** repeating the same request cannot apply a second result, stale-life IDs fail, and a new life cannot inherit an unbounded cache.
6. **Order the server checks.** Apply the request budget, validate shape, confirm live player/weapon/ammo/reload state, enforce cadence, deduplicate, validate hit geometry, then commit the result. **Done when:** malformed or over-budget requests cannot reach raycasts/damage, and repeated events cannot spend ammo or award damage twice.
7. **Protect the commit.** Keep shot reservation, ammo change, damage, and score in a non-yielding section or guarded transaction; do not yield between the duplicate check and authoritative state change. **Done when:** simultaneous/reentrant requests cannot pass the same check and both apply. [Remote callback ordering](https://create.roblox.com/docs/scripting/events/remote)
8. **Bound state cleanup.** Clear per-player limiter state on leave and rotate/clear shot IDs on life transitions. **Done when:** the test log shows no stale shot or limiter state survives a new life or player departure. [Rate-limiter cleanup](https://create.roblox.com/docs/scripting/security/client-server-boundary)
9. **Run paired cases.** Compare legitimate maximum-rate and designed burst inputs with remote spam, duplicates, malformed payloads, and repeated respawns. **Done when:** logs include accepted/rejected count, validation work/rays per request, server response, ammo, damage, and cleanup evidence for each run.
10. **Record the selected budget.** Compare valid-shot acceptance, burst behavior, false rejects, worst-case validation work, and memory cleanup. **Done when:** the decision register records selected limits, evidence, open risks, owner, and rollback condition. [[Workflow - Capture Roblox Target Decisions and Evidence]]

## Quality checks

- Server-owned weapon rules remain distinct from the per-player remote abuse/cost limit.
- The limiter runs before expensive ray validation; payload shape, numeric values, and maximum ray count are bounded.
- Shot IDs are treated as application deduplication only, and state is scoped and cleaned up by player/life.
- The authoritative commit cannot race across a yielding or reentrant callback.
- No generic engine throttle or example rate is presented as a universal weapon setting.

## Pitfalls

- Treating Roblox's engine throttle as the game's fire cadence; reliable excess events may be processed later.
- Setting a token bucket below a weapon's valid automatic-fire rate.
- Letting client ray count or nested tables decide server work.
- Treating a client shot ID as proof of a valid shot or as protection from all replay patterns.
- Yielding between duplicate detection and ammo/damage commit.
- Keeping limiter or recent-ID tables forever after respawn or player departure.
- Using `UnreliableRemoteEvent` for damage, ammo, or another critical outcome.

## Lessons from tests

**Back:** [[Workflow Index]]
