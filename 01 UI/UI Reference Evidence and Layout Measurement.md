---
tags: [roblox, ui, reference, measurement, evidence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/position-and-size
  - https://create.roblox.com/docs/reference/engine/classes/GuiBase2d
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://ffmpeg.org/ffmpeg.html
  - https://ffmpeg.org/ffmpeg-filters.html
---
# UI Reference Evidence and Layout Measurement

Use this method when a screen or click-through video is the source for a Roblox UI. It makes the visual evidence reusable while keeping observations separate from assumptions.

## Evidence labels

Give each important row one label:

- **Observed:** directly visible in the supplied frame or interaction.
- **Measured:** read or calculated from the known source frame, with the measurement basis recorded.
- **Inferred:** a likely explanation for a visible result, not shown by the source.
- **Decision:** a choice made to complete the implementation where the source is silent.
- **Unknown:** not supported by current evidence.
- **Verified:** checked against the implementation or a repeatable runtime result. Record the test mode and build version; a reference clip alone cannot establish this.

Do not promote an inference to an observation because it seems like normal game behavior. A visible purchase animation shows what the reference displayed; it does not prove a server grant, receipt handler, saved ownership, or backend rule.

## Preserve source and frame provenance

Keep the original local. Record the filename or vault-relative path, clip duration, native frame width and height, frame rate if known, orientation, visible device or emulator, and any visible crop or letterboxing. Record whether taps, cursor, selection rings, or touch indicators are captured. If a value cannot be determined, write `unknown` instead of guessing. Follow [[Workflow - Study a User-Provided Video with FFmpeg]] for muted playback and local frame extraction; do not download or redistribute the clip.

For each extracted image, record its source clip, timestamp, extraction method, and whether it was cropped or resized. Preserve one uncropped frame for geometry checks. A cropped comparison can help inspect a detail, but must not replace the provenance frame. FFmpeg's image/video filters can transform frames; record the transform because crop and scale change the measurement basis. [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html) · [FFmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)

## Record screens as states and transitions

One screen can contain multiple states. Create one row for each distinct visible state, such as initial load, selected tab, scrolled list, open modal, disabled action, empty result, pending action, or visible success/failure. For each row capture timestamp, preceding visible input, selected/focused control, visible text and values, changed elements, and next visible state. Group consecutive frames only when the visible state does not change. Mark an unshown exit or hidden network response as **Unknown** or **Inferred**.

An action/result table should distinguish:

1. what the clip visibly shows the user doing,
2. what changed on screen afterward,
3. the implementation event or server response that would be needed in the new game, and
4. whether that event was observed, inferred, or still unknown.

The third field is a build requirement, not evidence that the reference used a particular backend.

## Measure layout without overclaiming precision

First identify the full native video frame `W × H`. Mark a **reference content rectangle** inside that frame: use the full frame only if it shows the whole display without crop or letterboxing; otherwise record the visible game viewport bounds and why they differ. If the source does not reveal Roblox's device-safe or top-bar area, label those bounds unknown. Do not infer safe-area geometry from a decorative margin.

For an element with frame-relative bounds `left, top, width, height`, record both the source pixels and normalized fractions:

```text
x = left / referenceWidth
y = top / referenceHeight
w = elementWidth / referenceWidth
h = elementHeight / referenceHeight
```

All fractions are estimates if the image is blurry, scaled, cropped, or perspective-distorted. State which rectangle is the denominator. Record alignment, gaps, overlaps, repeated card ratios, and relationships such as “centered within content panel” alongside the numbers. Use confidence labels such as high, medium, or low with a short reason. Do not use the recording's pixel size as a universal Roblox `Offset` recipe.

In Roblox, `GuiObject.Position` is a `UDim2` relative to its parent and is centered around `AnchorPoint`; `AbsolutePosition` and `AbsoluteSize` report rendered pixel geometry. The absolute GUI coordinate origin is at the bottom-left of the Roblox top bar, so compare reference coordinates only after aligning the reference content rectangle with the corresponding runtime rectangle. [Position and size](https://create.roblox.com/docs/ui/position-and-size) · [GuiBase2d](https://create.roblox.com/docs/reference/engine/classes/GuiBase2d)

Record the viewport/device for every comparison. `ScreenGui.ScreenInsets` controls the content inset region; Creator Hub recommends `CoreUISafeInsets` for important or interactive content because it accounts for device cutouts and Roblox core UI. `None` can place content under cutouts, so it is suitable only for non-interactive background content. These are implementation options to verify on target devices, not facts inferable from an unknown reference margin. [ScreenGui](https://create.roblox.com/docs/reference/engine/classes/ScreenGui) · [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets)

Use `UIAspectRatioConstraint` to preserve image/card proportions where needed and size constraints only after checking their interaction with layouts. A constraint can override a layout's assigned size. These properties help implement a measured relationship; they do not establish the original UI's internal structure. [Size modifiers and constraints](https://create.roblox.com/docs/ui/size-modifiers)

## Inventory content and assets

Transcribe visible text exactly when legible; use `[unclear]` for unreadable text and keep a confidence note. Record counts, prices, icons, badges, selected/disabled states, and item identity separately. Give each image an asset row with a short visual description, apparent role, source/provenance, intended catalog key, current local file or asset ID, owner, and status. Do not use an emoji or placeholder as if it were the real production icon. When the source art cannot be identified, make a new-asset brief and mark the final asset **Unknown**.

## Evidence limits and handoff

The completed observation sheet should let another builder recreate the *observed* screen flow without replaying the clip, while leaving backend behavior and unseen screens clearly unresolved. The sheet is not a substitute for implementation checks. After a build exists, compare the same state and viewport, record runtime measurements separately, and mark a row **Verified** only with a reproducible test result. See [[Workflow - Reconstruct UI from a Reference Video]] and [[Roblox UI Reference Capture Sheet Template]].

**Back:** [[UI Index]]
