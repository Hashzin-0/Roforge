---
tags: [ui, buttons, hud, figma, reference, breakdown, recipe]
updated: 2026-11-01
sources: [Buttons.rbxm (really a .fig, Vanta's Downloads), OS1File.fig (Vanta's Downloads), decoded with figdecode.mjs, not opened in Figma]
---
# Reference Breakdown - Figma Button and Menu Files

Two Figma files, read straight from the binary. Every number below comes from the decoded layer data, not from eyeballing.
- **Buttons**: 6 glossy wide buttons (yellow-orange, red, lime, purple, cyan, rainbow). 83 nodes.
- **OS1File**: a 1920x1080 anime-RPG HUD mock (profile, top menu buttons, skills, potions, HP/mana/XP bars). 510 nodes.

Study pieces only. The images inside belong to other people. Don't ship them.

## File 1: Buttons

### Layer stack (same for all 6)
Each button is a Group of 350 x 109. Layers bottom to top:

| # | Figma layer | Size / pos | What it is |
|---|---|---|---|
| 1 | GlowEffect | 350x100 @0,0 | Face gradient at **65% opacity** with **Layer Blur 50**. This is the coloured halo. |
| 2 | DropShadow | 350x100 @**0,9** | Solid darker colour. The 9 px that shows below the face is the **lip**. |
| 3 | Main | 350x100 @0,0 | The face. Vertical 2-stop gradient + an **Inner Shadow, offset 0**, radius 50 or 80 (an inner edge glow). |
| 4 | Effects | 350x100 | A copy of Main used as a **mask**, clipping the stud image. |
| 4a | Stud Style 1 | 350x100 | Image fill, **TILE, scale 0.42**, opacity 20–78%. |
| 5 | InnerStroke | 350x100 | **4 px INSIDE** stroke. Gradient is the face gradient **flipped** (dark at top, light at bottom). Reads as a bevel. |
| 6 | OuterStroke | 350x**109** | **4 px OUTSIDE** stroke, very dark. Wraps face and lip together. |

- **Corners: 0.** No corner radius on any layer. The buttons are sharp rectangles.
- **Face gradient direction:** top to bottom (stop 0 at the top) = UIGradient **Rotation 90**. Rainbow runs left to right = **Rotation 0**.
- **Colour rules** (they hold for yellow, green, cyan, red):
  - Lip = bottom colour x **0.70** (`#ff8c00` -> `#b26200`).
  - Outer stroke = bottom colour x **0.184** (`#ff8c00` -> `#2f1a00`).
- **Tile image:** `21726a43…`, 230x230 PNG. A 4x4 grid of grey "L" corners and bevelled squares on white. At scale 0.42 one tile is **96.6 px**, so a motif repeats about every 24 px.
- The Layer Blur's colour field is ignored by Figma. Only the shape blurs.
- The mask copy in every button still holds the yellow gradient. Harmless: a mask only uses alpha.

### Per-colour values

**Yellow / orange**

