---
tags: [roblox, engine, server-authority, prediction, debugging, performance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/studio/network-simulator
  - https://create.roblox.com/docs/studio/testing-modes
---
# Server Authority Prediction Diagnostics

Use Studio's Server Authority visualizer to connect visible prediction corrections with input timing and server simulation health. Open it with **Ctrl+Shift+F6** on Windows or **Command+Shift+F6** on Mac. Compare repeated playtests using the same build, action sequence, clients, device profile, and network setting. [Visualizer](https://create.roblox.com/docs/projects/server-authority/techniques) · [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)

## Read the visualizer as evidence

| Metric | What it reports | How to use it |
|---|---|---|
| Instance prediction success rate | Share of predicted instances that were correct over the last 8 seconds | Record during the same action. A dip marks correction activity; inspect the nearby entity and input rather than treating the percentage as a cause. |
| Input accept rate | Share of players' inputs that arrived on time; late inputs lower the rate | Compare under the same network setting. Pair it with input-drop reasons and client/server frame observations. |
| Client-server step delta | Frames between the client and server, including client join time | Watch stability across one run. Changes can show a connection/timing symptom, but do not identify the cause alone. |
| RCC heartbeat FPS | Server simulation frame rate | Roblox says below 59 FPS means the server cannot keep up with simulation and game quality degrades. Profile server work if this occurs. |
| Predicted instance count | Number of instances predicted by the client | Compare against the same scene and device. The docs give no universal count limit; inspect which instances are included. |
| Input drop reasons | Counts of inputs discarded as too old, out of order, or buffer full | Use the named reason to choose the next investigation; do not collapse all drops into “bad ping.” |

The drop reasons have different possible causes. **Too old** means inputs arrived late because the network worsened or the client could not keep up. **Out of order** means a networking bug rearranged inputs. **Buffer full** can mean the server could not buffer an input because the network suddenly improved or the server could not keep up. Treat these as diagnostic leads, not proof of one root cause. [Visualizer diagnostics](https://create.roblox.com/docs/projects/server-authority/techniques)

Roblox publishes the 59 FPS warning for server simulation, but does not give universal pass thresholds for prediction success, input acceptance, step delta, or predicted instance count. Keep a repeatable baseline and compare changes; set target-specific acceptance limits only after measuring the game and supported devices. [Visualizer metrics](https://create.roblox.com/docs/projects/server-authority/techniques)

## Check the automatic prediction radius

For automatic prediction, enable **Are Regions Enabled** in Studio settings (**Alt+S** on Windows or **Option+S** on Mac). The green cylinder visualizes the local character's simulation radius. Roblox says it grows or shrinks with device performance. Record the device/profile and nearby entities when the radius changes; a size change by itself is not a defect. [Simulation radius](https://create.roblox.com/docs/projects/server-authority/techniques)

## Pair prediction data with network runs

The Network Simulator can add latency, jitter, and packet loss to client/server traffic. At this source check, Creator Hub labels the tool beta and says to enable **New Device Simulator** under **File > Beta Features**, then restart Studio; check the current docs before a future run. Apply and record one repeatable condition at a time. Its **Ideal Fiber** preset still adds 8 ms in each direction; set both directions to zero and apply a custom configuration when a zero-added-delay comparison is needed. Network Simulator affects Studio playtests only. [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)

For an FPS, log movement correction, camera/aim alignment, shot request, server ray result, ammo, damage, and confirmation alongside visualizer metrics. Capture client and server Output. If a run changes, compare input drops, step delta, prediction rate, network direction, and server heartbeat before changing gameplay code. Use [[Workflow - Diagnose a Server Authority Test Run]] and the conditional FPS cases in [[FPS Port Test Matrix]].

**Back:** [[Roblox Engine and Luau Index]]
