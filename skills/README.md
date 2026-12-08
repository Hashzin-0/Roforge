# Biblioteca de Skills do Roforge

Skills são pacotes versionados para tarefas especializadas no Roblox Studio. Cada pacote próprio declara finalidade, gatilhos, manifesto, compatibilidade, referências progressivas, exemplos, limites, proveniência, checklist e avaliações determinísticas quando aplicável.

## Skills próprias

| Skill | Responsabilidade | Pacote |
|---|---|---|
| Anime UI Systems | Sistema visual e funcional de múltiplas telas anime, tokens, componentes, navegação e responsividade | [Pacote](anime-ui-systems/) · [SKILL.md](anime-ui-systems/SKILL.md) |
| Anime Panels | Construção detalhada de painéis com banners inclinados, silhuetas geométricas e conteúdo editável | [Pacote](anime-panels/) · [SKILL.md](anime-panels/SKILL.md) |
| 3D Interactive UI | Interfaces diegéticas, terminais, hologramas, SurfaceGui, BillboardGui e ViewportFrame | [Pacote](3d-interactive-ui/) · [SKILL.md](3d-interactive-ui/SKILL.md) |

### Limites entre skills visuais

- Anime UI Systems define a identidade e a arquitetura de uma família de telas.
- Anime Panels implementa a geometria e as camadas de um painel individual.
- 3D Interactive UI resolve renderização espacial, câmera, input 3D e conteúdo 3D em ViewportFrame.

As skills podem ser combinadas quando uma tarefa atravessa esses domínios, sem duplicar responsabilidades.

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
