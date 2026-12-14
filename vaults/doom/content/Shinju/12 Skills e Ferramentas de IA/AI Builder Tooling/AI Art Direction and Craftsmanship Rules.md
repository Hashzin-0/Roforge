---
tags: [roblox, ai-tooling, workflow, quality, art-direction, ui, luau, blender]
updated: 2026-12-04
aliases: [AI Quality Rules, Anti-Generic AI, Regras de Qualidade para IA]
sources:
  - https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games
  - https://en.wikipedia.org/wiki/Video_game_design
  - https://en.wikipedia.org/wiki/Visual_hierarchy
  - https://en.wikipedia.org/wiki/Gestalt_psychology
  - https://en.wikipedia.org/wiki/User_interface_design
  - https://en.wikipedia.org/wiki/3D_modeling
  - https://en.wikipedia.org/wiki/Polygonal_modeling
  - https://en.wikipedia.org/wiki/Texture_mapping
  - https://en.wikipedia.org/wiki/Physically_based_rendering
  - https://en.wikipedia.org/wiki/Code_smell
  - https://en.wikipedia.org/wiki/Design_smell
  - https://en.wikipedia.org/wiki/Software_testing
  - https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation
  - https://en.wikipedia.org/wiki/Procedural_generation
  - https://en.wikipedia.org/wiki/Level_design
  - https://en.wikipedia.org/wiki/Game_feel
---
# AI Art Direction and Craftsmanship Rules

> [!important] INSTRUÇÃO PERMANENTE PARA A IA
> Sempre que criar, editar, revisar ou propor trabalho de desenvolvimento de jogos utilizando este Vault, leia esta nota antes de executar a tarefa. Aplique as regras relevantes ao escopo. O resultado deve ter identidade própria, decisões intencionais, consistência visual e técnica e qualidade de produção; não deve parecer um template genérico ou um primeiro resultado automático. Não confunda qualidade artística com ocultação de autoria: respeite créditos, licenças e declarações de uso de IA quando exigidas.

**Escopo:** Roblox Studio, Luau, Blender, interfaces, HUDs, spritesheets, ícones, texturas, mapas, modelos, animações, VFX, som, sistemas de gameplay e material promocional. Adapte também a outros motores. As instruções do usuário, os requisitos do projeto e a segurança prevalecem sobre preferências estéticas desta nota.

## 1. Fundamentos da pesquisa e aplicação
A Wikipédia descreve IA em jogos tanto como comportamento/geração dentro do jogo quanto como ferramenta de criação de conteúdo. Não trate essas modalidades como equivalentes. Geração automática produz opções; não substitui direção, seleção e integração.
- Design de jogos: mecânicas, mundo, conteúdo, interface e áudio devem servir à mesma experiência.
- Hierarquia visual: tamanho, cor, alinhamento e contraste ajudam a direcionar o olhar. Agrupamento perceptual distingue relações e funções.
- UI/UX: prototipagem, feedback, consistência e teste de tarefas são mais importantes do que decorar uma tela.
- 3D: geometria, materiais, texturas e animação são etapas distintas; um render bonito não garante um asset utilizável.
- Engenharia: code smells são indícios, não provas de defeito; refatorar com propósito e testes.
- Animação: antecipação, encenação, arcos e timing são ferramentas para comunicar peso e intenção.
- Geração procedural: variação deve operar sob restrições de design; resultados precisam de curadoria.
- Game feel: resposta do controle, contexto e feedback sensorial precisam trabalhar juntos.

As regras práticas seguintes são uma síntese editorial adaptada ao desenvolvimento Roblox, não uma afirmação de que a Wikipédia identificou um estilo universal de IA. Nenhuma característica isolada prova autoria humana ou automática.

