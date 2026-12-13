---
name: dimensions-mob-texture-loading
description: "Why mob faces/textures went missing on the user's laptop (2026-10-21): atlases never preloaded (server-only templates); fix = MobTextureIds preload; loading screen lives in ReplicatedFirst (manual deploy); SCP images stuck Pending moderation"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-21T10:07:19.299Z
---

The user (2026-10-21): "on my laptop while i was playing some of it wasnt loading/appearing while some others were" (the zombie's, enderman's and spider's textures and faces).

**Ruled out:**
- The images themselves: they're approved and load with Success.
- Graphics quality: Level01 still renders them.
- Streaming: MobFactory already sets ModelStreamingMode Atomic, since 2026-10-15.
- Pooling: there's none.

**Cause:** the mob templates live in ServerStorage, so the client never sees an atlas until the first mob of that type spawns. On a slow laptop the mob walks in blank until the image downloads.

**Fix:**
- `Combat/MobTemplate.PublishTextures()` runs at the end of Import. It writes every template and MobPack image id to the `ReplicatedStorage` attribute `MobTextureIds` (56 ids).
- The loading screen preloads those ids in stage 2 alongside the HUD's images, plus a background preload that still runs after a skip.

**Gotcha:** clients run `ReplicatedFirst.LoadingScreen`, which Script Sync does NOT cover. The source lives in `ServerScriptService/LoadingScreenSource`. After editing it, copy `.Source` (and any changed Content/Styles) into ReplicatedFirst by hand, then the user must SAVE + PUBLISH.

**Separate issue:** about 25 SCP texture images are stuck at thumbnails API state "Pending" moderation. Affected: 173, 682, 999, 3812, 610, 939, 106, 049, 049-2. They show to no one until they're approved. Check with `https://thumbnails.roblox.com/v1/assets?assetIds=...`. If they stay Pending, re-upload them.
