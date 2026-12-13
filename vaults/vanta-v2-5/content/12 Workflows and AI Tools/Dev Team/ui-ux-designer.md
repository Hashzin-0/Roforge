---
tags: [dev-team, role, ui, ux]
skill: ui-ux-designer
updated: 2026-10-19
---
> [!tip] Updated guide: [[Roblox UI Engineering Guide (2026)]]
# ui-ux-designer

Back to [[Dev Team]] · works with [[game-designer]] · [[luau-engineer]] · [[growth-analyst]]

**Owns what the player sees, in what order, and how they act on it on every device.**

Skill files: [[ui-ux-designer Skill|SKILL]] · [[roblox-ui-reference]]

Builds with `roblox-ui-ux` (see Skills) and Figma (see UI Kit (Figma)). Community options: `stud-ui-clean-roblox` and `check-ui-clean-roblox` (ready-made simulator styles), plus `roblox-skills:roblox-ui` / `roblox-input` (see [[Community Skills]]).

## What was studied
- **Roblox docs:** UI/UX design, onboarding and onboarding techniques, accessibility, adaptive design, cross-platform.
- **UI system:** on-screen containers, position and size, size modifiers, list/flex and grid layouts, appearance modifiers, UI animation, the **Style Editor**, UI drag detectors.
- **Input:** the **Input Action System**, gamepad, mobile.
- **API reference:** GuiService and CanvasGroup.

## Key lessons
1. **Use `ScreenInsets = CoreUISafeInsets`** for anything interactive. On mobile, the **bottom-left and bottom-right are reserved** for the thumbstick and jump button.
2. **TextScaled ignores the player's text-size setting.** Use a fixed TextSize from tokens, plus AutomaticSize and TextWrapped. This also helps localisation (Spanish runs about 30% longer).
3. **The Style Editor** gives tokens (`$Token`), tag selectors, device queries and themes inside Studio. It is the in-engine mirror of the Figma token file.
4. **Input Action System:**
   - Every action needs KBM, gamepad and touch bindings.
   - The Input Action Manager flags missing bindings in yellow and duplicates in red.
   - `InputActionLabel` shows the right glyph for the player's device.
5. **Accessibility:** about 26% of people have a disability and more than 5% are colour-blind.
   - Never rely on colour or sound alone.
   - Respect `PreferredTransparency`, `PreferredTextSize` and `ReducedMotionEnabled`.
6. **CanvasGroup is for fades only.** It costs texture memory and renders blank above the memory cap.
7. **Don't tween UIStroke thickness on text.** It flickers.
8. **Conventions:** X closes, grey means disabled, red price means unaffordable, health is green. Make the best-value shop pack visually larger.

## Applies to Vanta's projects
- IdleOff already follows "Figma first, then 1:1 in Roblox" with a 1280×720 design root (see Approved Methods).
- Next: move the tokens into the Style Editor, add the Input Action System bindings, and run an accessibility pass.
