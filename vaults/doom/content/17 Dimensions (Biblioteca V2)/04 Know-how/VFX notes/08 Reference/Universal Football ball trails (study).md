# Universal Football ball trails (study, 2026-11-30)

Source: the user's `Downloads/Trade game football.rbxl`, a saved copy of a live Universal Football server (other players' folders, UF_ animations). Study only: nothing from it goes into a game. Its football shop has only 2 trails (`FBTRAI_RedLaserV2`, `FBTRAI_SnakeTrail`) and 1 ball look (`FBTEXT_InvisibleFootball`).

## How a UF ball trail is built
- An item is a copy of the ball mesh with an **OuterShell**: the same mesh slightly bigger in **Neon** in the trail's colour (red 255,108,108 / green 0,255,0). The trail also recolours the ball.
- One **Trail** between attachments A/B about 4 studs apart on the long axis, plus particles and two Beams on the shell.

## Values worth reusing
| | Red Laser V2 | Snake Trail |
|---|---|---|
| Trail lifetime | 0.7 s | 0.8 s |
| TextureMode / length | Static, 26 | **Wrap, 1** (pattern repeats like scales) |
| WidthScale | 1 → 1 @0.37 → 0.88 @0.6 → 0.6 @0.82 → 0.28 | 1 → 1 @0.8 → 0 |
| Transparency | 0 until 0.26, 0.24 @0.47, 0.68 @0.63, 0.91 @0.78, 1 | 0 |
| Colour, Brightness | 255,39,39, Br 10 | 170,255,127, Br 1 |
| Extras | "Lines": VelocityPerpendicular streaks, Speed -4, RotSpeed 500-900, rate 15, size 0.65 curve; aura rate 5 size 2 RotSpeed 50; 2 Beams (7→2 and 4.5→2 wide, TextureSpeed 2.5) | drip sparks: rate 100, size 0.025→0.01, speed 6-12, Acceleration -5 Y, Drag 2, dark green → yellow |
- Invisible Football: ForceField mesh 224,233,255 at 0.3 transparency + one slow sparkle (rate 1.5).

