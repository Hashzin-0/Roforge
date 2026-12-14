---
tags: [craft, effects, textures]
---
# Effects and Textures

Texture source: **ui-resources.com** ([[UI Resources Guide]], proven picks in [[Texture Picks]]). Rules for when an effect is allowed: `Design Principles` (missing from this copy).

## Effect vocabulary (what to look for in a reference)
| Effect | What it is | How it's used in the references | Typical setting |
|---|---|---|---|
| Halftone | dot gradients | corners of headers/bands, section headers, selected tabs | 8–20% opacity, overlay, masked to fade |
| Sunburst / rays | radial light rays | behind reward icons, selected cards, title areas; spinning slowly in-game | 15–30% screen |
| Sparkles / 4-point stars | star flares | 1–3 accents on hero card corners and titles | small, white, screen |
| Speed lines | diagonal streaks | behind anime titles/bands | ~22% screen |
| Lightning | electric arcs | anime purple band, hue-rotated to the theme | 50–65% screen + flicker |
| Stud tile | Roblox stud grid | stud style surfaces, studs lighter than the face | tile, light |
| Wood grain | wood planks | western panels, tabs, banners | full opacity base + darkening |
| Marble / swirl | liquid swirl | TD unit cards, shop item tiles, orange title tab | coloured overlay |
| Diagonal hatch | thin stripes | dark settings rows | 5–10% |
| Bubbles | soft circles | ocean backdrop | low |
| Paper / grunge / plaster | worn surfaces | Mr. Deer, season pass | hero surfaces only |
| Waves / topo contours | flowing lines | backgrounds (topo = Block Rate X Shop/Leaderboard only) | low contrast |
| Glow | soft blur | only on the selected/claimable element | colour of the element |
| Vignette | edge darkening | one scene light, 0.1–0.2 | — |

## Layering recipe (HTML)
Base gradient → texture (`::before`, overlay 0.3–0.5) → decorative effects (rays, speedlines, halftone corner, lightning) as absolutely positioned layers with masks → content → highlight rims (inset box-shadows) → glow only on the CTA. See `Mockup Pipeline (HTML + Edge)#Textures and effects as layers` (missing from this copy).

## In Roblox
- Texture = ImageLabel inside a CanvasGroup (+UICorner), ScaleType Tile, tinted with ImageColor3 (keep tiles white on transparent), ImageTransparency 0.75–0.92.
- Animate: tile offset scroll (slow), glow breathe, shine sweep (UIGradient Offset tween), sunburst rotation. RenderStepped only while open; disable under ReducedMotion.
- Glow images behind titles/icons (scientific game 11509756389).

## Themed tile patterns
Block Rate X rule: every GUI gets its **own** motif tile matching its theme (maple leaves for a fall bundle, rotors for drones, keys for keys, circuits for cyborg), scrolling slowly inside the element. Never reuse a pattern across GUIs.
- Generate with PIL: draw each motif at wrapped offsets so the tile is seamless; white on transparent so ImageColor3 can tint it; preview a 3×3 tiling before uploading.
- Topographic contours: numpy periodic field → contour lines (asset 90425855079729, already used by Shop + Leaderboard).
- Scripts lived in the scratchpad as `shop/patterns.py` + `topo.py` (regenerate if needed).

## Don'ts
- Same filter on every surface; copy-paste texture on every card; specks/dust in stills; glow everywhere (`Avoid AI Tells` (missing from this copy)).
- Textures that fight text contrast — fade them away from content.
