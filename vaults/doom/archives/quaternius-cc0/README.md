# Quaternius — natureza e movimento

O lote contém 68 modelos de natureza glTF e 18 clipes de movimento com rig, derivados da biblioteca universal de animações. Os clipes incluem uma malha e um esqueleto por GLB. As animações foram separadas e os buffers não utilizados foram removidos.

## Origem

Fonte [Quaternius](https://quaternius.com/faq.html), espelho [Zuujis](https://github.com/zuujis-cc0/opengameart-quaternius-3d-art-2), revisão `79e0142705db797521f535a6e927f72ef9fadeca`. Os avisos CC0 dos dois pacotes acompanham o lote.

## Uso

Extraia todos os ZIPs no mesmo diretório. Os arquivos glTF de `nature/` usam os buffers e texturas compartilhados nessa pasta. O manifesto indica as dependências. Consulte `files.json` para localizar cada recurso em seu ZIP.

Os GLBs em `motion/` contêm um clipe cada. Para usar em Roblox, confira a hierarquia e faça o retarget para o rig de destino. A importação no Studio ainda precisa de teste.

## Verificação

Execute `python3 scripts/audit-doom-quaternius.py`. Para reconstruir, obtenha o ZIP da revisão fixada e execute `python3 scripts/import-doom-quaternius.py arquivo.zip --output diretorio-vazio`. O importador verifica o SHA-256 da fonte e não executa código dos arquivos.
