---
name: dimensions-machine-parking
description: "Black Roll screen = cabinet parked wrong. Cabinets are Persistent since 2026-10-31; a Model's GetPivot() returns a stale WorldPivot until its PrimaryPart streams in; how to diagnose and test"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-01T04:27:11.703Z
---

Each client hides all four cabinets by moving their parts 600 studs down by hand (`MachineController.parkMachine` + `rigidMove`, relative-only, never re-reads real positions). The Roll screen's room is placed from the rest position recorded at that moment. A part not on the client at the park stays where the server has it, and opening then lifts it +600, away from its room: a black void behind the cabinet.

**2026-10-31, "where did the background of mk1 go":** `ScrapMachineModel_New.WorldPivot` was exactly 2000 studs off (X -2213.83, parts at -213.83). **`GetPivot()` returns that stored number whenever the `PrimaryPart` hasn't streamed in, and nothing updates it once a PrimaryPart is set.** From Plot 3 (891 studs away) the park streamed around empty space and recorded the bad number as the rest. Origin unknown: the moves found in this PC's transcript were about 10 studs, and the laptop's history isn't here.

**Fix:** `MachineRegistry.bindMachine` sets `ModelStreamingMode = Persistent` on the server; `parkMachine` waits for `lower_shell`/`m_dark_iron` (`PARK_WAIT` 10 s, bounded because `UI/Init.local` blocks on `Init`) and never takes the rest from `GetPivot()`; it re-checks `trackedCFrame` after its yields, and `setOpen`/`switchMachine` keep the rest they seed. `WorldPivot` corrected in the place, which needs saving; the fix doesn't depend on it.

**Diagnosing:** `Workspace.MC_DEBUG_LOG` (flushed after an open) has `PARK <id> parts=N` and `MOVE fromY`. The first MOVE's fromY must be the reference part's height (Mk I 5.47, Mk II/III about 4.6, Melee 7.6), not the pivot's (Mk I 2.44). Then bucket the cabinet's parts by Y and compare `Workspace.MachineArmoryRoom`'s pivot with the camera.

**Testing:**
- A LocalScript injected into PlayerGui can hook `MachineArmory.Show` (same require cache) to log the rest it gets.
- Cards are `PlayerGui.MachineOverlay.Root.RetroRoll.Layer.RightPart.Switch1..3` and leave is `BottomPart.Leave`, clickable by `instance_path`. Switching is free (no server call); Spin isn't. The save is real.
- Streaming control: anchor the root on the server, `char:PivotTo` to (6000, 80, 6000), wait 15 s: `Workspace.BasePlates` went 3416 to 0 while the cabinets kept 1646. Move back and unanchor.
- `Workspace.StreamingTargetRadius`, `StreamingMinRadius`, `StreamingIntegrityMode` are unreadable through MCP, even in Edit.

**Verified:** Plot 3 (where it failed), all four rooms, switching, leave and reopen, the far trip; a later session on Plot 7 logged the same clean parks.

**Not tested:** two players, a phone, opening a machine in the first seconds of a session. Cost: 1646 parts always loaded on every client.
Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_armory_rooms|dimensions-armory-rooms]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_machine_stage|dimensions-machine-stage]].

**2026-11-14 start-up freeze (fixed):** parkMachine ran INLINE inside MachineController.Init for cabinets already streamed in, and its `ContentProvider:PreloadAsync(m:GetDescendants())` can never return (the Mk III's didn't) - UI/Init's controller chain froze there and the player got only the StarterGui template HUD, intermittently, with no error and no infinite-yield warning. Now `task.spawn(parkMachine, m)` + an 8 s PRELOAD_WAIT cap. Diagnosis recipe: compare PlayerGui ScreenGuis against UI/Init's start order to find the last controller that ran; `LogService:GetLogHistory()` on the client for errors (the console view truncates); CollectionService "GachaMachine" pivots (parked ~ -598 vs unparked ~ +1.6). Never put a yielding call (PreloadAsync, InvokeServer, waits) inline in a controller's Init.
