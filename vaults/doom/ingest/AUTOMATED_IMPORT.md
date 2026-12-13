# Importação de referências públicas (PR #33)

O script \`scripts/import-public-roblox-vault.py\` reproduz, byte a byte, arquivos originais de código e documentação distribuídos sob MIT nos repositórios listados em seu código. Ele verifica **tamanho e Git blob SHA** antes de gravar cada arquivo. Os arquivos são **dados inertes**, não são executados. Os arquivos preexistentes nunca são sobrescritos; qualquer diferença interrompe a execução.

O processamento na branch \`fix/anime-td-maps-kim-credit\` agrupa até 100 arquivos ou 18 MB por commit e faz push **somente nessa branch**, atualizando \`vaults/doom/index.json\` e criando um ledger para cada lote. O mecanismo pode ser executado de novo sem duplicações. A importação é limitada a 300 MB por execução e exclui efeitos, imagens, sons, vídeos, Vendor e bibliotecas/mídias de terceiros cuja licença não foi comprovada individualmente.

Os repositórios externos continuam pertencendo aos respectivos autores. A licença MIT de seus arquivos **não concede direitos sobre conteúdo de terceiros incorporado por eles**. O Top G completo anunciado em aproximadamente 55 GB não integra as fontes públicas verificadas e não pode ser declarado importado. Para recursos CC0, CC BY, CC BY-SA ou outras licenças, utilizar uma fila separada de downloads individuais com créditos específicos, preservação de termos e hashes.

Este workflow exige permissões de escrita do \`GITHUB_TOKEN\` concedidas pelo repositório. Falha de autenticação ou limite de GitHub Actions significa importação não concluída e deve ser registrada, sem afirmar sucesso.
