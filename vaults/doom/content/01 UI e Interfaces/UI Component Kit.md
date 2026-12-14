---
tags: [roblox, ui, components, design-system]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/ui/list-flex-layouts
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
> [!tip] Updated guide: [[Roblox UI Engineering Guide (2026)]]
# UI Component Kit

Build a small set of reusable components before creating every screen by hand. The dimensions below are starting values. Check them on touch, mouse, and gamepad.

## Components

| Component | Starting recipe |
|---|---|
| Primary button | 52 px high; 16 px horizontal padding; one strong fill; 2–3 px border; 10–14 px corner radius. |
| Secondary button | Same dimensions; quieter fill; visible hover/focus/pressed states. |
| Panel | Header row 48 px high; 16 px inner padding; body uses list/grid layout; bounded with `UISizeConstraint`. |
| Tab | 44 px high; selected tab has both color and underline/fill change; keep labels short. |
| Item card | Image region with fixed aspect ratio; title, rarity/owned state, value, primary action. |
| Progress bar | Track, fill, numeric/percent label; color is not the only progress cue. |
| Toggle | Text label plus separate on/off shape and state text; respond to `Activated`. |
| Notification | Short message, icon, optional action; stack newest/most urgent without covering core controls. |

Use `UIStroke`, `UICorner`, `UIGradient`, `UIPadding`, `UIListLayout`, and `UIGridLayout` rather than custom per-pixel positioning where they fit. Layout objects can control child positions and sizes; document which properties are intentionally layout-driven. [Appearance modifiers](https://create.roblox.com/docs/ui/appearance-modifiers) · [List/flex layouts](https://create.roblox.com/docs/ui/list-flex-layouts)

## Required states

For every interactive component define **default, hover, pressed, selected, disabled, focused, loading, and error** states as appropriate. Mouse hover is not available on touch, so give touch activation a visible pressed response. Focus must be visible for controller navigation. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

Keep tokens such as spacing, colors, type scale, stroke width, and corner radius in one module or style system. This lets the UI change theme without rewriting every screen. See [[UI Foundations and Responsive Layout]].

**Back:** [[UI Index]]
