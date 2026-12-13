---
tags: [tools, study]
---
# Study Tools

How the [[Pro Block Index]] recipes, the map catalogs and the [[Texture Index]] were produced (2026-09-29). Original files: `C:\Users\shado\.claude\skills\block-builder\references\study-tools\` (raw dumps in `data/*.json`, 1,050 texture descriptions in `texture_desc.json`). Use them if a map needs re-studying.


- `dump.lua`: run inside vfx test with `execute_luau` (loaded via HttpService GetAsync + loadstring, with the map folder name as `...`). It returns JSON with every block in `ReplicatedStorage.<map>`: emitters, beams, trails, parts, lights/highlights/textures/sounds and scripts. Identical configs are grouped by signature.
- `server.py`: a tiny local HTTP server on 127.0.0.1:8766. GET serves the scratchpad; POST saves a body to `study/data/<name>`, which is how big dumps get out of Studio (`HttpService:PostAsync`). HttpService must be enabled temporarily in vfx test; turn it off afterwards.
- `sheet.lua`: builds a StarterGui contact sheet of 48 textures (numbered) so texture images can be screenshotted and described. Delete the `TexSheet` GUI afterwards.
- `texture_desc.json`: 1,050 human descriptions keyed by asset id (from those contact sheets).
- `gen_refs.py`: turns `data/<map>.json` plus `texture_desc.json` into `../maps/<map>.md` and `../maps/textures_all.json`. Run it from this folder: `python gen_refs.py`.
- `data/*.json`: the raw dumps (2026-09-29).


## dump.lua
```lua
local HttpService = game:GetService("HttpService")

local mapName = ...

local function r(n)
	if type(n) ~= "number" then
		return n
	end

	if n ~= n or n == math.huge or n == -math.huge then
		return tostring(n)
	end

	return math.floor(n * 1000 + 0.5) / 1000
end

local function hex(c)
	return c:ToHex()
end

local function ns(seq)
	local parts = {}

	for _, k in seq.Keypoints do
		local s = r(k.Time) .. ":" .. r(k.Value)

		if k.Envelope ~= 0 then
			s ..= "~" .. r(k.Envelope)
		end

		table.insert(parts, s)
	end

	return table.concat(parts, " ")
end

local function cs(seq)
	local parts = {}

	for _, k in seq.Keypoints do
		table.insert(parts, r(k.Time) .. ":" .. hex(k.Value))
	end

	return table.concat(parts, " ")
end

local function nr(range)
	if range.Min == range.Max then
		return tostring(r(range.Min))
	end

	return r(range.Min) .. "-" .. r(range.Max)
end

local function v3(v)
	return r(v.X) .. "," .. r(v.Y) .. "," .. r(v.Z)
end

local function rel(inst, root)
	local names = {}
	local cur = inst.Parent

	while cur and cur ~= root and #names < 3 do
		table.insert(names, 1, cur.Name)
		cur = cur.Parent
	end

	return table.concat(names, "/")
end

local function attrs(inst)
	local out = {}

	for k, v in inst:GetAttributes() do
		if not string.find(k, "lemonade") then
			out[k] = if typeof(v) == "number" then r(v) else tostring(v)
		end
	end

	return if next(out) then out else nil
end

local function emitter(e)
	return {
		tex = e.Texture,
		color = cs(e.Color),
		size = ns(e.Size),
		transp = ns(e.Transparency),
		life = nr(e.Lifetime),
		rate = r(e.Rate),
		speed = nr(e.Speed),
		spread = r(e.SpreadAngle.X) .. "," .. r(e.SpreadAngle.Y),
		rot = nr(e.Rotation),
		rotSpeed = nr(e.RotSpeed),
		le = r(e.LightEmission),
		li = r(e.LightInfluence),
		bright = r(e.Brightness),
		orient = e.Orientation.Name,
		z = r(e.ZOffset),
		flip = if e.FlipbookLayout ~= Enum.ParticleFlipbookLayout.None then e.FlipbookLayout.Name .. "/" .. e.FlipbookMode.Name .. "/" .. nr(e.FlipbookFramerate) .. (e.FlipbookStartRandom and "/rand" or "") else nil,
		squash = if #e.Squash.Keypoints > 2 or e.Squash.Keypoints[1].Value ~= 0 then ns(e.Squash) else nil,
		drag = r(e.Drag),
		accel = if e.Acceleration.Magnitude > 0 then v3(e.Acceleration) else nil,
		shape = e.Shape.Name .. "/" .. e.ShapeStyle.Name .. "/" .. e.ShapeInOut.Name .. (e.ShapePartial < 1 and ("/" .. r(e.ShapePartial)) or ""),
		dir = e.EmissionDirection.Name,
		locked = e.LockedToPart or nil,
		inherit = if e.VelocityInheritance > 0 then r(e.VelocityInheritance) else nil,
		timeScale = if e.TimeScale ~= 1 then r(e.TimeScale) else nil,
		enabled = e.Enabled,
		wind = e.WindAffectsDrag or nil,
		name = e.Name,
		attrs = attrs(e),
	}
end

local function beam(b)
	return {
		tex = b.Texture,
		mode = b.TextureMode.Name,
		len = r(b.TextureLength),
		tspeed = r(b.TextureSpeed),
		w = r(b.Width0) .. "/" .. r(b.Width1),
		curve = r(b.CurveSize0) .. "/" .. r(b.CurveSize1),
		face = b.FaceCamera,
		le = r(b.LightEmission),
		li = r(b.LightInfluence),
		bright = r(b.Brightness),
		seg = b.Segments,
		color = cs(b.Color),
		transp = ns(b.Transparency),
		z = r(b.ZOffset),
		enabled = b.Enabled,
		name = b.Name,
	}
end

local function trail(t)
	return {
		tex = t.Texture,
		mode = t.TextureMode.Name,
		len = r(t.TextureLength),
		life = r(t.Lifetime),
		width = ns(t.WidthScale),
		color = cs(t.Color),
		transp = ns(t.Transparency),
		le = r(t.LightEmission),
		li = r(t.LightInfluence),
		bright = r(t.Brightness),
		face = t.FaceCamera,
		minLen = r(t.MinLength),
		enabled = t.Enabled,
		name = t.Name,
	}
end

local function signature(t)
	local keys = {}

	for k in t do
		if k ~= "name" then
			table.insert(keys, k)
		end
	end

	table.sort(keys)

	local parts = {}

	for _, k in keys do
		local ok, encoded = pcall(HttpService.JSONEncode, HttpService, t[k])

		table.insert(parts, k .. "=" .. (if ok then encoded else tostring(t[k])))
	end

	return table.concat(parts, ";")
end

local function group(list)
	local bySig = {}
	local order = {}

	for _, entry in list do
		local sig = signature(entry.data)
		local found = bySig[sig]

		if found then
			found.count += 1

			if #found.where < 4 and not table.find(found.where, entry.where) then
				table.insert(found.where, entry.where)
			end
		else
			found = { data = entry.data, count = 1, where = { entry.where } }
			bySig[sig] = found
			table.insert(order, found)
		end
	end

	return order
end

local folder = game.ReplicatedStorage:FindFirstChild(mapName)
local result = {}

for _, model in folder:GetChildren() do
	if not model:IsA("Model") then
		continue
	end

	local emitters, beams, trails, parts, other, scripts = {}, {}, {}, {}, {}, {}
	local okExt, ext = pcall(model.GetExtentsSize, model)

	for _, d in model:GetDescendants() do
		local where = rel(d, model)

		if d:IsA("ParticleEmitter") then
			table.insert(emitters, { data = emitter(d), where = where .. "/" .. d.Name })
		elseif d:IsA("Beam") then
			table.insert(beams, { data = beam(d), where = where })
		elseif d:IsA("Trail") then
			table.insert(trails, { data = trail(d), where = where })
		elseif d:IsA("BasePart") then
			local p = {
				class = d.ClassName,
				size = v3(d.Size),
				mat = d.Material.Name,
				color = hex(d.Color),
				transp = r(d.Transparency),
				refl = if d.Reflectance > 0 then r(d.Reflectance) else nil,
				mesh = if d:IsA("MeshPart") then d.MeshId else nil,
				meshTex = if d:IsA("MeshPart") and d.TextureID ~= "" then d.TextureID else nil,
				shape = if d:IsA("Part") then d.Shape.Name else nil,
				attrs = attrs(d),
			}

			table.insert(parts, { data = p, where = where .. "/" .. d.Name })
		elseif d:IsA("SpecialMesh") then
			table.insert(other, { data = { class = "SpecialMesh", type = d.MeshType.Name, mesh = d.MeshId, tex = d.TextureId, scale = v3(d.Scale), vcolor = v3(d.VertexColor) }, where = where })
		elseif d:IsA("Texture") or d:IsA("Decal") then
			table.insert(other, { data = { class = d.ClassName, tex = d.Texture, transp = r(d.Transparency), color = hex(d.Color3), face = d.Face.Name, studs = if d:IsA("Texture") then r(d.StudsPerTileU) .. "x" .. r(d.StudsPerTileV) else nil }, where = where })
		elseif d:IsA("Light") then
			table.insert(other, { data = { class = d.ClassName, color = hex(d.Color), bright = r(d.Brightness), range = r((d :: any).Range or 0), shadows = d.Shadows }, where = where })
		elseif d:IsA("Highlight") then
			table.insert(other, { data = { class = "Highlight", fill = hex(d.FillColor), fillT = r(d.FillTransparency), out = hex(d.OutlineColor), outT = r(d.OutlineTransparency), depth = d.DepthMode.Name }, where = where })
		elseif d:IsA("Sound") then
			table.insert(other, { data = { class = "Sound", id = d.SoundId, vol = r(d.Volume), looped = d.Looped, max = r(d.RollOffMaxDistance) }, where = where })
		elseif d:IsA("ImageLabel") or d:IsA("SurfaceGui") or d:IsA("BillboardGui") then
			table.insert(other, { data = { class = d.ClassName, image = if d:IsA("ImageLabel") then d.Image else nil }, where = where })
		elseif d:IsA("LuaSourceContainer") then
			local src = d.Source
			table.insert(scripts, { name = d:GetFullName():sub(#model:GetFullName() + 2), class = d.ClassName, lines = select(2, string.gsub(src, "\n", "")) + 1, runContext = if d:IsA("Script") then d.RunContext.Name else nil, enabled = if d:IsA("BaseScript") then d.Enabled else nil, head = (string.gsub(string.sub(src, 1, 1500), "[\128-\255]", "")) })
		end
	end

	table.insert(result, {
		name = model.Name,
		extents = if okExt then v3(ext) else "?",
		pivot = v3(model:GetPivot().Position),
		attrs = attrs(model),
		emitters = group(emitters),
		beams = group(beams),
		trails = group(trails),
		parts = group(parts),
		other = group(other),
		scripts = scripts,
	})
end

local function clean(value)
	local kind = type(value)

	if kind == "string" then
		return (string.gsub(value, "[^\32-\126]", "?"))
	end

	if kind == "number" then
		if value ~= value or value == math.huge or value == -math.huge then
			return tostring(value)
		end

		return value
	end

	if kind == "table" then
		local copy = {}
		local isArray = #value > 0

		for k, v in value do
			if isArray then
				copy[k] = clean(v)
			else
				copy[tostring(clean(k))] = clean(v)
			end
		end

		return copy
	end

	if kind == "boolean" or kind == "nil" then
		return value
	end

	return tostring(value)
end

return HttpService:JSONEncode(clean(result))
```

## sheet.lua
```lua
local HttpService = game:GetService("HttpService")
local ContentProvider = game:GetService("ContentProvider")

local sheetIndex = ...
local order = HttpService:JSONDecode(HttpService:GetAsync("http://127.0.0.1:8766/study/sheet_order.json", true))
local starterGui = game:GetService("StarterGui")
local existing = starterGui:FindFirstChild("TexSheet")

if existing then
	existing:Destroy()
end

local screen = Instance.new("ScreenGui")
screen.Name = "TexSheet"
screen.DisplayOrder = 1000
screen.IgnoreGuiInset = true
screen.Parent = starterGui

local back = Instance.new("Frame")
back.Size = UDim2.fromScale(1, 1)
back.BackgroundColor3 = Color3.fromRGB(38, 40, 50)
back.BorderSizePixel = 0
back.Parent = screen

local grid = Instance.new("UIGridLayout")
grid.CellSize = UDim2.fromScale(0.123, 0.158)
grid.CellPadding = UDim2.fromScale(0.002, 0.006)
grid.SortOrder = Enum.SortOrder.LayoutOrder
grid.Parent = back

local first = sheetIndex * 48 + 1
local images = {}

for index = first, math.min(first + 47, #order) do
	local entry = order[index]
	local cell = Instance.new("Frame")
	cell.LayoutOrder = index
	cell.BackgroundColor3 = if (index % 2) == 0 then Color3.fromRGB(24, 26, 34) else Color3.fromRGB(58, 62, 76)
	cell.BorderSizePixel = 0
	cell.Parent = back

	local image = Instance.new("ImageLabel")
	image.BackgroundTransparency = 1
	image.Size = UDim2.fromScale(1, 0.84)
	image.Image = "rbxassetid://" .. entry[2]
	image.ScaleType = Enum.ScaleType.Fit
	image.Parent = cell
	table.insert(images, image)

	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.Position = UDim2.fromScale(0, 0.84)
	label.Size = UDim2.fromScale(1, 0.16)
	label.Text = tostring(index)
	label.TextScaled = true
	label.TextColor3 = Color3.fromRGB(255, 230, 120)
	label.Font = Enum.Font.GothamBold
	label.Parent = cell
end

pcall(ContentProvider.PreloadAsync, ContentProvider, images)

return first .. "-" .. (first + #images - 1)
```

## server.py
```python
import os
from http.server import SimpleHTTPRequestHandler, HTTPServer

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)


class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        name = self.path.strip("/").replace("..", "")
        length = int(self.headers.get("Content-Length", 0))
        data = self.rfile.read(length)
        path = os.path.join(root, "study", "data", name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(data)
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"ok")

    def log_message(self, *args):
        pass


HTTPServer(("127.0.0.1", 8766), Handler).serve_forever()
```

## gen_refs.py
```python
import json, re, collections, os

here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here)
out_dir = r"C:/Users/shado/.claude/skills/block-builder/references/maps"
os.makedirs(out_dir, exist_ok=True)
desc = json.load(open("texture_desc.json"))
maps = ["arctic", "cave", "glitch", "lava", "ocean", "overworld", "void", "Everywhere"]


def aid(s):
    if not s:
        return None
    m = re.search(r"(\d{5,})", str(s))
    return m.group(1) if m else None


def short(t, n=46):
    d = desc.get(t, "?")
    return d if len(d) <= n else d[: n - 1] + "…"


def seqshort(s, maxk=4):
    parts = str(s).split(" ")
    if len(parts) > maxk:
        parts = parts[:2] + ["…"] + parts[-1:]
    return " ".join(parts)


def color(s):
    ks = [p.split(":")[1] for p in s.split(" ") if ":" in p]
    uniq = []
    for k in ks:
        if k not in uniq:
            uniq.append(k)
    return ">".join(uniq[:3])


def orient(o):
    return o.replace("VelocityPerpendicular", "VPerp").replace("VelocityParallel", "VPar").replace("FacingCameraWorldUp", "FCup").replace("FacingCamera", "FC")


def em_line(d, c):
    t = aid(d["tex"])
    bits = [f"x{c}", f"`{t}` {short(t)}", f"LE {d['le']}", f"B {d['bright']}", orient(d["orient"])]
    if d.get("flip"):
        bits.append("flip " + d["flip"])
    bits += [f"size[{seqshort(d['size'])}]", f"tr[{seqshort(d['transp'])}]", f"life {d['life']}", f"rate {d['rate']}", f"spd {d['speed']}"]
    if str(d["rotSpeed"]) != "0":
        bits.append(f"rotSpd {d['rotSpeed']}")
    if str(d["rot"]) != "0":
        bits.append(f"rot {d['rot']}")
    if d["z"]:
        bits.append(f"z {d['z']}")
    if d.get("locked"):
        bits.append("locked")
    if d.get("squash"):
        bits.append(f"squash[{seqshort(d['squash'], 3)}]")
    if d.get("timeScale"):
        bits.append(f"ts {d['timeScale']}")
    if d["drag"]:
        bits.append(f"drag {d['drag']}")
    if d.get("accel"):
        bits.append(f"acc {d['accel']}")
    if d["spread"] != "0,0":
        bits.append(f"spread {d['spread']}")
    bits.append("col " + color(d["color"]))
    if d["shape"].split("/")[0] != "Box":
        bits.append(d["shape"])
    if not d["enabled"]:
        bits.append("BURST(disabled)")
    return " · ".join(str(b) for b in bits)


def bm_line(d, c):
    t = aid(d["tex"])
    bits = [f"x{c}", f"`{t}` {short(t)}", f"LE {d['le']}", f"B {d['bright']}", "face" if d["face"] else "3D", d["mode"], f"len {d['len']}", f"w {d['w']}", f"curve {d['curve']}", f"seg {d['seg']}", f"tspd {d['tspeed']}", f"tr[{seqshort(d['transp'])}]", "col " + color(d["color"])]
    if d["z"]:
        bits.append(f"z {d['z']}")
    return " · ".join(str(b) for b in bits)


def tr_line(d, c):
    t = aid(d["tex"])
    return f"x{c} · `{t}` {short(t)} · LE {d['le']} · B {d['bright']} · life {d['life']} · width[{seqshort(d['width'])}] · tr[{seqshort(d['transp'])}] · {'face' if d['face'] else '3D'} · col {color(d['color'])}"


def new_use():
    return {"count": 0, "roles": collections.Counter(), "blocks": set(), "le": collections.Counter(), "orient": collections.Counter(), "flip": collections.Counter(), "bright": []}


index_lines = []
all_use = collections.defaultdict(new_use)

for mp in maps:
    data = json.load(open(f"data/{mp}.json"))
    texuse = collections.defaultdict(new_use)
    blocks_md = []

    def add(t, role, block, d=None, c=1):
        for store in (texuse, all_use):
            u = store[t]
            u["count"] += c
            u["roles"][role] += c
            u["blocks"].add(block if store is texuse else f"{mp}/{block}")
            if d is not None:
                u["le"][d.get("le")] += c
                if "orient" in d:
                    u["orient"][d["orient"]] += c
                    u["flip"][d["flip"].split("/")[0] if d.get("flip") else "-"] += c
                u["bright"].append(d.get("bright"))

    for b in sorted(data, key=lambda x: x["name"]):
        em = sorted(b["emitters"], key=lambda g: -g["count"])
        bm = sorted(b["beams"], key=lambda g: -g["count"])
        tr = b["trails"]
        nE = sum(g["count"] for g in em)
        nB = sum(g["count"] for g in bm)
        nT = sum(g["count"] for g in tr)
        for g in em:
            t = aid(g["data"]["tex"])
            if t:
                add(t, "emitter", b["name"], g["data"], g["count"])
        for g in bm:
            t = aid(g["data"]["tex"])
            if t:
                add(t, "beam(face)" if g["data"]["face"] else "beam(3D)", b["name"], g["data"], g["count"])
        for g in tr:
            t = aid(g["data"]["tex"])
            if t:
                add(t, "trail", b["name"], None, g["count"])
        for g in b["parts"]:
            for k in ("mesh", "meshTex"):
                t = aid(g["data"].get(k))
                if t:
                    add(t, k, b["name"], None, g["count"])
        for g in b["other"]:
            for k in ("tex", "image", "mesh"):
                t = aid(g["data"].get(k))
                if t:
                    add(t, g["data"]["class"] + "." + k, b["name"], None, g["count"])

        mats = collections.Counter()
        for g in b["parts"]:
            if g["data"]["transp"] < 1:
                mats[f"{g['data']['class']} {g['data']['mat']} #{g['data']['color']} t{g['data']['transp']}"] += g["count"]
        invis = sum(g["count"] for g in b["parts"] if g["data"]["transp"] >= 1)
        lines = [f"### {b['name']}  (extents {b['extents']}; {nE} emitters, {nB} beams, {nT} trails)"]
        vis = ", ".join(f"{k} x{v}" for k, v in mats.most_common(6))
        lines.append(f"- Visible parts: {vis or 'none'}; invisible anchors: {invis}")
        others = collections.Counter()
        for g in b["other"]:
            d = g["data"]
            if d["class"] in ("PointLight", "SpotLight", "SurfaceLight"):
                others[f"{d['class']} #{d['color']} B{d['bright']} R{d['range']}"] += g["count"]
            elif d["class"] == "Highlight":
                others[f"Highlight fill #{d['fill']} t{d['fillT']} out #{d['out']} t{d['outT']} {d['depth']}"] += g["count"]
            elif d["class"] in ("Texture", "Decal"):
                t = aid(d["tex"]) or ""
                others[f"{d['class']} `{t}` {short(t, 30)} t{d['transp']}"] += g["count"]
            elif d["class"] == "SpecialMesh":
                others[f"SpecialMesh {d['type']} `{aid(d['mesh'])}` tex `{aid(d['tex'])}` scale {d['scale']}"] += g["count"]
            elif d["class"] == "Sound":
                others[f"Sound `{aid(d['id'])}` vol{d['vol']} loop={d['looped']}"] += g["count"]
        meshes = collections.Counter(aid(g["data"].get("mesh")) for g in b["parts"] if g["data"].get("mesh"))
        if meshes:
            lines.append("- MeshParts: " + ", ".join(f"`{k}` x{v}" for k, v in meshes.most_common(6)))
        if others:
            lines.append("- Other: " + "; ".join(f"{k} x{v}" for k, v in others.most_common(8)))
        lines.append("- Emitters (top recipes):")
        for g in em[:14]:
            lines.append("  - " + em_line(g["data"], g["count"]))
        if len(em) > 14:
            lines.append(f"  - …{len(em) - 14} more distinct recipes")
        if bm:
            lines.append("- Beams:")
            for g in bm[:8]:
                lines.append("  - " + bm_line(g["data"], g["count"]))
            if len(bm) > 8:
                lines.append(f"  - …{len(bm) - 8} more distinct recipes")
        if tr:
            lines.append("- Trails:")
            for g in tr[:4]:
                lines.append("  - " + tr_line(g["data"], g["count"]))
        blocks_md.append("\n".join(lines))

    def table(store):
        rows = []
        for t, u in sorted(store.items(), key=lambda kv: -kv[1]["count"]):
            roles = ", ".join(f"{k} {v}" for k, v in u["roles"].most_common())
            le = ",".join(str(k) for k, _ in u["le"].most_common(2))
            ori = ",".join(orient(k) for k, _ in u["orient"].most_common(2))
            flip = ",".join(k for k, _ in u["flip"].most_common(1) if k != "-")
            br = sorted(x for x in u["bright"] if isinstance(x, (int, float)))
            brs = f"{br[len(br) // 2]}" if br else ""
            bl = ", ".join(sorted(u["blocks"])[:5]) + ("…" if len(u["blocks"]) > 5 else "")
            rows.append(f"| `{t}` | {desc.get(t, 'mesh/other')} | {roles} | {le} | {brs} | {ori} {flip} | {bl} |")
        return rows

    md = [
        f"# {mp} map: pro block study (vfx test ReplicatedStorage.{mp})",
        "",
        "Scripts inside these blocks were lost on save (their sources are empty). The whole look comes from parts + emitters + beams + trails. Script names hint at the original motion: Spin, Float, SpawnStar, rotation.",
        "",
        f"## Texture catalog ({len(texuse)} assets, most used first)",
        "",
        "| id | looks like | roles (count) | LE | median Brightness | orient / flipbook | used by |",
        "|---|---|---|---|---|---|---|",
    ] + table(texuse) + [
        "",
        "## Blocks",
        "",
        "Recipe keys: LE = LightEmission, B = Brightness, FC = FacingCamera, VPerp/VPar = velocity orientation, size/tr = NumberSequence time:value(~envelope), life, rate, spd = speed, z = ZOffset, locked = LockedToPart, ts = TimeScale, col = colors.",
        "",
    ] + blocks_md
    open(os.path.join(out_dir, f"{mp}.md"), "w", encoding="utf8").write("\n".join(md))
    index_lines.append(f"- {mp}: {len(data)} blocks, {len(texuse)} textures -> maps/{mp}.md")

json.dump({t: {"desc": desc.get(t, ""), "count": u["count"], "roles": dict(u["roles"]), "blocks": sorted(u["blocks"])} for t, u in all_use.items()}, open(os.path.join(out_dir, "textures_all.json"), "w"), indent=0)
print("\n".join(index_lines))
```
