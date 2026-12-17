# Eclipse Animator — working manual

Eclipse Animator is a Roblox Studio plugin for keyframe animation. Its creators are riftkuro (developer) and Seven (owner). It shipped on 2026-10-14 and has been paid (USD 19.99) since the launch giveaway ended. It ships with a companion **Rig Tools** plugin and has optional Blender and video companions.

Sources, in order of trust. The first is the only fully first-party source.
1. Official tutorial by just7 (Eclipse team): https://www.youtube.com/watch?v=kBKwmw2hcSk
2. Nisky, *Beginner's Guide (2026)*: https://www.youtube.com/watch?v=3pL2B30uU4c
3. Dovy, *Moon Animator 2 but better* (feature tour): https://www.youtube.com/watch?v=qjAIG9ZUsPY
4. Walk-cycle tutorials: Spectre https://www.youtube.com/watch?v=jgnj9Ul52jo and LilleBill0 https://www.youtube.com/watch?v=qzcQTBjgZ74
5. ItzVexo, *Full Guide*: https://www.youtube.com/watch?v=X0t-XwtU9UY

Other references:
- Store page: https://create.roblox.com/store/asset/86116556258301/Eclipse-Animator (publisher **@riftkuro**). Any other ID is a clone.
- Discord: https://discord.gg/eclipseanimator
- Companions: https://github.com/riftkuro/eclipse-blender and https://github.com/riftkuro/eclipse-video
- The `eclipseanimator.org`, `.dev` and `eclipseanimatorroblox.wiki` sites are unofficial fan or SEO sites. `.dev` is the most careful of them.

> Keys are rebindable and the plugin changes fast. When a key below does nothing, check **Settings → Keybinds** in Eclipse. Where sources disagree, both versions are noted below.

## Contents
1. Setup and getting a rig
2. Interface map
3. Keymap
4. Posing: gizmos, axes and bones
5. Keyframes and timing
6. Track buttons: IK/FK, parenting, inherited rotation
7. Curves: interpolation, easing and the graph editor
8. Camera and cinematics
9. Utilities: onion skin, motion paths, dynamic parenter, layers, pivot, library, annotate, live sessions
10. Animation events
11. Physics: bone dynamics, ragdoll, object physics
12. Blender and video companions
13. Export, then using it in a game
14. Known issues and gotchas
15. Recipes: walk cycle, run cycle, attack, weapon throw, cutscene

---

## 1. Setup and getting a rig
- Install from the Creator Store (Get / Buy). Then open **Plugins → Eclipse Animator**. **Rig Tools** sits next to it.
- **Rig Tools → Rigs tab:** type a username, or pick a template. Choose **R6** or **R15**, then spawn. Most Roblox combat games use R6.
- **Rig Tools → Accessories tab:** paste a full marketplace URL (no need to copy the ID). Select the rig and click **Insert**. The accessory is parented to the rig automatically.
- **Weapons and tools:**
  - You don't need a Model, a PrimaryPart or welds inside the tool.
  - Weld only arm↔tool: Alt-click the Right Arm, Ctrl-click the tool, keep **Animatable joint** on, then **Bind in place**.
  - This creates a Motor6D-style joint that Eclipse can key.
- **Start a project:** select the rig in the viewport or the Explorer, open Eclipse, then **New Animation** (the official video calls it **New Blend Project**).
  - Before starting, you can import an existing animation onto the selected rig. Roblox emotes and the avatar shop work.
- **Add more objects** (props, other rigs, a house, a camera target):
  - Press **1** for selection mode, or select the object in the Explorer.
  - Then click **+ / Add object**.
  - Whole models can be added and animated.
- **Custom rigs:** creatures and vehicles work when they are jointed with Motor6Ds. You can also import a Blender armature (§12).

## 2. Interface map
- **Home tab:** Projects (saved projects), Animations, Template rigs, New Animation, and New Blend Project.
- **Timeline:** one track per joint (Torso, Head, Left/Right Arm, Left/Right Leg for R6). Each track row has small buttons: graph, **IR**, **P**, **FK/IK** (§6).
  - **Ctrl+H** hides or unhides the timeline.
  - Drag a window's corners to resize it.
- **Menus:**
  - **File:** Animation Settings, which sets per-animation FPS and length.
  - **Edit:** copy, paste, and Paste Flipped.
  - **Item:** Add Camera, Add Folder, and Add Effects (Subtitles, Vignette, Letterbox, Camera Shake, Screen Cover).
  - **Rig:** Master Control, Edit Pivot, Add Armature → Import JSON, Bone Dynamics, Physics → Ragdoll / Objects.
  - **View:** Dynamic Parenter, Animation Layers, Image Previewer.
