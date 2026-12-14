# Time-skip ZORO outfit (user ref 2026-11-30, swords ignored). Reuses make_ichigo.py's helpers (fitted / wrap / high_from /
# finish + save) by executing its header and its finish block around Zoro's own pieces. HIGH + all-QUAD LOW per piece.
#   Cloth_Coat      long dark-green robe top, VERY deep open V (pecs + scar show), apex at the sash
#   Cloth_Lapel     darker green collar band along the V edges
#   Cloth_SleeveR/L full-length, slightly loose sleeves to the wrist
#   Cloth_SkirtR/L  the coat's long skirt to the ankle, flared (split below the crotch for R6 legs, like the hakama)
#   Cloth_BootR/L   black boots from the foot to mid-shin
#   Cloth_Haramaki  light-green belly band seen inside the V above the sash
#   Cloth_Sash      dark-red sash round the waist + Cloth_SashTail hanging from a knot on his left hip
# usage: blender -b --factory-startup --python make_zoro.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_ichigo.py")).read()
exec(_src[:_src.index("# ---- kosode")])

# ---- coat top: whole torso, very deep open V (apex at the sash)
V_APEX, V_TOP, V_W = 0.62, 2.0, 0.86   # v2: wider so the pecs + scar show (0.60 read too narrow)
vw = lambda z: V_W * np.clip((z - V_APEX) / (V_TOP - V_APEX), 0, 1) ** 0.85
def kos_keep(P, N):
    vcut = (P[:, 1] < -0.1) & (np.abs(P[:, 0]) < vw(P[:, 2]))
    neck = (N[:, 2] > 0.5) & (np.abs(P[:, 0]) < 0.42) & (np.abs(P[:, 1]) < 0.30)
    return ~vcut & ~neck
front = lambda c: c[1] < -0.1 and c[2] > V_APEX - 0.15
vcuts = [((0, 0, V_APEX), (1.0, 0, -V_W / (V_TOP - V_APEX)), front), ((0, 0, V_APEX), (1.0, 0, V_W / (V_TOP - V_APEX)), front)]
klo, khi = fitted("Cloth_Coat", "Body_Torso", kos_keep, 400, 0.035, ident, "Torso_00", vcuts)

# ---- lapel band along the V edges (sits on the coat, just outside the opening)
TP, _, _ = arrays(bpy.data.objects["Body_Torso"].data)
def front_y(x, z):
    m = (np.abs(TP[:, 0] - x) < 0.04) & (np.abs(TP[:, 2] - z) < 0.04) & (TP[:, 1] < 0)
    return float(TP[m, 1].min()) if m.any() else -0.6
cv = []; cf = []; ROWS = 16
for side in (-1, 1):
    base = len(cv)
    for i in range(ROWS + 1):
        z = V_APEX + 0.02 + (V_TOP - V_APEX - 0.02) * i / ROWS; w0 = float(vw(z))
        for xo in (w0 - 0.01, w0 + 0.045, w0 + 0.10):
            x = side * xo; cv.append((x, front_y(x, z) - 0.06, z))
    for i in range(ROWS):
        for j in range(2):
            q = (base + i * 3 + j, base + i * 3 + j + 1, base + (i + 1) * 3 + j + 1, base + (i + 1) * 3 + j)
            cf.append(q if side < 0 else q[::-1])
cme = bpy.data.meshes.new("Cloth_Lapel"); cme.from_pydata(cv, [], cf); cme.update(); col = new_obj("Cloth_Lapel", cme)
NEW.append((col, high_from(col, 2, lambda P, N: 0.004 * np.sin(P[:, 2] * 30)), "Torso_00"))

# ---- full-length sleeves, slightly loose
SLV_HEM = float(os.environ.get("ZORO_SLEEVE_HEM", "0.16"))   # v2: to the wrist
for side, xc, bone in (("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")):
    inner = np.sign(-xc)
    def sdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]
        w = np.clip((1.75 - z) / (1.75 - SLV_HEM), 0, 1)
        push = (0.03 + 0.07 * w + 0.010 * np.cos(4 * th + 0.4)) * (1 - 0.8 * np.clip(rn[:, 0] * inner, 0, 1))
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    fitted("Cloth_Sleeve" + side, "Body_Arm" + side, lambda P, N: P[:, 2] > SLV_HEM, 160, 0.035, sdef, bone,
           [((0, 0, SLV_HEM), (0, 0, 1.0), lambda c: abs(c[2] - SLV_HEM) < 0.2)])

