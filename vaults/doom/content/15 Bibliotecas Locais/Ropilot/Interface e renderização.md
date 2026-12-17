# Interface e renderização

## Fluxo de preview

O Pinevex recebe uma árvore de UI em JSON, resolve dimensões e hierarquia, desenha com Skia e pode produzir PNG e Luau. O código público inclui endpoints de saúde, renderização e preview PNG. O demo também referencia entrada RBXM e normalização.

Na interface do Roforge, uma adaptação útil é manter edição e preview lado a lado, oferecer viewport e fundo transparente e indicar os estados de leitura, normalização, busca de imagens, renderização, sucesso e erro. Ao trocar rapidamente a entrada, descarte respostas antigas para evitar um preview fora de sincronia.

## Contrato e limites

Consulte `src/ui_engine/layout.py`, `renderer.py`, `visuals.py`, os módulos de texto e `vendor/product_output/pinevex_to_luau.py`. O renderer cobre posicionamento relativo, texto, hierarquia, contornos e gradientes. Compare o resultado com o Roblox Studio em diferentes tamanhos de tela. A aproximação não garante paridade com o runtime.

O código selecionado depende de bibliotecas externas. Fontes, bibliotecas nativas e exemplos binários foram mantidos apenas no repositório original. Preserve as licenças e os avisos ao obter essas dependências. O exemplo RBXM original está em https://github.com/whutdev/pinevex-renderer/blob/main/examples/RTL2PCParts.rbxm

Fontes: https://ropilot.ai/blog/pinevex-renderer-roblox-ui-engine e https://github.com/whutdev/pinevex-renderer
