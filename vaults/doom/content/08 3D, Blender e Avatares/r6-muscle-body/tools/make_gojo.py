# GOJO-style school uniform (user pick 2026-11-30; test of the new one-command pipeline). Reuses make_ichigo.py's helpers
# (fitted / high_from / finish + save) like make_zoro.py. HIGH + all-QUAD LOW per piece.
#   Cloth_Jacket      dark navy jacket, CLOSED front, whole torso (no V)
#   Cloth_HemR/L      (OFF since v5: read as a skirt) the jacket's skirt to mid-thigh; GOJO_HEM_ON=1 brings it back
#   Cloth_Collar      tall stiff stand-up collar round the head base (rounded-square ring, double wall + rim), stops
#                     below the mouth so the face still reads (face mouth sits ~30% up the head)
#   Cloth_SleeveR/L   full-length sleeves, a little loose
#   Cloth_PantsR/L    loose straight trousers to the ankle, each leg with a COVERED TOP (lid) for R6 leg swings
#   Cloth_ShoeR/L     black shoes, low
#   Cloth_Button      the gold spiral button on the collar (painted, 48-tri ball, like Luffy's buttons)
# usage: blender -b --factory-startup --python make_gojo.py -- <painted_high_body.blend> <low_body.blend> <out_prefix>
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_ichigo.py")).read()
exec(_src[:_src.index("# ---- kosode")])
E_ = lambda k, d: float(os.environ.get(k, d))
from mathutils import Matrix
# ---- jacket body: whole torso, closed
jkeep0 = lambda P, N: ~((N[:, 2] > 0.5) & (np.abs(P[:, 0]) < 0.42) & (np.abs(P[:, 1]) < 0.30))
# OPTIONAL (off by default; Ulquiorra 2026-12-01): GOJO_V="apex_z,top_half_width" opens a V at the front (shows the hole +
# the "4"), GOJO_HOLE="x,z,r" leaves a round hole through the jacket (front + back) for a Hollow hole through the body
_V = [float(v) for v in os.environ["GOJO_V"].split(",")] if os.environ.get("GOJO_V") else None
_H = [float(v) for v in os.environ["GOJO_HOLE"].split(",")] if os.environ.get("GOJO_HOLE") else None
_THRU = os.environ.get("GOJO_HOLE_THRU", "1") == "1"
def jkeep(P, N):
    k = jkeep0(P, N)
    if _V:
        w = _V[1] * np.clip((P[:, 2] - _V[0]) / (1.95 - _V[0]), 0, 1)
        k &= ~((P[:, 1] < 0) & (np.abs(P[:, 0]) < w) & (P[:, 2] > _V[0]))
    if _H:
        inh = np.hypot(P[:, 0] - _H[0], P[:, 2] - _H[1]) < _H[2] + 0.01
        # THRU=1: open front AND back. THRU=0 (Ulquiorra, user: "you only see the hole from the front in the anime"): drop only
        # the body's tunnel-WALL faces (normals sideways), keep the jacket BACK so it covers the hole from behind
        k &= ~(inh if _THRU else (inh & (np.abs(N[:, 1]) < 0.5)))
    return k
def jdrop(P):                       # v4: the jacket's bottom edge hangs 0.14 lower so it OVERLAPS the skirt all round
    P = P.copy(); P[:, 2] -= 0.14 * ss(0.14, 0.0, P[:, 2]); return P   # (Studio: skin at the waist front + side under the arm)
def jshape(P):                      # v8 JACKET SHAPE (user 2026-12-01: "a jacket isn't a cube; give it a shape so shadows fall
    # under it"). OUTWARD-only moves, so nothing can clip into the body: a rounded chest volume (its underside turns down =
    # real shadow), a flared hem, a raised front closing edge. GOJO_SHAPE=0 = the v6/v7 shape.
    P = jdrop(P)
    if os.environ.get("GOJO_SHAPE", "1") == "0": return P
    x, y, z = P[:, 0], P[:, 1], P[:, 2]; ym = max(-y.min(), 1e-6)
    front = ss(0.25, 0.85, -y / ym)
    chest = np.exp(-(x / 0.80) ** 2) * ss(0.85, 1.30, z) * ss(1.88, 1.60, z)   # ONE volume across the chest (two bumps read as a bra)
    P[:, 1] -= E_("GOJO_CHEST", 0.06) * chest * front
    flare = ss(0.40, -0.14, z)
    P[:, 0] *= 1 + E_("GOJO_FLARE", 0.045) * flare
    P[:, 1] *= 1 + E_("GOJO_FLARE", 0.045) * 2.0 * flare
    plk = ss(0.015, 0.035, x) * ss(0.17, 0.14, x) * front * ss(0.05, 0.25, z) * ss(1.9, 1.75, z)
    P[:, 1] -= E_("GOJO_PLACKET", 0.012) * plk
    return P
