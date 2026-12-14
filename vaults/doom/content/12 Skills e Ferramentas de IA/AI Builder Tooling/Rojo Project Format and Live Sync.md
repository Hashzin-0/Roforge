---
tags: [roblox, rojo, project-files, source-control, tooling]
updated: 2026-11-01
sources:
  - https://rojo.space/docs/v7/
  - https://rojo.space/docs/v7/project-format/
  - https://rojo.space/docs/v7/sync-details/
  - https://rojo.space/docs/v7/properties/
  - https://rojo.space/docs/v7/getting-started/new-game/
  - https://github.com/rojo-rbx/rojo/releases
---
# Rojo Project Format and Live Sync

Rojo maps source files and a JSON project file to Roblox DataModel instances. It can build a local place/model file or live-sync a filesystem project into Roblox Studio through its plugin. Live-sync changes the open Studio DataModel; it does not publish the experience to Roblox. Use source control and a known test place before syncing. [Rojo overview](https://rojo.space/docs/v7/) · [Getting started](https://rojo.space/docs/v7/getting-started/new-game/)

## What maps to what

| Filesystem input | Roblox instance |
|---|---|
| Folder | Folder, unless an init script or metadata changes its class |
| file.server.lua | Script |
| file.client.lua | LocalScript |
| file.lua | ModuleScript |
| .rbxm or .rbxmx | Binary or XML model |
| .project.json | Rojo project configuration |

A project file maps its tree to the DataModel. Common fields include name, tree, optional placeId and gameId, and servePlaceIds. Instance descriptions can use $path to map a directory, $className to choose an instance class, and $properties to set supported properties. Paths are relative to the project file. Check the current project schema before editing. [Project format](https://rojo.space/docs/v7/project-format/)

Use servePlaceIds to restrict which Roblox place IDs the project is allowed to live-sync to. Set it deliberately for the test place; a missing or wrong guard can expose the wrong open game to source changes. Set $ignoreUnknownInstances deliberately: its default is false when $path is specified and true otherwise; true means instances Rojo does not know about may be deleted. Review the mapped tree before serving the project. [Project format](https://rojo.space/docs/v7/project-format/)

## Three useful operations

- **rojo build** creates a local .rbxlx or .rbxl place file from the project. Example from the current quickstart: rojo build -o build.rbxlx. Open the output in Studio to inspect it. [Creating a new game](https://rojo.space/docs/v7/getting-started/new-game/)
- **rojo serve** starts a local live-sync server. Connect the Rojo Studio plugin to the project, then confirm a small known file change reaches the expected DataModel service.
- **Studio playtest** validates the synced project’s runtime behavior. Rojo itself does not replace client/server playtesting, device checks, or publishing.

Use a CLI and Studio plugin from matching Rojo major versions. The official release page showed v7.7.1 as the latest stable release when checked on 2026-11-01; re-check the project’s pinned version and release notes before upgrading. [Rojo releases](https://github.com/rojo-rbx/rojo/releases)

## Sync limits

Rojo documents properties that may work in build files but cannot be changed by the live-sync plugin. Common examples include binary data such as Terrain or CSG, MeshPart.MeshId, and HttpService.HttpEnabled. For unsupported live-sync properties, use a built place file and inspect it in Studio; verify each property against the current [support table](https://rojo.space/docs/v7/properties/). A successful file watcher event alone does not prove every property reached the DataModel.

For packages and editable map assets, keep source files alongside script mappings and do a Studio-side inspection. See [[Workflow - Build and Sync a Rojo Project]], [[Workflow - Inspect and Verify a Roblox Studio Build Through MCP]], [[Workflow - Create and Validate a Roblox Blender Asset]], and [[AI Builder Tooling Index]].

**Back:** [[AI Builder Tooling Index]]
