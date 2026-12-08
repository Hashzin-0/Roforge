---
name: anime-panels
version: 1.0.0
description: Cria painéis de interface Roblox com estética anime/game HUD, usando headers em banner inclinado e corpos geométricos compostos por ImageLabels, Frames e elementos editáveis.
license: MIT
compatibility:
  - Roblox Studio
  - Luau
  - Roforge UI document schema 1.0
tags:
  - roblox
  - ui
  - anime
  - game-hud
  - panel-design
  - image-label
---

# Anime Panels — Roblox UI Skill

## Objetivo

Projetar e implementar painéis Roblox com linguagem visual de interfaces de jogos anime: banners de título inclinados, corpos assimétricos ou poligonais, placas sobrepostas, contornos escuros espessos, acentos cromáticos, texturas pontilhadas e componentes internos organizados em camadas.

A skill deve produzir uma interface Roblox real, editável e responsiva — não apenas uma imagem de referência ou um mockup achatado.

## Quando ativar

Ative quando o usuário pedir:
- painel anime, anime HUD, anime menu, anime stats, rewards, inventory, quest, shop, settings, battle pass, profile ou painel de habilidades;
- painéis com banner/header inclinado ou corpo trapezoidal, chanfrado, recortado ou assimétrico;
- recriação ou adaptação de referências visuais com placas geométricas e composição em camadas.

Não ative para qualquer UI escura ou neon sem evidência desse estilo. Se o usuário pedir apenas um painel convencional, não imponha a estética anime.

## Assinatura visual

O resultado deve combinar vários dos seguintes traços, escolhidos conforme a referência e a finalidade:

1. **Header-banner:** faixa superior destacada, geralmente inclinada, com extremidades diagonais, recorte lateral, sombra deslocada e título de alta hierarquia. Pode atravessar parcialmente o corpo do painel.
2. **Corpo geométrico:** silhueta não retangular convencional — trapézio, quadrilátero inclinado, placa com cantos chanfrados, recortes diagonais, abas ou extensões assimétricas.
3. **Profundidade por camadas:** silhueta traseira escura maior e deslocada; corpo principal; bordas ou placas secundárias; acentos coloridos; conteúdo em primeiro plano.
4. **Contorno e sombra:** bordas pretas ou quase pretas, espessas e angulares; sombras duras deslocadas; pequenos highlights para separar planos.
5. **Textura gráfica:** halftone/Ben-Day dots, pontilhado, linhas diagonais, speed lines, ruído controlado, padrões radiais ou microtexturas. Texturas devem ficar atrás do conteúdo e não reduzir legibilidade.
6. **Acentos de cor:** uma cor dominante e uma ou duas cores auxiliares de estado/ação. Exemplos das referências: laranja com preto, azul com preto, roxo neon com preto, ciano e magenta.
7. **Tipografia de impacto:** títulos fortes, curtos e legíveis; corpo e métricas com fontes simples. Use contorno de texto apenas quando reforçar a leitura.
8. **Elementos de interface:** slots, cartões, barras, tabs, botões, ícones, números, listas e close button com o mesmo vocabulário geométrico.

Não transforme todos os painéis em cópias. Preserve a assinatura visual, mas varie silhueta, cores, densidade, direção das diagonais e hierarquia conforme o contexto.

## Princípio técnico obrigatório: geometria via imagem, conteúdo via instâncias

Roblox GuiObjects como Frame, TextLabel, ImageLabel e ImageButton ocupam retângulos de layout. Não tente deformar um Frame para obter um trapézio ou um polígono.

Construa a silhueta por composição:

- **ImageLabel:** placa principal trapezoidal/poligonal, recortes, textura, brilho, sombra ou ornamento com transparência alfa.
- **Frame:** áreas retangulares internas, fundos de slots, máscaras, linhas, separadores e regiões de conteúdo.
- **TextLabel:** títulos, valores, descrições e rótulos dinâmicos.
- **ImageButton:** controles gráficos clicáveis quando o próprio desenho do botão for uma imagem.
- **UIStroke:** contornos de objetos e textos, quando compatível com a forma retangular do objeto ao qual está aplicado.
- **UIGradient:** variação tonal de fundos, botões e placas retangulares.
- **UICorner:** apenas para elementos que realmente devam ter cantos arredondados; não aplique indiscriminadamente em placas angulares.
- **UIListLayout/UIGridLayout/UIPadding/constraints:** organização do conteúdo, sem usar esses objetos para simular a silhueta externa.

A imagem geométrica deve ter fundo transparente e alfa limpo. O ImageLabel continua tendo uma caixa retangular de layout, mas os pixels transparentes deixam visível apenas a silhueta desenhada. Configure BackgroundTransparency = 1.

### Quando usar 9-slice

Use `ImageLabel.ScaleType = Enum.ScaleType.Slice` e `SliceCenter` somente quando a arte tiver regiões de canto/borda/centro adequadas a esse tipo de escala, como molduras com bordas preserváveis.

