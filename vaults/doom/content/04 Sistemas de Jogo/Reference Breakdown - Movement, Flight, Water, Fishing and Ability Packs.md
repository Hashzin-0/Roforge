---
tags: [game-systems, reference, breakdown, movement, flight, swimming, water, fishing, abilities, security]
updated: 2026-11-01
sources: [R15 Flight System (2).rbxm, Advanced Dynamic Movement System V4.1 (1).rbxl, TraversalSystemV1.rbxl, WaterSystemV5 (1).rbxl, Complete_Fishing_system_71563435034561.rbxm, Magma_Fruit_Roblox_System_FULL-PACK.rbxl (third-party free/leaked packs; source dumps in project folder: the pack dump folder)]
---
> [!tip] Updated guide: [[Movement Systems Guide (2026)]]
# Reference Breakdown - Movement, Flight, Water, Fishing and Ability Packs

Six gameplay-system packs were taken apart the the source-first way: every script read from the dump (`_report.txt` plus `scripts/*.luau` per pack). Roblox's own PlayerModule, Animate and CoreScripts were skipped.

**These are third-party free or leaked packs.** Study the techniques and the numbers, then write our own code. Never insert these places or models into a real game. Two of them contain a real server backdoor (see below).

## Security first

| Pack | Verdict | What was found |
|---|---|---|
| WaterSystemV5 | **UNSAFE: backdoor** | `Workspace.Shark.shark.isRotating.LightConfig` (two copies) loads remote code on live servers |
| TraversalSystemV1 | **UNSAFE: backdoor** | `Workspace.Model.RockFormation.CoreSkyboxSystem` loads remote code on live servers |
| Magma Fruit | Clean of backdoors, but exploitable | Three abilities have no server cooldown, so they can be spammed for unlimited AoE damage |
| Fishing | Clean of backdoors, but exploitable | The client declares the minigame win; a failed load can wipe save data |
| Advanced Dynamic Movement | Clean | The server lets the client pick which module function to call (only VFX today) |
| Flight | Clean | Best-behaved pack: type checks and rate limits on every remote |

### Backdoor 1: Water pack "LightConfig" (shark lights)
- A server `Script` disguised as Quenty's old light-config script, with a `Type` module disguised as the 2013 RbxUtility type library.
- `Type` has three functions that the real library doesn't have: `getSignal(game)` returns `MarketplaceService, GetProductInfo`; `getArchetype(s)` turns each character into its byte number; `checkChild(game)` returns `game.JobId ~= ''`.
- The script calls `GetProductInfo(Pose.Value).Description` and byte-encodes the text into a number. It writes that number back into `Pose.Value`, then runs `require(EasyConfiguration.Pose.Value)`.
- `Pose` is a **`NumberPose`** (an animation class picked to look harmless). Its value is **`90983637061475`**, read with Lune. The real module ID lives in that product's description, so the attacker can change it at any time.
- `JobId` is empty in Studio, so the script exits there ("Workspace doesent Exist"). It only runs on published servers. That's why a playtest shows nothing.
- `require(assetId)` on the server gives the asset's owner full control of every server: admin, kicks, purchase prompts, teleports to scam games.

### Backdoor 2: Traversal pack "CoreSkyboxSystem"
- A server `Script` that claims to be a "TextureConfigurationLoader" for day/night lights.
- `LookUp(game:GetChildren(), 'ketpl')` finds `MarketplaceService` by a name fragment. `Properties[#Properties]` is `'GetProductInfo'`.
- It reads `GetProductInfo(130049213376589).Description` (the "PARTICLE_TEXTURE"), byte-encodes it, and swaps the global `script` for a table whose `CoreSkyboxSystem` field is the resulting number. Then `require(script.CoreSkyboxSystem)` loads remote code.
- `UserSettings().GameSettings:InStudioMode()` skips it in Studio. Same trick, same result.

### How to spot this family
- A `require(...)` whose argument is a `.Value`, a variable, or a reassigned `script`, instead of an Instance path.
- `MarketplaceService`, `GetProductInfo` or `.Description` inside a script that has nothing to do with shopping.
- `:byte()` or `gsub('.', ...)` used to turn text into digits.
- A guard on `game.JobId`, `InStudioMode()` or `IsStudio()` that **skips the real logic in Studio**. Real debug guards do the opposite.
- A value object of an odd class (`NumberPose`) or an odd name holding a big number.
- A server `Script` buried inside a decoration model (lights in a shark, a skybox in a rock).

