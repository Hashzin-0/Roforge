---
tags: [roblox, template, assets, blender, import, ownership]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/projects/assets
  - https://create.roblox.com/docs/cloud/reference/features/assets
  - https://create.roblox.com/docs/art/modeling/reimport
---
# Roblox Asset Manifest Template

Duplicate this manifest per experience or release. Use stable internal IDs that are shared by scripts, UI, and tests; keep those IDs separate from local paths and Roblox asset IDs. The manifest tracks provenance, import settings, instance placement, dependencies, and evidence so a successful export is not mistaken for an imported or tested asset.

## Build identity

| Field | Value |
|---|---|
| Experience / target | Replace with project and target |
| Manifest version | v1 |
| Project revision | Record the exact source revision |
| Studio test place | Record the intended local test place |
| Maintainer | Record responsible person or team |
| Last review | YYYY-MM-DD |

## Asset rows

| Internal ID | Kind | Role / screen | Source file and revision | Rights / creator | Export format and settings | Expected scale / pivot / rig | Studio hierarchy path | Roblox asset ID | Dependencies | Import status | Studio verification | Test/evidence path |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| EXAMPLE-TOWER-ICON | Image | Toy tower shop card | assets/ui/tower_icon.png; illustrative only | Original project art | PNG; transparent background | 1:1 square; no 3D pivot | ReplicatedStorage/UI/Icons | Not uploaded | TowerCatalog.ButtonPopper | Example only; not imported | Not tested | Replace with actual evidence |
| Replace with stable ID | Model / image / audio / animation / effect | Name the target use | Path plus revision or checksum | Original, licensed, or approved source | Record export/import settings | Dimensions, pivot, rig, or playback expectation | Exact expected instance path | Leave blank until verified | List referenced IDs | Planned / authored / exported / imported | Not tested / pass / fail | Link to capture or log |

## Dependency and status rules

- Add one row per independently replaceable asset, then list linked textures, animation IDs, effects, sounds, and scripts in Dependencies.
- Record the source owner and license/permission basis; do not copy assets from another game's place file.
- Record import settings and warnings. Roblox Studio's Importer supports distinct file types and settings, and uploaded assets can have moderation state. [Importer](https://create.roblox.com/docs/studio/importer) · [Asset management](https://create.roblox.com/docs/projects/assets)
- Keep local import, successful upload, moderation approval, and Studio-use verification as separate statuses. An asset ID alone does not prove the asset loads in the target place.
- Record intended Creator/owner and target place permission. Do not include passwords, cookies, API keys, or other secrets in this document.
- For imported Blender assets, also use [[Workflow - Create and Validate a Roblox Blender Asset]]. For a deliberate cloud upload, use [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]].

## Release review

- Every script/UI reference uses the manifest's stable internal ID.
- Every local file path points to a committed/reviewable source revision.
- Scale, pivot, rig, collision, material, and texture expectations are filled in where relevant.
- Every dependency has a manifest row or an explicit built-in/system source.
- Imported assets have a Studio-side hierarchy and appearance check.
- Published assets have a recorded ID, creator, moderation/permission state, and evidence without storing credentials.

**Back:** [[Templates Index]]
