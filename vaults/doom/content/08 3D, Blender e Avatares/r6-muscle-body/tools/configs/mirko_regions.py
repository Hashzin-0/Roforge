# white centre panel, navy sides/back, gold crescent, high-cut legs, navy thigh-high stockings (index 0 = leave the skin)
PALETTES = [((240, 240, 243), (211, 213, 223), (184, 187, 201)),      # 1 white
            ((60, 50, 118), (45, 37, 94), (33, 27, 72)),              # 2 navy
            ((232, 190, 62), (220, 174, 54), (206, 158, 48)),        # 3 gold (flat: deep shade cut the crescent in two)
            ((56, 47, 114), (44, 37, 94), (36, 30, 78))]               # 4 stocking navy (soft: full contrast made the kneecaps read as eyes)
def region(part, x, y, z):
    ax = np.abs(x); out = np.zeros(x.shape, int)
    if part == "Body_Torso": out[(ax < .62) | (z > .34)] = 2          # under the suit shell (backup colour)
    elif part == "Body_SuitTorso":
        out[:] = 2
        w = np.interp(z, [0, .18, .42, .75, 1.0, 1.30, 1.55, 2.0], [.13, .26, .44, .38, .50, .74, .76, .62])
        out[(y < 0) & (ax < w)] = 1
        ox, oz = x / .47, (z - 1.30) / .33; ix, iz = (x - .12) / .40, (z - 1.345) / .265     # crescent = disc minus a shifted disc
        out[(y < 0) & (ox ** 2 + oz ** 2 < 1) & (ix ** 2 + iz ** 2 > 1)] = 3
    elif part.startswith("Body_SuitLeg"):
        out[:] = 2; out[(y < 0) & (z > -.28) & (ax < np.interp(z, [-.28, .06], [0.0, .13]))] = 1
    elif part.startswith("Body_Leg"):
        out[(z > -.45) & (ax < np.interp(z, [-.45, .02], [.02, .72]))] = 2
        out[z < -.58] = 4
    return out
