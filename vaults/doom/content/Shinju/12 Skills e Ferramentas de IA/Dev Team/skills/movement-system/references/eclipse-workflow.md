# Eclipse Animator workflow (verified 2026-10-21, Eclipse build 10959)

Every movement animation is an **Eclipse Animator project**. The poses are authored first as anatomical key poses in `AnimationLibrary.luau`, because that gives exact ground lock, mirrored cycles and identical R15/R6 results. They are then imported into Eclipse on an R6 rig, saved as Eclipse projects, and the game plays Eclipse's baked output. Polish and publishing happen in Eclipse. The `animator` skill has the full Eclipse manual: keymap, IK/FK, graph editor, layers, export.

## What Eclipse can import
- **File → Import to Rig** has three sources:
  - "Choose Roblox animation…": the published animations on your account
  - "Animation / emote ID or link"
  - **"Local animations — select in Explorer"**: a KeyframeSequence, a rig, or an animation folder currently selected in Studio
- The Home screen's "Roblox… / Avatar Shop… / FBX…" import only lists **published** assets, not local sequences.
- The dialog options:
  - Group / Events / Faces toggles. **Events** keeps the KeyframeMarkers (Footstep, Grab).
  - Replace keys (on).
  - Paste at playhead.
  - Target rig.

## Step by step (what was done for the 23 movement clips)
1. **Rig:** an R6 model in Workspace (`MovementRig`, cloned from the R6 StarterCharacter, root anchored). Select it. Eclipse Home shows "MovementRig — selected", then click **New Animation**. The timeline shows the R6 tracks (Torso, Right Arm, Right Leg, Head, Left Arm, Left Leg) at 60 FPS.
2. **Source sequences:** build them (SKILL.md install snippet), then copy `MovementSystem.Animations.R6` into `ServerStorage.AnimSaves`.
3. **For each clip:**
   1. `game.Selection:Set({ServerStorage.AnimSaves.<Name>})`
   2. In Eclipse: **File → Import to Rig** → click the listed sequence → **Import**.
   3. **File → Save Animation As** → click the name field, **Ctrl+A**, type `<Name>` → **Save**.
   - Check the name afterwards. When Ctrl+A misses, the old name gets prefixed ("Eclipse Idle", "Roll 2Vault"). Rename those in Explorer.
4. **Where it saves:** `<Rig>.AnimSaves.<Name>`, a KeyframeSequence with:
   - poses **baked at every half frame** (0.5-frame keyframes) up to the last key
   - `EclipseKeyframeData` (JSON chunks: the editable keys)
   - folders for `EclipseEvents`, `EclipseSubtitles`, `EclipseTrackOrganization` and `EclipseParentingDefaults`
   - attributes such as `EclipseAnimationId`, `FPS=60`, `EclipseR6BendPercent=65`, `EclipseIKFeetPlanted=true`, `AnimationPriority=Action`
   - Save the Studio place afterwards. Eclipse warns that these saves only persist with the place file.
5. **Sync to the game:** copy every `<Rig>.AnimSaves` KeyframeSequence over `MovementSystem.Animations.R6`.
   ```lua
   local dest = game.ReplicatedStorage.MovementSystem.Animations.R6
   for _, ks in ipairs(workspace.MovementRig.AnimSaves:GetChildren()) do
       if ks:IsA("KeyframeSequence") then
           if dest:FindFirstChild(ks.Name) then dest[ks.Name]:Destroy() end
           ks:Clone().Parent = dest
       end
   end
   ```
6. **Re-importing after a code change:** delete the old `<Rig>.AnimSaves.<Name>` first, then import and Save As again. To find which clips changed, compare the new build's key poses against the Eclipse save (positions and look/up vectors within 0.01).

## Gotchas found while doing it
- **Eclipse writes every clip as `Loop = true`, `Priority = Action`.** The controller's `enforce()` re-applies the library's priority and loop flag. It must run every time a track plays, because Roblox re-applies the asset's values when the clip finishes loading. Without it, Walk/Run play at Action and cover jumps and landings.
- **Markers survive** the import, snapped to half frames (Footstep at 0.41 instead of 0.40).
- **Driving Eclipse by clicking** works with fixed coordinates once the window is docked. The import dialog opens centred over the viewport, and the File menu stays at the same place. Take a screenshot when anything moves, because a collaborator moving the camera or a popup can shift things.
- **Pivot quirk:** a model's `PivotTo` may not move the HumanoidRootPart to the height you expect (that R6 model's pivot is offset). For previews, set `HumanoidRootPart.CFrame` directly.

## Polishing in Eclipse (the human pass)
- Keep the **length** and the **marker names and times**. The controller depends on them. Priority and loop no longer matter, because the controller enforces them.
- Gait cycles: keep the first and last key identical. Polish both halves symmetrically (Eclipse's *Paste Flipped*).
- Add overlap: delay hands and head by 1–2 frames on stops, dash ends and landings.
- Check arcs with motion paths.
- R6 has no elbows or knees. Eclipse's R6 bend setting (65%) only affects its own IK. Stay with the straight-limb directions the library chose.
- Don't add root translation to loops. The physics moves the character.

## Publishing
**Export Animation → Save to Roblox** uploads an Animation asset to Vanta's account and shows the ID. Paste it into `Config.AnimationIds.<Name>`. Never invent IDs. Uploading is Vanta's call: ask before publishing on his behalf. Temp-registered sequences work in Studio only.

## Re-generating without losing polish
`AnimationLibrary.Build()` overwrites only the generated sequences in `MovementSystem.Animations`. A clip polished in Eclipse lives in `<Rig>.AnimSaves`. Don't re-import over it unless the change is meant to replace the polish. Once a clip is published, its Config ID wins over everything.
