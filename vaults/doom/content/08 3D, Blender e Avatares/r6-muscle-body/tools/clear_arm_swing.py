# Bend back parts (wings, shoulder fur) out of the space the ARMS sweep through (0..SWING degrees back). Geometry only: UVs + paint stay.
# usage: [SWING=45 MARGIN=0.10] blender -b --factory-startup <char.blend> --python clear_arm_swing.py -- <out.blend>
import bpy, sys, os, math
import numpy as np
OUT = sys.argv[-1]; SW = float(os.environ.get("SWING", "45")); MG = float(os.environ.get("MARGIN", "0.10")); RIG = bpy.data.objects["Object_4"]
H = .06; XS = np.arange(0, 5.4, H); ZS = np.arange(-2.4, 4.6, H); Y = np.full((len(XS), len(ZS)), -9.0)
ARMS = [o.name for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith(("Body_Arm", "ClawHand"))]
def pose(d):
    for b in RIG.pose.bones:
        if "Leg" in b.name or "Arm" in b.name: b.rotation_mode = 'XYZ'; b.rotation_euler.z = math.radians(d) * (1 if ("Left" in b.name) == ("Leg" in b.name) else -1)
    bpy.context.view_layer.update()
def posed(n):
    ob = bpy.data.objects[n].evaluated_get(bpy.context.evaluated_depsgraph_get()); return np.array([(ob.matrix_world @ v.co)[:] for v in ob.data.vertices])
pose(0); AFF = {}
for n in ARMS:                                               # posed WORLD -> rest rig space, fitted from the rest pose (the rig is scaled + rotated)
    R0 = np.array([v.co[:] for v in bpy.data.objects[n].data.vertices]); W0 = np.c_[posed(n), np.ones(len(R0))]; A_, *_r = np.linalg.lstsq(W0, R0, rcond=None); AFF[n] = A_; print("CAL", n, "err", round(float(np.abs(W0 @ A_ - R0).max()), 4))
for d in np.arange(-SW, SW + .1, 5):
    pose(d); dg = bpy.context.evaluated_depsgraph_get()
    for n in ARMS:
        me = bpy.data.objects[n].data; me.calc_loop_triangles(); V = np.c_[posed(n), np.ones(len(me.vertices))] @ AFF[n]
        T = V[np.array([t.vertices[:] for t in me.loop_triangles])]
        for a, b in ((1/3, 1/3), (.6, .2), (.2, .6), (.2, .2), (0, 0), (1, 0), (0, 1)):
            P = T[:, 0] * (1 - a - b) + T[:, 1] * a + T[:, 2] * b; i = np.clip((np.abs(P[:, 0]) / H).round().astype(int), 0, len(XS) - 1); j = np.clip(((P[:, 2] - ZS[0]) / H).round().astype(int), 0, len(ZS) - 1); np.maximum.at(Y, (i, j), P[:, 1])
pose(0); print("SWEEP max y", round(float(Y.max()), 2), "x", XS[(Y > 0).any(1)].min().round(2), XS[(Y > 0).any(1)].max().round(2))
E = Y + MG                                                   # cone dilation: the push fades out at 45 degrees instead of stopping at a cliff
D = int(2.0 / H)
for _ in range(D):
    M = E.copy()
    for di, dj, w in ((1, 0, H), (-1, 0, H), (0, 1, H), (0, -1, H), (1, 1, H * 1.414), (1, -1, H * 1.414), (-1, 1, H * 1.414), (-1, -1, H * 1.414)):
        R = np.full_like(E, -9.0); a = slice(max(di, 0), len(XS) + min(di, 0)); b = slice(max(-di, 0), len(XS) + min(-di, 0)); c = slice(max(dj, 0), len(ZS) + min(dj, 0)); e = slice(max(-dj, 0), len(ZS) + min(-dj, 0)); R[a, c] = E[b, e] - w * .85; M = np.maximum(M, R)
    E = M
def need(x, z):
    fx = np.clip(np.abs(x) / H, 0, len(XS) - 1.001); fz = np.clip((z - ZS[0]) / H, 0, len(ZS) - 1.001); i = fx.astype(int); j = fz.astype(int); a = fx - i; b = fz - j
    return E[i, j] * (1 - a) * (1 - b) + E[i + 1, j] * a * (1 - b) + E[i, j + 1] * (1 - a) * b + E[i + 1, j + 1] * a * b
for o in bpy.data.objects:
    if o.type == 'MESH' and o.name.startswith(("Wing", "FurWing")):   # NOT loose fur locks: bending them shatters them
        P = np.array([v.co[:] for v in o.data.vertices]); n = need(P[:, 0], P[:, 2]); k = .10
        keep = np.clip((np.abs(P[:, 0]) - .62) / .30, 0, 1) if not o.name.startswith("FurWing") else 1      # roots stay sunk in the back
        M = P[:, 1].copy()                                   # push whole cross-sections together: the membrane's 2 skins / each bone ring keep their thickness
        par = list(range(len(P)))
        def f(i):
            while par[i] != i: par[i] = par[par[i]]; i = par[i]
            return i
        for e_ in o.data.edges: par[f(e_.vertices[0])] = f(e_.vertices[1])
        I = {}
        for i in range(len(P)): I.setdefault(f(i), []).append(i)
        ky = np.zeros(len(P)); X = P[:, 0].copy(); Z_ = P[:, 2].copy()
        for ix in I.values():
            ix = np.array(ix); m = len(ix)
            g = np.r_[ix[:m // 2], ix[:m // 2]].reshape(2, -1) if m == 2 * 13 * 19 else None
            if g is not None: h = m // 2; pr = np.stack([ix[:h], ix[h:]]); M[pr] = P[pr, 1].min(0)
            elif m % 8 == 0: pr = ix.reshape(-1, 8); M[pr] = P[pr, 1].min(1, keepdims=True); X[pr] = P[pr, 0].mean(1, keepdims=True); Z_[pr] = P[pr, 2].mean(1, keepdims=True)
        n = need(X, Z_); keep = np.clip((np.abs(X) - .62) / .30, 0, 1) if not o.name.startswith("FurWing") else 1
        mv = np.log1p(np.exp(np.clip((n - M) / k, -40, 40))) * k * keep; P[:, 1] += mv
        o.data.vertices.foreach_set("co", P.ravel()); o.data.update(); print("BENT", o.name, "max push", round(float(mv.max()), 2), "verts moved >.05:", int((mv > .05).sum()), "of", len(P))
bpy.ops.wm.save_as_mainfile(filepath=OUT)
