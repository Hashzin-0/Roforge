---
tags: [reference, breakdown, clothing, classic-clothing, y2k, streetwear]
updated: 2026-11-06
sources: [Discord DM "sets" (a private channel), 76 template PNGs posted 2025-12-29/30, downloaded 2026-11-06 to project folder: Y2K Clothing Sets/raw; deduped by md5 to 27 pieces in /unique; measured with PIL/numpy scripts; brand names by eye only]
---
# Reference Breakdown - Old Y2K Clothing Sets

Vanta's old clothing-group stock: 38 shirt+pants sets posted in the Discord DM "sets". Only **27 different pieces** exist (the 38 sets mix and match them). Vanta bought them from a seller. Almost all were taken down after a DMCA claim, and he now believes the seller took them from someone else. Every template carries the seller's frame: a photo of a person, "Made by wizardaxis", an "iCloud Nine" logo box and "Steal = DMCA".

## Rights and security
- **Verdict: RIGHTS: not ours. Study only, never upload again.** The DMCA history confirms this.
- Most pieces are photo-bashed from real product photos, which is why they get claimed. Brands seen (by eye):
  - Rock Revival style "R" back pockets on jeans (01).
  - Converse "ALL STAR" sole text (21).
  - UGG boots with visible UGG tag (09, 08).
  - Affliction-style skull graphic tee (06).
  - Batman logo patches (11).
  - Serial Experiments Lain art (17).
  - Graphic tee with a printed real face (12).
  - "SAINTS" leg text (19).
  - Evisu-style painted seagull/graffiti jeans (05).
- The watermark photo (a real person) is someone else's picture. It does not appear in the new template.
- No scripts or files to run, so there are no security flags.

## How it's built (exact values)

### Template layout (measured from the transparent boxes, 585 x 559 px)
| Part | Box (x, y, w, h) |
|---|---|
| Torso UP | 231, 8, 128, 64 |
| Torso R / FRONT / L / BACK | 165,74,64,128 / 231,74,128,128 / 361,74,64,128 / 427,74,128,128 |
| Torso DOWN | 231, 204, 128, 64 |
| Right limb UP / DOWN | 217,289,64,64 / 217,485,64,64 |
| Right limb L / B / R / F | 19,355 / 85,355 / 151,355 / 217,355 (each 64 x 128) |
| Left limb UP / DOWN | 308,289,64,64 / 308,485,64,64 |
| Left limb F / L / B / R | 308,355 / 374,355 / 440,355 / 506,355 (each 64 x 128) |

The same layout is used for Shirts (limbs = arms) and Pants (limbs = legs, torso = waist). Everything outside the boxes is gutter: it never shows on the avatar, so the watermark lives there.

### Per-piece measurements
cov = share of the box that is opaque. lapVar = sharpness (Laplacian variance; higher is crisper or over-sharpened). Mean and std are of luminance, 0-255.

| Piece | Type (by eye) | cov torso | cov limb F | mean L | std L | lapVar | mean sat |
|---|---|---|---|---|---|---|---|
| 01 | pants, dark wash jeans + sneaker | 0.00 | 1.00 | 83 | 55 | 4505 | 0.23 |
| 02 | shirt, leopard hoodie, short sleeve | 0.97 | 0.35 | 61 | 48 | 5711 | 0.56 |
| 03 | pants, light wash jeans | 0.13 | 1.00 | 138 | 57 | 3710 | 0.21 |
| 04 | shirt, black tank with patches | 1.00 | 1.00 | 53 | 59 | 4929 | 0.06 |
| 05 | pants, painted graffiti jeans | 0.00 | 1.00 | 68 | 79 | 71385 | 0.69 |
| 06 | shirt, grey graphic tee | 0.99 | 0.86 | 95 | 50 | 3865 | 0.07 |
| 07 | shirt, white star tee | 0.57 | 0.24 | 210 | 48 | 2481 | 0.02 |
| 08 | pants, dark stacked denim + boots | 0.25 | 1.00 | 88 | 29 | 1095 | 0.25 |
| 09 | pants, grey jeans + tan boots | 0.00 | 0.97 | 119 | 30 | 2589 | 0.19 |
| 10 | shirt, white graphic hoodie | 1.00 | 0.99 | 200 | 65 | 11630 | 0.04 |
| 11 | pants, light denim + studded belt | 0.00 | 1.00 | 117 | 74 | 29719 | 0.33 |
| 12 | shirt, black graphic tee | 1.00 | 0.36 | 40 | 44 | 1059 | 0.42 |
| 13 | shirt, navy tribal tee | 0.99 | 0.65 | 69 | 46 | 356 | 0.27 |
| 14 | pants, dark denim | 0.26 | 1.00 | 48 | 18 | 211 | 0.28 |
| 15 | shirt, black hoodie with text patch | 0.99 | 1.00 | 37 | 34 | 2871 | 0.21 |
| 16 | pants, distressed dark jeans | 0.00 | 1.00 | 56 | 34 | 3020 | 0.15 |
| 17 | shirt, black graphic hoodie | 1.00 | 0.99 | 63 | 80 | 2461 | 0.02 |
| 18 | white set (shirt or pants, unclear) | 1.00 | 1.00 | 234 | 8 | 594 | 0.00 |
| 19 | pants, royal blue jeans + text | 0.00 | 1.00 | 73 | 58 | 5839 | 0.68 |
| 20 | shirt, black/white crinkle jacket | 1.00 | 0.47 | 70 | 59 | 5212 | 0.00 |
| 21 | pants, flap-pocket jeans + low sneakers | 0.00 | 1.00 | 66 | 64 | 7529 | 0.36 |
| 22 | pants, light grey jeans | 0.00 | 1.00 | 105 | 44 | 6071 | 0.11 |
| 23 | shirt, black graphic tee | 0.97 | 0.43 | 58 | 51 | 9433 | 0.11 |
| 24, 25 | pants, white cargos (same stats) | 0.25 | 1.00 | 193 | 49 | 6116 | 0.00 |
| 26 | pants, black with leg graphic | 1.00 | 1.00 | 199 | 93 | 2164 | 0.01 |
| 27 | shirt, white long-sleeve graphic | 0.97 | 0.96 | 142 | 61 | 3156 | 0.05 |

