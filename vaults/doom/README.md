# Doom Vault

Biblioteca Roblox integrada, organizada por áreas de conhecimento e pronta para navegação no site, em uma IDE ou no Obsidian.

O índice `index.json` contém **23.201 arquivos**. Os 21.163 arquivos do Shinju agora ficam diretamente na raiz de `content/`, mantendo sua hierarquia interna. O ledger `ingest/shinju.json` registra tamanho e SHA-256 de cada arquivo.

O Vanta V2.5 foi comparado por SHA-256: **3.280** dos 3.285 arquivos já tinham conteúdo idêntico no Doom/Shinju e são reutilizados sem cópia; os **5 arquivos exclusivos** foram integrados. `ingest/vanta-merge.json` relaciona cada caminho Vanta ao arquivo reaproveitado ou à nova localização. Colisões de caminho com conteúdo diferente foram preservadas com nomes alternativos.

Autoria e avisos de licença dos pacotes continuam junto ao conteúdo. O vault não apresenta materiais de terceiros como autorais do Roforge. Consulte [fontes e direitos](content/00%20META/RIGHTS_AND_SOURCES.md). Nenhum script ou arquivo enviado foi executado.

### Downloads

O catálogo oferece ZIPs em partes pequenas para importar a árvore em uma IDE ou abrir a pasta extraída como vault no Obsidian. Extraia todas as partes no mesmo diretório para recompor a árvore. Arquivos maiores que o limite de pacote ZIP são disponibilizados para download individual. O ledger e o índice registram a cobertura exata.

### Outros acervos

O catálogo `content/14 Reference Library/DOOM_CATALOGS.json` também lista referências e links que não equivalem a importações de bytes. Os ~55 GB anunciados pelo Top G não estão integralmente disponíveis em uma fonte pública verificada.

**Kenney CC0:** 53.097 arquivos originais do espelho público, 264.533.204 bytes, em sete ZIPs independentes em `archives/kenney-cc0/`, com `index.json` e `manifest.jsonl.gz` de hashes. O espelho não representa todos os pacotes oficiais Kenney. API de descoberta: `/api/v3/vaults/doom/kenney`.