| Part | Value |
|---|---|
| Face | `#ffff00` -> `#ff8c00` |
| Lip | `#b26200` |
| Inner stroke 4 px | `#ff8c00` (top) -> `#ffff00` (bottom) |
| Outer stroke 4 px | `#2f1a00` |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ff8c00`, radius 50 |
| Stud opacity | 20% |

**Lime / green**

| Part | Value |
|---|---|
| Face | `#ffff00` -> `#00ff00` |
| Lip | `#00b200` |
| Inner stroke 4 px | `#00ff00` -> `#ffff00` |
| Outer stroke 4 px | `#002f00` |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ffff00`, radius 80 |
| Stud opacity | 50% |

**Cyan**

| Part | Value |
|---|---|
| Face | `#ffffff` -> `#00ffff` |
| Lip | `#00b2b2` |
| Inner stroke 4 px | `#00ffff` -> `#ffffff` at 40% alpha |
| Outer stroke 4 px | `#002f2f` |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ffffff`, radius 80 |
| Stud opacity | 25% |

**Red**

| Part | Value |
|---|---|
| Face | `#ff0050` -> `#ff0000` |
| Lip | `#b20000` |
| Inner stroke 4 px | `#ff0000` -> `#ffffff` at 40% alpha |
| Outer stroke 4 px | `#2f0000` |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ff92b4`, radius 80 |
| Stud opacity | 78% |

**Purple** (breaks the colour rules)

| Part | Value |
|---|---|
| Face | `#3200ff` -> `#7f00ff` (tilted ~1.5°, treat as 90) |
| Lip | `#7300b2` (solid, not 0.7x) |
| Inner stroke 4 px | `#7f00ff` -> `#ff00f2` |
| Outer stroke 4 px | `#09002f` -> `#18002f`, **left to right** (Rotation 0) |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ff92ff`, radius 50 |
| Stud opacity | 35% |

**Rainbow** (all gradients left to right, Rotation 0, 7 stops at 0 / .16 / .32 / .48 / .64 / .8 / 1)

| Part | Stops |
|---|---|
| Face | `ff0000 / ff8000 / ffff00 / 00ff00 / 0000ff / 3200ff / 7f00ff` |
| Lip | `b20000 / b25a00 / b2b200 / 00b200 / 0000b2 / 3200b2 / 7300b2`, plus inner shadow `#ff92b4` r50 |
| Inner stroke 4 px | solid `#ffffff`, **Overlay** blend |
| Outer stroke 4 px | `2f0000 / 2f1e00 / 2f2f00 / 002f00 / 00002f / 09002f / 18002f` |
| Glow | face gradient, 65%, blur 50 |
| Inner shadow | `#ff9292`, radius 80 |
| Stud opacity | 35% |

### Roblox build (one button)
Pixel values are at the Figma size (350 x 109). For scale UI, keep the ratio with `UIAspectRatioConstraint` **3.211** (350/109).

```
Button (Frame, transparent, 350x109)
├─ Glow (ImageLabel, ZIndex 1)        soft blurred-rect image, see below
└─ Base (Frame, ZIndex 2, 350x109)    BackgroundColor3 = lip colour
   ├─ UIStroke                         Thickness 4, Color = outer stroke, (Border mode draws outside = Figma OUTSIDE)
   └─ Face (Frame, Size {1,0, 0.917,0}, ClipsDescendants = true)
      ├─ UIGradient                    face stops, Rotation 90 (rainbow 0); BackgroundColor3 white
      ├─ InnerGlow (ImageLabel)        optional, see below
      ├─ Studs (ImageLabel)            ScaleType Tile, TileSize {0,97, 0,97}
      └─ Bevel (Frame, Size {1,-8, 1,-8}, centred, transparent)
         └─ UIStroke                   Thickness 4 + child UIGradient (flipped stops, Rotation 90)
```

| Figma | Roblox | Exact value |
|---|---|---|
| Face 100 of 109 tall | Face `Size` | `{1,0, 0.917,0}`. The base shows 9 px (8.3%) below it as the lip. Same trick as the Full Store UI (91.3%). |
| Face gradient | `UIGradient.Color`, `Rotation` | 2 stops, Rotation **90**. Rainbow: 7 keypoints, Rotation **0**. |
| Inner stroke 4 px INSIDE | UIStroke on an inset child | Child `Size {1,-8,1,-8}`, `AnchorPoint 0.5,0.5`, `Position {0.5,0,0.5,0}`. A Border stroke of 4 then lands exactly on the inner 4 px band. If your Studio has `UIStroke.BorderStrokePosition`, `Inner` on the face does the same. |
| Inner stroke alpha 40% (cyan, red) | `UIGradient.Transparency` on that stroke | `NumberSequence{0: 0, 1: 0.6}` |
| Rainbow Overlay stroke | no Overlay blend in Roblox UI | closest: white stroke, `Transparency ≈ 0.6`. Tune by eye. |
| Outer stroke 4 px OUTSIDE | UIStroke on Base | `Thickness 4`. ScaledSize version: `0.04` of the 100 px face height (check in Studio which side it scales by). |
| Stud tile, scale 0.42 | ImageLabel `ScaleType Tile` | `TileSize {0,97, 0,97}` (230 x 0.42). Scale version for a 350x100 face: `{0.276,0, 0.966,0}`; only square if the aspect is locked. |
| Stud opacity | `ImageTransparency` | yellow **0.80**, green **0.50**, cyan **0.75**, red **0.22**, purple **0.65**, rainbow **0.65** |
| Glow: 65%, blur 50 | ImageLabel behind Base | A soft glow sprite (white rect blurred ~50 px, 9-slice). `Size {1,100, 0.917,100}` centred on the face (blur reaches ~50 px past each edge). `ImageTransparency 0.35`. Colour it with a UIGradient (same stops as the face) or `ImageColor3` = mid colour. |
| Glow, no image | duplicate frames | Roblox strokes have no blur. Stack 3 copies of the face behind, each with a UIStroke of 6 / 14 / 24 px at Transparency 0.6 / 0.8 / 0.92. Harder edges than Figma. |
| Inner shadow r50/80, offset 0 | no inner shadow in Roblox | closest: a 9-slice "inner vignette" image (clear centre, white edges) over the face, `ImageColor3` = inner shadow colour, ~0.5 transparency. Or skip it; the gradient carries most of the look. |
| Corner radius 0 | no UICorner | Sharp corners. |

