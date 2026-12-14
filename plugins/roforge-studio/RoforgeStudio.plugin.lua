-- Roforge Studio | plugin local; somente Roblox Studio edit mode.
-- Recebe documentos JSON, nunca executa Luau remoto ou scripts de assets.
if not plugin then return end
local HTTP = game:GetService("HttpService")
local StarterGui = game:GetService("StarterGui")
local Workspace = game:GetService("Workspace")
local History = game:GetService("ChangeHistoryService")
local InsertService = game:GetService("InsertService")
local Selection = game:GetService("Selection")
local selectedRevision = HTTP:GenerateGUID(false)
local selectionDirty = true
local allowExternalSelection = plugin:GetSetting("RoforgeStudio.allowExternalSelection") == true
local SETTINGS = "RoforgeStudio."
local sessionToken = plugin:GetSetting(SETTINGS.."token")
local applied = plugin:GetSetting(SETTINGS.."receipts") or {}
if type(applied) ~= "table" then applied = {} end
local running, processing = false, false
local allow = {}
for _,name in ipairs({
    "ScreenGui","Frame","TextLabel","TextButton","TextBox","ImageLabel","ImageButton",
    "ViewportFrame","VideoFrame","CanvasGroup","ScrollingFrame","UIListLayout","UIGridLayout",
    "UIPageLayout","UIPadding","UICorner","UIStroke","UIGradient","UIScale",
    "UIAspectRatioConstraint","UISizeConstraint","UITextSizeConstraint","UITableLayout",
    "UIFlexItem","UIShadow","BillboardGui","SurfaceGui"
}) do allow[name] = true end
local blocked = {Parent=true,Source=true,Archivable=true,ClassName=true}

local toolbar = plugin:CreateToolbar("Roforge Studio")
local toggle = toolbar:CreateButton("Roforge Studio","Abrir Roforge Studio","")
toggle.ClickableWhenViewportHidden = true
local dock = plugin:CreateDockWidgetPluginGui("RoforgeStudioBridge",
    DockWidgetPluginGuiInfo.new(Enum.InitialDockState.Right,false,false,340,290,300,240))
dock.Title = "Roforge Studio"
local frame = Instance.new("Frame")
frame.Size = UDim2.fromScale(1,1)
frame.BackgroundColor3 = Color3.fromRGB(28,31,38)
frame.Parent = dock
local stack = Instance.new("UIListLayout")
stack.Padding = UDim.new(0,8)
stack.Parent = frame
local pad = Instance.new("UIPadding")
pad.PaddingLeft = UDim.new(0,12)
pad.PaddingRight = UDim.new(0,12)
pad.PaddingTop = UDim.new(0,12)
pad.Parent = frame

local function textbox(default,placeholder)
    local box = Instance.new("TextBox")
    box.Size = UDim2.new(1,0,0,32)
    box.Text = default
    box.PlaceholderText = placeholder
    box.ClearTextOnFocus = false
    box.TextSize = 15
    box.TextColor3 = Color3.new(1,1,1)
    box.BackgroundColor3 = Color3.fromRGB(46,54,68)
    box.Parent = frame
    return box
end
local function button(text)
    local box = Instance.new("TextButton")
    box.Size=UDim2.new(1,0,0,32)
    box.Text=text
    box.TextSize=16
    box.BackgroundColor3=Color3.fromRGB(52,87,135)
    box.TextColor3=Color3.new(1,1,1)
    box.Parent=frame
    return box
