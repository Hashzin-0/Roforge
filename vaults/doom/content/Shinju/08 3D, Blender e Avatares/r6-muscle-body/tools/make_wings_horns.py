# WINGS + HORNS traced from a straight-on reference sheet (Ulquiorra Segunda Etapa, 2026-12-02; first pass, clay). ALL QUADS.
#   tube()  tapered tube along a smooth curve (horns, wing bones, claws, later the tail)
#   fan()   membrane between two fingers: a quad fan from the wrist to the scalloped edge, billowing back, with real thickness
# Reference points are sheet PIXELS for the character's LEFT side (+x), mapped by PX / Z0; the other side is mirrored.
# usage: blender -b --factory-startup <char.blend> --python make_wings_horns.py -- <out.blend> <render_prefix>
import bpy, bmesh, sys, math
import numpy as np
from mathutils import Vector
OUT, REN = sys.argv[-2:]
SX, SZ = 1.34, 1.06                                         # a little bigger than the sheet: R6 arms reach |x| = 2
PX = 122.0                                                  # sheet pixels per stud (head top -> feet)
def W(px, py, y=0.0): return np.array([0.30 + (px - 520) / PX * SX, y, 1.62 + (285 - py) / PX * (SZ * 1.35 if py < 285 else SZ * 0.82)])   # taller above the shoulder, shorter below: tips stay above the feet
def spline(P, n):                                           # Catmull-Rom, evenly spaced by length
    P = np.array(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []
    for i in range(1, len(Q) - 2):
        t = np.linspace(0, 1, 40, endpoint=False)[:, None]; a, b, c, d = Q[i - 1:i + 3]
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    R = np.vstack(out + [Q[-2:-1]]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R, axis=0), axis=1))]
    return np.array([[np.interp(s, L, R[:, k]) for k in range(R.shape[1])] for s in np.linspace(0, L[-1], n)])
def tube(bm, C, rad, N=8, flat=1.0, ridge=0.0):
    """C: n x 3 centres, rad: n radii. Parallel-transport frame, quad caps."""
    C = np.array(C); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); u = np.cross(T[0], [0, 1, 0]); rings = []
    if np.linalg.norm(u) < 1e-3: u = np.array([1.0, 0, 0])
    for c, t, r in zip(C, T, rad):
        u = u - t * u.dot(t); u /= np.linalg.norm(u); v = np.cross(t, u)
        k_ = lambda a: 1 - ridge + ridge / (abs(math.cos(a)) + abs(math.sin(a)))    # ridge 0 = round, 1 = diamond (a crest along the bone)
        rings.append([bm.verts.new(c + r * k_(a) * (math.cos(a) * u + flat * math.sin(a) * v)) for a in np.arange(N) * 2 * math.pi / N])
    for a, b in zip(rings, rings[1:]):
        for i in range(N): bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]))
    for R in (rings[0], rings[-1]):
        for k in range(N // 2 - 1): bm.faces.new((R[k], R[k + 1], R[N - 2 - k], R[N - 1 - k]))
def fan(bm, A, B, E, billow, th):
    """A, B: the two finger curves from the wrist (ns x 3); E: edge curve A[-1] -> B[-1] (nt x 3)."""
    ns, nt = len(A), len(E); s = np.linspace(0, 1, ns); t = np.linspace(0, 1, nt); G = np.zeros((ns, nt, 3))
    for i in range(ns):
        ch = A[i] * (1 - t[:, None]) + B[i] * t[:, None]; end = A[-1] * (1 - t[:, None]) + B[-1] * t[:, None]
        G[i] = ch + (E - end) * s[i] ** 2.2; G[i, :, 1] += billow * np.sin(math.pi * t) * s[i] ** 0.8
    F = [[[bm.verts.new(G[i, j] + [0, o * th * (0 if 0 else 1), 0]) for j in range(nt)] for i in range(ns)] for o in (-0.5, 0.5)]
    q = lambda a, b, c, d: bm.faces.new((a, b, c, d))
    for k in (0, 1):
        for i in range(ns - 1):
            for j in range(nt - 1):
                v = (F[k][i][j], F[k][i][j + 1], F[k][i + 1][j + 1], F[k][i + 1][j]); q(*(v if k else v[::-1]))
    rim = [(i, 0) for i in range(ns)] + [(ns - 1, j) for j in range(1, nt)] + [(i, nt - 1) for i in range(ns - 2, -1, -1)] + [(0, j) for j in range(nt - 2, 0, -1)]
    for (i, j), (k, l) in zip(rim, rim[1:] + rim[:1]): q(F[0][i][j], F[0][k][l], F[1][k][l], F[1][i][j])
def obj(name, build):
    bm = bmesh.new(); build(bm); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); nq = sum(len(f.verts) != 4 for f in bm.faces); t = sum(len(f.verts) - 2 for f in bm.faces); bm.free()
    for p in me.polygons: p.use_smooth = True
    if 'Wing' in name: me.set_sharp_from_angle(angle=math.radians(38))      # keeps the bone crests crisp
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); print("WH", name, "quads", len(me.polygons), "non-quads", nq, "tris", t); return o
Y0, YW, YT = 0.46, 1.15, 0.70                               # depth: root behind the back, wrist further back, finger tips forward
ARM = [(530, 272), (600, 238), (660, 186), (705, 134), (735, 100), (752, 84)]
OUTR = [(752, 84), (800, 136), (850, 215), (888, 305), (911, 400), (922, 500), (924, 600), (916, 700), (904, 773)]
F1 = [(752, 84), (740, 150), (716, 240), (688, 320), (661, 382)]; F2 = [(752, 84), (764, 190), (773, 310), (779, 430), (781, 530)]
E1 = [(661, 382), (652, 346), (625, 318), (590, 305), (560, 304), (538, 312), (530, 272)]         # finger1 tip -> body
E2 = [(781, 530), (775, 440), (756, 386), (726, 362), (700, 360), (679, 368), (661, 382)]         # finger2 -> finger1
E3 = [(904, 773), (911, 660), (905, 585), (890, 522), (865, 486), (830, 474), (801, 490), (781, 530)]   # outer -> finger2
def curve(P, n, y0, y1, bow=0.0): s = np.linspace(0, 1, len(P)); return spline([W(x, z, y0 + (y1 - y0) * k + bow * math.sin(math.pi * k)) for (x, z), k in zip(P, s)], n)
def build_wing(bm, sg):
    NS = 13; a = curve(ARM, NS, Y0, YW)[::-1]; o = curve(OUTR, NS, YW, YT, 0.08); f1 = curve(F1, NS, YW, 0.92); f2 = curve(F2, NS, YW, 0.85)
    e1, e2, e3 = curve(E1, 19, 0.92, Y0), curve(E2, 19, 0.85, 0.92), curve(E3, 19, YT, 0.85)
    for A, B, E, bl in ((o, f2, e3, 0.10), (f2, f1, e2, 0.12), (f1, a, e1, 0.14)): fan(bm, np.vstack([A[:1] * .65 + A[1:2] * .35, A[1:]]), np.vstack([B[:1] * .65 + B[1:2] * .35, B[1:]]), E, bl, 0.035)   # starts inside the knuckle: no pinched quads, no hole
    lin = np.linspace
    # user (v2): "I hate how it's a circle" -> NO ball at the wrist. The arm bone runs on into the thumb claw as ONE tapered bone with
    # a slight elbow, the fingers grow out of it, and every bone has a ridged (diamond) section instead of a round pipe.
    up = [W(x, z, Y0 + (YW - Y0) * k) for (x, z), k in zip(ARM[:-1], lin(0, 0.92, len(ARM) - 1))]
    armc = spline(up + [W(750, 80, YW), W(750, 62, YW - .02), W(742, 45, YW - .06), W(718, 25, YW - .14)], 26)
    tube(bm, armc, np.interp(lin(0, 1, 26), [0, .3, .62, .74, .80, .88, 1], [.17, .135, .105, .115, .100, .062, .006]), ridge=.95)
    tube(bm, curve(OUTR, 22, YW, YT, 0.08), np.interp(lin(0, 1, 22), [0, .06, .4, 1], [.075, .100, .070, .008]), ridge=.95)
    for f in (f1, f2): tube(bm, f, np.interp(lin(0, 1, NS), [0, .08, .5, 1], [.050, .075, .050, .008]), ridge=.95)
    if sg < 0:
        for v in bm.verts: v.co.x *= -1
