# Comunidade Roforge — contribuições e validação

## Visão geral

Rotas: \`/catalogo/comunidade\` (ranking), \`/catalogo/comunidade/enviar\` (envio), \`/catalogo/comunidade/[id]\` (detalhes, comentários e avaliação) e \`/perfil/[username]\` (perfil de autor). A navegação do catálogo inclui Comunidade.

Conteúdo pode ser Skill, Agent, MCP, API, diretriz, Vault, template, script ou asset. O domínio REST é **V3 para todas as categorias exceto assets** e **V3.5 exclusivamente para assets**. As ações são simétricas nos dois namespaces.

## Endpoints REST

| Método | V3 / V3.5 (prefixo: \`/api/{v3,v3.5}/community\`) | Operação |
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

O servidor \`/api/mcp\` expõe \`community_upload\`, \`community_list\`, \`community_status\`, \`community_audit\`, \`community_update\`, \`community_delete\`, \`community_star\`, \`community_hype\`, \`community_comment\`, \`community_comments\`, \`community_review\`, \`community_reviews\`, \`community_evidence\`, \`community_rankings\`, \`community_profile\`, \`community_profile_update\`, \`community_report\` e \`community_moderate\`. A propriedade \`namespace\` aceita \`v3\` ou \`v3.5\`, a API V1 trata perfis. Ferramentas com escrita exigem JWT Supabase autenticado. O transporte limita o JSON a 2 MB: evidências grandes devem ser enviadas pela API com suporte de scanner; MCP não permite ignorar verificação.


## Discussões, pedidos, following, notificações e versões

Comentários positivos, negativos ou neutros são separados das avaliações verificadas. Cards exibem total de avaliações, ▲ positivas (Excelente/Bom) e ▼ negativas (Ruim/Péssimo), sem contar Regular como positiva ou negativa.

Discussões abertas e fechadas têm tópicos e respostas. Pedidos usam três páginas: pendentes (não visto/visto), andamento (analisando/em andamento) e finalizados (finalizado/recusado/duplicado). Alterar um status dentro do grupo muda apenas o indicador da mesma página. Votos de apoio a pedidos são únicos por usuário.

Following de autores: GET /api/v1/community/follows, GET/PUT/DELETE /api/v1/community/follows/{author_id}. A lista de categorias vazia significa todas; caso contrário, apenas as categorias escolhidas geram avisos de novas publicações.

Acompanhamento de publicação: GET /watches/{id}, GET /watches, PUT/DELETE /watches com on_release, on_security, on_support, on_discussion e on_request. Central: GET /api/v1/community/notifications, PATCH /notifications/{id}, POST /notifications/read-all. As notificações ficam no banco com RLS, Supabase Realtime e atualização periódica enquanto a página está aberta; não há envio por e-mail ou push externo.

Versões: GET /versions/{submission_id}, POST /versions (submission_id, version, changelog, files), GET /versions/{submission_id}/download?version=...&path=... . Uma versão nova tem auditoria própria e armazenamento privado, nunca herda a aprovação anterior. Arquivos pendentes não substituem a versão vigente. O autor vê as versões pendentes; somente versões aprovadas podem ser baixadas. A promoção usa uma transação de Postgres restrita ao serviço.

Manutenção da publicação: PATCH /support/{id} com active, limited, paused, discontinued, one_off ou unspecified. A V3 cobre Skills/Agents/MCPs e outras capacidades; a V3.5 cobre assets. Operações em escrita requerem JWT Supabase validado.

MCP expõe community_follow, community_unfollow, community_follows, community_notifications, community_notification_read, community_notification_read_all, community_watch, community_unwatch, community_watches, community_threads, community_thread_create, community_thread_detail, community_thread_status, community_thread_reply, community_request_vote, community_versions, community_version_upload, community_version_download e community_support.

**Indicador de leitura do pedido:** o autor abre o tópico e a interface aciona POST /thread/{id}/seen. Se ainda estiver não visto, passa automaticamente para visto sem mudar da página de pendentes; a operação exige propriedade da publicação, é idempotente e possui ferramenta MCP community_request_seen.


### Nova segmentação de API

- V0: utilitários gerais, sistema, conversão, instalação, auditoria e configuração.
- V0.5: documentação e OpenAPI; V1: usuários, perfis, following e notificações.
- V3: publicações de capacidades; V3.5: publicações de assets.
- Os endpoints antigos da V1 geral, V1.5 e V4 ficam disponíveis temporariamente por compatibilidade; clientes novos devem usar o endereço oficial.
- No card, somente o **chip de polaridade de avaliações** é compacto (`▲ N` e `▼ N`); as demais métricas e informações permanecem.


### Roforge Evidence Engine — etapa técnica inicial

`POST /api/v3/community/evidence-precheck` e `POST /api/v3.5/community/evidence-precheck` (JWT obrigatório) recebem `{before:{mediaType,content},after:{mediaType,content}}`. A entrada valida assinaturas de PNG/JPEG/MP4 e limite de 1,5 MB por arquivo, calcula SHA-256 e sinaliza anexos idênticos antes/depois. O MCP expõe `community_evidence_precheck`. O envio de avaliações executa essa triagem e antivírus antes de persistir as evidências; anexos idênticos são recusados. Arquivos distintos **não** comprovam presença da skill, execução ou nexo causal. O resultado permanece pendente de verificação humana; OCR, análise semântica Gemini, execução autenticada e telemetria não estão ativos nesta etapa.
