# AURA Identity Lab: Roblox port report

Studio: `AURA Menu.rbxlx` (studio_id d2570e41-...). No Robux spent, nothing published, nothing deleted, nothing written to the vault.

## Files
- Runtime script: `StarterPlayer.StarterPlayerScripts.AuraMenu` (one LocalScript, about 54 KB). Source copy: `aura\roblox\scripts\AuraMenu.client.luau` (assembled by `build.py` from `Main_a..d.luau`; hover series and asset ids are spliced in).
- Camera/geometry solver: `aura\roblox\scripts\solve.py` (fits the three clip quads to rectangles in a pinhole camera).
- Captures: `aura\roblox_caps\` (`play_<t>s.jpg`, `sbs_<t>s.png` clip-left/Roblox-right, `SHEET_A_1.5-4.5.png`, `SHEET_B_6.5-10.6.png`; earlier iteration in `old\`).
- Place state: Edit mode set `Players.CharacterAutoLoads=false`. The place has NOT been saved to disk by me (no save API); the script lives in the open Studio session.

## Asset IDs (uploaded via upload_image)
| Asset | ID |
|---|---|
| floor tile (generated, 16x16 cells) | rbxassetid://133422344499518 |
| mannequin glyph (drawn, 25x32 design px) | rbxassetid://105176795052585 |
| Ion visor (codex COPY mode) | rbxassetid://131880150290709 |
| Orbit crown (codex COPY mode) | rbxassetid://129913179187087 |
| Flux cuffs (codex COPY mode, 2nd run) | rbxassetid://121857230716978 |
| Vector harness (codex COPY mode, 2nd run) | rbxassetid://125797728320512 |
| open-menu hand glyph (drawn) | rbxassetid://77178662533634 |

Icon notes: parallel codex runs cross-wired the outputs (gen.sh takes the newest image), so visor and crown were re-run alone, and cuffs and harness were re-run with aspect wording after the first pass came out too narrow. Each icon is trimmed to its bounding box.

## What was built
- Camera: 70 deg FOV (f = 278.5 px at 390 px height), pitch 1.44 deg down so the horizon sits at clip row 183. Panels solved from the spec quads: left yaw +9.55 deg, 2.93 x 5.40 studs; right yaw -10.49 deg, 3.90 x 5.45; top bar 9.76 x 0.43 at depth 5.4; name plate 2.64 x 0.455. Outer edges are nearer. SurfaceGuis: FixedSize, LightInfluence 0, AlwaysOnTop false.
- Dolly: camera moves along the ray through the world point that projects to clip (280,274), so that point never moves and the horizon never moves. Scale per frame comes from the spec table (open 1.567-2.033 s, close 10.467-10.7 s). Everything appears in one frame at 1.5833 s and vanishes in one frame at 10.7167 s (3D folder parented to Workspace only while visible).
- 2D layer: bottom bar and open-menu icon in a ScreenGui laid out in clip px (row 190 = screen centre), with invisible tap targets of at least 44 px that never overlap.
- Scene: huge floor part with the generated tile, sky wall (UIGradient driven by the dolly: far colours to settled colours), blob shadow shown only while closed, turntable of Parts (rim, gunmetal band, 96 neon ticks, outlined disc, tapered front glow arc, 4 dashes placed by projecting clip pixels onto the disc plane, two floor plinths), 6 beam segments, BloomEffect.
- Avatar: real R15 from `CreateHumanoidModelFromDescription`, scaled 0.875. Cap, shades, vest with pockets and strap, sleeves. Three states: base, white cuff boxes at 3.033 s, white head + harness at 7.433 s. Visor, crown and skin-colour toggles exist for live use.
- Text: Montserrat 500/600/700 and RobotoMono (Roblox has only one RobotoMono weight, so the 500 is the regular). Letter-spaced text is one label per glyph with measured advances. Roblox TextSize is smaller than CSS px, so sizes are scaled by 1.21 (Montserrat) and 1.304 (RobotoMono), measured against the TTFs.
- Canvas is design size x2 (supersampled), all coordinates are design units, so text is sharper than a 1x canvas. This is the one deviation from "CanvasSize = design size".
- One clock: `FreezeClip` (clip time) or `Autoplay` (12 s loop) or live interaction (auto-opens 1.5 s after start; `AutoOpen=false` disables). Category/tab/footer/avatar swaps are instant; outline tween 0.07 s in / 0.1 s out in live mode, the measured per-frame series in clip mode. No idle motion.
- Input: mouse (rows, pills, cards, Restore, bottom bar, open icon), Escape and gamepad ButtonB close, ButtonY/X/Return open, D-pad up/down category, L1/R1 tab, D-pad left/right + ButtonA card, bottom buttons selectable by gamepad, touch via tap targets. SFX toggle only changes its label (no audio exists).

## Checks run
- Ledger UI audit adapted to read PlayerGui in Play, limited to the six `Aura*` ScreenGui/SurfaceGui roots: `inspected=654 labels=458 legacyFont=0 autoColor=0 defaultCorner=0 emptyImage=0 cornerLeak=0`. (Unfiltered it also reports 13 autoColor and 2 emptyImage, all inside Roblox's own Chat gui.)
- Console: no errors or warnings from the script. Six old `cloud_...Script:1 Expected identifier` lines are in the log from before my first Play; they are not from this script. Early on, Studio printed "content representation is being generated" for the floor image once.
- Live test: auto-open, bottom-bar click via instance path, Close, open icon, Escape all work. SurfaceGui hover and click works (card outline and footer changed).

## Matches
Panel, top-bar and plate geometry (pixel positions within a few px of the clip at rest), the dolly open and close, one-frame appearance and vanishing, panel and tab and card content for all ten key times, footers, hover outlines from the clip series, bottom-bar hover, the three outfit states firing at the right instants, sky gradient shift, beams, plinths, turntable position and ellipse proportion (tilted 12.5 deg to reproduce the clip's flat look).

## Gaps (biggest first)
1. Avatar fidelity: parts-built outfit, not the quilted vest and jeans textures; face and cap are generic; arms are noisier and heavier than the clip; the white shoe boxes have no glass frame.
2. Turntable finish: clip has a glossier metal rim, a second concentric white ring and softer glow; ours has one outer glow arc and a flatter rim.
3. Floor: lighter and bluer than the clip's (114,127,151) grey, grid lines too regular; the clip's horizon haze is only partly reproduced.
4. The clip's 3D world-space hover tooltip on body parts and the cursor are not reproduced (as in the spec). Avatar walk-in and walk-off not reproduced.
5. Fonts: the sub-9 px mono text is a different width at some sizes; RobotoMono weight differences are not possible.
6. Test tool caveat: synthetic mouse clicks on SurfaceGuis land offset from where the cursor is drawn (a card click hit one row lower, a row click missed). The 2D buttons click correctly. Not checked with a physical mouse.
7. Viewport: the Play viewport is 1914x753 (wider than the clip's 576x390), so there is more scenery at the sides. The comparison crops the centre 576:390 region.
8. The place has not been saved to disk by me.


## Update: avatar is now the player's own (Vanta: "The avatar should be yours")
- Removed the Parts-built stand-in (cap, shades, vest, pockets, strap, shirt, sleeves) and the glass shoe frame. Verified: 0 leftover stand-in parts in the rig. Old script kept at `aura\old\AuraMenu.client.partsAvatar.luau`; old sheets at `aura\old
oblox_caps_partsAvatar\`.
- The rig is built from `Players:GetHumanoidDescriptionFromUserId(LocalPlayer.UserId)` then `CreateHumanoidModelFromDescription` (R15). In this Studio session the account's description loaded (script attribute `AvatarSource = "player"`); the code falls back to a default R15 rig and sets `AvatarSource = "fallback"` if either call fails. The fallback was not needed here.
- Placement: rig scaled so its bounding box (hair and accessories included) is 4.95 studs tall (the clip's 212 px at depth 6.5), feet on the disc at the measured spot, facing the camera, no animation (Humanoid state machine off, all parts anchored).
- Overlay items on top of the player's look, toggled by the same clock at 3.033 s and 7.433 s with instant swaps: white shoe boxes with a neon strip (Flux cuffs), white harness straps, bar and buckle (Vector harness), head colour to white. Visor, crown and skin tints stay as live-mode overlays.
- The player's own character is not spawned (`CharacterAutoLoads` stays false, any character that appears is destroyed), so it cannot get in the way. Reset view replays the dolly and Close closes (tested live).
- Audit re-run: `inspected=667 labels=468 legacyFont=0 autoColor=0 defaultCorner=0 emptyImage=0 cornerLeak=0`. Console: nothing from the script.
- New captures and sheets replace those in `roblox_caps\`.

### New gaps from this change
1. The 7.433 s "white head" step is nearly invisible: this account's head is already near-white, so only the harness and shoes change there. With another account it would read.
2. The R15 rig stands with its default arms-out-and-curled-hands rest pose; the clip's avatar hangs its arms straight (its sleeves hide the pose). I held the default pose rather than invent one.
3. The clip's dark tactical outfit is gone by design; the look now depends on the account, so the clip comparison differs in outfit colour, hair and proportions.
4. Overlay boxes and straps are positioned for default R15 proportions; other body scales or layered clothing may misalign them slightly.
