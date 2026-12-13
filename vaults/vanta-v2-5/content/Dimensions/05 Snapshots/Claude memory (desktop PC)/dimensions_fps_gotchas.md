---
name: dimensions-fps-gotchas
description: "Non-obvious traps in Dimensions' ported IK FPS client - View_Toggle owns view-model LocalTransparencyModifier, the camera accumulates pitch/yaw, UIGradient offset axes"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-31T19:59:25.645Z
---

Learned 2026-09-25 while building thrown knives and melee VFX (StarterPlayerScripts/FPS/Melee_Animator, Melee_FX):

- **View_Toggle** (`StarterPlayer.StarterCharacterScripts.View_Model.View_Toggle`, lives only in the place, not in the synced files) rewrites `LocalTransparencyModifier` on the ENTIRE first-person view model every RenderStepped - which runs after BindToRenderStep callbacks. Anything hidden on the view model via LocalTransparencyModifier reappears the same frame. Hide view-model parts through their own `Transparency` (client-side write) instead.
- **The default camera keeps whatever pitch/yaw is written to `Camera.CFrame`** - it builds the next frame from the last look direction (Weapon_Movement's gun camera recoil deliberately relies on this: it integrates a small rotation each frame). A transient camera effect (shake, lean) must write only the per-frame CHANGE, or it drifts the player's aim. Roll does not carry over (the camera rebuilds upright), so roll is written whole each frame.
- **`UIGradient.Offset` is in the GuiObject's own unrotated axes**, not along `UIGradient.Rotation`. To sweep a reveal mask along a rotated gradient, tween Offset from `-dir` to `+dir` with `dir = (cos r, sin r)`; tweening X alone runs backwards or sideways.
- Common rarity's UI grey vanishes as an effect colour against bright sky; melee effects use a pale steel blue for Common (Melee_FX.RarityColor).
- **View-model scale:** the rig root sits at camera + (0, -2.5, 0.25) and its arms are 2 + 2 studs, so any pose that brings the grip closer than about 1.9 studs to the camera makes the forearm fill a quarter of the screen (the rest grip is about 2.05 away). Melee swing moves (2026-09-25 rewrite) are keyed as grip position + blade direction in CAMERA space, not joint angles. The user rejected the earlier two-pose wrist flick as "only swinging it a little bit". Moves now cross the whole screen, and the recovery drops below the screen edge so it never reads as a reverse swing.
- **Hotbar slots** (HotbarController) are Frames named after the weapon inside `PlayerGui...HotbarGui.Container`; HotbarGui ignores the GUI inset. To pin UI above a slot from another ScreenGui, use `slot.AbsolutePosition - myScreenGui.AbsolutePosition`. That is correct whichever insets each ScreenGui ignores.

- **Frame order on the view model (measured 2026-10-31):** every BindToRenderStep function runs first (even at Last + 200), THEN RenderStepped:Connect handlers, including VMH_Both's `Rig:PivotTo`. A property-changed signal on the rig root fires right after that move, so that's the place to follow the rig: a Last + 200 binding reads last frame's position and lags 0.22 studs at 3 deg/frame. Motor6D `C0` writes apply at once; `Transform` writes only reach the parts in the physics step, so what's drawn is the part's own `CFrame`, not C0 * Transform * C1^-1 of the current joint values (those lead by one animation step). TweenService steps after RenderStepped and before the frame is drawn, and aiming down sights is such a C0 tween. PreSimulation fires about 3.4 times per frame. A Model:PivotTo also moves anchored parts parented inside the rig, which can make a sync test pass by accident.

- **`Motor6D.Transform` garbles a rotation of EXACTLY 180° (measured 2026-10-31).** The CFrame maths is right; after the write the rotation has moved off its axis, up to 1.07 studs at 1 stud from the pivot. 179.9° and 180.1° are clean. A half-turn about one axis composed with any turn about a perpendicular axis is exactly 180° for every angle, so holding a half-roll while spinning stays on it the whole time. Stop a hair short (0.5° is invisible). To test: write to a spare `Instance.new("Motor6D")` and read back.
- **Putting a weapon away must not move the camera** (the owner's call, 2026-10-31): `FirstPersonSnap` only zooms back out for V or death. View_Toggle still sets Classic, so the zoom stays in and the mouse stays locked until they scroll.

How to apply: check these before adding any first-person visual that hides parts, moves the camera, or animates a gradient mask. Verified with the Edit-mode render harness in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]] and in live Play via [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]].
