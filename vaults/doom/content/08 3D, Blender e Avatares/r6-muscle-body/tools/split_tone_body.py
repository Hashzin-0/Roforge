# upper arm white, forearm + hand black, merged per texel on the (identical) UVs; the jagged edge sits under the white fur band
import bpy, sys
import numpy as np
TEX, OUT = sys.argv[-2:]
XC = {"Body_ArmR": -1.5, "Body_ArmL": 1.5, "Body_Torso": 0.0}; NT_ = {"Body_ArmR": 13, "Body_ArmL": 13, "Body_Torso": 19}; H0 = {"Body_ArmR": 1.16, "Body_ArmL": 1.16, "Body_Torso": .10}
def edge(n, a):                                              # painted jagged edge (user: NO white fur): pointed, uneven teeth of white running into the black
    k = (a / (2 * np.pi) + .5) * NT_[n]; i = np.floor(k); f = k - i; h = .5 + .5 * np.sin(i * 12.9898 + 4.1) * np.cos(i * 4.37); return H0[n] + (.10 + .16 * h) * (np.abs(f - (.5 + .18 * np.sin(i * 7.7))) / .68)
for n in ("Body_ArmR", "Body_ArmL", "Body_Torso"):
    o = bpy.data.objects[n]; me = o.data; im = next(nd.image for nd in me.materials[0].node_tree.nodes if nd.type == 'TEX_IMAGE' and "Color" in nd.image.name)
    R = im.size[0]; bl = np.array(im.pixels[:]).reshape(R, R, 4); w = bpy.data.images.load(TEX + "/" + n + "_Color.png"); wh = np.array(w.pixels[:]).reshape(R, R, 4)
    if n == "Body_Torso": k_ = bpy.data.images.load(TEX + "b/Body_Torso_Color.png"); wh = bl.copy(); bl = np.array(k_.pixels[:]).reshape(R, R, 4)
    m = np.zeros((R, R)); me.calc_loop_triangles(); uv = me.uv_layers.active.data
    for tr in me.loop_triangles:
        A = np.array([uv[l].uv[:] for l in tr.loops]) * R; Z = [me.vertices[v].co.z for v in tr.vertices]; X = [me.vertices[v].co.x - XC[n] for v in tr.vertices]; Y = [me.vertices[v].co.y for v in tr.vertices]
        i0, j0 = np.maximum(np.floor(A.min(0)).astype(int) - 3, 0); i1, j1 = np.minimum(np.ceil(A.max(0)).astype(int) + 3, R); gx, gy = np.meshgrid(np.arange(i0, i1) + .5, np.arange(j0, j1) + .5)
        d = (A[1,0]-A[0,0])*(A[2,1]-A[0,1])-(A[2,0]-A[0,0])*(A[1,1]-A[0,1])
        if abs(d) < 1e-9: continue
        b = ((gx-A[0,0])*(A[2,1]-A[0,1])-(A[2,0]-A[0,0])*(gy-A[0,1]))/d; c = ((A[1,0]-A[0,0])*(gy-A[0,1])-(A[1,1]-A[0,1])*(gx-A[0,0]))/d
        ok = (b >= -.06) & (c >= -.06) & (b+c <= 1.06); z = Z[0]+b*(Z[1]-Z[0])+c*(Z[2]-Z[0]); x = X[0]+b*(X[1]-X[0])+c*(X[2]-X[0]); y = Y[0]+b*(Y[1]-Y[0])+c*(Y[2]-Y[0])
        m[j0:j1, i0:i1] = np.where(ok, np.clip((z - edge(n, np.arctan2(y, x))) / .012 + .5, 0, 1), m[j0:j1, i0:i1])
    im.pixels[:] = (bl*(1-m[..., None]) + wh*m[..., None]).astype(np.float32).ravel(); im.update(); im.pack(); print("ARMS", n, "white frac", round(float(m.mean()), 3))
bpy.ops.wm.save_as_mainfile(filepath=OUT)