Totals (by eye): 12 shirts, 14 pants, 1 unclear.

### Part-by-part construction (from the close-up crops)
- **Shirt wrinkles** (27, 20): real photographed fabric, not painted.
  - Folds fan out from the armpits on the side panels and sag in a U across the front.
  - The hem is cut on a wavy line with transparent pixels below it, roughly the last 5-10 px of the torso FRONT/BACK (by eye). That makes a bunched or cropped edge.
  - 20 is a near black-and-white threshold look: saturation 0.00, std 59, deep black creases.
- **Hoodies** (15, 02, 17): black or dark base with soft wrinkle shading on top.
  - Centre line for the zip or drawstring.
  - Horizontal seam lines low on the torso for the kangaroo pocket.
  - Hood shown as a ring on torso UP. Neck hole left transparent (02 neck gap: 33 x 22 px at 280, 74).
- **Sleeve length** is set by limb coverage:
  - Short sleeve fills limb rows 355-400 only (02: 45 of 128 px = 35%, limb cov 0.35).
  - Long sleeve fills all 128 rows (cov ~1.0).
  - Sleeveless tank (04): the limbs are a separate skin/arm layer.
- **Jeans** (01, 03, 14, 16, 21, 22):
  - One product photo of a jean leg is stretched over the leg FRONT and repeated or mirrored onto L/B/R.
  - Back pockets with contrast stitching sit on the leg B/F faces near the top.
  - Stacked/baggy look: horizontal crease bands in the lower third.
  - Distressing: lighter wash patches at the thigh and knee.
- **Belts:** two placements seen.
  - (a) A strip on the bottom of torso FRONT/BACK. Pieces 08/14/24/25 have torso cov 0.25, a 32 px band.
  - (b) A band across the top ~20 px of every leg face (05, 11, 21), with the torso left empty. 11 adds metal studs with white highlights.
- **Shoes** live at the bottom of each leg face, with the sole pattern on limb DOWN (by eye from the crops):
  - Low sneaker band ~9-12 px (01, 21 "ALL STAR").
  - Tall boot ~39 px, about 30% of the leg (09 tan boot).
  - Limb DOWN carries a tread or sole photo (09 radial sole, 21 herringbone).
- **Socks:** none in any of the 27 pieces.
- **Finish:** heavy sharpening is common. 05 is extreme (lapVar 71385, saturation 0.69) with visible halo noise. 11 also (29719). The calmer pieces sit around 200-6000.

## What it teaches (rules)
1. **Never use product photos:** photo-bashed brand jeans, shoes and tees are what got the old group DMCA'd. Draw or shade our own fabric instead. From the takedown history.
2. **Fake the garment through coverage:** sleeve length, crop length and shoe height are all set by which rows of the 64 x 128 faces are opaque. From the coverage table.
3. **Shoes go in the bottom of the leg faces, sole on DOWN:** a sneaker is about 10 px, a boot about 40 px of the 128 px leg. From 01/09/21.
4. **Belts take one of two slots:** a 32 px strip at the bottom of the torso, or the top ~20 px of the legs. From 08/14 vs 05/11.
5. **Wrinkles radiate from joints:** armpit fans on shirts, a U-sag on the front, horizontal stacking at the ankle on pants. Hems use a wavy transparent edge. From 27/20/01.
6. **Don't over-sharpen:** halo noise (lapVar > 20000) reads as cheap and stolen. From 05/11.
7. **The watermark belongs in the gutters only:** it never shows on the avatar and only marks the template file. From all 27.

