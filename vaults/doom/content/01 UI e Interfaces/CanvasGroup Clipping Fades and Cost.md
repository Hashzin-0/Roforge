---
tags: [roblox, ui, canvasgroup, clipping, animation, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/CanvasGroup
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/ui/frames
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo
  - https://create.roblox.com/docs/performance-optimization/improve
---
> [!tip] Updated guide: [[Roblox UI Engineering Guide (2026)]]
# CanvasGroup Clipping, Fades, and Cost

Use `CanvasGroup` only when a UI region needs rounded/rotated clipping, a single group tint, or a fade across many descendants. A normal `Frame` with `ClipsDescendants = true` is simpler for a rectangular cut. `CanvasGroup` flattens descendants into a rendered group, clips outside its bounds, and exposes `GroupColor3` and `GroupTransparency`. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)

## What the engine documents

- `Frame.ClipsDescendants` clips descendants to the parent's rectangular bounds. It does **not** clip to `UICorner` rounding. Clipping rotated descendants depends on `StarterGui.ClipsDescendantsSupportsRotation`; clipping through a rotated parent itself is not supported. If the rotation support setting is off and an ancestor is rotated, `ClipsDescendants` can be ignored. [Frames](https://create.roblox.com/docs/ui/frames) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject)
- A `CanvasGroup` always has `ClipsDescendants` enabled and clips descendants outside its bounds. `UICorner` and `UIGradient` modifiers parented under it apply to the flattened group. The Creator Hub recommends it when rounded or rotated clipping is needed. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)
- The `CanvasGroup` flattening works only when the ancestor `LayerCollector` has `ZIndexBehavior = Enum.ZIndexBehavior.Sibling`. Set this explicitly on the containing `ScreenGui` and check it again if the group appears blank or layered incorrectly. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)
- `GroupTransparency = 0` leaves the group opaque as authored; `1` makes its rendered output fully transparent. It applies to the rendered group, not to each child's saved `BackgroundTransparency`, `TextTransparency`, or `ImageTransparency`. Keep the authored child values intact and tween the group property. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)
- The API describes `GroupTransparency` as a visual property. `Visible`, `Active`, and `Interactable` are separate inherited `GuiObject` properties. Treat visibility and input as separate state; do not rely on a fully transparent group to disable buttons or focus. This is a fail-safe design inference from the separate API properties and needs an interaction check in a later build. [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject)

## Rounded patterned shop well

Use this hierarchy for the inset patterned surface in [[Cartoon Simulator UI Style Recipe]] and the leak seen in Test 001 - Cartoon Shop Panel. Test 001 observed the dots crossing the rounded corners with rectangular clipping. It **did not** test the proposed CanvasGroup replacement; the setup below is documented guidance, still awaiting a Studio capture.

```text
ScreenGui (ZIndexBehavior = Sibling)
└── PanelBacking (Frame, rounded shadow, behind the content)
    └── PatternClip (CanvasGroup, fixed final size, GroupTransparency = 0)
        ├── UICorner (CornerRadius = UDim.new(0, 16))
        ├── UIStroke (Thickness = 3, ApplyStrokeMode = Border, cocoa)
        ├── PatternLayer (Frame, BackgroundTransparency = 1, ZIndex = 1)
        │   └── Dot Frames (ZIndex = 1)
        └── ContentLayer (Frame, BackgroundTransparency = 1, ZIndex = 2)
            └── Cards, icons, labels, buttons
```

Starting values:

| Object/property | Value |
|---|---|
| `ScreenGui.ZIndexBehavior` | `Enum.ZIndexBehavior.Sibling` |
| PatternClip `BackgroundColor3` | `#F2DDB0` |
| PatternClip `BackgroundTransparency` | `0` |
| PatternClip `GroupColor3` | `Color3.new(1, 1, 1)` |
| PatternClip `GroupTransparency` | `0` when open |
| PatternClip `UICorner.CornerRadius` | `UDim.new(0, 16)` |
| PatternClip `UIStroke.Thickness` | `3` |
| PatternClip `UIStroke.Color` | `#D9B97E` |
| Dot Frame diameter / spacing | `14 px` / `40 px`; alternate rows offset `20 px` |
| Dot Frame color | `#F5E2B5` |

Put the rounded modifier directly under the CanvasGroup so it applies to the group. Keep the panel's backing/shadow outside the clipped group so it cannot be cut off. Keep card content and the background pattern inside. The group must have a stable, final size before it is first shown. If the panel must change size after a phone rotation or a new layout, let layout settle first; do not animate `Size` for the open/close transition. Roblox recommends static CanvasGroup sizes because a size change requires a new texture. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)

## Fade open and close

Tween `GroupTransparency` once for the whole flattened subtree instead of coordinating opacity tweens on every label, icon, and card. These timings are authored starting values, not Roblox requirements:

| State | `GroupTransparency` | Time | Easing |
|---|---:|---:|---|
| Closed | `1`, then `Visible = false` after the close completes | — | — |
| Opening | `1 → 0` | `0.18 s` | `Quad`, `Out` |
| Closing | `0 → 1` | `0.14 s` | `Quad`, `In` |
| Reduced motion | Snap directly to `0` or `1` | `0 s` | `Quad`, `Out` |

Roblox's accessibility guide maps Reduce Motion to `GuiService.ReducedMotionEnabled` and demonstrates setting the `TweenInfo` time to zero. This recipe uses the same snap-to-target fallback. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)

Use this state order:

1. **Open:** make the group `Visible = true`, start at `GroupTransparency = 1`, ensure the open target and its text are ready, then tween to `0`. Enable action buttons and selection only when the open state is interactive.
2. **Close:** immediately make the child action buttons non-interactable and move gamepad selection to a safe target outside the group. Tween from the current value to `1`; if reduced motion is enabled, snap. When the same close operation completes, set the group `Visible = false`.
3. **Interrupt/reopen:** cancel the previous tween, increment a transition token, and start from the current `GroupTransparency`. In a completion callback, check both the token and `PlaybackState.Completed` before hiding the group. An older close callback must never hide a group that is reopening.
4. **Restore input:** when opening finishes, restore each button's intended `Interactable` state and put focus on the first useful control. Do not blindly turn every descendant button on if the design has disabled/locked controls.

`TweenService:Create()` accepts numeric properties and a `TweenInfo`; a new tween that targets the same property cancels and overrides an earlier tween. Explicitly cancelling and checking a token makes the open/close state machine easier to reason about. [TweenService](https://create.roblox.com/docs/reference/engine/classes/TweenService) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

```lua
local function openPanel()
	transitionToken += 1
	local token = transitionToken
	if activeTween then activeTween:Cancel() end

	group.Visible = true
	setActionButtonsInteractable(false)
	local duration = if GuiService.ReducedMotionEnabled then 0 else 0.18
	activeTween = TweenService:Create(
		group,
		TweenInfo.new(duration, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
		{ GroupTransparency = 0 }
	)
	activeTween.Completed:Connect(function(state)
		if token ~= transitionToken or state ~= Enum.PlaybackState.Completed then return end
		setActionButtonsInteractable(true)
		selectFirstUsefulControl()
	end)
	activeTween:Play()
end
```

For a close transition, use the same token/cancel structure with target `GroupTransparency = 1`; set action buttons non-interactable before playing, and set `group.Visible = false` only in the still-current successful completion callback. The function names above are placeholders for an experience's own UI state manager, not a complete module.

## Texture memory and resolution limits

`CanvasGroup` consumes extra texture memory. Roblox says the quality and total memory it can use depend on the client's `Enum.QualityLevel`, and the group may render as a blank texture if its memory cap is exceeded. The API recommends static sizes so the engine does not need to create a new texture for size changes. [CanvasGroup](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup)

The current CanvasGroup reference does **not** publish a numeric maximum width, height, pixel resolution, bytes-per-pixel value, or per-device memory cap. Do not copy a community `1024×1024` claim into the recipe as a Roblox limit. General texture guidance explains that pixel count affects texture memory, but it does not define CanvasGroup's exact render-target dimensions. Test on the lowest supported device and graphics quality; if the group goes blank or costs too much, use a smaller static rounded region, remove the CanvasGroup, or fall back to a solid inset panel without a clipped pattern. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

The docs do not set a numeric nested-CanvasGroup cap or guarantee a performance cost for a given UI. As a conservative rule, do not nest groups or wrap every card. Flatten only the small subtree that needs rounded clipping or shared transparency, reuse it, and compare the client memory/render behavior on the real target device. This is a measurement plan, not a performance result.

## Choose the smallest tool

| Need | Start with | Why |
|---|---|---|
| Rectangular crop for rays, scrolling art, or a map | `Frame.ClipsDescendants = true` | No flattened CanvasGroup is needed. Check the rotation caveat. |
| Rounded crop around dots, shine, or other child UI | `CanvasGroup` with a child `UICorner` | The Frame method does not clip to rounded corners; CanvasGroup clips descendants and applies the rounded modifier to its group. |
| Fade a small set of related objects together | One small `CanvasGroup` | `GroupTransparency` changes the flattened output once. |
| Fade a single object | That object's own transparency property | Avoid allocating a group for one object. |
| Large, frequently resizing UI subtree or a blank CanvasGroup | Remove/resize the group or use a plain inset surface | CanvasGroup's extra texture and client quality cap may not be worth the effect. |

See [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]]. No CanvasGroup behavior in this guide has been verified in Studio. Keep a future UI clipping/fade check planned until screenshots and input evidence exist.

**Back:** [[UI Index]]
