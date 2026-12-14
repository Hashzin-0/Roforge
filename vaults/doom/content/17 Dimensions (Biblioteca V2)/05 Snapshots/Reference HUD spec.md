# Reference HUD spec (measured)

Source: `ui/reference-hud.png`, 2559 x 1438. The screenshot is used only as a measuring tape. No art is cut from it.

Every number below was read from pixels, using raw BGRA dumps, run-length scans, per-row medians and character maps. None were eyeballed. Coordinates are inclusive reference pixels `(x0,y0)–(x1,y1)`. Percentages are of 2559 (x) and 1438 (y). Zoomed crops are in `crops/` (the suffix is the zoom factor; cyan lines, where present, are a 10 px or 50 px grid).

**UI scale.** The game's round top-right buttons are exactly 44 x 44, which is Roblox's own topbar size, and circles are round (no anisotropic stretch). So the screenshot is at **1 GUI px = 1 screen px**. To rebuild at another resolution, multiply every px value by `s = viewportHeight / 1438`. Nearly everything is anchored and sized relative to screen height; see "Layout rules".

---

## 1. Font verdict

**Press Start 2P** (`PressStart2P-Regular.ttf`), which is Roblox `Enum.Font.Arcade` / `rbxasset://fonts/families/PressStart2P.json`. It is the only pixel font Roblox ships (checked every file in `content/fonts/` and `families/`). **Confidence: very high.**

