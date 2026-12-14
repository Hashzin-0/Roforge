---
tags: [roblox, fps, one-shot, rounds, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/network-simulator
---
# FPS One-Shot Match Rules and Death Flow

Vanta confirmed that the mission's “one-shot FPS” means a **one-pass build**. That sets the expected build scope; it does not choose a lethality mode or other combat rules. This note keeps one-hit elimination as one provisional match-design option for research only. One life, no mid-round respawn, team elimination, scoring, timer, and tiebreaks are also proposals, not approved target rules. Use [[FPS Port Target Decision Register]] to keep these options separate.

## Version A match contract

| Decision | Version A planning rule | Status |
|---|---|---|
| Round mode | Team elimination; the target player count per team is a tunable config, not fixed by the brief | Provisional |
| Lives | One life per player per round; no mid-round respawn | Provisional |
| Weapon hit | A server-accepted hit from a configured weapon removes the target's remaining life | Provisional |
| Body/head | Same one-hit result for any valid body part; no headshot multiplier in this simple test | Provisional |
| Round win | The last team with at least one active player wins; simultaneous elimination is a draw | Provisional |
| Round timer | 120 seconds; at expiry, the team with more active players wins; equal counts draw | Provisional |
| Match win | First team to three round wins wins early; after five rounds, higher score wins and tied scores draw the match | Provisional |
| Disconnect | A disconnected player leaves the active roster; the round continues unless a team has no active players | Provisional |
| Mid-round join | Do not insert new players into an active round; queue them for the next lobby/intermission | Provisional |

Keep team size and weapon roster in server configuration. The 120-second round timer and active-player-count tiebreak are a complete Version A starting rule, not a measured target requirement; if a round later uses an objective, define its ownership/tie rule explicitly instead of silently choosing a result.

## Server-owned lifecycle

Use `RoundId` and a per-player `LifeId` to scope actions. The high-level path is **Menu → Loadout → Deploy → Active → Eliminated/Spectating → Round Results → Next Round or Match Results → Return**. Server state authorizes each transition. A deploy request is accepted at most once for the current round; a shot request is checked for current life, equipped weapon, cadence, origin, obstruction, and target before it can eliminate anyone. See [[FPS Recoil Spread and Shot Contracts]], [[Combat, Hitboxes, and Guns]], and [[Rounds, Intermissions, and Match State]].

On elimination, mark the life dead once, clear that life's equipped Tool/camera offsets and combat listeners, preserve match/round history, and block later shots from that LifeId. Spectators receive only the allowed match projection. At round end, freeze accepted combat, choose one server result, update the score once, and display the result. Before the next round, create new life IDs and clear round-only shot/result state. Keep the UI's local muzzle flash separate from the server-confirmed hit/kill state. [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Security at the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Weapon contract for a one-hit interpretation

For a simple test, server weapon configuration can use `Damage >= target MaxHealth` for every valid hit, with no armor or damage-reduction exceptions. Prefer an explicit `OneHitElimination` rule over relying on a guessed health constant. If health changes, the server still checks the target is alive and the round/life is active. Projectiles with multiple pellets, splash, piercing, or lingering damage need a separate rule that prevents one trigger from eliminating multiple players unless the design intends it.

The continuous one-hit claim must not hide network timing: clients may predict a fire effect, but only one accepted server shot can resolve the elimination. Use [[FPS Port Test Matrix]] to check duplicate, stale, blocked, and delayed requests. Roblox's Studio Network Simulator can add latency, jitter, and packet loss for playtests; it changes test connections only, not live players. [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)

## Open decisions before calling the target final

- If the game uses one-hit elimination or single-shot weapons, define those as separate weapon/match rules; neither is implied by “one-pass build.”
- Confirm lives and respawns separately; the one-hit phrase does not by itself decide whether a player returns between rounds.
- Confirm team size, loadout limits, weapon differences, round time limit, and any objective besides elimination.
- Confirm whether the product wants spectator mode, reconnect handling, partial-team forfeit, or a tied round.
- Measure the actual kill confirmation/shot feedback under the chosen network and device profiles.

These are design/test decisions; none has been validated in Studio. Follow [[Workflow - Build the FPS Port Match Vertical Slice]] and record observed outcomes in [[Roblox Playtest and Tuning Run Log Template]].

**Back:** [[Genres Index]]
