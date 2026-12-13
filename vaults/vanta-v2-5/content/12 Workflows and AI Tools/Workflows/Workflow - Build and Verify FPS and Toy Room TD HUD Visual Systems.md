---
tags: [roblox, workflow, ui, fps, tower-defense, art-direction]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://www.roblox.com/games/17625359962/RIVALS
  - https://www.sportskeeda.com/roblox-news/rivals-graveyard-map-guide
  - https://andrewens.dev/2021/06/21/frontlines-match-flow.html
---
# Workflow - Build and Verify FPS and Toy Room TD HUD Visual Systems

## Goal

Apply a distinct visual system to the FPS loadout/operator/combat HUD and toy-room tower-defense HUD without changing their server-owned state contracts. This is a future Studio workflow. Neither target UI has been built or visually tested.

## Tools

- Roblox Studio and the named FPS/TD target screen contracts
- Mouse and keyboard, touch viewport emulation, Controller Emulator or a connected gamepad
- [[Dark Minimal FPS UI Style Recipe]], [[Toy Room TD HUD and Tower Panel Layout]], and [[HUD Layout Recipes]]
- [[FPS Port Match Vertical Slice]], [[FPS Operator Selection and Identity Contract]], and [[Toy Room Tower Defense Target]]
- [[Workflow - Build and Verify Toy Room TD HUD]], [[Workflow - Build the FPS Port Match Vertical Slice]], and the matching target test matrices
- Screenshot review sheet or an evidence log recording build version, viewport, orientation, input type, state, and capture time

## Steps

1. Read the target decisions and enumerate actual screens, actions, state owners, supported orientations, and unresolved choices. Do not invent weapon categories, operator abilities, TD actions, minimap permissions, or data states to make the layout look complete.
   - **Done when:** every visible value and button points to an existing target contract, and every unresolved design choice is labeled provisional or left out.
2. Make a visual-token sheet for each target: color names/hex, font hierarchy, panel/corner/stroke sizes, spacing base, selected/focus/locked/error/disabled patterns, and reduced-motion treatment.
   - **Done when:** FPS and TD can be distinguished at a glance, state meanings use text or shape as well as color, and every numeric value is labeled as an authored proposal until tested.
3. Create the FPS loadout/operator shell with a header, adaptable catalog grid, selected preview, availability/ownership labels, and a fixed confirm/deploy area.
   - **Done when:** selected, focused, local-preview, accepted, locked, loading, rejected, and deploy-ready states cannot be confused, and no unconfirmed ability/stat is displayed.
4. Create the FPS combat overlay with a clear center, score/timer/objective strip, optional authorized minimap, health/armor, weapon/ammo, contextual prompts, and capped killfeed.
   - **Done when:** each HUD value maps to a data contract, accepted shot feedback is visually distinct from predicted local cosmetics, and the minimap contains only allowed markers.
5. Create the toy-room TD state layer using the established status slab, objective/currency, four tower cards, selected inspector, placement feedback, and terminal result composition.
   - **Done when:** the art skin does not change server authority, provisional placement is distinct from accepted placement, and the support tower displays aura state rather than an enemy target selector.
6. Set up ScreenGui safe insets and responsive root containers. Use scale/constraints/layout components for major regions; reserve offsets for small gutters and borders. Keep noninteractive backdrop art in its own layer.
   - **Done when:** controls avoid device cutouts/core UI, the HUD does not cover required play-space landmarks, and the composition rearranges rather than shrinking all text on narrow screens.
7. Add input-specific prompts and controller navigation. Separate focus from selected state; establish a predictable entry, next, confirm, cancel, and return path for each screen.
   - **Done when:** every action is reachable by the supported input modes, focus remains visible, and closing/rejecting a panel restores focus to the originating control.
8. Support preferred text size and transparency, contrast, color-nonreliant labels, localization growth, and reduced motion. Review required values against bright and dark gameplay backdrops.
   - **Done when:** essential text grows/wraps, hidden content is not the only way to understand an action, and enabling reduced motion preserves state visibility and interaction.
9. Capture FPS menu/loadout/operator/deploy/combat/death/results and TD build/wave/selection/rejection/results at the agreed viewport profiles. Review center clearance, states, legibility, touch affordances, focus, and grayscale distinguishability.
   - **Done when:** each required capture is tied to a build and viewport/input, failures are logged with a concrete correction, and unrun cases remain marked planned rather than passed.
10. Update the visual recipes, target decisions, indexes, and matrices with measured results, screenshots, open questions, and any revised values.
   - **Done when:** readers can distinguish measured values from proposed tokens and the documentation does not present a screenshot observation as target-build proof.

## Quality checks

- FPS palette remains quiet around the reticle; TD maintains a readable board-facing cartoon style.
- Panel fill, text, and outline remain legible over representative gameplay backgrounds.
- Focus, selection, availability, rejection, and low-health/wave states differ in at least two cues.
- Screen values follow their server-owned source; preview and accepted state do not look identical.
- The FPS minimap and objective markers match the chosen mode authorization contract.
- The TD play lane, base, enemies, valid placement pads, and range remain visible.
- Desktop, mobile orientations, controller focus, preferred text size, and reduced motion are captured or explicitly unrun.

## Pitfalls

- Copying colors or screenshot composition as if it were the target's approved art direction.
- Treating a public screenshot, a search-result caption, or a historical prototype GIF as current product behavior.
- Packing the combat HUD with task panels and secondary counters until aim and target recognition suffer.
- Using color/opacity alone for selected, locked, dangerous, win, or loss state.
- Rendering a locked operator role, weapon stat, target marker, reward, or upgrade effect before the target contract defines it.
- Shrinking essential text or controls to fit portrait screens instead of changing the layout.
- Treating visual polish, screenshot review, or this workflow as proof of client/server correctness.

## Lessons from tests

**Back:** [[Workflow Index]]
