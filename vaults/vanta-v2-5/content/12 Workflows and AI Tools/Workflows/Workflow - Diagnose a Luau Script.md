---
tags: [workflow, roblox, luau, debugging]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/luau/type-checking
  - https://create.roblox.com/docs/studio/debugging
  - https://create.roblox.com/docs/studio/script-editor
---
# Workflow - Diagnose a Luau Script

## Goal

Find and fix a Luau script error while preserving the client/server boundary and leaving a repeatable verification trail.

## Tools

- Roblox Studio Script Editor and Script Analysis
- Output window and Developer Console
- Breakpoints, Watch, and Call Stack
- A reproducible playtest scenario

## Steps

1. **Reproduce the failure.** Write down the action, place, player count, and whether the issue occurs on client or server. **Done when:** the same steps produce the same symptom twice.
2. **Read the first relevant diagnostic.** Check Output and Script Analysis for the first error or warning, including script, line, and context. **Done when:** you can state the failing expression and execution side.
3. **Check assumptions at the boundary.** Confirm object existence, argument types, current state, permissions, and whether streamed content is present. Add types to function boundaries where unclear. **Done when:** each value used by the failing line has a known type and valid-state check.
4. **Pause at the failing path.** Add a breakpoint before the state change, then inspect Variables, Watch, and Call Stack. **Done when:** you have identified the incorrect value or unexpected branch.
5. **Make the smallest fix.** Correct the source of the bad value or ordering issue; do not only suppress the warning or wrap the whole function in `pcall()`. **Done when:** the root cause is removed and the script still reports no new type errors.
6. **Replay and inspect both sides.** Run the same scenario and check client and server Output, then check relevant Developer Console sections. **Done when:** the original symptom is gone and no related errors or unexpected state changes appear.
7. **Record the result.** Capture the scenario and the evidence that proves the fix. **Done when:** another developer can repeat the check without guessing.

## Quality checks

- `--!strict` or intentional type-check mode is present and useful.
- Remote inputs are validated on the server.
- Temporary prints and breakpoints are removed or clearly intentional.
- A multi-client or simulated-latency check is included for networked behavior.

## Pitfalls

- Treating a client-side log as proof that the server accepted a state change.
- Fixing a nil error with an unbounded wait when the object may never exist.
- Catching all errors with `pcall()` and losing the original failure signal.
- Debugging only in a single-client, zero-latency test.

## Lessons from tests


**Back:** [[Workflow Index]]
