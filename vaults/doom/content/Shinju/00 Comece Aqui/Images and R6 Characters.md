---
tags: [roblox, rpg, images, r6]
---

# Images and R6 Characters

[[00 Start Here/Roblox RPG Starter|Roblox RPG Starter]] · [[00 Start Here/Home|Vault home]] · [[Dimensions/Dimensions Index|Dimensions library]]

Set the character's silhouette, palette, and materials before generating images. Use the same approved reference for faces, portraits, and character-related icons. For each ability, record the shape and color that appear both on its button and during combat.

| Deliverable | Production references | Review |
|---|---|---|
| **R6 face** | [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/Head - Face\|Apply the face to the head texture]] · [[Dimensions/04 Know-how/R6 Muscle Body/03 Reference/Prompts\|Face prompt reference]] | Verify actual transparency, then apply the image to the head UV. Check the eyes and mouth from the front and three-quarter views under gameplay lighting. |
| **Ability, weapon, or item icon** | [[12 Workflows and AI Tools/Workflows/Workflow - Codex UI Image Generation\|Generate UI images]] · [[01 UI/Roblox UI Icon Production from Blender Renders\|Render icons in Blender]] | Check the silhouette at the final HUD size. Inspect the edges against light and dark backgrounds and keep the framing consistent across related icons. |
| **Portrait or thumbnail** | [[11 Business and Growth/Thumbnails Icons Titles and Store-Page Basics\|Game-page composition]] | Use the approved model as the reference. View the result at a small size and check that the subject and action still read clearly. |
| **3D character** | [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/New Character Checklist\|R6 checklist]] · [[08 3D, Blender and Avatars/Blender for Roblox/Blender for Roblox Index\|Blender for Roblox]] | Check scale, joints, and clothing in idle, run, and full-extension attack poses. Test the imported rig in Studio. |

## Starter prompts

**Face for an R6 head texture**

> Stylized anime face for an original [character], facing straight forward. Expression [expression], eye shape and color [details], eyebrow shape [details]. Center the eyes, brows, and mouth with transparent space around them. Use a square transparent PNG, with no hair, head outline, or dramatic lighting. The artwork will be applied to a 3D head texture.

**Ability icon**

> Square ability icon for a Roblox game. Represent [ability] with [one prominent shape that also appears during the move]. Palette [main color, shadow color, accent color]. Strong silhouette at small sizes, centered framing, space around the edges, and a transparent background. No text or frame.

Record the reference, approved version, and in-game purpose for each image so future variations stay consistent.

## From character reference to Studio

1. Start with the [[Dimensions/04 Know-how/R6 Muscle Body/R6 Muscle Body — start here|R6 production overview]]. Approve the body, outfit, and face on the same rig before producing the rest of the roster.
2. Check seams, sleeves, and legs in motion using the [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/R6 Animation Rules|R6 animation rules]] and the [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/Leak and Clip Checker|clipping and gap checks]].
3. Follow [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/Export|Export]] and [[Dimensions/04 Know-how/R6 Muscle Body/01 Pipeline/Studio Import|Studio Import]]. Capture the best approved poses for portraits and thumbnails.

The source guides refer to scripts from the local Claude skills `codex-ui-image` and `r6-muscle-body`. The steps and prompts on this page can guide manual work when those installations are unavailable.

