-- Dumps every effect layer in a .rbxm: emitters, beams, trails, lights, mesh motion parts, with attributes.
local fs = require("@lune/fs")
local roblox = require("@lune/roblox")
local process = require("@lune/process")

local path, out = process.args[1], process.args[2]
local roots = roblox.deserializeModel(fs.readFile(path))
local lines = {}
local function emit(s) table.insert(lines, s) end

local function f(v)
	local t = typeof(v)
	if t == "number" then return string.format("%.3g", v)
	elseif t == "NumberRange" then return f(v.Min) .. (v.Min ~= v.Max and ("~" .. f(v.Max)) or "")
	elseif t == "NumberSequence" then
		local k = {}
		for _, p in v.Keypoints do table.insert(k, f(p.Time) .. ":" .. f(p.Value) .. (p.Envelope ~= 0 and ("±" .. f(p.Envelope)) or "")) end
		return "[" .. table.concat(k, " ") .. "]"
	elseif t == "ColorSequence" then
		local k = {}
		for _, p in v.Keypoints do table.insert(k, f(p.Time) .. ":#" .. p.Value:ToHex()) end
		return "[" .. table.concat(k, " ") .. "]"
	elseif t == "Color3" then return "#" .. v:ToHex()
	elseif t == "Vector3" then return string.format("(%s,%s,%s)", f(v.X), f(v.Y), f(v.Z))
	elseif t == "Vector2" then return string.format("(%s,%s)", f(v.X), f(v.Y))
	elseif t == "EnumItem" then return v.Name
	elseif t == "Instance" then return v and v.Name or "nil"
	elseif t == "Content" then return tostring(v)
	end
	return tostring(v)
end

local function attrs(i)
	local ok, a = pcall(function() return i:GetAttributes() end)
	if not ok then return "" end
	local k = {}
	for n, v in a do table.insert(k, n .. "=" .. f(v)) end
	table.sort(k)
	return #k > 0 and ("  {" .. table.concat(k, ", ") .. "}") or ""
end

local function props(i, names)
	local k = {}
	for _, n in names do
		local ok, v = pcall(function() return i[n] end)
		if ok and v ~= nil then table.insert(k, n .. "=" .. f(v)) end
	end
	return table.concat(k, " ")
end

local PE = { "Texture", "Orientation", "Lifetime", "Speed", "Drag", "Acceleration", "SpreadAngle", "EmissionDirection", "Rotation", "RotSpeed",
	"Size", "Squash", "Transparency", "Color", "LightEmission", "LightInfluence", "Brightness", "ZOffset", "TimeScale", "LockedToPart",
	"Rate", "Shape", "ShapeStyle", "ShapeInOut", "FlipbookLayout", "FlipbookMode", "FlipbookFramerate" }
local BM = { "Texture", "TextureMode", "TextureLength", "TextureSpeed", "Width0", "Width1", "CurveSize0", "CurveSize1", "Segments", "FaceCamera",
	"Color", "Transparency", "LightEmission", "LightInfluence", "Brightness", "ZOffset", "Attachment0", "Attachment1" }
local TR = { "Texture", "TextureMode", "TextureLength", "Lifetime", "MinLength", "MaxLength", "FaceCamera", "WidthScale", "Color", "Transparency",
	"LightEmission", "LightInfluence", "Brightness", "Attachment0", "Attachment1" }
local PART = { "Size", "Color", "Material", "Transparency", "MeshId", "TextureID" }

local function walk(i, depth)
	local pad = string.rep("  ", depth)
	local c = i.ClassName
	if c == "ParticleEmitter" then emit(pad .. "PE " .. i.Name .. ": " .. props(i, PE) .. attrs(i))
	elseif c == "Beam" then emit(pad .. "BEAM " .. i.Name .. ": " .. props(i, BM) .. attrs(i))
	elseif c == "Trail" then emit(pad .. "TRAIL " .. i.Name .. ": " .. props(i, TR) .. attrs(i))
	elseif c == "PointLight" or c == "SpotLight" or c == "SurfaceLight" then emit(pad .. c .. " " .. i.Name .. ": " .. props(i, { "Color", "Brightness", "Range" }) .. attrs(i))
	elseif c == "Attachment" then local ok, cf = pcall(function() return i.CFrame end); emit(pad .. "ATT " .. i.Name .. (ok and (" pos=" .. f(cf.Position) .. " look=" .. f(cf.LookVector)) or "") .. attrs(i))
	elseif c == "MeshPart" or c == "Part" then emit(pad .. c .. " " .. i.Name .. ": " .. props(i, PART) .. attrs(i))
	elseif c == "Decal" or c == "SpecialMesh" then emit(pad .. c .. " " .. i.Name .. ": " .. props(i, { "Texture", "Color3", "Transparency", "MeshId", "MeshType", "Scale" }) .. attrs(i))
	elseif c == "Script" or c == "LocalScript" or c == "ModuleScript" then emit(pad .. c .. " " .. i.Name .. " (" .. #i.Source .. " chars)")
	elseif c == "Sound" then emit(pad .. "SOUND " .. i.Name .. " " .. tostring(i.SoundId))
	else emit(pad .. c .. " " .. i.Name .. attrs(i)) end
	for _, ch in i:GetChildren() do walk(ch, depth + 1) end
end
for _, r in roots do walk(r, 0) end
fs.writeFile(out, table.concat(lines, "\n"))
print(path, #lines, "lines")
