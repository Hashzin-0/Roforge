---
tags: [lessons, project]
genre: open-world samurai action RPG
updated: 2026-11-07
---
# Samurai - Lessons

## What the game is
An R6 open-world samurai RPG. You make a character slot in a main menu, walk a castle town, buy weapons and clothes from NPC shops, and fight with a directional parry system (M1 strings, guard, parry, crit, feint, posture). A dojo offers wave and duel trials for XP and currency.

## What worked

### Character model pipeline (Blender, headless)
- Armour plates are bevelled boxes with only the loops bending needs. Weighted Normal (Keep Sharp) plus sharp-by-angle keeps shading crisp. No SubD on armour, only on cloth.
- Wear is restrained: edge chips appear only where the Bevel-node curvature mask and a breakup noise both agree. Red under-lacquer shows on edges, bare iron only on the sharpest corners. Dirt follows baked AO, dust stays near the feet, tarnish sits in cavities.
- Shallow detail (orange peel, scratches, weave, mail rings, embroidery) is baked into a tangent-space (OpenGL) normal map, not modelled.
- UVs: faces nobody can see get no texels (cast a ray along each face normal; blocked = hidden). Each piece packs into its own tile, tiles are shelf-packed at one texel density, ropes and stitches at half. A single global pack made rope facets bleed colour.
- Bake settings: Cycles bake, `margin=8`, `normal_space="TANGENT"`, 4 samples for the AO/curvature/bevel helper passes, mask maps in Non-Color.
- Budgets: hero about 46k tris total, every MeshPart under 20k (torso 12.5k, arm 7.9k, leg 5.7k, head 6.3k). The silhouette (horns, neck guard, shoulder plates) must read at 14 and 35 studs with a 70 degree FOV. About 124 px/stud at 4K, 62 at 2K. Keep 4K masters and ship 2K copies. A 4K headless bake took 55 min (5 passes); a 1K look-dev bake takes about 5 min, so iterate at 1K.
- Palette that read well: navy lacquer `#1D2B4A`, gold `#C9A04A`, crimson lacing `#A3202A`, blackened steel `#2A2C31`, plus indigo hakama.
- FBX export call used for every mesh set:
```python
bpy.ops.export_scene.fbx(filepath=path, use_selection=True,
    apply_scale_options="FBX_SCALE_UNITS", axis_forward="-Z", axis_up="Y",
    add_leaf_bones=False, bake_anim=False, path_mode="COPY",
    embed_textures=True, use_mesh_modifiers=True, object_types={"MESH"})
```
- Offsets written to a setup JSON convert Blender to Roblox axes as `(x, z, -y)`. This was verified on import.
- In Studio: one MeshPart per R6 limb, welded to its limb with the Blender bbox offset. MeshParts are Massless with CanCollide, CanTouch and CanQuery off. The R6 body parts are hidden (Transparency 1). A faceless helmet works by keeping the Head near-black as shadow under the mask.

### Weapons, grips and holsters
- Each weapon is a Tool with a MeshPart `Handle`. `Tool.Grip` comes from the exported grip point, turned 180 degrees about Y so the edge faces away.
- On equip the server replaces `RightGrip` with a Motor6D named `Handle`. Now animations can tilt, twist and roll the blade on its own track.
- Holstering: when sheathed, the Tool stays in the Backpack and a visual copy sits in the scabbard. A character attribute `Drawn` tracks the state. Draw and sheathe are timed server actions; the weapon swaps place at a `Draw[style].at` time (hand on the hilt), and a stun interrupts it.

