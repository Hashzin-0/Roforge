---
name: reference-thumbnail-lighting
description: "Roblox thumbnail kit (Downloads\\CTR-Pack, GFXRhino) and the gfxrhino Blender lighting recipe the user pointed me to (2026-11-14)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 56a1ddf0-45a2-4249-8691-ec884abbc0e8
  modified: 2026-11-15T04:39:54.578Z
---

Kit: C:\Users\<you>\Downloads\CTR-Pack (GFXRhino "High CTR Asset Pack 1.2", paid, NO redistribution).
- CTR Template 1.2.blend: Cycles 1920x1080, Filmic Medium High Contrast, bacon man/woman rigs, baseplate + Roblox sky, Main Light + Shadow Caster suns light-linked, Flat Sun variant with fake shadow cards.
- CTR Asset Pack.psd: 192 layers (sat grade, skies, hand renders, fake HP bars/E prompts, sparkles/rays/speed lines, faces, arrows/cursors, text presets). Needs Photoshop/Photopea (smart objects).
- Inspect headless with `blender -b --disable-autoexec`; yt-dlp works via `uvx yt-dlp` (-f 18) for tutorial captions + frames.

Lighting recipe (gfxrhino video KGp9yUmvPaI, "Roblox GFX LIGHTING TUTORIAL 2025"):
1. Environment first: Sun strength 4-5, angle ~180 (lower = sharper shadows), optional HDRI. Indoors/caves: motivated sources (ceiling lights, TV, windows, lava, crystals).
2. Character lighting = enhance the natural light to separate subject from background: thin Area lights as rim lights where the sun already rims (arm, leg, shoulders), power ~15-20.
3. Light-link every added light to the character collection so the floor doesn't get light spill (Object > Shading > Light Linking).
4. Point light in front of the face, radius ~0.5 (faces draw the eye); bigger area light on the torso.
5. Coloured lights for contrast (blue back rim vs warm orange front); then Photoshop pass.
Tips: Ctrl+B render region, Shift+D duplicates keep light linking.
Values read off his panels (frame-by-frame pass): face = Point 10 W, Soft Falloff, radius 0.5 m, white, just in front of face; rim = Area Square size 1 m scaled into a tall strip (~1.1x2.1x2.9), rot ~90/0/-18, beside+slightly behind the limb, 10->20 W; torso = Area Disc ~20 W; coloured key lights ~100 W (yellow/orange TV, red under the Reaper); link the whole rig collection (per-part checkboxes). Raw render is darker/moodier; Photoshop adds saturation, glow, text; PFP background colours match the rim colours (yellow/blue).
User expects me to actually WATCH tutorial videos (frames every ~8 s + transcript), not just read captions.

Ties to [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_game_concept|project-game-concept]] thumbnails; Blender work follows [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_blender_previews|feedback-blender-previews]].

Rhino-Lightroom (Downloads\Rhino-Lightroom\Files, GFXRhino, no redistribution) = 4 Blender 3-light portrait rigs, NOT Adobe Lightroom. Lights are camera-invisible emissive planes (Emission shader), Standard view transform, world grey 0.051, transparent film (background added in post), 80mm lens straight-on, 1080x1080, Cycles 280 + denoise. Pattern: big soft key front-side high (5-10), rim/back light behind on the opposite side 2-6x stronger (15-30), third = fill/top/under; one accent colour (pink rim LR1, blue key + magenta under-fill LR3, 4000K warm key LR4 moody strip rim, LR2 neutral).
