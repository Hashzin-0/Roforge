# ALL-QUAD round hole in the low torso (boolean rims are n-gon soup). Starts from the clean base quads: removes the quads round
# the hole, bridges that border to an exact circle with quad rings, then quad wall rings and a quad grid bottom.
# usage: HOLE=x,z,r HOLE_END=y blender -b --factory-startup <base_body_low_quads.blend> --python quad_hole.py -- <out.blend>
import bpy, bmesh, os, sys, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
hx, hz, r = (float(v) for v in os.environ["HOLE"].split(",")); yend = float(os.environ["HOLE_END"]); OUT = sys.argv[-1]
ob = bpy.data.objects["Body_Torso"]; me = ob.data; bm = bmesh.new(); bm.from_mesh(me); tree = BVHTree.FromBMesh(bm)
surf = lambda x, z: tree.ray_cast(Vector((x, -3, z)), Vector((0, 1, 0)))[0].y
d_ = lambda v: math.hypot(v.co.x - hx, v.co.z - hz)
kill = [f for f in bm.faces if f.calc_center_median().y < 0 and any(d_(v) < r * 1.12 for v in f.verts)]
bmesh.ops.delete(bm, geom=kill, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
def border():
    es = [e for e in bm.edges if e.is_boundary]; v = es[0].verts[0]; loop = [v]; prev = None
    while True:
        e = next(e for e in v.link_edges if e.is_boundary and e is not prev); v = e.other_vert(v); prev = e
        if v is loop[0]: return loop
        loop.append(v)
B = border(); N = len(B); assert N == sum(e.is_boundary for e in bm.edges) and N % 2 == 0, "border is not one even loop"
ang = [math.atan2(v.co.z - hz, v.co.x - hx) for v in B]; un = [ang[0]]
for a in ang[1:]: un.append(un[-1] + (a - un[-1] + math.pi) % (2 * math.pi) - math.pi)
s = 1 if un[-1] > un[0] else -1; mean = sum(u - s * 2 * math.pi * i / N for i, u in enumerate(un)) / N      # evenly spaced, best aligned
TH = [mean + s * 2 * math.pi * i / N for i in range(N)]
def ring(rad, y=None):
    out = []
    for t in TH:
        x, z = hx + rad * math.cos(t), hz + rad * math.sin(t); out.append(bm.verts.new((x, surf(x, z) if y is None else y, z)))
    return out
new = []
def bridge(a, b):
    for i in range(N): new.append(bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i])))
rim = ring(r); bridge(B, rim)
ymid = [surf(hx + r * math.cos(t), hz + r * math.sin(t)) for t in TH]; prev = rim
for k in (0.33, 0.67, 1.0):
    cur = [bm.verts.new((v.co.x, y0 + (yend - y0) * k, v.co.z)) for v, y0 in zip(rim, ymid)]; bridge(prev, cur); prev = cur
h = N // 2                                   # quad bottom: straight strips across the circle, all quads
for k in range(h - 1): new.append(bm.faces.new((prev[k], prev[k + 1], prev[N - 2 - k], prev[N - 1 - k])))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
for f in bm.faces: f.smooth = True
print("QHOLE ring", N, "faces", len(bm.faces), "non-quads", sum(len(f.verts) != 4 for f in bm.faces), "open", sum(e.is_boundary for e in bm.edges))
bm.to_mesh(me); bm.free(); g = ob.vertex_groups
if g: g[0].add(range(len(me.vertices)), 1.0, 'REPLACE')
bpy.ops.wm.save_as_mainfile(filepath=OUT)
