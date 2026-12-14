---
tags: [workflow, roblox, testing, evidence, quality]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/studio/debugging
---
# Workflow - Self-Check a Roblox Build

## Goal

Run a small, reproducible test pass and create an evidence log that shows exactly which build, mode, actions, outcomes, and visible states were checked.

## Tools

- Roblox Studio project or a recoverable test copy
- Written acceptance criteria and a test-case table
- Studio playtest modes suited to the behavior under test
- Output window and a screenshot/capture method
- Evidence log stored with the project or handoff
- [[Roblox Playtest and Tuning Run Log Template]] for comparable target runs

## Steps

1. **Identify the build.** Record the project/place name, file path or revision, and the state of Studio before testing. **Done when:** the evidence log identifies the exact build and test target.
2. **Turn requirements into test cases.** Give each criterion an ID, setup, action, expected result, and evidence type. Include a negative or failure path for purchases, saving, combat, or other state changes where relevant. **Done when:** every claim to be made has a test case or is explicitly marked untested.
3. **Choose a matching test mode.** Use solo Test/Test Here for a single player flow, Run for scene/script behavior without an avatar, Server & Clients for replication or interaction, and Device/Controller Emulator for screen and input checks. Record client count and profile. **Done when:** each case has a mode that can actually observe its expected result.
4. **Capture a baseline.** Record relevant pre-test state and the start time for Output review. Preserve existing logs if they may matter; avoid clearing useful evidence. **Done when:** preconditions and the test interval can be distinguished from older Studio activity.
5. **Perform the exact actions.** Follow the written setup and action in order; observe the named client and server state where needed. **Done when:** the expected path was exercised once and any deviations are recorded.
6. **Check behavior and Output.** Compare actual state to the criterion. Review errors and warnings for the test interval, including client/server context and source where available. **Done when:** each test case has a pass, fail, or not-run result with supporting state or log evidence.
7. **Capture visual evidence.** Take a screenshot for each visual claim, showing the relevant screen or state and identifying the test case. **Done when:** the capture path is in the evidence log and the image supports the stated result.
8. **Reproduce failures deliberately.** If a case fails, save the first failure, note the smallest reproduction, then make a focused fix only when the task authorizes changes. Re-run the same case and record both results. **Done when:** the failure history and final state are clear rather than overwritten.
9. **Write the handoff.** List verified cases, failed cases, not-run cases, test modes, client/device profiles, screenshots, and Output excerpts. **Done when:** the summary limits each “verified” claim to the build and conditions actually exercised.

## Quality checks

- Each test result maps to a written acceptance criterion and a recorded build.
- Visual claims have a screenshot; logic claims have a state or Output result.
- Client evidence and server evidence are labeled separately.
- A solo Studio test is not reported as multi-client, device, or live verification.
- Preserve first failures and note test limitations.

## Pitfalls

- Treating successful code generation or a clean screenshot as proof of a working game.
- Testing a stale file or losing track of which build produced the evidence.
- Using a test mode that cannot expose the failure being claimed.
- Reading Output without restricting it to the relevant test interval and context.
- Saying a full game loop passed when only one isolated action was checked.

## Lessons from tests


**Back:** [[Workflow Index]]
