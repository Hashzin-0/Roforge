# Supabase — autenticação Google e workspace Roforge

Projeto: https://supabase.com/dashboard/project/zmcyyuarqaoyjcyodvxi

## Banco de dados

A migração em `supabase/migrations/20261213053000_roforge_google_auth_and_user_workspace.sql` cria as tabelas `profiles`, `ui_projects`, `user_favorites` e `user_preferences`, com políticas RLS por usuário autenticado. Ela já foi aplicada no projeto Supabase vinculado.

- `profiles`: dados públicos do perfil (nome/avatar), criados automaticamente em um trigger `auth.users`; nunca usados para conceder permissões.
- `ui_projects`: documentos versionados do editor 2D/3D (incluindo Parts, câmera, motion, responsive e interações). Proteção por `owner_id = auth.uid()`.
- `user_favorites` e `user_preferences`: tabelas de apoio à personalização, prontas para uso pelos componentes de catálogo; não alteram os catálogos públicos existentes.
- Documentos enviados são validados pelo schema Zod existente. O limite de envio do editor é 12 MB; a tabela impõe teto adicional de 16 MB em JSONB.

## OAuth do Google (configuração no Dashboard)

1. Crie o aplicativo OAuth no Google Auth Platform com os escopos `openid`, `email` e `profile`.
2. Em **Authorized redirect URIs** do Google, cadastre exatamente:
   `https://zmcyyuarqaoyjcyodvxi.supabase.co/auth/v1/callback`
3. Em Supabase **Authentication → Providers → Google**, habilite o provedor e informe o Client ID e Client Secret, **somente no Dashboard**.
4. Em Supabase **Authentication → URL Configuration**, adicione `https://roforge.vercel.app/auth/callback` às URLs permitidas de redirecionamento (e localhost para desenvolvimento). Ajuste o Site URL à URL real do aplicativo.
5. Confirme a URL efetiva do site, domínio, tela de consentimento e usuários de teste antes de validar o login end-to-end.

As ferramentas atuais de acesso ao banco não configuram as credenciais do provedor Google. Nunca coloque o Client Secret ou chaves `service_role` no GitHub ou em variáveis `NEXT_PUBLIC_*`.

## Código e variáveis públicas

O site usa `@supabase/ssr` e `@supabase/supabase-js` com login PKCE e cookies para sessão. O callback `/auth/callback` troca o código OAuth por sessão e retorna ao editor. A persistência acontece diretamente pelo SDK da conta autenticada, passando pela RLS; nenhum endpoint público usa a service role.

Variáveis opcionais para sobrescrever os **identificadores públicos** embutidos no aplicativo:

```env
NEXT_PUBLIC_SUPABASE_URL=https://zmcyyuarqaoyjcyodvxi.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

O catálogo permanece público. O editor pode ser usado sem login, mas salvar/carregar na nuvem exige Google. O salvamento automático entra em ação após o primeiro salvamento e aguarda 1,8 s de inatividade. Mudanças pendentes são salvas antes de alternar documentos. Em falhas, o documento em memória permanece disponível, com mensagem de erro; recomendamos exportar também o arquivo RBXMX como cópia de segurança.

## Verificações

Execute os testes habituais: `npm run typecheck`, `npm run lint`, `npm run test` e `npm run build`. Para autenticação Google real, é necessário terminar a configuração OAuth e efetuar login interativo no domínio autorizado.
