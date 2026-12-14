---
tags: [roblox, ui, fps, minimap, hud, responsive]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/viewport-frames
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# FPS Minimap Layout and Presentation

Use a minimap to answer a small number of questions quickly: Where am I? Which route reaches the objective? Which teammates or currently revealed threats matter? The map is a navigation aid, not a second full-screen HUD. Use [[Minimap Coordinates and Marker Data]] for the world-space transform and visibility contract.

## Choose a representation

| Representation | Use when | Tradeoffs |
|---|---|---|
| Static `ImageLabel` background with UI marker icons | The map layout is known and mostly static | Low-complexity 2D presentation; image must be kept aligned with bounds and map revisions |
| `ViewportFrame` with top-down camera | Live geometry or a 3D view adds real navigation value | Roblox documents minimaps as a use case; the viewport has separate lighting, no shadows/post effects, and requires renderable children plus a `CurrentCamera` |

For the FPS port target, begin with a flat top-down map image and separate icon objects. Use `ViewportFrame` only if a tested 3D layer improves route reading; its API renders 3D children into a GuiObject and does not reproduce all world lighting. [Viewport frames](https://create.roblox.com/docs/ui/viewport-frames) · [ViewportFrame reference](https://create.roblox.com/docs/reference/engine/classes/ViewportFrame)

## Layout recipe

- Put the map in a square `Frame` with `ClipsDescendants = true`, rounded-corner backing, one-pixel inset border, and a separate map-image layer. Keep marker icons and compass/legend labels above it.
- Use a `UIAspectRatioConstraint` with ratio 1 for the square map. Position it inside the safe area; target the upper-right corner only if the fire/aim controls and objective text do not compete for that space. [UI size constraints](https://create.roblox.com/docs/ui/size-modifiers) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)
- Prototype at 180–220 px square on desktop and 140–190 px on touch, then measure actual readability and occlusion. These are layout hypotheses, not Roblox requirements. Ensure the map does not cover the look region, weapon status, or primary touch fire control.
- Use an arrow or rotated triangle for the player; use simple, consistent glyphs for objectives and teammates. Give every marker a shape plus color/label so the map remains readable without relying on hue alone. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)
- Add an expand/collapse control with visible keyboard/controller focus and a touch target. The expanded state should close with Escape/back and should return focus to the prior HUD control.
- Keep the image art aligned to the bounds axes; add a small compass or fixed `N` only on north-up maps. A player-up map should instead show the map rotation clearly or omit the compass.

Start from [[HUD Layout Recipes]] and [[UI Foundations and Responsive Layout]]. Recheck corner placement when the viewport orientation, safe area, weapon HUD, or platform changes.

For exact player, teammate, objective, authorized reveal, off-map, and floor marker shapes/sizes, see [[FPS Minimap Marker Visual Recipes]]. The marker server contract remains in [[Minimap Coordinates and Marker Data]].

**Back:** [[UI Index]]
