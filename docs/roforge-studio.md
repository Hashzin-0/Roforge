# Roforge Studio — integração direta com Roblox Studio

Nome oficial do plugin: **Roforge Studio**. Esta implementação é complementar ao MCP oficial Roblox Studio e não substitui as exportações RBXMX e Luau existentes.

## Operação

O cliente MCP autenticado pelo Supabase chama as ferramentas studio_*. O backend grava os comandos no Postgres. O plugin Roforge Studio, instalado localmente no Roblox Studio, faz polling HTTPS de /api/studio e aplica as operações ao DataModel. O plugin responde com ACK para cada comando. A implantação da API é requisito, não consequência do commit.

### Pareamento

1. Instale o arquivo fonte plugins/roforge-studio/RoforgeStudio.plugin.lua como um Local Plugin do Roblox Studio.
2. Configure no painel do plugin o domínio HTTPS do seu servidor Roforge.
3. Na LLM conectada ao MCP Roforge, autentique o usuário e execute studio_pair, recebendo um código de uso único válido por cinco minutos.
4. Insira o código no plugin e inicie Live Build. O token da sessão é revogável pela ferramenta studio_disconnect.
5. Consulte studio_sessions para identificar a sessão, use studio_build para uma construção direta e studio_multi_edit para alterações incrementais.

### Ferramentas MCP

| Ferramenta | Entrada principal | Resultado |
| --- | --- | --- |
| studio_pair | {} | Código temporário para pareamento |
| studio_sessions | {} | Sessões e último heartbeat |
| studio_build | session_id, documentId, document, requestId? | Comando de construção 2D/3D na fila |
| studio_live_build | Mesmo contrato de studio_build | Construção e posteriores diffs via studio_multi_edit |
| studio_multi_edit | session_id, documentId, operations, requestId? | Comando patch (até 100 alterações) |
| studio_bind_asset | session_id, documentId, nodeId, property, assetId, partId? | Vinculação de asset já publicado |
| studio_command_status | command_id | Status, conclusão e erros |
| studio_disconnect | session_id | Revogação da sessão |

documentId e session_id são UUID. O requestId opcional permite a deduplicação de retries. A aplicação de comandos é serializada por sessão. Os documentos 2D são ScreenGui no StarterGui; documentos espaciais criam Parts e SurfaceGuis no Workspace. Somente os objetos marcados com o mesmo RoforgeDocumentId são substituídos no Direct Build.

O plugin reconhece operações addNode, removeNode, renameNode, setProperty, removeProperty e moveNode. Outros aspectos avançados dos motores 2D/3D permanecem no fluxo tradicional de exportação. O EditorJogo v2.5 e a Geração3D v2.7 preservam sua disponibilidade atual.

### Segurança e limites

Pareamento gera hash de código temporário; o servidor mantém somente hash de token opaco; regras RLS isolam contas. A API de ponte exige chave secreta Supabase no servidor, nunca no plugin. Nenhum script Lua recebido da LLM é executado; propriedades Source, Parent e Archivable são bloqueadas. O plugin instala somente classes de UI previamente permitidas e usa atributos RoforgeId para identificar objetos.

Imagens embutidas no documento UI devem ser publicadas primeiro. O backend integra OAuth Roblox e publicação por Open Cloud; o plugin recebe somente as referências após aprovação. A conta e os privilégios de publicação permanecem controlados pelo Roblox.

O código não equivale a teste de execução dentro do Roblox Studio: o teste definitivo requer uma sessão de Studio, conexão HTTPS e migração do banco já aplicada. Não há validação visual pixel a pixel, sincronização dos scripts em Luau, nem importação nativa de GLB/FBX nesta versão.

Configuração da API: SUPABASE_SECRET_KEY (ou SUPABASE_SERVICE_ROLE_KEY) no backend; acesso do plugin ao endpoint HTTPS /api/studio. Migração necessária: supabase/migrations/20261214010000_roforge_studio_bridge.sql.

## Roblox OAuth, publicação e vinculação automática

As ferramentas MCP studio_asset_connect, studio_asset_account, studio_asset_publish, studio_asset_status e studio_asset_disconnect gerenciam a conta Roblox vinculada. studio_asset_connect devolve um link de consentimento OAuth (scopes openid, asset:read, asset:write), que autoriza o backend a publicar em nome do usuário. Tokens são cifrados por AES-256-GCM no banco, com renovação automática; nunca entregues à LLM ou ao plugin.

studio_asset_publish recebe asset_type, mime_type, filename, name, base64, description opcional e bindings opcionais. Cada binding informa session_id, documentId, nodeId, property e partId opcional. Para arquivos maiores, POST /api/studio/assets recebe multipart/form-data (campos metadata JSON e file binário) com Bearer Supabase, até 20 MB. GET /api/studio/assets?id=UUID acompanha o resultado.

O resolver deduplica por SHA-256 do arquivo, usuário Roblox e tipo. A API de upload retorna uma operação assíncrona; o plugin provoca as consultas de progresso por meio do polling. Quando o asset é aprovado, o backend enfileira automaticamente os comandos de vínculo dos Asset IDs nas instâncias indicadas. Assets rejeitados pela moderação não são vinculados. Para custos, as solicitações enviam expectedPrice=0, impedindo cobranças positivas não autorizadas. Uploads são limitados por usuário e formato.

Configuração necessária: ROBLOX_OAUTH_CLIENT_ID, ROBLOX_OAUTH_CLIENT_SECRET, ROBLOX_OAUTH_ENCRYPTION_KEY (32 bytes hexadecimais, isto é, 64 dígitos) e ROFORGE_PUBLIC_ORIGIN (origem HTTPS com callback /api/studio/roblox/callback registrado no Roblox). Migrações adicionais: 20261214011000_roforge_studio_roblox_assets.sql e 20261214012000_roforge_studio_asset_moderation.sql.

A publicação depende da ativação destas configurações e das restrições do Roblox; não equivale a conexão OAuth já realizada. A segurança do arquivo não é comprovada somente por assinatura/MIME. Os assets mantêm a titularidade e as permissões definidas pelo Roblox.

Uploads de Image solicitam assetPrivacy=restricted quando o Roblox suporta essa opção. Para outros tipos, a política de privacidade segue a configuração e as restrições da plataforma; não se promete visibilidade exclusivamente privada para tipos que não aceitam override.

## Multi Task e controles individuais

studio_multi_task enfileira de 2 a 8 tarefas com kind=build/patch na mesma sessão Studio. Cada tarefa retorna ID e status próprios, e o plugin executa sequencialmente no DataModel para evitar conflito de escrita. studio_pause_command, studio_resume_command e studio_cancel_command alteram somente um comando queued ou paused; tarefas running não são interrompidas no meio de um lote, e a ferramenta retorna RUNNING_NOT_INTERRUPTIBLE. studio_command_status consulta cada entrega. Migração adicional: 20261214013000_roforge_studio_command_controls.sql.

## Inserção direta de assets

studio_insert_asset recebe session_id, assetId, assetType (Model, Sound ou Animation), target (serviço do Roblox previamente permitido), name opcional e requestId opcional. O plugin cria instâncias Sound/Animation com os IDs e usa InsertService:LoadAsset para modelos próprios/autorizados. Modelos com LuaSourceContainer são rejeitados antes de serem colocados na experiência. A operação só finaliza após ACK e está sujeita às permissões do Roblox. Não instala scripts vindos de assets externos. Migração adicional: 20261214014000_roforge_studio_insert_assets.sql.
