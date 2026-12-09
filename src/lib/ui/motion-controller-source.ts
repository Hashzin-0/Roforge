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
    local lastGoals = {}
    local dead = false

    local function stop(target, property)
        local state = generations[target] or {}
        generations[target] = state
        state[property] = (state[property] or 0) + 1
        local running = active[target]
        if running and running[property] then
            running[property]:Cancel()
            running[property] = nil
        end
        return state[property]
    end

    local function play(action)
        local target = indexed[action.nodeId]
        if dead or not target or not target:IsA("GuiObject") then return end
        local serial = stop(target, action.property)
        local function current()
            return not dead and target.Parent ~= nil and generations[target]
                and generations[target][action.property] == serial
        end
        local keyframes = action.keyframes
        if not keyframes then
            keyframes = { { time = 0, value = target[action.property] }, { time = 1, value = action.value } }
        end
        lastGoals[target] = lastGoals[target] or {}
        lastGoals[target][action.property] = keyframes[#keyframes].value
        task.spawn(function()
            if action.delay and action.delay > 0 then task.wait(action.delay) end
            if not current() then return end
            if action.soundId ~= "" then
                local sound = Instance.new("Sound")
                sound.SoundId = "rbxassetid://" .. action.soundId
                sound.Volume = action.volume
                sound.Parent = SoundService
                Debris:AddItem(sound, 30)
                sound.Ended:Once(function() sound:Destroy() end)
                sound:Play()
            end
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
                    active[target] = active[target] or {}
                    active[target][action.property] = tween
                    tween:Play()
                    local state = tween.Completed:Wait()
                    if active[target] and active[target][action.property] == tween then
                        active[target][action.property] = nil
                    end
                    tween:Destroy()
                    if state ~= Enum.PlaybackState.Completed or not current() then return end
                end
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

    local function cancelAll()
        for target, properties in pairs(generations) do
            for property in pairs(properties) do stop(target, property) end
        end
    end
    table.insert(connections, GuiService:GetPropertyChangedSignal("ReducedMotionEnabled"):Connect(function()
        if dead or not GuiService.ReducedMotionEnabled then return end
        cancelAll()
        for target, properties in pairs(lastGoals) do
            if target.Parent then
                for property, value in pairs(properties) do target[property] = value end
            end
        end
    end))

    local function cleanup()
        if dead then return end
        dead = true
        cancelAll()
        for _, connection in ipairs(connections) do connection:Disconnect() end
    end
    table.insert(connections, gui.Destroying:Connect(cleanup))
    return cleanup
end
return Motion
`;
