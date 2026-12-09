---
tags: [ui, textures, assets, sunburst, rays]
updated: 2026-11-02
sources:
  - Image sent by Vanta 2026-11-02 (origin unknown); measured by script the same day
---
# UI Textures

Vanta's own UI textures: images he sent to keep and reuse in UI, saved unchanged in `UI/Textures/`. Each entry records what was **measured** and what is only a **suggestion**. This is a different collection from the downloaded library in `References/img/UI Resources/Textures/` ([[UI Resources Download Index]]): that one is a snapshot of a third-party site, so his own files are kept apart from it.

## Sunburst rays (16 rays, 768 x 768)
File: `UI/Textures/sunburst-rays-16-768.png` (original, unchanged; SHA-1 `1c4170e9804e398d89a9de68549f1f2fb8573adb`, 357,625 bytes).

![[sunburst-rays-16-768.webp]]

| Item | Value | How known |
|---|---|---|
| Size and format | 768 x 768 px, RGBA PNG, 62% of pixels fully transparent | measured |
| Rays | 16 opaque wedges around the centre, counted at five radii (4% to 20% of the width), same count each time; wedges and gaps are about equal (about 50% opaque) | measured |
| Centre | the rays meet in a point at the exact centre; the centre pixels are transparent | measured |
| Fade | each ray fades from nearly opaque near the centre (alpha 241 at 5% of the width from the centre) to almost clear at the edge (alpha 11 at 48%); roughly linear, about 128 at a quarter of the width | measured along one ray |
| Colour | dark navy-violet at the centre (about `#262638`), lightening toward grey as it fades (about `#E8E8E8` at the rim); average of the solid pixels `#2F2F3F`, darkest solid pixel about `#151618` | measured; the RGB lightens with distance, so the colour is not one flat tone |
| Edge | the outer edge is a soft fade into transparency, not a hard circle; the texture fills the full square | measured (alpha > 10 reaches all four sides) |
| Origin and rights | sent by Vanta, source and licence unknown | not verified |

### Notes for using it (suggestions, not from a source)
- It is a **backdrop burst**: put it behind a card, a reward or a shop item, centred on the item. Because the centre is clear and the fade is built in, it needs no extra masking.
- Because the RGB is dark and not white, an `ImageColor3` tint **multiplies** the colour: a dark base stays dark. For coloured or glowing rays a white-RGB copy (same alpha) would tint cleanly. That copy has **not** been made; the original stays as it is.
- Motion (slow spin and so on) is **not** in the source: add motion only if his reference shows it (R16).
- Roblox needs the image uploaded to be used as an `ImageLabel`; uploads are pre-approved (R08) but nothing was uploaded and no asset id exists yet.
- Not tried in Studio: how it looks at game size, behind a card, or at small screen sizes.

## Related
[[UI Index]], [[Icons and UI Image Assets]], [[Cartoon Simulator UI Style Recipe]], [[Reference Breakdown - Glossy and Studded Icon Styles]], [[VFX Texture Creation for Roblox Effects]].

**Back:** Home
