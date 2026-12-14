---
tags: [roblox, deployment, release, rollback, ai-tooling]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/version-history
  - https://create.roblox.com/docs/projects/update-games
  - https://create.roblox.com/docs/production/configs
  - https://create.roblox.com/docs/cloud/guides/usage-place-publishing
  - https://create.roblox.com/docs/cloud/auth/api-keys
---
# Roblox Place Releases and Rollback

Treat a release as a versioned change to a specific experience and place. Keep the artifact, destination, test evidence, server migration choice, and recovery path together. Roblox place-version history, experience configs, saved player data, and uploaded assets are separate systems; reverting one does not automatically revert the others. [Version History](https://create.roblox.com/docs/projects/version-history) · [Experience configs](https://create.roblox.com/docs/production/configs) · [Place publishing](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)

## Prepare a release

1. **Name the target.** Record the owner/group, experience (Universe ID), place (Place ID), environment, source revision, and intended change. A game can contain multiple places; verify each identifier from the intended Creator Dashboard experience before publishing. [Place publishing](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)
2. **Prove the candidate.** Build or export one identified artifact. Test that candidate in the intended staging experience and record client/server mode, devices, results, screenshots, and Output. Do not treat a successful source sync or place upload as proof of a working game. Use [[Workflow - Build and Sync a Rojo Project]] and [[Workflow - Self-Check a Roblox Build]].
3. **Check compatibility.** Plan for old and new servers to coexist until old servers drain or are restarted. If saved data changes, make the new code tolerate the previous profile shape or arrange a deliberate migration and server transition. Roblox notes that players can remain on older versions after a publish and recommends server restart when the underlying player-data format changes. [Release game updates](https://create.roblox.com/docs/projects/update-games) · [[Profile Schema Versioning and Migration for Roblox]]
4. **Leave a recovery point.** Add a useful version note to a saved checkpoint and to the release. Studio Version History tracks saved and published place versions; restoring one creates another version and is not itself a live publish. [Version History](https://create.roblox.com/docs/projects/version-history)

## Publish and migrate servers

Studio publication and the Open Cloud Place Publishing API update a place version. Use the authorized API only when an approved automation owns the correct tested artifact and exact Universe/Place target. The API needs the `universe-places` Write permission for the selected game; never put its key in notes, scripts, or chat. Roblox's API guide says to publish from Studio when the modified place relies on `EditableImage`, `EditableMesh`, `PartOperation`, `SurfaceAppearance`, or `BaseWrap`, because those instance types are not updated by that API. [Place publishing](https://create.roblox.com/docs/cloud/guides/usage-place-publishing) · [API key management](https://create.roblox.com/docs/cloud/auth/api-keys)

After publishing, decide how to move players. Roblox leaves existing players on old servers unless servers are restarted; restarting only servers with outdated versions is recommended unless the update process is independent of place version. Server management can delay a restart by 1–60 minutes to let players leave. For a delayed restart, `DataModel.ServerRestartScheduled` can notify affected servers so a game can show a countdown or prepare a save/exit path. Verify current behavior and keep that handler safe for both developer updates and Roblox maintenance. [Release game updates](https://create.roblox.com/docs/projects/update-games)

## Use experience configs for controlled value changes

Roblox experience configs can update supported values without publishing a new place version. Config changes start staged; team members can test staged values in Studio, then publish them immediately or over a 15-minute rollout. Keep code defaults for missing keys and test those fallback paths. `ConfigService` is server-only. A `ConfigSnapshot` is a point-in-time snapshot and does not change automatically; refresh it at a safe gameplay boundary if the experience should adopt new values without disrupting an active round. [Experience configs](https://create.roblox.com/docs/production/configs)

Config rollback is separate from place rollback: restoring a config stages its earlier value and must then be published. A config can tune or gate code that already exists in the live place; it cannot supply new scripts or assets. Check the code version and config revision together when investigating an incident. [Experience configs](https://create.roblox.com/docs/production/configs)

## Roll back with the right recovery path

- **Place code or content:** find the known-good place version. Restore creates a new place version but does not publish it. To make a public experience use it, publish the restored place and restart affected servers. [Version History](https://create.roblox.com/docs/projects/version-history)
- **Config value:** restore the desired config revision, inspect the staged value, then publish that config revision. Restoring discards any currently staged config changes. [Experience configs](https://create.roblox.com/docs/production/configs)
- **Saved player data:** a place rollback does not undo profile writes, purchases, or rewards. Follow the profile migration and recovery plan; never overwrite current player data with an old whole-profile snapshot without an explicit recovery decision. [[DataStore Version History and Recovery]] · [[Workflow - Migrate a Roblox Player Profile Safely]]
- **Assets:** verify and restore/update the relevant asset separately; a place rollback does not imply uploaded assets were reverted. [[Open Cloud API Capabilities and Asset Publishing]]

After any recovery, verify the live place version, active config revision, server population/version, and one end-to-end player journey. Record the incident window, player impact, data actions, and follow-up fix. A rollback is not complete merely because a previous version appears in history.

**Back:** [[AI Builder Tooling Index]]
