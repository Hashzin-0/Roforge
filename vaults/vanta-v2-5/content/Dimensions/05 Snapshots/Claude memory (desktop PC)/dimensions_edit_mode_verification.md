---
name: dimensions-edit-mode-verification
description: "How to compile-check and preview Dimensions code from the MCP thread: require() is blocked but loadstring works in Edit, so use a require-shim sandbox"
metadata: 
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-06T03:27:37.966Z
---

The MCP thread **cannot `require`** any of Dimensions' ModuleScripts — it fails with "has additional values for the Capabilities property: LoadUnownedAsset". This is true in both Edit and Play, and `loadstring` does not get around it: the restriction is on the thread, so a loadstring chunk that calls `require` fails the same way.

What does work (verified 2026-09-17, Phase 11):

- **`loadstring` is available in the Edit datamodel** (not in Play, where it returns "loadstring() is not available"). So a script's `.Source` can be compiled to syntax-check it: `loadstring(script.Source, name)` returns nil + the error on a syntax error. This is the only compile check available without starting Play — it catches syntax, not `--!strict` type errors.
- **A require-shim sandbox runs real modules.** Compile each module from `.Source`, then `setfenv(chunk, setmetatable({ require = shim, script = <the module Instance> }, { __index = getfenv(0) }))`. The shim resolves an Instance argument by loading it the same way, with a cache, and returns **stubs** for anything unwanted (DataService, UISfx). `script` must be injected or `script.Parent.X` requires fail.
- **Server-only lines must be patched out of the source text** before compiling in Edit: `X.OnServerEvent:Connect(function` → `local __h = (function` keeps it syntactically valid. Same text-patch trick as the UI preview harness in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_reward_card_style|project-dimensions-reward-card-style]].
- **`_G` across calls:** it was nil in the MCP thread in Sept/early Oct 2026, but on 2026-10-09 `_G` WAS available and shared between `execute_luau` calls in Edit. Probe it first (`_G.x = 1`, then read it in the next call). If it is missing, rebuild state in each call.
- To preview a UI controller, patch `LocalPlayer:WaitForChild("PlayerGui")` to `game:GetService("StarterGui")` (ScreenGuis under StarterGui render in the Edit viewport, including nested ones) and expose internals by appending to the module's returned table before `return`. **Clean up afterwards** — destroy the preview ScreenGui, or it gets saved into the place.
- To test code that modifies the HUD, point the patched playerGui at a temporary Folder holding a **clone** of HUDGui, so the real `StarterGui.UI.HUD` is never modified. Verify afterwards that the real one is untouched.

Anything that needs DataStores or real remotes has to run in Play, which Claude starts and stops itself in Dimensions ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_self_drive_play|feedback-self-drive-play]]). Two real players still need the user.

**When Studio is in Play mode** (no Edit datamodel, no loadstring): the official Luau CLI works on the synced files on disk. Download the latest `luau-windows.zip` from github.com/luau-lang/luau releases into the scratchpad; `luau-compile.exe --null <file>` is a syntax check, and `luau-analyze.exe <file>` reports `Unknown global 'x'` for names that don't exist (filter out the Roblox globals - game, Instance, Vector3, Enum... - which it doesn't know). That catches references to deleted functions, which a compile check can't. Verified 2026-09-25.

**Live grants during a playtest:** the MCP thread can't require game modules, but it CAN create a Script in the Server datamodel (`Instance.new("Script")`, set `.Source`, parent to ServerScriptService). It runs with normal game permissions, so it can require services.
- Pair it with the Studio-only switches, which are attributes on a Player or on ServerScriptService. Since 2026-09-26 InventoryService reads them in `GetLoadout` / `EquipPrimary` / `BuildSnapshot`; before that, Data_Handler did.
  - `DevPrimary` / `DevMelee` give a weapon name.
  - `DevOwnAll = true` makes the Arsenal list every weapon and lets any of them be equipped. Picks the player doesn't really own last only the session.
- None of this touches the saved profile. Real ownership (`OwnsWeapon`) stays real for gacha and trades.
- The user asked "give me all the weapons" and got DevOwnAll.
- Data_Handler now refreshes the hotbar on `InventoryService.OwnershipChanged`.
- Have a one-shot script `script:Destroy()` itself, but only if it made no connections that need to stay alive (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]]).

**Two further techniques (verified 2026-09-25, melee/throw work):**

