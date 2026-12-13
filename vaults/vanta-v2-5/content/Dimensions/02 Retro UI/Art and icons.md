# Art and icons

Every image in the retro UI: where it comes from, and the tools that make it. The tools live in
`ui/hud-remake/tools/` and run on Windows PowerShell 5.1 or Node.

## The look
Pixel plates with a black stepped outline and studs; Arcade lettering with a black stroke and a drop; chunky
pixel-art icons with a 1 px black outline and a bevel. The icons are made from glossy 3D renders, so they carry
big-studio polish under the pixels.

## The tools
| Tool | What it does | How to run it |
|---|---|---|
| `hudart.ps1` | draws the shared art: the white 9-slice plate, the stud tile, the notification badge, the strip | `powershell -File hudart.ps1 -OutDir <dir>` |
| `retrofy.ps1` | turns any icon into the retro style: shrink to a grid (area average), hard alpha, k-means palette, 1-cell black outline, bevel, nearest-neighbour upscale | `powershell -File retrofy.ps1 -InDir <icons> -OutDir <out> -Grid 44 -Colors 10 -Scale 11` (the grid tiles' settings) |
| `keepfeatures.ps1` | puts back small features that retrofy averages away (eyes, a beak, creases) | `-Src <source.png> -Retro <retrofied.png> -Grid 44 -Scale 11 -Feature dark,beak` (`-Top 0.5` limits it to the top half, a face) |
| `pixelicons.js` | draws our own pixel icons in code (shapes, 3-tone shading, 1 px outline): capsule machine, heart, plus, mouse, keycap, play arrow, the four buff icons, the orbiting ammo, a fallback shop basket | `node pixelicons.js <outDir> [scale]` |
| `depixel.ps1` | recovers the pixel grid of a blurry or upscaled screenshot of pixel art and rebuilds it with clean pixels (the Store basket 1:1) | `-In <png> -Out <png> -Colors 0 -Scale 16 [-CutBelow <y>]` (`-Colors 0` keeps the source's colours; `-CutBelow` drops a label over the icon's foot) |
| `vibrance.ps1` | makes an icon's colours punchier: saturation × (1 + Sat), brightness × (1 + Val) | `-In <png> -Out <png> -Sat 0.22 -Val 0.10` |
| `diffmatte.ps1` | a true see-through cut-out from two identical captures, one over black and one over white | `-InDir <raw> -OutDir <out> [-Size 256]` (pairs named `<name>_b.jpg` and `<name>_w.jpg`) |
| `keyportraits.ps1` | the older cut-out, from a magenta backdrop | `-InDir <jpgs> -OutDir <pngs> [-Size 256]` |
| `serve.js` | a tiny local web server, so `upload_image` can fetch PNGs | `node serve.js <dir> <port>` |
| `crop.ps1` | crops a capture | `-In <img> -Out <png> -X -Y -W -H` |

In `ui/hud-remake/canvas/scripts/`: `icons_fetch.js` downloads Roblox asset thumbnails (420 px) for review, and
`icons_fluent.js` downloads Fluent Emoji renders.

## Where icons come from
1. **Google's Noto Emoji 3D** (the studio-grade renders): `https://raw.githubusercontent.com/googlefonts/noto-emoji/main/3D/png/512/emoji_u<codepoint>.png`,
   for example `emoji_u1f4cb.png` for the clipboard. The ones in use, their codepoints and the licence notes are in
   `ui/hud-remake/icons-src-noto/` (README and LICENSE). The licence allows using them in the game.
2. **Microsoft's Fluent Emoji 3D** (MIT) is the backup. Its soft shading lost small features at 44 px.
3. **The game's own icons** come from the Roblox thumbnails API (no login needed); they're in `ui/hud-remake/icons/`.
4. **Drawn in code** with `pixelicons.js`, for anything new without a good render, and anything that mustn't reuse an
   icon.
5. **Textures** come from ui-resources.com (a free community library; the full catalogue is JSON at
   `https://ui-resources.com/api/resources`). The stud textures are in `ui/hud-remake/tex/`.
6. **Avoid Creator Store "icons":** they're mostly rips of other games (the pink and blue rebirth arrows are Pet
   Simulator's).

## Making a new icon
1. Pick three candidates (A, B, C) per tile from Noto, or draw one.
2. Retrofy them (`retrofy.ps1 -Grid 44 -Colors 10 -Scale 11`), and repaint lost features with `keepfeatures.ps1`.
3. Show them on their own tile's colour, in Studio, next to the other icons, as options on the canvas.
4. After the pick: upload it (below), put the id in `RetroHudArt.Icons` (or the module's constant), run the bake,
   check it in game, and update the canvas and [[Asset ids]].
5. Never reuse an icon the game shows somewhere else. A new meaning gets a new icon.

## Uploading to Roblox
1. Put the PNGs in one folder and run `node ui/hud-remake/tools/serve.js <folder> 8773`.
2. Call the MCP's `upload_image` with `http://127.0.0.1:8773/<file>.png`. It gives back `rbxassetid://<id>`.
3. Stop the server, then record the id in the code and in [[Asset ids]].

The exact PNGs that were uploaded are kept in `ui/hud-remake/upload/`.

## Folders in `ui/hud-remake/`
| Folder | What's in it |
|---|---|
| `crops/` | the reference's elements, cropped at 2x–8x (the spec's evidence) |
| `icons/` | the game's own icons, from the thumbnails API |
| `icons-src/`, `icons-src2/` | earlier source candidates |
| `icons-src-noto/` | the Noto renders in use, with a README and the licence |
| `icons-retro/` | retrofied outputs: `g32`, `g44`, `g60`, and `g44-noto` (in use) |
| `icons-drawn/` | `pixelicons.js` output |
| `icons-reference/` | the reference's Shop basket, rebuilt 1:1 (the other game's art, copied at your request) |
| `portraits/` | every mob's see-through portrait (`all/`) |
| `tex/` | stud textures from ui-resources.com |
| `upload/` | the PNGs exactly as uploaded: plate, studs, badge, strip, icons, glyphs |
| `tools/` | the tools above |
| `canvas/` | the canvas's board sources, and the scripts that made them ([[Canvas and options]]) |
