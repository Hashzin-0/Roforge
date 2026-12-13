---
name: dimensions-mob-portraits
description: "Mobs window / wave roster portraits are live ViewportFrame clones, not images; SCPs had none until MobTemplate.PublishPortraits (2026-10-22); per-mob FRAMING table"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-22T19:10:44.410Z
---

The Mobs window (UI/Bestiary) and wave roster (UI/WaveStyles/MobRoster) "icons" are ViewportFrames that clone a mob from Workspace.__MobLineup (the lobby statues) or a live mob. Mobs with neither showed the green fallback head (ART.Enemy).

**Fix (2026-10-22, user: "make the icons for the rest of the mobs"):**
- The server's `MobTemplate.PublishPortraits()` runs after PublishTextures. It copies every template the lineup lacks into `ReplicatedStorage/MobPortraits` (look-only: scripts, sounds and emitters stripped; parts anchored). Today that's 12 copies: the 10 SCPs, the Seal Eye and the Scarlet King.
- Both UIs fall back to that folder.
- A `FRAMING` table (by model name) in both files tweaks the camera:
  - SCP-610: Reach 2.4.
  - SCP-3812: Reach 2.0.
  - The Scarlet King: Reach 2.4, Lift -2.5. His head is faceless, so his tile is a bust from the antler crown down to the eyes on his chest; his front is his LookVector side.
- Verified in Play: all tiles show portraits or silhouettes.

**Gotchas hit:**
- Script Sync silently didn't push the edits into Studio (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_script_sync_conflict_dialog|project-script-sync-conflict-dialog]]). Fixed by pushing the disk source via ScriptEditorService:UpdateSourceAsync, after checking `inst.Source == disk`.
- Stopping and restarting Play within 150 s gets you kicked: DataService's session lock says "save still active in another server". Wait out SESSION_TIMEOUT_SECONDS before replaying.
- Bestiary debug: `PlayerGui.BestiaryOverlay.Debug:Fire("Open")`. The grid is `BestiaryWindow.Backing.Window.Page` (set CanvasPosition to scroll).
