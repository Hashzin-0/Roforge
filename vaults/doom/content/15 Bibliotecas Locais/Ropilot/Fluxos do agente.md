# Fluxos do agente

## Construção de uma funcionalidade

O fluxo descrito pelo Ropilot lê a árvore do lugar, identifica scripts e serviços existentes, produz alterações em Luau e UI e usa o playtest para observar o resultado. A demonstração da loja de mergulho lê CoinService, cria ShopService e ShopItems, monta ShopGui e ajusta a compra após detectar saldo incorreto.

Uma implementação no Roforge pode representar cada etapa como uma operação com identificador, alvo, revisão anterior, resultado e evidência. Guarde a alteração proposta antes de aplicar e apresente diferenças por script. Trate estes campos como proposta de integração do Roforge.

## Verificação

1. Capture a árvore e os scripts relevantes com escopo limitado.
2. Proponha mudanças e valide referências entre instâncias.
3. Aplique em ambiente autorizado com histórico de alterações.
4. Inicie o teste, simule a ação permitida e compare o estado esperado.
5. Registre erro, corrija e repita com limite de tentativas.
6. Encerre a sessão e mostre evidências para revisão humana.

A tela oficial demonstra a sequência de leitura, edição, teste e correção. Os limites de tentativas e o formato de registro acima são recomendações de implementação.

Fontes: https://ropilot.ai/ e https://ropilot.ai/roblox-mcp-server
