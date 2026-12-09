# Kardec — instalador e conversor de Skills/Agents

## Objetivo
A API ajuda uma LLM/IDE local a identificar a plataforma, auditar um pacote, converter o formato de Skill ou agente suportado e preparar uma instalação reversível. A API web não tem acesso ao filesystem da IDE local e, portanto, não grava diretamente no computador.

## Endpoints
Base: `/api/v1/capabilities`.

| Método | Endpoint | Função |
|---|---|---|
| GET | `/platforms` | Lista adaptadores, formatos, documentação e escopos |
| POST | `/detect` | Detecta plataforma a partir de evidências explícitas |
| POST | `/audit` | Faz triagem estática de arquivos, sem executar conteúdo |
| POST | `/convert` | Converte metadados e preserva corpo/arquivos auxiliares |
| POST | `/install-plan` | Reaudita o pacote e prepara um plano local sem efeitos colaterais |

## Adaptadores habilitados
- Skills: Codex (`.agents/skills`), Claude Code (`.claude/skills`), VS Code/Copilot (`.github/skills`), Gemini CLI (`.gemini/skills`) e OpenCode (`.opencode/skills`).
- Agentes: Claude Code (`.claude/agents`) e VS Code/Copilot (`.github/agents`). Nesta versão, a conversão de agente aceita um único Markdown autocontido; sidecars, hooks, modelos e permissões avançadas não são mapeados automaticamente.
- Project e user scope são distintos. A API devolve o destino, mas a LLM local precisa confirmar versão, raiz de workspace e expansão de diretório home.

## Segurança
- Zod valida a entrada; os limites são 80 arquivos, 250 KB por arquivo e 1,5 MB por pacote.
- Caminhos absolutos, traversal e nomes duplicados são rejeitados.
- A auditoria estática bloqueia padrões críticos e pausa para revisão de indicadores suspeitos.
- A conversão informa metadados de origem sem equivalência e exige aprovação explícita antes de removê-los. A auditoria é heurística e não comprova ausência de malware; não executa scripts, não resolve dependências e não acessa URLs.
- O plano lista cada diretório/arquivo a criar, mas não concede permissões, não faz chamadas de rede e não executa comandos.
- Arquivos existentes nunca são sobrescritos pelo plano. A instalação local requer aprovação e verificação de conflitos.
- O rate limiter reutiliza a implementação atual em memória; não é proteção distribuída para produção multi-instância.

## Limites atuais
Plugins e MCPs são classificados e podem passar por análise de compatibilidade, mas não possuem instalador genérico nesta versão. Cursor, Windsurf, Antigravity, Roo Code, Cline, Devin, Codex custom agents e OpenCode agents não possuem adaptador habilitado nesta entrega. O sistema falha fechado em vez de inventar caminhos ou manifests.

## Testes
`src/lib/capabilities/converter.test.ts` cobre conversão, preservação de referências, bloqueio de credenciais, aprovação de alertas, adaptadores não suportados e plano não destrutivo.
