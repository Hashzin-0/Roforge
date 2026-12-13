---
tags: [workflow, roblox, blender, open-cloud, assets, api]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/guides/usage-assets
  - https://create.roblox.com/docs/cloud/reference/features/assets
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/studio/importer
---
# Open Cloud Asset Upload Workflow

## Goal

Prepare and verify an authorized Roblox asset upload through Open Cloud, with a user-controlled secret, a traceable asset manifest, and a verified final asset ID. For a single asset, compare this route with Studio Importer, which provides preview and error checking.

## Tools

- Locally validated asset file and [[Roblox Asset Manifest Template]]
- Roblox Studio Importer for preview and manual import
- Current [Assets usage guide](https://create.roblox.com/docs/cloud/guides/usage-assets), [Assets API reference](https://create.roblox.com/docs/cloud/reference/features/assets), and [scope reference](https://create.roblox.com/docs/cloud/reference/scopes)
- An upload environment and secret store controlled by the asset owner; never put API keys in this vault, code, chat, logs, or screenshots

## Steps

1. **Choose the import route.** Use Studio Importer when its preview and manual flow meet the need. Choose Open Cloud only when authorized repeatable upload/update automation is required. Recheck the Assets API page because the current Create Asset and Update Asset endpoints are marked Beta. [Assets API](https://create.roblox.com/docs/cloud/reference/features/assets) **Done when:** the chosen route, target project, current endpoint status, and reason are recorded.
2. **Validate the file and request limit.** Confirm asset type, supported content format, metadata, and size against the current usage guide. It currently documents a 20 MB per-request limit for asset-content create/update calls; record the check date because limits and endpoint support can change. [Assets usage guide](https://create.roblox.com/docs/cloud/guides/usage-assets) **Done when:** the file is eligible under the current documentation and its path, type, and size are in the manifest.
3. **Confirm creator and authority.** Verify the intended user or group creator and the minimum required asset scopes. Roblox documents `asset:write` for upload/update and `asset:read` for viewing asset information; do not grant unrelated scopes. [Scopes](https://create.roblox.com/docs/cloud/reference/scopes) **Done when:** the creator, target experience, and authorized operator are confirmed outside this note.
4. **Prepare a non-secret manifest.** Record file path, intended display name/description, type, creator, target project, and expected use. Keep credentials out of the manifest. **Done when:** an independent reviewer can tell which file will be uploaded and where it will belong without seeing a credential.
5. **Submit only from the owner's controlled environment.** When upload work is separately authorized, place the API key in the owner-controlled secret store and have the upload environment send the documented request. Never ask the user to paste a key into this vault or chat. The usage guide says successful create/update requests return an operation path/ID. [Assets usage guide](https://create.roblox.com/docs/cloud/guides/usage-assets) **Done when:** the job log contains the request time and operation ID, but no key or secret header value.
6. **Poll the operation result.** Query the documented operation endpoint from the authorized environment until it reports completion or a useful failure. Do not call a pending operation a successful asset creation. [Assets API](https://create.roblox.com/docs/cloud/reference/features/assets) **Done when:** the result is complete and supplies asset information, or a failure is recorded for correction.
7. **Verify access and appearance.** Add the returned asset ID/version to the manifest, confirm its permission and creator, and inspect it in Studio or the relevant project. **Done when:** the intended project can use the asset and its visual/import result matches the local source.
8. **Record update and recovery details.** If this updates an existing asset, record the old and new version and the supported rollback path. Recheck current Beta behavior before using version-management endpoints. **Done when:** the manifest points to the active version and states how a failed update would be reviewed or rolled back.

## Quality checks

- The creator, asset type, target project, scopes, and file are confirmed before submission.
- The asset file and manifest contain no API key, OAuth secret, or authorization header.
- Pending, failed, and completed operation results remain distinct.
- The asset ID, version, permission, and Studio appearance are verified before a build consumes the upload.
- Current endpoint status, type support, and request size are rechecked immediately before later automation.

## Pitfalls

- Treating a successful HTTP submission as proof that processing is complete.
- Uploading as the wrong user/group or to a project that cannot access the asset.
- Leaving a secret in a command, repository, log, or screenshot.
- Depending on a Beta endpoint without recording its current behavior and a recovery plan.
- Using an automated upload where a Studio Importer preview would catch a basic format problem earlier.

## Lessons from tests


**Back:** [[Workflow Index]]
