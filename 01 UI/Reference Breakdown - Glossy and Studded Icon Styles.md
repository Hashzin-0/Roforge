---
tags: [ui, icons, style, recipe, reference, breakdown]
updated: 2026-11-01
sources: [OneVerse UI Icon Pack (280 SVGs + README, Vanta's Temp folder; every SVG read), 29 icon PNGs Vanta pasted in chat (outline sampled with numpy on the 4 that were saved)]
---
# Reference Breakdown - Glossy and Studded Icon Styles

Vanta sent three icon styles. The first is fully measured (the SVG source). The other two were only seen as pictures, so their values are sampled or estimated by eye.

## Style 1: Glossy gradient glyphs (the OneVerse pack, measured from the SVGs)
280 icons in 15 categories, each 512×512.

**The glyphs are Font Awesome 6 Free Solid paths:**
- The viewBox widths are FA's: 320, 384, 448, 512, 576 and 640.
- The brand icons are FA Brands: Discord, Instagram, Twitch, X, YouTube, Bluetooth.

**The same 4-layer recipe is used for every icon.** The glyph sits in a 428×428 box at (42, 38). That leaves 42 px on each side, 38 px above and 46 px below, and the extra space at the bottom holds the shadow.

| # | Layer | Exact values |
|---|---|---|
| 1 | Shadow and outer outline | Glyph filled and stroked `#030c2e`. Stroke = 5.5% of the viewBox width (28.2 at 512; capped at 28.2 for 576/640 boxes). Shifted 3 down. Filter: Gaussian blur σ 9, offset y +12, alpha × 0.75, then merged with the sharp shape. Result: a hard navy outline plus a soft shadow underneath. |
| 2 | Body | Linear gradient from (0,0) to (0.12,1), almost vertical with a slight lean. 3 stops at 0%, 48% and 100%: light, lighter, deep. Stroke = the category's dark outline colour at 3.8% of the viewBox (19.5 at 512). |
| 3 | Inner rim line | Same path with no fill. Stroke = the 48% (lightest) stop colour, 1.5% of the viewBox (7.7 at 512), opacity 0.95. It reads as a thin light line just inside the dark outline. |
| 4 | Shine | A white gradient rectangle covering the top **54%** of the icon (276.48 of 512), clipped to the glyph. Opacity stops: 0% → 0.92, 34% → 0.34, 62% → 0.05, 100% → 0. Group opacity 0.65. |

**Palettes** (top / middle / bottom, then outline). The shadow is always `#030c2e`.

| Category | Top | Mid | Bottom | Outline |
|---|---|---|---|---|
| Navigation UI | `#74f6ff` | `#8ceeff` | `#0878ff` | `#0b2562` |
| Social | `#57dcff` | `#9af4ff` | `#3056ff` | `#09265e` |
| Moderation | `#45d3ff` | `#d9f7ff` | `#2160ef` | `#101b55` |
| Audio/Media | `#ec66ff` | `#f7d6ff` | `#5d37ff` | `#2a145c` |
| Rewards/Currency | `#ffcb38` | `#fff4a3` | `#f18a00` | `#593100` |
| Game Utilities | `#4de7ff` | `#c6f7ff` | `#1768f6` | `#102456` |
| Items | `#f5b260` | `#ffe1a3` | `#a74b13` | `#5b2a12` |
| Building | `#5cdfff` | `#c9faff` | `#1464e8` | `#092a66` |
| Events | `#ffbd38` | `#ffe7a5` | `#ff5a29` | `#35206b` |
| Tools | `#7ee8ff` | `#d5f6ff` | `#2d67ff` | `#0d2a68` |
| Profile | `#b6d8ff` | `#e5f5ff` | `#506cff` | `#16204f` |
| Maps | `#50f6dc` | `#c6fff8` | `#087ac8` | `#05285b` |
| Vehicles | `#5bbcff` | `#c5f6ff` | `#1e56e9` | `#06285f` |
| Emotes | `#ffc936` | `#fff0a1` | `#f45135` | `#5a2109` |
| Extra | `#71dfff` | `#d4ffff` | `#5146f5` | `#17215c` |

**The pattern:** the middle stop is the *lightest* colour, so the icon looks lit across its middle with a deep base. The outline is a dark, slightly tinted version of the hue, never pure black.

## Style 2: Smooth cartoon icons (from pictures)
Examples: devil face, calendar, backpack, ticket, clover (green and purple), dice, earth, volcano.
- **Outline:** sampled from 4 of the pictures. Colour `#0f1133`, thickness **≈ 5% of the icon width**: 12 px on a 256 px icon. The outline traces the shape loosely, as a rounded silhouette, not a tight stroke.
- **Shapes** (by eye): solid colour shapes with a lighter top face and a darker side or underside for a slight 3D bevel. A thin lighter rim line runs just inside the outline (like layer 3 above). There are one or two soft white highlight blobs, and no hard texture.
- **Colour versions:** the clover comes in green and purple with the same shape, which suggests rarity versions of one icon by hue swap.

## Style 3: Studded block icons (from pictures)
Examples: green studded clover, red/white studded refresh arrows, blue studded book, red studded basket.
- **Outline:** the same thick `#0f1133`-style navy outline (by eye).
- **Shape:** each icon is made of chunky extruded blocks: a lighter top face, a darker side face, and a hard edge between them.
- **Studs** (the signature detail): rounded squares about 1/8 to 1/10 of the icon width, laid out in a grid. Each stud is a slightly lighter, semi-transparent square with a white highlight on its top-left edge. The studs match the 3D studded builds (see [[Roblox Textures - Studs, Diamond Plate and Material Packs]]), so the icons fit a studded game.
- **Accents:** small secondary parts in a contrasting colour (pale grey handle, yellow pages, red ribbon), also studded.

## How to use these in Roblox
- **None of these can be built live in Roblox UI.** UIStroke and UIGradient work on frames and text, but they can't outline or shade an arbitrary image shape. Render each icon to a PNG and upload it (Vanta's OK needed for uploads).
- **Style 1 is reproducible from code:** take any Font Awesome path, apply the 4-layer SVG recipe above with a palette row, then rasterise it (e.g. with cairosvg or Inkscape) at 256–512 px. One script can make a whole matching icon set. Compare: [[Code-Only Cartoon Shop and Pet Icon Kit]] and [[Roblox UI Icon Production from Blender Renders]].
- **Styles 2 and 3** are better made with the ChatGPT image generator (low/medium quality) or Blender renders, using the measured outline values as the spec.

## Rights
- **Font Awesome Free icons are CC BY 4.0:** attribution is required if they ship.
- **Brand logos are trademarks:** use them only as social links, under each brand's rules.
- **The README says to check rights before commercial use.**
- **The pasted PNGs are from an unknown source:** treat them as references only.

**Back:** [[UI Index]]
