---
tags: [roblox, blocks, guide, ai]
updated: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/AI Block Builder Guide.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# AI Block Builder Guide: how to get the same results

Read this whole note before building any block. Then read [[Block Rules]], [[Rarity Tiers]], [[Fog and Haze]], [[Beam Work]] and the build logs in `Blocks Built/` (obscura, hoarfrost, kernel, seraphel, lithoryn, singulith).

## 1. Setup
- **Studios (Roblox Studio MCP):**
  - **scientific game** (placeId 85434782814349) is the *reference library*. Pro blocks live in `ReplicatedStorage.Blocks/<map>/<block>`. Ignore the `baseplate` and `admin` folders and every `altered` folder.
  - **vfx** (placeId 122713004485072) is where new blocks are **built**, in `workspace`. Keep blocks away from saythrt's Mega Pack, which spans X -708..780; existing blocks sit at X 900–1300.
- **Every script in scientific game is an empty decompile stub.** Each new block needs its own Client motion Script.
- Edit scripts **only with `multi_edit`**, never by setting `.Source` from `execute_luau`. Then set `RunContext = Client` with `execute_luau`.

## 2. The user's hard rules
1. **Never generate custom textures.** Only reuse texture IDs from the pro blocks.
2. **No magic rings,** and never base a design on a ring. Watch for things that *look* like rings: wound-up spirals, expanding VelocityPerpendicular discs (caverna's `Attachment` stack), concentric circles.
3. **Quality:** rarer means better looking and bigger (see [[Rarity Tiers]]).
4. **Every texture keeps its own pro settings.** Copy the whole emitter or beam recipe (size, transparency curve, LE, brightness, rate, lifetime, speed, shape, flipbook, ZOffset). Allowed changes are only:
   - uniform scaling (Size, Speed, Width and the emitter part's size all × the same factor);
   - a **luminance-preserving** hue shift: new = fromHSV(hue, s, v), then RGB × lum(old) ÷ lum(new).
5. **Black-background textures need LightEmission 1** (or a *negative* LE with high Brightness for dark void fog).
6. **The haze must fit the block.** Void → nebula or dark suction; ice → light frost mist; Matrix → data fog; cave → cavern haze plus mist floor.
7. **One instrumental music track per block. No sound effects, no vocals or choir.** Prefer APMOfficial tracks whose description confirms they're instrumental (you can't listen). Check the SoundId isn't used anywhere else in the place.
8. **Build the block around the music:** the music drives *light, flow, rotation, ripples and events*. **Never make elements shrink or grow with the music.**
9. **Clear structure over clutter:** few strong elements, symmetry and hierarchy, one focal point. Don't pile up 40 crystals.
10. **Original beam geometry:** design your own rigs (polyhedra, grids, bipyramids, wings, chains). Reuse textures, never another block's shapes.
11. **Smooth beams:** no chunky polylines. Beam chains must be bézier-smooth and thin.
12. **Smooth motion:** update every frame (RenderStepped plus a single `workspace:BulkMoveTo`), use eased or raised-cosine shapes, no 30 Hz stepping, no hard fronts.
13. **Each new block on the same map must look clearly different** from earlier ones (palette, haze, silhouette).
14. **Screenshots:** set the camera, **wait at least 5 s (15 s is safer)**, then call `screen_capture` **without** camera parameters. In play mode, set `player.ReplicationFocus = model.Base` on the server (StreamingEnabled is on) and bind a Scriptable camera with `BindToRenderStep` on the client.
15. No comments in code; camelCase names.

## 3. Workflow per block
1. **Concept first:** one sentence for the phenomenon, a signature mechanic tied to the music, and how the cube itself takes part. Check it against earlier blocks so the event isn't a repeat.
2. **Study the pro references** for that map. List the emitters and beams per block, clone the candidates into the workspace, preload them, and capture them **fully loaded**. Decide which haze stack fits.
3. **Export the exact recipes** with a serializer (`execute_luau` on scientific game). Strip default values and shorten the keys to save tokens. For large sets, store the data as a ModuleScript in vfx `ServerStorage` via `multi_edit`. HttpService to localhost is blocked.
4. **Build in vfx** with one `execute_luau` builder:
   - Model with `ModelStreamingMode = Atomic`; an invisible anchored `Base` (PrimaryPart).
   - All parts: CanCollide, CanTouch, CanQuery and CastShadow off.
   - Emitters live on parts sized like the originals (× the scale factor).
5. **Beam rig techniques:**
   - **Thick edge:** a crossed pair of quads (FaceCamera off). Attachments use `CFrame.fromMatrix(p, curveDir, widthDir)`, with the two widths along two normals perpendicular to the radial direction. Add a FaceCamera-on hairline core (446111271) for crispness.
   - **Smooth chain:** shared attachments; every frame set attachment Axis = (next − prev).Unit; CurveSize0 = CurveSize1 = segment length ÷ 3; Segments 20.
   - Give each layer its own ZOffset (0.01 steps between beams on the same path).
6. **Music:** search APM, insert a `Music` Sound into Base (Looped, Volume 0.5, InverseTapered roll-off), then preload it and check its TimeLength.
7. **Motion script** (Client, with an `IsDescendantOf(workspace)` guard):
   - Adaptive loudness: `peak = max(raw, peak − peak·dt·0.07, 5)`; `loudness = raw / peak`.
   - Smoothed `pulse` (fast) and `energy` (slow); a beat fires when loudness > 0.8 and rising, with a cooldown.
   - A climax fires when energy stays above about 0.86 for over 1 s, with a cooldown.
   - Add an attribute test hook so the event can be triggered on demand. Clean up (and `music:Stop()`) on Destroying or when unparented.
8. **Play-test:** check the console (the Mega Pack "Chatted" and FreeCam errors are pre-existing), measure FPS and per-frame motion, take an idle capture and an event capture, then fix the weakest layer.
9. **Document** in `Blocks Built/<name>.md`: concept, recipe sources table, music id, feedback and lessons.

## 4. Pro recipe cheat sheet (texture → use)
| Texture ID | Source | Use |
|---|---|---|
| 1134824633 + 12713360567 | primordial edge pair, TSP ±1, Br 5 / 1 | flowing light edges |
| 446111271 | lucid edge, TL 0.1, Br 4 | hairline cores |
| 14878902953 | caverna glow edge pair (W 9→0 / 0→9) | soft glow edges |
| 117603286277337 | caverna crystal pair, tapered, Br 4 | gradient lines |
| 8965648552 | caverna rainbow arc / sweep | arcs, aurora sheets |
| 8030760338 | lucid glint | vertex and tip stars |
| 15501867037 | nova stars | star fields |
| 112026818256420 / 103154446443770 | glacier | god rays, light curtains |
| 13280050232 / 125488210374229 | euphoria | light-streak wings |
| quantumyx `Emitter2` | quantumyx | void nebula haze |
| andromeda fog discs | andromeda | galaxy fog disc |
| glacier floor disc | glacier | cloud or mist floor |
| caverna `Outer` | caverna | cavern haze |
| cyberspace `box` / shells / edges | cyberspace | Matrix data fog, circuits, digits |
| noise broken-framebuffer frames | noise | glitch bursts (Emit) |
| ice surface + fog | ice | frost faces, frost mist |
| snowstorm `Debris` (tilted 0, 45, 120) | snowstorm | blizzard gust |
| zenith `shine` | zenith | gold radiance |

## 5. What the user rejected (don't repeat)
- My own invented settings on pro textures ("fog looks absolutely terrible").
- Blotchy grey haze, square-edged textures at LE 0.
- A thin wireframe starburst and an over-filled crystal cathedral ("no structure, big mess").
- Crystals shrinking with the music.
- Chunky segmented beams; 30 Hz stepping motion.
- A new block too similar to an earlier one on the same map.
- Music with vocals.


## 6. Updates from noctiflora (2026-11-08)

### Where to build now
Block rate 99 (PiotrHaka's Place 11072026_2) takes finished blocks in `ReplicatedStorage.Assets.Blocks`, with an entry in `Shared.Configs.BlockConfig` (`odds`, `cash`, `maps`, optional `spawnHeight` and `description`). Recipes go in a ServerStorage module merged with `OverworldRecipes.add`. Each block gets a Client `Motion` script using `Shared.BlockMotion`.
- BlockService and IndexShowcase place and measure from **`Base` only**, so big invisible emitter hosts don't affect spawning. Set the `IndexRadius` attribute so the Index camera fits.
- `spawnHeight` = enough to keep the lowest pose off the floor, including any open or drooped event pose.
- Blocks only live 30 s, so make the first event come early (`fallback = 20`, `firstClimaxDelay = 12` gives about 8 s).

### Build order that would have saved three rounds of feedback
1. Hero cube first, and make it readable on its own.
2. Structure around it, leaving the top half of the cube clear.
3. Atmosphere **before** showing the user anything.
4. Motion and event.
5. Check close up, while spinning, for floating or flickering edges.

### Capture notes
- Test above the Void platform (24000, 240, 60). Other spots can be inside the Overworld cliffs.
- `screen_capture` with camera parameters works in Edit. Too close puts the camera inside the petals; stay 60–80 studs out for a big block.
- If the whole frame is dim **including the HUD**, it's a screen fade, not the block. Recapture.
- In Play, a camera bound at `RenderPriority.Last` holds fine across calls. Keep Client `execute_luau` waits at or under about 6 s.
- The user can see Studio while I work and may open menus or send feedback mid-build, so check messages between steps.

### Added to "What the user rejected"
- A block that feels empty because the atmosphere isn't there.
- A hero cube buried under its surroundings ("barely visible").
- Edge outlines that float off the cube or flicker from ZOffset or a translucent core.


### Updates from chrysalith (2026-11-08)
- **Luminance-preserving retint goes dim on warm and green colours.** Blue has low luminance, so moving a blue recipe to orange or green at equal luminance leaves it much darker. If a retinted layer looks washed out, scale RGB so its top channel is 1 (or set the colour by hand), then trim Brightness by eye. It was the cause of faint wings, gold edges and nebula.
- **Solid opaque wings or panels look like paper.** Use layered translucent membranes.
- **Long outer edges must be one bézier,** not per-cell segments, or they saw-tooth.
- **Overworld is mid-brightness,** so low-Brightness additive fog disappears. Use visible coloured nebula (quantumyx neb1/neb2) plus a mid-value alpha body.
- **Rising cylinder emitters (quantumyx `Emitter2`) plume upward.** Lower the host and add non-rising sphere layers for an even cloud.
- Not every block needs an event. See [[Block Rules]].


### Updates from aphelion (2026-11-08)
- **Default to a dynamic loop.** The user has now removed or skipped events on the last blocks. Orbiting, flying, spinning and floating are the main act. Only add an event if asked.
- **What the user responds well to:** dark solid silhouette + bright gold or coloured rim lines + a rich coloured nebula + stars. Thin translucent ribbons alone read as empty.
- **What fails:** flat panels on anything organic, opaque orange cells, blob-built heads, big black negative-LE clouds, and long loose lines around a head.
- **Creature heads are the hardest part.** Avoid designs that depend on a detailed face unless asked.
- **Test under the map's real lighting** (see [[aphelion]]).
