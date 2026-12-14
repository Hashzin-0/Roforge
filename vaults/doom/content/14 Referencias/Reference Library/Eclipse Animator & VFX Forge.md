---
tags: [research, animation, vfx, roblox, plugins]
updated: 2026-10-25
---
# Eclipse Animator & VFX Forge

Back to [[Reference Library]] · [[animator]] · [[vfx-audio-artist]] · [[Eclipse Animation Prompt]]

## Eclipse Animator
Roblox Studio animation plugin by riftkuro and Seven ("just7" on YouTube). Seen as the successor to Moon Animator 2. Vanta already uses it: Samurai Game's 82 combat clips were published from Eclipse.

**Features** (official tutorial and the Creator Store; fan wikis add claims that aren't verified):
- Keyframes: insert, delete, scale, split. Blender-style grab, rotate and scale, with global or local axes.
- IK per limb, unparenting for complex rigs, live editing while the timeline plays, any Roblox rig type.
- **Blender bridge:** imports a Blender armature and moves animation both ways (Blender → Eclipse and Eclipse → Blender). This is the hook for the Blender → Studio keep-route (eclipse_blender is already installed in Blender).
- Camera previewer with Blender camera controls (Shift+MMB, MMB). Motion paths, onion skin, effects, and live sessions with other animators.

**Shortcuts:** V insert key · X delete · M split · G grab · R rotate · B onion skin.

**Known quirks:**
- From Vanta's own Samurai Game publishing (see Samurai Game): the export **title field appends instead of replacing**, giving names like "Eclipse Animation 2", so log names yourself. **Click the timeline before exporting**, because the export icon toggles its dialog.
- Clips that play differently in game than in the animator: Roblox runs automatic processing on imported rigs whose bones have standard names. Renaming bones (e.g. `Head` → `H`) helped one DevForum team. That matches the vault's "unique bone prefixes" rule for Blender imports ([DevForum](https://devforum.roblox.com/t/moon-animator-not-working/4670266)).
- No Eclipse-specific bug list was found online. Ask in the Eclipse Discord (~12.6k members).

**Watch first:**
| Video | Why |
|---|---|
| [Eclipse – Official Tutorial](https://www.youtube.com/watch?v=kBKwmw2hcSk) (just7, 417k views, 13 min) | From the makers: keyframes, cameras, motion paths, live sessions, effects, Blender rig import |
| [Eclipse is Moon Animator 2 but better](https://www.youtube.com/watch?v=qjAIG9ZUsPY) (147k) | Side-by-side with Moon. Useful if you know Moon |
| [Eclipse Animator Full Guide](https://www.youtube.com/watch?v=X0t-XwtU9UY) (ItzVexo, 11 min) | Walkthrough for beginners |
| [ECLIPSE ANIMATOR IS GOATED](https://www.youtube.com/watch?v=Reh6VVwiRZw) (Natita) | An animator's real workflow, with a finished combat piece |
| [The New Roblox Animation Meta](https://www.youtube.com/watch?v=SwGHSJWExLc) | How the community uses it |
| [Reanimating a 2-year-old animation](https://www.youtube.com/watch?v=fYKCNlhH1Nk) | Before and after, so you see what the tools add |

**Official Creator Store listing (read 2026-10-25):** **$19.99**, by @riftkuro, 99% of 10k votes, 7.5k reviews. Created 14 Oct 2026, updated 24 Oct 2026, **v1.098**. The listing's own feature list adds what the fan wikis missed: **Graph Editor, Physics, Dynamic Parenter, Animation Layers, Grease Pencil, a pose/animation/face Library, bone pivot editing, a Video Previewer that syncs with the timeline (for reference footage), and a Module Exporter that turns animations and cutscenes into scriptable files.** Community group: Seventh Eclipse. Ignore "free Eclipse" videos; the price is on the listing.

## VFX Forge
Roblox Studio VFX plugin by **zilibobi** ([DevForum](https://devforum.roblox.com/t/plugin-vfx-forge-an-advanced-custom-vfx-system/3867553) · [Creator Store](https://create.roblox.com/store/asset/133927382668067/VFX-Forge) · [itch.io](https://zilibobi.itch.io/vfx-forge) · [GitHub emit module](https://github.com/zilibobi/forge-vfx)).

**Features:** particles, beams, trails, **mesh VFX and decal flipbooks**, beam flipbooks, 3D Béziers (multi-point, cubic presets), lightning, custom tween properties, rock effects, spin models, camera shakes, screen effects, path visualisation, retime/resize, recolour.

**How to use:** select a VFX instance to show the UI. Press **`** (backquote) to add an effect, and Ctrl+` to hide the UI.

**In game:** the **Emit Module** (GitHub, v2.4.0) plays Forge effects at runtime. Require it, call `init()` once, then emit from an instance. This replaces hand-written EmitCount/EmitDelay scripts like the ones in [[Clash Anim]].

**Emit Module API** (from [docs.zilibobi.dev](https://docs.zilibobi.dev/vfx-forge/module/usage/)):
- Install: Wally `ForgeVFX = "zilibobi/forge-vfx@2.4.0"`, npm `@zilibobi/forge-vfx`, or the .rbxm from GitHub releases (the model is named `forge-vfx`, so rename it).
- Client: `vfx.init()` once, then `vfx.emit(effectA, effectB, ...)`. It returns an `env` whose `Finished` is a Promise (`env.Finished:finally(fn)`). Server `init` is optional and only sets up collision groups. `vfx.deinit()` stops it.
- Emit at a character (community pattern): clone the effect model → `PivotTo(hrp.CFrame)` → parent → `shared.vfx.emit(model)` → destroy after it finishes.
- Animation sync: there's no built-in sequencer. Fire `emit` from `AnimationTrack:GetMarkerReachedSignal("Hit")`.
- Licence: the GitHub module is source-available copyleft, **for use only inside Roblox games** (the docs footer says MIT, which conflicts).
- Weak spots: docs unfinished (last updated Aug 2025), the curve editor is stateless (reload saved curves), and sound emission was announced but not confirmed.

**Official listing (read 2026-10-25):** **$14.99** on the Creator Store, store build v2.1.0 (created Aug 2024, last updated 4 Jan 2026). Buying there still gives access to all updates through the community server.

**Updates** are no longer on the Creator Store. They come from itch.io and the community Discord, and version numbers disagree across sites (v2.1 on itch.io, emit module 2.4.0). Check the version before relying on a feature.

**Watch first:**
| Video | Why |
|---|---|
| [VFX Forge – ULTIMATE Beginner Guide](https://www.youtube.com/watch?v=mz9wyhawm_c) (Zorgraxion, 24k) | Full tour |
| [Bézier projectile with VFX Forge](https://www.youtube.com/watch?v=YzvmruBN8tw) (zilibobi, by the maker) | Projectile moves: Lensflare beams, Hexcharge chips, Stormanvil maul throw |
| [Mesh VFX with flipbook](https://www.youtube.com/watch?v=C2aZSfmZYs8) (DoubleCats) | Slashes and shockwaves |
| [Particles rotating around an axis](https://www.youtube.com/watch?v=7PHy8txNqro) (DoubleCats) | Auras and charge-ups |
| [Easy Mesh VFX step by step](https://www.youtube.com/watch?v=yPXMIWc4_og) | Mesh VFX basics |

## Camera cutscenes (ultimates, wall combos)
No documentation was found for Eclipse's Module Exporter beyond the listing line, so try it on a test cutscene first. Proven community routes:
- **Camera rig route** (Moon-era, works the same way): animate a camera part on a rig → export the KeyframeSequence → Save to Roblox → play it on the rig's AnimationController in game, then set `Camera.CameraType = Scriptable` and copy the part's CFrame every RenderStepped ([DevForum](https://devforum.roblox.com/t/animating-players-camera/967695), [open-source camera rig](https://devforum.roblox.com/t/open-source-in-game-camera-rig/1001900)). Run it on the client only, triggered from the server.
- **Blender camera route:** animate the camera in Blender and bring it in ([Blender → Roblox camera cutscene](https://devforum.roblox.com/t/blender-roblox-camera-cutscene/2847027), [The Batman's Blender OAE object-animation importer/exporter](https://devforum.roblox.com/t/the-batmans-blender-oae-v135-object-animation-importerexporter/2983167)). This pairs with Blender Mega Prompt 4 (ultimate cutscene layout).
- **Cutscene players:** [Mango cutscene service](https://devforum.roblox.com/t/mango-a-new-cutscene-service/2848166) plays cutscenes made in animation editors. CutsceneService (Bézier) is in [[Tools & Plugins]].

## How the two fit together
1. Block the move in Blender or Eclipse at **60 fps** (Dokkōdō rule from Samurai Game).
2. Put **markers** on the clip in Eclipse (`Windup`, `Hit`, `Release`, `End`).
3. Build the effect in VFX Forge, then fire it from the marker with the Emit Module, so the VFX stays in time with the animation.
4. Use Forge camera shakes on `Hit` only. Shake on every frame makes it mush.

## Sources
[Eclipse wiki guide](https://eclipseanimatorroblox.wiki/guide/eclipse-animator) · [eclipse-animator.com](https://eclipse-animator.com/) · [roonby full guide](https://roonby.com/2026/10/17/eclipse-animator-full-guide-how-to-install-and-use-it-in-roblox-studio/) · [aprasi guide](https://www.aprasi.com/blogs/trending-topics/eclipse-animator-roblox-the-complete-guide) · [VFX Forge DevForum](https://devforum.roblox.com/t/plugin-vfx-forge-an-advanced-custom-vfx-system/3867553) · [forge-vfx GitHub](https://github.com/zilibobi/forge-vfx/)
