---
tags: [lessons, project]
genre: open-world pirate action RPG (R6)
updated: 2026-11-07
---
# TIDEBREAK - Lessons

## What the game is
An original pirate-fantasy action RPG on the classic R6 rig, 12 players per server. Loop: make a character, fight with a cutlass, sail a small boat between stylized islands, find a collectible power fruit, and run quests with fixed rewards.

## What worked

### Project rules
- R6 only, locked in Game Settings. No native layered clothing: WrapLayer and layerable accessories only equip on R15.
- Clients send intent only. Every remote checks type, range, state, ownership and rate.
- Never invent asset, animation or sound IDs. Use logical keys such as `ANIM_CUTLASS_LIGHT_01` until a real upload exists.
- Fixed status words: designed, implemented, Studio-tested, multi-client-tested, release-ready. Every stage note ends with a "Not verified" list.
- Each shared config module has an assert-based `selfTest()` that runs on every Studio server start.

### Studio layout
- One namespace folder per container: `ReplicatedStorage.TB` (config, Remotes), `ServerScriptService.TB` (services), `StarterPlayerScripts.TB` (client controllers), `ServerStorage.TB_*` (templates, edit-time tools), `Workspace.TB_*Test` (test rigs).
- Services are ModuleScripts with `start()`. One bootstrap Script runs the self-tests, then starts services in a fixed order.
- Each service owns its remotes. Profiles store compact IDs only (palette or item IDs), never raw colours or prices.

### R6 3D clothing from segmented MeshParts
- Split every garment at R6 joints: torso pieces on Torso, sleeves on the matching arm, trousers and boots on the matching leg. One rigid mesh never bridges two moving parts.
- Blender: 1 unit = 1 stud, character faces +Y, character left is -X. Roblox (x, y, z) = Blender (x, z, -y).
- Put each piece's origin at the centre of its R6 part, so the weld offset is identity.
- Split pieces by colour slot (shirt, sash, trousers, patch, boots, rope) and recolour with `MeshPart.Color`. The first outfit: 7 pieces, 1,980 faces, flat colours, Fabric and Leather materials, no textures; 12 MeshParts after the colour split.
- Export a JSON of each piece's expected centre and size from Blender and compare after import. Placement error was 3e-6 studs.
- Weld on the server so outfits replicate. `CanLoadCharacterAppearance = false` replaces avatar clothing and hats; skin comes from BodyColors.
- Before animations exist, pose-test on Motor6D C0: ±45° hip stride, 120° arm raise.

Weld core. MeshParts are bounding-box-centred, so `PivotOffset` must point back to the authored origin first:
```lua
for _, piece in outfit:GetChildren() do
	local body = character:FindFirstChild(PART_MAP[piece.Name] or "")
	if not (piece:IsA("MeshPart") and body) then piece:Destroy() continue end
	piece.Anchored, piece.CanCollide = false, false
	piece.CanQuery, piece.CanTouch, piece.Massless = false, false, true
	piece:PivotTo(body.CFrame)
	local weld = Instance.new("WeldConstraint")
	weld.Part0, weld.Part1, weld.Parent = body, piece, piece
end
```

### Blender to Studio import
- Export FBX with `global_scale=0.01`, or the importer reads Blender's centimetre units at x100.
- The importer also turns the scene 180° about Y. A post-import snippet fixes size and rotation, stores the offset as an attribute, and files the result into the template folder.
- Import with "Insert Using Scene Position" and "Anchored" ticked. Use uploaded meshes, not EditableMesh, for anything players see.

### Data and profiles
- Session lock through UpdateAsync, 300 s timeout. 5 retries with exponential backoff. Autosave every 120 s, plus on leave and in BindToClose.
- A separate DataStore name for Studio, so tests never touch live data.
- If DataStores fail, mark the profile Temporary and never save it. This stops a blank profile overwriting good data.
- Schema versions grew 1 → 2 → 3 as features landed. Each migration also sanitises bad values.

