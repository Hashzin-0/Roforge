---
tags: [pipeline, studio]
---
# Studio import

Open Cloud asset scopes (`asset:read/write`) are not granted, so Claude uses Studio's own **File > Import** (3D Importer) through computer use.

## Window gotchas
- `open_application("Roblox Studio")` opens a SECOND, empty Studio start page. Close it (X at the top right).
- A minimized Place1 comes back by clicking its taskbar button (File Explorer granted at click tier).
- File menu: Import is the "Import Ctrl+M" item. In the open dialog, type the full path. The Import Preview has an Import button at the bottom right.

## After import
- A Model "Scene" arrives. Textures come as `MeshPart.TextureID`. It faces Roblox −Z and is not mirrored.
- Scale ×(2 / torso.Size.Y), about 3.2: torso 2 studs, whole figure about 5.9.
- Then ALWAYS run `<skill>/tools/studio_rig.luau` ([[Rigging and StarterCharacter]]).
- **Tiny parts:** a 0.2-stud button's texture rendered grey (probably still processing). Use a flat `Color`; the id is kept in the `OriginalTextureID` attribute.
- MCP gotcha: reading `Lighting.Technology` errors ("lacking capability"). Don't.
