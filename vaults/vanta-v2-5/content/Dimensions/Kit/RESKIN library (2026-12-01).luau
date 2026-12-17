--!nocheck
-- RESKIN library (2026-12-01): shell reskin helper for the stadium "cool rebuild".
-- ModuleScript ServerStorage.RESKIN_Library. Returns a table and sets _G.RESKIN.
-- Load:  local R = require(game.ServerStorage.RESKIN_Library)   (or loadstring(game.ServerStorage.RESKIN_Library.Source)())
--
-- Rules it keeps: never Destroy / ClearAllChildren (replaced things move to ServerStorage.<Team>_moved.*),
-- long work runs in task.spawn jobs (poll R.poll(jobName)), every SurfaceGui gets MaxDistance 3000.
--
-- One-call use per map (see R.reskin):
--   R.reskin({map="StadiumMap_EWashingten", source="StadiumMap_Philadelfia",
--             colours={...}, words={...}, boards={word="EEGLES", score="EEGLES 0  QTR 1  15:00  0 GUEST"}})
--   then poll R.poll("StadiumMap_EWashingten") until state=done; then R.sweepJob(map), R.checks(map).
--
-- Field convention: field centre from FieldDressing.MidfieldEmblem.EmblemDecal (fallback Yard Markers);
-- the field's long axis is world Z (end zones at +/-Z), field top y 4009.9.

local R = {}
R.DATE = "2026-12-01"
R.jobs = R.jobs or {}
local SS = game:GetService("ServerStorage")
local FIELD_TOP = 4009.9
R.FIELD_TOP = FIELD_TOP

local STANDARD_MAP_KIDS = { Field = true, ["Field Lines"] = true, ["Yard Markers"] = true, Stadium = true, StudStadium = true }
R.DEFAULT_KEEP = { "FieldDressing", "TeamBenches", "BoundaryWalls" }
-- never cloned from the source StudStadium (they belong to the source's field / its surroundings)
R.DEFAULT_SRC_EXCLUDE = { "FieldDressing", "TeamBenches", "BoundaryWalls", "Surroundings", "Backdrop", "Landscape" }
R.REAL_NAMES = { "EAGLES", "PHILADELPHIA", "DALLAS", "COWBOYS", "GEORGIA", "BULLDOGS", "WASHINGTON" }

---------------------------------------------------------------------------------------------- utils
local function set(list) local s = {} for _, v in ipairs(list or {}) do s[v] = true end return s end
R.set = set
function R.rgb(r, g, b) return Color3.fromRGB(r, g, b) end
function R.c255(c) return math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5) end
function R.team(map) return (map.Name:gsub("^StadiumMap_", "")) end

function R.getMap(name)
	if typeof(name) == "Instance" then return name end
	return workspace:FindFirstChild(name) or SS.ParkedStadiums:FindFirstChild(name)
end

