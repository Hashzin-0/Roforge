# Fronteira cliente-servidor

Guia original de revisão para projetos Roblox. Adapte os critérios ao projeto.

## Revisão prática

- [ ] Modele cada pedido como uma intenção. O servidor consulta o estado real antes de decidir o resultado.
- [ ] Valide tipo, tamanho, contexto e permissões. Rejeite números não finitos e aplique limites por jogador.
- [ ] Teste pedidos duplicados, fora de ordem e com objetos de outro jogador. Nenhum deve conceder recursos indevidos.

## Fonte técnica

[Roblox Creator Hub](https://create.roblox.com/docs/scripting/security/client-server-boundary)
