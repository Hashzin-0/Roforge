---
tags: [roblox, ui, art-direction, anime, horror]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Anime and Horror UI Style Recipes

These recipes define contrasting visual systems with the same usability rules: strong hierarchy, readable text, accessible controls, and clear feedback. Values are art-direction starting points.

## Anime action

- Use a dark navy or ink canvas with bright cyan, magenta, or gold reserved for rarity and action.
- Combine bold display text for names with simple sans-serif body text for stats and instructions.
- Add angled card headers or burst motifs as image layers, while keeping text boxes rectangular and easy to scan.
- Use high-contrast rarity bands, but also label rarity in text so color is not the only signal.
- Use a short scale/slide reveal for rewards, then settle the card before showing a follow-up action.

## Horror

- Use charcoal, desaturated green/blue, and dirty off-white for most surfaces.
- Reserve red for urgent threat, low health, or a critical action; do not use it as a constant decorative accent.
- Use restrained vignettes, rough image masks, or small signal distortions as decoration, but never distort objective text or menu controls.
- Keep interaction feedback visible even when the world is dark: focus outline, selected state, and control prompt must remain legible.
- Avoid flashing full-screen patterns. Offer reduced-motion behavior and maintain readable contrast.

Roblox provides `UIStroke`, `UIGradient`, and corner modifiers for these treatments, and exposes player preferences for transparency, text size, and reduced motion. [Appearance modifiers](https://create.roblox.com/docs/ui/appearance-modifiers) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

**Back:** [[UI Index]]