- **Toolbar buttons:** loop toggle, live recording (auto-key), dock, Save Project, Export Animation, Close Animation, Library, Annotate (pencil), Camera Preview / viewport, Live Session.
- **Settings:**
  - **Preferences** has a search box. Useful entries:
    - `bone`: Full bone vs Handle bones. Handle bones are easier to click.
    - `pole`: hides the IK pole handles.
    - `rotation`: default rotation mode. Euler XYZ gives readable curves.
    - `fps`: the default FPS.
    - `gif`: background animation quality.
    - Transform channels.
  - **Customization:** themes and GIF backgrounds.
  - **Keybinds**.
- **Viewport extras:** green-screen toggle for clean captures, grid settings, onion-skin settings, and face controls. On rigs with dynamic heads, click the eyes or mouth to key them.

## 3. Keymap (default)
| Key | Action |
|---|---|
| **V** | Insert keyframe on the selected part(s) |
| **X** | Delete the selected keyframes. If that fails, double-click the key and choose Delete |
| **J** (timeline) | Scale ("squeeze/stretch") the selected keys' timing by moving the mouse |
| **J** (viewport) | Uniform-scale the selected part |
| **M** | Split keyframes. The official chapter list says M, the narration says N |
| **Double-click key** | Key settings: Values, interpolation, easing, delete |
| **U** / **P** | Reset the selected part's **rotation** (U) or **position** (P) to rest |
| **T** | Cycle gizmo: rotate rings ↔ move arrows |
| **Shift+T** | Scale gizmo |
| **D** | Toggle move/rotate, Moon Animator style |
| **Y** | Global ↔ local axis |
| **G** | Blender-style grab. **G then X/Y/Z** locks the axis |
| **R** | Blender-style free rotate ("Phobos rotation"). **R then X/Y/Z** locks the axis. On a camera, R scales FOV |
| Rotate-gizmo centre | Trackball rotation |
| **B** | Onion skin on the selected limb |
| **Space** | Play / stop |
| **Ctrl+Z** | Undo |
| **Shift+C / Shift+V** | Copy / paste keyframes. Ctrl+C/V also works but can paste whatever is on the Explorer clipboard |
| **Right-drag** on the timeline | Box-select keys |
| **Ctrl+B** | Enter / leave camera view |
| **L** | Camera composition grid |
| **Ctrl+H** | Hide / show the timeline |
| **1** | Selection mode, for picking objects to add |

## 4. Posing
- Click a bone, then rotate with **R** (or the rings after **T**). Move with **G** or the arrows.
  - On rotate rings, **blue** turns the limb forward/back (pitch) and **green** gives a small vertical lift. Colours follow the gizmo axes.
- Use **Y** to switch to local axis. Local is almost always what you want for limbs.
- **Pose a whole rig:** select the root or HumanoidRootPart, or add **Rig → Master Control** to get a root controller. Then **G** moves the whole body. Moving the Torso alone bends the joints instead.
- **Edit Pivot** (Rig → Edit Pivot): select the limb, place the pivot, then **Finish**. Use it for a sword that should rotate around its grip, or a door hinge.
- **Paste Flipped** (Edit menu) mirrors the copied pose left↔right. This is the fastest way to make the second half of a cycle.
  - Early builds sometimes flipped the whole body. Check the result, and re-key the Torso by hand if it is wrong.
- **Auto-smoothing:** Eclipse interpolates smoothly by default.

## 5. Keyframes and timing
- **Live recording** (toolbar toggle) = auto-key. While it's on, moving a part creates a key at the playhead. Keep it on while blocking.
  - With it off, moves are temporary and are lost when the playhead moves.
- **FPS:** the default is **24**. Set it in Preferences (the default) or in **File → Animation Settings** (this animation only).
  - Use **60** for game animations that need smooth playback at Roblox's frame rate. Use **24/30** for "on twos" stylised work.
  - Roblox resamples on export anyway, so FPS here is mostly about your key grid.
  - Animation Settings also sets the **length**.
- **Loop toggle:** turn it on for cycles (idle, walk, run) and off for one-shots.
- **Disable keyframe:** mutes a key without deleting it. Use it to test "what if this key wasn't here".
- **Retiming:** select keys and press **J** to scale their spacing. Drag keys to slide them.
- **Copying blocks:** right-drag to select keys, Ctrl/Shift+C, move the playhead, then paste.
  - Close every cycle by pasting the frame-0 keys at the last frame.
