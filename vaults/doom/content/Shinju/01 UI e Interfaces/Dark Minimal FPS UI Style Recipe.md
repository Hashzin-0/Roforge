---
tags: [roblox, ui, art-direction, fps]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/reference/engine/enums/ScreenInsets
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://www.roblox.com/games/17625359962/RIVALS
  - https://www.sportskeeda.com/roblox-news/rivals-graveyard-map-guide
  - https://andrewens.dev/2021/06/21/frontlines-match-flow.html
---
# Dark Minimal FPS UI Style Recipe

Use a restrained palette, sparse geometry, high-contrast text, and a single accent color. This recipe is a practical starting direction, not a prescribed Roblox style.

## Visual tokens

```text
Canvas:       #0B0E12  near-black blue
Panel:        #151B22  charcoal
Raised:       #202832  lighter panel
Primary text: #F0F3F5  cool white
Muted text:   #A5AFB8  slate
Accent:       #E2B84A  warm amber
Danger:       #E75252  red reserved for threat/damage
```

Use 1 px subtle strokes on panel edges, `UICorner` radius 2–4 px for a squared technical feel, and spacing increments around 8 px. Use amber for selected tab, objective, or important action; don't color every label. Prefer icons plus short labels for weapon slots, ammo, and interaction hints.

## Shared visual system

These are design tokens for a first pass, not Roblox requirements or measured contrast results. Use a flat panel fill first; put gradients only on large menu plates or one-time focus accents. Keep battlefield panels opaque enough to survive bright sky, dark interiors, muzzle flashes, and map colors.

| Token | Proposed value | Use |
|---|---:|---|
| Canvas | `#0B0E12` | Menu and loadout background |
| Panel | `#151B22` | Main panel fill |
| Raised | `#202832` | Card, tab, and inset |
| Primary text | `#F0F3F5` | Important values and actions |
| Secondary text | `#A5AFB8` | Supporting labels; never sole state cue |
| Accent | `#E2B84A` | Selected item, objective, one primary action |
| Friendly | `#62C5D8` | Friendly team cue plus icon/label |
| Opponent | `#E37A72` | Opponent cue plus icon/label |
| Danger | `#E75252` | Damage, low health, failed action |
| Confirmed | `#74C78D` | Accepted/ready state, paired with check or word |
| Panel stroke | `#35414D` | Quiet one-pixel edge |
| Focus stroke | `#F0F3F5` | Three-pixel controller focus outline |

Use a 4 px spacing base for compact HUD rows and an 8 px base for menus. Proposed text hierarchy is 28 px screen title, 20 px section title, 16 px primary row, 14 px supporting value, and 12 px optional metadata. Treat 12 px as removable metadata: never rely on it for an action, ammo, health, timer, or state. These are authoring starting points; test with larger preferred text and a TV-distance capture. Prefer `TextScaled = false` and content-driven sizing/wrapping so Roblox preferred text-size settings can enlarge text. The accessibility docs note that `TextScaled` text does not respond to `PreferredTextSize`, while `AutomaticSize` and wrapped text can grow with it. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

For important panel backgrounds, respect `GuiService.PreferredTransparency`; as that preference approaches `0`, increase backing opacity so text remains readable. Keep a static border and icon/label with the important state so a more opaque panel still communicates the same thing. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

