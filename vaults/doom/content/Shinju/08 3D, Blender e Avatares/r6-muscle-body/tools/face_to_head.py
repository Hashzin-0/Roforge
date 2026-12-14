# Paint the FACE straight INTO the R6 head texture (no face shell / strip). r6-muscle-body, 2026-11-30.
#   * new cylindrical UV "HeadUV" (the only UV kept): front at u=0.5, height = v (the rig UV gave the front ~0.6%)
#   * skin = the light-from-above ramp (0.84 x skin at the chin -> skin at the crown), face PNG alpha-composited on top
#   * removes an old "Head_Face" strip if the file has one (files made with add_head_strip_legacy.py)
# Library: from face_to_head import paint_face_into_head ; or standalone:
# usage: [SKIN_SHADOW=r,g,b HEAD_PAINT=1 FACE_SPAN=90] blender -b --factory-startup <char.blend> --python face_to_head.py -- <face.png> <out.blend> [skin=224,170,124]
import bpy, bmesh, sys, os, math
from mathutils import Vector
lin = lambda c: tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)
dark = lambda c, k: tuple(x * k for x in c)
def paint_face_into_head(head, FACE, SKIN, OUT, fy=-1.0):
    bb = [head.matrix_world @ Vector(c) for c in head.bound_box]
    lo = Vector([min(p[i] for p in bb) for i in range(3)]); hi = Vector([max(p[i] for p in bb) for i in range(3)]); C = (lo + hi) / 2; S = hi - lo
    if "Head_Face" in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects["Head_Face"], do_unlink=True)
    # ---- head skin + FACE painted straight INTO the head texture (user 2026-11-30: "no weird shape over the head").
    # The rig head's own UVs give its front ~0.6% of the texture, so the head gets a NEW cylindrical UV ("HeadUV", the only
    # UV kept): front at u=0.5, height = v. The skin gradient (same light-from-above ramp as before) and the face PNG are
    # composited in numpy -> ONE head texture, no extra mesh, exports as-is. Face spans FACE_SPAN deg round the front (150).
    import numpy as np
    # FACE_FIT=1 (2026-12-02, user: "you gotta size and place it correctly"): the drawing's own ink box is measured and scaled
    # UNIFORMLY at true head aspect to FACE_W_DEG wide, top at FACE_TOP. The old way (FACE_FIT=0) squashed it to ~82% width and
    # gave it only ~180 px. The front +-60 deg now gets 72% of the texture width, so the face is about twice as sharp.
    FIT = os.environ.get("FACE_FIT", "1") == "1"
    FB = math.radians(60); FU = 0.36 if FIT else 60 / 360
    def a2u(x):
        s = abs(x); return 0.5 + math.copysign(FU * s / FB if s <= FB else FU + (0.5 - FU) * (s - FB) / (math.pi - FB), x)
    HR = int(os.environ.get("HEAD_TEX", "1024")); SPAN = math.radians(float(os.environ.get("FACE_SPAN", "90")))   # 90 = the head's flat front at TRUE aspect (150 stretched faces ~1.5x wide; user: "faces come out wide")
    # POSED positions: the head is skinned (armature, rig scale 0.31 + rotation), so raw vertex co is NOT where it renders
    dg = bpy.context.evaluated_depsgraph_get(); ev = head.evaluated_get(dg); emesh = ev.to_mesh()
    WP = [head.matrix_world @ v.co for v in emesh.vertices]; ev.to_mesh_clear()
    me = head.data; bm = bmesh.new(); bm.from_mesh(me)
    for l in list(bm.loops.layers.uv.keys()): bm.loops.layers.uv.remove(bm.loops.layers.uv[l])
    uvl = bm.loops.layers.uv.new("HeadUV"); MW = head.matrix_world
    for f in bm.faces:
        us = []
        for lp in f.loops:
            p = WP[lp.vert.index]; ang = math.atan2(p.x - C.x, fy * (p.y - C.y)) * (1 if fy < 0 else -1)   # front (y toward fy) -> ang 0 -> u 0.5 (sign bug put it on the back)
            lp[uvl].uv = (a2u(ang), min(max((p.z - lo.z) / S.z, 0.0), 1.0)); us.append(lp[uvl].uv.x)
        if max(us) - min(us) > 0.5:                 # faces across the back seam: squash onto u=1 (the back is plain skin, so no visible change)
            for lp in f.loops:
                if lp[uvl].uv.x < 0.5: lp[uvl].uv.x = 1.0
    bm.to_mesh(me); bm.free()
    t = (np.arange(HR)[::-1] + 0.5) / HR                                   # image row -> height fraction (row 0 = top)
    c0, c1 = np.array(lin(dark(SKIN, 0.84))), np.array(lin(SKIN))
    grad = c0[None] * (1 - t[:, None]) + c1[None] * t[:, None]
    grad = np.where(grad <= 0.0031308, 12.92 * grad, 1.055 * np.power(grad, 1 / 2.4) - 0.055)
    img = np.repeat(grad[:, None, :], HR, axis=1)                          # HR x HR x 3 sRGB
    # ---- PAINTED head (user: "texture the head a little, not one flat shape"), same soft light-from-above style as the body:
    # warm shadow round the sides, a jagged anime HAIR SHADOW under the bangs, faint cheek blush, a soft highlight down the
    # brow/nose line, warm shade under the jaw. HEAD_PAINT=0 turns it off (flat gradient as before).
    if os.environ.get("HEAD_PAINT", "1") == "1":
        sk = np.array(SKIN); sh = np.array([float(x) / 255 for x in os.environ["SKIN_SHADOW"].split(",")]) if os.environ.get("SKIN_SHADOW") else sk * np.array([0.89, 0.79, 0.77])
        deep = sh * np.array([0.86, 0.80, 0.82]); blush = np.array([0.96, 0.62, 0.58])
        U = (0.5 + np.interp((np.arange(HR) + 0.5) / HR, [0, 0.5 - FU, 0.5 + FU, 1], [-math.pi, -FB, FB, math.pi]) / (2 * math.pi))[None, :]; Vv = t[:, None]                    # u: 0.5 = front;  v: 0 chin .. 1 crown
        A = np.abs(U - 0.5) * 360.0                                                     # degrees from the front
        sm = lambda e0, e1, x: np.clip((x - e0) / (e1 - e0), 0, 1) ** 2 * (3 - 2 * np.clip((x - e0) / (e1 - e0), 0, 1))
        mixc = lambda base, col, k: base * (1 - k[..., None]) + col[None, None, :] * k[..., None]
        img = mixc(img, sh, 0.85 * sm(38, 70, A))                                       # sides turn into warm shadow
        img = mixc(img, deep, 0.35 * sm(80, 130, A))
        jag = 0.80 + 0.035 * np.sin(U * 2 * math.pi * 26) + 0.025 * np.sin(U * 2 * math.pi * 11 + 1.3) + 0.03 * np.abs(np.sin(U * 2 * math.pi * 7 + 0.4))
        img = mixc(img, sh, 0.78 * sm(jag - 0.006, jag + 0.006, Vv))                     # hair shadow band: crisp jagged lower edge
        img = mixc(img, deep, 0.45 * sm(jag + 0.05, jag + 0.12, Vv))
        img = mixc(img, sh, 0.60 * sm(0.24, 0.04, Vv))                                  # warm shade under the jaw
        for cu in ((0.5 - 0.075, 0.5 + 0.075) if os.environ.get("HEAD_BLUSH", "0") == "1" else ()):   # OFF unless asked                                           # cheek blush (inside the 90 deg face span)
            d = ((U - cu) / 0.035) ** 2 + ((Vv - 0.36) / 0.045) ** 2
            img = mixc(img, blush, 0.22 * np.exp(-d * 1.6))
        hl = np.exp(-((U - 0.5) / 0.03) ** 2) * sm(0.35, 0.55, Vv) * sm(0.86, 0.70, Vv)  # soft highlight down brow + nose line
        img = mixc(img, np.minimum(sk * 1.06 + 0.02, 1.0), 0.45 * hl)
    fimg = bpy.data.images.load(FACE); FW, FH = fimg.size
    F = np.array(fimg.pixels[:], dtype=np.float32).reshape(FH, FW, 4)[::-1]  # row 0 = top
    uu = (np.arange(HR) + 0.5) / HR; ang = (uu - 0.5) * 2 * math.pi; fu = (ang + SPAN / 2) / SPAN
    fv = (t - 0.02) / 0.96
    if FIT:
        ua = np.interp(uu, [0, 0.5 - FU, 0.5 + FU, 1], [-math.pi, -FB, FB, math.pi]); al = F[..., 3] > 0.4
        ys_ = np.where(al.sum(1) > 3)[0]; xs_ = np.where(al.sum(0) > 3)[0]; x0, x1, y0, y1 = xs_[0], xs_[-1] + 1, ys_[0], ys_[-1] + 1
        px = math.radians(float(os.environ.get("FACE_W_DEG", "88"))) * (S.x / 2) / (x1 - x0)      # world units per face pixel
        top = float(os.environ.get("FACE_TOP", "0.64"))
        X = ua * (S.x / 2) / px + (x0 + x1) / 2; Y = (top - t) * S.z / px + y0
        PM = np.dstack([F[..., :3] * F[..., 3:4], F[..., 3]])                                     # premultiplied: no fringes
        def samp(X, Y):
            Xc, Yc = np.clip(X, 0, FW - 1.001), np.clip(Y, 0, FH - 1.001); xi, yi = Xc.astype(int), Yc.astype(int)
            xf, yf = (Xc - xi)[None, :, None], (Yc - yi)[:, None, None]
            return (PM[yi][:, xi] * (1 - xf) + PM[yi][:, xi + 1] * xf) * (1 - yf) + (PM[yi + 1][:, xi] * (1 - xf) + PM[yi + 1][:, xi + 1] * xf) * yf
        inx = (X > x0 - 6) & (X < x1 + 6); iny = (Y > y0 - 6) & (Y < y1 + 6); dX, dY = np.gradient(X), np.gradient(Y)
        P4 = sum(samp(X + dX * a, Y + dY * b) for a in (-.33, 0, .33) for b in (-.33, 0, .33)) / 9 * inx[None, :, None] * iny[:, None, None]
        img = P4[..., :3] + img * (1 - P4[..., 3:4])
        print("FACE FIT ink", x0, x1, y0, y1, "-> px on head", int(inx.sum()), "x", int(iny.sum()), "| height", top, "->", round(top - (y1 - y0) * px / S.z, 2))
    cols = np.where((fu >= 0) & (fu < 1))[0]; rows = np.where((fv >= 0) & (fv < 1))[0]
    if not FIT and len(cols) and len(rows):
        fx = np.clip((fu[cols] * FW).astype(int), 0, FW - 1); fyy = np.clip(((1 - fv[rows]) * FH).astype(int), 0, FH - 1)
        patch = F[fyy][:, fx]; a_ = patch[..., 3:4]
        img[np.ix_(rows, cols)] = patch[..., :3] * a_ + img[np.ix_(rows, cols)] * (1 - a_)
    HP = os.path.join(os.path.dirname(OUT), "head_tex.png")
    him = bpy.data.images.new("Head_Color", HR, HR, alpha=False); him.pixels[:] = np.dstack([img, np.ones((HR, HR, 1))])[::-1].ravel()
    him.filepath_raw = HP; him.file_format = 'PNG'; him.save(); him.pack()
    hm_ = bpy.data.materials.new("HeadSkin"); hm_.use_nodes = True; nt = hm_.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = him; em = nt.nodes.new("ShaderNodeEmission"); oo = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(tx.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], oo.inputs[0])
    head.data.materials.clear(); head.data.materials.append(hm_)
    return HP
if __name__ == "__main__" and "--" in sys.argv:
    a = sys.argv[sys.argv.index("--") + 1:]
    rgb = lambda s: tuple(int(x) / 255 for x in s.split(","))
    hp = paint_face_into_head(bpy.data.objects["Object_18"], a[0], rgb(a[2] if len(a) > 2 else "224,170,124"), a[1], float(os.environ.get("HEAD_FRONT_Y", "-1")))
    bpy.ops.wm.save_as_mainfile(filepath=a[1]); print("FACE INTO HEAD", hp, "->", a[1])
