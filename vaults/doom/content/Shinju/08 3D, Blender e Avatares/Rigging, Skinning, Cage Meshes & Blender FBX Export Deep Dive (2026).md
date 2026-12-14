---
tags: [3d, blender, rigging, skinning, fbx, cage-mesh, deepwork, guide]
verified: 2026-12-09
confidence: high
---

# Rigging, Skinning, Cage Meshes & Blender FBX Export Deep Dive (2026)

> [!info] DeepWork 2.5 Verification
> Verified against official Roblox Creator Documentation (`create.roblox.com`) and Roblox avatar reference guidelines on 2026-12-09. Confidence: **High** (hard engine caps and official FBX export flags).

## 1. Hard Skinning & Weight-Paint Rules
- **Max 4 bone influences per vertex (hard engine limit):** Any vertex weighted to >4 joints causes import rejection or severe deformation artifacts in Roblox Studio.
- **Mandatory Blender cleanup before every export:**
  1. Select mesh in **Weight Paint** or **Object Mode**.
  2. `Weights -> Limit Total` -> set **Limit = 4**.
  3. `Weights -> Normalize All` (ensures remaining influences sum cleanly to `1.0`).
- **Root bone rules:**
  - Root bone MUST sit at world origin `(0, 0, 0)`.
  - Root bone MUST have **zero vertex weights** assigned to mesh geometry.
- **Frozen transforms:** Select mesh + armature in Object Mode -> `Ctrl + A -> All Transforms` (`Scale = 1,1,1`, `Rotation = 0,0,0`).

## 2. Exact Blender FBX Export Settings for Roblox Studio
| Panel | Setting | Required Value | Why |
|---|---|---|---|
| Top | **Path Mode** | `Copy` + toggle **Embed Textures** | Keeps PBR textures bundled cleanly on import. |
| Transform | **Apply Scalings** | `FBX Unit Scale` | Prevents 100x scale mismatch in Studio. |
| Geometry | **Apply Modifiers** | Checked | Bakes mirror/subsurf/bevel modifiers cleanly. |
| Armature | **Add Leaf Bones** | **Unchecked** | Prevents Blender from injecting unwanted end/leaf joints that pollute the Roblox rig. |
| Animation | **Bake Animation** | **Unchecked** for static rigs; **Checked** only for animation clips | Roblox imports **one animation sequence per FBX file**. |

## 3. Cage Meshes & Layered Clothing (R15)
- Custom avatar bodies and layered clothing require **Inner** and **Outer** Cage Meshes.
- Start from Roblox's official reference `.blend` / `.fbx` templates (Roblox Creator Hub / `Roblox/avatar` GitHub) so cage topology and standard R15 bone names match Studio's wrap solver.
- Cages must be watertight with zero-thickness faces avoided and clean quad/tri topology.

## 4. Automated Blender Python (`bpy`) Pre-Export Gate (For AI Agents)
Run this in Blender before exporting any rigged mesh to catch failures automatically:

```python
import bpy

MAX_TRIS = 20000
MAX_BONES_PER_VERT = 4

def audit_mesh_for_roblox(obj_name: str):
    obj = bpy.data.objects.get(obj_name)
    if not obj or obj.type != 'MESH':
        raise ValueError(f"Mesh '{obj_name}' not found")

    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(depsgraph)
    mesh = eval_obj.to_mesh()
    mesh.calc_loop_triangles()

    tri_count = len(mesh.loop_triangles)
    ngons = sum(1 for p in mesh.polygons if len(p.vertices) > 4)
    over_weighted = sum(1 for v in obj.data.vertices if len(v.groups) > MAX_BONES_PER_VERT)
    unapplied_scale = any(abs(s - 1.0) > 1e-4 for s in obj.scale)

    print(f"[Roblox 3D Audit] {obj_name}")
    print(f"  Triangles: {tri_count} / {MAX_TRIS} ({'OK' if tri_count <= MAX_TRIS else 'FAIL'})")
    print(f"  N-gons: {ngons} ({'OK' if ngons == 0 else 'FAIL'})")
    print(f"  Verts >4 weights: {over_weighted} ({'OK' if over_weighted == 0 else 'FAIL - run Limit Total=4'})")
    print(f"  Scale applied: {'OK' if not unapplied_scale else 'FAIL - Ctrl+A Apply Scale'}")

    eval_obj.to_mesh_clear()
```

## Related Notes
- [[3D Modeling, MeshPart & EditableMesh AI Pipeline (2026)]]
- [[SurfaceAppearance, Draw Calls & MeshPart Optimization Deep Dive (2026)]]
- [[Blender for Roblox Index]]
- [[AI Game Dev Skills Index]]
