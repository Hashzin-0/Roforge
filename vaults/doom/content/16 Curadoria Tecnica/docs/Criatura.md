# Criatura

## Identidade e uso

Uma criatura de jogo precisa de silhueta e articulações compatíveis com sua locomoção.

Use como referência de composição e adaptação ao estilo do projeto. Um ícone é uma representação plana e não fornece geometria, física ou áudio.

## Anatomia e montagem

O tronco distribui massa; membros ligam-se por articulações; cabeça e cauda equilibram a direção conforme a espécie.

## Criação e adaptação

Modele volumes em pose neutra, crie ossos nas articulações, atribua pesos e teste poses extremas antes de criar ciclos.

## Movimento e comportamento

No caminhar, apoie os pés alternadamente e desloque o centro de massa. Faça transições entre repouso e marcha.

## Falhas a evitar

Evite membros descolados, pés escorregando e pesos que deformam partes distantes.

## Critério de design

Teste a silhueta em câmera de jogo e simplifique articulações sem efeito perceptível.

## Parâmetros de partida

Para modelos, valide escala na cena e comece com materiais simples. Para ícones, teste em 24 e 48 px. Para áudio, verifique picos e continuidade do loop no editor. Ajuste orçamento de polígonos e resolução à plataforma após medir o custo de renderização.

## Referências

Consulte o grupo correspondente em `archives/curated-game-art/manifest.jsonl`. O caminho de cada arquivo está no campo `path` dentro do ZIP indicado em `archive`. Modelos GLB incluem o aviso de licença no pacote. Para áudio, escolha uma fonte licenciada específica antes de importar.