### Parry combat rules (all values in one shared Config module)
- **Defence order when a hit lands:** parry, then block, then hit.
- **Parry:** guard pressed within 0.22 s of impact while facing the attacker. Attacker staggered 0.75 s and loses 16 posture.
- **Parry spam:** a parry window that catches nothing locks parrying for 0.55 s.
- **Block:** costs posture, heavies x1.5. Full posture = guard break: 1.4 s stun and +25% damage taken. Posture regenerates after 2.2 s with no posture damage.
- **Hitstun:** 0.38 s light, 0.62 s heavy. Finishers knock back.
- **Crit:** unblockable but parryable, hyper armour, red telegraph, 6 s cooldown. It gets a blade glow, not screen effects.
- **Feint:** cancels your windup up to 70% through it, 2.4 s cooldown.
- **Input buffer:** a click in the last 0.28 s of a swing is queued.
- **Swing lock (anti-spam):** 0.55 s swords and polearms, 0.4 s dagger and fists, 0.65 s heavy sword, divided by weapon speed (heavy 0.8, light 1.15). The server enforces it. Test: 12 clicks in 2 s gave exactly one swing per lock.
- Attacks, blocks and stuns slow movement through one `CombatSpeedMul` attribute that the movement script multiplies into WalkSpeed. One owner for WalkSpeed avoids fights between scripts.

### Directional layer
- Swing side comes from the movement key relative to the camera: A = left, D = right, none/W/S = top. Clicking with no key runs a fixed 5-hit string, and each hit keeps its own side for guards.
- A guard only stops blades from its side. While guarding, AutoRotate is off so A/D steer the guard instead of turning you. Swings turn you to the camera over 0.08 s, not a snap.
- Telegraph: a red arrow on the attacker's side during windup, orange if unblockable, and a white glint 0.12 s before the hit (the parry cue). Cream chevrons show which side each fighter guards.
- Clash: two swings landing within 0.12 s bounce; both stagger 0.4 s.
- Daze: parried 4 times within 6 s = 2.2 s stun with stars over the head.
- Momentum meter: +12 per hit, +10 per parry, -18 when hit, scales damage up to x1.5.
- Three readable contact states: hit = white flash, parry = gold ring, clash = white ring with an emblem.

### Hit feel
- Hit-stop sets every playing AnimationTrack's speed to 0 on both models for a short time.
- Impact screen frames (silhouette, invert, spike ring) run at 1/30 s per frame: light 2 frames, heavy 4, parry 6. Use them on M1s and parries only. One screen effect per big moment; everything else stays in the world.
- Hitboxes are server spatial box queries in front of the attacker (katana about 5.5 range, 5 wide), one hit per target per swing.

### Animation system in Studio
- Priority by role. Without it, every clip defaulted to the top priority and broke walking.

| Role | Priority |
|---|---|
| Idle stance | Idle (loop) |
| Guards | Action (loop) |
| Swings | Action2 |
| Parry, draw, sheathe | Action3 |
| Hit reactions, parried, guard break | Action4 |

- Swings, guards, parry, idle and draw have no leg keys, so locomotion drives the legs. Only the crit dash and hit reactions keep legs.
- A new swing stops all other combat clips with a 0.1 s crossfade; guard changes crossfade 0.15 s. Check that only one action clip is ever at full weight.
- The idle is the pose every swing starts and ends in, plus torso breathing. That removes the pop at swing start and end.
- Server hit time must equal the clip's Hit marker: `m1s[i].windup` = marker time. Change both in the same edit.
- Share clips between weapons with a `ClipAlias` table resolved in the animation module.

### Animation authoring (Blender to R6)
- Build the Blender armature as the Studio rig: one bone per Motor6D, named after its Part1, each bone's axes equal to the joint's axes. Then a pose bone's rotation and location are exactly `Motor6D.Transform`. Character space: Blender +Y is front, feet on z = 0. Foot positions matched Roblox to 0.01 studs.
- Add a `Handle` bone at the right hand with the game grip, and parent the real weapons to it.
- Three stages per clip, saved as separate actions: Blocking (Constant), Spline (Bezier, auto-clamped), Polish (60 fps bake). Show each stage before the next.
- Work at 60 fps: fast cuts land 1 to 2 frames apart at 30 fps.
- Polish recipe: slerp in-betweens where a joint turns more than 50 degrees between keys; arms and weapon trail 1 frame and head 2 on fast moves (3 and 4 on slow moves); a small torso overshoot 3 frames after every hard stop; planted feet pinned.
- Automated checks per clip: 0 Linear keys, planted-foot slide 0.000, worst sink and float in studs, worst per-frame turn.
- Use an IK + FK control rig with IK legs and bake to the R6 skeleton for export. Foot contact should come from IK, not cleanup afterwards.
- On two-handed weapons the off hand is aimed onto the handle every frame. Rigid R6 legs keep both soles down by splaying from the hip and sinking the hips.