end
local urlInput=textbox(plugin:GetSetting(SETTINGS.."origin") or "https://roforge.vercel.app","HTTPS do servidor")
local codeInput=textbox("","Código gerado por studio_pair")
local connect=button("Conectar conta Roforge")
local live=button("Iniciar Live Build")
local externalPermission=button(allowExternalSelection and "Edição externa: Permitida" or "Edição externa: Bloqueada")
local status=Instance.new("TextLabel")
status.Size=UDim2.new(1,0,0,60)
status.TextWrapped=true
status.BackgroundTransparency=1
status.TextColor3=Color3.new(1,1,1)
status.TextSize=15
status.Text="Use studio_pair no MCP para vincular a conta."
status.Parent=frame
local function say(message) status.Text=message end
externalPermission.MouseButton1Click:Connect(function()
    allowExternalSelection=not allowExternalSelection
    plugin:SetSetting("RoforgeStudio.allowExternalSelection",allowExternalSelection)
    externalPermission.Text=allowExternalSelection and "Edição externa: Permitida" or "Edição externa: Bloqueada"
    say(allowExternalSelection and "Objetos selecionados fora do Roforge podem receber edições permitidas." or
        "Objetos externos protegidos.")
end)
Selection.SelectionChanged:Connect(function()
    selectedRevision=HTTP:GenerateGUID(false)
    selectionDirty=true
end)
local function endpoint()
    local base=urlInput.Text:gsub("/+$","")
    assert(base:match("^https://[%w%.%-]+$"),"Origem HTTPS inválida.")
    return base.."/api/studio",base
end
local function rpc(data,authenticated)
    local dest=endpoint()
    local headers={["Content-Type"]="application/json"}
    if authenticated then assert(sessionToken,"Conta não vinculada.") headers.Authorization="Bearer "..sessionToken end
    local response=HTTP:RequestAsync({Url=dest,Method="POST",Headers=headers,Body=HTTP:JSONEncode(data)})
    assert(response.Success,"Resposta HTTP "..tostring(response.StatusCode))
    local body=HTTP:JSONDecode(response.Body)
    assert(type(body)=="table" and not body.error,tostring(type(body)=="table" and body.error or "Resposta inesperada"))
    return body
end
local function convert(v)
    if type(v)~="table" then return v end
    if v.type=="UDim" then return UDim.new(v.scale,v.offset) end
    if v.type=="UDim2" then return UDim2.new(v.x.scale,v.x.offset,v.y.scale,v.y.offset) end
    if v.type=="Vector2" then return Vector2.new(v.x,v.y) end
    if v.type=="Vector3" then return Vector3.new(v.x,v.y,v.z) end
    if v.type=="Rect" then return Rect.new(v.min.x,v.min.y,v.max.x,v.max.y) end
    if v.type=="Color3" then return Color3.new(v.r,v.g,v.b) end
    if v.type=="EnumItem" then
        local kind=Enum[v.enumType]
        assert(kind and kind[v.value],"Enum inválido.")
        return kind[v.value]
    end
    if v.type=="NumberSequence" then
        local points={}
        for _,p in ipairs(v.keypoints) do
            table.insert(points,NumberSequenceKeypoint.new(p.time,p.value,p.envelope or 0))
        end
        return NumberSequence.new(points)
    end
    if v.type=="ColorSequence" then
        local points={}
        for _,p in ipairs(v.keypoints) do
            table.insert(points,ColorSequenceKeypoint.new(p.time,Color3.new(p.color.r,p.color.g,p.color.b)))
        end
        return ColorSequence.new(points)
    end
    error("Tipo de valor não suportado.")
end
local function property(instance,key,value)
    assert(type(key)=="string" and key:match("^[A-Za-z][A-Za-z0-9]*$") and not blocked[key],"Propriedade proibida.")
    assert(not instance:IsA("LuaSourceContainer"),"Scripts remotos proibidos.")
    if key=="CornerRadius" and instance:IsA("UICorner") then
        for _,k in ipairs({"TopLeftRadius","TopRightRadius","BottomRightRadius","BottomLeftRadius"}) do
            instance[k]=convert(value)
        end
        return
    end
    local v=convert(value)
    if key=="Asset" and type(v)=="string" and v:find("^rbxassetid://") then
        v=Content.fromAssetId(tonumber(v:match("%d+$")))
    end
    local ok,err=pcall(function() instance[key]=v end)
    assert(ok,"Propriedade "..key..": "..tostring(err))
end
local function node(spec)
    assert(type(spec)=="table" and type(spec.id)=="string" and type(spec.name)=="string","Nó inválido.")
    assert(allow[spec.className],"Classe não autorizada.")
    local instance=Instance.new(spec.className)
    instance.Name=spec.name
    instance:SetAttribute("RoforgeId",spec.id)
    for k,v in pairs(spec.properties or {}) do property(instance,k,v) end
    for _,child in ipairs(spec.children or {}) do node(child).Parent=instance end
    return instance
