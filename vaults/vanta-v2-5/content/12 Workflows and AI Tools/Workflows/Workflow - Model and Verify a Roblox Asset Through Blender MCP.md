---
tags: [roblox, workflow, blender-mcp, modeling, verification]
updated: 2026-11-01
sources:
  - https://projects.blender.org/lab/blender_mcp
  - https://projects.blender.org/lab/blender_mcp/wiki/Setup
  - https://modelcontextprotocol.io/specification/2025-06-18/server/tools
  - https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/introduction.html
  - https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/apply.html
---
# Workflow - Model and Verify a Roblox Asset Through Blender MCP

## Goal

Build or refine a Blender asset through an MCP connector, keep the source scene recoverable, and verify the saved model visually and structurally before treating it as ready for Roblox. Blender MCP implementations are not interchangeable: get the active server's current tool list, descriptions, and argument schemas before calling anything. The Blender Lab server is one maintained project implementation; it is not the only one. [Blender Lab MCP](https://projects.blender.org/lab/blender_mcp) · [MCP tool schemas](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)

## Tools

Use only tools actually exposed by the connected Blender MCP server. Common capability groups may include:

- Scene inspection: list scenes/objects, read active object properties, hierarchy, transforms, modifiers, materials, and mesh statistics.
- Modeling: create or transform objects, edit mesh data, change modifiers, and assign materials.
- Visual review: render a frame, capture a viewport, or return an image.
- File operations: save a new .blend copy and export a selected asset.

Tool names and capabilities differ by provider and version. A Python or execute-code tool can run arbitrary code inside Blender; treat it as a high-impact mutating tool, not a simple query. Blender's manual distinguishes object transforms from geometry edits, and applying transforms can affect modifiers, parenting, and constraints. [Transform introduction](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/introduction.html) · [Apply transforms](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/apply.html)

## Steps

1. **Write an asset brief.** State the Roblox use, silhouette, style, approximate size in studs, pivot, collision needs, materials, part names, and export target. Mark what must remain unchanged from the reference. **Done when:** The brief has measurable checks and the project-specific constraints are explicit.
2. **Identify the connector and file.** Read the active MCP server description and its tools list, including input schemas. Identify the Blender instance, open .blend file, scene, and current selection using read tools. If there is more than one candidate file or instance, choose the named target before making changes. **Done when:** The connector, Blender instance, file path, scene, and intended collection are recorded.
3. **Protect the source.** Save a new working copy or duplicate the intended asset collection before editing. Keep the source file untouched unless the user explicitly requested an in-place edit. **Done when:** The output path is distinct from the original and can be reopened.
4. **Plan the model before issuing tool calls.** Break the asset into named parts and small modeling operations. Specify world dimensions, origin/pivot location, orientation, topology level, and whether modifiers should remain editable or be applied. **Done when:** Each modeling action has a stated expected result and fits within the connector's documented limits.
5. **Build in small operations.** Create or edit one logical part or group at a time. After each group, inspect object names, type, dimensions, transforms, parent/collection, modifiers, and materials with the most specific read tool. Avoid large blind code dumps and scene-wide replacement. **Done when:** The scene structure matches the asset plan, with no unexplained objects or duplicates.
6. **Review the actual shape.** Request a viewport capture or render in front, side, and three-quarter views; include a scale cue when useful. Compare silhouette, proportions, pivot, intersections, color blocks, and hidden surfaces with the brief. **Done when:** All required views show the intended design and any visible defects are fixed.
7. **Check Blender transforms and geometry.** Read the final object's dimensions, origin, rotation, and scale. Apply transforms only when the export workflow requires it and after checking parent, constraint, animation, and modifier dependencies. Verify mesh counts or modifier results when the MCP exposes them. **Done when:** The object dimensions and pivot match the brief and the scene retains the intended editable state.
8. **Save and export explicitly.** Save the working .blend to the agreed output path. Export only the intended collection or selection using the current Roblox export recipe; record chosen axis, scale, and format. Do not assume an MCP success message means the file exists or can be imported. **Done when:** The new .blend and export are present at the recorded paths and have nonzero size.
9. **Verify the deliverable.** Reopen the saved copy or inspect it again through MCP. Confirm collection contents, transforms, materials, and final camera views. If Roblox Studio import is in scope and authorized, continue with [[Workflow - Create and Validate a Roblox Blender Asset]] and verify scale, pivots, collision, and appearance there. **Done when:** The saved source and exported artifact pass the agreed checks, and untested Studio behavior is clearly listed.
10. **Report evidence.** Record connector/server identity and version if available, Blender version, file and export paths, exact calls or actions, saved screenshots/renders, and known limitations. **Done when:** Another builder can reopen the delivered source and trace each quality claim to an observation.

## Quality checks

- The active connector's current schemas were inspected; no tool name or argument is assumed from another Blender MCP package.
- The user-selected file and collection are clear; originals and unrelated scene content are preserved.
- Size, pivot, orientation, part names, and material intent match the brief.
- Visual review includes multiple useful views and does not hide the pivot or required surfaces.
- Modifiers, constraints, shared mesh data, and animation dependencies are checked before transforms are applied.
- Saved Blender file and export exist and correspond to the same final scene.
- Blender render evidence is not presented as Roblox Studio import or runtime validation.
- Any Studio import follows the separate Roblox asset workflow and is performed only when authorized.

## Pitfalls

- Different Blender MCP servers expose different tool names, limits, and behavior; the live schema wins.
- A tool called execute, Python, or code may perform arbitrary file, scene, or network operations. Review the code and scope before running it.
- A successful MCP response does not prove the scene saved, the export exists, or the asset imports.
- Applying location, rotation, or scale can change parenting, constraints, modifiers, and linked-data behavior.
- Do not overwrite the reference file or run a large scene rewrite without an explicit request.
- Do not infer Roblox studs from an unlabeled render; read the dimensions and record the scale basis.
- A single beauty render can hide broken pivots, thin collision surfaces, internal geometry, or unreadable silhouettes.

## Lessons from tests


**Back:** [[Workflow Index]]
