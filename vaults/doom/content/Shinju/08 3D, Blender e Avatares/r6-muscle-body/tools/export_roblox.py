# Export a finished r6-muscle-body character (with add_head.py face + hair) to ONE .glb Roblox's importer reads.
#   * body/cloth: their baked Color texture -> Principled Base Color (no normal map: Roblox look = ColorMap only)
#   * procedural materials (head skin gradient, styled hair) are BAKED (Cycles EMIT) to a texture first
#   * face: image + its alpha
#   * every mesh is frozen in world space (armature pose applied), unparented, no skin -> static MeshParts
# usage: blender -b --factory-startup <char.blend> --python export_roblox.py -- <out.glb> [bake_res=1024]
import bpy, sys, os
a = sys.argv[sys.argv.index("--") + 1:]; OUT = a[0]; PFX = os.path.splitext(os.path.basename(a[0]))[0].capitalize() + "_"; RES = int(a[1]) if len(a) > 1 else 1024
TEXDIR = os.path.join(os.path.dirname(OUT), "tex"); os.makedirs(TEXDIR, exist_ok=True)
sc = bpy.context.scene; dg = bpy.context.evaluated_depsgraph_get()
src = [o for o in bpy.data.objects if o.type == 'MESH' and not o.hide_render and o.name.startswith(("Body_", "Cloth_", "Part_", "Wing", "Horn", "Fur", "Tail", "Claw", "Head_", "Hair_", "Object_18"))]
def color_tex(m):
    return next((n for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image and "Normal" not in n.image.name and "nmap" not in n.image.name), None)
def bake_emit(o, name, res):
    # Catalog hair UVs sit far outside 0..1 (Zoro: u ~60, v ~-19, a 0.19-wide island on a tiling texture) -> a bake there is
    # EMPTY. Bake into a normalised "BakeUV" (active for the bake) while the strand texture still reads the original (active_render).
    me = o.data; src_uv = me.uv_layers.active; d = [l.uv.copy() for l in src_uv.data]
    us = [v[0] for v in d]; vs = [v[1] for v in d]; u0, v0 = min(us), min(vs); su = max(max(us) - u0, 1e-6); sv = max(max(vs) - v0, 1e-6)
    src_uv.active_render = True; bu = me.uv_layers.new(name="BakeUV")
    for l, v in zip(bu.data, d): l.uv = (0.01 + 0.98 * (v[0] - u0) / su, 0.01 + 0.98 * (v[1] - v0) / sv)
    me.uv_layers.active = bu
    # ...and the catalog islands OVERLAP (stacked strands), which would mix gradient heights -> fresh non-overlapping unwrap
    if o.name.startswith("Hair_"):
      bpy.ops.object.select_all(action="DESELECT"); o.hide_set(False); o.select_set(True); bpy.context.view_layer.objects.active = o
      bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
      bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.006, correct_aspect=False); bpy.ops.object.mode_set(mode="OBJECT")   # correct_aspect would squash it to the 128x2048 strand image
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'
    img = bpy.data.images.new(name, res, res, alpha=False)
    # the hair's "darker inside" (Backfacing multiply, add_head.py) must NOT go into the bake: hairs whose faces point inward
    # (Gojo 17829945260) baked ~0.42x dark = black hair. Roblox shows the inside via DoubleSided anyway.
    for s_ in o.material_slots:
        nt_ = s_.material.node_tree
        for l_ in [l_ for l_ in nt_.links if l_.from_socket.name == "Backfacing"]:
            to = l_.to_socket; nt_.links.remove(l_); to.default_value = 0.0
    for s in o.material_slots:
        nt = s.material.node_tree; n = nt.nodes.new("ShaderNodeTexImage"); n.image = img
        for x in nt.nodes: x.select = False
        n.select = True; nt.nodes.active = n
    o.hide_viewport = False; o.hide_select = False; o.hide_set(False)
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    print("BAKE", o.name, o.select_get(), o.visible_get())
    sc.render.bake.margin = 8; sc.render.bake.use_selected_to_active = False   # files from bake_paint.py keep selected-to-active ON -> "No valid selected objects"
    bpy.ops.object.bake(type='EMIT')
    img.filepath_raw = os.path.join(TEXDIR, name + ".png"); img.file_format = 'PNG'; img.save(); return img