end
local function existing(id)
    for _,instance in ipairs(StarterGui:GetChildren()) do
        if instance:IsA("ScreenGui") and instance:GetAttribute("RoforgeDocumentId")==id then return instance end
    end
    for _,instance in ipairs(Workspace:GetChildren()) do
        if instance:IsA("Folder") and instance:GetAttribute("RoforgeDocumentId")==id then return instance end
    end
    return nil
end
local function panel(spec,name,partId)
    local part=Instance.new("Part")
    part.Name=name
    part.Anchored=spec.anchored
    part.CanCollide=spec.canCollide
    part.Transparency=spec.transparency
    part.Size=Vector3.new(spec.size.x,spec.size.y,spec.size.z)
    part.CFrame=CFrame.new(spec.position.x,spec.position.y,spec.position.z)*
        CFrame.Angles(math.rad(spec.rotation.x),math.rad(spec.rotation.y),math.rad(spec.rotation.z))
    if spec.color then part.Color=Color3.fromHex(spec.color) end
    if partId then part:SetAttribute("RoforgePartId",partId) end
    local gui=Instance.new("SurfaceGui")
    gui.Name="SurfaceGui"
    gui.Face=Enum.NormalId[spec.face]
    gui.AlwaysOnTop=spec.alwaysOnTop
    gui.LightInfluence=spec.lightInfluence
    gui.SizingMode=Enum.SurfaceGuiSizingMode.PixelsPerStud
    gui.PixelsPerStud=spec.pixelsPerStud
    part.CanQuery=true
    gui.Parent=part
    return part,gui
end
local function build(payload)
    local doc=payload.document
    assert(type(doc)=="table" and type(doc.root)=="table" and doc.root.className=="ScreenGui","Documento inválido.")
    local created
    if doc.spatial3d then
        created=Instance.new("Folder")
        created.Name="Roforge Studio - "..doc.name
        local part,gui=panel(doc.spatial3d,doc.spatial3d.partName,nil)
        part.Parent=created
        gui:SetAttribute("RoforgeId",doc.root.id)
        for _,child in ipairs(doc.root.children or {}) do node(child).Parent=gui end
        for _,extra in ipairs(doc.spatialParts or {}) do
            local p,g=panel(extra,extra.name,extra.id)
            -- Advanced part coordinates are local to the primary panel.
            local rotation=CFrame.Angles(math.rad(doc.spatial3d.rotation.x),
                math.rad(doc.spatial3d.rotation.y),math.rad(doc.spatial3d.rotation.z))
            p.CFrame=part.CFrame*CFrame.new(extra.position.x,extra.position.y,extra.position.z)*
                CFrame.Angles(math.rad(extra.rotation.x),math.rad(extra.rotation.y),math.rad(extra.rotation.z))
            p.Parent=created
            for _,child in ipairs(extra.nodes or {}) do node(child).Parent=g end
        end
    else
        created=node(doc.root)
    end
    created:SetAttribute("RoforgeDocumentId",payload.documentId)
    local previous=existing(payload.documentId)
    local previousHybrid=Workspace:FindFirstChild("Roforge Hybrid - "..payload.documentId)
    if doc.spatial3d then
        created.Parent=Workspace
    else
        created.Parent=StarterGui
        if doc.spatialMode=="hybrid" then
            local world=Instance.new("Folder")
            world.Name="Roforge Hybrid - "..payload.documentId
            world:SetAttribute("RoforgeDocumentId",payload.documentId)
            for _,extra in ipairs(doc.spatialParts or {}) do
                local p,g=panel(extra,extra.name,extra.id)
                p.Parent=world
                for _,child in ipairs(extra.nodes or {}) do node(child).Parent=g end
            end
            world.Parent=Workspace
        end
    end
    if previous then previous:Destroy() end
    if previousHybrid and previousHybrid~=previous then previousHybrid:Destroy() end
    pcall(function() Selection:Set({created}) end)
    return 1
