# Asset ids

Every image uploaded for the retro UI, and where its id lives in the code. All are `rbxassetid://<id>`.

## Shared art (`ReplicatedStorage/UI/RetroHudArt.luau`)
| Name | Id | What it is |
|---|---|---|
| `Plate` | 103450290429707 | the white 9-slice pixel plate (SliceCenter 12, 12, 52, 52; 4 px per art pixel) |
| `Studs` | 81111756045758 | the stud checkerboard tile |
| `Badge` | 115713117895713 | the notification badge |
| `Strip` | 82663933900404 | the translucent strip (SliceCenter 4, 4, 12, 12) |
| `Glow` | 138894969540682 | a soft round glow, tinted per use |

## Icons (`RetroHudArt.Icons`)
| Name | Id | What it is |
|---|---|---|
| `Store` | 84585300284902 | the reference's Shop basket, rebuilt 1:1 and made brighter (option A++, picked 2026-10-24) |
| `Cash` | 137260400746855 | coins (the game's own icon, retrofied): the cash strips on the HUD, the Roll screen and the Maps screen |
| `Arsenal` | 82408486698721 | the game's gun icon, retrofied |
| `Rebirth` | 122612002821498 | Noto phoenix, retrofied |
| `Trade` | 120375761567572 | Noto balance scale, retrofied |
| `Quests` | 72257126000423 | Noto clipboard, retrofied |
| `Mobs` | 129179312886838 | Noto alien invader, retrofied |
| `Maps` | 83963834005133 | Noto island, retrofied |
| `Daily` | 123977801357858 | the game's icon, retrofied |
| `Coop` | 99172808772428 | the game's icon, retrofied (the Invite button) |
| `Settings` | 109308787468698 | the game's icon, retrofied |
| `Frag` | 81613882723691 | the game's icon, retrofied |
| `Skull` | 129802269727564 | the game's icon, retrofied |
| `Shield` | 119714661523487 | the game's icon, retrofied |
| `Roll` | 83441983633954 | drawn: the capsule-toy machine |
| `Heart` | 102702657640162 | drawn: the health strip's heart |
| `Plus` | 92099105298135 | drawn: the cash strip's green key |

## Glyphs (`RetroHints`, `RetroParts`, `RetroPrompt`)
| Name | Id |
|---|---|
| Mouse (`MOUSE_GLYPH`) | 108914155353571 |
| Keycap (`KEY_GLYPH`) | 84849995535355 |

## Roll screen (`RetroRoll`'s `ORBIT_ART`, drawn in `pixelicons.js`)
| Name | Id | Art size |
|---|---|---|
| Round | 71448565427982 | 9×21 |
| Shell | 75791287144647 | 9×19 |
| Rocket | 82091685826875 | 11×23 |
| Grenade | 132452776977939 | 9×15 |
| Gem (tinted the rarity's colour) | 110291974738269 | 13×11 |

## Maps screen
| Name | Id | Where |
|---|---|---|
| Play arrow (drawn) | 106267705261665 | `RetroMaps` `PLAY_ARROW` |
| Map glyph: Active (Noto pin, retrofied) | 112781655909612 | `RetroMaps` `GLYPHS.Active` |
| Map glyph: Owned (Noto check box) | 127139523112609 | `RetroMaps` `GLYPHS.Owned` |
| Map glyph: For sale (Noto price tag) | 133506095599051 | `RetroMaps` `GLYPHS.ForSale` |
| Map glyph: Locked (Noto padlock) | 73203291266560 | `RetroMaps` `GLYPHS.Locked` |
| Buff: cash (money sack) | 115196431000421 | `ReplicatedStorage/Maps/MapPassiveTypes` |
| Buff: damage (muzzle burst) | 70755670559213 | `MapPassiveTypes` |
| Buff: health (green medkit) | 86170016048737 | `MapPassiveTypes` |
| Buff: speed (winged boot) | 80372653025735 | `MapPassiveTypes` |

## Store icon options (A++ was picked and is in use; the rest are unused)
| Option | Id |
|---|---|
| A: the reference's basket, 1:1 | 131469645937948 |
| A+: vivid | 83642619379884 |
| A++: extra vivid (**in use**) | 84585300284902 |
| B: shopping bags | 105211369673342 |
| C: shopping cart | 129404901917766 |
| D: storefront | 130572153153383 |
| E: banknotes | 94912961819783 |
| F: coin purse | 119435197227953 |
