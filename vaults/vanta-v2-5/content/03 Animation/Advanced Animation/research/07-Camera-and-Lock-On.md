---
title: Camera and lock-on
date: 2026-10-15
tags: [research, camera, lock-on]
---

# Camera and lock-on

## Facts

- **[Community]** There are 3 lock-on styles: **hard lock** (the camera and the character orient to the target; Souls games), **soft lock** (the character turns to nearby attackers) and **camera lock**. ([Critpoints: lock-on styles](https://critpoints.net/2015/05/24/what-is-your-ideal-form-of-lock-on-in-action-games/))
- **[Community]** UX analysis of Elden Ring's lock-on:
  - targets are weighted by **distance**, **whether they're in the camera view**, and a **frontal cone** (closer and in front wins);
  - on a lock, the camera **re-centres to the character's facing** and turns to the target, which is "a major part of how it feels".
  - Source: [UX Collective: improving Elden Ring's lock-on](https://uxdesign.cc/improving-elden-rings-lock-on-experience-3207035bea28).
- **[Community]** Known problems:
  - with several enemies, a hard lock hides attackers behind you;
  - lock-on can grab harmless targets;
  - the camera fights walls.
  - Mitigations: a lock icon, directional switching (stick or mouse flick), a temporary free look. ([Tropedia](https://tropedia.fandom.com/wiki/Camera_Lock-On), [TV Tropes](https://TVTropes.org/pmwiki/pmwiki.php/Main/CameraLockOn))
- **[Community]** Since Dark Souls II, an "auto lock-on" option switches to the next enemy after a kill.
- **[Official]** Roblox: custom cameras bind to `RenderStepped` / `BindToRenderStep` at the Camera priority. Our `SoulsCamera` does this at Camera+1. (Roblox camera docs; our script)

## Our game now

From [[Lock-On|Lock-on]] and `SoulsCamera`:
- Q toggles a hard lock, range 80, with a marker.
- Switching uses distance-based flick detection, tuned twice by the user.
- The camera aims at the target, with a pitch offset and smoothing; collision is a sphere cast.
- Running attacks keep the run direction while locked (Elden Ring behaviour) ✔.

| Feature | Ours | Elden Ring / recommended |
|---|---|---|
| Target choice | (see the Lock-on note) | distance + in view + frontal cone |
| Re-centre on lock | yes (LockOn.recenter) ✔ | ✔ |
| Auto-switch after a kill | not noted | **add** (an option, on by default) |
| Lock break | range 80 | also break on a long loss of line of sight *[Assumption]* |
| Hit feedback | shake at Camera+2 ✔ | ✔ |
| Several enemies | n/a yet | an off-screen threat indicator, or let the camera pull back when more than one enemy is aggro'd *[Assumption]* |

## What to do

- [ ] Auto-switch to the nearest valid target after a kill (a setting).
- [ ] Line-of-sight lock break (2 s without sight).
- [ ] With enemy AI: test the camera with 2–3 enemies, and pull the camera out a little when several are aggro'd.

Related: [[06-Enemy-Reactions-and-AI|06]], [[Lock-On|Lock-on]]
