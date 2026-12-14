---
tags: [roblox, workflow, open-cloud, assets, publishing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/guides/usage-assets
  - https://create.roblox.com/docs/cloud/reference/features/assets
  - https://create.roblox.com/docs/cloud/auth/api-keys
  - https://create.roblox.com/docs/cloud/reference/scopes
---
# Workflow - Publish a Roblox Asset Safely Through Open Cloud

## Goal

Upload a user-approved asset to the correct Roblox user or group, verify the API operation and resulting asset, and record nonsecret evidence. This workflow covers asset upload only, not publishing a place or making an asset public on the Creator Store.

## Tools

- Roblox Creator Hub Assets API and its live OpenAPI schema.
- A user-approved HTTP client or upload tool that supports the current multipart request format.
- Creator Dashboard or Studio Asset Manager/Toolbox for ownership and asset checks.
- A user-controlled secret store for any already-created API key. The user creates the key; do not request or handle its value in chat.

## Steps

1. **Confirm authorization and scope.** Confirm that the user explicitly requested this asset upload, identify the exact file, asset type, owner, destination, name, and description. Ask before making an external upload if any of those are unclear. **Done when:** The user-authorized upload target and intended metadata are written down.
2. **Validate the source file.** Follow the Blender or source-asset workflow first. Check the file opens, geometry and materials are ready, dimensions/pivot are recorded, and the file matches a currently supported format and size limit for the selected asset type. **Done when:** A final source file and checksum or other stable identifier are recorded.
3. **Check the live endpoint schema.** Open the current Assets API reference and usage guide. Confirm the asset type, form field names, content type, creator context, operation endpoint, version behavior, and any beta status. **Done when:** The exact current request and response fields are known from Creator Hub.
4. **Prepare ownership and permissions.** Confirm whether the asset belongs to the user's account or a group and use the correct user/group ID. The user creates the API key in Creator Hub with only the Assets permissions and operations needed; never ask them to reveal the key. Use their approved secret store or authenticated upload tool. **Done when:** The target creator and least-privilege authorization are confirmed without exposing a secret.
5. **Review metadata and request plan.** Check spelling, display name, description, file path, asset type, and ownership one last time. For a model, verify that it is a Model upload; do not confuse it with Mesh API content rules. **Done when:** A reviewable request summary contains no credential value and matches the authorized target.
6. **Submit the Create Asset request.** Send the supported file and metadata to the current Create Asset endpoint. Do not retry a timed-out request blindly; check the operation or asset status first to avoid accidental duplicate uploads. **Done when:** The service returns an operation identifier or a clear error that has been recorded.
7. **Poll the operation.** Use the documented operation endpoint until the request is complete or fails. Record the asset ID, version/revision, moderation result, and actionable error text. **Done when:** The operation reports completion and its response identifies the resulting asset, or failure is diagnosed.
8. **Verify ownership and usability.** Confirm the new asset appears under the selected user's or group's assets. For Model uploads, confirm the model package is visible and inspect its contents in Studio or the Asset Manager. Do not claim that Blender render evidence proves Roblox import or runtime behavior. **Done when:** The asset ID, owner, package contents, and moderation status match the request.
9. **Record the upload.** Save a manifest with source path/checksum, asset ID, owner, asset type, display name, operation/revision, moderation state, date, and verification evidence. Exclude API keys, access tokens, and other secrets. **Done when:** Another authorized team member can trace the asset without needing the credential.
10. **Report any remaining checks.** State whether upload completed, moderation approved or pending, and whether the model was inserted and checked in Studio. If a later update or rollback is needed, use the current version endpoint only after the user authorizes it. **Done when:** The report distinguishes API success from moderation, Studio import, and in-game validation.

## Quality checks

- Upload was explicitly requested and the final file, owner, asset type, and metadata are clear.
- The current Creator Hub request and response schema was used; any beta status and limits were checked.
- API key was created by the user and kept outside chat, source code, project files, and tool output.
- Correct creator context and minimum permission scope were used.
- Operation completion and moderation response were checked; the initial HTTP response alone was not treated as final.
- Model package ownership and contents were verified.
- Manifest contains IDs and outcomes but no secrets.

## Pitfalls

- Assets API is distinct from the Place Publishing API; use neither endpoint interchangeably.
- A timeout does not prove the upload failed; inspect operation state before retrying.
- A successful operation does not mean moderation approved the asset or that the asset is public.
- A Model upload is a package; a Mesh upload has different content restrictions.
- Format, size, endpoint stability, and quota rules can change. Check the current Creator Hub limits.
- Do not put a key in Luau, scripts, logs, Git, chat, or an MCP prompt.
- Do not update, roll back, publish a place, or change sharing permissions unless explicitly authorized.

## Lessons from tests


**Back:** [[Workflow Index]]
