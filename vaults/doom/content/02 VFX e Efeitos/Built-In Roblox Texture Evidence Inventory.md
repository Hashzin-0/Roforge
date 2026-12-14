---
tags: [roblox, vfx, texture, evidence, inventory]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/assets
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Fire
  - https://create.roblox.com/docs/reference/engine/classes/ForceField
  - https://create.roblox.com/docs/reference/engine/classes/Smoke
  - https://create.roblox.com/docs/reference/engine/classes/Sparkles
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AssetService
  - https://create.roblox.com/docs/reference/engine/classes/EditableImage
  - https://create.roblox.com/docs/reference/engine/datatypes/Content
  - https://create.roblox.com/docs/reference/engine/classes/Sky
  - https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/classes/ImageHandleAdornment
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/classes/PluginMenu
  - https://create.roblox.com/docs/reference/engine/enums/ProximityPromptStyle
  - https://create.roblox.com/docs/reference/engine/classes/StudioService
  - https://create.roblox.com/docs/reference/engine/classes/InputActionLabel
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/create-basic-visual-effects
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes
  - https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls
  - https://devforum.roblox.com/t/recreating-the-classic-fire-object-in-a-particle-emitter/2885322
  - https://devforum.roblox.com/t/explosion-sizing-help-needed/3896133
  - https://devforum.roblox.com/t/roblox-changing-uploaded-decal/1599329
  - https://devforum.roblox.com/t/lost-built-in-texture-rbxassettexturessmokepng/425558
  - https://devforum.roblox.com/t/the-smoke-texture-i-was-using-is-gone/45917
  - https://devforum.roblox.com/t/list-of-built-in-roblox-imagestextures/2960345
  - https://devforum.roblox.com/t/advanced-particle-tutorial/19165
---
# Built-In Roblox Texture Evidence Inventory

This is the set of built-in texture paths currently observed in the vault's Studio notes. It is **not a complete Roblox client texture catalog**. Creator Hub explains the `rbxasset://` URI and shows `sparkles_main.dds` in a Beam example, but it does not enumerate the files in `textures/` or `textures/particles/`. It also documents defaults/examples from other property categories; those exact paths are separated below because they are not particle-texture recommendations. The URI points into Roblox's content folder on the user's device. The current guide gives Windows examples under `%LOCALAPPDATA%\Roblox\Versions\<version>\content` and `C:\Program Files (x86)\Roblox\Versions\<version>\content`; that is a location description, not a directory listing or confirmation that a candidate file exists in a given build. Record the target OS and exact Studio/client build for every later probe. [Asset URIs](https://create.roblox.com/docs/projects/assets) · [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

