# Interface

## Identidade e uso

Uma interface apresenta estado e ações por meio de hierarquia visual e interação. Um HUD prioriza informações durante o jogo.

Use como referência de composição e adaptação ao estilo do projeto. Um ícone é uma representação plana e não fornece geometria, física ou áudio.

## Anatomia e montagem

A região segura contém grupos ancorados; cada grupo combina rótulo, indicador e área interativa. O foco precisa ser visível.

## Criação e adaptação

Monte ScreenGui, configure âncoras e restrições de tamanho, adicione controles e conecte estados de foco, ativação e erro.

## Movimento e comportamento

Interpola cor e escala em transições curtas; mantenha o estado final estável e respeite a preferência de movimento reduzido.

## Falhas a evitar

Evite texto pequeno, interações dependentes de hover e animações que bloqueiam entrada.

## Critério de design

Teste telas estreitas e controle por toque. Combine cor com texto ou forma para comunicar estado.

## Parâmetros de partida

Para modelos, valide escala na cena e comece com materiais simples. Para ícones, teste em 24 e 48 px. Para áudio, verifique picos e continuidade do loop no editor. Ajuste orçamento de polígonos e resolução à plataforma após medir o custo de renderização.

## Referências

Consulte o grupo correspondente em `archives/curated-game-art/manifest.jsonl`. O caminho de cada arquivo está no campo `path` dentro do ZIP indicado em `archive`. Modelos GLB incluem o aviso de licença no pacote. Para áudio, escolha uma fonte licenciada específica antes de importar.
