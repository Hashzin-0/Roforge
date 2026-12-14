---
name: roblox-stud-models
description: Build stud-style (chunky toy bricks with stud outlines) models in Roblox Studio through the Roblox_Studio MCP, 1:1 from a video, screenshot or AI concept image, with side-by-side comparison against the reference, a check that nothing floats, and whole-model animation (heads, jaws, tails, arms holding weapons, actions). Use when building or animating a brick/stud model, a creature, a boss, or a prop in that style.
---

# Stud models + animation in Roblox Studio

Translated and adapted from a Polish skill a friend of the developer shared ("roblox-modele-stud-i-animacje", 2026-10-18).
Notes marked **[Dimensions]** adapt it to this project; everything else is the original method.

The developer wants high effort and 1:1 fidelity: never hand over a first version without comparing it to the original.
When they say "more effort", rebuild more precisely and add living details (e.g. a crow on the shoulder, fluttering
tatters, a swaying hat tip).

## 1. Start
1. Load the MCP tools (ToolSearch `select:` the `mcp__Roblox_Studio__` tools: list_roblox_studios, execute_luau,
   screen_capture, start_stop_play, get_console_output, search_asset, insert_asset).
2. `list_roblox_studios` → `studio_id`. After a disconnect/restart the id CHANGES and Studio's `_G` is gone (reload
   helper functions).
3. Inspect Workspace (SpawnLocation, which the user may move!, Baseplate, existing models and their positions),
   StarterPlayerScripts (animation scripts), Lighting (through `pcall`; e.g. `Technology` is locked).
4. Task list: analysis → build → comparison → animation → verification (including the floating test).

## 2. Analysing the reference (do it properly)
- **Video**: `ffprobe` (fps, length). A grid of frames every 1 s (`fps=1,scale=396:-1,tile=8x7`) shows every shot;
  full frames of the front/side/back/3-4 views stitched into one strip. A 6×6 grid of the head region every 0.5 s
  (`fps=2,crop=...,scale=350:-1,tile=6x6`) shows WHAT moves. **[Dimensions]** ffmpeg is a portable npm copy in the
  session scratchpad (`ffm/node_modules/ffmpeg-static/ffmpeg.exe`); no Python on this machine, use PowerShell
  System.Drawing or Node for image work.
- **AI image + turnaround sheet** (front, side, back, 3/4): appearance and detail from the image, proportions and the
  back from the sheet.
- 1:1 close-ups (crop) of the head, eyes, teeth, paws, accessories. Colour distribution by counting pixels in a crop.
- Work out the camera angle from the feet: screen vector `s=(c_z,0,-c_x)`; compare the feet's on-screen distances to
  their spacing in X and Z.
- **Prompt for ChatGPT** for a new character (the user attaches a picture of an existing model): "Use the attached image
  only as a style reference (same chunky brick/stud style, thick black sticker outline, lighting) — create a
  completely new character." + a description (built entirely from chunky toy bricks in Roblox stud style, every brick
  has small square stud outlines, uneven slightly protruding layers, colours in several shades with darker recesses,
  glowing eyes, accessories, full body, 3/4 front view, centered, studio lighting, glossy plastic, plain black
  background, no text). Second prompt in the same chat: "Now make a character turnaround sheet of this exact X: front,
  side, back and 3/4 view side by side, same scale, plain black background." Don't recreate known characters from
  games/films.

## 3. Side-by-side comparison (the quality loop)
- `screen_capture` with the camera matching the reference, then an image script: crop the model from the reference
  frame and from the capture (fractions of width/height), scale both to 700 px tall, join side by side, look.
- List the differences (proportions, head height and size, ears, teeth, eyes, colours, brick size, accessories) and fix
  them until they're gone. At the end show the user the comparison image.
- Check the side and back views: the model must look good from every side.
- Black captures = the Studio window is covered/minimised: ask the user to uncover it, write code meanwhile.

## 4. Working rules
- Wrap every change in `ChangeHistoryService:TryBeginRecording/FinishRecording`.
- Before a rebuild: copy to ServerStorage (`Name_v1`, `_v2`…). Before changing Lighting/Sky save ALL original values.
  Don't change lighting unless asked.
- When the user says stop / delete the model: move the model and its animation script to ServerStorage instead of
  deleting, and say so.