end
local function findNode(root,id,partId)
    local scope=root
    if partId then
        scope=nil
        local searchRoot=root
        if root:IsA("ScreenGui") then
            searchRoot=Workspace:FindFirstChild("Roforge Hybrid - "..tostring(root:GetAttribute("RoforgeDocumentId"))) or root
        end
        for _,instance in ipairs(searchRoot:GetDescendants()) do
            if instance:IsA("BasePart") and instance:GetAttribute("RoforgePartId")==partId then scope=instance break end
        end
    end
    assert(scope,"Part não encontrada.")
    if scope:GetAttribute("RoforgeId")==id then return scope end
    for _,instance in ipairs(scope:GetDescendants()) do
        if instance:GetAttribute("RoforgeId")==id then return instance end
    end
    error("Nó não encontrado: "..tostring(id))
end
local function patch(payload)
    local root=existing(payload.documentId)
    assert(root,"Construa o documento antes de editar.")
    local backup=root:Clone()
    local lastCreated=nil
    local ok,result=pcall(function()
        local count=0
        for _,op in ipairs(payload.operations or {}) do
            if op.op=="addNode" then
                local parent
                if op.parentId then parent=findNode(root,op.parentId,op.partId)
                elseif root:IsA("ScreenGui") then parent=root
                else
                    local part=root:FindFirstChildWhichIsA("Part")
                    parent=part and part:FindFirstChildOfClass("SurfaceGui")
                end
                assert(parent,"Pai não encontrado.")
                local created=node(op.node)
                created.Parent=parent
                lastCreated=created
            elseif op.op=="removeNode" then
                local instance=findNode(root,op.nodeId,op.partId)
                assert(instance~=root and not instance:IsA("SurfaceGui"),"Raiz protegida.")
                instance:Destroy()
            elseif op.op=="renameNode" then
                findNode(root,op.nodeId,op.partId).Name=op.name
            elseif op.op=="setProperty" then
                property(findNode(root,op.nodeId,op.partId),op.property,op.value)
            elseif op.op=="removeProperty" then
                local instance=findNode(root,op.nodeId,op.partId)
                assert(not blocked[op.property],"Propriedade bloqueada.")
                local defaults=Instance.new(instance.ClassName)
                property(instance,op.property,defaults[op.property])
                defaults:Destroy()
            elseif op.op=="moveNode" then
                local instance=findNode(root,op.nodeId,op.partId)
                local dest=findNode(root,op.targetParentId,op.partId)
                assert(instance~=root and instance~=dest and not dest:IsDescendantOf(instance),"Reparenting inválido.")
                instance.Parent=dest
            else error("Operação não suportada.") end
            count+=1
        end
        return count
    end)
    if not ok then
        backup.Parent=root.Parent
        root:Destroy()
        error(result)
    end
    backup:Destroy()
    if lastCreated then pcall(function() Selection:Set({lastCreated}) end) end
    return result
end
local function insertAsset(payload,commandId)
    local id=tonumber(payload.assetId)
    assert(id and id>0 and id==math.floor(id),"Asset ID inválido.")
    local targets={Workspace=game:GetService("Workspace"),
        ReplicatedStorage=game:GetService("ReplicatedStorage"),
        ServerStorage=game:GetService("ServerStorage"),
        SoundService=game:GetService("SoundService")}
    local target=targets[payload.target]
    local valid={Model={Workspace=true,ReplicatedStorage=true,ServerStorage=true},
        Sound={Workspace=true,ReplicatedStorage=true,SoundService=true},
        Animation={ReplicatedStorage=true,ServerStorage=true}}
    assert(target and valid[payload.assetType] and valid[payload.assetType][payload.target],
        "Destino não autorizado.")
    local instance
    if payload.assetType=="Model" then
        instance=InsertService:LoadAsset(id)
        assert(instance and instance:IsA("Model"),"Modelo inválido.")
        for _,descendant in ipairs(instance:GetDescendants()) do
            if descendant:IsA("LuaSourceContainer") then
                instance:Destroy()
                error("Modelo contém código executável. Importação recusada.")
            end
        end
    elseif payload.assetType=="Sound" then
        instance=Instance.new("Sound")
        instance.SoundId="rbxassetid://"..payload.assetId
    elseif payload.assetType=="Animation" then
        instance=Instance.new("Animation")
        instance.AnimationId="rbxassetid://"..payload.assetId
    else error("Tipo de asset não suportado.") end
    instance.Name=payload.name or ("Roforge "..payload.assetType)
    instance:SetAttribute("RoforgeImportId",commandId)
    instance:SetAttribute("RoforgeAssetId",payload.assetId)
    instance.Parent=target
    pcall(function() Selection:Set({instance}) end)
    return 1