VC = []
if _V:   # slice the low quads exactly ON each V edge (otherwise the V is a staircase of whole quads)
    for s_ in (-1, 1):
        nx, nz = (1.95 - _V[0]), -s_ * _V[1]; ln = math.hypot(nx, nz)
        VC.append(((0.0, 0.0, _V[0]), (nx / ln, 0.0, nz / ln),
                   lambda c, s_=s_: c[1] < 0 and c[2] > _V[0] - 0.1 and abs(abs(c[0]) - _V[1] * max(0.0, (c[2] - _V[0]) / (1.95 - _V[0]))) < 0.25 and c[0] * s_ >= -0.05))
jlo, jhi = fitted("Cloth_Jacket", "Body_Torso", jkeep, 400, 0.035, jshape, "Torso_00", VC)
if _H and _THRU:   # ROUND HOLE through the jacket = the proper BOOLEAN workflow (user 2026-12-01: "simple boolean modifier"):
    # a Boolean needs a CLOSED solid. Our cloth is a single sheet, so v1's straight Boolean merged the cutter INTO the jacket
    # (y -2..2, a fin down the back). Fix: 1) SOLIDIFY (real thickness, closed shell, rims on every edge)  2) BOOLEAN
    # DIFFERENCE (Exact) with a cylinder  3) delete the hidden inner shell except round the hole (its wall stays), so the
    # tri count + texture space barely change and the hole edge has real thickness.
    _bm = bmesh.new(); bmesh.ops.create_cone(_bm, cap_ends=True, cap_tris=False, segments=40, radius1=_H[2], radius2=_H[2], depth=4.0)
    bmesh.ops.transform(_bm, matrix=Matrix.Translation((_H[0], 0, _H[1])) @ Matrix.Rotation(math.pi / 2, 4, 'X'), verts=_bm.verts)
    _cm = bpy.data.meshes.new("JHoleCut"); _bm.to_mesh(_cm); _bm.free(); _co = bpy.data.objects.new("JHoleCut", _cm); bpy.context.scene.collection.objects.link(_co)
    TH_ = E_("GOJO_CLOTH_THICK", "0.014")
    for _o in (jlo, jhi):
        _co.matrix_world = _o.matrix_world.copy()
        sd = _o.modifiers.new("Thick", 'SOLIDIFY'); sd.thickness = TH_; sd.offset = -1.0; sd.use_rim = True
        bo = _o.modifiers.new("JHole", 'BOOLEAN'); bo.operation = 'DIFFERENCE'; bo.solver = 'EXACT'; bo.object = _co
        _o.modifiers.move(_o.modifiers.find("Thick"), 0); _o.modifiers.move(_o.modifiers.find("JHole"), 1)
        with bpy.context.temp_override(object=_o, active_object=_o):
            bpy.ops.object.modifier_apply(modifier="Thick"); bpy.ops.object.modifier_apply(modifier="JHole")
        # the hidden INNER shell = faces pointing IN toward the body (the shell_vertex_group output was unreliable: 0 verts
        # on the low, ~all on the high). Delete them, except round the hole where they form the wall's inner edge.
        bm_ = bmesh.new(); bm_.from_mesh(_o.data); bm_.faces.ensure_lookup_table()
        def inner(f):
            c = f.calc_center_median(); a = Vector((0.0, 0.05, min(max(c.z, 0.25), 1.75))); r = c - a
            return r.length > 1e-6 and f.normal.dot(r.normalized()) < -0.3
        far = lambda f: math.hypot(f.calc_center_median().x - _H[0], f.calc_center_median().z - _H[1]) > _H[2] + 0.03
        dl = [f for f in bm_.faces if inner(f) and far(f)]
        bmesh.ops.delete(bm_, geom=dl, context='FACES')
        bmesh.ops.delete(bm_, geom=[v for v in bm_.verts if not v.link_faces], context='VERTS')
        bm_.to_mesh(_o.data); bm_.free(); _o.data.update()
        if _o.vertex_groups:   # the boolean's NEW verts have no bone weight -> they stretch into a fin at export. Re-weight ALL.
            cnt = {g.index: 0 for g in _o.vertex_groups}
            for v in _o.data.vertices:
                for g in v.groups:
                    if g.weight > 0.5: cnt[g.group] += 1
            _o.vertex_groups[max(cnt, key=cnt.get)].add(list(range(len(_o.data.vertices))), 1.0, 'REPLACE')
        print("JHOLE", _o.name, "deleted inner", len(dl), "verts now", len(_o.data.vertices), "front(y<0)", sum(1 for v in _o.data.vertices if v.co.y < 0))
    bpy.data.objects.remove(_co, do_unlink=True)
