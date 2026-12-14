# UNIVERSAL ARRANCAR OUTFIT, male (user 2026-12-01: "a chill universal arrancar fit for everybody that becomes an arrancar
# in a bleach game"; ref = 2D Roblox shirt: white jacket, black zip line, black sash, white trousers, black ankle cuffs).
# Built on make_gojo.py (shaped closed jacket, sleeves with tapered cuffs, LIDDED trousers = no skirt look, shoes, collar),
# minus Gojo's button, plus:
#   Cloth_Zip         black zip line down the jacket front (thin strip on the surface)
#   Cloth_Sash        black sash round the waist, over the jacket hem and the trouser tops
#   Cloth_CuffR/L     black trim at the wrists
#   Cloth_AnkleR/L    black ankle cuffs over the trouser hems
# The collar is LOWER than Gojo's (universal: players' faces must show). No head: players keep their own.
# usage: blender -b --factory-startup --python make_arrancar.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import os
os.environ.setdefault("GOJO_COLLAR_TOP", "2.10")
os.environ.setdefault("GOJO_SHAPE", "0")   # user: "arrancars don't really wear jackets, it's more of a thin sweater" -> no jacket
# volume/flare/placket; the top follows the body (paint group fit "fitted": big forms show softly, no abs)
_g = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_gojo.py")).read()
exec(_g[:_g.index("# ---- gold spiral button")])

def radius_profile(P, xc, zlo, zhi, NB):     # (from make_ichigo.py) outer radius per angle sector in a height band
    Q = P[(P[:, 2] > zlo) & (P[:, 2] < zhi)]; ang = np.arctan2(Q[:, 1], Q[:, 0] - xc); rad = np.hypot(Q[:, 0] - xc, Q[:, 1])
    idx = np.clip(np.digitize(ang, np.linspace(-np.pi, np.pi, NB + 1)) - 1, 0, NB - 1)
    r = np.array([rad[idx == i].max() if np.any(idx == i) else np.nan for i in range(NB)]); ok = ~np.isnan(r)
    return np.interp(np.arange(NB), np.arange(NB)[ok], r[ok], period=NB)
