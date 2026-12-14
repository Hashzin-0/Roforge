---
tags: [roblox, game-systems, fps, hitscan, latency, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/studio/network-simulator
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://devforum.roblox.com/t/server-authority-tech-deep-dive-engineering-insights/4624565
---
# FPS Hit Timing and Bounded Lag Compensation

If the FPS brief's “one-shot” means one-hit elimination, a single accepted hit can decide a round; the phrase is still an unconfirmed target assumption. Write down which time and world state the server uses to decide a hit. Server-authoritative movement, client prediction, and shooter hitbox rewind solve different problems; enabling one does not silently provide the others. [Server Authority model](https://create.roblox.com/docs/projects/server-authority) · [[FPS One-Shot Match Rules and Death Flow]]

## Three different hit policies

| Policy | Server decision | Tradeoff |
|---|---|---|
| Current-state server raycast | Resolve the validated aim against the current server world. | Straightforward to audit and secure. A target may have moved after the shooter last saw it, so latency can cause a miss from the shooter's perspective. |
| Client-proposed ray result with server validation | Check a client-reported shot/hit claim against server rules such as expected direction, origin and target proximity, and static obstruction. | Roblox's laser-tag tutorial demonstrates this pattern. Its client-server security guidance recommends static obstruction checks because latency can make dynamic targets disagree across views. This does not itself rewind historical hitboxes. [Detect hits](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) |
| Provisional client feedback | Play local recoil/tracer feedback immediately, then show a confirmed hit only after the server accepts it. | Improves response feel without giving the client damage authority. It does not correct a server raycast against a later target position. |
| Bounded historical hit test | Keep a server-owned history of relevant target hitboxes and evaluate an accepted shot against a selected past state. | Can better match what the shooter saw, but adds timestamp abuse, historic cover, memory, CPU, and fairness decisions. This is a custom design, not an API recipe. |

The existing hitscan workflow uses a server raycast and provisional client effects. Keep that as the documented baseline unless the target needs a measured latency-compensation design. A client-supplied hit target is always only a claim; server validation still decides damage, score, ammo, and elimination. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[FPS Recoil Spread and Shot Contracts]]

Roblox's laser-tag tutorial is an official example of client-reported ray results that the server checks for data shape, allowed direction, origin/target proximity, and obstruction before applying damage. This sample is an alternate validation pattern, not an automatic lag-compensation API or a guarantee that a target FPS has the same tradeoffs. [Creator Hub hit-detection tutorial](https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits)

For the validation sequence and a future-use workflow, see [[Server-Validated Client-Proposed Hitscan Rays]] and [[Workflow - Validate a Client-Proposed Hitscan Ray]].

Roblox Server Authority predicts and reconciles shared simulation state through rollback and resimulation. Roblox staff described latency-compensated shooter hit detection as missing from Server Authority at the July 2026 full release and said they were examining a future rewind API. The current sources checked here do not document a built-in shooter hitbox-rewind API. Recheck Creator Hub before using a future engine API; do not assume movement rollback rewinds every target to the shooter's rendered frame. [Server Authority](https://create.roblox.com/docs/projects/server-authority) · [Full-release announcement](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993) · [Roblox staff engineering discussion](https://devforum.roblox.com/t/server-authority-tech-deep-dive-engineering-insights/4624565)

## Time values are not shot authority

`Player:GetNetworkPing()` returns round-trip isolated network latency in seconds. Roblox says this measurement excludes data deserialization and processing. It is not a measured one-way timestamp for the shooter's view. Network Simulator lets inbound and outbound latency vary independently, so dividing RTT by two is only a symmetry assumption, not a verified shot-time calculation. [Player API](https://create.roblox.com/docs/reference/engine/classes/Player) · [Network Simulator](https://create.roblox.com/docs/studio/network-simulator)

`Workspace:GetServerTimeNow()` gives a client a smoothed, monotonic estimate of server Unix time. Roblox explicitly says it is not secure for timed rewards compared with tracking timers on the server. A client-provided value from this clock is still untrusted request data; it cannot by itself prove when a shot occurred. [Workspace API](https://create.roblox.com/docs/reference/engine/classes/Workspace) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Inside Server Authority simulation, `time()` is synchronized and rewinds with resimulation; this helps replay the same simulation frame. That is useful for synchronized simulation inputs, but it is not by itself a solution for how old the target looked on a remote player's screen. [Server Authority simulation timing](https://create.roblox.com/docs/projects/server-authority)

## If a custom rewind is justified

Treat a server-side history buffer as a proposal requiring its own implementation review and playtest. Keep current live Instances in their real positions. A candidate design can record server-authoritative hitbox transforms over a bounded period, then test a historical query against the stored shapes. Document how the query treats static walls, moving doors, destructible cover, and the shooter's own historical position; mixing a past target with an unrelated current obstruction can produce inconsistent results. These are design recommendations, not built-in Roblox rewind behavior.

For every accepted request, keep the server responsible for the match/life state, equipped weapon, ammo, reload, fire interval, shot sequence, allowed rewind window, geometry, hit zone, damage, and final result. Ignore client-selected target or hit-part fields as instructions. If the client supplies a shot timestamp, validate its type and range, clamp it to the server-approved history window, log the claimed and selected time, and test attempts to claim older or future shots. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [[Server-Side Cheat Detection Signals]]

Measure the tradeoff with repeated baseline and impaired-network runs. Compare accepted hits, rejected hits, behind-cover outcomes, time-to-confirmation, false hit feedback, and impact on the target's sense of fairness. Preserve results by device, inbound/outbound setting, ping, match state, and build revision. Use [[Workflow - Choose and Test an FPS Hit-Time Policy]] and the conditional cases in [[FPS Port Test Matrix]]. All cases are planned; none has been run against a target build.

**Back:** [[Game Systems Index]]
