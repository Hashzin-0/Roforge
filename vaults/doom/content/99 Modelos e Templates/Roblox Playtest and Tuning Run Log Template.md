---
tags: [roblox, template, playtest, tuning, evidence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Roblox Playtest and Tuning Run Log Template

Duplicate this note for each reproducible tuning session. Keep results tied to one project revision, configuration version, test mode, device/network profile, and test case. A value without its test conditions is not useful evidence.

## Run identity

| Field | Value |
|---|---|
| Run ID | TARGET-YYYYMMDD-01 |
| Target | FPS / tower defense / UI / other |
| Build revision and place/file | Exact source and test place |
| Config version | Exact weapon, tower, wave, UI, or economy config |
| Date/time and tester | Record local time and responsible tester |
| Studio mode | Test / Test Here / Run / Server & Clients / device profile |
| Clients and input | Player count, device, keyboard/touch/controller |
| Network conditions | Normal or configured latency/jitter/loss |
| Map and assets | Manifest revision and relevant asset IDs |
| Hypothesis | One change or behavior being measured |

## Run results

| Case ID | Setup and action | Expected | Actual | FPS: contact / hit / death metrics | TD: wave / leaks / currency / tower metrics | Device/performance notes | Output interval and context | Screenshot/evidence | Pass / fail / not run |
|---|---|---|---|---|---|---|---|---|---|
| EXAMPLE-00 | Example only; not run | Replace with criterion | Not run | Not measured | Not measured | Not measured | No test Output | No capture | Not run |
| Replace with test ID | Exact setup and action | Acceptance rule | Observation | Define units and sample size | Define wave and currency fields | Profile and measurement | Time/context/script | Project-local path | Pass / fail / not run |

## Metric definitions

- **Spawn-to-contact time:** seconds from the spawn/deploy event to the first defined combat interaction; define what counts before comparing runs.
- **Confirmed hit rate:** server-accepted hits divided by valid shot requests for the same test interval; exclude cosmetic predicted hits.
- **Death/round outcome:** record death, respawn or elimination rule, result, and server-confirmed return state.
- **Wave clear time:** seconds from the server's wave-start state until all spawning is complete and the server reports no living enemies.
- **Leaks:** number of enemies that reach the objective; also record objective health before and after the wave.
- **Economy/tower usage:** currency at wave start/end, placements by tower ID, upgrades, and remaining currency.
- **Performance:** record device profile and the relevant Studio performance capture; compare the same scene and wave load.

These are suggested definitions for comparable logs. Change them only with a new template version so historical runs remain interpretable.

## Tuning change record

| Revision | One changed variable | Previous value | New value | Reason | Cases rerun | Regressions |
|---|---|---|---|---|---|---|
| v1 | Example only; no gameplay value set | — | — | Replace with test hypothesis | Not run | Not tested |

## Review

- Preserve the first failing run and its evidence.
- Change one balance or behavior variable per revision when possible.
- Compare equivalent player count, map, input profile, and device/network conditions.
- Record actual test mode: solo Studio, multi-client, device simulation, or live.
- Do not publish test data that contains credentials or personal information.

Use [[Workflow - Self-Check a Roblox Build]], [[Workflow - Build the FPS Port Match Vertical Slice]], and [[Workflow - Build and Tune the Toy Room Tower Defense]].

**Back:** [[Templates Index]]