end
local selectedProperties = {}
for _,name in ipairs({
    "Name","Transparency","Reflectance","Anchored","CanCollide","Color","Material",
    "Visible","Enabled","Active","Size","Position","Rotation","AnchorPoint",
    "BackgroundColor3","BackgroundTransparency","BorderSizePixel",
    "Text","TextColor3","TextTransparency","TextSize","Image","ImageColor3","ImageTransparency"
}) do selectedProperties[name]=true end
local function managedInfo(instance)
    local ancestor=instance
    local documentId=nil
    local partId=nil
    while ancestor and ancestor~=game do
        if not partId then partId=ancestor:GetAttribute("RoforgePartId") end
        if ancestor:GetAttribute("RoforgeDocumentId") then
            documentId=ancestor:GetAttribute("RoforgeDocumentId")
            break
        end
        ancestor=ancestor.Parent
    end
    return documentId,partId
end
local function selectionReport()
    local objects={}
    local current=Selection:Get()
    for i=1,math.min(#current,50) do
        local instance=current[i]
        local documentId,partId=managedInfo(instance)
        local nodeId=instance:GetAttribute("RoforgeId")
        if type(documentId)~="string" or #documentId~=36 or not documentId:match("^[0-9a-fA-F%-]+$") then documentId=nil end
        if type(nodeId)~="string" then nodeId=nil end
        if type(partId)~="string" or #partId>64 then partId=nil end
        local managed=type(documentId)=="string"
        table.insert(objects,{
            name=instance.Name:sub(1,100),
            className=instance.ClassName:sub(1,80),
            path=instance:GetFullName():sub(1,240),
            managed=managed,
            documentId=managed and documentId or nil,
            nodeId=managed and nodeId or nil,
            partId=managed and type(partId)=="string" and partId or nil
        })
    end
    return {action="selection",revision=selectedRevision,objects=objects,truncated=#current>50}
end
local function selectManaged(payload)
    local targetInstances={}
    local seen={}
    for _,ref in ipairs(payload.targets or {}) do
        local root=existing(ref.documentId)
        assert(root,"Documento gerenciado não encontrado.")
        local instance=findNode(root,ref.nodeId,ref.partId)
        if not seen[instance] then
            table.insert(targetInstances,instance)
            seen[instance]=true
        end
    end
    assert(#targetInstances>0 and #targetInstances<=50,"Seleção fora do limite.")
    Selection:Set(targetInstances)
    return #targetInstances
end
local function editCurrentSelection(payload)
    assert(selectedRevision==payload.revision,"A seleção mudou; consulte studio_get_selection novamente.")
    local targets=Selection:Get()
    assert(#targets>0 and #targets<=50,"Seleção vazia ou maior que o permitido.")
    local changes=payload.changes
    assert(type(changes)=="table" and #changes>0 and #changes<=20,"Lote inválido.")
    for _,instance in ipairs(targets) do
        assert(instance~=game and not instance:IsA("LuaSourceContainer"),"Objeto não editável.")
        local documentId=managedInfo(instance)
        assert(documentId or allowExternalSelection,
            "Edição externa bloqueada. Habilite o controle no plugin, se desejar.")
        for _,change in ipairs(changes) do
            assert(selectedProperties[change.property],"Propriedade fora da lista permitida.")
        end
    end
    -- Restore every successful edit if any property fails mid-batch.
    local originals={}
    local ok,result=pcall(function()
        local count=0
        for _,instance in ipairs(targets) do
            for _,change in ipairs(changes) do
                local key=change.property
                originals[#originals+1]={instance=instance,key=key,value=instance[key]}
                property(instance,key,change.value)
                count+=1
            end
        end
        return count
    end)
    if not ok then
        for i=#originals,1,-1 do
            local original=originals[i]
            pcall(function() original.instance[original.key]=original.value end)
        end
        error(result)
    end
    return result
end
local function execute(command)
    for _,id in ipairs(applied) do
        if id==command.id then return {applied=0,message="Comando já aplicado em execução anterior."} end
    end
    local recording=nil
    pcall(function() recording=History:TryBeginRecording("Roforge Studio") end)
    local ok,value=pcall(function()
        if command.kind=="build" then return build(command.payload) end
        if command.kind=="patch" then return patch(command.payload) end
        if command.kind=="insert_asset" then return insertAsset(command.payload,command.id) end
        if command.kind=="select" then return selectManaged(command.payload) end
        if command.kind=="edit_selection" then return editCurrentSelection(command.payload) end
        error("Comando não autorizado.")
    end)
    if recording then pcall(function() History:FinishRecording(recording,
        ok and Enum.FinishRecordingOperation.Commit or Enum.FinishRecordingOperation.Cancel) end) end
    if not ok then error(value) end
    table.insert(applied,command.id)
    while #applied>100 do table.remove(applied,1) end
    plugin:SetSetting(SETTINGS.."receipts",applied)
    return {applied=value}
end
local function poll()
    if processing then return end
    processing=true
    while running and sessionToken do
        local ok,err=pcall(function()
            if selectionDirty then
                local report=selectionReport()
                local reported,reportError=pcall(function() rpc(report,true) end)
                if reported then
                    if selectedRevision==report.revision then selectionDirty=false end
                else
                    -- Selection telemetry must never prevent the Direct/Live Build queue from running.
                    warn("[Roforge Studio] Seleção não sincronizada: "..tostring(reportError))
                end
            end
            local response=rpc({action="pull"},true)
            for _,command in ipairs(response.commands or {}) do
                local success,outcome=pcall(function() return execute(command) end)
                local result=success and outcome or {applied=0,message=tostring(outcome):sub(1,270)}
                local acked,ackError=pcall(function()
                    rpc({action="ack",command_id=command.id,status=success and "completed" or "failed",result=result},true)
                end)
                if not acked then warn("[Roforge Studio] ACK não entregue: "..tostring(ackError)) end
                say(success and "Comando aplicado no Studio." or ("Falha: "..tostring(result.message)))
            end
        end)
        if not ok then say("Sem conexão: "..tostring(err):sub(1,100)) end
        task.wait(2)
    end
    processing=false
end
local function start()
    if not sessionToken then say("Pareie a conta primeiro.") return end
    if running then return end
    running=true
    selectionDirty=true
    live.Text="Pausar Live Build"
    say("Conectado. Aguardando comandos...")
    task.spawn(poll)
end
local function stop()
    running=false
    live.Text="Iniciar Live Build"
    say("Live Build pausado.")
end
connect.MouseButton1Click:Connect(function()
    local code=codeInput.Text:gsub("%s+",""):upper()
    if #code~=12 then say("Código inválido (12 caracteres).") return end
    local ok,err=pcall(function()
        local _,origin=endpoint()
        local reply=rpc({action="redeem",code=code,studio_name="Roblox Studio"},false)
        sessionToken=reply.token
        plugin:SetSetting(SETTINGS.."token",sessionToken)
        plugin:SetSetting(SETTINGS.."origin",origin)
        codeInput.Text=""
    end)
    if not ok then say("Falha no pareamento: "..tostring(err)) return end
    say("Roforge Studio vinculado.")
    start()
end)
live.MouseButton1Click:Connect(function() if running then stop() else start() end end)
toggle.Click:Connect(function() dock.Enabled=not dock.Enabled end)
plugin.Unloading:Connect(stop)
if sessionToken then say("Sessão local existente. Clique em Iniciar Live Build.") end
