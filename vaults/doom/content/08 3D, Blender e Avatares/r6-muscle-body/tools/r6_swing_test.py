import bpy, math
import numpy as np
from mathutils.bvhtree import BVHTree
# real R6 motion: limbs rotate about the X axis at the shoulder (z 1.5) / hip (z 0)
N = [o.name for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith(("Part_", "Body_"))]
limb = lambda n: "Arm" + n[-1] if "Arm" in n else "Leg" + n[-1] if "Leg" in n else "Torso"
V = {n: np.array([v.co[:] for v in bpy.data.objects[n].data.vertices]) for n in N}; F = {n: [list(p.vertices) for p in bpy.data.objects[n].data.polygons] for n in N}
def tree(n, d):
    k = limb(n); P = V[n].copy()
    if k != "Torso":
        a = math.radians(d) * (1 if (k[-1] == "L") == (k[:3] == "Leg") else -1); z0 = 1.5 if k[:3] == "Arm" else 0; y, z = P[:, 1].copy(), P[:, 2] - z0; P[:, 1] = y * math.cos(a) - z * math.sin(a); P[:, 2] = y * math.sin(a) + z * math.cos(a) + z0
    return BVHTree.FromPolygons(P.tolist(), F[n])
for d in (0, 15, 30, 45, -15, -30, -45):
    T = {n: tree(n, d) for n in N}; out = {}
    for i, a in enumerate(N):
        for c in N[i + 1:]:
            if limb(a) == limb(c) or (a.startswith("Body_") and c.startswith("Body_")): continue
            h = len(T[a].overlap(T[c]))
            if h: out[a.replace("Part_", "") + " x " + c.replace("Part_", "")] = h
    print("HIT", d, out or "CLEAR")
