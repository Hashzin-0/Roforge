---
name: intro-cutscene
description: "First-join intro cutscene (started 2026-11-10): Halo Infinite opening's most-replayed beats, player's avatar vs Mutant Warden in a new stud hangar, ~28 s, skippable"
metadata:
  node_type: memory
  type: project
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-11T12:34:21.378Z
---

The developer's picks (2026-11-10) for the intro cutscene, after rejecting invented concepts ("fuck those mock ideas"):
- Reference: Halo Infinite campaign opening (youtube pHJmfFFsYLs, 108 s). Use its **most replayed** stretch only
  (YouTube heatmap: ~17-56 s, peaks 39-42 s and 48-54 s): explosion cut-in, backlit hangar entrance, firing close-ups
  with muzzle light on the face, hits throwing sparks, advance past burning wrecks, look up, the brute's red smash that
  shatters the shield, thrown across the hangar, overwhelmed in red light.
- Length ~25-30 s. Plays on **first join**, always skippable.
- Hero: **the player's own avatar**. Brute: **Mutant Warden** (its MutantSlam QP2 effect). Set: **a new stud-style
  hangar** built for it. Ending (my proposal): the Warden throws the player through a rift into the lobby.
- The hero is the player's avatar exactly, except the **face**: expressive faces swapped per beat, from a face pack
  the developer is finding in the Toolbox (inspect it for scripts before use).
- While firing, the gun **climbs the rarities** (a step up every few shots, common to legendary, ending on a legendary).
- Original only: no Spartan/Atriox/ring/ship copied from Halo; same structure and camera language.
- Storyboard frames: scratchpad `halo/window_a.png`, `window_b.png` (1 frame/s, 17-56 s).

State 2026-11-10 (end of first build day): hangar built (Workspace.IntroHangar, copied to place-only
ReplicatedStorage.IntroAssets.Hangar/Warden/Zombie: re-copy after editing the hangar); UI/IntroCutscene plays the
whole 29 s rough cut in-game (avatar clone with AnimationConstraints swapped to Motor6Ds, Warden via
MobPoses "Mutant", camera via vendored CameraRig); IntroService + loading-screen handshake (IntroGo/IntroStarted/
IntroFinished) verified in Play with DevIntro. Edit preview: IntroCutscene.Debug.Hold(t) (Reload re-reads config).
Later the same day: reviewer-agent pass folded in (recut on gun swaps, POV reveal, frontal smash two-shot, shorter
floor beat, chase into the rift, DIMENSIONS title, Hybrid Horror score with its hit on the fists, rarity-tinted
fire, gold shatter x100, crate topple, rift spin, rim Highlight). Verified in Play end to end. KEY LESSON: the Studio
play client (and low-end players) barely draw local lights: an Edit-only judgement had it black in game, so the
look is ambient-led (IntroLookConfig) and every change must be judged in Play. Docs in CLAUDE.md + .ai/intro/README.md.
CORRECTION (same day, later): the black-in-game cause was Camera.Focus left on the lobby character (engine lights
around the focus), not low-quality lights; the cutscene now sets Focus every frame and in-game matches Edit. Any
pinned debug camera in Play must set Focus too. Faces done: AltiWyre's face pack (Toolbox), 8 presets in
IntroConfig.FaceTextures; author asks no profit use (told the developer). Master set now ServerStorage.IntroHangar.
Later (same day): gun-game climb (each kill upgrades; developer rejected on-screen gun names and the ring; wants
STARS = RetroKit.Art.Star burst), FISHBONES replaced the minigun (developer's pick), Shock face = #28 blank stare.
Animation subagent (2nd attempt; the 1st stalled when Studio closed): NO PHYSICS at the hangar (4000 studs out,
StreamingEnabled) so the ragdoll was removed; fall/grab/throw posed; slide added; developer's avatar is pure black,
face drawn on an unlit glow. Lessons in CLAUDE.md "Intro cutscene". Subagents: keep Studio calls short; one at a time.

**Why:** the roadmap's "intro cutscene in place of the loading screen"; see [[first-90-seconds]]: keep time to first kill short.
**How to apply:** show the shot list before building ([[options-before-building]]), build the hangar per studify, check
in Play with early before/after frames, keep SKIP instant.

2026-11-11: polish round done (moving camera through the fight, heroLook, 7 zombie variants in IntroAssets.Zombies,
lighting/smash washout fix, Terror face #84 at 16.5, second sound pass ~413 cues on IntroSFX/IntroClose/IntroScore).
Open: the developer's listen (a few stacks peak ~1.2), mock picks, re-record mocks with the new sound.

FACES RULE (developer, 2026-11-10, angry): no glow/ellipse/backing/tint behind or on the face ("the yellow circle in
the face ... looks too ugly"). Only the face decal itself, on every avatar, even if it barely shows on dark skin.
