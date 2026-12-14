---
tags: [roblox, workflow, studio-mcp, inspection, verification]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/studio/debugging
  - https://create.roblox.com/docs/studio/developer-console
---
# Workflow - Inspect and Verify a Roblox Studio Build Through MCP

## Goal

Use the connected Roblox Studio MCP tools to inspect one intended experience, test a concrete behavior, and capture enough evidence to say what was verified. Keep inspection separate from project changes. The tool names and parameters below describe the current connected integration schema; reload its live schemas before use because MCP integrations can change.

## Tools

- list_roblox_studios — find connected Studio instances and identify each by displayed place or file name.
- get_studio_state — read play state and available datamodel types.
- search_game_tree — explore a bounded part of the DataModel, filtered by path, class, keywords, and depth.
- inspect_instance — read properties, attributes, and a child summary for one instance.
- script_search and script_grep — locate scripts by fuzzy name or code text.
- script_read — read a script, optionally using an explicit line range.
- get_console_output — inspect Studio Output messages.
- screen_capture — capture a Studio view; optional camera coordinates temporarily move the view.
- start_stop_play — enter or leave play mode when needed and authorized.
- execute_luau — run code in a selected Edit, Client, or Server datamodel. This can change the project and freeze Studio while running, so it is not a general-purpose read tool.

The current tool schemas are the source of truth for required arguments and behavior. Do not confuse these integration names with Roblox engine APIs. Roblox Studio's built-in Test modes simulate client and server separately; multi-client sessions are available for replication and multiplayer cases. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes)

## Steps

1. **Write the verification question.** State the expected behavior, trigger, and proof; mark the task read-only, playtest, or modification. Do not modify a place without user authorization. **Done when:** One behavior and expected result are written plainly.
2. **Select the intended Studio instance.** Call list_roblox_studios; match its human-readable name to the intended file or place, then use its exact ID in every later call. If the target is ambiguous, clarify before a modifying action. **Done when:** The target Studio ID and matching place/file name are recorded.
3. **Check the current state.** Call get_studio_state and record whether Studio is editing or playing and which datamodel types are available. Do not start or stop play just to inspect hierarchy. **Done when:** You know which datamodel is valid for each planned read.
4. **Explore narrowly.** Start search_game_tree at the smallest useful path, with low depth and class or keyword filters. Use inspect_instance only on relevant nodes. **Done when:** Relevant instances and parent paths are identified without unrelated hierarchy output.
5. **Trace the implementation.** Search a known script name with script_search or a known identifier with script_grep. Read only the matching script or lines with script_read, then compare the trigger and state update with the expected behavior. **Done when:** The responsible script and relevant logic or missing condition are identified from source.
6. **Run the behavior in the right mode.** If playtesting is authorized and necessary, use the smallest suitable test: client/server for replication or authority, multi-client for player interaction, and device or network simulation when the bug depends on those conditions. Keep the original place recoverable; use a test copy for risky experiments. **Done when:** The action was performed in the named test mode and the visible or state result was observed.
7. **Check logs and visuals.** Read get_console_output after the action and check relevant errors or warnings. Use screen_capture when appearance or UI state is part of the claim. Roblox Output can show client/server context and script source; include that context when diagnosing a log. [Output](https://create.roblox.com/docs/studio/output) · [Debugging](https://create.roblox.com/docs/studio/debugging) **Done when:** Evidence includes the relevant state, a visual capture if needed, and relevant Output messages.
8. **Verify an authorized change.** If the user authorized modification, make one focused edit, rerun the same behavior, and repeat the targeted read and Output check. A successful tool response is not proof of correct game state. **Done when:** The same expected result is observed after the edit, with no new relevant errors.
9. **Report evidence and limits.** Record the target place/file, edit or play state, client/server mode, steps, expected and actual outcomes, screenshots or Output evidence, and untested cases. Say “verified” only for the exact path and conditions exercised. **Done when:** Another builder can reproduce the check and see which claims remain unverified.
## Quality checks

- Every call uses the selected Studio ID and a datamodel type valid for the current state.
- The evidence answers the original verification question, not a nearby one.
- Client behavior is not reported as server behavior, or vice versa.
- Error and warning checks are tied to the specific test interval where possible.
- Visual claims include a screenshot; logic claims include the relevant state or source evidence.
- Test-mode results are not described as production-device or live-server verification.
- Tool names and arguments are checked against the active MCP schema before use.

## Pitfalls

- execute_luau is not a safer replacement for search or inspection. It can make edits and run on Studio's main thread.
- Starting or stopping a playtest changes Studio state. Do it only when test authorization and the selected target are clear.
- A hierarchy summary, script source, or screenshot alone does not prove that gameplay works.
- A clean Output window does not prove the test covered the intended path.
- A screenshot may show a good frame while a state transition or server grant is broken.
- Avoid leaving Studio in a different play state or camera view than you found it.

## Lessons from tests


**Back:** [[Workflow Index]]

