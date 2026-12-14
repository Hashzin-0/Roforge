# Put a Roblox face + a hair on the R6 head (Object_18) of a finished character file, unlit like the body.
#   * head : skin colour with the same soft light-from-above gradient (emission, Standard view)
#   * face : the face IMAGE (not the decal id; see SKILL.md: InsertService:LoadAsset(decal) -> Decal.Texture, then the public
#            thumbnail URL) on a strip bent round the front of the head, alpha cut-out
#   * hair : the REAL catalog hair exported from Studio (File > Export as .obj; scripts can't read others' meshes),
#            seated with the exported test dummy's head as the calibration. env HAIR_OBJ=<export.obj>
# FACE: any transparent PNG works. The user's own drawn face (zoro/head/face_user_src.png) beat the catalog face, so prefer the
#       user's face art when they give one; the catalog route is the fallback.
# usage: blender -b --factory-startup <char.blend> --python add_head.py -- <face.png> <out.blend> [skin=224,170,124] [hair=86,168,96] [style=zoro]
# v3 (2026-11-30): the face is painted INTO the head texture (cylindrical HeadUV); the old bent face strip is in add_head_strip_legacy.py
import bpy, bmesh, sys, math, random
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index("--") + 1:]
FACE, OUT = a[0], a[1]
rgb = lambda s: tuple(int(x) / 255 for x in s.split(","))
SKIN = rgb(a[2] if len(a) > 2 else "224,170,124"); HAIR = rgb(a[3] if len(a) > 3 else "86,168,96"); STYLE = a[4] if len(a) > 4 else "zoro"
lin = lambda c: tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)
sc = bpy.context.scene; head = bpy.data.objects["Object_18"]
bb = [head.matrix_world @ Vector(c) for c in head.bound_box]
lo = Vector([min(p[i] for p in bb) for i in range(3)]); hi = Vector([max(p[i] for p in bb) for i in range(3)]); C = (lo + hi) / 2; S = hi - lo
# which way is "front"? the lapel / coat V sits on the front
# The character faces WORLD -Y (eevee_shot's "front" camera looks along +Y). Guessing it from the lapel's world verts was
# wrong (the rig parent's transform flips it) and put the face on the BACK of the head (Zoro, 2026-11-30).
import os
fy = float(os.environ.get("HEAD_FRONT_Y", "-1"))
def unlit(name, col_lo, col_hi, zlo, zhi, img=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; Lk = nt.links
    for n in list(N): N.remove(n)
    out = N.new("ShaderNodeOutputMaterial"); em = N.new("ShaderNodeEmission")
    if img:
        tx = N.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(img); tx.image.pack(); tx.extension = 'CLIP'
        tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader")
        Lk.new(tx.outputs[0], em.inputs[0]); Lk.new(tx.outputs["Alpha"], mx.inputs[0]); Lk.new(tr.outputs[0], mx.inputs[1]); Lk.new(em.outputs[0], mx.inputs[2]); Lk.new(mx.outputs[0], out.inputs[0])
    else:   # light from above: world-z gradient lo -> hi colour
        geo = N.new("ShaderNodeNewGeometry"); sep = N.new("ShaderNodeSeparateXYZ"); mr = N.new("ShaderNodeMapRange")
        mr.inputs[1].default_value = zlo; mr.inputs[2].default_value = zhi
        rp = N.new("ShaderNodeValToRGB"); rp.color_ramp.elements[0].color = lin(col_lo) + (1,); rp.color_ramp.elements[1].color = lin(col_hi) + (1,)
        Lk.new(geo.outputs["Position"], sep.inputs[0]); Lk.new(sep.outputs["Z"], mr.inputs[0]); Lk.new(mr.outputs[0], rp.inputs[0]); Lk.new(rp.outputs[0], em.inputs[0]); Lk.new(em.outputs[0], out.inputs[0])
    return m
dark = lambda c, k: tuple(x * k for x in c)
# ---- head skin + FACE painted straight INTO the head texture (face_to_head.py; user: "no weird shape over the head")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from face_to_head import paint_face_into_head
HP = paint_face_into_head(head, FACE, SKIN, OUT, fy)
# ---- hair: the REAL catalog hair, exported from Roblox Studio (File > Export as .obj, anime-clothing skill method).
# The export holds the whole place. Calibrate with the test dummy's HEAD that was exported with it: the transform that
# lines that head up with Object_18 (centre + width, Studio -Z front -> Blender -Y front) puts the hair exactly where it
# sat on the head in Studio. No rebuilt / hand-made hair (user rule 2026-11-30).
import os
OBJ = os.environ.get("HAIR_OBJ"); HAIR_GROUP = os.environ.get("HAIR_GROUP", "Handle1"); DUMMY = os.environ.get("DUMMY_PREFIX", "Zoroheadfinal")
if not OBJ:   # face only (the hair is picked later): save the head with the painted face and stop here
    print("HEAD: face only, no HAIR_OBJ yet"); bpy.ops.wm.save_as_mainfile(filepath=OUT); os._exit(0)
before = set(bpy.data.objects)
bpy.ops.wm.obj_import(filepath=OBJ, use_split_groups=True)
new = [o for o in bpy.data.objects if o not in before]
hair = next(o for o in new if o.name.startswith(HAIR_GROUP))
# HAIR_DROP_UV="u0,v0,u1,v1;..." : delete every hair face whose UV centre (fractional, v up) is inside a box. Catalog hairs
# often bundle a FACE plane and/or a BLINDFOLD (Gojo hair 117985417149104: blindfold block + drawn face in the texture's
# left column). User rule: hair only, "no face no blindfold" -> our own face is painted into the head.
# OUTLINE SHELL removal (default on, HAIR_KEEP_SHELL=1 keeps it): many catalog hairs carry an inverted-hull outline =
# a slightly bigger inside-out copy whose faces ALL point at one dark texel (zero UV area). Roblox hides it by culling
# back faces, but our hair is double-sided, so the shell drew the WHOLE hair black (Gojo hair 17829945260).
if os.environ.get("HAIR_KEEP_SHELL") != "1":
    import bmesh as _bm, numpy as _np
    _img = next((n.image for m_ in hair.data.materials for n in m_.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image and "nmap" not in n.image.name), None)
    if _img:
        _W, _H = _img.size; _px = _np.array(_img.pixels[:], dtype=_np.float32).reshape(_H, _W, 4)
        bms = _bm.new(); bms.from_mesh(hair.data); uvs = bms.loops.layers.uv.active; shell = []
        for f_ in bms.faces:
            us_ = [lp[uvs].uv for lp in f_.loops]
            if max(abs(u.x - us_[0].x) + abs(u.y - us_[0].y) for u in us_) < 0.004:
                tx_ = _px[min(int((us_[0].y % 1) * _H), _H - 1), min(int((us_[0].x % 1) * _W), _W - 1)]
                if tx_[:3].mean() < 0.12: shell.append(f_)
        if shell:
            _bm.ops.delete(bms, geom=shell, context='FACES'); bms.to_mesh(hair.data)
            print("OUTLINE SHELL removed", len(shell), "faces")
        bms.free()
_drop = [tuple(float(x) for x in b_.split(",")) for b_ in os.environ.get("HAIR_DROP_UV", "").split(";") if b_.strip()]
if _drop:
    import bmesh as _bm
    bmh = _bm.new(); bmh.from_mesh(hair.data); uvh = bmh.loops.layers.uv.active; kill = []
    for f_ in bmh.faces:
        us_ = [lp[uvh].uv for lp in f_.loops]; cu = sum(u.x for u in us_) / len(us_) % 1.0; cv = sum(u.y for u in us_) / len(us_) % 1.0
        if any(u0 <= cu <= u1 and v0 <= cv <= v1 for u0, v0, u1, v1 in _drop): kill.append(f_)
    _bm.ops.delete(bmh, geom=kill, context='FACES'); bmh.to_mesh(hair.data); bmh.free()
    print("HAIR_DROP_UV removed", len(kill), "faces (bundled face / blindfold)")
dummy = [o for o in new if o.name.lower().startswith(DUMMY.lower())]
def wbb(o):
    P = [o.matrix_world @ v.co for v in o.data.vertices]
    l = Vector([min(p[i] for p in P) for i in range(3)]); h = Vector([max(p[i] for p in P) for i in range(3)]); return l, h
dh = max(dummy, key=lambda o: (wbb(o)[0] + wbb(o)[1]).z)                     # the dummy's highest part = its head
dl, dh_ = wbb(dh); dc = (dl + dh_) / 2; k = S.x / (dh_.x - dl.x)
DROP = float(os.environ.get("HAIR_DROP_STUDS", "0"))   # Zoro: the Studio fit floated (attachment lost with the scam scripts) -> 0.2
BACK = float(os.environ.get("HAIR_BACK_STUDS", "0"))   # + = toward the back of the head (Zoro side view: fringe stuck out front)
HSC = float(os.environ.get("HAIR_SCALE", "1"))          # > 1 so the head no longer pokes through the hair shell
M = Matrix.Translation(C - Vector((0, 0, DROP * k)) + Vector((0, -fy * BACK * k, 0))) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Scale(k * HSC, 4) @ Matrix.Translation(-dc)
hair.data.transform(hair.matrix_world); hair.matrix_world = Matrix(); hair.data.transform(M)
for o in new:
    if o is not hair: bpy.data.objects.remove(o, do_unlink=True)
hair.name = "Hair_Studio"
# OUR STYLE (user: "texture it in our style a bit"): soft light-from-above gradient in the hair colour (dark under ->
# light top, warm-light highlight on the crown) x a little of the catalog texture's strand detail. HAIR_STYLE_COLS overrides.
hl, hh = wbb(hair); H0, H1 = hl.z, hh.z
cols = os.environ.get("HAIR_STYLE_COLS", "70,134,82;122,192,112;180,230,152").split(";")
c0, c1, c2 = (lin(rgb(c)) for c in cols)
for m in hair.data.materials:
    nt = m.node_tree; N = nt.nodes; Lk = nt.links
    tex = next((n for n in N if n.type == 'TEX_IMAGE' and n.image and "nmap" not in n.image.name), None)
    out = next(n for n in N if n.type == 'OUTPUT_MATERIAL'); em = N.new("ShaderNodeEmission")
    geo = N.new("ShaderNodeNewGeometry"); sep = N.new("ShaderNodeSeparateXYZ"); mr = N.new("ShaderNodeMapRange")
    mr.inputs[1].default_value = H0 + 0.15 * (H1 - H0); mr.inputs[2].default_value = H1
    rp = N.new("ShaderNodeValToRGB"); el = rp.color_ramp.elements
    el[0].color = c0 + (1,); el[1].position = 1.0; el[1].color = c2 + (1,); e = el.new(0.45); e.color = c1 + (1,)
    Lk.new(geo.outputs["Position"], sep.inputs[0]); Lk.new(sep.outputs["Z"], mr.inputs[0]); Lk.new(mr.outputs[0], rp.inputs[0])
    if tex:
        tex.image.pack()
        gm = N.new("ShaderNodeMapRange"); gm.inputs[3].default_value = 0.72; gm.inputs[4].default_value = 1.08   # strand detail, light touch
        bw = N.new("ShaderNodeRGBToBW"); Lk.new(tex.outputs[0], bw.inputs[0]); Lk.new(bw.outputs[0], gm.inputs[0])
        mul = N.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
        Lk.new(rp.outputs[0], mul.inputs[6]); Lk.new(gm.outputs[0], mul.inputs[7]); Lk.new(mul.outputs[2], em.inputs[0])
        if os.environ.get("HAIR_KEEP_DARK") == "1":     # hair with built-in accessories (Gojo hair 17829945260 = hair + dark sunglasses):
            kd = N.new("ShaderNodeMapRange"); kd.inputs[1].default_value = 0.30; kd.inputs[2].default_value = 0.50   # dark texels keep their own colour
            Lk.new(bw.outputs[0], kd.inputs[0]); km = N.new("ShaderNodeMix"); km.data_type = 'RGBA'
            Lk.new(kd.outputs[0], km.inputs[0]); Lk.new(tex.outputs[0], km.inputs[6]); Lk.new(mul.outputs[2], km.inputs[7]); Lk.new(km.outputs[2], em.inputs[0])
    else: Lk.new(rp.outputs[0], em.inputs[0])
    # DOUBLE-SIDED with a darker inside (Zoro review): culled backfaces made BLACK HOLES at the temples wherever the hair
    # shell does not touch the head. In Roblox: MeshPart.DoubleSided = true on the hair.
    em_in = em.inputs[0].links[0].from_socket if em.inputs[0].links else None
    if em_in:
        geo2 = N.new("ShaderNodeNewGeometry"); ins = N.new("ShaderNodeMix"); ins.data_type = 'RGBA'; ins.blend_type = 'MULTIPLY'
        ins.inputs[7].default_value = (0.42, 0.55, 0.45, 1); Lk.new(geo2.outputs["Backfacing"], ins.inputs[0]); Lk.new(em_in, ins.inputs[6]); Lk.new(ins.outputs[2], em.inputs[0])
    Lk.new(em.outputs[0], out.inputs[0]); m.use_backface_culling = False
hm = hair.data
print("HAIR from Studio OBJ: scale", round(k, 4), "| dummy head width", round(dh_.x - dl.x, 3), "| hair bbox", [round(x, 3) for x in wbb(hair)[0]], [round(x, 3) for x in wbb(hair)[1]])
for o in (hair,):
    o.parent = head; o.matrix_parent_inverse = head.matrix_world.inverted()
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("HEAD added: face painted INTO the head texture", HP, "+ Studio hair ->", OUT, "| front y sign", fy, "| tris hair", sum(len(p.vertices) - 2 for p in hm.polygons))
