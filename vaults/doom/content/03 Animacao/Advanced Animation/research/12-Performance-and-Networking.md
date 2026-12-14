---
title: Performance and networking
date: 2026-10-15
tags: [research, performance, network]
---

# Performance and networking

## Facts

- **[Official]** `UnreliableRemoteEvent` suits "ephemeral events including effects that are only relevant for a short time". Lost events aren't resent and don't wait for earlier ones, which gives lower latency and less traffic. ([UnreliableRemoteEvent](https://create.roblox.com/docs/reference/engine/classes/UnreliableRemoteEvent), [Remote events](https://create.roblox.com/docs/en-us/scripting/events/remote))
- **[Official]** RemoteEvent and UnreliableRemoteEvent are each limited to **about 500 requests per second per client**, shared by every remote of that type.
- **[Official]** Particles: the lowest emission rate that still looks right, and testing at the low and high quality levels. **[Community]** `:Emit()` skips the automatic quality scaling.
- **[Official]** SurfaceAppearance looks different by device and quality level; check it on low settings and mobile.
- **[Community]** Shapecasts cost more than raycasts. Our sweep does 10 points × 3 sub-steps = 30 sphere casts per frame, only during hit windows (about 0.15 s per attack). That's fine for one player. *[Assumption: re-measure with many players]*

## Our game now

| Item | Status |
|---|---|
| Combat remotes | `AttackStart`, `Hit` (reliable, gameplay ✔); `HitFX`, `SwingFX` (reliable, **cosmetic**) |
| StreamingEnabled | true ✔ (needed for the big map) |
| FX instances | a new Part + emitters per hit, destroyed with Debris (1.5 s) |
| Sound | templates preloaded and cloned per play |
| Debug | `ShowHitboxes` draws segments only when on |

## What to do

- [ ] **Move `HitFX` and `SwingFX` to `UnreliableRemoteEvent`.** They're cosmetic: a dropped effect is harmless, and the latency gets lower. Keep `AttackStart` and `Hit` reliable.
- [ ] Measure with the MicroProfiler / Script Profiler in a 4–8 player multiplayer test once enemies exist (the robloxstudio MCP has `capture_micro_profiler` / `capture_script_profiler`).
- [ ] Pool the FX holder parts if a fight makes more than about 20 hits per second *[Assumption]*.
- [ ] Map phase: StreamingEnabled with a sensible `StreamingTargetRadius`, region budgets for parts and particles, and `ModelStreamingMode` for important models.

Related: [[04-Hit-Detection-and-Netcode|04]], [[08-VFX|08]]
