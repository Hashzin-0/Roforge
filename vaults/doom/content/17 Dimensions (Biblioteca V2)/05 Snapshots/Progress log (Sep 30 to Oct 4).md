# Progress

## Done (2026-09-30 to 2026-10-02)
- Downed/revive (+ paid Self-Revive tokens), special mobs, grenades, slide, Pack-a-Punch, team power-ups, kill feedback/combo.
- Retention: StatsService, daily/weekly challenges + QUESTS window, milestones/badges (BadgeConfig ids nil), global leaderboards.
- Wave HUD: 5 alternative layouts (Tally, XPStrip, BossTrack, MatchColumn, MobRoster) + Studio picker/demo; default still RIFT.
- Mob health bars redesign, Store yellow theme, tactile button feedback, hotbar feedback, cash counter count-up/floaters.
- All 48 weapon icons re-rendered (icons_v2), Weapon_Icons + Weapon_ArtBounds updated.

## Open
- Developer to pick the default wave HUD style.
- CLAUDE.md doesn't yet document the systems above (downed, specials, grenades, slide, Pack-a-Punch, power-ups, combo, Progress/*, wave styles, mob health bars, tactile feedback).
- Lobby "BEST WAVE" board showed a UserId instead of a name for one row (Studio name lookup?).
- Self-Revive products and badges need Roblox dashboard ids before launch.
- Studio playtest still owed: special mobs, Pack-a-Punch, power-ups, grenades after the throw fix.

## 2026-10-02 audit phase 1 (committed)
- HurtFX (hit vignette, critical-health pulse + heartbeat), equip result + sidearm confirm, ammo low/out cues, touch grenade/slide refusals, map toast, gacha REQUESTING/refusal.
- Next: audit phase 2 = pending/timeout states (gacha, claims, trades, settings, store), Escape + gamepad focus consistency (rows 5-8, 13-31 in .ai/AUDIT.md).

## 2026-10-02 gun pull-out animations (committed)
- Reload_Animator draw: raise + per-action flourish for all 40 guns, interruptible. Verified in Play: VSS (charge), M9 (slide), R870 (pump); hand-over-gun fix applied.

## 2026-10-02 pull-outs v2: a different one per gun
- Developer: "a whole animation pulling it out", "different for every gun and satisfying", e.g. "a quick spin".
- DRAW_RECIPES: entry (11 keyframed entries) + twist + trick in the hand (Pose.Spin: finger spins, toss, barrel roll, flat spin, spin-cock) + flair (Action / MagTap / PressCheck / Inspect / Heft / DrumSpin). Grab + Whoosh cues in Gun_Feedback.
- Checked frame by frame in Play: M9, VSS, PYTHON, P90, WINCHESTER, SAWED-OFF, TEC-9, M32, G17, AA-12, MINIGUN; toss and barrel roll on stand-ins. Real-time trace (M9) smooth, ends at rest.
- Lessons: flips edge-on hide behind the fist (turned side-on via Face); anything from above fills the screen with arms.

## 2026-10-02 pull-outs made consistent + inspect for every weapon
- "Sometimes it bugs out": the server's equip C0 tween lands on the client only sometimes (4/10 swaps) and then distorted the draw; fixed by drawing from Base (fromBase). Also: quick re-swaps now get the full pull-out, the draw clock is frame-capped, fire-cancel only compares the same gun's clip. Verified: 12 real swaps without the tween, 6 with it forced, same motion.
- Spins cut to PYTHON + WINCHESTER only (developer: too many spins); twists reduced to small cants.
- Inspect (F / D-pad down / long-press held hotbar slot) for all guns (Reload_Animator) and melee (Melee_Animator). Verified M9 (one-handed, press check), VSS (mag check), fire-cancel; axe pose retuned (head left the screen).

