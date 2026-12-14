---
tags: [lessons, project]
genre: obby climb + steal-and-escape
updated: 2026-11-07
---
# Pogo to Eggs - Lessons

## What the game is
A studded-brick obby on a pogo stick. Players climb a vertical jungle map to a guardian boss, steal an egg from its nest, glide down, and outrun the guardian back to the lobby. A separate mode lets players fight the boss using only the arena.

## What worked

### Map: vertical climb course
- Five sections, each with a clear identity: river stepping stones and a balance beam, root ledges up a canyon wall, a spiral of 15 plank decks round a 126-stud trunk, rope bridges through the canopy, then the summit at y 150.
- Pace the climb with two pad types:
  - **Speed pads** before long gaps (an 18-stud gap after a runway).
  - **Jump pads** for big height changes (onto the great tree, up the 150-stud mesa).
- No checkpoints. A boss-mode death respawns at the summit landing instead, so a retry never repeats the whole climb.
- Rebuild everything from code. Use one builder module each for the course, the summit and the decor, a shared kit module of builder functions, and one config module for the shared numbers (origin, river curve, texture keys). Run each builder from the command bar as `require(module:Clone())()`. The clone gets past Studio's `require` cache.
- Decor is ray-placed and keeps off a `KeepOut` folder that holds the route.

### Pads
- **Jump pad:** tagged, with a `Target` part and an optional `Arc` attribute. The client computes a ballistic launch that lands on the target. It keeps horizontal speed through air control, so the player still steers. Tested misses were 0.3 and 2.4 studs.
- **Speed pad:** tagged, with `Speed` 54 and `Duration` 2.6 s. It sets WalkSpeed and adds an FOV kick and a trail.
- Jump-pad beam: an upward chevron texture. The image top maps to `Attachment0`, so put Attachment0 at the top of the beam.
- Speed-pad arrows: a scrolling Texture on a carrier part at Transparency 0.98. At 1.0 the Texture disappears too.
- Pads are modelled in Blender: a stone brick ring with studded petals and a Neon membrane for the bloom pad, and a tiled runway segment plus an end cap for the speed pad.

### Foliage and layout look
- Leaves floating in air read badly. Build leaf clouds as pads on twigs, growing from the branch tip. Hang vines from a pad, never from empty space.
- Stacked plates each get their own height or tilt, so nothing z-fights.
- Water is one sheet under the ground tiles, not overlapping segments.
- Leaf sway: tag sway models and set each model's WorldPivot to its sway point. Move them with `BulkMoveTo` and throttle by distance.

### Boss: telegraphed arena fight with no weapons
- States: Dormant, then Wake when a player is within 42 studs (title card and roar, 2.5 s), then attack cycles until HP 0, then Defeat (eggs hatch). It re-arms after 30 s. If the arena is empty for 12 s, it resets to full HP.
- A cycle is N telegraphed attacks, never the same one twice in a row. Then comes an **Exhausted** window: the boss slumps and glowing seeds sprout. Each seed a player stomps hits the boss for 10.
- The three attack types cover three dodge verbs:

| Attack | Telegraph | Dodge | Damage |
|---|---|---|---|
| Ground eruption | circle under each player, 1.3 s (1.0 s in phase 2) | step out | 25 + knock-up |
| Slam | rears up, glow at feet, 1.1 s (0.9 s) | jump the outward ring | 30 |
| Projectile rings | wing flap, 1.0 s | run to the gap or jump | 15 |

- Phase 2 starts at 50% HP: red eyes, 4 attacks per cycle instead of 3, shorter telegraphs, 2 slam waves, 4 rings, more seeds.
- HP scales with the players present at wake: `MaxHP + HPPerExtraPlayer * (players - 1)`, which is 100 solo and +50 per extra player.
- Damage per window is capped at `seeds * seedDamage`: 30 in phase 1, 40 in phase 2. The solo kill time comes out at about 70-110 s.
- Every telegraph lasts at least 0.9 s: about 0.25 s of reaction time plus a buffer for mobile.
- Player HP 100 means about 4 hits to die.
- Feedback for each hit:
  - **Player hit:** knockback and a red edge flash.
  - **Boss hit:** a seed missile, a white flash and a "-10" pop.
  - **HP bar:** has a 50% marker and shows only inside the arena.
  - **Hint:** shown in every Exhausted window.

