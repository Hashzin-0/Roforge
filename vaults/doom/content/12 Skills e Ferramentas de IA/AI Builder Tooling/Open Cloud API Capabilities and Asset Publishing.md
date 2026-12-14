---
tags: [roblox, open-cloud, assets, publishing, api]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud
  - https://create.roblox.com/docs/cloud/reference/features/assets
  - https://create.roblox.com/docs/cloud/guides/usage-assets
  - https://create.roblox.com/docs/cloud/auth/api-keys
  - https://create.roblox.com/docs/cloud/reference/scopes
  - https://create.roblox.com/docs/cloud/reference/openapi
---
# Open Cloud API Capabilities and Asset Publishing

Roblox Open Cloud exposes REST APIs for supported Roblox resources, such as assets, places, data stores, and user restrictions. Use the feature-based API reference to find the current endpoint and its exact request schema. Roblox recommends API-key or OAuth endpoints where available; legacy cookie endpoints have weaker stability guarantees. [Open Cloud reference](https://create.roblox.com/docs/cloud) · [OpenAPI document](https://create.roblox.com/docs/cloud/reference/openapi)

## Asset API capabilities

The current Assets API documentation lists operations for creating and retrieving assets, reading metadata and versions, updating metadata or content, rolling back versions, and checking asynchronous operation status. Some endpoints are beta and may change. [Assets API](https://create.roblox.com/docs/cloud/reference/features/assets)

For an automated upload, the Create Asset endpoint is POST https://apis.roblox.com/assets/v1/assets. Its request identifies the asset type, display name, description, creator, file content, and content type. The initial request can return an operation ID; poll the operation endpoint until it reports completion, then record the resulting asset ID and moderation state. [Assets usage guide](https://create.roblox.com/docs/cloud/guides/usage-assets)

### Model-file limits to check

- The current Model asset type accepts formats including FBX, glTF/GLB, and Roblox model formats; the API imports custom 3D models as a Model containing one or more MeshParts.
- Model uploads are packages and become available under the owning user or group.
- Roblox warns that RBXM/RBXMX files edited outside Studio might not upload or function.
- A Mesh asset upload has a separate restriction: it accepts content downloaded from the Asset Delivery API. For a custom Blender model, use the Studio Importer or the supported Model asset workflow rather than labeling the file as a Mesh upload.
- Supported formats, size caps, and per-asset restrictions vary; check the live [asset type and limits table](https://create.roblox.com/docs/cloud/guides/usage-assets) before each batch.

The Studio Importer provides a 3D preview and import checks, so it is often the better choice when a human or AI must inspect model scale, hierarchy, and materials before publishing. [Assets usage guide](https://create.roblox.com/docs/cloud/guides/usage-assets)

## Authentication and permissions

Open Cloud API keys are passwords. The key owner can have access to personal and group resources based on their Roblox permissions. Roblox recommends a separate key per use case, minimum permissions, restricting access to the intended experience where supported, secure storage, and disabling keys that are no longer used. [Manage API keys](https://create.roblox.com/docs/cloud/auth/api-keys)

For Assets API key access, configure the Assets permission and only the Read/Write operations required for the endpoints being used. Group uploads also require the account's correct group role. Third-party apps can use OAuth scopes such as asset:read and asset:write. [Scopes](https://create.roblox.com/docs/cloud/reference/scopes) · [OAuth 2.0 overview](https://create.roblox.com/docs/cloud/auth/oauth2-overview)

The current OpenAPI file also lists a Beta subscription lookup. Its OAuth self-read scope only covers the requesting subscriber, while reading subscriptions for all users in one universe requires universe:write; the operation is marked unavailable through in-experience HttpService API-key calls. Review [[Roblox Subscription Open Cloud Lookup and Reconciliation]] before considering an external backend, and never put a key in a place or client. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

**Credential boundary for this vault:** Vanta creates the API key himself. An AI must not ask him to paste it into chat, inspect it, print it, place it in source code, or write it into a project file. Do not create, modify, or use a key during research. If a later authorized task needs a key, the user supplies it through their approved secrets mechanism without revealing its value.

## Do not confuse asset upload with place publishing

An asset upload creates or updates a Roblox asset. It does not publish the game place. Place Publishing is a separate Open Cloud API with a different permission and a direct effect on an experience. Roblox documents that its place publishing API does not update certain instance types, including EditableImage, EditableMesh, PartOperation, SurfaceAppearance, and BaseWrap; those changes should be published through Studio. [Place publishing guide](https://create.roblox.com/docs/cloud/guides/usage-place-publishing)

Creating or updating assets is an external side effect. Only do it when the user explicitly asks for the upload and the owner, asset type, metadata, destination, and final file are clear. Use [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]] for the checks. For Blender preparation, see [[Workflow - Create and Validate a Roblox Blender Asset]] and [[Workflow - Model and Verify a Roblox Asset Through Blender MCP]].

**Back:** [[AI Builder Tooling Index]]