function R.parts(inst)
	local t = {}
	if inst:IsA("BasePart") then t[1] = inst end
	for _, d in ipairs(inst:GetDescendants()) do if d:IsA("BasePart") then t[#t + 1] = d end end
	return t
end
local parts = R.parts

function R.aabb(p)
	local cf, s = p.CFrame, p.Size
	local ex = Vector3.new(
		math.abs(cf.RightVector.X) * s.X + math.abs(cf.UpVector.X) * s.Y + math.abs(cf.LookVector.X) * s.Z,
		math.abs(cf.RightVector.Y) * s.X + math.abs(cf.UpVector.Y) * s.Y + math.abs(cf.LookVector.Y) * s.Z,
		math.abs(cf.RightVector.Z) * s.X + math.abs(cf.UpVector.Z) * s.Y + math.abs(cf.LookVector.Z) * s.Z) / 2
	return cf.Position - ex, cf.Position + ex
end

function R.bounds(list)
	local lo, hi = Vector3.new(1e9, 1e9, 1e9), Vector3.new(-1e9, -1e9, -1e9)
	if typeof(list) == "Instance" then list = parts(list) end
	for _, p in ipairs(list) do local a, b = R.aabb(p) lo = lo:Min(a) hi = hi:Max(b) end
	return lo, hi
end

function R.centre(map)
	map = R.getMap(map)
	local ok, d = pcall(function() return map.StudStadium.FieldDressing.MidfieldEmblem.EmblemDecal end)
	if ok and d and d:IsA("BasePart") then return Vector3.new(d.Position.X, FIELD_TOP, d.Position.Z) end
	local cf = map["Yard Markers"]:GetBoundingBox()
	return Vector3.new(cf.X, FIELD_TOP, cf.Z)
end

function R.movedFolder(map, sub)
	local team = R.team(map)
	local top = SS:FindFirstChild(team .. "_moved")
	if not top then top = Instance.new("Folder") top.Name = team .. "_moved" top.Parent = SS end
	if not sub then return top end
	local f = top:FindFirstChild(sub)
	if not f then f = Instance.new("Folder") f.Name = sub f.Parent = top end
	return f
end

local function topColours(list, n)
	local c = {}
	for _, p in ipairs(list) do if p.Transparency < 1 then
		local r, g, b = R.c255(p.Color) local k = r .. "," .. g .. "," .. b c[k] = (c[k] or 0) + 1 end end
	local t = {} for k, v in pairs(c) do t[#t + 1] = { k, v } end
	table.sort(t, function(a, b) return a[2] > b[2] end)
	local s = {} for i = 1, math.min(n, #t) do s[#s + 1] = "(" .. t[i][1] .. ")x" .. t[i][2] end
	return table.concat(s, " ")
end

-- survey(map) -> text: every StudStadium child (and extra map-level child) with bounds relative to the
-- field centre, part count and main colours. Use it to choose keep/backdrop lists and colour rules.
function R.survey(map)
	map = R.getMap(map)
	local c = R.centre(map)
	local out = { map.Name .. " centre " .. tostring(c) }
	local list = map.StudStadium:GetChildren()
	for _, ch in ipairs(map:GetChildren()) do if ch.Name ~= "StudStadium" then list[#list + 1] = ch end end
	for _, ch in ipairs(list) do
		local ps = parts(ch)
		if #ps > 0 then
			local lo, hi = R.bounds(ps) lo -= c hi -= c
			out[#out + 1] = string.format("%s%s n=%d x[%d,%d] y[%.0f,%.0f] z[%d,%d] %s",
				ch.Parent == map and "[map] " or "", ch.Name, #ps, lo.X, hi.X, lo.Y, hi.Y, lo.Z, hi.Z, topColours(ps, 5))
		else
			out[#out + 1] = ch.Name .. " (no parts)"
		end
	end
	return table.concat(out, "\n")
end

---------------------------------------------------------------------------------------------- jobs
-- R.job(name, fn): runs fn(J) in task.spawn. J.log(msg). Poll with R.poll(name).
function R.job(name, fn)
	local J = { name = name, state = "running", log = {}, t0 = os.clock() }
	function J.say(msg) J.log[#J.log + 1] = string.format("[%.1fs] %s", os.clock() - J.t0, tostring(msg)) end
	R.jobs[name] = J
	task.spawn(function()
		local ok, res = xpcall(fn, debug.traceback, J)
		J.state = ok and "done" or "error"
		J.result = res
		J.t = os.clock() - J.t0
		if not ok then J.say("ERROR " .. tostring(res)) end
	end)
	return J
end
function R.poll(name)
	local J = R.jobs[name]
	if not J then return "no job " .. tostring(name) end
	return string.format("%s: %s (%.1fs)\n%s", name, J.state, (J.t or (os.clock() - J.t0)), table.concat(J.log, "\n"))
end

---------------------------------------------------------------------------------------------- chunked parenting
-- Moves `inst` under `dst` without one huge Parent write: big subtrees are emptied first and refilled child by
-- child, yielding every ~`budget` parts. Holding happens in ServerStorage.<Team>_moved._hold (stays empty).
local function countParts(inst) local n = inst:IsA("BasePart") and 1 or 0 for _, d in ipairs(inst:GetDescendants()) do if d:IsA("BasePart") then n += 1 end end return n end
local acc = 0
local function reparent(inst, dst, hold, budget)
	budget = budget or 1500
	local n = countParts(inst)
	if n <= budget or #inst:GetChildren() == 0 then
		inst.Parent = dst
		acc += n
		if acc >= budget then acc = 0 task.wait() end
		return
	end
	local kids = inst:GetChildren()
	for _, k in ipairs(kids) do k.Parent = hold end
	inst.Parent = dst
	for _, k in ipairs(kids) do reparent(k, inst, hold, budget) end
end
R.reparent = reparent

local function holdFolder(map)
	return R.movedFolder(map, "_hold")
end

-- unpark(name): ParkedStadiums -> Workspace (chunked). Returns the map.
function R.unpark(name)
	local map = SS.ParkedStadiums:FindFirstChild(name)
	if not map then return workspace:FindFirstChild(name) end
	local hold = holdFolder(map)
	local kids = map:GetChildren()
	for _, k in ipairs(kids) do k.Parent = hold end
	map.Parent = workspace
	for _, k in ipairs(kids) do reparent(k, map, hold) end
	return map
end

---------------------------------------------------------------------------------------------- 1. move the old stadium
-- moveOld(map, opts) moves every StudStadium child that is not kept into ServerStorage.<Team>_moved.OldStadium_<date>.
--   opts.keep      : child names always kept (default FieldDressing, TeamBenches, BoundaryWalls)
--   opts.backdrop  : child names kept as backdrop (their clipping parts move later in clearClips).
--                    If nil, auto: kept when the child is field level (top <= field + 1.5) or reaches
--                    farther than opts.backdropReach (700) from the field centre.
--   opts.alsoMove  : extra child names to move even if auto says backdrop.
--   opts.keepJumbotron: keep the map-level `Stadium` folder (default: moved, the shell brings boards).
function R.moveOld(map, opts)
	opts = opts or {}
	map = R.getMap(map)
	local keep = set(opts.keep or R.DEFAULT_KEEP)
	local alsoMove = set(opts.alsoMove)
	local backdrop = opts.backdrop and set(opts.backdrop)
	local dst = R.movedFolder(map, "OldStadium_" .. R.DATE)
	local c = R.centre(map)
	local moved, kept = {}, {}
	for _, ch in ipairs(map.StudStadium:GetChildren()) do
		if ch:GetAttribute("RESKIN_Shell") or ch:GetAttribute("RESKIN_Hero") then continue end
		local isKeep = keep[ch.Name]
		if not isKeep and not alsoMove[ch.Name] then
			if backdrop then isKeep = backdrop[ch.Name]
			else
				local ps = parts(ch)
				if #ps == 0 then isKeep = true
				else
					local lo, hi = R.bounds(ps)
					local reach = math.max(c.X - lo.X, hi.X - c.X, c.Z - lo.Z, hi.Z - c.Z)
					isKeep = (hi.Y <= FIELD_TOP + 1.5) or reach > (opts.backdropReach or 700)
				end
			end
		end
		if isKeep then kept[#kept + 1] = ch.Name
		else
			ch:SetAttribute("RESKIN_From", ch:GetFullName())
			ch.Parent = dst
			moved[#moved + 1] = ch.Name
			task.wait()
		end
	end
	local st = map:FindFirstChild("Stadium")
	if st and not opts.keepJumbotron then
		st:SetAttribute("RESKIN_From", st:GetFullName())
		st.Name = "Stadium_jumbotron"
		st.Parent = dst
		moved[#moved + 1] = "[map] Stadium (as Stadium_jumbotron)"
	end
	return moved, kept
end

---------------------------------------------------------------------------------------------- 2. clone the shell
local function translate(root, delta)
	for _, d in ipairs(root:GetDescendants()) do
		if d:IsA("BasePart") then d.CFrame = d.CFrame + delta
		elseif d:IsA("Model") then d.WorldPivot = d.WorldPivot + delta end
	end
	if root:IsA("BasePart") then root.CFrame = root.CFrame + delta elseif root:IsA("Model") then root.WorldPivot = root.WorldPivot + delta end
end
R.translate = translate

-- cloneShell(sourceName, map, opts): clones the source StudStadium children (minus opts.srcExclude, default
-- R.DEFAULT_SRC_EXCLUDE) and the source's map-level `Stadium` folder (its jumbotron), shifted by
-- (target centre - source centre). Children get attribute RESKIN_Shell = source name. Returns list of roots.
function R.cloneShell(sourceName, map, opts)
	opts = opts or {}
	map = R.getMap(map)
	local src = R.getMap(sourceName)
	local delta = R.centre(map) - R.centre(src)
	delta = Vector3.new(delta.X, 0, delta.Z)
	local excl = set(opts.srcExclude or R.DEFAULT_SRC_EXCLUDE)
	local hold = holdFolder(map)
	local roots = {}
	local list = {}
	for _, ch in ipairs(src.StudStadium:GetChildren()) do if not excl[ch.Name] then list[#list + 1] = { ch, map.StudStadium } end end
	if src:FindFirstChild("Stadium") and not opts.noJumbotron then list[#list + 1] = { src.Stadium, map } end
	for _, item in ipairs(list) do
		local ch, parent = item[1], item[2]
		local cl = ch:Clone()
		translate(cl, delta)
		cl:SetAttribute("RESKIN_Shell", src.Name)
		if parent:FindFirstChild(cl.Name) then cl.Name = cl.Name .. "_Shell" end
		reparent(cl, parent, hold)
		roots[#roots + 1] = cl
		task.wait()
	end
	return roots
end

function R.shellRoots(map)
	map = R.getMap(map)
	local t = {}
	for _, ch in ipairs(map.StudStadium:GetChildren()) do if ch:GetAttribute("RESKIN_Shell") then t[#t + 1] = ch end end
	local st = map:FindFirstChild("Stadium")
	if st and st:GetAttribute("RESKIN_Shell") then t[#t + 1] = st end
	return t
end
function R.heroRoots(map)
	map = R.getMap(map)
	local t = {}
	for _, ch in ipairs(map.StudStadium:GetChildren()) do if ch:GetAttribute("RESKIN_Hero") then t[#t + 1] = ch end end
	return t
end

---------------------------------------------------------------------------------------------- 3. recolour
-- rules: list of
--   {from=Color3, to=Color3, tol=10}                      exact match within tol (0-255 RGB distance)
--   {hue=deg, hueTol=deg, minSat=0.25, minV=0.03, ref=Color3, to=Color3}
--        any colour with that hue: mapped so ref -> to exactly, keeping each colour's saturation and
--        brightness relative to ref (so two-tone rows stay two-tone).
-- Applies to BasePart.Color and, inside SurfaceGuis, BackgroundColor3 / TextColor3 / TextStrokeColor3 /
-- UIStroke.Color / ImageColor3 (only non-white) and UIGradient keypoints. Neutrals are untouched.
local function hueDist(a, b) local d = math.abs(a - b) % 360 return math.min(d, 360 - d) end
local function mapColour(c, rules)
	local r, g, b = R.c255(c)
	for _, rule in ipairs(rules) do
		if rule.from then
			local fr, fg, fb = R.c255(rule.from)
			local d = math.sqrt((r - fr) ^ 2 + (g - fg) ^ 2 + (b - fb) ^ 2)
			if d <= (rule.tol or 10) then return rule.to, true end
		end
	end
	local h, s, v = c:ToHSV()
	for _, rule in ipairs(rules) do
		if rule.hue then
			if s >= (rule.minSat or 0.25) and v >= (rule.minV or 0.03) and v <= (rule.maxV or 1) and hueDist(h * 360, rule.hue) <= (rule.hueTol or 20) then
				local rh, rs, rv = (rule.ref or c):ToHSV()
				local th, ts, tv = rule.to:ToHSV()
				local ns = math.clamp(ts * (s / math.max(rs, 0.01)), 0, 1)
				local nv = math.clamp(tv * (v / math.max(rv, 0.01)), 0, 1)
				return Color3.fromHSV(th, ns, nv), true
			end
		end
	end
	return c, false
end
R.mapColour = mapColour

function R.recolour(roots, rules)
	if typeof(roots) == "Instance" then roots = { roots } end
	local n = { parts = 0, gui = 0 }
	local k = 0
	for _, root in ipairs(roots) do
		local all = root:GetDescendants()
		table.insert(all, root)
		for _, d in ipairs(all) do
			k += 1 if k % 3000 == 0 then task.wait() end
			if d:IsA("BasePart") then
				local nc, hit = mapColour(d.Color, rules)
				if hit then d.Color = nc n.parts += 1 end
			elseif d:IsA("GuiObject") then
				local nc, hit = mapColour(d.BackgroundColor3, rules)
				if hit then d.BackgroundColor3 = nc n.gui += 1 end
				if d:IsA("TextLabel") or d:IsA("TextButton") or d:IsA("TextBox") then
					nc, hit = mapColour(d.TextColor3, rules) if hit then d.TextColor3 = nc n.gui += 1 end
					nc, hit = mapColour(d.TextStrokeColor3, rules) if hit then d.TextStrokeColor3 = nc n.gui += 1 end
				end
				if d:IsA("ImageLabel") or d:IsA("ImageButton") then
					local ic = d.ImageColor3
					if ic ~= Color3.new(1, 1, 1) then nc, hit = mapColour(ic, rules) if hit then d.ImageColor3 = nc n.gui += 1 end end
				end
			elseif d:IsA("UIStroke") then
				local nc, hit = mapColour(d.Color, rules) if hit then d.Color = nc n.gui += 1 end
			elseif d:IsA("UIGradient") then
				local kps, any = {}, false
				for _, kp in ipairs(d.Color.Keypoints) do
					local nc, hit = mapColour(kp.Value, rules) any = any or hit
					kps[#kps + 1] = ColorSequenceKeypoint.new(kp.Time, nc)
				end
				if any then d.Color = ColorSequence.new(kps) n.gui += 1 end
			end
		end
	end
	return n
end

---------------------------------------------------------------------------------------------- 4. words
-- swapWords(roots, words): words = { {"PHILADELFIA EAGLEZ","EASTERN WASHINGTEN EEGLES"}, {"EAGLEZ","EEGLES"}, ... }
-- (or a dict). Longest source word first, plain (non-pattern) replace, case-sensitive. Labels whose text got
-- longer are shrunk until TextFits (TextScaled labels are left alone). Returns count of labels changed.
local function plainReplace(s, a, b)
	local out, i = {}, 1
	while true do
		local j, k = string.find(s, a, i, true)
		if not j then break end
		out[#out + 1] = s:sub(i, j - 1) out[#out + 1] = b
		i = k + 1
	end
	out[#out + 1] = s:sub(i)
	return table.concat(out)
end
R.plainReplace = plainReplace

local function wordList(words)
	local list = {}
	if words[1] then for _, w in ipairs(words) do list[#list + 1] = w end
	else for a, b in pairs(words) do list[#list + 1] = { a, b } end end
	table.sort(list, function(x, y) return #x[1] > #y[1] end)
	return list
end

function R.swapWords(roots, words)
	if typeof(roots) == "Instance" then roots = { roots } end
	local list = wordList(words)
	local changed = {}
	for _, root in ipairs(roots) do
		for _, d in ipairs(root:GetDescendants()) do
			if d:IsA("TextLabel") or d:IsA("TextButton") then
				local t0 = d.Text
				-- replace via placeholders so a replacement is never matched again by a shorter source word
				local t = t0
				local ph = {}
				for i, w in ipairs(list) do
					if string.find(t, w[1], 1, true) then
						local tok = "\1" .. i .. "\2"
						t = plainReplace(t, w[1], tok) ph[tok] = w[2]
					end
				end
				for tok, rep in pairs(ph) do t = plainReplace(t, tok, rep) end
				if t ~= t0 then d.Text = t changed[#changed + 1] = d end
			end
		end
	end
	task.wait()
	task.wait()
	local shrunk = 0
	for _, d in ipairs(changed) do
		if not d.TextScaled then
			local tries = 0
			while not d.TextFits and tries < 12 and d.TextSize > 8 do
				d.TextSize = math.floor(d.TextSize * 0.9) tries += 1
				task.wait()
			end
			if tries > 0 then shrunk += 1 end
		end
	end
	return #changed, shrunk
end

-- scanWords(roots, words): every TextLabel whose text contains one of `words` (case-insensitive).
function R.scanWords(roots, words)
	if typeof(roots) == "Instance" then roots = { roots } end
	local hits = {}
	for _, root in ipairs(roots) do
		for _, d in ipairs(root:GetDescendants()) do
			if d:IsA("TextLabel") or d:IsA("TextButton") then
				local up = d.Text:upper()
				for _, w in ipairs(words) do
					if string.find(up, w:upper(), 1, true) then hits[#hits + 1] = d:GetFullName() .. " = " .. d.Text break end
				end
			end
		end
	end
	return hits
end

---------------------------------------------------------------------------------------------- 5. clear clipping surroundings
-- clearClips(map, opts): moves target parts that clip into the new shell to <Team>_moved.Clipped_<date>.
-- A part counts when its top is above field+1.2 and (a) it intersects the shell's core box (bounds of the shell
-- minus opts.coreExclude, default Arches/BoundaryWalls), unless its StudStadium child is in opts.keepInside,
-- or (b) its box overlaps any shell/hero part. The unit moved is the biggest ancestor under the StudStadium
-- child with <= opts.unitMax (400) parts, so whole trees/buildings move together.
function R.clearClips(map, opts)
	opts = opts or {}
	map = R.getMap(map)
	local keep = set(opts.keep or R.DEFAULT_KEEP)
	local keepInside = set(opts.keepInside)
	local coreEx = set(opts.coreExclude or { "Arches", "BoundaryWalls" })
	local shell = R.shellRoots(map)
	for _, h in ipairs(R.heroRoots(map)) do shell[#shell + 1] = h end
	local coreParts = {}
	for _, root in ipairs(shell) do
		if not coreEx[root.Name] then for _, p in ipairs(parts(root)) do if p.Transparency < 1 then coreParts[#coreParts + 1] = p end end end
	end
	local clo, chi = R.bounds(coreParts)
	local m = opts.coreMargin or 1
	clo += Vector3.new(m, 0, m) chi -= Vector3.new(m, 0, m)
	local params = OverlapParams.new()
	params.FilterType = Enum.RaycastFilterType.Include
	params.FilterDescendantsInstances = shell
	local containers = {}
	for _, ch in ipairs(map.StudStadium:GetChildren()) do
		if not ch:GetAttribute("RESKIN_Shell") and not ch:GetAttribute("RESKIN_Hero") and not keep[ch.Name] then containers[#containers + 1] = ch end
	end
	for _, ch in ipairs(map:GetChildren()) do if not STANDARD_MAP_KIDS[ch.Name] then containers[#containers + 1] = ch end end
	local units, order, pcache = {}, {}, {}
	local k = 0
	local unitMax = opts.unitMax or 400
	for _, cont in ipairs(containers) do
		local inside = not keepInside[cont.Name]
		for _, p in ipairs(parts(cont)) do
			k += 1 if k % 1500 == 0 then task.wait() end
			if p.Transparency >= 1 then continue end
			local lo, hi = R.aabb(p)
			if hi.Y <= FIELD_TOP + 1.2 then continue end
			local hit = false
			if inside and lo.X < chi.X and hi.X > clo.X and lo.Z < chi.Z and hi.Z > clo.Z and lo.Y < chi.Y then hit = true end
			if not hit and #workspace:GetPartBoundsInBox(p.CFrame, (p.Size - Vector3.new(0.1, 0.1, 0.1)):Max(Vector3.new(0.05, 0.05, 0.05)), params) > 0 then hit = true end
			if hit then
				local u = p
				while u.Parent and u.Parent ~= cont do
					local par = u.Parent
					pcache[par] = pcache[par] or countParts(par)
					if pcache[par] > unitMax then break end
					u = par
				end
				if not units[u] then units[u] = cont order[#order + 1] = u end
			end
		end
	end
	local dst = R.movedFolder(map, "Clipped_" .. R.DATE)
	local n = 0
	local byCont = {}
	for _, u in ipairs(order) do
		if u.Parent and u:IsDescendantOf(map) then -- may already have moved with an ancestor unit
			u:SetAttribute("RESKIN_From", u:GetFullName())
			byCont[units[u].Name] = (byCont[units[u].Name] or 0) + countParts(u)
			u.Parent = dst
			n += 1
			if n % 50 == 0 then task.wait() end
		end
	end
	return n, byCont
end

---------------------------------------------------------------------------------------------- 6. boards
local FONT_HEAVY = Font.new("rbxasset://fonts/families/RobotoCondensed.json", Enum.FontWeight.Heavy, Enum.FontStyle.Italic)
local FONT_BOLD = Font.new("rbxasset://fonts/families/RobotoCondensed.json", Enum.FontWeight.Bold, Enum.FontStyle.Normal)
R.FONT_HEAVY, R.FONT_BOLD = FONT_HEAVY, FONT_BOLD

local FACES = { Enum.NormalId.Front, Enum.NormalId.Back, Enum.NormalId.Right, Enum.NormalId.Left, Enum.NormalId.Top, Enum.NormalId.Bottom }
-- faceInfo(p, face) -> outward normal, face width, face height, thickness (Front = LookVector = local -Z)
local function faceInfo(p, face)
	local cf, s = p.CFrame, p.Size
	if face == Enum.NormalId.Front then return cf.LookVector, s.X, s.Y, s.Z
	elseif face == Enum.NormalId.Back then return -cf.LookVector, s.X, s.Y, s.Z
	elseif face == Enum.NormalId.Right then return cf.RightVector, s.Z, s.Y, s.X
	elseif face == Enum.NormalId.Left then return -cf.RightVector, s.Z, s.Y, s.X
	elseif face == Enum.NormalId.Top then return cf.UpVector, s.X, s.Z, s.Y
	else return -cf.UpVector, s.X, s.Z, s.Y end
end
R.faceInfo = faceInfo

-- the face of p whose normal points most toward `centre` (horizontal faces only)
function R.fieldFace(p, centre)
	local best, bd = nil, -2
	local to = (centre - p.Position) * Vector3.new(1, 0, 1)
	if to.Magnitude < 1e-3 then return nil, -1 end
	to = to.Unit
	for i = 1, 4 do
		local n = faceInfo(p, FACES[i])
		if math.abs(n.Y) < 0.3 then
			local d = n:Dot(to)
			if d > bd then bd, best = d, FACES[i] end
		end
	end
	return best, bd
end

local function hasText(p, face)
	for _, g in ipairs(p:GetChildren()) do
		if g:IsA("SurfaceGui") and g.Enabled and g.Face == face then
			for _, d in ipairs(g:GetDescendants()) do
				if (d:IsA("TextLabel") and d.Text:gsub("%s", "") ~= "" and d.Visible) or (d:IsA("ImageLabel") and d.Image ~= "" and d.Visible) then return true end
			end
		end
	end
	return false
end
R.hasText = hasText

-- boardGui(part, o): replaces the content of `part`'s face with a LED-board canvas (Dalas method: big word with
-- TextScaled off, TextSize 100 + UIScale, fitted with TextBounds; a fixed-size score line). Old SurfaceGuis on that
-- face move to <Team>_moved.OldBoardGuis_<date> when o.map is given (otherwise they are disabled... never destroyed).
--   o = {face=NormalId (default toward o.centre), word="EEGLES", score="EEGLES 0  QTR 1  15:00  0 GUEST" or false,
--        header="THE INFERNO" or nil, bg=Color3, fg=Color3, stroke=Color3, accent=Color3, map=Model, centre=Vector3}
function R.boardGui(p, o)
	local face = o.face or R.fieldFace(p, o.centre)
	local _, W, H = faceInfo(p, face)
	local Hc = math.min(432, math.floor(1000 * H / W))
	Hc = math.max(Hc, 120)
	local Wc = math.floor(Hc * W / H + 0.5)
	for _, g in ipairs(p:GetChildren()) do
		if g:IsA("SurfaceGui") and g.Face == face and g.Name ~= "RESKIN_Board" then
			if o.map then g:SetAttribute("RESKIN_From", g:GetFullName()) g.Parent = R.movedFolder(o.map, "OldBoardGuis_" .. R.DATE)
			else g.Enabled = false end
		end
	end
	local sg = p:FindFirstChild("RESKIN_Board")
	if sg then -- replaced by a fresh one; the old one is kept, never destroyed
		if o.map then sg.Parent = R.movedFolder(o.map, "OldBoardGuis_" .. R.DATE) else sg.Enabled = false sg.Name = "RESKIN_Board_old" end
	end
	sg = Instance.new("SurfaceGui")
	sg.Name = "RESKIN_Board" sg.Face = face
	sg.SizingMode = Enum.SurfaceGuiSizingMode.FixedSize sg.CanvasSize = Vector2.new(Wc, Hc)
	sg.MaxDistance = 3000 sg.LightInfluence = 0 sg.Brightness = 1.2
	sg.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
	local bg = Instance.new("Frame") bg.Name = "Canvas" bg.Size = UDim2.fromScale(1, 1) bg.BorderSizePixel = 0
	bg.BackgroundColor3 = o.bg or Color3.fromRGB(10, 10, 12) bg.Parent = sg
	local acc = o.accent or o.stroke or Color3.fromRGB(200, 200, 200)
	for i, yy in ipairs({ 0, 1 }) do
		local bar = Instance.new("Frame") bar.Name = i == 1 and "BarTop" or "BarBot" bar.BorderSizePixel = 0
		bar.AnchorPoint = Vector2.new(0, yy) bar.Position = UDim2.fromScale(0, yy) bar.Size = UDim2.new(1, 0, 0, math.max(4, math.floor(Hc * 0.045)))
		bar.BackgroundColor3 = acc bar.Parent = bg
	end
	local hasScore = o.score and o.score ~= ""
	local hasHeader = o.header and o.header ~= ""
	local yWord = hasScore and (hasHeader and 0.5 or 0.42) or (hasHeader and 0.56 or 0.5)
	local hWord = (hasScore and 0.5 or 0.66) * ((hasHeader and 0.82) or 1)
	if hasHeader then
		local hd = Instance.new("TextLabel") hd.Name = "Header" hd.BackgroundTransparency = 1
		hd.AnchorPoint = Vector2.new(0.5, 0.5) hd.Position = UDim2.fromScale(0.5, 0.16) hd.Size = UDim2.fromScale(0.96, 0.14)
		hd.FontFace = FONT_BOLD hd.TextScaled = false hd.TextWrapped = false hd.TextSize = math.floor(Hc * 0.1)
		hd.Text = o.header hd.TextColor3 = o.headerColor or acc hd.Parent = bg
	end
	local bw = Instance.new("TextLabel") bw.Name = "BigWord" bw.BackgroundTransparency = 1
	bw.AnchorPoint = Vector2.new(0.5, 0.5) bw.Position = UDim2.fromScale(0.5, yWord)
	bw.FontFace = FONT_HEAVY bw.TextScaled = false bw.TextWrapped = false bw.TextSize = 100
	bw.Text = o.word or "" bw.TextColor3 = o.fg or Color3.new(1, 1, 1)
	local st = Instance.new("UIStroke") st.Color = o.stroke or Color3.new(0, 0, 0) st.Thickness = 3 st.Parent = bw
	local us = Instance.new("UIScale") us.Parent = bw
	bw.Size = UDim2.fromOffset(Wc, Hc) bw.Parent = bg
	if hasScore then
		local sc = Instance.new("TextLabel") sc.Name = "Score" sc.BackgroundTransparency = 1
		sc.AnchorPoint = Vector2.new(0.5, 0.5) sc.Position = UDim2.fromScale(0.5, 0.83) sc.Size = UDim2.fromScale(0.96, 0.16)
		sc.FontFace = FONT_BOLD sc.TextScaled = false sc.TextWrapped = false sc.TextSize = math.floor(Hc * 0.12)
		sc.Text = o.score sc.TextColor3 = o.scoreColor or Color3.fromRGB(236, 236, 236) sc.Parent = bg
	end
	sg.Parent = p
	-- fit the big word: measure at scale 1, then scale to the box
	task.wait()
	local tb = bw.TextBounds
	if tb.X < 1 then tb = Vector2.new(100 * 0.56 * #bw.Text, 100) end
	local s = math.min(0.92 * Wc / tb.X, hWord * Hc / tb.Y)
	us.Scale = s
	bw.Size = UDim2.fromOffset(Wc / s, hWord * Hc / s)
	st.Thickness = math.max(1, 3 / s)
	if hasScore then
		local sc = bg.Score
		task.wait()
		local n = 0
		while not sc.TextFits and n < 12 and sc.TextSize > 8 do sc.TextSize = math.floor(sc.TextSize * 0.9) n += 1 task.wait() end
	end
	if hasHeader then
		local hd = bg.Header
		local n = 0
		while not hd.TextFits and n < 12 and hd.TextSize > 8 do hd.TextSize = math.floor(hd.TextSize * 0.9) n += 1 task.wait() end
	end
	return sg
end

-- findBlankBoards(roots, centre, opts): field-facing board faces with no text. A board is a part that is
-- board-named (Board/Screen/Sign/Jumbo) or dark (V < 0.16), at least minW x minH on a vertical face, thin
-- (<= maxT), facing the field (dot > 0.5). For each, the uncovered span around the face centre is measured with
-- rays (things mounted in front of it, like a jumbotron, cut the span). Returns {part, face, span={a,b}, w, h}.
function R.findBlankBoards(roots, centre, opts)
	opts = opts or {}
	local minW, minH, maxT = opts.minW or 20, opts.minH or 8, opts.maxT or 8
	local out = {}
	local rp = RaycastParams.new()
	rp.FilterType = Enum.RaycastFilterType.Exclude
	rp.FilterDescendantsInstances = opts.ignore or {}
	if typeof(roots) == "Instance" then roots = { roots } end
	for _, root in ipairs(roots) do
		for _, p in ipairs(parts(root)) do
			if p.Transparency > 0.5 or p.Material == Enum.Material.Glass or p.Material == Enum.Material.Neon then continue end
			local nm = p.Name:lower()
			local named = nm:find("board") or nm:find("screen") or nm:find("sign") or nm:find("jumbo")
			if nm:find("trim") or nm:find("divider") or nm:find("band") or nm:find("cap") then named = nil end
			local _, _, v = p.Color:ToHSV()
			if not named and v >= 0.16 then continue end
			local face, dot = R.fieldFace(p, centre)
			if not face or dot < 0.5 then continue end
			local n, W, H, T = faceInfo(p, face)
			if W < minW or H < minH or T > maxT or W * H < (opts.minArea or 300) then continue end
			if hasText(p, face) then continue end
			local cf = p.CFrame
			local fc = p.Position + n * (T / 2)
			-- enclosed face (e.g. the inner face of a centre-hung board box): a probe just in front of it is inside
			-- another part. Rays that start inside a part miss it, so this needs an overlap test.
			local op = OverlapParams.new() op.FilterType = Enum.RaycastFilterType.Exclude op.FilterDescendantsInstances = { p }
			local inside = false
			for _, q in ipairs(workspace:GetPartBoundsInBox(CFrame.new(fc + n * 2.5), Vector3.new(1, 1, 1), op)) do
				if q.Transparency < 1 then inside = true break end
			end
			if inside then continue end
			-- span sampling along the face width
			local along = (math.abs(n:Dot(cf.LookVector)) > 0.9) and cf.RightVector or cf.LookVector
			local N = 41
			local ok = {}
			for i = 0, N - 1 do
				local s = -W / 2 + W * (i + 0.5) / N
				local o = fc + along * s + n * 6
				local hit = workspace:Raycast(o, -n * 6.5, rp)
				ok[i] = hit and hit.Instance == p
			end
			local mid = math.floor(N / 2)
			local a, b
			if ok[mid] then a, b = mid, mid while a > 0 and ok[a - 1] do a -= 1 end while b < N - 1 and ok[b + 1] do b += 1 end
			else
				-- largest uncovered run
				local bestA, bestB, i = nil, nil, 0
				while i < N do
					if ok[i] then local j = i while j < N - 1 and ok[j + 1] do j += 1 end
						if not bestA or (j - i) > (bestB - bestA) then bestA, bestB = i, j end i = j + 1
					else i += 1 end
				end
				a, b = bestA, bestB
			end
			if a then
				local s0, s1 = -W / 2 + W * a / N, -W / 2 + W * (b + 1) / N
				if s1 - s0 >= minW then out[#out + 1] = { part = p, face = face, span = { s0, s1 }, w = s1 - s0, h = H, n = n, along = along, fc = fc } end
			end
		end
	end
	return out
end

-- dressBoards(map, o): for every blank board in the shell (findBlankBoards), adds a thin screen part over the
-- uncovered span ("RESKIN_Screen", embedded 0.1 into the board) with boardGui content. o as in boardGui plus
-- o.minW/minH. Returns list of created screens.
function R.dressBoards(map, o)
	map = R.getMap(map)
	o = o or {}
	local c = R.centre(map) + Vector3.new(0, 40, 0)
	local roots = R.shellRoots(map)
	local found = R.findBlankBoards(roots, c, o)
	local made = {}
	for _, b in ipairs(found) do
		local p = b.part
		local margin = math.min(1.5, b.h * 0.06)
		local w, h = b.w - 2 * margin, b.h - 2 * margin
		local mid = (b.span[1] + b.span[2]) / 2
		local pos = b.fc + b.along * mid + b.n * 0.1
		local cf = CFrame.lookAt(pos, pos + b.n, Vector3.yAxis) -- Front face (LookVector) toward the field
		local sp = Instance.new("Part")
		sp.Name = "RESKIN_Screen" sp.Anchored = true sp.CanCollide = false sp.CastShadow = false
		sp.Size = Vector3.new(w, h, 0.4) sp.CFrame = cf
		sp.Color = o.bg or Color3.fromRGB(10, 10, 12) sp.Material = Enum.Material.SmoothPlastic
		sp.TopSurface = Enum.SurfaceType.Smooth sp.BottomSurface = Enum.SurfaceType.Smooth
		sp:SetAttribute("RESKIN_Board", true)
		sp.Parent = p.Parent
		local oo = table.clone(o) oo.face = Enum.NormalId.Front oo.map = map
		R.boardGui(sp, oo)
		made[#made + 1] = sp
	end
	return made, found
end

-- rewriteBoards(roots, o): for existing jumbotron canvases (a TextLabel named BigWord), sets BigWord to o.word,
-- Score to o.score and Header text to o.header (if given). Useful after a swapWords pass left long words.
function R.rewriteBoards(roots, o)
	if typeof(roots) == "Instance" then roots = { roots } end
	local n = 0
	for _, root in ipairs(roots) do
		for _, d in ipairs(root:GetDescendants()) do
			if d:IsA("TextLabel") then
				if d.Name == "BigWord" and o.word then d.Text = o.word n += 1
				elseif d.Name == "Score" and o.score then d.Text = o.score n += 1 end
			end
		end
	end
	return n
end

---------------------------------------------------------------------------------------------- 7. finishing checks
function R.maxDistance(map, v)
	map = R.getMap(map)
	local n = 0
	for _, d in ipairs(map:GetDescendants()) do if d:IsA("SurfaceGui") and d.MaxDistance ~= (v or 3000) then d.MaxDistance = v or 3000 n += 1 end end
	return n
end

-- end-zone words: text up = -RightVector for a Top SurfaceGui (AS.decalText). It must point away from midfield.
-- fix=true rotates a wrong one 180 deg about Y. Returns list of strings.
function R.endZoneCheck(map, fix)
	map = R.getMap(map)
	local c = R.centre(map)
	local out = {}
	for _, d in ipairs(map.StudStadium.FieldDressing:GetDescendants()) do
		if d:IsA("BasePart") and d.Name:find("EndzoneWord") then
			local up = -d.CFrame.RightVector
			local dz = d.Position.Z - c.Z
			local okZ = up.Z * dz > 0
			local txt = "" for _, g in ipairs(d:GetDescendants()) do if g:IsA("TextLabel") then txt = g.Text end end
			if not okZ and fix then d.CFrame = d.CFrame * CFrame.Angles(0, math.pi, 0) okZ = true txt = txt .. " (rotated)" end
			out[#out + 1] = string.format("%s z%+.0f upZ=%+.2f %s", txt, dz, up.Z, okZ and "OK" or "UPSIDE DOWN")
		end
	end
	return out
end

-- emblem check: MidfieldEmblem.EmblemDecal present, image set, part flat (Up = +Y).
function R.emblemCheck(map)
	map = R.getMap(map)
	local ok, d = pcall(function() return map.StudStadium.FieldDressing.MidfieldEmblem.EmblemDecal end)
	if not ok or not d then return "MISSING EmblemDecal" end
	local img = "" for _, g in ipairs(d:GetDescendants()) do if g:IsA("ImageLabel") then img = g.Image end end
	return string.format("EmblemDecal at %s up=%s img=%s right=%s", tostring(d.Position), tostring(d.CFrame.UpVector), img, tostring(d.CFrame.RightVector))
end

-- names(map): real-name and source-word scan over the whole map. extra = source team words.
function R.nameScan(map, extra)
	map = R.getMap(map)
	local words = table.clone(R.REAL_NAMES)
	for _, w in ipairs(extra or {}) do words[#words + 1] = w end
	return R.scanWords({ map }, words)
end

function R.partCount(inst) return countParts(inst) end

---------------------------------------------------------------------------------------------- 8. sweep (oriented)
-- sweep(mine, others, maxPass, opts): finds pairs of parts with parallel axes whose same-facing faces lie in one
-- plane and overlap (z-fighting), and grows the "mine" part a little along that axis. Parts are grouped by their
-- rotation (any yaw/tilt, not just world axes), so rotated bowl facets are covered. A second pass compares
-- horizontal faces (tops/bottoms) across different yaw groups (mitred corner joints).
-- opts.dry = true only counts. Returns history of fixes per pass.
local function rotKey(cf)
	local ks = {}
	for i, v in ipairs({ cf.RightVector, cf.UpVector, cf.LookVector }) do
		local x, y, z = v.X, v.Y, v.Z
		local s
		if math.abs(x) > 1e-3 then s = x < 0 and -1 or 1 elseif math.abs(y) > 1e-3 then s = y < 0 and -1 or 1 else s = z < 0 and -1 or 1 end
		ks[i] = string.format("%.3f,%.3f,%.3f", x * s + 0, y * s + 0, z * s + 0)
	end
	table.sort(ks)
	return table.concat(ks, "|")
end
R.rotKey = rotKey

local function localBox(p, B)
	local cf, s = p.CFrame, p.Size
	local pos = B:PointToObjectSpace(cf.Position)
	local r, u, l = B:VectorToObjectSpace(cf.RightVector), B:VectorToObjectSpace(cf.UpVector), B:VectorToObjectSpace(cf.LookVector)
	local ex = Vector3.new(
		math.abs(r.X) * s.X + math.abs(u.X) * s.Y + math.abs(l.X) * s.Z,
		math.abs(r.Y) * s.X + math.abs(u.Y) * s.Y + math.abs(l.Y) * s.Z,
		math.abs(r.Z) * s.X + math.abs(u.Z) * s.Y + math.abs(l.Z) * s.Z) / 2
	return pos - ex, pos + ex
end

local function growAlong(p, w, g)
	local cf, s = p.CFrame, p.Size
	if math.abs(cf.RightVector:Dot(w)) > 0.9 then s += Vector3.new(g, 0, 0)
	elseif math.abs(cf.UpVector:Dot(w)) > 0.9 then s += Vector3.new(0, g, 0)
	else s += Vector3.new(0, 0, g) end
	p.Size = s p.CFrame = cf
end

local function sat2(A, B)
	-- A, B: {c=Vector2, ax={Vector2,Vector2}, h={hx,hz}} oriented rects; returns min overlap depth
	local minDepth = math.huge
	for _, R0 in ipairs({ A, B }) do
		for k = 1, 2 do
			local ax = R0.ax[k]
			local function proj(Q) return math.abs(Q.ax[1]:Dot(ax)) * Q.h[1] + math.abs(Q.ax[2]:Dot(ax)) * Q.h[2] end
			local d = math.abs((B.c - A.c):Dot(ax))
			local depth = proj(A) + proj(B) - d
			if depth < minDepth then minDepth = depth end
		end
	end
	return minDepth
end

local function rect2(p)
	-- footprint for a part with one axis vertical
	local cf, s = p.CFrame, p.Size
	local axes, hs = {}, {}
	for i, v in ipairs({ cf.RightVector, cf.UpVector, cf.LookVector }) do
		if math.abs(v.Y) < 0.5 then axes[#axes + 1] = Vector2.new(v.X, v.Z).Unit hs[#hs + 1] = ({ s.X, s.Y, s.Z })[i] / 2 end
	end
	return { c = Vector2.new(cf.Position.X, cf.Position.Z), ax = axes, h = hs }
end

function R.sweep(mine, others, maxPass, opts)
	opts = opts or {}
	others = others or {}
	local CELL, E = 40, 0.0006
	local hist, counter = {}, {}
	local isMine = {}
	for _, p in ipairs(mine) do isMine[p] = true end
	for pass = 1, maxPass or 10 do
		local fixes = {}
		-- 1) parallel groups
		local groups = {}
		local function add(p, m)
			if p.Transparency >= 1 then return end
			local k = rotKey(p.CFrame)
			local g = groups[k]
			if not g then g = { B = p.CFrame - p.CFrame.Position, items = {} } groups[k] = g end
			local lo, hi = localBox(p, g.B)
			g.items[#g.items + 1] = { p = p, lo = lo, hi = hi, mine = m }
		end
		for _, p in ipairs(mine) do add(p, true) end
		for _, p in ipairs(others) do if not isMine[p] then add(p, false) end end
		local cnt = 0
		for _, g in pairs(groups) do
			local items = g.items
			if #items < 2 then continue end
			local grid = {}
			for i, it in ipairs(items) do
				for gx = math.floor(it.lo.X / CELL), math.floor(it.hi.X / CELL) do
					for gz = math.floor(it.lo.Z / CELL), math.floor(it.hi.Z / CELL) do
						local key = gx .. "," .. gz local L = grid[key] if not L then L = {} grid[key] = L end L[#L + 1] = i
					end
				end
			end
			local seen = {}
			local axesW = { g.B.RightVector, g.B.UpVector, g.B.LookVector }
			for _, list in pairs(grid) do
				for a = 1, #list do for b = a + 1, #list do
					local i, j = list[a], list[b]
					local key = i < j and (i * 1000003 + j) or (j * 1000003 + i)
					if not seen[key] then seen[key] = true
						local A, Bi = items[i], items[j]
						if A.mine or Bi.mine then
							local ov = { math.min(A.hi.X, Bi.hi.X) - math.max(A.lo.X, Bi.lo.X), math.min(A.hi.Y, Bi.hi.Y) - math.max(A.lo.Y, Bi.lo.Y), math.min(A.hi.Z, Bi.hi.Z) - math.max(A.lo.Z, Bi.lo.Z) }
							if ov[1] > -0.001 and ov[2] > -0.001 and ov[3] > -0.001 then
								local alo, ahi = { A.lo.X, A.lo.Y, A.lo.Z }, { A.hi.X, A.hi.Y, A.hi.Z }
								local blo, bhi = { Bi.lo.X, Bi.lo.Y, Bi.lo.Z }, { Bi.hi.X, Bi.hi.Y, Bi.hi.Z }
								for ax = 1, 3 do
									local o1, o2 = ov[(ax % 3) + 1], ov[((ax + 1) % 3) + 1]
									if o1 > 0.05 and o2 > 0.05 and ov[ax] > 0.001 and (math.abs(alo[ax] - blo[ax]) < E or math.abs(ahi[ax] - bhi[ax]) < E) then
										local tgt
										if A.mine and Bi.mine then
											local ca, cb = counter[A.p] or 0, counter[Bi.p] or 0
											if ca ~= cb then tgt = (ca < cb) and A.p or Bi.p else tgt = (A.p.Size.Magnitude < Bi.p.Size.Magnitude) and A.p or Bi.p end
										elseif A.mine then tgt = A.p else tgt = Bi.p end
										fixes[tgt] = fixes[tgt] or {} fixes[tgt][axesW[ax]] = true
									end
								end
							end
						end
					end
				end end
				cnt += 1 if cnt % 400 == 0 then task.wait() end
			end
		end
		-- 2) horizontal faces across yaw groups
		if not opts.noCross then
			local items = {}
			local function addH(p, m)
				if p.Transparency >= 1 then return end
				local cf = p.CFrame
				local vert = nil
				for _, v in ipairs({ cf.RightVector, cf.UpVector, cf.LookVector }) do if math.abs(v.Y) > 0.9999 then vert = v end end
				if not vert then return end
				local lo, hi = R.aabb(p)
				items[#items + 1] = { p = p, lo = lo, hi = hi, mine = m, key = rotKey(cf) }
			end
			for _, p in ipairs(mine) do addH(p, true) end
			for _, p in ipairs(others) do if not isMine[p] then addH(p, false) end end
			local grid = {}
			for i, it in ipairs(items) do
				for gx = math.floor(it.lo.X / CELL), math.floor(it.hi.X / CELL) do
					for gz = math.floor(it.lo.Z / CELL), math.floor(it.hi.Z / CELL) do
						local key = gx .. "," .. gz local L = grid[key] if not L then L = {} grid[key] = L end L[#L + 1] = i
					end
				end
			end
			local seen = {}
			for _, list in pairs(grid) do
				for a = 1, #list do for b = a + 1, #list do
					local i, j = list[a], list[b]
					local key = i < j and (i * 1000003 + j) or (j * 1000003 + i)
					if not seen[key] then seen[key] = true
						local A, Bi = items[i], items[j]
						if (A.mine or Bi.mine) and A.key ~= Bi.key then
							if (math.abs(A.hi.Y - Bi.hi.Y) < E or math.abs(A.lo.Y - Bi.lo.Y) < E) and math.min(A.hi.Y, Bi.hi.Y) - math.max(A.lo.Y, Bi.lo.Y) > 0.001 then
								if sat2(rect2(A.p), rect2(Bi.p)) > 0.05 then
									local tgt
									if A.mine and Bi.mine then tgt = (A.p.Size.Magnitude < Bi.p.Size.Magnitude) and A.p or Bi.p
									elseif A.mine then tgt = A.p else tgt = Bi.p end
									fixes[tgt] = fixes[tgt] or {} fixes[tgt][Vector3.yAxis] = true
								end
							end
						end
					end
				end end
				cnt += 1 if cnt % 400 == 0 then task.wait() end
			end
		end
		local n = 0
		for p, axes in pairs(fixes) do
			for w in pairs(axes) do
				if not opts.dry then growAlong(p, w, 0.006 + 0.002 * ((counter[p] or 0) % 3) + 0.0007 * ((math.floor(p.Position.X + p.Position.Z)) % 3)) end
				counter[p] = (counter[p] or 0) + 1
				n += 1
			end
		end
		hist[#hist + 1] = n
		task.wait()
		if n == 0 or opts.dry then break end
	end
	return hist
end

-- sweepJob(map, maxPass): runs R.sweep in a job named "<map>:sweep" over shell + hero parts (mine) against the
-- kept target parts within the shell box (others).
function R.sweepJob(map, maxPass, opts)
	map = R.getMap(map)
	return R.job(map.Name .. ":sweep", function(J)
		local mine = {}
		for _, r in ipairs(R.shellRoots(map)) do for _, p in ipairs(parts(r)) do mine[#mine + 1] = p end end
		for _, r in ipairs(R.heroRoots(map)) do for _, p in ipairs(parts(r)) do mine[#mine + 1] = p end end
		local lo, hi = R.bounds(mine)
		local others = {}
		for _, ch in ipairs(map.StudStadium:GetChildren()) do
			if not ch:GetAttribute("RESKIN_Shell") and not ch:GetAttribute("RESKIN_Hero") then
				for _, p in ipairs(parts(ch)) do
					local a, b = R.aabb(p)
					if a.X < hi.X and b.X > lo.X and a.Z < hi.Z and b.Z > lo.Z then others[#others + 1] = p end
				end
			end
		end
		J.say(string.format("mine %d others %d", #mine, #others))
		local total = {}
		for round = 1, (opts and opts.rounds) or 4 do
			local h = R.sweep(mine, others, maxPass or 8, opts)
			J.say("round " .. round .. ": " .. table.concat(h, ","))
			for _, v in ipairs(h) do total[#total + 1] = v end
			if h[#h] == 0 then break end
		end
		local check = R.sweep(mine, others, 1, { dry = true })
		J.say("final 1-pass check: " .. check[1])
		return check[1]
	end)
end

---------------------------------------------------------------------------------------------- 9. audit (map_audit.luau logic, as a job)
function R.auditJob(map)
	map = R.getMap(map)
	return R.job(map.Name .. ":audit", function(J)
		local ROOT = map.StudStadium
		local variants = {}
		for _, v in game:GetService("MaterialService"):GetDescendants() do if v:IsA("MaterialVariant") then variants[v.Name] = v.BaseMaterial end end
		local n, unvaried, badVariant, tiny, floating, dupes, mesh, neonOff, scripts = 0, 0, 0, 0, 0, 0, 0, 0, 0
		local seen, notes, floatNotes = {}, {}, {}
		local params = OverlapParams.new()
		for _, d in ipairs(ROOT:GetDescendants()) do if d:IsA("LuaSourceContainer") then scripts += 1 end end
		local k = 0
		for _, p in ipairs(ROOT:GetDescendants()) do
			if p:IsA("BasePart") and p.Transparency < 1 then
				n += 1 k += 1 if k % 600 == 0 then task.wait() end
				if p:IsA("MeshPart") then mesh += 1 end
				if p.MaterialVariant == "" and p.Material ~= Enum.Material.Neon and p.Material ~= Enum.Material.Glass then unvaried += 1 end
				if p.MaterialVariant ~= "" and (variants[p.MaterialVariant] == nil or variants[p.MaterialVariant] ~= p.Material) then
					badVariant += 1 if #notes < 10 then notes[#notes + 1] = "variant won't render: " .. p:GetFullName() end
				end
				if p.Material == Enum.Material.Neon and not p.Name:lower():find("lamp") then neonOff += 1 if #notes < 20 then notes[#notes + 1] = "neon not lamp: " .. p:GetFullName() end end
				if p.Size.X * p.Size.Z < 4 and p.Size.Y < 1.5 then tiny += 1 end
				local cf = p.CFrame
				local key = string.format("%.2f,%.2f,%.2f|%.2f,%.2f,%.2f|%.2f,%.2f,%.2f", p.Position.X, p.Position.Y, p.Position.Z, p.Size.X, p.Size.Y, p.Size.Z, cf.LookVector.X, cf.LookVector.Y, cf.UpVector.X)
				if seen[key] then dupes += 1 if #notes < 30 then notes[#notes + 1] = "dup: " .. p:GetFullName() end else seen[key] = true end
				if p.Anchored and #workspace:GetPartsInPart(p, params) == 0 then
					local below = workspace:Raycast(p.Position, Vector3.new(0, -(p.Size.Y / 2 + 0.6), 0))
					if not below then floating += 1 floatNotes[#floatNotes + 1] = p:GetFullName() end
				end
			end
		end
		J.floating = floatNotes
		local head = string.format("LEDGER_AUDIT map %s: inspected=%d meshParts=%d noVariant=%d variantWontRender=%d neonNotLamp=%d tinyFlatParts=%d exactDuplicates=%d possiblyFloating=%d scripts=%d",
			ROOT:GetFullName(), n, mesh, unvaried, badVariant, neonOff, tiny, dupes, floating, scripts)
		J.say(head)
		for _, s in ipairs(notes) do J.say(s) end
		return head
	end)
end

---------------------------------------------------------------------------------------------- 10. building blocks for hero features
-- box(parent, name, cf, size, color, opts): anchored stud part. opts.variant (default "Studs_2" when it can render:
-- no variant when 2+ dims < 0.6), opts.mat, opts.class ("Part" | "WedgePart" | "CornerWedgePart"), opts.shape.
function R.box(parent, name, cf, size, color, opts)
	opts = opts or {}
	local p = Instance.new(opts.class or "Part")
	p.Name = name p.Anchored = true p.Size = size p.CFrame = cf p.Color = color
	p.Material = opts.mat or Enum.Material.Plastic
	p.TopSurface = Enum.SurfaceType.Smooth p.BottomSurface = Enum.SurfaceType.Smooth
	if opts.shape and p:IsA("Part") then p.Shape = opts.shape end
	local small = 0 if size.X < 0.6 then small += 1 end if size.Y < 0.6 then small += 1 end if size.Z < 0.6 then small += 1 end
	local variant = opts.variant if variant == nil then variant = "Studs_2" end
	if variant and variant ~= "" and small < 2 and p.Material == Enum.Material.Plastic then p.MaterialVariant = variant end
	if opts.noShadow then p.CastShadow = false end
	p.Parent = parent
	return p
end

-- heroModel(map, name): Model under StudStadium with attribute RESKIN_Hero (kept out of moveOld, counted as shell)
function R.heroModel(map, name)
	map = R.getMap(map)
	local m = map.StudStadium:FindFirstChild(name)
	if not m then m = Instance.new("Model") m.Name = name m:SetAttribute("RESKIN_Hero", true) m.Parent = map.StudStadium end
	return m
end

---------------------------------------------------------------------------------------------- 11. the pipeline
-- reskin(spec) runs, as job spec.map: unpark -> moveOld -> cloneShell -> recolour -> swapWords -> clearClips ->
-- dressBoards -> maxDistance -> scans. spec fields:
--   map, source            map names
--   keep, backdrop, alsoMove, backdropReach, keepJumbotron   (moveOld)
--   srcExclude, noJumbotron                                  (cloneShell)
--   colours                rules for R.recolour (applied to the shell only)
--   words                  word map for R.swapWords (shell only)
--   boards                 o for R.dressBoards (word, score, header, bg, fg, stroke, accent); nil = skip
--   boardWords             o for R.rewriteBoards on the shell's jumbotron canvases (word/score)
--   keepInside, coreExclude, unitMax, coreMargin             (clearClips)
--   sourceWords            extra words for the leftover scan (e.g. {"EAGLEZ","PHILADELFIA"})
function R.reskin(spec)
	return R.job(spec.map, function(J)
		local map = R.unpark(spec.map)
		J.say("unparked; parts " .. countParts(map))
		local moved, kept = R.moveOld(map, spec)
		J.say("moved to OldStadium: " .. table.concat(moved, ", "))
		J.say("kept: " .. table.concat(kept, ", "))
		local roots = R.cloneShell(spec.source, map, spec)
		local names = {} for _, r in ipairs(roots) do names[#names + 1] = r.Name end
		J.say("cloned shell: " .. table.concat(names, ", "))
		if spec.colours then local n = R.recolour(roots, spec.colours) J.say(string.format("recoloured parts %d gui %d", n.parts, n.gui)) end
		if spec.words then local n, s = R.swapWords(roots, spec.words) J.say("word labels changed " .. n .. " shrunk " .. s) end
		if spec.boardWords then J.say("board canvases rewritten " .. R.rewriteBoards(roots, spec.boardWords)) end
		local n, by = R.clearClips(map, spec)
		local s = {} for k, v in pairs(by) do s[#s + 1] = k .. ":" .. v end
		J.say("clipped units moved " .. n .. " (parts by group " .. table.concat(s, ", ") .. ")")
		if spec.boards then
			local made, found = R.dressBoards(map, spec.boards)
			local s2 = {} for _, b in ipairs(found) do s2[#s2 + 1] = b.part:GetFullName():gsub("^.-StudStadium%.", "") .. string.format("(%.0fx%.0f)", b.w, b.h) end
			J.say("blank boards dressed " .. #made .. ": " .. table.concat(s2, ", "))
		end
		J.say("SurfaceGui MaxDistance set on " .. R.maxDistance(map))
		local left = R.scanWords(roots, spec.sourceWords or {})
		J.say("leftover source words: " .. #left)
		for i = 1, math.min(#left, 15) do J.say("  " .. left[i]) end
		J.say("StudStadium parts " .. countParts(map.StudStadium))
		return true
	end)
end

---------------------------------------------------------------------------------------------- 12. extras
-- paint(roots, pred, colour): sets Color on every BasePart under roots where pred(part) is true. Use it for seat
-- bands, e.g. black top rows of the lower bowl:
--   R.paint(map.StudStadium.LowerBowl, function(p) local r = tonumber(p.Name:match("^Seat(%d+)$") or p.Name:match("^SeatBack(%d+)$") or "") return r and r >= 22 end, R.rgb(30,28,30))
function R.paint(roots, pred, colour)
	if typeof(roots) == "Instance" then roots = { roots } end
	local n = 0
	for _, root in ipairs(roots) do
		for _, p in ipairs(parts(root)) do if pred(p) then p.Color = colour n += 1 end end
	end
	return n
end

-- checks(map, sourceWords): one text report: end-zone words, emblem, real-name + source-word scan, SurfaceGui
-- MaxDistance, part counts, squashed parts, and the <Team>_moved folders made today.
function R.checks(map, sourceWords)
	map = R.getMap(map)
	local out = {}
	out[#out + 1] = "endzone: " .. table.concat(R.endZoneCheck(map, false), " | ")
	out[#out + 1] = R.emblemCheck(map)
	local hits = R.nameScan(map, sourceWords)
	out[#out + 1] = "name hits " .. #hits
	for i = 1, math.min(10, #hits) do out[#out + 1] = "  " .. hits[i] end
	local bad = 0 for _, d in ipairs(map:GetDescendants()) do if d:IsA("SurfaceGui") and d.MaxDistance ~= 3000 then bad += 1 end end
	out[#out + 1] = "SurfaceGuis with MaxDistance ~= 3000: " .. bad
	local sh = 0 for _, r in ipairs(R.shellRoots(map)) do sh += countParts(r) end
	local he = 0 for _, r in ipairs(R.heroRoots(map)) do he += countParts(r) end
	out[#out + 1] = string.format("StudStadium parts %d (shell %d, hero %d), map parts %d", countParts(map.StudStadium), sh, he, countParts(map))
	local sq = 0 for _, p in ipairs(map.StudStadium:GetDescendants()) do if p:IsA("BasePart") and p.Transparency < 1 and (p.Size.X < 0.01 or p.Size.Y < 0.01 or p.Size.Z < 0.01) then sq += 1 end end
	out[#out + 1] = "squashed < 0.01: " .. sq
	for _, f in ipairs(R.movedFolder(map):GetChildren()) do
		if f.Name:find(R.DATE, 1, true) then out[#out + 1] = "moved/" .. f.Name .. ": " .. #f:GetChildren() .. " items, " .. countParts(f) .. " parts" end
	end
	return table.concat(out, "\n")
end

_G.RESKIN = R
return R
