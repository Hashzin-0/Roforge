---
tags: [roblox, integration, test-matrix, client-server, vertical-slice]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Roblox Vertical Slice Integration Test Matrix

This **planned, unrun** matrix checks handoffs across one Roblox player journey. It complements each target's combat, balance, and screen-specific matrices; do not copy their detailed tuning cases here. Use it after the journey, feature contracts, IDs, and assets have been connected. Every test result must name its actual Studio mode and client/server context because Studio supports separate client/server and multi-client simulations. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)

## Run identity

| Field | Value |
|---|---|
| Target / journey | FPS / tower defense / shop-index-settings / other |
| Build revision and place |  |
| Isolated test experience / data namespace |  |
| Contract, data-schema, and content revision |  |
| Date and tester |  |
| Studio mode and client count |  |
| Device profile and active input |  |
| Network simulation |  |
| Locale and accessibility preferences |  |
| Evidence folder |  |

Record `Not run`, `Pass`, `Fail`, `Blocked`, or `Not applicable` for each case. For `Not applicable`, state why the system does not exist in this target. All rows below are currently **Not run**.

## Cross-system handoff cases

| ID | Target scope | Setup and action | Expected integrated result | Evidence to retain | Status |
|---|---|---|---|---|---|
| VS-01 | All | Start a clean test session and enter the documented player journey. | The expected place, server, player/profile state, content revision, and starting UI agree; no stale session state is visible. | Run identity, starting capture, server/client Output. | Not run |
| VS-02 | All | In an isolated test experience, load a first-time synthetic profile and a returning synthetic profile. | Defaults apply only to a confirmed new profile; saved data loads with the expected schema and UI projection. | Test profile labels, schema version, loaded fields, capture. | Not run |
| VS-03 | All | Cause one valid state-changing request and trace it from input through server result to UI. | One authorized server transition updates the correct UI and durable fields; no UI-only grant or duplicate effect appears. | Request/result IDs, server state, profile diff, client/server logs. | Not run |
| VS-04 | All | Submit an invalid, unauthorized, malformed, stale, or out-of-range request. | The server rejects it; no currency, inventory, match, wave, or preference state changes; the UI shows a safe result. | Request, validation result, state before/after, Output. | Not run |
| VS-05 | All | Repeat a valid request rapidly and deliver overlapping/out-of-order responses. | Idempotency and state versioning prevent duplicate grants/spends/equips/transitions; the UI displays the latest accepted state. | Request IDs/order, server state, client view, Output. | Not run |
| VS-06 | All | Interrupt the session during a pending data read/write or change places/rejoin. | The session-lock, load-failure, retry, and recovery contract is followed; unknown save outcome is not reported as success. | Data test environment, lock/version info, before/after read, errors. | Not run |
| VS-07 | All | Compare every shared stable ID used by catalog/config, server state, UI, and asset manifest. | The same IDs resolve to the intended visible item, model, animation, effect, and sound; no obsolete or missing reference is silently substituted. | Contract/config revision, manifest rows, asset paths/IDs, captures. | Not run |
| VS-08 | All | Trigger an accepted gameplay event that has UI, animation, VFX, audio, or camera feedback. | Each cue follows the accepted event, appears once, stays in the right order, and does not imply an unconfirmed result. | Server event, animation marker, cue timestamps, captures. | Not run |
| VS-09 | All | Trigger a rejected action and a server correction after any client prediction. | Predicted cosmetics are canceled or reconciled; no hit, purchase, placement, reward, or progression success remains falsely visible. | Rejection reason, predicted and final client state, server log. | Not run |
| VS-10 | All | Exercise death, respawn, round/wave exit, close/back, and player leave paths that apply. | Character-bound tools, input bindings, UI focus, camera offsets, animations, effects, remotes, and transient state are cleaned up exactly once. | State before/after, connection/resource counts if available, Output. | Not run |
| VS-11 | All | Rejoin after a persistent change and compare it with a clean new session. | Durable state survives only where specified; transient match/session/cosmetic state does not leak into a new run. | Profile diff, session state, screenshots. | Not run |
| VS-12 | All | Navigate the full journey with keyboard/mouse, touch, and gamepad where supported. | Each core action and exit is reachable; prompts and focus reflect the active input; modal close restores useful focus. | Device/input, focus path, screen recordings/captures. | Not run |
| VS-13 | All | Repeat key screens/events with reduced motion, preferred text settings, and muted audio. | Essential state remains visible and understandable without optional motion or sound and without color-only communication. | Preference states and paired captures. | Not run |
| VS-14 | All | Test the journey with supported locales and expanded/pseudolocalized strings. | Text, dynamic values, controls, item IDs, and focus remain associated and readable; no string is clipped across the journey. | Locale, viewport, input mode, clipped-string list, captures. | Not run |
| VS-15 | All | Run on the declared device profiles and viewport orientations, then apply relevant latency/jitter/loss simulation. | Requests reconcile to server truth; interface remains usable; target performance and cleanup criteria are recorded rather than assumed. | Device/network profile, frame/performance observations, Output, captures. | Not run |
| VS-16 | All | Review Output and client/server evidence for the entire run interval. | Errors, warnings, and prints are attributed to the correct side and time range; no claim relies on an unobserved client/server path. [Output](https://create.roblox.com/docs/studio/output) | Timestamped Output with context/source; run log and test IDs. | Not run |
| VS-17 | All | Change a contract, schema, shared asset, or common UI component after a passing run. | Affected integration cases and dependent target-specific cases are rerun on the new revision; prior failures remain preserved. | Old/new revision IDs, case references, regression log. | Not run |

## Target-specific matrix references

Use the shared cases above alongside the relevant target-specific matrix:

- FPS: [[FPS Port Test Matrix]], [[FPS Camera and Weapon Feel Test Matrix]], and [[FPS Minimap Test Matrix]]. Include menu, deploy, combat, death/result, and return.
- Tower defense: [[Toy Room TD Test Matrix]]. Include placement, targeting, upgrades, waves, leaks, economy, and result flow.
- Shop/index/settings: [[Shop Pet Index Settings Test Matrix]]. Add observed screen and transition cases after the user video is captured.

The target matrices own genre-specific behavior and numeric tuning. This matrix only covers the seams between systems and the evidence needed to claim those seams work together.

## Evidence rules

- Use [[Roblox Playtest and Tuning Run Log Template]] or [[Workflow - Self-Check a Roblox Build]] to preserve revision, test mode, device/input, Output interval, screenshot, expected/actual result, and untested paths.
- Use Studio's client/server, Server & Clients, device, and network simulators when those contexts apply; name the actual mode used. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)
- The server validates every client request that can alter progression, purchases, or shared state; use negative cases to prove the boundary rather than a successful screenshot alone. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
- These cases are a plan, not evidence of a working build. Do not change a row to Pass without a reproducible result on a named build revision.

See [[Workflow - Integrate a Roblox Game Vertical Slice]].

**Back:** [[Game Systems Index]]
