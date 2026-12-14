---
title: Roblox + Blender pipeline
date: 2026-10-15
tags: [research, pipeline, blender, roblox]
---

# Roblox + Blender pipeline

## Facts

- **[Official]** **Animation ownership:** animations only play in experiences owned by **the same owner** (user or group). Moving the game to a group means re-publishing the animations to that group. The Animation Transfer tool maps old IDs to new ones. ([Transfer animations](https://create.roblox.com/docs/projects/transfer-animations), [Ownership transfer](https://create.roblox.com/docs/projects/experience-ownership-transfer))
- **[Community]** In Team Create, a collaborator can't play animations owned by someone else in Studio. An owner re-publishing gives a **new ID**. ([DevForum](https://devforum.roblox.com/t/public-animations/43299/34))
- **[Official]** KeyframeMarkers and `GetMarkerReachedSignal` (see [[11-Movement-and-Animation|11]]).
- **[Official]** SurfaceAppearance: OpenGL normals, metalness workflow (see [[10-Materials-Lighting-Reflections|10]]).
- **[Measured]** Our pipeline facts (also in [[Learnings|Learnings]]):
  - FBX with Y up and −Z forward imports at 1 stud = 1 Blender unit, one MeshPart per object.
  - `upload_asset` (Decal) returns a decal ID **and an image ID**; textures need the image ID.
  - Audio uploads accept WAV.
  - After rendering in another Blender scene, switch back before exporting, or the FBX comes out empty.

## Our pipeline (2026-10-15)

```mermaid
graph LR
  B[soulsanim.py: build clips + ATTACKS markers] --> A[audit_weapon / IK miss / foot slide]
  A --> C[1080p Elden Ring comparison - user OK]
  C --> E[S.export -> clips.json with markers]
  E --> R[to_rbxmx.py -> .rbxmx with KeyframeMarkers]
  R --> I[import_rbxm into WeaponClips]
  I --> CF[CombatConfig timings]
  CF --> P[playtest + logs]
  B --> SP[blade_speed.json] --> SND[make_sounds.py swings] --> UP[upload_asset Audio] --> CF
  L[longsword.py model + PBR textures] --> F[FBX + PNG] --> UP2[upload Model/Decal] --> W[Weapons.Longsword + SurfaceAppearance]
  V[vfx.py textures] --> UP2
```

## What to do

- [ ] **Publish the clips** under the experience owner's account (user 11788463044 owns place 94300832005265; the creator shown in Studio Team Create is the user's account). Keep the KeyframeSequences in `ServerStorage` as the source.
  - Steps: Animation Editor → Publish, or `upload_asset` with `Animation` (the robloxstudio MCP supports the Animation asset type).
  - Then switch `AnimLibrary` / `CombatController` from `RegisterAnimationClip` to the published IDs, with a Studio fallback.
- [ ] If the game ever moves to a group, re-publish everything to the group first.
- [ ] Rojo + Git for the scripts (the old Next-steps item), so changes have history.

Related: [[Publishing-Animations|Publishing the animations]], [[Blender-Animation-Pipeline|Blender pipeline]]
