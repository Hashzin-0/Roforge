// Local runtime mirror. The original PlayerGui ScreenGui is the source of truth.
// All cloned descendants remain native Instances; nothing is evaluated from users.
export const surfaceControllerSource = String.raw`local Surface = {}

function Surface.bind(source, target, onRebuild)
    local watchers = {}
    local destroyed = false
    local pending = false
    local function clearWatchers()
        for _, connection in ipairs(watchers) do connection:Disconnect() end
        table.clear(watchers)
    end
    local function rebuild()
        if destroyed or not target.Parent or not source.Parent then return end
        target:ClearAllChildren()
        for _, node in ipairs(source:GetChildren()) do
            if node:IsA("GuiObject") then node:Clone().Parent = target end
        end
        if onRebuild then onRebuild() end
    end
    local function queue()
        if destroyed or pending then return end
        pending = true
        task.defer(function()
            pending = false
            rebuild()
        end)
    end
    local function watch(node)
        table.insert(watchers, node.Changed:Connect(function(property)
            if property ~= "Parent" then queue() end
        end))
    end
    local function attach()
        clearWatchers()
        watch(source)
        for _, node in ipairs(source:GetDescendants()) do watch(node) end
        table.insert(watchers, source.DescendantAdded:Connect(function()
            attach()
            queue()
        end))
        table.insert(watchers, source.DescendantRemoving:Connect(function()
            task.defer(function()
                if not destroyed then attach(); queue() end
            end)
        end))
    end
    attach()
    rebuild()
    local function cleanup()
        if destroyed then return end
        destroyed = true
        clearWatchers()
    end
    local gone = source.Destroying:Connect(cleanup)
    local goneTarget = target.Destroying:Connect(cleanup)
    return function()
        cleanup()
        gone:Disconnect()
        goneTarget:Disconnect()
    end
end
return Surface
`;
