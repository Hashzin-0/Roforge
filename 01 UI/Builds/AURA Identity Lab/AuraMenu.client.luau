-- AURA "Identity Lab" avatar menu: one LocalScript, one clock. Builds the 3D stage (Parts + SurfaceGuis), the 2D bottom bar and drives them.
-- Test hooks (script attributes): FreezeClip = clip time in s (renders that exact frame), Autoplay = true loops the 12 s clip, AutoOpen = false keeps it closed.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UIS = game:GetService("UserInputService")
local GuiService = game:GetService("GuiService")
local TextService = game:GetService("TextService")
local Lighting = game:GetService("Lighting")
local WS = game:GetService("Workspace")
local player = Players.LocalPlayer
local pg = player:WaitForChild("PlayerGui")
local cam = WS.CurrentCamera

local ASSET = {
	floor = "rbxassetid://133422344499518", mannequin = "rbxassetid://105176795052585",
	visor = "@visor", crown = "@crown", cuffs = "@cuffs", harness = "@harness", openglyph = "@openglyph",
	-- aspect (h/w) of the trimmed icon images
	aspect = { visor = 0.18, crown = 0.39, cuffs = 0.4, harness = 1.0 },
}
ASSET.visor = "rbxassetid://131880150290709"
ASSET.crown = "rbxassetid://129913179187087"
ASSET.cuffs = "rbxassetid://121857230716978"
ASSET.harness = "rbxassetid://125797728320512"
ASSET.openglyph = "rbxassetid://77178662533634"
ASSET.aspect.visor = 0.1941
ASSET.aspect.crown = 0.4009
ASSET.aspect.cuffs = 0.6456
ASSET.aspect.harness = 0.964


-- ===== spec numbers (see spec.md) =====
local F = 278.5 -- focal length in px for a 390 px tall viewport (70 deg vertical FOV)
local DEPTH = 6.5
local DISC_Y = 0.78
local TAU = math.rad(12.5)
local PITCH = math.atan((190 - 183) / F)
local S0 = 0.615
local OPEN = { { 1.5667, .615 }, { 1.6, .675 }, { 1.6333, .735 }, { 1.6667, .773 }, { 1.7, .826 }, { 1.7333, .873 }, { 1.7667, .901 }, { 1.8, .935 }, { 1.8333, .960 }, { 1.8667, .972 }, { 1.9, .984 }, { 1.9333, .991 }, { 1.9667, .993 }, { 2.0, .996 }, { 2.0333, 1 } }
local CLOSE = { { 10.4667, 1 }, { 10.5, .991 }, { 10.5333, .967 }, { 10.5667, .920 }, { 10.6, .873 }, { 10.6333, .785 }, { 10.6667, .674 }, { 10.7, .616 } }
local MENU_ON, MENU_OFF = 1.5833, 10.7167
local function interp(tab, t, a, b)
	if t <= tab[1][1] then return a end
	for i = 2, #tab do
		if t <= tab[i][1] then
			local u = (t - tab[i - 1][1]) / (tab[i][1] - tab[i - 1][1])
			return tab[i - 1][2] + u * (tab[i][2] - tab[i - 1][2])
		end
	end
	return b
end
local function scaleAt(t)
	if t >= 10.4667 then return interp(CLOSE, t, 1, S0) end
	return interp(OPEN, t, S0, 1)
end

local function C(h) return Color3.fromHex(h) end
local function mk(cls, parent, props)
	local i = Instance.new(cls)
	for k, v in props do i[k] = v end
	i.Parent = parent
	return i
end
local function gui(parent, cls, p)
	local d = { BorderSizePixel = 0, BackgroundTransparency = 1 }
	if cls == "TextLabel" or cls == "TextButton" then d.AutoLocalize = false; d.RichText = false; d.TextWrapped = false end
	if cls == "TextButton" or cls == "ImageButton" then d.AutoButtonColor = false end
	for k, v in p do d[k] = v end
	return mk(cls, parent, d)
end

-- ===== fonts =====
local function FF(fam, w) return Font.new("rbxasset://fonts/families/" .. fam .. ".json", w) end
local FONT = { m = FF("RobotoMono", Enum.FontWeight.Regular), s4 = FF("Montserrat", Enum.FontWeight.Regular), s5 = FF("Montserrat", Enum.FontWeight.Medium), s6 = FF("Montserrat", Enum.FontWeight.SemiBold), s7 = FF("Montserrat", Enum.FontWeight.Bold) }
local advCache = {}
local function adv100(fk, ch)
	local key = fk .. ch
	local v = advCache[key]
	if v then return v end
	local ok, res = pcall(function()
		local p = Instance.new("GetTextBoundsParams")
		p.Font = FONT[fk]; p.Size = 100; p.Width = 100000
		p.Text = "|" .. ch .. "|"
		local a = TextService:GetTextBoundsAsync(p).X
		p.Text = "||"
		return (a - TextService:GetTextBoundsAsync(p).X) / 100
	end)
	v = ok and res or 0.6
	advCache[key] = v
	return v
end

