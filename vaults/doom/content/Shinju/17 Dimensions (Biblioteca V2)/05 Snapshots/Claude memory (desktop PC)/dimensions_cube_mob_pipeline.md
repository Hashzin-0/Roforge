---
name: dimensions-cube-mob-pipeline
description: "How Dimensions' mobs are built (2026-09-30) - Minecraft box models from Mojang geometry, every skin pixel baked as a studded brick into atlas Textures, rigged with Motor6Ds at Minecraft pivots, animated client-side by MobPoses/MobAnimator"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-09-30T19:56:04.033Z
---

**User's art direction (2026-09-29/30):** mobs must be built ONLY from cubes, with a stud-brick texture over the whole model like the friend's reference (a voxel plant made of small studded bricks). They must be instantly recognizable, and the user said not to worry about copyright. The user rejected the AI `generate_mesh` output ("keep it all cubes", "no weird shapes"). Mesh prompts containing "Minecraft"/"Lego" also fail moderation. The user wanted the models lined up right next to `Workspace.Seek`.

**Pipeline**, in `C:\Users\<you>\Downloads\Dimensions_handoff\mcpack\`:

- **Sources.** `src/` holds Mojang's official bedrock-samples, fetched from GitHub raw: `models/entity/*.geo.json`, the skins (PNG/TGA) and `animations/*.animation.json`. minecraft.wiki blocks scripts; GitHub works.
- **Mob definitions.** `lib/mobs.js` defines the boxes in Bedrock pixel coordinates (feet at y=0, facing -Z). Roblox X = -Bedrock X. The Enderman and Blaze rest poses come from the Java model code, because their Bedrock geo is driven by animation.
- **Build.** `lib/build.js` bakes every skin pixel into a studded brick: bevel, stud shadow, highlight, ±6% jitter, and a dark line at face edges. It packs faces into 1024-wide atlas pages with a 2px gutter and writes `out/<Mob>.json` manifests. Run it with `node lib/build.js`. The output is deterministic, so re-uploading after an unchanged rebuild isn't needed.
- **Face mapping, verified in Studio with a debug atlas:**
  - Front←front, Back←back, Right(+X)←the region left of the front (`u, v+d`), Left←`u+d+w, v+d`, Top←top, Bottom←bottom flipped horizontally.
  - A mirror flag flips every face and swaps Right/Left.
  - The Texture atlas crop is StudsPerTile = faceSize·pageW/cellW and Offset = +faceSize·cellX/cellW.
  - Face U/V axes: Front/Back = X,Y; Right/Left = Z,Y; Top/Bottom = X,Z.
- **Studio builder.** `out/McBuilder.luau` builds from a manifest: a Part per box, a Texture per face, HRP + Humanoid (R15, HipHeight), a Motor6D per joint at the Minecraft pivot with axes in the model frame, and attributes AnimRig and PackScale. `out/PosePreview.luau` poses anchored models in Edit.
- **Uploads.** Serve `out/` with `node tools/serve.js <fresh port> .../mcpack/out` and run upload_image. The page asset IDs are in `out/assets.json`.

**Animation code in the game:**
- `ReplicatedStorage/Combat/MobPoses.luau` holds the pure poses for the archetypes Biped (Zombie), Tall (Enderman, jaw), Rider (Chicken Jockey), Blob (Slime), Floater (Blaze rods), Golem (Iron Golem) and Brute (Warden).
- `StarterPlayerScripts/FPS/MobAnimator.luau` writes Motor6D.Transform in PreSimulation, with LOD at 70/220 studs. It's started from `FPS/Init.client`.
- `MobAI` writes the attributes MobState, MobAttackSeq + MobAttackWindup and MobAggroSeq.
- `MobRegistry.onDeath` anchors the root of AnimRig mobs, so the death fall isn't doubled by physics.

**Installed 2026-09-30:**
- The 6 cube templates are in `ServerStorage.Mobs` under the old names. The originals are in `ServerStorage.ArchivedMobs`.
- The Iron Golem (the wave-5 mini boss for the fandom plan) is in `ServerStorage.MobPack`, not in Mobs: MobTemplate would auto-register it into the endless spawn pool.
- The Warden got an explicit Hitbox (11×16.5×4) and AttackRange 10.

**Gotchas:**
- screen_capture with camera_position/look_at params renders a black world. Set `workspace.CurrentCamera.CFrame` via execute_luau, then capture with no params.
- Subagents hit the session usage limit mid-task twice. A half-written `MobAnimProfiles.luau` (unused) was left behind; its syntax error is fixed.

The wave plan these mobs serve (infinite waves, a fandom switch every 10, a mini boss on wave 5, a boss on wave 10) is now built: Minecraft waves 1-10, SCP waves 11-20 (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_scp_fandom|dimensions-scp-fandom]]). See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_popup_redesign|dimensions-popup-redesign]] for the UI work, [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]].

**2026-09-30 follow-ups:**
- Mob sounds are in `mcpack/out/sounds.json`, installed by `out/InstallSounds.luau` (Edit mode) onto each template's HRP. The names Aggro, Hurt and Death drive MobEffects. "Voice" is the client ambient noise (MobAnimator, every 5-11s within 90 studs). All are free Creator Store Minecraft SFX, and all 24 were verified to load.
- The Slime's HRP was lifted (HipHeight 1.12). With HipHeight 0 the Humanoid fell through the world, and the wave stalled on empty models. MobRegistry now destroys a mob whose root leaves the world.
- Background music is `StarterPlayerScripts/FPS/MusicPlayer.luau`: 8 DistroKid phonk tracks at volume 0.22, toggled by a "Music" option in SettingsConfig.
- Explosion sounds were lowered to about 40% in `ReplicatedStorage/Combat/VFX/Explosion.luau`.

**2026-09-30, more mobs:**
- Added the Creeper (the Boomer row now uses `Model="Creeper"`), Skeleton (a Caster with arrow-coloured shots), Spider (explicit body hitbox; legs use Minecraft ZYX rest angles), Husk, and **Verity**.
- Verity is the trending smiley-ball horror meme the user asked for: a yellow voxel ball of 6 overlapping boxes, with a painted smile, and a toothy grin in `<Face>Alt` textures that MobAnimator swaps in when it's angry.
- The definitions are in `mcpack/lib/mobs_extra.js`, installed with `out/InstallNew.luau`. The mobs appear in authored waves 2-5.
- New archetypes: Quad, Spider and Ball.
- **Studio camera lock:** leaving `CurrentCamera.CameraType = Scriptable` (my screenshot setup) got saved into the place and froze the user's editor camera, even after a restart. The execute_luau tool also seems to restore the pre-call CameraType. The fix: set it to Fixed inside a `task.delay` so the change lands after the call ends. Do this after every screenshot.
- **Friendly Verity** (the user asked for it on 2026-09-30) is the one deliberate exception to "all cubes." It is a smooth yellow sphere with a smiley face, built directly in Studio rather than from a manifest.
  - Parts: a Ball Part (radius 3, same 6x6x6 size as evil Verity) with Decal "Face" rbxassetid://109090501132605, and a Motor6D "Root" from the HRP.
  - Attributes: AnimRig="Roll" and RollRadius=3. MobAnimator uses a stride rate of 1/RollRadius, so the rolling exactly matches distance travelled. There are no alt faces; it always smiles.
  - Stats: a weak, fast melee bumper (HP 60, speed 18) that spawns in waves 2 and 3.
  - The face was traced from the user's reference picture (small oval eyes, a wide thin smile with flicks at the ends) using `mcpack/lib/friendly_face.js`, then cleaned into ellipses and a smoothed stroke by `friendly_face_clean.js`. The ball colour is lemon 232,214,38.
- **Gotcha: cube mob parts are `CanQuery = false`** (McBuilder sets it), so no raycast can see them, even with an Include filter. Headshots never registered because of this; fixed 2026-09-30 by testing each head as a box with `Ray_Enters_Box` in Action_Handler. Any future "did this ray hit part X of a mob" check must use box maths or the combat Hitbox, not a raycast. The server also holds rigs in their rest pose, because MobAnimator only animates on the client.

**Ender Dragon (wave 10 boss, 2026-09-30):**
- Source and assembly: `mcpack/lib/mobs_dragon.js`. Bedrock's ender_dragon geo is a parts kit; the 5-segment neck, 12-segment tail and the leg/wing chains are assembled from Java EnderDragonRenderer offsets.
- Model: 65 parts, scale 0.15 (user asked for bigger; about 37 studs wingspan, 39 long). Lifted so it hovers on HipHeight 8.55. Changing scale leaves the atlas pages byte-identical, so no re-upload is needed; only the manifest and the template are rebuilt.
- Atlas: 2 pages, using `def.dedupe` (a build.js opt-in so identical skin regions share one cell). The left side is NOT mirrored, so it shares cells with the right.
- Animation: MobPoses "Dragon" (wing beat, neck/tail ripple, tucked legs).
- Combat: Caster fireballs from `Special.MuzzlePart = "SnoutHead"` (new MobSpecials option). The snout and jaw parts end in "Head" so they count for headshots.
- Selection: Tier 6, so WaveConfig.Get picks it on waves 10, 15, 25, and alongside the Warden from wave 20.
- Sounds are in sounds.json "Ender Dragon".
- **Scary Verity:** a tall humanoid, built by a subagent in `lib/mobs_scary.js`. The user asked for slender and less blocky: 12 studs, 42 parts, a stepped-egg head split into a "Head" face band plus HeadShell/HeadFace strips (Head_Parts counts names starting or ending with "Head"). Animation archetype "Lanky", LegPixels 41. Note the subagent paint uses absolute pixel coordinates, so reshaping means repainting.
- **Dragon flight (2026-10-01):** `ServerScriptService/Combat/DragonFlight.luau` flies any row that has a `Flight` table, using Minecraft-style phases (Takeoff, Circle, Strafe with fireballs via `MobSpecials.FireAt`, Charge dive with contact damage, Climb).
  - Movement: the HRP is unanchored, server-owned and driven by AlignPosition/AlignOrientation, so clients see smooth interpolation. The Humanoid has PlatformStand on and the HRP has CanCollide off.
  - MobAI.think returns early for flyers after choosing a target.
  - MobAnimator feeds `turn`/`climb` inputs. `FULL_RATE[archetype]` skips the distance LOD; the dragon's wingbeat stuttered at half rate.
  - **Animation gotcha:** never compute a phase as `t * rate` when the rate varies. The wing angle jumps every time the rate changes, and the jumps grow with `t`. That was the "buggy dragon". Use a constant rate or an integrated phase.
- The Warden's base HP is 3500 (it was 7200; the user said the wave 5 boss had too much health).
