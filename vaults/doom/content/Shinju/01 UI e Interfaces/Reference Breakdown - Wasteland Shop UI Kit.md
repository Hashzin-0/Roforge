---
tags: [ui, shop, survival, wasteland, reference, breakdown]
updated: 2026-11-01
sources: [customizationshop.rbxm, weaponsshop.rbxm, surplusdepot.rbxm, blackmarket.rbxm, trains.rbxm, emergencyrevive.rbxm (Vanta's Downloads), dumped with Lune (packdump.luau + an image/font/stroke probe), not run]
---
# Reference Breakdown - Wasteland Shop UI Kit

Six screens from one post-apocalypse train-survival game:
- customization shop;
- weapons shop;
- surplus depot (rotating stock);
- black market;
- train shop;
- emergency revive.

The six files share the same frame, exit, currency and info images and the same font, so they are one kit.
- **UI only:** 0 scripts, 18–108 instances per file, 7–22 image ids.
- **Rights:** the images are another creator's uploads. Study only. Do not reuse the ids or publish these files. Nothing malicious is inside, because there is no code.

## The main technique: baked art, live text
Almost every visual is a **pre-drawn image**: panel, tab, card, stat pip and button. Roblox only places the images and lays text over them. All objects are ImageLabel/ImageButton + TextLabel + UIStroke + UIGridLayout.
- **No UIGradient, UICorner or UIListLayout anywhere.** Grime, rust, bevels and shadows all live in the PNGs.
- **This is why it reads as "made by an artist".** The cost: every new button or tab needs a new image, and colours can't be tuned in Studio.
- **Invisible hit areas.** The clickable part is an `ImageButton` or `TextButton` on top of the baked art, using the placeholder image `rbxasset://textures/ui/GuiImagePlaceholder.png` at `ImageTransparency = 1`. Examples:
  - card purchase button: `{0.942, 0.137}` at `{0.03, 0.862}`;
  - "Give up" button: `{0.984, 0.767}`.
- **Tab selected state is an image swap.** There are two tab images: a selected one (used once per screen) and a normal one (used 5–7 times).
  - Tab size: `{0.176–0.209, 0.084–0.094}` of the frame.
  - Each tab has a small item icon (`Gun`, ScaleType Fit) and a full-size TextButton: `{0.94, 0.75}`, TextSize 30–35.
- **Stat bars are 4 pip images.** DAMAGE, ACCURACY, RANGE and FIRE RATE (and the train's SPEED, DURABILITY, FUEL and CARGO) each own `Slot1`–`Slot4` ImageLabels.
  - The template shows Slot1 filled and Slots 2–4 empty. A stat value of 0–4 just picks which pips use the filled image.
  - Quirk: the pips have a **negative height** (`Size Y = -0.727`), so they draw upward from their Position. It works, but it is fragile; a positive size with AnchorPoint Y = 1 does the same job.
- **Stamp overlays.** "TRUST NO ONE / DEALS CHANGE EVERY DAY" and the refresh clock sit on images at `ImageTransparency 0.4`; the skull at 0.6. Half-transparent stamps make the panel look printed on, not stacked.

## Exact values
| Thing | Value |
|---|---|
| ScreenGui | `IgnoreGuiInset = true`, `ZIndexBehavior = Sibling` |
| Font | one custom font asset, `rbxassetid://12187375422`, weight Bold, on every label (family name not checked) |
| Body text colour | `#d2cabe`, a bone/khaki off-white. Never pure white except item names in the customization shop. |
| Highlight text | `#ffa310` amber: weapon names, the refresh timer `00:00:00` |
| Rarity "UNCOMMON" | `#578b3e` muted green |
| Danger text | `#a83238` brick red ("INSTANTLY REVIVE TO THE FIGHT") |
| Text outline | UIStroke `#000000`, **Thickness 2.5**, FixedSize, Contextual, on almost every label (2 on button text) |
| Titles | `TextScaled`, TextSize 60 as the cap. Title `{0.26–0.40, 0.109–0.127}` at x 0.11; subtitle under it at about 0.05 height |
| Small stat labels | **not** scaled: TextSize 18, `{0.272, 0.055}` |
| Description text | TextSize 23–25, not scaled |
| Bottom info line | `{0.35–0.44, 0.036}` at y 0.93, with an info icon in front |

## Screen layouts (the inner `Frame` as a fraction of the screen)
| Screen | Frame size / position | List | Grid cell / padding |
|---|---|---|---|
| Weapons shop | `{0.796, 0.778}` at `{0.102, 0.11}` | 8 category tabs on the left, a 3-card `GunsList` `{0.586, 0.667}` in the centre, a big detail card on the right | `{0.329, 1.02}` / `{0.0034, 0.0089}` |
| Customization | `{0.795, 0.842}` at `{0.087, 0.078}` | 7 tabs, a 4-wide `ItemList`, an `ItemOverview` card `{0.189, 0.681}` | `{0.235, 0.5}` / `{0.012, 0.009}` (2 rows) |
| Surplus depot / Black market | `{0.788, 0.63}` at `{0.106, 0.184}` | 4 cards side by side, a refresh-timer box on the left, the "trust no one" stamp | `{0.25, 0.996}` / `{0, 0.0108}` |
| Train shop | `{0.724, 0.816}` at `{0.138, 0.092}` | header bar `{0.997, 0.196}`, a big train preview `{0.518, 0.454}` with left/right arrows, a stats panel `{0.233, 0.445}`, 5 tabs, a 4-slot train list | `{0.219, 1.04}` / `{0.0022, 0.026}` |
| Emergency revive | `{0.456, 0.771}` at `{0.272, 0.114}` | a card `{0.839, 0.398}`: title, red subtitle, a SELF REVIVE button (aspect 8.77) and a Robux "79" button (aspect 4.69); under it a GIVE UP / RETURN TO LOBBY bar with a door icon | none |

Notes:
- Card templates are `282 × 460` px offset, but the grid `CellSize` (scale) overrides them, so the cards still scale.
- The surplus depot and the black market are **the same file reskinned**: same sizes, a different title, subtitle, icon (incognito vs. a crate) and tagline. That is a cheap way to get a second shop.

## Currency widget (shared)
- A currency plate image `{0.21–0.22, 0.10–0.14}` sits top right.
- Inside it: a token icon (`TrainTokens`), the amount (TextSize 34–40, not scaled, `{0.466, 0.383}` at `{0.244, 0.315}`) and a "+" ImageButton `{0.207, 0.677}` at x 0.754 that opens the robux shop.
- The exit button is `{0.055, 0.09–0.13}` at the top-right corner.

## Copy tone (worth copying as a method)
Every screen has a short title and a one-line voice line under it:
- "Stand out in the wasteland."
- "Arm yourself. The wastes are unforgiving."
- "Buy, don't tell." / "Rare items. High risk, high reward."
- "Find the right weapon for the journey ahead."

Its bottom info line adds one rule: "Some items are rare and only available in the world." Cheap to write, and it gives each shop a personality.

## Compared with our other studied UIs
- **[[Reference Breakdown - Full Store UI]]:** built from Roblox primitives (gradients, ScaledSize strokes), so it is tunable in Studio. This kit is the opposite: art-first and fixed.
- **a pro dev UI Breakdown - How the Simulator UI Is Built:** also image-heavy, but with 9-slice panels. This kit uses **Fit/Stretch whole images, no 9-slice**, so the panels only look right near the aspect ratio they were drawn at.

## How to use this in our games
- **For a gritty or survival game,** paint the panel, tab (two states), card, pip (filled/empty) and button art once, then build every shop from those few images plus text. Six screens here use about 40 unique images.
- **Use invisible ImageButtons over baked art** for hit areas, so the art can be any shape.
- **Use an off-white body colour** (like `#d2cabe`), one accent (amber) and a black 2.5 stroke on all text for a worn, readable look.
- **Prefer 9-slice** (`ScaleType Slice`) over Fit for the panels, so they survive phones and ultrawide screens. That is the main weakness here.
- **A reskinned copy** (surplus depot → black market) is a fast second shop: change the title, tagline, icon and stamp.
- **The art needs uploads,** and uploads need Vanta's OK.

**Back:** [[UI Index]]
