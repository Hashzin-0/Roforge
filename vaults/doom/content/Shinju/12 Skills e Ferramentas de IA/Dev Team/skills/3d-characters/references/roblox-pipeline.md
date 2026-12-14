> [!tip] Updated guide: [[Blender to Roblox Pipeline Guide (2026)]]
# From Blender to a working Roblox character

Numbers below are from create.roblox.com docs read on 2026-10-20 (`art/modeling/specifications`,
`texture-specifications`, `export-requirements`, `art/blender`, `avatar/character-bodies/specifications`,
`surface-appearance`, `EditableMesh`). Re-check them if something fails on import.

## 1. Specs that matter
| Item | Value |
|---|---|
| Triangles per mesh (MeshPart) | **20,000 max** — split bigger meshes |
| Avatar body budgets (Marketplace) | Head 4,000 · Torso 1,750 · each arm/leg 1,248 · total 10,742 |
| Geometry | watertight, quads where possible (no n-gons), **no zero-thickness** meshes |
| Materials | one material per mesh object |
| UVs | one UV set, inside 0–1, overlaps allowed |
| Textures | png/jpg/tga/bmp; uploads up to 4096²; recommended 1024² for a humanoid character; Marketplace max 2048² |
| PBR maps | Color (RGB), Normal (**OpenGL** tangent), Roughness/Metalness/Emissive (8-bit grey) |
| Skinning | ≤ 4 bone influences per vertex, no influence on Root, bones frozen (scale 1, rot 0) |
| Avatar bodies | 15 meshes named `<Part>_Geo`, face +Z, up +Y, I/A/T-pose, `_OuterCage` for layered clothing |
| Animation in FBX | one animation track per export |

R6 limb sizes used by `rc.blocky_base("R6")`: Torso 2×2×1, each Arm/Leg 1×2×1, head visually ≈1.2³
(Head part 2×1×1 + SpecialMesh scale 1.25). Total height ≈ 5.2 studs.

## 2. Export from Blender
Before exporting: apply modifiers (`rc.apply_modifiers`), Ctrl+A transforms, normals out, rename
`<Limb>_<Piece>`, `rc.report()` under budget.

**FBX** (Roblox docs): File → Export → FBX — Path Mode **Copy** + **Embed Textures**; Transform →
Apply Scalings **FBX Unit Scale** (all other scale values 1.0); Armature → **Add Leaf Bones off**;
**Bake Animation off** unless exporting animation; Limit to Selected. `rc.export_fbx(path, objs)`.
If the import comes in 100× too big, the doc's alternatives are export Scale 0.01 or scene Unit
Scale 0.01 — pick one, never two.

**glTF/GLB**: needs no scale tricks (docs). `rc.export_glb(path, objs)`.

**OBJ**: static meshes only, fine for rigid R6 pieces.

## 3. Import into Studio
- File → Import 3D (the 3D Importer). Vanta-approved: tick **Insert Using Scene Position** and
  **Anchored** (for checking), done via computer use. Other settings (docs): *Import Only as a Model*
  for multi-object files, *Upload to Roblox* for a reusable asset id, World Forward **Front**, World Up
  **Top**, Scale Unit **Stud**.
- Check the preview: scale (R6 ≈ 5.2 studs), facing (rotate 180° in the importer if backwards),
  materials/vertex colours present, warnings panel empty.
- Never invent asset ids — use the ids the importer/upload returns.
- After import: `CanCollide=false`, `CanTouch=false`, `CanQuery=false` and `Massless=true` on cosmetic
  pieces; `CastShadow` off on tiny pieces; `DoubleSided=true` on single-sided cloth (Mykaiju); RenderFidelity
  Automatic; CollisionFidelity Box.

## 4. Attaching pieces to an R6 character (rigid shells)
The common approach for TD units and StarterCharacters: keep the R6 rig (Humanoid, HumanoidRootPart,
Motor6Ds), weld each MeshPart to its limb, optionally hide the original limb.

