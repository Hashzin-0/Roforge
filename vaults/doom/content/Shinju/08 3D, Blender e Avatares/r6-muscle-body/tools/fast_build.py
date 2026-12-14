# FAST character build for the r6-muscle-body skill (2026-11-30). Same results as the old one-Blender-run-per-step
# scripts (run_ichigo_example.sh / run_zoro_example.sh), only faster:
#   * skin (paint + bake) runs IN PARALLEL with the outfit build (they do not depend on each other)
#   * shape check: clay render of the low outfit right after the build (look at it before trusting paint/bake)
#   * every paint group paints + bakes in its OWN process, several at once (paint was 75% of the old build)
#   * MEMORY-AWARE: a job only starts when its RAM share is free; a crashed job is retried alone
#   * all swaps into the character file in ONE session (combine_multi.py)  - was 5 sessions
#   * unlit setup + preview render in ONE session
#   * --only A,B : rebuild ONLY those pieces (paint + bake + swap into --base); every other piece keeps its texture
#   * every stage is timed -> <lab>/timings.log
# usage (system Python):
#   python fast_build.py <config.json> --out v4 [--skin] [--only Cloth_Sash,Cloth_SashTail --base zoro_v3.blend]
#                        [--lab <override lab dir>] [--clay-only] [--jobs 3] [--no-head] [--no-export]
#   config "head": {face, skin, env{HAIR_OBJ,...}} + "export": true -> face into head, GLB + studio setup, ONE <name>_REVIEW.png
import json, os, sys, time, subprocess, shutil, argparse, threading
from concurrent.futures import ThreadPoolExecutor
ap = argparse.ArgumentParser(); ap.add_argument("config"); ap.add_argument("--out", required=True); ap.add_argument("--skin", action="store_true")
ap.add_argument("--only", default=""); ap.add_argument("--base", default=""); ap.add_argument("--lab", default=""); ap.add_argument("--clay-only", action="store_true")
ap.add_argument("--no-head", action="store_true"); ap.add_argument("--no-export", action="store_true"); ap.add_argument("--no-check", action="store_true")
ap.add_argument("--jobs", type=int, default=int(os.environ.get("BAKE_JOBS", "8")))   # max chain threads; the MEMORY budget decides how many really run at once
A = ap.parse_args()
C = json.load(open(A.config)); Z = os.path.expanduser(A.lab or C["lab"]).replace("\\", "/"); T = os.path.dirname(os.path.abspath(__file__)).replace("\\", "/")
R = os.path.join(os.path.dirname(T), "rig").replace("\\", "/")
B = os.environ.get("BLENDER", "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe")
os.makedirs(Z + "/preview", exist_ok=True); os.makedirs(Z + "/tex", exist_ok=True)
ONLY = set(x for x in A.only.split(",") if x)
LOG = open(Z + "/timings.log", "a"); LOCK = threading.Lock()
def log(msg):
    with LOCK: print(msg, flush=True); LOG.write(msg + "\n"); LOG.flush()
log(f"=== fast_build {A.out} {'ONLY=' + A.only if ONLY else 'FULL'}{' +skin' if A.skin else ''} {time.strftime('%H:%M:%S')}")
# ---------- MEMORY-AWARE scheduling (first run, 2026-11-30: 4 paints + skin in parallel ran the PC out of RAM and Blender
# died with EXCEPTION_ACCESS_VIOLATION; with Studio + browser open only ~4 GB of 16 were free). Every Blender job reserves
# an estimated amount of RAM from a budget = free RAM at start - 1 GB; a job waits until its share is free. A job that
# still crashes is retried ONCE on its own (all other jobs finished first).
import ctypes
class _MS(ctypes.Structure):
    _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong), ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong), ("ullTotalVirtual", ctypes.c_ulonglong),
                ("ullAvailVirtual", ctypes.c_ulonglong), ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
def free_gb():
    m = _MS(); m.dwLength = ctypes.sizeof(_MS); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)); return m.ullAvailPhys / 2 ** 30