HORN = [(492, 196), (500, 190), (509, 178), (513, 163), (511, 146), (510, 130), (516, 112), (525, 93), (531, 70)]
def build_horn(bm, sg):
    P = [(0.50 + (x - 492) / PX * 1.9, 0.02 - 0.10 * math.sin(i * 0.8), 2.72 + (196 - z) / PX * 1.95) for i, (x, z) in enumerate(HORN)]
    r = np.interp(np.linspace(0, 1, 22), [0, .06, .14, .2, .4, .65, .88, 1], [.11, .145, .14, .09, .072, .054, .03, .006]); tube(bm, spline(P, 22), r)
    if sg < 0:
        for v in bm.verts: v.co.x *= -1
NEW = []
for sg, s in ((1, "L"), (-1, "R")):
    NEW += [obj("Wing" + s, lambda bm, sg=sg: build_wing(bm, sg)), obj("Horn" + s, lambda bm, sg=sg: build_horn(bm, sg))]
RIG = bpy.data.objects["Object_4"]
for o in NEW:
    o.parent = RIG; o.matrix_parent_inverse.identity(); o.matrix_basis.identity()
    o.vertex_groups.new(name="Head_01" if "Horn" in o.name else "Torso_00").add(range(len(o.data.vertices)), 1.0, 'REPLACE'); o.modifiers.new("Armature", 'ARMATURE').object = RIG
bpy.ops.wm.save_as_mainfile(filepath=OUT)
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_cavity = True
for o in sc.objects:
    if o.type == 'MESH': o.hide_render = not (o in NEW or o.name.startswith("Body_") or o.name == "Object_18"); o.color = (.32, .32, .36, 1) if "Wing" in o.name else ((.95, .95, .92, 1) if "Horn" in o.name else (.78, .72, .68, 1))
sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.color = (.75, .75, .76); sc.render.resolution_x = 900; sc.render.resolution_y = 820; sc.view_settings.view_transform = 'Standard'
cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 3.5
dg = bpy.context.evaluated_depsgraph_get(); t = bpy.data.objects["Body_Torso"].evaluated_get(dg); P = [t.matrix_world @ Vector(c) for c in t.bound_box]; c = sum(P, Vector()) / 8
fy = bpy.data.objects["Object_18"].matrix_world.to_translation()
for nm, d in (("front", (0, 1, 0)), ("back", (0, -1, 0)), ("q34", (-.75, 1, -.25)), ("side", (1, 0, 0)), ("top", (0, .01, -1)), ("backq", (.8, -1, -.35))):
    d = Vector(d).normalized(); cam.location = c + Vector((0, 0, .2)) - d * 8; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = REN + nm + ".png"; bpy.ops.render.render(write_still=True)
