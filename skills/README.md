# Biblioteca de Skills do Roforge

Skills são pacotes versionados para tarefas especializadas no Roblox Studio. Cada pacote próprio declara finalidade, gatilhos, manifesto, compatibilidade, referências progressivas, exemplos, limites, proveniência, checklist e avaliações determinísticas quando aplicável. Entradas externas apontam para a origem e seus créditos, sem fingir autoria local.

## Skills próprias

| Skill | Finalidade | Pacote |
|---|---|---|
| Anime Panels | Painéis Roblox com banners inclinados, silhuetas geométricas e conteúdo editável em camadas | [Pacote](anime-panels/) · [SKILL.md](anime-panels/SKILL.md) |
| 3D Interactive UI | Interfaces diegéticas, terminais, hologramas, SurfaceGui, BillboardGui e ViewportFrame | [Pacote](3d-interactive-ui/) · [SKILL.md](3d-interactive-ui/SKILL.md) |

## Skills externas catalogadas

| Skill | Autor | Finalidade | Origem |
|---|---|---|---|
| RbxUiStudio | MarkRuiz00 | Skill geral de design Roblox UI e editor Figma-like com MCP/plugin | [Entrada catalogada](external/rbxui-studio/) · [Repositório original](https://github.com/MarkRuiz00/RbxUiStudio) |

A entrada externa mantém origem, link para a skill original, commit de referência e créditos. O conteúdo upstream não foi copiado para o pacote local.

## Estrutura recomendada

- SKILL.md
- manifest.json
- references/
- examples/
- evals/README.md e cases.json
- scripts/validate.mjs e evaluate.mjs
- checklist.md
- SOURCES.md
- CHANGELOG.md

Evals automatizadas verificam apenas regras determinísticas e não substituem avaliação humana nem testes no Roblox Studio.
