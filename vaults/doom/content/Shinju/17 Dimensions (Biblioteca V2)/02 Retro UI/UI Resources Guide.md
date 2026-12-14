---
tags: [ui-resources, textures, guide]
---
# UI Resources Guide (ui-resources.com)

**https://ui-resources.com** is the user's texture site for UI. It's a free library of Roblox-UI-oriented assets: 1,140 entries (studied 2026-11-24) — Effects 431, Backgrounds 205, Renders 162, Textures 131, Icons 46, Websites 39, Faces 34, Plugins 23, Brushes 22, Other 17, Tutorials 12, Sounds 7, Software 4, Components 4, Gfx 3.

Start with proven assets: [[Texture Picks]]. Rules for using effects: [[Effects and Textures]].

## Catalog notes (thumbnails load from the CDN)
- [[UIR Effects - Halftones]] (57)
- [[UIR Effects - Sunbursts Rays Light]] (42)
- [[UIR Effects - Stars and Sparkles]] (32)
- [[UIR Effects - Lightning Chains Flames Smoke]] (51)
- [[UIR Effects - Patterns Waves Lines]] (33)
- [[UIR Effects - Other and Dump]] (216)
- [[UIR Textures]] (131) — studs, wood, checkerboard, grid, metal, paper, grunge, cracked, halftone, tape
- [[UIR Backgrounds]] (205) — mockup backdrops (blur them)
- [[UIR Icons]] (46)
- [[UIR Faces and Renders]] (196) — don't put character renders in mockups unless asked
- [[UIR Brushes]] (22)
- [[UIR Tools Plugins Tutorials Sounds]] (109) — Roblox/Figma plugins, tutorials, reference sites, UI sounds

## How to get files
- **API**: `GET https://ui-resources.com/api/resources` → `{"resources": [{id, title, description, category, tags, image, download_url, website_url, sound, …}]}`. Download the JSON once and search it by category/tag/title (e.g. tag `Halftones`, `Sunbursts`, `Stud`, `Paper`).
- **Files**: `https://cdn.ui-resources.com/images/<category>/<…>.png|webp`. Use `download_url`.
- **Old domain** `uiassets.commissiontoolz.xyz` is **discontinued** (301 to discontinued.com) — swap to `cdn.ui-resources.com`, the paths are identical (case-sensitive: `Textures/` vs `textures/`).
- Download with a browser user agent (`curl -A Mozilla/5.0`). Keep copies in the project's `assets/` folder for PIL renders; HTML mockups can reference the CDN directly (Edge loads them during `--virtual-time-budget`).

## Using them well
- Match the reference: find the texture that looks the same, then match its **scale, opacity and blend** by overlaying crops (`Reference Replication Workflow#3. Match the textures` (missing from this copy)).
- Most decorative layers sit at 8–25% (halftones, rays, speedlines), surface textures at 30–50% overlay/multiply.
- Recolour with CSS `filter: hue-rotate() saturate() brightness()` or PIL tint; keep effect textures white/grey so they can be tinted.
- Mask fades toward the content; never cover text.
- Texture only hero surfaces; give each card its own crop/scale/flip (`Avoid AI Tells` (missing from this copy)).
- For Roblox: upload at the size you need ×2; tile textures need ScaleType Tile + TileSize; check licences on paid/linked packs (some entries are external sites).

## Useful non-texture entries
- Roblox plugins: **UI Tools** (scaling/alignment), **FlexiScale**, **4Corners** (custom corner shapes), **Pixfix** (removes black fringes from exported images), **Screenify** (frames → Billboard/SurfaceGui), **UI Plus**, **QuickUI+**, **Lume UI**, Figma→Roblox exporters (**Bloxporter**, Quick Roblox UI Exporter, FigBloxUI, RoImport).
- Tutorials: "Ultimate beginners guide to roblox ui", "The Greatest Anime UI Tutorial on Roblox" (UIGradient), custom bar shapes in Studio, Importing masterclass by kek.
- Other: UI Tweens easing demo, DKNui GUI animations module, gradient palettes, colour-theory cheat sheet, "#000000 alternatives", blueprint frame templates (Zexocity), Screen3D (3D UI framework).
- Sounds: UI Open, Click, Close, Slide, Hover, Paper UI; Pixabay UI sounds.
- Reference sites: Game UI Database, Dribbble, Pinterest, Behance, Mobbin; colour tools Coolors, Adobe Color, Realtime Colors; practice: Cantunsee, Designer's Eye, What The Hex.
