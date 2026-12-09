// Luau runtime source for TweenService-based keyframe playback.
// Never interpolate Lua source from the user's document into this module.
export const motionControllerSource = String.raw`local TweenService = game:GetService("TweenService")
local SoundService = game:GetService("SoundService")
local GuiService = game:GetService("GuiService")
local Debris = game:GetService("Debris")

local Motion = {}

local function nodesById(gui)
    local indexed = {}
    indexed[gui:GetAttribute("RoforgeNodeId")] = gui
    for _, child in ipairs(gui:GetDescendants()) do
        local id = child:GetAttribute("RoforgeNodeId")
        if typeof(id) == "string" then indexed[id] = child end
    end
    return indexed
end

function Motion.bind(gui, actions)
    local indexed = nodesById(gui)
    local connections = {}
    local active = {}
    local generations = {}
    local dead = false

    local function stop(target, property)
        local key = target
        generations[key] = (generations[key] or 0) + 1
        local tween = active[key]
        if tween then tween:Cancel() active[key] = nil end
        return generations[key]
    end

    local function play(action)
        local target = indexed[action.nodeId]
        if dead or not target or not target:IsA("GuiObject") then return end
        local serial = stop(target, action.property)
        local function current()
            return not dead and target.Parent ~= nil and generations[target] == serial
        end
        local keyframes = action.keyframes
        if not keyframes then
            keyframes = { { time = 0, value = target[action.property] }, { time = 1, value = action.value } }
        end
        task.spawn(function()
            if action.delay and action.delay > 0 then task.wait(action.delay) end
            if not current() then return end
            local reduced = GuiService.ReducedMotionEnabled
            if reduced or action.duration <= 0 then
                target[action.property] = keyframes[#keyframes].value
            else
                target[action.property] = keyframes[1].value
                for index = 2, #keyframes do
                    if not current() then return end
                    local previous = keyframes[index - 1]
                    local frame = keyframes[index]
                    local duration = action.duration * (frame.time - previous.time)
                    local info = TweenInfo.new(duration, Enum.EasingStyle[action.easing or "Quad"], Enum.EasingDirection[action.direction or "Out"])
                    local tween = TweenService:Create(target, info, { [action.property] = frame.value })
                    active[target] = tween
                    tween:Play()
                    local state = tween.Completed:Wait()
                    if active[target] == tween then active[target] = nil end
                    tween:Destroy()
                    if state ~= Enum.PlaybackState.Completed or not current() then return end
                end
            end
            if current() and action.soundId ~= "" then
                local sound = Instance.new("Sound")
                sound.SoundId = "rbxassetid://" .. action.soundId
                sound.Volume = action.volume
                sound.Parent = SoundService
                Debris:AddItem(sound, 30)
                sound.Ended:Once(function() sound:Destroy() end)
                sound:Play()
            end
        end)
    end

    for _, action in ipairs(actions) do
        local target = indexed[action.nodeId]
        if target and target:IsA("GuiObject") then
            local signal = target[action.trigger]
            if typeof(signal) == "RBXScriptSignal" then
                table.insert(connections, signal:Connect(function() play(action) end))
            end
        end
    end

    table.insert(connections, gui.Destroying:Connect(function()
        dead = true
        for target in pairs(generations) do stop(target, nil) end
        for _, connection in ipairs(connections) do connection:Disconnect() end
    end))

    return function()
        if dead then return end
        dead = true
        for target in pairs(generations) do stop(target, nil) end
        for _, connection in ipairs(connections) do connection:Disconnect() end
    end
end
return Motion
`;
