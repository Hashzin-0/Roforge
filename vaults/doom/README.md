# Doom Vault

Biblioteca Roblox integrada, organizada por áreas de conhecimento e pronta para navegação no site, em uma IDE ou no Obsidian.

O índice `index.json` contém **23.445 arquivos**. Os 21.163 arquivos do Shinju agora ficam diretamente na raiz de `content/`, mantendo sua hierarquia interna. O ledger `ingest/shinju.json` registra tamanho e SHA-256 de cada arquivo.

O Vanta V2.5 foi comparado por SHA-256: **3.280** dos 3.285 arquivos já tinham conteúdo idêntico no Doom/Shinju e são reutilizados sem cópia; os **5 arquivos exclusivos** foram integrados. `ingest/vanta-merge.json` relaciona cada caminho Vanta ao arquivo reaproveitado ou à nova localização. Colisões de caminho com conteúdo diferente foram preservadas com nomes alternativos.


A pasta `content/15 Bibliotecas Locais/LihFolk Vault V2/` inclui o conteúdo exclusivo do LihFolk V2 no commit 43ba05dbad93e9ff4e4b06633d10260ca59f0602: **243 arquivos** foram adicionados; **1.193** cópias byte a byte foram reaproveitadas no DOOM sem duplicação. O relatório completo está em `ingest/lihfolk-v2-merge.json`; atribuição CC BY 4.0 em `content/15 Bibliotecas Locais/LihFolk Vault V2/IMPORT.md`.

Autoria e avisos de licença dos pacotes continuam junto ao conteúdo. O vault não apresenta materiais de terceiros como autorais do Roforge. Consulte [fontes e direitos](content/00%20META/RIGHTS_AND_SOURCES.md). Nenhum script ou arquivo enviado foi executado.

### Downloads

O catálogo oferece ZIPs em partes pequenas para importar a árvore em uma IDE ou abrir a pasta extraída como vault no Obsidian. Extraia todas as partes no mesmo diretório para recompor a árvore. Arquivos maiores que o limite de pacote ZIP são disponibilizados para download individual. O ledger e o índice registram a cobertura exata.

### Outros acervos

O catálogo `content/14 Reference Library/DOOM_CATALOGS.json` também lista referências e links que não equivalem a importações de bytes. Os ~55 GB anunciados pelo Top G não estão integralmente disponíveis em uma fonte pública verificada.

**Kenney CC0:** 53.097 arquivos originais do espelho público, 264.533.204 bytes, em sete ZIPs independentes em `archives/kenney-cc0/`, com `index.json` e `manifest.jsonl.gz` de hashes. O espelho não representa todos os pacotes oficiais Kenney. API de descoberta: `/api/v3/vaults/doom/kenney`.

### Curadoria de arte para jogos

O lote adicional está em `archives/curated-game-art/`. O índice contém arquivos SVG e GLB individuais, com origem fixada, licença, SHA-256, grupo, caminho interno e ZIP. Os avisos originais de modelos e as licenças das fontes acompanham o acervo. Os guias e receitas estão em `content/16 Curadoria Tecnica/`.

A meta de 100.000 assets únicos ainda não foi atingida. O número de arquivos do Kenney inclui formatos e arquivos auxiliares e não deve ser somado como se fosse uma contagem de assets únicos. Consulte o relatório de curadoria para os números verificáveis deste lote.

Para verificar os arquivos, execute `python3 scripts/audit-doom-curated.py`. Para reconstruir o lote, execute `python3 scripts/import-doom-curated.py --cache /tmp/doom-cache` em ambiente com acesso às fontes. A reconstrução não executa código dos acervos.

O lote complementar `archives/curated-audio/` contém efeitos WAV derivados do espelho SparkStream de pacotes Kenney CC0. Consulte o manifesto para a origem e os avisos de licença. Verifique com `python3 scripts/audit-doom-audio.py`. O importador recebe o ZIP do commit fixado em `scripts/import-doom-audio.py`.

### Pixel Art Atlas

O lote `archives/pixel-atlas/` contém 100.000 sprites PNG sintéticos únicos por hash de pixels, agrupados em 2.988 assuntos com variantes. Consulte os manifestos por parte e a documentação de licença no README do lote. A licença CC0 declarada pelo autor convive com condições comerciais do Krea 2. A seleção visual foi automatizada e revisada por amostra.

### Modelos, movimento e efeitos ambientais

`archives/quaternius-cc0/` contém 68 modelos de natureza e 18 clipes com rig. Os modelos glTF precisam dos buffers e texturas compartilhados. `archives/zuujis-effects/` contém 10 folhas animadas com coordenadas. Consulte os READMEs dos lotes para reconstrução e auditoria.

### Novos lotes de catálogo

O índice de cada coleção registra partes, tamanho e SHA-256. Extraia todos os ZIPs da coleção de modelos no mesmo diretório para recuperar os recursos glTF compartilhados. Para uma parte com segmentos, concatene os arquivos `.part001`, `.part002` e seguintes na ordem indicada antes de extrair o ZIP. As licenças e os autores constam dos manifestos ou dos arquivos de licença da coleção.

| Coleção | Conteúdo importado |
| --- | --- |
| `archives/oga-human-sprites` | 644 PNGs de obras históricas do OpenGameArt, incluindo folhas e cenários. Não são contagens de quadros ou de personagens únicos. |
| `archives/quaternius-props` | 482 modelos glTF de Quaternius, com dependências locais. Modelos com recursos ausentes foram omitidos. |
| `archives/oga-audio` | 2.700 arquivos de áudio CC0, sem duplicatas byte a byte. Formatos alternativos com o mesmo nome foram priorizados. |
| `archives/iconify-svg` | 100.000 desenhos SVG de coleções abertas. Estilos e coleções podem representar o mesmo símbolo. |
| `archives/cmu-motion` | 594 clipes BVH de movimentos cotidianos do CMU Graphics Lab. A redistribuição é permitida pelos termos do CMU, sem revenda direta dos dados. |
| `archives/oga-ui-vfx` | 1.671 componentes de interface, 52 imagens VFX e 18 variações de banners. Consulte a autoria de cada arquivo. |

O endpoint `/api/v3/vaults/doom/assets` fornece os índices e links das partes quando o vault estiver disponível. A meta de 100 mil por categoria ainda não foi atingida. Os clipes BVH exigem adaptação ao rig do jogo. Os arquivos de interface são componentes de kits e os banners incluem variações de uma mesma arte.

Execute `python3 scripts/audit-doom-catalog-batches.py` para verificar hashes e dependências glTF. Os importadores em `scripts/` usam fontes fixadas por checksum. Nenhum código dos acervos é executado.

### Ropilot e Pinevex

A pasta `content/15 Bibliotecas Locais/Ropilot/` reúne fluxos e referências, código Pinevex Apache 2.0 e links de mídia com direitos não confirmados. O manifesto de origem acompanha o código. O registro está em `ingest/ropilot-research.json`.


### Guias de produção

Guias originais com critérios de revisão baseados na documentação pública do Roblox. O Magnus é referenciado pelo canal oficial sem redistribuição de suas notas. Registro em `ingest/guias-producao.json`.

### Magnus Vault

A parceria informada pelo responsável do Roforge autoriza o uso no site. A pasta `content/17 Bibliotecas Locais/Magnus/` contém os documentos disponíveis no pacote Free e o índice de referências às notas hospedadas. O registro está em `ingest/magnus-parceria.json`.
