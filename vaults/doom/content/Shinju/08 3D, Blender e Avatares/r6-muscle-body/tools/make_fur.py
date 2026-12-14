# CHUNKY ANIME FUR = overlapping flat tapered BLADES (4-sided, all quads), big shapes first, small ones on top. First trained on
# Ulquiorra Segunda Etapa (2026-12-02). Reuses tube()/spline()/W() from make_wings_horns.py.
# usage: blender -b --factory-startup <clay with wings.blend> --python make_fur.py -- <out.blend> <render_prefix>
import os, sys
_s = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_wings_horns.py")).read()
exec(_s[:_s.index("Y0, YW, YT =")]); YW = 1.15
from mathutils.bvhtree import BVHTree
rng = np.random.default_rng(11); U = rng.uniform
def nrm(v): v = np.array(v, float); return v / max(np.linalg.norm(v), 1e-9)
def blade(bm, root, d, L, w, droop=(0, 0, 0), face=(0, 1, 0), n=6, th=0.30):
    """one flat blade: root, direction, length, half-width; droop bends the tip; face = the flat side's normal"""
    root, d, droop = np.array(root, float), nrm(d), np.array(droop, float); s = np.linspace(0, 1, n)
    C = root + np.outer(s, d) * L + np.outer(s ** 2, droop) * L; T = np.gradient(C, axis=0); rings = []
    for c, t, k in zip(C, T, s):
        t = nrm(t); u = np.cross(t, face); u = nrm(u) if np.linalg.norm(u) > .05 else nrm(np.cross(t, [1, 0, 0])); v = np.cross(t, u)
        r = w * max((0.72 + 1.1 * k) if k < .25 else (1 - ((k - .25) / .75) ** 1.35), 0.02)
        rings.append([bm.verts.new(c + r * u), bm.verts.new(c + r * th * v), bm.verts.new(c - r * u), bm.verts.new(c - r * th * v)])
    for a, b in zip(rings, rings[1:]):
        for i in range(4): bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1])
def mir(bm, sg):
    if sg < 0:
        for v in bm.verts: v.co.x *= -1
BODY = {n: BVHTree.FromPolygons([v.co[:] for v in bpy.data.objects[n].data.vertices], [list(p.vertices) for p in bpy.data.objects[n].data.polygons]) for n in ("Body_Torso", "Body_ArmL", "Body_LegL")}
def skin(n, xc, a, z):                                       # surface point + normal at angle a, height z
    d = Vector((math.cos(a), math.sin(a), 0)); h = BODY[n].ray_cast(Vector((xc, 0, z)) + d * 3, -d); return (np.array(h[0]), np.array(h[1])) if h[0] else (None, None)
def back(bm, sg):                                            # shoulder ruff: R6 arms hide short fur, so it rises ABOVE the arms and reaches PAST them
    for lay, (cnt, L0, L1, w) in enumerate(((11, 1.25, 1.7, .15), (10, .85, 1.2, .12), (9, .5, .8, .09))):
        for k in np.linspace(0, 1, cnt):
            a = math.radians(74 - 54 * k + U(-4, 4)); blade(bm, (.42 + .68 * k, .56 + .05 * lay, 1.70 + .06 * lay), (math.cos(a) * 1.05, U(.12, .30), math.sin(a)), U(L0, L1), U(.85, 1.1) * w, (.12, .02, -.12))
    for lay, (cnt, L0, L1, w) in enumerate(((9, 1.75, 2.25, .19), (9, 1.2, 1.6, .15), (8, .75, 1.1, .11))):
        for k in np.linspace(0, 1, cnt):
            a = math.radians(6 - 72 * k + U(-4, 4)); blade(bm, (.85 - .15 * k, .58 + .05 * lay, 1.45 - 1.0 * k), (math.cos(a) * 1.1 + .1, U(.08, .18), math.sin(a)), U(L0, L1) * (1 - .12 * k), U(.85, 1.1) * w, (.0, -.01, -.42), n=7)
    mir(bm, sg)
