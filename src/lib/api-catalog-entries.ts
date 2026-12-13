import type { CatalogItem } from "./catalog";
const endpointDefinitions: Array<[string,string,string,"GET"|"POST",string,string]> = [
  ["phase4-v3--community-resources-get","Buscar todos os tipos de recursos catalogados","v3","GET","/api/v3/community/resources","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-relations-post","Propor ou registrar vínculo de dependência e combinação","v3","POST","/api/v3/community/relations","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-relations-post","Propor ou registrar vínculo de dependência e combinação","v3.5","POST","/api/v3.5/community/relations","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-relations--resource-key--get","Consultar requisitos, incompatibilidades e combinações","v3","GET","/api/v3/community/relations/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-relations--resource-key--get","Consultar requisitos, incompatibilidades e combinações","v3.5","GET","/api/v3.5/community/relations/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-dependency-tree--resource-key--get","Analisar árvore transitiva e ciclos de dependências","v3","GET","/api/v3/community/dependency-tree/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-dependency-tree--resource-key--get","Analisar árvore transitiva e ciclos de dependências","v3.5","GET","/api/v3.5/community/dependency-tree/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-suggestions--resource-key--get","Sugerir recursos semelhantes por tags e metadados","v3","GET","/api/v3/community/suggestions/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-suggestions--resource-key--get","Sugerir recursos semelhantes por tags e metadados","v3.5","GET","/api/v3.5/community/suggestions/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections-get","Listar ou criar coleções públicas","v3","GET","/api/v3/community/collections","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections-post","Listar ou criar coleções públicas","v3","POST","/api/v3/community/collections","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections-get","Listar ou criar coleções públicas","v3.5","GET","/api/v3.5/community/collections","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections-post","Listar ou criar coleções públicas","v3.5","POST","/api/v3.5/community/collections","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections-mine-get","Listar coleções próprias com todas visibilidades","v3","GET","/api/v3/community/collections/mine","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections-mine-get","Listar coleções próprias com todas visibilidades","v3.5","GET","/api/v3.5/community/collections/mine","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections-following-get","Listar coleções seguidas","v3","GET","/api/v3/community/collections/following","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections-following-get","Listar coleções seguidas","v3.5","GET","/api/v3.5/community/collections/following","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections-for--resource-key--get","Identificar coleções que incluem uma Skill, agent, MCP, Vault ou asset","v3","GET","/api/v3/community/collections/for/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections-for--resource-key--get","Identificar coleções que incluem uma Skill, agent, MCP, Vault ou asset","v3.5","GET","/api/v3.5/community/collections/for/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collections--id--get","Detalhar, modificar ou excluir coleção","v3","GET","/api/v3/community/collections/{id}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collections--id--get","Detalhar, modificar ou excluir coleção","v3.5","GET","/api/v3.5/community/collections/{id}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-collection-items-post","Adicionar recurso à coleção","v3","POST","/api/v3/community/collection-items","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-collection-items-post","Adicionar recurso à coleção","v3.5","POST","/api/v3.5/community/collection-items","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-roadmap--resource-key--get","Consultar roadmap com estados e versões previstas","v3","GET","/api/v3/community/roadmap/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-roadmap--resource-key--get","Consultar roadmap com estados e versões previstas","v3.5","GET","/api/v3.5/community/roadmap/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-roadmap-post","Criar etapa do roadmap da publicação","v3","POST","/api/v3/community/roadmap","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-roadmap-post","Criar etapa do roadmap da publicação","v3.5","POST","/api/v3.5/community/roadmap","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-roadmap-from-request-post","Transformar pedido existente em etapa de roadmap","v3","POST","/api/v3/community/roadmap/from-request","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-roadmap-from-request-post","Transformar pedido existente em etapa de roadmap","v3.5","POST","/api/v3.5/community/roadmap/from-request","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-faq--resource-key--get","Ler perguntas e respostas oficiais por publicação","v3","GET","/api/v3/community/faq/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-faq--resource-key--get","Ler perguntas e respostas oficiais por publicação","v3.5","GET","/api/v3.5/community/faq/{resource_key}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-faq-post","Criar pergunta frequente","v3","POST","/api/v3/community/faq","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-faq-post","Criar pergunta frequente","v3.5","POST","/api/v3.5/community/faq","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-faq-from-discussion-post","Converter resposta de discussão em FAQ","v3","POST","/api/v3/community/faq/from-discussion","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-faq-from-discussion-post","Converter resposta de discussão em FAQ","v3.5","POST","/api/v3.5/community/faq/from-discussion","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-showcases-get","Explorar Showcases e enviar demonstração com mídia auditada","v3","GET","/api/v3/community/showcases","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-showcases-post","Explorar Showcases e enviar demonstração com mídia auditada","v3","POST","/api/v3/community/showcases","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-showcases-get","Explorar Showcases e enviar demonstração com mídia auditada","v3.5","GET","/api/v3.5/community/showcases","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-showcases-post","Explorar Showcases e enviar demonstração com mídia auditada","v3.5","POST","/api/v3.5/community/showcases","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-showcases-mine-get","Consultar demonstrações próprias, inclusive pendentes","v3","GET","/api/v3/community/showcases/mine","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-showcases-mine-get","Consultar demonstrações próprias, inclusive pendentes","v3.5","GET","/api/v3.5/community/showcases/mine","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3--community-showcases--id--get","Detalhar, editar, moderar ou remover Showcase","v3","GET","/api/v3/community/showcases/{id}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v3-5--community-showcases--id--get","Detalhar, editar, moderar ou remover Showcase","v3.5","GET","/api/v3.5/community/showcases/{id}","Fase 4: Dependências, coleções, roadmap, FAQ e Showcase"],
  ["phase4-v1--community-collections-get","Listar ou criar coleções públicas","v1","GET","/api/v1/community/collections","Recursos pessoais de coleção"],
  ["phase4-v1--community-collections-post","Listar ou criar coleções públicas","v1","POST","/api/v1/community/collections","Recursos pessoais de coleção"],
  ["phase4-v1--community-collections-mine-get","Listar coleções próprias com todas visibilidades","v1","GET","/api/v1/community/collections/mine","Recursos pessoais de coleção"],
  ["phase4-v1--community-collections-following-get","Listar coleções seguidas","v1","GET","/api/v1/community/collections/following","Recursos pessoais de coleção"],
  ["phase4-v1--community-collections-for--resource-key--get","Identificar coleções que incluem uma Skill, agent, MCP, Vault ou asset","v1","GET","/api/v1/community/collections/for/{resource_key}","Recursos pessoais de coleção"],
  ["phase4-v1--community-collections--id--get","Detalhar, modificar ou excluir coleção","v1","GET","/api/v1/community/collections/{id}","Recursos pessoais de coleção"],
  ["phase4-v1--community-collection-items-post","Adicionar recurso à coleção","v1","POST","/api/v1/community/collection-items","Recursos pessoais de coleção"],
  ["community-request-seen-v3","Marcar pedido como visto","v3","POST","/api/v3/community/thread/{id}/seen","Autor visualiza o pedido, indicador não visto muda para visto"],
  ["community-request-seen-v3-5","Marcar pedido de asset como visto","v3.5","POST","/api/v3.5/community/thread/{id}/seen","Autor visualiza o pedido sem mudar a página"],
  ["community-evidence-precheck-v3","Pré-verificar evidências de capacidade","v3","POST","/api/v3/community/evidence-precheck","Triagem local antes/depois, sem comprovação automática de uso"],
  ["community-evidence-precheck-v3-5","Pré-verificar evidências de asset","v3.5","POST","/api/v3.5/community/evidence-precheck","Triagem local antes/depois, sem comprovação automática de uso"],
  ["community-social-v1-community-follows-get", "Consultar autores seguidos e filtros", "v1", "GET", "/api/v1/community/follows", "Community social, versões, following e alertas"],
  ["community-social-v1-community-follows-author-id-get", "Seguir autor, consultar e atualizar categorias", "v1", "GET", "/api/v1/community/follows/{author_id}", "Community social, versões, following e alertas"],
  ["community-social-v1-community-notifications-get", "Notificações e contagem não lida", "v1", "GET", "/api/v1/community/notifications", "Community social, versões, following e alertas"],
  ["community-social-v1-community-notifications-read-all-post", "Marcar todas como lidas", "v1", "POST", "/api/v1/community/notifications/read-all", "Community social, versões, following e alertas"],
  ["community-social-v3-community-threads-submission-id-get", "Listar discussões ou pedidos agrupados por status", "v3", "GET", "/api/v3/community/threads/{submission_id}", "Community social, versões, following e alertas"],
  ["community-social-v3-community-threads-post", "Criar discussão ou pedido", "v3", "POST", "/api/v3/community/threads", "Community social, versões, following e alertas"],
  ["community-social-v3-community-thread-id-get", "Ler tópico e alterar status autorizado", "v3", "GET", "/api/v3/community/thread/{id}", "Community social, versões, following e alertas"],
  ["community-social-v3-community-thread-replies-post", "Responder ao tópico", "v3", "POST", "/api/v3/community/thread-replies", "Community social, versões, following e alertas"],
  ["community-social-v3-community-watches-get", "Listar e gerenciar acompanhamento individual", "v3", "GET", "/api/v3/community/watches", "Community social, versões, following e alertas"],
  ["community-social-v3-community-watches-id-get", "Consultar acompanhamento da publicação", "v3", "GET", "/api/v3/community/watches/{id}", "Community social, versões, following e alertas"],
  ["community-social-v3-community-versions-post", "Enviar versão nova auditada com changelog", "v3", "POST", "/api/v3/community/versions", "Community social, versões, following e alertas"],
  ["community-social-v3-community-versions-submission-id-get", "Listar versões e lançamentos pendentes próprios", "v3", "GET", "/api/v3/community/versions/{submission_id}", "Community social, versões, following e alertas"],
  ["community-social-v3-community-versions-submission-id-download-get", "Obter download temporário da versão aprovada", "v3", "GET", "/api/v3/community/versions/{submission_id}/download", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-threads-submission-id-get", "Listar discussões ou pedidos agrupados por status", "v3.5", "GET", "/api/v3.5/community/threads/{submission_id}", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-threads-post", "Criar discussão ou pedido", "v3.5", "POST", "/api/v3.5/community/threads", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-thread-id-get", "Ler tópico e alterar status autorizado", "v3.5", "GET", "/api/v3.5/community/thread/{id}", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-thread-replies-post", "Responder ao tópico", "v3.5", "POST", "/api/v3.5/community/thread-replies", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-watches-get", "Listar e gerenciar acompanhamento individual", "v3.5", "GET", "/api/v3.5/community/watches", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-watches-id-get", "Consultar acompanhamento da publicação", "v3.5", "GET", "/api/v3.5/community/watches/{id}", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-versions-post", "Enviar versão nova auditada com changelog", "v3.5", "POST", "/api/v3.5/community/versions", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-versions-submission-id-get", "Listar versões e lançamentos pendentes próprios", "v3.5", "GET", "/api/v3.5/community/versions/{submission_id}", "Community social, versões, following e alertas"],
  ["community-social-v3.5-community-versions-submission-id-download-get", "Obter download temporário da versão aprovada", "v3.5", "GET", "/api/v3.5/community/versions/{submission_id}/download", "Community social, versões, following e alertas"],
  ["community-profile-public", "Perfil público de autores", "v1", "GET", "/api/v1/community/profiles/{username}", "Consulta biografia, projetos e contribuições"],
  ["community-profile-me", "Perfil autenticado", "v1", "GET", "/api/v1/community/profiles/me", "Dados pessoais e atualização do perfil"],
  ["community-v3-community-submissions-get", "Comunidade: Listar contribuições aprovadas e enviar pacote auditado", "v3", "GET", "/api/v3/community/submissions", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-submissions-post", "Comunidade: Listar contribuições aprovadas e enviar pacote auditado", "v3", "POST", "/api/v3/community/submissions", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-submissions-get", "Comunidade: Listar contribuições aprovadas e enviar pacote auditado", "v3.5", "GET", "/api/v3.5/community/submissions", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-submissions-post", "Comunidade: Listar contribuições aprovadas e enviar pacote auditado", "v3.5", "POST", "/api/v3.5/community/submissions", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-submissions-id-get", "Comunidade: Detalhe, atualização ou exclusão de submissão", "v3", "GET", "/api/v3/community/submissions/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-submissions-id-get", "Comunidade: Detalhe, atualização ou exclusão de submissão", "v3.5", "GET", "/api/v3.5/community/submissions/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-submissions-id-audit-get", "Comunidade: Consultar a auditoria da submissão (autor ou moderador)", "v3", "GET", "/api/v3/community/submissions/{id}/audit", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-submissions-id-audit-get", "Comunidade: Consultar a auditoria da submissão (autor ou moderador)", "v3.5", "GET", "/api/v3.5/community/submissions/{id}/audit", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-submissions-id-files-get", "Comunidade: Obter URL temporária para arquivo autorizado", "v3", "GET", "/api/v3/community/submissions/{id}/files", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-submissions-id-files-get", "Comunidade: Obter URL temporária para arquivo autorizado", "v3.5", "GET", "/api/v3.5/community/submissions/{id}/files", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-mine-get", "Comunidade: Consultar submissões próprias, incluindo pendentes", "v3", "GET", "/api/v3/community/mine", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-mine-get", "Comunidade: Consultar submissões próprias, incluindo pendentes", "v3.5", "GET", "/api/v3.5/community/mine", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-rankings-get", "Comunidade: Top da comunidade por Hype", "v3", "GET", "/api/v3/community/rankings", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-rankings-get", "Comunidade: Top da comunidade por Hype", "v3.5", "GET", "/api/v3.5/community/rankings", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-comments-post", "Comunidade: Criar comentário", "v3", "POST", "/api/v3/community/comments", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-comments-post", "Comunidade: Criar comentário", "v3.5", "POST", "/api/v3.5/community/comments", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-comments-id-get", "Comunidade: Consultar comentários e remover comentário próprio", "v3", "GET", "/api/v3/community/comments/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-comments-id-get", "Comunidade: Consultar comentários e remover comentário próprio", "v3.5", "GET", "/api/v3.5/community/comments/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-reviews-post", "Comunidade: Enviar avaliação com evidências", "v3", "POST", "/api/v3/community/reviews", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-reviews-post", "Comunidade: Enviar avaliação com evidências", "v3.5", "POST", "/api/v3.5/community/reviews", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-reviews-id-get", "Comunidade: Listar avaliações comprovadas e verificadas", "v3", "GET", "/api/v3/community/reviews/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-reviews-id-get", "Comunidade: Listar avaliações comprovadas e verificadas", "v3.5", "GET", "/api/v3.5/community/reviews/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-review-evidence-id-get", "Comunidade: Obter URL assinada de evidência verificada", "v3", "GET", "/api/v3/community/review-evidence/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-review-evidence-id-get", "Comunidade: Obter URL assinada de evidência verificada", "v3.5", "GET", "/api/v3.5/community/review-evidence/{id}", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-reports-post", "Comunidade: Denunciar conteúdo", "v3", "POST", "/api/v3/community/reports", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-reports-post", "Comunidade: Denunciar conteúdo", "v3.5", "POST", "/api/v3.5/community/reports", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3-community-moderation-post", "Comunidade: Aprovar ou reprovar conteúdo (administrador)", "v3", "POST", "/api/v3/community/moderation", "Comunidade, segurança e avaliações com evidências"],
  ["community-v3.5-community-moderation-post", "Comunidade: Aprovar ou reprovar conteúdo (administrador)", "v3.5", "POST", "/api/v3.5/community/moderation", "Comunidade, segurança e avaliações com evidências"],
  ["mcp-serverless", "Roforge MCP Serverless", "v0.5", "POST", "/api/mcp", "Servidor MCP Streamable HTTP sem sessões, cinco ferramentas, Resources e Prompts"],
  [
    "core-overview",
    "Roforge Core",
    "v0",
    "GET",
    "/api/v0",
    "Informações gerais e namespaces"
  ],
  [
    "core-health",
    "Health check",
    "v0",
    "GET",
    "/api/v0/health",
    "Sinal básico de disponibilidade"
  ],
  [
    "core-config",
    "Configurações públicas",
    "v0",
    "GET",
    "/api/v0/config",
    "Configuração pública sem segredos"
  ],
  ["system-audit", "Auditar e remediar pacote", "v0", "POST", "/api/v0/capabilities/audit", "Verificação de segurança e correção opcional"],
  ["system-convert", "Converter pacote entre plataformas", "v0", "POST", "/api/v0/capabilities/convert", "Conversão de instruções e metadados"],
  ["system-install", "Instalar capacidade auditada", "v0", "POST", "/api/v0/capabilities/install", "Auditoria e instalação de pacote por plataforma"],
  ["system-platforms", "Consultar plataformas de capacidade", "v0", "GET", "/api/v0/capabilities/platforms", "Plataformas e formatos suportados"],
  ["system-components", "Consultar componentes UI", "v0", "GET", "/api/v0/components", "Índice de componentes Roblox"],
  ["system-component-detail", "Consultar classe de componente", "v0", "GET", "/api/v0/components/{className}", "Propriedades e tipagem de classes Roblox"],
  ["system-directives", "Listar diretrizes", "v0", "GET", "/api/v0/directives", "Filtragem de diretrizes"],
  ["system-directive-detail", "Consultar diretriz", "v0", "GET", "/api/v0/directives/{slug}", "Conteúdo e metadados de diretriz"],
  ["system-export-luau", "Exportar UI Luau legado", "v0", "POST", "/api/v0/ui/export/luau", "Exportação de documento UI para Luau"],
  ["system-export-rbxmx", "Exportar UI RBXMX legado", "v0", "POST", "/api/v0/ui/export/rbxmx", "Exportação de documento UI para modelo Roblox"],
  ["system-validate-ui", "Validar UI legado", "v0", "POST", "/api/v0/ui/validate", "Validação estrutural de UI"],
  [
    "docs-index",
    "Documentação da API",
    "v0.5",
    "GET",
    "/api/v0.5/docs",
    "Índice de documentação e namespaces"
  ],
  [
    "docs-search",
    "Pesquisar documentação",
    "v0.5",
    "GET",
    "/api/v0.5/docs/search",
    "Pesquisa por nome de recurso documental"
  ],
  [
    "docs-openapi",
    "Contratos OpenAPI",
    "v0.5",
    "GET",
    "/api/v0.5/docs/openapi/{version}",
    "Especificação YAML por versão"
  ],
  [
    "docs-examples",
    "Exemplos para LLMs",
    "v0.5",
    "GET",
    "/api/v0.5/docs/examples",
    "Exemplos estruturados de criação e edição"
  ],
  [
    "docs-llms",
    "Guia de LLM",
    "v0.5",
    "GET",
    "/api/v0.5/docs/llms.txt",
    "Instruções curtas para agentes de IA"
  ],
  [
    "docs-full",
    "Guia completo de LLM",
    "v0.5",
    "GET",
    "/api/v0.5/docs/llms-full.txt",
    "Fluxo técnico de construção de UI por API"
  ],
  [
    "docs-schema",
    "Descobrir schemas",
    "v0.5",
    "GET",
    "/api/v0.5/docs/schemas",
    "Referências aos contratos de documentos e operações"
  ],
  [
    "docs-roblox",
    "Fontes Roblox",
    "v0.5",
    "GET",
    "/api/v0.5/docs/roblox",
    "Referências oficiais ao Roblox Studio"
  ],
  [
    "docs-engine2d",
    "Guia do editor 2D",
    "v0.5",
    "GET",
    "/api/v0.5/docs/engine/2d",
    "Documentação de criação de UI 2D"
  ],
  [
    "docs-engine3d",
    "Guia do editor 3D",
    "v0.5",
    "GET",
    "/api/v0.5/docs/engine/3d",
    "Documentação de criação de UI 3D"
  ],
  [
    "docs-changelog",
    "Histórico de mudanças",
    "v0.5",
    "GET",
    "/api/v0.5/docs/changelog",
    "Histórico da reorganização dos contratos"
  ],
  [
    "engine2d-create",
    "Criar UI 2D",
    "v2",
    "POST",
    "/api/v2/ui/create",
    "Criação de documento ScreenGui via JSON/LLM"
  ],
  [
    "engine2d-import",
    "Importar UI 2D",
    "v2",
    "POST",
    "/api/v2/ui/import",
    "Importação de documento existente"
  ],
  [
    "engine2d-operations",
    "Editar UI 2D em lote",
    "v2",
    "POST",
    "/api/v2/ui/operations",
    "Adição, alteração e remoção atômica de elementos e efeitos"
  ],
  [
    "engine2d-export",
    "Exportar UI 2D",
    "v2",
    "POST",
    "/api/v2/ui/export",
    "Exportação JSON, Luau, RBXMX ou manifesto"
  ],
  [
    "engine2d-render",
    "Descrever prévia 2D",
    "v2",
    "POST",
    "/api/v2/ui/render",
    "Cena estruturada, não imagem rasterizada"
  ],
  [
    "engine2d-test",
    "Validar testes estáticos 2D",
    "v2",
    "POST",
    "/api/v2/ui/test",
    "Diagnóstico de documento, sem Roblox runtime"
  ],
  [
    "engine2d-optimize",
    "Analisar UI 2D",
    "v2",
    "POST",
    "/api/v2/ui/optimize",
    "Análise não destrutiva de documento"
  ],
  [
    "engine2d-convert",
    "Converter 2D em 3D",
    "v2",
    "POST",
    "/api/v2/ui/convert/3d",
    "Adiciona painel espacial e câmera padrão"
  ],
  [
    "engine2d-motion",
    "Presets de Motion 2D",
    "v2",
    "GET",
    "/api/v2/motion/presets",
    "Descoberta de presets animáveis"
  ],
  [
    "engine2d-schema",
    "Operações programáticas 2D",
    "v2",
    "GET",
    "/api/v2/schemas",
    "Tipos de operações aceitos"
  ],
  [
    "engine2d-templates",
    "Templates 2D",
    "v2",
    "GET",
    "/api/v2/templates",
    "Modelo de UI base"
  ],
  [
    "engine2d-properties",
    "Propriedades 2D",
    "v2",
    "GET",
    "/api/v2/properties",
    "Propriedades Roblox por classe"
  ],
  [
    "engine3d-create",
    "Criar UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/create",
    "Cria SurfaceGui espacial programaticamente"
  ],
  [
    "engine3d-import",
    "Importar UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/import",
    "Importa e valida documento com spatial3d"
  ],
  [
    "engine3d-operations",
    "Editar UI 3D em lote",
    "v2.5",
    "POST",
    "/api/v2.5/ui/operations",
    "CRUD de elementos/Parts, câmera, motion e interações"
  ],
  [
    "engine3d-validate",
    "Validar UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/validate",
    "Valida documento e estrutura espacial"
  ],
  [
    "engine3d-export",
    "Exportar UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/export",
    "Exportação RBXMX estática ou scriptada"
  ],
  [
    "engine3d-render",
    "Descrever cena 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/render",
    "Cena JSON sem rasterização real"
  ],
  [
    "engine3d-test",
    "Testes estáticos de UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/test",
    "Diagnóstico sem executar Roblox Engine"
  ],
  [
    "engine3d-optimize",
    "Analisar UI 3D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/optimize",
    "Análise espacial não destrutiva"
  ],
  [
    "engine3d-convert",
    "Converter UI 3D em 2D",
    "v2.5",
    "POST",
    "/api/v2.5/ui/convert/2d",
    "Conversão com aprovação para perda de Parts/câmera"
  ],
  [
    "engine3d-camera",
    "Presets de câmera 3D",
    "v2.5",
    "GET",
    "/api/v2.5/camera/presets",
    "Câmera e efeitos vinculados ao cursor"
  ],
  [
    "engine3d-parts",
    "Tipos espaciais",
    "v2.5",
    "GET",
    "/api/v2.5/parts/types",
    "Parts e SurfaceGui"
  ],
  [
    "engine3d-motion",
    "Motion 3D",
    "v2.5",
    "GET",
    "/api/v2.5/motion/presets",
    "Presets de motion disponíveis"
  ],
  [
    "engine3d-interactions",
    "Interações 3D",
    "v2.5",
    "GET",
    "/api/v2.5/interaction/types",
    "Ações interativas disponíveis"
  ],
  [
    "engine3d-schema",
    "Operações programáticas 3D",
    "v2.5",
    "GET",
    "/api/v2.5/schemas",
    "Descritores de edição espacial"
  ],
  [
    "catalog-list-v3",
    "Listar catálogo",
    "v3",
    "GET",
    "/api/v3/catalog",
    "Lista paginada de Skills, Agents, MCPs e APIs"
  ],
  [
    "catalog-kind-v3",
    "Filtrar catálogo",
    "v3",
    "GET",
    "/api/v3/catalog/{kind}",
    "Filtros por categoria, origem e pesquisa"
  ],
  [
    "catalog-detail-v3",
    "Consultar item de catálogo",
    "v3",
    "GET",
    "/api/v3/catalog/{kind}/{slug}",
    "Metadados, fontes e arquivos de catálogo"
  ],
  ["jailbreaks-list-v3", "Listar jailbreaks de LLMs", "v3", "GET", "/api/v3/jailbreaks", "Pesquisa e filtros de técnicas documentadas"],
  ["jailbreaks-detail-v3", "Consultar jailbreak de LLM", "v3", "GET", "/api/v3/jailbreaks/{slug}", "Descrição, autoria, fonte, modelo e defesa"],
  [
    "vault-list-v3",
    "Listar Vaults",
    "v3",
    "GET",
    "/api/v3/vaults",
    "Índice de coleções Vault"
  ],
  [
    "vault-detail-v3",
    "Detalhar Vault",
    "v3",
    "GET",
    "/api/v3/vaults/{slug}",
    "Metadados e partes de ZIP"
  ],
  [
    "vault-files-v3",
    "Consultar arquivos de Vault",
    "v3",
    "GET",
    "/api/v3/vaults/{slug}/files",
    "Lista paginada de recursos autorizados"
  ],
  [
    "assets-list-v3.5",
    "Listar assets Roblox",
    "v3.5",
    "GET",
    "/api/v3.5/assets",
    "Assets com busca, categoria e origem"
  ],
  [
    "assets-detail-v3.5",
    "Consultar asset Roblox",
    "v3.5",
    "GET",
    "/api/v3.5/assets/{slug}",
    "Asset, créditos, origem, licença e URLs"
  ],
  [
    "assets-download-v3.5",
    "Baixar arquivo de asset",
    "v3.5",
    "GET",
    "/api/v3.5/assets/{slug}/download",
    "Download binário de arquivo autorizado e protegido por validação de catálogo"
  ],
  [
    "assets-categories-v3.5",
    "Categorias de assets",
    "v3.5",
    "GET",
    "/api/v3.5/categories",
    "Lista categorias do catálogo de assets"
  ]
];
export const apiNamespaceEntries: CatalogItem[] = endpointDefinitions.map(([slug,title,namespace,method,endpoint,description]) => ({
  slug,title,description,category:"Roforge API "+namespace,author:"Roforge",origin:"own",kind:"api",
  method,endpoint,tags:[namespace,"api",namespace==="v2"||namespace==="v2.5"?"engine":namespace==="v0"?"system":namespace==="v0.5"?"documentation":namespace==="v1"?"users":namespace==="v3.5"?"assets":"catalog"],
  sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/api/"+namespace+".yaml",
  sourceLabel:"Ver contrato OpenAPI",
  content:slug==="mcp-serverless" ? "## Roforge MCP Serverless\n\n**Método:** POST\n\n**Rota:** `/api/mcp`\n\n**Transporte:** Streamable HTTP stateless.\n\n**Autenticação:** Bearer opcional via ROFORGE_MCP_TOKEN; bloqueio de Origin cruzada e limites de tráfego.\n\n**Documentação:** docs/mcp-serverless.md.\n\nA rota só existe remotamente após deploy autorizado." : "## Contrato\n\n**Método:** "+method+"\n\n**Rota:** `"+endpoint+"`\n\n**Domínio:** "+namespace+"\n\n**Autenticação:** "+((slug.startsWith("community-")||slug.startsWith("phase4-")) && method==="POST" ? "JWT Supabase obrigatório, com auditoria e permissões." : (slug.startsWith("community-")||slug.startsWith("phase4-")) ? "leitura pública; alterações mediante autenticação." : "pública e anônima; com validação de entrada e limite de requisições.")+"\n\n"+description+". Consulte o contrato e o guia oficial em /api/v0.5/docs."
}));