# ---- long coat skirt to the ankle, flared like a robe (split below the crotch for R6 legs)
SK_HEM = float(os.environ.get("ZORO_SKIRT_HEM", "-1.70"))
for side, xc, bone in (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")):
    inner = np.sign(-xc)
    def hdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]; cin = np.clip(rn[:, 0] * inner, 0, 1)
        t = np.clip((-0.05 - z) / (-0.05 - SK_HEM), 0, 1) ** 1.15
        out = 0.30 * t * (1 - cin) ** 1.2 + 0.05 * t
        pull = -0.05 * ss(-0.45, -0.70, z) * cin ** 2
        fold = 0.020 * (0.3 + t) * np.cos(5 * th + 0.7)
        P = P.copy(); P[:, :2] += rn * (out + pull + fold)[:, None]; return P
    keep = lambda P, N: (P[:, 2] > SK_HEM) & ~((N[:, 2] > 0.5) & (P[:, 2] > -0.06))
    fitted("Cloth_Skirt" + side, "Body_Leg" + side, keep, 200, 0.045, hdef, bone,
           [((0, 0, SK_HEM), (0, 0, 1.0), lambda c: abs(c[2] - SK_HEM) < 0.2)])

# ---- black boots: foot to mid-shin (top hidden under the skirt hem)
BT_TOP = float(os.environ.get("ZORO_BOOT_TOP", "-1.38"))
for side, bone in (("R", "Right Leg_05"), ("L", "Left Leg_04")):
    fitted("Cloth_Boot" + side, "Body_Leg" + side, lambda P, N: P[:, 2] < BT_TOP, 60, 0.04, ident, bone,
           [((0, 0, BT_TOP), (0, 0, 1.0), lambda c: abs(c[2] - BT_TOP) < 0.2)])

# ---- rings: haramaki (belly band) + sash
def radius_profile(P, xc, zlo, zhi, NB):
    Q = P[(P[:, 2] > zlo) & (P[:, 2] < zhi)]; ang = np.arctan2(Q[:, 1], Q[:, 0] - xc); rad = np.hypot(Q[:, 0] - xc, Q[:, 1])
    idx = np.clip(np.digitize(ang, np.linspace(-np.pi, np.pi, NB + 1)) - 1, 0, NB - 1)
    r = np.array([rad[idx == i].max() if np.any(idx == i) else np.nan for i in range(NB)]); ok = ~np.isnan(r)
    return np.interp(np.arange(NB), np.arange(NB)[ok], r[ok], period=NB)
