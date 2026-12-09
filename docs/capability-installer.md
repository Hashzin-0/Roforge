# Kardec — auditoria, conversão e preparação de capacidades

## Contrato

A API separa três operações:

- **Auditoria (POST /audit)**: inspeciona texto e identifica binários por tipo/assinatura. Entrega achados por arquivo e linha, gravidade, evidência redigida, motivo e correção. Binários/arquivos compactados não recebem aval: são registrados como não inspecionáveis e bloqueados.
- **Conversão (POST /convert)**: recebe arquivos textuais e IDE de destino. Executa auditoria novamente e converte somente se as verificações permitirem.
- **Preparação (POST /install)**: sempre audita. Com ide, converte para o formato nativo; sem ide, retorna os arquivos originais sem conversão. Não grava no computador nem executa conteúdo.

A API não possui acesso ao filesystem local da IDE. A gravação cabe à LLM/IDE local, após aprovação explícita do usuário e verificação de conflitos.

## Rotas e escopo

Base: /api/v1.

| Método | Endpoint | Operação permitida |
|---|---|---|
| GET | /capabilities/platforms | Retorna somente a lista fixa de plataformas/adaptadores suportados |
| POST | /capabilities/audit | Auditoria estática e identificação de arquivos não inspecionáveis |
| POST | /capabilities/convert | Conversão de arquivos textuais para IDE explicitamente informada |
| POST | /capabilities/install | Auditoria e conversão opcional conforme ide |
| GET | /components | Consulta ao catálogo estático de componentes Roblox |
| GET | /components/:className | Consulta de uma classe allowlisted |
| POST | /ui/validate | Validação do schema de documento UI |
| POST | /ui/export/luau | Exportação do documento validado para Luau |

Todas as rotas versionadas exigem Authorization: Bearer API_KEY. Configure RORFORGE_API_KEYS no ambiente do servidor com uma ou mais chaves aleatórias de pelo menos 32 caracteres, separadas por vírgula. Sem configuração válida, a API falha fechada com 503. Chaves não devem ser enviadas em query strings, corpo, prompts ou logs.

## Auditoria de arquivos

Exemplo de texto:

```json
{
  "files": [
    { "path": "SKILL.md", "content": "# Instruções\nTexto para revisão." }
  ]
}
```

Para binários, o cliente pode enviar Base64 apenas à rota de auditoria:

```json
{
  "files": [
    {
      "path": "referencia.png",
      "encoding": "base64",
      "mediaType": "image/png",
      "content": "iVBORw0KGgo..."
    },
    {
      "path": "pacote.zip",
      "encoding": "base64",
      "mediaType": "application/zip",
      "content": "UEsDB..."
    }
  ]
}
```

O resultado para PNG/JPEG/ZIP/PDF e outros binários é bloqueado/não inspecionável, não "limpo". A API verifica a correspondência básica entre extensão, MIME informado e assinatura inicial quando conhecida; não extrai ZIPs, não percorre arquivos aninhados e não executa binários. A integração de um antivírus/sandbox isolado é necessária antes de liberar aprovação real desses formatos.

## Relatório e aprovação humana

Cada achado textual pode conter identificador, gravidade, arquivo e linha exatos, trecho de evidência limitado e segredos redigidos, comportamento observado, risco, consequência e correção recomendada.

A resposta também instrui a LLM a não corrigir automaticamente. A LLM deve mostrar o achado, perguntar se o usuário deseja corrigir e, antes de alterar, explicar o que será removido/modificado e como a alteração reduz o risco. Deve preservar o original e aguardar consentimento explícito.

Achados críticos bloqueiam. Achados suspeitos exigem revisão. Uma aprovação humana não libera conteúdo classificado como malicioso ou binário não inspecionável.

## Regras de entrada e limites

- Schemas Zod estritos: propriedades extras são rejeitadas.
- Corpos são lidos em streaming, com limite de bytes aplicado antes do parse JSON.
- Auditoria: corpo até 8 MB; 1–80 arquivos; texto até 250 KB por arquivo; binário Base64 até 2 MB por arquivo; total do pacote até 1,5 MB.
- Conversão/preparação: corpo até 1,6 MB; até 80 arquivos; 250 KB por arquivo; total até 1,5 MB.
- Conversão aceita somente extensões textuais allowlisted. Arquivos binários e ZIPs não passam para conversão ou instalação.
- Caminhos absolutos, traversal, caminhos ambíguos, duplicatas, encoding inválido, MIME não permitido, caracteres de controle e conteúdo binário disfarçado de texto são rejeitados.
- Respostas com conteúdo sensível usam Cache-Control: no-store; erros não expõem stack traces nem valores de entrada.

## Auditoria estática: limites importantes

O scanner identifica padrões conhecidos de credenciais/chaves privadas, execução remota, comandos destrutivos, execução dinâmica, acesso a arquivos sensíveis, comunicação de rede, prompt injection, conteúdo web ativo, Unicode invisível e possíveis blocos codificados. É uma triagem heurística, não antivírus, não sandbox e não prova de ausência de malware. Falsos positivos e falsos negativos são possíveis.

Imagens do editor no estado local do construtor passam por validação de MIME, extensão e assinatura PNG/JPEG, mas isso não detecta payloads embutidos. Por isso, os endpoints de API /ui/validate e /ui/export/luau recusam documentos que contenham imagens anexadas (415) até existir antivírus/sandbox e re-encode seguro. A rota /capabilities/audit aceita imagem Base64 apenas para identificar o formato e devolve achado bloqueante não inspecionável; não declara a imagem limpa. A API nunca executa nem renderiza o arquivo enviado.

## Rate limiting e proxy

O rate limiter em memória limita crescimento do mapa e remove entradas expiradas periodicamente. Ele é uma proteção básica de instância única, não uma solução distribuída. x-real-ip/cf-connecting-ip só são confiáveis quando o proxy de borda os sobrescreve; sem proxy confiável, a identidade pode ser compartilhada como unknown. Produção multi-instância exige rate limit compartilhado e WAF no gateway.

## Adaptadores

- Skills: Codex, Claude Code, VS Code/GitHub Copilot, Gemini CLI e OpenCode.
- Agentes: Claude Code e VS Code/GitHub Copilot; conversão limitada a um Markdown autocontido.
- Plugins e MCPs: sem adaptador genérico de instalação nesta versão.
