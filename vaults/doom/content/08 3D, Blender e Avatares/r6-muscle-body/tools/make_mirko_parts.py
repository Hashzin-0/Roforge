# MIRKO costume parts on the FEMALE muscle rig (all quads): gloves, stocking bands + buttons, shoes with toes, belt plates, fur collar, tail.
# Names: Part_<palette>_<limb+piece>. Reuses tube/spline/blade/skin (make_wings_horns, make_fur).
# usage: blender -b --factory-startup <painted female.blend> --python make_mirko_parts.py -- <out.blend> <unused>
import os
_f = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_fur.py")).read()
exec(_f[:_f.index("def back(bm, sg):")])
with bpy.data.libraries.load(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "rig", "female_body_low_quads.blend"), link=False) as (s_, d_): d_.objects = [n for n in ("Body_Torso", "Body_ArmL", "Body_LegL")]
for n_, o_ in zip(("Body_Torso", "Body_ArmL", "Body_LegL"), d_.objects): BODY[n_] = BVHTree.FromPolygons([v.co[:] for v in o_.data.vertices], [list(p.vertices) for p in o_.data.polygons])      # UNTRIMMED body for measuring
def loft(bm, rows, N, caps=(False, False)):                   # rows of N points -> quad tube; caps = straight quad strips
    R = [[bm.verts.new(p) for p in r] for r in rows]
    for a, b in zip(R, R[1:]):
        for i in range(N): bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]))
    for Q, c in zip((R[0], R[-1]), caps):
        if c:
            for k in range(N // 2 - 1): bm.faces.new((Q[k], Q[k + 1], Q[N - 2 - k], Q[N - 1 - k]))
def rad(n, xc, a, z):                                         # body radius at angle a, height z (0.5 superellipse if the ray misses)
    p, _ = skin(n, xc, a, z); return np.hypot(p[0] - xc, p[1]) if p is not None else .5
def prof(n, xc, N, z, zs=.05):
    A = (np.arange(N) + .5) * 2 * math.pi / N; r = np.array([max(rad(n, xc, a, z + d) for d in (-zs, 0, zs)) for a in A]); return A, np.maximum.reduce([r, np.roll(r, 1) * .985, np.roll(r, -1) * .985])
def ringp(xc, A, r, z):                                       # every limb piece stays inside its own limb's space (x clamp): no clipping into the torso / other leg
    lo = .0015 if xc < 1 else (1.11 if z < .16 else .99 if z < .55 else .86)
    return [(max(xc + math.cos(a) * q, lo), math.sin(a) * q, z) for a, q in zip(A, r)]
def ball(bm, c, r, n=3):                                      # quad sphere (cube, subdivided + spherified); r = radius per axis
    g = np.linspace(-1, 1, n + 1); V = {}
    def v(p):
        k = tuple(np.round(p, 4))
        if k not in V: q = nrm(p); V[k] = bm.verts.new(np.array(c) + q * np.array(r))
        return V[k]
    for ax in range(3):
        for s in (-1, 1):
            for i in range(n):
                for j in range(n):
                    q = []
                    for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                        p = [0, 0, 0]; p[ax] = s; p[(ax + 1) % 3] = g[a]; p[(ax + 2) % 3] = g[b]; q.append(v(np.array(p, float)))
                    bm.faces.new(q if s > 0 else q[::-1])
def glove(bm, sg):
    n, xc = "Body_ArmL", 1.5; N = 28; rows = []
    for z, d, q in ((.02, .02, .80), (-.045, .06, .62),): pass
    A, r0 = prof(n, xc, N, .16); rows.append(ringp(xc, A, r0 * .60, -.075)); rows.append(ringp(xc, A, r0 * .88, -.065)); rows.append(ringp(xc, A, r0 + .035, .02))
    for z, d in ((.12, .065), (.26, .075), (.40, .045), (.50, .02), (.58, .018)): A, r = prof(n, xc, N, z); rows.append(ringp(xc, A, r + d, z))
    for z, d in ((.63, .10), (.67, .145), (.73, .16), (.79, .135), (.82, .08), (.815, .01)):                      # puffy cuff, rolls back in
        A, r = prof(n, xc, N, z); w = .012 * np.sin(A * 7 + 1) + .008 * np.sin(A * 13); rows.append(ringp(xc, A, r + d + w, z))
    loft(bm, rows, N, (True, False))
    for i, x in enumerate((1.25, 1.45, 1.65, 1.85)):        # closed fist: 4 finger rolls on the front-bottom edge + a thumb
        tube(bm, spline([(x, -.50, .36), (x, -.655, .30), (x, -.70, .16), (x, -.63, .02), (x, -.46, -.06)], 9), [.07, .105, .115, .118, .118, .115, .11, .09, .05], N=8)
    tube(bm, spline([(1.12, -.22, .46), (1.11, -.48, .40), (1.18, -.70, .33), (1.36, -.82, .29)], 8), [.06, .09, .10, .10, .10, .095, .08, .04], N=8)
    mir(bm, sg)
def band(bm, sg):
    n, xc = "Body_LegL", .5; N = 28; rows = []
    for z, d in ((-.50, -.02), (-.505, .030), (-.53, .042), (-.63, .042), (-.655, .030), (-.66, -.02)): A, r = prof(n, xc, N, z); rows.append(ringp(xc, A, r + d, z))
    loft(bm, rows, N); mir(bm, sg)
def button(bm, sg): p, nn = skin("Body_LegL", .5, math.radians(-68), -.58); ball(bm, p + nn * .085, (.065, .05, .06), 2); mir(bm, sg)
def shoe(bm, sg):
    n, xc = "Body_LegL", .5; N = 28; rows = []
    for z, d in ((-1.60, -.02), (-1.61, .03), (-1.66, .05), (-1.80, .055), (-1.92, .05)): A, r = prof(n, xc, N, z); rows.append(ringp(xc, A, r + d, z))
    A, r = prof(n, xc, N, -1.90); rows.append(ringp(xc, A, r + .03, -1.975)); rows.append(ringp(xc, A, r * .90, -1.995)); rows.append(ringp(xc, A, r * .55, -2.0)); loft(bm, rows, N, (False, True))
    for i, x in enumerate((.155, .39, .62, .86)): ball(bm, (x, -.60, -1.865), (.125, (.24, .28, .28, .24)[i], .125), 3)        # toes
    mir(bm, sg)
def strap(bm, sg):
    n, xc = "Body_LegL", .5; N = 28; rows = []
    for z, d in ((-1.555, -.02), (-1.56, .065), (-1.58, .085), (-1.69, .09), (-1.71, .07), (-1.715, -.01)): A, r = prof(n, xc, N, z); rows.append(ringp(xc, A, r + d, z - .03 * 0))
    loft(bm, rows, N); mir(bm, sg)
def claws(bm, sg):                                            # orange slits between the toes
    for x in (.26, .50, .74):
        tube(bm, np.array([(x, -.56, -1.775), (x, -.64, -1.775), (x, -.74, -1.80), (x, -.80, -1.85)]), [.028, .030, .026, .012], N=6)
    mir(bm, sg)
def plate(bm, sg, a0, a1, z0, z1, off, th, na=9, nz=4):       # curved panel on the torso with real thickness
    G = {}
    for k, o in ((0, off), (1, off + th)):
        for i, a in enumerate(np.radians(np.linspace(a0, a1, na))):
            for j, z in enumerate(np.linspace(z0, z1, nz)):
                r = rad("Body_Torso", 0, a, z); q = r + o - (.02 if k and (i in (0, na - 1) or j in (0, nz - 1)) else 0); G[k, i, j] = bm.verts.new((math.cos(a) * q, math.sin(a) * q, z))
    for i in range(na - 1):
        for j in range(nz - 1):
            bm.faces.new((G[1, i, j], G[1, i + 1, j], G[1, i + 1, j + 1], G[1, i, j + 1])); bm.faces.new((G[0, i, j + 1], G[0, i + 1, j + 1], G[0, i + 1, j], G[0, i, j]))
    rim = [(i, 0) for i in range(na)] + [(na - 1, j) for j in range(1, nz)] + [(i, nz - 1) for i in range(na - 2, -1, -1)] + [(0, j) for j in range(nz - 2, 0, -1)]
    for p, q in zip(rim, rim[1:] + rim[:1]): bm.faces.new((G[0, *p], G[0, *q], G[1, *q], G[1, *p]))
def belt(bm, sg): plate(bm, sg, -62, 20, .60, .93, .045, .045, 10, 4); mir(bm, sg)
def clasp(bm, sg):
    for z in (.69, .83):
        plate(bm, sg, -48, -28, z - .028, z + .028, .080, .050, 5, 2); plate(bm, sg, -26, -14, z - .05, z + .005, .080, .050, 4, 2)
    mir(bm, sg)
def collar(bm, sg):                                           # fluffy ring round the neck
    N = 36; rows = []
    for t in np.linspace(0, 2 * math.pi, 9)[:-1]:
        rows.append([((.60 + .14 * math.cos(t)) * math.cos(a) * (abs(math.cos(a)) ** 4 + abs(math.sin(a)) ** 4) ** -.12, (.66 + .15 * math.cos(t)) * math.sin(a) * (abs(math.cos(a)) ** 4 + abs(math.sin(a)) ** 4) ** -.12, 1.985 + .155 * math.sin(t) + .015 * math.sin(a * 9)) for a in np.arange(N) * 2 * math.pi / N])
    loft(bm, rows + [rows[0]], N); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    for row, (t, cnt, L0, w) in enumerate(((-.75, 24, .17, .13), (.05, 26, .16, .125), (.8, 22, .14, .115))):
        for k in range(cnt):
            a = (k + .5 * (row % 2)) * 2 * math.pi / cnt + U(-.06, .06); L = L0 * (1 - .45 * abs(math.cos(a)) ** 3); o = np.array([math.cos(a), math.sin(a), 0]); s = (abs(math.cos(a)) ** 4 + abs(math.sin(a)) ** 4) ** -.12
            p = np.array([.60 * math.cos(a) * s, .66 * math.sin(a) * s, 1.985]) + (o * math.cos(t) + np.array([0, 0, math.sin(t)])) * .11
            blade(bm, p, o * math.cos(t) + np.array([U(-.25, .25) * -math.sin(a), U(-.25, .25) * math.cos(a), math.sin(t) * .8 - .25]), L * U(.8, 1.15), w, (0, 0, -.25), face=o, n=4, th=.4)
def tail(bm, sg):
    p, _ = skin('Body_Torso', 0, math.pi / 2, .50); c = np.array([0, p[1] + .17, .54]); ball(bm, c, (.20, .18, .19), 4)
    for k in range(34):
        z = 1 - 2 * (k + .5) / 34; a = k * 2.39996; o = np.array([math.sqrt(1 - z * z) * math.cos(a), math.sqrt(1 - z * z) * math.sin(a), z])
        if o[1] > -.35: blade(bm, c + o * .13, o + np.array([0, 0, .15]), U(.12, .17), .115, (0, 0, -.1), face=nrm(np.cross(o, [.3, .2, 1])), n=4, th=.5)
NEW = []; ST = rng.bit_generator.state
def add(name, fn, kind):
    for sg, s in (((1, "L"), (-1, "R")) if kind in ("Arm", "Leg", "Pair") else ((1, ""),)):
        rng.bit_generator.state = ST; NEW.append((obj(name + s, lambda bm, sg=sg: fn(bm, sg)), "Torso" if kind == "Pair" else kind, s))
add("Part_white_ArmGlove", glove, "Arm"); add("Part_navy_LegBand", band, "Leg"); add("Part_gold_LegButton", button, "Leg"); add("Part_white_LegShoe", shoe, "Leg"); add("Part_grey_LegStrap", strap, "Leg"); add("Part_orange_LegClaws", claws, "Leg")
add("Part_grey_Belt", belt, "Pair"); add("Part_gold_Clasp", clasp, "Pair"); add("Part_fur_Collar", collar, "Torso"); add("Part_fur_Tail", tail, "Torso")
RIG = bpy.data.objects["Object_4"]; BN = [b.name for b in RIG.data.bones]
for o, kind, s in NEW:
    side = {"L": "Left", "R": "Right"}.get(s, ""); b = next(b for b in BN if (b.startswith("Torso") if kind == "Torso" else b.startswith(f"{side} {kind}")))
    o.parent = RIG; o.matrix_parent_inverse.identity(); o.matrix_basis.identity(); o.vertex_groups.new(name=b).add(range(len(o.data.vertices)), 1.0, 'REPLACE'); o.modifiers.new("Armature", 'ARMATURE').object = RIG
    print("ZMIN", o.name, round(min(v.co.z for v in o.data.vertices), 3), "->", b)
bpy.ops.wm.save_as_mainfile(filepath=OUT)