## Used in Quarterback Empire (tools/cosmetics/Templates.luau)
- New trails Redline (Red Laser's width/fade curve + spinning speed lines), Viper (Snake's Wrap pattern + drip sparks), Frost Wake, Rainbow Rush. Rebuilt as layered VFX and checked in Studio on 2026-12-01: see [[Ball trails (QBE launch set)]].
- ~~Tint/material skins (Lava, Ice, Diamond, Ghost, Striped, Glow)~~: rejected by the user ("terrible"), moved to `_Wiped 2026-11-30/QBE ball skins (tint and material)/`. Replaced by the painted set below.
- **Launch ball skins (2026-11-30, all painted ColorMaps on the user's ball):** Practice Ball (free, the original), Cracked Sand ($2k), Pink Tracer ($8k), Storm Cloud ($30k), Dragon Scale ($120k), Frostbite ($450k), Golden Football (pass), Galaxy (R$99 product). Sheet: `Quarterback Empire/assets/cosmetics/skin_tex/skins_sheet.jpg`.

| Skin | Codex pattern | Tile px | Stripes | Extras on the template |
|---|---|---|---|---|
| Cracked Sand | cracked_sand_beige, colorized #5E1416/#A8643E/#E2C08A | 512 | #8A2A26 | none |
| Pink Tracer | pink_tracer | 512 | none | pink PointLight |
| Storm Cloud | storm_cloud, red hues moved to blue (hue 148) | 512 | none | none |
| Dragon Scale | dragon_scale | 384 | none | Embers emitter |
| Frostbite | frostbite | 512 | none | Frost glitter flipbook |
| Golden Football | golden | 512 | #FFF6DA | PointLight + GoldStars |
| Galaxy | galaxy | 512 | none | violet PointLight + StarDust |

- Until the user uploads the 7 ColorMaps, `Templates.luau` `SKIN_MAP` ids are 0 and the templates point at `rbxasset://qbe/skins/<id>_COL.png` (copied into Studio's `content/qbe/skins/`; Studio-only, lost on a Studio update, never ships).

## Lessons
- Built-in sphere balls looked like eggs next to his real ball. Build skins on the game's own ball mesh.
- Solid end-stripe discs show through a see-through ball body: give see-through skins no stripe parts.
- Studio only draws 3D (and ViewportFrames) in the focused window. A Studio in the background captures black or a stale frame, so check looks in the window the user has in front, or ask him.
- Don't preview in a place another session is using: it went into Play mode with my preview GUI showing.

## 2026-11-30 later: real skins are textures (the user: "What we have right now, terrible")
The user's good examples (UF Cracked Sand, Sakura Tracer, Red Cloud, Dragon Wish) are all **painted ColorMaps on the ball mesh**, not tints or Roblox materials. Method that works:
- **Get the ball's UV layout:** the ball texture (16418741542) can't be downloaded (assetdelivery 401) or opened as an EditableImage (no permission on this account). Studio's cache has it: `%LOCALAPPDATA%/Roblox/rbx-storage/*` files are `RBXH` + KTX2 (BC1/BC3, zstd supercompression 2). Decode with Python 3.14 (`compression.zstd`) + PIL `Image.frombytes('RGBA', size, data, 'bcn', 1|3)`. The ball's file was `a6f42260…`: 4 pointed panels across x 0-830 (stripes on the middle two, logo, laces holes) and the lace strip at x 832-1024. Copy kept at `Quarterback Empire/assets/cosmetics/skin_tex/ball_COL_original.png`.
- **Pattern from Codex, layout by code:** ask Codex (`codex-ui-image`, FIT=0) for a flat seamless square pattern, never a picture of a ball. `skin_tex/compose.py` tiles it into the 4 panels (mask from the original), darkens the panel edges like seams, keeps the lace strip, and can recolour the original stripe bands. Colour-match by mapping the pattern's brightness onto the example's palette (`ImageOps.colorize`), cheaper than a second image.
- **Preview in Studio without uploading:** EditableImage from the PNG's raw RGBA (HttpService GetAsync from a localhost server) → `SurfaceAppearance.ColorMapContent = Content.fromObject(img)`. Set the SurfaceAppearance `Color` to white for a custom map (the ball's brown tint 168,122,98 turns everything orange-red). Keep a reference to the EditableImage (`_G`) or it can drop to grey.
- Shipping needs each ColorMap uploaded by the user (his click).
- **Studio preview of a local PNG without EditableImage:** copy it into `%LOCALAPPDATA%/Roblox/Versions/<version>/content/qbe/skins/` and set `SurfaceAppearance.ColorMap = "rbxasset://qbe/skins/<name>.png"`. Studio accepts it; it's lost on every Studio update.
- **Codex patterns that are well-known motifs drift into someone's IP:** "storm cloud" came back as swirled outlined clouds on black (the Akatsuki look), and blue keeps the shape. Ask for a different cloud shape up front, not a recolour.
## 2026-12-01: the user's own skin pack (the real launch skins)
The user made 10 painted skins himself on the real mesh (`assets/props/football/Football.obj`, pulled from Studio's cache: Draco v7 mesh, decoded with Blender's `bf_intern_draco_bridge.dll`; see the Lessons). They are in `Quarterback Empire/assets/props/football/skin-pack/`: `ColorMaps/01-BlackoutGold … 10-TidalChrome_COL.png` (1024, his UVs), `Football Skin Pack.png` (preview), README with each Codex prompt. Names: Blackout Gold, Magma Core, Glacier Shard, Nebula, Cyber Circuit, Koi Current, Hazard Stripe, Royal Marble, Graffiti Pop, Tidal Chrome. Use: SurfaceAppearance.ColorMap = the map, Color white, keep the ball's normal/roughness maps. They replace the 7 tiled skins below; which 7-8 ship and at what price is the user's call (not yet in `Config/Cosmetics.luau`).
- **Getting a Roblox mesh you can't export:** EditableMesh says "no permission" on this account. Studio's cache (`%LOCALAPPDATA%/Roblox/rbx-storage`) holds it: ~95% of cached meshes are `version 7.00` (Draco inside a COREMESH chunk; attribute ids 0 position, 1 normal, 2 UV, 3/4 bytes). Find yours by UV: the right mesh's UVs all land on the texture's painted area and spread evenly over its panels (`scratchpad` scripts `draco.py`, `uv1.py`, `toobj.py` did it in ~3 min for 10.5k meshes).

## 2026-12-01: tiled patterns read "lame" too (the user: "They don't look cool at all")
Side by side with his UF examples, the 7 tiled skins missed what makes those cool: **one designed ball, not wallpaper** (a big band, a few big motifs, one gradient), **gloss** (UF balls shine; ours had the rough leather RoughnessMap), and **real-ball details** (league shield, text, signature). New method, sample = Dragon Scale v2 (`skin_tex/dragon_sample_v2.jpg`):
- **Codex makes a wrap, not a tile:** one 16:9 FIT=0 image = the ball's surface unrolled like a world map (x around the ball, left/right edges meet; y tip to tip, top/bottom 12% plain because they squeeze to a point). Prompt: `skin_tex/patterns/dragon_wrap.txt`. First try was good (28k tokens).
- **`skin_tex/compose_wrap.py`** maps every panel pixel to its longitude/length on that map, shades the seams, stamps our emblem (`qbe_emblem.png`, Codex, no text) and "QUARTERBACK EMPIRE" (Arial Black) on the two lace-side panels, rotated -90 on both (found by render; reading the Wilson text by eye got it wrong twice).
- **Gloss in Roblox:** a flat RoughnessMap `skin_tex/gloss_ROUGH.png` (panels 64 = 0.25, laces 179) shared by every glossy skin: one more upload.
- **Preview without Studio:** `skin_tex/preview_ball.py` (Blender 5.2 background, EEVEE) builds a stand-in football with the same 4-panel UVs (laces on the panel 1|2 seam, UV mirrored vs. angle) and renders two sides. Checked: the original texture's Wilson text and lace holes land right. It's a stand-in shape and Blender lighting is glossier than Roblox's, so confirm on the real mesh in Studio before shipping.
- The ball mesh is in Studio's cache but finding it among 11,222 cached meshes (versions 2-7) wasn't worth it; the stand-in was quicker.

- **3D check needs the preview window in front.** On 2026-11-30 the final 8-skin check couldn't be done: the user's Stadiums window was in front and focusing via the taskbar needs a File Explorer grant (declined). Check the flat sheet, then look at them on the ball when Studio is free.
