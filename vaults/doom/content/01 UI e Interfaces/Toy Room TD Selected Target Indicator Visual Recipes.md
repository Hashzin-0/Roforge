---
tags: [roblox, tower-defense, toy-room, ui, targeting, world-space, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/reference/engine/enums/HighlightDepthMode
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/BillboardGui
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Toy Room TD Selected Target Indicator Visual Recipes

The selected-tower contract permits an optional visual pointer to the current server-selected enemy. This note gives three ways to present that information while leaving the indicator choice and target rules open. Any indicator is local presentation for the selected tower; it never chooses a target, confirms an attack, or grants damage.

## Shared activation and lifetime

Show the indicator only while exactly one attacking tower is selected and its latest accepted target record names a live enemy for the current round/revision. Clear it on tower deselection, enemy defeat/leak/removal, target invalidation, tower removal, round change, or a newer record with no target. Toy Train has no enemy target indicator; use its aura feedback in [[Toy Room TD Toy Train Aura Membership and Feedback]].

Keep the indicator local to the observing client when possible. The server-selected target identity and revision feed the client visual; local raycasts, mode-menu focus, predicted targets, or query ordering are not authority. When targets change, replace the visual only after accepting the current target record. Do not animate a false target during a pending mode request. [Client-server security](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Three presentation options

| Option | Proposed exact starting values | Benefit | Tradeoff |
|---|---|---|---|
| Outline only | `Highlight.FillTransparency = 1`; `OutlineColor = Color3.fromRGB(242, 201, 76)`; `OutlineTransparency = 0.12`. Compare `DepthMode = Enum.HighlightDepthMode.Occluded` and `AlwaysOnTop`. | Calls out the target without crossing the board with a line. | At high camera distance or on similar-colored enemies, outline thickness/visibility may be weak; `AlwaysOnTop` can expose a target through intervening props. |
| Tower-to-target line plus outline | `Beam.Width0 = 0.07`, `Width1 = 0.07` studs; `CurveSize0 = 0`, `CurveSize1 = 0`, `FaceCamera = true`, `Transparency = NumberSequence.new(0.18)`; `Color = ColorSequence.new(Color3.fromRGB(242, 201, 76))`. Place one attachment at the selected tower's attack origin and one at the target's registered aim point. Keep the outline treatment subtle (`OutlineTransparency = 0.28`). | Directly communicates which tower is tracking which enemy, especially when targets overlap. | The line can cross pads, route dressing, and other enemies; measure clutter and whether props should visually occlude it. |
| Overhead target badge | `BillboardGui.Size = UDim2.fromOffset(30, 30)`; `StudsOffsetWorldSpace = Vector3.new(0, 2.5, 0)`; center a 22×22 px target glyph inside a 30×30 px transparent canvas. Compare `AlwaysOnTop = false` and `true`. | Labels the enemy without drawing across the board; a glyph can reinforce the current-target meaning. | Can overlap enemy health bars or boss silhouettes; an always-on-top badge may show through cover, while depth-respecting UI can disappear behind a model. |

`Highlight` exposes fill/outline/transparency and depth-mode properties. `Beam` connects two attachments and exposes width, curve, camera-facing, and transparency settings. `BillboardGui` exposes an adornee, size, offset, distance, and `AlwaysOnTop`. The exact visual values above are authored proposals, not Roblox defaults; the depth and clutter results need a same-camera Studio comparison. [Highlight](https://create.roblox.com/docs/reference/engine/classes/Highlight) · [HighlightDepthMode](https://create.roblox.com/docs/reference/engine/enums/HighlightDepthMode) · [Beam](https://create.roblox.com/docs/reference/engine/classes/Beam) · [BillboardGui](https://create.roblox.com/docs/reference/engine/classes/BillboardGui)

Do not stack all three by default. Compare outline-only, line-plus-outline, and badge on the same enemy/camera; record which choice remains clear during a boss and dense wave. Keep shape and icon cues alongside the lemon accent so target identity is not encoded by color alone. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Cleanup and ordering cases

- Reuse one client visual per currently selected tower; disconnect signals and destroy or detach the visual when selection/target identity changes.
- Ignore target updates with the wrong `RoundId`, wrong tower ID, or an older target/state revision.
- If the enemy is removed before a newer target arrives, immediately clear its adornment/beam/badge and show no stale marker. Do not leave the last selected target highlighted as an attack-success effect.
- If a newer accepted target is the same enemy, update only data that changed; avoid respawning or flashing the visual for duplicate snapshots.
- If the tower has no target, keep the mode field readable and use the separate `NO TARGET IN RANGE` status option in [[Toy Room TD Targeting Mode Selector Visual Recipe]].

## Review checklist

1. Compare the three alternatives in one overhead camera crop at desktop, portrait, and far zoom. **Done when:** the current target is identifiable without obscuring lane, pads, objective, or enemy health.
2. Run sparse, overlapping, and boss-wave layouts with each depth mode. **Done when:** visibility through props, target readability, and clutter are recorded separately.
3. Change target mode, invalidate an enemy, deselect the tower, and transition rounds while updates are delayed or duplicated. **Done when:** old indicators clear and only the latest accepted target revision appears.
4. Review grayscale, color-vision, and reduced-motion states. **Done when:** target meaning uses outline/badge/line shape and does not require a hue change or pulse.

These are planned Studio/device checks. No target indicator has been implemented or captured. Use [[Toy Room TD Targeting Mode and Priority Contract]], [[Toy Room TD Test Matrix]] case `TD-TMODE-09`, and [[Workflow - Configure and Verify Toy Room TD Target Modes]].

**Back:** [[UI Index]]