-- ===== design-unit UI builder; k = canvas pixels per design unit =====
local function Ctx(k)
	local c = { k = k }
	local function rad(r) r = r * k; if r == 8 then r = 8.01 end; return UDim.new(0, r) end
	function c.fr(parent, x, y, w, h, col, r, props)
		local f = gui(parent, "Frame", { Position = UDim2.fromOffset(x * k, y * k), Size = UDim2.fromOffset(w * k, h * k), BackgroundColor3 = col or Color3.new(), BackgroundTransparency = col and 0 or 1 })
		if props then for a, b in props do f[a] = b end end
		if r then mk("UICorner", f, { CornerRadius = rad(r) }) end
		return f
	end
	function c.stroke(f, col, th, tr)
		return mk("UIStroke", f, { Color = col, Thickness = th * k, Transparency = tr or 0, ApplyStrokeMode = Enum.ApplyStrokeMode.Border })
	end
	function c.txt(parent, s, x, y, w, h, size, fk, col, align, props)
		local l = gui(parent, "TextLabel", { Position = UDim2.fromOffset(x * k, y * k), Size = UDim2.fromOffset(w * k, h * k), Text = s, FontFace = FONT[fk], TextSize = math.max(1, math.round(size * k * (fk == "m" and 1.304 or 1.21))), TextColor3 = col, TextXAlignment = align or Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Center })
		if props then for a, b in props do l[a] = b end end
		return l
	end
	-- tracked (letter-spaced) text: one label per glyph, advance measured from the font. align "l"/"c"/"r" about x.
	function c.trk(parent, s, x, y, size, fk, col, tr, lh, align)
		local px = math.max(1, math.round(size * k * (fk == "m" and 1.304 or 1.21)))
		local sz = px / k
		local chars, total = {}, 0
		for _, cp in utf8.codes(s) do
			local ch = utf8.char(cp)
			local w = adv100(fk, ch) * sz
			chars[#chars + 1] = { ch, w }
			total += w + tr * size
		end
		total -= tr * size
		local x0 = x
		if align == "c" then x0 = x - total / 2 elseif align == "r" then x0 = x - total end
		local holder = gui(parent, "Frame", { Position = UDim2.fromOffset(x0 * k, y * k), Size = UDim2.fromOffset(math.max(total, 1) * k, lh * k) })
		local cx = 0
		for _, e in chars do
			if e[1] ~= " " then
				gui(holder, "TextLabel", { Position = UDim2.fromOffset(cx * k, 0), Size = UDim2.fromOffset(math.max(e[2], 0.5) * k, lh * k), Text = e[1], FontFace = FONT[fk], TextSize = px, TextColor3 = col, TextXAlignment = Enum.TextXAlignment.Center, TextYAlignment = Enum.TextYAlignment.Center })
			end
			cx += e[2] + tr * size
		end
		return holder
	end
	return c
end
local AL, AC, AR = Enum.TextXAlignment.Left, Enum.TextXAlignment.Center, Enum.TextXAlignment.Right

-- ===== catalogue (strings marked D in the spec are decisions) =====
local function L(n, ic, sub) return { n = n, live = true, ic = ic, sub = sub } end
local function Cn(n, sub) return { n = n, live = false, sub = sub } end
local DASH = " \u{2014} "
local CATS = {
	{ n = "Head", s = "HAIR / HEADWEAR / FACE", tabs = { "All", "Hair", "Hat", "Face" }, foot = "LIVE modules equip. CONCEPT cards are placeholders.",
		cards = { L("Ion visor", "visor", "HEADWEAR / VISOR / 01"), L("Orbit crown", "crown", "HEADWEAR / HALO / 02"), Cn("Placeholder hair 01", "HAIR / PREVIEW / 01"), Cn("Placeholder hair 02", "HAIR / PREVIEW / 02"), Cn("Placeholder headwear", "HEAD / PREVIEW / 01"), Cn("Placeholder face item", "FACE / PREVIEW / 01") },
		tabMap = { false, { 3, 4 }, { 1, 2, 5 }, { 6 } } },
	{ n = "Torso", s = "LAYERS / CHEST SYSTEMS", tabs = { "All", "Shirt", "Jacket", "Chest" }, foot = "Torso targeted / choose your expression",
		cards = { L("Vector harness", "harness", "CHEST / HARNESS / 01"), Cn("Placeholder jacket 01", "JACKET / PREVIEW / 01"), Cn("Placeholder shirt 01", "SHIRT / PREVIEW / 01"), Cn("Placeholder jacket 02", "JACKET / PREVIEW / 02"), Cn("Placeholder chest unit", "CHEST / PREVIEW / 01"), Cn("Placeholder shirt 02", "SHIRT / PREVIEW / 02") },
		tabMap = { false, { 3, 6 }, { 2, 4 }, { 1, 5 } } },
	{ n = "Arms", s = "SLEEVES / ARM MODULES", tabs = { "All", "Sleeves", "Modules" }, foot = "LIVE modules equip. CONCEPT cards are placeholders.",
		cards = { Cn("Placeholder sleeve 01", "SLEEVE / PREVIEW / 01"), Cn("Placeholder arm module 01", "ARM / PREVIEW / 01"), Cn("Placeholder sleeve 02", "SLEEVE / PREVIEW / 02"), Cn("Placeholder arm module 02", "ARM / PREVIEW / 02") }, tabMap = { false, { 1, 3 }, { 2, 4 } } },
	{ n = "Legs", s = "PANTS / FOOTWEAR", tabs = { "All", "Pants", "Shoes" }, foot = "Flux cuffs / equipped in preview",
		cards = { L("Flux cuffs", "cuffs", "BASE / CUFFS / 01"), Cn("Placeholder pants 01", "TROUSER / PREVIEW / 01"), Cn("Placeholder shoes 01", "SHOE / PREVIEW / 01"), Cn("Placeholder pants 02", "TROUSER / PREVIEW / 02"), Cn("Placeholder leg unit", "LEG / PREVIEW / 01"), Cn("Placeholder shoes 02", "SHOE / PREVIEW / 02") },
		tabMap = { false, { 2, 4, 5 }, { 1, 3, 6 } } },
	{ n = "Accessories", s = "SIGNATURE HARDWARE", tabs = { "All", "Back", "Hardware" }, foot = "LIVE modules equip. CONCEPT cards are placeholders.",
		cards = { Cn("Placeholder back item", "BACK / PREVIEW / 01"), Cn("Placeholder hardware 01", "HARDWARE / PREVIEW / 01"), Cn("Placeholder hardware 02", "HARDWARE / PREVIEW / 02"), Cn("Placeholder pack", "BACK / PREVIEW / 02") }, tabMap = { false, { 1, 4 }, { 2, 3 } } },
	{ n = "Colors & style", s = "PALETTE / FINISH", tabs = { "All", "Skin", "Finish" }, foot = "Porcelain / equipped in preview",
		cards = { L("Porcelain", "sw:229,219,211", "SOFT MATTE / SKIN"), L("Slate", "sw:136,158,167", "COOL MATTE / SKIN"), Cn("Brushed silver", "METALLIC / FINISH / 01"), Cn("Frosted ceramic", "MATERIAL / FINISH / 02"), Cn("Carbon graphite", "MATERIAL / FINISH / 03"), Cn("Pearlescent", "MATERIAL / FINISH / 04") }, tabMap = { false, { 1, 2 }, { 3, 4, 5, 6 } } },
	{ n = "Presets", s = "CURATED IDENTITIES", tabs = { "All", "Identity", "Concepts" }, foot = "LIVE modules equip. CONCEPT cards are placeholders.",
		cards = { Cn("Orbital", "PRESET / IDENTITY / 01"), Cn("Monochrome", "PRESET / IDENTITY / 02"), Cn("Architect", "PRESET / IDENTITY / 03"), Cn("Afterlight", "PRESET / CONCEPT / 04") }, tabMap = { false, { 1, 2, 3 }, { 4 } } },
}
-- clip timeline (instants measured from the clip)
local function tcat(t) return t >= 10.1333 and 2 or t >= 7.9 and 7 or t >= 7.4333 and 6 or t >= 3.0333 and 4 or 1 end
local function ttab(t, c)
	if c == 4 then return t >= 6.1 and 3 or t >= 4.8 and 2 or 1 end
	if c == 7 then return t >= 9.3333 and 3 or t >= 8.9667 and 2 or 1 end
	return 1
end
local function tfoot(t, c)
	if c == 4 and t >= 4.4 then return "Concept selected / Placeholder pants 01" .. DASH .. "preview only" end
	return CATS[c].foot
end
local function tav(t) return t >= 7.4333 and "full" or t >= 3.0333 and "shoes" or "base" end

local HOV = {
	pill0 = {0,0,0,0,0,0,55,54,53,53,53,53,53,53,53,53,53,55,56,58,58,60,61,67,67,70,71,76,78,82,83,84,85,84,31,31,29,29,27,24,24,24,23,23,23,23,23,23,23,23,23,25,25,27,27,29,31,33,34,37,38,41,42,47,50,58,57,63,67,73,77,81,83,87,88,92,95,97,99,105,108,114,114,110,112,113,113,0,0,0,0,1,0,1,2,3,3,2,3,3,4,3,4,3,4,4,6,5,6,6,6,8,8,9,8,5,6,6,4,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,1,0,0,2,52,54,26,3,3,3,3,1,2,2,1,2,2,2,54,102,106,106,97,91,6,6,6,6,6,48,48,48,46,44,41,39,37,36,33,33,31,29,28,27,26,25,22,22,22,23,23,23,23,23,23,23,25,27,29,30,32,33,37,38,39,41,42,44,45,52,53,54,55,59,59,8,8,8,8,8,8,8,8,7,7,7,7,6,6,6,6,5,6,5,5,3,2,1,0,1,1,1,1,2,2,2,2,2,2,2,69,69,69,68,66,65,63,60,60,60,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	pill1 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,3,3,3,4,3,4,3,4,4,4,4,4,4,4,4,119,140,140,140,140,140,140,101,48,3,3,4,4,4,4,4,3,2,1,1,1,2,2,4,4,6,4,6,7,9,9,9,8,8,8,7,7,8,8,8,9,77,104,99,38,4,4,5,5,4,5,5,5,4,4,4,4,6,5,5,45,83,45,5,5,5,5,4,37,85,94,84,44,6,6,5,4,3,103,115,94,10,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,98,38,13,4,0,0,19,55,70,76,82,91,97,131,129,100,65,33,18,3,3,3,5,5,6,6,7,6,7,6,7,7,7,7,7,8,7,8,7,8,6,7,6,6,5,5,5,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	pill2 = {0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,1,1,1,1,1,1,2,2,2,2,2,1,2,2,2,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,3,3,5,4,4,3,104,67,3,3,3,3,3,3,3,9,41,114,128,140,140,114,37,15,6,4,2,2,1,2,2,1,1,7,57,111,129,114,112,111,104,105,104,102,107,119,124,100,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,8,10,10,9,6,2,49,102,103,104,105,106,54,2,3,2,3,3,4,4,4,3,3,3,0,106,132,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,4,21,99,125,134,132,134,132,126,125,90,15,5,5,7,7,8,7,7,8,8,8,7,7,6,5,4,4,4,3,2,2,2,3,4,3,4,3,3,3,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	pill3 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card00 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,72,74,21,6,2,2,2,2,2,2,2,109,113,113,111,114,114,117,116,116,117,115,114,112,116,118,117,115,113,107,111,112,112,111,111,110,109,107,104,99,95,89,90,88,86,82,82,80,79,76,77,72,69,67,66,63,61,58,57,56,55,53,53,53,52,0,0,0,0,0,0,0,0,0,0,14,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,0,0,0,0,0,0,9,91,30,13,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,88,98,43,1,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,2,4,4,4,4,4,4,4,3,4,4,5,5,5,5,45,10,54,3,3,4,3,3,3,2,2,2,2,2,2,2,68,66,64,62,60,59,58,56,56,56,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card01 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,108,108,109,108,110,109,109,108,80,101,94,94,95,10,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,23,17,19,19,3,1,1,1,1,1,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,1,2,2,2,1,1,0,0,0,0,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,2,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card10 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,42,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,36,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card11 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card20 = {0,0,0,0,0,0,0,0,0,0,0,0,19,0,11,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	card21 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row0 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,2,2,3,2,2,1,2,2,2,2,3,3,3,2,1,1,1,2,1,1,1,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,3,3,3,3,3,2,3,2,3,4,4,4,4,3,3,3,4,4,5,5,5,4,4,4,3,3,2,2,1,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,69,28,0,0,1,11,17,11,10,10,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row1 = {0,0,0,0,0,0,3,3,3,3,3,2,3,2,2,2,2,2,2,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,1,2,2,2,2,3,2,2,2,2,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,3,3,3,3,3,3,3,3,4,4,4,5,5,5,4,4,4,3,4,4,4,4,3,2,2,1,2,1,1,1,1,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,2,1,2,2,2,2,2,2,2,1,1,1,1,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,1,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row2 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row3 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row4 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row5 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
	row6 = {0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,54,94,92,92,91,89,87,85,82,81,79,80,78,88,65,64,27,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,5,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0},
}
local HOVT0, HOVDT = 1.9, 1 / 30
local function hovAt(key, t)
	local a = HOV[key]
	if not a then return 0 end
	local f = (t - HOVT0) / HOVDT
	if f < 0 or f > #a - 1 then return 0 end
	local i = math.floor(f)
	local u = f - i
	return (a[i + 1] * (1 - u) + a[math.min(i + 2, #a)] * u) * 0.01
end
local HOVB = { { "reset", 1.60, 1.88 }, { "close", 1.9333, 2.1 }, { "sfx", 2.1333, 2.2167 }, { "close", 10.2667, 10.6333 }, { "sfx", 10.65, 10.7167 } }
local function hbAt(k, t)
	local v, r = 0, 1 / 15
	for _, h in HOVB do
		if h[1] == k then
			v = math.max(v, math.clamp((t - h[2]) / r, 0, 1) * math.clamp((h[3] + r - t) / r, 0, 1))
		end
	end
	return v
end

-- ===== cleanup of a previous run =====
for _, n in { "AuraStage", "AuraMenu3D" } do local o = WS:FindFirstChild(n); if o then o:Destroy() end end
for _, g in pg:GetChildren() do if g.Name:sub(1, 4) == "Aura" then g:Destroy() end end

-- ===== camera model: rest camera CF0 looks slightly down; scene is placed in this camera frame =====
local CF0rot = CFrame.Angles(-PITCH, 0, 0)
local function dirC(px, py) return Vector3.new((px - 288) / F, -(py - 190) / F, -1) end
local Ac = dirC(287.5, 316) * DEPTH
local camPos0 = Vector3.new(0, DISC_Y, 0) - CF0rot:VectorToWorldSpace(Ac)
local CF0 = CFrame.new(camPos0) * CF0rot
local Pv = CF0 * (dirC(280, 274) * DEPTH) -- dolly pivot: the world point that stays at clip px (280,274)
local function camPosAt(s) return Pv + (camPos0 - Pv) / s end
local function floorHit(px, py)
	local d = CF0:VectorToWorldSpace(dirC(px, py))
	return camPos0 + d * ((0 - camPos0.Y) / d.Y)
end
local function planeHit(px, py, o, n)
	local d = CF0:VectorToWorldSpace(dirC(px, py))
	return camPos0 + d * ((o - camPos0):Dot(n) / d:Dot(n))
end

local stage = mk("Folder", WS, { Name = "AuraStage" })
local menu3d = mk("Folder", nil, { Name = "AuraMenu3D" }) -- parented to Workspace only while the menu is visible
local function part(parent, name, size, cf, col, mat, tr, shape)
	return mk("Part", parent, { Name = name, Size = size, CFrame = cf, Color = col, Material = mat or Enum.Material.SmoothPlastic, Transparency = tr or 0, Anchored = true, CanCollide = false, CanTouch = false, CanQuery = false, CastShadow = false, Shape = shape or Enum.PartType.Block, TopSurface = Enum.SurfaceType.Smooth, BottomSurface = Enum.SurfaceType.Smooth })
end

-- ===== lighting / floor / sky =====
task.spawn(function() pcall(function() game:GetService("ContentProvider"):PreloadAsync({ ASSET.floor, ASSET.mannequin, ASSET.visor, ASSET.crown, ASSET.cuffs, ASSET.harness, ASSET.openglyph }) end) end)
Lighting.ClockTime = 14
Lighting.Brightness = 2
Lighting.Ambient = Color3.fromRGB(98, 98, 98)
Lighting.OutdoorAmbient = Color3.fromRGB(98, 98, 98)
Lighting.EnvironmentDiffuseScale = 0.3
Lighting.EnvironmentSpecularScale = 0.2
Lighting.GlobalShadows = false
Lighting.FogColor = Color3.fromRGB(150, 175, 195)
Lighting.FogStart = 1200
Lighting.FogEnd = 6000
for _, o in Lighting:GetChildren() do if o:IsA("Sky") or o:IsA("Atmosphere") then o.Parent = nil end end
local bloom = mk("BloomEffect", Lighting, { Name = "AuraBloom", Intensity = 0.18, Size = 14, Threshold = 1.0 })
local base = WS:FindFirstChild("Baseplate")
if base then base.Transparency = 1; base.CanCollide = false; for _, o in base:GetChildren() do if o:IsA("Texture") or o:IsA("Decal") then o.Transparency = 1 end end end
local floor = part(stage, "AuraFloor", Vector3.new(16384, 1, 16384), CFrame.new(0, -0.5, 0), Color3.fromRGB(114, 127, 151))
mk("Texture", floor, { Name = "AuraFloor", Face = Enum.NormalId.Top, Texture = ASSET.floor, StudsPerTileU = 8, StudsPerTileV = 8 })
local spawn = WS:FindFirstChildOfClass("SpawnLocation")
if spawn then spawn.Transparency = 1; for _, o in spawn:GetChildren() do if o:IsA("Decal") then o.Transparency = 1 end end end

local SKY_ROWS = { 0, 60, 120, 170, 183 }
local SKY_A = { { 40, 141, 213 }, { 82, 174, 220 }, { 136, 196, 220 }, { 177, 210, 219 }, { 184, 213, 219 } }
local SKY_B = { { 88, 175, 219 }, { 118, 193, 217 }, { 153, 203, 221 }, { 176, 210, 219 }, { 185, 210, 221 } }
local WALL_D, WALL_TOP, WALL_BOT = 50, -250, 183
local wall = part(stage, "SkyWall", Vector3.new(500, (WALL_BOT - WALL_TOP) * WALL_D / F, 0.2), CFrame.new(), Color3.new(1, 1, 1), Enum.Material.SmoothPlastic, 1)
local wallY = (190 - (WALL_TOP + WALL_BOT) / 2) * WALL_D / F
local skyGui = mk("SurfaceGui", pg, { Name = "AuraSky", Adornee = wall, Face = Enum.NormalId.Back, SizingMode = Enum.SurfaceGuiSizingMode.FixedSize, CanvasSize = Vector2.new(4, 766), LightInfluence = 0, AlwaysOnTop = false, ResetOnSpawn = false })
local skyFrame = gui(skyGui, "Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 0, BackgroundColor3 = Color3.new(1, 1, 1) })
local skyGrad = mk("UIGradient", skyFrame, { Rotation = 90 })
local function setSky(u)
	local kp = { ColorSequenceKeypoint.new(0, Color3.fromRGB(unpack(SKY_A[1]))) }
	local pts = {}
	for i, row in SKY_ROWS do
		local a, b = SKY_A[i], SKY_B[i]
		local col = Color3.fromRGB(math.round(a[1] + (b[1] - a[1]) * u), math.round(a[2] + (b[2] - a[2]) * u), math.round(a[3] + (b[3] - a[3]) * u))
		local pos = (row - WALL_TOP) / (WALL_BOT - WALL_TOP)
		pts[#pts + 1] = ColorSequenceKeypoint.new(math.min(pos, 1), col)
	end
	kp = { ColorSequenceKeypoint.new(0, pts[1].Value) }
	for _, p in pts do kp[#kp + 1] = p end
	skyGrad.Color = ColorSequence.new(kp)
end

-- fake sun-less blob shadow, shown only while the menu is closed (as in the clip)
do
	local c = floorHit(190, 290)
	local d = (camPos0 - c).Magnitude
	local w = 137 * d / F
	local sh = part(stage, "ClosedShadow", Vector3.new(0.02, w * 0.8, w), CFrame.new(c.X, 0.02, c.Z) * CFrame.Angles(0, 0, math.pi / 2), Color3.fromRGB(34, 46, 92), Enum.Material.SmoothPlastic, 0.12, Enum.PartType.Cylinder)
end

-- ===== turntable (camera-frame, tilted so the ellipse reads like the clip) =====
local TT = CF0 * CFrame.new(Ac) * CFrame.Angles(-TAU, 0, 0)
local function cyl(name, R, th, y, col, mat, tr)
	return part(menu3d, name, Vector3.new(th, R * 2, R * 2), TT * CFrame.new(0, y, 0) * CFrame.Angles(0, 0, math.pi / 2), col, mat, tr, Enum.PartType.Cylinder)
end
cyl("RimBody", 2.57, 0.08, -0.04, Color3.fromRGB(78, 88, 100), Enum.Material.SmoothPlastic)
cyl("TickBand", 2.40, 0.05, 0.0, Color3.fromRGB(24, 32, 42), Enum.Material.SmoothPlastic)
for i = 0, 95 do
	local a = i / 96 * math.pi * 2
	part(menu3d, "Tick", Vector3.new(0.1, 0.03, 0.035), TT * CFrame.new(2.32 * math.cos(a), 0.035, 2.32 * math.sin(a)) * CFrame.Angles(0, -a, 0), Color3.fromRGB(223, 233, 241), Enum.Material.Neon, 0.4)
end
cyl("DiscRing", 2.07, 0.03, 0.035, Color3.fromRGB(190, 205, 218), Enum.Material.SmoothPlastic, 0.1)
cyl("Disc", 2.04, 0.04, 0.045, Color3.fromRGB(19, 27, 44), Enum.Material.SmoothPlastic)
do -- bright front arc (glow tube): tapered segments over the near half of the rim
	local N = 44
	for i = 0, N - 1 do
		local a = (i + 0.5) / N * math.pi
		local w = 0.05 + 0.08 * math.sin(a) ^ 2
		local len = 2.57 * math.pi / N * 1.12
		local cf = TT * CFrame.new(2.49 * math.cos(a), 0.03, 2.49 * math.sin(a)) * CFrame.Angles(0, -a, 0)
		part(menu3d, "GlowArc", Vector3.new(w, 0.07, len), cf, Color3.new(1, 1, 1), Enum.Material.Neon, 0)
	end
end
do -- four dashes on the disc, placed by projecting the clip pixels onto the turntable plane
	local o, n = TT.Position, TT.UpVector
	for _, d in { { 226.5, 330, 13, 1.8 }, { 346.5, 330, 13, 1.8 }, { 237, 302, 10, 1.6 }, { 336, 302, 10, 1.6 } } do
		local p = planeHit(d[1], d[2], o + n * 0.07, n)
		part(menu3d, "Dash", Vector3.new(d[3] * DEPTH / F, 0.01, d[4] * DEPTH / F * 1.6), TT.Rotation + p, Color3.fromRGB(233, 240, 246), Enum.Material.Neon, 0.1)
	end
end
for _, s in { { 181.5, 37 }, { 391.5, 39 } } do -- plinth slabs on the floor
	local p = floorHit(s[1], 352.5)
	local w = s[2] * (camPos0 - p).Magnitude / F
	part(menu3d, "Plinth", Vector3.new(w, 0.1, 0.6), CFrame.new(p.X, 0.05, p.Z), Color3.fromRGB(13, 20, 27))
end
for _, bx in { 210, 361 } do -- glass beams: three stacked segments fade in from the top
	for _, seg in { { 120, 175, 0.85 }, { 175, 235, 0.5 }, { 235, 335, 0.15 } } do
		local cy = (190 - (seg[1] + seg[2]) / 2) / F * DEPTH
		part(menu3d, "Beam", Vector3.new(0.03, (seg[2] - seg[1]) / F * DEPTH, 0.03), CF0 * CFrame.new((bx - 288) / F * DEPTH, cy, -DEPTH), Color3.fromRGB(230, 245, 255), Enum.Material.Neon, seg[3])
	end
end

-- ===== avatar: the player's own look (HumanoidDescription -> R15 rig), plus overlay items for the three clip states =====
local avatar = { parts = {} }
do
	local hd, src = nil, "player"
	local ok, res = pcall(function() return Players:GetHumanoidDescriptionFromUserId(player.UserId) end)
	if ok and res then hd = res else hd, src = Instance.new("HumanoidDescription"), "fallback" end
	local ok2, rig = pcall(function() return Players:CreateHumanoidModelFromDescription(hd, Enum.HumanoidRigType.R15) end)
	if not ok2 or not rig then
		src = "fallback"
		rig = Players:CreateHumanoidModelFromDescription(Instance.new("HumanoidDescription"), Enum.HumanoidRigType.R15)
	end
	script:SetAttribute("AvatarSource", src)
	rig.Name = "AuraAvatar"
	local hum = rig:FindFirstChildOfClass("Humanoid")
	if hum then hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None; hum.EvaluateStateMachine = false end
	rig.Parent = stage
	for _, d in rig:GetDescendants() do
		if d:IsA("BasePart") then d.Anchored = true; d.CanCollide = false; d.CanQuery = false; d.CastShadow = false end
	end
	rig:PivotTo(CFrame.new(0, 60, 0) * CFrame.Angles(0, math.pi, 0))
	local function stand(scaleToHeight)
		local bb, bs = rig:GetBoundingBox()
		if scaleToHeight then rig:ScaleTo(rig:GetScale() * scaleToHeight / bs.Y); bb, bs = rig:GetBoundingBox() end
		rig:PivotTo(rig:GetPivot() + Vector3.new(-bb.Position.X, (DISC_Y - 0.05) - (bb.Position.Y - bs.Y / 2), -bb.Position.Z))
	end
	stand(nil)
	avatar.rig = rig
	local function P(name, size, cf, col, mat, tr, shape)
		local p = part(rig, name, size, cf, col, mat, tr, shape)
		avatar.parts[name] = p
		return p
	end
	local head, ut = rig.Head, rig.UpperTorso
	avatar.skin = head.Color
	for _, side in { "Left", "Right" } do
		local pos = rig[side .. "Foot"].Position
		P(side .. "ShoeBox", Vector3.new(0.6, 0.5, 0.42), CFrame.new(pos.X, pos.Y + 0.3, pos.Z + 0.38), Color3.fromRGB(245, 248, 251), Enum.Material.SmoothPlastic, 1)
		P(side .. "ShoeGlow", Vector3.new(0.85, 0.06, 0.75), CFrame.new(pos.X, pos.Y + 0.66, pos.Z + 0.3), Color3.new(1, 1, 1), Enum.Material.Neon, 1)
	end
	P("HarnessL", Vector3.new(0.1, 1.35, 0.05), ut.CFrame * CFrame.new(-0.62, -0.05, -0.62) * CFrame.Angles(0, 0, math.rad(-7)), Color3.new(1, 1, 1), Enum.Material.Neon, 1)
	P("HarnessR", Vector3.new(0.1, 1.35, 0.05), ut.CFrame * CFrame.new(0.62, -0.05, -0.62) * CFrame.Angles(0, 0, math.rad(7)), Color3.new(1, 1, 1), Enum.Material.Neon, 1)
	P("HarnessBar", Vector3.new(1.45, 0.17, 0.06), ut.CFrame * CFrame.new(0, 0.12, -0.62), Color3.fromRGB(246, 249, 252), Enum.Material.Neon, 1)
	P("HarnessDot", Vector3.new(0.14, 0.14, 0.07), ut.CFrame * CFrame.new(0, 0.12, -0.64), Color3.fromRGB(20, 22, 26), Enum.Material.SmoothPlastic, 1)
	P("Visor", Vector3.new(1.3, 0.2, 0.06), head.CFrame * CFrame.new(0, 0.1, -0.68), Color3.fromRGB(240, 246, 250), Enum.Material.Neon, 1)
	P("Crown", Vector3.new(0.05, 1.5, 1.5), head.CFrame * CFrame.new(0, 0.95, 0) * CFrame.Angles(0, 0, math.pi / 2), Color3.fromRGB(240, 246, 250), Enum.Material.Neon, 1, Enum.PartType.Cylinder)
	stand(4.95) -- clip avatar: 212 px tall at depth 6.5 = 4.95 studs (head top at the name plate's lower edge)
end
local outfit = { cuffs = false, head = nil, harness = false, visor = false, crown = false }
local outfitKey = ""
local function applyOutfit()
	local o, key = outfit, nil
	key = table.concat({ tostring(o.cuffs), tostring(o.head), tostring(o.harness), tostring(o.visor), tostring(o.crown) }, "|")
	if key == outfitKey then return end
	outfitKey = key
	local p = avatar.parts
	for _, s in { "Left", "Right" } do
		p[s .. "ShoeBox"].Transparency = o.cuffs and 0 or 1
		p[s .. "ShoeGlow"].Transparency = o.cuffs and 0.05 or 1
	end
	for _, n in { "HarnessL", "HarnessR", "HarnessBar", "HarnessDot" } do p[n].Transparency = o.harness and 0 or 1 end
	p.Visor.Transparency = o.visor and 0 or 1
	p.Crown.Transparency = o.crown and 0.05 or 1
	avatar.rig.Head.Color = o.head or avatar.skin
end

-- ===== static 3D mounts for the SurfaceGui panels =====
local function mount(name, c, yawDeg, wS, hS)
	local p = part(menu3d, name, Vector3.new(wS, hS, 0.05), CF0 * CFrame.new(c[1], c[2], c[3]) * CFrame.Angles(0, math.rad(yawDeg), 0), Color3.fromRGB(0, 10, 18), Enum.Material.SmoothPlastic, 0.99)
	p.CanQuery = true -- SurfaceGui mouse input is picked with a ray against the mount part
	return p
end
local function surf(p, name, k, wD, hD)
	return mk("SurfaceGui", pg, { Name = name, Adornee = p, Face = Enum.NormalId.Back, SizingMode = Enum.SurfaceGuiSizingMode.FixedSize, CanvasSize = Vector2.new(wD * k, hD * k), LightInfluence = 0, AlwaysOnTop = false, ResetOnSpawn = false, Enabled = false })
end
local partL = mount("PanelLeft", { -4.352, -0.3716, -6.454 }, 9.553, 360 / 664 * 5.4, 5.4)
local partR = mount("PanelRight", { 4.196, -0.3567, -6.496 }, -10.493, 480 / 670 * 5.449, 5.449)
local partT = mount("TopBar", { -0.054, 2.587, -5.399 }, -0.255, 9.76, 0.428)
local partN = mount("NamePlate", { -0.0385, 2.153, -DEPTH }, 0, 113.3 / F * DEPTH, 19.5 / F * DEPTH)
local KP = 2
local sgL, sgR = surf(partL, "AuraPanelLeft", KP, 360, 664), surf(partR, "AuraPanelRight", KP, 480, 670)
local sgT, sgN = surf(partT, "AuraTopBar", KP, 1140, 50), surf(partN, "AuraNamePlate", 6, 113.3, 19.5)

-- ===== panel content (design units; canvas = design x KP) =====
local cK = Ctx(KP)
local function glass(parent, w, h, r, stops)
	local f = cK.fr(parent, 0, 0, w, h, Color3.new(1, 1, 1), r)
	mk("UIGradient", f, { Rotation = 90, Color = ColorSequence.new(stops) })
	cK.stroke(f, Color3.fromRGB(150, 175, 200), 1, 0.9)
	return f
end
local ui = { rows = {}, pills = {}, cards = {} }
local function setOl(o, v) o.Transparency = 1 - math.clamp(v, 0, 1) end
local function hitBtn(parent, z)
	return gui(parent, "TextButton", { Size = UDim2.fromScale(1, 1), Text = "", ZIndex = z or 6, Selectable = false })
end

-- left panel
local rootL = glass(sgL, 360, 664, 14, { ColorSequenceKeypoint.new(0, C("#000c15")), ColorSequenceKeypoint.new(.45, C("#000f17")), ColorSequenceKeypoint.new(.88, C("#00080f")), ColorSequenceKeypoint.new(1, C("#00030b")) })
cK.trk(rootL, "AURA / IDENTITY", 21, 22, 7.5, "m", C("#9aa6b0"), .75, 10)
cK.txt(rootL, "Make it yours.", 21, 54, 320, 36, 25.8, "s7", C("#f6fafd"))
cK.txt(rootL, "A new expression of you.", 21, 102, 300, 16, 12, "s5", C("#76818c"))
cK.fr(rootL, 21, 143, 318, 1, C("#0d1c26"))
cK.trk(rootL, "01" .. DASH .. "BODY INDEX", 21, 158, 5.9, "m", C("#7a8893"), .2, 8)
cK.fr(rootL, 21, 594, 318, 1, C("#0d1c26"))
cK.trk(rootL, "LOCAL SESSION   /   NO PURCHASES", 21, 608, 5, "m", C("#667682"), .2, 7)
local restore = cK.fr(rootL, 21, 628, 321, 25, C("#00101a"), 7)
cK.stroke(restore, C("#0d1c26"), 1)
cK.txt(restore, "Restore original", 0, 0, 321, 25, 10.2, "s4", C("#8b98a3"), AC)
ui.restore = hitBtn(restore)
for i, c in CATS do
	local r = cK.fr(rootL, 18, 186 + 55.7 * (i - 1), 326, 46, C("#00111a"), 9)
	cK.stroke(r, C("#0d1c26"), 1)
	cK.trk(r, "0" .. i, 13, 17, 9, "m", C("#7b8b97"), .1, 12)
	cK.txt(r, c.n, 50, 5, 230, 20, 15.3, "s6", C("#cfd7df"))
	cK.trk(r, c.s, 50, 28, 5.4, "m", C("#74828d"), .2, 8)
	cK.txt(r, "+", 293, 11, 14, 16, 13, "s4", C("#8a95a3"))
	local bar = cK.fr(r, -1, 8, 2, 31, C("#c4d2d9"), nil, { BackgroundTransparency = 1 })
	local ol = cK.fr(r, 0, 0, 326, 46, nil, 9)
	local st = cK.stroke(ol, C("#bed0d7"), 1, 1)
	ui.rows[i] = { frame = r, bar = bar, ol = st, hit = hitBtn(r) }
end

-- right panel
local rootR = glass(sgR, 480, 670, 14, { ColorSequenceKeypoint.new(0, C("#000c15")), ColorSequenceKeypoint.new(.45, C("#000f17")), ColorSequenceKeypoint.new(.88, C("#00080f")), ColorSequenceKeypoint.new(1, C("#00030b")) })
cK.trk(rootR, "02" .. DASH .. "CURATED SELECTION", 20, 19, 5.5, "m", C("#8d9aa5"), .2, 7)
cK.trk(rootR, "LIVE / TRY ON", 462, 57, 5.5, "m", C("#8d9aa5"), .2, 7, "r")
local rTitle = cK.txt(rootR, "Head", 19, 44, 360, 34, 24, "s7", C("#f0f2f9"))
cK.txt(rootR, "Small collection. Infinite possibility.", 19, 92, 360, 12, 8.6, "s5", C("#76818c"))
cK.fr(rootR, 19, 163, 441, 1, C("#0d1c26"))
local rFoot = cK.txt(rootR, "", 19, 636, 440, 14, 9, "s4", C("#778590"))
for i = 1, 4 do
	local p = cK.fr(rootR, 19 + 109.7 * (i - 1), 124, 104, 31, C("#001219"), 8)
	cK.stroke(p, C("#0e1c26"), 1)
	local lab = cK.txt(p, "", 0, 0, 104, 31, 10, "s5", C("#a9b3bd"), AC)
	local ol = cK.fr(p, 0, 0, 104, 31, nil, 8)
	ui.pills[i] = { frame = p, label = lab, ol = cK.stroke(ol, C("#aabec8"), 1.5, 1), hit = hitBtn(p) }
end
for r = 0, 2 do
	for c = 0, 1 do
		local f = cK.fr(rootR, 19 + 227 * c, 184 + 147 * r, 216, 136, C("#011019"), 10)
		cK.stroke(f, C("#0e1e28"), 1)
		local body = cK.fr(f, 0, 0, 216, 136)
		local ol = cK.fr(f, 0, 0, 216, 136, nil, 10)
		ui.cards[#ui.cards + 1] = { frame = f, body = body, ol = cK.stroke(ol, C("#b9c8d2"), 1.5, 1), hit = hitBtn(f), key = "card" .. r .. c }
	end
end
local ICON_POS = { visor = { 68, 41.5, 72.5 }, crown = { 74, 45, 64 }, cuffs = { 72, 41, 63 }, harness = { 78, 43.5, 51.5 } } -- left, centre y, width
local function fillCard(card, it, idx)
	card.body:ClearAllChildren()
	local b = card.body
	cK.trk(b, it.live and "LIVE" or "CONCEPT", 11, 7, 5, "m", C("#6c7d89"), .2, 7)
	cK.fr(b, 199, 9, 4, 4, C("#e9eef3"), 2)
	if it.live then
		if it.ic:sub(1, 3) == "sw:" then
			local r, g, bl = it.ic:sub(4):match("(%d+),(%d+),(%d+)")
			local sw = cK.fr(b, 87, 21, 40, 43, Color3.fromRGB(tonumber(r), tonumber(g), tonumber(bl)), 13)
			cK.stroke(sw, Color3.new(1, 1, 1), 1.5, 0.25)
		else
			local p = ICON_POS[it.ic]
			local h = p[3] * ASSET.aspect[it.ic]
			gui(b, "ImageLabel", { Position = UDim2.fromOffset(p[1] * KP, (p[2] - h / 2) * KP), Size = UDim2.fromOffset(p[3] * KP, h * KP), Image = ASSET[it.ic], ScaleType = Enum.ScaleType.Fit })
		end
	else
		local ring = cK.fr(b, 68, -1, 76, 76, nil, 38)
		cK.stroke(ring, C("#284655"), 1, 0.75)
		cK.trk(b, string.format("%02d", idx), 21, 52, 5, "m", C("#5b6c78"), .15, 7)
		gui(b, "ImageLabel", { Position = UDim2.fromOffset(93.5 * KP, 21 * KP), Size = UDim2.fromOffset(25 * KP, 32 * KP), Image = ASSET.mannequin, ScaleType = Enum.ScaleType.Fit })
	end
	cK.fr(b, 11, 86, 194, 1, C("#283c4b"), nil, { BackgroundTransparency = 0.55 })
	cK.txt(b, it.n, 11, it.live and 86 or 89, 195, 16, 11, "s6", C("#c9d2dc"))
	cK.trk(b, it.sub, 11, it.live and 108 or 111, 4.6, "m", C("#5b6c78"), .2, 6)
end

-- top bar + name plate
do
	local f = glass(sgT, 1140, 50, 13, { ColorSequenceKeypoint.new(0, C("#000d19")), ColorSequenceKeypoint.new(1, C("#000a14")) })
	cK.trk(f, "AURA", 22, 12, 19, "s7", C("#f5fbff"), .28, 26)
	cK.trk(f, "IDENTITY LAB / 01", 203, 19, 9, "m", C("#7f93a4"), .3, 12)
	cK.fr(f, 1000, 22, 6, 6, C("#cfd9e2"), 3)
	cK.trk(f, "AVATAR LINKED", 1013, 19, 8.5, "m", C("#8fa2b1"), .22, 12)
	local c6 = Ctx(6)
	local pl = c6.fr(sgN, 0, 0, 113.3, 19.5, Color3.new(1, 1, 1), 4)
	mk("UIGradient", pl, { Rotation = 90, Color = ColorSequence.new(C("#00101a"), C("#000a13")) })
	c6.txt(pl, "Noosts", 0, 3, 113.3, 8, 6.5, "s7", C("#e4eaf0"), AC)
	c6.trk(pl, "SYS AVATAR / AURA PREVIEW", 56.65, 11.5, 3.3, "m", C("#8a9aa6"), .18, 5, "c")
end

-- ===== 2D layer: bottom bar + open-menu icon (fixed to the screen, laid out in clip px) =====
local hudGui = mk("ScreenGui", pg, { Name = "AuraHud", ResetOnSpawn = false, IgnoreGuiInset = true, DisplayOrder = 5, ZIndexBehavior = Enum.ZIndexBehavior.Sibling })
local hK = 4
local c4 = Ctx(hK)
local hudRoot = gui(hudGui, "Frame", { Name = "Layout", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 0), Size = UDim2.fromOffset(576 * hK, 392 * hK) })
local hudScale = mk("UIScale", hudRoot, {})
local pxPerUnit = 1
local function updScale()
	local vh = cam.ViewportSize.Y
	pxPerUnit = vh / 390
	hudScale.Scale = pxPerUnit / hK
	hudRoot.Position = UDim2.new(0.5, 0, 0, vh / 2 - 190 * pxPerUnit) -- clip row 190 is the camera centre
end
local bar = gui(hudRoot, "Frame", { Name = "BottomBar", Size = UDim2.fromScale(1, 1), Visible = false })
local BTN = { { "<", 192, 17, "b0" }, { ">", 230, 13, "b1" }, { "Reset view", 250, 39, "reset" }, { "Close (ESC)", 296.3, 46, "close" }, { "SFX ON", 350, 29, "sfx" } }
local hb = {}
local TXT_IDLE, TXT_HOT = Color3.fromRGB(136, 151, 164), Color3.fromRGB(181, 196, 209)
c4.txt(bar, "PREV", 211, 368.3, 14, 12.4, 4.2, "s4", Color3.fromRGB(136, 151, 164), AC, { TextTransparency = 0.65 })
for _, b in BTN do
	local f = c4.fr(bar, b[2], 368.3, b[3], 12.4, Color3.fromRGB(8, 16, 26), 3, { BackgroundTransparency = 0.4 })
	local sk = c4.stroke(f, Color3.fromRGB(120, 135, 150), 0.4, 0.65)
	local ov = c4.fr(f, 0, 0, b[3], 12.4, Color3.fromRGB(8, 16, 26), 3, { BackgroundTransparency = 1 })
	local osk = c4.stroke(ov, Color3.fromRGB(170, 185, 200), 0.4, 1)
	local lbl = c4.txt(f, b[1], 0, 0, b[3], 12.4, 4.2, "s4", TXT_IDLE, AC)
	local hit = gui(bar, "TextButton", { Name = "Hit_" .. b[4], Text = "", ZIndex = 5, Selectable = true })
	hb[b[4]] = { frame = f, ov = ov, osk = osk, lbl = lbl, hit = hit, x = b[2], w = b[3] }
end
local function layoutHits() -- invisible tap targets: at least 44 screen px tall/wide, never overlapping a neighbour
	local order = { "b0", "b1", "reset", "close", "sfx" }
	local minU = 44 / pxPerUnit
	for i, n in order do
		local b = hb[n]
		local x0, x1 = b.x, b.x + b.w
		local cx = (x0 + x1) / 2
		local lo = i > 1 and (hb[order[i - 1]].x + hb[order[i - 1]].w + x0) / 2 or -1e9
		local hi = i < #order and (x1 + hb[order[i + 1]].x) / 2 or 1e9
		local w = math.max(x1 - x0, minU)
		local l, r = math.max(cx - w / 2, lo), math.min(cx + w / 2, hi)
		local h = math.max(12.4, minU)
		b.hit.Position = UDim2.fromOffset(l * hK, (374.5 - h / 2) * hK)
		b.hit.Size = UDim2.fromOffset((r - l) * hK, h * hK)
	end
end
-- open-menu icon (shown only while the menu is closed)
local openIcon = gui(hudRoot, "Frame", { Name = "OpenMenu", Size = UDim2.fromScale(1, 1) })
do
	local ring = c4.fr(openIcon, 276.4, 363.6, 19.8, 20.2, nil, 5)
	c4.stroke(ring, Color3.fromRGB(150, 160, 185), 1.4, 0.5)
	local sq = c4.fr(openIcon, 278.4, 366.0, 15.6, 15.6, Color3.fromRGB(4, 10, 16), 3.5)
	c4.stroke(sq, Color3.fromRGB(30, 40, 52), 0.5, 0.2)
	gui(sq, "ImageLabel", { Position = UDim2.fromOffset(3.2 * hK, 3.2 * hK), Size = UDim2.fromOffset(9.2 * hK, 9.2 * hK), Image = ASSET.openglyph, ScaleType = Enum.ScaleType.Fit })
	ui.openHit = gui(openIcon, "TextButton", { Name = "OpenHit", Position = UDim2.fromOffset(270 * hK, 358 * hK), Size = UDim2.fromOffset(34 * hK, 32 * hK), Text = "", ZIndex = 5, Selectable = true })
end
updScale(); layoutHits()
cam:GetPropertyChangedSignal("ViewportSize"):Connect(function() updScale(); layoutHits() end)

-- ===== state =====
local S = { cat = 1, tab = 1, sel = nil, foot = CATS[1].foot }
local live = { phase = "closed", t0 = 0, sfx = true }
local T0 = os.clock()
local hv, tg = {}, {}
local function now() return os.clock() end
local function clipTime()
	local fz = script:GetAttribute("FreezeClip")
	if type(fz) == "number" then return fz end
	if script:GetAttribute("Autoplay") then return (os.clock() - T0) % 12 end
	return nil
end
local builtKey, shown = "", nil
local function tabList(c, tb)
	local C0 = CATS[c]
	local m = C0.tabMap[tb]
	if m then return m end
	local l = {}
	for i = 1, #C0.cards do l[i] = i end
	return l
end
local function rebuild(c, tb, foot)
	local key = c .. "|" .. tb .. "|" .. foot
	if key == builtKey then return end
	builtKey = key
	local C0 = CATS[c]
	rTitle.Text = C0.n
	rFoot.Text = foot
	for i, p in ui.pills do
		p.frame.Visible = i <= #C0.tabs
		if i <= #C0.tabs then p.label.Text = C0.tabs[i] end
	end
	local list = tabList(c, tb)
	for s, card in ui.cards do
		local idx = list[s]
		card.frame.Visible = idx ~= nil
		card.item = idx and C0.cards[idx] or nil
		card.slot = s
		if idx then fillCard(card, C0.cards[idx], idx) end
	end
end

-- ===== live interaction =====
local function openMenu() if live.phase == "closed" then live.phase = "opening"; live.t0 = now() end end
local function closeMenu() if live.phase == "open" or live.phase == "opening" then live.phase = "closing"; live.t0 = now() end end
local function selectCat(i)
	S.cat, S.tab, S.sel = i, 1, nil
	S.foot = CATS[i].foot
	if i == 4 then outfit.cuffs = true end
	if i == 6 then outfit.head = Color3.fromRGB(240, 244, 248); outfit.harness = true end
end
local function selectTab(i)
	if i > #CATS[S.cat].tabs then return end
	S.tab, S.sel = i, nil
	S.foot = CATS[S.cat].foot
end
local function selectCard(slot)
	local card = ui.cards[slot]
	local it = card and card.item
	if not it then return end
	S.sel = slot
	if it.live then
		S.foot = it.n .. " / equipped in preview"
		if it.ic == "visor" then outfit.visor = not outfit.visor
		elseif it.ic == "crown" then outfit.crown = not outfit.crown
		elseif it.ic == "cuffs" then outfit.cuffs = true
		elseif it.ic == "harness" then outfit.harness = true
		elseif it.n == "Porcelain" then outfit.head = Color3.fromRGB(240, 244, 248)
		elseif it.n == "Slate" then outfit.head = Color3.fromRGB(136, 158, 167) end
	else
		S.foot = "Concept selected / " .. it.n .. DASH .. "preview only"
	end
end
local function restoreOriginal()
	outfit.cuffs, outfit.head, outfit.harness, outfit.visor, outfit.crown = false, nil, false, false, false
	S.sel = nil
end
local function bindHover(btn, key)
	btn.MouseEnter:Connect(function() tg[key] = 1 end)
	btn.MouseLeave:Connect(function() tg[key] = 0 end)
end
for i, r in ui.rows do bindHover(r.hit, "row" .. i); r.hit.Activated:Connect(function() selectCat(i) end) end
for i, p in ui.pills do bindHover(p.hit, "pill" .. i); p.hit.Activated:Connect(function() selectTab(i) end) end
for s, c in ui.cards do bindHover(c.hit, "card" .. s); c.hit.Activated:Connect(function() selectCard(s) end) end
ui.restore.Activated:Connect(restoreOriginal)
for n, b in hb do bindHover(b.hit, "btn" .. n) end
hb.b0.hit.Activated:Connect(function() selectCat((S.cat - 2) % #CATS + 1) end)
hb.b1.hit.Activated:Connect(function() selectCat(S.cat % #CATS + 1) end)
hb.reset.hit.Activated:Connect(function() if live.phase == "open" then live.phase = "opening"; live.t0 = now() end end)
hb.close.hit.Activated:Connect(closeMenu)
hb.sfx.hit.Activated:Connect(function() live.sfx = not live.sfx; hb.sfx.lbl.Text = live.sfx and "SFX ON" or "SFX OFF" end)
ui.openHit.Activated:Connect(openMenu)
local gpSlot = 1
UIS.InputBegan:Connect(function(io, gp)
	local k = io.KeyCode
	if k == Enum.KeyCode.Escape or k == Enum.KeyCode.ButtonB then closeMenu()
	elseif live.phase == "closed" and (k == Enum.KeyCode.ButtonY or k == Enum.KeyCode.ButtonX or k == Enum.KeyCode.Return) then openMenu()
	elseif live.phase == "open" then
		if k == Enum.KeyCode.DPadUp then selectCat((S.cat - 2) % #CATS + 1)
		elseif k == Enum.KeyCode.DPadDown then selectCat(S.cat % #CATS + 1)
		elseif k == Enum.KeyCode.ButtonL1 then selectTab(math.max(1, S.tab - 1))
		elseif k == Enum.KeyCode.ButtonR1 then selectTab(math.min(#CATS[S.cat].tabs, S.tab + 1))
		elseif k == Enum.KeyCode.DPadLeft or k == Enum.KeyCode.DPadRight then gpSlot = math.clamp(gpSlot + (k == Enum.KeyCode.DPadRight and 1 or -1), 1, #tabList(S.cat, S.tab))
		elseif k == Enum.KeyCode.ButtonA then selectCard(gpSlot) end
	end
	if io.UserInputType == Enum.UserInputType.Gamepad1 and not GuiService.SelectedObject and (live.phase == "open" or live.phase == "closed") then
		GuiService.SelectedObject = live.phase == "open" and hb.close.hit or ui.openHit
	end
end)

-- ===== one clock drives everything =====
pcall(function() game:GetService("StarterGui"):SetCoreGuiEnabled(Enum.CoreGuiType.All, false) end)
local lastVis, lastU = nil, -1
local function frame(dt)
	cam.CameraType = Enum.CameraType.Scriptable
	cam.FieldOfView = 70
	local t = clipTime()
	local scale, vis, c, tb, foot
	if t then
		scale, vis = scaleAt(t), t >= MENU_ON and t < MENU_OFF
		c = tcat(t); tb = ttab(t, c); foot = tfoot(t, c)
		local a = tav(t)
		outfit.cuffs = a ~= "base"; outfit.head = a == "full" and Color3.fromRGB(240, 244, 248) or nil; outfit.harness = a == "full"
		outfit.visor, outfit.crown = false, false
	else
		local e = now() - live.t0
		if live.phase == "closed" then scale, vis = S0, false
		elseif live.phase == "opening" then
			local ct = 1.5667 + e
			scale, vis = scaleAt(ct), ct >= MENU_ON
			if ct >= 2.0333 then live.phase = "open" end
		elseif live.phase == "open" then scale, vis = 1, true
		else
			local ct = 10.4667 + e
			scale, vis = scaleAt(ct), ct < MENU_OFF
			if ct >= MENU_OFF then live.phase = "closed"; scale, vis = S0, false end
		end
		c, tb, foot = S.cat, S.tab, S.foot
	end
	-- camera dolly (pivot keeps clip px (280,274) fixed), sky tint follows the dolly
	cam.CFrame = CFrame.new(camPosAt(scale)) * CF0rot
	wall.CFrame = cam.CFrame * CFrame.new(0, wallY, -WALL_D)
	local u = math.clamp((scale - S0) / (1 - S0), 0, 1)
	if math.abs(u - lastU) > 0.0005 then lastU = u; setSky(u) end
	applyOutfit()
	if vis ~= lastVis then
		lastVis = vis
		menu3d.Parent = vis and WS or nil
		for _, g in { sgL, sgR, sgT, sgN } do g.Enabled = vis end
		bar.Visible = vis
		openIcon.Visible = not vis
		stage.ClosedShadow.Transparency = vis and 1 or 0.12
		if not vis then GuiService.SelectedObject = nil end
	end
	if not vis then return end
	rebuild(c, tb, foot)
	-- outlines: clip mode reads the measured series, live mode tweens 0.07 s in / 0.1 s out
	local function hov(key, series)
		if t then return hovAt(series, t) end
		local cur, tgt = hv[key] or 0, tg[key] or 0
		cur = tgt > cur and math.min(tgt, cur + dt / 0.07) or math.max(tgt, cur - dt / 0.1)
		hv[key] = cur
		return cur
	end
	for i, r in ui.rows do
		r.bar.BackgroundTransparency = i == c and 0 or 1
		setOl(r.ol, i == c and 0.18 or hov("row" .. i, "row" .. (i - 1)) * 0.9)
	end
	for i, p in ui.pills do
		if p.frame.Visible then setOl(p.ol, hov("pill" .. i, "pill" .. (i - 1)) + ((not t and i == tb) and 0.6 or 0)) end
	end
	for s, cd in ui.cards do
		if cd.frame.Visible then
			setOl(cd.ol, math.max(hov("card" .. s, cd.key), (not t and S.sel == s) and 1 or 0))
		end
	end
	for n, b in hb do
		local h = t and hbAt(n, t) or hov("btn" .. n, "none")
		b.ov.BackgroundTransparency = 1 - 0.9 * h
		b.osk.Transparency = 1 - 0.6 * h
		b.lbl.TextColor3 = TXT_IDLE:Lerp(TXT_HOT, h)
	end
end
RunService:BindToRenderStep("AuraMenu", Enum.RenderPriority.Camera.Value + 1, frame)
player.CharacterAdded:Connect(function(ch) task.defer(function() ch:Destroy() end) end)
if player.Character then player.Character:Destroy() end
if script:GetAttribute("AutoOpen") ~= false and not clipTime() then
	task.delay(1.5, function() if live.phase == "closed" then openMenu() end end)
end