## File 2: OS1File (RPG HUD mock)

- Frame 1920x1080. Background image `733fe336…` (1920x1080, blurred sky over a purple grid floor), FILL.
- Five hidden layers (`image 1`–`image 5`) are screenshots of another game's HUD. The designer traced over them. They show what each finished piece is meant to look like (with icons, which the mock leaves out).
- File meta name is "Untitled". Fonts: **Montserrat Bold** and **Montserrat Bold Italic** only. Every text is white except the HP numbers (`#272727`).
- Everything sits on a **36 px safe margin** (profile at 36,36; potions at 36 left / 36 bottom; skills at 36 right / 36 bottom). That is `{0.0187, 0.0333}` in scale.
- The centre bars all centre on x = 960.

### Images and what uses them

| Hash | Size | Shows | Used by |
|---|---|---|---|
| `733fe336` | 1920x1080 | Blurred sky + purple grid floor | Frame 1 background |
| `b2be10eb` | 150x150 | Rabbid-style character render | Profile portrait (visible) |
| `2063434b` | 626x189 | Reference: 7 round menu buttons with icons and red "!" badges | hidden `image 1` @1294,0 |
| `d2c3582c` | 484x133 | Reference: portrait ring, "Ascendant", "Lv. 48", XP bar | hidden `image 2` @68,42 |
| `ab83ddff` | 383x158 | Reference: Q/E/R/F skill slots with cooldowns | hidden `image 3` @1504,905 |
| `7a0e743a` | 234x157 | Reference: 2 potion slots (Z, X) | hidden `image 4` @19,906 |
| `a2b91a90` | 539x147 | Reference: level, XP rail, HP and mana bars | hidden `image 5` @691,916 |
| `375b8220`, `f2b7de11`, `f78f0dbd` | 313x95, 270x74, 480x270 | Smaller crops of the menu row, bars and background | not used by any node |

### Layout (1920x1080 -> Roblox scale)

| Element | Pos px | Size px | Position scale | Size scale |
|---|---|---|---|---|
| Profile ring | 36, 36 | 150 x 150 | {0.0187, 0.0333} | {0.0781, 0.1389} |
| Name "Silver" | 190, 74 | 202 x 24 | {0.0990, 0.0685} | {0.1052, 0.0222} |
| "Lv. 25" | 190, 98 | 202 x 17 | {0.0990, 0.0907} | {0.1052, 0.0157} |
| Profile XP bar (outline) | 191, 130 | 162 x 5 | {0.0995, 0.1204} | {0.0844, 0.0046} |
| Profile XP text (right-aligned) | 358, 128 | 118 x 10 | {0.1865, 0.1185} | {0.0615, 0.0093} |
| Menu button row (7 x 80, gap 17) | 1229, 29 | 662 x 80 | {0.6401, 0.0269} | {0.3448, 0.0741} |
| Potions row (2 x 104, gap 17) | 36, 940 | 225 x 104 | {0.0187, 0.8704} | {0.1172, 0.0963} |
| Skills row (4 x 104, gap 17) | 1417, 940 | 467 x 104 | {0.7380, 0.8704} | {0.2432, 0.0963} |
| Level "25" + XP text | 919, 946 | 302 x 15 | {0.4786, 0.8759} | {0.1573, 0.0139} |
| XP rail | 715, 965 | 491 x 5 | {0.3724, 0.8935} | {0.2557, 0.0046} |
| XP fill (55%) | 718, 965 | 269 x 5 | {0.3740, 0.8935} | {0.1401, 0.0046} |
| HP group (with "+" ends) | 645, 988 | 630 x 24 | {0.3359, 0.9148} | {0.3281, 0.0222} |
| HP bar | 659, 988 | 602 x 24 | {0.3432, 0.9148} | {0.3135, 0.0222} |
| Mana bar | 741, 1015 | 438 x 21 | {0.3859, 0.9398} | {0.2281, 0.0194} |