def face_on_skin(fimg):
    # The face strip's transparent areas -> the head's own skin gradient, so Roblox needs NO alpha (the importer/viewer showed
    # the cut-out as BLACK). Strip v -> head height t = 0.02 + 0.96 v (add_head.py); HeadSkin ramp is linear colour lo -> hi.
    import numpy as np
    rp = next(n for n in bpy.data.materials["HeadSkin"].node_tree.nodes if n.type == 'VALTORGB').color_ramp.elements
    c0, c1 = np.array(rp[0].color[:3]), np.array(rp[-1].color[:3])
    W, H = fimg.size; px = np.array(fimg.pixels[:], dtype=np.float32).reshape(H, W, 4)
    t = 0.02 + 0.96 * (np.arange(H) / (H - 1)); lin = c0[None] * (1 - t[:, None]) + c1[None] * t[:, None]
    srgb = np.where(lin <= 0.0031308, 12.92 * lin, 1.055 * np.power(lin, 1 / 2.4) - 0.055)
    a = px[..., 3:4]; out = px.copy(); out[..., :3] = px[..., :3] * a + srgb[:, None, :] * (1 - a); out[..., 3] = 1
    img = bpy.data.images.new(PFX + "Face_OnSkin", W, H, alpha=False); img.pixels[:] = out.ravel()
    img.filepath_raw = os.path.join(TEXDIR, PFX + "Face_OnSkin.png"); img.file_format = 'PNG'; img.save(); return img
STUDIO_LUA = r"""-- r6-muscle-body: make the imported character look like the unlit Blender preview.
-- 1) select the imported model (or it is found by name), 2) run this in the command bar.
-- Character parts: matte, no normal map (normal maps bring back realistic light), no self shadow, hair double-sided.
-- FLAT_LIGHTING = true also sets the place lighting so the painted texture shows 1:1 (light/shade is painted in).
local FLAT_LIGHTING = true
local model = game:GetService("Selection"):Get()[1] or workspace:FindFirstChild("__NAME__", true)
assert(model, "select the imported character first")
for _, d in model:GetDescendants() do
	if d:IsA("MeshPart") then
		d.Material = Enum.Material.SmoothPlastic; d.Reflectance = 0; d.CastShadow = false
		if d.Name:lower():find("hair") then pcall(function() d.DoubleSided = true end) end
		local sa = d:FindFirstChildWhichIsA("SurfaceAppearance")
		if sa then pcall(function() sa.NormalMap = ""; sa.RoughnessMap = ""; sa.MetalnessMap = "" end) end
		d.Anchored = true
	end
end
if FLAT_LIGHTING then
	local L = game:GetService("Lighting")
	L.GlobalShadows = false; L.Brightness = 0; L.EnvironmentDiffuseScale = 0; L.EnvironmentSpecularScale = 0
	L.Ambient = Color3.fromRGB(255, 255, 255); L.OutdoorAmbient = Color3.fromRGB(255, 255, 255); L.ExposureCompensation = 0
	for _, e in L:GetChildren() do
		if e:IsA("BloomEffect") or e:IsA("ColorCorrectionEffect") or e:IsA("SunRaysEffect") then e.Enabled = false end
		if e:IsA("Atmosphere") then e.Density = 0; e.Haze = 0; e.Glare = 0 end
	end
end
print("r6-muscle-body look applied to", model:GetFullName())
"""
plan = {}
for o in src:
    m = o.material_slots[0].material if o.material_slots else None
    if o.name == "Head_Face": plan[o] = ("tex", face_on_skin(color_tex(m).image))
    elif not o.name.startswith("Hair_") and m and color_tex(m): plan[o] = ("tex", color_tex(m).image)   # body, cloth, head (face painted in, add_head v3)
    else: plan[o] = ("tex", bake_emit(o, PFX + ("Head" if o.name == "Object_18" else o.name) + "_Bake", 512 if o.name == "Object_18" else RES))