def hip(bm, sg):                                             # hip flare on the LEG bone = one thick fox-tail MASS + a jagged fringe + tufts lying on it
    C = spline([(.60, .20, -.12), (1.02, .34, -.38), (1.48, .46, -.78), (1.82, .50, -1.26), (2.02, .46, -1.84)], 15); s = np.linspace(0, 1, 15)
    R = np.interp(s, [0, .18, .45, .72, 1], [.34, .50, .50, .34, .010]); T = np.gradient(C, axis=0); out = nrm((.22, .95, .12)); rings = []   # flat side faces back: WIDE in the front view
    at = lambda k: (np.array([np.interp(k, s, C[:, j]) for j in range(3)]), nrm([np.interp(k, s, T[:, j]) for j in range(3)]), float(np.interp(k, [0, .2, .5, .8, 1], [.30, .44, .50, .42, .24])))
    # the mass = 2 layers of long locks sharing ONE flow line, spread across it, ending at staggered lengths: smooth surface, ragged edge
    for lay, dep in ((0, -.10), (1, .10)):
        for i, o in enumerate(np.linspace(-1, 1, 6 + lay)):
            kend = 1.0 - .34 * abs(o) ** 1.3 + (.05 if i % 2 else -.06); ks = np.linspace(0, kend, 10); rr = []
            for q, k in enumerate(ks):
                c, tt, r = at(min(k, 1)); u = nrm(np.cross(tt, out)); v = np.cross(tt, u); f = q / 9.0
                w = (.150 + .10 * math.sin(math.pi * min(f * 1.25, 1))) * (1 - max(0, (f - .45) / .55) ** 1.6) + .004; cc = c + u * o * r * (.72 + .28 * f) + v * dep * (1 - .5 * f)
                if f > .7: cc = cc + u * o * .10 * (f - .7) / .3                  # tips flick outward a little
                rr.append([bm.verts.new(cc + w * x * u + w * .62 * y * v) for x, y in ((1, 0), (.6, .75), (-.6, .75), (-1, 0), (-.6, -.75), (.6, -.75))])
            for a, b in zip(rr, rr[1:]):
                for j in range(6): bm.faces.new((a[j], a[(j + 1) % 6], b[(j + 1) % 6], b[j]))
            for Q in (rr[0], rr[-1]): bm.faces.new((Q[0], Q[1], Q[2], Q[3])); bm.faces.new((Q[0], Q[3], Q[4], Q[5]))
    for e, k, L in ((1, .30, .62), (1, .55, .70), (-1, .35, .60), (-1, .60, .62)):      # a few loose locks breaking the outline
        c, tt, r = at(k); u = nrm(np.cross(tt, out)) * e; blade(bm, c + u * r * .8 - tt * .1, tt + u * .35, L, .12, u * .05, face=out, n=6, th=.5)
    for k in np.linspace(0, 1, 7):                           # root locks blending the mass into the leg
        a = math.radians(-35 + 125 * k); p, nn = skin("Body_LegL", .5, a, -.10)
        if p is not None: blade(bm, p - nn * .06, nn * .30 + np.array([0, 0, -1]), U(.55, .85), U(.14, .19), nn * .12, face=nn, n=6, th=.3)
    mir(bm, sg)
def cuff(bm, n, xc, ztop, zbot, teeth, lo, hi, sg=1):        # WHITE FUR EDGE = one clean jagged band (not separate "teeth"): two overlapping rows
    for row, (dz, off) in enumerate(((0, .030), (.11, .042))):
        NC = teeth * 4; A = (np.arange(NC) + 2 * row) * 2 * math.pi / NC; Ls = np.repeat(rng.uniform(lo, hi, teeth), 4); prof = np.tile([0, .52, 1, .52], teeth); cols = []
        for a, L, pr in zip(A, Ls, prof):
            P_, N_ = None, None
            for zz in (zbot + dz, zbot + dz + .06, zbot + dz + .12):
                P_, N_ = skin(n, xc, a, max(zz, .06))
                if P_ is not None: break
            d = np.array([math.cos(a), math.sin(a), 0]); top, _ = skin(n, xc, a, ztop + dz); base = P_ * [1, 1, 0] + [0, 0, zbot + dz]
            tip = base + d * (off + .05 * pr) - np.array([0, 0, .03 + L * pr]); lean = np.array([-math.sin(a), math.cos(a), 0]) * .05 * pr
            cols.append([bm.verts.new(x) for x in (top - d * .04, base + d * off, tip + lean, tip + lean - d * .035, base + d * (off - .06) - [0, 0, .02])])
        for a, b in zip(cols, cols[1:] + cols[:1]):
            for i in range(4): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    mir(bm, sg)
