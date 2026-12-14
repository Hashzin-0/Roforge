---
name: dimensions-night-shift-2026-11-09
description: "The 2026-11-09 night shift: 15 workstreams built while the user slept (hearts, 999 hug + waves 11-20, Q abilities, store/passes, altar, NPC stands, HUD ticker, 2D guide, boss intros, 682 clips, weapon feel, admin events, tutorial, shine, kit looks); where the notes, captures and the picks page live"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-09T22:21:53.299Z
---

**The night shift of 2026-11-09.** The user left a long list and went to sleep. Each item became an Opus workstream
under the shared rules in `Downloads/Dimensions_handoff/tasks/night_2026-11-09/COMMON.md`; each has a `VAULT_NOTE.md`
in its folder. Everything was play-tested by the lead in Studio. The log is `_captures/LEAD_TESTS.md`, the bugs found
there are in `_captures/FOLLOWUPS.md`, and captures sit under `_captures/<workstream>/`.

- **Picks page:** https://claude.ai/artifact/Efp4gHN27tnbMbax5CedTP (artifact db). The user's picks and answers are in
  doc `picks/main` (`ArtifactData get collection "picks" doc_id "main"`): `choices` keyed by group id (hearts, hug,
  abilityChip, store, altar, captain, professor, hudRoll, hudTicker, hudTracker, guide, guideArt, intro096, introAcid,
  introCard, eventBanner, q_*) plus `notes`. The page's source is in the session scratchpad `morning/`
  (data.js + build.js + page.css + page.js).
- **Vault tracker:** `03 Roadmap/Night shift 2026-11-09.md`.
- **Defaults until the user picks:** each workstream's recommended option, set in its own config; every option has a
  Studio-only Dev switch, listed in its VAULT_NOTE.
- **Contracts that now hold:**
  - MaxHealth = 100 + 10 a level, capped at 300 (LevelService); nothing may assume 100.
  - `HugShield` while SCP-999 hugs (5% damage taken).
  - Abilities on Q (G = grenade).
  - The Quests/Mobs/Maps HUD tiles are hidden behind the `WalkUpStand` tag (`Stand` attribute); the spawn altar is
    the Maps stand.
  - Monetization switches are all off and ids nil.
- **Finished later that day** (see Final state below): the tutorial rework (slowed by a duplicate-agent mix-up), the
  Shine library and the kit's Looks. The new SCP-682 FBX had no mesh (a ripped skeleton), so the user's own 682 got new
  clips instead.
- See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_scp_model_swap|dimensions-scp-model-swap]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_coop_health_onboarding|dimensions-coop-health-onboarding]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_roadmap|project-dimensions-roadmap]].

**The developer's picks (2026-11-09 afternoon, pasted from the page; also in the vault note):**
- **Hearts:** A, spaced out more.
- **Ability chip:** A.
- **Altar:** C, redesigned as a library book stand, and it IS the spawn (the player spawns in front of it; tap, not hold).
- **Stalls:** Quest Captain A, Mob Professor A.
- **HUD:**
  - ROLL A (1.25x), ticker B;
  - tracker A, moved TOP RIGHT, empty until TRACK.
- **Guide:** Verity, Painted; blips less often.
- **Intros:** A/A/A, with short versions for later specials.
- **Event banner:** A.
- **Answers:**
  - Volcano buff raises MaxHealth; flat heals scale with MaxHealth.
  - Medium and Hard scale SCP attacks; no instant downs.
  - Q is OK; Booster Shot refuses at full; abilities work in the lobby.
  - Store: the user will change some prices; no damage cap; GLOW SKINS pass yes; keep INFINITE AMMO and CARRY
    EVERYTHING; cash later, with odds shown.
  - Trade stall later.
  - 682: ask Zackery to license the model; camera shoves on big stomps only.
  - Grenades keep bursting on contact.
  - Events only when started by hand; Dev Visit yes.
- **Applied by:** the workflows apply-picks and apply-picks-wave2, plus the HUD layout fixer.

**Final state (2026-11-09, 17:30):** every workstream is built and reviewed, the picks are applied, and all 207 changed
game files compile. The page is at version 7 with a green "Your picks, applied" section; its source is `afternoon.js` plus
`build.js` in the scratchpad `morning/` (rebuild with `node build.js`, publish the same `night-shift.html`). Plate 3 was
repaired with the user's OK. Server log at Play start: "Catalog OK - 29 offering(s), 0 with Roblox ids, 0 sellable".
- **Never seen in a playtest** (Studio's window was minimized at the end): the tracker at the top right after TRACK and
  ROLL at 1.25x, the GLOW SKINS card, the Dev Visit card (`DevVisitPreview "3/8"`), the tutorial's fixed Equip step
  (DevOnboarding + DevOwnAll, then clear DevOnboarding), Prof. Goo, the altar's tap, the Volcano rim and the scaled
  heals.
- **The user's to-dos:**
  - save the place (Ctrl+S plus File > Save to File), then update Studio (0.745 won't reopen the place);
  - prices, then `monetization/DASHBOARD_STEPS.md`;
  - the Zackery licence draft;
  - Dev Visit's look and ShowName, and HOST_IDS;
  - DevTipTrail and DevTipBox (both default A).
- **Later:** SCP-096's kit clip (after the Studio update), the Store cards' rainbow (`shine/APPLY_PLAN.md`), the
  walk-up trade stall.
