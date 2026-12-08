# Arquitetura inicial do Roforge

## Classificação
Aplicação web full-stack com editor visual de documentos UI, catálogo de classes Roblox, API pública e biblioteca versionada de Skills. A implementação usa Next.js App Router, React, TypeScript e Zod. O editor visual possui fluxo funcional no cliente, mas ainda não tem persistência de projetos nem sincronização entre dispositivos.

## Limites de domínio
- `registry`: metadados de classes e propriedades Roblox.
- `ui`: schema versionado de documentos, valores Roblox serializáveis, validação, operações imutáveis de árvore e exportadores.
- `components/editor`: apresentação do editor, canvas, árvore de camadas, inspector e interações de ponteiro.
- `server`: controles de tráfego e utilitários exclusivos do servidor.
- `app/api/v1`: contratos HTTP versionados.
- `app`: rotas e composição da interface.
- `skills`: pacotes de instruções especializadas versionadas. Cada pacote possui entrypoint, manifesto, gatilhos de ativação, referências progressivas, exemplos, fontes/créditos, checklist e changelog. Skills são conteúdo documental e não código executável.

## Documento de UI
O documento é uma árvore de instâncias serializável. Cada nó tem identificador, classe, nome, propriedades e filhos. O schema 1.0 aceita valores primitivos e valores Roblox marcados por tipo: `UDim`, `UDim2`, `Vector2`, `Color3`, `EnumItem`, `NumberSequence` e `ColorSequence`. Sequências exigem keypoints ordenados e limites de tempo de 0 a 1. A validação compara tipos de propriedades conhecidas com os metadados do catálogo. Como o catálogo ainda é parcial, classes e propriedades ausentes do catálogo não são rejeitadas apenas por falta de metadados.

## Motor visual — estado atual
- O canvas representa o documento como árvore de instâncias, e não como um mockup separado.
- A seleção é compartilhada entre canvas, camadas e inspector.
- Adição, remoção, renomeação e alteração de propriedades operam sobre o mesmo documento.
- O canvas oferece movimentação e redimensionamento por ponteiro para elementos posicionados.
- Histórico local de desfazer/refazer cobre operações realizadas pela interface.
- Exportação JSON preserva o documento e exportação Luau reutiliza o serializador existente.
- O editor suporta pan, zoom, snapping configurável, guias inteligentes, seleção múltipla, transformação de grupos e clipboard transitório com regeneração de IDs.
- O preview web é uma representação de edição aproximada das classes Roblox catalogadas; não substitui o Roblox Studio nem garante paridade pixel a pixel com o engine.

## Limitações atuais do editor
- O catálogo contém somente um subconjunto inicial de classes e metadados.
- Layouts Roblox avançados, constraints, fontes, rich text, nine-slice, estados de interação, eventos e enums completos ainda não estão implementados no renderizador.
- Não há salvar/abrir na nuvem, colaboração, versionamento de projeto ou importação de arquivos.
- O histórico e clipboard atuais existem apenas durante a sessão; recarregar a página reinicia o documento.
- Exportação deve ser revisada e testada no Roblox Studio antes de uso em produção.

## Segurança
- Não executar código Luau fornecido por usuários no servidor.
- Validar todo payload externo com schemas.
- Aplicar limites por rota.
- Não confiar em cabeçalhos de IP sem configuração correta de proxy.
- O limitador atual é em memória e não é apropriado para produção multi-instância.
- Skills externas devem ser tratadas como dados, com manifesto, licença, origem e revisão; nunca executar conteúdo automaticamente.

## Biblioteca de Skills
A skill `anime-panels` está em `skills/anime-panels/`. Sua versão 2.0.0 usa progressive disclosure: o entrypoint mantém apenas regras essenciais e workflow; guias especializados, receitas, referências visuais, exemplos e QA ficam em arquivos separados. O manifesto descreve versão, compatibilidade, licença, tags e proveniência. O script `skills/anime-panels/scripts/validate.mjs` verifica a estrutura documental e links relativos.

A estrutura da skill foi adaptada como padrão de organização a partir do [RbxUiStudio](https://github.com/MarkRuiz00/RbxUiStudio), cujo código e documentação são MIT. Atribuição e aviso de licença estão preservados em `skills/anime-panels/SOURCES.md`. Imagens, vídeos, PSDs, RBXMs e assets de terceiros são apenas referenciados; não são redistribuídos.

## Herança do registry Roblox
O registry mantém classes concretas separadas de grupos de propriedades herdadas. `getComponentProperties` compõe metadados de `GuiObject`, `GuiButton`, texto e imagem com as propriedades específicas da classe. O schema, a criação de nós e o inspetor compartilham essa resolução para evitar divergência entre o que aparece no editor e o que é validado. A cobertura de propriedades permanece parcial e limitada aos tipos serializáveis implementados.

## Catálogo adicional de componentes UI
O registry inclui `CanvasGroup` e modificadores oficiais como `UIShadow`, `UIGradient`, `UIPadding`, `UIAspectRatioConstraint`, `UISizeConstraint`, `UITextSizeConstraint` e `UIScale`. O preview browser aplica aproximações CSS onde possível, sem alegar equivalência com o renderizador do Roblox Engine.

O catálogo também cobre layouts `UIGridLayout` e `UIPageLayout`, que compartilham metadados de `UIGridStyleLayout`. `UIGridLayout` tem prévia CSS Grid aproximada; `UIPageLayout` é serializado e inspecionado, mas suas transições e entradas de navegação não são executadas no preview.

## Transformações de grupo e clipboard
O editor suporta movimento e redimensionamento proporcional de seleções de irmãos, guias inteligentes por bordas/centros no artboard raiz, snapping configurável e clipboard transitório com regeneração recursiva de IDs. A manipulação geométrica calcula limites efetivos com as dimensões do contêiner pai e respeita `AnchorPoint`; os componentes Scale de `UDim2` são preservados durante movimento e redimensionamento.
