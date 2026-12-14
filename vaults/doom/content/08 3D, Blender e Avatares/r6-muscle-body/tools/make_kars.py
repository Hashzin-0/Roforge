# KARS-style outfit (the user's reference 2026-12-02: bare ripped torso, dark purple neck wrap, purple shoulder cloth,
# metal forearm bracers, black briefs + belt + purple front loincloth, round knee pads over a purple band, tall dark boots
# with silver ankle rings). Reuses make_ichigo.py's helpers (fitted / high_from / ring / radius_profile / finish + save).
# HIGH + all-QUAD LOW per piece. Head, hair, headband and earrings come from the catalog hair (add_head.py).
#   Cloth_Scarf        bulky neck wrap round the head base (rounded ring, inner lips tucked in)
#   Cloth_Mantle       shoulder cloth on the torso: shoulder tops, outer chest strips, upper back (centre chest stays bare)
#   Cloth_CapR/L       the same cloth over each arm top (lidded, flared hem) so the shoulders read covered when arms swing
#   Cloth_BracerR/L    forearm bracers, ends pulled in to the skin   + Cloth_ArmRimR/L  silver rims at both bracer ends
#   Cloth_Briefs       torso part of the briefs (below the belt)    + Cloth_BriefR/L   leg tops (LIDDED, R6 legs swing)
#   Cloth_Belt         belt band over the briefs, shelves tucked in (belt rule: +0.022..0.03 over what it covers)
#   Cloth_Loin         purple front flap, tucked under the belt, hanging to the upper thigh (torso bone)
#   Cloth_BandR/L      purple cloth band round the knee, over the boot top
#   Cloth_BootR/L      tall dark boots from below the knee, shin plate bulge
#   Cloth_PadR/L       round knee pads (domed disc)                 + Cloth_LegRimR/L  silver pad rim + ankle ring
# usage: blender -b --factory-startup --python make_kars.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_ichigo.py")).read()
exec(_src[:_src.index("# ---- kosode")])
exec(_src[_src.index("def radius_profile"):_src.index("KP, _, _ = arrays(klo.data)")])   # radius_profile + ring helpers
E_ = lambda k, d: float(os.environ.get(k, d))
BONE = {"R": ("Right Arm_03", "Right Leg_05", -1.5, -0.5), "L": ("Left Arm_02", "Left Leg_04", 1.5, 0.5)}
BP = {n: arrays(bpy.data.objects[n].data)[0] for n in BODY}
def front_y(Ps, x, z, w=0.06):
    m = (np.abs(Ps[:, 0] - x) < w) & (np.abs(Ps[:, 2] - z) < w)
    return float(Ps[m, 1].min()) if m.any() else None
def radial(P, xc):
    r = P[:, :2] - np.array([xc, 0.0]); return r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
def torus(bm, centre, axis_u, axis_v, normal, R, r, NU=20, NV=6):
    c = Vector(centre); u = Vector(axis_u); v = Vector(axis_v); n = Vector(normal); vs = []
    for i in range(NU):
        a = 2 * math.pi * i / NU; d = u * math.cos(a) + v * math.sin(a)
        vs.append([bm.verts.new(c + d * (R + r * math.cos(2 * math.pi * j / NV)) + n * (r * math.sin(2 * math.pi * j / NV))) for j in range(NV)])
    for i in range(NU):
        for j in range(NV):
            bm.faces.new((vs[i][j], vs[(i + 1) % NU][j], vs[(i + 1) % NU][(j + 1) % NV], vs[i][(j + 1) % NV]))
def mesh_obj(name, bm):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
def limb_ring(name, src_objs, xc, z, half, out, bone):
    """thin rim ring round a limb piece: radius = that piece's max radius per angle in the band, + out; tucked shelves."""
    P = np.vstack([arrays(o.data)[0] for o in src_objs]); NB = 28
    r = radius_profile(P, xc, z - half - 0.03, z + half + 0.03, NB)
    ob = ring(name, xc, [(z + half + 0.01, r - 0.01), (z + half, r + out), (z - half, r + out), (z - half - 0.01, r - 0.01)], NB)
    return ob

# ---- neck wrap (scarf): rounded ring, bulky, both lips tucked (into the torso below, against the head above)
def se2(t, ax, ay, n=3.0):
    c, s = math.cos(t), math.sin(t); k = (abs(c) ** n + abs(s) ** n) ** (-1 / n); return c * ax * k, s * ay * k
