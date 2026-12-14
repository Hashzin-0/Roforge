# Roforge Studio

Plugin oficial em desenvolvimento para construir e atualizar documentos do Roforge diretamente no Roblox Studio.

## Instalação

Abra o arquivo RoforgeStudio.plugin.lua no Roblox Studio e salve como Local Plugin usando o fluxo de criação de plugins do Studio. O código neste repositório é o fonte do plugin, não um pacote da Creator Store já publicado.

Abra o painel Roforge Studio no menu Plugins. Configure a URL HTTPS do backend, solicite studio_pair à LLM com OAuth Roforge autenticado e cole o código de pareamento no plugin. Use Iniciar Live Build e studio_sessions para encontrar a sessão.

Suporta Direct Build 2D/3D, Live Build incremental, Multi Edit, confirmações, controle de versão por IDs e vínculo de Asset IDs já existentes. Não executa scripts remotos ou publica arquivos em Roblox automaticamente. A hospedagem, migração SQL e testes reais no Studio são pré-requisitos.

Documentação completa: docs/roforge-studio.md.

## Publicação de assets

O Open Cloud funciona no backend Roforge, não no plugin local. Após autorizar a conta Roblox com studio_asset_connect, use studio_asset_publish com bindings para preencher ImageLabels, Sounds, Animations e outros objetos quando aprovados. A configuração exige credenciais OAuth Roblox e uma origem HTTPS. Os uploads são limitados a custo esperado de zero Robux.

## Seleção nativa

`studio_get_selection` acompanha a seleção atual do Studio (até 50 instâncias); `studio_select` seleciona nós administrados pelo Roforge e `studio_edit_selection` aplica alterações de propriedades permitidas usando uma revisão validada. Por padrão, nenhuma edição externa é autorizada: ative "Edição externa: Permitida" no plugin somente quando quiser manipular objetos selecionados que não foram criados pelo Roforge.

## Uso no VS Code

O Roforge Studio executa no **Roblox Studio**, mesmo quando a LLM é utilizada no VS Code. Basta conectar a IA ao MCP Roforge e instalar o plugin no Studio: **não é preciso Rojo**. Rojo é uma opção **separada** para quem também quer sincronizar arquivos locais Luau do VS Code para o Studio. Confira `docs/roforge-studio.md`.

Para sincronizar **somente scripts do jogo** no VS Code, o Roblox Studio também inclui a Sincronização de Script nativa, sem Rojo. Para sincronizar hierarquias mais amplas a partir de arquivos, Rojo continua sendo uma ferramenta opcional independente.

## HUD 3D x painéis no mundo

Com `spatialTarget:"hud"`, o plugin cria o rig de Parts identificado pelo documento, SurfaceGuis ativas em StarterGui (replicadas em PlayerGui) com Adornee e um LocalScript local de runtime confiável que posiciona cada Part relativamente à câmera do jogador. Animadores podem alterar o CFrameValue `RoforgeHudPose` em cada Part, sem limitar a orientação durante órbitas. Com `spatialTarget:"world"` o rig permanece no Workspace nas coordenadas configuradas. Não se usa ViewportFrame para renderizar o conteúdo de SurfaceGui; ViewportFrame continua disponível para modelos 3D separados.