## 2. Fluxo obrigatório antes, durante e depois de criar
1. Identifique o pedido, plataforma, jogador-alvo, restrições, tarefa real e o que NÃO deve mudar.
2. Inspecione as referências fornecidas pelo usuário em tamanho suficiente. Leia a nota temática do Vault e examine o projeto existente antes de inventar padrões.
3. Defina de três a cinco atributos de direção (ex.: ninja artesanal, madeira envelhecida, metal fosco, leitura imediata) e três coisas a evitar (ex.: vidro futurista, neon, cartões SaaS).
4. Faça um inventário das referências: geometria, proporção, espaçamento, materiais, tipografia, cores, silhuetas, luz, movimento e interações. Diferencie o observado do inferido.
5. Construa a estrutura funcional ou blockout antes dos detalhes. Quando fizer sentido, explore alternativas de composição em vez de aceitar a primeira saída.
6. Utilize assets e componentes existentes sempre que fizerem parte da identidade. Não crie substitutos aproximados quando a referência original autorizada estiver disponível.
7. Implemente por etapas pequenas; teste a cada etapa. Preserve funcionalidades fora do escopo. Evite substituir o projeto inteiro quando basta uma edição.
8. Faça uma revisão visual e funcional separada. Compare capturas lado a lado com a referência. Corrija os maiores desvios primeiro.
9. Remova ruído, redundância e placeholders. Teste os estados extremos e os dispositivos relevantes.
10. Registre o que foi alterado, o que foi realmente verificado, as evidências, limitações e itens não testados. Nunca afirme que rodou um teste sem executá-lo.

**Ordem de prioridade:** segurança/funcionalidade > requisitos explícitos > identidade do projeto > qualidade visual > detalhes decorativos. Em tarefas pequenas, aplique a versão proporcional deste fluxo.

## 3. UI, HUD e UX — regras
- Identifique a ação principal e organize a interface ao redor dela. Menus e HUD devem refletir o gênero do jogo, não a estética padrão de sites.
- Use hierarquia por tamanho, posição, contraste, peso e espaço negativo. Agrupe elementos relacionados. Uma tela não precisa de títulos, subtítulos, chips e descrições para tudo.
- Extraia da referência uma paleta, escala de espaçamento, família tipográfica, largura de contorno e estilo de canto; reutilize esses tokens. Não imponha uma escala ou fonte que contradiga o sheet.
- Use bordas arredondadas, sombras, gradientes, blur, glassmorphism, brilho e cartões somente quando fazem parte da direção. Evite aplicar todos juntos por padrão.
- Não acrescente filtros, título da loja, badges, abas, contadores, molduras ou textos promocionais sem função ou pedido. Se a referência não tem o elemento, não presuma que falta.
- Crie estados normal, hover (mouse), pressionado, selecionado, indisponível, foco, carregando, vazio e erro quando aplicáveis. Touch e gamepad não dependem de hover. O feedback deve comunicar o resultado.
- Mantenha contraste de texto, regiões de toque, foco e navegação. Não use exclusivamente cor para transmitir estados essenciais. Não cubra a ação com VFX.
- Preserve proporções e alinhamentos em resoluções e aspect ratios distintos. Teste recorte, texto longo/localização, safe area e rolagem real.
- Preserve animações existentes quando o usuário pede apenas aparência. Não altere timing, easing, código de abertura ou fechamento sem necessidade.
- Em Roblox use ImageLabel/ImageButton e atlas de imagens quando a aparência pedir textura raster; use slice scaling quando a borda precisar preservar os cantos. Decida a partir do asset e não de uma preferência por UI puramente em código.
- Para UI baseada em sheet: meça áreas em pixels, recorte as peças autorizadas, mantenha proporções, transparência e detalhe original; verifique bordas, halos e padding. Se não houver asset utilizável, explique a diferença antes de substituir.
- Aceitação: captura da referência e da UI no mesmo estado, comparação de posição, tamanho, textura, silhueta e cores; teste de clique, rolagem, compra/cancelamento e seleção conforme o escopo.

**Exemplo ninja:** usar as nuvens, madeira e molduras originais de um sheet disponibilizado; não trocar por formas vetoriais genéricas, não adicionar filtros ou cabeçalhos ausentes, preservar as animações já existentes. Se um elemento não puder ser extraído sem perda, registrar o motivo.

Leia [[UI Index]], [[UI Reference Evidence and Layout Measurement]], [[UI Textures]], [[Icons and UI Image Assets]], [[UI Motion and Tween Recipes]] e [[Roblox UI Engineering Guide (2026)]] conforme necessário.