Não presuma que 9-slice resolve qualquer trapézio ou placa diagonal: as regiões da imagem serão divididas em nove partes e podem deformar diagonais, padrões ou recortes. Para silhuetas assimétricas, prefira:
- uma imagem de proporção compatível com o painel;
- uma arte-base desenhada para a faixa de proporções pretendida;
- camadas de imagem separadas para corpo, sombra, borda e detalhes;
- ou composição de várias peças independentes.

Use Stretch apenas quando a deformação não prejudicar a arte. Use Crop/Fit quando o enquadramento exigir, verificando que a silhueta não seja cortada acidentalmente.

## Arquitetura de camadas recomendada

Organize o painel em um container lógico, por exemplo `AnimePanel`, com nomes estáveis e hierarquia previsível:

1. `ShadowPlate` — ImageLabel escuro deslocado, maior que o corpo principal.
2. `AccentBackplate` — abas, pontas ou tiras coloridas que aparecem atrás do corpo.
3. `BodyShape` — ImageLabel com a silhueta geométrica principal.
4. `BodyTexture` — ImageLabel transparente com halftone/padrão, limitada à área do corpo quando necessário.
5. `InnerShade` / `InnerHighlight` — profundidade sutil, sem cobrir o conteúdo.
6. `HeaderShadow` — placa escura deslocada sob o banner.
7. `HeaderShape` — ImageLabel da faixa inclinada.
8. `HeaderAccent` — faixa, recorte ou detalhe de cor.
9. `HeaderTitle` — TextLabel independente e editável.
10. `Content` — Frame transparente ou CanvasGroup, contendo slots, textos, botões, tabs e listas.
11. `CloseButton` — ImageButton ou TextButton destacado, fora do fluxo do conteúdo.
12. `Decorations` — ícones, linhas, partículas estáticas e marcadores.

Essa ordem é uma referência, não uma obrigação. Ajuste ZIndex e hierarquia de pais para que o conteúdo não seja ocultado pelas imagens. Evite criar uma única imagem achatada com todo o painel e todos os textos.

## Processo de criação

### Etapa 1 — interpretar a referência

Identifique:
- finalidade do painel e ações principais;
- proporção e área útil;
- silhueta do corpo;
- ângulo, largura e posição do banner;
- paleta principal/secundária;
- padrão de textura;
- densidade e hierarquia do conteúdo;
- elementos interativos e estados.

Se faltarem informações não essenciais, adote defaults coerentes e registre as suposições. Pergunte apenas quando a ausência impedir uma decisão importante.

### Etapa 2 — definir o sistema geométrico

Desenhe primeiro a silhueta externa e a faixa de título. Pense em polígonos e planos, não em cartões arredondados.

Escolha uma família de forma:
- **Trapezoidal:** topo ou base inclinados, com banner sobreposto.
- **Chamfered:** cantos cortados, bordas rígidas e placas técnicas.
- **Asimétrica/fragmentada:** extensões laterais, recortes, abas e planos deslocados.
- **Angular em camadas:** corpo quase retangular, mas com placas traseiras e recortes que quebram o contorno convencional.

Mantenha uma área interna segura para o conteúdo, afastada dos recortes e dos cantos.

### Etapa 3 — produzir ou selecionar assets

Quando precisar de imagens:
- prefira assets originais, livres e compatíveis com o uso comercial do projeto;
- registre origem, licença, autor e identificador do asset;
- não reutilize marcas d'água, logos ou artes protegidas das referências;
- não copie personagens, logotipos ou elementos identificáveis de franquias sem autorização;
- prefira separar corpo, banner, textura e ornamentos em assets independentes;
- produza PNG com transparência alfa real e dimensões suficientes para a resolução-alvo;
- teste a arte no tamanho final e em escalas menores.

Se o usuário fornecer uma imagem para uso, preserve a intenção visual e confirme se ela deve ser usada como asset final ou apenas como referência. Não substitua silenciosamente uma referência por arte gerada.

### Etapa 4 — montar a árvore Roblox

Crie as instâncias no Roblox Studio com nomes legíveis e agrupamento lógico. O conteúdo dinâmico deve permanecer em instâncias separadas das imagens decorativas.

Regras:
- `ScreenGui` deve ser o LayerCollector apropriado para a experiência.
- Configure `ZIndexBehavior` conscientemente e defina ZIndex sem depender de empates ambíguos.
- Use `AnchorPoint` e UDim2 para posicionamento responsivo.
- Use `UIScale` apenas quando a estratégia de escala global estiver definida; não misture escalas conflitantes.
- Use `UIAspectRatioConstraint` quando a proporção da arte precisar ser preservada.
- Use layouts para conteúdo repetido; não posicione cada slot manualmente quando GridLayout/ListLayout resolver.
- Separe fundo decorativo e hitbox. A área clicável deve ser previsível e não depender de pixels transparentes da imagem.
- Não deixe ImageLabels decorativos interceptarem input; desative `Active` quando não forem interativos.
- Configure `ClipsDescendants` somente quando o recorte for intencional.
- Evite CanvasGroup em grandes superfícies ou tamanhos continuamente variáveis sem necessidade: ele achata descendentes e consome memória de textura.

### Etapa 5 — construir o conteúdo

