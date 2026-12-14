---
title: Publishing the animations
date: 2026-10-15
tags: [guide, animation, publishing]
---

# Publishing the animations

**Status (2026-10-15): all 73 clips are published** and the game uses them. That's 39 `WeaponClips.Longsword` and 34 `BlenderClips` (base set, used by the dummies and as a fallback). Code-registered clips (`RegisterAnimationClip`) only play in Studio, so before this, live players and other players saw default animations.

## How it works

- `ReplicatedStorage.SoulsMovement.PublishedAnims` holds every ID (`Sets.Longsword`, `Sets.Base`).
- `LocomotionController`, `CombatController`, `CombatService` (dummy reactions) and `TrainingDummies` load clips through `PublishedAnims.id(set, name, kfs)`. It returns the published ID, and falls back to registering the local KeyframeSequence (Studio only) if a clip has no ID.
- **While editing animations in Studio**, set the workspace attribute `UseLocalClips = true` to play the local clips without re-publishing.
- The IDs are also in `SoulslikeAnim/publish/published_ids.json`.
- **Ownership:** the place belongs to user 11788463044, and the animations were uploaded as the same user. Roblox only plays animations in experiences with the same owner. If the game moves to a group, re-publish everything to the group ([Transfer animations](https://create.roblox.com/docs/projects/transfer-animations)).

## How Claude published them (no Animation Editor needed)

1. One file per clip: split `Longsword.rbxmx` and `BlenderClips.rbxmx` into `SoulslikeAnim/publish/<Set>_<Clip>.rbxmx`, each holding one KeyframeSequence with its KeyframeMarkers. The local base file was first checked against Studio (all 34 clips have the same keyframe counts).
2. `upload_asset` (robloxstudio MCP) with `assetType = Animation`, `userId 11788463044`. Both `.rbxm` (exported from Studio) and `.rbxmx` work. Every upload was approved instantly.
3. The IDs went into `PublishedAnims`.

## Tests (2026-10-15)

- A published Light1 loads at the right length (1.300 s), and its markers fire (SwingStart, Impact, SwingEnd).
- Solo: all of the player's tracks are published IDs; the 3-hit chain did 110 + 110 + 150; the dummies play the base published Idle and Walk on the server.
- **Two players:** Player2 saw Player1's `Longsword.Idle`, `Light1`, `Light2` and `Light3` (AnimationPlayed on the observer). The sword moved on the observer's screen, and the trail drew there (23 frames). No errors.

## Re-published 2026-10-15 (leg IK fix)

Sprint, SprintStop, RunLand, WalkLand, Quickstep x4, Death in both sets, plus Longsword Light3 (19 uploads); new IDs in `PublishedAnims` and `publish/published_ids.json`. Old clip folders: `ServerStorage.Backups.BlenderClips_preIKfix` / `LongswordClips_preIKfix`.

Quickstep Forward/Left and Death re-published again later the same day (floor guard). Older folders: `Backups.BlenderClips_preQSfix` / `LongswordClips_preQSfix`.

Quickstep v3 (later 2026-10-15): Left, Right and the new ForwardLeft, ForwardRight, BackLeft, BackRight in both sets (12 uploads); split with `SoulslikeAnim/split_rbxmx.py` (run it through Blender: Windows blocks the bundled python.exe from bash). Old side clips: `Backups.Quickstep_v2_sides`. `publish/PublishedAnims.lua` is now regenerated from `published_ids.json` (it was stale). Round 2 the same day: the same 12 clips re-published again (leg/ankle fix, 65° diagonals); older ones in `Backups.Quickstep_v3a`.

Combo v2 (2026-10-15): Longsword Light1/2/3 re-published (118272800023251 / 120318940926462 / 103207032448264); old clips in `Backups.LightCombo_v1`. v2.1 the same day: 97693985922307 / 95970375100434 / 87470535355843 (v2 in `Backups.LightCombo_v2`).

## After changing a clip

Rebuild it in Blender → import it → split → upload → update the ID in `PublishedAnims` and the JSON. The pipeline skill has this step.

## Found

- Roblox's default `Animate` script still plays its own idle, walk and run underneath (`asset/?id=507766388` and others). Our clips have a higher priority, so it doesn't show, but it costs a little, and it could show through if one of our clips ever leaves a joint unanimated. Recommendation: disable the default Animate script for our characters.

Related: [[Movement-Animations|Movement animations]], [[13-Roblox-Blender-Pipeline|Research: pipeline]]

Heavy v8 (2026-10-20): Longsword Heavy1 79079979055300, Heavy2 76974519526893, Heavy1Charged 118802508256717, Heavy2Charged 118638314041457. All approved instantly; recorded in `PublishedAnims` and `publish/published_ids.json`. A playtest confirmed the published Heavy1Charged plays (length 1.75 s). Audio uploads were rate-limited the same hour, while Animation uploads still went through.