- **Key every track on contact poses.** Double-click a track at the frame, or select the part and press V. Every limb should then have a key, so later keys can't "drift" an untouched limb.

## 6. Track buttons
- **FK / IK** (per limb):
  - Click it to switch that limb to IK. The switch is keyed: it takes effect from the frame where you turn it on.
  - IK lets you move the Torso while the feet stay planted.
  - **Default setup:** IK on Left Leg + Right Leg, FK on the arms and torso. Add arm IK only for hands that touch something (a ledge, a two-handed weapon, a wall).
  - Pole handles show by default. Hide them in Preferences → `pole`. Use them to aim the knee or elbow when it flips.
- **P** (parent toggle / "unparented keyframe"):
  - Detaches the joint from its parent from that frame on.
  - The limb or weapon then moves in world space and no longer follows the body.
  - Uses: throwing a weapon, dropping an item, tearing off a limb, a head roll, catching an object.
  - Keep the joint parented for the first part of the move and unparent at the release frame.
  - A key sitting right before the toggle can make it look like it didn't work.
- **IR** (Inherited Rotation, on the Head):
  - When it's on, the head keeps its world orientation while the body rotates. The eyes stay on the target.
  - Turn it off for the default FK behaviour.

## 7. Curves
- Double-click a key to set **Interpolation**:
  - **Constant:** stepped. Use it for blocking, and for Spider-Verse-style choppy animation.
  - **Linear**.
  - **Bezier:** the default smooth curve.
- **Easing styles** (Exponential and the other Roblox-style easings) shape the whole move in one go. They're simpler than the graph editor, but give less control.
- **Graph editor:** open it with the graph icon, or select a key → **Show Graph Editor**.
  - It gives per-channel curves with handles.
  - It supports **modifiers: cycles** (repeat a curve, for loops) and **noise** (handheld camera shake, idle jitter).
  - Set the default rotation mode to **Euler XYZ**. Quaternion curves are hard to read.
- **Workflow:**
  1. Block in **Constant**.
  2. Switch to **Bezier**.
  3. Fix the spacing in the graph editor: ease-out of anticipations, sharp ease-in to impacts, then hold.

## 8. Camera and cinematics
- **Add a camera:** Item → Add Camera.
  - **Ctrl+B** looks through it.
  - The **Camera Preview / viewport** window shows the camera's view live while you pose in the main view. It can be docked.
  - **L** shows the composition grid.
- **Moving the camera:** select it and key its CFrame. Grab the pink dot on its back to move it.
- **FOV:** key the FOV, then double-click → Values. You can also drag the pink balls or press R. **60–70** reads naturally. Go wide (80–90) for speed, narrow (30–40) for drama.
- **Camera Target:** key the target, then double-click → Values → **Tracking → enable**. The camera then aims at the target.
- **Attach to Part:** a key that rides the camera on a moving part (a vehicle or a boss).
- **Effects** (Item → Add Effects, each one a timeline item):
  - **Subtitles:** caption, speaker name and image. Simple or advanced position, style, enter motion (e.g. typewriter), exit motion, presets.
  - **Vignette**.
  - **Letterbox:** needs a camera. Solid style, positions adjustable.
  - **Camera Shake:** needs a camera.
  - **Screen Cover:** fades and flashes.
- Use Item → Add Folder to keep large scenes tidy. Name every object.

## 9. Utilities
- **Onion skin:** press **B** with a limb selected. Use it to check spacing and arcs.
- **Motion paths:** a per-limb button. Use them to check **arcs**: hands and the head should travel in curves, never in zig-zags.
- **Dynamic Parenter** (View): pick a parent (e.g. Right Arm) and a child (e.g. a wand), then **Parent**. You can switch parents over time, for example a hand-off between hands, or picking something up from a table.
- **Animation Layers** (View): add a layer and animate on top. Use it for additive breathing, lean or recoil passes without touching the base keys.
  - No source documents the blend mode (override vs additive) or the weights. Test on a copy.
- **Library:** saves **poses**, **animations**, **faces** and **sounds** across projects. Select the rig, then **Save**. Double-click an entry to apply it.
  - Build a pose library: guard, contact L/R, passing, hit-react, KO.
- **Annotate** (pencil):
  1. Select the limb and draw a path in the viewport.
  2. Click **Apply Path** to make keys follow it.
  - The drawing may only show after you move the camera.
