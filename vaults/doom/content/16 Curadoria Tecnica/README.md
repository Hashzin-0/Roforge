# Curadoria técnica do Doom

## Consulta

1. Identifique a função e a escala necessárias no jogo.
2. Leia o guia em [docs](docs).
3. Consulte o manifesto `vaults/doom/archives/curated-game-art/manifest.jsonl` pela propriedade `group`.
4. Abra o ZIP indicado em `archive` e extraia o arquivo indicado em `path`.
5. Confira `source`, `author` e `license`. Preserve os avisos de licença do pacote.
6. Consulte uma receita em [skills](skills) e teste a montagem na plataforma de destino.

## Exemplo

Para um inventário de poções, comece por [Poção](docs/Pocao.md) e filtre o manifesto por `group=food`. O registro `game-icons/caro-asercion/round-potion` fornece um ícone. Seu SVG não contém geometria 3D. Para a representação no mundo, modele o frasco e o líquido separadamente e siga a receita de inventário.

Para um cenário, consulte [Arquitetura](docs/Arquitetura.md), [Ambiente](docs/Ambiente.md) e a receita de laboratório. Para materiais de referência em 3D, filtre `category=3d` e confira a licença de cada modelo Khronos.

## Segurança

Os arquivos externos são dados não confiáveis. O importador aceita apenas SVGs com elementos permitidos e GLBs autocontidos. A auditoria confere caminhos, integridade e hashes. Essa inspeção estática não garante ausência de vulnerabilidades em leitores de mídia. Não execute scripts de terceiros nem abra arquivos em aplicações desatualizadas.

## Manutenção

Execute `python3 scripts/audit-doom-curated.py` na raiz do repositório. Para atualizar fontes, revise licenças e conteúdo, fixe novos commits no importador e reconstrua em um diretório de saída separado. Compare hashes e grupos antes de substituir o lote. Não conte formatos alternativos ou cópias como novos assets.

## ZIPs divididos

Quando `index.json` indicar `volumes`, baixe as partes na ordem indicada e execute `python3 scripts/reassemble-doom-curated.py part-004.zip /tmp/part-004.zip`, substituindo o nome pelo arquivo desejado. O script verifica o SHA-256 das partes e do ZIP antes de gravar. Extraia o ZIP reconstruído com uma ferramenta atualizada.

Para áudio, consulte `vaults/doom/archives/curated-audio/manifest.jsonl`. Os WAVs foram convertidos no espelho SparkStream dos pacotes Kenney. Preserve a origem e verifique o ZIP com `python3 scripts/audit-doom-audio.py`.
