# SKIN-TIGHT CLOTHES painted on the muscles: recolour a baked body per texel by REGION, keeping the baked light/shade (muscles show through,
# nothing can clip). The region function lives in a per-character file: region(part, x, y, z) -> index array, plus PALETTES [(base, shadow, deep)].
# usage: blender -b --factory-startup <baked.blend> --python region_paint.py -- <regions.py> <src_base> <src_shadow> <src_deep> <out.blend>   (r,g,b)
import bpy, sys
import numpy as np
RF, sb, ss_, sd, OUT = sys.argv[-5:]; c3 = lambda s: np.array([float(x) for x in s.split(",")]) / 255; SB, SS, SD = c3(sb), c3(ss_), c3(sd)
G = {"np": np}; exec(open(RF).read(), G); PAL = [tuple(np.array(c) / 255 for c in p) for p in G["PALETTES"]]
LW = np.array([.3, .59, .11]); lb, ls, ld = SB @ LW, SS @ LW, SD @ LW
for o in [o for o in bpy.data.objects if o.type == 'MESH' and o.name.startswith("Body_")]:
    me = o.data; im = next(nd.image for nd in me.materials[0].node_tree.nodes if nd.type == 'TEX_IMAGE' and "Color" in nd.image.name); R = im.size[0]; S = 2
    px = np.array(im.pixels[:]).reshape(R, R, 4); POS = np.full((R * S, R * S, 3), np.nan); me.calc_loop_triangles(); uv = me.uv_layers.active.data
    for tr in me.loop_triangles:
        A = np.array([uv[l].uv[:] for l in tr.loops]) * R * S; V = np.array([me.vertices[v].co[:] for v in tr.vertices]); i0, j0 = np.maximum(np.floor(A.min(0)).astype(int) - 6, 0); i1, j1 = np.minimum(np.ceil(A.max(0)).astype(int) + 6, R * S)
        gx, gy = np.meshgrid(np.arange(i0, i1) + .5, np.arange(j0, j1) + .5); d = (A[1, 0] - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (A[1, 1] - A[0, 1])
        if abs(d) < 1e-9: continue
        b = ((gx - A[0, 0]) * (A[2, 1] - A[0, 1]) - (A[2, 0] - A[0, 0]) * (gy - A[0, 1])) / d; c = ((A[1, 0] - A[0, 0]) * (gy - A[0, 1]) - (A[1, 1] - A[0, 1]) * (gx - A[0, 0])) / d
        cur = POS[j0:j1, i0:i1]; tight = (b >= -1e-3) & (c >= -1e-3) & (b + c <= 1.001); loose = (b >= -.4) & (c >= -.4) & (b + c <= 1.4) & np.isnan(cur[..., 0]); ok = tight | loose
        P = V[0] + b[..., None] * (V[1] - V[0]) + c[..., None] * (V[2] - V[0]); POS[j0:j1, i0:i1] = np.where(ok[..., None], P, cur)
    has = ~np.isnan(POS[..., 0]); P = np.nan_to_num(POS); idx = np.where(has, G["region"](o.name, P[..., 0], P[..., 1], P[..., 2]), 0)
    src = np.repeat(np.repeat(px[..., :3], S, 0), S, 1); L = src @ LW; t = np.clip((L - ls) / (lb - ls), 0, 1.15); t2 = np.clip((L - ld) / max(ls - ld, 1e-6), 0, 1); out = src.copy()
    for k, (pb, psd, pd) in enumerate(PAL, 1):
        m = idx == k; col = np.where((L >= ls)[..., None], psd + (pb - psd) * t[..., None], pd + (psd - pd) * t2[..., None]); out[m] = np.clip(col, 0, 1)[m]
    px[..., :3] = out.reshape(R, S, R, S, 3).mean((1, 3)); im.pixels[:] = px.astype(np.float32).ravel(); im.update(); im.pack(); print("REGION", o.name, {k: int((idx == k).sum()) for k in range(1, len(PAL) + 1)})
bpy.ops.wm.save_as_mainfile(filepath=OUT)
