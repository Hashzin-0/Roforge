---
tags: [reference, breakdown, lighting, post-processing, highlight, tiktok]
updated: 2026-11-03
sources: ["TikTok @kh_studios 7687701874052451606 'How To Make Your Roblox Lighting 100X Better!' (783.5K plays, 53K likes, 38.3K saves, 2026-11-03). Downloaded via browser pane CDN fetch; frames.sh every-frame + sound passes; values read from full-res Properties-panel crops"]
---
# Reference Breakdown - KH Studios 100x Lighting Tutorial

46.3 s portrait tutorial (576x1024, 24 fps). It goes from a default baseplate to a cartoon-bright "realistic" look by changing Lighting properties, adding Bloom and ColorCorrection, adding a Creator Store sky, and putting a black-outline Highlight on the player. Every value below was read off the Properties panel in the clip. It has 38K saves against 53K likes, so people save it to use later.

## Rights and security
- **Verdict:** SAFE TO STUDY. These are plain property values and a 7-line LocalScript. No assets are copied. The sky is "any Creator Store sky": pick our own.

## How it's built (exact values, read from frames)
| Object | Property | Default shown | Set to | Time |
|---|---|---|---|---|
| Lighting | Ambient | - | [124, 155, 184] | ~9 s |
| Lighting | Brightness | - | 4 | ~11.6 s |
| Lighting | LightingStyle | Soft | Realistic | ~13 s |
| Lighting | OutdoorAmbient | [70, 70, 70] | [157, 178, 255] | ~15 s |
| Lighting | ShadowSoftness | - | 1 | ~17.5 s |
| Lighting | GlobalShadows / PrioritizeLightingQuality | on / on | unchanged | |
| Lighting | ColorShift_Top / _Bottom, Env Diffuse/Specular | 0,0,0 / 1, 1 | unchanged | |
| BloomEffect | Intensity / Size / Threshold | 1 / 24 / 2 | Size 56 (Intensity 1, Threshold 2 left) | ~22.5 s |
| ColorCorrectionEffect | Brightness / Contrast / Saturation | 0 / 0 / 0 | 0 / 0.5 / 0.5 | ~26-28 s |
| ColorCorrectionEffect | TintColor | [255,255,255] | [243, 234, 255] (faint lavender) | ~30 s |
| Sky | from Creator Store search "sky" | - | stylised cartoon-cloud sky | ~32-35 s |
| Effects inserted | Atmosphere, Sky, DepthOfField, Bloom, ColorCorrection appear under Lighting | | DepthOfField / Atmosphere values never shown | ~19 s |

Default Bloom Size 24 is from the panel at ~22 s (by eye, one frame).

**Player outline LocalScript** (StarterPlayerScripts, read at 41.7 s; the last line was partly cut off):
```lua
local Player = game.Players.LocalPlayer
Player.CharacterAdded:Connect(function(Character)
    local Highlight = Instance.new("Highlight")
    Highlight.Parent = Character
    Highlight.FillTransparency = 0.8
    Highlight.FillColor = Color3.fromRGB(0, 0, 0)
    Highlight.OutlineColor = Color3.fromRGB(0, 0, 0)
    Highlight.DepthMode = Enum.HighlightDepthMode.Occluded
    Highlight.Enabled = true -- partly visible
end)
```
Result at 42-46 s: a white R6 avatar on a blue baseplate with a dark outline and a dark 20% fill. It reads like a cel-shaded cartoon.

**Edit style:** big one-word captions in five colours (green, white, red, cyan, purple) with dark outlines, one word per sound hit. Sound: 74 hits; AST tags them Speech 0.4-0.75 over Music, so it is voiceover on a music bed. A whip-blur transition sits at ~2 s and another at ~41.8 s.

## What it teaches (rules)
1. **Change both ambients:** a cool Ambient [124,155,184] plus a blue OutdoorAmbient [157,178,255] lifts the shadows blue instead of grey. This one change does most of the "cartoon daylight" look.
2. **Brightness 4 plus Contrast 0.5 plus Saturation 0.5** is a strong stylised grade. Expect clipping on white surfaces, and check UI and VFX against it.
3. **ShadowSoftness 1 with Realistic style** gives soft shadows.
4. **Bloom Size 56 at Threshold 2** only blooms the brightest pixels but spreads them wide.
5. **Black Highlight at Fill 0.8, Occluded** is a cheap cel-outline. Highlights have an engine cap (31 at once), so use it on the local player or a few key objects, not on every NPC.

## How to use this in our games
| Option | Gain | Cost |
|---|---|---|
| Use the full preset as a "bright simulator" base | quick, popular look (783K plays) | Contrast and Saturation 0.5 are heavy; may wash out [[Sunny Cartoon Lighting Preset]] colours; untested |
| Use only the ambients, Brightness and Bloom; keep CC lighter (0.1-0.2) | safer for UI and VFX colours | less of the punchy look |
| Add the Highlight outline to the local player | readable avatar on busy maps | Highlight cap; outlines all accessories; untested on mobile |

Not tested in Studio (no Studio this run).

## Images
- `Reference Images/kh_studios_lighting_props_11-22s.jpg`: Lighting panel at 11.5, 17.5 and 19.5 s, Bloom at 22.5 s
- `Reference Images/kh_studios_colorcorrection_result_27-42s.jpg`: ColorCorrection at 27.5 and 29.5 s, result at 42.5 s
- `Reference Images/kh_studios_highlight_outline_41.7s.jpg`: the outline script

**Related:** [[Atmosphere Sky and Post-Processing]] · [[Sunny Cartoon Lighting Preset]] · **Back:** [[Lighting and Atmosphere Index]]