## 2026-10-03 "still bugged, the pull-out gets skipped"
- Real-hotbar repro (client EquipTool/UnequipTools): taking the same gun out again showed it instantly (server "already equipped" -> no new model -> no draw); equipping from empty hands flashed the previous gun at rest; changing your mind mid-swap left hand and view model on different guns 2/3 (server dropped the pick).
- Fixed: both animators follow the Tool in hand (re-draw on take-out, put away + hide the stale weapon until the new model arrives, timeout fallback); server queues mid-swap picks (Run_Queued_Equip); fire-cancel baseline re-read after the ammo update; melee draw slowed (was 70% done by its first frame).
- Verified in Play: all 6 hotbar cases, 5/5 mid-swap changes, fire-cancel.

## 2026-10-03 "still flashes / too fast" - root causes found and fixed
- Measured on screen (corner projections, grip/muzzle screen positions per frame) instead of joint values:
  1. Entries started ON screen near the rest pose: the gun popped up and twisted for ~0.3 s. Every entry now starts wholly off screen and decelerates in; all 40 guns verified 0% visible at the start (DrawPreviewU sweep). Gun turns about the grip (DRAW_PIVOT), mirrored Shoulder dropped (unhideable).
  2. THE FLASH: the new model arrives during the physics steps, after the render step, so one frame was drawn with the gun at rest. Both animators now pose it from Models.ChildAdded (onModelArrived). Verified: first frame 0% visible on every swap, 10 more guns spot-checked.
- Subagents: an equip-path audit (found streaming: rig ~69 studs from the player, non-atomic models) and a code review (8 defects: snap-to-rest on put-away, restart on 2nd pick, A->B->A double draw, stale inspect, frozen melee lean, reload during parts-wait, regen pass-through; fixed all but the low-priority throw-windup case).
- Server: view-model rig PersistentPerPlayer, weapon models Atomic.
- Melee draw deepened (started 56% on screen).

## 2026-10-04 "still skips" - start point, timing and length fixed (Claude, after a Codex pass)
- Recorded per frame (grip/muzzle/centre screen positions + the draw's own entry point via Studio `DrawDebug`):
  1. First take-out of every life computed its start with the view model ~60 studs off (nothing moves the rig until a life's first gun arrives): ran the whole path from far off and shot in (0 -> 38 -> 60% on screen in two frames). visibleAt places the rig on the camera.
  2. Key-timed starts crawled then lurched (M9 still 12 frames) -> distance-timed approach (buildWarp) + time-aware Hermite keys.
  3. Codex had cut every raise to 0.28-0.48 s (entry Durations 0.32-0.45): its own SPAS capture showed the gun on screen 5 frames, then in place in 2. Restored the entries' lengths; raise = Duration x Speed x 0.85, clamped 0.6-1.05 s; flairs back to full length.
  4. Codex's warp set off at 0.35x average speed and sped up into the keys' arrival (pause, then snap); its screen-outline distance jumped whenever a part corner crossed the edge (SCAR-H fast-slow-fast-slow). Now: glide in at 1.1x average, slow into the hands (0.62 key at 68% of the raise), entry's own settle eased to a stop; distance = move + turn x the gun's bulk (continuous).
  5. Put-away drawn from Base (server holster tween threw it 140 px in one frame) and drops faster and faster (~0.12 s on screen), both animators.
- Plans cached per gun/entry/screen (drawPlan); per-frame clock capped at 0.1 s.
- Codex's IK changes kept (VMH_Both solves after the pivot and again after PostSimulation; IK wrist from this frame's elbow).
- In-game video (CaptureService, Studio window restored): gun->gun swaps read cleanly; from empty hands the camera's zoom into first person passed through the player's head and the hair covered the pull-out for ~0.3 s. New `FPS/FirstPersonSnap`: snaps the zoom (CameraMaxZoomDistance held at the minimum 0.15 s) and hides the character 0.6 s on entering first person. Verified on video: third person -> first person in one frame, gun rises from the bottom edge.
- Melee: Base correction applied at write time (writePose(r, p, based)); the axe no longer jumps back up during its put-away.
