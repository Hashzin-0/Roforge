# PAINT hand-built parts (wings, fur, horns, tail, claws) the same soft way as the body: own UVs, baked AO from the WHOLE character,
# light from above, root->tip tone, crisp wing folds. No light colour blobs: main + darker + a touch lighter on top planes only.
# usage: blender -b --factory-startup <char.blend> --python paint_parts.py -- <out.blend> <tex_dir>
import bpy, sys, os, math
import numpy as np
OUT, TEX = sys.argv[-2:]; os.makedirs(TEX, exist_ok=True); sc = bpy.context.scene
PAL = {"wing": ((44, 44, 52), (14, 14, 18), (64, 65, 76)), "fur": ((36, 36, 43), (15, 15, 19), (60, 61, 72)), "dark": ((34, 34, 41), (14, 14, 18), (58, 59, 70)),
       "white": ((240, 240, 243), (196, 198, 210), (250, 250, 252)), "horn": ((238, 237, 234), (186, 186, 194), (250, 250, 250))}
PAL.update({"navy": ((56, 47, 112), (34, 28, 74), (74, 64, 138)), "grey": ((150, 153, 162), (104, 107, 118), (184, 187, 196)), "gold": ((232, 190, 62), (190, 142, 38), (246, 216, 120)), "orange": ((214, 92, 52), (160, 60, 34), (232, 128, 84))})
PAL["fur2"] = ((244, 244, 246), (206, 208, 219), (252, 252, 253))
kind = lambda n: {"fur": "fur2"}.get(n.split("_")[1], n.split("_")[1]) if n.startswith("Part_") else "wing" if n.startswith("Wing") else "horn" if n.startswith("Horn") else "white" if n.startswith(("FurWaist", "FurArm")) else "fur" if n.startswith("Fur") else "dark"
PARTS = [o for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith(("Wing", "Horn", "Fur", "Tail", "Claw", "Part_")) and o.name.startswith(tuple(os.environ.get("ONLY", "Wing,Horn,Fur,Tail,Claw,Part_").split(",")))]
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
NS, NT = 13, 19
def islands(me):
    par = list(range(len(me.vertices)))
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for e in me.edges: par[f(e.vertices[0])] = f(e.vertices[1])
    d = {}
    for i in range(len(par)): d.setdefault(f(i), []).append(i)
    return sorted(d.values())
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; bk = sc.render.bake; bk.use_selected_to_active = False; bk.margin = 12; bk.use_clear = True
from mathutils import Matrix
RIGINV = bpy.data.objects['Object_4'].matrix_world.inverted(); saved_w = {o: o.matrix_world.copy() for o in bpy.data.objects if o.type == 'MESH'}
saved = {o: ((o.parent, o.matrix_parent_inverse.copy(), o.matrix_basis.copy()), [(m.name, m.type) for m in o.modifiers]) for o in bpy.data.objects if o.type == 'MESH'}
for o in bpy.data.objects:                                   # rest shape for everything (no armature), everything in rig space
    if o.type == 'MESH':
        for m in o.modifiers: m.show_render = m.show_viewport = False
        o.parent = None; o.matrix_world = RIGINV @ saved_w[o] if o.name.startswith(('Hair', 'Head', 'Object')) else Matrix()           # the rig is rotated + scaled 0.31: baking under it lit the FRONT instead of the top
