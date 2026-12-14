# Football defenders (2026-11-29)

Quarterback Empire needs 300 defenders (60 teams × 5 starters: 2 pass rushers, 2 cornerbacks, 1 safety; the list is
`Team Defenses.md` in the repo). The user asked for them to be made from the football players in his old place files,
keeping the gear and muscles. The pilot is Michiga Wolverines Safety #7 "Chris Bracie"
(`assets/players/defense/Michiga Wolverines/Chris Bracie.rbxm`). The repo's `assets/players/defense/README.md` has the
details.

## What's in the source files (Downloads)
| File | What's useful |
|---|---|
| `Stadium.rbxlx` (60 MB) | `ReplicatedStorage.RTGOpening.Players`: 41 cutscene players, R6, **0 scripts**, many fully geared (helmet, towel, knee brace, sleeves, gloves, mouthguard, neck roll). The best base. |
| `sta2.rbxl`, `sta123.rbxl` | Live player characters (helmet and jersey only, scripts inside), the gear library `ReplicatedStorage.Accessories.Equipment` (loose pieces, placed by code), the jersey rigs `Accessories.Pads.Jerseys.<league>.<team>.<kit>`, and the number/letter sprite fonts (`Accessories.Pads.Fonts`) |

- All player rigs are R6. The 4 R15s are leaderboard avatars inside a PlayerGui.
- **Muscles:** Shirt `UnderPadTattoos` rbxassetid://11631732373 and Pants `UnderPadLegMuscles`
  rbxassetid://11720883406.
- **Jersey:** MeshParts under `Equipment/Jersey`: BaseTorso, the shoulders, the pants, the socks and the cleats, welded
  to the limbs. The number and name are SurfaceGuis on BaseTorso, with sprite-sheet ImageLabels (ImageRectOffset per
  glyph).

## Lessons
- **Lune 0.11 and new Content properties.** `MeshId`, `TextureID`, `ShirtTemplate` and `Image` fail with "missing
  default value". Read `MeshContent`, `TextureContent`, `ShirtTemplateContent`, `PantsTemplateContent`,
  `ColorMapContent` and `ImageContent`, and write them with `roblox.Content.fromUri(...)` or `roblox.Content.none`.
  They survive serializeModel.
- **Model names lie.** The cutscene's "Michigan RB" wore Maryland red. Look at the model before trusting its name.
- **The textures are opaque.** The jersey and helmet colours are baked into the textures, so MeshPart.Color shows only
  once the texture is cleared. Every jersey texture checked carries logos (the brand mark, the team logo, the
  conference patch), and the yellow Michigan one has a number baked in.
- **Glyph aspect ratios:** the number frames use AspectRatio = glyph width / 175, and the name letters use
  width × 1.1 / 72.
- **Studio kept minimising itself between captures.** Run the restore script (ShowWindow 9 + SetForegroundWindow on the
  window titled "...Defender Pilot...") right before every `screen_capture`.

## Status
The pilot passed `Looks.valid`, `Rig.models` and `Rig.guard`, and the pictures were sent. Waiting for the user's OK
before the batch of 299.

![[defender-pilot-chris-bracie.jpg]]

## Clean rebuild (2026-11-29, later)
**Why:** the RTG assets turned out to belong to other creators (the RTG group, ashfrompokemon, supernaut1972 and
others), so the pilot was rebuilt from scratch. The RTG-based pilot is in `_Wiped 2026-11-29/QBE defender pilot (RTG
assets)`.

**How it's built:**
- **Body:** a standard R6 rig from `Players:CreateHumanoidModelFromDescription`. It works in an Edit `execute_luau`.
  Delete the Animate script it adds.
- **Catalog items:** `game:GetObjects("rbxassetid://<catalog id>")` works in Edit and does the same import as the Tabby
  plugin. Search the catalog on the website: `roblox.com/catalog?Keyword=...&Category=4&Subcategory=20` for hair. The
  catalog JSON API rejects category filters.
- **Helmet:** every catalog helmet is one SpecialMesh with a baked texture, and decals don't render on SpecialMeshes.
  So rebuild it as a MeshPart (`AssetService:CreateMeshPartAsync`), add a SurfaceAppearance (ColorMap = the helmet
  texture, `Color` = the team colour, which tints it), and put the team design on as Left/Right decals.
  - The helmet's front is -Z.
  - On the Left/Right faces the decal image runs back to front the other way, so swap or mirror until the wing tip
    points forward.
- **Uploads:** the MCP `upload_image` puts images on the account Studio is logged into (`StudioService:GetUserId()`).
  A new upload can render blank for about a minute.
