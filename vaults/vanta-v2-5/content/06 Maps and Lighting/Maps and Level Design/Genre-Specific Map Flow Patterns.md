---
tags: [roblox, maps, genres, flow]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/spawn-respawn
---
# Genre-Specific Map Flow Patterns

These are starting patterns to test against a game's mechanics and player count, not fixed templates. Greybox routes and sightlines first; the Roblox environmental-art curriculum uses a shooter map as an example of testing playable space before detailed art. [Environmental art](https://create.roblox.com/docs/tutorials/curriculums/environmental-art)

| Genre | Space and player flow | Related systems |
|---|---|---|
| Tower defense | One readable approach per lane, clear placement pads, protected core, and sightlines to upcoming enemies. | [[Tower Defense Placement and Targeting]], [[Wave Scheduling and Spawning]] |
| FPS/shooter | Spawn → rotate through cover and flanks → fight around objectives → safe respawn/return. A three-lane arrangement is one possible test shape. | [[Arena and FPS Map Flow]], [[Combat, Hitboxes, and Guns]] |
| Simulator | Short repeatable activity loop between task stations, collection/drop-off, upgrades, and return to the next task. | [[Currency and Virtual Economy]], [[Inventory Data Model and Equip Flow]] |
| Tycoon | Protected plot → visible build/upgrade steps → production or collection → shop/expansion. Keep other players' plots readable without making them block the owner's route. | [[Upgrades and Rebirth Progression]], [[Currency and Virtual Economy]] |
| Obby | Teach → vary → combine → checkpoint → mastery; keep the next landing and safe path visible. | [[Obby Difficulty Curves and Checkpoint Spacing]] |
| Horror | Safe setup → uncertain route → reveal or threat space → escape/hide choice → brief recovery. Use sightline and audio cues to direct attention without hiding every navigation landmark. | [[Night and Horror Lighting Preset]], [[3D Sound Rolloff and Spatial Mix]] |
| Steal-style | Home base → exposed approach → valuable pickup → risky escape route → secure deposit or return. Show risk and extraction paths early enough for a meaningful choice. | [[Currency and Virtual Economy]], [[Lobby Design and Player Flow]] |
| Battlegrounds/fighting | Open encounter area with clear ring-out/arena bounds, room to circle or disengage, and safe respawn space outside active combat. | [[Combat, Hitboxes, and Guns]], [[Animation Events for VFX and Sound]] |
| RNG/collecting | Safe hub → readable roll/collection point → reward reveal → index or equip station → upgrade return path. | [[Paid Random Items and RNG Policy]], [[Pets, Eggs, and Collection Indexes]] |
| Racing | Clear start grid → readable braking/turn landmarks → shortcut or recovery route → finish line and results return. | [[Vehicles and Network Ownership]] |
| Survival | Safe preparation area → outward resource/threat loop → meaningful extraction or return route → upgrade and repeat. | [[Enemy AI and Pathfinding]], [[Currency and Virtual Economy]] |
| Party games | Simple central hub → obvious minigame entry → compact play area with spectator visibility → quick result/return. | [[Rounds, Intermissions, and Match State]], [[Lobbies and Matchmaking]] |

For each map, list spawn points, objective, safe zones, primary/alternate routes, expected time to action, and the camera view that proves orientation. Verify team and respawn behavior in Studio; the official spawn/respawn curriculum demonstrates switching between lobby and team spawns by round state. [Spawn and respawn](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/spawn-respawn)

See [[Maps and Level Design Index]] and [[Workflow - Greybox and Validate a Roblox Map]].

**Back:** [[Maps and Level Design Index]]
