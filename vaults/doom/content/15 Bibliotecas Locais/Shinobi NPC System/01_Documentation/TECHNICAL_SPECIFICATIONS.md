# SHINOBI_NPC_SYSTEM — registro técnico da versão de trabalho

## Escopo
Shinju, place 105342455243395, vila Hanabira. Backup remoto confirmado pelo Studio: versão 222, sem publicação. Nenhuma instância, script ou modelo do mapa foi modificado nesta etapa. Escolhido R15 para os NPCs; o spawner R6 dos jogadores permanece intacto. A construção específica para posicionamento não foi confirmada; há HouseE, HouseW e TeaHouse no mapa, entre outras.

## Produção
- NPC-001 VillageInformant: cabelo escuro espetado, colete grafite; 4.178 triângulos, 91 malhas e 16 ossos (15 articulações corporais mais Root).
- NPC-002 VillageResident: coque castanho, colete oliva; 4.268 triângulos, 89 malhas e 16 ossos.
- Modelos e materiais originais; emblema geométrico Hanabira em vez de reprodução de marcas da franquia.
- Fonte de trabalho: 06_Models/Blender/SHINOBI_NPC_SYSTEM_Textured.blend. Fonte pré-textura preservada.
- FBX por NPC: 06_Models/FBX/VillageInformant_Textured.fbx e VillageResident_Textured.fbx. Exportados em origem local; importação e escala Roblox não confirmadas.
- 4 mapas PNG de 1024² por NPC: ALB, NOR, RGH, MTL. UVs empacotadas em conjunto; teste raster de centros de pixels detectou 0 sobreposições. Normais são microtextura procedural de tecido, não bake de high-poly. Não houve AO. Há necessidade de refinamento artístico de rostos, cabelo, vestuário e poses.
- 8 ações por rig exportadas em FBX individual em 07_Animations. Matriz de pose da cabeça mudou em cada ação. Qualidade de movimento, deformação nas articulações e compatibilidade R15/Animator no Roblox não aprovadas. Nenhum asset ID inventado.
- Sheets 01 e 02 em arquivos PNG e HTML independentes com renders e atlas do modelo real. São folhas da versão de trabalho, não reprodução exata dos sheets enviados.

## Código local
12 arquivos Luau sob 08_Scripts/Roblox. Estrutura de módulos replicados, serviços servidor, controladores cliente. UI nativa criada em runtime pelo DialogueController, com ViewportFrame, opções, retorno, encerramento, UTF-8 graphemes, input por ProximityPrompt e suporte previsto para touch e gamepad. Não houve execução visual/runtime da UI.
Para instalar, a estrutura deve criar ReplicatedStorage/VillageNPCSystem/Shared/NPCConfig e Remotes com OpenDialogue, SelectQuestion, DialogueResponse, CloseDialogue (RemoteEvent), ServerScriptService/VillageNPCSystem com os módulos e Bootstrap (Script), StarterPlayerScripts/VillageNPCClient com módulos e Bootstrap (LocalScript), Workspace/VillageNPCs com modelos reais devidamente rigados, HumanoidRootPart/PrimaryPart. AnimationService lê atributos ANI001...ANI008 que devem conter IDs reais, depois da publicação autorizada de cada animação. Não publicar o jogo automaticamente.
O lore das perguntas usa Hanabira; os detalhes de governo são texto de trabalho, sujeitos à confirmação do lore.

## Validação
- BLENDER_STRUCTURAL_CHECK.json: reabertura e inspeção da fonte inicial, contagem geométrica e arquivos.
- UV_TEXTURE_CHECK.json: rasterização e packing dos atlas.
- ANIMATION_EXPORT_CHECK.json: 16 exportações e mudança de pose amostrada.
- LUAU_MCP_TEST.json: compilação de sintaxe das 12 fontes no Studio em Edit, sem instalação; 9 verificações da lógica pura aprovadas, incluindo isolamento de sessões, tokens e rate limit. Não é typecheck strict, teste cliente-servidor ou multiplayer.
- Imagens de revisão na pasta 10_Quality_Assurance.
- Não houve testes multiplayer, mobile, gamepad, Output de gameplay, colisões, importação, posicionamento ou playtest. Meta 95/100 não atingida nem atribuída.

## Bloqueio e próximo passo autorizado
A chamada oficial StudioMCP open_cloud_invoke para VillageInformant_Textured.fbx retornou que o arquivo está fora das pastas aprovadas para upload. Não houve upload ou inserção. Não mover/copiar para contornar permissão.
O criador deve aprovar a pasta C:\Users\Joaqu\Documents\SHINOBI_NPC_SYSTEM\06_Models\FBX em Assistant Settings > MCP Permissions > approved upload directories. Se for necessário enviar animações, aprovar também a pasta 07_Animations. Verificar os escopos asset:read/asset:write conforme o Studio solicitar.
A automação de interface por arquivo PowerShell foi negada pela política de execução; ela não foi alterada. O backup local .rbxl não foi criado, apenas a versão 222 no Team Create.

## Referências do Vault consultadas
Home; Vanta Studio Methods e AI Art Direction and Craftsmanship Rules (instruções centrais da conexão anterior); 3d-characters Skill; reference-analysis; hair-modeling; blender-modeling; character-texturing; roblox-pipeline; Blender to Roblox Pipeline Guide (2026); AI Builder Evidence and Self-Check; Luau Engineer; Security & QA; Secure Client-Server Actions; UI/UX Designer; UI Reference Evidence and Layout Measurement. O catálogo de skills do Studio retornou erro; não presumir seu conteúdo. Nenhuma regra permanente do Vault alterada.
