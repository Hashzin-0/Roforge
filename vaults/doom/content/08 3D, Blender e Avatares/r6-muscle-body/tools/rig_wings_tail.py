# RIG wings + tail and key a seamless IDLE (Ulquiorra Segunda Etapa, 2026-12-02). Rigid pieces on joints (R6 style), so the same setup
# works as Motor6Ds in Studio: WingL/R (FurWing follows), Tail split into NSEG overlapping segments Tail01..; pivots saved as json.
# usage: blender -b --factory-startup <char.blend> --python rig_wings_tail.py -- <out.blend>
import bpy, bmesh, sys, math, json
import numpy as np
from mathutils import Matrix
OUT = sys.argv[-1]; RIG = bpy.data.objects["Object_4"]; NSEG, SIDES, FR, NR = 10, 6, 192, 90         # 192 frames @ 30 fps = 6.4 s loop = 2 breaths
T = bpy.data.objects["Tail"]; me = T.data; P = np.array([v.co[:] for v in me.vertices]); step = NR // NSEG
C = P[:NR * SIDES].reshape(NR, SIDES, 3).mean(1); piv = [C[max(k * step - 1, 0)] for k in range(NSEG)]; segs = []
for k in range(NSEG):
    o = T.copy(); o.data = me.copy(); o.name = o.data.name = f"Tail{k + 1:02d}"; bpy.context.scene.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); lo, hi = max(k * step - 1, 0), ((k + 1) * step if k < NSEG - 1 else NR + 999)
    def keep(f):
        i = [v.index for v in f.verts]
        if max(i) >= NR * SIDES: return k == NSEG - 1          # tuft locks stay with the last segment
        r = [q // SIDES for q in i]
        return min(r) >= lo and max(r) <= hi and (len(set(r)) > 1 or (min(r) == 0 and k == 0) or (min(r) == NR - 1 and k == NSEG - 1))
    dead = [f for f in bm.faces if not keep(f)]
    if k:                                                    # first ring tucks inside the previous segment: no gap when the joint bends
        first = [v for v in bm.verts if v.index // SIDES == lo and v.index < NR * SIDES]; c = sum((v.co for v in first[1:]), first[0].co.copy()) / SIDES
        for v in first: v.co = c + (v.co - c) * .88
    bmesh.ops.delete(bm, geom=dead, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(o.data); print("SEG", o.name, "faces", len(bm.faces), "non-quads", sum(len(f.verts) != 4 for f in bm.faces)); bm.free(); segs.append(o)
bpy.data.objects.remove(T, do_unlink=True)
# each wing = 3 rigid panels HINGED ALONG ITS FINGERS (user: one stiff board "looks kinda unnatural"): Wing (arm + inner skin), WingMid (folds on
# finger 1, carries finger 2), WingTip (folds on finger 2, carries the outer bone). The hinge runs down the finger, so seams stay closed.
def islands(me):
    par = list(range(len(me.vertices)))
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for e in me.edges: par[f(e.vertices[0])] = f(e.vertices[1])
    d = {}
    for i in range(len(par)): d.setdefault(f(i), []).append(i)
    return sorted(d.values())
HINGE = {}; OVER = .17
for s in "LR":
    w = bpy.data.objects["Wing" + s]; isl = islands(w.data); assert len(isl) == 7, len(isl); V = np.array([v.co[:] for v in w.data.vertices])
    ax = lambda q: (V[isl[q][:8]].mean(0), V[isl[q][-8:]].mean(0))          # finger tube: first ring centre -> last ring centre
    for nm, keepI, q in (("WingMid", (1, 6), 5), ("WingTip", (0, 4), 6)):
        o = w.copy(); o.data = w.data.copy(); o.name = o.data.name = nm + s; bpy.context.scene.collection.objects.link(o); ks = {i for k in keepI for i in isl[k]}
        bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); fan_ = isl[keepI[0]]
        for k_ in range(2):                                  # OVERLAP: the fan's hinge edge runs on past the finger, or the fold shows a slit
            for i_ in range(13):
                g_ = k_ * 247 + i_ * 19; e_, p_ = bm.verts[fan_[g_ + 18]], bm.verts[fan_[g_ + 17]]; d2 = e_.co - p_.co
                if d2.length > 1e-6: e_.co += d2.normalized() * OVER
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in ks], context='VERTS'); bm.to_mesh(o.data); bm.free()
        C_ = V[isl[q]].reshape(-1, 8, 3).mean(1); c0 = C_.mean(0); d_ = np.linalg.svd(C_ - c0)[2][0]; d_ = d_ * np.sign(d_ @ (C_[0] - C_[-1])); HINGE[nm + s] = (c0 + d_ * ((C_[0] - c0) @ d_), d_)   # best-fit line through the (curved) finger
    ks = {i for k in (2, 3, 5) for i in isl[k]}; bm = bmesh.new(); bm.from_mesh(w.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in ks], context='VERTS'); bm.to_mesh(w.data); bm.free()
