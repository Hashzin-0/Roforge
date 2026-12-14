---
tags: [roblox, game-systems, rounds, multiplayer]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/production/game-design/core-loops
---
# Rounds, Intermissions, and Match State

Represent a match as an explicit server-owned state machine. A practical base sequence is `WaitingForPlayers → Intermission → Loading → Active → Results → Cleanup`. Each transition should have an entry action, exit condition, timeout/failure path, and replicated display state.

## State responsibilities

- **Waiting:** form an eligible roster; do not start with too few players unless solo play is supported.
- **Intermission:** show countdown, map/vote choice, or loadout selection.
- **Loading:** reserve/spawn participants and reset round-scoped state.
- **Active:** accept actions valid for the current mode; server determines win/loss.
- **Results:** freeze scoring, reveal outcome/rewards, and protect against duplicate claims.
- **Cleanup:** remove temporary objects/connections, save durable results, then return to waiting.

The server owns the state because clients receive replicated state from the server and can request actions but cannot declare a valid match result. Broadcast transitions with a RemoteEvent or replicated attributes; send compact state and let clients render countdowns. [Client-server runtime](https://create.roblox.com/docs/projects/client-server) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

## Reliability checks

- Ignore duplicate transition requests and stale round IDs.
- Handle player departure, character death, empty servers, and map load failure.
- Make reward grants idempotent and persist only the data that should survive the round.
- Keep round timers server-owned; clients may interpolate the display.
- Test two or more clients through a full win, loss, and disconnect path.

The states above are a reusable pattern; exact states depend on the mode. See [[Lobbies and Matchmaking]].

**Back:** [[Game Systems Index]]