### Character creator
- Opens on first join; a Wardrobe button reopens it. The preview recolours only your own character locally. The server validates against the shared options module and applies the result.
- Exploit tests that passed: bad colour ID, non-table payload, an injected extra field (stripped), 10 rapid submits giving exactly 1 accepted (2 s rate limit).
- 44 px touch targets, a name on every swatch, gamepad focus, UIScale.

### Melee frame data (seconds)
| Move | Startup | Active | Recovery |
|---|---|---|---|
| Light 1 | 0.12 | 0.10 | 0.22 |
| Light 2 | 0.12 | 0.10 | 0.24 |
| Light 3 (thrust) | 0.18 | 0.10 | 0.40 |
| Heavy | 0.42 | 0.12 | 0.55 |

- Parry window 0.18 s plus 0.08 s latency grace, 0.6 s anti-mash cooldown.
- Posture 100. Guard break stuns 1.3 s; being parried stuns 0.8 s.
- Dodge 0.35 s, i-frames 0.04 to 0.26 s, about 6 studs.
- Flinch 0.32 s. 3 flinches in 2 s grants anti-stunlock armour.
- Whiff recovery +0.14 s. Light micro-lunge 1.5 studs.
- Token bucket: burst 8, refill 10 per second. 50 requests in one frame gave exactly 1 attack.
- One server state machine: Idle, Attacking, Guarding, Dodging, Stunned, Dead.
- Hit check at the start of the active window: range, arc, line-of-sight raycast, sorted by distance, capped per move, each target once per attack. Hits interrupt startup and recovery; hits during active frames trade.
- PvP stays off until there is an opt-in arena. Stamina and posture reach the HUD through attributes.

### Weapon hold and poses on R6
- Make the weapon a Tool with no Handle, so the default tool-hold arm pose stays off. The server welds the grip to the Right Arm, 1.05 studs below the arm centre.
- Code-driven poses on Motor6D C0 layer over the default Animate script, with a short freeze for hitstop. This carries a playable slice before real animation uploads exist.

### Hit feel and reduced effects
- Client prediction mirrors server timings. Hitstop 0.045 to 0.08 s. A capped camera jolt that a reduced-shake setting turns off.
- Orange outline on enemy windups. Distinct feedback for block (blue spark and ring), parry (gold burst, wide ring) and evade.
- Weapon trail from blade tip to mid, on only during the active window. Dodge afterimage: pale limb ghosts fading in 0.3 s.
- Damage numbers only for hits involving you: white dealt, red taken, amber bonus.
- Reduced effects: particles x0.35 and no afterimage, but telegraphs, rings and marks stay full strength because they carry gameplay information.
- Effects are cosmetic, self-cleaning, and fire only from validated server state.

### Enemy AI
- One 10 Hz loop for all enemies. Aggro 34 studs, leash 60 (heals on return), at most 2 attackers per player, 0.55 s telegraphed slash, respawn 10 s.
- Heavy guard variant: 95 HP, 0.7 s two-handed chop, high posture damage, respawn 25 s.

### Stylized islands
- Land is all Blender meshes. Terrain is the ocean only: water to y = 0, sand seabed, sand shallows around each island for turquoise edges.
- A 22-piece kit (rocks, cliffs, plateaus, puffy trees, palms, docks, stairs, shack, props, landmarks), about 10.8k tris, one MeshPart per colour slot so each island recolours by palette.
- Each island has height tiers joined by stairs (for example y3, y9, y15) and one landmark that reads from the sea.
- An edit-time builder tool: place (non-uniform scale and palette), scatter (raycast onto grass, keep paths clear), dock, ground lookup.
- A scripted walker clears each route checkpoint by checkpoint before an island is done. About 550 parts across three islands.

