# Integração MCP e cliente

O aplicativo Ropilot instala um plugin no Studio e oferece ferramentas MCP a clientes como Claude Code, Codex e Cursor. A documentação descreve leitura de serviços e instâncias, edição de scripts, execução de playtests e captura de telas.

## Cliente Python público

https://github.com/whutdev/ropilot-api contém o cliente Python, testes e exemplos de sessão. A API apresenta conexão, sessões, eventos de streaming, conclusão e recuperação de estado. O aplicativo e o Studio precisam estar abertos. O repositório consultado não apresenta licença explícita na raiz, então seus arquivos permanecem vinculados na origem.

## Controles para uma integração própria

Separe leitura e escrita, valide argumentos e escopo do projeto, evite registrar chaves e peça revisão para operações com efeitos externos. Use identificadores de sessão e limite tamanho e tempo das respostas. Screenshots e código do jogo podem conter dados privados. A página de segurança informa que contexto e prompts são enviados a provedores de inferência.

Fontes: https://ropilot.ai/roblox-mcp-server , https://ropilot.ai/use-claude-in-roblox e https://ropilot.ai/is-ropilot-safe