**Katana M1 frame plan (60 fps clip, frame numbers at 30 fps):**

| Clip | Windup top | Hold to | Drag | Hit | Overshoot | Kime | Chain point | End |
|---|---|---|---|---|---|---|---|---|
| M1_1 diagonal down | f5 | f7 | f8 | f10 (0.333 s) | f12 | f14 | f20 | f30 |
| M1_2 rising | f4 | f6 | f7 | f10 (0.333 s) | f12 | f14 | f20 | f32 |
| M1_3 overhead | f7 | f7 | f8 | f11 (0.367 s) | f13 | f15 | f28 | f38 |

Rules behind it:
- Windup is about 2x the strike. Windup top to Hit is 2 to 3 frames; tip speed 3+ studs per frame at peak.
- Hold 2 to 3 frames at the windup top, still coiling slightly.
- Drag: as the strike starts, the torso unwinds and the hands move but the tip still points back, then whips past the hands at impact.
- At Hit the arms are fully extended, blade in line, about 1.7 to 2.0 studs in front of the chest. Hips drop 0.45 to 0.55 studs, torso pitches 25 to 30 degrees forward. The front foot slides 0.5 to 1 stud.
- Overshoot 10 to 20 degrees past the stop, settle over 2 frames. Light hits hold the kime 3 frames; a finisher holds 8 to 10.
- Torso leads the blade by 1 frame, head lags 2 and stays level on the target.
- Chaining: the end (zanshin) pose of hit N is the windup of hit N+1, and the chain fires at that frame.
- Rhythm target: about 0.65 to 0.8 s impact to impact. The 5-hit katana string takes about 3.9 s.

**R6 katana idle loop:** 60 frames at 30 fps, frame 60 = frame 0. Ready pose at 0 (body turned 18 degrees, both hands stacked on the hilt, blade upright past the right shoulder). Breath pose at 30: torso 3 degrees forward and 0.015 studs down, extra 1.5 degree turn, hands sink 0.07 studs, tip drifts 3 degrees. Make curves cyclic. Arms and Handle trail the torso 2 frames (moved together so the grip holds), head 3.

**Publish check:** after publishing, load every ID back with `KeyframeSequenceProvider` and compare it with its source clip per joint at each key time. All clips matched within 0.004 rad, and no ID was closer to another clip (margin 0.074 rad or more). This caught one empty upload. Keep a clip-name to ID log; the publish plugin mangled asset titles.

### Maps: castle town kit
- Scale: R6 is 5 studs tall. Town house ground storey 12 studs (+0.8 plinth), upper storeys 9, bay width 6.5, depth 26. Streets 26 to 28 wide.
- Composition: from spawn, the main hall gate is straight ahead and the castle keep is visible the whole way up the avenue. One branch leads to power, the other to pleasure.
- Kit pipeline: Blender builds every piece under 20k tris, bakes one 1024 atlas per set (the Roblox texture cap), exports one FBX per set plus a shared `city_setup.json` (colliders, offsets, sizes, layout). Studio imports, a CityImporter makes templates and a CityBuild assembles the town from data, house by house and bay by bay.
- A retexture tool swaps new meshes and SurfaceAppearance onto about 3,150 placed pieces, keeping CFrame and Size. Use it for texture-only re-exports; rebuild when colliders or offsets change.
- Fixes run as a separate idempotent module called on every rebuild, saving original values in attributes (`_origCanCollide`, `_origCFrame`).
- Restricted zone: the barrier is solid for everyone and the allowed player's client turns it off locally. The server checks the zone every 0.5 s and teleports anyone without leave back out, exploiters included. Access list saved in a DataStore, in memory in Studio.