Adapte a estrutura ao tipo de painel:
- Rewards: slots/tiles, estados claimed/available/locked, CTA principal.
- Stats: métricas, números destacados, listas de habilidade e indicadores.
- Inventory: tabs, grid, seleção, detalhes e ações.
- Shop: cards, preço, raridade, oferta e botão de compra.
- Quest: objetivo, progresso, recompensa e ação.
- Settings: grupos de opções, toggles, sliders e controles.
- Profile: avatar, identidade, atributos e progressão.

A composição deve ter uma hierarquia clara: título → informação principal → conteúdo secundário → ação. Não sacrifique leitura para adicionar decoração.

### Etapa 6 — estados e movimento

Quando o usuário solicitar interação ou quando ela fizer parte do escopo:
- defina estados normal, hover/focus, pressed, disabled, selected, loading, success e error conforme aplicável;
- use TweenService para transições curtas e funcionais;
- não faça o painel inteiro pulsar continuamente;
- prefira entrada com deslocamento/escala curta, fade e leve overshoot controlado;
- respeite acessibilidade e ofereça alternativa sem movimento intenso;
- não dependa exclusivamente de hover: o comportamento deve funcionar por toque e teclado quando aplicável.

### Etapa 7 — validar no Studio e em dispositivos

Verifique:
- silhueta e banner continuam reconhecíveis em diferentes resoluções;
- diagonais e transparências não ficam serrilhadas ou com halo preto;
- título não colide com close button;
- conteúdo não invade recortes nem fica sob camadas decorativas;
- texto e números permanecem legíveis;
- botões têm hitbox adequada e feedback claro;
- layout funciona em desktop, mobile e proporções intermediárias;
- safe areas e Core UI não são cobertas indevidamente;
- assets carregam e não dependem de caminhos locais;
- ZIndex, clipping e input funcionam corretamente;
- quantidade de imagens, transparências e CanvasGroups não causa custo desnecessário.

A validação final deve ocorrer no Roblox Studio/cliente Roblox. Um preview web ou render de imagem não comprova equivalência com o engine.

## Anti-padrões

Nunca:
- tentar criar trapézios usando apenas Frame e UICorner;
- usar uma imagem única achatada para texto, slots, números e botões que precisam mudar;
- usar 9-slice em arte diagonal sem testar a deformação;
- esticar logotipos, ícones ou padrões circulares;
- empilhar dezenas de ImageLabels para microdetalhes sem benefício visual;
- colocar textura de alto contraste atrás de textos pequenos;
- deixar o título competir com o botão de fechar;
- usar bordas arredondadas genéricas em todas as peças;
- usar imagens sem licença/proveniência conhecida;
- assumir que o preview web reproduz fielmente o Roblox Engine;
- declarar pronto sem validar tamanhos, toque, teclado e ZIndex.

## Critérios de aceite

Considere a skill aplicada corretamente quando:
1. o header for percebido como banner/faixa de título independente;
2. o corpo tiver silhueta geométrica visivelmente diferente de um Frame retangular comum;
3. a silhueta for feita por ImageLabel(s) com transparência ou composição equivalente;
4. textos, slots, métricas e botões continuarem editáveis e dinâmicos;
5. a hierarquia de camadas estiver organizada e documentada;
6. o painel mantiver legibilidade, responsividade e interação;
7. assets tiverem proveniência/licença registrada;
8. limitações de preview e validação estiverem explicitadas.

## Referências visuais e técnicas

### Referências de estilo (inspiração, não para copiar assets)

- RbxUiStudio — exemplos de Simulator HUD, Shop, Inventory, Arena HUD e Summon Banner inspirado em Anime Vanguards: https://github.com/MarkRuiz00/RbxUiStudio/blob/main/ejemplos/README.md
- OTRON_TV — portfólio Roblox UI/UX, incluindo Anime Summon Banner, RPG Settings, Anime Shop, Stats e Quest panels: https://www.otrontv.com/
- PenUI — biblioteca de Roblox UI packs, incluindo Anime Slots Inventory, Stud Shop e Cyan Battle Pass: https://penui.dev/library
- Solys Design — sistema de UI MOBA anime para Roblox, com templates reutilizáveis, 9-slice, slots, barras, máscaras e HUDs: https://solysdesign.artstation.com/projects/xdYb0X
- Bret Muchoni — estudo de HUD tático com placas chanfradas, halftone e estética anime/pop art: https://blog.bretmuchoni.dev/posts/02-tactical-hud-design-system-v2

### Documentação oficial Roblox

- ImageLabel: https://create.roblox.com/docs/reference/engine/classes/ImageLabel
- UI 9-slice: https://create.roblox.com/docs/ui/9-slice
- UIStroke: https://create.roblox.com/docs/reference/engine/classes/UIStroke
- CanvasGroup: https://create.roblox.com/docs/reference/engine/classes/CanvasGroup
- UI/UX design: https://create.roblox.com/docs/production/game-design/ui-ux-design

Use a documentação oficial como fonte técnica primária. Portfólios e bibliotecas são referências de linguagem visual, não especificações do Roblox Engine.
