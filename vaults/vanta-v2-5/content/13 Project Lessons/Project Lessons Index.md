---
tags: [lessons, index]
updated: 2026-11-07
---
# Project Lessons Index

Lessons from five Roblox projects the team built. Each note has what worked (with exact values), what failed and the fix, and the build order.

## Games
- [[IdleOff - Lessons]]: 2D pixel-art idle MMO. Biggest lesson: store every timer as `{value, since}` and work it out when read, so crafting, refills, shop restock and offline gains need no loops and survive offline time.
- [[Nullwave - Lessons]]: open-world RPG, mostly map building. Biggest lesson: check the part count before any mass placement. Studio froze at about 535k parts, so keep a budget of about 480k and cap each fill pass per region.
- [[TIDEBREAK - Lessons]]: R6 pirate action RPG with sailing. Biggest lesson: for R6 3D clothing, split each garment at the R6 joints and by colour slot. Put each piece's origin at its body part's centre, then weld it on the server.
- [[Samurai - Lessons]]: R6 samurai parry-combat RPG. Biggest lesson: keep every combat value in one Config module, and make the server's hit time equal the animation's Hit marker.
- [[Pogo to Eggs - Lessons]]: pogo obby climb with steal-and-escape. Biggest lesson: a server-run boss with telegraphs of at least 0.9 s, and abuse cases written down before the build.

## Lessons that repeat across projects

### Code and data
- **The client sends intent, the server decides.** Check every remote in this order: type, range, state, ownership, rate. Add a token-bucket rate limit per remote. Test with junk payloads (`NaN`, `inf`, negatives, tables, long strings) and spam (10-50 calls should let one burst through). Make reward remotes idempotent. (IdleOff, TIDEBREAK, Samurai, Pogo to Eggs)
- **Put tunable numbers in one shared config module with an assert-based `selfTest()`, run at every Studio start.** Content is data rows, checked by a validator. Client prediction, animation markers and server checks all read the same values. (IdleOff, TIDEBREAK, Samurai, Pogo to Eggs)
- **Save data the same way every time.** Use one key per player, `UpdateAsync` only, a session lock, retries, autosave, `BindToClose`, and a schema version with migrations. A failed load must never fall back to a blank profile that later saves over real data: kick the player, or mark the profile temporary and never save it. Use an in-memory or separate store in Studio. (IdleOff, TIDEBREAK, Samurai)
- **Studio caches `require`.** Edit-time tools and builders must require a fresh `Clone()` of the module, or they run old code. (IdleOff, Samurai, Pogo to Eggs)
- **Never invent asset IDs.** Use logical keys such as `ANIM_SWORD_SWING_01` until an upload exists. Keep every real ID in one registry module. (IdleOff, TIDEBREAK, Pogo to Eggs)
- **One owner per shared property.** Use one stats function for combat and UI, one kill path for quests, and one `CombatSpeedMul` attribute for WalkSpeed. Two scripts writing the same value is a bug waiting to happen. (IdleOff, Samurai)

### Blender to Studio
- **Pin down the axes and scale once, then check every import by numbers.** Use 1 unit = 1 stud and fixed axis maps, such as Roblox `(x, z, -y)` from Blender. Watch for the importer's surprise scale (x100 from cm units, 25-100x per batch) and rotation (180 degrees on Y, or -90 on X). Export a JSON of expected centres and sizes, or a small pivot-marker cube, and compare after import. (Nullwave, TIDEBREAK, Samurai, Pogo to Eggs)
- **Keep each MeshPart under about 20k triangles**, and keep each FBX to about 40 meshes. Split by material or colour slot, because one MeshPart shows only one colour. (Nullwave, TIDEBREAK, Samurai, Pogo to Eggs)
- **Make collision simple and separate.** Set visual meshes non-colliding and add invisible box colliders. Hull collision on concave meshes such as roofs, rocks and ramps traps players and the camera, and pushes scatter raycasts off the real surface. (Nullwave, TIDEBREAK, Samurai)

### Maps
- **Walk-test every route before detailing.** Use a scripted walker, or static raycasts every few studs. Check step height against JumpHeight. End each stair's top tread flush with its landing, and leave at least about 6 studs of headroom. (Nullwave, TIDEBREAK, Samurai, IdleOff)
- **No coplanar faces.** Give every stacked plate its own height or tilt, and use one water sheet, not overlapping pieces. (Nullwave, Pogo to Eggs)
- **Make restyles and fixes reversible and repeatable.** Save original values in attributes (`_origColor`, `_origCFrame`). Run fixes as an idempotent module on every rebuild, keep each area in one folder, and back up anything you cut. (Nullwave, Samurai)
- **Use lighting zones that snapshot and restore.** Tween Lighting on entry, restore the captured values on exit, and re-apply if another system changes them. (Nullwave, Samurai)

### Combat and feel
- **Telegraphs carry the game.** Give every attack a readable warning that the player can react to, at 0.9 s or more for area attacks. Give each contact type its own feedback: hit, block, parry, clash. A reduced-effects setting cuts particles but keeps telegraphs at full strength. (TIDEBREAK, Samurai, Pogo to Eggs)

### Process and tools
- **Build in small slices, and report each with evidence.** Use fixed status words (designed, implemented, Studio-tested, multi-client-tested, release-ready) and end every slice with a "not verified" list. (IdleOff, TIDEBREAK)
- **Build the save and framework layer first, content next, VFX after the mechanics.** Effects hang on real timings, and every system has a profile to save into. (IdleOff, TIDEBREAK, Samurai)
- **Don't trust a tool's "done".** Read the source back after bulk edits. Keep scripted Studio jobs under 60 s per call, chunk them with `task.wait()`, and poll long jobs. (IdleOff, Nullwave)
- **Team Create edits by other people look like bugs.** Vanishing parts or stray inputs in a test often come from a collaborator. Check who is in the session before you rebuild. (IdleOff, Nullwave)
- **Some properties cannot be set by script**, such as `Lighting.Technology`. Set them by hand and note it. (IdleOff, TIDEBREAK)
- **Asset ownership blocks loading.** Animations and sounds must be owned by the game's owner. Republish them, and update clips with "overwrite" so the ID stays. (Samurai, Pogo to Eggs)