def ring(name, xc, rings, NB):               # (from make_ichigo.py) closed quad band from (z, radius-per-sector) rows
    bm = bmesh.new(); ang = np.linspace(-np.pi, np.pi, NB + 1)[:-1] + np.pi / NB
    vs = [[bm.verts.new((xc + math.cos(ang[i]) * r[i], math.sin(ang[i]) * r[i], z)) for i in range(NB)] for z, r in rings]
    for p, q in zip(vs, vs[1:]):
        for i in range(NB): bm.faces.new((p[i], p[(i + 1) % NB], q[(i + 1) % NB], q[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
def pts(n): return arrays(bpy.data.objects[n].data)[0]
soft = lambda P, N: 0.0 * P[:, 0]

# ---- black sash / waist piece (ref: black band whose bottom edge ARCHES up at the front centre, hakama style),
# reaching lower at the sides and back so the waist stays covered when the legs swing (v1 check: walk-back waist leaks)
def ring2(name, xc, rows, NB):               # like ring() but each row has a height PER SECTOR
    bm = bmesh.new(); ang = np.linspace(-np.pi, np.pi, NB + 1)[:-1] + np.pi / NB
    vs = [[bm.verts.new((xc + math.cos(ang[i]) * r[i], math.sin(ang[i]) * r[i], z[i])) for i in range(NB)] for z, r in rows]
    for p, q in zip(vs, vs[1:]):
        for i in range(NB): bm.faces.new((p[i], p[(i + 1) % NB], q[(i + 1) % NB], q[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
NBS = 96; SZ0, SZ1 = E_("ARR_SASH_BOT", "-0.36"), E_("ARR_SASH_TOP", "0.30")
JP = pts("Cloth_Jacket"); PP = np.vstack([pts("Cloth_PantsR"), pts("Cloth_PantsL")]); BT = pts("Body_Torso")
# v9 belt (user: "the black belt slightly clips at the back"): vertex profiles missed the low-poly SURFACE between vertices and
# the cleft between the legs. Now: dense SURFACE samples -> CONVEX HULL of each height slice -> belt = hull + TH. It spans the
# cleft like a real belt, nothing under it can poke out, and it is equally thin all round.
def dense(n, step=0.02):
    m = bpy.data.objects[n].data; m.calc_loop_triangles(); V = np.array([v.co[:] for v in m.vertices]); out = []
    for tr in m.loop_triangles:
        A = V[list(tr.vertices)]
        if A[:, 2].max() < SZ0 - 0.1 or A[:, 2].min() > SZ1 + 0.1: continue
        k = max(2, int(max(np.linalg.norm(A[1] - A[0]), np.linalg.norm(A[2] - A[0]), np.linalg.norm(A[2] - A[1])) / step) + 1)
        out += [A[0] + (A[1] - A[0]) * i / k + (A[2] - A[0]) * j / k for i in range(k + 1) for j in range(k + 1 - i)]
    return np.array(out).reshape(-1, 3)
TH = E_("ARR_SASH_THICK", "0.022")
angs = np.linspace(-np.pi, np.pi, NBS + 1)[:-1] + np.pi / NBS
DP = np.vstack([dense(n) for n in ("Cloth_Jacket", "Cloth_PantsR", "Cloth_PantsL")])
def hull_r(z0, z1):                          # radius per sector of the slice's convex hull (support function -> radial)
    Q = DP[(DP[:, 2] >= z0) & (DP[:, 2] <= z1), :2]; th = np.linspace(-np.pi, np.pi, 721)[:-1]; h = (Q @ np.array([np.cos(th), np.sin(th)])).max(0)
    c_ = np.cos(angs[:, None] - th[None, :]); return np.where(c_ > 0.05, h[None, :] / np.maximum(c_, 0.05), 9).min(1)
arch = np.clip(-np.sin(angs), 0, 1) ** 6                    # 1 at the front centre, 0 at the sides/back
zb = SZ0 + E_("ARR_ARCH", "0.22") * arch; zt = np.full(NBS, SZ1)
ZG = np.linspace(SZ0 - 0.04, SZ1 + 0.02, 9); dz = ZG[1] - ZG[0]; RG = np.array([hull_r(z - dz, z + dz) for z in ZG])   # overlapping slices
def rad(z):
    f = np.clip((z - ZG[0]) / dz, 0, 7.999); i = f.astype(int); g = f - i; ix = np.arange(NBS); return RG[i, ix] * (1 - g) + RG[i + 1, ix] * g
rows_ = [(zt - 0.01, rad(zt) - 0.05), (zt, rad(zt) + 0.008)]
for f_ in (0, 0.25, 0.5, 0.75, 1.0):
    zz = (zt - 0.02) * (1 - f_) + (zb + 0.02) * f_; rows_.append((zz, rad(zz) + TH))
rows_ += [(zb, rad(zb) + 0.008), (zb + 0.01, rad(zb) - 0.05)]
sash = ring2("Cloth_Sash", 0.0, rows_, NBS)
NEW.append((sash, high_from(sash, 3, lambda P, N: 0.004 * np.sin(P[:, 2] * 70 + 2 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 3))), "Torso_00"))

# ---- black zip line down the front: a thin strip sitting on the jacket HIGH surface, from the sash to the collar
JH = pts("Cloth_Jacket_HIGH"); hw = E_("ARR_ZIP_W", "0.022")
bm = bmesh.new(); rows = []
for z in np.linspace(SZ1 - 0.02, E_("ARR_ZIP_TOP", str(CZ0 - 0.04)), 24):   # Ulquiorra: stops at the V apex
    m = (np.abs(JH[:, 2] - z) < 0.04) & (np.abs(JH[:, 0]) < 0.10) & (JH[:, 1] < 0)
    yf = JH[m, 1].min() if m.any() else JH[JH[:, 1] < 0, 1].min()
    rows.append([bm.verts.new((sx * hw, yf - 0.008, z)) for sx in (-1, 1)])
for p, q in zip(rows, rows[1:]): bm.faces.new((p[0], p[1], q[1], q[0]))   # x cross z = -y: faces the front
zme = bpy.data.meshes.new("Cloth_Zip"); bm.to_mesh(zme); bm.free(); zip_ = new_obj("Cloth_Zip", zme)
NEW.append((zip_, high_from(zip_, 2, soft), "Torso_00"))

# ---- black wrist trim over each sleeve cuff, black ankle cuffs over each trouser hem
EXTRAS = os.environ.get("ARR_EXTRAS", "1") == "1"   # 0 = no wrist/ankle cuffs, trims or leg stripes (Ulquiorra)
for side, xc, bone in ((("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")) if EXTRAS else ()):
    rp = radius_profile(pts("Cloth_Sleeve" + side), xc, SLV, SLV + 0.16, 32)
    c = ring("Cloth_Cuff" + side, xc, [(SLV + 0.13, rp + 0.008), (SLV + 0.11, rp + 0.022), (SLV + 0.005, rp + 0.022), (SLV - 0.015, rp + 0.008)], 32)
    NEW.append((c, high_from(c, 2, soft), bone))
for side, xc, bone in ((("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")) if EXTRAS else ()):
    AH = E_("ARR_ANKLE_H", "0.32")                           # ref: tall black ankle cuffs with a white trim line near the top
    rp = radius_profile(pts("Cloth_Pants" + side), xc, PH, PH + AH + 0.02, 32)
    a_ = ring("Cloth_Ankle" + side, xc, [(PH + AH, rp + 0.015), (PH + AH - 0.02, rp + 0.04), (PH + 0.005, rp + 0.04), (PH - 0.02, rp + 0.015)], 32)
    NEW.append((a_, high_from(a_, 2, soft), bone))
    tr = ring("Cloth_AnkleTrim" + side, xc, [(PH + AH - 0.05, rp + 0.042), (PH + AH - 0.06, rp + 0.05), (PH + AH - 0.085, rp + 0.05), (PH + AH - 0.095, rp + 0.042)], 32)
    NEW.append((tr, high_from(tr, 1, soft), bone))
    # black stripe down the OUTER side of the leg (ref: black lines from the waist piece down to the cuff)
    PHh = pts("Cloth_Pants" + side + "_HIGH"); sg = np.sign(xc); hw = E_("ARR_STRIPE_W", "0.03")
    bm = bmesh.new(); rows = []
    for z in np.linspace(PH + AH - 0.02, SZ0 + 0.05, 20):
        m = (np.abs(PHh[:, 2] - z) < 0.05) & (np.abs(PHh[:, 1]) < 0.08)
        xo = (PHh[m, 0] * sg).max() * sg if m.any() else xc + sg * 0.55
        rows.append([bm.verts.new((xo + sg * E_("ARR_STRIPE_OUT", "0.035"), yy, z)) for yy in ((-hw, hw) if sg > 0 else (hw, -hw))])
    for p, q in zip(rows, rows[1:]): bm.faces.new((q[0], q[1], p[1], p[0]))   # rows go DOWN: this winding faces outward
    sme = bpy.data.meshes.new("Cloth_Stripe" + side); bm.to_mesh(sme); bm.free(); st = new_obj("Cloth_Stripe" + side, sme)
    NEW.append((st, high_from(st, 2, soft), bone))
exec(_g[_g.index("exec(_src[_src.index(\"def finish(ob, bone):\"):])"):])
