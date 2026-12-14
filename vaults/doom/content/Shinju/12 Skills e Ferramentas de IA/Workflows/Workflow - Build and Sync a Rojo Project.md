---
tags: [roblox, workflow, rojo, project-files, sync]
updated: 2026-11-01
sources:
  - https://rojo.space/docs/v7/project-format/
  - https://rojo.space/docs/v7/sync-details/
  - https://rojo.space/docs/v7/getting-started/new-game/
  - https://rojo.space/docs/v7/properties/
  - https://github.com/rojo-rbx/rojo/releases
---
# Workflow - Build and Sync a Rojo Project

## Goal

Map a source-controlled Roblox project to the intended DataModel, create a local place-file build, and verify live sync into the correct test place without publishing anything.

## Tools

- A version-pinned Rojo CLI.
- The matching Rojo Studio plugin.
- A text editor and source control.
- Roblox Studio for project builds, tree inspection, Output, and playtesting.

## Steps

1. **Inspect the project and versions.** Find the project JSON, source folders, CLI version, Studio plugin major version, and current git status. Read the live Rojo project and sync docs. **Done when:** The project root, branch, CLI/plugin versions, current changes, and intended Studio place are recorded.
2. **Review the project mapping.** Trace the JSON tree, every path mapping, instance class, script suffix, property map, and ignored path. Identify any rule that removes or replaces existing Studio instances. **Done when:** Each source directory maps to an expected Roblox service and the effect on unknown instances is understood.
3. **Guard the target.** Set or verify servePlaceIds for the test place. Compare the configured ID with the intended Creator Dashboard place; do not connect to an ambiguous or production target. **Done when:** The project guard and Studio target identify the same test place.
4. **Build a local place file.** Run rojo build -o build.rbxlx (or the project’s configured output path). Check the exit status, output file timestamp/size, and build diagnostics. **Done when:** A new place file exists and the command reports no unresolved mapping or property errors.
5. **Inspect the build in Studio.** Open the built file as the test place or open it in a separate Studio instance. Inspect expected services, script classes, representative paths, and asset hierarchy. **Done when:** The DataModel matches the mapping for scripts, folders, and models.
6. **Test live sync only when needed.** Start rojo serve from the project root and connect the matching Studio plugin to the guarded test place. Change one harmless, clearly visible test value and confirm it appears under the expected instance; then revert or keep it according to the task. **Done when:** The test change reaches only the intended place and the plugin reports a healthy sync.
7. **Check unsupported properties.** Compare required property types with Rojo's current build and live-sync support table. For a property that cannot sync live, rebuild the local place file and verify that value in Studio instead. **Done when:** Every required property is checked through a supported path.
8. **Playtest the project.** Start the appropriate Studio client/server test and exercise the changed behavior. Inspect Output and representative runtime state; check the project-specific device/network cases separately. **Done when:** The tested behavior works in the recorded mode and relevant errors are resolved.
9. **Review source changes.** Check version-control diff for intended paths only. Confirm generated output, temporary files, keys, and personal data are excluded. **Done when:** The diff is reviewable and contains only intended project work.
10. **Report what was verified.** Record Rojo versions, project path, Studio place, build output, sync action, runtime mode, evidence, and any property or device limitations. Do not describe live sync as a published game. **Done when:** Another developer can repeat the build and tell which paths were not tested.

## Quality checks

- Rojo CLI and Studio plugin versions are compatible and pinned or recorded.
- The project mapping and instance replacement behavior are understood before serving.
- The target place guard matches the intended test experience.
- A local build succeeds and opens in Studio.
- Live sync is verified with a harmless, reversible change.
- Properties outside live-sync support are verified through a place-file build.
- Output and playtest results are tied to the correct client/server mode.
- No publish action, credential, or unrelated project file is included in the sync task.

## Pitfalls

- rojo serve writes live changes into the connected Studio place; confirm the place before connecting.
- A good build does not prove live sync, and a good sync does not prove runtime behavior.
- An unsupported property may build successfully but fail to sync live.
- A sync fallback that replaces an Instance can break references Rojo does not know about.
- Project paths and ignored files can silently omit required content.
- Do not treat Rojo build or serve as a publish action.

## Lessons from tests


**Back:** [[Workflow Index]]
