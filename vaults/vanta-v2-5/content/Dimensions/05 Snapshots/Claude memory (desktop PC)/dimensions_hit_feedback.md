---
name: dimensions-hit-feedback
description: Dimensions "you got hit" feedback (2026-10-11), style A "classic FPS" picked by the user; HurtFX + DamagePlayer's `from` + HurtRemotes
metadata:
  type: project
---

The user felt there was no indicator when you get hit. They picked option A, "classic FPS", from a 3-way picker on 2026-10-11.

- **Server:** `DamageService.DamagePlayer(player, amount, reason, from: Vector3?)` fires `Combat.HurtRemotes.Hurt` (applied, from) to the hit player.
  - All 6 callers pass a source: MobAI x2, BossPursuit and DragonFlight pass the mob root; the Boomer burst passes its position; fireballs pass a point 30 studs back along their path.
- **Client:** `StarterPlayerScripts/UI/HurtFX` (rewritten).
  - A red vignette image (rbxassetid://81358203487531) flashes, scaled by the damage fraction.
  - A red arc wedge (rbxassetid://136883640368353) around the crosshair, radius 92px, points at `from` and re-aims every frame as you turn. It holds 0.45 s and fades 0.7 s; hits within 28° merge.
  - A camera kick: pitch up plus roll toward the hit side, as delta-on-camera at RenderPriority Camera+5 (the PlateFX shake pattern).
  - A punchy hit sound (DeathFX "Hit" 9125402169).
  - The low-health deep-red vignette pulse plus heartbeat under 30% is kept.
  - Reduced Motion drops the kick.
- **Health bar:** none existed when this was built, so the promised "health bar flash" was skipped and the user was told. UI/HealthHUD was added soon after (2026-10-11..13, see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_coop_health_onboarding|dimensions-coop-health-onboarding]]); it beats with HurtFX's heartbeat.
- **Verification:** compiles in Edit; not yet felt in Play.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_show_visual_options|dimensions-show-visual-options]].
