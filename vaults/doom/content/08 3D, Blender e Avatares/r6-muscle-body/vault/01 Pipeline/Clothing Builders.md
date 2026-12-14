---
tags: [pipeline, clothing]
---
# Clothing builders

Every piece has a dense **HIGH** (paint + bake) and an all-quad **LOW** (Roblox).

## Helpers (`make_ichigo.py` header, reused by every `make_<char>.py`)
- `fitted(name, body_part, keep(P,N), ease, gap, deform(P), bone, cuts)`: the cloth follows the skin normal plus a gap. `cuts` bisect the low quads exactly on hems and V lines, so they are not staircases.
- `high_from(low, levels, disp)`: a subdivided high from a hand-built low (rings, collars, sashes).
- `finish`: parent to the rig, single-bone weight, save `_high` / `_low` / `_stage`.

## Builders
| Builder | Character | Pieces |
|---|---|---|
| `make_vest.py` + `make_outfit.py` | [[Luffy]] | open vest, 3/4 sleeves, shorts, sash, fur cuffs, buttons |
| `make_ichigo.py` | [[Ichigo]] | kosode V, collar, kimono sleeves, hakama, obi, strap |
| `make_zoro.py` | [[Zoro]] | deep-V coat, lapel, sleeves, flared skirt, boots, haramaki, slung sash + knot + tails |
| `make_gojo.py` | [[Gojo]] | closed jacket (bottom drops 0.14 to overlap), tall collar with a shelf, lidded trousers, tapered cuffs, shoes, gold button |
| `make_kars.py` | [[Kars]] | neck wrap ring, mantle (open centre chest), lidded arm caps, bracers + rim rings, briefs (lidded legs, hem pulled in), belt, front loincloth sheet, knee bands, domed knee pads + rims, boots + ankle rings |

## Fit rules
- Gap along the skin normal; lift the low 0.015. Don't drop downward-facing faces (holes).
- Store RestCo so repaints don't stack.
- Shorts split into two legs below z ≈ −0.45 and stay joined above (Luffy).
- Ring pieces (sashes, belly bands) are FITTED to the body under the outer layer, front only if needed ([[Zoro]] haramaki).
- Keep sashes inside |x| ≤ 1.045 (the arms start at |x| = 1).
- Animation-safe rules: [[R6 Animation Rules]].
- Check every build with the [[Leak and Clip Checker]].


- **Bare characters:** pieces that END on bare skin (bracers, knee bands, brief hems) get their edge pulled in to the skin (about -0.02 to -0.04 at the edge), or the checker sees up into the gap.
- **Clip-check ALLOW boxes for bare skin:** overlap each garment edge by about 0.05; boxes that end exactly at a hem flag the skin just past it.
