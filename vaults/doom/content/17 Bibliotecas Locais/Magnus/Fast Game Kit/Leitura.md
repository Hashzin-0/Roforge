# Fast Game Kit

Código original de AI Maxing, disponibilizado no site conforme a autorização de parceria informada pelo Roforge. Os arquivos em `src` são referências Luau e permanecem sem execução no servidor.

## Organização

- `client/Controllers` reúne HUD, configurações e loja.
- `client/UI` contém componentes visuais e animações de botões.
- `server/Services` reúne dados, moeda, recompensas, loja, monetização e análise.
- `shared` contém configuração e contrato de remotes.

## Revisão antes de usar

1. Confira os serviços e caminhos esperados pelo bootstrap.
2. Revise validação de remotes e regras de economia no servidor.
3. Configure armazenamento e monetização em uma experiência de teste.
4. Revise chamadas de rede e dados enviados pela análise.
5. Faça playtest multicliente antes de publicar.

O manifesto do lote registra os arquivos e indicadores estáticos de serviços sensíveis. A análise textual não garante ausência de vulnerabilidades. O jogo Spear Throw completo e as peças Drill Time Detroit não fazem parte deste lote.