### Final look settings
- Lighting: ClockTime 15.4, Brightness 3.2, warm `ColorShift_Top`, ShadowSoftness 0.15, Technology Future (set by hand).
- ColorCorrection: Saturation 0.14, Contrast 0.13, warm tint.
- Bloom: Intensity 0.5, Threshold 1.3, so only Neon blooms. Atmosphere Density 0.28. Volumetric clouds on.
- Water colour (28, 104, 146).
- Shoreline foam: raycast from open sea toward each island and sea stack, place a white segment at each hit (about 1,000 segments; merge into meshes for mobile).

### Boat physics
- An invisible `Root` part is the physics body; visual parts are welded and massless. Helm VehicleSeat plus 2 passenger seats.
- Server-owned hull. AlignPosition holds the waterline on Y only. AlignOrientation holds yaw plus a gentle bob, pitch and heel into turns. LinearVelocity in plane mode drives it.
- Max speed 34, reverse 9, acceleration 8, deceleration 10. Turn rate 38°/s scaled by speed (30% at standstill). Soft sea edge at 1,250 studs, where a current pushes back.
- One boat per player, 6 s launch cooldown, despawn when the owner leaves. Owner-only helm; others are ejected with a message.
- "Sail where you push": project `Humanoid.MoveDirection` onto the hull. The bow-wise part is throttle, the sideways part steers, a push well astern reverses. Works on keyboard, gamepad and touch alike. Quantise and send at most 10 times per second; the server clamps it and checks the occupant.
- Result: 4 s forward then forward-left moved 244 studs, turned 30°, tilt at most 2.4°.

### Power fruit and quests
- Deterministic power loop: a clue, a fixed discovery spot (1.2 s hold), storage in the profile, free and reversible attunement at an NPC within 14 studs, then mastery from kills on marked enemies.
- Ability: 0.3 s cast, 0.8 s telegraph, radius 10 pulse, 10 damage, 4 s mark (+20% damage taken, outline through walls), 15 stamina, 9 s cooldown, range 20. The server clamps the target and snaps it to the ground.
- Quest objectives come only from server sources: one global `ProximityPromptService.PromptTriggered` listener for parts tagged as quest targets, a 1 Hz region check, and the combat `Died` event with last-attacker credit.
- Idempotent rewards: mark the quest Completed before granting anything. Quest markers use "!" and "?" letters, not colour alone.

## What failed and the fix
- **Outfits invisible in play.** EditableMesh needs a Security setting and has live-account requirements. Fix: uploaded meshes split by colour slot. If runtime-built meshes vanish in play, check EditableMesh permissions and prefer uploaded meshes.
- **Imports huge and backwards.** Blender cm units gave x100 (past the 2048-stud mesh limit) and the importer flipped 180° on Y. Fix: `global_scale=0.01` plus a post-import rotation fix. If a mesh imports huge or backwards, check FBX scale and the importer's Y rotation.
- **Imported pieces lost colours.** Multi-material meshes collapse to one colour per MeshPart. Fix: split by material. If colours vanish on import, check materials per piece.
- **Scatter rejected most points.** Rock Hull collision sat up to 0.2 studs above the grass. Fix: raycast include list of grass parts only. If scatter misses, check what the ray actually hits.
- **NPC prompt never showed.** The NPC's torso blocked line of sight to its root. Fix: `RequiresLineOfSight = false`. If a prompt on a character is missing, check line of sight from its parent.
- **Boat throttle always 0.** `VehicleSeat.ThrottleFloat` and the control module's move vector stay 0 while the default vehicle controller owns input. Fix: `Humanoid.MoveDirection`. If seated input reads zero, check the default vehicle controller.
- **Profile lock stuck.** A player left mid-load. Fix: release the lock on that path. If rejoins hang, check the leave-during-load path.
- **First hit after a teleport missed.** The server still had the old position; normal replication lag. If server checks miss after a teleport, check replication delay before changing hit code.
- **Parse error in VFX code.** A line starting with `(h :: any)` is ambiguous after the line above. If a line starts with `(`, check the previous line or add a semicolon.
- **Button row overflowed its panel.** Fix: 90/90/128 px buttons with 8 px gaps. If a button sits outside its panel, check AbsolutePosition.
- **`Lighting.Technology` would not change.** Scripts cannot write it. If a lighting script change does nothing, check whether the property is script-writable.
- **Enemy without a HumanoidRootPart.** A dying or respawning model. If code indexes character parts, check the model is alive.
- **Model geometry errors.** A roof sloped the wrong way from a rotation sign error; stair stringers mis-sloped and were simply removed. If a mirrored part looks wrong, check the rotation sign; if a detail keeps breaking, check whether it is needed.
- **Players spawned at the origin.** No SpawnLocation. If players appear at 0,0,0, check for one.
- **Clothing clip risks still open.** Sash tails over the leg on big strides, inner thighs overlapping 0.14 studs, sleeves 0.07 studs into the shoulder gap. If clothing clips, check at gameplay camera distance with real walk and run animations.
- **Desktop automation misfired.** Typing landed in the viewport as shortcuts, and launching Studio again opened a second instance. If automation misfires, set selections through the API and check window focus.

