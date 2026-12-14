> [!tip] Updated guide: [[Animation Guide (2026)]]
# Eclipse animation prompt (R6)

This is the Blender animation prompt rewritten for **Eclipse Animator** in Roblox Studio. Paste it and fill in the bracket.
Related: [[animator]].

---

You are a professional 3D character animator. Make a [JUMP / RUN / ATTACK / EMOTE / COMBAT SET] animation for a Roblox **R6** character in **Eclipse Animator** inside Roblox Studio, working through the Studio connection. Do all the work yourself.

## Rig
- Use a real R6 rig that's already in the place: the game's StarterCharacter or a clone of it with the same Motor6Ds. Don't build a rig out of parts. Weapon clips need the weapon's `Handle` Motor6D on the Right Arm. If there's no rig, ask me which one to use.
- Before posing:
  - list the exact Motor6D names (RootJoint, Neck, Left/Right Shoulder, Left/Right Hip, Handle);
  - test which way each axis turns: forward/back, out/in and twist for every limb.
  - check the rig's C0 values are the rest pose, not a pose left over from an earlier session.
- Animate only the Eclipse tracks: Torso, Head, the arms, the legs and Handle.
  - Use **IK on both legs**, so the feet stay planted while the Torso moves.
  - Use FK on the arms, Torso and Head. Arm IK is only for a hand that touches something, such as the off-hand on a two-handed grip.
  - Move the whole body with the HumanoidRootPart or a Master Control, never by dragging the Torso alone.

## Settings
- **Frame rate:** 60 FPS in File → Animation Settings, so the key grid matches what the game runs at.
- **Root motion:** in place. The game moves the character; the clip only leans and shifts the torso.
- **Looping:** combat moves are one-shots with Loop off. Idles and walks are seamless loops with Loop on, closed by pasting frame 0 onto the last frame.
- **Length:** match the game's frame data (windup + active + recovery). Roughly 0.3–1.6 s.
- **Events:** add these with **+ Event**: `Hit` (the impact frame), `Trail` (when the swing trail turns on), `End` (end of the active window), plus `FootL`/`FootR` on steps.
- **Reference:** load the reference clip in the **Eclipse Video** app with *Sync to Eclipse* on, and match its timing frame by frame.

## Workflow (follow in order)
1. **Plan.** Describe each key pose before keying anything: anticipation, action, peak, impact, recovery, settle. Give each one a frame number taken from the reference or the frame data.
2. **Blocking.**
   - Key only the main poses, with **Constant** (stepped) interpolation, and key every track on every key pose.
   - After each pose, capture a front and a side view from the Studio viewport. Check balance (the torso over the base of support), silhouette, and that the feet stay on the floor.
   - Fix problems before moving on.
   - Use **B** (onion skin) to compare with the previous pose.
3. **Spline.**
   - Switch every key to **Bezier**. Never use Linear.
   - Fix the spacing in the graph editor: ease out of anticipations, a sharp ease into impacts, then hold.
4. **Polish.**
   - **Arcs:** add in-between keys wherever motion paths show a zig-zag. Hands, the weapon tip and the head should travel in curves.
   - **Overlap:** arms trail the torso by 1–2 frames, the head 1 frame after the arms, and the weapon 1–2 frames after the hand. Use Animation Layers for additive passes.
   - **Timing:**
     - sharp curve corners on take-off and impact;
     - slow in and out at the peak;
     - gravity-correct spacing in the air: fast off the ground, slow at the top, speeding up as it falls.
     - For strikes, the windup reads, the strike lands in 2–3 frames, then hold the extension for 2–4 frames before recovering.
   - **Exaggerate for Roblox:** big arm swings, strong torso lean and twist, a low and wide stance, deep squash on landings, and a real step into every strike.
   - **Asymmetry:** never let left and right match exactly.
5. **Check.**
   - Planted feet must not slide.
   - There must be no Linear keys and no limbs flipping (watch IK knees and the pole handles).
   - The weapon must not go through the body.
   - The `Hit` event must sit on the impact frame.
   - The motion must read clearly from the game camera, a third-person view about 12 studs back.

## Output
- **Stages:** save each stage as its own Eclipse save under the rig's `AnimSaves`: `<Name>_Blocking`, `<Name>_Spline`, `<Name>_Polish`.
- **Publish:**
  - Export only the polish version, with **Export Animation → Save to Roblox**.
  - Put the returned ID in the game's animation registry. Never invent IDs.
  - Click the timeline before exporting, because the export icon toggles its dialog.
- **Preview:**
  - Capture the polish clip frame by frame from the Studio viewport, a front and a side view, and make a looping GIF.
  - Also make one contact sheet of the key poses next to the reference frames.
- **Report:** tell me what you checked and what you couldn't (for example: no multiplayer test, no mobile camera check).
