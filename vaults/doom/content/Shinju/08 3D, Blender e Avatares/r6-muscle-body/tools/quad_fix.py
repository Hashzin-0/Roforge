# Make every Cloth_*/Body_* piece ALL QUADS in place, keeping UVs + shape (hem/V slices leave triangle + 5-gon pairs), then
# optionally remove body faces that the same limb's clothing hides (TRIM=1). Hair + head (catalog/rig meshes) are left alone.
# usage: [TRIM=1] blender -b --factory-startup <char.blend> --python quad_fix.py -- <out.blend>
import bpy, bmesh, os, sys
OUT = sys.argv[-1]
def collapse(bm, e):
    """merge edge e onto its border end (hems stay straight), carrying UVs inside each island"""
    a, b = e.verts; keep, go = (a, b) if a.is_boundary or not b.is_boundary else (b, a)
    for uv in bm.loops.layers.uv.values():
        pairs = [(f_l_go, f_l_keep) for f in e.link_faces for f_l_go in f.loops if f_l_go.vert is go for f_l_keep in f.loops if f_l_keep.vert is keep]
        mp = [(l1[uv].uv.copy(), l2[uv].uv.copy()) for l1, l2 in pairs]
        for l in go.link_loops:
            for old, nw in mp:
                if (l[uv].uv - old).length < 1e-4: l[uv].uv = nw; break
    bmesh.ops.pointmerge(bm, verts=[keep, go], merge_co=keep.co.copy())
def tidy(bm):
    for _ in range(400):
        bm.normal_update(); bad = [f for f in bm.faces if len(f.verts) != 4]
        if not bad: return 0
        big = lambda f: len(f.verts) > 4
        es = [(e.calc_length(), e) for e in bm.edges if len(e.link_faces) == 2 and any(len(f.verts) == 3 for f in e.link_faces) and any(big(f) for f in e.link_faces)]
        if es: collapse(bm, min(es, key=lambda t: t[0])[1]); continue
        tt = [e for e in bm.edges if len(e.link_faces) == 2 and all(len(f.verts) == 3 for f in e.link_faces)]
        if tt: bmesh.ops.dissolve_edges(bm, edges=[tt[0]], use_verts=False); continue
        v2 = [v for f in bad if big(f) for v in f.verts if len(v.link_edges) == 2 and all(big(g) for g in v.link_faces)]
        if v2: bmesh.ops.dissolve_verts(bm, verts=[v2[0]]); continue
        es = [(e.calc_length(), e) for e in bm.edges if len(e.link_faces) == 2 and all(big(f) for f in e.link_faces)]
        if es: collapse(bm, min(es, key=lambda t: t[0])[1]); continue
        bt = [(e.calc_length(), e) for f in bad for e in f.edges if len(e.link_faces) == 1 and len(f.verts) in (3, 5)]   # border edge of a lone tri/5-gon
        if bt: collapse(bm, min(bt, key=lambda t: t[0])[1]); continue
        return len(bad)
    return len([f for f in bm.faces if len(f.verts) != 4])
tot = left = 0
for o in sorted(bpy.data.objects, key=lambda o: o.name):
    if o.type != 'MESH' or o.hide_render or not o.name.startswith(("Cloth_", "Body_")) or o.name.startswith("Body_Suit"): continue
    bm = bmesh.new(); bm.from_mesh(o.data); n0 = sum(len(f.verts) != 4 for f in bm.faces); f0 = len(bm.faces); r = tidy(bm); cut = 0
    if os.environ.get("TRIM") == "1" and o.name.startswith(("Body_Leg", "Body_Arm")):
        z = -1.50 if "Leg" in o.name else 0.60                       # legs: hidden by trousers + shoe; arms: keep the hand and cuff area
        dl = [f for f in bm.faces if min(v.co.z for v in f.verts) > z]; cut = len(dl)
        bmesh.ops.delete(bm, geom=dl, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(o.data); o.data.update(); t = sum(len(f.verts) - 2 for f in bm.faces); tot += t; left += r
    print("QF", o.name.ljust(16), "faces", f0, "->", len(bm.faces), "non-quads", n0, "->", r, "trimmed", cut, "tris", t); bm.free()
print("QF TOTAL cloth+body tris", tot, "non-quads left", left)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
