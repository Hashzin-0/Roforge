---
name: reference-dimensions-storage
description: "Dimensions Storage" place (placeId 135855227064406) holds the full pre-cleanup ServerStorage of Dimensions; how to pull things back
metadata:
  type: reference
---

"Dimensions Storage" = placeId 135855227064406, universe 10776980689 (the user created it 2026-11-15; an empty baseplate plus the archive).
- ServerStorage.Dimensions_v3358_ServerStorage = all 65 top-level ServerStorage items of Dimensions as of version 3358 (370k objects, before the 2026-11-15 cleanup), scripts disabled. Includes __ThumbStudio (51 thumbnail scenes), __Archived, StudRex_v1-8, __StudifyBackup, MobsBackup, the Scrap Machine backups, __WorldPreview.
- Dimensions' own ServerStorage is now ~36k objects.
- How it was copied (works for any place the user owns, any saved version): in the DESTINATION Studio run `game:GetObjects("rbxassetid://<placeId>&version=<n>")` - it returns the place's services (ServerStorage, ReplicatedStorage...) as objects; reparent children in slices with task.wait(). The call can outlive the MCP timeout; re-check after ~20 s.
- To pull something back into Dimensions: same trick in the Dimensions Studio with the storage placeId, or the user copies/pastes between the two Studio windows.
- Dead ends: AssetService:CreatePlaceAsync 403, CreateAssetAsync "not available yet", HttpService localhost blocked by the Assistant allowlist, SerializationService works but there is no channel for big buffers.

See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_performance_pass|dimensions-performance-pass]].

2026-11-15 later: also removed ServerStorage.BossProductionStaging from Dimensions (unfinished King Boo + Seek bosses, other companies' characters; the user: "remove that shit"). Still in the storage copy. Leftovers that mention them in live code, untouched: Combat.WaveTest (FindFirstChild on the staging folder, a commented SpawnKingBoo helper), Combat.SeekPresentation + its require in Combat.BossPursuit, UI.WaveStyleDemo's "King Boo" demo row. Dimensions ServerStorage is ~23k objects now.

2026-11-15 evening ("remove anything that doesn't pertain to the game, we are in the final stages"): removed from live code - Combat.SeekPresentation (module deleted; BossPursuit no longer requires it or branches on Pursuit.Seek), Combat.WaveTest (the "TEMPORARY Phase 5" harness: _G.Waves / WaveTestCommand are GONE - use ServerScriptService attribute DevStartWave instead), StarterPlayerScripts.AtomicV2ReferenceCheck + AtomicV2PackPreview (disabled leftovers), WaveStyleDemo's "King Boo" demo row renamed "Ender Dragon". Wave 10 (Ender Dragon) spawned fine afterwards, no script errors. Backups of the edited/removed server files: Dimensions_handoff\perf_2026-11-15\backup\cleanup. Left in place: Dev* tools (Studio-gated), *Test modules (GachaDistributionTest, RebirthProgressionTest, RewardsTest, TradeTest, MonetizationTest, BestiaryRewardsTest, MobRosterTest), DevMobSpawn, DevEffectTrigger, DevVisit. Known console noise: sound 343430735 "not approved for the requester".

2026-11-15 late: also removed from Dimensions ServerStorage (all in the storage copy; live code only mentioned them in comments): ArchivedHaloWeapons, IntroHangar (the ServerStorage dev copy; the game uses ReplicatedStorage.IntroAssets.Hangar), __Backup_2026-11-11, DevStage (old SCP rigs), QP2_Library, RBX_ANIMSAVES (animation-editor saves: pull back from storage before editing old animations). ServerStorage 4,909 objects; whole place 45,431 instances / 20,137 parts (plugin showed 70,073 / 26,305 before). Remaining big blocks, all live: Workspace.Map 11.3k, BasePlates 7.3k, ScrapMachineModel_New 3.9k (3,228 CFrameValues inside), ReplicatedStorage.IntroAssets 5.7k, Armories 4.4k.
