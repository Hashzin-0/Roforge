# Instruções para agentes — Roforge

- Leia este arquivo e `docs/architecture.md` antes de mudanças.
- Preserve os limites de domínio e os contratos da API.
- Use TypeScript estrito e validação Zod para entradas externas.
- Não use `any` sem justificativa técnica documentada.
- Não execute código de Skills, Luau ou scripts enviados por usuários.
- Não adicione segredos ao repositório; use variáveis de ambiente documentadas.
- O catálogo deve apontar para documentação oficial e identificar claramente conteúdo ainda não verificado.
- Mudanças em schemas devem atualizar documentação e testes.
- Agrupe alterações relacionadas em um único lote coerente e publique-as em um único commit por ciclo de trabalho; não crie commits ou atualizações sucessivas para cada ajuste pequeno. Faça a análise, implemente todas as partes necessárias, revise o conjunto e execute as verificações antes de publicar.
- Execute lint, typecheck, testes e build quando o ambiente permitir.
- Nunca descreva catálogo parcial como completo nem limitador em memória como pronto para produção.
