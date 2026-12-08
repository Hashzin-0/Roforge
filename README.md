# Roforge — Roblox UI Forge

Roforge é uma plataforma open source para criar, catalogar, validar e compartilhar interfaces e Skills para Roblox Studio.

## Objetivos
- Catálogo pesquisável de classes e componentes oficiais de UI do Roblox.
- Editor visual baseado em uma árvore estruturada de instâncias, não em imagens.
- Exportação inicial para scripts Luau.
- API versionada para consulta, validação e geração de árvores de UI por ferramentas e LLMs.
- Biblioteca de Skills com manifesto, versão, licença e proveniência.

## Estado do projeto
Esta é a fundação inicial. O editor ainda é um protótipo; o catálogo incluído é intencionalmente pequeno e deve ser ampliado e conferido com a documentação oficial do Roblox antes de ser tratado como referência completa.

## Stack inicial
- Next.js App Router + React + TypeScript
- Zod para validação dos contratos
- Tailwind CSS para a interface
- Vitest para testes unitários

## Desenvolvimento
```bash
npm install
npm run dev
```

## Verificações
```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## API
- `GET /api/v1/components` — lista o catálogo inicial.
- `GET /api/v1/components/:className` — consulta uma classe.
- `POST /api/v1/ui/validate` — valida uma árvore estruturada.
- `POST /api/v1/ui/export/luau` — exporta uma árvore validada para Luau.

A especificação OpenAPI será mantida em `docs/openapi.yaml`.

## Segurança e limites
O limitador local em memória é apenas uma proteção básica para desenvolvimento e instância única. Em produção com múltiplas instâncias, deve ser substituído por armazenamento compartilhado e operações atômicas (por exemplo, Redis). Nenhum segredo deve ser versionado.

## Licença
MIT. Consulte `LICENSE`.