### Interior lighting
- A client script tweens Lighting while the camera is inside an interior box, and restores the values captured on entry when you leave.
- Dim dojo look: Ambient (66,75,92), Brightness 0.9, exposure -0.1, plus a ColorCorrection grade and 10 hidden cool fill lights in the roof truss.
- Warm lanterns: colour (255,170,95), brightness 1.8, range 20. Only near lights cast shadows.
- If another system overwrites Lighting while you are inside, detect the drift and re-apply.
- Add a camera clamp that raycasts against the building's colliders. Poppercam ignores invisible colliders and non-colliding meshes, so the camera slides outside walls.

### Menu, slots and saving
- Players join with no character (CharacterAutoLoads off), pick or create one of three slots, then spawn dressed in it. The menu clones its own UI at join because StarterGui only copies on first spawn.
- Deleting a slot needs the word DELETE typed. A sworn look cannot change: there is no edit handler on the server at all, so no remote call can do it.
- Names: 2 to 12 letters, refused if the text filter changes them.
- Saving: session-locked `UpdateAsync` with retries, autosave every 60 s, `BindToClose`, schema version and migrations, kick on load failure. In Studio with API access off, play from an in-memory profile.
- Admin commands are data entries `{id, name, category, args, run}` with arg types player, choice, number (min/max) and text (filtered). The panel builds its form from the args. Runs are rate-limited and the last 40 are logged.
- UI screens are built once by a script into StarterGui with every element named. Runtime scripts only look elements up, so UI stays editable in Studio.

### Wardrobe and cloth sway
- Items are built on a plain R6 dummy. Pieces are named `<Item>__<Piece>` and carry a limb, a tint flag (ties keep their colour when hair is dyed) and, for sway pieces, a chain, an index and a pivot.
- Sway chains are joined with Motor6Ds; segment 1 hangs from its limb, segment n from segment n-1. A client script springs each joint toward gravity minus its own velocity, culled beyond 120 studs.
- Wind uses `workspace.GlobalWind` (6, 0, 2.5), gusting between 0.35x and 1.7x, direction wandering up to 25 degrees. A ray up from the head every 0.5 s cuts wind to 15% under a roof. Turbulence grows down the chain.
- Write sway joints in PreSimulation (see failures).

### NPC AI
- Drive NPCs with `Humanoid:Move(direction)` every tick, like player input, on a smoothed route with look-ahead and speed ramps. Reuse the player's animations: walk speed 0.8 at 12 studs/s, run 1.4 at 27.
- Tick at 20 Hz near players and 4 Hz beyond 200 studs. Stuck handling: jump, then re-path, then give up after 3 tries.
- Path budget: `ComputeAsync` through a queue, 4 at once and 16 per second. Cache routes for 30 s by start cell and goal cell. Skip a waypoint when a sphere cast at body height is clear and the ground below the line is continuous; never pull a line across a jump.
- Use PathfindingModifiers: water never crossed, restricted zones never entered, mud, grass and interiors cost more, so crowds keep to streets.
- Talking NPCs use Roblox `TextGenerator` with a persona seeded from the NPC's name (trade, age, temperament, quirk, worry), the nearest 18 places with directions, and the time of day. One context per NPC-player pair, reduced to a short memory after 10 quiet minutes.
- The model may end a reply with action tags such as `[GUIDE: place]`, `[FOLLOW]`, `[STOP]`, `[BOW]`. The server also parses plain requests ("take me to...").
- Every line goes through TextService filtering. Requests share a queue of 3 with a 12 s timeout; on failure the NPC uses canned role lines.
- Duelling AI: engages within 17 studs, parries 30% and blocks 42% of read swings, guards the wrong side 25%, and pauses after each chain to give an opening.