### Flags in the dump that turned out harmless

| Flag | Where | What it really is |
|---|---|---|
| `Discord` | Fishing INSTRUCTIONS, Traversal R6RagdollServer, Magma BezierCurve | Credits and support text in comments |
| `HttpService` | Flight `Log`; Movement SmartBone, ByteNet `replicatedValue`; ShiftLock `Signal` | `JSONEncode`/`JSONDecode`/`GenerateGUID` only. No web calls in any pack |
| `shared.` | Flight ForgeVFX (`shared.vfx = api`); SmartBone (`shared.FrameCounter`) | A global handle for the VFX API and a frame counter |
| `spawn(function() while true` | Traversal `Packet` (Suphi's networking lib); Water dragonflies | The library's flush loop yields every frame. The dragonflies are old free-model AI using `wait()` |
| `GetAsync` | Fishing `DataSaverModule` | A normal DataStore load (badly handled, see Fishing) |
| `MarketplaceService` | Water `LightConfig.Type` | **Not harmless:** this is backdoor 1 |

## 1. Flight (SKATERSTUDIOS free Flight System, R15)

**Architecture**
- One LocalScript, `StarterCharacterScripts.Flight` (27 KB, `--!strict`), runs all the flight physics on the client. It has config modules (`Config.Physics/Camera/Inputs/VFX`) and packages (Trove, Signal, Spring, Shake).
- One server `Script` (`Flight.Scripts.Server`) only replicates VFX state. `ReplicatedStorage.Net` creates remotes by name: `RE/FlightTrailSet`, `RE/FlightTrailBurst`, `RE/FlightFloatVFXSet`, `RE/FlightForwardVFXSet`.
- The server checks `Player == Owner`, `typeof(Enabled) == "boolean"`, NaN, and burst duration ≤ 3 s. It rate-limits each remote to 12 per second. It then sets character attributes (`FlightTrailActive`, `FlightFloatVFXActive`, `FlightForwardVFXActive`), and every client watches those attributes to draw trails on other players.
- Input uses the new **Input Action System** (`Instance.new("InputAction")` in an `InputContext`). The code uses the new Luau `const` keyword.

**Core technique**: on start, `Humanoid:ChangeState(Physics)`, `AutoRotate = false`, disable Jumping/Climbing/GettingUp/FallingDown/Ragdoll states. Then build two movers on one attachment:
```lua
Velocity.RelativeTo = Enum.ActuatorRelativeTo.World
Velocity.ForceLimitsEnabled = false            -- infinite force
Orientation.Mode = Enum.OrientationAlignmentMode.OneAttachment
Orientation.Responsiveness = 30                 -- 85 during barrel roll
```
Every Heartbeat a **critically damped spring** (`TweenService:SmoothDamp`, wrapped in `Spring`) chases the target velocity. `LinearVelocity.VectorVelocity` = spring + hover bob + sway + centrifugal drift. `AlignOrientation.CFrame` = facing × pitch × yaw-noise × bank.

| Physics value | Number | Camera value | Number |
|---|---|---|---|
| CruiseSpeed / BoostSpeed | 100 / 200 | FOV min / max | 40 / 100 |
| Accel smooth (cruise / boost / decel / brake) | 0.22 / 0.16 / 0.3 / 0.08 s | FovSmoothTime / return | 0.28 / 0.8 s |
| LaunchUpwardImpulse | 26 | FovLaunchImpulse | 22 (half on boost) |
| DiveSpeedBonus / ClimbSpeedPenalty | +65% / −40% | DiveFovAmount / BrakeFovPunch | 34 / 14 |
| MaxBankAngle / BankPerTurnRate | 38° / 11 | CameraRollFactor | 0.65 |
| MaxPitchAngle / AscendPitchAngle | 55° / 89° | Shake starts at speed | 15 (max amp 1.2, freq 0.08) |
| CentrifugalDrift | 14 | Land shake | amp 1.8, fade 0.35 s |
| Turbulence bank/pitch/yaw (noise) | 4.5 / 3 / 3.5° at 0.5 Hz | BarrelRoll FOV / roll / offset | +20 / 38° / −4 |
| Hover bob | 5.5 at 0.45 Hz, below speed 6 | Trail on/off speed | 35 on, 28 off (×0.8 hysteresis) |
| BarrelRoll | 1 s Sine InOut, 260 speed, 2 s cooldown | Anim speed | 0.7–1.6 × (speed/95) |
| Auto-land | ground ray 4 studs, after 0.6 s grace | Impact | speed ≥ 55 blocked 3 frames → knockback 45 |

**Good:** spring-driven velocity instead of tweens; hysteresis on every on/off threshold (trails, float VFX); landing grace time; impact detection (actual speed < 35% of commanded for 3 frames = hit a wall); Trove cleanup; strict types; a server that never trusts the client.
**Bad:** nothing serious. Flight is client-authoritative (normal for a character), so a server speed or teleport check is our job. See [[Server-Side Cheat Detection Signals]].

## 2. Advanced Dynamic Movement System V4.1

**Architecture**
- `StarterCharacterScripts.Client` builds a `CharacterController` (binds keys with ContextActionService, adds a lean tilt, starts SmartBone) and handles a Space priority chain: zipline jump-off → wall jump → slide cancel → double jump.
- Moves are client ModuleScripts in `ReplicatedStorage.Modules.Movement` (Run, Dash, Jump, Slide, Crouch, Vault, Sit, WallRun, Swing, Crawling, Spin, Leap, Zipline). Values are in `Shared.MovementConfig`.
- The state machine is one character attribute, `state` (`neutral`, `running`, `vaulting`, `crouching`, `stunned`, `ragdolled`), plus flags `busy`, `dashing`, `WallRunning`, `WallJumping`, `ziplining`. A Heartbeat watchdog restores WalkSpeed/JumpPower when `state` is neutral or running.
- Networking is **ByteNet** (typed buffer packets). The server `GameManager` listens on `Core` and `Hitbox` packets and calls `CoreModules[data.module][data.method](player, msg, animLength)`.

**Core technique:** almost every move is a **short-lived `LinearVelocity` removed with Debris**. `HelperFunctions.velocity` adds ping compensation, `v × (1 + ping × 0.35)` with ping capped at 0.2 s, then clamps horizontal 130, up 90, down 12, total 150. `MaxAxesForce = max(50000, mass × 5500)`.

| Move | Values |
|---|---|
| Run | 27 → 42 after 2 s held; FOV +10 over 0.5 s (back in 0.3 s) |
| Dash (relative to the HRP attachment) | front 60, side 40, back 30. Front: burst ×1.55 for 36% of the time, then carry ×0.72. Side: burst ×1.8 for 42%. Back: 0.35× then ×3 at the anim marker `Boost` for 0.2 s. Ground MaxForce (55555, 0, 55555); air 99999. Cooldown 0.5 s |
| Double jump | LinearVelocity Y 70 for 0.1 s; cooldown 1 s |
| Slide | 70 + current horizontal speed, decaying linearly to 0 over 1 s. It **tops up** `AssemblyLinearVelocity` only when the projected speed falls below the target. Cancel within 0.3 s = 100 forward + 45 up |
| Wall run | side rays 3 studs, front ray 1.5, ground ray 5.5. BodyVelocity 65 decaying 1 per frame to 58; BodyGyro P and MaxTorque 10000 × mass; 0.1 s slerp onto the wall; 0.2 s re-entry lock |
| Wall jump | forward 70 (to 50), side 55 (to 30), up 35, each decaying per frame on PostSimulation. A 17-stud ray finds a chain wall within 8 studs and chains straight into a new wall run |
| Vault | ground: 8 forward, 5.5 up, 0.4 s (45% up, 55% forward), velocity = distance ÷ time. Ledge: probes 1.5 forward, 8 down; max height 5 |
| Leap / Spin | 95 forward + 28 up for 0.45 s (cooldown 2) / 120 → 100 over 0.55 s |
| Zipline / Swing | 80 studs/s, detect 7.5, line-snap correction / detect 12, pull 40 + up 20 for 0.6 s, AlignPosition Responsiveness 200 |
| Lean tilt | RootJoint C0 lerps 0.1 per frame to `MoveDirection · look/right × 0.12 rad` |

**Good:** one config module; the timing-split dash (a hard burst then a softer carry feels snappy without sliding); slide top-up instead of overwrite; chained wall runs; ping compensation with hard clamps; Pocket cleanup objects.
**Bad:**
- WallRun still uses deprecated BodyVelocity and BodyGyro, and spawns a raycast thread every frame.
- `IsGrounded` actually means "airborne" (inverted name).
- Typo: `GroundVaultCooldown = MovementConfig.GROUND_VAULT_TIME` (0.4) instead of `GROUND_VAULT_COOLDOWN` (0.7).
- Cooldowns are client-only `task.delay` flags. `ReplicatedFirst.preload` loads every Animation in the game and then waits 5 s.

**Security:**
- The client chooses `module` and `method` names. Today `ServerStorage.Modules.Core` only holds `Visuals`, so the worst case is VFX spam. The server clones parts with Debris lifetime `animLength + 1`, and `animLength` comes from the client, so long-lived spam is possible.
- **Any module added to that folder later becomes callable by every client**, including the `Hitbox` packet that passes a client-made list of hit instances. Use a fixed allow-list and server-side hit detection instead.

## 3. TraversalSystemV1 (a place stitched from about 15 free models)

**Architecture:** almost all LocalScripts: Swim, Skydive, grapple_client, Sliding, Dash, Landing, Parkour, TightRope, Glide, Prompts, Camera1, WindController. Server scripts: `Zipline` (server-driven), `Glider.Glide` plus `Glider_Handler`, `grapple_server` (relay), `Camera2` (relay), `R6RagdollServer`, `DPPRemover`, the water Boost pads, and the **CoreSkyboxSystem backdoor**.

| System | Mover | Values |
|---|---|---|
| Skydive (needs 25 studs below, falling < −18 for 1 s) | BodyVelocity MaxForce 55000, P 4500 + BodyGyro 45000, P 5000, D 400 | air control 42, accel 7, max horizontal 65, fall −95 (dive −210), FOV 70 / 78 / 90, dive "boom" at speed 150 |
| Grapple | LinearVelocity MaxForce huge | range 185, aim snap radius 22, speed 120, max 2 s, cancel boost 70 + 40 up, FOV +22, arrive within 5 |
| Glider (server) | LinearVelocity + AlignOrientation Responsiveness 30 | base 48, min 30, max 140, dive accel 70 (105 with Shift), climb drag 60, drag 8, sink −18, lift up to 16, stall −38 |
| Zipline (server) | `PlatformStand = true`, LinearVelocity huge, AlignOrientation 32 | 65 → 110 at accel 22, jump-off 72 up + 78 forward, end boost 42 |
| TightRope | direct CFrame + a balance value | detect 7, walk 10 (sprint 16), fall at balance 95 of 100, start lean 18–35, fall accel 42, player correction 85, damping 2.2, random push 1.5% per frame strength 22, jump-off 38 up + 22 forward |
| Sliding | BodyVelocity (1, 0, 1) × 30000 | speed 100, decay 0.72, cooldown 2 |
| Landing | slow on impact | min fall 0.4 s and −42 velocity; slow for 0.18 s; cooldown 0.4 |

**Good:** the TightRope balance model (a value with natural fall, player correction and damping) is a great mini-game recipe. The skydive FOV ladder and gated entry (height + time + speed) read well. The glider remote checks `typeof(lookVector) == "Vector3"` and magnitude.
**Bad:**
- Mixed eras: BodyVelocity, BodyGyro, `wait()` and `Instance.new(class, parent)` throughout.
- Swim is keyboard-only WASD (no `MoveDirection`, so no mobile or gamepad).
- `Camera2` relays raw client data (camera CFrame and move direction, sent 10 times a second) to every other client with no type check or rate limit.
- `grapple_server` relays any position to everyone.
- Boost pads set WalkSpeed in a `while` loop and then hard-set it to 25.
- `TeleportParts` uses `wait(1)`.

## 4. WaterSystemV5 (Gerstner ocean, swim, boat)

**Architecture:**
- `OceanParallel` (client) builds an `EditableMesh` ocean in 100-stud chunks (40×40 grid, 48-stud padding) and spawns **6 Actor workers**.
- Each worker uses `Heartbeat:ConnectParallel` to compute Gerstner vertex offsets, then calls `task.synchronize()` to write `SetPosition`/`SetColor`.
- Frustum culling at 900, a low-detail lerp past 200, no updates past 800, subdivision rings at 400 and 200.

**Waves (from `Gerstner.Settings`):**

| Wave | Direction | Wavelength | Amplitude |
|---|---|---|---|
| 1 | (0.6, 0, 0.05) | 24 | 0.6 |
| 2 | (0.2, 0, 0.4) | 28 | 0.4 |
| 3 | (0.15, 0, 0.1) | 35 | 0.35 |

- An optional generator makes N waves from `workspace.GlobalWind`, starting at wavelength 40 and amplitude 0.3. Each wave is ×1.14 longer and ×0.86 lower.
- Colours: crest `#9bffff`, trough `#2e5976`, shore `#3cbaab`, vortex `#121c21`. Whitecaps above height 6, UV scroll 1/12, plane offset Y 25.

**Buoyancy (the reusable part):**
- `HeightLookup` and the mesh both use `workspace:GetServerTimeNow()`, so the server's boat and every client's waves agree.
- `BoatManager.CalculateBuoyancy` samples 4 corner attachments. Pitch = `atan2(front − back, length)`, roll = `atan2(right − left, width)`. Target Y = average height + float height − (relative speed × 0.075 drag).
- The `Fishing Sloop` is server-owned (`VehicleSeat:SetNetworkOwner(nil)`) and runs on PostSimulation: a BodyPosition with MaxForce = mass × gravity × 11, throttle speed 30, steer 0.5° per frame.

**Swim (same author as Traversal, retuned):**
- Detection: any part named `Water` whose box contains the root (`PointToObjectSpace` against half size). It is not terrain and not physics buoyancy.
- `ChangeState(Physics)`, then LinearVelocity MaxForce 70000 plus AlignOrientation Responsiveness 65. Velocity lerps toward the input at 7 × dt.
- Speeds: swim 40, Shift 125, boost pad 175 (the Traversal copy uses 35 / 50 / 85).
- Within 1.5 studs of the top, upward velocity is clamped to 0 so the player sits on the surface. Jump-out is 65 up + 25 forward.
- Underwater look: ColorCorrection brightness 0.25, contrast 0.25, saturation −0.15; Blur 8; Atmosphere density 0.5, haze 2, glare 0.05. Depth zones at 225 and 300.

**Good:** parallel Luau done right; a server-time-synced wave function shared by visuals and physics; corner-sample buoyancy.
**Bad:**
- `getWaterParts()` walks **`Workspace:GetDescendants()` every frame**. Cache the parts or use CollectionService tags.
- The Dive script is a leftover test ("FORCING DIVE TEST").
- The dragonflies use `while true do wait()` and the deprecated `FindPartOnRayWithIgnoreList`.
- **The shark model carries backdoor 1.**

## 5. Complete Fishing System (V2.0 FINAL; V1.0 and V1.5 also included)

**Architecture (V2.0):**
- Server modules `ServerStorage.Modules_S`: `DataSaverModule`, `BaitHandler`, `FishHandler`.
- Client modules `ReplicatedStorage.Modules_C`: `PowerBarHandler`, `MiniGameHandler`, `AnimationHandler`.
- Each rod `Tool` has a `Mechanics` folder with a server `FishinfRodScript`, a `LocalFishingRodScript`, and `Settings`/`Status` objects that carry attributes (`Equipped`, `Casted`, `Power`, `MiniGame`).
- Remotes: `CastEvent`, `MiniGame`, `NotifyClient` (RemoteEvents) and `FishEvent` (a server BindableEvent that carries the userId).
- Tags: `FishingSystem_Rod`, `FishingSystem_Fish`, `WaterBody` (water parts), `BuyPrompt` (shop ProximityPrompts).

**The loop:**

| Step | Exact behaviour |
|---|---|
| Charge | A linear tween drains the filler from 1 to 0 over **2 s**. Power = (1 − scale) × 100. Ratings: ≥90 Perfect, ≥75 Amazing, ≥50 Good, >25 Ok, otherwise Bad. Power ≤5 cancels |
| Cast | 0.6 s after release the server clones the bait at `RopeAtt0` and joins it with a Beam rope (`FaceCamera`, width from the `RopeThickness` attribute, default 0.025). `ApplyImpulse(mass × (look × MaxDistance × power/100 + (0, gravity × 0.2, 0)))` |
| Land | `Touched` on a part tagged `WaterBody` → wait 4 s → fire `FishEvent(userId, waterPart.Name)`. Fallback: 4 s after the cast, `Terrain:ReadVoxels` (resolution 4) around the bait; any Water voxel → `"TerrainWater"` |
| Bite | wait the `TimeBeforePlayerGetsFish` attribute, play the looped Reel sound, then start the minigame or give the fish directly |
| Minigame | Bar starts at 0.5 and grows **0.001 per RenderStepped frame**. Each F/ButtonB press removes 0.05 (cooldown 0.05 s). 10 s timer. 0 = win, 1 or timeout = lose. FOV pulses +10 on a 0.8 s sine "heartbeat" |
| Roll | Fish are filtered by their `Region` attribute (a comma list matched to the water part name; terrain water allows all). Rarity is weighted by the rod's attributes, counting only rarities present in that region. Weight is an integer between that rarity's min and max. The fish Tool is scaled by `weight × WeightScaleMultiplier` |
| Sell | ProximityPrompt; coins += `Cash + Weight × WeightMultiplier` per fish (held fish, or the whole backpack) |

Default rod odds when every rarity is present (weights sum to 188):

| Common 75 | UnCommon 50 | Rare 30 | Epic 20 | Legendary 10 | Mythical 3 |
|---|---|---|---|---|---|
| 39.9% | 26.6% | 16.0% | 10.6% | 5.3% | 1.6% |

**Good:** the region-filtered rarity table (a better rod changes odds without new code); the terrain-water voxel fallback; per-player bait state with every connection stored and disconnected; tags instead of name checks; shop and sell run on the server.
**Bad and unsafe:**
- **The client declares the win:** `MiniGame:FireServer(true)`. The server never checks that a minigame was running or how long it took, so an exploiter can auto-fish. Run the bar and its timer on the server, or at least check elapsed time and the `MiniGame` flag.
- **Cast power isn't clamped:** a client can send power 10000 for a cast 100× longer than intended.
- **The minigame bar depends on frame rate** (0.001 per frame): it fills 4× faster at 240 FPS. Use `rate × dt`.
- **Data loss:** if `GetAsync` errors, the player is treated as new and given defaults. `SetAsync` on leave then overwrites the real save. There are no retries, no `BindToClose` and no session lock. See the roblox-datastores rules before copying any of this.
- V1.0/V1.5 are older copies (Instances instead of attributes). Ignore them.

## 6. Magma Fruit (Blox Fruits-style "Magu" kit)

**Architecture:**
- 5 Tools in `StarterPack.Magu`, each with its own LocalScript (key input) and per-tool RemoteEvents plus server Scripts:
  - MagmaEruption: R
  - MagmaSwamp: E (`Held`, `NotHeld`, `RemoteEventS`)
  - MagmaFist: Z
  - MagmaHound: X
  - MaguRain: V (`ArmUp`, `ArmDown`, `Main`)
- Shared `Remotes.Replicate` (server → all clients) feeds a client dispatcher misleadingly named `ServerDataStoreScriptHolder`. It has nothing to do with DataStores; it requires VFX modules by action name (`MaguZ`, `MaguX`, `Shock`, `Shock2`, `CamShake`, `Burn`).
- Status uses child objects and tags: `Disabled` (WalkSpeed 4, JumpPower 6), `Ragdoll`, `OnFire`, `Immune`, `noJump`, `PerfectBlock`, plus BoolValues on the Player (`isBlocking`, `canBlock`, `canRun`, `canDash`).
- `CharacterStatus` burns `OnFire`-tagged characters for 4–12 damage per second.

| Move | Hitbox method | Damage | Knockback / status | Cooldown |
|---|---|---|---|---|
| Eruption (R) | cloned `EruptHB` part, `Touched`, alive 0.5 s | 15–23 | Up 35–65; ragdoll 1.5 s | **client only** (~8 s) |
| Swamp (E) | cloned part, `Touched`; Weld tick 1–2 every 0.14 s | 15–23 | Up 35–45; ragdoll 2.5 s | **client only** |
| Fist (Z) | **FastCast** projectile, speed 125, gravity −40, max 1000; impact = Zone+ `getParts()` on a hitbox clone | 20 | Strong 40–70 + Up 70–120; ragdoll 1.2 s | **server 6 s** |
| Hound (X) | same as Fist (copy-paste: it uses the `z` variables) | 20 | same | server 6 s |
| Rain (V) | anchored part with a BodyVelocity at 320, then 100 forward and 50 down, then 100 down; `Touched` | 5–10 | Up 35; ragdoll 2.5 s | **client only** |

- Knockback = a BodyVelocity with MaxForce 1e6, removed by Debris after 0.15–0.2 s.
- Each hit target gets a 0.1 s (FastCast) or 4 s (Touched) tag lock against multi-hits.

**VFX method (the part worth studying):**
- Every hit emits 4 emitters (`Fire`, `Fire2`, `PE`, `Smoke`) at 15 each.
- Lights flash with a two-step tween: Quad 0.25 s to Brightness 0.75 and Range 20, then 0.18 s back to 0.
- Lava pools and splats grow with `Back Out` and shrink with Quad over 0.6 s, through PartCache.
- The emitter count is read from an `EmitCount` attribute (the same "fire once, attribute counts" pattern as [[Reference Breakdown - Pro Sword Slash Kits]]).
- Libraries: CraterEffects (KYRUSHUI rock ring/path presets), Bezier tweens, LightningBolt, CameraShaker.

**Bad and unsafe:**
- Eruption, Swamp and Rain trust the client completely. There is no server cooldown, equip check or state check, so firing the remote in a loop gives **unlimited AoE damage and part spam**.
- `ArmEvent`, `Held` and `ArmUp` clone arm models onto the character with no check (part flood).
- `PassiveAbility.MainEvent` relays any arguments to every client. Its receiver reads `Element.Value` on a string, so other players never see the lava-walk floor (a broken feature).
- The client anchors its own HRP and rotates it with a `for i = 1, math.huge do ... wait()` loop.
- Old style throughout: `spawn`, `wait`, `delay`, `Humanoid:LoadAnimation`, `Mouse.Hit`, BodyVelocity.
- Fist and Hound show the right shape: server-side Equipped/Holding/Using/Disabled checks and a server cooldown. See [[Tools, Abilities, and Cooldowns]] and [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]].