new = []
for o, (kind, img) in plan.items():
    e = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(e); me.transform(o.matrix_world)
    keep = me.uv_layers.get("BakeUV") or me.uv_layers.get("HeadUV") or me.uv_layers[0]   # Roblox reads one UV set
    for u in [u for u in me.uv_layers if u.name != keep.name]: me.uv_layers.remove(u)
    nm = PFX + ("Head" if o.name == "Object_18" else o.name.replace("Head_", "").replace("Hair_Studio", "Hair"))
    mat = bpy.data.materials.new(nm + "_Mat"); mat.use_nodes = True; nt = mat.node_tree
    bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img
    nt.links.new(tx.outputs[0], bs.inputs["Base Color"]); bs.inputs["Roughness"].default_value = 1.0; bs.inputs["Metallic"].default_value = 0.0
    if kind == "alpha": nt.links.new(tx.outputs["Alpha"], bs.inputs["Alpha"]); mat.surface_render_method = 'BLENDED'
    elif os.environ.get("EXPORT_UNLIT", "1") == "1":
        # UNLIT (user 2026-12-01: Material Preview "still looks quite weird", whites grey, blacks lifted): texture -> Emission ->
        # output is exported as glTF KHR_materials_unlit (baseColorTexture stays for Roblox), so viewers show the painted
        # colour exactly as painted, with no lighting added on top.
        em = nt.nodes.new("ShaderNodeBackground"); nt.links.new(tx.outputs[0], em.inputs["Color"])   # Background = the glTF exporter's unlit pattern
        nt.links.new(em.outputs[0], next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL').inputs["Surface"]); nt.nodes.remove(bs)
    if not img.filepath_raw or img.packed_file:
        img.filepath_raw = os.path.join(TEXDIR, nm + ".png"); img.file_format = 'PNG'; img.save()
    me.materials.clear(); me.materials.append(mat)
    ob = bpy.data.objects.new(nm, me); sc.collection.objects.link(ob); new.append(ob)
# EVEN LIGHT (user 2026-12-01: "in material preview it looks weird, not like our solid or render, and that's what Roblox
# Studio will show"): Roblox has no unlit material, so any lit viewer shaded the real muscle GEOMETRY on top of the painted
# shadows. Every exported normal points UP: all surfaces catch the same light, so the ONLY shading anyone sees is our
# paint (Blender Material Preview, Studio, any GLB viewer). EXPORT_EVEN_LIGHT=0 = the old geometry normals.
if os.environ.get("EXPORT_EVEN_LIGHT", "1") == "1":
    for ob in new:
        ob.data.normals_split_custom_set_from_vertices([(0.0, 0.0, 1.0)] * len(ob.data.vertices))
bpy.ops.object.select_all(action='DESELECT')
for ob in new: ob.select_set(True)
bpy.context.view_layer.objects.active = new[0]
bpy.ops.export_scene.gltf(filepath=OUT, use_selection=True, export_skins=False, export_animations=False, export_apply=False, export_normals=True)
P = [ob.matrix_world @ v.co for ob in new for v in ob.data.vertices]
lo = [min(p[i] for p in P) for i in range(3)]; hi = [max(p[i] for p in P) for i in range(3)]
print("EXPORTED", OUT, [(ob.name, sum(len(p.vertices) - 2 for p in ob.data.polygons)) for ob in new])
print("EXTENT lo", [round(x, 3) for x in lo], "hi", [round(x, 3) for x in hi])
# ---- Studio setup script (paste in the command bar, or run through the Studio MCP) -> same look as the Blender preview
LUA = os.path.splitext(OUT)[0] + "_studio_setup.luau"
open(LUA, "w").write(STUDIO_LUA.replace("__NAME__", os.path.splitext(os.path.basename(OUT))[0]))
print("STUDIO SETUP", LUA)
