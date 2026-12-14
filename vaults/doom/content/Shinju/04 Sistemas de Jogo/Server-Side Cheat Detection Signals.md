---
tags: [roblox, game-systems, security, anti-cheat, detection]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/server-side-detection
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Server-Side Cheat Detection Signals

Use detection after basic server validation is in place. A heuristic flags behavior that is technically possible but highly unlikely under the game's rules. A signal is evidence for review, not automatic proof. Roblox recommends server-side detection, preventing the exploit's effect first, and reversible consequences when confidence is lower. [Server-side detection](https://create.roblox.com/docs/scripting/security/server-side-detection)

## Build a game-specific baseline

| Signal | Derive the baseline from | Example question |
|---|---|---|
| Fastest completion | Shortest legal route, maximum legal speed, required actions, and authorized skips | Could this player reach the objective in the recorded time using any intended route or ability? |
| Rate of gain | Maximum legitimate reward rate across rounds, boosts, events, and concurrent sources | Could the server grant this much currency, XP, score, or inventory in this interval? |
| Action cadence | Legal cooldowns, animation/state gates, rate limits, and variation in legitimate input timing | Is the sequence implausibly regular or tightly clustered after accounting for cooldowns and normal action timing? |
| Impossible state transition | Server-owned life, round, phase, range, resource, and ownership invariants | Was a hit, purchase, placement, or reward possible from the authoritative state? |

These are design methods, not Roblox-published thresholds. Use target-specific maximums and document their source. Do not transplant example numbers from another game. The official guidance describes completion-time, gain-rate, and repeated-action-cadence heuristics and says each signal is probabilistic. [Heuristics](https://create.roblox.com/docs/scripting/security/server-side-detection)

## Combine signals carefully

Track a server-side suspicion record with the detector version, signal name, measured value, baseline/config revision, time window, authoritative event IDs, and action taken. Use only the information needed to review the behavior. One unusual run can be a legitimate shortcut, a new game strategy, latency, or an edge case. Prefer several different signals over repeated copies of one noisy signal; the thresholds and score are game-specific and must be calibrated. [Server-side detection](https://create.roblox.com/docs/scripting/security/server-side-detection)

For the FPS, server checks should still decide fire cadence, ammo, equipped weapon, target life/team, range, and hit plausibility. Movement anomalies can be neutralized or investigated, but server-authority movement correction does not prove a player used an aim exploit. For a tower-defense game, check legal placement state, server-owned currency, upgrade costs, wave transitions, and reward rates. These are application examples; tune them to each game's contract. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Use decoy remotes only as a signal

Roblox describes a honeypot RemoteEvent or RemoteFunction that no legitimate client script ever uses. If the server receives a request on that decoy, Roblox calls it a very high-confidence signal and recommends logging the incident and kicking the player from the session. Direction-specific remotes can also flag a client attempting to fire a server-to-client-only event. [Honeypots](https://create.roblox.com/docs/scripting/security/server-side-detection)

A decoy is supplemental detection, not a substitute for securing real remotes. Keep the legitimate client/server directions explicit in the code review. Confirm that no shipped client code can invoke the decoy before treating traffic as an exploit signal. Apply the published kick guidance for this high-confidence case; do not generalize a honeypot event into an automatic permanent ban policy.

## Match response to confidence

Start with the least disruptive action that protects the game: reject the request, restore valid state, or quietly neutralize the effect. Log an uncertain signal. Temporarily restrict a specific risky feature when review is needed. Use `Player:Kick()` or the Ban API for substantiated cases according to the game's written rules and the severity of harm. Track false positives, consequence rates, appeals/reversals, and detector revisions. Follow [[Proportionate Moderation Consequences]] for the response policy and [[Roblox Moderation Case Record Template]] for review evidence. [Consequences](https://create.roblox.com/docs/scripting/security/server-side-detection)

**Back:** [[Game Systems Index]]