```lua
-- Weld every MeshPart named "<Limb>_<Piece>" in `pieces` to the matching limb of `character`.
-- R6 limb names contain spaces; the Blender names drop them ("LeftArm_Sleeve" -> "Left Arm").
-- Not yet run in Studio (written 2026-10-20); test on a copy of the character first.
local LIMBS = {
	Torso = "Torso", Head = "Head",
	LeftArm = "Left Arm", RightArm = "Right Arm",
	LeftLeg = "Left Leg", RightLeg = "Right Leg",
}

local function attachPieces(character: Model, pieces: Instance, hideLimbs: boolean?)
	for _, piece in pieces:GetDescendants() do
		if not piece:IsA("BasePart") then continue end
		local limbName = LIMBS[string.match(piece.Name, "^(%a+)_")]
		local limb = limbName and character:FindFirstChild(limbName)
		if not limb then
			warn("no limb for", piece:GetFullName())
			continue
		end
		piece.Anchored = false
		piece.CanCollide = false
		piece.CanTouch = false
		piece.CanQuery = false
		piece.Massless = true
		local weld = Instance.new("WeldConstraint")
		weld.Part0 = limb
		weld.Part1 = piece
		weld.Parent = piece
		piece.Parent = limb
		if hideLimbs then
			limb.Transparency = 1
		end
	end
end
```
- Pieces must already be positioned on the character before welding (import with *Insert Using
  Scene Position* while the R6 rig sits at the origin in the same pose as the Blender base).
- `hideLimbs` when the clothes fully cover a limb (or when you modeled a custom body); keep the face
  decal on Head visible unless the model has a face.
- To ship as a StarterCharacter: put the finished model (named `StarterCharacter`) in StarterPlayer.
- For TD units (NPC models), the same welded model is cloned per unit; keep tris/texture low.
- Accessory alternative: wrap a piece in an `Accessory` with a `Handle` and an Attachment named like
  the body attachment (`HatAttachment`, `HairAttachment`, `FaceFrontAttachment`, `BodyFrontAttachment`,
  `BodyBackAttachment`, `NeckAttachment`, `LeftCollarAttachment`, `WaistCenterAttachment`,
  `LeftShoulderAttachment`, …) and call `Humanoid:AddAccessory(acc)`. Good for hats/hair that should
  swap; welds are simpler for full outfits.

## 5. R15 and skinned characters
- **Rigid R15:** model per R15 part (`rc.blocky_base("R15")`), name pieces `<R15Part>_<Piece>` and
  weld the same way (Part names have no spaces: `LeftUpperArm`, …). Elbows/knees bend between parts,
  so sleeves end at part boundaries or overlap slightly.
- **Skinned mesh:** armature with the R15 hierarchy (Root → HumanoidRootNode → LowerTorso → UpperTorso
  → Head/arms; LowerTorso → legs), Root and LowerTorso at 0,0,0, ≤ 4 influences, no Root weights.
  Import with the Importer's rig options (Rig Type Default = Classic scale, Rthro / Rthro Narrow), or
  use **Avatar Setup** for cages/attachments/FACS. Advanced R15 adds optional spine/clavicle/finger/toe
  bones and needs `HumanoidRigDescription` / `DigitsRigDescription`.
- Bodies sold on the Marketplace: `_Geo` names, `_Att` attachment meshes, `_OuterCage`, opaque parts,
  Plastic material, no scripts in the model.
- Animation is the `animator` skill's job; R6 shells move rigidly with Motor6Ds.

## 6. Quick preview without the importer (EditableMesh)
`AssetService:CreateEditableMesh()` builds a mesh from code in Studio (AddVertex / AddTriangle /
SetUV …) and `AssetService:CreateMeshPartAsync(Content.fromObject(em))` shows it. Useful for a quick
look at a procedurally generated piece through the Studio MCP, but: published games need *Allow
Mesh / Image APIs*, client memory budgets are strict, and the editable data is a runtime object —
the real asset still goes through Import 3D/upload. Prefer the importer for anything that ships.

## 7. Final in-Studio checks
- [ ] Scale matches a default R6/R15 character standing next to it.
- [ ] Walk + idle + jump: nothing detaches, nothing pokes through at shoulders/hips.
- [ ] Lighting: shading still reads under the game's Lighting (Future/ShadowMap); painted shadows not
      fighting engine shadows (consider `CastShadow` off on thin pieces).
- [ ] MicroProfiler/Stats: tris and texture memory within the game's budget when N units are on screen.
- [ ] Screenshots front/side/back/three-quarter saved next to the reference for Vanta.
