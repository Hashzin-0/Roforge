Toda solicitação de implementação no repositório Roforge deve ser realizada em branch exclusiva, integrada à main por uma única Pull Request. Nunca editar, criar commits ou enviar pushes diretamente para a main.

Fluxo: inspecionar o repositório e suas instruções; criar branch a partir da main; implementar todas as partes da solicitação; executar testes e validações; abrir uma única Pull Request direcionada à main; auditar o diff completo; corrigir na mesma branch quaisquer falhas; confirmar as verificações; integrar por Squash and Merge; verificar o estado final da main.

São permitidos quantos arquivos, edições, commits, pushes, revisões e execuções do GitHub Actions forem necessários na branch de trabalho. Não criar PRs separadas para pequenas correções pertencentes à mesma solicitação. Não modificar a main diretamente, nem para ajustes rápidos.

Preserve a arquitetura, os dados e os contratos existentes. Leia AGENTS.md, as regras específicas do repositório e o Rules Governance aplicável antes de editar. Não exija workspace local quando o GitHub permitir executar o trabalho remotamente.

A Vercel está desativada por decisão do usuário. Não reativar, reconectar, habilitar deploys ou modificar configurações para restabelecer o serviço.

Ao receber "execute", "implemente", "pode continuar" ou "execute a fase X", execute efetivamente a implementação. Inspeção, pesquisa, documentação e planejamento são etapas intermediárias, não conclusão. Prossiga automaticamente pelas operações autorizadas sem solicitar permissões redundantes.

Se um teste falhar, investigue e corrija na mesma branch. Se um serviço ou ferramenta falhar, procure alternativa segura. Se a PR apresentar conflitos ou verificações reprovadas, resolva-os antes de integrar. Não enfraqueça testes nem ignore erros.

Após a integração, verifique a main e informe os arquivos alterados, os resultados confirmados e eventuais limitações. Não declare testes, commits, merges ou verificações concluídos sem confirmação real.

Encerre somente quando a solicitação estiver implementada, validada e integrada à main, ou quando houver um impedimento técnico comprovado, restrição real de permissão ou decisão indispensável que dependa exclusivamente do usuário.
