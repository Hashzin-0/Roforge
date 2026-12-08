# Arquitetura inicial do Roforge

## Classificação
Aplicação web full-stack com editor visual de documentos UI, catálogo de classes Roblox, API pública e biblioteca versionada de Skills. A implementação inicial usa Next.js App Router, TypeScript e Zod. Ainda não há persistência, autenticação, upload de Skills ou integração MCP.

## Limites de domínio
- `registry`: metadados de classes e propriedades Roblox.
- `ui`: schema versionado de documentos, validação e exportadores.
- `server`: controles de tráfego e utilitários exclusivos do servidor.
- `app/api/v1`: contratos HTTP versionados.
- `app`: interface web.

## Documento de UI
O documento é uma árvore de instâncias serializável. Cada nó tem identificador, classe, nome, propriedades e filhos. A versão do schema é explícita. Valores tipados complexos do Roblox (UDim2, Color3, Enum, Vector2, NumberSequence e ColorSequence) exigirão uma representação tipada própria antes da exportação completa.

## Segurança
- Não executar código Luau fornecido por usuários no servidor.
- Validar todo payload externo com schemas.
- Aplicar limites por rota.
- Não confiar em cabeçalhos de IP sem configuração correta de proxy.
- O limitador atual é em memória e não é apropriado para produção multi-instância.
- Skills externas devem ser tratadas como dados, com manifesto, licença, origem e revisão; nunca executar conteúdo automaticamente.

## Próximas etapas
1. Ampliar e verificar o catálogo a partir da documentação oficial.
2. Implementar representação tipada de valores Roblox e validação de propriedades por classe.
3. Tornar o editor uma árvore manipulável com seleção, adição, remoção, reordenação e inspector editável.
4. Implementar exportador Luau completo com serialização segura de tipos e nomes de variáveis sem colisão.
5. Adicionar testes de schema, exportação e rotas.
6. Adicionar persistência, autenticação e biblioteca de Skills após definir modelo de dados e permissões.
7. Trocar rate limiter em memória por backend compartilhado antes de escalar.
8. Publicar OpenAPI e SDK/MCP após estabilizar contratos.
