# Crisp per-part textures for the low-poly body (close-up review 2026-11-30: the 1 shared 1024 atlas + paint computed per
# vertex looked blurry / low quality up close).
#  - each part gets its OWN 1024 texture (2-2.5x the pixels per stud of the shared atlas)
#  - the smooth paint FIELDS (PaintField from paint_skin.py) are baked at 2x, then the light-from-above colours are drawn
#    PER TEXEL (edges as sharp as the texture allows, still a soft gradient) and downsampled 2x for clean anti-aliasing
#  - tangent normal map per part from the high sculpt
# usage: blender -b --factory-startup --python bake_paint.py -- <painted_high.blend> <low_geometry.blend> <out.blend> <tex_dir> [res=1024]
import bpy, sys, os, math, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
HIGHF, LOWF, OUT, TEX = a[0], a[1], a[2], a[3].rstrip("/\\") + "/"
RES = int(a[4]) if len(a) > 4 else 1024; SS = 2
os.makedirs(TEX, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=HIGHF)
def rgb(k, d): return np.array([float(x) for x in os.environ.get(k, d).split(",")]) / 255.0
BASE = rgb("SKIN_BASE", "246,190,145"); SHAD = rgb("SKIN_SHADOW", "222,140,112"); DEEP = rgb("SKIN_DEEP", "190,104,92")
BAND = rgb("SKIN_BAND", "250,166,124"); HI = rgb("SKIN_HI", "255,222,190")
TERM = float(os.environ.get("SKIN_TERM", "0.05")); SOFT = float(os.environ.get("SKIN_SOFT", "0.18"))
def ss(e0, e1, x): t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)
PARTS = [n for n in os.environ.get("BAKE_PARTS", "Body_Torso,Body_ArmR,Body_ArmL,Body_LegR,Body_LegL").split(",") if n in bpy.data.objects]   # clothing: BAKE_PARTS=Cloth_Vest
for n in PARTS: bpy.data.objects[n].name = n + "_HIGH"
with bpy.data.libraries.load(LOWF, link=False) as (src, dst):
    dst.objects = [n for n in src.objects if n in PARTS]
RIG = bpy.data.objects["Object_4"]
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'
bk = sc.render.bake; bk.use_selected_to_active = True; bk.cage_extrusion = 0.05; bk.max_ray_distance = 0.12; bk.margin = 16
# SKIN_AO=1 (user 2026-12-01, "a real jacket isn't a flat colour, there are shadows where there should be"): the Substance
# Painter way. A second copy of EVERY low piece of the outfit + body is loaded as OCCLUDERS, in the same bake space, so
# each piece bakes REAL ambient occlusion from the whole model: the collar over the jacket, the sleeves beside the torso,
# the hem over the trousers. These replace hand-painted shadow bands, which landed in the wrong places and read as stripes.
OCC = {}
if os.environ.get("SKIN_AO") == "1":
    with bpy.data.libraries.load(LOWF, link=False) as (src2, dst2):
        occ_names = [n for n in src2.objects if n.startswith(("Cloth_", "Body_"))]
        dst2.objects = list(occ_names)
    for n_, o_ in zip(occ_names, dst2.objects):
        if o_ is None or o_.type != 'MESH': continue
        sc.collection.objects.link(o_); o_.parent = None; o_.matrix_world.identity()
        for m in list(o_.modifiers): o_.modifiers.remove(m)
        OCC[n_] = o_
