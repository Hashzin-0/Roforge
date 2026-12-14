# TAIL + CLAWS (Ulquiorra Segunda Etapa, 2026-12-02; clay). ALL QUADS. Reuses tube/spline (make_wings_horns) and blade/skin/mir + the render code (make_fur).
# usage: blender -b --factory-startup <clay with fur.blend> --python make_tail_claws.py -- <out.blend> <render_prefix>
import os
_f = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_fur.py")).read()
exec(_f[:_f.index("def back(bm, sg):")])
def T_(px, py, y): return np.array([(px - 470) / PX * 1.62, y, .15 - (py - 410) / 395 * 2.10])     # sheet pixel -> rig, whole body
TAIL = [(0, .48, .26), (0, 1.0, .30), (.10, 1.6, .12), (.38, 2.05, -.35), (.62, 2.3, -.90), (.50, 2.5, -1.36), (.05, 2.7, -1.60), (-.48, 2.85, -1.50),
        (-.82, 2.9, -1.10), (-.84, 2.85, -.62), (-.62, 2.8, -.22), (-.50, 2.78, .10)]   # user: "have the tail behind the back" (an S behind him; no loop round the sides)
def tail(bm, sg):
    C = spline(TAIL, 90); tube(bm, C, np.interp(np.linspace(0, 1, 90), [0, .05, .15, 1], [.16, .12, .095, .055]), N=6)
    d = nrm(C[-1] - C[-4])
    for k in range(9):                                       # tuft: locks round the tip, flowing on along the tail
        a = k * 2 * math.pi / 9; u = nrm(np.cross(d, [0, 1, 0])); v = np.cross(d, u); o = math.cos(a) * u + math.sin(a) * v; b_ = U(.0, .25)
        blade(bm, C[-1] - d * b_ + o * .02, d + o * U(.16, .34), U(.55, 1.0), U(.06, .085), o * .05 + np.array([0, 0, .10]), face=o, n=6)
    blade(bm, C[-1] - d * .05, d, .95, .07, (0, 0, .12), n=6)
def claw(bm, root, d, L, r, hook): s = np.linspace(0, 1, 8); tube(bm, np.array(root) + np.outer(s, nrm(d)) * L + np.outer(s ** 2, hook) * L, np.interp(s, [0, .25, 1], [r, r * .92, .004]), N=6, ridge=.6)
def hands(bm, sg):                                           # 4 finger claws along the front-bottom edge of the R6 hand + a thumb on the inner side
    for i, x in enumerate((1.13, 1.37, 1.62, 1.86)): claw(bm, (x, -.30, .10), (.04 * (i - 1.5), -.25, -1), (.40, .46, .46, .38)[i], .095, (0, .26, .02))
    claw(bm, (1.03, -.18, .34), (-.35, -.35, -.8), .36, .085, (.22, .12, 0)); mir(bm, sg)
def feet(bm, sg):                                            # 3 toes + a heel spur; nothing below the sole (z -2) or the feet would sink into the floor
    for i, x in enumerate((.20, .50, .80)): claw(bm, (x, -.44, -1.80), (.12 * (i - 1), -1, .10), (.48, .56, .48)[i], .13, (0, 0, -.38))
    claw(bm, (.50, .42, -1.66), (0, 1, .05), .42, .10, (0, 0, -.45)); mir(bm, sg)
NEW = []; ST = rng.bit_generator.state
def add(name, fn, kind):
    for sg, s in ((1, "L"), (-1, "R")) if kind != "Torso" else ((1, ""),):
        rng.bit_generator.state = ST; NEW.append((obj(name + s, lambda bm, sg=sg: fn(bm, sg)), kind, False, s))
add("Tail", tail, "Torso"); add("ClawHand", hands, "Arm"); add("ClawFoot", feet, "Leg")
for o, *_ in NEW: print("ZMIN", o.name, round(min(v.co.z for v in o.data.vertices), 3))
R = _f[_f.index('RIG = bpy.data.objects["Object_4"]'):]
R = R.replace('n.startswith(("Body_", "Wing", "Horn"))', 'n.startswith(("Body_", "Wing", "Horn", "Fur"))').replace('n.startswith("Horn")) else (.22', 'n.startswith(("Horn", "FurWaist", "FurArm"))) else (.22').replace('if o in ALLN else', 'if (o in ALLN or n.startswith("Fur")) else')
R = R.replace('"C2"', '"C3"').replace('(("front", (0, 1, 0), 3.5)', '(("feet", (1, 0, 0), 3.0), ("front", (0, 1, 0), 3.5)')
exec(R)