### Boss authority and abuse cases
- The server runs HP, hits and seed pops. Clients only draw the effects.
- Seeds pop only during an active fight, and only from a living character's touch.
- Each player has a 0.6 s hit cooldown, so one attack cannot multi-hit.
- A player who leaves the arena stops being targeted, and an empty arena resets the fight. Nobody can cheese the boss from outside.
- Remotes: one server-to-all effects remote, and one server-to-player `Knock` remote. The client applies the knockback because it owns its own character physics.

### Steal, glide, chase
- **Steal:** a BillboardGui keycap over the nearest egg. Hold E for 1 s (press and hold on touch). The server checks range, welds the egg to the player's back and slings the pogo across it. Stealing cancels a running boss fight. After the boss is defeated, eggs are free to take with no chase.
- **Chase:**
  - The guardian roars for 2.5 s, then flies after the nearest thief at 32 studs/s. Its speed ramps up after 20 s.
  - It catches within 10 studs. The egg returns to the nest, the thief is knocked back, and the guardian flies home.
  - Secured eggs regrow in the nest after 20 s.
- **Glide:**
  - **Trigger:** carrying an egg with no ground below opens a glider.
  - **Physics:** LinearVelocity plus AlignOrientation, with gravity along the flight path, quadratic drag, and lift that steers toward the camera aim.
  - **Feel:** level flight is about 30 studs/s at a sink of about 4 studs/s. Looking down builds speed (tested 38 to 67, max 135). Pulling up trades speed for height. It banks into turns.
  - **Animation:** glide and dive clips blend by steepness.
  - **Effects:** wind streaks scale with speed, plus hand and leaf-tip trails, and the FOV goes from 70 up to 92.
- **Tap minigame on the ground:** a TAP button and meter that take clicks, taps, Space or gamepad A. `WalkSpeed = base + min(tapsPerSecond, 10) * 3.2`. About 5 taps/s outruns the guardian. The cap stops autoclickers from breaking the chase.

### Rider animation with anatomical IK (R15 on a pogo)
- Joint limits stop backward knees:
  - **Knee:** flexes on -X only, limits -2.4 to -0.03 rad.
  - **Hip:** flexes on +X, extends only to -0.35 rad (about 20 degrees), abduction up to 0.9.
  - **Elbow and ankle:** flex on +X.
- The first bounce had no limits and seeded the knee on +X, so the knees bent backwards.
- Arms use analytic two-bone IK with the real pivot-elbow-hand vectors. The R15 shoulder pivot sits on the arm's inner edge, 0.5 studs off-axis. Legs use limited coordinate descent, warm-started from the previous frame.
- Solve against a fresh rig from `Players:CreateHumanoidModelFromDescription`. An animation plugin that is open writes the current pose into the rig's joint attachments, so a rig it has posed gives wrong rest data.
- Grip geometry: blocky arms cannot fold closer than about 0.7 studs. So squat with the hips back and the chest up, and keep the stick 0.9 studs in front.
- Idle that was approved: the rider steps off behind the stick with one foot on the peg and a hand on the knee. Keep the head about 1.25 studs from the shaft.
- Preview poses in Edit mode as anchored, colour-coded snapshot clones (Motor6D Transforms do not show in Edit mode). Judge them from a pure side view.

### Importing rigged brick creatures (.glb to Studio)
- Keep the source rig and clips. Delete hidden faces. Rebuild the visible studs with 6 sides, and merge flat same-colour faces per bone. Use vertex colours plus separate Neon glow meshes.
- Scale to about 15 studs and split into skinned meshes under 20k tris each. Full-stud versions ran 72k-85k tris total, with no mobile LOD yet.
- Add Walk, Alert, Run, Telegraph and Recover clips.
- Bone rules for export:
  - Roblox drops bones with no skinned vertices, so give a little weight to every bone you animate.
  - The top bone under the root part is never animated. Fold its motion into its children, or keep it as a static bone.
  - Bake clips at 30 fps with unkeyed bones at rest.