# ---- jacket hem over the upper legs: OFF by default (v5, user's friend: "looks kinda like a skirt"; R6 legs swing apart,
# so a skirt split per leg reads as a skirt). The jacket ends at the hips (jdrop overlaps the trousers). GOJO_HEM_ON=1 = old look.
HEM = E_("GOJO_HEM", "-0.62")
for side, xc, bone in ((("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")) if os.environ.get("GOJO_HEM_ON") == "1" else ()):
    inner = np.sign(-xc)
    def jdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]; cin = np.clip(rn[:, 0] * inner, 0, 1)
        t = np.clip((-0.02 - z) / (-0.02 - HEM), 0, 1)
        out = (0.06 + 0.12 * t) * (1 - 0.45 * cin) + 0.012 * np.cos(4 * th + 0.5) * t   # v3: inner side less pulled in (back-hip speck)
        P = P.copy(); P[:, :2] += rn * out[:, None]
        P[:, 2] += 0.22 * ss(-0.16, 0.0, z)          # v2: the skirt's top edge rises OVER the jacket bottom (overlap, not butt):
        return P                                     # clip_check found a skin ring at the waist where the two only touched
    fitted("Cloth_Hem" + side, "Body_Leg" + side, lambda P, N: (P[:, 2] > HEM) & ~((N[:, 2] > 0.5) & (P[:, 2] > -0.06)), 200, 0.05, jdef, bone,
           [((0, 0, HEM), (0, 0, 1.0), lambda c: abs(c[2] - HEM) < 0.2)])
# ---- sleeves
SLV = E_("GOJO_SLEEVE_HEM", "0.14")
for side, xc, bone in (("R", -1.5, "Right Arm_03"), ("L", 1.5, "Left Arm_02")):
    inner = np.sign(-xc)
    def sdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); w = np.clip((1.75 - P[:, 2]) / (1.75 - SLV), 0, 1)
        cuff = 1 - 0.85 * ss(SLV + 0.30, SLV, P[:, 2])          # v5: taper IN at the cuff (posed check: a swung arm showed skin up the wide cuff)
        push = (0.03 * (0.4 + 0.6 * cuff) + 0.06 * w * cuff + 0.010 * np.cos(4 * th + 0.4)) * (1 - 0.8 * np.clip(rn[:, 0] * inner, 0, 1))
        P = P.copy(); P[:, :2] += rn * push[:, None]; return P
    fitted("Cloth_Sleeve" + side, "Body_Arm" + side, lambda P, N: P[:, 2] > SLV, 160, 0.035, sdef, bone,
           [((0, 0, SLV), (0, 0, 1.0), lambda c: abs(c[2] - SLV) < 0.2)])
# ---- loose trousers (under the hem, gap 0.03)
PH = E_("GOJO_PANTS_HEM", "-1.80")
for side, xc, bone in (("R", -0.5, "Right Leg_05"), ("L", 0.5, "Left Leg_04")):
    inner = np.sign(-xc)
    def pdef(P, xc=xc, inner=inner):
        r = P[:, :2] - np.array([xc, 0.0]); rn = r / np.maximum(np.linalg.norm(r, axis=1, keepdims=True), 1e-6)
        th = np.arctan2(r[:, 1], r[:, 0]); z = P[:, 2]; cin = np.clip(rn[:, 0] * inner, 0, 1)
        t = np.clip((-0.4 - z) / (-0.4 - PH), 0, 1)
        out = (0.02 + 0.07 * t) * (1 - 0.6 * cin) + 0.014 * np.cos(5 * th + 1.1) * t
        P = P.copy(); P[:, :2] += rn * out[:, None]; return P
    # v5: KEEP the leg-top faces = a covered top like the sleeves (user: when the legs animate, the pants were "non existent
    # at the top" and the bare leg showed). R6 legs rotate on their own, so every leg piece needs its own lid.
    fitted("Cloth_Pants" + side, "Body_Leg" + side, lambda P, N: P[:, 2] > PH, 200, 0.03, pdef, bone,
           [((0, 0, PH), (0, 0, 1.0), lambda c: abs(c[2] - PH) < 0.2)])
