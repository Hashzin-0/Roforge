---
name: ui-resource-sites
description: "UI asset/script sources the developer pointed to (ui-resources.com JSON feed, roclicks.gg code); how to pull from them without a browser"
metadata:
  node_type: memory
  type: reference
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-23T17:19:28.421Z
---

- **ui-resources.com** (free community library, credits per card): full catalogue as JSON at
  `https://ui-resources.com/api/resources`; files on `uiassets.commissiontoolz.xyz`. Stud textures downloaded to
  `ui/hud-remake/tex/` (details in `.claude/skills/roblox-ui-maker/UI_RESOURCES.md`, [Dimensions] section).
  Also lists a "5000+ Pixel Icons" Google Drive pack (licence unstated: ask before shipping any of it).
- **roclicks.gg** (whole site studied 2026-11-15, see [[roclicks-site]]) **/resources/code#ui**: the same Luau UI snippets that ship in the installed `roblox-ui-maker` skill
  (`templates/luau/`: Toasts, NumberFormat, CrateRoll, PixelRows, UpdateInPlace, ...); no licence stated on the page.
- Game's own HUD icon PNGs: Roblox thumbnails API (no auth), saved in `ui/hud-remake/icons/`.
- **Studio-grade icon renders:** Google Noto Emoji 3D (`raw.githubusercontent.com/googlefonts/noto-emoji/main/3D/png/512/
  emoji_u<hex>.png`, usable in the game) - the left grid's tiles use them, retrofied ([[icons-retrofy]]). Microsoft Fluent
  Emoji 3D (`microsoft/fluentui-emoji`, `assets/<Name>/3D/<name>_3d.png`, MIT) is the backup. Creator Store search
  (MCP `search_asset`, assetType Image) is mostly rips of other games.

Related: [[ui-redesign-feedback]].
