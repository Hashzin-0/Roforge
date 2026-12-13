---
tags: [roblox, tower-defense, target-build, session-state, onboarding, multiplayer, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/scripting/attributes
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Lobby, Ready, and Session Lifecycle

This is a proposed session contract for the Toy Room TD start screen, first wave, active round, disconnects, and next-round action. The target has not chosen its player-count, late-join, or post-result policy. No lobby geometry or session code has been built.

## Server-owned state

Treat the start button as player input, not proof that the round may start. Roblox's current guidance says the server owns critical state and decisions, validates requests, applies the result, and replicates it. GuiButton.Activated is a client-side cross-platform event for mouse, touch, and gamepad; it does not itself authorize a start. [Server as source of truth](https://create.roblox.com/docs/scripting/security/security-tactics) · [GuiButton.Activated](https://create.roblox.com/docs/reference/engine/classes/GuiButton)

Proposed session states:

| State | Server meaning | Client display |
|---|---|---|
| WaitingForPlayers | Place is open; no session has been accepted | Objective preview and one Start action, or a waiting label |
| Ready | Current roster and target policy permit a session request | Brief controls/tower-role guide and enabled Start action |
| Starting | One request won the start transition; setup is in progress | Pending label; disable repeat Start |
| Intermission | A round and wave generation exist; player may build or request the next wave | Current wave, timer, objective health, currency, cards, and manual start control |
| Spawning / InProgress | Server wave director is starting or running the wave | Active state and only the controls permitted by the target |
| Results | One terminal round snapshot is committed | Final result card and one approved next action |
| Cleanup | Temporary session state is being removed | Transition/loading state, then the next authoritative state |

These states extend the reusable match pattern in [[Rounds, Intermissions, and Match State]]; their exact boundaries and roster policy are still target decisions.

## Start request and first wave

Use a small client request containing an action and opaque RequestId. Do not accept client-supplied player count, difficulty, reward, RoundId, map state, or wave data. On the server, check the current phase, configured player eligibility, required target assets/state, and whether a start transition already exists. Validate request types and values, and rate-limit repeated client-triggered work. [RemoteEvent](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent) · [Client-server security](https://create.roblox.com/docs/scripting/security/security-tactics)

On an eligible request, the server atomically transitions Ready to Starting, assigns the new RoundId, initializes round/wave/objective state once, then publishes StartAccepted with the full session snapshot. A duplicate RequestId returns the cached result; a different concurrent request receives AlreadyStarting or the current phase snapshot. A rejected request returns a stable reason and current revision. The client shows pending feedback immediately but changes the actual state only from the server result.

After session initialization, enter Intermission. The first-session guide already places the player on the board before Wave 1 and the target proposes manual next-wave control. Keep Start Wave as a separate action checked by the server against the current RoundId, wave phase, objective/round state, and request ID. Do not make a local countdown or button animation start a wave.

## Joining and leaving

The target does not say whether the TD is solo, cooperative, or supports players arriving after a wave starts. Proposed safe baseline for a future co-op test: a player joining during Intermission can be added only through an approved server roster transition; a player joining during Spawning/InProgress observes the current round and becomes an active participant at the next intermission. Do not grant a late participant a placement, currency, or wave-start action before its server eligibility is resolved. This baseline is not approved.

If one participant leaves a shared active round, continue for remaining eligible participants unless the approved roster rule says otherwise. If every participant leaves before a terminal result, mark the session Abandoned, grant no new wave-clear reward, and clean up its enemies, towers, timers, and connections. If a Failed or Won result has already committed, preserve that result through departure and cleanup. The solo/public minimum, auto-abandon delay, spectator behavior, rejoin behavior, and persistence policy all remain unresolved target choices.

## Return and reset

The Results state exposes exactly one target-approved next action, such as Return to Board or Play Again. Do not auto-restart on button press, connection, or timer. The server validates the action for the current ResultId and returns one accepted response. Reset all round-scoped enemies, towers, objective state, wave indexes, rewards, request caches, and presentation IDs only when the new round generation is accepted; retain only durable values the target explicitly defines.

Every state snapshot should include SessionId, RoundId, RoundRevision, Phase, WaveNumber/Phase, roster eligibility summary, and the relevant objective/currency/results values. Because properties and RemoteEvents may replicate in different orders, carry enough state in the response and compare IDs/revisions instead of assuming the HUD saw a property first. [Replication order](https://create.roblox.com/docs/scripting/attributes)

## Controls and accessibility

Use the same semantic Start, Start Wave, and next-action controls for mouse, touch, and controller. GuiButton.Activated supports these input methods in a LocalScript. Focus, hover, and pressed states are presentation; they do not confirm server acceptance. Keep pending/disabled, rejected reason, and accepted state visible with words/icons as well as color. Preserve the controls and status in reduced motion, muted audio, preferred larger text, portrait/landscape, and controller focus. [Input](https://create.roblox.com/docs/input) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Decisions to record

- Whether the target is solo, co-op, or has a minimum player count.
- Which players can start, and whether a ready roster or any eligible player may start.
- Whether a late join waits, observes, or joins at a safe phase.
- Whether one departure ends a shared session and how an empty server is cleaned.
- Whether the post-result action returns to the board or starts another session.
- Whether result currency or player contributions persist between sessions.
- Whether the start screen needs a lobby room or can be an overlay at the board; no dimensions or art are specified.

Use [[FPS and Toy Room TD First Session Onboarding]], [[Toy Room Tower Defense Target]], [[Toy Room TD HUD and Tower Panel Layout]], [[Toy Room TD Objective Failure and Result Ordering]], and [[Toy Room TD Test Matrix]] with [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]. All values, screens, roster choices, and TD-SESSION cases remain proposed/planned until the target owner decides and a named server/client build is measured.

**Back:** [[Genres Index]]