## What failed and the fix
- **Walking broke when combat loaded.** Clips without a priority fell back to the top priority and the idle keyed the legs. Fix: priority by role and no leg keys on upper-body clips. If locomotion stops working after adding clips, check each clip's priority and whether it keys the legs.
- **Camera popped into the head and stairs blocked.** Roofs exported with convex hull collision filled their central hole. Fix: roofs collide none, separate rail colliders 10 studs tall. If players get stuck inside a building, check for hull colliders on concave meshes.
- **Stuck just below a stair top; posts through stairs.** The ramp collider ended inside the platform, and posts were placed without checking the stair. Fix: offset the collider; land each flight's top inside the next floor; cut slab colliders round stairwells with 6 studs of head room; skip posts in stair volumes. If a stair stops short, probe it with an R6-sized box along its length.
- **Interiors baked near-black.** The atlas packer shared texels between same-size islands that faced opposite ways, so the hidden side's dirt overwrote the visible side. Fix: share only islands with the same facing axis and sign. If a baked surface is far darker than its material, check for shared UV islands.
- **Pieces see-through in Studio.** Open lofts faced inward after Solidify, and Roblox culls back faces; Blender previews render both sides. Fix: recalculate normals after Solidify. If a mesh is invisible from one side, check normals, not the material.
- **Head items floated.** Models were made for a 1.25 head; the real R6 head is about 1.17 wide with its top 0.54 above centre. Fix: 6% narrower, 13.6% squash above the centre line. If accessories float, measure the real part in Studio first.
- **Gap under trousers.** Idle and run poses splay R6 legs. Fix: overlapping waist and leg shells, and colour the bare leg as the cloth. If clothes gap in motion, test in the splayed poses.
- **Sway never showed.** The Animator resets every Motor6D.Transform during the animation step, so PreRender writes are lost. If procedural joint motion is invisible, write in PreSimulation.
- **Imported FBX never appeared.** Start Import alone left queue rows pending. Fix: open each row and click Import in its preview. If an import does nothing, check the queue rows.
- **Edited module had no effect.** Studio caches `require` results. Fix: require fresh clones. If a module edit is ignored, check for a cached require.
- **Animations and sounds would not load.** Kit assets belonged to their authors. Fix: republish animations from the game owner's account and swap IDs; replace or re-upload sounds. If an asset fails with an access error, check who owns it.
- **First spawn had no blade joint.** The character spawned before the script connected. Fix: also handle characters that already exist. If a fresh server's first player misses a setup, check for a spawn race.
- **Menu camera marks did not stream in.** Fix: make the menu stage model Persistent. If streamed parts are missing at join, check ModelStreamingMode.
- **EEVEE crashed headless after about 20 renders.** Fix: render review sheets with Cycles.
- **Blender remake rejected as "the same as before".** Only mechanics were fixed; poses were not. Fix: rotoscope each key pose against the reference frame, side by side. If a remake should match a reference, check silhouettes next to it before polishing.

## Build order that worked
1. Character: build at the origin, then bind to the rig, then UV, then save, then bake headless, then apply textures, then render checks, then export. The bake needs final UVs, and saving first protects a 55 min headless bake.
2. Weapons and accessories: model, atlas UVs and bake per set, export FBX plus a setup JSON of grips and offsets. Studio reads the JSON, so offsets never get typed by hand.
3. Combat config and rules before animation. Clip timing is read from Config, so swings always match the server hit window.
4. Animation per clip: plan against reference, blocking, spline, polish, automated checks, export JSON, rebuild as KeyframeSequences in Studio, publish, then load-back verify. Get approval at each stage before the next.
5. Map kit: build pieces, preview, bake one atlas per set, export FBX and setup JSON, import, run the importer, run the builder, then the fix module, then collision probes and a walk test.
6. Menu, slots and saving before shops and currency, so every later system has a slot to save into.

## Related
- [[Parry-and-Guard]]
- [[Posing Anticipation and Timing]]
- [[Hit-Stop Impact Timing and Combat Readability]]
- [[Hit Slash and Melee Impact Recipes]]
- [[Battlegrounds and Fighting]]
- [[R6 and R15 Rig Compatibility]]
- [[Animation Upload Ownership and Permissions]]
- [[Blender to Roblox Animation Workflow]]
- [[FBX and glTF Export Settings]]
- [[UV Textures PBR and SurfaceAppearance]]
- [[Topology Triangle Budgets and LOD]]
- [[Modular Map Kits and Assembly]]
- [[Roblox Scale Collision and Interaction Readability]]
- [[Enemy AI and Pathfinding]]
- [[Session Locking and Shutdown Saves]]
