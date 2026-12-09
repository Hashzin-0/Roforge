---
tags: [roblox, fps, ui, minimap, marker-recipes]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/access-control
---
# FPS Minimap Marker Visual Recipes

This note adds reusable marker shapes and sizes to [[FPS Minimap Layout and Presentation]] and the map-space/privacy rules in [[Minimap Coordinates and Marker Data]]. It is a proposed kit for the FPS port, not a claim about the current Test 004 map image or final UI. The server decides which live markers a player may receive; icon art does not reveal or authorize an enemy.

## Shared map and marker layering

Keep the map art, markers, heading wedge, compass/floor labels, and player arrow on separate layers. Use one shared icon scale across the map and add a `UIAspectRatioConstraint` of 1 to each square marker frame. The layout note's first size range remains the starting point: 180–220 px square on desktop, 140–190 px on touch. Target the safe area and re-check the minimap against objective text and fire/aim controls. `ImageLabel` exposes image, tint, transparency, and sizing properties; the exact pixels and colors below remain project proposals. [ImageLabel](https://create.roblox.com/docs/reference/engine/classes/ImageLabel) · [UIAspectRatioConstraint](https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

| Marker | Proposed shape and size | Color and extra cue |
|---|---|---|
| Local player | 16×20 px arrowhead, centered at the map-space position; rotate by local heading on north-up maps. | Cream fill `#FFF4D8`, 2 px cocoa outline `#563B2C`, small cocoa center dot. |
| Player heading wedge | Optional 44 px long, 36° wedge behind the local arrow, at 65% transparency. | Lemon `#F2C94C`; remove if it obscures nearby routes or objective markers. It represents facing only, not weapon range or visibility. |
| Teammate | 12×12 px diamond or chevron, plus 10×10 px dark/cocoa center mark; rotate only when teammate facing helps orientation. | Sky `#4EAFC6` with a 2 px cream outline; use team label/ID only if the roster contract already exposes it. |
| Objective | 18×18 px diamond or flag silhouette, 2 px dark outer stroke. | Tomato `#EE665E` plus a simple `OBJ` label in a 12 px badge when two landmarks could be confused. |
| Authorized revealed threat | 14×14 px hollow diamond with a 2 px tomato outline and center dot. | Pair with a short `REVEALED` text/badge only when it fits; show only during the server-supplied reveal window and remove immediately when visibility expires. |
| Off-map direction | 14×14 px inward-facing chevron pinned to the intentional edge, with no fake map coordinate. | Use the marker's normal shape/color plus a 12 px distance label only if the server already sends a meaningful route distance. |
| Other floor | 12×12 px marker plus an 8 px up/down triangle or a stacked-square mark. | Keep the marker on its own floor layer; show the floor name/number in a 12 px map-edge chip when a floor filter is active. |

Keep all markers at their full base opacity unless the server state specifies a visible fade or the icon is deliberately secondary. Use shape, outline, label, and color together; Roblox accessibility guidance recommends not relying on hue alone and using sufficient contrast. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Heading and orientation options

The map transform must match [[Minimap Coordinates and Marker Data]]. Compare these two presentations with a visible orientation cue:

| Convention | Marker rule | Tradeoff |
|---|---|---|
| North-up | Keep background and objective fixed; rotate only the player arrow by heading in map-local space. | Easier to compare routes and a static lobby map; the player arrow rotates. |
| Player-up | Keep player arrow pointed up; rotate the background and all map markers by inverse local heading. | Matches forward movement; landmarks rotate and route memorization can be harder. |

On a north-up map, the optional heading wedge rotates with the player arrow. On a player-up map, rotate the wedge with the map layer so it continues to show forward direction. Do not rotate twice. Keep a compass `N` only for north-up; for player-up, use a fixed screen-up/facing cue or no compass.

## Privacy and update states

- Draw stable map geometry and objective markers from the approved map image/catalog revision.
- Draw teammate markers only from the current team's permitted marker snapshot. Remove them when the player leaves, changes team, streams out under the contract, changes floor, or loses visibility.
- Draw an enemy only if the server supplied an authorized reveal record with stable ID and expiry. Never enumerate replicated opponents or derive a marker from their local character models; Roblox warns that replicated data can be extracted by an exploiter. [Access control](https://create.roblox.com/docs/scripting/security/access-control)
- If the map payload omits a visibility state, display no enemy marker. Never interpret a blank area as proof that it is clear.
- For out-of-bounds points, either omit them or use the documented edge-indicator option. Do not wrap coordinates to the opposite side.
- Deduplicate by stable marker ID. Ignore stale round/revision data and remove expired marker UI; the proposed 10 updates/second remains a starting cadence from the marker-data note, not an engine limit.

## Capture and comparison

1. Capture north-up and player-up maps with the player at all four bounds corners, objective, teammates, authorized reveal, and one other-floor marker. **Done when:** each marker aligns with its map-space coordinate and floor.
2. Compare 16, 18, and 20 px objective/player markers at desktop and touch map sizes; compare the heading wedge on a busy objective area. **Done when:** the local arrow, objective, and relevant teammate remain distinct without masking route geometry.
3. Remove or expire a reveal, change team/floor, change map revision, and deliver stale marker updates. **Done when:** unauthorized, stale, or expired enemy markers never remain visible.
4. Review light/dark map areas, grayscale, high contrast, and enlarged labels. **Done when:** marker kind and direction can be read from shape and outline without color alone.

The map image, marker sizes, orientation choice, labels, and update cadence still need a named Studio/device pass. Use [[FPS Minimap Test Matrix]], [[FPS Minimap Layout and Presentation]], [[Minimap Coordinates and Marker Data]], and [[Workflow - Build and Verify an FPS Minimap]]. No video, map image, or Studio state was inspected for this recipe.

**Back:** [[UI Index]]