NEED = {"paint": 1.3, "bake": 1.2, "build": 2.0, "skin": 1.6, "clay": 0.8, "swap": 1.0, "render": 1.0}   # measured paint peak 0.9 GB
BUDGET = float(os.environ.get("MEM_BUDGET_GB", max(1.5, free_gb() - 1.0))); USED = [0.0]; RUNNING = [0]; COND = threading.Condition()
log(f"  memory budget {BUDGET:.1f} GB (free {free_gb():.1f} GB)")
def blender(args, env=None, tag="", kind="paint", _retry=True):
    need = min(NEED.get(kind, 1.2), BUDGET)
    with COND:
        COND.wait_for(lambda: USED[0] + need <= BUDGET + 1e-6 or RUNNING[0] == 0)
        USED[0] += need; RUNNING[0] += 1
    e = dict(os.environ); e.update({k: str(v).replace("{lab}", Z) for k, v in (env or {}).items()})   # env values may use "{lab}" = this lab folder; "lab" may start with ~
    try:
        t0 = time.time(); p = subprocess.run([B, "-b", "--factory-startup"] + args, env=e, capture_output=True, text=True, errors="replace")
    finally:
        with COND: USED[0] -= need; RUNNING[0] -= 1; COND.notify_all()
    out = p.stdout + p.stderr
    bad = [l for l in out.splitlines() if ("Error" in l and "rror:" in l) or "Traceback" in l or "EXCEPTION" in l]
    if (p.returncode != 0 or any("EXCEPTION" in l for l in bad)) and _retry:
        log(f"  .. {tag} crashed (rc={p.returncode}), retrying alone")
        with COND:
            COND.wait_for(lambda: RUNNING[0] == 0); USED[0] += BUDGET; RUNNING[0] += 1     # exclusive
        try: d2, out = _solo(args, env, tag)
        finally:
            with COND: USED[0] -= BUDGET; RUNNING[0] -= 1; COND.notify_all()
        return time.time() - t0, out
    if p.returncode != 0 or bad: log(f"  !! {tag} rc={p.returncode} " + " | ".join(bad[:4]))
    return time.time() - t0, out
def _solo(args, env, tag):
    e = dict(os.environ); e.update({k: str(v).replace("{lab}", Z) for k, v in (env or {}).items()}); t0 = time.time()
    p = subprocess.run([B, "-b", "--factory-startup"] + args, env=e, capture_output=True, text=True, errors="replace"); out = p.stdout + p.stderr
    bad = [l for l in out.splitlines() if ("Error" in l and "rror:" in l) or "Traceback" in l or "EXCEPTION" in l]
    if p.returncode != 0 or bad: log(f"  !! {tag} (retry) rc={p.returncode} " + " | ".join(bad[:4]))
    return time.time() - t0, out
def stage(name, fn):
    t0 = time.time(); r = fn(); dt = time.time() - t0; log(f"  {name:<34} {dt:7.1f} s"); return r
T_ALL = time.time()
# ---------- skin (own thread, parallel with the outfit)
def skin():
    pe = C["skin"]["paint_env"]
    shutil.copy(R + "/base_body_high.blend", Z + "/body_high.blend"); shutil.copy(R + "/base_body_low_quads.blend", Z + "/body_low.blend")
    if C.get("body_prep"):   # e.g. "prep_hole.py" (Ulquiorra's Hollow hole): reshape BOTH bodies before painting + baking
        for bf in ("body_high", "body_low"):
            blender([Z + f"/{bf}.blend", "--python", T + "/" + C["body_prep"]], {k: str(v) for k, v in C.get("body_prep_env", {}).items()}, "body prep " + bf, kind="build")
    shutil.copy(Z + "/body_high.blend", Z + "/body_skin.blend")
    t0 = time.time()
    for p in ("Body_Torso", "Body_ArmR", "Body_ArmL", "Body_LegR", "Body_LegL"):   # one run per part: all 5 in one run crashed (ACCESS_VIOLATION)
        blender(["--python", T + "/paint_skin.py", "--", Z + "/body_skin.blend", Z + "/body_skin.blend", p], pe, "skin paint " + p, kind="skin")
    log(f"  {'skin paint (5 parts)':<34} {time.time() - t0:7.1f} s")
    dt, _ = blender(["--python", T + "/bake_paint.py", "--", Z + "/body_skin.blend", Z + "/body_low.blend", Z + "/body_baked.blend", Z + "/tex"], C["skin"]["bake_env"], "skin bake", kind="bake")
    log(f"  {'skin bake':<34} {dt:7.1f} s")
th = threading.Thread(target=skin) if A.skin else None
if th: th.start()
# ---------- outfit geometry (body_high has the same geometry as the painted body_skin; paint attrs are stripped anyway)
if not os.path.exists(Z + "/body_high.blend"): shutil.copy(R + "/base_body_high.blend", Z + "/body_high.blend")
if not os.path.exists(Z + "/body_low.blend"): shutil.copy(R + "/base_body_low_quads.blend", Z + "/body_low.blend")
geo_src = Z + "/body_high.blend"
if C.get("body_prep") and not A.skin: log("  NOTE: config has body_prep but --skin was not given: the body is NOT reshaped (run with --skin)")
if th:   # the skin thread re-copies body_high at its start; give the outfit its own copy so they never touch the same file
    shutil.copy(R + "/base_body_high.blend", Z + "/body_geo.blend"); geo_src = Z + "/body_geo.blend"
