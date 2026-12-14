---
tags: [roblox, game-systems, tower-defense, placement]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/experience-genres
  - https://create.roblox.com/docs/workspace/collisions
---
# Tower Defense Placement and Targeting

Tower defense depends on clear build zones, readable paths, and consistent tower rules. Roblox classifies the genre around positioning defensive units to stop enemy waves. The placement and targeting architecture below is a game-system recipe, not a built-in Roblox feature. [Experience genres](https://create.roblox.com/docs/production/publishing/experience-genres)

## Placement flow

1. Client shows a ghost tower and grid snap under the cursor/touch ray.
2. Client previews green/red validity, but this is only a convenience.
3. Client sends tower ID, placement zone/plot ID, and proposed transform.
4. Server checks ownership, match state, tower unlock, currency, placement count, bounds, path clearance, slope, overlap, and cost.
5. Server deducts the cost and creates the tower only after all checks pass.

Use `Workspace:Raycast()` to find the ground and snap horizontal coordinates to a configured grid. Keep a server-side occupancy representation so two requests cannot claim the same cell. Reject placement inside enemy lanes or no-build zones. The client never decides affordability or final placement. [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For target-specific ghost opacity, Highlight depth, status colors, pad markers, and response-state labels, see [[Toy Room TD Placement Preview Visual Recipes]]. All visual values are proposed; the server remains the only placement authority.

## Targeting modes

Give each tower a server-owned radius, attack interval, damage, target filter, and targeting mode. Common options are First (furthest along lane), Last, Closest, and Strongest. For authored paths, store each enemy's route progress so First/Last comparisons are stable; otherwise use a defined distance rule. Recheck target validity before each attack and apply damage on the server. For high-count candidate queries, deterministic ties, and scan cadence, use [[Tower Target Acquisition Cadence and Spatial Query Budgets]]. For projectile, splash, slow, and support-aura resolution, use [[Tower Defense Attack Effects and Status Rules]].

## Upgrade and feedback

Show range preview, attack type, next-level effect, and cost before confirmation. Server validates upgrade ownership, max level, and funds, then updates stats. Make range circles and target indicators visible without obscuring lane readability. See [[Wave Scheduling and Spawning]], [[Currency and Virtual Economy]], and [[Workflow - Prototype a Tower Defense Round]].

**Back:** [[Game Systems Index]]
