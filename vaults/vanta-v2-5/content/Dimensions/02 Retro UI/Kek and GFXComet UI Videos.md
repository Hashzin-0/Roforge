---
tags: [gui, ui, photoshop, uistroke, sprite-sheet, rsc, pro]
updated: 2026-11-27
sources: [Kek (Kekuzav) anime/pixel/stud/cartoony/sprite-sheet videos and GFXComet header/UIStroke/texturing/box-model + 10 UI videos, frame-checked at 720p; read 2026-11-27]
---
# Deep study: the UI videos the first pass skipped or only read from captions

**Back:** [[Dimensions/Dimensions Index|Home]] · [[Free UI Resources and Plugins]]

## How it fits our rules (read first)
- Second pass on the UI videos (2026-11-27). Frame-checked: Kek's anime UI (about 285 layer-style dialogs) and pixel UI, the GFXComet anime header, Kek's stud/cartoony/sprite-sheet videos, GFXComet's UIStroke/texturing/box-model videos, and 10 more GFXComet UI videos. It corrects two values in [[Free UI Resources and Plugins]].
- **Art comes from Codex** (`Rules` (missing from this copy) 2). Kek's and GFXComet's Photoshop layer styles are **editing recipes for Codex images**, not a way to draw new art. Both tutors' designs are freestyle, so they teach technique only. Our UIs stay 1:1 copies of the user's references.
- **Native rebuilds we can use now:**
  - hard outlines and rims with the new UIStroke settings (inner stroke, negative offset, scaled thickness);
  - two-tone borders from stacked UIStrokes with a UIGradient on the stroke;
  - tiled patterns: a white square, ScaleType Tile, TileSize {0,100},{0,100}, plus a fading UIGradient;
  - sprite sheets via ImageRectSize/ImageRectOffset (3×3 sheets at 1023 px with 341 px cells);
  - ViewportFrame white-outline fix: BackgroundColor3 100,100,100.
- **Questions for the user:**
  - Is a Codex-made stud or pattern tile OK?
  - Do Studio or Blender screen renders count as generated images?
  - Should a custom font (e.g. Alagard) be uploaded so text stays editable?
- Untested here. Log the user's verdict in `Verdict Log` (missing from this copy).

This adds to `rsc_research/ui_resources.md` (the first pass) and does not repeat it. Researched 2026-11-27.

Marks:
- **[frame]**: read off a 720p video frame (1280x720), usually a crop at 1.5 to 3x.
- **(?)**: from the captions only, or unclear on screen.
- **[my mapping]**: my own Photoshop-to-Roblox translation, not said in the video.

Work files are in `rsc_research/deep_ui_videos/`:
- videos: `dl1/`, `dl2/`, `dl3/`
- frames: `frames/<id>/`; the Layer Style dialog crops are in `frames/<id>/dlg*/` with contact sheets `_sheet_NN.jpg`
- captions: `cap/`
- helper scripts: `tools/`, including `dlgcrops.py`, which finds every distinct Photoshop dialog in a video

Part 3 (10 GFXComet videos) was done by a helper agent and is merged below as section C. Its notes are also in `deep_ui_videos/part3_comet10.md`.

## Top lessons for us

1. **Kek's anime look is mostly Photoshop layer styles.**
   - **The recipe:** Gradient Overlay set to Overlay, Inner Shadow and Inner Glow in Color Dodge or Linear Dodge, Bevel at Depth 1000, and hard outlines made with Drop Shadow at Spread 100.
   - **Exact values** are now read off the dialogs [frame]; see A1.
   - **Problem:** Roblox cannot do these blend modes, so they only survive if baked into a PNG.
   - **What we do:** Codex makes the art, Photoshop only edits it (strokes, glows, greyscale), and Studio rebuilds the rest natively (UIStroke, UIGradient).
2. **Three Photoshop tricks map almost 1:1 to Roblox** [my mapping]:
   - **Hard outline.** Drop Shadow at Distance 0, Spread 100, Size N, or Stroke N px Outside, becomes UIStroke with BorderStrokePosition Outer.
   - **Hard inner edge light.** Inner Shadow in white at Choke 100, Distance 0, Size N becomes a second UIStroke with BorderStrokePosition Inner, in white, at Transparency = 1 − opacity.
   - **Gloss split.** Gradient Overlay black→white at a small Scale (10–50) gives a hard split. In Roblox that is a UIGradient whose transparency keypoints jump from 0 to 1 at about 0.5.
   - The 2025 UIStroke update (B4) makes these strokes native: inner rings, several strokes, and scaled thickness.
3. **The pixel UI font is confirmed** [frame]:
   - **Alagard**, Medium, 24 pt, anti-aliasing Sharp.
   - **Pencil:** size 1 px, opacity 100%, smoothing 0%.
   - **Stroke on line art and text:** 2 px Outside, black.
   - **Canvas:** 1920x1080 at 72 ppi.
   - Alagard is not a Roblox font. Text in that style has to be a rasterised image (not editable), or we pick the nearest Roblox font.
4. **The ViewportFrame white-outline fix is confirmed** [frame]. Kek sets **BackgroundColor3 to [100,100,100]** and keeps BackgroundTransparency at **1**; the default was [255,255,255]. The default lighting values were Ambient 200,200,200, LightColor 140,140,140 and LightDirection −1,−1,−1.
5. **Sprite sheets:**
   - **Size:** ImageRectSize is one cell (512,512 for 2x2 in a 1024 sheet; 341,341 for 3x3 in a 1023 sheet). ImageRectOffset steps through the cells, left to right then top to bottom.
   - **Label:** the ImageLabel must have the cell's aspect ratio (a UIAspectRatioConstraint at 1 for square cells).
   - **Export:** save the whole canvas (File > Save a Copy), never Quick Export, or the empty cells get trimmed and the grid breaks.
   - **Script:** 8 lines in B3.
6. **The stud look in Figma (Kek / Hamudi), pure technique:**
   - stud texture as an image fill, **Tile 50%**, blend **Overlay**
   - a 3D "lip": a duplicated shape moved down a few px and filled darker
   - a flattened copy with a 5 px **Outside** black stroke as the outline
   - text: **Montserrat ExtraBold 64**, stroke 4–5 px, Drop Shadow Y 3–4, blur 0, 100%
   - In Roblox: two frames + UIStroke + UIGradient + a tiled white stud ImageLabel (ScaleType Tile).
7. **GFXComet's texture rule** [frame]:
   - texture square (512x512), pure white, transparent background
   - in Studio: ImageLabel, ScaleType **Tile**, TileSize **{0,100},{0,100}** (offset, not scale), ZIndex 0 under the content
   - colour and fade with a UIGradient (Transparency curve)
8. **Box model (Comet):** every block is a container frame (X scale 1) holding content, with a UIListLayout plus UIPadding (scale 0.05) and flex (SpaceBetween / SpaceEvenly). **This conflicts with Kek**, who avoids UIPadding (see section D).

---

# A. Frame-checks of the silent / timelapse parts

## A1. Kek: The Greatest Anime UI Tutorial on Roblox (BeNTYzzQVcA)

**Video and links**
- 31:13; uploaded on Kek's channel. The paid file is https://kekuzav.gumroad.com/l/anime-ui; the original PSD was lost in a crash and a friend rebuilt it in Affinity.
- Frame-check: frames at 1 fps; 175 distinct Layer Style dialog states before 5:30 and 110 after it (`frames/BeNTYzzQVcA/dlg/`, `dlg2/`); about 50 contact sheets read.

**Canvas** [frame]
- `5UISTUT.psd`, **1920x1080 px, 72 ppi**, RGB 8-bit.
- After the crash he finished on a flat screenshot, `5UISTUTbackup2.psd` at **1306x734 px**.
- The brush used near the end: opacity 30%, flow 100%, smoothing 0%.

**Final layer stack of the main panel ("container" group)** [frame], top to bottom. Clipped layers (marked ↳) sit on the base `Rectangle 2`:
- ↳ `Layer 3 copy 2`, ↳ `Layer 3`: texture and shine
- ↳ `Rectangle 2's Inner Stroke`
- ↳ `Rectangle 2's Inner Shadow`
- ↳ `Rectangle 2's Inner Glow` (two of them)
- ↳ `Layer 36` (with a layer mask)
- `Rectangle 2`: the base shape
- `Rectangle 2's Outer Stroke`: has its own Stroke fx
- `Rectangle 2's Outer Glow`: purple
- An accent line, `Layer 5 copy 8`, is set to **Linear Light 30%**.

**His key method (not in the captions):** he applies a layer style, then right-clicks the fx and uses **Create Layers**. That splits each effect into its own layer ("Rectangle 2's Inner Shadow" and so on), so each effect can take further styles, mostly a Gradient Overlay. That is how he gets "a stroke that takes a gradient".

Other groups seen: `mainbuttons`, `close` (holding `Group 3` > `Layer 26` with Inner Shadow, Gradient Overlay and Outer Glow), `header`, `searchicon`, `unitcontainer`, `unit copy NN`.

### Colours [frame]
- **Panel background:** HSB 268°/92%/10%, about **#0D021A** (Lab L2 a6 b−11). He reuses it for the dark outer glows and outlines.
- **Inner glow purple:** HSB 268°/78%/64%, about #5F24A3.
- **Close-button red glow:** HSB 359°/70%/100%, about #FF4D4F.
- **Unit-card pink glow:** HSB 341°/70%/100%, about #FF4C85.
- **Selection outline fill:** **#F2A5FF** (hex shown on screen).
- **Rarity glows:**
  - red: HSB 3°/76%/90%
  - green: HSB 126°/78%/100%
  - orange (?)

### Layer-style recipes, as read off the dialogs [frame]
He experiments a lot. These are the settings he ended on, or kept longest.

**Main panel "foundation" (`Rectangle 2`)**
- **Gradient Overlay:**
  - first: Normal 100%, Radial, Reverse, Scale 125, Perceptual
  - final: **Overlay 100%, white→black, Reverse, Reflected, Angle 45, Scale 150**, Align with Layer
- **Inner Shadow:** **Color Dodge**, white, 100%, Angle −90, Distance 0, **Choke 100, Size 4**. This is a hard 4 px light edge.
- **Inner Glow:**
  - first: Color Dodge 100%, white→transparent, Softer, Edge, Choke 0, **Size 139**, Range 90
  - kept: **Linear Dodge (Add) 15%**, Size 79, Range 100
- **Outer Glow:** Normal 100%, dark purple #0D021A.
- **Stroke:** **5–8 px Inside**, black (?: the slider was moving).
- **The rasterised "Inner Shadow" layer:**
  - Gradient Overlay: Overlay 100%, white→black, Reverse, **Linear 55°, Scale 95**
  - Color Overlay: Overlay, black, **25%**
  - He also tried pink/yellow gradients at 135° / Scale 50.
- **A colour layer:** Color Overlay Normal 100% #0D021A (HSB 268/92, L2).

**Header (`Layer 9`, the warped shape)**
- **Stroke:** **4 px Outside**, Normal, black.
- **Gradient Overlay:** Overlay **38%**, black→white, Linear **90°**, Scale 36. Drop Shadow is on.
- **The rasterised "Gradient Fill" layer:** Overlay 37%, Linear 0°, Scale 85.

**Texture clipped into the header (`kek_circle_halftone_3 copy`, from his free UI Essentials pack)**
- **Gradient Overlay:** Overlay ~85%, Reverse, Linear 90°, Scale 70.
- **Inner Shadow:** Overlay, white, 100%, −90°, Distance 0, Choke 100, Size 8.
- **Bevel & Emboss:** Inner Bevel, Smooth, **Depth 1000**, Up, **Size 18**, Soften 0, Angle 90, Altitude 30.
  - Highlight: Overlay, white, 100%.
  - Shadow: Overlay, black, **0%**.

