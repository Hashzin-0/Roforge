# Roforge Mini MCP — Serverless Vercel

## Resumo
Endpoint **POST /api/mcp** no Next.js App Router com transporte **MCP Streamable HTTP stateless**, compatível com clientes de 2025-03-26, 2025-06-18 e 2025-11-25. Respostas JSON-RPC via application/json; **GET e DELETE retornam 405**, sem sessões longas nem SSE permanente. Não usa Redis, jobs em background nem processo dedicado. Runtime Node.js e limite sugerido de 30s por chamada na Vercel.

A rota fica disponível **apenas quando houver hospedagem/deploy autorizado**; alterações no GitHub não publicam o endpoint por si só.

## Conectar
Configure um cliente MCP com a URL HTTPS do seu deploy no caminho /api/mcp, transporte Streamable HTTP. Exemplo:
- URL: https://SEU-DOMINIO/api/mcp
- Header opcional (quando ROFORGE_MCP_TOKEN estiver configurado): Authorization: Bearer SEU_TOKEN
- Para clientes que enviam Origin, adicione a origem exata em ROFORGE_MCP_ALLOWED_ORIGINS, separada por vírgulas. Nunca use curingas.

## O que é exposto
- **Tools**: discover, describe, execute, search e validate.
- **Resources**: roforge://docs/2d, roforge://docs/3d, roforge://docs/mcp.
- **Prompts**: build-roblox-ui-2d e build-roblox-ui-3d.

Fluxo: tools/list -> discover(domain) -> describe(capability) -> execute(capability, input). Os recursos consumidos compartilham os serviços e validações Zod das APIs **V2 (2D), V2.5 (3D), V3 (catálogo) e V4 (assets)**. Nenhuma operação persiste documentos do usuário no servidor. O cliente preserva o documento retornado e o reenvia para operações posteriores. A exportação RBXMX é feita pelo mesmo exportador do editor, em XML como conteúdo de ferramenta; saídas acima de 750 mil caracteres exigem usar o endpoint REST correspondente.

### Exemplo JSON-RPC
Envie com Content-Type: application/json e Accept: application/json, text/event-stream:

\`\`\`json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"example","version":"1.0"}}}
\`\`\`

\`\`\`json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"execute","arguments":{"capability":"ui.create.2d","input":{"name":"Inventory"}}}}
\`\`\`

## Segurança e limites
- O transporte suporta Bearer estático **opcional** por variável de ambiente ROFORGE_MCP_TOKEN; sem a variável, o MCP fica público, assim como a API existente. Recomenda-se configurar o token em produção se houver custos por execução.
- Verificação de Origin exato para clientes que enviam esse header; sem Origin, clientes server-to-server podem conectar.
- Limite de **2 MB** de request, complexidade máxima de 40 mil nós e 48 níveis de profundidade; JSON-RPC batch não é aceito.
- Rate limit em memória por instância: **45 requests/minuto por identificação de origem**, *não distribuído*. Configurar rate limiting/WAF na borda para produção multi-instância.
- Nenhuma execução de Luau, scripts de Skills ou arquivos enviados; imagens não inspecionadas são rejeitadas pelos serviços dos motores.
- Exportação e testes são estáticos; **não equivalem a execução de Roblox Studio**.
- As respostas não são armazenadas nem retomáveis. Operações demoradas devem ser divididas em chamadas independentes. Sem promessas de tarefas em segundo plano ou processamento persistente.

## Variáveis de ambiente
- ROFORGE_MCP_TOKEN — opcional, segredo Bearer, somente servidor; não usar NEXT_PUBLIC_.
- ROFORGE_MCP_ALLOWED_ORIGINS — opcional, origens adicionais exatas separadas por vírgulas.

## Testes
\`npm run typecheck\`, \`npm run lint\`, \`npm run test\`, \`npm run build\`. O teste \`src/lib/server/mcp-server.test.ts\` verifica inicialização, descoberta, fluxo real 2D, validação, métodos, notificações, autenticação e limites. Integração real com um cliente MCP remoto e validação Roblox Studio continuam necessárias após um deploy permitido.