WP = {"WingL": (.42, .46, 1.76), "WingR": (-.42, .46, 1.76)}
bpy.context.view_layer.objects.active = RIG; RIG.hide_set(False); bpy.ops.object.mode_set(mode='EDIT'); eb = RIG.data.edit_bones
def add(n, h, parent):
    b = eb.new(n); b.head = h; b.tail = (h[0], h[1], h[2] + .4); b.roll = 0; b.parent = eb[parent]
for n, h in WP.items(): add("J_" + n, h, "Torso_00")
for s in "LR":
    add("J_WingMid" + s, tuple(HINGE["WingMid" + s][0]), "J_Wing" + s); add("J_WingTip" + s, tuple(HINGE["WingTip" + s][0]), "J_WingMid" + s)
for k in range(NSEG): add(f"J_Tail{k + 1:02d}", tuple(piv[k]), "Torso_00" if k == 0 else f"J_Tail{k:02d}")
bpy.ops.object.mode_set(mode='OBJECT')
for o in bpy.data.objects:
    if o.type != 'MESH': continue
    b = "J_" + o.name if (o.name in WP or o.name in HINGE or o in segs) else "J_Wing" + o.name[-1] if o.name.startswith("FurWing") else None
    if b:
        o.vertex_groups.clear(); o.vertex_groups.new(name=b).add(range(len(o.data.vertices)), 1.0, 'REPLACE')
for o in bpy.data.objects:                                   # HAIR rides the head bone (user: "the hair is supposed to be part of the head"): it had no bone at all
    if o.type == 'MESH' and o.name.startswith("Hair"):
        mw = o.matrix_world.copy()
        for m in [m for m in o.modifiers if m.type == 'ARMATURE']: o.modifiers.remove(m)
        o.parent = RIG; o.parent_type = 'BONE'; o.parent_bone = "Head_01"; bpy.context.view_layer.update(); o.matrix_world = mw; print("HAIR", o.name, "-> Head_01")
BODY = {"torso": "Torso_00", "head": "Head_01", "armL": "Left Arm_02", "armR": "Right Arm_03", "legL": "Left Leg_04", "legR": "Right Leg_05"}
ANIM = [b.name for b in RIG.pose.bones if b.name.startswith("J_")] + list(BODY.values())
for n in ANIM: RIG.pose.bones[n].rotation_mode = 'QUATERNION'
bpy.context.view_layer.update(); BZ = {n: RIG.pose.bones[n].bone.matrix_local.copy() for n in ANIM}; B0 = {n: RIG.pose.bones[n].matrix_basis.copy() for n in ANIM}; PREV = {}
def setR(n, R, up=0.0):                                      # R = rotation in RIG space about the bone head, on top of the rest pose; up = lift in studs (torso only)
    m = BZ[n]; h = Matrix.Translation(m.to_translation()); B = B0[n] @ m.inverted() @ (Matrix.Translation((0, 0, up)) @ h @ R.to_4x4() @ h.inverted()) @ m; q = B.to_quaternion()
    if n in PREV and PREV[n].dot(q) < 0: q.negate()
    PREV[n] = q.copy(); RIG.pose.bones[n].rotation_quaternion = q; RIG.pose.bones[n].location = B.to_translation()
ROT = lambda d, a: Matrix.Rotation(math.radians(d), 3, a)
W_ = 2 * math.pi
def breath(t): a = 2 * W_ * t; return math.sin(a - .45 * math.sin(a))                         # 2 per loop: quicker in, slower out
def ruffle(t, c=.61, w=.05): x = ((t - c + .5) % 1) - .5; return math.exp(-(x / w) ** 2) * math.cos(x / w * 2.6)   # one small shiver per loop
# STYLES (user could not put the problem into words -> pick a letter). +X rotation leans FORWARD (front is -y): the first idle breathed backwards.
STY = {"A_Calm":     dict(chest=2.0, base=0, headx=0, arm=2.5, armbase=3, root=1.5, rbase=0, fold=1.35, fbase=0, flap=0, hover=0, legs=0, tail=1.1, tcyc=2),
       "B_Menacing": dict(chest=3.0, base=7, headx=-5, arm=3.0, armbase=9, root=2.0, rbase=7, fold=1.9, fbase=-2, flap=0, hover=0, legs=0, tail=1.5, tcyc=3),
       "C_Hover":    dict(chest=1.5, base=4, headx=-2, arm=2.0, armbase=7, root=0.6, rbase=3, fold=0.6, fbase=0, flap=15, hover=.16, legs=9, tail=1.2, tcyc=2)}
