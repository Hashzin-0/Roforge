# Art craft

## Composition
- **Thirds or centre:** action art on a thirds point; emblems, logos and icons dead centre.
- **Leading lines:** limbs, weapons, horizon, particles all point at the focus.
- **Depth in 3 layers:** foreground (dark, blurred, cropped), midground (subject, sharpest), background (lighter, cooler, less contrast).
- **Camera:** low angle = power, high angle = small/alone, dutch tilt or fisheye = action and chaos.
- **Crop with intent:** cut through joints never; cut at mid-limb. Faces can fill an icon edge to edge.

## Value
- Plan in 3 values (dark, mid, light). The focus has the **highest contrast** in the image.
- Check in greyscale: if the subject disappears, fix value before colour.
- Dark backgrounds make glow and colour read; light backgrounds need a dark subject.

## Colour and light
- 1 hero + 1 accent + neutrals. Complementary pairs that work: teal/orange, purple/gold, red/black, green/black, cyan/magenta.
- Two light temperatures: warm key on the subject, cool fill/ambient (or the reverse for menace).
- **Rim light** separates subject from background. Glow = a bright core, a saturated halo, then falloff.
- Saturation is a budget: the most saturated area is the focus.

## Edges and detail
- Hard edges and most detail on the focus (face, weapon, emblem); soft, simple edges elsewhere.
- Line weight: thick outer silhouette, thin inner lines (cel style).

## Rendering styles (pick one per project and keep it)
| Style | Keys |
|---|---|
| Cel anime | flat base, 1–2 hard shadow tones, white rim, ink line, optional hatching in shadows |
| Painterly key art | soft forms, visible brush, atmospheric depth, light shafts and particles |
| Rough ink painterly | flat colour + loose thick black strokes on top, blurred bg |
| Emblem | symmetric, glow on black, 1 colour + metal, crisp silhouette |

## Deliverables (Roblox)
| Item | Size | Notes |
|---|---|---|
| Experience icon | 512×512 | Corners get rounded: keep the subject in the centre 80%. One face or one object, no small text |
| Thumbnails | 1920×1080 (16:9) | Up to 10; first one matters most. Show real gameplay moments; big readable title at most |
| Title logo | transparent PNG, 2048 wide | Plus a 1024 version; test on dark and light |
| Emblem / badge | 512×512 transparent | Must read at 64 px |
| Loading screen / splash | 1920×1080 | Leave a dark band for the progress bar and tips |
| Concept sheet | 2048×1024+ | Front, side, back, flat light, colour swatches, callouts |
Check the current Roblox thumbnail and icon rules before upload (no misleading content, no off-platform links).

## Prompt template (image generation)
```
[subject + action/emotion], [camera: low angle / dutch tilt / extreme close-up],
[style: cel-shaded anime with ink hatching | painterly key art | glowing emblem on black],
[light: warm rim light from left, cool teal ambient], [palette: deep red, gold, near-black],
[particles: falling feathers / embers / lightning arcs leading to the face],
[background: blurred, low contrast, cooler], original character, no text, no watermark, no signature
```
Attach 1–3 reference images from the library for style, never to copy a character. Generate 2–4 small options, pick, then upscale.

## Compositing and grading (Python, Pillow)
- **Honest thumbnail:** capture the scene in Studio at 1920×1080 → raise contrast and saturation slightly → vignette → bloom the bright areas (blur a thresholded copy and add it) → title text with a stroke and drop shadow.
- **Glow:** copy the layer, Gaussian-blur (radius ~2% of width), tint to the hero colour, add on top (screen).
- **Text:** draw with a heavy stroke (`stroke_width`, dark `stroke_fill`), then the glow pass; keep titles inside the centre 90%.

## Critique checklist
1. Does it read at 64 px (icon) / 320 px (thumbnail)? Run `scripts/art_check.py`.
2. Is the greyscale clear: subject the most contrasted area?
3. One focal point? Remove anything that competes.
4. Palette ≤ 3 main colours? Most saturation on the focus?
5. Light direction consistent; rim light on the subject?
6. Is the perspective/camera doing work, or is it flat?
7. Original: no copied characters, logos, signatures or watermarks?
8. Text spelled right, legible on mobile, inside the safe area?