## Build order that worked
1. **One outfit on a mannequin.** Fixed the axis map, pivot rule and colour split before any system depended on them.
2. **Framework and character creator.** Profiles, session lock, R6 guard, outfit welding. Every later stage stores data here.
3. **Melee combat against NPCs.** Its hooks (can act, spend, lock, area hit, mark, died) were reused by the power and quest stages.
4. **Islands with a temporary ferry.** The ferry made travel testable before boats, and stayed as fast travel.
5. **First power fruit.** Plugged into the combat hooks and the profile schema.
6. **VFX and look pass.** After the mechanics, so effects hung on real timings.
7. **Boat sailing.** Replaced the ferry as main travel.
8. **First quest.** Needed islands, enemies, travel and profiles in place; the boss kill was left to the next stage.

### Planning pack lessons
- The pack had three folders: research (vision, loop, competitors, IP rules), references (official docs, art and R6 standards) and per-discipline agent prompts. Work ran one "work card" at a time: goal, non-goals, acceptance checks including an exploit case, constraints, verification, handoff.
- First slice: hub island, one hostile island, a short sea route, boat, cutlass, one ability, one quest, a boss. Add content only after it works on PC, mobile and controller.
- R6 clothing layers: base, mid, outer, utility, protection, identity. Each needs an attachment part, a clipping test and controlled overlap at cuffs, hems and collars. Coat tails are rigid segments; no physics cloth.
- Weapons: each family gets its own silhouette, grip, reach, cadence, defence and frame data, not stat swaps. No two-handed poses that need elbows or knees. Animation markers are cues, never hit authority.
- Each VFX entry lists a key, purpose, timings, particle limits, cleanup, max lifetime, reduced version and trigger event.
- Originality: describe the fantasy generically first, sketch several options, name things from the game's own vocabulary, keep a provenance note per major asset. If a player could name a specific franchise character, place or power from an asset alone, redesign it instead of renaming it.

## Related
- [[R6 and R15 Rig Compatibility]]
- [[Roblox Classic Clothing Rules]]
- [[FBX and glTF Export Settings]]
- [[Pivots Names and Studio Import Validation]]
- [[Modular Map Kits and Assembly]]
- [[Session Locking and Shutdown Saves]]
- [[Profile Schema Versioning and Migration for Roblox]]
- [[ModuleScripts and Startup Architecture]]
- [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]
- [[01-Combat-Timing-and-Frame-Data]]
- [[Parry-and-Guard]]
- [[Hit-Stop Impact Timing and Combat Readability]]
- [[Screen Shake and Camera Motion with Accessibility Controls]]
- [[Vehicles and Network Ownership]]
- [[Lighting Technology and Environment Setup]]