- Rows are horizontal auto-layout with spacing **17**. In Roblox: `UIListLayout` FillDirection Horizontal, `Padding {0,17}` (scale `0.0089` of 1920).
- Lock square slots with `UIAspectRatioConstraint 1`.

### Shared style tokens

| Token | Figma | Roblox |
|---|---|---|
| Soft white glow on every group | Drop Shadow `#ffffff` 25%, offset 0, radius 4 | Duplicate frame behind with UIStroke 2–3 px, white, Transparency ~0.8. Or a small glow sprite. |
| Glass panel fill | Linear `#000000` -> `#f6f6f6`, top to bottom, layer at 25% | `BackgroundColor3` white, `BackgroundTransparency 0.75`, UIGradient Color `000000 -> f6f6f6`, Rotation 90 |
| Thin outline | 1 px white | UIStroke 1, white |
| Faint inner outline | 2 px white at 25%, INSIDE | inset child frame + UIStroke 2, Transparency 0.75 |

### Skill and potion slot (104 x 104)

| Layer | Values |
|---|---|
| Panel | 100x100 at (2,2), **corner 5**, glass fill, inner 2 px white 25%, outer 1 px white |
| Corner brackets | 2 px white stroke around the panel with the middle of each side cut out. Each bracket arm is **12 px** long. |
| Side ticks | 3 x 28 white bars centred on the left, right and top edges (none at the bottom; the key chip sits there) |
| Cooldown tint | `#d70b0b`, alpha 0 at top -> 1 at bottom, layer 25%. Roblox: UIGradient Transparency `{0: 1, 1: 0.75}`, Rotation 90 |
| Cooldown number | "7.8", Montserrat Bold Italic **24**, white, centred (65x21 at 19,45) |
| Key chip | 25x25, corner 5, at (39,89), overlaps the bottom edge. Drop shadow black 25% r4. Ready: `#ffffff` chip, black "E" Bold 18. Cooling: `#f25757` chip, white letter. |
| Potion key chip | same chip, but above the slot at (36,-31) |

- UICorner: `UDim.new(0,5)` at 1080p, or scale `0.05` on a 100 px panel.
- The brackets are easiest as one 9-slice image. Code-only: 8 frames of 2 x 12 px plus 3 tick frames.

### Round menu button (80 x 80, label below)

| Layer | Values |
|---|---|
| Disc | 68x68 at (6,6), full circle, glass fill |
| Outer ring | 4 thin arcs + 4 diagonal ticks (1 px), used as a mask over a white fill 35% -> 60% alpha (top to bottom), plus 8 white dots of 8 px at 45° steps |
| Inner ring | 66 px circle, 1 px white, layer **25%**, with 4 gaps at N/E/S/W (cut by 5.7 px bars) |
| Label | Montserrat Bold **16**, white, centred, 81x16 at (-1,84) |
| Selected state (only "Quests" shows it) | Bottom glow: 66 px circle, `#f6f6f6` alpha 0 -> 1 top to bottom, 50%. Plus a solid `#f6f6f6` arc on the bottom ~13 px of the ring. |
| Labels in order | Inventory, Daily, Quests, Class Roll, Shop, Mail, Settings |

- Roblox: disc = Frame + `UICorner {0.5,0}`. Inner ring = Frame + UIStroke 1, Transparency 0.75. The arcs, ticks and gaps need an image; UIStroke cannot do gaps.
- I could not render the masked outer ring, so the dots-under-mask result is not verified by eye.

### Profile (top left)
- Ring is the round button scaled to **150**: disc 127.5 at (11.25,11.25), portrait image on top of the disc, same outer ring, dots **15 px**, inner ring 123.8 px at 25%.
- Name: Bold **20**. Level: Bold **14**. XP: bar fill 160x3 white, corner 29 (pill), outline 162x5 with 1 px white OUTSIDE stroke, a 3x3 diamond cap at the end, text Bold **12** right-aligned.

