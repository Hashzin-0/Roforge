---
tags: [roblox, ui, responsive, layout]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/building-and-visuals/ui
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/production/publishing/adaptive-design
---
# UI Foundations and Responsive Layout

On-screen UI is built from `ScreenGui` and `GuiObject` instances and runs on the client. A common path is `StarterGui → ScreenGui → Frame → labels/buttons`; Roblox copies the starter GUI into the player's `PlayerGui`. Use SurfaceGui/BillboardGui for UI placed in the 3D world. [User interface](https://create.roblox.com/docs/building-and-visuals/ui) · [Text and image labels](https://create.roblox.com/docs/ui/labels)

## Position and size

- Use `UDim2` scale for relationships to the parent size and offset for stable pixel spacing. A practical design uses scale for major panel placement and offset for borders, padding, and touch targets.
- Set `AnchorPoint` intentionally so positions describe the desired edge/center, not the object's top-left by accident.
- Use `UIListLayout`, `UIGridLayout`, or `UIPageLayout` instead of manually placing repeating cards. Layout objects can override child position/size.
- Use `UISizeConstraint` to bound panel dimensions and `UIAspectRatioConstraint` for square icons/cards. Use `UITextSizeConstraint` when text scales.

These controls are documented in [position and size](https://create.roblox.com/docs/ui/position-and-size), [layouts](https://create.roblox.com/docs/ui/list-flex-layouts), and [size modifiers](https://create.roblox.com/docs/ui/size-modifiers).

## Safe areas and devices

Set `ScreenGui.ScreenInsets` to `CoreUISafeInsets` for important or interactive controls so they avoid device cutouts and Roblox core UI. Use `None` only for non-interactive backgrounds that may be covered by notches or controls. [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets)

Use Studio's device emulator to check screen sizes and orientations, then test on real phones, tablets, PCs, and console displays. Roblox recommends adapting layouts to viewport size and input type instead of designing only for one fixed pixel resolution. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Cross-platform development](https://create.roblox.com/docs/projects/cross-platform)

See [[UI Component Kit]] and [[Workflow - Reconstruct UI from a Reference Video]].

**Back:** [[UI Index]]
