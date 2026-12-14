---
name: juice-every-feature
description: "Every gameplay feature ships with satisfying visual + audio feedback (\"you want the user to do it again\"); check existing systems before proposing ideas"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-09T18:32:15.346Z
---

Any gameplay mechanic I add (a damage bonus, a kill beat, a combo step) must come with its own satisfying feedback,
both visual and audio, so players want to do it again. A rule with only a number change is unfinished.

**Why:** 2026-11-09, mid-build of five shooting upgrades: "also make the visual feedback good for it to, you need to
make everything feel satisfying, like you want the user to do it again". Also that day, three of the five ideas I
pitched (head pop, hit-stop, wave-clear slow-mo) already existed in `FPS/MobFX` / `UI/WaveMoments`, because I
suggested them before reading the code.

**How to apply:**
- Before pitching game-feel ideas, grep the existing feedback systems first: `FPS/MobFX` + `KillFXConfig`,
  `UI/KillFeedback`, `UI/StreakFX`, `UI/ComboBank`, `UI/WaveMoments`, `Progress/MasteryService`,
  `Combat/OverdriveService`, `GunAbilityService`. Pitch only what's missing.
- When building, give each mechanic a telegraph, a payoff and a sound. Example from that day: the last round in a
  magazine got a cyan ammo counter and "Last Round!", a cyan trail, heavy sparks, a deeper bang with a ping, and a
  big cyan damage number.
- Check every effect frozen in Studio (particle `TimeScale = 0`, Beams kept by cloning), not only in numbers.

Related: [[vfx-feedback]], [[first-90-seconds]].