- **Image Previewer** (View): pins a reference image.
- **Live Sessions:** collaborate with someone in the same Team Create place. **Start** or **Find**, then **Follow** (spectate) or **Sync** (co-animate).
- **Library and Save Project** keep editable data. **Export** is separate (§13).

## 10. Animation events
Click **+** on the events row. The event types are:
- **Event:** a normal named marker. Read it in game with `track:GetMarkerReachedSignal("Name")`.
- **VFX:** emits, enables or disables emitters in the preview.
- **Subtitles**.
- **Begin:** runs code when the playhead passes, in the editor.
- **Sound:** plays a sound when the playhead passes.

For game animations, put a named **Event** on the frames that matter, for example `Hit`, `FootL`, `FootR`, `Release`, `CancelOpen` and `End`. The server or client script listens for those names instead of using hard-coded `task.wait` timings.

## 11. Physics (simulate, then bake to keys)
- **Bone Dynamics** (Rig → Bone Dynamics): add the chain (hair, cape, tail), **Simulate**, then **Bake**.
- **Ragdoll** (Rig → Physics → Ragdoll): select the rig, **Add Selected**, **Simulate**, then **Bake**.
- **Object physics** (Rig → Physics → Objects): select the part, **Add Selected**, **Simulate**, then bake the keys.
  - Turn off everything except **Keep Motion**, so the simulation continues the velocity of your last keys.
  - Animate a few keys in the direction you want before simulating. The result is much smoother.
  - Anything jointed to the object gets simulated too. Add ragdoll and object physics separately when you need both.
- Physics works best at the **end** of a move: a throw, a knockback, a death.
- Everything bakes to ordinary keys, so the exported animation needs no runtime physics.

## 12. Companions (checked against the GitHub source, Oct 2026)

### Eclipse Blender add-on
github.com/riftkuro/eclipse-blender, v1.5.15, needs **Blender 4.2+**.
- **Install:**
  1. Download `Eclipse-Blender-x.y.z.zip` from Releases.
  2. In Blender: Edit → Preferences → Add-ons → ▾ → **Install from Disk** → the zip. Enable it, and restart Blender on older versions.
  3. Update the Studio plugin at the same time, because the two versions are paired.
- **Where it lives:** 3D View → **Sidebar (N) → Eclipse** tab, which has two panels.
- **Blender → Studio (rig):**
  1. Select the armature.
  2. In the **Eclipse Armature** panel, click **Export Armature (.json)**. Set *Studs per Unit* first (default 1.0).
  3. In Studio, inside an open Eclipse file: **Rig → Add Armature → Import JSON**. This menu path comes from the official video, not the repo.
  - The export always uses the rest pose.
  - It carries IK settings, constraints, B-bones, Spline IK, shape-key drivers and bone collections.
  - Custom bone shapes over 1,200 triangles are simplified.
  - Hidden meshes are ignored.
  - Absolute shape keys must be converted to relative first.
- **Live link:**
  1. Click **Start Server** in the Blender Eclipse panel.
  2. In Studio, inside an open Eclipse file, click *Blender Import*. The panel shows the direction (Blender → Eclipse or Eclipse → Blender) and Live or Paused.
  3. **Send Animation to Eclipse** samples the paired rigs and cameras at the Eclipse file's FPS.
  - Animation sent from Studio goes onto your paired rig as a new Action.
- **Studio → Blender (rig):** **Import Rig (.obj)** brings in the geometry, bone hierarchy and materials. Keep the OBJ, MTL and images together.
- **Camera rig:** **Add Camera Rig** brings in an "Eclipse Camera Rig" with scale-driven FOV. Pair it with the Eclipse camera so the shot can go both ways.
- **When to use it:** heavy polish, mocap cleanup, NLA or graph work in Blender, then send the result back into Eclipse for export.

### Eclipse Video app
github.com/riftkuro/eclipse-video, v1.7.12. A desktop app for Windows (installer) and Mac (arm64 or intel zip).
- **Setup:** drop in an mp4, mov, mkv or webm file.
- **Sync to Eclipse** (checkbox, on by default): the video follows the Eclipse timeline while the plugin is connected, including position, play state, loop and end time. It corrects drift above 500 ms.
- **PIN** only keeps the window on top of other windows.
- **Settings:** Delay (ms) and Speed (0.25–4×).
- **Keys:** Space play/pause, M mute, ←/→ one frame, Ctrl+= / Ctrl+- zoom.
- **Connection:** it talks to the plugin on localhost port 49185.
- **Use it for:** rotoscoping timing from live-action or anime reference. Match the key poses first, then exaggerate them.

