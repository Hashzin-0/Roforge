---
tags: [workflow, roblox, ui, icons, cartoon, code-only]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/viewport-frames
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/reference/engine/enums/PartType
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Workflow - Build Code-Only Cartoon UI Icons

## Goal

Build a consistent, readable shop or pet-index icon family from built-in Roblox parts and layered UI shapes without image uploads, asset IDs, or emoji.

## Tools

- Roblox Studio for a later isolated client UI build.
- A ScreenGui with a card or icon preview, the Explorer and Properties windows, and the value recipes in [[Code-Only Cartoon Shop and Pet Icon Kit]].
- Screenshot capture at the target phone, desktop, and console layouts. No asset upload is required.

## Steps

### Step 1. Decide the icon meanings and size.

Write one clear meaning per icon (coin, gem, egg, lightning, clover, or paw). Set a square 64 px wrapper and a 52 px visible-art region. Keep each icon's label beside its visual when meaning is not universal.

**Done when**: the six icon IDs, user-facing labels, UI slot, and square wrapper size are recorded, with no meaning communicated by color alone.

### Step 2. Set the family palette and shared frame.

Use the kit's cocoa outline and item colors. Add a transparent 1:1 wrapper and reserve the same 6 px safe margin for every icon. Choose a face/background contrast that works on the actual card color.

**Done when**: all six icons use the same wrapper, palette tokens, and safe margin, and the icon remains distinct without its rarity color.

### Step 3. Build the static coin and egg viewports.

Create a transparent `ViewportFrame`, its Camera, and a small Model. Use the documented part primitives and the shared Ambient, LightColor, LightDirection, camera CFrame, and FOV recipe. Keep parts anchored and visually centered. Build only the parts for the visible item.

**Done when**: both viewports have a `CurrentCamera`, no dependency on Workspace or an uploaded asset, and the item fits in the 52 px art region without crop.

### Step 4. Build the gem, lightning, clover, and paw from Frames.

Use the exact dimensions and rotations in the icon-kit note. Create dark backing layers first, then face layers and one optional highlight. Add each `UIGradient` to the object it should actually affect; a parent gradient does not affect descendants.

**Done when**: each silhouette matches its named item in a monochrome preview and none relies on a font glyph, emoji, or image ID.

### Step 5. Integrate the family into the card layout.

Keep icon, title, reward amount, price, rarity, and ownership state in distinct UI objects. Use a fixed square ratio as the card scales and keep decoration behind the item. Make the surrounding card reachable by touch and controller, and keep meaning available as text.

**Done when**: changing the viewport width does not stretch any icon, overlap the title/price, or remove the text meaning or focus path.

### Step 6. Capture the proposed recipes for review.

In a later isolated build, capture all icons at 64, 48, and 32 px on light and dark cards. Check the ViewportFrame light/camera, part seams, gradient direction, rounded edges, contrast, and selected/owned state. Record actual device, build revision, Studio mode, and evidence in [[Roblox Playtest and Tuning Run Log Template]].

**Done when**: every capture has its matching source revision and size, each icon is distinguishable at 32 px, and any failure has an assigned follow-up rather than an unverified pass.

## Quality checks

- The six meanings are consistent in shop, index, inventory, and reward-reveal contexts.
- No uploaded image, placeholder asset ID, emoji, or unsupported payout/rarity meaning is used.
- ViewportFrame has a Camera assigned and a stable, front-facing crop.
- Part icons remain compact; the layered UI silhouettes have no gaps, clipped highlights, or dark seams.
- Text, contrast, and focus communicate value and state without color or animation alone.
- Any later visual claim has a named build, device/input, and screenshot. Proposed numbers in the kit are not test results.

## Pitfalls

- Do not parent a gradient to a wrapper and expect it to tint every descendant; `UIGradient` applies to its parent GuiObject only.
- Do not use a raw emoji as a fallback. Show the item name and a neutral labeled placeholder if a visual cannot be built.
- Do not create WorldModels for static part icons. Use one only when the viewport needs its documented rig/physics-query behavior, and remove unused ones.
- Do not assume a screenshot at full card size proves readability on a phone. Check the smallest displayed size.
- Do not mark the future verification step done until the real build and capture exist.

## Lessons from tests

**Back:** [[Workflow Index]]
