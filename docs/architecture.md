# Arquitetura inicial do Roforge

## Classificação
Aplicação web full-stack com editor visual de documentos UI, catálogo de classes Roblox, API pública e biblioteca versionada de Skills. A implementação inicial usa Next.js App Router, TypeScript e Zod. Ainda não há persistência, autenticação, upload de Skills ou integração MCP.

## Limites de domínio
- `registry`: metadados de classes e propriedades Roblox.
- `ui`: schema versionado de documentos, valores Roblox serializáveis, validação e exportadores.
- `server`: controles de tráfego e utilitários exclusivos do servidor.
- `app/api/v1`: contratos HTTP versionados.
- `app`: interface web.

## Documento de UI
O documento é uma árvore de instâncias serializável. Cada nó tem identificador, classe, nome, propriedades e filhos. O schema 1.0 aceita valores primitivos e valores Roblox marcados por tipo: `UDim`, `UDim2`, `Vector2`, `Color3`, `EnumItem`, `NumberSequence` e `ColorSequence`. Sequências exigem keypoints ordenados e limites de tempo de 0 a 1. A validação compara tipos de propriedades conhecidas com os metadados do catálogo. Como o catálogo ainda é parcial, classes e propriedades ausentes do catálogo não são rejeitadas apenas por falta de metadados.

## Segurança
- Não executar código Luau fornecido por usuários no servidor.
- Validar todo payload externo com schemas.
- Aplicar limites por rota.
- Não confiar em cabeçalhos de IP sem configuração correta de proxy.
- O limitador atual é em memória e não é apropriado para produção multi-instância.
- Skills externas devem ser tratadas como dados, com manifesto, licença, origem e revisão; nunca executar conteúdo automaticamente.

## Próximas etapas
1. Ampliar e verificar o catálogo a partir da documentação oficial, registrando cobertura e proveniência.
2. Expandir a validação de propriedades por classe e valores Roblox tipados.
3. Tornar o editor uma árvore manipulável com seleção, adição, remoção, reordenação e inspector editável.
4. Validar exportação Luau em Roblox Studio e ampliar tipos serializáveis conforme os componentes suportados.
5. Adicionar testes de rotas, compatibilidade e casos negativos.
6. Adicionar persistência, autenticação e biblioteca de Skills após definir modelo de dados e permissões.
7. Trocar rate limiter em memória por backend compartilhado antes de escalar.
8. Publicar OpenAPI e SDK/MCP após estabilizar contratos.