### Studio import and publishing steps
- **Rigs:** Import 3D, multi-select the rig FBXs, then Import Queue and Start Import. Stud is the right scale unit. Then a script anchors, grounds and files them into one imports folder.
- **Clips:** use a "no upload" preset. Each clip FBX imports as a throwaway model plus a KeyframeSequence in `ServerStorage.RBX_ANIMSAVES`. Start Import does nothing for rows that don't upload, so import each row from its own Import Preview. A script then files each sequence as `<Rig>.<Clip>`, sets Loop and Priority, and deletes the copy.
- **Publishing:** select the KeyframeSequence with `Selection:Set`, then right-click Save to Roblox. Title it `<Rig>_<Clip>`, and turn Delete Local Instances off.
- **Updating a clip:** use "Overwrite an existing asset". It keeps the ID and the access settings.
- Keep every published ID in one ReplicatedStorage module. Scripts read clip names from it, never raw IDs.
- **Desktop automation:** wait for each dialog before typing, or keys land as hotkeys in the plugin or the Explorer. Clear fields with End then Backspace.
- `upload_image` style tools need http URLs. Serve the local folder with `python -m http.server` on 127.0.0.1 and upload from there.
- **Scripted camera:** set `Camera.Focus` as well as `CFrame`, or the edit camera snaps back.

## What failed and the fix
- **Knees bent backwards in the bounce.** The IK had no joint limits and was seeded with the wrong sign. Fix: anatomical limits per joint. If IK limbs bend the wrong way, check the flex axis sign and the limits.
- **IK poses drifted from the rig.** The solve used a rig an open animation plugin had posed, and the plugin wrote that pose into the attachments. Fix: solve on a fresh rig from a HumanoidDescription. If rest data looks offset, check whether a plugin has the rig open.
- **Bones missing after import.** The bones had no skinned verts. If an animated bone vanishes in Studio, check that it has weights.
- **Root motion lost.** The top bone under the root part never animates. If a whole-body move does not play, check the top bone.
- **Clip rows imported nothing.** Start Import skips rows that don't upload. If an import queue does nothing, open each row's preview and import it there.
- **Speed-pad arrows vanished.** The carrier part was at Transparency 1. If a Texture disappears, check the parent part's transparency: use 0.98, not 1.
- **Beam arrows pointed down.** The image top maps to Attachment0. If a beam texture is upside down, swap the attachments.
- **The edit camera snapped back.** Only the CFrame was set. If a scripted Studio camera resets, set `Camera.Focus` too.
- **Floating leaves and vines looked fake.** If foliage reads wrong, check that every cluster grows from a branch tip and every vine hangs from a pad.
- **Respawn conflict between modes.** Respawning at the summit suited the boss fight but broke the chase. Fix: turn it off when the chase was built, so a caught thief drops the egg and respawns near the lobby. If two modes share a spawn rule, check that it still makes sense in both.
- **Part count is about 25k with StreamingEnabled on.** Sway models and pads are Atomic. Phone performance is not tested. If a climb map has many small decor parts, check the phone frame rate before adding more.

## Build order that worked
1. Import pipeline and kit first (brick creatures, eggs, clip import and publish). Every later system needed real rigs and clip IDs.
2. Rider animation with IK limits, approved idle first.
3. Climb map built by code, with pads and decor. The route existed before the boss or the loop.
4. Boss fight as a self-contained state machine with server authority and abuse cases written before the build.
5. Steal, glide, chase and tap minigame on top of the boss's states, reusing its remotes and animation driver.
6. Lobby and drop-off last. A placeholder ring stood in for the lobby so the loop could be tested end to end.

Not tested: multiplayer, phones, and the tap minigame by hand.

## Related
- [[Steal-Style Games]]
- [[Workflow - Build and Verify a Roblox Steal-Style Raid]]
- [[Reference Breakdown - Steal An Egg]]
- [[Pets, Eggs, and Collection Indexes]]
- [[Obby Difficulty Curves and Checkpoint Spacing]]
- [[Workflow - Build and Verify a Roblox Obby]]
- [[Enemy AI and Pathfinding]]
- [[Jump-and-Landing]]
- [[Roblox Camera Modes and Field of View]]
- [[Roblox ParticleEmitters Beams and Trails]]
- [[Procedural Animation with IKControl]]
- [[Workflow - Import a Blender Animation into Roblox Studio]]
- [[Animation Upload Ownership and Permissions]]
- [[Streaming and Large-World Replication]]
- [[Roblox Textures - Studs, Diamond Plate and Material Packs]]
