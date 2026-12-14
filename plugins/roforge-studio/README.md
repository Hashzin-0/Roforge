# Roforge Studio

Plugin oficial em desenvolvimento para construir e atualizar documentos do Roforge diretamente no Roblox Studio.

## Instalação

Abra o arquivo RoforgeStudio.plugin.lua no Roblox Studio e salve como Local Plugin usando o fluxo de criação de plugins do Studio. O código neste repositório é o fonte do plugin, não um pacote da Creator Store já publicado.

Abra o painel Roforge Studio no menu Plugins. Configure a URL HTTPS do backend, solicite studio_pair à LLM com OAuth Roforge autenticado e cole o código de pareamento no plugin. Use Iniciar Live Build e studio_sessions para encontrar a sessão.

Suporta Direct Build 2D/3D, Live Build incremental, Multi Edit, confirmações, controle de versão por IDs e vínculo de Asset IDs já existentes. Não executa scripts remotos ou publica arquivos em Roblox automaticamente. A hospedagem, migração SQL e testes reais no Studio são pré-requisitos.

Documentação completa: docs/roforge-studio.md.

## Publicação de assets

O Open Cloud funciona no backend Roforge, não no plugin local. Após autorizar a conta Roblox com studio_asset_connect, use studio_asset_publish com bindings para preencher ImageLabels, Sounds, Animations e outros objetos quando aprovados. A configuração exige credenciais OAuth Roblox e uma origem HTTPS. Os uploads são limitados a custo esperado de zero Robux.