- **First-person view-model renders in Edit.** Clone `ReplicatedStorage.View_Model.Assets.Rig`, rig the weapon exactly like `Weapon_Handler.Connect_Model` (Motor6D per part to `Handle`, plus a `Handle` Motor6D from `HumanoidRootPart` with `C0 = Extra.Scale_Frame(Offsets.Base, scale) * pose`), `rig:PivotTo(camCF * Extra.Scale_Frame(CFrame.new(0, -2.5, 0.25), scale))`, run `IK_Handler.Setup_Rig_For_IK` + `Solve_Ik` for both hands a few times, then `screen_capture` from `camCF`. That is exactly what the player sees, so poses and screen overlays can be tuned frame by frame without Play. Keep the harness source in a `StringValue` so each later frame is a one-liner, and **delete the scaffolding after** (it saves into the place otherwise).
- **Headless runtime tests of client state machines.** A module's timing can be driven by injecting a fake `os` (`setmetatable({ clock = function() return now end }, { __index = os })`) into the sandbox env, and `Players.LocalPlayer` (nil in Edit) can be replaced by text-patching `local LocalPlayer = Players.LocalPlayer` to a fake table (Name, GetAttribute, WaitForChild -> StarterGui, stub signals). Stepping it frame by frame catches runtime errors (nil indexes, bad definition order) that a compile check can't.

- On 2026-10-03 the thread had no `_G`, so everything was done in ONE call (sandbox setup, fake events and fake-clock stepping) and the measurements were returned. Use getfenv(1) as the base env for the setfenv sandbox. See the `_G` probe note above.
- **Fake `game` instead of text patches (2026-10-09):** pass `game = setmetatable({}, {__index = function(_, k) ... end})` in the setfenv env. GetService("Players") returns `{LocalPlayer = fake}` and GetService("RunService") returns a fake whose `PreSimulation:Connect` stores the callback so frames can be stepped by hand; everything else is the real service. Inject the same `game` and a `script` into every module the require-shim loads. This tested RenderDistance against the real Workspace in one call, restoring everything before returning.
- **Simplest fake clock for world animations (2026-10-09, PlateFX):**
  - `os = setmetatable({clock = function() return workspace:GetAttribute("__FakeClock") or 0 end}, {__index = os})` in the setfenv env, plus `task = setmetatable({delay = function() end}, {__index = task})` to mute sounds.
  - RenderStepped DOES tick in Edit (~58/s), so the module's own BulkMoveTo loop renders whatever time the attribute says. Each later call sets the attribute, then `screen_capture`.
  - Expose internals by gsub-ing `
return X` into `X._test = {...}` before return.
  - Clean up: run motions to completion, then remove the attribute.

**Automated UI text audit (2026-10-05):** the scratchpad file ui_audit.lua.
- **What it does:**
  - starts the client modules in the sandbox (fake LocalPlayer, fake RunService and UIS, UISfx stubbed, config Sounds muted);
  - plays each module's Debug preview in turn;
  - after each, scans every new visible TextLabel for `TextFits == false`, text bounds off the viewport, or rendered text under 9 px.
- **Gotchas:**
  - Skip descendants clipped by a ScrollingFrame; they show as false "off screen" hits.
  - It has a `Go` StringValue for replaying a preview before a screenshot, and replaying re-enables every new gui.
- **Phones:** use the Studio MCP skill `rbx-device-simulator-lua`, StudioDeviceSimulatorService:
  - `SetDeviceAsync("samsung_galaxy_a06")` gives a 705x338 viewport;
  - ScreenOrientation is Sensor;
  - always call `StopSimulationAsync()` after.
- **Limit:** in Edit the static StarterGui HUD template draws unscaled on phones, so judging overlap with the base HUD needs Play.
- **What it found:** the StreakFX timer caption box was 14 px for 15 px text, and the ChallengeHUD header was 8 px at MIN_SCALE. Both were fixed.

**Frozen-clock control loop for screenshots mid-effect (2026-10-04, kill shatter and coin shower):**
- The setup call `task.spawn`s a loop that steps the fake clock (in fixed 1/60 steps) toward `workspace.__Ctl.Target.Value`, then writes `Reached` and `Info` (all StringValue/NumberValue objects, `Archivable = false`). It quits on `Quit` or after a 900 s timeout, and its cleanup lives at the end of the loop.
- Each later call sets `Target`, waits until `Reached` matches, then `screen_capture`. Reading `.Value` works across calls, although signals don't.
- Fake `CollectionService`, `RunService.RenderStepped`, remotes and the `os` clock in the sandbox mean no real connections leak into the Edit session.
- To mute a test, zero the `Sounds` volumes in the config table after loading it (the shim caches it).
- `task.delay` is real time and the fake clock is not: a real-time delay fires while the fake clock is frozen.
- **Captures:**
  - The first capture after a GUI change can come back a frame stale, showing nothing. `task.wait(0.25)` before returning, or capture again.
  - ScreenGuis put in CoreGui do not show in captures. Use StarterGui with `Archivable = false`, and destroy them after.