- A model "in place of another": `new:PivotTo(old:GetPivot())`. Put new models beside existing ones (e.g. X ±20, ±40),
  not at a moved spawn.
- When the user shows another model "for comparison", don't rework yours without confirming (it may only be about,
  say, the grass).
- **No PointLights in characters**: glow only from Neon + particles. Animation scripts must not assume a light exists
  (`if light then`).
- Keep helper functions in `_G.XXX` between calls; when building in an old BASE, move finished parts by
  `delta = newPivot * oldBase:Inverse()`.
- Split big builds into sections with `task.wait()`.

## 5. Asset safety
- Creator Store models can be malicious (e.g. "Blank White Sky", creator "Roblox" plus invisible characters:
  obfuscated scripts, a fake "Troubleshoot" window). Insert only into ServerStorage, inspect `GetDescendants()`, and if
  there are scripts remove them at once and tell the user.
- Prefer images/decals. Image id from a decal: `InsertService:LoadAsset(decalId)` → `Decal.Texture`.

## 6. Building in stud style
- Design in "units" (front −Z, ground y=0), `relU(cf)=CFrame.new(cf.Position*S)*cf.Rotation`, `W(cf)=BASE*relU(cf)`,
  size `*S`. Scale S≈0.34 → about 9–15 studs.
- **Brick mass** `box(parent, cf, size, opt)`: a shell of bricks on the faces (Front/Back full, sides inset by the
  thickness t≈0.8–1.2, Top/Bottom inset on both sides). Row height ROW 1.2–1.6, random lengths (like a wall), first
  brick offset, the last short one joined on. Random protrusion ~0.03–0.28 (+0.2–0.35 on ~15%). Masses ≤1.8–2 → a
  single brick.
- **Studs** (SurfaceType doesn't scale!): `Texture rbxassetid://7447638591`, `StudsPerTileU/V = STUD*S`
  (STUD 0.6–0.8), `OffsetStuds = half`, `Color3` = the brick colour ×0.45–0.55 (dark colours ×1.8–1.9), otherwise
  they're almost invisible. Only on the brick's outer face (+Top for the top row); small parts: Front/Back/Left/Right/Top.
- **Colours: calibrate to the user's lighting**: lay a ramp of bricks 80…220, capture, measure the pixels. In the
  friend's place a render was ≈1.4× the value: red ~104–165 (RED {165,158,150,150,142,142,135,128,120,112,104},
  DARK {84,74,64}), bone/cream ~165–190, teeth cream (232,214,170)±, spikes (228,228,228), black (32,22,26), mouth
  interior (120,0,12), tongue (214,46,62). **[Dimensions]** re-measure under this game's LookConfig (day lobby and the
  night wave look differ).
- **Dog head (compact)**: skull 6.4×4.2×5, cheeks, throat; two slanted "angry" brows (2.8×0.8×0.9, ±12° down toward
  the middle) right against the skull; black eye sockets under the brows; muzzle LOWER than the eyes (4.4×2.0×SL,
  SL 3.1–4.2), nose bridge between the eyes, black nose at the tip, a dark band along the top of the muzzle; black lip
  line; teeth with GAPS (2–3 small incisors, long fangs ~1.9, 1–2 side teeth), not a wall of white; palate + back wall
  of the mouth; the jaw a separate Model `Jaw` hinged at the back, tongue, lower fangs.
- **Eyes (no BillboardGui!)**: a Billboard always faces the camera → from the side a "flying circle", and it flickers in
  motion. Instead: Neon (e.g. (255,190,40) or cyan) at the inner top corner of a black socket + 2 flat Neon glow plates
  (2.4× at transparency 0.6, 1.6× at 0.3) just off the face, CanCollide false. White pupils blow out in bright light:
  use orange-yellow/light blue. No PointLight.
- **Ears**: a stocky 4-level pyramid (3.0×2.8 → narrow), front stepped back, a dark/cream plate on the front, tilted
  back/outward. The ear's base MUST go into the skull (check with a raycast). Horn: 6 levels, bend Z {0,4,9,15,22,30}°
  inward.
- **Collar**: segments `CFrame.lookAt(mid,b)` in a V low on the chest + thick white spikes of 2 bricks (len 3.2,
  w 1.25) pointing down and out. Leg bands: 6 spikes (len 2.5, w 1.0).
