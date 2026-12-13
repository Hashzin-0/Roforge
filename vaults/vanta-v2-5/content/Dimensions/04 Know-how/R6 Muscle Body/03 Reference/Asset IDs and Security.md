---
tags: [reference, assets, security]
---
# Asset IDs and security

## Security (every catalog / toolbox asset)
- Count `LuaSourceContainer`, `GuiBase` and `RemoteFunction` descendants. If there are any, keep ONLY the mesh: clone the MeshPart, `ClearAllChildren()`, rename it `Handle`, put it in a new Accessory.
- **Scam:** Zoro hair **121590199848767** (Zephwhis6105) had a server script + a 35k LocalScript "paste this code" pop-up. Never reuse it.
- A face decal's catalog ID ≠ its image ID: use `InsertService:LoadAsset(decal)` and read `Decal.Texture`.

## Used
| Character | Asset | ID |
|---|---|---|
| [[Zoro]] | hair (clean mesh) | 6764054307 |
| [[Zoro]] | face decal / image (replaced by the user's art) | 9463721520 / 9463721508 |
| [[Gojo]] | Gojo Hair with sunglasses (user pick) | 17829945260 |
| [[Gojo]] | blindfold hair (not used) | 117985417149104 (bundles a blindfold + a drawn face) |
