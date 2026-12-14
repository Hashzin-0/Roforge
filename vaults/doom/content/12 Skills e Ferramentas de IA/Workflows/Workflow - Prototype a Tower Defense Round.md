---
tags: [workflow, roblox, tower-defense, waves]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/game-design/core-loops
---
# Workflow - Prototype a Tower Defense Round

## Goal

Build one complete prototype round with a readable route, validated tower placement, server-controlled targeting, and a clear win/loss state.

## Tools

- Studio blockout map and waypoint markers
- Server wave director, tower catalog, and placement service
- Client placement ghost and round HUD
- RemoteEvents for placement/upgrade requests and state updates
- Output and multi-client playtest

## Steps

1. **Block out the lane and build zones.** Mark spawn, exit, path, no-build cells, and player camera view. **Done when:** players can identify the route and valid placement area without instructions.
2. **Define one enemy and two towers.** Give each explicit health, route progress, tower cost, attack interval, range, and damage. **Done when:** all values exist in server-owned config.
3. **Create a deterministic wave.** Spawn a small group along authored waypoints and track alive count and base leaks. **Done when:** the wave ends exactly when all enemies are defeated or the base fails.
4. **Add placement preview and validation.** Client raycasts/snaps a ghost; server checks ownership, funds, bounds, overlap, path clearance, and match state before creating the tower. **Done when:** forged placement requests fail and valid towers appear for all clients.
5. **Add targeting and attacks.** Use route progress for First/Last and distance/health for other modes; keep attack timing and damage server-owned. **Done when:** targets and damage match the selected mode.
6. **Add one upgrade.** Show the next effect and price; server validates and updates stats once. **Done when:** repeat requests cannot duplicate the upgrade or spend.
7. **Complete the round loop.** Add intermission, active, victory/defeat, results, and cleanup states. **Done when:** a full round can be replayed without stale enemies, towers, or connections.
8. **Polish the feedback.** Add clear placement color, range preview, attack impact, leak warning, and reward reveal. **Done when:** a new player can explain why a tower placed, attacked, or failed.

## Quality checks

- Test mouse and touch placement.
- Test insufficient currency and simultaneous placement requests.
- Test multiple clients and player departure mid-round.
- Measure the busiest wave for physics, replication, and VFX load.

## Pitfalls

- Letting client preview logic be the only placement validator.
- Recomputing the whole enemy path every frame on a fixed lane.
- Ending waves from a client-side alive count.
- Showing range/target effects that hide the route.

## Lessons from tests


**Back:** [[Workflow Index]]
