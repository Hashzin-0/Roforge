--!strict
local Validator={}
type Bucket={tokens:number,last:number}
local budgets:{[Player]:Bucket}={}
local BURST,REFILL=5,3
function Validator.allow(player:Player):boolean
    local now=os.clock();local b=budgets[player]
    if not b then b={tokens=BURST,last=now};budgets[player]=b end
    b.tokens=math.min(BURST,b.tokens+(now-b.last)*REFILL);b.last=now
    if b.tokens<1 then return false end
    b.tokens-=1;return true
end
function Validator.clear(player:Player) budgets[player]=nil end
function Validator.near(player:Player,model:Model,anchor:BasePart,distance:number,lineOfSight:boolean):boolean
    if not model:IsDescendantOf(workspace) or not anchor:IsDescendantOf(model) then return false end
    local character=player.Character
    local root=character and character:FindFirstChild("HumanoidRootPart")
    local humanoid=character and character:FindFirstChildOfClass("Humanoid")
    if not character or not root or not root:IsA("BasePart") or not humanoid or humanoid.Health<=0 then return false end
    local delta=anchor.Position-root.Position
    if delta.Magnitude>distance then return false end
    if lineOfSight then
        local params=RaycastParams.new()
        params.FilterType=Enum.RaycastFilterType.Exclude
        params.FilterDescendantsInstances={character,model}
        params.IgnoreWater=true
        if workspace:Raycast(root.Position,delta,params) then return false end
    end
    return true
end
return Validator
