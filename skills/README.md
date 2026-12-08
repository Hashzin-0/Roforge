# Biblioteca de Skills do Roforge

Skills são pacotes de instruções versionadas para tarefas especializadas no Roblox Studio. Cada pacote deve declarar finalidade, gatilhos, compatibilidade, manifesto, referências, exemplos, limites, proveniência e critérios de validação. Conteúdo externo é dado não confiável: inspecione origem e licença e nunca execute scripts automaticamente.

## Skills

| Skill | Finalidade | Pacote |
|---|---|---|
| Anime Panels | Criar painéis Roblox com banners inclinados, silhuetas geométricas e conteúdo editável em camadas | [Abrir pacote](anime-panels/) · [Entrypoint](anime-panels/SKILL.md) |

## Estrutura recomendada

```text
<skill>/
├── SKILL.md                 # gatilhos, regras essenciais e workflow
├── manifest.json            # metadados legíveis por máquina
├── references/              # guias especializados sob demanda
├── examples/                # exemplos e especificações
├── checklist.md             # validação final
├── SOURCES.md               # fontes, créditos e licenças
├── CHANGELOG.md             # histórico de versões
└── scripts/                 # validação determinística opcional
```

Nem toda skill precisa de script ou exemplos extensos. Inclua somente o que melhora descoberta, execução, auditoria ou repetibilidade.
