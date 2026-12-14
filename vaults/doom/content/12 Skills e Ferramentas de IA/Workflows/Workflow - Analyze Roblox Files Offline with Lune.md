---
tags: [workflow, roblox, lune, luau, offline-analysis]
updated: 2026-11-01
sources:
  - https://github.com/lune-org/lune/releases
  - https://github.com/lune-org/lune/blob/main/CHANGELOG.md
  - https://lune-org.github.io/docs/getting-started/2-command-line-usage/
  - https://lune-org.github.io/docs/getting-started/4-security/
  - https://lune-org.github.io/docs/roblox/1-introduction/
  - https://lune-org.github.io/docs/roblox/4-api-status/
  - https://lune-org.github.io/docs/api-reference/roblox/
  - https://lune-org.github.io/docs/api-reference/fs/
---
# Workflow - Analyze Roblox Files Offline with Lune

## Goal

Use Lune for a narrow Luau script or place/model file inspection while preserving the source asset and clearly separating offline results from Roblox Studio evidence.

## Tools

- Lune runtime and its documentation for the installed version
- A user-provided or project-owned .rbxl, .rbxlx, .rbxm, or .rbxmx file
- A separate working folder with an untouched source copy and a report location
- Studio or Studio MCP later, if the question needs engine behavior

## Steps

1. **Define the question.** Specify the exact hierarchy, names, tags, attributes, supported properties, or repeatable static transformation to inspect. **Done when:** the output fields and pass/fail conditions are written down.
2. **Protect the input.** Confirm the file is local and authorized for this work. Make a working copy in a narrow folder; retain the original unchanged. **Done when:** source and working-copy paths are recorded and the original is read-only for this task.
3. **Check the runtime.** Record the installed Lune version and compare relevant API methods with the current release notes and Roblox API status page. **Done when:** the script uses only functions confirmed for that version, or any uncertainty is recorded.
4. **Write a focused script.** Read the copied file with the documented filesystem API, deserialize the place/model, and inspect only the requested Instance tree. Avoid network, child-process, and unrelated filesystem calls. **Done when:** the script has a narrow input and output and makes no unrequested external changes.
5. **Run the script locally.** From the working folder, use lune run audit.luau and capture its console output. **Done when:** the script exits successfully and the output contains every requested field.
6. **Review any transformed file.** If the task required a change, write only to a new output path, compare its size and relevant structure with the source, then open the output in Studio for an engine-side check. **Done when:** the original remains unchanged and every changed field has a recorded verification result.
7. **Report evidence and limits.** Save the runtime version, input copy, script revision, output path, console result, and any unsupported APIs. **Done when:** another builder can repeat the check and distinguish offline inspection from a Studio playtest.

## Quality checks

- Keep source assets and generated output in separate paths.
- Check the current Lune API status before calling Roblox methods or datatypes.
- Label file-tree inspection as offline evidence; Lune is not a full Roblox runtime.
- Verify any output file in Studio before claiming the experience loads or behaves correctly.

## Pitfalls

- Treating a matching Instance name or property as proof that it works in-game.
- Assuming Lune implements every Roblox service or method.
- Running a downloaded or unexplained script with access to the whole machine.
- Overwriting the only copy of a place or model.
- Treating Lune task timings as Roblox frame or simulation timing.

## Lessons from tests


**Back:** [[Workflow Index]]
