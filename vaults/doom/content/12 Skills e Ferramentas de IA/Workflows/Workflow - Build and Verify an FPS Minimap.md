---
tags: [workflow, roblox, fps, minimap, ui, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/datatypes/CFrame/PointToObjectSpace
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/reference/engine/classes/CollectionService
  - https://create.roblox.com/docs/scripting/security/access-control
  - https://create.roblox.com/docs/performance-optimization/microprofiler/task-scheduler
---
# Workflow - Build and Verify an FPS Minimap

## Goal

Build a readable FPS minimap whose world coordinates, marker visibility, and player orientation match the actual map and game rules.

## Tools

- Authored map bounds part with known CFrame and size
- Static map art or a `ViewportFrame` camera and limited geometry clone
- Client HUD and server-owned marker visibility state
- [[Minimap Coordinates and Marker Data]], [[FPS Minimap Layout and Presentation]], [[FPS Minimap Test Matrix]]
- [[FPS Port Match Vertical Slice]], [[Workflow - Greybox and Validate a Roblox Map]]

## Steps

1. **Choose the map representation.** Use a static top-down image for a fixed layout; use a `ViewportFrame` only if live 3D geometry materially improves navigation. **Done when:** the choice names its lighting, asset-update, and performance tradeoffs.
2. **Define map bounds.** Add a bounds object with center transform, X/Z extents, local axis direction, floor key, and associated image version. **Done when:** the map producer and UI use the same documented axes and dimensions.
3. **Validate the coordinate transform.** Convert four known corners and the center using `PointToObjectSpace`; compare them with the image. **Done when:** all five landmarks align and a rotated bounds object still maps correctly.
4. **Build the HUD container.** Add the square clipped frame, background/image, icon layer, player arrow, legend/compass if needed, and expand control. **Done when:** the minimap stays inside safe areas and does not cover firing/look regions on each target layout.
5. **Create an explicit marker contract.** Define kind, stable ID, position, floor, lifetime, and authorized audience. Keep objective tags for static known points; server-check teammate/revealed-enemy permissions. **Done when:** the client receives only markers permitted by the active mode and no hidden-state payload.
6. **Wire marker lifecycle.** Bind icons on create, update position/heading on the selected cadence, and remove them on source removal, expiry, floor change, death, or round end. **Done when:** every source has at most one current icon and cleanup is observable.
7. **Choose rotation behavior.** Set north-up or player-up; align the image, player arrow, and marker rotations to the same convention. **Done when:** cardinal directions and objective bearings match the test map.
8. **Measure performance and usability.** Run [[FPS Minimap Test Matrix]] on desktop, touch portrait/landscape, and controller. **Done when:** coordinate, visibility, safe-area, cleanup, focus, and device performance cases have recorded results or explicit unrun status.

## Quality checks

- Map art, bounds, axes, scale, and floor match the built map.
- The minimap does not reveal an enemy or objective state the player is not allowed to know.
- Static tags and replicated objects do not contain hidden values relied on for security.
- Marker counts, render work, update cadence, and ViewportFrame geometry are measured on target devices.
- Camera convention, marker shape/color, and expanded-map controls are clear across input modes.

## Pitfalls

- Mirroring world Z without checking image top/bottom, or rotating only the image and not markers.
- Flattening multiple floors into one coordinate map without a floor indicator.
- Using a `ViewportFrame` with a full clone of the world or assuming it uses world post-effects/shadows.
- Sending all player positions to every client and hiding unauthorized icons only in UI.
- Running the whole marker UI on `BindToRenderStep` or leaving icons/connections after a respawn.

## Lessons from tests


**Back:** [[Workflow Index]]