SR = E_("KARS_SCARF_R", "0.80"); NBs = 32; angs = np.linspace(-np.pi, np.pi, NBs + 1)[:-1]
srows = [(0.50, 0.42, 1.84), (0.68, 0.58, 1.90), (SR, SR - 0.10, 1.96), (SR + 0.01, SR - 0.09, 2.02), (SR - 0.06, SR - 0.14, 2.07),
         (0.64, 0.60, 2.10), (0.60, 0.56, 2.05)]   # v3: top lowered 0.06 (v2 review: the wrap hid the mouth)
bm = bmesh.new(); vs = []
for ax, ay, z_ in srows:
    vs.append([bm.verts.new((*se2(t, ax, ay), z_ + 0.03 * max(0.0, math.sin(t)) * (z_ > 1.95))) for t in angs])
for p, q in zip(vs, vs[1:]):
    for i in range(NBs): bm.faces.new((p[i], p[(i + 1) % NBs], q[(i + 1) % NBs], q[i]))
scarf = mesh_obj("Cloth_Scarf", bm)
NEW.append((scarf, high_from(scarf, 2, lambda P, N: 0.010 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 7 + P[:, 2] * 30)), "Torso_00"))

# ---- mantle: shoulder tops + outer chest strips + upper back. Centre chest bare (|x| < MX at the front).
MX, MZ, MZB = E_("KARS_MANTLE_X", "0.60"), E_("KARS_MANTLE_Z", "1.30"), E_("KARS_MANTLE_ZB", "1.20")
def mkeep(P, N):
    neck = (N[:, 2] > 0.5) & (np.abs(P[:, 0]) < 0.42) & (np.abs(P[:, 1]) < 0.30)
    front_ok = (P[:, 1] > 0) | (np.abs(P[:, 0]) > MX)
    zlim = np.where(P[:, 1] > 0, MZB, MZ)
    return (P[:, 2] > zlim) & front_ok & ~neck
mcuts = [((0, 0, MZ), (0, 0, 1.0), lambda c: c[1] <= 0 and abs(c[2] - MZ) < 0.2),
         ((0, 0, MZB), (0, 0, 1.0), lambda c: c[1] > 0 and abs(c[2] - MZB) < 0.2),
         ((MX, 0, 0), (1.0, 0, 0), lambda c: c[1] < 0 and c[2] > MZ - 0.15 and abs(c[0] - MX) < 0.2),
         ((-MX, 0, 0), (1.0, 0, 0), lambda c: c[1] < 0 and c[2] > MZ - 0.15 and abs(c[0] + MX) < 0.2)]
def mdef(P):   # a little body: hangs slightly off the chest edge, hem lifted outward
    P = P.copy(); z = P[:, 2]; h = ss(MZ + 0.35, MZ, z)
    P[:, 1] -= 0.025 * h * (P[:, 1] < 0); P[:, 0] *= 1 + 0.02 * h; return P
fitted("Cloth_Mantle", "Body_Torso", mkeep, 300, 0.04, mdef, "Torso_00", mcuts)

# ---- shoulder caps on the arms (lid kept), flared hem, less flare on the inner side
CAPZ = E_("KARS_CAP_Z", "1.45")
for sd in ("R", "L"):
    abone, _, xc, _ = BONE[sd]; inner = np.sign(-xc)
    def cdef(P, xc=xc, inner=inner):
        rn = radial(P, xc); z = P[:, 2]; w = ss(1.85, CAPZ, z)
        push = (0.015 + 0.07 * w) * (1 - 0.85 * np.clip(rn[:, 0] * inner, 0, 1))
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    fitted("Cloth_Cap" + sd, "Body_Arm" + sd, lambda P, N: P[:, 2] > CAPZ, 160, 0.04, cdef, abone,
           [((0, 0, CAPZ), (0, 0, 1.0), lambda c: abs(c[2] - CAPZ) < 0.2)])