Evidence:
- **Glyph shapes match one-for-one.** Checked: the tailed `l` with its 6-wide base, the serifed `I`, the flat-top `3`, `B`'s 7-wide bowls, the `m`/`M`, `%` and `(` `)`. PSP's design rules also hold in the reference: vertical stems are 2 font-px wide and horizontal bars 1 font-px tall, the cap is 7 font-px, the x-height 5 (Rebirth: x-height 12 / cap 17 = 0.71 = 5/7), and the advance is 8 font-px (a monospace pitch).
- **Rendered comparison.** `crops/font_cmp_*.png` has three rows each: the reference, PSP rendered via System.Drawing with the measured stroke and shadow, and a fill-mask diff (white = both, red = reference only, green = render only). Ink widths match to the pixel:

  | word | ref ink width | PSP ink width | fill IoU |
  |---|---|---|---|
  | Collect (Hold) @ em 54 | 367 | 367 | 0.744 |
  | Center @ em 56 | 164 | 164 | 0.741 |
  | Blood Moon @ em 34 | 168 | 167 | 0.551 |
  | Rebirth @ em 38 | 130 | 130 | 0.605 |
  | *control: Zekton (non-pixel) @ em 54* | 367 | 191 | **0.052** |

  The residual diff is 1 px anti-aliasing slivers on glyph edges. At small sizes Roblox hint-snaps the glyph pixels to whole screen pixels (Blood Moon's font-px is 2.125 but draws as crisp 2 px), which lowers IoU without any shape difference.
- **Size convention.** PSP's 1 font-px = em/16, cap height = 7/16 em = 0.4375 em, and advance = em/2. The most reliable measurement is the **advance**, so **TextSize ≈ 2 × advance**. Roblox's TextSize is the em, so in Studio TextSize 32 should give a 14 px cap; verify once.
  - Note for anyone re-rendering in GDI+: GDI+ scales this font by 1.118 (H measures 7.83 fp at the nominal em). Divide by 1.118 to match Roblox.
- **Text stroke vs font size.** Stroke ≈ **1 font-px (em/16), never below 2 px**:

  | em | stroke |
  |---|---|
  | 28–36 | 2 px |
  | 38–56 | 3 px |
  | 54 (hint row) | 4 px |

  The stroke is a hard, square-cornered outline (miter join), which is what UIStroke on a TextLabel gives at these sizes. The drop shadow is a separate hard copy of the stroked text, offset by **(0, +2…+5) px ≈ 1–1.5 font-px straight down**, in the stroke colour. The banner is the exception (see 2b).

---

## 2. Element boxes

`anchor` is the screen edge the element belongs to; the gaps are the distances to each screen edge.

| Element | x0,y0 – x1,y1 (px) | W×H px | left% | top% | W% | H% | anchor | edge gaps (px) |
|---|---|---|---|---|---|---|---|---|
| Shop plate | 34,530 – 343,633 | 310×104 | 1.33 | 36.86 | 12.11 | 7.23 | left | L34 T530 R2215 B804 |
| Rebirth plate | 33,648 – 184,770 | 152×123 | 1.29 | 45.06 | 5.94 | 8.55 | left | L33 T648 R2374 B667 |
| Upgrade plate | 194,648 – 344,770 | 151×123 | 7.58 | 45.06 | 5.90 | 8.55 | left | L194 T648 R2214 B667 |
| Index plate | 33,783 – 184,905 | 152×123 | 1.29 | 54.45 | 5.94 | 8.55 | left | L33 T783 R2374 B532 |
| Fruits plate | 194,783 – 344,905 | 151×123 | 7.58 | 54.45 | 5.90 | 8.55 | left | L194 T783 R2214 B532 |
| "3" badge (outline incl.) | 310,626 – 364,681 | 55×56 | 12.11 | 43.53 | 2.15 | 3.89 | left | L310 T626 R2194 B756 |
| "%29" tag (text+stroke) | 112,645 – 189,674 | 78×30 | 4.38 | 44.85 | 3.05 | 2.09 | left | L112 T645 R2369 B763 |
| Shop icon | 129,500 – 248,595 | 120×96 | 5.04 | 34.77 | 4.69 | 6.68 | left | L129 T500 R2310 B842 |
| Center plate | 1146,41 – 1413,123 | 268×83 | 44.78 | 2.85 | 10.47 | 5.77 | top-centre | L1146 T41 R1145 B1314 |
| Blood Moon banner (alpha>0) | 878,142 – 1683,189 | 806×48 | 34.31 | 9.87 | 31.50 | 3.34 | top-centre | L878 T142 R875 B1248 |
| Upgrade! icon (billboard?) | 1686,519 – 1747,590 | 62×72 | 65.89 | 36.09 | 2.42 | 5.01 | world | L1686 T519 R811 B847 |
| Upgrade! label | 1657,575 – 1774,595 | 118×21 | 64.75 | 39.99 | 4.61 | 1.46 | world | L1657 T575 R784 B842 |
| Upgrade! down-arrow | 1699,598 – 1734,612 | 36×15 | 66.39 | 41.59 | 1.41 | 1.04 | world | L1699 T598 R824 B825 |
| "x8 Meme Fruit Pack!" label | 2273,590 – 2537,607 | 265×18 | 88.82 | 41.03 | 10.36 | 1.25 | right | L2273 T590 R21 B830 |
| Pack icon (white sticker edge) | 2337,603 – 2477,720 | 141×118 | 91.32 | 41.93 | 5.51 | 8.21 | right | L2337 T603 R81 B717 |
| "ONLY 799" line + glyph | 2325,710 – 2491,745 | 167×36 | 90.86 | 49.37 | 6.53 | 2.50 | right | L2325 T710 R67 B692 |
| x2 Coin plate | 2290,795 – 2524,872 | 235×78 | 89.49 | 55.29 | 9.18 | 5.42 | right | L2290 T795 R34 B565 |
| x2 Coin coin icon | 2370,786 – 2445,879 | 76×94 | 92.61 | 54.66 | 2.97 | 6.54 | right | L2370 T786 R113 B558 |
| Play arrow | 2199,692 – 2249,745 | 51×54 | 85.93 | 48.12 | 1.99 | 3.76 | right | L2199 T692 R309 B692 |
| "Ends In" label (incl. stroke) | 34,1153 – 307,1173 | 274×21 | 1.33 | 80.18 | 10.71 | 1.46 | bottom-left | L34 T1153 R2251 B264 |
| Strip 1 (candy) | 31,1185 – 348,1265 | 318×81 | 1.21 | 82.41 | 12.43 | 5.63 | bottom-left | L31 T1185 R2210 B172 |
| Strip 2 (coin) | 31,1275 – 348,1355 | 318×81 | 1.21 | 88.66 | 12.43 | 5.63 | bottom-left | L31 T1275 R2210 B82 |
| Strip 3 (Friend Boost) | 31,1365 – 348,1411 | 318×47 | 1.21 | 94.92 | 12.43 | 3.27 | bottom-left | L31 T1365 R2210 B26 |
| Candy icon | 43,1193 – 107,1257 | 65×65 | 1.68 | 82.96 | 2.54 | 4.52 | bottom-left | L43 T1193 R2451 B180 |
| Coin icon (strip) | 46,1286 – 104,1347 | 59×62 | 1.80 | 89.43 | 2.31 | 4.31 | bottom-left | L46 T1286 R2454 B90 |
| "+" button | 361,1367 – 406,1411 | 46×45 | 14.11 | 95.06 | 1.80 | 3.13 | bottom-left | L361 T1367 R2152 B26 |
| "0 / 5" counter box | 1105,1173 – 1454,1258 | 350×86 | 43.18 | 81.57 | 13.68 | 5.98 | bottom-centre | L1105 T1173 R1104 B179 |
| Mouse glyph | 823,1279 – 867,1339 | 45×61 | 32.16 | 88.94 | 1.76 | 4.24 | bottom-centre | L823 T1279 R1691 B98 |
| "Collect (Hold)" text (incl. stroke) | 899,1295 – 1274,1326 | 376×32 | 35.13 | 90.06 | 14.69 | 2.23 | bottom-centre | L899 T1295 R1284 B111 |
| Collect band | 885,1299 – 1281,1319 | 397×21 | 34.58 | 90.33 | 15.51 | 1.46 | bottom-centre | L885 T1299 R1277 B118 |
| E key glyph | 1323,1285 – 1372,1333 | 50×49 | 51.70 | 89.36 | 1.95 | 3.41 | bottom-centre | L1323 T1285 R1186 B104 |
| "Throw (Hold)" text (incl. stroke) | 1401,1295 – 1719,1326 | 319×32 | 54.75 | 90.06 | 12.47 | 2.23 | bottom-centre | L1401 T1295 R839 B111 |
| Throw band | 1379,1299 – 1726,1319 | 348×21 | 53.89 | 90.33 | 13.60 | 1.46 | bottom-centre | L1379 T1299 R832 B118 |
| Hotbar slot (Roblox core) | 1242,1353 – 1317,1428 | 76×76 | 48.53 | 94.09 | 2.97 | 5.29 | bottom-centre | L1242 T1353 R1241 B9 |
| Coin x1 icon | 2375,1337 – 2432,1395 | 58×59 | 92.81 | 92.98 | 2.27 | 4.10 | bottom-right | L2375 T1337 R126 B42 |
| Clover x1 icon | 2466,1333 – 2522,1390 | 57×58 | 96.37 | 92.70 | 2.23 | 4.03 | bottom-right | L2466 T1333 R36 B47 |
| Top-right btn 1 (gear) | 2400,11 – 2443,54 | 44×44 | 93.79 | 0.76 | 1.72 | 3.06 | top-right | L2400 T11 R115 B1383 |
| Top-right btn 2 (check) | 2452,11 – 2495,54 | 44×44 | 95.82 | 0.76 | 1.72 | 3.06 | top-right | L2452 T11 R63 B1383 |
| Top-right btn 3 (news) | 2504,11 – 2547,54 | 44×44 | 97.85 | 0.76 | 1.72 | 3.06 | top-right | L2504 T11 R11 B1383 |
| Roblox topbar (reserved) | 13,11 – 363,54 | 351×44 | 0.51 | 0.76 | 13.72 | 3.06 | top-left | L13 T11 R2195 B1383 |

---

## 3. Elements in detail

### 1. Left button grid (`crops/left_grid_2x.png`, `shop_left_6x`, `rebirth_corner_8x`, `rebirth_botright_8x`, `fruits_5x`, `index_5x`)

**Grid geometry**
- Columns: x 33–184 (152 px) and x 194–344 (151 px), with a **9 px gap**. Shop spans both columns: x 34–343 (310 px).
- Rows: Shop at y 530–633 (104 tall), a **14 px gap**, small row 1 at 648–770 (123), a **12 px gap**, small row 2 at 783–905 (123).
- The plate block 530–905 is centred at y 717.5, which is the screen centre (718.5). **The grid is vertically centred on the left edge**, with a 33 px left margin (2.3 % of height).
- Total block: 312 x 376 px = 21.7 % x 26.1 % of screen height.

**Plate recipe.** This is the house plate; every opaque plate in the HUD is built the same way. The plates are pixel art at an integer "art pixel" (ap): **5 px for Shop**, **4 px for the small tiles**. From the outside in:
1. **Outline**: 1 ap pure black `#000000`. Corners are stepped and "round" over 2 ap: a 1 ap notch at the very corner, and the outline is 2 ap thick at the first step (`crops/rebirth_corner_8x.png`).
2. **Gap**: 1 ap of fill colour.
3. **Inset line**: 1 ap wide, a rectangle inset by 1 ap from the outline on all four sides, with the same stepped corners. Its colour is **fill × (0.80, 0.86, 1.00)** per channel (darker and cooler; measured identically on all six plates).
4. **Fill**: a linear vertical gradient running through the whole interior, including the gap ap. Colours below are the first and last interior rows.

| plate | ap | fill top | fill bottom | inset line (sample) |
|---|---|---|---|---|
| Shop (yellow) | 5 | `#FEE936` | `#E3851E` | `#C9C334` top / `#B67B20` bottom |
| Rebirth (blue) | 4 | `#40C2FE` | `#3566DF` | `#3194F3` mid / `#2B5BDE` bottom |
| Upgrade (green) | 4 | `#E5FD34` | `#4ED629` | `#6EC52D` mid / `#44BA29` bottom |
| Index (teal) | 4 | `#4BFB8F` | `#139598` | `#23A792` mid / `#128595` bottom |
| Fruits (orange) | 4 | `#FE9025` | `#D73A17` | `#B9531D` mid / `#AD3618` bottom |

There is no separate light top rim. The top row is just the lightest part of the gradient.

**Stud texture**
- Stud shape: square **rings**, with edges ≈ 3 px thick and an interior in the fill colour. Shop rings are 16 x 15; small-tile rings are 14 x 15.
- Raised/sunken pattern: arranged in a **checkerboard**.
  - Type A has a light top and right edge, and a dark left and bottom edge.
  - Type B is the inverse.
- Edge colours:
  - dark edge = fill × 0.67 (Type B's far side ≈ fill × 0.59)
  - light edge = fill + 25 % white (alpha 0.25 white over the fill)
- Pitch scales with plate height: **≈ 0.24 × plate height vertically and ≈ 0.25–0.27 × plate height horizontally**.
  - Shop: 28 x 25. Stud origins at x 56, 84, 112, … and y 549, 574, 599.
  - Small tiles: ≈ 30.7 x 29.5, a 4 x 3 grid. Fruits studs at x 216, 247, 277, 308 and y 806, 836, 865.
  - Centre plate: ≈ 21 x 20.5.
- Studs start about 1 ap inside the inset line and fill the interior evenly. Icons and labels sit on top and hide most of them.

**Icons**
- Pixel-art, with their own black outline.
- Small tiles:
  - The icon is ≈ 0.62–0.75 of tile width: Rebirth 113, Upgrade 105, Index 93, Fruits 105.
  - It overflows the plate top by **≈ 6–8 px** (Rebirth top y 642, Index 777, Fruits 775; Upgrade ≈ flush).
  - Its bottom tucks behind the label.
- Shop: the icon is 120 px wide (x 129–248), **overflows the top by 30 px** (top y 500), and is centred horizontally.

**Labels** (white `#FFFFFF`, stroke `#000000`, shadow `#000000`, centred near the bottom)

| label | advance | em (TextSize) | cap px | stroke | shadow | placement |
|---|---|---|---|---|---|---|
| Shop | 26 | 52 | 22 (y 591–612) | 3 | (0,+3) | baseline 612 = 21 px above plate bottom |
| Rebirth / Upgrade | 19 | 38 | 17 (734–750) | 3 | (0,+4) | baseline 750 = 20 px above plate bottom |
| Index / Fruits | 19 | 38 | 16 (871–886) | 3 | (0,+3) | baseline 886 = 19 px above plate bottom |

Labels are horizontally centred on the tile. Letter spacing is the font default (advance = em/2).

**"3" notification badge** (`crops/badge_8x.png`)
- Box 310–364 x 626–681, so 55 x 56 including the outline: a pixel-stepped circle.
- Outline 5 px pure **black**. Fill flat `#FF4C4C`.
- **There is no white border**, contrary to the brief; it is black.
- Placement: centred at (337, 653.5), which is (−7, +5.5) from Upgrade's top-right corner. It overlaps the corner, and about 30 % of it sticks out above and right of the tile.
- Text "3": white, cap 18 (y 645–662), em ≈ 42, stroke 3 black, **no visible drop shadow**, centred.

**"%29" promo tag** (`crops/promo_6x.png`)
- Text only. There is no plate and **it is not rotated**; the "diagonal" look is PSP's slanted `%` glyph.
- Text: fill `#FFCC00`, advance 25, so em ≈ 50, cap 22 (649–670). Black stroke ≈ 4 px; any shadow is inside the stroke.
- Box (including stroke) 112–189 x 645–674.
- Placement: on Rebirth's top-right corner, straddling the top outline (tag top = tile top − 3) and overhanging the tile's right edge by 5 px.

### 2. Top centre

**2a. "Center" location plate** (`crops/center_plate_3x.png`, `center_corner_8x.png`)
- Box 1146–1413 x 41–123 (268 x 83), horizontally centred (left gap 1146, right gap 1145).
- Same plate recipe at **ap = 5**: outline 5 black, stepped corners, inset line at x 1156–1160 / y 51–55 (≈ fill × (0.80, 0.84, 0.98)).
- Fill gradient **`#F550ED` (y 46) → `#8010E2` (y 118)**.
- Studs: ≈ 11–12 x 13 rings on a 21 x 20.5 pitch, checkerboard.
- Text "Center": white, advance 28, so **em 56**, cap 25 (69–93). **Stroke 3 px and shadow (0,+4), both `#0F0C03`** (a near-black brown, not pure black). Centred; baseline 93, 30 px above the plate bottom.

**2b. Banner "Blood Moon Starts In: 2m 33s"** (`crops/banner_2x.png`, `banner_text_a_5x.png`, `banner_text_b_5x.png`)
- Box y 142–189 (**48 px tall**, hard top and bottom edges). x 878–1683 (806 wide), centred on the screen.
- 22 px gap below the Center plate.
- Fill: **black, alpha 0.60** (`#664217` over the `#FFA639` sky is exactly 0.40x per channel).
- Horizontal alpha profile, linear ramps:

  | x | alpha |
  |---|---|
  | 878 | 0.00 |
  | ~1040 (162 px in) | 0.60 |
  | 1040–1522 | flat 0.60 |
  | 1683 | 0.00 |

  This is a UIGradient Transparency with keys 0→1.0, 0.2→0.4, 0.8→0.4, 1→1.0 on a black frame (BackgroundTransparency 0). Every 10 px sample lies on the line ±0.01.
- Text:
  - Size: advance 17.0 (averaged over 28 chars), so **em 34**. Cap 14, glyph px hint-snapped to 2 px. Cap rows y 159–172, so the text is vertically centred in the bar.
  - Stroke **2 px `#0F0C03`** and shadow **(+2, +2) `#0F0C03`**. This is the only diagonal shadow in the HUD.
  - Colours:
    - "Blood Moon" `#FF5A32`
    - "Starts In:" `#FFFFFF`
    - "2m 33s" ≈ `#FFD43C` (± 3)
  - Word gaps look like double spaces ("In:  2m  33s"); the ink width is 474 px.

### 3. Right column (`crops/right_packs_2x.png`, `x2coin_4x.png`, `play_arrow_6x.png`, `upgrade_label_3x.png`)

The column's centre line is **x ≈ 2407** (152 px = 10.6 % of height from the right edge). Pack, label and x2 tile all centre on it.

**"Upgrade!" floating label** (x 1657–1774, y 575–595)
- This sits over the yellow upgrade pad in the world, 65 % across the screen. **It is almost certainly a BillboardGui, not HUD.**
- Icon 62 x 72 (y 519–590).
- Label: white, advance 15, so em 30, cap 13. Stroke 2, shadow (0,+3).
- White down-pointing triangle with a black outline, 36 x 15, 3 px below the label.

**"x8 Meme Fruit Pack!"**
- Label (2273–2537, 590–607): white, advance 14, so **em 28**, cap 13. Stroke 2 black, shadow (0,+2). 21 px from the right edge.
- Pack icon: 141 x 118 (2337–2477 x 603–720), with a 3 px white "sticker" outline outside a black outline. No plate.

**"ONLY 799" line**
- Lime text with a vertical gradient `#A0FF24` (top) → `#B5FF23` (bottom). Advance 16, so **em 32**, cap 14.
- **Stroke 2 px dark green `#041401`**, then a **black shadow (0,+2)**.
- Followed by a lime "robux-style" ring glyph, 28 px in diameter: outer ring ≈ 2 px, 3 px black gap, 5 px ring, 8 px black hole, with its own black outline and a thicker bottom (shadow).
- The line overlaps the bottom ~10 px of the pack icon.

**"x2 Coin! / ONLY 19" tile**
- Plate 2290–2524 x 795–872 (235 x 78), same recipe at **ap = 5**. Inset line = fill × (0.80, 0.85, 1.0).
- **The fill is a horizontal rainbow** (no vertical gradient), sampled along y 802:

  | x | colour |
  |---|---|
  | 2300 | `#FF7B17` |
  | 2328 | `#FF0255` |
  | 2355 | `#D545D7` |
  | 2370 | `#A403FF` |
  | coin covers the blue part | |
  | 2441 | `#00E8B4` |
  | 2452 | `#0DFF90` |
  | 2472 | `#41FF43` |
  | 2494 | `#7BEC00` |
  | 2514 | `#D1C000` |

  The hue falls monotonically 25° → 0° → 275° → (blue) → 165° → 120° → 55°, about a 330° sweep. Use a UIGradient with ~8 keys around the HSV wheel.
- Studs as usual.
- Coin icon: 76 x 94 (2370–2445 x 786–879), centred at x ≈ 2407. It overflows the plate by **9 px at the top and 7 px at the bottom**, drawn above the plate and behind the text.
- "x2 Coin!": white, advance 22, so **em 44**, cap 20 (820–839). Stroke 3 black, shadow (0,+4…5). It is drawn over the coin.
- "ONLY 19": the lime style above, advance 18, so **em 36**, cap 16. It sits on the plate's bottom edge (cap 856–871 against the plate bottom at 872) and is followed by the ring glyph.

**Play arrow**
- Pixel-art right-pointing triangle at ap = 5.
- White fill 31 x 40 (2209–2239 x 699–738). Black outline ≈ 7–10 px: the left edge is 2 ap thick.
- Overall 51 x 54 at 2199–2249 x 692–745.
- **Vertically centred on the screen** (centre y 718.5); 309 px from the right edge.

### 4. Bottom-left (`crops/bottomleft_2x.png`, `strip_corner_8x.png`, `plus_btn_6x.png`)

**"Ends In: 12d 19h"**
- Text: `#FF8C1E` orange, advance 17, so **em 34**, cap 14 (1155–1168). Stroke 2 black, shadow (0,+3).
- Left-aligned with ink at x 36, 1 px inside the strip's left edge.
- Baseline 16 px above strip 1's top.

**Strips**
- Flat **black at alpha 0.30** over the world (0.70x per channel at every sample).
- **No horizontal fade.** The edges are hard, with a single 4 px stepped corner notch.
- No outline, no studs.

| strip | box | size |
|---|---|---|
| 1 | 31–348 x 1185–1265 | 318 x 81 |
| 2 | 31–348 x 1275–1355 | 318 x 81 |
| 3 | 31–348 x 1365–1411 | 318 x 47 |

- Gaps of **9 px** between strips. The bottom margin is 26 px and the left margin 31 px.

**Strip contents**
- Candy icon: 65 x 65 (43–107 x 1193–1257), 12 px from the strip's left and 8 px from its top, vertically centred.
- Coin icon: 59 x 62 (46–104 x 1286–1347).
- Numbers "0" and "102":
  - Fill `#FFCC33` (flat). Advance 26, so **em 52**, cap 23. Stroke 3 black, shadow (0,+4).
  - Ink starts at x 125–128, about 18 px after the icon.
  - Vertically centred in the strip: cap 1212–1234 in a strip centred at 1225.
- "Friend Boost: +0%": white, advance 17, so **em 34**, cap 16 (1378–1393; hinted). Stroke 2, shadow (0,+4). Ink starts at x 45 (14 px inset), vertically centred.

**"+" button**
- Box 361–406 x 1367–1411 (46 x 45). 13 px right of the strips; its bottom is aligned with strip 3's bottom.
- Same plate recipe at **ap = 3**. The outline is **dark green**, not black: `#1D2408` top / `#0B1F07` bottom.
- Gradient `#C5F531` → `#60DB2B`. Inset line `#ACD62E`.
- White plus, ≈ 22 x 22 with 4 px arms, 2 px black outline, centred.

### 5. Bottom centre (`crops/counter_3x.png`, `hints_2x.png`, `hotbar_4x.png`, `bottomcentre_1x.png`)

**"0 / 5" counter box**
- Box 1105–1454 x 1173–1258 (350 x 86), horizontally centred.
- Fill: **neutral gray ≈ `#878787` at alpha ≈ 0.37**, solved from three channels; the background shows through and lightens.
- Border: **4 px black at alpha 0.30**, outside the fill.
- Square corners.
- Text "0 / 5": white, advance 25, so **em 50**, cap 22 (1205–1226). **Stroke 3 and shadow (0,+4), both `#212428`** (slate). Centred; there are spaces around the slash.

**Key hints row**
- Ink cap y 1299–1322, about 27 px under the counter box.
- Labels: "Collect (Hold)" and "Throw (Hold)", white, advance 27, so **em 54**, cap 24. **Stroke 4 px black, no drop shadow.**
- Each label has a **thin band** behind it: black, alpha 0.30, **21 px tall** (y 1299–1319), covering the top ~85 % of the cap height. It extends 7 px past the text's right stroke edge and 14–22 px before its left edge.
  - Collect band: 885–1281
  - Throw band: 1379–1726
- Mouse glyph: 45 x 61 (823–867 x 1279–1339). Dark gray body `#343434` with a `#1C1C1C` outline and a light left button. It sits about 18 px before the Collect band.
- E key: 50 x 49 (1323–1372 x 1285–1333). Keycap face `#616161`, lower face `#595959`, lip `#373737`, outline `#1D1D1D`. The "E" is light gray `#C8C8C8` in a sans font, not PSP.
- Spacing: 49 px between the Collect text and the E key; 7 px between the key and the Throw band.
- The pair is centred on the screen: 899–1719 → centre 1309, about 30 px right of centre.

**Hotbar slot**
- 76 x 76 (1242–1317 x 1353–1428), centred, 9 px from the bottom.
- Black at alpha 0.40, 2 px white border, ≈ 8 px corner radius, "1" in the top-left.
- This is Roblox's core Backpack hotbar (an equipped slot), not part of the custom HUD. Do not restyle it unless replacing the backpack.

### 6. Bottom right (`crops/bottomright_3x.png`)

- Coin icon: 58 x 59 (2375–2432 x 1337–1395).
- Clover icon: 57 x 58 (2466–2522 x 1333–1390).
- **Pitch 90.5 px**, 37 px right margin.
- Caption "x1": white, advance 18, so **em 36**, cap 14 (1385–1398). Stroke 2 black, shadow (0,+2). Centred under each icon and **overlapping the icon's bottom ~10 px**. The text bottom (with stroke) is at ~1402, a 36 px bottom margin.
- No plate behind.

### 7. Top bar areas (`crops/topleft_2x.png`, `topright_3x.png`)

**Roblox's own topbar** occupies x 13–363, y 11–54 (44 px buttons and pills): the Roblox logo, a menu/chat/mic pill, a backpack and two experience buttons. **Keep x < 380 and y < 60 free.** The Center plate (y 41) is fine because it is centred.

**Game's top-right buttons**
- Three 44 x 44 circles at x 2400 / 2452 / 2504 (pitch 52, 8 px gap), y 11–54, with an 11 px right margin.
- Fill dark warm gray `#25201C` (TopbarPlus/Roblox-topbar style; it reads as near-opaque).
- Each holds a ≈ 26 px pixel-art icon (gear, check, news).
- These mirror Roblox's topbar metrics on purpose: 44 px size, 11–12 px from the top.

### 8. World labels (brief; BillboardGui) (`crops/world_labels_2x.png`)

Each line is centred, with a black stroke ≈ 3 px and shadow (0,+3…4).

| line | colour | advance | em | cap |
|---|---|---|---|---|
| "New!" | `#FF292D` | 24.5 | ~49 | 22 |
| "Rotten" | `#6E4623` (brown) | | ~50 | 22 |
| "Uncommon" | `#7CFC00` | 23.6 | ~47 | 20 |
| "Raspberry" | `#FFFFFF` | 35.6 | **~71** | 31 |
| "- 1 in 67 -" | `#FFFFFF` | 25 | 50 | 22 |
| coin + "2,625" | `#FFC703` (gold, flat) | 25 | 50 | |

The name line is about 1.4x the other lines.

---

## 4. Text style table (all PSP / Arcade)

| style | em (TextSize) | fill | stroke | shadow | used by |
|---|---|---|---|---|---|
| T-xl | 56 | `#FFFFFF` | 3 `#0F0C03` | (0,+4) `#0F0C03` | location plate |
| T-lg | 50–54 | `#FFFFFF` / `#FFCC33` / `#FFCC00` | 3–4 `#000` | (0,+3…+4) `#000`; none on hint row | Shop, currency numbers, counter (stroke `#212428`), hints |
| T-md | 38–44 | `#FFFFFF` | 3 `#000` | (0,+3…+5) `#000` | tile labels, "x2 Coin!", badge (no shadow) |
| T-sm | 32–36 | white / orange `#FF8C1E` / lime | 2 `#000` (lime: `#041401`) | (0,+2…+4) `#000` | timers, Friend Boost, ONLY prices, x1 |
| T-xs | 28–30 | `#FFFFFF` | 2 `#000` | (0,+2…+3) | pack caption, billboard |
| Banner | 34 | red `#FF5A32` / white / yellow `#FFD43C` | 2 `#0F0C03` | **(+2,+2)** `#0F0C03` | top timer bar |

Rich text colouring is per word.

---

## 5. Style rules (apply these to new elements)

1. **One font**: Press Start 2P (Arcade), monospaced, default letter spacing (advance = em/2). Sizes come in five steps relative to screen height: 28 · 34 · 38–44 · 50–54 · 56 px at 1438 px tall, which is **≈ 2.0 / 2.4 / 2.8 / 3.6 / 3.9 % of screen height**. Body text is 34; headline labels are 50–56.
2. **Every label** gets a hard, square outline of ≈ 1 font-px (em/16, minimum 2 px) plus a hard drop shadow straight down by ≈ 1–1.5 font-px, both in the outline colour.
   - The default outline is pure black.
   - Coloured text on dark plates uses a near-black tinted toward the text (lime → `#041401`, slate → `#212428`, brown-black `#0F0C03` for the centred "location" family).
   - Only the long top banner uses a diagonal (+2,+2) shadow.
3. **Every solid plate** is pixel art at an integer art-pixel (ap = 3–5 px; outer height ÷ 24 ≈ ap for 104-tall plates, but small 123-tall tiles use 4). From outside in:
   1. 1 ap black outline with 2-step rounded corners (1 ap notch, then a 2 ap-thick corner).
   2. 1 ap of fill.
   3. 1 ap inset line = fill × (0.80, 0.86, 1.00).
   4. A vertical two-stop gradient fill: a bright, slightly warmer/lighter top to a deeper, more saturated bottom (yellow→orange, cyan→royal blue, lime→green, mint→teal, amber→red, pink→violet).
   5. A checkerboard of raised/sunken square stud rings (≈ 0.55 × pitch in size, 3 px bevels: dark = fill × 0.67, light = +25 % white), pitch ≈ 0.24–0.27 × plate height.
   - Special or premium plates swap the vertical gradient for a horizontal rainbow sweep.
4. **Icons** are chunky pixel art with their own 1 ap black outline. On tiles they **overflow the plate top** (6–8 px on square tiles, ~30 % of plate height on the wide Shop tile) and sit behind the label. On promo items they overflow both top and bottom.
5. **Secondary panels** (stats, counters, banners) are **not** plates. They are flat translucent black (alpha 0.30; the banner 0.60 with 20 % linear side fades) or neutral gray (alpha ~0.37 with a 4 px alpha-0.30 black border). They have hard edges, at most a single 4 px corner step, no outline, no studs.
6. **Notification badges**: a pixel circle (≈ 0.37 × tile width), black 5 px outline, flat `#FF4C4C`, white T-md digit with no shadow, centred on the parent's top-right corner, inset about 7 px.
7. **Accent text colours**: gold `#FFCC33` / `#FFCC00` / `#FFC703` for currency, lime `#A0FF24→#B5FF23` for prices, orange `#FF8C1E` for timers, red `#FF5A32` / `#FF292D` for danger/new, white for everything else.

---

## 6. Layout rules

- **Scale everything by screen height**: `px_target = px_ref × viewportY / 1438`. In Roblox, use one UIScale on the HUD root.
- **Left edge, vertically centred**: the main-menu grid. A wide tile on top, then a 2 x 2 grid of square-ish tiles (152 x 123).
  - 33 px (2.3 % H) left margin.
  - Gaps: 9 px between columns, 12–14 px between rows.
  - The block's centre = screen centre (AnchorPoint (0, 0.5), Position (0, 33·s, 0.5, 0)).
- **Top centre**: the location plate (268 x 83, top at 41 px), then a 22 px gap, then a full-width-ish faded banner (806 x 48 ≈ 31.5 % W). Both use AnchorPoint (0.5, 0).
- **Right edge, vertically centred**: offers and promos stacked on a centre line 152 px (10.6 % H) from the right edge.
  - Stack order: caption → icon → price, then the promo plate.
  - A play arrow sits exactly at screen-centre height, about 309 px in from the right edge.
- **Bottom-left, anchored to the bottom**: the event timer label, then three translucent stat strips.
  - Strips are 318 px wide; height 81 for currency rows, 47 for a text row.
  - 9 px gaps; 31 px left margin, 26 px bottom margin.
  - Icon at the strip's left (≈ 0.8 × strip height), value text 18 px after it.
  - Small square plate buttons (46 px) sit 13 px right of the strip they act on.
- **Bottom centre**: the objective counter (350 x 86) at 81.6 % H, then the input-hint row at ~90 % H (icon + text on a thin band), then Roblox's hotbar slot 9 px from the bottom.
- **Bottom-right corner**: small inventory buff icons (≈ 58 px) at a 90 px pitch, with "x1" captions overlapping their bottoms. 37 px right margin, ~36 px bottom margin.
- **Top-right**: 44 px circular utility buttons, 8 px gaps, 11 px margins, matching Roblox's topbar metrics.
- **Keep clear** of Roblox's topbar (x < 380, y < 60) and the bottom-centre Backpack hotbar.
- **Size ladder**, as a fraction of screen height:

  | item | size | % of H |
  |---|---|---|
  | main tiles | 123 px | 8.6 % |
  | wide tile | 104 px | 7.2 % |
  | location plate | 83 px | 5.8 % |
  | promo plate | 78 px | 5.4 % |
  | stat strip | 81 px | 5.6 % |
  | small button | 45 px | 3.1 % |
  | topbar buttons | 44 px | 3.1 % |
  | badge | 56 px | 3.9 % |

  The outer margins are 2.2–2.6 % of height everywhere (31–37 px), except the top (11 px, aligned with the Roblox topbar).

---

## 7. Measurement notes and caveats

- **The hotbar slot and the topbar** are Roblox CoreGui, measured only so the HUD avoids them.
- **The "Upgrade!" icon, label and arrow** sit over a world object. They are most likely a BillboardGui, so they scale with distance and are not part of the screen layout.
- **Font-px snapping.** At em ≤ 36, Roblox snaps glyph pixels to whole screen pixels, so cap heights read as 14–16 for em 32–36. Use the advance (TextSize = 2 × advance) rather than the cap.
- **Shadow offsets** vary ±1 px between labels of the same style. This comes from fractional baselines; use the mid value.
- **Alphas** were solved against the unobscured background next to each panel. The fit was ±0.01 on banners and strips and ±0.03 on the counter box.

## 8. Crops index (`crops/`)

`left_grid_2x`, `shop_left_6x`, `rebirth_corner_8x`, `rebirth_botright_8x`, `index_5x`, `fruits_5x`, `badge_8x`, `promo_6x`, `center_plate_3x`, `center_corner_8x`, `banner_2x`, `banner_text_a_5x`, `banner_text_b_5x`, `right_packs_2x`, `upgrade_label_3x`, `x2coin_4x`, `play_arrow_6x`, `bottomleft_2x`, `strip_corner_8x`, `plus_btn_6x`, `bottomcentre_1x`, `counter_3x`, `hints_2x`, `hotbar_4x`, `bottomright_3x`, `topleft_2x`, `topright_3x`, `world_labels_2x`. The font comparisons are `font_cmp_Rebirth`, `font_cmp_Collect`, `font_cmp_Center`, `font_cmp_BloodMoon` and `font_cmp_control_zekton` (three rows each: reference, PSP render, mask diff).

## 9. Correction measured in Studio (2026-10-21)
Roblox's `Enum.Font.Arcade` at TextSize T draws an advance of **0.5714 × T** (TextService: T 52 → 28.57 px per glyph,
T 34 → 18.86). So the Roblox size for a measured advance A is **TextSize = 1.75 × A**, not 2 × A:
Shop 26 → 45.5 · tile labels 19 → 33 · Center 28 → 49 · banner/timers 17 → 30 · currency 26 → 45.5 · counter 25 → 44 ·
hints 27 → 47 · x1 18 → 31.5 · lime prices 16 → 28 · badge digit 21 → 37. (In CSS, font-size = advance.)
