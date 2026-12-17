# Pixel Art Atlas — sprites sintéticos

Este lote contém 100.000 PNGs de 16 × 16 pixels, distribuídos em 40 ZIPs. São variantes visuais de 2.988 assuntos. Cada PNG possui hash de arquivo e hash dos pixels RGBA no manifesto correspondente.

## Origem e direitos

Fonte [Angais / Pixel Art Atlas](https://huggingface.co/datasets/Angais/pixel-art-atlas-1.4m), revisão `bf78f8c8cbafa6d07718111a94d41e2dd79ddaa7`. O autor dedica os sprites sob CC0 na extensão dos direitos que possui. Os sprites foram gerados com Krea 2 Turbo e um ajuste de pixel art. Os pesos do modelo não fazem parte do lote.

A [licença Krea 2](https://www.krea.ai/krea-2-licensing), seção 2.3, condiciona o uso comercial de saídas à receita anual total inferior a US$ 1 milhão, incluindo entidades afiliadas. Acima desse limite, exige licença empresarial. A dedicação CC0 do autor não elimina essa condição nem direitos de terceiros. Verifique a aplicabilidade antes de uso comercial ou redistribuição comercial. A receita do usuário não foi verificada.

## Seleção

O importador usa assuntos de categorias de jogo, exclui termos de conteúdo perigoso e seleciona variantes por distância de cor e transparência dentro de cada assunto. O limite é de até 40 candidatos por assunto. A distância utiliza RGB quantizado em quatro bits e diferença absoluta média por pixel, com mínimo de 3,6. O resultado contém até 34 variantes por assunto após a seleção intercalada. Os rótulos vêm da fonte e podem divergir da imagem.

A auditoria confirma 100.000 hashes RGBA diferentes, integridade dos ZIPs, manifestos e PNGs. A distinção visual é verificada dentro de cada assunto. Assuntos diferentes podem produzir imagens semelhantes. A revisão visual foi por amostra, sem validação individual de todos os sprites.

## Consulta

Abra `index.json` para localizar o ZIP e o manifesto `jsonl.gz`. Cada linha contém assunto, grupo, índice na fonte, posição da variante e caminhos. Os PNGs podem ser ampliados com interpolação nearest-neighbor.

Para auditar, execute `python3 scripts/audit-doom-pixel-atlas.py` na raiz com Pillow instalado. Para reconstruir, obtenha o ZIP da revisão fixada na página da fonte e execute `python3 scripts/import-doom-pixel-atlas.py /caminho/para/arquivo.zip --output /diretorio/vazio`. O importador exige NumPy e Pillow e verifica o SHA-256 da fonte. O relatório está em `audit.json`.
