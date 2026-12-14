--!strict
-- Animation asset IDs must be published/approved by the creator first.
local AnimationService={}
local stateToClip:{[string]:string}={
 AMBIENT_IDLE="ANI001", AMBIENT_TALKING="ANI002", AMBIENT_LISTENING="ANI003",
 PLAYER_GREETING="ANI007", PLAYER_DIALOGUE="ANI002", RETURNING_TO_IDLE="ANI008",
}
type Entry={tracks:{[string]:AnimationTrack},current:AnimationTrack?}
local cache:{[Model]:Entry}={}
function AnimationService.set(model:Model,state:string)
    local clip=stateToClip[state]
    local entry=cache[model]
    if not entry then entry={tracks={},current=nil};cache[model]=entry end
    if not clip then if entry.current then entry.current:Stop(.18);entry.current=nil end;return end
    local track=entry.tracks[clip]
    if not track then
        local asset=model:GetAttribute(clip)
        if type(asset)~="string" or not string.match(asset,"^rbxassetid://%d+$") then return end
        local controller=model:FindFirstChildOfClass("Humanoid") or model:FindFirstChildOfClass("AnimationController")
        if not controller then return end
        local animator=controller:FindFirstChildOfClass("Animator")
        if not animator then animator=Instance.new("Animator");animator.Parent=controller end
        local animation=Instance.new("Animation");animation.AnimationId=asset
        local ok,result=pcall(function() return animator:LoadAnimation(animation) end);animation:Destroy()
        if not ok then warn("[VillageNPC] Could not load "..clip);return end
        track=result;entry.tracks[clip]=track
        track.Looped=state=="AMBIENT_IDLE" or state=="AMBIENT_TALKING" or state=="AMBIENT_LISTENING" or state=="PLAYER_DIALOGUE"
    end
    if entry.current==track then return end
    if entry.current then entry.current:Stop(.2) end
    track:Play(.2);entry.current=track
end
function AnimationService.remove(model:Model)
    local e=cache[model];if not e then return end
    for _,track in e.tracks do track:Stop(0);track:Destroy() end
    cache[model]=nil
end
return AnimationService