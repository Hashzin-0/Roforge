# Comunidade Roforge — contribuições e validação

## Visão geral

Rotas: \`/catalogo/comunidade\` (ranking), \`/catalogo/comunidade/enviar\` (envio), \`/catalogo/comunidade/[id]\` (detalhes, comentários e avaliação) e \`/perfil/[username]\` (perfil de autor). A navegação do catálogo inclui Comunidade.

Conteúdo pode ser Skill, Agent, MCP, API, diretriz, Vault, template, script ou asset. O domínio REST é **V3 para todas as categorias exceto assets** e **V4 exclusivamente para assets**. As ações são simétricas nos dois namespaces.

## Endpoints REST

| Método | V3 / V4 (prefixo: \`/api/v{3,4}/community\`) | Operação |
| --- | --- | --- |
| GET/POST | \`/submissions\` | Listar públicas / enviar novo pacote |
| GET/PATCH/DELETE | \`/submissions/{id}\` | Consultar / editar / excluir |
| GET | \`/submissions/{id}/audit\` | Auditoria privada (autor ou moderador) |
| GET | \`/submissions/{id}/files?path=...\` | URL assinada de download |
| GET | \`/mine\` | Submissões próprias, incluindo quarentena |
| GET | \`/rankings\` | Ranking Hype |
| PUT/DELETE | \`/reactions\` | Estrela e Hype, uma reação de cada tipo por usuário |
| GET/POST | \`/comments/{id}\`, \`/comments\` | Comentários |
| GET/POST | \`/reviews/{id}\`, \`/reviews\` | Avaliações verificadas / envio com duas evidências |
| GET | \`/review-evidence/{id}?stage=before|after\` | URL temporária de evidência |
| POST | \`/reports\` | Denúncia |
| POST | \`/moderation\` | Aprovar/reprovar submissão ou avaliação (somente admin) |

Perfil: \`GET /api/v1/community/profiles/{username}\`, \`GET/PATCH /api/v1/community/profiles/me\`.

Escritas exigem \`Authorization: Bearer <JWT Supabase>\` (Google OAuth) e validação \`auth.getUser\` no servidor. A credencial de servidor \`SUPABASE_SECRET_KEY\` (preferível) ou \`SUPABASE_SERVICE_ROLE_KEY\` deve existir **exclusivamente no servidor**. Sem ela, o módulo retorna HTTP 503 em vez de permitir gravações inseguras. A migração SQL é \`supabase/migrations/20261213173000_roforge_community.sql\`. Bucket privado: \`roforge-community-private\`.

## Quarentena e antivírus

Todas as submissões chamam o motor existente \`auditCapabilityWithAntivirus\`. Se houver achado bloqueante, a submissão recebe estado \`blocked\` e os arquivos não são armazenados. Arquivos estáticos sem indicadores críticos só são publicados automaticamente quando **o scanner ClamAV/YARA está configurado e concluiu com estado clean**, e a análise estática retornou \`no-static-indicators\`. Falha, scanner ausente ou achados de revisão mantêm o pacote privado em \`review\`. A equipe pode moderar manualmente, mas não pode aprovar status \`blocked\`. Pacotes não são executados e downloads públicos usam links assinados de 60 segundos.

Uploads do formulário limitam o tamanho individual a 1 MB; o scanner existente aplica limite total de 1,5 MB e demais limites próprios. Binários continuam restritos pela auditoria de pacotes. Arquivos maiores exigirão fluxo de upload em partes, scanner isolado e validação adicional; **não** é permitido burlar o scanner para publicá-los.

## Evidências e credibilidade

Cada avaliação exige descrição da tarefa, relatório, classificação e **dois arquivos reais**: print/vídeo da Skill em uso com identificação e print/vídeo do resultado. Formatos: PNG/JPEG/MP4 (até 1,5 MB cada, por limite do scanner atual). O servidor verifica assinatura de arquivo e requer resultado **clean** do antivírus em ambos; não existe autorização de upload quando o scanner está desabilitado. Evidências permanecem privadas e aguardam verificação humana. Não é permitido autoavaliar nem enviar mais de uma avaliação por usuário e versão.

Após aprovação humana, cada avaliação contribui com Excelente=100, Bom=80, Regular=50, Ruim=25 ou Péssimo=0. O índice é a média das pontuações verificadas; **80% ou mais é Excelente** e menos de 80% é Ruim. O selo automático "Aprovado pela comunidade" requer pelo menos 5 avaliações verificadas e índice >=80. Atualização de metadados não altera os arquivos e mantém o status de auditoria; para substituir arquivos, a nova versão deve ser enviada como nova submissão auditada. O catálogo não tenta revalidar um arquivo antigo usando apenas um formulário de metadados. O selo "Aprovado pelo Roforge" depende exclusivamente de moderação com claim \`app_metadata.roforge_role=admin\`. Estrelas e Hype são independentes da eficácia e um usuário pode conceder no máximo uma reação de cada tipo por publicação. Perfis e créditos levam à página pública do autor.

## Segurança e limites operacionais

A migração aplica RLS a todas as tabelas; público vê apenas publicações aprovadas, avaliações verificadas e perfis públicos. Clientes anônimos/autenticados têm apenas \`SELECT\` nos novos objetos: mutações passam por servidor autenticado e serviço privilegiado. Bucket sem políticas de acesso direto por usuário e \`public=false\`. Não há garantia de detecção absoluta de malware nem de que evidências verificadas representam testes independentes de fato. Revisão humana e antifraude operacional são indispensáveis. Contadores são calculados a partir dos registros, e o ranking agrega uma amostra máxima de 500 publicações por namespace; resultados de catálogos muito grandes exigirão ranking materializado/paginado.

## MCP

O servidor \`/api/mcp\` expõe \`community_upload\`, \`community_list\`, \`community_status\`, \`community_audit\`, \`community_update\`, \`community_delete\`, \`community_star\`, \`community_hype\`, \`community_comment\`, \`community_comments\`, \`community_review\`, \`community_reviews\`, \`community_evidence\`, \`community_rankings\`, \`community_profile\`, \`community_profile_update\`, \`community_report\` e \`community_moderate\`. A propriedade \`namespace\` aceita \`v3\` ou \`v4\`, a API V1 trata perfis. Ferramentas com escrita exigem JWT Supabase autenticado. O transporte limita o JSON a 2 MB: evidências grandes devem ser enviadas pela API com suporte de scanner; MCP não permite ignorar verificação.
