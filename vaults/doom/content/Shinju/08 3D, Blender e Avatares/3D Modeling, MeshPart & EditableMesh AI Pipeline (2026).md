---
tags: [3d, blender, meshpart, pbr, editablemesh, ai-pipeline, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# 3D Modeling, MeshPart & EditableMesh AI Pipeline (2026)

> [!info] DeepWork 2.5 Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary engine specs). Secondary community notes (e.g., triangle heuristics for accessories) are explicitly marked as **Moderate** where limits depend on asset class.

## 1. Hard Engine Import Limits (Verify Before Export)
Every AI-generated or Blender-scripted mesh MUST pass these checks before importing into Roblox Studio:

| Spec | Confirmed Limit / Rule | Notes |
|---|---|---|
| Max triangles per imported `MeshPart` | **20,000 tris** | Hard engine cap per mesh. Rigid accessories/UGC have stricter sub-budgets (~4,000 tris; verify current Marketplace validation rules before publishing UGC). |
| Supported 3D formats | **`.fbx`**, **`.glb` / `.gltf`**, **`.obj`** | Prefer `.glb`/`.gltf` for static/PBR props and `.fbx` for rigged/skinned characters & animations. Avoid `.obj` for modern PBR/rigged pipelines. |
| Mesh hygiene | **Watertight, tris/quads only, physical thickness** | No exposed holes, inverted normals, or N-gons. Avoid zero-thickness planes unless `DoubleSided` is intentionally configured (foliage/hair cards). |
| PBR via `SurfaceAppearance` | `ColorMap`, `MetalnessMap`, `RoughnessMap`, `NormalMap` | **NormalMap MUST be OpenGL tangent space** (`+Y` green channel). DirectX normal maps invert lighting depth. |
| Texture resolution | Up to **4096×4096** supported | Target **512–1024** for props/environment kits, **2048** only for hero assets to stay within mobile VRAM budgets. |
| Runtime `EditableMesh` | **60,000 vertices / 20,000 triangles** | Quads count as 2 triangles. Created via `AssetService:CreateEditableMeshAsync()`. |

## 2. Level of Detail (LOD) & Rendering Control
- Control runtime simplification per `MeshPart` with `RenderFidelity`:
  - `Automatic` — default distance-based LOD switching.
  - `Performance` — aggressive simplification for background/dense props.
  - `Precise` — reserve for hero weapons, interactive props, and close-up UI viewports.
- Match `CollisionFidelity` to gameplay role (`Box` / `Hull` for props; `PreciseConvexDecomposition` only where hitboxes actually require it; disable `CanCollide` + `CanQuery` + `CanTouch` on pure decorative meshes).

## 3. AI Agent Blender-to-Roblox Gate (Anti-Slop Checklist)
Before declaring any 3D asset "done", run this verification pass in Blender (`bpy`) + Roblox Studio:
1. **Scale & Pivot**: Apply all transforms (`Ctrl+A` -> Rotation & Scale). Place origin at base center (for props/buildings) or grip point (for weapons).
2. **Normals**: Recalculate outside (`Shift+N`); check Face Orientation overlay (zero red faces unless intentionally double-sided).
3. **Silhouette First**: Validate silhouette at 3 camera distances (close, gameplay mid, far) before adding micro-bevels.
4. **UV & Texel Density**: Non-overlapping UVs for baked/hand-painted textures (`[[textura-pintada-anime]]` / `[[3d-character-modeling]]`).
5. **Local Reference Skills in This Vault**:
   - `12 Workflows and AI Tools/AI Game Dev Skills/fwjelaa-skills/fwjelaa-blender-modeling`
   - `12 Workflows and AI Tools/AI Game Dev Skills/fwjelaa-skills/make-model`
   - `12 Workflows and AI Tools/AI Game Dev Skills/SkillsSLOP/Gambiarra3D-SKILL.md`
   - `12 Workflows and AI Tools/AI Game Dev Skills/Installed-Skills/3d-character-modeling`
   - `12 Workflows and AI Tools/AI Game Dev Skills/Installed-Skills/textura-pintada-anime`

## Related Notes
- [[Blender for Roblox Index]]
- [[Blender to Roblox Pipeline Guide (2026)]]
- [[AI Game Dev Skills Index]]