**Claw texture on the header (`Layer 15`)**
- **Outer Glow:** Normal **60%**, #0D021A, Softer, Spread 0, **Size 38, Range 27**.
- **Stroke:** **7 px Outside**, #0D021A.
- **Drop Shadow:** Normal, black, 100%, 90°, **Distance 0, Spread 100, Size 4**. This gives a 4 px hard outline.
- **Copy (`Layer 15 copy`):** Stroke 1 px Outside, black.

**Title text "Inventory"**
This is the "inverted" style: black fill with a white edge.
- **Stroke:** black, Outside.
- **Inner Shadow:** **Normal**, white, 100%, −90°, Distance 0, **Choke 100, Size 7**. This makes the white rim inside the black letters.
- **Outer Glow:** Normal 100%, white, Softer, Size 38, Range 27.
- **Gradient Overlay:** Normal, white→black, Reverse, Reflected, Angle ~142, Scale 150.

**Unit name text ("Executioner")**
- Stroke, plus Gradient Overlay: Overlay 100%, white→black, Reverse, Linear 90°, Scale ~155.

**"Tradable" text**
- Gradient Overlay: Normal, green→yellow, Linear 0°, Scale 93.

**"Mythical" text**
- Gradient Overlay, plus a **Color Overlay in Saturation mode** (red, 100%) to recolour the gradient.

**Close button (`Layer 25` / `Layer 26`)**
- **Stroke:** **3–4 px Inside**, black.
- **Gradient Overlay:** **Overlay 100%, black→white, Linear 90°**.
  - **Scale 10** gives a hard half-split gloss.
  - Scale 69–95 gives a soft one.
- **Inner Shadow:** **Color Dodge**, white, **66–73%**, −90°, Distance 0, Choke 100, **Size 6–8**.
- **Inner Glow:** Linear Dodge (Add) 74%, Softer, Edge, Size 79, Range 94.
- **Bevel:** Inner Bevel, Smooth, Depth 1000, **Size 177**, Angle 102, Altitude 32.
  - Highlight: Overlay, white, 100%.
  - Shadow: Overlay, black, 100%.
- **Outer Glow:** Normal **34–35%**, red #FF4D4F, Softer, Size 46–51, Range 86–100.
- **Drop Shadow:** Normal, #0D021A, 100%, Distance 0, **Spread 100, Size 2**. This gives a 2 px dark outline.
- **Rasterised copy (`Layer 29 copy`):** Stroke 4 px Outside, black, at **35%** opacity.

**Filter / sort button (`Rectangle 3 copy 2`)**
- **Gradient Overlay:** Overlay 100%, black→white, Linear **135°**, Scale 89.
- **Bevel:** Inner Bevel, Smooth, Depth 1000, **Size 1, Soften 14**, Angle 102, Altitude 37.
  - Highlight: Overlay, white, 100%.
  - Shadow: Overlay, black, 38%.
- **Satin:** **Overlay**, #0D021A, 100%, Angle 135, Distance 16, Size 0.
- **Outer Glow:** Normal 100%, light pink, Softer, Size 21, Range 100.
- The filter icon's stroke is set to Overlay (as the first pass noted).

**Inventory-capacity box (`Layer 33`)**
- Stroke 4 px Outside, **white at 50%**.

**Main buttons ("Equip Best / Teams / Sell Mode", `Rectangle 6`, `Layer 41`)**
- **Gradient Overlay:** Overlay **56–94%**, black→white, Linear 90°, **Scale 50–132**. At Scale 50 it is a hard two-tone gloss.
- **Inner Shadow:** **Color Dodge**, white, 100%, −90°, Distance 0, Choke 100, **Size 7**.
- **Group gloss (`Group 5`):** Gradient Overlay **Color Dodge 100%**, black→white, Linear 90°, **Scale 10**.
- **Satin (`Layer 41`):** Normal, black, **47%**, 90°, **Distance 9**, Size 0, Invert. This gives two thin dark bands.
- **Outer Glow:** Normal **18%**, magenta, Size 62, Range 61.
- **Bevel:** Inner Bevel, Smooth, Depth 1000, **Size 99**, Soften 14, Angle 102, Altitude 37.
  - Highlight: Overlay, white, 100%.
  - Shadow: Overlay, black, 38%.
- **Final pass:** Inner Shadow Overlay, white, **9%**, Size 5.
- Recolours are done with Hue/Saturation (as the first pass noted).

**Stat boxes ("256.2K / 18.5s / 144", `Layer 42`)**
- **Stroke:** **4 px Outside**, black.
- **Gradient Overlay:** Overlay 100%, black→white, Linear 135°, Scale 108.
- **Rasterised layers:**
  - `Layer 42's Color Fill`: Gradient Overlay Normal **40%**, green, 145°, Scale 94. This is the tinted fill.
  - `Layer 42's Inner Shadow`: Gradient Overlay Normal 100%, green / yellow→pink / blue→purple, **145°**, Scale 16–150. This is the gradient "stroke".
  - `Layer 42's Outer Stroke`: Stroke **3 px Outside**, black.
- **Tier label ("SSS+"):** Gradient Overlay Normal 100%, 145°, Scale 94, plus a stroke.

**Unit cards in the grid (`Rectangle 6` at 24:40)**
- **Stroke:** **6 px Inside**, black.
- **Gradient Overlay:** Normal 100%, rarity colours (purple→blue, pink→red), **Linear 180°, Scale 150**.
- **Inner Shadow:** Normal, white, 100%, −90°, Distance 0, Choke 100. This is the white inner line.
- **Drop Shadow:** Normal, **white 42%**, 90°, Distance 0, **Spread 60, Size 13**.
- **Rasterised "Gradient Fill":** Color Overlay Normal, black, **60%**. This darkens the fill.
- **Rasterised "Inner Shadow":** Gradient Overlay Normal, pink→red, Reverse, 135°, Scale 86.
- **Outer Glow:** Normal **24–25%**, #FF4C85, Softer, Size 26, Range 67. There is also a layer literally named `hovering` with the same glow (the hover state).

**Selection outline on a unit card (`Layer 4`)**
- **Outer Glow:** Normal 100%, magenta, Size 21, Range 72.
- **Drop Shadow:** Normal, **white 100%**, Distance 0, **Spread 100, Size 6**. This gives a 6 px hard white outline.
- **Rasterised drop shadow:** Color Overlay **#F2A5FF**, plus Outer Glow 38–47% pink, Size 11–20.
- **Gloss over the card:** Gradient Overlay Overlay 100%, Linear 135°, Scale 42; or Color Dodge 62%, Reflected, 135°, Scale 135.

**Rarity rows (`Layer 14` / `Layer 16 copy 7` / `Layer 10`)**
- Outer Glow Normal **30–68%**, red / orange / green, Softer, Spread 0, **Size 10–11**, Range 100.

### Roblox mapping and rule conflicts
**Rule conflict: images come only from Codex.**
- In this video Kek **creates all the art by hand in Photoshop**: shapes, a header drawn with the Pen tool, his own vectors, and a render "googled" from another game.
- For us:
  - The art (header silhouette, claw texture, icons, unit renders) comes from Codex.
  - The dialog values above are an **editing recipe**: apply them in Photoshop to a Codex image to get Kek's glow and rim look, then export.
  - **Never use a render from another game.**

**What survives into Roblox natively** [my mapping]:

