---
name: dimensions-live-play-hotswap
description: "How to test changed client code inside a RUNNING Dimensions playtest (no Edit datamodel): push the file via the server's HttpService, hot-swap the module, ghost-strobe captures; plus the traps that silently kill it"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-03T04:48:37.997Z
---

Verified 2026-09-25 while rewriting the melee swings with Studio left in Play. Script Sync can't reach a running session, and loadstring is off in Play.

**Pushing a disk file into the session.** The scratchpad node server `guns/serve.js` serves `scratchpad/guns/fx/` on localhost:8751. Copy the .luau file there. Then a Server-datamodel `execute_luau` can call `HttpService:GetAsync("http://localhost:8751/<file>")` (HttpEnabled was already on). Store the result in a `ReplicatedStorage` StringValue so it replicates. A Client-datamodel call then creates a ModuleScript with that `.Source` (the MCP thread may set Source), plus a LocalScript under PlayerScripts that requires it and calls `Start()`. Each re-sync is two small calls rather than pasting 40KB.

**Traps, each of which cost a debugging round:**
- **Connections and `BindToRenderStep` made inside a module belong to the LocalScript that required it.** If that LocalScript runs `script:Destroy()` afterwards, the module quietly stops after about 10 frames. Keep the swap script alive, and destroy it only when swapping again.
- **To stop the previous copy,** text-patch the source before creating it: record every `X:Connect(` in `Start()` into a table and add a `Stop()` that disconnects them, unbinds the render steps, and removes any baked camera offset. Unbind the ORIGINAL module's render-step names once by name. Its other connections stay but go inert, because its `lastPose` is nil.
- **`SetAttribute` from the MCP thread did not fire game-script `GetAttributeChangedSignal` handlers.** Drive test hooks such as `MeleePreview` from a tiny injected LocalScript instead.
- **Physics steps (Pre/PostSimulation) can run more than once per rendered frame.** After changing a pose, wait for `RenderStepped` before reading part CFrames.

**Patching a running SERVER module.** Some playtests start before a server-side change syncs, and a required module can't be swapped. An injected server Script can `require` the module and replace its methods on the returned table (`IS.EquipPrimary = function(self, ...) ... end`), because callers look methods up at call time (`InventoryService:X(...)`). Keep the Script alive (it owns any connections); the patch is gone when Play stops. On 2026-09-26 this gave the user DevOwnAll in a playtest that was already running.

**Ghost strobe.** From a LocalScript, step `MeleePreview` through a swing. At each sample, clone the weapon's parts as anchored, coloured, semi-transparent copies (yellow wind-up, red cut, orange follow-through, blue recovery). One `screen_capture` then shows the whole arc from the player's eye. Delete the `__SwingGhosts` folder afterwards.

**Granting any weapon mid-session:** see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]] (injected server Script + DevMelee/DevPrimary + `Refresh_Owned_Weapons`). Clear the Player attribute afterwards so the ServerScriptService default applies again.

**Offline designer:** `scratchpad/swing/sim2.js` (+ `png.js`, `sheet.js`, `moves.js`) projects each weapon's grip-to-tip line onto a 16:9 screen over a swing's timeline and writes strobe PNGs. It's quick for laying out paths before any in-game capture. The scratchpad is session-specific, so recreate it from this description if it's gone.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_mcp_flakiness|project-mcp-flakiness]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_self_drive_play|feedback-self-drive-play]] (Claude starts and stops Play itself in Dimensions).
- `require` from the MCP Client thread gets its OWN module instances, not the game's: HUDController's counter is nil there, so GetCashTarget returns nil. To test a hot-swapped CoinPickups, override the functions on that MCP-context HUDController table (GetCashTarget → the real HUDGui.HUDGroup.CashDisplay.Icon, HoldCash → nil, LandCash → no-op). Disable the copy's remote hooks via sed (WaitForChild timeouts) so it can't double-pay. In Play, screen_capture DOES show 3D now (2026-10-11).
**Swapping a module the game already required (2026-11-02, GunfireLooks).**
- Serve the file from a scratchpad node server on 127.0.0.1. The Server call HttpGets it into a ReplicatedStorage StringValue. The Client call builds a ModuleScript from it, plus a LocalScript in PlayerScripts that requires the ORIGINAL module and copies every field of the new one onto it (`for k, v in hot do orig[k] = v end`).
- That works because callers look functions up at call time (`GunfireLooks.Shot(...)`).
- Wait until `#StringValue.Value` equals the file's byte count before building.
- Each swap destroys the previous ModuleScript and LocalScript. The old copy's connections die with its LocalScript.

**Freeze-frame harness for effects (same day).**
- `shared` persists across Client `execute_luau` calls. Keep a harness table there, holding the MCP thread's own `require` of the hot module (a separate instance, same code).
- The effect runs on a virtual clock read from a Workspace attribute: slow = 1e-6 freezes it. Set `TimeScale = 0` on the new Terrain attachments' emitters to freeze those too.
- `H.fire(look)` raycasts from the camera and calls Shot. `H.to(t)` unfreezes, steps RenderStepped until virtual time t (landing the hit at the flight time), then freezes. Then one `screen_capture` per moment.
- Each module instance makes its own parts folder, so clean up every same-named folder.

**Driving input:**
- `user_keyboard_input` takes `key_code` (e.g. "Two", "H"), not `key`.
- A mouse down+up in one call still fires 4-8 AK rounds. Use the harness for single rounds.
- `screen_capture` often times out on every other call: just call again.
- A DevSpawnMob zombie reaches you in about 2 s (WalkSpeed 12). Anchor its root on the server and set its CFrame to place it.

- A Luau compiler is available for syntax checks: the official luau-windows.zip release unpacked in the scratchpad's luau-bin folder (`luau-compile.exe --null file.luau`).
