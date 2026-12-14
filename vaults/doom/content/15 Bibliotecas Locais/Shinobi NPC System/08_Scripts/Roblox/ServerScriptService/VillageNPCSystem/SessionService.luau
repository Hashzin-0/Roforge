--!strict
local HttpService=game:GetService("HttpService")
export type Session={token:string,npcId:string,lastActivity:number}
local active: {[Player]: Session}={}
local Sessions={}
function Sessions.open(player:Player,npcId:string): Session
    local entry={token=HttpService:GenerateGUID(false),npcId=npcId,lastActivity=os.clock()}
    active[player]=entry
    return entry
end
function Sessions.get(player:Player): Session? return active[player] end
function Sessions.remove(player:Player): Session?
    local old=active[player];active[player]=nil;return old
end
function Sessions.matches(player:Player,token:unknown): Session?
    if type(token)~="string" or #token~=36 then return nil end
    local s=active[player]
    if s and s.token==token then return s end
    return nil
end
function Sessions.count(npcId:string):number
    local n=0
    for _,s in active do if s.npcId==npcId then n+=1 end end
    return n
end
function Sessions.snapshot():{[Player]:Session} return table.clone(active) end
return Sessions
