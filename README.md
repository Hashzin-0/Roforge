# Roforge — Roblox UI Forge

Roforge é um projeto open source para construir interfaces Roblox a partir de uma árvore estruturada de instâncias, consultar o catálogo de classes do Roblox e exportar documentos para Luau.

## Editor visual

O primeiro incremento do motor visual oferece:
- Canvas de edição com artboard de referência 960 × 540.
- Catálogo inicial de classes Roblox com inserção por clique ou arrastar para o canvas.
- Árvore de camadas sincronizada com a seleção no canvas.
- Inspector para nome, posição, dimensões e propriedades catalogadas.
- Movimentação, redimensionamento, pan por espaço/botão do meio e zoom visual.\n- Seleção múltipla por Shift, reordenação de camadas por drag-and-drop, guias centrais e snapping em grade de 8 px.
- Catálogo de `CanvasGroup`, `UIShadow`, `UIGradient`, `UIPadding`, constraints, `UIScale`, `UIGridLayout` e `UIPageLayout`, além de `UIListLayout`, `UICorner` e `UIStroke`.
- Desfazer/refazer durante a sessão.
- Exportação do documento estruturado em JSON e geração de código Luau.

O documento editado usa o mesmo schema versionado consumido pela validação e exportação da API. O preview é uma representação web aproximada das instâncias Roblox, não uma emulação do Roblox Engine nem garantia de paridade visual pixel a pixel.

## Estado e limitações

O editor ainda está em desenvolvimento. O catálogo é parcial. O documento e o histórico permanecem apenas na memória da sessão; ainda não há salvar/abrir na nuvem, autenticação, colaboração, clipboard, múltiplas telas ou transformações em grupo. O pan, snapping, guias centrais e seleção múltipla já possuem suporte inicial. Layouts, constraints, fontes, enums e propriedades avançadas ainda precisam de cobertura e testes no Roblox Studio.

Consulte [a arquitetura do editor](docs/visual-editor.md) e [a arquitetura geral](docs/architecture.md).

## Outros objetivos
- Catálogo pesquisável de classes e componentes oficiais de UI do Roblox.
- API versionada para consulta, validação e geração de árvores de UI por ferramentas e LLMs.
- Biblioteca de Skills com manifesto, versão, licença e proveniência.

## Stack
- Next.js App Router + React + TypeScript
- Zod para validação dos contratos
- Tailwind CSS e CSS modular da aplicação
- Vitest para testes unitários

## Desenvolvimento
```bash
npm install
npm run dev
```

## Verificações
```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## API
- `GET /api/v1/components` — lista o catálogo inicial.
- `GET /api/v1/components/:className` — consulta uma classe.
- `POST /api/v1/ui/validate` — valida uma árvore estruturada.
- `POST /api/v1/ui/export/luau` — exporta uma árvore validada para Luau.

A especificação OpenAPI é mantida em `docs/openapi.yaml`.

## Segurança e limites
O limitador local em memória é apenas uma proteção básica para desenvolvimento e instância única. Em produção com múltiplas instâncias, deve ser substituído por armazenamento compartilhado e operações atômicas (por exemplo, Redis). Nenhum segredo deve ser versionado.

## Licença
MIT. Consulte `LICENSE`.


O editor visual também oferece transformação proporcional de grupos, guias inteligentes de alinhamento, snapping configurável e clipboard interno com regeneração de IDs em subárvores clonadas.
