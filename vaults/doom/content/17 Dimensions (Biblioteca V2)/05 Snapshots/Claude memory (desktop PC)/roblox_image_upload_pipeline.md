---
name: roblox-image-upload-pipeline
description: How to get local PNG art into Dimensions as rbxassetid images from a Claude session, and what does NOT work
metadata:
  type: reference
---

upload_image (Roblox Studio MCP) only accepts URLs it can actually fetch. Serve the files with a tiny Node http server whose directory uses C:/ forward-slash paths (Git-Bash /c/... paths break Node's path.join on Windows), start it via the Bash tool with run_in_background (plain `&` gets blocked), curl-check it, then upload. Use a fresh port each time rather than killing the old server.

Viewing existing game art: thumbnails.roblox.com/v1/assets?assetIds=... returns "Pending" for a while after first request - poll until "Completed", then download the PNGs. AssetService:CreateEditableImageAsync on the game's own images fails with "no permission to load asset", so native pixel sizes and runtime cropping (ImageRectOffset) are not available - measure aspect ratios from the downloaded thumbnails instead.

**Superseded look (2026-09):** the UI has since gone retro pixel, and new icons are hand-pixeled with `pix.js` (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_retro_stud_recipe|dimensions-retro-stud-recipe]]); glossy icons now read as off-style. Original note: Creator Store icon search mostly returns flat/white Decals that clash with this game's glossy thick-outlined cartoon art (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_ui_style|project-dimensions-ui-style]]). Drawing icons procedurally with PowerShell System.Drawing (one thick dark outline stroke around every shape first, then gradient fills + white gloss on top) matched the style well and the user's references closely.

Icons made this way (2026-09-13): cartoon sword rbxassetid://93820541626340, co-op orange blob faces rbxassetid://79330918347874.
