// Source is bundled as a Script for manual installation as a local Roblox Studio plugin.
// A normal in-game Script cannot keep edit-mode StarterGui / Workspace instances synchronized.
export function studioSyncSource(screenGuiName: string, partName: string): string {
  const quoted = (value: string) => JSON.stringify(value);
  return String.raw`-- Roforge Editor3D Studio Sync
-- Save this Script as a local plugin, then enable the toolbar button.
-- Under a normal in-game Script plugin is absent; never run this in Play.
if not plugin then return end
local StarterGui = game:GetService("StarterGui")
local Workspace = game:GetService("Workspace")
local toolbar = plugin:CreateToolbar("Roforge Editor3D")
local button = toolbar:CreateButton("Sync Surface", "Clone ScreenGui edits onto the PanelPart SurfaceGui", "")
button.ClickableWhenViewportHidden = true
local sourceName = ${quoted(screenGuiName)}
local targetName = ${quoted(partName)}
local connections = {}
local enabled = false
local pending = false
local function disconnect()
    for _, connection in ipairs(connections) do connection:Disconnect() end
    table.clear(connections)
end
local function sync()
    if not enabled then return end
    local source = StarterGui:FindFirstChild(sourceName)
    local part = Workspace:FindFirstChild(targetName)
    local target = part and part:FindFirstChild("SurfaceGui")
    if not source or not source:IsA("ScreenGui") or not target or not target:IsA("SurfaceGui") then return end
    for _, child in ipairs(target:GetChildren()) do
        if child:IsA("GuiObject") then child:Destroy() end
    end
    for _, child in ipairs(source:GetChildren()) do
        if child:IsA("GuiObject") then child:Clone().Parent = target end
    end
end
local function schedule()
    if pending or not enabled then return end
    pending = true
    task.defer(function()
        pending = false
        sync()
    end)
end
local function watch()
    disconnect()
    local source = StarterGui:FindFirstChild(sourceName)
    if not source then return end
    local function bind(node)
        table.insert(connections, node.Changed:Connect(function(property)
            if property ~= "Parent" then schedule() end
        end))
    end
    bind(source)
    for _, descendant in ipairs(source:GetDescendants()) do bind(descendant) end
    table.insert(connections, source.DescendantAdded:Connect(function()
        watch()
        schedule()
    end))
    table.insert(connections, source.DescendantRemoving:Connect(function()
        task.defer(function()
            if enabled then watch(); schedule() end
        end)
    end))
end
button.Click:Connect(function()
    enabled = not enabled
    button:SetActive(enabled)
    if enabled then watch(); sync() else disconnect() end
end)
plugin.Unloading:Connect(disconnect)
`;
}