## Shoe recipe we use (tested 2026-11-06)
Vanta said our first shoes were wrong ("look how the shoes are on the ones that we got from Discord"). I zoomed in on the bottom 63 px of pants 01, 03, 05, 08, 09, 11, 16, 19, 21 and 22, then rebuilt ours to match.

**How the old shoes are built** (read by eye at 3x zoom):
- **The sole goes all the way round:** a bright white or grey sole stripe sits at the bottom of all 4 leg faces, at the same height and edge to edge. Sneakers show about 8-12 px of it (03, 19, 21).
- **Each face shows a different view:**
  - F shows the toe, often with a rounded toe cap arching up into the denim (19).
  - B shows the heel.
  - L and R show the side profile.
- **Boots:** the band takes about 15-30 px, with a wavy stitched top edge that humps up on F (08, 09).
- **The hem stacks over the shoe** and its bottom edge curves.
- **Limb DN is always a tread texture** (radial, herringbone, concentric), never a flat colour.

**Our method** (`Documents/Y2K Clothing Sets/shoes.py`, used by `make_y2k_fits.py`):
1. **Source image:** one original Codex image, `Shoes/tex/chunky_sneaker_sheet_raw.png`.
   - It shows the same sneaker 4 times in a 2x2 grid on black: side profile with the toe pointing right, front, back, and the outsole from below.
   - It has no logo and was made at medium quality. The prompt is in `Shoes/prompts/`.
2. **One view per face:** F gets the front view, B the back view, and L/R the side view.
   - **Which way the toe points:** the R faces point the toe right and the L faces are flipped to point it left. In the template order, the right edge of R meets F.
   - The toe and heel tips are trimmed so the sole runs edge to edge.
3. **One vertical scale for every view:** each view's midsole is scaled to **8 px at 1x**, so the sole stripe lines up all the way round.
   - The upper is stretched **1.7x** taller so it tucks behind the hem and leaves no gap.
   - Brightness is raised **x1.12** and contrast **x1.25** so it reads crisp white like the old sets.
4. **Hem on top:**
   - The jeans face is lifted **3 px**.
   - The jeans photo's own shoe and black background are cut out of the bottom 30% of the face, using a denim mask: alpha from `(b - r) - 6`, plus brightness > 25.
   - A blurred hem shadow is drawn 2 px lower, under the denim.
5. **Limb DN:** a crop from inside the outsole, `(872, 690, 1014, 1170)` on the sheet, so it shows tread with no black.

**Tested values:**
- A mask threshold of `(b - r) - 11` punched holes in faded denim folds; `- 6` is the setting that works.
- A lift of 8 px with no upper stretch left a dark gap under the hem.
- Result: the sole band is about 10-12 px, close to old 03.

**Known gaps:**
- A pale patch from the photo shoe is left above the heel on the boy's B face.
- Both fits use the same sneaker.
- Not checked on an avatar in Studio yet.

Comparison picture: `Clothing/Reference Images/Shoe check - old vs new (2026-11-06).png`. The top 3 rows are old pants 19, 21 and 03; the bottom 2 are our boy and girl. Columns are leg L, B, R, F, then DN.

## How to use this in our games / group
| Option | Gain | Cost |
|---|---|---|
| Hand-shade our own Y2K pieces on the new template (own wrinkle and denim brushes) | Safe from DMCA, a style that's ours | Slower per piece; needs a shading-overlay kit first |
| Build a reusable shading-overlay kit (wrinkle, denim, stacked-hem layers) once, then recolour per design | Fast output once it exists | Up-front time; the overlays must be our own work |
| Use free "shading templates" from other creators | Fastest | Same rights risk as before unless the licence is clear; see [[Roblox Classic Clothing Rules]] |

## Images
- `Clothing/Reference Images/Old sets - shirt wrinkle shading (study only).png`: torso strips of 20 and 27, 2x nearest-neighbour.
- `Clothing/Reference Images/Old sets - hoodie sleeve, jeans pocket, boot hem (study only).png`: 15 sleeve, 01 leg, 09 leg.
- `Clothing/Reference Images/Old sets - belt, sneaker hem, sole square (study only).png`: 11 belt area, 21 and 05 legs.
- New template: [[Vanta Template - blank.webp]] and [[Vanta Template - labelled guide.webp]].

**Related:** [[Roblox Classic Clothing Rules]] · **Back:** [[Clothing Index]]
