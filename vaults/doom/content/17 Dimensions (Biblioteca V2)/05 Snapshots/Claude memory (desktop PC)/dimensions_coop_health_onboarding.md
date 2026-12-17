---
name: dimensions-coop-health-onboarding
description: 2026-10-11..13 build of the player health bar, co-op polish (party HUD, cash bonus, guest checkpoint, revive hint), the first-run guide, and a phone HUD pass - where each lives and what is still untested
metadata:
  type: project
---
The user asked me to "add everything" I suggested.

- **Health bar:** UI/HealthHUD sits above the cash on desktop and under the cash in the top-right on touch. It beats with HurtFX's heartbeat and has a blue tint plus timer band while the shield perk is up.
- **Co-op:**
  - PartyService.GetCashMultiplier gives +10% per extra party member, max +30%. It is applied once in MobKillRewards and published as the PartyCashBonus attribute.
  - WaveManager's serverCheckpoint ignores guests (they follow the host), and a guest keeps their own checkpoint if it's further.
  - UI/PartyHUD shows the party list top-left plus over-head bars.
  - DownedHUD has a HOLD E TO REVIVE hint with a fill, plus revived callouts. DownedService sets the RevivingBy / ReviveDoneAt attributes.
- **First-run guide:** UI/Onboarding plus Progress/OnboardingService and ReplicatedStorage/Progress/OnboardingConfig, with an Onboarding field in ProfileSchema. It has 7 steps and pays $500 once through CoinBurst. Veterans are auto-marked done. To test in Studio, set the ServerScriptService attribute DevOnboarding=true (the run is never saved and never pays).
- **Phone pass (touch-only edits):** HUDController rail tap size and ammo lift, SprintIndicator, PerkHUD, ComboBank / KillFeedback (meter mirrored left of the crosshair), StreakFX, WaveModifierHUD, ChallengeHUD (card top-left on touch), PartyHUD, DownedHUD. The agent died before its final simulator re-check, so the phone layout is only partly verified.
- **Still needs real tests:** a 2-player co-op test, a real-phone or Play-emulator check, and a Play run of the guide.

Subagents hit the session limit twice and the weekly limit once during this build. Run them one at a time, using the Studio lock dir scratchpad/studio.lock.d. A dead agent leaves its lock and preview objects behind, so always sweep Studio afterwards.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_plot_invites|dimensions-plot-invites]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_hit_feedback|dimensions-hit-feedback]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_script_sync_conflict_dialog|project-script-sync-conflict-dialog]].
- **Finished 2026-10-13:**
  - On desktop the cash now sits ABOVE the health bar (user request). HUDController lifts the cash by HEALTH_H (46 design px) from its saved DeskPosition, and HealthHUD always sits under the cash.
  - Phones: PartyHUD has a COMPACT mode (avatar + slim bar + a state tag on the avatar, a narrow left column) so it clears the mirrored combo meter, bank and Overdrive timer. PerkHUD on touch keeps its chips below the HealthHUD canvas.
  - The mobile harness (scratchpad/mobile: restart.lua / sweep.lua, served on :8754, modules from disk on :8752) printed a clean overlap report for the A06 and iPhone 17 Pro. Two leftovers are known and accepted: the challenge card covers the modifier chip on phones on purpose, and the FRAG label (8px) and "+18 COMING" (9px) are small.
- **Incident:** a dead agent's harness had disabled every StarterGui.UI ScreenGui (tagged __MPDisabled), so every Play session had NO HUD until I re-enabled them. After any agent dies mid-preview, check StarterGui.UI ScreenGui Enabled states and attributes starting with "__", plus RS.WaveHUD / Workspace.KillCoins / Lighting.DownedTint / SoundService.