# ---- bracers on the forearms, ends pulled in to the skin, slightly wider toward the elbow
B0, B1 = E_("KARS_BRACER_LO", "0.40"), E_("KARS_BRACER_HI", "0.98")
BR = {}
for sd in ("R", "L"):
    abone, _, xc, _ = BONE[sd]
    def bdef(P, xc=xc):
        rn = radial(P, xc); z = P[:, 2]
        push = 0.022 * ss(B0, B1, z) - 0.038 * (ss(B0 + 0.06, B0, z) + ss(B1 - 0.06, B1, z))
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    BR[sd] = fitted("Cloth_Bracer" + sd, "Body_Arm" + sd, lambda P, N: (P[:, 2] > B0) & (P[:, 2] < B1), 120, 0.05, bdef, abone,
                    [((0, 0, B0), (0, 0, 1.0), lambda c: abs(c[2] - B0) < 0.2), ((0, 0, B1), (0, 0, 1.0), lambda c: abs(c[2] - B1) < 0.2)])
for sd in ("R", "L"):
    abone, _, xc, _ = BONE[sd]; lo = BR[sd][0]
    r1 = limb_ring("Cloth_ArmRim" + sd + "_a", [lo], xc, B0 + 0.07, 0.035, 0.022, abone)
    r2 = limb_ring("Cloth_ArmRim" + sd + "_b", [lo], xc, B1 - 0.07, 0.035, 0.022, abone)
    bm = bmesh.new(); bm.from_mesh(r1.data); bm.from_mesh(r2.data)
    bpy.data.objects.remove(r1, do_unlink=True); bpy.data.objects.remove(r2, do_unlink=True)
    rim = mesh_obj("Cloth_ArmRim" + sd, bm); NEW.append((rim, high_from(rim, 2, lambda P, N: 0.0 * P[:, 0]), abone))

# ---- briefs: torso part below the belt + lidded leg tops
BZ, LZ = E_("KARS_BRIEF_TOP", "0.24"), E_("KARS_BRIEF_LEG", "-0.26")
blo, bhi = fitted("Cloth_Briefs", "Body_Torso", lambda P, N: P[:, 2] < BZ, 200, 0.03, ident, "Torso_00",
                  [((0, 0, BZ), (0, 0, 1.0), lambda c: abs(c[2] - BZ) < 0.2)])
BL = {}
for sd in ("R", "L"):
    _, lbone, _, xl = BONE[sd]
    def brdef(P, xl=xl):   # v2: hem pulled in to the skin (v1 clip check: you could see up into the 0.03 gap from below)
        rn = radial(P, xl); P = P.copy(); P[:, :2] += rn * (-0.024 * ss(LZ + 0.07, LZ, P[:, 2]))[:, None]; return P
    BL[sd] = fitted("Cloth_Brief" + sd, "Body_Leg" + sd, lambda P, N: P[:, 2] > LZ, 200, 0.03, brdef, lbone,
                    [((0, 0, LZ), (0, 0, 1.0), lambda c: abs(c[2] - LZ) < 0.2)])
# ---- belt over the briefs (shelves tucked at top and bottom)
BPs = np.vstack([arrays(o.data)[0] for o in (blo, BL["R"][0], BL["L"][0])]); NBb = 48
wr = radius_profile(BPs, 0, -0.02, 0.24, NBb)
belt = ring("Cloth_Belt", 0.0, [(0.235, wr - 0.01), (0.22, wr + 0.028), (0.05, wr + 0.028), (0.035, wr - 0.01)], NBb)
NEW.append((belt, high_from(belt, 2, lambda P, N: 0.003 * np.sin(P[:, 2] * 80)), "Torso_00"))

# ---- loincloth: front flap tucked under the belt, hanging to the upper thigh, standing a little off the legs
LT, LB, LW0, LW1 = 0.17, E_("KARS_LOIN_BOT", "-0.68"), 0.40, 0.50   # v2: longer + wider (reference)
FRONT = np.vstack([BPs, BP["Body_LegR"], BP["Body_LegL"]])
NXl, NZl = 10, 10; lv = []
for j in range(NZl + 1):
    z = LT + (LB - LT) * j / NZl; t = j / NZl; w = LW0 + (LW1 - LW0) * t
    for i in range(NXl + 1):
        x = -w + 2 * w * i / NXl
        fy = min(v for v in (front_y(FRONT, x, z), front_y(FRONT, x, z, 0.12), -0.3) if v is not None)
        off = 0.018 + 0.09 * t ** 1.3
        lv.append((x, fy - off - 0.012 * t * math.sin(x * 16 + 0.6), z))
