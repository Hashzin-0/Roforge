---
tags: [roblox, maps, obby, difficulty, checkpoints]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/building
  - https://create.roblox.com/docs/reference/engine/classes/SpawnLocation
  - https://create.roblox.com/docs/players/teams
---
# Obby Difficulty Curves and Checkpoint Spacing

An obby teaches movement through repeated attempts. Tune difficulty against the actual avatar speed, jump, camera, device controls, and checkpoint behavior; a fixed number of studs between checkpoints cannot guarantee a consistent challenge. Roblox's introductory building course uses an obstacle-course sequence and playtests the completed course. [Intro to building](https://create.roblox.com/docs/tutorials/curriculums/building)

## Progression pattern

1. **Teach:** show a safe, short obstacle with one new movement demand.
2. **Repeat:** ask for the same skill with a small change in distance, timing, or direction.
3. **Combine:** pair a familiar skill with one previously learned demand.
4. **Master:** use a longer sequence or optional challenge after the player has seen its parts.
5. **Recover:** provide a brief breather, landmark, or checkpoint after a costly learning section.

This is a design pattern, not an official Roblox difficulty formula. Change one major skill demand at a time so a failure provides useful feedback. Use visible safe surfaces to communicate where a player can land, and make hazardous parts and moving platforms readable from the intended camera.

## Checkpoint placement

Put checkpoints after a meaningful challenge or before a costly new section. Playtest how much progress a failure removes: if the replay is long enough to make repeated learning frustrating, move a checkpoint closer; if it removes all tension, consider whether the preceding challenge is too short. Add a visible confirmation when progress saves.

`SpawnLocation` can act as an obby checkpoint when configured with teams and `AllowTeamChangeOnTouch`; the API notes that only the first team should be `AutoAssignable` in this arrangement. For games without a team-based checkpoint system, track a per-player checkpoint and restore the character to a validated location. [SpawnLocation](https://create.roblox.com/docs/reference/engine/classes/SpawnLocation)

## Test matrix

- Test first-time and returning players separately.
- Try keyboard, touch, and gamepad controls at the same obstacle.
- Record attempts, time to completion, skipped/fell-through geometry, and checkpoint respawns.
- Test collision and landing margins with the target avatar scale.

See [[Themed Environment from Brief to Blockout]], [[Roblox Scale Collision and Interaction Readability]], and [[Workflow - Greybox and Validate a Roblox Map]].

**Back:** [[Maps and Level Design Index]]