- **Animal body/legs**: a wide, stocky torso; front legs X≈±6.3, back legs wider X≈±7.6 with paws turned out ~24°;
  claws flat at the front, conical at the back.
- **Round shapes** (pumpkin, hat crown): rings of cells around an ellipse (radius shrinks by sqrt(1-(y/HY)²)), cell
  `CFrame.fromMatrix(center, up×(-n), up, -n)`, every few columns inset = a rib. A face = a mask of cells to cut out
  (eyes, nose, jagged smile), cut edges darker; glow = Neon plates inside (front + sides).
- **Hat brim / sombrero**: rings of cells, the edge turned up and ragged, patterns (checker, stripes underneath), the tip
  a separate model of a few narrowing bricks.
- **Tails and chains**: points (an arc or Catmull-Rom), a segment = a Model with a `Joint` attribute
  (`CFrame.lookAt(a,b)`), width growing/shrinking along it, colours from root to tip, tufts/flames on the edges. A
  cape/cloak tatters = separate strips with a `Top` attribute.
- **Skeleton**: `bone(a,b,w)` = a brick along a segment; ribs of 3 pieces (back/side/front), a dark plate inside the
  ribcage (gaps read clearly), sternum, vertebrae (they must touch!), shoulder blades, collarbones, knuckles, a skull
  with a moving jaw.
- **Weapons**: sword = grip + crossguard + a blade of segments with light chipped edges and rust; shield = planks + a rim
  (ring) + boss + spikes, joined to the fist by a handle. After building, turn the weapon's flat toward the camera (the
  grip axis).
- **Effects**: ParticleEmitters (fire_main / sparkles_main) for flames, sparks, "souls" from the eyes and chest. They
  aren't parts and don't count for the floating test.

## 7. NOTHING MAY FLOAT (always check)
- After every build, an islands test: for each visible part `p.Size += 0.1` → `workspace:GetPartsInPart(p, params)`
  (OverlapParams, `Enum.RaycastFilterType.Include` = the model) → restore the size; union-find. The result must be
  **1 group**. List the islands (path, position, Y range) and fix them. Real examples: spine vertebrae too low → the
  whole upper body hung above the pelvis; ears 0.6 studs above the skull → raycast down from the ear's base, lower the
  ear and its Pivot.
- In Play, during every action, check the connections every 0.1 s: arm–torso, elbow (Upper–Lower), weapon–hand,
  head/jaw–torso, hips–legs. All "ok" before handing over.

## 8. Scaling and moving parts (trap!)
- Pivot attributes are in **studs relative to the model's pivot** (`relU`). World: `B*CFrame.new(attr.Position)*attr.Rotation`;
  do NOT multiply by S a second time. That bug shifted the head, the ears and the jaw hinge.
- Scaling a group around its pivot: size ×k, relative position ×k, texture StudsPerTile/Offset ×k, and recompute the
  children's attributes (hinge, ears, hat, tip) ×k too. When moving parts, move their Pivot attribute as well.

## 9. Surroundings (the friend's place, for reference)
- Their grass: Baseplate (91,176,0), Plastic, TopSurface Smooth, `Texture rbxassetid://6372755229` on Top, Color3 black,
  Transparency 0.8, 8×8. **[Dimensions]** not ours; don't apply.
- A bright sky without assets: Sky* = `rbxasset://textures/ui/dialog_white.png` + an Atmosphere in the sky colour
  (Haze ~3). **[Dimensions]** don't touch this game's sky: LookConfig/LookService own Lighting and the Sky.

## 10. Structure for animation
```
Model (WorldPivot, ModelStreamingMode=Persistent, attrs PartCount, DesignScale)
├ Body (Pivot) → Cape/Strip.. (Top), Tatters/Strip.. (Top), collar, necks
├ Head or Heads/HeadX (Pivot = nape, YawMin, YawMax) → Jaw (Hinge, JawRest), Hat (Pivot) → HatTip (Pivot), EarL/EarR (Pivot)
├ ArmR/ArmL (Shoulder, Elbow[, Wrist]) → Upper, Lower [→ Hand, Sword, Shield]
├ Legs (static) or Legs/FrontLeft… → Upper, Lower, Paw; H0, K0, F0 (on one straight line!), Lift
├ Tail / Tails/TailX (segments SegNN with Joint)
└ extras, e.g. Crow (Perch) → CrowBody, CrowHead (Pivot), WingL/WingR (Pivot)
```
Attributes are `relU(...)` relative to the pivot; in the script `pivot*CFrame.new(r.Position*model:GetScale())*r.Rotation`.
After any change in the number of parts update `PartCount` (the client waits for it under StreamingEnabled).