def flapw(u, lag): a = 4 * W_ * (u - lag); return math.sin(a - .55 * math.sin(a + .6))           # 4 beats per loop: strong down-beat, slower lift
def pose(t, S):
    out = {}; b = breath(t); fl = S["flap"]; sway = 1.2 * math.sin(W_ * t)
    up = S["hover"] * (-flapw(t, .10) * .55 + .45 * math.sin(W_ * t)) if fl else 0; out["up"] = up + (.30 if fl else 0)
    out["torso"] = ROT(sway * .5, 'Y') @ ROT(S["base"] - S["chest"] * b, 'X'); inv = out["torso"].inverted()
    for n, s, d in (("legL", 1, 0), ("legR", -1, .06)):
        out[n] = ROT(S["legs"] * (1.0 + .28 * math.sin(2 * W_ * (t - d))) + (4 if s < 0 else 0), 'X') @ ROT(-s * 2.0, 'Y') if fl else inv        # hover: legs trail; standing: feet planted
    out["head"] = ROT(3.0 * math.sin(W_ * t - .8), 'Z') @ ROT(S["headx"] * .9 - S["base"] * .35 + S["chest"] * .75 * breath(t - .05), 'X') @ ROT(-sway * .5, 'Y')   # eyes stay level; the head lags the chest
    for s, n, d in ((1, "armL", .03), (-1, "armR", .05)):
        out[n] = ROT(-s * (S["armbase"] + S["arm"] * .6 * breath(t - d)), 'Y') @ ROT(S["arm"] * math.sin(W_ * t - .5 - d * 9) * .6 + S["arm"] * .35 * breath(t - .1), 'X')
    for s, n, o in ((1, "L", .0), (-1, "R", .0 if fl else .022)):
        u = t - o; rf = 0 if fl else ruffle(u); G, F = S["root"], S["fold"]
        out["J_Wing" + n] = ROT(s * (3.4 + G * (1.6 * breath(u - .07) + 1.0 * math.sin(W_ * u)) + .8 * rf + fl * .22 * (1 + flapw(u, .03)) * .5), 'Z') @ ROT(-s * (S["rbase"] + G * (1.9 * breath(u - .04) + .7 * math.sin(W_ * u - 1.1)) + fl * flapw(u, 0)), 'Y')
        out["J_WingMid" + n] = 2.0 + S["fbase"] + F * (2.6 * breath(u - .11) + 1.0 * math.sin(W_ * u - 1.4) + 3.0 * ruffle(u - .012) * (not fl)) + fl * .45 * (1 + flapw(u, .05)) * .6
        out["J_WingTip" + n] = 2.5 + S["fbase"] + F * (4.2 * breath(u - .16) + 1.6 * math.sin(W_ * u - 1.9) + 5.0 * ruffle(u - .026) * (not fl)) + fl * .75 * (1 + flapw(u, .085)) * .6
    g, cy = S["tail"], S["tcyc"]
    for k in range(NSEG):
        f = (k + 1) / NSEG; out[f"J_Tail{k + 1:02d}"] = ROT(g * ((1.2 + 4.0 * f) * math.sin(cy * W_ * t - 3.2 * f) + (.6 + 1.8 * f) * math.sin(W_ * t - 1.5 * f)), 'Z') @ ROT(g * (.5 + 1.8 * f) * math.sin(3 * W_ * t - 2.0 * f - .5), 'X')
    return out
SGN = {n: (1 if np.cross(HINGE[n][1], (1 if n.endswith("L") else -1, 0, 0))[1] > 0 else -1) for n in HINGE}     # + = the panel folds BACK
RIG.animation_data_create()
for sty, S in STY.items():
    act = bpy.data.actions.new("Idle_" + sty); act.use_fake_user = True; RIG.animation_data.action = act; PREV.clear()
    for fr in range(0, FR + 1, 2):
        P_ = pose(fr / FR, S); up = P_.pop("up")
        for n, R in P_.items():
            bn = BODY.get(n, n)
            if not isinstance(R, Matrix): R = Matrix.Rotation(math.radians(R) * SGN[n[2:]], 3, HINGE[n[2:]][1].tolist())
            setR(bn, R, up if n == "torso" else 0); RIG.pose.bones[bn].keyframe_insert("rotation_quaternion", frame=fr + 1)
            if n == "torso": RIG.pose.bones[bn].keyframe_insert("location", frame=fr + 1)
sc = bpy.context.scene; sc.frame_start, sc.frame_end, sc.render.fps = 1, FR, 30; sc.frame_set(1)
json.dump({"hinges": {n: [list(map(float, HINGE[n][0])), list(map(float, HINGE[n][1] * SGN[n]))] for n in HINGE}, "wings": WP, "tail": [list(map(float, p)) for p in piv]}, open(OUT.replace(".blend", "_joints.json"), "w")); print("JOINTS", [[round(float(x), 3) for x in p] for p in piv])
bpy.ops.wm.save_as_mainfile(filepath=OUT)
RIG.animation_data.action = None
for n in ANIM: RIG.pose.bones[n].rotation_quaternion = B0[n].to_quaternion(); RIG.pose.bones[n].location = B0[n].to_translation()
bpy.ops.wm.save_as_mainfile(filepath=OUT.replace(".blend", "_static.blend"))
