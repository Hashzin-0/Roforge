---
tags: [roblox, workflow, security, networking, fps, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://create.roblox.com/docs/studio/network-simulator
---
# Workflow - Evaluate Server Authority for a Roblox FPS

## Goal
Decide from build evidence whether the target FPS should use the optional Roblox Server Authority model or retain the standard client/server architecture with server validation. This workflow is for a later, authorized test build. No Studio or published experience is changed during research.

## Tools
- [[Server Authority Model and Prediction]]
- [[Server Authority Prediction Diagnostics]]
- [[Workflow - Diagnose a Server Authority Test Run]]
- Current Roblox Server Authority and Input Action documentation
- A separate copy of the target project/place and its weapon/viewmodel source
- Studio multi-client testing and Network Simulator
- [[FPS Port Test Matrix]], [[Roblox Vertical Slice Integration Test Matrix]], and [[Roblox Playtest and Tuning Run Log Template]]
- [[Roblox Target Decision Register Template]]

## Steps
1. **State the threat and performance goal.** List the movement/physics cheats to prevent, the expected input feel, supported devices, and current server checks. Server Authority addresses movement/physics classes but does not replace weapon, aim, economy, remote, or data validation. **Done when:** each goal maps to a measurable target case and a threat this model can or cannot address. [Security tactics](https://create.roblox.com/docs/scripting/security/security-tactics)
2. **Inventory the target's simulation and presentation state.** Separate character movement, shot inputs, ammo, hit/damage state, animations, camera, reticle, and local viewmodel. Mark each as core simulation or presentation. **Done when:** every field has one authority owner and each predicted presentation effect has a correction/undo plan. [Server Authority](https://create.roblox.com/docs/projects/server-authority)
3. **Audit API compatibility.** Check current Simulation Access for the APIs the target uses, especially Tools, Humanoid equip/unequip, custom animation, `InputAction`, and camera state. Search for legacy `CameraContext.CameraAction` use and check `Player:GetCameraState()` behavior. Compare current Creator Hub documentation with the latest official announcements; if support statements differ, record the discrepancy as unresolved. **Done when:** every core API is verified or has a controlled target test case and fallback. [Server Authority](https://create.roblox.com/docs/projects/server-authority) · [[Server Authority Camera State and FPS Aim]] · [Full-release announcement](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993)
4. **Choose a reversible candidate.** Keep the current target architecture intact in its known-good branch/copy. Use a separate candidate for the opt-in model so the comparison can be undone. **Done when:** the two builds have traceable revisions and the test candidate cannot overwrite the target baseline. [Security by design](https://create.roblox.com/docs/scripting/security/security-tactics)
5. **Verify engine prerequisites.** In the candidate only, set `Workspace.AuthorityMode` to `Server` and check NextGenerationReplication, PlayerScriptsUseInputActionSystem, Deferred SignalBehavior, UseFixedSimulation, and StreamingEnabled. **Done when:** every required Workspace value is recorded and both server and client can initialize the intended build. [Setup](https://create.roblox.com/docs/projects/server-authority)
6. **Move only core simulation onto the shared path.** Bind the shared ModuleScript with `RunService:BindToSimulation()` on both client and server; use InputActions for simulation inputs, supported attributes for synchronized custom state, and `time()` for simulation timing. Keep presentation side effects outside rollback-sensitive state. **Done when:** server/client state reconciles across correction without duplicate damage, reward, or persistent effects. [Simulation sync](https://create.roblox.com/docs/projects/server-authority)
7. **Test camera aim and the weapon lifecycle.** Compare server `Player:GetCameraState().CFrame` aim input with shot handling through fire, reload, switch, death, respawn, and misprediction. Check viewport/FOV changes and the actual Tool or Model-based weapon path. Verify that the server still checks weapon, ammo, rate, target state, and hit plausibility. **Done when:** no weapon weld/state is lost, changed FOV or viewport cannot grant a hit, and no prediction alone confirms damage or elimination. [Tool guidance](https://create.roblox.com/docs/projects/server-authority) · [[Server Authority Camera State and FPS Aim]] · [Weapon targeting](https://create.roblox.com/docs/scripting/security/client-server-boundary)
8. **Exercise poor network conditions.** Run at least two clients with representative delay, jitter, and packet loss in Network Simulator. Capture Server Authority visualizer metrics and input-drop reasons with the run. Compare movement corrections, aim alignment, shot result, viewmodel/reticle, animations, audio, respawn, and server state with the baseline build. **Done when:** every result is attached to a run log with build, settings, device, server/client evidence, visualizer values, and observed mispredictions. [Network Simulator](https://create.roblox.com/docs/studio/network-simulator) · [[Server Authority Prediction Diagnostics]]
9. **Make and record the architecture decision.** Compare fairness improvement, responsiveness, device performance, compatibility, and maintenance cost. Adopt Server Authority only if the target results meet its acceptance criteria; otherwise retain the server-validated baseline and keep its checks. **Done when:** the decision register records measured evidence, unresolved risks, owner, and reversal condition. Use [[Workflow - Capture Roblox Target Decisions and Evidence]] to preserve the evidence and reversal condition.

## Quality checks
- Server Authority and server-authoritative design principles are not conflated.
- The current official Tool-support discrepancy is resolved by evidence or remains explicitly open.
- Predicted effects can be reconciled or undone; state-changing results remain server-owned.
- Weapon checks remain present even if Server Authority is enabled.
- Both architectures are compared under matching builds, devices, and network conditions.

## Pitfalls
- Treating movement correction as complete anti-cheat for the whole game.
- Assuming a Tool compatibility statement applies to every Studio/client version or weapon lifecycle.
- Leaving simulation state in a local variable that Roblox cannot roll back.
- Using non-synchronized clocks or RemoteEvent ordering for core simulation transitions.
- Firing irreversible sounds, damage, currency, or rewards directly from a prediction that can be rolled back.
- Enabling the model in the only copy of a complex game before checking compatibility.

## Lessons from tests

**Back:** [[Workflow Index]]