## 11. Animation (a LocalScript in StarterPlayerScripts, `NameAnim`)
- Client only, parts anchored, one `workspace:BulkMoveTo(allParts, allCF, Enum.BulkMoveMode.FireCFrameChanged)` per
  frame; relative positions computed once (`addGroup(container, ref, exclude)`); `MaxDistance` turns the animation off
  far from the camera.
- `CONFIG` at the top. Actions as keyframe tables `{t, {channels}}` with smoothstep interpolation (channels: torso
  yaw/pitch/roll, head, jaw, each arm's shoulder/elbow, weapon rotation). Random actions every few seconds with weights.
- **Action ideas**: humanoid with a weapon: overhead slash, a windmill (sword as its own group rotated about the forearm
  axis elbow→fist), shield bash (the shield stays upright: shoulder ≈40°, elbow ≈-30°), a laugh (fast jaw snapping), a
  salute. Animal: growl, howl with a burst of sparks, sniffing, a stretch with a yawn. Scarecrow: laugh, 360° head turn,
  scythe strike, reaching out, hat hop. A crow flies off (a banking circle, flapping wings) and returns to the shoulder.
- **Idle**: sway, breathing, looking around (spring k≈20–30, c≈8–10), jaw snaps, Neon flicker (math.noise), the cape/
  tatters wave (sin with a per-strip phase, stronger when moving), the head may track the nearest player (range ~40
  studs, yaw/pitch limits).
- **Heads (multi-headed)**: each picks its own target every 0.9–2.3 s (yaw within its own YawMin..YawMax so they don't
  clip into each other), spring k≈26, c≈10. Jaw: total opening limited to 3°..38°; more looks torn off. Roar: one head
  at a time, mouth +26°, tremor `sin(t*55)*1.2°`.
- **Calm tails**: the user dislikes "crazy" tails: a wave from root to tip, tempo ~1.1, ~2° per joint, the tail's pose
  changes slower than the rest (its own `TailPoseSpeed`).
- Torso: breathing only downward; `D=Bnow*B0:Inverse()` carries the heads, tail and shoulders. Animal legs: 2-bone IK
  (`a=(L1²-L2²+d²)/(2d)`, knee toward `bend`), the front paws take turns lifting in an arc.
- Test attributes on the model: `DbgAction` (forces an action) and `DbgT` (freezes an action frame for a capture).
  Remove them after testing.

## 12. Tests
1. `start_stop_play(true)`; in Client: camera `BindToRenderStep(Last+10)` + Scriptable, the player's character
   `LocalTransparencyModifier=1`, `DbgT` to capture each phase of an action (wind-up, strike…).
2. Joint-connection test during every action (section 7). Measure speeds over ~0.25 s windows (single frames give fake
   spikes).
3. Trap: `local n, c = 0, RS.RenderStepped:Connect(function() n += 1 end)`: the closure can't see `n` ("arithmetic on
   nil"). Declare `n` first.
4. Errors through `LogService:GetLogHistory()` by script name; ignore plugins (UIE_tools, TwitterCodes, UIBlox). FPS
   with all models on the map (target ~60).
5. Stop Play. Summary: what was done, where CONFIG/ACTIONS live, where the ServerStorage copies are, the floating-test
   result.

## [Dimensions] How this fits this project
- Studio playtests save to the REAL DataStore: never grant cash or weapons to test (CLAUDE.md).
- This game's mobs are Minecraft-style rigs from the code generator in `Dimensions_handoff/mcpack`, posed by
  `MobPoses`/`MobAnimator` and run by the server's MobAI. A stud model shown as a mob must plug into that pipeline (or a
  rig MobAI can drive); the standalone `NameAnim` LocalScript approach above is for display models (lobby, cutscenes,
  showcases) unless the developer says otherwise.
- Put static display models in `Workspace.Map` only if they never move (RenderDistance parks them); animated ones stay
  outside it.
- Every lesson the developer teaches about modelling goes into `.ai/modeling/` notes and memory as it happens.
