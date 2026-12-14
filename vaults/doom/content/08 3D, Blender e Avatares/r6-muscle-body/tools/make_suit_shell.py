# REAL raised leotard from the body's own quads (keeps UVs + baked muscle shade): Body_SuitTorso + Body_SuitLegL/R, cut on straight planes, pushed
# out along the normals, with a thick turned-in edge at the leg openings (user: the torso -> leg transition "looks painted on").
# Hidden torso skin is removed. usage: blender -b --factory-startup <skin baked.blend> --python make_suit_shell.py -- <out.blend>
import bpy, bmesh, sys, math
import numpy as np
from mathutils import Vector
OUT = sys.argv[-1]; EDGE = .05
TORSO_CUT = ((.70, -.02), (1.02, .30)); LEG_CUT = ((-.03, -.50), (.80, .03))            # (x, z) pairs on the left side, mirrored: leg-opening lines
def plane(p, q): d = Vector((q[0] - p[0], 0, q[1] - p[1])).normalized(); return Vector((p[0], 0, p[1])), Vector((-d.z, 0, d.x))      # normal points up/inward = the suit side
def shell(src, name, cuts, off, zmin=-9, inner=None, drop=None):
    o = src.copy(); o.data = src.data.copy(); o.name = o.data.name = name; bpy.context.scene.collection.objects.link(o)
    m = src.data.materials[0].copy(); m.name = name + "_M"; o.data.materials[0] = m
    for nd in m.node_tree.nodes:
        if nd.type == 'TEX_IMAGE' and "Color" in nd.image.name: nd.image = nd.image.copy(); nd.image.name = name + "_Color"; nd.image.pack() if not nd.image.packed_file else None
    bm = bmesh.new(); bm.from_mesh(o.data)
    for co, no in cuts:
        bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=co, plane_no=no)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if (f.calc_center_median() - co).dot(no) < 0], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.normal_update()
    N = {v: v.normal.copy() for v in bm.verts}; uv = bm.loops.layers.uv.active
    for v in bm.verts: v.co += N[v] * off
    if drop:
        for v in bm.verts:
            k = min(max((.16 - v.co.z) / .16, 0), 1); v.co.z -= drop * k; v.co.x *= 1 + .03 * k; v.co.y *= 1 + .05 * k
    be = [e for e in bm.edges if e.is_boundary]
    r = bmesh.ops.extrude_edge_only(bm, edges=be); new = [g for g in r["geom"] if isinstance(g, bmesh.types.BMVert)]
    old = {}                                                  # new rim vert -> source vert (same spot)
    for v in new: old[v] = next(e.other_vert(v) for e in v.link_edges if (e.other_vert(v).co - v.co).length < 1e-7 and e.other_vert(v) not in new)
    for f in [g for g in r["geom"] if isinstance(g, bmesh.types.BMFace)]:
        for l in f.loops:
            s = l.vert if l.vert not in old else old[l.vert]; sl = next((q for q in s.link_loops if q.face not in r["geom"]), None)
            if sl: l[uv].uv = sl[uv].uv
    for v in new: v.co -= N[old[v]] * (off + EDGE)            # turned in under the skin: closed, thick edge
    if inner is not None:
        s = 1 if np.mean([v.co.x for v in bm.verts]) > 0 else -1
        for v in bm.verts:
            if v.co.x * s < inner: v.co.x = inner * s
    bm.to_mesh(o.data); print("SUIT", name, "faces", len(bm.faces), "non-quads", sum(len(f.verts) != 4 for f in bm.faces)); bm.free(); return o
T = bpy.data.objects["Body_Torso"]; cuts = []
for s in (1, -1): c, n = plane(*TORSO_CUT); cuts.append((Vector((c.x * s, 0, c.z)), Vector((n.x * s, 0, n.z))))
shell(T, "Body_SuitTorso", cuts, .035, drop=.06)
for s, L in ((1, "L"), (-1, "R")): c, n = plane(*LEG_CUT); shell(bpy.data.objects["Body_Leg" + L], "Body_SuitLeg" + L, [(Vector((c.x * s, 0, c.z)), Vector((n.x * s, 0, n.z)))], .028, inner=0.0)
def trim(o, kill):
    bm = bmesh.new(); bm.from_mesh(o.data); d = [f for f in bm.faces if kill(f)]; bmesh.ops.delete(bm, geom=d, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(o.data); bm.free(); print("TRIM", o.name, len(d))
trim(T, lambda f: min(v.co.z for v in f.verts) > .50 or max(abs(v.co.x) for v in f.verts) < .45)
for L in "LR":
    trim(bpy.data.objects["Body_Arm" + L], lambda f: max(v.co.z for v in f.verts) < .66)
    trim(bpy.data.objects["Body_Leg" + L], lambda f: max(v.co.z for v in f.verts) < -1.64)
for L in "LR":                                             # legs never cross the middle (the muscle legs bulge to -0.06 past it)
    o = bpy.data.objects["Body_Leg" + L]; s = 1 if L == "L" else -1
    for v in o.data.vertices:
        if v.co.x * s < 0: v.co.x = 0
bpy.ops.wm.save_as_mainfile(filepath=OUT)
