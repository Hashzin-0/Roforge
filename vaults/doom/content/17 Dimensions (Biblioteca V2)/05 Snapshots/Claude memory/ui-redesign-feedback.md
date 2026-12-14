---
name: ui-redesign-feedback
description: Developer rejected my invented Store restyle (2026-10-21) but asked for a 1:1 replica of a reference game's HUD; copy references exactly, never invent a style
metadata:
  type: feedback
---

2026-10-21: I mocked the Store in HTML with a style I invented (rounded cartoon font, light-rim plates, dark tray,
card grid). Developer: "oh hell no i like the old look better". Minutes later they sent a reference game's HUD
(retro pixel font, square-stud tiles in a 2-column grid, location plate + faded banner, translucent currency
strips) and asked: "build that replica 1:1, same font, same design same everything, instead just replace the
icons and genres of what we have", using skills and subagents.

**Why:** they judge UI against references they like; an invented "polish" reads as a different game, while an
exact copy of a proven layout is what they want.

**How to apply:** never invent a new UI style. With a reference: measure it (positions, sizes, colours, font,
studs) and copy it 1:1, swapping in Dimensions' own icons and content; compare side by side before showing.
Without one: keep RetroKit's current look. A screenshot of our own UI ("like this") names WHICH UI to work on.
Work files: `ui/hud-remake/` (REFERENCE_SPEC.md, DIMENSIONS_HUD_INVENTORY.md, icons/, tex/). Related:
[[ui-resource-sites]], [[vfx-feedback]].