For major menu panels, start at 3 px corner radius and 1 px stroke; use 4 px inner padding and 8 px gaps. HUD chips use 2 px radius, 1 px stroke, and an almost-opaque fill behind numbers. A controller focus ring is a separate 3 px high-contrast outline with a 2 px offset or dark under-stroke; do not replace it with the amber selected fill. All sizes, colors, and opacity choices above are proposals; verify on the actual port map and supported displays. `CoreUISafeInsets` is the documented safe-area choice for important controls; let noninteractive full-screen backdrop art extend beneath it. [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets) · [UI appearance modifiers](https://create.roblox.com/docs/ui/appearance-modifiers)

## Loadout and operator screens

Use one consistent shell for weapon and operator selection. The target brief does not specify weapon categories, operator count, unlock rules, or gameplay abilities, so keep those data-driven. It also does not confirm the operator is a gameplay class. See [[FPS Operator Selection and Identity Contract]] and [[Menu, Lobby, Loadout, and Deploy Screens]].

| Region | Proposed composition | Visual rule |
|---|---|---|
| Header, 8–10% of safe height | Back, screen title, selected mode/round context | One amber underline on the active tab; keep status text short |
| Catalog, about 54–60% of safe width | Two-column cards on a narrow window; four columns on wide desktop | 16:10 weapon thumbnails or square operator portraits; title and availability remain text |
| Preview, about 24–30% of safe width | Selected model/portrait, name, accepted stats or confirmed role | Preview is larger than a card; do not imply unapproved abilities or weapon stats |
| Footer, 10–12% of safe height | Selected choice summary, primary confirm/deploy action, contextual cancel/back hint | Keep the action in the same place; disabled state includes the reason |

An item card starts at 160 × 104 px with 8 px inner padding, 16:10 art, one-line name, and a separate selected/locked marker. Use 3 px accent border plus a small check for selected; a lock glyph plus a short text reason for unavailable; 50% art opacity only as a supporting cue. A focused-but-not-selected card gets the white focus stroke, not the amber selected border. Do not show a compare-stat delta unless both catalog values are defined and comparable. For operators, show only cosmetic identity unless the approved operator contract supplies ability data. These card dimensions and states are proposals.

For exact composable catalog states, pending/rejected selection, missing saved IDs, and separate local preview versus accepted selection, see [[FPS Loadout Card State Visual Recipes]]. The item/role set and unlock rules remain data-driven choices.

The selected preview panel should show only catalog-backed fields. Keep an explicit `Loading`, `Available`, `Selected`, `Locked`, `Unavailable`, or `Rejected` label, with visible reason for a locked/rejected choice. Keep the accepted choice distinct from a local preview. The deploy button is enabled only when the server's loadout and match state say deploy is allowed; its visual treatment does not authorize a deploy. RIVALS' current Roblox page describes a first-to-five duel loop, weapon/key unlocks, and cross-platform availability; it is a product reference, not a UI specification. [RIVALS](https://www.roblox.com/games/17625359962/RIVALS)

## In-match HUD composition

Use these anchor zones as a low-clutter starting point for a port-match HUD. Keep the central 60% of the screen clear of permanent panels. Do not add every widget to every mode.

| Zone | Contents | Proposed treatment |
|---|---|---|
| Top center | Round score and timer; objective/state label when needed | One 36–44 px-high grouped strip; score uses team icons and digits, timer uses tabular-feeling large numerals |
| Upper left | Compact minimap only when navigation/objectives need it | 144 × 144 px at wide 1080p, 8 px frame padding; collapse or enlarge relative to safe width on phone |
| Lower left | Health and optional armor | Labeled `HP`/`ARMOR` plus numbers; 160–220 px meter width on wide layout; damage/empty state also changes icon/word |
| Lower right | Weapon name, magazine/reserve, reload prompt | Magazine number largest; reserve smaller but still readable; reload prompt is contextual, not always dominant |
| Upper right | Killfeed, maximum three rows | Use team/symbol cues plus readable names; newest row enters first; avoid covering the score/minimap |
| Around center | Reticle, hit confirmation, directional damage cue | Reticle is smallest stable element; only show hit-confirmation on accepted feedback according to [[FPS Reticle and Shot Feedback]]. For optional incoming-damage direction approaches, see [[FPS Incoming Damage Direction Cue Recipes]]. |
| Bottom edge | Mode-specific abilities / interaction prompts | Short labels and current input glyph; hide unused slots and do not overlap touch fire/aim controls |

Example HUD chip: 36 px minimum height, 8 px horizontal padding, 8 px gap, `#151B22` backing at an authored 12% transparency, and a 1 px `#35414D` outline. The exact opacity is only a proposal; lower transparency (more opaque backing) if the scene makes values hard to read. For health, use a 6 px meter with a separate numeric readout and low-health word/icon. Don't use red alone to encode damage or opposing team.

For the exact lower-right ammo/reload state rows, threshold options, request feedback, and weapon/life response reconciliation, see [[FPS Ammo Reload and Weapon State HUD Recipes]]. It keeps confirmed and provisional shot display options separate and does not select any magazine/reload rules.

Put the minimap's player arrow and route/world markers under [[Minimap Coordinates and Marker Data]] and [[FPS Minimap Layout and Presentation]]. This visual note does not authorize enemy markers: the selected mode and server marker policy own visibility. Keep the reticle/camera alignment contract in [[FPS Camera and Weapon Feel Test Matrix]]; do not move the reticle for decorative balance. Proposed combat feedback timing belongs to [[FPS and Tower Defense Target Feedback Events]] and remains unmeasured here.

For exact score, timer, phase, and optional objective rows with responsive and stale-revision states, see [[FPS Match Score Timer and Objective HUD Recipe]]. Match mode, overtime, tiebreak, and timer values remain unselected.

Use one short hit/damage cue with a persistent icon/text or score change to explain the event; do not let a full-screen red flash or looping shake carry essential information. The player reduced-motion preference should remove or shorten UI movement while preserving the same confirmed state. Timings still need target capture and reduced-motion review. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

For exact lower-left health and optional armor panel dimensions, damage-state alternatives, and revision-safe fill motion, see [[FPS Health and Damage HUD Visual Recipes]]. Its values remain proposals and it does not choose health or armor rules.

## Screenshot observations and limits

This is a small, time-sensitive reference scan, not a ranking of shooters or a claim that one HUD is best. A public RIVALS gameplay image in a Sportskeeda map guide (image filename dated October 2024; capture date not independently confirmed) exposes a round timer/score, ammo, weapon slots, health, and a task panel in one first-person frame. The task text sits left of the playfield, so treat that panel as optional context rather than a must-copy combat HUD. The current official RIVALS experience page confirms the game is a first-person duel experience available across desktop, phone, tablet, Xbox, and PlayStation, but it does not document its exact current HUD. [Sportskeeda RIVALS image page](https://www.sportskeeda.com/roblox-news/rivals-graveyard-map-guide) · [Official RIVALS page](https://www.roblox.com/games/17625359962/RIVALS)

An FPS UI developer's Frontlines portfolio page, dated 2021-06-21, shows match-flow pieces including scoreboard, killfeed, capture progress, score/timer, map vote, and loading/deploy UI. It is a historical developer-authored prototype gallery, not a verified current FRONTLINES HUD; its value here is evidence that match-flow widgets can be modeled as separate states and tested while the gameplay view is visible. [Frontlines UI portfolio](https://andrewens.dev/2021/06/21/frontlines-match-flow.html) · [Current FRONTLINES experience page](https://www.roblox.com/games/5938036553/FRONTLINES)

No third-party screenshot was downloaded into this vault. These observations only inform the screen inventory. The palette, card dimensions, panel opacity, text sizes, positions, team colors, mobile rearrangement, and timing values above are inferred starting recipes and need a real target-build screenshot review. Roblox recommends responsive layouts, input-aware prompts, readable text and user-preference support; validate with the Controller Emulator or a connected controller, plus target devices. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Gamepad input](https://create.roblox.com/docs/input/gamepad) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Screen rules

- Keep the center of the screen clear for aim and target readability.
- Put health, ammo, abilities, and objective in stable zones around the edges.
- Use `CoreUISafeInsets` for interactive HUD elements.
- Keep body text readable at the smallest intended viewport; use size constraints instead of shrinking text indefinitely.
- Show controller, keyboard, or touch prompts appropriate to the current input.

Roblox safe insets, text sizing, and cross-input adaptation are engine-supported; the palette and placement choices above are design recommendations. [ScreenInsets](https://create.roblox.com/docs/reference/engine/enums/ScreenInsets) · [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

See [[HUD Layout Recipes]] and [[UI Component Kit]].

**Back:** [[UI Index]]