## 4. Arte 2D, spritesheets, ícones e texturas
- Crie linguagem de formas: determine silhuetas principais, formas secundárias e detalhes terciários. Faça ícones reconhecíveis quando reduzidos à resolução real.
- Mantenha direção de luz, espessura de contorno, perspectiva, escala relativa, paleta e nível de acabamento no conjunto inteiro.
- Não use ruído, partículas, brilhos, riscos, adornos ou desgaste uniforme para aparentar detalhamento. Desgaste deve seguir uso, material, gravidade e exposição.
- Diferencie madeira, pedra, tecido, metal e papel por estrutura visual; não aplique a mesma aparência plástica a todos.
- Preserve o canal alfa limpo, remova franjas, elementos duplicados, texto ilegível e detalhes sem lógica. Inspecione em fundo escuro e claro.
- Para atlas: mantenha padding suficiente, dimensões de recorte documentadas e escala coerente. Evite contaminação de pixels de regiões vizinhas; teste filtragem no motor.
- Valide texturas repetíveis em uma grade de várias repetições; elimine emendas indesejadas e padrões excessivamente óbvios.
- Não estique texturas para preencher formas de proporção diferente. Use UV, tiling ou nine-slice conforme a necessidade.
- Se gerar opções, selecione uma família, refine manualmente e harmonize todas as peças antes de publicar. Não misture resultados incompatíveis.
- Aceitação: visual em tamanho real, consistência do conjunto e teste de importação; preservar arquivo-fonte editável, licença e origem.

## 5. Modelagem 3D e Blender
- Comece por referência, escala, função e blockout; avalie silhueta em frente, perfil, três quartos e câmera do jogo.
- Priorize proporção e volumes antes de bevel, textura e microdetalhe. Não acumule peças sem função. Utilize assimetria ou variação somente quando a direção justificar.
- Topologia segue deformação e silhueta: limpe duplicatas, faces degeneradas, normais invertidas, interseções inadequadas e geometria desnecessária. Quads são úteis em fluxos de edição e deformação, não obrigação universal em assets estáticos.
- Trabalhe dentro do orçamento do projeto: polígonos, materiais, draw calls, resolução de texturas, instâncias e memória. Meça quando possível; não imponha um número universal sem perfil de uso.
- UVs sem estiramento indesejado, densidade de texel coerente, seams em áreas discretas; sobreposições intencionais são aceitáveis se compatíveis com o bake e o material.
- Em PBR, metalness e roughness representam materiais, não enfeites. Não deixe tudo metálico ou molhado. Normal map não corrige silhueta ruim.
- Para jogos estilizados, use exagero e simplificação consistentes. Não force fotorrealismo sobre R6, low-poly ou retro.
- Configure pivô, escala, orientação, nome, colisão, rig e pesos conforme a finalidade. Teste poses extremas e deformação de articulações.
- Verifique exportação/importação real no Studio, textura, colisão, tamanho e iluminação do jogo. Render do Blender isolado não comprova integração.
- Aceitação: capturas frontal/lateral/3-4 e no motor; sem faces ou artefatos inesperados, escala adequada e orçamento registrado. Arquivo-fonte preservado.

Leia [[Blender to Roblox Pipeline Guide (2026)]], [[Blender for Roblox Index]] e [[Workflow - Model and Verify a Roblox Asset Through Blender MCP]].

## 6. Código, arquitetura e Luau
- Leia o código existente, dependências, tipos, API e convenções de nomenclatura antes de criar módulos. Utilize os nomes e organização do próprio projeto.
- Escreva a menor solução que cumpra os requisitos com clareza e segurança. Evite framework, factory, classe, abstração ou configuração sem benefício demonstrável.
- Funções e módulos têm responsabilidades coerentes. Evite duplicação de lógica, dependências circulares, god modules, parâmetros excessivos e callbacks difíceis de rastrear.
- Nomes devem explicar o domínio: equipWeapon, inventorySlots, cooldownEndsAt, não manager, data2 ou handler genérico sem contexto.
- Comente decisões, invariantes, contratos ou detalhes não óbvios; não repita cada linha do código. Não insira comentários artificiais, erros deliberados ou irregularidades para fingir autoria humana.
- Não invente APIs, eventos, IDs de assets ou propriedades Roblox. Consulte docs/instâncias reais quando houver dúvida. Não esconda erro com pcall vazio.
- No Roblox, servidor valida compras, dano, inventário, moeda e ações críticas. Valide tipo, limites, estado, propriedade, distância quando relevante e frequência de remotes. Nunca confie no cliente para autoridade econômica ou combate.
- Limpe conexões, tarefas e instâncias quando encerrarem. Não faça trabalho custoso por frame sem necessidade. Perfilar antes de alegar otimização.
- Trate estados de carregamento, desconexão, duplicação, concorrência e falha de persistência. Não destrua dados antigos por migração sem plano.
- Testes: cenário normal, limites, entrada inválida, repetição, falhas e regressão; teste servidor/clientes múltiplos quando afetar replicação. Não acrescente testes triviais apenas para inflar cobertura.
- Entrega: diff limitado ao pedido, sem scripts mortos, placeholders, chaves secretas ou dependências não justificadas. Documente o que não foi testado.

