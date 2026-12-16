# Gemini Live — Roforge

## Auditoria de integração (2026-12-15)

- Código-fonte N-simple: `hooks/useGeminiLiveAgent.ts`, `lib/liveSession.ts`, `lib/audioStreamer.ts` e o fluxo de tokens em `app/api/gemini/live-token/route.ts`.
- Código-fonte Obra-Engep: `src/components/RobotHeadAvatar.tsx` (usa `robot-heads` com cabeça retangular, antena, paleta cinza-azulada) e `src/components/VoiceAgentOrbModal.tsx`.
- Roforge atual: rotas por `src/app/api/[...path]/route.ts` + `src/lib/server/api-router/registry.generated.ts`; sessão OAuth Supabase; `useMcpEditorBridge` usa `UiApiOperationSchema` e `applyApiOperations`; Engine em `/engines?tab=interfaces|editor|geracao`. A API 2D/3D é funcional, Game Editor e Geração3D não devem ser descritos como executáveis.
- O arquivo `src/components/voice/RobotHeadAvatar.tsx` é o [componente original do Obra-Engep](https://github.com/Hashzin-0/Obra-Engep/blob/1558e9054e6afd4240a919e01d8a0345f9121df0/src/components/RobotHeadAvatar.tsx), reutilizado sem mudanças e com a mesma versão resolvida da biblioteca `robot-heads` (0.3.0). Não há SVG substituto nem animações CSS sobrepostas à cabeça. A camada `robot-avatar-state.ts` mapeia os estados da sessão: inativo → sleeping; conectando → thinking; ouvindo → listening (idle quando mute); processando → thinking; falando → speaking; falha → error. A interface de chat do projeto de origem não foi importada.

## Arquitetura

1. Somente ao clicar no robô, o navegador solicita acesso ao microfone e autenticação Supabase ativa.
2. `POST /api/v1/voice/live-token` valida Origin, Bearer Supabase, disponibilidade da chave de servidor e emite um token temporário com `POST https://generativelanguage.googleapis.com/v1beta/auth_tokens`. `GEMINI_API_KEY` é obrigatória e **não** recebe prefixo público.
3. O cliente abre WebSocket direto no endpoint BidiGenerateContentConstrained com token temporário. Não existe proxy de áudio serverless nem nova função física; é uma rota do dispatcher único.
4. AudioWorklet converte PCM do microfone para mono PCM16/16 kHz; saída PCM16/24 kHz é agendada no Web Audio, com interrupção de reprodução quando necessário.
5. A UI contém somente robô, animações de estado, botão de mute na sessão e informações de acessibilidade; não exibe digitação, painel ou transcrições.
6. As ferramentas permitidas são navegação por lista fechada, pesquisa de catálogo e editor (inspect, addNode, setProperty, addMotionPreset, undo, save). As operações reutilizam o mecanismo do MCP e validação Zod. Remoções e substituições destrutivas não são permitidas por voz.
7. O cliente recebe a atualização de handle de retomada e tenta reconectar até três vezes com o mesmo token, quando válido, ou solicita outro token. Não é prometida continuidade absoluta em quedas de rede. Ao sair do site, recursos de áudio e WebSocket são liberados.

## Segurança, custos e privacidade

- Exige login Google/Supabase, HTTPS e navegador com AudioWorklet. A comunicação de áudio é direta navegador–Google após ativação explícita.
- Não registrar tokens, áudio, transcrições ou chaves nos logs. O controle de frequência do endpoint é local à instância, **não** uma cota distribuída de produção. Limites de faturamento e proteção global devem ser configurados no projeto Google e borda.
- Nunca executar instruções de conteúdo catalogado como se fossem instruções do sistema. Os dados de catálogo são limitados na resposta ao modelo; operações de edição passam por allowlist e schema.
- Não há persistência de transcrição; o próprio provedor Google pode aplicar políticas de retenção e processamento. Revise a política do serviço antes da publicação.
- A conexão é encerrada ao clicar no robô. Não capturar câmera ou tela.
- `GEMINI_API_KEY` é a única nova variável de ambiente obrigatória. A credencial privada deve ser definida no provedor de runtime autorizado, nunca no repositório.

## Validação

- `npm run api:check` — registro gerado atualizado.
- `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` — verificações automatizadas de integração.
- Teste manual com conta Supabase e projeto Google válido: início/encerramento, permissão de microfone, áudio de entrada/saída, mute, interrupção, reconexão, navegação, inspect do editor, criação de nó, mudança de propriedade, animação, undo e salvamento.
- Teste em mobile, navegador sem microfone, API key ausente, token inválido/expirado, sessão não autenticada, rate limit e editor fechado.
- **A aprovação no CI não comprova áudio real ou execução no Roblox Studio.** Esses passos precisam de navegador com microfone, credenciais runtime e uma sessão real.

Referências: [Gemini 4 Live](https://ai.google.dev/gemini-api/docs/models/gemini-4-live), [WebSocket](https://ai.google.dev/gemini-api/docs/live-api/get-started-websocket), [Ephemeral Tokens](https://ai.google.dev/gemini-api/docs/live-api/ephemeral-tokens), [Ferramentas](https://ai.google.dev/gemini-api/docs/live-api/tools).
