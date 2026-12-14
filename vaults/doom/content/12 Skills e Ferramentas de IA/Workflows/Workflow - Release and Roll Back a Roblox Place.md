---
tags: [roblox, workflow, deployment, release, rollback]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/version-history
  - https://create.roblox.com/docs/projects/update-games
  - https://create.roblox.com/docs/production/configs
  - https://create.roblox.com/docs/cloud/guides/usage-place-publishing
---
# Workflow - Release and Roll Back a Roblox Place

## Goal
Prepare a traceable Roblox place release, migrate servers deliberately, and recover the correct system if a release fails. This workflow describes future authorized release work; it does not publish anything during the vault's research phase.

## Tools
- Roblox Studio and Version History, or Creator Dashboard version/server-management pages
- A separate staging experience and the tested place artifact
- [[Workflow - Build and Sync a Rojo Project]] when the source uses Rojo
- [[Workflow - Self-Check a Roblox Build]] and the target's regression matrix
- [[Roblox Playtest and Tuning Run Log Template]]
- [[Workflow - Migrate a Roblox Player Profile Safely]] when the profile schema changes
- For approved automation only: Place Publishing API and its separately managed, least-privilege credential; the key must never be exposed to an AI or stored in the project

## Steps
1. **Pin the release target.** Record owner/group, Universe ID, Place ID, environment, source revision, and expected place/version. Re-open the target in Creator Dashboard and compare each ID. **Done when:** the reviewer can identify one exact place and distinguish staging from production without guessing. [Place publishing](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
2. **Create a recovery checkpoint.** Save the candidate or current known-good place with a descriptive version note. Record current config revision and any separate asset or profile changes. **Done when:** the release record links a recoverable place version and lists the other state stores that need separate recovery. [Version History](https://create.roblox.com/docs/projects/version-history)
3. **Test the exact candidate in staging.** Publish/import the candidate into the staging target using its approved route, then run the relevant target and integration cases on named client/server modes and devices. **Done when:** evidence names the artifact/revision and every required case has a result, with failures logged. [[Workflow - Self-Check a Roblox Build]]
4. **Review saved-data compatibility.** Compare the release's profile reads/writes with the current schema and any old server still running. Use a backward-compatible transition where possible; schedule migration and restart behavior when compatibility is not safe. **Done when:** old and new servers cannot corrupt each other's profile data, or the plan prevents their overlap. [[Workflow - Migrate a Roblox Player Profile Safely]] · [Release game updates](https://create.roblox.com/docs/projects/update-games)
5. **Choose a release mechanism.** Use Studio for an authorized manual release. Use Place Publishing API only for an approved automation with the exact tested artifact, target IDs, required `universe-places` Write permission, and supported instance types. **Done when:** the chosen route and its limitations are recorded, and no credential value is copied into project files or chat. [Place publishing](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
6. **Publish with a clear version note.** State the user-visible change, source revision, migration dependency, and rollback trigger. Capture the resulting published version number. **Done when:** the intended production place shows the expected published version and note in Version History or Creator Dashboard. [Version History](https://create.roblox.com/docs/projects/version-history)
7. **Choose server migration.** Decide whether players can safely stay on old servers. If restarting, select only outdated servers unless the release process requires otherwise; consider the 1–60 minute delay and use `DataModel.ServerRestartScheduled` for a safe notice/exit flow where applicable. **Done when:** the server plan avoids incompatible old/new state and the expected player transition is documented. [Release game updates](https://create.roblox.com/docs/projects/update-games)
8. **Monitor the rollout.** Run a short smoke journey on the published experience and monitor server errors, player reports, save failures, and the release's primary KPI/guardrails. **Done when:** the recorded live evidence confirms the intended place/config versions and shows no unresolved release-blocking failure. [[Analytics Events and Decision Loops]]
9. **Recover the affected system if needed.** For a place issue, restore a known-good place version, publish that restored version, and migrate servers; for a config issue, stage and publish the config restoration. Handle saved data and assets through their own recovery plan. **Done when:** each affected live system is verified at its intended revision and player data has not been blindly replaced. [Version History](https://create.roblox.com/docs/projects/version-history) · [Experience configs](https://create.roblox.com/docs/production/configs)
10. **Close the release record.** Capture source revision, artifact, published version, config revision, server-restart choice, smoke evidence, incidents, and follow-up owner. **Done when:** another developer can reconstruct what changed, what ran, and how recovery was performed. [[Roblox Target Decision Register Template]]

## Quality checks
- Production and staging Universe/Place IDs match the release record.
- Published version is the tested candidate, not just a successful build or upload.
- Old/new server coexistence is safe for profile schemas and round state.
- Config, place, profile, and asset recovery paths are treated separately.
- Live claims cite live evidence; Studio tests are not reported as live tests.

## Pitfalls
- Restoring a place version is mistaken for publishing it to players.
- A rollback is expected to undo durable purchases, rewards, profile writes, or uploaded assets.
- All servers are restarted without considering player disruption or current version.
- A breaking data change is released while old servers may still handle the same profiles.
- A config is assumed to add code, or a held `ConfigSnapshot` is assumed to update by itself.
- A publish succeeds but the destination place or tested artifact was wrong.

## Lessons from tests

**Back:** [[Workflow Index]]
