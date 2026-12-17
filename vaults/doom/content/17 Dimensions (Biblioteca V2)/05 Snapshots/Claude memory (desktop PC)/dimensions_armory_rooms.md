---
name: dimensions-armory-rooms
description: Roll-screen armory rooms; all four built by 2026-10-29 in ReplicatedStorage.Armories; two builder kits exist; builder and runtime gotchas
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-01T04:26:03.099Z
---

"Armory" = the Roll screen's BACKGROUND (the black void), not the cabinet's back. Each machine stands in a themed room, every gun of its pool on the wall, unowned black.

- All four are built (Mk II, Mk III and Melee on the laptop, 2026-10-29), saved as `ReplicatedStorage.Armories.<MachineId>` (Offset attr vs the cabinet's reference part). Status and picks live in the vault's Open items.
- Two kits exist: the desktop's `Downloads/Dimensions_handoff/armory` and the laptop's `.ai/armory/`. The vault says to merge them into one.
- Runtime `UI/MachineArmory`; controller calls showRoom/hideRoom/revealGuns/syncRoom; win reveals on DONE/SPIN AGAIN (putAwayWin). MachineStage.floorTopY prefers ArmoryFloor.
- A black background with the room present in Workspace means the room and cabinet disagree, not that the room is gone: see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_machine_parking|dimensions-machine-parking]].
- Gotchas: build in Workspace then move (edgeAt raycasts miss ReplicatedStorage); new SurfaceGui text only renders on the 2nd screen_capture; Studio is shared, so no Play/captures while builder agents run; an Edit dry run of MachineArmory creates SoundService.MachineArmorySounds, delete it.