stage("outfit build (" + C["builder"] + ")", lambda: blender(["--python", T + "/" + C["builder"], "--", geo_src, Z + "/body_low.blend", Z + "/outfit"], tag="build", kind="build"))
clay = threading.Thread(target=lambda: stage("clay shape check", lambda: blender([Z + "/outfit_low.blend", "--python", T + "/clay_check.py", "--", Z + "/preview/" + A.out], tag="clay", kind="clay")))
clay.start()
if A.clay_only:
    clay.join(); th and th.join(); log(f"  {'TOTAL':<34} {time.time() - T_ALL:7.1f} s"); sys.exit(0)
# ---------- paint all groups, one session
# GARMENT FIT (user rule 2026-12-01): use logic. Muscles show through TIGHT clothes (T-shirt, tank, compression), a little
# through FITTED ones (dress shirt, fitted kimono), and NOT through LOOSE/thick ones (jackets, coats, robes, hoodies)
# however ripped the body is - those get fabric folds instead. A paint group's "fit" picks the preset; groups without
# "fit" use cloth_env exactly as before (old configs build identically). No light colour on cloth (user 2026-12-01).
FIT = {
    "tight":  {"SKIN_CREASE_W": "1", "SKIN_OCCL_W": "1", "SKIN_NSMOOTH": "10", "SKIN_TERM": "0.05"},
    "fitted": {"SKIN_CREASE_W": "0.45", "SKIN_OCCL_W": "0.45", "SKIN_NSMOOTH": "60", "SKIN_TERM": "0.0"},
    "loose":  {"SKIN_CREASE_W": "0", "SKIN_OCCL_W": "0", "SKIN_NSMOOTH": "400", "SKIN_TERM": "-0.2"},
}
def env_for(colour, extra=None, fit=None):
    e = dict(C["cloth_env"])
    if fit: e.update(FIT[fit]); e.update(C.get("fit_env", {}).get(fit, {}))
    e.update(C["colours"][colour]); e.update(extra or {}); return e
groups = []
for g in C["paint_groups"]:
    parts = [p for p in g["parts"].split(",") if not ONLY or p in ONLY]
    if not parts: continue
    e = env_for(g["colour"], C.get("paint_env"), g.get("fit")); e.pop("SKIN_FOLDS", None)
    if g["folds"]: e["SKIN_FOLDS"] = g["folds"]
    groups.append({"env": e, "parts": ",".join(parts), "colour": g["colour"], "fit": g.get("fit")})
# ---------- paint + bake CHAINS in parallel. Painting was 75% of the old build (651 s of 1091 s) and is single-thread
# numpy, so each paint group gets its OWN process: paint its pieces from outfit_high -> its own temp file -> bake those
# pieces from that file. Groups never touch each other's pieces (paint_skin edits only the named objects, a bake uses
# only its hi/lo pair), so the output is identical to painting everything in one file and baking per colour.
def chain(i_g):
    i, g = i_g; tag = f"c{i}"
    gj = Z + f"/paint_{tag}.json"; json.dump([g], open(gj, "w")); hf = Z + f"/outfit_high_{tag}.blend"
    d1, _ = blender([Z + "/outfit_high.blend", "--python", T + "/paint_multi.py", "--", hf, gj], tag="paint " + g["parts"], kind="paint")
    e = env_for(g["colour"], None, g.get("fit")); e["BAKE_PARTS"] = g["parts"]
    d2, _ = blender(["--python", T + "/bake_paint.py", "--", hf, Z + "/outfit_low.blend", Z + f"/out_{tag}_{A.out}.blend", Z + "/tex"], e, "bake " + g["parts"], kind="bake")
    ok_ = os.path.exists(Z + f"/out_{tag}_{A.out}.blend")
    for f in ((hf, hf + "1", gj) if ok_ else (hf + "1",)):   # temp intermediates; a FAILED bake keeps its painted high (2026-12-02, Kars: low RAM)
        if os.path.exists(f): os.remove(f)
    if not ok_: log(f"    !! chain {g['parts']} produced no baked file (kept {hf}); its pieces keep the base file's old texture")
    log(f"    chain {g['parts']:<34} paint {d1:6.1f} s  bake {d2:6.1f} s"); return tag, g["parts"]