# ---- shoes
ST = E_("GOJO_SHOE_TOP", "-1.66")
for side, bone in (("R", "Right Leg_05"), ("L", "Left Leg_04")):
    fitted("Cloth_Shoe" + side, "Body_Leg" + side, lambda P, N: P[:, 2] < ST, 60, 0.045, ident, bone,
           [((0, 0, ST), (0, 0, 1.0), lambda c: abs(c[2] - ST) < 0.2)])
# ---- tall stand-up collar: rounded-square ring round the head base (R6 head ~1.2 wide, corners ~0.75 from centre)
CA, CZ0, CZ1, CT = E_("GOJO_COLLAR_R", "0.69"), E_("GOJO_COLLAR_BOT", "1.93"), E_("GOJO_COLLAR_TOP", "2.30"), 0.055   # user: the tall collar over the mouth "lwk tuff" - keep it
NB = 32; ang = np.linspace(-np.pi, np.pi, NB + 1)[:-1]
def se(t, a, n=4.0):
    c, s = math.cos(t), math.sin(t); k = (abs(c) ** n + abs(s) ** n) ** (-1 / n); return c * a * k, s * a * k
rows = [(CA * 0.68, CZ0 - 0.10), (CA, CZ0), (CA, CZ1 - 0.02), (CA + CT * 0.5, CZ1 + 0.012), (CA + CT, CZ1 - 0.02), (CA + CT + 0.01, CZ0 + 0.02), (CA + CT + 0.03, CZ0 - 0.04), (CA * 0.70, CZ0 - 0.12)]   # v4: inner + outer SHELF tucked into the jacket closes the underside (head skin showed under the collar in Studio)  # inner -> rim -> outer -> flare onto shoulders
bm = bmesh.new(); vs = []
for r_, z_ in rows:
    vs.append([bm.verts.new((*se(t, r_ + 0.02 * max(0.0, -math.sin(t)) * (z_ > CZ0 + 0.1)), z_ + 0.03 * max(0.0, math.sin(t)) * (z_ > CZ1 - 0.1))) for t in ang])   # a touch taller at the back
CGAP = E_("GOJO_COLLAR_GAP", "0")   # OPTIONAL: half-angle (radians) of an opening at the FRONT of the collar (Ulquiorra)
for p, q in zip(vs, vs[1:]):
    for i in range(NB):
        mid = (ang[i] + ang[(i + 1) % NB] + (2 * np.pi if i == NB - 1 else 0)) / 2
        if CGAP > 0 and abs((mid + np.pi / 2 + np.pi) % (2 * np.pi) - np.pi) < CGAP: continue
        bm.faces.new((p[i], p[(i + 1) % NB], q[(i + 1) % NB], q[i]))
if CGAP > 0:   # CAP both front ends (v12: the double wall was left open = hollow white loops beside the face). All quads.
    has = [bool(set(vs[0][i].link_faces) & set(vs[0][(i + 1) % NB].link_faces)) for i in range(NB)]
    for i in range(NB):
        if has[i] != has[i - 1]:
            c_ = [r_[i] for r_ in vs]; n_ = len(c_)
            for k in range(n_ // 2 - 1): bm.faces.new((c_[k], c_[k + 1], c_[n_ - 2 - k], c_[n_ - 1 - k]))
    print("COLLAR caps", sum(has[i] != has[i - 1] for i in range(NB)))
bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')   # loose verts left by the gap
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
cme = bpy.data.meshes.new("Cloth_Collar"); bm.to_mesh(cme); bm.free(); col = new_obj("Cloth_Collar", cme)
NEW.append((col, high_from(col, 2, lambda P, N: 0.003 * np.sin(np.arctan2(P[:, 1], P[:, 0]) * 12)), "Torso_00"))
# ---- gold spiral button on the collar's front-right (his right = -x)
bx, by = se(-math.pi / 2 - 0.42, CA + CT + 0.01); bz = (CZ0 + CZ1) / 2 + 0.02
bm = bmesh.new(); res = bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=1.0)
nrm = Vector((bx, by, 0)).normalized()
for v_ in res["verts"]:
    loc = Vector((v_.co.x * 0.10, v_.co.y * 0.10, v_.co.z * 0.10)); loc = loc - nrm * (loc.dot(nrm) * 0.55)   # flattened onto the collar
    v_.co = Vector((bx, by, bz)) + nrm * 0.035 + loc
bme = bpy.data.meshes.new("Cloth_Button"); bm.to_mesh(bme); bm.free(); btn = new_obj("Cloth_Button", bme)
NEW.append((btn, high_from(btn, 2, lambda P, N: 0.0 * P[:, 0]), "Torso_00"))
exec(_src[_src.index("def finish(ob, bone):"):])
