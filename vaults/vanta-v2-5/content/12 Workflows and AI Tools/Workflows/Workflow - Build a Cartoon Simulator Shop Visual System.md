---
tags: [workflow, roblox, ui, simulator, cartoon, shop, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/ui/frames
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build a Cartoon Simulator Shop Visual System

## Goal

Build one readable, playful shop panel with a stable shell, clear category navigation, consistent item cards, explicit purchase/ownership states, and responsive phone/desktop/controller behavior. Use the original patterns and recipes in [[Cartoon Simulator UI Style Recipe]]; do not copy another game's assets or exact screen.

## Tools

- Roblox Studio for a later isolated UI implementation.
- Explorer/Properties, ScreenGui/Frame, UIGridLayout, UIStroke, UICorner, UIGradient, TweenService, and GuiService.
- [[Cartoon Simulator UI Style Recipe]], [[Code-Only Cartoon Shop and Pet Icon Kit]], [[CanvasGroup Clipping Fades and Cost]], and the relevant product/economy contract.
- The target's own item names, icons, prices, benefit descriptions, and states.
- Screenshot capture for future phone, desktop, and controller evidence; no images need to be uploaded for the code-only icon route.

## Steps

### Step 1. Define the shop purpose and evidence.

List the user's job, target categories, item states, relevant currency, target devices, and any real availability deadline. If studying a public screenshot, record the source URL, game/version if shown, source date, and which details are visibly present versus inferred. Use the screenshot to study hierarchy; create original art and copy.

**Done when**: each planned screen/category has a source-backed visible requirement or an explicitly labeled design decision, and no unverified price, expiry, or hidden game behavior is treated as evidence.

### Step 2. Build the outer panel and inset well.

Create the centered panel with a dark 6 px lower backing, a light face, 16 px radius, and 3 px cocoa outline. Set its final responsive size before any CanvasGroup is created. Use a 12 px-radius inset well for item content. If that well needs rounded child clipping or a shared fade, follow [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]].

**Done when**: the panel shell, header region, inset well, outer close action, and content bounds are distinct layers with a readable outline and no clipped controls.

### Step 3. Add the title ribbon and useful currency context.

Use the 58 px orange ribbon, short title, and visible close button from the style recipe. Place only relevant currency counters near the shop header. Keep currency names accessible to text readers and controllers. Use the six no-upload icons from the icon kit or an authorized asset path.

**Done when**: the title states which shop is open, the close action has a readable label/focus target, and the displayed currency is named and not represented by icon/color alone.

### Step 4. Make category navigation responsive.

Use the 176 px icon-and-label rail while the content region is at least 620 px wide. Below that, replace it with 44 px horizontal category tabs. Give the selected tab a clear fill/border/check, and keep unselected tabs muted but readable. Do not show categories without content.

**Done when**: a player can identify the current category and reach every real category on touch, desktop, and controller without tab overlap or a hidden close action.

### Step 5. Build stable card geometry and state labels.

Use the wide 3×2 grid or narrow 2-column grid from the style recipe. Keep the icon, item name, concise benefit, price/cost, and action aligned across cards. Add distinct available, equipped/selected, owned, locked, loading, unavailable, and true limited-time states. Use rarity as an accent, not as a substitute for text.

**Done when**: a player can compare two cards' name, benefit, and cost at a glance, identify each state without color alone, and distinguish an owned item from a purchase offer.

### Step 6. Apply decoration and motion with restraint.

Add the card rarity wash, low-contrast pattern, optional one-shot art-window shine, and button backing/press motion from the recipe. Use a rectangular clip for rectangular rays. Use CanvasGroup only for the rounded pattern or group-wide fade, not every small card. With Reduce Motion enabled, remove/skip the animation and preserve readable state cues.

**Done when**: decoration sits behind content, no loop competes with prices or focus, pattern pixels stay inside the intended region, and Reduce Motion has a static equivalent.

### Step 7. Verify the responsive screen and preserve the evidence boundary.

In a later isolated build, capture the shop at a wide desktop viewport and a narrow phone viewport; check text, focus, safe margins, card clipping, state labels, and every open/close path. Try keyboard/gamepad selection and reduced motion. Record the place/build revision, Studio mode, device/input, and screenshots in [[Roblox Playtest and Tuning Run Log Template]].

**Done when**: every visible state in the screenshot has an observed result and named build revision, all controls remain reachable, and unrun/device-unavailable cases remain marked as unrun.

## Quality checks

- The visual hierarchy shows category, item, benefit, cost, and action in that order.
- The panel scales without stretching icons or shrinking text to illegibility.
- Prices, currency, availability, and limited-time expiry come from the game's real current data source.
- Icons have text meaning, states use text/shape as well as color, and selected focus is visible.
- No fake countdown, fake scarcity, autoplaying glow, copied item art, emoji fallback, or hidden close control is used.
- Rounded patterns use a fixed-size CanvasGroup only when needed; simpler rectangular regions use ClipsDescendants.
- Any claim that the panel works on phone, controller, or a specific GraphicsQuality is supported by a future named capture, not by these proposed values.

## Pitfalls

- Copying a dated screenshot's prices, offer labels, icons, or hidden purchase behavior.
- Filling each card with rarity gradients, badges, rays, and shine until the actual benefit/cost disappears.
- Using a small label only visible to mouse hover, or leaving controller focus on the background.
- Treating a color tint as the sole signal for owned/locked/equipped/loading state.
- Animating every tile, looping a shine across the whole screen, or using motion when the player prefers reduced motion.
- Wrapping every card in a CanvasGroup without measuring client memory.
- Calling a proposed value “tested” before a Studio capture exists.

## Lessons from tests

**Back:** [[Workflow Index]]