for o in PARTS:
    me = o.data; n = len(me.vertices); F = np.zeros((n, 4)); F[:, 3] = 1; isl = islands(me)
    for q, I in enumerate(isl):
        m = len(I); j = np.arange(m)
        if o.name.startswith("Wing") and q < 3 and m == 2 * NS * NT:      # membrane: R = along (wrist 0 -> edge 1), G = across between its two fingers, B = 0.5
            g = j % (NS * NT); F[I, 0] = (g // NT) / (NS - 1); F[I, 1] = (g % NT) / (NT - 1); F[I, 2] = .5
        else:
            F[I, 0] = (j % 5) / 4 if o.name.startswith(("FurWaist", "FurArm")) else j / (m - 1); F[I, 2] = 1; F[I, 1] = (q * .618) % 1    # R = root->tip, G = random per lock
    at = me.color_attributes.get("PF") or me.color_attributes.new("PF", 'FLOAT_COLOR', 'POINT'); at.data.foreach_set("color", F.ravel())
    res = 1024 if o.name.startswith(("Wing", "FurBack", "FurHip")) else 512
    bpy.ops.object.select_all(action='DESELECT'); o.hide_set(False); o.select_set(True); bpy.context.view_layer.objects.active = o
    for u in list(me.uv_layers): me.uv_layers.remove(u)
    me.uv_layers.new(name="UVMap"); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=.003); bpy.ops.uv.pack_islands(margin=.003, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
    for q_ in bpy.data.objects:                              # loose fur touching a wing bakes blocky shadows onto it: wings ignore it
        if q_.name.startswith('FurBack'): q_.hide_render = o.name.startswith('Wing')
    mt = bpy.data.materials.new(o.name + "_B"); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); me.materials.clear(); me.materials.append(mt)
    em = nt.nodes.new("ShaderNodeEmission"); oo = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(em.outputs[0], oo.inputs[0])
    A = nt.nodes.new("ShaderNodeAttribute"); A.attribute_name = "PF"; AO = nt.nodes.new("ShaderNodeAmbientOcclusion"); AO.samples = 16; AO.inputs["Distance"].default_value = .30
    G = nt.nodes.new("ShaderNodeNewGeometry"); SP = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(G.outputs["Normal"], SP.inputs[0]); MR = nt.nodes.new("ShaderNodeMapRange"); MR.inputs[1].default_value = -1; nt.links.new(SP.outputs["Z"], MR.inputs[0])
    im = bpy.data.images.new(o.name + "_f", res, res, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; ti = nt.nodes.new("ShaderNodeTexImage"); ti.image = im; nt.nodes.active = ti; R = {}
    for k, s in (("pf", A.outputs["Color"]), ("ao", AO.outputs["AO"]), ("nz", MR.outputs[0])):
        for l in list(em.inputs[0].links): nt.links.remove(l)
        nt.links.new(s, em.inputs[0]); sc.cycles.samples = 12 if k == "ao" else 2; bpy.ops.object.bake(type='EMIT'); R[k] = np.array(im.pixels[:]).reshape(res, res, 4)
    r_, g_, b_ = R["pf"][..., 0], R["pf"][..., 1], R["pf"][..., 2]; ao = R["ao"][..., 0]; nz = R["nz"][..., 0] * 2 - 1
    for _ in range(2): ao = (ao + np.roll(ao, 1, 0) + np.roll(ao, -1, 0) + np.roll(ao, 1, 1) + np.roll(ao, -1, 1)) / 5
    K = kind(o.name); B, S, H = (np.array(c) / 255 for c in PAL[K]); mix = lambda a, c, k: a * (1 - k[..., None]) + c * k[..., None]
    sh = np.maximum(.75 * ss(.10, -.55, nz), .95 * ss(.75, .30, ao)); hi = .55 * ss(.25, .85, nz) * ss(.4, .75, ao)
    if K == "wing":
        mem = ss(.72, .62, b_)
        bone_hi = (1 - mem) * ss(.0, .7, nz) * .9
        # STRAIGHT wedges like the sheet: one hugging each finger (wide at the wrist, gone before the edge), one long spike up the middle
        w1 = .10 + .34 * np.sin(math.pi * np.clip(r_ / .95, 0, 1) ** .75) ** 1.1 * (1 - .35 * r_); fold = ss(.012, -.012, g_ - w1) * (r_ < .965)
        w2 = .115 * ss(.20, .62, r_) * (1 - np.clip((r_ - .62) / .36, 0, 1) ** 1.4); fold2 = ss(.012, -.012, np.abs(g_ - .72 + .06 * r_) - w2) * (w2 > .004)
        mid = ss(.25, .6, r_) * ss(.35, .5, g_) * ss(1, .8, g_) * .35
        sh = mem * np.maximum(np.maximum(fold, fold2), .5 * ss(.6, .25, ao)) + (1 - mem) * .55 * sh; hi = mem * mid * (1 - np.maximum(fold, fold2)) + bone_hi
    elif K in ("fur", "dark") and o.name.startswith("Fur"):
        streak = ss(.55, .2, r_) * .55 + .25 * (g_ - .5); sh = np.clip(np.maximum(sh, streak), 0, 1); hi = np.clip(hi + .30 * ss(.35, .75, r_) * ss(.2, .9, nz + .4) * ss(.3, .7, g_), 0, .8)
    elif K == "fur2": sh = np.clip(np.maximum(.8 * sh, .45 * ss(.45, .0, r_)), 0, 1)
    elif K == "white" and o.name.startswith("Part_"): sh = np.clip(.9 * sh, 0, 1)
    elif K == "white": sh = np.clip(np.maximum(.95 * sh, .62 * ss(.40, .95, r_)) + .25 * ss(.8, .45, ao), 0, 1)
    elif K == "horn": sh = np.clip(.6 * sh + .75 * ss(.30, .0, r_), 0, 1); hi = .5 * ss(.5, 1, r_)
    col = mix(mix(np.broadcast_to(B, sh.shape + (3,)), S, np.clip(sh, 0, 1)), H, np.clip(hi * (1 - .7 * sh), 0, 1))
    out = bpy.data.images.new(o.name + "_Color", res, res); out.pixels[:] = np.dstack([col, np.ones((res, res))]).astype(np.float32).ravel(); out.filepath_raw = os.path.join(TEX, o.name + "_Color.png"); out.file_format = 'PNG'; out.save(); out.pack()
    nt.nodes.clear(); oo = nt.nodes.new("ShaderNodeOutputMaterial"); bs = nt.nodes.new("ShaderNodeBsdfPrincipled"); tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = out; nt.links.new(tx.outputs[0], bs.inputs["Base Color"]); nt.links.new(bs.outputs[0], oo.inputs[0])
    bpy.data.images.remove(im); print("PAINTED", o.name, K, res, "islands", len(isl), "mean", np.round(col.mean((0, 1)) * 255).astype(int))
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.parent, o.matrix_parent_inverse, o.matrix_basis = saved[o][0]      # exact transforms back (hair and head have their own)
        for m in o.modifiers: m.show_render = m.show_viewport = True
for q_ in bpy.data.objects:
    if q_.name.startswith('FurBack'): q_.hide_render = False
sc.render.engine = 'BLENDER_WORKBENCH'; bpy.ops.wm.save_as_mainfile(filepath=OUT)
