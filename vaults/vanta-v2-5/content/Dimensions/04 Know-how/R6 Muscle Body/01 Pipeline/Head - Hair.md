---
tags: [pipeline, head, hair, studio]
---
# Head: hair (the real catalog hair, never rebuilt)

## Find it
- **Search by the CHARACTER'S NAME + version** (user rule): "gojo hair", "gojo blindfold hair", "zoro hair", "luffy hair". Never generic terms like "white spiky hair".
  - Use `AvatarEditorService:SearchCatalog` (HairAccessory) through the Studio MCP.
  - Or the user picks it on roblox.com/catalog and sends the ID.
- Load the candidates onto R6 dummies (`InsertService:LoadAsset`) and **scan every one for scripts**. See [[Asset IDs and Security]].
- Dummies from `CreateHumanoidModelFromDescription(R6)` face −X: rotate them to face the camera.
- If `AddAccessory` leaves the hair floating (the Handle was anchored), set `Handle.CFrame = HeadAttachment.WorldCFrame * HandleAttachment.CFrame:Inverse()`.

## Export it
- Put the final hair on ONE dummy model named `<Char>headfinal` and park every other option in ServerStorage (the export holds the whole place).
- Create `<lab>/head/studio_export/` FIRST, then **File > Export as .obj** (computer use). See [[Studio Import]] for the window gotchas.

## Seat + style (`add_head.py`)
- Calibrated from the exported dummy HEAD onto `Object_18` (scale about 0.313, rotated 180° about Z). Tune with `HAIR_DROP_STUDS / HAIR_BACK_STUDS / HAIR_SCALE`, checking the front, side, 3/4 and back.
- Restyle: a z-gradient (`HAIR_STYLE_COLS`) × the texture's strand detail. Double-sided with a darker inside (in Roblox `DoubleSided = true`).
- **Outline shell auto-removed:** many catalog hairs carry an inverted-hull black outline (all faces on one dark texel). Our double-sided hair drew it as BLACK HAIR. `HAIR_KEEP_SHELL=1` keeps it.
- `HAIR_KEEP_DARK=1`: hairs with built-in glasses keep the lenses dark.
- `HAIR_DROP_UV="u0,v0,u1,v1;..."`: cuts bundled face or blindfold parts by UV box.
- Check what the hair's UVs actually use: overlay the faces on the texture. Shared atlases can contain whole outfits and faces.

Examples: [[Zoro]] (6764054307), [[Gojo]] (17829945260 with sunglasses).

## Paid catalog hairs (learned 2026-12-02, [[Kars]])
- `InsertService:LoadAsset` / `AssetService:LoadAssetAsync` in Studio only load a PAID UGC hair if the signed-in account OWNS it ("Authentication required to access Asset"). `CreateHumanoidModelFromDescription` silently leaves it off. Free Roblox hairs still load. Test with a known free hair (62724852) to tell "not owned" from "not signed in".
- So before showing hair options, say which are paid; the user buys it himself (Claude never purchases), or asks for a hand-made one.

## Hand-made hair (`make_kars_hair.py`, the user 2026-12-02: "make the hair by yourself")
- Runs on the face-only head file through the config's `head.hair_builder` hook in `fast_build.py` (`hair_env` = its env). Builds in STUDS (world / 0.313), parents to `Object_18` like add_head.py, names `Hair_*` so export bakes them and `studio_rig.luau` welds them to the head.
- Pieces: `Hair_Main` = a cap shell (cube-sphere superellipsoid, face window cut, window rim tucked to the head) + flat tapered 4-sided locks (all quads, like [[Fur]]); `Hair_Band` (headband strip, stud rims, spikes); `Hair_Gold` (studs, earring beads).
- Shading: unlit, a world-z gradient (`HAIR_COLS` dark;mid;light) x a vertex colour per lock (thin edges darker, under layers darker, roots darker), double-sided with a darker inside.
- What made it read like the catalog hair: test 1 (thin locks, small waves) looked like wet strands. Test 2: locks 0.20-0.27 wide, S-waves of 0.10-0.16 at about 2 cycles, a wide puff at head height, hooked tips curling out and up.
- **R6 safety:** below z 2.25 every lock is clamped to |x| <= 1.0 (arms start at 1.05; a swung arm's top reaches z ~2.2), and below z 2.08 to y >= 0.76 (behind the back). Wide volume only above the arm-swing height.
- Test renders: Cycles, 8 samples (EEVEE crashed with EXCEPTION_ACCESS_VIOLATION while a build held most of the RAM).
- **Retexture to a catalog hair's look** (Kars v3b): sample the catalog thumbnail's colours, set `HAIR_COLS` to its dark/mid/light, and give each lock one light edge (`HAIR_EDGE_HI` 1.55) and one dark edge (`HAIR_EDGE_LO` 0.55) plus dark tips (`HAIR_TIP_DARK` 0.40). The vertex colours blend across each lock, so it reads as the catalog hair's painted strand lines. Put the catalog thumbnail beside the review sheet to compare.
