---
tags: [workflow, roblox, ui, canvasgroup, clipping, performance, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/CanvasGroup
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/ui/frames
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Workflow - Use CanvasGroup for Rounded UI Clipping and Fades

## Goal

Choose between rectangular `ClipsDescendants` and `CanvasGroup`, then build a rounded clipped region or a group fade with safe input, reduced-motion, memory, and fallback behavior.

## Tools

- Roblox Studio for a later isolated UI implementation and client test.
- Explorer/Properties, the target screen's ScreenGui, and [[CanvasGroup Clipping Fades and Cost]].
- A low-end supported mobile device or documented baseline device for future render/memory evidence.
- A screenshot capture for the edge shape and open/closed visual state.

## Steps

### Step 1. State the visual effect and choose the least costly container.

Write whether the region needs a rectangular crop, a rounded/rotated crop, a shared fade, or no group effect. Use `Frame.ClipsDescendants` for a plain rectangular cut. Use CanvasGroup only if its rounded/rotated clip or group-wide visual treatment is needed.

**Done when**: the design states what the clip/fade must do and why a plain Frame alone is insufficient, or uses a Frame when no group effect is needed.

### Step 2. Fix the ScreenGui stacking contract.

Set the ancestor ScreenGui's `ZIndexBehavior = Enum.ZIndexBehavior.Sibling`. Give the panel backing, CanvasGroup, background pattern, and content deliberate ZIndex levels. Keep the clipped content inside the CanvasGroup bounds.

**Done when**: the intended CanvasGroup has a `LayerCollector` ancestor with sibling ZIndex behavior and all contents appear in a documented draw order.

### Step 3. Build one static-size rounded clipping region.

Create one CanvasGroup at the final responsive size; add UICorner as its child, then add a background pattern layer and a separate content layer. Use the kit's starting `UDim.new(0, 16)` radius and 3 px border only if they fit the target style. Keep the panel shadow outside the clip.

**Done when**: the frame hierarchy shows the corner modifier under the CanvasGroup, the CanvasGroup has its final size before first render, and the content is not unintentionally clipped.

### Step 4. Create an accessible group fade.

For ordinary motion, start with a 0.18 s Quad-Out open and 0.14 s Quad-In close by tweening only `GroupTransparency`. For Reduce Motion, use a zero-duration snap. Keep child transparency properties untouched.

**Done when**: a reduced-motion setting produces no animated transition and the regular path changes the intended group opacity without changing its layout or color.

### Step 5. Keep visibility, input, and focus separate.

Before closing, disable the group's action buttons and move selected controller focus to a safe external target. Hide the CanvasGroup only after the current close tween completes. On open completion, restore intended button states and a useful selected object.

**Done when**: a visually closed group is also hidden, no child action is left interactable behind it, and controller focus is not trapped in the closed region.

### Step 6. Make transition callbacks interruption-safe.

Cancel the current tween before starting another. Use a transition token and ignore completion callbacks whose token is stale or whose `PlaybackState` is not `Completed`. Start a reversal from the group's current value.

**Done when**: a close-open-close sequence cannot let an old callback hide or disable the latest state.

### Step 7. Check size, quality, and cost on target devices.

Capture the same rounded edge and fade at the target device size, including the lowest supported graphics quality. Watch for blank CanvasGroup output and inspect client memory/render evidence. Do not assert a fixed resolution cap unless a current official source documents it.

**Done when**: screenshots identify the device/graphics level and revision, the group renders in every declared target, and any performance comparison has actual measurements or is clearly left unrun.

### Step 8. Record a fallback and preserve the evidence boundary.

If the group goes blank or costs too much, reduce its area, avoid resizing, or remove the pattern/rounded effect. A plain rectangular clip or a solid inset panel is a valid fallback. Record the exact issue and unrun cases in [[Roblox Playtest and Tuning Run Log Template]].

**Done when**: the fallback preserves usable content and no unobserved result is marked passed.

## Quality checks

- CanvasGroup is used only for rounded/rotated clipping, group tint, or a shared fade.
- `ScreenGui.ZIndexBehavior` is explicitly `Sibling` where flattening is used.
- `UICorner` is a child of the CanvasGroup whose output it should modify.
- Static group bounds are set before displaying it; size is not used as the open/close animation.
- GroupTransparency, `Visible`, button `Interactable`, and gamepad focus have separate states.
- Reduced motion snaps to the target with zero duration.
- Any resolution or memory ceiling is stated only when an official current source supports it.
- No blank render, mobile performance, rounded-edge, or interaction claim is made without a real capture/test.

## Pitfalls

- `ClipsDescendants` clips to a rectangle, not to `UICorner`.
- CanvasGroup's flattening may fail if its ancestor LayerCollector uses another ZIndex behavior.
- A transparent group can still have visible/input/focus state unless those are managed separately.
- Do not place decorative shadows outside the CanvasGroup and expect its clipping to affect them.
- Do not nest or resize many CanvasGroups without measuring client memory and render behavior.
- Do not claim a numeric 1024 px or byte cap based on general texture guidance; Roblox's CanvasGroup API does not publish those values.
- Do not mark the future device check done from a static layout description.

## Lessons from tests

**Back:** [[Workflow Index]]