## 13. Export and use in a game
- **Save Project:** keeps an editable Eclipse project. **Export Animation → Save to Roblox:** uploads a normal Animation asset and gives you an ID.
- Upload under the **owner of the experience** (your account, or the group if the game is group-owned). Animations owned by someone else won't play in your place.
- Playing it in game:
  ```lua
  local animator = humanoid:FindFirstChildOfClass("Animator")
  local anim = Instance.new("Animation")
  anim.AnimationId = "rbxassetid://<id>"
  local track = animator:LoadAnimation(anim)
  track.Priority = Enum.AnimationPriority.Action
  track:Play(0.1)  -- fade-in seconds
  track:GetMarkerReachedSignal("Hit"):Connect(onHit)
  ```
  Never invent IDs: use the ID the export dialog gave you.
- The camera, subtitles and effects are editor-side cinematic data. For an in-game cutscene, export the rig animation and rebuild the camera with your own cutscene script. Some sources mention a module exporter for scripted sequences; check the export menu.

## 14. Known issues and gotchas (Oct 2026 builds)
- **Performance:** big scenes lag on low-end PCs (one reviewer rated lag 5/10). Hide unused rigs and close the camera preview when you don't need it.
- **Ctrl+C/V** can paste the Explorer clipboard. Use **Shift+C/V** for keys.
- **Paste Flipped** has been buggy. Check the Torso after using it.
- **Preference changes:** don't turn on **Transform channels** on an existing animation, because it can corrupt it. Change it only before starting.
- **Keys you can't delete:** double-click → Delete.
- **Shortcuts are context-dependent:** R is rotate on parts and FOV on a camera; J is scale-time on keys and scale-size on parts. Click the right panel first.
- **Plugin missing after buying:** restart Studio, check you're on the same account, and check that the plugin isn't disabled in Manage Plugins.
- **IK seems to do nothing:** the switch is keyed. Make sure the playhead is past the frame where IK was enabled.

## 15. Recipes

### R6 walk cycle (60 fps, 60-frame loop ≈ 1 s; two steps)
| Frame | Pose |
|---|---|
| 0 | **Contact A:** torso pitched slightly forward. Left arm forward, right arm back. Right leg forward, foot lifted slightly (blue ring up, green down a touch). Left leg back. Key **every** track. |
| 30 | **Contact B:** box-select frame 0, copy, then **Paste Flipped**. |
| 15 | **Passing A:** the swing leg lifts (up and forward), the torso rises slightly (the *up* of the bob). |
| 45 | **Passing B:** the same as 15 on the other leg. Copy the torso key from 15. |
| 60 | Paste the frame-0 keys to close the loop. Turn Loop on. |

- Optional down pose: lowest torso, about 4 frames after contact (frames 4 and 34). This gives weight.
- **Polish:**
  - Offset the arms 1–2 frames behind the legs (overlap).
  - Add a slight torso twist opposite to the hips.
  - Head counter-bob, with IR on.
  - Check the hand arcs with motion paths.
- To make a longer clip, copy 0–60 to 60–120.

### Run cycle (60 fps, about 36–40 frames per loop)
- Stronger forward lean (about 15–20°). Arms bent and pumping. A **flight** phase where neither foot touches.
- Poses: contact, down (deepest, about 3 frames later), passing, up/flight. Then mirror for the second half.

### Attack (one-shot, light hit; 60 fps)
| Phase | Frames | What happens |
|---|---|---|
| Anticipation | 0–8 | Wind back, ease-out |
| Strike | 8–12 | Very fast. A 1–2 frame smear is OK |
| Impact | 12 | Put the **`Hit`** event here |
| Hold / hit-stop | 12–16 | Moving hold, with slight drift |
| Recovery | 16–30 | Return to guard. Put **`CancelOpen`** about 20 so the next combo hit can interrupt |

- Turn Loop off. Use priority **Action** in game.

### Throwing a weapon
1. Animate the throw with the weapon bound to the hand.
2. On the release frame, toggle **P** (unparent) on the weapon track.
3. Key the flight, or use object physics with Keep Motion and bake.
4. Put an event at the release frame.

### Cutscene
1. Lay out the cameras (Ctrl+B to check each one) and the subtitles.
2. Use letterbox and a vignette for tone, and camera shake on impacts.
3. Export the rig animations for the game, and rebuild the cameras in script.
