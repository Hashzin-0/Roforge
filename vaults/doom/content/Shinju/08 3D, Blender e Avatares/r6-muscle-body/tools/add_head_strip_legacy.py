# Put a Roblox face + a hair on the R6 head (Object_18) of a finished character file, unlit like the body.
#   * head : skin colour with the same soft light-from-above gradient (emission, Standard view)
#   * face : the face IMAGE (not the decal id; see SKILL.md: InsertService:LoadAsset(decal) -> Decal.Texture, then the public
#            thumbnail URL) on a strip bent round the front of the head, alpha cut-out
#   * hair : the REAL catalog hair exported from Studio (File > Export as .obj; scripts can't read others' meshes),
#            seated with the exported test dummy's head as the calibration. env HAIR_OBJ=<export.obj>
# FACE: any transparent PNG works. The user's own drawn face (zoro/head/face_user_src.png) beat the catalog face, so prefer the
#       user's face art when they give one; the catalog route is the fallback.
# usage: blender -b --factory-startup <char.blend> --python add_head.py -- <face.png> <out.blend> [skin=224,170,124] [hair=86,168,96] [style=zoro]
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
# ---- head skin
head.data.materials.clear(); head.data.materials.append(unlit("HeadSkin", dark(SKIN, 0.84), SKIN, lo.z, hi.z))
# ---- face strip bent round the head front (R6 head ~ rounded cylinder)
R = max(S.x, S.y) / 2 + 0.003 * S.z / 0.376; NX, NZ = 16, 2; bm = bmesh.new(); uv = bm.loops.layers.uv.new("UVMap")
span = math.radians(150); rows = []
for j in range(NZ + 1):
    z = lo.z + S.z * (0.02 + 0.96 * j / NZ); row = []
    for i in range(NX + 1):
        ang = -span / 2 + span * i / NX
        row.append((bm.verts.new((C.x + math.sin(ang) * R, C.y + fy * math.cos(ang) * R, z)), (i / NX, j / NZ)))
    rows.append(row)
for j in range(NZ):
    for i in range(NX):
        q = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]]
        if fy > 0: q = q[::-1]
        f = bm.faces.new([w[0] for w in q])
        for lp, w in zip(f.loops, q): lp[uv].uv = (w[1][0] if fy < 0 else 1 - w[1][0], w[1][1])
me = bpy.data.meshes.new("Head_Face"); bm.to_mesh(me); bm.free()
face = bpy.data.objects.new("Head_Face", me); sc.collection.objects.link(face); me.materials.append(unlit("FaceDecal", None, None, 0, 1, FACE))
# ---- hair: the REAL catalog hair, exported from Roblox Studio (File > Export as .obj, anime-clothing skill method).
# The export holds the whole place. Calibrate with the test dummy's HEAD that was exported with it: the transform that
# lines that head up with Object_18 (centre + width, Studio -Z front -> Blender -Y front) puts the hair exactly where it
# sat on the head in Studio. No rebuilt / hand-made hair (user rule 2026-11-30).
import os
OBJ = os.environ.get("HAIR_OBJ"); HAIR_GROUP = os.environ.get("HAIR_GROUP", "Handle1"); DUMMY = os.environ.get("DUMMY_PREFIX", "Zoroheadfinal")
assert OBJ, "set HAIR_OBJ to the Studio OBJ export"
before = set(bpy.data.objects)
bpy.ops.wm.obj_import(filepath=OBJ, use_split_groups=True)
new = [o for o in bpy.data.objects if o not in before]
hair = next(o for o in new if o.name.startswith(HAIR_GROUP))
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
for o in (face, hair):
    o.parent = head; o.matrix_parent_inverse = head.matrix_world.inverted()
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("HEAD added: face + Studio hair ->", OUT, "| front y sign", fy, "| tris hair", sum(len(p.vertices) - 2 for p in hm.polygons))
