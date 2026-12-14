--!strict
local Players=game:GetService("Players")
local PPS=game:GetService("ProximityPromptService")
local Anim=require(script.Parent.UIAnimationController)
local Dialogue=require(script.Parent.DialogueController)
local player=Players.LocalPlayer
type PromptEntry={gui:BillboardGui,connection:RBXScriptConnection}
local active:{[ProximityPrompt]:PromptEntry}={}
local Controller={}
local function remove(p:ProximityPrompt)
 local entry=active[p];if entry then active[p]=nil;entry.connection:Disconnect();entry.gui:Destroy() end
end
function Controller.start()
 PPS.PromptShown:Connect(function(p,inputType)
   if p.Name~="VillageDialoguePrompt" or type(p:GetAttribute("VillageNPCId"))~="string" then return end
   remove(p)
   local attachment=p.Parent
   if not attachment or not attachment:IsA("Attachment") then return end
   local gui=Instance.new("BillboardGui");gui.Name="VillagePromptUI";gui.Adornee=attachment;gui.Size=UDim2.fromOffset(180,60);gui.StudsOffsetWorldSpace=Vector3.new(0,.4,0);gui.AlwaysOnTop=true;gui.MaxDistance=10;gui.Parent=player:WaitForChild("PlayerGui")
   local button=Instance.new("TextButton");button.Size=UDim2.fromScale(1,1);button.BackgroundColor3=Color3.fromHex("201416");button.BackgroundTransparency=.1;button.TextColor3=Color3.fromHex("F4E7D1");button.Font=Enum.Font.GothamBold;button.TextSize=16;button.Text=inputType==Enum.ProximityPromptInputType.Gamepad and "X  Conversar" or inputType==Enum.ProximityPromptInputType.Touch and "Conversar" or "E  Conversar";button.Parent=gui
   local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,7);c.Parent=button
   local stroke=Instance.new("UIStroke");stroke.Color=Color3.fromHex("A4161A");stroke.Thickness=1.4;stroke.Parent=button
   button.Activated:Connect(function()
      if p.Parent and p.Enabled and not Dialogue.isOpen() then p:InputHoldBegin();p:InputHoldEnd() end
   end)
   active[p]={gui=gui,connection=p.Destroying:Connect(function() remove(p) end)}
 end)
 PPS.PromptHidden:Connect(remove)
 player.CharacterAdded:Connect(function() for p in active do remove(p) end end)
end
return Controller