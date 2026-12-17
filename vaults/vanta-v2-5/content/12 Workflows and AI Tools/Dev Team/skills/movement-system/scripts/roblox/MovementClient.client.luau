-- StarterPlayerScripts: runs the movement controller on every spawn and plays other players' movement effects.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MovementSystem = ReplicatedStorage:WaitForChild("MovementSystem")
local Controller = require(MovementSystem.Controller)
local Effects = require(MovementSystem.Effects)

Effects.Listen()

local player = Players.LocalPlayer
local current

local function onCharacter(character)
	if current then
		current:Destroy()
	end
	current = Controller.new(character)
end

if player.Character then
	task.spawn(onCharacter, player.Character)
end
player.CharacterAdded:Connect(onCharacter)
