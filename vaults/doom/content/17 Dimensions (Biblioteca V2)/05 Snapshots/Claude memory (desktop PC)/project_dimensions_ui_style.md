---
name: project-dimensions-ui-style
description: "Durable Dimensions UI rules from the early HUD (2026-08/09): no box behind informational text, label colour = icon colour, matching shadows, no sprite-sheet cropping, simulate small geometry; the HUD look itself is now retro plates"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 13645252-2aa7-4a09-9c16-d75485cb962f
  modified: 2026-10-27T12:00:00.000Z
---

**Status:** the August 2026 HUD look (textured dark panels in brushed metal, tactical grid, concrete or weld mesh, with diagonal UIGradient tints and dual UIStroke bevels) has been superseded by the retro pixel language: RetroKit windows ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_reward_card_style|project-dimensions-reward-card-style]]) and RetroHUD studded plates ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_retro_stud_recipe|dimensions-retro-stud-recipe]]). The user loved the old look at the time. These rules from it still hold:

1. **No box unless it's a HUD element or something to click.** The user said it twice, angrily: "DONT MAKE A BOX UNLESS WE ARE MAKING HUDS/ICONS FOR PEOPLE TO CLICK". Informational text over the 3D world (buff lists, reward reveals, status readouts) is plain floating text with a shadow: no panel, corner, stroke, texture or dark overlay. Icons beside it are welcome, and an invisible layout Frame is fine.
2. **A label's colour matches its icon** (standing rule since 2026-08-27). For a tintable icon, use the same RGB on ImageColor3 and TextColor3 (cash gold 255,196,60). For a full-colour icon, leave it alone and match the label to its dominant colour by eye.
3. **Icon and text shadows match:** the same offset duplicate behind each.
4. **Readouts vs action buttons:** a changing value (cash) is a wide pill with icon and text side by side. A static action button is square, with a big icon on top and the label overlapping the icon's bottom edge.
5. **Push texture visibility further than feels natural:** each time, the user wanted overlays more transparent than instinct said. When this user says "tint", they may mean "lighter".
6. **Text outlines:** in August the user liked a thick 8-copy outline. On 2026-10-26 heavy outlines looked "ass"; use the thin crisp outline from [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_retro_stud_recipe|dimensions-retro-stud-recipe]].
7. **Never hand-crop packed sprite sheets** (`UI Buttons\*_Buttons_Pixel.png`). After 5 failed rounds the user said "we done using this style since you dont know how to crop shit out properly". Use individual files, such as the Vector UI pack at `WaveSurvival\WaveSurvival\Dimensions UI PACK\Vector_UI_Pack_dobo_ui\` (one PNG per element per colour).
8. **Judge small UI geometry by simulation, not screenshots.** Re-implementing 9-slice in Node and upscaling 7x found what three screenshots missed. Gotchas: a leftover `UIPadding` silently shrinks children's Size maths, and a stud TileSize must divide the region height or the last row clips.

**Resource folders** (`C:\Users\<you>\Downloads\WaveSurvival\WaveSurvival\`): 16x16 Icon Pack, Retro Icons, Skills Icon, Bubbly Emote Icons, Textures, UI Sound effects, Color Gradient Combinations, and the Dimensions UI PACK above. Upload local art through the localhost pipeline ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/roblox_image_upload_pipeline|roblox-image-upload-pipeline]]).
