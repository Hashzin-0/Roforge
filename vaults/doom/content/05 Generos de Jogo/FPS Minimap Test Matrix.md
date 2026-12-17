---
tags: [roblox, genre, fps, minimap, testing, matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/datatypes/CFrame/PointToObjectSpace
  - https://create.roblox.com/docs/scripting/security/access-control
  - https://create.roblox.com/docs/ui/viewport-frames
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/studio/testing-modes
---
# FPS Minimap Test Matrix

These cases are **planned, not run**. Log the map bounds, build revision, device profile, visible marker categories, and screenshots in [[Roblox Playtest and Tuning Run Log Template]]. The current target port map is still a proposed blockout.

| Case | Setup/action | Expected result | Evidence |
|---|---|---|---|
| Four corners | Place controlled markers at all four map-bounds corners | Top-left, top-right, bottom-left, bottom-right match the authored image | Bounds CFrame/size and capture |
| Center and bounds | Check center, interior points, and just-outside points | Center maps to center; outside points are ignored or use the documented edge indicator | Position and normalized coordinates |
| Rotated bounds | Rotate bounds 90°/180° in the test map | `PointToObjectSpace` keeps map and image aligned | Rotation, world points, capture |
| Player heading | Face north, east, south, west under both map conventions | Arrow or map rotates consistently; the 0° direction is explicit | Heading and icon rotation |
| Floors | Stand on two vertically stacked floors at the same X/Z | Floor selector/height indicator prevents false same-floor navigation | Floor key, marker state, capture |
| Marker visibility | Compare teammate, hidden enemy, revealed enemy, and objective rules | Only permitted categories reach the client; expiry removes a revealed marker | Server decision log and client display |
| Streaming/unload | Move entities out of stream range, then return | Stale icon disappears or rebinds correctly without duplication | Client marker list and Output |
| Marker cleanup | Destroy an objective, leave team, die/respawn, finish round | Source removal clears marker and event connections | Before/after count and Output |
| Device/safe area | Check PC, phone portrait/landscape, and console safe area | Map remains square, readable, and outside critical input/weapon regions | Device profiles and captures |
| Expanded map controls | Open/close with touch, keyboard, and controller | Close/back works, focus returns, and gameplay input is not stuck | Input mode and focus sequence |
| Performance | Compare the minimap active/inactive at low target graphics | Frame time, UI work, cloned geometry, and memory fit the target budget | MicroProfiler, device, and count |

See [[Workflow - Build and Verify an FPS Minimap]], [[FPS Camera and Weapon Feel Test Matrix]], and [[FPS Port Test Matrix]]. Do not claim the minimap is accurate or fair until these cases are run on the authored map.

**Back:** [[Genres Index]]
