---
tags: [template, roblox, ui, reference, evidence]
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
# Roblox UI Reference Capture Sheet Template

Duplicate this note for one reference clip. Keep the clip local. Fill unknown fields with `unknown`; do not infer screen facts to make the sheet look complete. See [[UI Reference Evidence and Layout Measurement]] for measurement and evidence rules.

## Source and capture provenance

| Field | Record |
|---|---|
| Clip filename or vault-relative path |  |
| Clip owner / permission scope |  |
| Duration |  |
| Native frame size (W × H) |  |
| Frame rate, if known |  |
| Orientation and visible device/emulator |  |
| Visible game viewport within frame |  |
| Crop, letterbox, resize, or transform |  |
| Click/tap/cursor/focus indicator visible? |  |
| Audio kept muted during review? |  |
| Reviewer and review date |  |
| Evidence limits / missing portions |  |

For each extracted frame, record: `Frame ID | source clip | timestamp | extraction/filter/crop | native or transformed | notes`. Keep an uncropped native frame when available.

## Screen and state inventory

Use evidence labels: `Observed`, `Measured`, `Inferred`, `Decision`, `Unknown`, or `Verified`. `Verified` requires a separate build/test result, not just the reference.

| State ID | Timestamp(s) | Screen / modal | Evidence label | Entry / prior visible action | Selected tab or focus | Visible text, counts, and values | Scroll / selection / enabled state | Next visible action and result | Exit / unresolved behavior | Confidence / notes |
|---|---|---|---|---|---|---|---|---|---|---|
| S01 |  |  |  |  |  |  |  |  |  |  |

## Layout measurements

Record the reference content rectangle first. Geometry is relative to that rectangle unless stated otherwise. Use normalized fractions `0..1`; pixels are source-frame measurements and are not cross-device Roblox offsets.

| State ID | Element ID / role | Parent or alignment relationship | Left px | Top px | Width px | Height px | x/W | y/H | w/W | h/H | Estimate confidence / crop caveat |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| S01 |  |  |  |  |  |  |  |  |  |  |  |

Note repeated gaps, margins, card ratios, text hierarchy, overlap, clipping, and whether a region appears interactive. Record unknown safe-area bounds as unknown. For runtime comparison, record device/viewport and Roblox `ScreenGui.ScreenInsets`; use `AbsolutePosition`/`AbsoluteSize` only after aligning the reference and runtime content rectangles.

## Controls and transitions

| State ID | Control ID / visible label | Input shown | Visible response | Required implementation event or request | Authority needed (client/server/local) | Result states to build | Evidence label / unknowns |
|---|---|---|---|---|---|---|---|
| S01 |  |  |  |  |  |  |  |

The implementation-event column is a requirement for the new build. It does not prove which backend the clip uses. List failure, loading, empty, owned, disabled, and cancellation states only when observed or explicitly mark them as proposed coverage.

## Text, content, and state inventory

| State ID | Element ID | Text / value (exact or `[unclear]`) | Item/catalog key | Owned / selected / disabled / pending state | Locale or dynamic-value note | Evidence label |
|---|---|---|---|---|---|---|
| S01 |  |  |  |  |  |  |

## Asset inventory

| Asset ID | State / element | Visual description | Intended catalog key | Source file or source URL | Roblox asset ID | Owner / permission | Status (real, needs creation, unknown) | Background / crop notes |
|---|---|---|---|---|---|---|---|---|
| A01 |  |  |  |  |  |  |  |  |

## Inferences, decisions, and open questions

| ID | Related state | Inference or implementation decision | Why needed | Validation needed | Owner / status |
|---|---|---|---|---|---|
| U01 |  |  |  |  |  |

## Build comparison and verification

| State ID | Target device / viewport | Reference frame ID | Build revision / test mode | Compared geometry or behavior | Screenshot / Output evidence path | Result / follow-up |
|---|---|---|---|---|---|---|
| S01 |  |  |  |  |  |  |

## Completion check

- [ ] Every distinct visible state has a row and timestamp.
- [ ] Every major control has its visible action/result or an explicit unknown.
- [ ] Frame size, crop, reference rectangle, and measurement basis are recorded.
- [ ] Observations, measurements, inferences, decisions, unknowns, and verified build results remain distinguishable.
- [ ] Every visible image has a provenance/ownership row or an asset-creation brief.
- [ ] Hidden server behavior is not claimed from client-side visuals alone.
- [ ] All source files remain local and playback/extraction stayed muted.

**Back:** [[Templates Index]]
