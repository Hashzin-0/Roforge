---
tags: [roblox, rpg, vanta]
---

# Roblox RPG Starter

[[00 Start Here/Home|Vault home]] · [[00 Start Here/Images and R6 Characters|Images and R6 Characters]] · [[Dimensions/Dimensions Index|Dimensions library]]

Build a short mission in which the player learns an ability, uses it against an enemy, and earns a reward. This playable sequence lets you test progression, combat, and presentation together.

| Stage | What to build | Guides |
|---|---|---|
| Quest and reward | Define the objective, quest NPC, ability unlock, and what persists after the player leaves and rejoins. | [[04 Game Systems/Quests, Dailies, and Season Passes\|Quests]] · [[07 Luau and Engine/Player Data Persistence Basics\|Data persistence]] |
| Combat and abilities | Define any resource cost, plus the cooldown, range, hit conditions, and interruption rules. Validate gameplay state changes on the server. | [[04 Game Systems/Tools, Abilities, and Cooldowns\|Abilities and cooldowns]] · [[04 Game Systems/Combat, Hitboxes, and Guns\|Combat and hitboxes]] · [[04 Game Systems/Enemy AI and Pathfinding\|Enemy AI]] |
| Character and animation | Check that the silhouette reads from the gameplay camera. Animate the wind-up, release, and recovery. | [[00 Start Here/Images and R6 Characters\|R6 character production]] · [[03 Animation/Posing Anticipation and Timing\|Posing and timing]] · [[12 Workflows and AI Tools/Workflows/Workflow - Author a Roblox Studio Animation\|Animate in Studio]] |
| Effects, HUD, and audio | Show the ability cooldown and any required resource in the HUD. Give the ability a readable wind-up, a clear release, and an impact cue. | [[03 Animation/Animation Events for VFX and Sound\|Animation events]] · [[02 VFX/Anime Combat VFX Guide (2026)\|Anime combat effects]] · [[Dimensions/04 Know-how/VFX notes/02 Craft/Layer Cookbook\|Effect recipes]] · [[01 UI/UI Index\|UI]] |
| Map and playtest | Put the NPC, a short route, and the arena in the same playable area. Test from dialogue through the reward, then leave and rejoin. | [[06 Maps and Lighting/Maps and Level Design/Genre-Specific Map Flow Patterns\|Map flow]] · [[12 Workflows and AI Tools/Workflows/Workflow - Integrate a Roblox Game Vertical Slice\|Studio integration]] · [[04 Game Systems/Roblox Vertical Slice Integration Test Matrix\|Test matrix]] |

## From wind-up to impact

1. **Wind-up.** The pose and opening sound telegraph the attack. Define what happens when the player is interrupted before release.
2. **Release.** Use an animation marker such as `Release` to sync the visual effect with the cast. The server checks resource costs, cooldowns, and hits.
3. **Impact.** Check that the point of contact reads clearly and that the hitbox, enemy reaction, and effect line up. Test at a distance and with other effects on screen.
4. **Recovery.** Verify when movement and the next attack start responding again. Play through the same encounter with keyboard and touch controls.

Once that sequence works, use the [[04 Game Systems/Inventory Data Model and Equip Flow|inventory guide]] to add equipment. Use the [[07 Luau and Engine/Streaming and Large-World Replication|streaming guide]] when hubs, routes, and combat areas need to load by region.