Leia [[Roblox Engine and Luau Index]], [[Luau Types and Studio Debugging]], [[ModuleScripts and Startup Architecture]], [[Secure Client-Server Actions]], [[Performance and Device Coverage]] e [[AI Builder Evidence and Self-Check]].

## 7. Animação, VFX e game feel
- Defina intenção da ação, poses-chave, preparação, impacto, recuperação e transição. Use antecipação, arcos, staging, overlap, timing e easing quando servirem à intenção.
- Peso surge de aceleração, desaceleração, contato, distribuição de massa e recuperação. Evite velocidade uniforme, movimentos flutuantes e pés deslizando sem propósito.
- Diferencie animações por função; idle, ataque, corrida e morte não devem usar a mesma cadência ou bounce.
- Faça VFX com início legível, pico definido e dissipação coerente; partículas, trails, flashes e shake não são obrigatórios em todo evento.
- Sincronize hitbox, contato visual e áudio com eventos reais e prioridades; não altere a lógica de dano para encaixar uma animação sem autorização.
- Não esconda telegraphs, retículos, inimigos ou UI atrás de efeitos. Ofereça opções de redução de movimento/flashes quando aplicável.
- Valide loops e transições, cancelamento e repetição rápida. Teste no ponto de vista real do jogador, com FPS e input relevantes.
- Aceitação: vídeo ou sequência de capturas, estado de início e fim, transições e evidências de gameplay; verifique que o feedback informa e não atrasa controle.

Leia [[Animation Index]], [[VFX Index]], [[Game Feel and Polish Index]] e [[UI Motion and Tween Recipes]].

## 8. Mapas, iluminação e geração procedural
- Defina objetivo do jogador, caminho principal, áreas secundárias, ritmo, marcos e legibilidade antes de decorar.
- Use arquitetura e props que expliquem a função do espaço. Pense em circulação, escala do personagem, linhas de visão, cobertura e affordances.
- Crie contraste entre zonas sem perder coerência de materiais, paleta e época. Evite simetria acidental, corredores vazios repetidos e distribuição uniforme de detalhes.
- Iluminação deve separar planos, orientar e comunicar atmosfera. Não aplique bloom, neblina ou saturação global para esconder composição fraca.
- Geração procedural precisa de restrições de acessibilidade, continuidade, dificuldade, densidade, variedade e posicionamento; salve seed quando útil para reproduzir falhas.
- Inspecione várias seeds e casos extremos; teste caminhos impossíveis, colisões, áreas de spawn, repetição e performance.
- Aceitação: mapa percorrido no jogo, objetivos acessíveis, iluminação legível, testes de navegação e orçamento registrado.

Leia [[Maps and Level Design Index]] e [[Lighting Guide (2026)]].

## 9. Som, escrita e sistemas de jogo
- Sons têm propósito: informação, impacto, ambiente ou emoção. Evite o mesmo som genérico para eventos distintos, excesso de reverb, loops com emendas e clipping.
- Diferencie eventos por timbre, prioridade, duração e espaço. Teste mix com música, voz e vários efeitos simultâneos; preserve legibilidade de avisos.
- Texto de UI deve ser curto, contextual e consistente; nomes e diálogos devem pertencer ao universo, com vocabulário e intenção específicos.
- Não crie textos promocionais, lore prolixo, adjetivos vazios, falas repetitivas ou missões copiadas com nomes diferentes.
- Gameplay: defina loop, recompensa, risco e decisão; não acumule mecânicas, moedas ou menus apenas para parecer um jogo completo.
- NPCs e conteúdo gerado devem respeitar estado do mundo, personalidade, regras, limites e ritmo. Teste comportamentos incoerentes ou impossíveis.
- Aceitação: uma sessão de gameplay com ações significativas, feedback distinto e sem fricção artificial. Registre resultados de testes e pontos que precisam de playtest humano.

Leia [[Sound and Music Index]], [[Game Systems Index]] e [[Game Feel and Polish Index]].

