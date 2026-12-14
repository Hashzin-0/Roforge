---
tags: [roblox, engine, server-authority, prediction, networking, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://create.roblox.com/docs/studio/network-simulator
---
# Server Authority Model and Prediction

Roblox's server-authority principle means the server validates actions and owns important outcomes. The optional **Server Authority model** is a specific simulation mode: the server owns core simulation state while clients predict local inputs, then roll back and resimulate when prediction differs. It is opt-in; it does not replace validation for remotes, purchases, aim, rewards, or saved data. [Security tactics](https://create.roblox.com/docs/scripting/security/security-tactics) · [Server Authority](https://create.roblox.com/docs/projects/server-authority)

Roblox announced general availability on July 9, 2026. It is not enabled automatically on existing games. Check current engine documentation and Studio behavior before adopting it. [Full-release announcement](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)

## What the model does

The client predicts a few frames ahead so local movement can respond immediately. The server simulates the same core rules and remains authoritative. When authoritative state differs, the client rolls back and replays the inputs. Mispredictions are expected; excessive or visibly large corrections need profiling and tuning. [Server Authority](https://create.roblox.com/docs/projects/server-authority)

Roblox's security guidance highlights this model for competitive games such as shooters, racing, sports, and combat because the server can reject invalid movement. This addresses physics and movement cheats. It does not secure arbitrary remotes, economy actions, aim decisions, hidden information, or player-data writes by itself. Keep ordinary server validation and access control. [Security tactics](https://create.roblox.com/docs/scripting/security/security-tactics) · [[Secure Client-Server Actions]] · [[Server-Side Cheat Detection Signals]]

## Engine requirements

Set `Workspace.AuthorityMode` to `Server` in Studio. Roblox says this automatically enables the other required settings. Verify the final values in Workspace before testing:

| Setting | Required value |
|---|---|
| `Workspace.AuthorityMode` | `Server` |
| `Workspace.NextGenerationReplication` | Enabled |
| `Workspace.PlayerScriptsUseInputActionSystem` | Enabled |
| `Workspace.SignalBehavior` | `Deferred` |
| `Workspace.UseFixedSimulation` | Enabled |
| `Workspace.StreamingEnabled` | Enabled |

[Server Authority setup](https://create.roblox.com/docs/projects/server-authority)

## Put simulation state on the shared simulation path

- Put gameplay simulation in a ModuleScript required by both the client and server, then bind the core update with `RunService:BindToSimulation()` on both sides. During correction, Roblox re-runs this function. Keep gameplay state updates there and make both sides process the same inputs. [Simulation sync](https://create.roblox.com/docs/projects/server-authority)
- Use the Input Action System for input that changes core simulation state. The InputContexts must be parented beneath the owning `Player`. Check each input for valid state before applying it. Do not use `UserInputService.InputBegan` as the simulation input path. [Input actions](https://create.roblox.com/docs/projects/server-authority)
- Store predicted state such as health, ammunition, or equipped item in attributes on predicted Instances, and write those attributes from the bound simulation function. Roblox currently documents replication limits of 64 attributes per Instance, names up to 50 characters, and string values up to 50 characters. Check the current documentation before planning a schema. [Attribute sync and limits](https://create.roblox.com/docs/projects/server-authority)
- Use `time()` for time-based logic inside the simulation because it follows synchronized fixed-step time and rewinds during resimulation. `tick()`, `os.time()`, and `os.clock()` do not share that behavior. [Simulation sync](https://create.roblox.com/docs/projects/server-authority)
- Only use APIs marked with Simulation Access inside a bound function. You can create or clone predicted Instances there, but destroying an Instance or reparenting one already in the DataModel must happen outside the callback. Record the simulated intent, then perform removal in a server-side phase such as `PostSimulation`. [Simulation Access and instance lifecycle](https://create.roblox.com/docs/projects/server-authority)
- Keep sound, particles, UI, camera, and other presentation outside the rollback-sensitive state update. A predicted effect might need to disappear if the server rejects the predicted result. [Sounds and effects](https://create.roblox.com/docs/projects/server-authority)

RemoteEvents remain useful for discrete messages. Roblox warns that RemoteEvents are not consistently ordered with property and attribute replication. Don't use a RemoteEvent as the sequencing mechanism for state that must update atomically with the simulation. [Remote events](https://create.roblox.com/docs/projects/server-authority)

## FPS and weapon fit

Keep the first-person camera, reticle, local viewmodel, and cosmetic muzzle/sound feedback in a presentation layer. Keep weapon ownership, fire eligibility, ammo, cooldown, hit result, damage, score, and elimination under server validation. If using Server Authority, move only the synchronized core simulation and its inputs into `BindToSimulation`; do not let a predicted client-only hit confirm damage. Validate hit geometry and weapon state under network delay as usual. [Server Authority](https://create.roblox.com/docs/projects/server-authority) · [Weapon targeting](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For synchronized camera aim and the `Player:GetCameraState()` migration, see [[Server Authority Camera State and FPS Aim]]. The camera CFrame shares the player's input stream; FOV and viewport size replicate separately and must not be treated as part of the same atomic shot input. [Player API](https://create.roblox.com/docs/reference/engine/classes/Player)

### Official Tool-support discrepancy

The current Creator Hub Server Authority page says `Humanoid:EquipTool()` and `Humanoid:UnequipTools()` lack Simulation Access and recommends cloning/welding a `Model` and tracking equipped state with an attribute. Roblox's July 2026 full-release announcement says Backpacks and Tools are fully supported, but its known-issues list also warns that changing Tools during a misprediction may delete the Tool's weld. These official sources do not describe the same support boundary. For an FPS, treat Tool switching during prediction as unresolved until the current engine behavior and exact weapon implementation are tested. Record the decision; do not assume either that every Tool path works or that all Tools must be replaced. [Creator Hub Tool guidance](https://create.roblox.com/docs/projects/server-authority) · [Full-release announcement and known issues](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)

For FPS adoption, compare the existing server-validated architecture with Server Authority in a separate build, then test movement, weapons, tool/model switching, camera, reload, death, respawn, and misprediction under simulated network conditions. Keep the choice open in [[FPS Port Match Vertical Slice]] until there is target evidence. Use [[Workflow - Evaluate Server Authority for a Roblox FPS]] and the conditional cases in [[FPS Port Test Matrix]].

**Back:** [[Roblox Engine and Luau Index]]
