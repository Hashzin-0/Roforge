---
tags: [roblox, game-systems, minimap, multiplayer, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/datatypes/CFrame/PointToObjectSpace
  - https://create.roblox.com/docs/reference/engine/classes/CollectionService
  - https://create.roblox.com/docs/scripting/security/access-control
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
---
# Minimap Coordinates and Marker Data

Separate the static map coordinate system from live marker state. Store one map-bounds `CFrame` and its `Size.X`/`Size.Z`; convert a world point into that local space with `CFrame:PointToObjectSpace()`. This supports a map bounds part that is translated or rotated around Y. [CFrame reference](https://create.roblox.com/docs/reference/engine/datatypes/CFrame/PointToObjectSpace)

## Map-space transform

For an image whose top edge represents local **-Z** and whose right edge represents local **+X**, map a world point as follows:

```lua
local localPoint = mapBounds.CFrame:PointToObjectSpace(worldPosition)
local u = localPoint.X / mapBounds.Size.X + 0.5
local v = 0.5 - localPoint.Z / mapBounds.Size.Z
```

This produces normalized coordinates where (0, 0) is the top-left and (1, 1) the bottom-right. Ignore a point outside the bounds or clamp it to an intentional edge indicator; do not silently wrap it. When placing the marker UI, use `AnchorPoint = Vector2.new(0.5, 0.5)` and `Position = UDim2.fromScale(u, v)`. The coordinate convention is a project contract; confirm it using four known map corners before adding markers. [CFrame](https://create.roblox.com/docs/reference/engine/datatypes/CFrame) · [GuiObject position and anchor](https://create.roblox.com/docs/ui/position-and-size)

## Orientation and floors

Choose one of two map conventions per mode:

- **North-up:** background never rotates; rotate the player arrow using the player's direction transformed into `mapBounds` local space. This keeps routes and objective positions stable.
- **Player-up:** keep the player arrow pointed to screen-up and rotate the background and every marker by the inverse local heading. This can make navigation harder to compare with a static lobby map; test before using it.

The map image orientation, bounds CFrame, and marker transform must use the same local axes. If a map has multiple floors, expose a floor selector or floor label and filter markers to that floor. Use a distinct height arrow/stack indicator for meaningful vertical differences; flattening two floors into one marker field can imply a false route.

## Marker authority and privacy

Give the client only marker data the selected mode permits it to see. A useful marker contract has `kind`, stable `id`, current world position or normalized map position, floor key, visibility start/end, and optional team/state icon. The client draws the data; the server owns whether the marker is sent. Do not derive hidden-enemy markers by scanning every replicated character locally: Roblox warns that replicated data can be extracted by an exploiter. [Access control and confidentiality](https://create.roblox.com/docs/scripting/security/access-control)

Use static tags or a registry for known objectives, exits, and capture points. `CollectionService` tags replicate and are serialized, so never use a tag to hide sensitive state. For dynamic teammate or revealed-enemy markers, the server should validate the game rule, current team, reveal state, and expiry before sending a bounded marker set/delta. A client-to-server marker request cannot grant the caller visibility it does not have. [CollectionService](https://create.roblox.com/docs/reference/engine/classes/CollectionService) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Update and cleanup budget

Update the player arrow only as often as its rotation needs, and update other markers on a slower cadence. A prototype starting point is 10 marker updates per second; this is an unmeasured design hypothesis, not an engine limit. Aggregate changed markers, cap the active marker count, and remove UI when the source entity leaves, streams out, changes floor, loses visibility, or the round ends.

Do not bind ordinary marker lists to render step unless frame-by-frame precision is essential. Roblox recommends avoiding render callbacks unless the task must run before display; measure client frame time and memory on target devices before raising update rate. [Task scheduler](https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler) · [RunService](https://create.roblox.com/docs/reference/engine/classes/RunService)

Use [[FPS Minimap Layout and Presentation]], [[FPS Minimap Test Matrix]], and [[Workflow - Build and Verify an FPS Minimap]].

For proposed player, teammate, objective, authorized-reveal, off-map, and floor marker silhouettes/sizes, plus north-up/player-up tradeoffs, see [[FPS Minimap Marker Visual Recipes]]. The server still controls which markers the client receives.

**Back:** [[Game Systems Index]]
