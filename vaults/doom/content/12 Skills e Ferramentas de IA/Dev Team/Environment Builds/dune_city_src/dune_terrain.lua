local T = workspace.Terrain
T:SetMaterialColor(Enum.Material.Sand, Color3.fromRGB(222, 190, 142))
local R = 4
local X0, X1, Z0, Z1, Y0, Y1 = -1000, 1000, -300, 1700, -8, 88
local rx0, rx1, rz0, rz1 = -205, 205, 438, 1028
local function height(x, z)
	local dx = math.max(rx0 - x, 0, x - rx1)
	local dz = math.max(rz0 - z, 0, z - rz1)
	local d = math.sqrt(dx * dx + dz * dz)
	if d <= 0 then return -3.5 end
	local ramp = math.clamp((d - 12) / 260, 0, 1)
	ramp = ramp * ramp * (3 - 2 * ramp)
	local ridge = 1 - math.abs(math.noise(x / 170, z / 300, 1.7)) * 2
	ridge = math.max(ridge, 0) ^ 2.2
	local broad = math.noise(x / 420, z / 420, 8.3) * 0.5 + 0.5
	local ripple = math.noise(x / 38, z / 70, 4.1) * 1.2
	local near = math.clamp(d / 40, 0, 1) * (math.noise(x / 60, z / 60, 2.2) * 2.5 + 1.5)
	return -3.5 + math.clamp(d / 10, 0, 1) * 2.9 + near + ramp * (14 + 52 * ridge * (0.45 + broad) + 10 * broad) + ripple * ramp
end
local ny = (Y1 - Y0) / R
local SAND, AIR = Enum.Material.Sand, Enum.Material.Air
for cx = X0, X1 - 1, 400 do
	local nx, nz = 400 / R, (Z1 - Z0) / R
	local mats, occ = table.create(nx), table.create(nx)
	for i = 1, nx do
		local mi, oi = table.create(ny), table.create(ny)
		local x = cx + (i - 0.5) * R
		local hs = table.create(nz)
		for k = 1, nz do hs[k] = height(x, Z0 + (k - 0.5) * R) end
		for j = 1, ny do
			local y0 = Y0 + (j - 1) * R
			local mj, oj = table.create(nz), table.create(nz)
			for k = 1, nz do
				local o = math.clamp((hs[k] - y0) / R, 0, 1)
				mj[k] = o > 0 and SAND or AIR
				oj[k] = o
			end
			mi[j], oi[j] = mj, oj
		end
		mats[i], occ[i] = mi, oi
	end
	T:WriteVoxels(Region3.new(Vector3.new(cx, Y0, Z0), Vector3.new(cx + 400, Y1, Z1)), R, mats, occ)
end