There is also a dated compatibility warning from a 2017 Developer Forum reply: it says some packaged paths were hard-coded and had no guarantee of continuing to work, and advises developers to expect them to break without notice. The thread also includes a Roblox staff explanation of a migration that removed a legacy path. This is historical forum guidance, not a current API contract, but it reinforces that `rbxasset://` discoveries are fragile. Use built-ins as quick prototypes; prefer an authored, owned image asset for a stable production dependency when a sprite matters. [2017 Developer Forum thread](https://devforum.roblox.com/t/the-smoke-texture-i-was-using-is-gone/45917)

### Current official-documentation recheck (2026-11-01)
A targeted current review of Creator Hub's [Asset URI guide](https://create.roblox.com/docs/projects/assets), [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter), [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters), [Beams guide](https://create.roblox.com/docs/effects/beams), [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam), and official VFX tutorials surfaced no additional packaged particle-texture URI beyond the already registered `rbxasset://textures/particles/sparkles_main.dds` Beam sample. The Asset URI guide defines `rbxasset` as Roblox's content folder on the user's device and lists Windows locations containing a `<version>` directory; it provides no texture-file inventory. Capture OS and exact Studio/client build with future observations, and do not treat the local path description as confirmation that a candidate URI loads through `EditableImage`. The particle guide describes a default white sparkle without naming its URI; the ParticleEmitter API sample and current basic, volcano, and waterfall tutorials use `rbxassetid://` cloud assets for their shown textures. Targeted Creator Hub searches for `fire_main.dds`, `smoke_main.dds`, and `explosion01_shockwave_main.dds` did not surface another official packaged-path example. This search result does not prove those files are absent from the Roblox package. The ParticleEmitter API now also documents `TextureContent` as its `Content` equivalent of `Texture` and says it supports asset URIs; this is a stronger probe input shape, but it does not confirm that packaged paths load through `AssetService:CreateEditableImageAsync()`. Its sample still uses an uploaded ring image and separately assigns a `NumberSequence` to `ParticleEmitter.Transparency`; that emitter property controls transparency across particle lifetime and is not a report of inspecting the referenced image's stored alpha channel. The API lists `Texture` and `Transparency` as separate properties. No complete directory or alpha/channel evidence was found, so the observed particle count, community-lead count, and official non-particle count remain unchanged. The catalog stays open.

An additional exact-prefix Creator Hub search on 2026-11-01 found no new packaged particle path. Results repeated the Beam sparkle URI and non-particle examples already registered here, including the six Sky face defaults, the ScrollingFrame scroll cap, controller icons, and Studio PluginMenu icons. A targeted Developer Forum search for `rbxasset://textures/particles/` repeated existing reports for `fire_main.dds`, `smoke_main.dds`, `sparkles_main.dds`, `explosion01_core_main.dds`, and `explosion01_shockwave_main.dds`; it surfaced no additional distinct candidate. One result contained duplicated path prefixes in its text, so those malformed strings were not treated as URI leads. Search-index coverage is not a package directory listing. [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam) · [Sky API](https://create.roblox.com/docs/reference/engine/classes/Sky) · [ScrollingFrame API](https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame) · [UserInputService API](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [PluginMenu API](https://create.roblox.com/docs/reference/engine/classes/PluginMenu) · [Developer Forum search](https://devforum.roblox.com/search?q=rbxasset%3A%2F%2Ftextures%2Fparticles%2F)

A targeted check of the official [Beam.yaml](https://github.com/Roblox/creator-docs/blob/main/content/en-us/reference/engine/classes/Beam.yaml) and [ParticleEmitter.yaml](https://github.com/Roblox/creator-docs/blob/main/content/en-us/reference/engine/classes/ParticleEmitter.yaml) source files found no `sparkles_main.dds` string in those structured API files. The rendered Creator Hub Beam page still contains that path in its code sample; the rendered page is the current official path evidence. This shows that searching the repository YAML alone misses at least that sample and cannot serve as a complete texture index. No path counts change.
## Observed paths

The note embeds two labeled overall-effect captures, not a per-texture comparison sheet. A third file with the `test-002` prefix is now embedded there as an unlabelled scene artifact: it shows warm streaks around the dummy, but no URI or emitter settings tie it to a specific path. It adds no per-texture appearance or alpha evidence. No source-image or alpha-channel inspection was recorded.

The built-in contact-star observation has a proposed generated alternative in [[Runtime-Generated Contact Star Particle Recipe]]. That alternative is not a claim that the generated sprite matches the packaged image; compare them under a controlled, same-value fixture before changing the recommendation.

The observed `SquareParticle.png` streak also has a generated alternative in [[Runtime-Generated Directional Streak Particle Recipe]].

|---|---|---|---|---|
| `rbxasset://textures/particles/explosion01_shockwave_main.dds` | Appeared as a faint glow, not a clear ring. | **Unknown.** No alpha inspection was recorded. | Do not use it as a ring. For an untextured radius cue, see [[Explosion and Projectile Effect Recipes#No-upload segmented ring proposal]]: 16 non-colliding segments with a `0.06 × 0.04` stud cross-section expand over `0.28 s`; all values are proposals. | Directly reported from one Studio test; no ring comparison sheet is saved. |
| `rbxasset://textures/particles/smoke_main.dds` | Drew as a visible square box when used alone. | **Unknown.** The old test note claimed `_main.dds` textures had no alpha, but no file/channel inspection supports that general claim. | Omit it as soft standalone smoke. [[Fire and Smoke Particle Recipes#Smoke limitation]] records why there is no verified no-upload smoke recipe. | Square appearance is a direct Studio observation; actual alpha channel remains unknown. |

Its texture notes are useful single-scene observations, not an exhaustive asset survey or a channel-level audit. The statement that all `_main.dds` files lack alpha has been deliberately downgraded to **unverified**; a filename suffix and a visible square do not establish the stored alpha values.

## Officially documented paths outside particle effects

The paths below appear in current Creator Hub references as an example or default for a different property. They show that specific content paths are documented; they do **not** show the file's alpha channel, a sprite silhouette at VFX scale, or that it is a good `ParticleEmitter` texture. Keep its documented property role as the only supported use. No alpha inspection or VFX appearance capture is recorded for these paths.

| URI | Current documented role | Appearance / alpha evidence | VFX decision |
|---|---|---|---|
| `rbxasset://textures/face.png` | Creator Hub's `rbxasset` URI example; the Humanoid reference also uses it for a character face texture. [Assets](https://create.roblox.com/docs/projects/assets) · [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) | Not visually characterized by those references; alpha **unknown**. | Keep it in its face-texture context; no effect use recommended. |
| `rbxasset://textures/sky/sky512_bk.tex` | Default back image for `Sky.SkyboxBk`. The Sky reference also lists defaults for the other skybox faces. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/sky/sky512_dn.tex` | Default bottom image for `Sky.SkyboxDn` / `SkyboxDownContent`. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/sky/sky512_ft.tex` | Default front image for `Sky.SkyboxFt` / `SkyboxFrontContent`. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/sky/sky512_lf.tex` | Default left image for `Sky.SkyboxLf` / `SkyboxLeftContent`. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/sky/sky512_rt.tex` | Default right image for `Sky.SkyboxRt` / `SkyboxRightContent`. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/sky/sky512_up.tex` | Default top image for `Sky.SkyboxUp` / `SkyboxUpContent`. [Sky](https://create.roblox.com/docs/reference/engine/classes/Sky) | Sky property/default documented; image appearance and alpha **unknown** for this catalog. | Use only as evidence of a skybox path, not as a particle sprite. |
| `rbxasset://textures/ui/Scroll/scroll-top.png` | Default top cap texture for the vertical scrollbar in `ScrollingFrame` (rotated for the horizontal case). [ScrollingFrame](https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame) | UI role documented; appearance and alpha **unknown** for this catalog. | Keep in its scrollbar role; not a VFX suggestion. |
| `rbxasset://textures/SurfacesDefault.png` | Default image for `ImageHandleAdornment.Image`. [ImageHandleAdornment](https://create.roblox.com/docs/reference/engine/classes/ImageHandleAdornment) | Default property value documented; appearance and alpha **unknown** for this catalog. | No particle/effect use is established. |

### Legacy UserInputService input images

The current `UserInputService` reference lists the following legacy key images. This table is official path/key-code evidence, not a recommendation to hard-code these filenames in new interfaces. For most input hints, Roblox recommends `InputActionLabel`; for advanced or custom interfaces that need a direct image, `GetImageForKeyCode()` returns a platform-specific image. The source does not describe the legacy files' appearance or alpha. [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService) · [InputActionLabel](https://create.roblox.com/docs/reference/engine/classes/InputActionLabel)

| KeyCode | URI | Appearance / alpha evidence | VFX decision |
|---|---|---|---|
| `Enum.KeyCode.ButtonX` | `rbxasset://textures/ui/Controls/xboxX.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonY` | `rbxasset://textures/ui/Controls/xboxY.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonA` | `rbxasset://textures/ui/Controls/xboxA.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonB` | `rbxasset://textures/ui/Controls/xboxB.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.DPadLeft` | `rbxasset://textures/ui/Controls/dpadLeft.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.DPadRight` | `rbxasset://textures/ui/Controls/dpadRight.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.DPadUp` | `rbxasset://textures/ui/Controls/dpadUp.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.DPadDown` | `rbxasset://textures/ui/Controls/dpadDown.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonSelect` | `rbxasset://textures/ui/Controls/xboxView.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonStart` | `rbxasset://textures/ui/Controls/xboxmenu.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonL1` | `rbxasset://textures/ui/Controls/xboxLB.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonR1` | `rbxasset://textures/ui/Controls/xboxRB.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonL2` | `rbxasset://textures/ui/Controls/xboxLT.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonR2` | `rbxasset://textures/ui/Controls/xboxRT.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonL3` | `rbxasset://textures/ui/Controls/xboxLS.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.ButtonR3` | `rbxasset://textures/ui/Controls/xboxRS.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Thumbstick1` | `rbxasset://textures/ui/Controls/xboxLSDirectional.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Thumbstick2` | `rbxasset://textures/ui/Controls/xboxRSDirectional.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Backspace` | `rbxasset://textures/ui/Controls/backspace.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Return` | `rbxasset://textures/ui/Controls/return.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.LeftShift` | `rbxasset://textures/ui/Controls/shift.png` | Both Shift key codes map to the same legacy image; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.RightShift` | `rbxasset://textures/ui/Controls/shift.png` | Both Shift key codes map to the same legacy image; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Tab` | `rbxasset://textures/ui/Controls/tab.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Quote` | `rbxasset://textures/ui/Controls/apostrophe.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Comma` | `rbxasset://textures/ui/Controls/comma.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Backquote` | `rbxasset://textures/ui/Controls/graveaccent.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Period` | `rbxasset://textures/ui/Controls/period.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |
| `Enum.KeyCode.Space` | `rbxasset://textures/ui/Controls/spacebar.png` | Legacy input-image mapping only; appearance and alpha unknown. | Input UI only; no particle use recommended. |

### Studio class-icon atlas

`StudioService:GetClassIcon(className)` returns an `ImageLabel`-ready dictionary containing `Image`, `ImageRectOffset`, and `ImageRectSize`. The Creator Hub Part example uses `rbxasset://textures/ClassImages.png`, `Vector2.new(16, 0)`, and `Vector2.new(16, 16)`. This is an Explorer/class icon atlas accessed through a plugin-security API; it is editor tooling evidence, not an experience VFX texture or an image-alpha inspection. [StudioService](https://create.roblox.com/docs/reference/engine/classes/StudioService)

| URI | Exact documented role | Appearance / alpha evidence | VFX decision |
|---|---|---|---|
| `rbxasset://textures/ClassImages.png` | Image atlas returned for the Part class icon, with the documented 16×16 crop rectangle at offset `(16, 0)`. | Atlas role and sample crop are documented; pixel appearance and alpha are not characterized here. | Keep in Studio plugin/editor tooling context; no particle use recommended. |

### Custom proximity-prompt UI sample paths

Creator Hub's `ProximityPromptStyle` code sample builds a custom prompt in a LocalScript and uses these packaged paths inside `ImageLabel` instances. This is sample UI implementation evidence. It does not describe the image channels, certify these internal paths as a stable public asset contract, or recommend them for particles. [ProximityPromptStyle](https://create.roblox.com/docs/reference/engine/enums/ProximityPromptStyle)

| URI | Exact documented sample role | Appearance / alpha evidence | VFX decision |
|---|---|---|---|
| `rbxasset://textures/ui/Controls/TouchTapIcon.png` | Touch-input button image in the custom proximity-prompt example. | UI use shown; source does not characterize the image or its alpha. | Keep in prompt UI context; no particle use recommended. |
| `rbxasset://textures/ui/Controls/RadialFill.png` | Image used under `UIGradient` and clipped frames to render the custom prompt hold-progress ring. | UI construction shown; source does not inspect channel data or characterize the image independently. | Keep in prompt UI context; no particle use recommended. |
| `rbxasset://textures/ui/Controls/key_single.png` | Base keycap image behind the keyboard label in the custom prompt example. | UI use shown; source does not characterize the image or its alpha. | Keep in prompt UI context; no particle use recommended. |

### Studio PluginMenu sample paths

The `PluginMenu` reference's code sample assigns six packaged image paths as action or submenu icons for a context menu shown in Studio. These demonstrate the sample's plugin-menu icon fields only; they are not in-experience game UI or VFX recommendations. The page does not describe appearance or alpha. [PluginMenu](https://create.roblox.com/docs/reference/engine/classes/PluginMenu)

| URI | Exact documented sample role | Appearance / alpha evidence | VFX decision |
|---|---|---|---|
| `rbxasset://textures/loading/robloxTiltRed.png` | Icon for sample action `ActionA`. | Icon assignment shown; appearance and alpha unknown. | Keep in Studio plugin sample context; no particle use recommended. |
| `rbxasset://textures/loading/robloxTilt.png` | Icon for sample action `ActionB`. | Icon assignment shown; appearance and alpha unknown. | Keep in Studio plugin sample context; no particle use recommended. |
| `rbxasset://textures/explosion.png` | Icon for sample submenu `C`. | Icon assignment shown; filename does not establish appearance or alpha. | Despite its name, this is not particle evidence; no VFX use recommended. |
| `rbxasset://textures/whiteCircle.png` | Icon for sample action `ActionD`. | Icon assignment shown; filename does not establish appearance or alpha. | Keep in Studio plugin sample context; no particle use recommended. |
| `rbxasset://textures/icon_ROBUX.png` | Icon for sample action `ActionE`. | Icon assignment shown; appearance and alpha unknown. | Keep in Studio plugin sample context; no particle use recommended. |
| `rbxasset://textures/sparkle.png` | Icon for sample action `ActionF`. | Icon assignment shown; filename does not establish appearance or alpha. | Despite its name, this is not particle evidence; no VFX use recommended. |

These examples do not add any verified `textures/particles/` paths. Their documented property roles are not proof that they work in every client version or are suitable for a VFX texture. Creator Hub still publishes no complete built-in texture directory. The `PluginMenu` page is explicitly about a Studio context menu, while the prompt example is a custom UI sample; neither changes the observed particle set above.

### Cursor defaults without a packaged texture URI

The current `UserInputService.MouseIcon` and `MouseIconContent` references state that an empty value uses Roblox's default arrow cursor, but they do not identify a `rbxasset://textures/` path for that cursor. The custom-cursor sample uses `http://www.roblox.com/asset?id=163023520`, which is an HTTP asset URI and not an example of packaged `rbxasset://textures/` content. Record the default-cursor behavior as documented UI behavior, not as a texture-catalog entry; no appearance or alpha-channel inspection is provided. [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService)

## Community-reported candidates to verify

These names appeared in dated Roblox Developer Forum posts. Some forum pages triggered a JavaScript verification screen, and none of these paths was tested in this vault. The paths below remain **leads**, not recommendations. Keep them separate from the observed table above and confirm them in a future approved Studio pass before recommending them.

The targeted 2026-11-01 search repeated existing particle-folder reports and did not surface a new distinct candidate. In the 2025 explosion thread, only `explosion01_core_main.dds` and `explosion01_shockwave_main.dds` are well-formed paths; doubled `rbxasset://textures/particles/` fragments in the same search result are malformed text and are not catalog entries. [Explosion thread](https://devforum.roblox.com/t/explosion-sizing-help-needed/3896133)

| Candidate URI | Search-indexed report | Evidence limit |
|---|---|---|
| `rbxasset://textures/particles/fire_main.dds` | A 2024 reply gives this as a fire texture; the original poster says it works. [Forum thread](https://devforum.roblox.com/t/recreating-the-classic-fire-object-in-a-particle-emitter/2885322) | Community report only; no current-client check or saved visual/alpha evidence here. [[Fire and Smoke Particle Recipes#Compact vertical flame (proposed)]] gives exact starting values, but neither the URI nor the recipe has been validated in this vault. |
| `rbxasset://textures/AvatarEditorImages/LightPixel.png` | A 2021 art-support thread suggests it as a built-in white-square option for snow. [Forum thread](https://devforum.roblox.com/t/roblox-changing-uploaded-decal/1599329) | Community lead; outside the particle folder and not a verified alpha texture. |
| `rbxasset://textures/AnimationEditor/image_scrollbar_vertical_bot.png` | The same 2021 post suggests this as another white-square path. [Forum thread](https://devforum.roblox.com/t/roblox-changing-uploaded-decal/1599329) | Community lead; editor UI asset may change or disappear, and no VFX capture exists here. |
| `rbxasset://textures/glow.png` | A May 2024 community list places this name in its “Effects” group. [Community list](https://devforum.roblox.com/t/list-of-built-in-roblox-imagestextures/2960345) | The author warns that the list is partial/outdated and gives no `ParticleEmitter` assignment. Treat it as a candidate only: appearance, alpha, current availability, and glow suitability are unverified. |
| `rbxasset://textures/gradient.png` | The same May 2024 community list places this name in its “Effects” group. [Community list](https://devforum.roblox.com/t/list-of-built-in-roblox-imagestextures/2960345) | The author warns that the list is partial/outdated and gives no `ParticleEmitter` assignment. Appearance, alpha, current availability, and any VFX use are unverified. |

The 2024 list also includes `sparkle.png` and `explosion.png` in its “Effects” category, but Creator Hub's current `PluginMenu` sample assigns them as Studio plugin icons. That plugin-menu role remains the only current official use recorded here; the community category label is not ParticleEmitter or alpha evidence.

Old paths `rbxasset://textures/smoke.png` and `rbxasset://textures/fire_0.png` are **not** current recommendations. Older forum reports say they were removed or migrated to particle-folder replacements; treat them as historical compatibility notes only. [Lost smoke path thread](https://devforum.roblox.com/t/lost-built-in-texture-rbxassettexturessmokepng/425558) · [2017 migration discussion](https://devforum.roblox.com/t/the-smoke-texture-i-was-using-is-gone/45917)

## Official source coverage register

Reviewed against current Creator Hub references on 2026-11-01. This register explains what the official pages establish; it is not an enumeration of Roblox's packaged content folder.

| Official reference | Example/path category documented | Evidence boundary |
|---|---|---|
| [Assets and URI schemes](https://create.roblox.com/docs/projects/assets) | Defines `rbxasset://` as packaged client content, distinguishes asset URI schemes, and gives `rbxasset://textures/face.png` as an example. | Explains URI use; does not list packaged files or alpha channels. |
| [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam) | Uses `rbxasset://textures/particles/sparkles_main.dds` as `Beam.Texture` in its code sample. | Beam code example only; not ParticleEmitter default evidence, a full path catalog, or alpha inspection. |
| [Fire API](https://create.roblox.com/docs/reference/engine/classes/Fire) | Uses the native `Fire` class with `Heat = 10`, a white `SecondaryColor`, and a size derived from the holder part; the class exposes no `Texture` property. See [[Roblox Fire and Smoke Class Torch Recipe]]. | Object settings only; no packaged URI, underlying image, appearance capture, or alpha evidence. `Heat` and `Size` are marked Not Replicated. |
| [ForceField API](https://create.roblox.com/docs/reference/engine/classes/ForceField) | Documents the native character shield particle effect, `Visible`, character parenting, and a 15-second sample duration/cleanup. See [[Roblox ForceField Character Shield Recipe]]. | Class behavior only; no texture URI, artwork, or alpha evidence. The class also applies gameplay protection, so it is not a cosmetic-only substitute for a ParticleEmitter. |
| [Smoke API](https://create.roblox.com/docs/reference/engine/classes/Smoke) | Uses the native `Smoke` class with black Color, `Opacity = 0.15`, `RiseVelocity = 4`, and `Size = Fire.Size / 4`; the class exposes no `Texture` property. See [[Roblox Fire and Smoke Class Torch Recipe]]. | Object settings only; no packaged URI, underlying image, appearance capture, or alpha evidence. `Opacity`, `RiseVelocity`, and `Size` are marked Not Replicated. |
| [Sparkles API](https://create.roblox.com/docs/reference/engine/classes/Sparkles) | Uses the native `Sparkles` class under `HumanoidRootPart`, colors it from `Body Colors`.TorsoColor, and enables it; the class exposes no `Texture` property. See [[Roblox Sparkles Class Aura Recipe]]. | Class behavior only; no packaged URI, appearance capture, or alpha evidence. `Color` is deprecated in favor of `SparkleColor`; this class example does not identify `sparkles_main.dds`. |
| [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) | Documents `TextureContent:Content` as the asset-URI-supporting Content equivalent of `Texture`; assigning it updates `Texture`. The code sample uses `rbxassetid://1266170131`, described as a transparent white ring, and separately assigns a `NumberSequence` to `ParticleEmitter.Transparency`. See [[ParticleEmitter White Ring Pulse Recipe]]. | The Asset URI guide identifies `rbxassetid://` as a user-uploaded asset reference, not a packaged `rbxasset://` path. `Texture` and `Transparency` are separate properties; the lifetime transparency sequence is not image-channel inspection. This page does not enumerate a complete built-in directory or inspect image channels. [Assets and URI schemes](https://create.roblox.com/docs/projects/assets) |
| [Creator Docs API source files: Beam.yaml and ParticleEmitter.yaml](https://github.com/Roblox/creator-docs/tree/main/content/en-us/reference/engine/classes) | Structured API files define the relevant classes and properties; the retrieved files do not contain the rendered Beam page's `sparkles_main.dds` code-sample string. | Repository YAML search is not complete sample or package-directory evidence. The rendered Beam API page remains the official source for its sparkle URI. |
| [AssetService API](https://create.roblox.com/docs/reference/engine/classes/AssetService) | `CreateEditableImageAsync(content:Content)` creates an `EditableImage` from a Content value and requires the `AssetRead` capability; the reference says non-asset texture IDs such as `rbxthumb://` are supported. | The docs do not explicitly confirm `rbxasset://textures/particles/...` as an accepted input. For image assets, ownership or sharing rules apply. Do not infer that a packaged path can be read this way without a Studio check. |
| [EditableImage API](https://create.roblox.com/docs/reference/engine/classes/EditableImage) | `ReadPixelsBuffer(position, size)` requires the `DynamicGeneration` capability and returns four bytes per pixel in RGBA order; the sample uses byte 4 as alpha and converts it to transparency. | This can inspect decoded image pixels only if the source URI successfully loads into an `EditableImage`. The API does not establish permission or support for built-in `rbxasset://` paths. Published experiences also need the Mesh / Image APIs setting enabled. |
| [Content data type](https://create.roblox.com/docs/reference/engine/datatypes/Content) | `Content.fromUri(uri)` wraps a URI string as a `Content` value. | URI wrapping alone does not prove that `CreateEditableImageAsync` can load a given packaged path. |
| [MeshPart API](https://create.roblox.com/docs/reference/engine/classes/MeshPart) | Its documented texture-editing example passes `meshPart.TextureContent` directly to `AssetService:CreateEditableImageAsync()`. | This demonstrates passing a Content property to the API; it does not establish support for Roblox's packaged `rbxasset://textures/particles/...` paths. |
| [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters) | Says particles use a white sparkle texture by default, without naming its packaged URI. The guide also states a rate cap of 400 particles/s per emitter and 100/s on mobile. | Default appearance description is not a texture path or channel inspection. These current rate caps conflict with the 50,000 dust rate in the separate tutorial row below. |
| [Create basic visual effects tutorial](https://create.roblox.com/docs/tutorials/curriculums/core/building/create-basic-visual-effects) | Lists an `rbxassetid://` flare example at Rate `0.45` and a dust example at Rate `50000`, with qualitative Size/Transparency curves. | Both IDs are uploaded-asset examples, not packaged paths. The dust rate conflicts with the current particle guide's cap; do not reuse `50000` as a current per-emitter recipe without clarification. The curve descriptions are not exact keypoints and no image channels are inspected. |
| [Create volcanic eruptions with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-volcanoes) | Uses uploaded `rbxassetid://` particle images for webby, dense, fill, smoke, surface-ripple, and ember layers; publishes exact sequences and an 8×8/OneShot splash setup. Also assigns `rbxassetid://17023930265` to a three-Beam lava crust technique. See [[Layered Lava Splash Flipbook Recipe]], [[Layered Lava Flow Beam Recipe]], [[Volcano Smoke Plume Recipe]], [[Lava Surface Ripple Recipe]], and [[Volcanic Ember Particle Recipe]]. | Uploaded assets are not packaged texture paths. The dense emitter duplication step is unclear; fill Rate and cadence conflict; dense Rate prose is ambiguous; Beam `TextureMode` is unspecified; smoke/ripple caption and property IDs differ; both ripple/smoke Transparency sequences end with repeated times; smoke Lifetime exceeds the cap; ripple Speed prose conflicts with `0.01`; ember prose says final particles reach 1:1 while final Squash remains `-0.5`; ember Rate and numeric Transparency are unspecified. No asset channels or current appearance are inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses the uploaded `rbxassetid://4787437624` foam image for an upstream Beam with exact width, Wrap mode, Color, and Transparency sequences. See [[Waterfall Edge Outflow Beam Recipe]]. | The asset ID is not a packaged texture path. Attachment positions and holder geometry are map-relative; asset ownership, channels, and current appearance are not inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses uploaded particle images `rbxassetid://16829556885` and `rbxassetid://17082061238` for paired dense-splash and droplet emitters, with exact Size/Transparency sequences and motion/rate settings. See [[Waterfall Impact Splash Particle Recipe]]. | Both IDs are asset references, not packaged texture paths. The tutorial's Rotation and RotSpeed prose disagree with the numeric property values. Image ownership, channels, and current appearance are not inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses uploaded `rbxassetid://16808075391` for paired `GentleWW` and `TurbulentWW` particle layers. See [[Waterfall White Water Particle Recipe]]. | Uploaded image ID is not a packaged path. Rotation units, RotSpeed range, and Speed prose disagree with numeric assignments; the intro's broad lighting claim is imprecise beside its LightEmission/LightInfluence settings. Ownership, channels, and current appearance are not inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses `rbxassetid://16811365086` for `FoamRipples`, with an explicit VelocityPerpendicular orientation, slow Rate/Speed, four-point Transparency curve, and 5-to-20 stud Size curve. See [[Waterfall Foam Ripple Particle Recipe]]. | The ID is uploaded content, not a packaged path. Asset ownership, channels, current appearance, and target fill cost are not inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses uploaded IDs `rbxassetid://16830667309` and `rbxassetid://16828911033` for BaseMist, RiseMist, and a rainbow particle layer. See [[Waterfall Mist and Rainbow Particle Recipe]]. | IDs are not packaged paths. The tutorial's BaseMist and rainbow Lifetime prose conflicts with numeric ranges; RiseMist Size prose conflicts with its command; the rainbow emitter parent name is unclear. Asset channels and current appearance are not inspected. |
| [Create waterfalls with VFX](https://create.roblox.com/docs/tutorials/use-case-tutorials/vfx/create-waterfalls) | Uses uploaded `rbxassetid://16808804567` as the fast main-drop Beam texture, then duplicates the Beam with four slow-layer overrides. See [[Waterfall Main Cascade Beam Recipe]]. | The ID is not a packaged path. Attachment geometry, effective TextureMode, holder visibility, and image appearance remain unverified. |
| [Sky API](https://create.roblox.com/docs/reference/engine/classes/Sky) | Documents the six default skybox-face paths `bk`, `dn`, `ft`, `lf`, `rt`, and `up`. | Skybox defaults only; no image-channel or particle suitability evidence. |
| [ScrollingFrame API](https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame) | Documents the scrollbar `scroll-top.png` cap image. | UI property default only; no appearance/alpha inspection. |
| [UserInputService API](https://create.roblox.com/docs/reference/engine/classes/UserInputService) | Documents 28 legacy key-code mappings to 27 distinct controller/keyboard glyph paths, plus empty mouse-icon behavior. | Legacy UI mapping/default behavior only; no image-channel evidence. Current guidance points most input hints to `InputActionLabel`. |
| [InputActionLabel API](https://create.roblox.com/docs/reference/engine/classes/InputActionLabel) | Explains automatic device-aware input-label behavior. | Current guidance for input UI; does not enumerate packaged texture paths. |
| [ProximityPromptStyle enum](https://create.roblox.com/docs/reference/engine/enums/ProximityPromptStyle) | Custom prompt UI sample uses `TouchTapIcon.png`, `RadialFill.png`, and `key_single.png`. | LocalScript UI sample only; no alpha or VFX evidence. |
| [PluginMenu API](https://create.roblox.com/docs/reference/engine/classes/PluginMenu) | Six icons assigned to actions/submenus in a Studio plugin menu. | Studio plugin sample only; no in-experience or VFX evidence. |
| [StudioService API](https://create.roblox.com/docs/reference/engine/classes/StudioService) | `GetClassIcon()` returns the `ClassImages.png` atlas plus crop offsets/sizes. | Plugin-security editor API example; no VFX or alpha evidence. |
| [ImageHandleAdornment API](https://create.roblox.com/docs/reference/engine/classes/ImageHandleAdornment) | Documents `SurfacesDefault.png` as an image property default. | Adornment property default only; no appearance/alpha inspection. |
| [Humanoid API](https://create.roblox.com/docs/reference/engine/classes/Humanoid) | Uses `textures/face.png` as an example character face. | Character face sample only; not a particle recommendation. |

Across these references, the catalog contains five particle paths observed in one Studio test, six separate community leads, and 46 official non-particle paths in their documented UI/editor/environment roles. The ParticleEmitter ring sample, flare/dust examples, and volcano splash/crust/smoke textures use `rbxassetid://` uploaded assets and are not included in those packaged-path counts. Creator Hub describes a default white particle sparkle but does not publish its `rbxasset://` URI. [Particle emitters guide](https://create.roblox.com/docs/effects/particle-emitters) A dated forum reply names `sparkles_main.dds` as the classic ParticleEmitter image, but this remains community evidence rather than an official default contract. [Forum thread](https://devforum.roblox.com/t/explosion-sizing-help-needed/3896133) No stored alpha channel has been inspected. The official sources above do not publish a complete packaged-texture directory, so the original “every built-in” item remains open.
Creator Hub also documents native `Fire`, `Smoke`, `Sparkles`, and `ForceField` class effects, but none of these classes publishes an image URI; these class examples add no entries to the packaged texture counts. The Sparkles class sample uses `SparkleColor` and `Enabled`, separate from the `sparkles_main.dds` Beam example and community ParticleEmitter claim. The ForceField example adds gameplay protection as well as its built-in visual effect.

## How to extend the catalog

For each candidate, record the full URI and the client/build date, assign it to a ParticleEmitter or Beam in a named test scene, and save a front/side capture over both light and dark backgrounds. To establish alpha, inspect the actual image channel or use a controlled alpha/edge probe; appearance alone can be affected by tint, lighting, `LightEmission`, and background. Record orientation, `Squash`, size, transparency, and brightness so a useful look can be reproduced. Keep the test result distinct from the official documentation claim. See [[VFX Preview Stage and Capture Recipes]] and [[Workflow - Build a Layered Roblox VFX Asset]].

### Potential decoded-alpha read route (not run; built-in URI support unverified)

Creator Hub documents `ParticleEmitter.TextureContent` as a `Content` property that supports asset URIs and is equivalent to `Texture`. Its [MeshPart API example](https://create.roblox.com/docs/reference/engine/classes/MeshPart) passes a `TextureContent` property directly to `AssetService:CreateEditableImageAsync()`. `EditableImage:ReadPixelsBuffer()` returns four bytes per pixel in RGBA order. The proposed probe below puts `Content.fromUri(uri)` on a `ParticleEmitter.TextureContent` property, then passes that property directly to the image-read API. This matches the documented Content-property pattern, but the current API does not explicitly promise that packaged `rbxasset://textures/particles/...` content is readable. Treat this as an unrun Studio probe, not evidence that any built-in path loads or has a particular alpha channel. [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [AssetService API](https://create.roblox.com/docs/reference/engine/classes/AssetService) · [EditableImage API](https://create.roblox.com/docs/reference/engine/classes/EditableImage) · [Content data type](https://create.roblox.com/docs/reference/engine/datatypes/Content)

```lua
local AssetService = game:GetService("AssetService")

local function inspectDecodedAlpha(uri)
	local emitter = Instance.new("ParticleEmitter")
	local assigned, assignmentError = pcall(function()
		emitter.TextureContent = Content.fromUri(uri)
	end)
	if not assigned then
		emitter:Destroy()
		warn("TextureContent assignment failed for", uri, assignmentError)
		return nil
	end

	local loaded, imageOrError = pcall(function()
		return AssetService:CreateEditableImageAsync(emitter.TextureContent)
	end)
	emitter:Destroy()
	if not loaded or not imageOrError then
		warn("EditableImage load failed for TextureContent URI", uri, imageOrError)
		return nil
	end

	local image = imageOrError
	local readOK, countsOrError = pcall(function()
		local size = image.Size
		local pixels = image:ReadPixelsBuffer(Vector2.zero, size)
		local counts = {
			width = size.X,
			height = size.Y,
			fullyTransparent = 0,
			partiallyTransparent = 0,
			fullyOpaque = 0,
		}
		for pixel = 0, size.X * size.Y - 1 do
			local alpha = buffer.readu8(pixels, pixel * 4 + 3)
			if alpha == 0 then
				counts.fullyTransparent += 1
			elseif alpha == 255 then
				counts.fullyOpaque += 1
			else
				counts.partiallyTransparent += 1
			end
		end
		return counts
	end)
	image:Destroy()
	if not readOK then
		warn("EditableImage pixel read failed for", uri, countsOrError)
		return nil
	end
	return countsOrError
end
```

The histogram counts alpha in the **decoded RGBA buffer**, not raw bytes in a DDS/PNG file. First try one candidate in an authorized Studio test and separately record whether `TextureContent` assignment, the EditableImage load, and the pixel read succeed, plus the client/build and three pixel counts. Passing the property directly follows the documented MeshPart example's Content-property pattern; it still does not establish packaged-path support in advance. Do not rewrite pixels, create a platform asset, or upload anything for this check. For published experiences, the Mesh / Image APIs setting is required; the image asset permissions and device memory limits also apply. Until a packaged URI succeeds in a real test, keep all inventory alpha states **unknown**. [EditableImage](https://create.roblox.com/docs/reference/engine/classes/EditableImage) · [AssetService](https://create.roblox.com/docs/reference/engine/classes/AssetService)

### Proposed future comparison fixture (not run)

Use this small, repeatable first pass for one URI at a time. It tests whether the path renders and its visible silhouette; it does not prove channel-level alpha or runtime stability:

| Property | Proposed baseline |
|---|---|
| `ParticleEmitter.Enabled` | `true` |
| `ParticleEmitter.Rate` / `Lifetime` | `4` particles per second / exactly `1` second, then capture after about one second |
| `Speed` / `SpreadAngle` | `0` / `(0, 0)` to hold particles still |
| `Size` / `Transparency` | constant `4` studs / constant `0` |
| `Color` / lighting response | white / `LightInfluence = 0`, `LightEmission = 0` to reduce tint and additive confounds |
| `Orientation` / `Squash` | `FacingCamera` / `0` for the base silhouette; run a separate velocity-parallel streak pass only for candidates that merit it |
| Capture | same camera and particle position over both dark and light backdrops; record front and side, Edit vs Play, client version, and whether the URI loaded |

Run the same baseline for every candidate, then a separate use-specific pass for tint, `LightEmission`, orientation, and size. In this fixture, constant `ParticleEmitter.Transparency = 0` removes a programmed lifetime fade; it does not reveal or validate the image's stored alpha channel. Keep alpha as **unknown** unless a permitted channel-level inspection establishes it. The exact fixture remains a proposal; no new Studio run was performed.

Creator Hub currently provides URI semantics and a small number of examples, not a full directory listing. The forum leads add search targets but do not close the “every built-in texture” requirement. A complete list and alpha catalog cannot be claimed from public sources reviewed so far; the original backlog item remains open pending stronger evidence. Do not inspect files outside this vault as part of this task.

For a later one-URI Studio run, duplicate [[Roblox Built-In Texture and Alpha Probe Record Template]]. Keep the decoded-alpha read result separate from the dark/light ParticleEmitter appearance comparison; the template does not imply that packaged URI loading is supported.

**Back:** [[VFX Index]]
