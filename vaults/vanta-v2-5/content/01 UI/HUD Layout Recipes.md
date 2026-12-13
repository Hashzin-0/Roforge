---
tags: [roblox, ui, hud, game-design]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/production/game-design/onboarding
---
# HUD Layout Recipes

A HUD should show the information needed for the current action while leaving the play space readable. Keep persistent status in stable edge zones, use `CoreUISafeInsets` for important controls, and adapt by viewport and input type. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets)

## FPS/shooter

- **Center:** reticle and target feedback; avoid permanent panels behind aim.
- **Lower left:** health/armor with numeric values and a clear damage state.
- **Lower right:** ammo, reload state, and current weapon.
- **Bottom/side:** 2–4 ability/tool slots with cooldown and input prompts.
- **Top/edge:** compass/objective/round timer; add a minimap only when it helps route or objective decisions. Use [[FPS Minimap Layout and Presentation]] and [[Minimap Coordinates and Marker Data]] to align its map image, bounds, and authorized markers.
- **Death:** preserve attacker/cause, round state, and respawn/spectate choices.

## Tower defense

- **Top:** wave number, start timer, and base health.
- **Top corners:** currency and objective status.
- **Bottom:** tower selection bar with cost and locked/owned state.
- **After selection:** placement ghost, range, target mode, upgrade/sell actions.
- **During combat:** keep the path and enemies unobstructed; collapse secondary panels on mobile.

## Simulator/collection

- Keep currencies grouped and labeled, with one clear primary action near the thumb zone on mobile.
- Surface quest/progression goals without hiding the world.
- Show reward results near the action that earned them and provide a dismiss/claim control.

These layouts are starting patterns. Validate them at each target aspect ratio, on touch and controller, and during the busiest gameplay state. See [[Performance and Device Coverage]] and [[UI Component Kit]].

**Back:** [[UI Index]]
