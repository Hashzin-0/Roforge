---
tags: [character, jojo, male-rig, hand-made-hair]
status: v3 review sheet shown; Studio not done
---
# Kars (the user's reference, 2026-12-02)

The user sent one full-body picture of Kars (JoJo Part 2) and asked for him with `/r6-muscle-body`. He wrote "make this girl", but the picture is the male character, so he is on the **male** rig. Say so if a girl version is wanted.

- **Lab:** `Downloads/r6-muscle-lab/kars/`. **Config:** `<skill>/tools/configs/kars.json`. **Builders:** `make_kars.py` (outfit), `make_kars_hair.py` (hair, headband, earrings).
- **Skin** (sampled from the picture): base 228,198,160 / shadow 192,152,116 / deep 140,102,80 / band 236,210,174 / hi 246,228,200, `SKIN_HAND_LIFT` 0.6.

## Outfit (`make_kars.py`)
| Piece | What it is | Colour group |
|---|---|---|
| Cloth_Scarf | bulky neck wrap, rounded ring, both lips tucked (torso below, head above) | purple |
| Cloth_Mantle | shoulder tops + outer chest strips (front cut at \|x\| 0.60, z 1.30) + upper back (z 1.20). Centre chest bare | purple, vest folds |
| Cloth_CapR/L | the same cloth over each ARM top, lidded, flared hem at z 1.45 | purple, sleeve folds |
| Cloth_BracerR/L + ArmRimR/L | forearm bracers z 0.40–0.98, ends pulled in to the skin; silver rim rings at both ends | metal / silver |
| Cloth_Briefs + BriefR/L | torso part below z 0.24, lidded leg tops to z −0.26 (v2: hem pulled in 0.024) | black, fitted |
| Cloth_Belt | ring over the briefs, z 0.05–0.22, shelves tucked | metal |
| Cloth_Loin | front flap sheet tucked under the belt, standing off the legs (v2: to z −0.68, 0.40→0.50 wide, smooth) | lavender |
| Cloth_BandR/L | purple band round the knee (z −0.88..−1.20) over the boot top | purple |
| Cloth_BootR/L | boots below z −1.06, shin bulge, flared top | boot |
| Cloth_PadR/L + LegRimR/L | domed round knee pads; silver pad rim + ankle ring at z −1.62 | metal / silver |

## Head
- **Face:** made with **Codex** (`codex-ui-image`, FIT=0, the R6 face template filled in + a close crop of his face attached). One image, about 21k tokens, real alpha, features inside x 22–78 % / y 36–74 % (the template's box). `kars/head/codex/`.
  - CLAUDE.md's "images only from Codex" beats the face-prompt note's "ChatGPT/Gemini".
- **Hair: hand-made** (the user: "make the hair by yourself"). See [[Head - Hair]] "Hand-made hair".
  - Catalog Kars hairs A 131134020499405 and G 74093200304812 are **paid UGC** (65 R$). Studio's `InsertService:LoadAsset` / `AssetService:LoadAssetAsync` say "Authentication required to access Asset" unless the account OWNS them (free Roblox hairs such as 62724852 load fine). `CreateHumanoidModelFromDescription` silently drops the hair too. The free Creator Store had no Kars hair.
  - The look is copied from G (the user's pick); nothing is taken from its files.

## Clip check
- v1: 117 "leaks" in 27/27 views. Almost all were the ALLOW boxes ending exactly at the garment edges (a skin strip between the belt top and z 0.26; thigh skin just past the briefs and band hems). **For a bare character, let each ALLOW box overlap the garment edges by about 0.05.** Now torso z 0.18–2.3, thighs z −0.97..−0.20.
- After that, 27 leaks in 13 views were real: looking up under the briefs' leg hems (a 0.03 gap) → v2 pulls the hem in.

## Version history
| Version | What changed |
|---|---|
| v1 | outfit + skin, no head. 30 min build (1.8 GB free RAM). Review: good read; loincloth a dark streaky rag |
| v2 | Codex face + hand-made hair landed; the body fixes did NOT (out of RAM: paint/bake crashed, then the swap step failed on the missing file and swapped nothing). Review: the neck wrap hid the mouth |
| v3 | neck wrap top lowered 0.06 (2.16 -> 2.10), face `FACE_TOP` 0.72 / `FACE_W_DEG` 84, briefs hems + smooth lavender loincloth finally in (briefs baked by hand, alone). Clip check 117 -> 11 hairline specks at the brief leg hems from low angles; walk poses clean |
| v3b | hair RETEXTURED to match catalog G (the user: "retexture"; G still not owned, so the mesh stays hand-made): `HAIR_COLS` 28,20,26 / 48,34,44 / 72,50,64 (G sampled: plum-brown base ~45,35,41, strand lines ~90,55,75, near-black edges), one light edge x1.55 + one dark edge x0.55 per lock = G's strand lines, tips darkened 40 %. Sheet shows G beside it. `export_v3b/` |

- **Tris (estimate):** body 8,736 + outfit ~8.7k + hair ~10k = ~27k, over the ~20k target. Trim options: hair lock rings 18 -> 12, the gold beads' UV spheres (900 tris) -> 6x4, merge bracer rims into the bracers.

Open: [[Open Issues]].
