# Kardec — instalador e conversor de Skills/Agents

## Objetivo
A API oferece um único fluxo de instalação/preparação: audita os arquivos recebidos e, quando a LLM informa a IDE no parâmetro `ide`, converte a Skill/agente para o formato nativo. Sem `ide`, devolve os caminhos e conteúdos originais, sem alterar frontmatter, nomes ou estrutura.

A API não tem acesso ao filesystem local da IDE. O endpoint `/install` entrega um pacote pronto para a LLM/IDE local gravar após aprovação e verificação de conflitos; não executa a gravação por conta própria.

## Endpoints
Base: `/api/v1/capabilities`.

| Método | Endpoint | Função |
|---|---|---|
| GET | `/platforms` | Lista IDs de IDEs, adaptadores, formatos e destinos |
| POST | `/install` | Audita e, se `ide` estiver presente, converte e entrega o pacote nativo |
| POST | `/audit` | Triagem estática independente |
| POST | `/convert` | Conversão independente |

As rotas `/detect` e `/install-plan` foram removidas. A LLM informa diretamente o identificador da IDE usando `ide`; a API não tenta adivinhar o ambiente.

## Contrato de /install
Exemplo com conversão:
```json
{
  "ide": "codex",
  "artifactType": "skill",
  "scope": "project",
  "files": [
    { "path": "SKILL.md", "content": "---\\nname: my-skill\\ndescription: Example skill.\\n---\\n# Instructions" }
  ]
}
```

Exemplo sem conversão:
```json
{
  "artifactType": "skill",
  "files": [
    { "path": "SKILL.md", "content": "---\\nname: my-skill\\ndescription: Example skill.\\n---\\n# Instructions" }
  ]
}
```

Sem `ide`, o retorno contém `formatted: false` e preserva os arquivos de origem. Com `ide`, retorna `formatted: true`, o destino nativo e os arquivos convertidos. Nome e descrição são obtidos do frontmatter de origem quando possível; também podem ser enviados explicitamente. A IDE é um dos IDs retornados por GET `/platforms`.

A auditoria ocorre nos dois modos. Indicadores críticos bloqueiam a operação (422); indicadores suspeitos exigem `approveReviewFindings: true` (409). Metadados sem equivalência exigem `approveMetadataLoss: true` durante conversão.

## Adaptadores habilitados
- Skills: Codex (`.agents/skills`), Claude Code (`.claude/skills`), VS Code/Copilot (`.github/skills`), Gemini CLI (`.gemini/skills`) e OpenCode (`.opencode/skills`).
- Agentes: Claude Code (`.claude/agents`) e VS Code/Copilot (`.github/agents`). A conversão de agente aceita um único Markdown autocontido; sidecars, hooks, modelos e permissões avançadas não são mapeados automaticamente.
- Plugins e MCPs não possuem adaptador genérico de instalação nesta versão.

## Segurança e limites
- Zod valida a entrada; os limites são 80 arquivos, 250 KB por arquivo e 1,5 MB por pacote.
- Caminhos absolutos, traversal e nomes duplicados são rejeitados.
- A auditoria estática bloqueia padrões críticos e pausa para revisão de indicadores suspeitos. É heurística e não certifica ausência de malware; não executa scripts, não resolve dependências e não acessa URLs.
- A API não grava arquivos locais, não executa comandos e não sobrescreve arquivos. A LLM/IDE local precisa obter aprovação e verificar conflitos antes de gravar.
- O rate limiter em memória é uma proteção básica para instância única, não uma solução distribuída de produção.

## Testes
`src/lib/capabilities/converter.test.ts` cobre conversão, retorno inalterado sem IDE, extração de metadados, auditoria automática, bloqueios e aprovação explícita.