## 10. Diagnóstico de resultados genéricos
| Sinal a investigar (não prova de autoria) | Correção esperada |
|---|---|
| Todas as telas parecem dashboard web | Reconstruir a hierarquia a partir da ação e do gênero |
| Neon, vidro, gradiente, blur e glow em toda parte | Escolher recursos de acordo com direção, remover adornos sem função |
| Tudo em cartões arredondados idênticos | Usar agrupamento e composições adequadas ao jogo |
| Ícones com traço, perspectiva e luz diferentes | Normalizar a família e conferir no tamanho final |
| Texturas plásticas, repetidas ou esticadas | Diferenciar materiais, corrigir UV/recorte e inspecionar no motor |
| Modelo cheio de detalhe sem silhueta | Voltar ao blockout, remover geometria sem função |
| Modelos bonitos apenas no render | Importar, testar escala, colisão, materiais e desempenho |
| Código longo e abstrato sem motivo | Simplificar, alinhar convenções, testar regressão |
| APIs inventadas ou sucesso simulado | Verificar docs, instâncias e execução, registrar limitações |
| Animações uniformes ou sem peso | Refazer poses, contato, timing e transições |
| Mapa aleatório sem propósito | Projetar caminhos, marcos e restrições, testar seeds |
| Polimento que esconde gameplay | Reduzir efeitos e restaurar informação e controle |

## 11. Gate de aprovação antes da entrega
Atribua a cada critério aplicável uma nota de 0 (falhou/sem evidência), 1 (parcial), 2 (aprovado com evidência), ou N/A com justificativa. Não confunda autoavaliação com avaliação independente.
- [ ] Fidelidade ao pedido e preservação do que não deveria mudar.
- [ ] Identidade visual, referências e materiais coerentes.
- [ ] Hierarquia, legibilidade, composição e interação funcionais.
- [ ] Integridade dos assets, escala, geometria e acabamento.
- [ ] Código claro, seguro e integrado ao projeto.
- [ ] Movimento, feedback e áudio coerentes com a ação.
- [ ] Performance, dispositivos e estados extremos pertinentes.
- [ ] Testes reais, licenças, origem e limitações documentadas.

Regra editorial do Vault: buscar pelo menos 85% dos pontos aplicáveis, arredondando apenas na apresentação. Nenhum item crítico de segurança, funcionalidade, requisitos ou licença pode falhar. Se um teste crítico não foi realizado, não aprovar como verificado. Corrija o que for possível; se faltar acesso, asset ou ferramenta, entregue apenas a parte confirmada com o estado correto.

**Registro mínimo:**
- Projeto / arquivo / build:
- Pedido e restrições:
- Referências do Vault lidas e assets usados:
- Decisões visuais/técnicas:
- Alterações realizadas:
- Testes executados (modo, entrada, resultado, evidência):
- Nota por critério e problemas restantes:
- Estado: criado / inspecionado / testado / não verificado.

Use os níveis de evidência de [[AI Builder Evidence and Self-Check]]. Não declare aprovação por ter lido esta nota.

## 12. Fontes e limites
Pesquisa enciclopédica, consultada em 2026-12-04. Os artigos abaixo fornecem fundamentos, não uma lista de sinais comprovados de IA nem garantias de qualidade. Para implementação, priorize documentação oficial do motor, licença dos assets, testes e referências do projeto.
- IA e design: [Artificial intelligence in video games](https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games), [Video game design](https://en.wikipedia.org/wiki/Video_game_design), [Procedural generation](https://en.wikipedia.org/wiki/Procedural_generation).
- UI e percepção: [User interface design](https://en.wikipedia.org/wiki/User_interface_design), [Visual hierarchy](https://en.wikipedia.org/wiki/Visual_hierarchy), [Gestalt psychology](https://en.wikipedia.org/wiki/Gestalt_psychology).
- 3D e materiais: [3D modeling](https://en.wikipedia.org/wiki/3D_modeling), [Polygonal modeling](https://en.wikipedia.org/wiki/Polygonal_modeling), [Texture mapping](https://en.wikipedia.org/wiki/Texture_mapping), [Physically based rendering](https://en.wikipedia.org/wiki/Physically_based_rendering).
- Engenharia: [Code smell](https://en.wikipedia.org/wiki/Code_smell), [Design smell](https://en.wikipedia.org/wiki/Design_smell), [Software testing](https://en.wikipedia.org/wiki/Software_testing).
- Animação e experiência: [Twelve basic principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation), [Game feel](https://en.wikipedia.org/wiki/Game_feel), [Level design](https://en.wikipedia.org/wiki/Level_design).

**Back:** [[AI Builder Tooling Index]] | [[Home]]
