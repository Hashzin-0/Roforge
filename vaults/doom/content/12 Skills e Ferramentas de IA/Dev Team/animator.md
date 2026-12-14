---
tags: [dev-team, role, animation, eclipse]
skill: animator
updated: 2026-10-19
---
# animator

Back to [[Dev Team]] · works with [[vfx-audio-artist]] · [[game-designer]] · [[luau-engineer]]

**Owns how things move:** the craft (poses, timing, weight) and the plumbing (tracks, blends, states, IK, markers). Vanta animates in **Eclipse Animator**.

Skill files:
- [[animator Skill|SKILL]]
- [[eclipse-animator]] (Eclipse manual)
- [[animation-craft]] (principles, timing, learning path)
- [[animation-tech]] (blending, locomotion, IK, motion matching)
- [[roblox-animation-api]] (engine)

## What was studied (2026-10-19)
- **Eclipse:**
  - Official tutorial by the Eclipse team: full transcript read.
  - Nisky's Beginner's Guide, Dovy's feature tour, the Spectre and LilleBill0 walk cycles, and ItzVexo's full guide: all transcripts read.
  - The eclipse-blender and eclipse-video GitHub source.
  - Unofficial guide sites, which were found to be SEO/fan sites and used only where they agreed with the videos.
- **Craft:**
  - New Frame Plus on anticipation in games.
  - Inner Chaos Games on attack animations.
  - Sir Wade Neistadt on the animation-layers workflow and on animating heavy weight.
  - Devgrams on Roblox M1 tips.
  - Video list: Alan Becker's 12 principles and walk cycles, Dan Root, owenferny, *Game Anim* by Jonathan Cooper.
- **Tech:**
  - Roblox Creator Docs: Animator, AnimationTrack, the priority enum, the **Animation Graph Editor**, IKControl, AnimationConstraint.
  - Unreal docs: blend spaces, sync groups, distance matching, pose warping, motion matching.
  - Daniel Holden: two-joint IK, springs, dead blending, code- vs data-driven displacement, the motion-matching repo.
  - GDC talks: Bollo on inertialization, Clavet and Zadziuk on motion matching.

## Key lessons
1. **Eclipse keys:**
   - V key, X delete, J retime, M split.
   - T switches the gizmo; Y toggles local/global. G and R grab and rotate Blender-style (add X/Y/Z to lock an axis).
   - B onion skin. Ctrl+B camera view.
   - Shift+C / Shift+V copy and paste keys (Ctrl+C can paste the Explorer clipboard instead).
   - **Edit → Paste Flipped** mirrors a pose.
2. **Legs on IK, arms on FK** by default. The IK switch is keyed, so it takes effect from the frame where you turn it on. **P** (unparent) mid-animation is how you throw a weapon or tear off a limb.
3. **Block in Constant, spline in Bezier.** Keep the stepped pass on a base layer and spline on a duplicate layer (Sir Wade).
4. **Player attacks:** 4–8 frames of startup and a 4–8 frame strike, then 3–6 frames of hit-stop on both characters. Weight goes into the recovery, not the windup.
5. **Enemy telegraph** must be at least player reaction time plus a buffer. Each attack should be visually distinct (the Sekiro rule).
6. **Weight** = show the object's resistance first (a struggle or delay), then the character's strength (how fast they overcome it, wider spacing). Drag sells weight.
7. **Roblox blends per joint by priority.** Key only the joints a move owns: an upper-body attack at Action priority lets the run show through on the legs.
8. **Combat timing comes from markers** (`GetMarkerReachedSignal`), never `task.wait`. The server still validates hits.
9. **Roblox now has an official Animation Graph Editor:** Blend1D/2D with PhaseSync, state machines, one-shots, masks, additive nodes, and `SetParameter` that replicates.
10. **R15 joints are AnimationConstraints now** (Avatar Joint Upgrade), so `IsA("Motor6D")` is false.
11. **Motion matching** (a feature vector of foot positions and velocities, hip velocity, and the future trajectory at +20/40/60 frames) is mostly overkill for Roblox. A blend space plus a state machine covers most games.

## Discoveries
Add new Eclipse findings here: keys, menus, bugs, workarounds.
- Some sources disagree on the split key: the official chapter list says M, the narration says N. Check Settings → Keybinds.
- In the Eclipse Video app, **PIN** only means "always on top". Timeline sync is the separate **Sync to Eclipse** checkbox.
- Blender add-on: needs Blender 4.2+, and lives in the N-panel → Eclipse tab → **Export Armature (.json)**. Rigs go from Studio to Blender as `.obj`.

## Open questions for Vanta 🟡
- Which project gets Eclipse animations first (TIDEBREAK R6 cutlass combat, or IdleOff)?
- Do you own the Eclipse Blender add-on and video app, or only the Studio plugin?