| Photoshop | Roblox |
|---|---|
| Stroke N px Inside/Outside, black | UIStroke, Thickness N at the 1080p design size → ScaledSize ≈ N / frame height in px; BorderStrokePosition Inner/Outer; LineJoinMode Round |
| Drop Shadow at Spread 100, Distance 0 | a second UIStroke, Outer, with a lower UIStroke.ZIndex |
| Inner Shadow, white, Choke 100, Distance 0, Size N, opacity O | UIStroke, Inner, white, Transparency 1−O (or BorderOffset negative for an inset ring) |
| Gradient Overlay Normal | UIGradient. Photoshop angles run counter-clockwise from the right; Roblox Rotation runs clockwise, so Photoshop 90° ≈ Rotation −90 / 270, and "Reverse" swaps the keypoints |
| Gradient Overlay Overlay / Color Dodge, Satin, Bevel, Outer Glow in non-Normal modes | **No equivalent.** Bake into the PNG, or fake with a white ImageLabel at ImageTransparency 1−O |
| Outer Glow, Normal, colour C, opacity O | a separate glow PNG (white, blurred) at ZIndex −1, ImageColor3 C, ImageTransparency 1−O (Kek's masterclass method) |
| "hovering" glow layer | the hover state: show a glow ImageLabel or tween its ImageTransparency |
| White outline + #F2A5FF glow | the selected state: a hidden `CardSelected` image (masterclass, step 12) |

**Rule conflict: UIs are 1:1 copies of the reference.** This video is freestyle ("random shapes, see what works"). Use it as a library of effect settings, not as a style source.

**Verdict:** **use as a reference** for Photoshop finishing settings on Codex art, especially the Color Dodge inner rim, the Spread 100 outline, the Scale 10 gloss and the Create Layers trick. Skip its design process.

## A2. Kek: The Greatest Pixel UI Tutorial on Roblox (hx1rF9Hh0iM)

**Frame-check:** 96:54 total; frames every 2 s; 29 distinct Layer Style dialogs (`frames/hx1rF9Hh0iM/dlg/`); option bars stacked from 2:40 to 12:50; timelapse sheets every 30 s from 62:00 to 97:00.

**Confirmed values** [frame]
- **Canvas:** `pixeluiwip.psd`, **1920x1080 px, 72 ppi**. Pixel work is done at **1200% zoom with the pixel grid on**.
- **Pencil:** size **1**, Mode Normal, Opacity 100%, Smoothing 0%. The Brush (size 2) was shown once, only to compare softness.
- **Font: Alagard**, style **Medium**, **24 pt** (first typed at 128 pt, then 41, then 24), anti-aliasing **Sharp**, centre-aligned, white. Confirms the first pass's "Alagard (?)".
- **Line-art layer (`Layer 5`):**
  - **Stroke:** **2 px Outside**, Normal, 100%, black. The number "6" uses the same 2 px Outside stroke.
  - **Gradient Overlay** (kept): **Normal 55%**, black→white, Reverse, Linear 90°, **Scale 53**. He tried a pink→yellow Normal 50% gradient first.
  - **Inner Shadow:** **Overlay**, white, 100%, 90°, **Distance 1, Choke 100, Size 0**. This is a 1 px top highlight line (a pixel bevel). He also tried Multiply, black, at Distance 1.
- **Inventory frame (`Layer 4`):**
  - **Gradient Overlay:** Normal **15–46%**, white→black, Linear 90°, Scale 53–132.
  - **Outer Glow:** **Normal 18%**, white, Softer, Spread 0, **Size 21, Range 99**. He tried Soft Light first, then switched to Normal, as the first pass said ("Roblox has no blend modes"). The opacity was 18%, not 10%.
- **Rasterised outer glow (`Layer 17's Outer Glow`):** Gradient Overlay Normal **61%**, Reflected, Reverse, Angle 100, Scale 150.
- **Party portraits (`Layer 26`):** Bevel & Emboss: Inner Bevel, Smooth, **Depth 948**, Up, **Size 10**, Soften 0, Angle 90, global light, **Altitude 4**.
  - Highlight: **Screen**, white, 100%.
  - Shadow: **Multiply**, black, **29%**.
- **`Layer 27` / `Layer 32 copy 5`:** Gradient Overlay Normal **92–100%**, Reflected, Reverse, Angle 100, Scale 150.
- **Texture:** scaled with Free Transform to 365% x 300% (blurry in the background, as intended).

**The unnarrated timelapse (62:00 to 97:00)** [frame], seen on sheets every 30 s. He builds a second, **gothic / blood-red pixel UI**:
- skull and thorn corner ornaments, drawn with the 1 px pencil at 1200%
- a dark inventory panel with blood drips
- an "Inventory" header in Alagard
- a health bar with a skull cap and blue/red bars
- a level / karma slider ("Lv. 100, Good / Evil")
- numbered hotbar slots with counts (x5, x3, x1, x2)
- round ability badges
- a "Lorem ipsum" tooltip
- **Palette:** six swatches painted on the canvas, sampled from the frame (JPEG, so ±3):
  - #EFEAE4
  - #DAB4AA
  - #AA8C8A
  - #93616C
  - #280D12
  - #0B0600
  - That is one ramp from bone white to near-black maroon. Limiting the palette to one ramp is the pixel-art method he uses without saying it.
- No export or Studio import appears anywhere in the video.

**Roblox mapping** [my mapping]
- A 1920x1080 canvas at 1:1 pixels means each element exports at its real 1080p size.
- In Studio, use ImageLabel **ResampleMode = Pixelated** (the first pass already noted this), with sizes in whole multiples, or the 1 px lines blur.
- Text: Alagard is not in Roblox's FontFace list. Options:
  - rasterise the text as an image (Kek's own rule says to avoid exported text)
  - pick a Roblox font in the same spirit
  - use a custom FontFace asset, if the owner approves uploading a font **(?)**: not verified that Roblox accepts custom font uploads today

**Rule conflict: images come only from Codex.** The skull ornaments and line art are hand-drawn pixel art. Under our rules the ornament and skull art should come from Codex. Photoshop's 1 px pencil is allowed only to clean or fix Codex pixel art (stray anti-aliased pixels, reducing to the 6-colour ramp).

**Verdict:** **try**, for a pixel-art project only.
- The Alagard / 2 px stroke / 1 px Inner Shadow bevel recipe and the 6-swatch ramp are directly reusable for cleaning Codex pixel art.
- The rest (hand drawing) conflicts with our image rule.

## A3. GFXComet: how to design an anime header UI (wRs0udbxiyY)

**Frame-check:** 27:38; frames at 1 fps; 48 distinct dialog states (`frames/wRs0udbxiyY/dlg/`); crops of the filter and Camera Raw panels.

**Document** [frame]: `anime header ui tutorial.psd` at 100%. The shape group `Group 3` is **921 x 210 px**. The canvas width is at least 1500 px (ruler); the exact canvas size was not shown, probably 1920x1080 (?). Bottom layers: `Background` and `Color Fill 1` (black).

**Corrections to the first pass**
- The filter was **Filter Gallery > Distort > Ocean Ripple**, **Ripple Size 9, Ripple Magnitude 9** [frame]. It was not "Splatter" (he said "splatter… nice ripple"). Film Grain and Diffuse Glow were in the filter stack but hidden. It was applied to a copy of the fire/smoke texture layer, then set to Overlay.
- The Camera Raw step was **Effects: Texture −18, Clarity +44, Dehaze +20**, Vignette 0, Grain 0 [frame]. It was not "Monochrome" (he said "monochrome" while browsing profiles).

**Layer styles** [frame]
- **Base header (`Group 3`, flattened):**
  - **Gradient Overlay:** Normal 100%, Linear, **Angle −54, Scale 116, Method Classic**, using an orange preset. He tried a rainbow gradient in Screen at 45% first.
  - **Inner Shadow #1:** **Overlay**, white, 100%, 90°, global light, **Distance 0, Choke 100, Size 3**. This is the hard 3 px light edge. He tried black 19% at Distance 15 / Size 12 first.
  - **Inner Shadow #2:** **Overlay**, black, **70%**, −90°, Distance 0, Choke 0, **Size 59**. This is the soft dark rim.
  - Bevel & Emboss also on (values not opened).
- **Orange accent shapes (`Layer 8`):**
  - **Outer Glow:** Normal 100%, orange, Softer, Spread 0, **Size 7→18**, Range 50. White at Spread 2 / Size 250 was tried and dropped.
  - **Inner Glow:** **Overlay 100%**, white, Softer, Edge, Choke 0, **Size 10**, Range 50.
  - **Bevel:** Inner Bevel, **Chisel Hard**, **Depth 386**, Up, **Size 2**, Soften 0, **Angle −79, Altitude 11**, no global light.
    - Highlight: Overlay, white, 100%.
    - Shadow: Overlay, black, 100%.
  - **Inner Shadow:** Overlay, white, **72%**, 90°, Distance 0, Choke 100, **Size 4**.
- **Ring (ellipse, about 5 px, `Group 6`):**
  - **Outer Glow:** Normal **50–63%**, red-orange, Softer, Size 18, Range 50.
  - **Inner Shadow:** Normal, black→red, **67%**, Angle 168, **Distance 24**, Choke 0, Size 13.
- **Smoke / slash shape (`Layer 11`):**
  - **Inner Shadow:** Normal, red, 40%, 168°, **Distance 32**, Size 0. This gives an offset colour edge.
  - Then: Overlay, white, 100%, Choke 100, Size 0.
- **Slash shapes and the sparkle (`Shape 2`, `Layer 14`):**
  - **Outer Glow:** Normal 63–100%, orange-red, Softer, **Spread 4, Size 6→16 / 24**, Range 50.
  - **Bevel:** Inner Bevel, Smooth, Depth 386, **Size 1, Soften 4**, Angle −79, Altitude 11.
  - **Inner Glow:** Overlay 100%, white, Edge, **Size 2**.
- **Final glow pass (`Group 17`):**
  - **Outer Glow:** Normal 100%, orange-red, Softer, **Spread 4, Size 114**, Range 50.
  - **Inner Glow:** **Overlay 45%**, white, Edge, Size 2.
- **Sparkle:** a downloaded 4-point star at **213 x 213 px**. Ctrl-click the star, then **Select > Modify > Contract by 15 px** [frame; he said "too much"], then glow it with the Outer Glow above.

**Roblox mapping** [my mapping]
- This is a header **image**. All of it must be baked into one PNG of at most 1024 px (921x210 fits).
- The "Units" title stays live text in Studio, per Kek's rule.
- Only the strokes could be native. Everything else uses Overlay / Color Dodge, which only exists in Photoshop.

**Rule conflicts**
- He builds the art by hand and grabs a sparkle "online". For us, the header art comes from Codex; these settings are for finishing a Codex header in Photoshop.
- Freestyle design again: use the technique, not the style.

**Verdict:** **try.** It is useful as a finishing recipe:
- 3 px white Overlay inner edge
- 59 px black 70% inner rim
- Spread 4 glow
- Ocean Ripple 9/9 on a texture copy
- Camera Raw Clarity +44 / Dehaze +20

## A4. ViewportFrame white-outline fix (from `_6v86vc-9Xc`, the masterclass, ~47:35 to 48:05): **confirmed**

- **Before** [frame]:
  - BackgroundColor3 [255,255,255], BackgroundTransparency 1
  - Ambient [200,200,200], LightColor [140,140,140], LightDirection −1,−1,−1
  - AnchorPoint 0.5,0.5, AbsoluteSize 234x234
- **After** [frame]: **BackgroundColor3 [100,100,100]**, BackgroundTransparency still 1.
- **Why it works:** the edge pixels of the ViewportFrame's render blend with the hidden background colour. A white background gives a white fringe; a mid grey makes it disappear against most backgrounds.
- **Roblox property:** ViewportFrame.BackgroundColor3. Kek calls it "the easiest" fix.
- **Verdict:** **use**; add it to the UI checklist next to the PixFix rule.

---

# B. In-depth studies (captions + frames)

## B1. Kek / Hamudi: The Greatest Stud UI Tutorial on Roblox (w/ Figma) (gnIKtS3nUqo)

**Facts**
- 61:51, uploaded 2026-06-12, 77.7k views.
- Narrated by **Hamudi** (UI Genesis team), introduced by Kek.
- The Figma file is sold on Kek's Gumroad for **$5**.
- Frame-checked: 13 frames.

**What is built:** a Grow-a-Garden-style stud shop (Figma), with:
- a header and a red exit tab
- a hero product (gem with a description and a Robux price button)
- three "+50 Cash" products
- top teleport buttons: Sell / Base / Shop
- left 70x70 buttons: Shop, Rebirth, Index, Settings
- a "$9,999,999,999" cash counter with a + button
- a "Slow mode: ON" toggle

**Method**
1. **Frame and background.**
   - Frame preset Presentation **1920x1080**.
   - Background picture from ui-resources.com with a **Layer Blur**.
   - Lock it.
2. **Main panel.**
   - Rectangle, black, low opacity.
   - **Stroke 5 px**, later set to **Outside**.
3. **Header with a 3D lip.**
   - Rectangle with a top→bottom green gradient.
   - Ctrl+D; move the copy down with the arrow keys and fill it solid darker green. That is the lip.
   - Outline: duplicate both, **Ctrl+E (flatten)**, move the flat copy to the bottom, remove its fill, then **Stroke 5 px Outside** black. The outline then wraps the face and the lip as one shape.
4. **Exit tab.** Duplicate the header group, make it smaller, and recolour it to a red gradient. Ctrl-click selects a single layer inside a group.
5. **Studs.**
   - Copy the stud PNG from ui-resources.com and paste it as an **image fill**.
   - Fill mode **Tile, 50%** [frame].
   - Blend mode **Overlay**.
   - Tile size is fixed per button so the studs stay square ("a perfect 4x4").
6. **Inner light stroke.** Stroke **4 px Inside**, in a brighter tint of the face colour (bright pink on red, bright green on green).
7. **Text** [frame]:
   - **Montserrat ExtraBold 64**, white.
   - Stroke black, **Outside, 4–5 px**.
   - **Drop Shadow X 0, Y 4, Blur 0, opacity 100%.** That makes 3D text.
   - Smaller text: stroke 2–3, shadow Y 2–3.
   - The cash counter: fill **#00FF09**, stroke 4 Outside, **Join set to Round** (not Sharp).
8. **Icons with outlines.**
   - Figma can't stroke a bitmap.
   - Use the **"Vectorize bitmap"** plugin (Photopea-based) to vectorise the icon.
   - Then Stroke 3 px Outside, and Drop Shadow Y 3, Blur 0, 100%.
   - He admits it's rough; Photopea or Photoshop strokes are better.
9. **Masks.**
   - Duplicate the face shape, Ctrl+G, "Use as mask".
   - Anything dropped into the group (stud texture, sunburst at Overlay, a big faded gem copy) is clipped.
10. **Resizing without distortion.**
    - Switch the Move tool to **Scale (K)** to scale strokes and effects proportionally.
    - Otherwise select the face plus the mask's first layer and **Alt-drag** to resize from both sides.
11. **Spacing.**
    - Hold **Alt** and hover to read the gaps.
    - He evens all paddings to **30 px** around the product grid and uses **24 px** between products.
12. **Left buttons.**
    - **70x70** squares with a sunburst (Overlay) behind the icon.
    - Colours: Shop blue, Rebirth pink-purple, Index green, Settings grey-white.
    - Text **25–28**.
13. **Copying a colour.** Click the empty space of a fill row, Ctrl+C, then paste onto another layer's fill.

**Roblox mapping** [my mapping]
- **Panel:** Frame (black, BackgroundTransparency ≈ 0.4–0.6) + UIStroke (Outer, black, ScaledSize ≈ 5/panel-height).
- **Button lip:**
  - `Lip` Frame (darker colour), offset a few % down, at a lower ZIndex.
  - `Face` Frame + UIGradient (Rotation 90).
  - `Face` UIStroke (Inner, light tint, ~4 px).
  - An `Outline` UIStroke (Outer, black, ~5 px) on a transparent frame covering both (or on the Lip).
- **Studs:** ImageLabel, white stud texture, **ScaleType Tile**, TileSize in offset so studs stay square. Fake Overlay with a white image at ImageTransparency ~0.6–0.8 plus a UIGradient (no blend modes).
- **3D text:** a TextLabel with UIStroke (Contextual), plus a duplicate black TextLabel offset down a few % behind it. Drop Shadow Y4 / blur 0 = a duplicate label.
- **Fonts:** Montserrat ExtraBold exists in Roblox.
- **Masks:** a parent Frame with ClipsDescendants (rectangular only). Rounded clipping needs a CanvasGroup, which Kek avoids. The stud style has square corners, so ClipsDescendants is enough.

**Rule conflicts**
- Stud texture, gem, sunburst and icons come from ui-resources.com / the web. For us: icons, gems and renders come from Codex.
- A stud tile is a tiny repeating pattern. If the owner wants it, a Codex-made white stud tile is the rule-safe route **(?: whether a pattern tile counts as a "generated image"; ask the owner)**.
- The design itself is a template, not the owner's reference.

**Verdict:** **use the technique** (lip + flattened outline + tiled stud overlay + 3D text) for brick or stud buttons. It matches the owner's "brick buttons" preference noted in the ui-builder agent.

## B2. Kek / Hamudi: The Greatest Cartoony UI Tutorial on Roblox (w/ Figma) (z16zs2v-FNI)

**Facts:** 41:54, uploaded 2026-02-26, 101k views. Narrated by Hamudi. Figma file **$5** on Gumroad. Frame-checked: 7 frames.

**What is built:** a cartoony pet inventory with:
- a white panel with a **dashed** blue inner border and a white outline
- a search bar
- gold "legendary" and purple "epic" pet cards (5 per row)
- Equip Best / Delete Mode / Filter buttons
- a blue "INVENTORY!" header with diagonal shines and halftone dots
- a red X button

**Method and values**
1. **Frame:** 1920x1080, dark fill.
2. **Base panel.**
   - White, **corner radius 10**.
   - Stroke **5 px Inside**, blue, Style **Dashed** (stroke settings).
   - Duplicate below as `WhiteOutline`: stroke Outside, white. That is the double border (Figma has one stroke per layer).
3. **Search bar** [frame]:
   - Rectangle **415x65**, white.
   - **Inner Shadow X 0, Y 0, Blur 28.8, Spread 0**, black, opacity set to **30%**.
   - Corner 10.
   - Text "Search..." in **Fredoka One 48**, grey.
   - Padding evened with Alt-hover (9 px top and bottom).
   - Later a grey stroke, Outside.
4. **Pet card** [frame]:
   - **179x217**, corner radius.
   - Gradient gold (top) → dark orange.
   - **Lip:** duplicate, move it down, solid darker.
   - **Outline:** flatten a copy and stroke it: **BlackStroke 3 px Outside**, and **WhiteStroke 6 px Outside** (grey #B3AFAF while working, then white).
   - **Float shadow on the WhiteStroke layer:** Drop Shadow X 0, Y 0, **Blur 12.7, opacity 66%**.
5. **Shines.**
   - Inside a "Group mask" (duplicate the shape, Ctrl+G, Use as mask): two tilted white rectangles at different widths.
   - Blend **Soft Light** ("softer than Overlay").
   - Plus a **halftone** PNG (ui-resources) in Soft Light, kept to the corners and flipped for the opposite corner.
6. **Text:** "Doggy" and "Level 1" in white with a black stroke, plus a pet icon flipped horizontally.
7. **Grid.** Duplicate cards with Ctrl+D; Figma repeats the offset. The card row has **spacing 58** [frame]. Group the rows.
8. **Buttons.**
   - Rectangle, corner 10, top→bottom green gradient (bright → dark).
   - Lip, then a flattened copy with **stroke 3 Outside**.
   - Mask with shines at Overlay, and halftone dots in two opposite corners.
   - Text with a stroke and a 3D duplicate moved down (black fill for a stronger 3D).
   - Recolour by editing the gradient stops (red for Delete Mode, white→grey for Filter).
9. **Exit button:** square, corner 10, red gradient, a **pink inner stroke** on the face (removed from the lip), black outer outline, "X" with a 3D duplicate.
10. **Header:** blue gradient, lip, outline, "INVENTORY!" with a stroke and a 3D copy, Soft Light shines and dots.
11. **Floating panel:** a Drop Shadow on the WhiteOutline (Y 0, larger blur).
12. **Rarity recolour.** Use **Selection colors** on the group to swap the whole gradient set at once (gold → purple).
13. **Inner strokes per rarity:** **4 px Inside**, bright yellow / bright purple / bright green / red. Paste the stroke colour by clicking an empty spot of the stroke row and pressing Ctrl+C / Ctrl+V. That copies the colour but not the weight.
14. **Fix spacing** with the align tool: vertical centre on the selected row.

**Roblox mapping** [my mapping]
- **Panel:** Frame white + UICorner (≈10/height as scale), plus UIStroke Inner blue. **Dashed strokes don't exist in Roblox** (UIStroke has no dash style), so a dashed border must be a 9-slice image (ScaleType Slice). Add a second UIStroke, Outer, white.
- **Search bar inner shadow:** no native inner shadow. Use a 9-slice white "inset" image, or the newer UIShadow if it supports inset (not verified) **(?)**.
- **Card:** Face Frame + UIGradient (Rotation 90, gold) + UICorner; Lip Frame darker below; UIStroke Outer black 3 + UIStroke Outer white 6 (stacked by UIStroke.ZIndex, as in the masterclass); drop shadow = UIShadow or a blurred shadow image.
- **Soft Light shines:** white frames rotated, inside a ClipsDescendants (or CanvasGroup) container, BackgroundTransparency ~0.7–0.85.
- **Font:** Fredoka One exists in Roblox.

**Rule conflicts:** pet icon and halftone from the web or ui-resources; the icon comes from Codex. The design is a template, not the owner's reference.

**Verdict:** **use the technique.**
- The black 3 + white 6 double outline with a soft drop shadow is the classic simulator card.
- Keep in mind the dashed border needs an image.

## B3. Kek: The Roblox Sprite Sheet Tutorial You've Been Waiting For (ihbM-LOUyrM)

**Facts:** 50:15, uploaded 2026-08-30, 15.1k views. Frame-checked: 8 frames. The last ~3 minutes are a song cover over a timelapse (no content).

**Concepts**
- A **sprite sheet** is one static image of frames in a grid. A **flipbook** is the act of playing it in the engine.
- **Roblox's upload limit is 1024x1024**; larger images get downscaled. He says up to ~1.4K "without too much loss" (?): don't rely on it.
- Grid naming "R x C". Frames are read **left→right, then top→bottom** ("zigzag").

**Making a 2x2 sheet (Photoshop)**
- Make a 1024 square, halve it to 512 cells.
- Build a checker guide (cells at 20% / 40% opacity) to place frames.
- Draw a circle squashing over 4 frames, keeping each frame centred in its cell.
- **Hide the guides.**
- **File > Save a Copy** of the whole canvas. Never Quick Export, which trims the empty edges and breaks the grid maths.

**Studio setup** [frame]
- ScreenGui > Frame > ImageLabel `Sprite`: ScaleType **Fit**, background off, plus a **UIAspectRatioConstraint 1** (the label must match the cell's aspect ratio).
- **ImageRectSize = one cell** (512,512). Values at or above the image size do nothing.
- **ImageRectOffset** moves the window: (512,0) frame 2, (0,512) frame 3, (512,512) frame 4.

**The script** [frame], a LocalScript in the ImageLabel:
```lua
local image = script.Parent
local Width, Height, columns, Frames, fps = 512, 512, 2, 4, 12
image.ImageRectSize = Vector2.new(Width, Height)
while 1 do
	for i = 0, Frames - 1 do
		image.ImageRectOffset = Vector2.new((i % columns) * Width, math.floor(i / columns) * Height)
		task.wait(1 / fps)
	end
end
```
Tips from the video:
- To skip a blank last cell: `if i == lastIndex then continue end`. He said "return end"; `continue` is the right Luau keyword [my note].
- Blank cells give a flicker.
- Change ImageTransparency or Rotation on a given frame index for in-engine effects.

**The 3x3 rotating cube**
1. Screenshot a Part (Size 5, CastShadow off, black baseplate, Lighting cleared except Sky), rotating 10° per shot from 0 to 90°, with a white UIStroke guide frame to keep it centred. He uses the Lightshot screenshot tool.
2. In Photoshop: Hue/Saturation (saturation removed) + Levels to greyscale; crop each shot square (Shift + Ctrl+Shift+I to invert the selection and delete the outside).
3. **1024 ÷ 3 isn't whole, so the sheet becomes 1023x1023 with 341x341 cells.**
4. Drop frame 10, since it equals frame 1. Centre each frame in its checker cell.
5. Remove the edge with the Magic Wand, add a stroke, Save a Copy.
6. In Kekite: 9 frames, 3x3, image 1023, cell 341, 24 fps. 90 fps "looks like a Beyblade".
7. Noticed bounce: aligned to the box, not to the cube's natural anchor. Fix per frame if needed.

**Quality limits**
- Each cell is only 341 or 512 px on screen. Scaling the label above the cell's native size blurs it.
- **His fix for big animations:** skip the sheet. Upload each frame as its own ImageLabel (up to 1024 each) and toggle Visible in sequence.

**Plugin "Kekite v1.0"** [frame]: the captions call it "Kit"/"Keit".
- Free; **distributed through the UI Genesis Discord, not the Creator Store page**.
- **Fields:** Image Asset ID, Total Frames, Image Size (W,H), Single Frame Size (W,H), Grid Layout (rows x columns), toggles **Play Only Once / Play Backwards / Ping-Pong** (combinable), Frames Per Second (default **12**), Create Sprite, Reset.
- **What it does:** inserts an ImageLabel with a LocalScript, so it needs the **Script Injection** permission (Manage Plugins).
- Also visible: **Kekui v1.3** (the first pass saw v1.2.2 / v1.2.5).

**Roblox properties:** ImageLabel.ImageRectSize, ImageRectOffset, ScaleType Fit, UIAspectRatioConstraint, task.wait.

**Rule conflicts**
- **Sprite art:** must come from Codex (or be a Studio/Blender render, as in his cube example, which is a capture, not a generated image) **(?: whether renders count; they are not "generated images")**.
- **Kekite:** installing it needs the owner's OK, and it injects scripts. The 8-line script above does the same thing without a plugin.
- **VFX flipbooks:** for ParticleEmitter flipbooks use the emitter's FlipbookLayout (2x2/4x4/8x8) instead; that is the VFX vault's domain.

**Verdict:** **use the method and the script** (no plugin needed). Remember the 1023/341 trick and Save a Copy.

## B4. GFXComet: how to master UIStroke (1ehr_3owDoM) + "the new UIStroke update is actually insane" (ETU8Jp_AH2Y)

**Facts:**
- 12:26, uploaded 2025-10-23, 7.5k views; and 5:56, 2025-10-02, 5.3k views.
- They cover the **"Improved UI Strokes"** Studio beta (File > Beta Features > Improved UI Strokes, restart). The first pass and the masterclass show these properties as standard by 2026.
- Frame-checked: 9 frames.

**New UIStroke properties**
- **StrokeSizingMode:** FixedSize (pixels, no scaling) or **ScaledSize** (relative; thickness under 1).
- **BorderStrokePosition:** Inner / Center / Outer.
- **BorderOffset:** a UDim (Scale, Offset).
- **ZIndex:** for layering several strokes on one object, with no limit.

**Values he uses** [frame unless marked]
- **Fixing a non-scaling BillboardGui UI** (strokes bloat when zoomed out): set every stroke to ScaledSize.
  - outer green panel strokes **0.05**
  - text **0.1–0.15** (?)
  - small blue parts 0.02–0.03 (?)
  - price 0.05–0.065 (?)
- **Inner ring without an extra frame:**
  - a second UIStroke, Color white, **BorderStrokePosition Inner**
  - **StrokeSizingMode ScaledSize, Thickness 0.025**
  - **BorderOffset Scale −0.05** (pulls the ring inward)
  - LineJoinMode Round, ApplyStrokeMode Contextual, ZIndex 1
  - Transparency raised so it's subtle (he said 0.2–0.4 (?))
- **Third stroke (outer ring):** Outer, white, ScaledSize **0.02**, **BorderOffset Scale 0.1** (a ring floating outside).
- **Gradient inside a stroke:** a UIGradient as a child of the UIStroke, Rotation **−90**, Transparency keypoints fading. Stroke colour seen: [37,98,124].
- On buttons he adds a texture last.
- **Limit (from the update video):** strokes don't count in layouts; UIListLayout ignores stroke width.

**Roblox mapping:** these are the native replacements for Kek's Photoshop Inner Shadow (white, Choke 100) rim, and for Comet's own old trick of "a frame inside with its own stroke".

**Rule conflicts:** none; Studio-only. His Quests UI is his design, not our reference.

**Verdict:** **use.**
- ScaledSize strokes with an Inner second stroke and a negative BorderOffset should be the default for every panel and button rim.
- ScaledSize scales with the parent's size. Check thin strokes at VGA, since very small ScaledSize values can vanish **(?)**.

## B5. GFXComet: how to texture your UI in Roblox Studio (9_rTBomzQX4)

**Facts:** 10:32, uploaded 2025-09-24, 12.6k views. Frame-checked: 5 frames.

**Rules he states**
- The texture is **square**: 512x512 (also 256 or 1024).
- **Pure white** on a **transparent** background. If it is black, press Ctrl+I to invert; if coloured, use a Color Overlay in white.
- Export it, then Asset Manager > Import > Copy Asset ID.

**Studio steps** [frame]
1. Inside the panel (`main`), add an `absolute` Folder (keeps it out of the panel's UIListLayout) **(?: the folder's purpose is my reading)**, then an ImageLabel.
2. Set the ImageLabel to fill: AnchorPoint 0.5,0.5, Position 0.5,0.5, Size {1,0},{1,0}.
3. Paste the ID. Set **ScaleType Tile, TileSize {0,100},{0,100}** (scale 0, offset 100) [frame], ResampleMode Default.
   - Tile keeps the pattern size when the frame resizes; Stretch distorts it.
4. **ZIndex 0**, so it sits behind the content.
5. Add a **UIGradient**:
   - Color: a darker shade of the panel colour, "just visible enough".
   - **Transparency:** open the curve editor and add keypoints so the texture fades out across the panel (rotation about 45 tested) [frame: a curve with envelope].
6. Copy the same ImageLabel into buttons with **TileSize 50** for a finer pattern.

**Roblox properties:** ImageLabel.ScaleType = Tile, TileSize (UDim2, offset), ZIndex, UIGradient.Color / Transparency / Rotation.

**Rule conflicts:** the checker and noise textures are from his store. For us the texture tile comes from Codex (white, square), or from the owner's approved texture set. It is still white, tinted by UIGradient.

**Verdict:** **use.** It matches Kek's white-greyscale rule and the masterclass Tile mode. Note it as the standard way to put a pattern on a panel.

## B6. GFXComet: Intro to the Box Model (vh32yPvwYLI) + Card Layout with the Box Model, Part 2 (AQ0qCja3McM)

**Facts:**
- 7:32, 2025-04-06, 2.2k views.
- 13:41, 2025-04-09, 2.9k views. Part 2 says it is a Design Academy video, but it is public on YouTube.
- Frame-checked: 6 frames.

**Idea:** the web "box model" (margin, border, padding, content). Every UI piece is a box inside a box, and the layout objects position the content, not hand placement. That is what makes it responsive.

**His marketplace card hierarchy** [frame]
- `Template` (TextButton or ImageButton) > `Main` (Frame) > UICorner, UIGradient, `Content` (Frame)
  - `Content` > UIListLayout, UIPadding, `Color`, `Frame`, `Info`
    - `Info` > **UIListLayout (FillDirection Horizontal, Padding {0.05,0}, SortOrder LayoutOrder, Wraps off)**, `Icon`, `Text` (vertical list for the two text lines), `Favorite`
- Plus `Glow`.
- The header uses Size **X {1,0}**, with a horizontal list aligned centre; padding or **HorizontalFlex SpaceBetween / SpaceAround** spreads the items, and UIPadding Left/Right **0.1** insets them.

**Card from scratch (Part 2)**
1. Canvas frame (anchor 0.5, fit, background off, scale), then the card Frame.
2. Three containers, each with **Size X {1,0}** (fill the width) and a set height:
   - `ImageContainer`: Y about 0.6 of the card, **AnchorPoint Y 0** at the top
   - `TextContainer`: Y about 80 px, then converted
   - `ButtonContainer`: **AnchorPoint Y 1** at the bottom
   - Temporary colours (red, blue, orange at 0.8–0.9 transparency) make the boxes visible.
3. A vertical UIListLayout on the card stacks the three.
4. **Image:**
   - a Frame inside ImageContainer, fitted, grey, UICorner **0.075**, UIAspectRatioConstraint (locked)
   - the container's UIListLayout is centred
   - container UIPadding **Top 0.05, Bottom 0.05**
5. **Text:**
   - two TextLabels, Size X {1,0}, TextScaled on, TextXAlignment Left, AnchorPoint 0.5
   - **UIPadding Left 0.05** on the text
   - vertical list, VerticalAlignment Center
   - the second line is the description
6. **Button:** a green Frame, bigger UICorner, **UIPadding Left 0.05** so it lines up with the text.
7. **Card-level spacing:**
   - on the card: **UIPadding {0.05,0} Left and Right** [frame], optional Top 0.1
   - the card's UIListLayout **VerticalFlex SpaceBetween** keeps the button pinned to the bottom when the card is resized
8. **Row of cards:** the Canvas gets a horizontal UIListLayout, with **HorizontalFlex SpaceAround / SpaceBetween**, or VerticalFlex Fill, to spread the duplicates.

The plugin seen in his Studio is **UI Tools v2.6** (Transform Scale/Offset, Anchor, Quick Actions: Remove Background, Fit Parent, Fast Scale with Relative Units / UIScale).

**Roblox properties:** UIListLayout (FillDirection, HorizontalAlignment / VerticalAlignment, Padding, **HorizontalFlex / VerticalFlex**), UIPadding, UIAspectRatioConstraint, AnchorPoint, UDim2 Size {1,0}.

**Conflicts**
- **Kek** says "avoid UIPadding, it breaks animations; lay out properly instead", and "wrap each list item in a placeholder frame so it can still be animated".
- Comet uses UIPadding everywhere. See section D for how to reconcile them.
- No image-rule conflict; all native.

**Verdict:** **use** for data-driven UI (shops, inventories, leaderboards) where cards are cloned from a template by script. Keep Kek's static-positioning approach for hand-matched 1:1 reference panels.

---

# C. Ten more GFXComet videos for game UI (helper-agent study, merged)

Picked for shops, HUDs, buttons, inventories and popups. None of them was covered by the first pass, which only listed titles. Per-video frame-check status is at the end of this section.


Sources: YouTube @gfxcomet. Captions read in full for all 10. Videos downloaded at 720p to `dl3/`. Frames are in `frames/<id>/` (`t<sec>.jpg` is the full frame, `p<sec>.png` the panel crop, `h*.png` the side-by-side stacks).
Marks: **[frame]** = read off a video frame. **(?)** = from the captions only, or unclear on screen.

### Top lessons from these 10

- **One pipeline every time.** He designs the whole UI in Photoshop at 1920x1080, then exports only what Studio cannot draw (textures, glows, rings, angled shapes, icons). He rebuilds every rectangle, corner, stroke, gradient and text with native Studio objects. Plain rounded frames are never exported. For us, the Photoshop design step is replaced by the owner's reference, and every exported image is replaced by a Codex image.
- **Export every image asset pure white, then tint it in Studio** with `ImageColor3`, or a `UIGradient` on the ImageLabel. Glows, rings, textures, button shapes, scroll-bar caps and icons all follow this. One white asset then covers every colour variant and can be animated. Seen on frames in 6 of the videos.
- **Fixed scaffold:** ScreenGui > `Canvas` (Frame, Anchor 0.5/0.5, Pos 0.5/0.5, Size {1,0},{1,0}, background off) **[frame]** > `Main` (or a sized container) > layers. Every layer that fills its parent uses "fit": Anchor 0.5, Pos 0.5, Size {1,0},{1,0} **[frame]**. He authors sizes in offset pixels copied from Photoshop (720x330, 520x610, 557x201...), then converts everything to Scale at the end with his plugin.
- **The 3-layer chunky button** (popup and anime button): a `Backings` frame (Shadow ImageLabel, black, plus a Color ImageLabel) under `Main` (white shape image + UIGradient), then Texture (black), Shine (white + gradient) and Ring (white stroke image) stacked on top. Glow is a sibling at a lower ZIndex. There is one `UIAspectRatioConstraint` on the button container (2.771, FitWithinMaxSize, Width) **[frame]**.
- **Double-stroke panel border with no images:** Main has a UIStroke (black, Thickness 5, Transparency 0.15, Round) **[frame]**. Inside it sit one or two transparent "Stroke" frames, each with UICorner, a UIStroke (white, Thickness 3) and a **UIGradient on the stroke** (Rotation 90) for a two-tone inner ring **[frame]**.
- **Layout lives in UIListLayout and flex**, not hand placement. Buttons row: Horizontal, Center, Padding {0.025,0}, AutomaticSize Y **[frame]**. Avatar row: Horizontal, `HorizontalFlex = SpaceEvenly`, VerticalAlignment Center **[frame]**. Tab content: `SpaceBetween` (?).
- **Photoshop opacity becomes Roblox transparency as 1 minus opacity:** 35 % opacity = Transparency 0.65, and 95 % fill = BackgroundTransparency 0.05 **[frame]**.
- **Custom scroll bars** come from the ScrollingFrame's `TopImage` / `MidImage` / `BottomImage` (white or pre-coloured). The default caps are grey, so `ScrollBarImageColor3` can never reach pure white until you replace all three images **[frame]**.

---

#### 1. How I Setup My UI in Roblox Studio (2025) (HfUvFbCxuuE)
- **Uploaded** 2025-04-03 · 7:44 · 10,134 views. **Frame-checked.**
- **What:** a short walkthrough of his standard hierarchy, using a dark "command bar" UI (search field, actions, recent list) as the example.
- **Method:**
  1. ScreenGui `Command` > `Canvas` Frame: AnchorPoint 0.5,0.5; Size {1,0},{1,0}; Position 0.5,0.5 **[frame]**. Why: the UI is never sized against the bare ScreenGui, and a full-screen background image (fit + ZIndex) can be dropped in at any time.
  2. `CanvasGroup` holds the window, so the `Top` bar is clipped by the rounded corner. Children: UICorner, UIListLayout (FillDirection Vertical, HorizontalAlignment Left, VerticalAlignment Top, SortOrder LayoutOrder, Wraps off) **[frame]**, **UIScale** **[frame]**, UIStroke, `Main`, `Top`.
  3. `Top`: Size {1,0},{0.183,0}, **SizeConstraint RelativeXX** **[frame]**. Its height follows the width, so the bar keeps its proportion.
  4. `Main` > UICorner, UIGradient, UIListLayout > `Layout` (UIListLayout) > `Actions` (UIListLayout) > `Tab` (ImageButton) > UIListLayout, UIPadding, `Template`, `Text` (UIListLayout, UIPadding, `Icon`) **[frame]**. Duplicating a tab makes the whole window grow (responsive).
  5. Icons are exported pure white and tinted: Icon ImageColor3 255,255,255, ScaleType Stretch, SizeConstraint RelativeYY **[frame]**.
  6. Tabs start as Frames and are converted to buttons with the **Reclass** plugin. Icon and text inside a tab are spaced by a UIListLayout set to space-between (?).
- **Properties:** CanvasGroup, UIScale, UIListLayout, SizeConstraint (RelativeXX / RelativeYY), ImageColor3.
- **Scripts:** none.
- **Description links:** gfxcomet.com/unlimited (paid lifetime bundle), /category/packs (icon packs), /academy (paid tutorials), /product/preview (free bundle). The middle of the video is an ad for his UI kits.
- **Rule conflicts:**
  - (c) The Reclass plugin needs the owner's OK; changing ClassName by hand or by script does the same job.
  - (d) He uses a **CanvasGroup** for clipping and **UIPadding** inside the tabs. Kek avoids both. He also puts a UIScale in the window rather than one UIAspectRatioConstraint on the container.
- **Verdict: use** (scaffold only). The Canvas wrapper, the RelativeXX bar and white icons are cheap and sound. The CanvasGroup is an optional choice, not a rule.
- **How we would use it:** start every build with Canvas > Main, use SizeConstraint RelativeXX for bars that must keep their shape, and keep all icons white plus ImageColor3. Clip the top bar Kek's way, not with a CanvasGroup.

#### 2. Design a Popup UI that INCREASES your game's revenue (i-4_CxHkW2Y)
- **Uploaded** 2025-03-24 · 26:13 · 4,563 views. **Frame-checked** (Studio half; the Photoshop values are from captions).
- **What:** a white "Are you sure?" confirm popup with a dotted texture, a striped ring, a green glow, Cancel (neutral) and Accept (green, textured, shine), and a pink close button. UX point: make Cancel neutral rather than red, so it does not compete with the positive action.
- **Photoshop values** (all (?) from captions):
  - Frame: rectangle, corner 30, white fill at 90 %. Glow #5FF3AC brushed along the bottom in a clipped layer.
  - Stroke: black, size 3-5, opacity 35 %. Ring: a dashed "racing line" stroke, colour #CAD2DB.
  - Dot texture clipped in at 10 % opacity, below the glow.
  - Title font Dela Gothic One ("Duke of One"), black or dark grey.
  - Buttons: base + black copy shifted down (shadow) + a larger "stroke frame". Shine is a rotated white rectangle with Gaussian blur.
  - Close: 50x50, corner 15, gradient #F2779D → #FB9599, black stroke size 2 at 65 %.
- **Export method:** copy the layer out → Ctrl+click the frame shape → marquee → Select Inverse → Delete. This trims the texture or glow to the frame. Make it white (Ctrl+I, or Hue/Sat lightness up), then quick-export the layer, not the canvas.
- **Studio steps:**
  1. Canvas (fit, background off, Scale) **[frame]**.
  2. `Main` Frame: Size {0,720},{0,330}, Anchor 0.5, SizeConstraint RelativeXY **[frame]**.
  3. UICorner {0.1,0} **[frame]**. UIGradient (white, unused), BackgroundTransparency 0.1 (?).
  4. UIStroke: ApplyStrokeMode Contextual, Color 0,0,0, LineJoinMode Round, Thickness 3, Transparency 0.65 **[frame]**.
  5. Texture ImageLabel: fit {1,0},{1,0}, ImageColor3 0,0,0 **[frame]**, ImageTransparency 0.85 (?).
  6. Glow ImageLabel (fit). Ring ImageLabel 704x314 offset (?), tinted.
  7. Close 50x50 plus a CloseGlow image.
  8. Buttons: `Cancel` / `Accept` (ImageButton) > UIAspectRatioConstraint, `Backing` (fit {1,0},{1,0}), `Color`, `Contents`, `Main` **[frame]**.
  9. `Buttons` row Frame: AnchorPoint 0.5, **AutomaticSize Y**, BackgroundTransparency 1, then UIListLayout Horizontal, HorizontalAlignment Center, **Padding {0.025,0}** **[frame]**.
  10. Text block: a full-width Frame with a vertical UIListLayout holding two TextLabels, plus UIPadding 0.05 / 0.1 (?). RichText is used for the coloured "final" / item name (seen on the final frame).
  11. Last step: a `Contents` Frame (Pos 0.5, Size {1,0},{1,0}) with a vertical UIListLayout (Center/Center, padding ~0.05) **[frame]**. It stacks Text above Buttons, so spacing is controlled in one place.
- **Hierarchy (final) [frame]:** Frame > UICorner, UIStroke, Contents (UIListLayout, Buttons, Frame[text]), Close, CloseGlow, Glow, Ring, Texture.
- **Scripts:** none. He also previews a dark theme by recolouring.
- **Description links:** same store links as video 1. The popup file is sold or bundled at gfxcomet.com (bundle "over $400 value").
- **Rule conflicts:**
  - (a) The dot texture "grabbed off Google", plus the glow, ring and shine raster images → **replace with Codex images; Photoshop only to edit/clean them** (cut to shape, whiten).
  - (b) The white/green/pink palette and fonts are his freestyle choice, not a style to copy.
  - (c) He uses the UI Tools plugin on screen (v2.6: Fit Parent, Remove Background, Fast Scale with Relative Units / with UIScale) **[frame]**. It needs the owner's OK.
  - (d) He uses **UIPadding** on the text block and **a UIAspectRatioConstraint on each button** instead of one on the container.
- **Verdict: use.** This is the most complete build of the ten. The Contents + UIListLayout idea and the 3-layer button anatomy carry straight over to our reward and confirm popups.
- **How we would use it:** for any confirm or purchase popup, copy the hierarchy (Main > Contents[list] > Text + Buttons row with AutomaticSize Y), the stroke-transparency maths, and the "white raster + tint" layers. Every value comes from the owner's reference.

#### 3. How To Make A Minimal Store UI In Roblox Studio (du3HL3zp_sw)
- **Uploaded** 2024-07-03 · 23:10 · 3,020 views. **Frame-checked.**
- **What:** a clean white store panel: title "Store" with a subtitle, pill tabs (All / Gamepasses / Currency), a soft colour-blob gradient in the corner, and a scrolling list of item rows (icon, name, description, green gradient price pill with a glow).
- **Photoshop:** corner ~20+. Title 26-28 pt, subtitle 20 pt (?). The colour blob is four blurred ellipses (blue, orange, purple, green) at 55 % opacity (?). The only exports are the blob gradient and the button glow.
- **Studio steps:**
  1. `Main` 543x632 offset (?), white, UICorner.
  2. UIStroke: Contextual, Round, Thickness 2 **[frame]**, then a bluish colour (?).
  3. Title TextLabel: TextScaled, **Source Sans Pro Semi Bold**, black **[frame]**. Subtitle: Source Sans Pro Regular, TextColor3 68,68,68 (#444444) **[frame]**.
  4. Tabs: a `List` Frame with a UIListLayout set to Horizontal, padding ~0.12 (?).
     - Each tab is an **outer sizing Frame `All`** (82x33, BackgroundTransparency 1, AnchorPoint 0.5) holding an **inner styled Frame `All`** (fit). The inner frame has a UICorner {1,0} (pill) and a UIStroke (Contextual, black, Round, Thickness 2) **[frame]**.
     - The active tab is filled; inactive tabs are transparent with a lighter stroke.
  5. `Gradient` ImageLabel (the colour blob), fit, placed under the content.
  6. `ScrollingFrame` (Anchor 0.5, BackgroundTransparency 1) **[frame]** > UIListLayout + **UIPadding: Left 0.005, Right 0.005, Top 0.005, Bottom 0** **[frame]**.
  7. `Template` 446x67 > **UIAspectRatioConstraint** > `Main` (**its own UIAspectRatioConstraint**, UICorner 0.2 (?), light UIStroke) > `Icon`, two TextLabels, `Purchase` (ImageButton).
  8. Purchase: 91x32, UICorner {1,0} **[frame]**, UIGradient with 2 greens, a `Main` frame and a `Shadow` ImageLabel. Shadow: glow 135x80, background off, ZIndex 0, nudged down ~4-5 px (?), AnchorPoint 0.5 **[frame]**.
  9. Duplicate the template ×5. Convert everything to Scale with the plugin ("UI Tools v2.2" visible) **[frame]**.
- **Scripts:** none.
- **Description links:**
  - Free tutorial file: gfxcomet.gumroad.com/l/store.
  - Paid lifetime bundle: /l/unlimited.
  - Free starter pack: /l/starter.
  - Paid **Vector Icon Pack** (/l/vector), whose battery icon is used here.
  - Discord, X, TikTok, Instagram.
- **Rule conflicts:**
  - (a) The battery icon comes from his paid Vector pack, and the blob gradient and glow are Photoshop-painted → **replace with Codex images; Photoshop only to edit/clean**.
  - (b) The minimal style is freestyle.
  - (c) The Reclass ("convert button") and UI Tools plugins need the owner's OK.
  - (d) **UIPadding** on the ScrollingFrame, and **two nested UIAspectRatioConstraints** (Template and Main). Kek uses one ratio constraint on the container.
- **Verdict: try.** The "outer sizing frame + inner styled frame" tab and the pill price button are useful. The double ARC and the eyeballed sizes are weaker than Kek's single-ratio method.
- **How we would use it:** pill tabs (UICorner {1,0} + 2 px stroke, an active fill state), and item rows built as a duplicated `Template` in a ScrollingFrame with a UIListLayout. Keep Kek's single container ratio and replace the UIPadding with layout padding or an inset frame.

#### 4. How to Design An Anime Inventory in Roblox Studio (Free Preview) (kZe00KkAxjA)
- **Uploaded** 2025-01-22 · 16:40 · 3,980 views. **Frame-checked lightly** (3 frames: it is all Photoshop). No Studio part; the preview stops before the import.
- **What:** a teaser for a paid premium tutorial. It shows the Photoshop design of a dark inventory: orange-stroked panel, red round close button, top tab bar, a divider, a faded checker texture, green skewed "Buy All" / "Equip" buttons, a "Companion" preview panel and card grid guides **[frame]**.
- **Photoshop values** (all (?)):
  - Canvas 1920x1080 at 300 dpi; panel corner 25 → 30. Close button is an ellipse with a gradient, about 70 px, using the Dela Gothic One font.
  - Top tab corner 20. Buy button is a rectangle skewed ~15° with a 2 px stroke. Card frames ~150 px square.
  - He uses 1 px guide lines (on their own layer, fill 25 %) to align the card grid **[frame]**.
- **Studio steps:** none shown. The "cool fading effect" in Studio is only in the paid version.
- **Description links:** free preview bundle; unlimited bundle (paid); Design Academy (paid, gfxcomet.com/category/tutorials).
- **Rule conflicts:**
  - (a) The checker texture is from Google and the button art is drawn in Photoshop → replace with Codex images, Photoshop only to edit.
  - (b) The look is freestyle.
  - Buying the full tutorial would be a purchase, so it needs the owner.
- **Verdict: skip.** It is a sales preview with no Studio values. The only takeaway is the guide-line habit for the card grid.
- **How we would use it:** nothing beyond laying 1 px guides over the owner's reference when measuring card gaps.

#### 5. How to Design an Anime Balance UI in Roblox Studio (cdsHKEPogFs)
- **Uploaded** 2025-03-05 · 25:16 · 2,425 views. **Frame-checked.**
- **What:** a dark-green wallet panel. It has "Hello, gfxcomet" (RichText, coloured name), a Balance box ($7,500 with a green glow), a Quick Transfer row of 6 circular avatar slots, and orange "Receive Money" / green "Send Money" buttons. It reuses the Main frame from his earlier anime popup.
- **Photoshop:** panel corner ~35, colour #0E0E0F (?). Balance box corner 25. Font "Foka" (?). Text stroke black 2 px at 35 %. Checker texture from Google, erased to a fade. Panel 520x610.
- **Export:** Hue/Saturation (Ctrl+U) with saturation down and lightness up turns each glow and texture white. Trim to the shape with the Ctrl+click → inverse → delete method. Rectangles, circles and text are rebuilt natively.
- **Studio steps:**
  1. Canvas (scale fit, Anchor 0.5, background off).
  2. `Main` 520x610. UICorner **{0.1,0} scale, not offset** **[frame]** (scale keeps the rounding proportional).
  3. Main UIGradient: **Rotation -90, Transparency 0.1** **[frame]**, two dark colours (?).
  4. Main UIStroke: **Color 0,0,0, Thickness 5, Transparency 0.15, LineJoinMode Round, Contextual** **[frame]**.
  5. Inner ring frames: a transparent frame (named `Main`, later `Stroke`) with a UICorner and a **UIStroke white, Thickness 3, Transparency 0** **[frame]**. A **UIGradient inside the UIStroke** (Rotation 90, green → darker green) **[frame]**. A second Stroke frame repeats this with one colour, darker at the bottom.
  6. Texture ImageLabel (fit, **ImageColor3 0,0,0**) **[frame]** and Glow ImageLabel tinted green.
  7. Close and buttons are copied from the popup file. The button stroke gradient is pasted onto `Send`.
  8. `Balance` Frame 438x151 (?), **UICorner {0.2,0}** **[frame]**, UIStroke size 2 at Transparency 0.35 (?), a `balance_glow` image tinted green, and a "$" + amount TextLabel.
  9. Quick Transfer: a wrapper Frame with a UIListLayout set to **FillDirection Horizontal, HorizontalAlignment Left, HorizontalFlex SpaceEvenly, VerticalAlignment Center** **[frame]**. Six child frames, each **Size {0,60},{0,60}** **[frame]** with a UICorner {1,0} (circle) and a UIStroke 2 at 0.35 (?). He says "space even… space between" while choosing; SpaceEvenly is what the frame shows.
- **Hierarchy [frame]:** ScreenGui > Canvas > Main > UICorner, UIGradient, UIStroke, Balance(UICorner…), Frame(UIListLayout + 6 Frames), Stroke, Receive, Close, Send, Glow, ImageLabel, Texture.
- **Asset names seen [frame]:** ring_glow, main_texture, balance_glow.
- **Scripts:** none.
- **Description links:** unlimited bundle, icon packs, free preview bundle, Design Academy, store.
- **Rule conflicts:**
  - (a) The checker texture from Google and all the glows → Codex images, Photoshop only to whiten and trim.
  - (b) The colours are freestyle.
  - (c) UI Tools plugin visible.
  - (d) No UIPadding or CanvasGroup here, so it fits Kek.
- **Verdict: use.** The stroke-plus-gradient-on-stroke double border, scale-based corners and the flex avatar row are exactly the kind of native detail our 1:1 copies need.
- **How we would use it:** for any reference with an inner light ring, add an inner transparent frame with a UIStroke and a UIGradient on that stroke. Use HorizontalFlex SpaceEvenly for evenly spaced slot rows instead of hand-placed padding.

#### 6. How to Design an Anime Button UI in Roblox Studio (apT3HmsHxy4)
- **Uploaded** 2025-02-19 · 23:18 · 13,400 views. **Frame-checked.**
- **What:** a slanted (parallelogram) purple anime button with a glow, checker texture, diagonal shine, inner ring and offset shadow/colour backings.
- **Photoshop:** rectangle with corner 5, Ctrl+T, then each top corner is dragged with Ctrl+Shift to ~13° for the angled sides (?). Gradient overlay at about the 1-2 o'clock angle. Ring is a stroke copy, size 5 → 3, dark purple. Checker texture clipped in and erased (opacity 60 / flow 40). Glow is a blurred copy at 50 %. Shine is two white bars, rotated, Overlay at ~30 %.
- **Export:** set the gradient overlay to white, then export separately the `button_main` shape, ring, shine (trimmed to the ring), texture (inverted, trimmed, contracted 5 px), glow, shadow backing and colour backing, all white.
- **Studio steps:**
  1. Canvas (fit), then `Button` Frame **557x201** offset, Anchor 0.5 (?), red at 0.9 transparency while building.
  2. `Backings` (fit, background off):
     - `Color` ImageLabel, fit {1,0},{1,0}, **ImageColor3 127,58,214 (#7F3AD6)** **[frame]**.
     - `Shadow` ImageLabel, fit {1,0},{1,0} as seen **[frame]**. He states 551x193 (?), black.
  3. `Main` Frame 550x170 (?), centred > `Main` ImageLabel (white shape) + **UIGradient**: 2 purples, rotation ending around -65 (typed live; a frame shows "-7…" mid-entry) **[frame]**.
  4. Inside Main: `Texture` (fit, black) and `Main`/Shine (white) with a **UIGradient #621CCB (98,28,203)** to a lighter purple **[frame]**. `Ring` ImageLabel **{0,517},{0,141}**, ImageColor3 white, then tinted **[frame]**.
  5. `Glow` ImageLabel: a sibling of Backings/Main under Button, **{0,768},{0,~410}** (frame shows 768 x 100 mid-typing) **[frame]**, tinted purple, layered behind.
  6. Scale everything, then add **one `UIAspectRatioConstraint` on `Button`: AspectRatio 2.771, AspectType FitWithinMaxSize, DominantAxis Width** **[frame]**. Convert Button to a button class (Reclass).
- **Hierarchy [frame]:** Canvas > Button > UIAspectRatioConstraint, Backings(Color, Shadow), Main(Main+UIGradient, Texture, Shine+UIGradient, Ring), Glow.
- **Scripts:** none.
- **Description links:** unlimited bundle, icon packs, free preview, Design Academy.
- **Rule conflicts:**
  - (a) The checker texture "on Google" plus the Photoshop-drawn shapes, glow and shine → **Codex images, Photoshop only to edit/clean and whiten**.
  - (b) The purple look is freestyle.
  - (c) The UI Tools and Reclass plugins need the owner's OK.
  - (d) **Matches Kek**: a single UIAspectRatioConstraint on the container, with no UIPadding or CanvasGroup.
- **Verdict: use.** This is the clearest recipe for a non-rectangular brick or anime button made from white raster layers, all recolourable in Studio.
- **How we would use it:** when a reference button has angled sides or a texture, have Codex make the white shape, ring, texture, shine and glow layers. Stack them in this order, tint with ImageColor3 / UIGradient, and lock the container with one ARC (ratio = width/height of the reference).

#### 7. How To Make Custom Scroll Bars in Roblox Studio (DU5Xx-GqK5o)
- **Uploaded** 2024-11-11 · 13:16 · 4,339 views. **Frame-checked.**
- **What:** replacing the default ScrollingFrame bar with custom gold top/mid/bottom images in his "Units" inventory, plus a separate gold-stroked background track frame.
- **Key facts [frame]:**
  - A ScrollingFrame has `TopImage`, `MidImage` and `BottomImage`. The defaults are grey (`…textures/ui/Scroll/scroll-top.png`), so ScrollBarImageColor3 255,255,255 still looks grey. Replacing them with white images gives the full colour range; pre-coloured or gradient art is also possible, because the gradient lives in the image.
  - Units `Container` ScrollingFrame: custom Top/Mid/Bottom image IDs, **ScrollBarImageColor3 30,146,255**, **ScrollBarThickness 15**, **VerticalScrollBarInset Always**, VerticalScrollBarPosition Right, CanvasSize {0,0},{1,0}, AutomaticCanvasSize None, ElasticBehavior WhenScrollable, ScrollingDirection XY, **ClipsDescendants on**. Size scale {0.683,0},{0.525,0}. Children: UIGridLayout + UIPadding + Template ×N.
  - The default comparison frame has thickness 12 and inset None.
- **Photoshop:** a 100x800 file. The art is cut into a top cap (the top part placed at the bottom of its canvas), a flipped copy as the bottom cap, and a middle strip that stretches. He exports with File > Export so the canvas is not cropped (?).
- **Background track:** a separate Frame `ScrollBG` behind the bar. The ScrollingFrame has ZIndex 2 (?) so it sits on top. ScrollBG has UICorner, UIGradient and a UIStroke whose UIGradient is gold **#FF710B**, Rotation -90 **[frame]**.
- **Scripts:** none.
- **Description links:** free preview bundle, unlimited bundle, tutorials, store. He also mentions Photopea as a free Photoshop alternative.
- **Rule conflicts:**
  - (a) The bar art is hand-drawn in Photoshop → **Codex makes the top/mid/bottom art; Photoshop only cuts it into 3 slices**.
  - (b) The gold style is freestyle.
  - (c) A UI Tools plugin is used for the anchor.
  - (d) **UIPadding** inside the Container.
- **Verdict: use** (for any reference with a styled scroll bar). Small, precise and native.
- **How we would use it:** match a reference scroll bar with 3 slices (white if it is a flat colour, then ScrollBarImageColor3; coloured if it has a gradient). Set the thickness to the reference and VerticalScrollBarInset Always so cards do not sit under the bar, and add a track frame behind it at a lower ZIndex.

#### 8. Design An Ability Toolbar UI in Roblox Studio (8lu7GJ-pISw)
- **Uploaded** 2024-10-14 · 12:26 · 5,208 views. **Frame-checked.**
- **What:** a Valorant-style bottom ability bar. It has 4 slots, each with a white icon, a curved decorative border line, a diamond "dot" and a charge bar. Inactive slots are dimmed.
- **Photoshop:** the curved border is drawn with a pen stroke 2 px (fill 70 %), then mirrored. The diamond is an 8 px square rotated 45°. The icons are placeholders cut from the reference ("only as an example"). Each asset is exported white, with a prefix_name: icon_shield, icon_attack, ability_dot, ability_border, ability_bar **[frame]**. Icons go on a 92x92 canvas.
- **Studio steps:**
  1. ScreenGui `Toolbar` > Canvas (fit, background off, Scale).
  2. `Bottom` Frame: **Position {0.5,0},{1,0}, AnchorPoint 0.5,1 (?), Size {1,0},{0.093,0}, SizeConstraint RelativeXX** **[frame]**. This makes a full-width strip whose height follows the screen width.
  3. A centred inner `Frame` **{0.418,0},{0.733,0}** **[frame]** > UIListLayout **Horizontal, HorizontalAlignment Center, Padding 0** **[frame]**.
  4. `Template` **{0.212,0},{1,0}** **[frame]**, later converted to an ImageButton:
     - `Icon` 92x92.
     - `Main`/Border 164x30 (?), which holds `Bar` 136x20 (?) and `Dot` (~14 px, with a UIAspectRatioConstraint). Dot ImageColor3 white, ScaleType Stretch **[frame]**.
  5. Duplicate to 4 and centre them. Drop the border to ImageTransparency ~0.5. Dim inactive slots; tint active bars.
- **Scripts:** none (no charge logic).
- **Description links:** free preview, unlimited bundle, store.
- **Rule conflicts:**
  - (a) The icons are cut from Valorant's reference as placeholders. That is copyrighted art and **must be a Codex image**. The border line and diamond are also images → Codex (or rebuild the diamond as a rotated Frame).
  - (b) Freestyle.
  - (c) UI Tools plugin visible.
  - (d) A **UIAspectRatioConstraint on the small Dot**, a per-element ratio (Kek uses one on the container).
- **Verdict: try.** The RelativeXX bottom strip and the template-in-list structure are good. The art is placeholder and there is no charge or cooldown logic.
- **How we would use it:** HUD hotbars: a bottom strip with SizeConstraint RelativeXX, a centred list frame with a scale Template, then active/inactive states through ImageTransparency and tint. The cooldown fill is ours to script.

#### 9. How to Design a Cartoon Health UI in Roblox Studio (full tutorial) (KAPWFKsWbKA)
- **Uploaded** 2025-08-18 · 20:57 · 2,520 views. **Frame-checked.**
- **What:** a Brawl Stars-style health/trophy plate: a skewed orange bar with a darker lower half, a blue shield "tier" badge with bevel, a trophy icon and "315" in white stroked text. It ends as a BillboardGui over a character's head.
- **Photoshop:** rectangle with corner 10, skewed 4° on each side. The lower half is a clipped darker band at 35 %. The badge is a pen shape with bevel and emboss (chisel hard → soft, 90°, overlay). A drop shadow is added for depth. The trophy is from his Vector icon pack. To make the bevelled badge white but keep its shading, he uses a Levels adjustment with the highlights pushed up.
- **Studio steps:**
  1. ScreenGui `Cartoon Health` > Canvas (fit) > `main`: 586x225 → **{0.305,0},{0.208,0}** after scaling **[frame]**.
  2. `badge` Frame 186x211 (?) > `main` ImageLabel (fit {1,0},{1,0}, white, tinted or with a UIGradient) **[frame]**, a `level` image 126x74 (?) with two TextLabels rotated ~18° (?), and a `shadow` image 187x211, black, behind it.
  3. `health` Frame 395x135 (?) > `base` ImageLabel (tinted) > `bar` ImageLabel (fit, tinted orange) **[frame]**. A `shadow` image goes behind.
  4. `contents` Frame (fit) > **UIListLayout** (Horizontal, Center), a **UIPadding (all 0)** **[frame]**, an `icon` ImageLabel, and a TextLabel (TextScaled, white).
  5. Text UIStroke: **Contextual, Color 0,0,0, LineJoinMode Round, Thickness 3, Transparency 0** **[frame]**.
  6. Scale everything. Copy `main` into a **BillboardGui on the Head: Size {5,0},{2.5,0}, StudsOffset 0,2.5,0, ClipsDescendants on** **[frame]**, with main at {1,0},{1,0} **[frame]**.
- **Scripts:** none. The bar is not wired to Humanoid.Health.
- **Description links:** free preview, unlimited bundle, icon packs, academy, store. The background screenshot was "grabbed off somewhere".
- **Rule conflicts:**
  - (a) The trophy icon (from his paid Vector pack), the badge and bar art, and the Google background → **Codex images; Photoshop only to whiten (Levels) and trim**.
  - (b) The Brawl Stars look is a reference copy for him. For us, only the owner's reference counts.
  - (c) UI Tools plugin.
  - (d) **UIPadding** in contents, though it is empty (0) and could be deleted.
- **Verdict: try.** The ScreenGui → BillboardGui transfer and the base/bar nesting are useful for overhead health. The bar fill still needs a script, using Size X scale or a UIGradient offset.
- **How we would use it:** for overhead health or name plates, build in a ScreenGui at {1,0},{1,0}, then move `main` into a BillboardGui sized in studs (5 x 2.5, offset 2.5) and drive `bar` Size.X from health in a client script.

#### 10. How To Add Effects To UI In Roblox Studio (p_T0V9Lg2Ns)
- **Uploaded** 2024-04-07 · 11:27 · **140,219 views** (his most viewed here). **Frame-checked.**
- **What:** three "effects" on a dark game-pass card: a pattern texture, a soft glow behind the icon, and a multi-stop UIGradient on the ring.
- **Photoshop:**
  - The rectangle is **789x294, fill 95 %** **[frame]**, corner 25. The checker pattern is from Google ("pattern-26399_1280" layer **[frame]**), clipped in and erased.
  - Glow brush settings: hardness 0, opacity 25, flow 39 (?).
  - Assets are named with a prefix, e.g. `UI_Ring`. The asset in Studio is `ui_gpGlowWhite` **[frame]**.
- **Studio steps:**
  1. Save the place first (the Asset Manager needs it).
  2. Canvas, then `Main` 789x294, UICorner scale ~0.125 (he tries 0.15 then settles on 0.125), BackgroundTransparency **0.05** (= 95 % fill).
  3. `Ring` ImageLabel **{0,769},{0,271}**, white **[frame]**. It doubles as a check that the UICorner matches the ring.
  4. `Texture` ImageLabel, fit, **ImageColor3 1,25,26 (#01191A)** **[frame]**.
  5. `Gamepass` icon (square). `Glow` ImageLabel 359x359, **ZIndex changed to 0** **[frame]**, moved down ~5 px.
  6. Ring UIGradient: **3 keys, blue → #A200FF purple at ~0.54 → cyan, Rotation 60** **[frame]** (he also tries 45).
- **Hierarchy [frame]:** ScreenGui > Canvas > Main > UICorner, Gamepass, Glow, Ring(UIGradient), Texture.
- **Scripts:** none (no animation, despite "effects").
- **Description links:** unlimited bundle ("price will go up"), store, free starter pack, Vector Icon Pack (paid), Discord and socials.
- **Rule conflicts:**
  - (a) The Google pattern, the game-pass icon and the brushed glow → **Codex images; Photoshop only to edit/clean**.
  - (b) Freestyle.
  - (c) UI Tools v2.2 visible **[frame]**.
  - (d) None of Kek's conflicts.
- **Verdict: use** (basics). It is the shortest clean demo of white ring + UIGradient, glow behind at ZIndex 0, and a tinted texture. Nothing new if you have seen videos 2, 5 and 6.
- **How we would use it:** a reference for the three standard decoration layers on any card. Multi-stop gradients on a white ring are how we would match a rainbow or holo border.

---

### Where Comet differs from Kek (summary)
- **UIPadding:** used in videos 1, 2, 3, 7 and 9 (in 9 it is empty, so deletable). Kek avoids it.
- **CanvasGroup:** used in video 1, to clip the top bar to rounded corners. Kek avoids it. No other video uses one.
- **UIAspectRatioConstraint:**
  - Video 6: one on the button container (2.771) = **same as Kek**.
  - Video 3: two nested ARCs (Template and Main). Video 2: one per button. Video 8: one on a small dot. These are per-element, unlike Kek.
- **UIScale** inside the window in video 1. "Fast Scale with UIScale" is also a plugin option. Kek's notes do not use this.
- **Sizing:** Comet authors in Photoshop pixel offsets and converts to Scale with a plugin at the end. SizeConstraint RelativeXX is used for bars (videos 1 and 8).

### Plugins and paid products mentioned (none installed)
- **Reclass:** converts a Frame to an ImageButton/TextButton (videos 1, 3, 6).
- **UI Tools** (v2.2 / v2.6): Scale/Offset, Anchor, Fit Parent, Remove Background, Fast Scale with Relative Units / with UIScale, Gradients panel, AspectRatio readout. Seen on frames in videos 2, 3, 5, 8 and 10. Owner's OK needed before either is installed.
- **gfxcomet.com:**
  - Paid: Unlimited Access bundle (lifetime, "over $400 value"), icon packs, Vector Icon Pack, Design Academy premium tutorials (including the full anime inventory).
  - Free: preview bundle, starter pack, the minimal store file (gumroad /l/store).
  - Discord.
- **Photopea**, a free browser alternative to Photoshop (video 7).

### Frame-check status
- **Frame-checked:** 1, 2, 3, 5, 6, 7, 8, 9, 10, at 3-10 frames each, with Properties and Explorer crops.
- **Lightly checked:** 4. It has 3 frames because it is all Photoshop with no Studio values.
- **From captions only:** the Photoshop-side numbers (corner radii in px, opacities, hex colours typed in Photoshop). These are marked (?).

### Could not confirm
- Popup (2): Main BackgroundTransparency 0.1, texture ImageTransparency 0.85, ring size 704x314, text-block UIPadding 0.05/0.1, Contents list padding 0.05. All from captions.
- Store (3): Main size 543x632, the tab list padding 0.12, Template 446x67, Main UICorner 0.2, the stroke colour, and the shadow offset. Also the exact font weight on the price.
- Balance (5): the gradient colour keypoints (RGB not shown in a readable picker), Balance 438x151 and its stroke 2/0.35, and whether the final flex was SpaceEvenly (seen) or SpaceBetween (said).
- Button (6): the final UIGradient rotation on Main (said -65, only "-7…" seen mid-typing), the shadow size 551x193 (the frame showed fit {1,0},{1,0}), the Main size 550x170, and the glow Y (410 said, 100 seen mid-typing).
- Scroll bars (7): the ScrollingFrame ZIndex 2, and whether the cap images are white or pre-coloured in the final.
- Toolbar (8): the Bottom AnchorPoint (0.5,1 said), the border/bar/dot offset sizes, and the final list padding.
- Health (9): the badge, level, shadow and health offset sizes, and the 18° text rotation.
- Effects (10): the gradient end-colour RGBs other than #A200FF.
- Setup (1): that the tab's UIListLayout uses SpaceBetween (said, not shown on a frame).
- No video shows any tween, hover or open/close animation script, so there are no motion values to report from these 10.

---

# D. Where the tutors disagree, and what we do

| Topic | Kek | GFXComet | Our call |
|---|---|---|---|
| UIPadding | Avoid; it "breaks animations"; lay out by hand | Uses it everywhere: cards, text, rows (B6, C1–C3, C7, C9) | **1:1 reference panels:** Kek's way (fixed positions, placeholder frames). **Cloned / data-driven lists** (shop rows, inventory cells): Comet's layout + UIPadding, with animation on an inner child |
| CanvasGroup | Avoid (re-renders all children) | Uses one to clip a rounded window (C1) | Avoid. Use ClipsDescendants for square clips, or round the inner piece itself |
| UIAspectRatioConstraint | One, on a ContainerFrame | Often several, one per piece (C2, C3, C8); only C6 matches Kek | Kek's way: one per container |
| Strokes | UIStroke scaled (0.04–0.06); several strokes by ZIndex | ScaledSize, Inner second stroke, negative BorderOffset (B4) | Both agree. Use B4's inner-ring recipe |
| Panel textures | Halftone clipped in Photoshop, Overlay (baked) | White square tile, ScaleType Tile, TileSize offset, UIGradient fade (B5) | Comet's native way when the texture repeats; bake only one-off art |
| Art creation | Hand-made in Photoshop, web renders | Hand-made in Photoshop, store packs, downloaded sparkles | **Codex only.** Photoshop edits Codex output: the layer-style recipes in A1, A2 and A3 apply to Codex art |
| Design source | Freestyle | Freestyle | **The owner's reference, 1:1.** These videos supply technique, never style |
| Plugins | Kekui, Kekite (Discord) | UI Tools, Reclass, Blob (beta, seen in his Studio) | None installed without the owner's OK. Kekite's job is 8 lines of script (B3) |

# Could not confirm / not studied

- **A1:** the upload date wasn't fetched. Rasterised-layer values drifted while he experimented, so "final" means the last one seen. Stroke size on `Rectangle 2`: 5–8 px (the slider was moving). The orange rarity glow's HSB.
- **A2:** the palette hexes are JPEG samples (±3). No export settings exist in the video.
- **A3:** the exact canvas size (no status bar in his framed recording). The Bevel values on the base header were never opened on screen. The rainbow → orange gradient preset colours.
- **B1 / B2:** only 13 and 7 frames, at key moments; most numbers come from captions read against those frames. The Figma files ($5) were not bought.
- **B3:** Kekite was seen only as a panel in the video; not installed, not downloaded. Whether Roblox keeps quality at about 1.4K (Kek's claim) is untested.
- **B4:** several text and small-part thickness values (0.1–0.15, 0.02–0.03) and the inner-ring transparency are from captions.
- **B5:** the purpose of the `absolute` Folder is my reading.
- **B6:** heights of TextContainer / ButtonContainer after conversion to scale.
- **Owner questions:**
  - Whether a Codex-made stud or pattern tile is acceptable.
  - Whether screen-captured Studio/Blender renders count as "generated images".
  - Whether custom font upload (for Alagard) is wanted.
  - Whether UIShadow supports inset shadows (the search-bar inner shadow).
- **Not studied:** GFXComet's xpGabSL3TKM (the 37-min 2024 anime inventory), 8hGRLZZaD0I (stunning button), u0qAO2YaGfE (notification), vl9Y246Dgf8 (RNG inventory), 5ICGhXRyWoA (anime units), JMpMtuoi5L0 / oXPrKoYmZwo / HH4jqUvF_O4 (older reward UIs, 2021–2022). Their captions are downloaded in `deep_ui_videos/cap/` for a later pass.
- **Dead links:** none in this slice.
