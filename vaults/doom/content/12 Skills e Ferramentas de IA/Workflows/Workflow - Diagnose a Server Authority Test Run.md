---
tags: [roblox, workflow, server-authority, debugging, networking, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/studio/network-simulator
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Diagnose a Server Authority Test Run

## Goal

Find whether a visible prediction/correction problem aligns with client input timing, network impairment, prediction behavior, or server simulation load. This is a future Studio diagnostic workflow; no target build has been tested.

## Tools

- A named Server Authority candidate build and two or more Studio test clients
- Studio Server Authority visualizer and Developer Console/Output
- Studio Network Simulator
- [[Server Authority Prediction Diagnostics]]
- [[Server Authority Model and Prediction]]
- [[FPS Port Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]

## Steps

1. **Freeze the run identity.** Record build revision, place copy, device profile, Studio mode, player count, server settings, and the scenario. Check current Network Simulator availability; at this source check, its Creator Hub page labels it beta and documents enabling New Device Simulator under File > Beta Features, then restarting Studio. **Done when:** another developer can reproduce the same starting conditions from the record. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes) · [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)
2. **Define one observable problem.** Choose a repeatable event such as a movement correction, shot mismatch, lost equipped state, or delayed respawn. Record the expected server and client result. **Done when:** the symptom has a timestamp, player, entity, and observable pass/fail statement.
3. **Open the diagnostics.** Start the Server Authority visualizer with Ctrl+Shift+F6 on Windows or Command+Shift+F6 on Mac. Open client and server Output and record the starting metrics. **Done when:** all available visualizer values and logs are attached to the run. [Visualizer](https://create.roblox.com/docs/projects/server-authority/techniques)
4. **Run a matched baseline.** Use the chosen playtest scenario under a recorded network setting. If using Ideal Fiber, note that it adds 8 ms in both directions; use an applied zero-delay custom setting when a true zero-added-delay baseline is needed. **Done when:** the scenario finishes with baseline visualizer values, network values, and game-state evidence. [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)
5. **Repeat the same actions.** Keep player inputs, timing, camera, weapon, and scene constant. Capture client/server state around the symptom and note prediction rate, input accept rate, step delta, heartbeat FPS, predicted count, and drop reasons. **Done when:** the same event is logged with its surrounding metrics and server decision.
6. **Change one network condition.** Apply a documented latency, jitter, or packet-loss setting; change only inbound or outbound values when isolating direction. **Done when:** the applied six directional network values and preset/custom status are recorded before the repeated run. [Network Simulator settings](https://create.roblox.com/docs/studio/network-simulator)
7. **Repeat and compare.** Run the same event under the changed condition and compare it with the baseline. Use named drop reasons and metric changes as leads; do not assign a root cause from one chart. **Done when:** the comparison names which values changed and which remained stable without adding an unsupported universal threshold. [Diagnostics](https://create.roblox.com/docs/projects/server-authority/techniques)
8. **Check server capacity and prediction scope.** If RCC heartbeat falls below 59 FPS, profile the server simulation load. If automatic prediction is involved, enable Are Regions Enabled and record the green radius and device profile. **Done when:** the run notes distinguish server-load evidence from network symptoms and identify which nearby instances were predicted. [Server Authority diagnostics](https://create.roblox.com/docs/projects/server-authority/techniques)
9. **Make one evidence-based change.** Select a code, simulation, server-load, or network-path investigation that matches the evidence. Preserve the baseline and change only one factor for the next run. **Done when:** the change has a stated reason, owner, and a repeatable comparison plan.
10. **Record the result and next step.** Attach logs, run settings, screenshots/captures if available, metric deltas, failed cases, and unresolved causes. **Done when:** the record states what was measured, what remains uncertain, and the next controlled experiment.

## Quality checks

- Baseline and impaired runs use the same build, action sequence, client count, and observation method.
- The active preset and inbound/outbound latency, jitter, and packet loss are recorded.
- Network symptoms, client frame constraints, and server heartbeat are considered separately.
- Only the documented 59 FPS server warning is treated as a published threshold; other limits come from measured target requirements.
- A visualizer value is evidence, not a root-cause label or a user-facing quality guarantee.

## Pitfalls

- Assuming Ideal Fiber means no added delay.
- Changing network settings mid-run and comparing it with a fresh baseline.
- Treating too-old, out-of-order, and buffer-full inputs as the same failure.
- Blaming the network when the client cannot keep up or the server simulation is below its published rate.
- Treating a changing prediction radius as a defect without recording device performance.
- Inventing a prediction-success percentage or step-delta pass threshold without target evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