def wrist(bm, sg):
    c = W(750, 78, YW)
    for k in range(13):
        a = k * 2 * math.pi / 13; o = np.array([math.cos(a), .75 * math.sin(a), 0]); blade(bm, c + o * .05 + [0, 0, U(-.08, .02)], o * U(.8, 1.2) + np.array([0, 0, U(.55, 1.0)]), U(.26, .42), U(.035, .05), o * .15, face=o, n=5)
    mir(bm, sg)
def waist(bm, sg): cuff(bm, "Body_Torso", 0, .34, .14, 22, .20, .46)
def armtuft(bm, sg): cuff(bm, "Body_ArmL", 1.5, 1.42, 1.22, 14, .18, .42, sg)
NEW = []; ST = rng.bit_generator.state
def add(name, fn, bone, white):
    for sg, s, b in (((1, "L", bone), (-1, "R", bone.replace("Left", "Right").replace("_05", "_04") if "Leg" not in bone else "Right Leg_05" if False else bone)) if fn is not waist else ((1, "", bone),)):
        rng.bit_generator.state = ST                         # same seed: left and right mirror exactly
        o = obj(name + s, lambda bm, sg=sg: fn(bm, sg)); NEW.append((o, {"Leg": "Left Leg_05 Right Leg_04", "Arm": ""}.get("", b), white, s))
add("FurBack", back, "Torso", False); add("FurHip", hip, "Leg", False); add("FurWing", wrist, "Torso", False); add("FurWaist", waist, "Torso", True); add("FurArm", armtuft, "Arm", True)
RIG = bpy.data.objects["Object_4"]; BN = [b.name for b in RIG.data.bones]
def bone(kind, s):
    side = {"L": "Left", "R": "Right"}.get(s, "")
    return next(b for b in BN if (b.startswith("Torso") if kind == "Torso" else b.startswith(f"{side} {kind}")))
for o, kind, white, s in NEW:
    o.parent = RIG; o.matrix_parent_inverse.identity(); o.matrix_basis.identity(); b = bone(kind, s); print("FUR", o.name, "->", b)
    o.vertex_groups.new(name=b).add(range(len(o.data.vertices)), 1.0, 'REPLACE'); o.modifiers.new("Armature", 'ARMATURE').object = RIG
bpy.ops.wm.save_as_mainfile(filepath=OUT)
WH_ = {o for o, k, w, s in NEW if w}; ALLN = {o for o, *_ in NEW}
sc = bpy.context.scene; sc.render.engine = 'BLENDER_WORKBENCH'; sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_cavity = True
for o in sc.objects:
    if o.type != 'MESH': continue
    n = o.name; o.hide_render = not (o in ALLN or n.startswith(("Body_", "Wing", "Horn")) or n == "Object_18")
    o.color = (.93, .93, .95, 1) if (o in WH_ or n.startswith("Horn")) else (.22, .22, .25, 1) if o in ALLN else (.32, .32, .36, 1) if n.startswith("Wing") else (.27, .27, .30, 1) if "Leg" in n else (.82, .80, .78, 1)
sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.color = (.75, .75, .76); sc.render.resolution_x = 900; sc.render.resolution_y = 820; sc.view_settings.view_transform = 'Standard'
cam = bpy.data.objects.new("C2", bpy.data.cameras.new("C2")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'
dg = bpy.context.evaluated_depsgraph_get(); t = bpy.data.objects["Body_Torso"].evaluated_get(dg); P = [t.matrix_world @ Vector(c) for c in t.bound_box]; c = sum(P, Vector()) / 8
def shots(tag, lst):
    for nm, d, sz in lst:
        d = Vector(d).normalized(); cam.data.ortho_scale = sz; cam.location = c + Vector((0, 0, .2 if sz > 3 else -.05)) - d * 8; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = REN + tag + nm + ".png"; bpy.ops.render.render(write_still=True)
shots("", (("front", (0, 1, 0), 3.5), ("back", (0, -1, 0), 3.5), ("q34", (-.75, 1, -.25), 3.5), ("side", (1, 0, 0), 2.4), ("cfront", (0, 1, 0), 1.9), ("cq", (-.7, 1, -.2), 1.9)))
for b in RIG.pose.bones:                                     # walk pose: pose-bone Z = forward/back swing
    if "Leg" in b.name or "Arm" in b.name: b.rotation_mode = 'XYZ'; b.rotation_euler.z = math.radians(40) * (1 if ("Left" in b.name) == ("Leg" in b.name) else -1) * 1
bpy.context.view_layer.update(); shots("walk_", (("q34", (-.75, 1, -.25), 2.4), ("backq", (.8, -1, -.3), 2.4)))
