# References and sources

These are the images the user gave while teaching this skill, plus the research behind the paint method. Look at the relevant images before painting a new character.

## shading/ (the texturing lesson)
| File | What it teaches |
|---|---|
| `16_light_from_above_WINNER.jpg` | **The approved skin style.** The user's pick ("the bottom version... light from above... BEAUTIFUL"): soft painted gradient, light from above, evenly lit, painted flat into the texture. |
| `13_cel_muscle_sheet_goku.jpg` | R6 muscle skin sheet: shadow shapes hug every muscle edge, warm hue-shifted shadow. Its HARD cel and ink style was tried and REJECTED; take the shapes, not the hard edges. |
| `14_cel_statue_cream.png` | Same lesson on a pale statue: shadow shapes follow the sculpt. |
| `15_ulquiorra_cloth_folds.jpg` | **Cloth folds benchmark.** Painted depth on the clothes: long, soft-shadowed folds, darker tones in the creases, painted flat. |
| `18_black_shirt_folds.webp` | Fold reference the user hunted down ("took me forever"): folds must be clearly visible, not faint. |
| `19_blue_shorts_folds.png` | Shorts reference: wide drapes and bunching at the cuffs, legs clearly separate. |

The user's answers to the style questions:
1. Paint the shading into the texture: a flat anime look.
2. Even lighting, including from the front.
3. Cel lines were explained and tried, but the soft gradient won.

## luffy/
- `01_luffy_target.png`, `02_luffy_target_alt.webp`: the target character.
- `17_luffy_x_scar.webp`: the X scar shape (jagged bow-tie, partly hidden by the vest).

## body/ (how the muscle body was traced)
- `body_03.png`, `body_04.png`: muscle-quality benchmarks ("compared to these ours just looks horrid").
- `body_05` to `body_08`: torso muscle references and height maps.
- `body_09.png`: arm reference ("I want it exactly like this").
- `body_10.jpg`: arm height map.
- `body_11.jpg`: clay leg reference.
- `body_12.jpg`: leg height map.

They were only needed to build the saved rig; re-use them only for a new body shape.

## Research sources (what the paint method was built from)

**Painting anime skin and cloth:**
- https://80.lv/articles/hand-painted-3d-anime-character-created-with-substance-3d
- https://80.lv/articles/cg-jolyne-cujoh-here-s-how-to-capture-anime-art-style-in-3d
- https://80.lv/articles/procedural-hand-painted-skin-shader-created-with-blender
- https://80.lv/articles/how-to-enhance-hand-painting-with-blender-shaders-for-stylized-character-art
- https://80.lv/articles/beautiful-hand-painted-anime-hair-in-substance-3d-painter (useful later for hair)
- https://80.lv/articles/002mrs-crafting-a-wow-diorama-textures-painting-lighting
- https://irc.pcper.com/anime-3d-texturing-breakdown-using-substance3dpainter-tutorial-animestyle-handpainted.html
- https://sidney-eliot.github.io/3d-artists-handbook/texturing/skin-texturing
- https://medibangpaint.com/en/use/2021/07/how-to-add-light-and-shadow
- https://godotshaders.com/shader/stylized-skin/
- https://studio.blender.org/training/stylized-character-workflow/
- https://erichu33.github.io/ASPDocs/en/articles/face-shadow-map-creation-and-baking-workflow.html (for the face, later)

Key takeaways:
- Shadows shift warmer and redder rather than just darker.
- A lighter, more saturated band sits at the light/shadow edge.
- Soft highlights go on the crests.
- Creases are a deep warm tone, never black.
- Bake the paint into the texture.

**Roblox:**
- https://create.roblox.com/docs/art/characters/specifications
- https://create.roblox.com/docs/art/characters/creating/texturing-setup
- https://create.roblox.com/docs/en-us/art/characters/creating/blender-configurations
- https://devforum.roblox.com/t/animeflat-shading/2967342 (anime/flat look in Roblox)
- https://devforum.roblox.com/t/how-can-i-make-stylized-and-cartoonish-models-on-roblox-studio/3630844
- https://devforum.roblox.com/t/whats-roblox-current-mesh-triangle-limit/2414597
- https://nilo.io/articles/vibe-code-roblox-triangle-limit

Limits: 20k tris per mesh, 1024 max texture; SurfaceAppearance has no unlit mode.

All URLs collected while researching: `_urls.txt`.