hm = bpy.data.materials.new("High_Field"); hm.use_nodes = True; ht = hm.node_tree
at = ht.nodes.new("ShaderNodeAttribute"); at.attribute_name = "PaintField"; em = ht.nodes.new("ShaderNodeEmission")
ht.links.new(at.outputs["Color"], em.inputs[0]); ht.links.new(em.outputs[0], ht.nodes["Material Output"].inputs["Surface"])
for lo in dst.objects:
    name = lo.name; hi = bpy.data.objects[name + "_HIGH"]
    sc.collection.objects.link(lo)
    for o in (lo, hi):   # same space for the bake: no parents, no armature (rig object is scaled + rotated)
        o.parent = None; o.matrix_world.identity()
        for m in list(o.modifiers): o.modifiers.remove(m)
    hi.data.materials.clear(); hi.data.materials.append(hm)
    # own UV layout, filling its own texture
    bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active = lo
    for u in list(lo.data.uv_layers): lo.data.uv_layers.remove(u)
    lo.data.uv_layers.new(name="UVMap")
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.006, area_weight=0.0, scale_to_bounds=False)
    bpy.ops.uv.pack_islands(margin=0.006, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
    fld = bpy.data.images.new(name + "_Field", RES * SS, RES * SS, float_buffer=True); fld.colorspace_settings.name = 'Non-Color'
    nrm = bpy.data.images.new(name + "_Normal", RES, RES); nrm.colorspace_settings.name = 'Non-Color'
    mat = bpy.data.materials.new(name + "_Skin"); mat.use_nodes = True; nt = mat.node_tree; bs = nt.nodes["Principled BSDF"]
    tf = nt.nodes.new("ShaderNodeTexImage"); tf.image = fld; tn = nt.nodes.new("ShaderNodeTexImage"); tn.image = nrm
    lo.data.materials.clear(); lo.data.materials.append(mat)
    for kind, node in (("EMIT", tf), ("NORMAL", tn)):
        nt.nodes.active = node; bk.use_clear = True
        bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
        bpy.ops.object.bake(type=kind, normal_space='TANGENT') if kind == "NORMAL" else bpy.ops.object.bake(type=kind)
    scar = None
    if hi.data.color_attributes.get("ScarField"):   # second field bake: the scar mask
        at.attribute_name = "ScarField"; sfi = bpy.data.images.new(name + "_ScarF", RES * SS, RES * SS, float_buffer=True); sfi.colorspace_settings.name = 'Non-Color'
        tf.image = sfi; nt.nodes.active = tf; bk.use_clear = True
        bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
        bpy.ops.object.bake(type="EMIT"); scar = np.array(sfi.pixels[:], dtype=np.float32).reshape(RES * SS, RES * SS, 4)[..., 0]
        at.attribute_name = "PaintField"; tf.image = fld; bpy.data.images.remove(sfi)
    ao = None
    if OCC:   # AO pass: this low + every OTHER piece's occluder copy; everything else (highs, rigged pieces) hidden
        keep = {lo} | {o_ for k_, o_ in OCC.items() if k_ != name}
        saved = {o_: o_.hide_render for o_ in sc.objects}
        for o_ in sc.objects: o_.hide_render = o_ not in keep
        aom = bpy.data.materials.new(name + "_AOBake"); aom.use_nodes = True; an = aom.node_tree
        aon = an.nodes.new("ShaderNodeAmbientOcclusion"); aon.samples = int(os.environ.get("SKIN_AO_NODE_SAMPLES", "16")); aon.only_local = False
        aon.inputs["Distance"].default_value = float(os.environ.get("SKIN_AO_DIST", "0.5"))   # rig units (torso is 2 tall)
        aem = an.nodes.new("ShaderNodeEmission"); an.links.new(aon.outputs["AO"], aem.inputs[0]); an.links.new(aem.outputs[0], an.nodes["Material Output"].inputs["Surface"])
        aoi = bpy.data.images.new(name + "_AO", RES, RES, float_buffer=True); aoi.colorspace_settings.name = 'Non-Color'
        ati = an.nodes.new("ShaderNodeTexImage"); ati.image = aoi; an.nodes.active = ati
        lo.data.materials.clear(); lo.data.materials.append(aom)
        bk.use_selected_to_active = False; bk.use_clear = True; sc.cycles.samples = int(os.environ.get("SKIN_AO_SAMPLES", "6"))
        bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active = lo
        bpy.ops.object.bake(type="EMIT")
        sc.cycles.samples = 4; bk.use_selected_to_active = True
        lo.data.materials.clear(); lo.data.materials.append(mat)
        for o_, h_ in saved.items(): o_.hide_render = h_
        A_ = np.array(aoi.pixels[:], dtype=np.float32).reshape(RES, RES, 4)[..., 0]
        for _ in range(int(os.environ.get("SKIN_AO_BLUR", "3"))):   # soften sample noise (stays inside the 16 px margin)
            A_ = (A_ + np.roll(A_, 1, 0) + np.roll(A_, -1, 0) + np.roll(A_, 1, 1) + np.roll(A_, -1, 1)) / 5
        ao = np.repeat(np.repeat(A_, SS, 0), SS, 1)
        bpy.data.images.remove(aoi); bpy.data.materials.remove(aom)
        print("AO", name, "mean", round(float(A_.mean()), 3), "min", round(float(A_.min()), 3))
    # draw the colours per texel from the baked fields
    F = np.array(fld.pixels[:], dtype=np.float32).reshape(RES * SS, RES * SS, 4)
    sfield = F[..., 0] * 3 - 2; crease = F[..., 1] * 1.5; hiv = F[..., 2]
    if ao is not None:   # baked contact shadows push those areas into the shadow tone; the deepest contacts get the deep tone
        occ_ = ss(float(os.environ.get("SKIN_AO_LO", "0.10")), float(os.environ.get("SKIN_AO_HI", "0.55")), 1 - ao)
        sfield = sfield - float(os.environ.get("SKIN_AO_K", "0.6")) * occ_
        crease = crease + float(os.environ.get("SKIN_AO_DEEP", "0.4")) * ss(0.45, 0.85, 1 - ao)
    lit = ss(TERM - SOFT / 2, TERM + SOFT / 2, sfield); shadow = 1 - lit
    band = np.clip(4 * lit * shadow, 0, 1) ** 1.5
    col = BASE * lit[..., None] + SHAD * shadow[..., None]
    col = col * (1 - 0.55 * band[..., None]) + BAND * 0.55 * band[..., None]
    dk = np.clip(crease * (0.55 + 0.45 * shadow), 0, 1)[..., None] ** 1.3
    DM = float(os.environ.get("SKIN_DEEP_MIX", "0.65")); col = col * (1 - DM * dk) + DEEP * DM * dk
    h_ = (hiv * float(os.environ.get("SKIN_HI_MIX", "0.55")))[..., None]   # cloth folds: ~0.8 (bright ridges); col = col * (1 - h_) + HI * h_
    # NOTE (2026-12-01): the highlight line above sits inside the comment, so highlights were never applied. Kept as-is
    # so approved skin/cloth stays identical; the CEL mode below applies its own highlight.
    if os.environ.get("SKIN_HI_ON") == "1":   # PAINTERLY CLOTH (user ref 2026-12-01, tight Gojo shirt): really apply the highlight
        col = col * (1 - h_) + HI * h_
    if os.environ.get("SKIN_CEL") == "1":
        # CEL 3-TONE CLOTH (user refs 2026-12-01: Gojo uniform, Luffy vest, Zoro coat): main colour + ONE darker shadow tone
        # + ONE lighter highlight tone, all with CRISP edges (2x supersample anti-aliases them). Light from above:
        # shadows = undersides + the wide lower side of every fold (wedge shapes from the fold fields); highlights = top-facing
        # areas (shoulders, chest top) + the upper lip of every fold. No ink/crease lines.
        E_ = lambda k, d: float(os.environ.get(k, d))
        aa = E_("CEL_EDGE", "0.025")
        shd = ss(-aa, aa, (E_("CEL_TERM", "0.0") - sfield)) # below terminator -> shadow
        shd = np.maximum(shd, ss(E_("CEL_FOLD", "0.45") - aa * 4, E_("CEL_FOLD", "0.45") + aa * 4, crease))   # fold wedges
        top = ss(E_("CEL_TOP", "0.55") - aa, E_("CEL_TOP", "0.55") + aa, sfield)                               # top-lit areas
        lip = ss(E_("CEL_LIP", "0.35") - 0.06, E_("CEL_LIP", "0.35") + 0.06, hiv)
        hl = np.maximum(top, lip) * (1 - shd)
        col = BASE * (1 - shd)[..., None] + SHAD * shd[..., None]
        col = col * (1 - hl)[..., None] + HI * hl[..., None]
    if scar is not None:   # Luffy X: pink-red core, darker rim, soft highlight down the middle
        SC = rgb("SCAR_CORE", "228,128,118"); SR = rgb("SCAR_RIM", "176,78,76"); SH = rgb("SCAR_HI", "246,170,156")
        body = ss(0.46, 0.54, scar)[..., None]; rim = (ss(0.40, 0.50, scar) * (1 - ss(0.56, 0.66, scar)))[..., None]
        core = ss(0.80, 0.90, scar)[..., None]
        col = col * (1 - body) + SC * body
        col = col * (1 - 0.75 * rim) + SR * 0.75 * rim
        col = col * (1 - 0.6 * core) + SH * 0.6 * core
    col = col.reshape(RES, SS, RES, SS, 3).mean(axis=(1, 3))          # 2x supersample -> clean edges
    if os.environ.get("HOLE_BLACK") and name == "Body_Torso":   # "x,z,r,yend": fill the hole's OWN low faces in UV space:
        # solid black with a crisp rim. (Baking it from the high mesh streaked: the ray distance missed the walls.)
        hx, hz, hr, he = (float(v) for v in os.environ["HOLE_BLACK"].split(",")); lo.data.calc_loop_triangles()
        uvd = lo.data.uv_layers["UVMap"].data; mk = np.zeros((RES, RES), bool); nf = 0
        ins = {p.index for p in lo.data.polygons if all(math.hypot(lo.data.vertices[v].co.x - hx, lo.data.vertices[v].co.z - hz) < hr + 0.006 and lo.data.vertices[v].co.y < he + 0.01 for v in p.vertices)}
        for tr in lo.data.loop_triangles:
            if tr.polygon_index not in ins: continue
            nf += 1; A = np.array([uvd[l].uv[:] for l in tr.loops]) * RES
            i0, j0 = np.maximum(np.floor(A.min(0)).astype(int) - 1, 0); i1, j1 = np.minimum(np.ceil(A.max(0)).astype(int) + 1, RES)
            gx, gy = np.meshgrid(np.arange(i0, i1) + .5, np.arange(j0, j1) + .5)
            d = (A[1, 0] - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (A[1, 1] - A[0, 1])
            if abs(d) < 1e-9: continue
            b = ((gx - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (gy - A[0, 1])) / d
            c_ = ((A[1, 0] - A[0, 0]) * (gy - A[0, 1]) - (A[1, 1] - A[0, 1]) * (gx - A[0, 0])) / d
            mk[j0:j1, i0:i1] |= (b >= -.02) & (c_ >= -.02) & (b + c_ <= 1.02)
        for _ in range(3): mk = mk | np.roll(mk, 1, 0) | np.roll(mk, -1, 0) | np.roll(mk, 1, 1) | np.roll(mk, -1, 1)
        col[mk] = np.array([10, 10, 12]) / 255.0; print("HOLE BLACK tris", nf, "texels", int(mk.sum()))
    if os.environ.get("DECAL") and name == "Body_Torso":   # "file|cx,cz,height": logo/number/tattoo stamped PER TEXEL on the front
        # (a vertex field made Ulquiorra's 4 jagged). A relative file is looked up in the skill's references/decals/.
        df, dp = os.environ["DECAL"].split("|"); dx, dz, dh = (float(v) for v in dp.split(","))
        if not os.path.isabs(df): df = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "references", "decals", df)
        di = bpy.data.images.load(df); dw_, dh_ = di.size; D_ = np.array(di.pixels[:], dtype=np.float32).reshape(dh_, dw_, 4); dwid = dh * dw_ / dh_
        lo.data.calc_loop_triangles(); uvd = lo.data.uv_layers["UVMap"].data; nd = 0
        for tr in lo.data.loop_triangles:
            V_ = np.array([lo.data.vertices[v].co[:] for v in tr.vertices])
            if tr.normal.y > -0.15 or V_[:, 0].max() < dx - dwid / 2 or V_[:, 0].min() > dx + dwid / 2 or V_[:, 2].max() < dz - dh / 2 or V_[:, 2].min() > dz + dh / 2: continue
            A = np.array([uvd[l].uv[:] for l in tr.loops]) * RES
            i0, j0 = np.maximum(np.floor(A.min(0)).astype(int) - 4, 0); i1, j1 = np.minimum(np.ceil(A.max(0)).astype(int) + 4, RES)
            gx, gy = np.meshgrid(np.arange(i0, i1) + .5, np.arange(j0, j1) + .5)
            d = (A[1, 0] - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (A[1, 1] - A[0, 1])
            if abs(d) < 1e-9: continue
            b = ((gx - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (gy - A[0, 1])) / d
            c_ = ((A[1, 0] - A[0, 0]) * (gy - A[0, 1]) - (A[1, 1] - A[0, 1]) * (gx - A[0, 0])) / d; tol = 0.02
            X_ = V_[0, 0] + b * (V_[1, 0] - V_[0, 0]) + c_ * (V_[2, 0] - V_[0, 0]); Z_ = V_[0, 2] + b * (V_[1, 2] - V_[0, 2]) + c_ * (V_[2, 2] - V_[0, 2])
            fx = ((X_ - dx) / dwid + .5) * dw_ - .5; fy = ((Z_ - dz) / dh + .5) * dh_ - .5
            ok = (b >= -tol) & (c_ >= -tol) & (b + c_ <= 1 + tol) & (fx >= 0) & (fx < dw_ - 1) & (fy >= 0) & (fy < dh_ - 1)
            if not ok.any(): continue
            al = np.zeros(fx.shape); rgb_ = np.zeros(fx.shape + (3,)); stp = dw_ / dwid * 0.0022      # ~1 texel box filter = smooth edges
            for ox in (-.4, 0, .4):
                for oy in (-.4, 0, .4):
                    xi = np.clip(fx + ox * stp, 0, dw_ - 1).astype(int); yi = np.clip(fy + oy * stp, 0, dh_ - 1).astype(int)
                    al += D_[yi, xi, 3] / 9; rgb_ += D_[yi, xi, :3] / 9
            al = al * ok; sub = col[j0:j1, i0:i1]; stamped = al > 0
            col[j0:j1, i0:i1] = np.where(ok[..., None], sub * (1 - al[..., None]) + rgb_ * al[..., None], sub) ; nd += int(stamped.sum())
        print("DECAL", os.path.basename(df), "texels", nd)
    out = bpy.data.images.new(name + "_Color", RES, RES); out.colorspace_settings.name = 'sRGB'
    out.pixels[:] = np.concatenate([col, np.ones((RES, RES, 1))], 2).astype(np.float32).ravel()   # sRGB values into an sRGB 8-bit image
    for img in (out, nrm):
        img.filepath_raw = TEX + img.name + ".png"; img.file_format = 'PNG'; img.save(); img.pack()
    bpy.data.images.remove(fld)
    tc = nt.nodes.new("ShaderNodeTexImage"); tc.image = out; nm = nt.nodes.new("ShaderNodeNormalMap")
    nt.links.new(tc.outputs[0], bs.inputs["Base Color"]); nt.links.new(tn.outputs[0], nm.inputs["Color"]); nt.links.new(nm.outputs[0], bs.inputs["Normal"])
    bs.inputs["Roughness"].default_value = 0.85; nt.nodes.remove(tf); nt.nodes.active = tc
    bpy.data.objects.remove(hi, do_unlink=True)
    lo.parent = RIG; lo.matrix_parent_inverse.identity(); lo.matrix_basis.identity()
    grp = {"Body_ArmR": "Right Arm_03", "Body_ArmL": "Left Arm_02", "Body_LegR": "Right Leg_05", "Body_LegL": "Left Leg_04"}.get(name, "Torso_00")
    if not lo.vertex_groups: lo.vertex_groups.new(name=grp).add(list(range(len(lo.data.vertices))), 1.0, 'REPLACE')
    lo.modifiers.new("Armature", 'ARMATURE').object = RIG
    print("BAKED", name, "tris", sum(len(p.vertices) - 2 for p in lo.data.polygons))
for o_ in OCC.values(): bpy.data.objects.remove(o_, do_unlink=True)   # occluder copies never go into the output
sc.render.engine = 'BLENDER_WORKBENCH'
bpy.ops.wm.save_as_mainfile(filepath=OUT)