## Verdicts

| System | Code quality | Reuse the technique? |
|---|---|---|
| Flight | High (strict, springs, rate-limited server) | **Yes**: the spring + LinearVelocity + AlignOrientation flight and the camera numbers |
| Advanced Movement | Good, with some legacy | **Yes**: burst/carry dash, slide top-up, wall-run chain, the config layout. Replace the BodyVelocity/BodyGyro and the open dispatcher |
| Traversal | Low; an unsafe mash-up | Ideas only (TightRope balance, skydive FOV ladder, glider numbers). **Never open it in a real place** |
| Water | Ocean high; swim and props low | **Yes** for Gerstner + Actors + server-time buoyancy. **Never ship the shark model** |
| Fishing | Medium | **Yes** for the loop and the region-weighted odds, rebuilt with a server-run minigame and safe saving |
| Magma Fruit | Low to medium | VFX layering and the FastCast + spatial-query hit, yes. The remote design, no |

## What this teaches
1. **Free packs can hide server backdoors that only run on live servers.** Before anything from outside touches a place, grep for `require(` on a non-Instance, `GetProductInfo`, `.Description`, `:byte()`, and Studio-skip guards. Lune can read the values a dump doesn't show.
2. **Modern movers:** `LinearVelocity` (World or Attachment0, `ForceLimitsEnabled = false` or PerAxis) plus `AlignOrientation` (OneAttachment, Responsiveness 30–85) replace BodyVelocity and BodyGyro.
3. **Feel comes from springs and layers, not top speed.** Flight is velocity spring + bank from turn rate + noise turbulence + FOV impulses + speed-scaled shake.
4. **Short velocity bursts with Debris** are the core of dashes, jumps and leaps. Split a dash into a hard burst and a softer carry.
5. **Hysteresis on every threshold** (on at 35, off at 28) stops trails and states from flickering.
6. **Share one clock** (`GetServerTimeNow`) between client visuals and server physics when both must agree, as the waves and the boat do.
7. **Never let the client report an outcome** (a minigame win, the hits list, the module to call). It may report input and aim; the server decides the result, cooldown and damage.
8. **Anything per frame must use dt.** The fishing bar shows how frame-rate-dependent logic goes wrong.
9. **Weighted tables filtered by context** (region, rod) give tunable drops with no new code.
10. **Replicate VFX by state, not by spam.** Flight sets a character attribute once and every client draws the trail locally.

**Back:** [[Game Systems Index]]