order = sorted(enumerate(groups), key=lambda ig: -sum(1 for _ in ig[1]["parts"].split(",")) * (3 if ig[1]["env"].get("SKIN_FOLDS") else 1))   # big folded groups first
res = stage(f"paint+bake {len(groups)} chains ({A.jobs} parallel)", lambda: list(ThreadPoolExecutor(A.jobs).map(chain, order)))
clay.join()
if th: t0 = time.time(); th.join(); log(f"  {'wait for skin thread':<34} {time.time() - t0:7.1f} s")
# ---------- swap into the character file, one session; unlit + preview, one session
target = Z + f"/zoro_{A.out}.blend" if "zoro" in C["builder"] else Z + f"/char_{A.out}.blend"
base = (Z + "/" + A.base) if A.base and not os.path.isabs(A.base) else (A.base or Z + "/body_baked.blend")
shutil.copy(base, target)
stage("swap pieces (1 session)", lambda: blender([target, "--python", T + "/combine_multi.py", "--"] + [Z + f"/out_{c}_{A.out}.blend={p}" for c, p in res if os.path.exists(Z + f"/out_{c}_{A.out}.blend")], tag="swap", kind="swap"))
stage("unlit + preview render (1 session)", lambda: blender([target, "--python", T + "/unlit_only.py", "--python", T + "/eevee_shot.py", "--", Z + "/preview/" + A.out], tag="render", kind="render"))
# ---------- HEAD (face painted into the head texture + Studio hair), EXPORT (GLB + Studio setup), ONE review sheet
final = target
H_ = C.get("head")
if H_ and not A.no_head:
    hout = target.replace(".blend", "_head.blend"); he = {k: str(v) for k, v in H_.get("env", {}).items()}
    stage("head: face into head + hair (1 session)", lambda: blender([target, "--python", T + "/add_head.py", "--", Z + "/" + H_["face"], hout, H_.get("skin", "224,170,124")], he, tag="head", kind="render"))
    final = hout
    if H_.get("hair_builder"):   # HAND-MADE hair (2026-12-02, Kars: the catalog hair was paid UGC the account doesn't own) on the face-only head
        stage("hair: " + H_["hair_builder"], lambda: blender([hout, "--python", T + "/" + H_["hair_builder"], "--", hout], {k: str(v) for k, v in H_.get("hair_env", {}).items()}, tag="hair", kind="render"))
# ---------- LEAK / CLIP CHECK (user rule: always check for skin showing + pieces clipping). Logged; never silent.
CK = C.get("check", {})
if not A.no_check:
    ckp = Z + f"/check/{A.out}"; os.makedirs(Z + "/check", exist_ok=True); ce = {k: str(v) for k, v in CK.items()}
    stage("leak/clip check renders (1 session)", lambda: blender([final, "--python", T + "/clip_check.py", "--", ckp], ce, tag="check", kind="render"))
    r = subprocess.run([sys.executable, T + "/clip_report.py", ckp, str(CK.get("MIN_PX", 25))], capture_output=True, text=True)
    for line in r.stdout.splitlines():
        if line.startswith(("CHECK", "CLIPCHECK")) and ("OK" not in line or "CLIPCHECK" in line): log("  " + line)
    if r.returncode: log("  !!! LEAKS FOUND - look at " + ckp + "_views.png before calling it done")
if C.get("export", True) and not A.no_export:
    ed = Z + f"/export_{A.out}"; os.makedirs(ed, exist_ok=True); name = C.get("name", "character")
    stage("export GLB + studio setup (1 session)", lambda: blender([final, "--python", T + "/export_roblox.py", "--", ed + f"/{name}.glb"], tag="export", kind="render"))
    stage("review sheet (1 session)", lambda: blender(["--python", T + "/glb_sheet.py", "--", ed + f"/{name}.glb", ed + "/sheet_"], tag="sheet", kind="render"))
    try:
        from PIL import Image
        # front / q34 / back / LIT (what Material Preview + Studio show) / TOP (open tops, holes) / head: ONE image to review
        from PIL import ImageDraw
        vs = [v for v in ("front", "q34", "back", "lit", "top", "head") if os.path.exists(ed + f"/sheet_{v}.png")]
        ims = [Image.open(ed + f"/sheet_{v}.png").convert("RGB") for v in vs]; ims = [im.resize((int(im.width * 900 / im.height), 900)) for im in ims]
        sh = Image.new("RGB", (sum(im.width for im in ims), 960), (60, 60, 64)); x = 0; dr = ImageDraw.Draw(sh)
        for v, im in zip(vs, ims): sh.paste(im, (x, 60)); dr.text((x + 12, 14), v.upper(), fill=(240, 240, 240)); x += im.width
        sh.save(ed + f"/{name}_REVIEW.png"); log(f"  review sheet -> {ed}/{name}_REVIEW.png")
    except Exception as ex: log(f"  sheet stitch failed: {ex}")
log(f"  {'TOTAL':<34} {time.time() - T_ALL:7.1f} s   -> {final}")