### Bottom centre bars

| Bar | Outline | Fill | Text |
|---|---|---|---|
| HP | 602x24 pill (`UICorner {0.5,0}`), 1 px white, no fill | 588x20 inset (7,2), **corner 3**, `#ffffff` -> `#f6f6f6` | "1200 / 3800", Bold Italic **16**, `#272727` |
| Mana | 438x21 pill, 1 px white, no fill | 426x17 inset (6,2), **corner 2**, `#3a81df` -> `#225dcf` | "800 / 1200", Bold Italic **12**, white |
| XP rail | 491x5, 1 px white OUTSIDE, fill alpha 0 | 269x5 at (3,0), `#ef5ae5` -> `#a84ea2` | "25" Bold **20**; "24,350 / 45,00 XP" Bold Italic **12** |

- End ticks: 1x14 (HP) and 1x10 (mana) white bars 5 px and 4 px inside each end.
- HP "+" marks: 11x11 (two 1 px bars), 3 px outside each end.
- XP rail: 3x5 white end caps, and 6 px rails with 1 px diamond tips running past both ends.
- All fills run top to bottom: UIGradient Rotation **90**.

## How to read a .fig without Figma
1. A `.fig` is a zip. Rename or unzip it: `canvas.fig`, `meta.json`, `thumbnail.png`, `images/` (files named by SHA-1 hash, no extension, all PNG).
2. `canvas.fig` layout: 8 bytes `fig-kiwi`, uint32 LE version (both files: **106**), then chunks of `uint32 LE length + bytes`.
   - Chunk 0: the kiwi schema, raw deflate.
   - Chunk 1: the message. Zstd if it starts `28 b5 2f fd` (both files here), else raw deflate.
3. `decodeBinarySchema` -> `compileSchema` -> `decodeMessage` (npm `kiwi-schema`). The message's `nodeChanges` is a flat list. Rebuild the tree from `parentIndex.guid`; sort siblings by `parentIndex.position` (ascending = bottom of the stack first).
4. Gotchas:
   - A `FRAME` with `resizeToFit` is a **Group**. It never clips, even if `frameMaskDisabled` is false.
   - A layer with `mask: true` clips the siblings above it.
   - Gradient direction is `atan2(m01, m00)` of the paint transform. That angle is the UIGradient `Rotation`.
   - Image fill `scale` with TILE = tile size / image size.
   - Missing `cornerRadius` means 0.
   - Effects: `FOREGROUND_BLUR` = Layer Blur (colour unused), `INNER_SHADOW` / `DROP_SHADOW` have colour, offset, radius, spread.
5. Script: `project folder: the pack dump folder
   - Setup once in any scratch folder: `npm init -y` then `npm i kiwi-schema fzstd pako`.
   - Run **from that folder** (it loads packages from the current folder): `node "<path>\figdecode.mjs" <canvas.fig> out.json`.
   - It prints name, type, size, position, rotation, fills (gradient stops, `robloxRotation`, image hash, tile scale), strokes, stroke weight and align, corner radius, effects, opacity, blend, mask, group, boolean op, text (font, size, characters, letter spacing, line height) and auto-layout. It self-checks that every node lands in the tree.

## What this teaches
1. **Glossy button = 6 layers**: halo, lip, gradient face, masked tiled pattern, flipped-gradient inner stroke, dark outer stroke. Only two numbers drive the darker shades (0.70 lip, 0.184 outline).
2. **The flipped inner-stroke gradient is the bevel.** Dark rim at top, light rim at bottom. Cheap in Roblox: a UIStroke with its own UIGradient.
3. **Blurs and inner shadows don't exist in Roblox UI.** Those two layers need a glow sprite or get dropped. Everything else maps 1:1.
4. **The OS1 HUD is all white-on-glass**: 25% black-to-white panels, 1 px white lines, a 4 px soft white glow and Montserrat. Colour only appears on the bars (blue mana, pink XP) and on cooldown red.

## Problems
- Not rendered in Figma or Studio. The values are exact; the Roblox look is unverified.
- Glow and inner-shadow images do not exist yet. Someone has to make them.
- The OS1 icons, reference screenshots and portrait are someone else's art.

**See also:** [[Reference Breakdown - Full Store UI]], a pro dev UI Breakdown - How the Simulator UI Is Built
**Back:** [[UI Index]]
