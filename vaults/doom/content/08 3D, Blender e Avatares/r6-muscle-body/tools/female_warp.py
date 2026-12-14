# FEMALE R6: reshape the muscle torso (high OR low, same warp) to the female R6 block's hourglass. Arms + legs are the same boxes: unchanged.
# Profile measured from the user's rig (rig space z 0..2): waist z 0.754 = 0.702 wide, 0.341/0.5 deep; full width at z <= 0.064 and >= 1.491.
# Topology, quads, weights and UV-free geometry stay as they are. usage: blender -b --factory-startup <body.blend> --python female_warp.py -- <out.blend>
import bpy, sys
import numpy as np
Z = np.linspace(-.3, 2.3, 521)
def prof(w):
    f = np.interp(Z, [.064, .754, 1.491], [1, w, 1]); k = np.exp(-np.linspace(-2.5, 2.5, 25) ** 2); k /= k.sum()      # kinks rounded over ~0.06 studs
    return np.convolve(np.pad(f, 12, mode='edge'), k, 'valid')
PX, PY = prof(.702), prof(.682)
o = bpy.data.objects["Body_Torso"]; n = len(o.data.vertices); P = np.empty(n * 3); o.data.vertices.foreach_get("co", P); P = P.reshape(-1, 3)
P[:, 0] *= np.interp(P[:, 2], Z, PX); P[:, 1] *= np.interp(P[:, 2], Z, PY)
o.data.vertices.foreach_set("co", P.ravel()); o.data.update()
for z in (.1, .4, .754, 1.1, 1.5):
    m = np.abs(P[:, 2] - z) < .05; print("WARP z", z, "x", round(float(np.abs(P[m, 0]).max()), 3), "y", P[m, 1].min().round(3), P[m, 1].max().round(3))
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[-1])