lf = [(j * (NXl + 1) + i, j * (NXl + 1) + i + 1, (j + 1) * (NXl + 1) + i + 1, (j + 1) * (NXl + 1) + i) for j in range(NZl) for i in range(NXl)]
lme = bpy.data.meshes.new("Cloth_Loin"); lme.from_pydata(lv, [], lf); lme.update()
bm = bmesh.new(); bm.from_mesh(lme); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.faces.ensure_lookup_table()
if bm.faces[0].normal.y > 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)   # face the front (-y)
bm.to_mesh(lme); bm.free(); loin = new_obj("Cloth_Loin", lme)
NEW.append((loin, high_from(loin, 2, lambda P, N: 0.004 * np.sin(P[:, 0] * 40)), "Torso_00"))

# ---- boots, knee band, knee pads, rims
KT, KB_, BT = E_("KARS_BAND_TOP", "-0.88"), E_("KARS_BAND_BOT", "-1.20"), E_("KARS_BOOT_TOP", "-1.06")
AZ = E_("KARS_ANKLE_Z", "-1.62"); KZ = E_("KARS_KNEE_Z", "-1.03")
for sd in ("R", "L"):
    _, lbone, _, xl = BONE[sd]; inner = np.sign(-xl)
    def btdef(P, xl=xl):
        rn = radial(P, xl); z = P[:, 2]; fr = np.clip(-rn[:, 1], 0, 1)
        shin = 0.03 * fr ** 2 * ss(BT, BT - 0.12, z) * ss(AZ - 0.05, AZ + 0.12, z)
        flare = 0.02 * ss(BT - 0.2, BT, z)
        P = P.copy(); P[:, :2] += rn * (shin + flare)[:, None]; return P
    boot = fitted("Cloth_Boot" + sd, "Body_Leg" + sd, lambda P, N: P[:, 2] < BT, 120, 0.04, btdef, lbone,
                  [((0, 0, BT), (0, 0, 1.0), lambda c: abs(c[2] - BT) < 0.2)])
    def kdef(P, xl=xl):
        rn = radial(P, xl); z = P[:, 2]
        push = 0.012 * np.sin(np.arctan2(rn[:, 1], rn[:, 0]) * 6) - 0.055 * ss(KT - 0.07, KT, z) - 0.01 * ss(KB_ + 0.07, KB_, z)
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    fitted("Cloth_Band" + sd, "Body_Leg" + sd, lambda P, N: (P[:, 2] < KT) & (P[:, 2] > KB_), 120, 0.08, kdef, lbone,
           [((0, 0, KT), (0, 0, 1.0), lambda c: abs(c[2] - KT) < 0.2), ((0, 0, KB_), (0, 0, 1.0), lambda c: abs(c[2] - KB_) < 0.2)])
    # knee pad: domed disc on the front of the knee
    fy = front_y(BP["Body_Leg" + sd], xl, KZ, 0.1); PR = E_("KARS_PAD_R", "0.27")
    yb = fy - 0.085
    bm = bmesh.new(); res = bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=8, radius=1.0)
    for v_ in bm.verts:
        x, y, z = v_.co; v_.co = Vector((xl + x * PR, yb + min(y, 0.0) * 0.10 + max(y, 0.0) * 0.02, KZ + z * PR * 1.08))
    pad = mesh_obj("Cloth_Pad" + sd, bm); NEW.append((pad, high_from(pad, 2, lambda P, N: 0.0 * P[:, 0]), lbone))
    # rims: pad rim (torus in the xz plane) + ankle ring round the boot
    bm = bmesh.new(); torus(bm, (xl, yb - 0.015, KZ), (1, 0, 0), (0, 0, 1.08), (0, -1, 0), PR * 0.97, 0.028, 24, 6)
    ank = limb_ring("tmp_ank", [boot[0]], xl, AZ, 0.035, 0.024, lbone); bm.from_mesh(ank.data); bpy.data.objects.remove(ank, do_unlink=True)
    rim = mesh_obj("Cloth_LegRim" + sd, bm); NEW.append((rim, high_from(rim, 2, lambda P, N: 0.0 * P[:, 0]), lbone))
exec(_src[_src.index("def finish(ob, bone):"):])
