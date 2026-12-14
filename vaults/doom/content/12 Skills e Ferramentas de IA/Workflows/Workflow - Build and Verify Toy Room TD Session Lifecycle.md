---
tags: [roblox, workflow, tower-defense, toy-room, session-state, onboarding, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify Toy Room TD Session Lifecycle

## Goal

Implement and verify the Toy Room TD start request, round generation, late-join policy, disconnect cleanup, and one post-result action without allowing local UI to own session state. This is a future workflow; no lobby, start screen, or session system has been built.

## Tools

- [[Toy Room TD Lobby, Ready, and Session Lifecycle]]
- [[Toy Room Tower Defense Target]], [[FPS and Toy Room TD First Session Onboarding]], and [[Rounds, Intermissions, and Match State]]
- [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room TD Objective Failure and Result Ordering]], and [[Toy Room TD Test Matrix]]
- [[Roblox Playtest and Tuning Run Log Template]] and the target decision register
- Roblox Studio server/client/multi-client modes, Controller Emulator, named device profiles, Output, and Developer Console

## Steps

1. **Record session policies.** Confirm player minimum, start permission, late join, disconnect/empty-server behavior, result action, and durable state. **Done when:** each policy is approved or remains explicitly unresolved in the decision register.
2. **Define lifecycle states.** Map WaitingForPlayers, Ready, Starting, Intermission, Spawning, InProgress, Results, and Cleanup to server-owned entry/exit conditions and visible client states. **Done when:** each state has a transition condition and invalid transitions are named.
3. **Build the request boundary.** Use one client RequestId and action; validate phase, eligibility, type, rate, and session state on the server. **Done when:** forged fields cannot set the roster, RoundId, rewards, wave, or objective.
4. **Guard the start transition.** Atomically accept one start, assign one RoundId, initialize objective/wave state once, and cache duplicate request results. **Done when:** rapid clicks or concurrent clients create one session and one first-wave state.
5. **Separate session start from wave start.** Enter Intermission after setup and accept Start Wave only from the server-permitted phase/generation. **Done when:** local countdowns, stale controls, and duplicate Start Wave requests cannot start or skip waves.
6. **Apply the join rule.** Implement the approved late-join phase and contribution permissions; show a clear wait/observe state when a player cannot join the active wave. **Done when:** no late join receives unapproved currency, placement, reward, or start authority.
7. **Handle departure and cleanup.** Apply the selected one-player/all-player departure policy, preserve committed results, and remove round-scoped objects, timers, and connections. **Done when:** departure cannot rewrite a terminal result or leak old session objects into a new RoundId.
8. **Build the accessible controls.** Bind Start, Start Wave, and the next-result action to the same semantic action on mouse/touch/gamepad with pending, rejection, accepted, and focus states. **Done when:** each action is reachable and the UI never displays local input as server acceptance.
9. **Run TD-SESSION cases.** Exercise start races, invalid phases, join timing, departures, stale requests, reset, and accessibility. **Done when:** each executed row records request/result IDs, server state revision, roster, client capture, mode/device, and outcome; other cases remain unrun.
10. **Record measured policy.** Update the target, onboarding, HUD, matrix, and decision register with observed transitions and unresolved product choices. **Done when:** each client screen and action matches one server SessionId/RoundId/revision with evidence.

## Quality checks

- The server creates and owns SessionId, RoundId, roster, phase, wave state, objective state, and results.
- One concurrent start request creates at most one session; duplicate IDs return one cached response.
- Start Wave is distinct from session start and follows the configured intermission policy.
- Late join and departure behavior follows recorded target policy, not an implicit client or UI rule.
- A committed result survives disconnect and cleanup until the approved next action/reset.
- Round-scoped objects, timers, connections, and dedupe IDs are cleared at the correct generation boundary.
- Mouse, touch, controller focus, reduced motion, and readable pending/rejected states are covered.

## Pitfalls

- Treating GuiButton.Activated or a local countdown as permission to start a session or wave.
- Allowing clients to provide participant counts, round IDs, wave definitions, rewards, or objective health.
- Creating two rounds from rapid Start clicks or one start request heard by multiple server listeners.
- Letting an active-round late join place towers or receive rewards before the server applies its roster policy.
- Destroying a committed Failed/Won result when the last player leaves.
- Reusing old SessionId/RoundId values and accepting stale start, wave, or next-action requests.
- Auto-restarting after a result without an explicit accepted next action.
- Claiming the lobby/session flow works from a single-client UI preview without server and multi-client evidence.

## Lessons from tests

**Back:** [[Workflow Index]]
