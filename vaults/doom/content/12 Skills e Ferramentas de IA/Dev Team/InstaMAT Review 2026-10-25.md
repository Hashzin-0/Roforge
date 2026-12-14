---
tags: [tools, texturing, review]
updated: 2026-10-25
---
# InstaMAT review (2026-10-25)

Back to Home · [[Dev Team]]

Tool: https://instamaterial.com, by Abstract Group (Stuttgart). A node-based material and texturing app, like Substance Designer and Painter in one. Integrations for Blender, Maya, 3ds Max, Unity and Unreal. No Roblox integration.

## What it does
- **Materialize:** one photo in, PBR maps out (base color, normal, height, AO). Output is tileable, with make-seamless tools.
- Procedural material graphs, layer texturing and 3D painting, a library of 1000+ materials, AI upscaling, renders up to 16k.

## Price
- **Pioneer (free):** all features, commercial use allowed, if annual revenue or total funding is under $100,000. **Attribution is required** wherever the work is shared, published or sold, including client work.
- Indie $8/mo (under $250k) or $489 perpetual. Pro $36/mo or $989 perpetual.
- The command-line Pipeline (batch runs without the app) is only in the Indie Game licence ($320/mo).
- Terms: you own your output. AI outputs come with no guarantee of originality.

## Fit for Vanta's games
| Use | Fit |
|---|---|
| Realistic PBR (Samurai Game buildings, weapons, TIDEBREAK props) as MaterialVariant or SurfaceAppearance | 🟢 Good. Photo → material is fast |
| Hand-painted characters (Vorp_al Goku bar, Forsaken style) | 🔴 Not needed. Painted look comes from Blender texture paint |
| Blocky Deepwoken maps (Nullwave, Pogo to Eggs) | 🔴 Not needed. Plain Roblox materials and vertex colours |
| Claude automation | 🔴 GUI only on the free licence. Claude can't drive it headless the way it drives Blender |

## Roblox notes
- Roblox caps textures at 1024×1024, so export at 1K. 16k doesn't help.
- Export the normal map in OpenGL format (InstaMAT can default to DirectX).
- Set the part's Color to white so the colour map isn't tinted.
- Put the InstaMAT credit in the game description to meet the attribution rule.

## Verdict
🟡 Proposed: try the free Pioneer licence for realistic PBR surfaces only. Keep Blender as the main pipeline. Not verified: the full export format list, and whether roughness and metalness maps come out of Materialize.