def ring(name, xc, rings, NB):
    bm = bmesh.new(); ang = np.linspace(-np.pi, np.pi, NB + 1)[:-1] + np.pi / NB
    vs = [[bm.verts.new((xc + math.cos(ang[i]) * r[i], math.sin(ang[i]) * r[i], z)) for i in range(NB)] for z, r in rings]
    for p, q in zip(vs, vs[1:]):
        for i in range(NB): bm.faces.new((p[i], p[(i + 1) % NB], q[(i + 1) % NB], q[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return new_obj(name, me)
NBS = 48
# v2: the haramaki is FITTED to the torso (gap 0.016, under the coat's 0.035). A ring sized from the max radius over a
# z-range stuck out through the coat all round (it showed front and back over the coat).
fitted("Cloth_Haramaki", "Body_Torso", lambda P, N: (P[:, 2] > 0.48) & (P[:, 2] < 1.02) & (np.abs(N[:, 2]) < 0.8) & (P[:, 1] < -0.05),   # v3: front only (2 dots poked through the coat back)
       120, 0.016, ident, "Torso_00",
       [((0, 0, 0.48), (0, 0, 1.0), lambda c: abs(c[2] - 0.48) < 0.2), ((0, 0, 1.02), (0, 0, 1.0), lambda c: abs(c[2] - 1.02) < 0.2)])
KP, _, _ = arrays(klo.data)
HP = np.vstack([arrays(bpy.data.objects[n].data)[0] for n in ("Cloth_SkirtR", "Cloth_SkirtL")])
wr = np.maximum(radius_profile(KP, 0, 0.0, 0.62, NBS), radius_profile(HP, 0, -0.16, 0.07, NBS))
# v2 SASH (user: "the scarf at his hips is messed up"): v1 was a flat band 0.64 tall, poking into the arms, with stubby
# tails. Now: a narrower band SLUNG at an angle (higher on his right, lower on his left hip), clamped inside the torso
# width so it never cuts into the arms, a soft KNOT on his left front hip, and two long pleated tails hanging to the knee.
SB_LO, SB_HI, TILT = -0.10, 0.36, 0.09   # v3: lower edge covers the skin strip at the leg tops
ang_ = np.linspace(-np.pi, np.pi, NBS + 1)[:-1] + np.pi / NBS
bm_s = bmesh.new(); rows_s = []
for z0, off in ((SB_HI + 0.02, 0.012), (SB_HI, 0.034), ((SB_HI + SB_LO) / 2, 0.040), (SB_LO, 0.034), (SB_LO - 0.02, 0.012)):
    rr = []
    for i in range(NBS):
        x = math.cos(ang_[i]) * (wr[i] + off); y = math.sin(ang_[i]) * (wr[i] + off)
        x = max(-1.045, min(1.045, x))                          # stay inside the torso width (arms start at |x| = 1)
        rr.append(bm_s.verts.new((x, y, z0 + TILT * x + 0.012 * math.sin(ang_[i] * 5))))
    rows_s.append(rr)
for p_, q_ in zip(rows_s, rows_s[1:]):
    for i in range(NBS): bm_s.faces.new((p_[i], p_[(i + 1) % NBS], q_[(i + 1) % NBS], q_[i]))
bmesh.ops.recalc_face_normals(bm_s, faces=bm_s.faces)
# knot: a squashed low sphere on the left front hip
kc = Vector((0.62, -0.62, 0.20 + TILT * 0.62))
ks = bmesh.ops.create_uvsphere(bm_s, u_segments=8, v_segments=6, radius=1.0)
for v_ in ks["verts"]: v_.co = kc + Vector((v_.co.x * 0.17, v_.co.y * 0.10, v_.co.z * 0.13))
sme_ = bpy.data.meshes.new("Cloth_Sash"); bm_s.to_mesh(sme_); bm_s.free(); sash = new_obj("Cloth_Sash", sme_)
NEW.append((sash, high_from(sash, 2, lambda P, N: 0.006 * np.sin(P[:, 2] * 40 + 3 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 3))), "Torso_00"))
# tails: two long pleated ribbons from the knot, hanging over the skirt front-left, widening and drifting outward
tv = []; tf = []
for (x0, sw, ln, ph, dx) in ((0.70, 0.24, 1.25, 0.0, 0.16), (0.52, 0.19, 0.95, 1.4, 0.06)):
    base = len(tv); RW = 14; CW = 5
    for i in range(RW + 1):
        u = i / RW; z = kc.z - 0.06 - ln * u; x = x0 + dx * u + 0.03 * math.sin(u * 4 + ph)
        y = -0.70 - 0.30 * u ** 1.3                                 # keeps ahead of the flaring skirt
        w = sw * (0.7 + 0.6 * u)
        for c in range(CW):
            t = c / (CW - 1) - 0.5
            tv.append((x + t * w, y - 0.025 * math.cos(c * math.pi) * (0.4 + u), z + 0.03 * t * math.sin(u * 3 + ph)))   # pleats
    for i in range(RW):
        for j in range(CW - 1): tf.append((base + i * CW + j, base + i * CW + j + 1, base + (i + 1) * CW + j + 1, base + (i + 1) * CW + j))
tme = bpy.data.meshes.new("Cloth_SashTail"); tme.from_pydata(tv, [], tf); tme.update(); tail = new_obj("Cloth_SashTail", tme)
NEW.append((tail, high_from(tail, 2, lambda P, N: 0.006 * np.sin(P[:, 2] * 25)), "Torso_00"))

exec(_src[_src.index("def finish(ob, bone):"):])
