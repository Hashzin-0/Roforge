---
name: dimensions-plot-invites
description: "Dimensions plot invite system (2026-10-10) — PartyService/PartyController, how a guest joins a host's plot (Plot attr + RespawnLocation swap), rules, INVITE rail button"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-10T23:57:19.784Z
---

The user asked (2026-10-10) for invites inside the server, with a GUI, that let a player stay in the INVITER's plot to fight the waves with them.

- **Key fact:** waves are already server-wide. Mobs go to every plot that has a living player (SpawnPointRegistry reads each player's `Plot` attribute), and PlateService already supports several owners on one plate.
  - So joining means: the guest's `Plot` and `RespawnLocation` become the host's, and the guest is moved there. Leaving restores their own plot, which PlotSpawns keeps reserved for them.
- **Server:** `ServerScriptService/Party/PartyService` plus its Bootstrap.
  - Remotes are `ReplicatedStorage.Party.PartyRemotes` (Request / State). Config is `ReplicatedStorage/Party/PartyConfig`: MaxGuests 3, invites last 30 s, 5 s resend cooldown.
  - A guest gets the `PartyHost` Player attribute (the host's UserId).
  - Rules: guests can't invite, a host with guests can't join someone else, a downed player can't accept, and guests go home when their host leaves the server.
- **Host's map wins:** PlateService's `mapFor` prefers non-guest owners.
- **Client:** `StarterPlayerScripts/UI/PartyController`, started guarded in UI/Init.local before HUDButtonFX.
  - Opened ONLY by the wave HUD's CO-OP button (PartyController.Open). The user had the separate INVITE rail button removed (2026-10-10). The CO-OP button is royal blue (46,78,222) with navy studs, to match SKIP INTERMISSION; CANCEL is a dark studded key.
  - The INVITE window uses RetroKit's new `Themes.Party` (forest green).
  - The invite card frees the mouse (Modal) only outside a wave; mid-wave it's J/N. The card is hidden while the window is open.
- **Verification:** compile checks passed and an Edit preview with fake players rendered correctly. It hasn't been tested with two real players yet.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_map_kit|dimensions-map-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/dimensions_popup_redesign|dimensions-popup-redesign]], [[Dimensions/05 Snapshots/Claude memory (desktop PC).old-2026-10-26/project_dimensions_reward_card_style|project-dimensions-reward-card-style]].
- **Start vote (2026-10-11):** WaveManager's START/CONTINUE vote needs every player in the server, because the run is server-wide. A guest (PartyHost attribute) is now covered by their host's vote. Before this, a host with an invited friend got stuck on "Retry vote: waiting for party" (reported in a real 2-player test). The notice now names who it's waiting for. Still open: CheckpointWave is the minimum over ALL players, so a fresh guest hides the host's CONTINUE button. I offered to let guests follow the host's checkpoint, which is a design call for the user.