- **Clothing:** composed with PIL onto the classic 585x559 template from Codex pieces. The digit row is clean on
  transparent. For letters, ask for a solid black background and key by brightness: the transparent request came back
  blotchy.
- **Muscles:** Codex painted grey arms instead of an overlay. Convert brightness into black/white alpha (strength 0.5,
  blur 1.6) and show only the elbow-to-wrist part below the sleeve.
- **Faces:** the user said "faces look so less textured than the bodies". Have Codex paint the face on a flat skin base
  with pores, shading and hair strokes, then key the skin-hued pixels into see-through shading (`face_key.py`, chroma
  < 0.10). The texture stays, and the decal fits any skin colour.
- **Hair under the helmet:** scale the hair SpecialMesh to 0.8 with a small offset. Only a hairline shows inside the
  face opening, and nothing comes out the back.
- **Muscles rule:** the user said "Don't generate new muscles, use the muscles that we had before". Keep the existing
  muscle art for every defender.

**Rules from the user (2026-11-29):**
- Match the real players (skin, face, hair).
- Real helmet designs are fine.
- Knee braces only on linemen, on both legs.
- Claude uploads to your Roblox account without asking.

## Whole defense (2026-11-30)
- **Scope:** the user asked for "THE WHOLE DEFENSE", meaning all 11 spots, so the batch is 60 × 11 = 660 players (256
  linemen, 123 linebackers, 41 nickels, 120 cornerbacks, 120 safeties).
- **The list:** `Team Defenses (full 11).md` in the repo. Each team has its own base alignment from Ourlads, and the 5
  players already in the game keep their names.
- **Gear:** every **Lineman** gets a knee brace on both legs, edge rushers included.
- **How the list was made:** six Opus agents, 10 teams each, then a script that checked 11 rows per team, the original
  5 unchanged, and no off-brand that repeats on a team or matches the real name.
- **Roster lessons:**
  - Check surprising names before trusting them, but don't throw them out: Aaron Donald really is back on the Rams
    (#99, August 2026).
  - Numbers change between the spring and fall rosters: Bracy went from #20 to #7.

## Muscle bodies (2026-11-30)
The user's two OBJ exports (`OneDrive/Documents/sdfdf.obj`, a medium-skin player, and `nga.obj`, a dark-skin player) hold the muscle body he wants on every player.
- **Where the muscles are:** the body parts are the groups named after the Roblox account (`Coopman281`–`285` and `Jamaljohnson7381`–`7385`: legs, arms, torso). Their texture is the 1024x512 R6 composite atlas (`Coopman281_diff.png`, `Jamaljohnson7381_diff.png`), which is skin plus muscle shading. The jersey, pants and pads are separate meshes on top.
- **Watch out:** both exports went into the same folder, so shared names (`Basetorso1_diff`, `Nose1_diff`, `Customhead1_diff`) were overwritten by the second export. The body atlases have unique names and survived.
- **Skin tones in the references:** flat skin is 174,109,76 (sdfdf) and 87,56,40 (nga).
- **Method** (`tools/body_muscles.py` in the repo, headless Blender 5.2):
  1. Read the player's skin from the head material (the `Mix` node's Color1, linear, converted to sRGB).
  2. Recolour the muscle atlas by luminance ratio to that skin.
  3. Import the reference body parts with `use_split_groups`.
  4. Turn them to face the rig, using the leg-to-leg axis.
  5. Fit each part into the matching limb box of the grey `Object_19`.
  6. Skin each part 100% to its bone.
- **Rig gotcha:** the Sketchfab R6 rig's rest pose lies flat and its pose stands it up. Map vertices back into rest space limb by limb (inverse of `body.matrix_world @ A⁻¹ @ (pose.matrix @ bone.matrix_local⁻¹) @ A`), or the body gets turned twice.
- **Shading pick:** dark players use nga's shading and lighter players use sdfdf's.
- **Test pair:** App State's Aaron Klark #99 and Carson Slone #5, saved in `assets/players/body-test/`. Waiting on the user's OK before the other 698.
- **Rolled out to all 700 (2026-11-30, the user: "Yes, do all of them"):** 40 offense and 660 defense.
  - **Tools:** `tools/run_bodies.py` (6 parallel headless Blenders, resumable, logs to `_bodies_log.jsonl`) runs `tools/body_muscles.py`. The reference bodies are cut down to `ref_light.blend` / `ref_dark.blend` plus the two atlases.
  - **Output:** `Downloads/.../Stadium Face Pilot/With bodies/`, zipped as `Offsense - R6 Models with muscle bodies.zip` and `Football R6 - 660 Players with muscle bodies.zip`.
  - **Muscle shading:** 645 light and 55 dark, picked by head-skin brightness.
  - **Problems:**
    - Blender crashed with an access violation on one player (Tulain's Ed Smyth IV #45); a re-run fixed it.
    - Appended objects need `view_layer.update()` before reading `matrix_world`, or the OBJ's 90° X turn is missed and legs match to arms.
  - **Check:** every preview was auto-checked (torso, arms and legs saturated, not gray), and all 700 were looked at in 6 mosaics. Zero suspect.
  - **Skin decided (2026-11-30, the user: "Keep as is"):** bodies keep each face's own skin, even where it is lighter than the nga reference (87,56,40). Don't darken them.

## Gear analysis and a provenance catch (2026-11-30)
- **Source:** `sdfdf.obj` and `nga.obj` are not the user's own avatars. They are `Coop_man28` and `JamalJohnson738`, other players' characters saved in the RTG save-instance files (see the pilot section). So the muscle atlases used for the 700 bodies are someone else's avatar clothing. Before any upload, replace them with Codex-painted muscle shading (same `body_muscles.py`, new atlas).
- **Gear on the two references** (z is height in studs; feet are at about 10.1):
  - **Head:**
    - helmet shell and facemask: about 18 accessory pieces, 0.6–5k tris each
    - chinstrap
    - mouthguard (`Axgrdm51`)
    - visor and visor clips (nga only)
    - face mask / neck gaiter (`Mask1`, nga only)
  - **Torso:**
    - jersey (`Basetorso1`, a box shell over the torso plus `L/Rshoulder1` caps)
    - turtleneck / neck roll (5 pieces, nga)
    - hanging towel at the front (`HangingNeon1`, nga)
    - back plate / hip piece (`Handle20`, nga)
  - **Arms:**
    - 20 sleeve/arm-band rings (nga)
    - turf tape on both forearms
    - wrist band (`Adbandr1`)
    - gloves
  - **Legs:**
    - pants (`L/Rpant1`, thigh shells)
    - leg sleeves (nga)
    - socks
    - cleats
    - long towel down the side (`Longtowel1`)
- **How to proceed:** build our own version of each piece in Blender, team-coloured, textures by Codex, and fit it to the R6 rig the same way the bodies were fitted. Use the references for size and placement only.
- **The user's gear spec (2026-11-30):**
  - each player's own number on the jersey, in his team's colours;
  - the cleats he really wears;
  - only the accessories he really wears (sleeves, gloves, visor, towel and so on).
  - The user again said the RTG avatar files are his. They still show other usernames and RTG-group assets, so Claude builds our own pieces to this spec unless Creator Hub shows the asset ids under the user's account or group.
- **All-player zip (2026-11-30):** `Stadium Face Pilot/QBE Players - all 700 (Blender).zip` (766 MB).
  - Paths: `Offense/<Name> <#> - Offense.blend` and `Defense/<Team>/<Name> <#> - Defense.blend`; no name clashes.
  - These are the "With bodies" files, so the muscle shading (supernaut1972's catalog shirt/pants) still needs swapping before any upload.
- **Real gear for the two test players** (from App State's own 2026 game photos, researched 2026-11-30):
  - **Uniform (Nike):**
    - Home jersey: black, with white numbers outlined in gold on the front, back and shoulders.
    - Sleeve caps: two gold bands.
    - Pants: black. Gold pants are the alternate.
    - Helmet: matte black.
  - **Aaron Clark #99 (DT):**
    - Cleats: all-black Nike mid-cuts with black spats, and a white sock top showing.
    - Hands and wrists: white gloves; white tape on both wrists.
    - Towel: white, tucked at the front centre.
    - No visor and no arm sleeves.
    - Possibly a black band below one knee.
  - **Carson Sloan #5 (LB):**
    - Cleats: black/dark-grey low Nike with a white swoosh; black crew socks.
    - Hands and wrists: white gloves; white wrist tape.
    - Arm sleeve: one black full sleeve, probably on the left arm.
    - Towel: white, at the right hip.
    - No visor; eye black.
- **Files opened grey (fixed 2026-11-30):** the workshop's .blend files were saved with every 3D viewport in Solid mode, so the face and skin didn't show even though they were packed.
  - `tools/fix_player_files.py` switches every viewport to Material Preview, purges the leftover reference material, packs everything, saves with no .blend1 backup, and writes `Textures/<player> - face.png` and `- body.png`.
  - All 700 were fixed with 0 problems.
  - The full zip is rebuilt with each blend plus its Textures folder (2,100 files, 988 MB).
