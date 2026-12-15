# Auditoria de recebimento — assets de 2026-12-15

Esta auditoria documenta **arquivos recebidos na conversa**, não arquivos incorporados ao repositório. A validação ZIP incluiu CRC de todas as entradas e inspeção de caminhos; não foi detectado `../` ou caminho absoluto nos ZIPs inspecionados. Isso **não comprova ausência de malware**. Nenhum script `.rbxm` foi executado.

| Arquivo recebido | Bytes | SHA-256 | Inspeção |
|---|---:|---|---|
| Blade Ball Stats 2.0.zip | 51317 | `42db96dcffdcfa5f10ae7428b0173c633c22f89286d09d3a8876d3721b0fbb66` | ZIP CRC OK |
| Events Icon Pack v3 (Basic).zip | 473966 | `ae60eade28fe12f3dc6c1057ba4931733afd39c9a00c7e48a988896657a7dcc9` | ZIP CRC OK |
| Free Icon Pack v3.1 (Basic).zip | 6372630 | `7db4f79005ab427ccaa87fc02eed074c8d2c3020eb5d70a0fc9a4bd222d5ab41` | ZIP CRC OK |
| R15 Movement System.rbxm | 296919 | `f6ee2a32d9c30d45455dea02a00155830e04bc6bbfd194a9f3cd93b2c081b585` | RBXM; scripts não executados |
| Rewards.rbxm | 15513 | `4c2617968ea6e57931b1d995206ec61a88ea9b5463ba153da412306a8698044c` | RBXM; scripts não executados |
| Tree_Pack.rar | 7553570 | `0a452517d92afa002f354934cb562896fe6c6d85926070b29eaf47f2db9d2b85` | RAR; índice legível, conteúdo não executado |
| candy-sky-islands.zip | 1755052 | `2fc9648187f0aa1648fd6278b8dbd1d2425f5e1545be734515f1451161533d6d` | ZIP CRC OK |
| crystal-sky-islands.zip | 1688395 | `a512c973d72994f2f82edd6f0e11dd7230af281cbd792d357bffe9a958184ca8` | ZIP CRC OK |
| fire-sky-islands.zip | 1769357 | `5de3db0d39d1153e4b9f277caf15a454c110d04fdd38fe20e7956d2b8148857b` | ZIP CRC OK |
| free-lowpoly-steppe-cliffs-asset-pack.zip | 1168599 | `f41fdb2717152008b241b33af2db5f99406bacdeb1af4bea424d8d32d283dfb2` | ZIP CRC OK |
| frost-sky-islands.zip | 1534627 | `57c826c5e6bc6c739713c6d714ff97f6f5af9903647cf9ebf7cf37a90bd4ec7c` | ZIP CRC OK |
| halloween-market-stall-stylized-low-poly.zip | 3001478 | `0c8f74987b43f0df74ab544b0259db0db9d9f832fc0638603138a98c8559cd92` | ZIP CRC OK |
| jungle-sky-islands.zip | 2206802 | `d66b10811e42724edb18a970b4fa779de2099bf78f7261bbe4d89668e7331730` | ZIP CRC OK |
| meadow-sky-islands.zip | 1963368 | `72669f32aef29e2e44f22d4cb9aad80995943f4e4e6a86a9b6309af9d898f2d8` | ZIP CRC OK |
| stylized-tree.zip | 129327218 | `8c3f5c20d38435ac9cfc4125badda1914360bef672fe7616b07a2b4a5c308eae` | ZIP CRC OK; 2 lotes locais <100 MB |

## Pacote grande

`stylized-tree.zip` foi separado localmente sem modificação do conteúdo dos arquivos em `stylized-tree-part-01.zip` (69.388.171 bytes; SHA-256 `fc025d6b03dd1810755e41af0c5708db9d79e0d464a5e406e01b142c3d68d4b1`) e `stylized-tree-part-02.zip` (59.939.069 bytes; SHA-256 `944498f5f409f7c4d374db3ad7c0c041b0f563b7264206d9e324b45b523dbc12`). Ambas passaram na checagem de CRC, mas **não foram enviadas ao GitHub**.

## Proveniência, direitos e bloqueios

- **Shuriken Studio:** seis kits possuem `LICENSE.txt` interno confirmando a proibição de disponibilizar os modelos em bibliotecas/pacotes para download, independentemente de crédito: https://shuriken.studio/legal/models. O catálogo fornece link ao autor.
- **gvesster:** os dois kits possuem licença interna autorizando uso em projetos e vedando recriação/revenda como pacote de assets: https://gvesster.itch.io/free-icon-pack e https://gvesster.itch.io/events-icon-pack. O catálogo oferece os links de origem.
- **gfxcomet:** a política de uso restringe redistribuição e compartilhamento do produto: https://gfxcomet.com/policy.
- **Seis uploads anteriores:** autoria ou termos de redistribuição não identificados; registros de catálogo sem arquivos para download e com disponibilidade `soon`.

## Limites da análise

RAR: listado por parser sem extração/executáveis. Não foi realizado sandbox de execução, varredura antivírus completa de conteúdo binário RBXM, validação de modelos GLB/FBX dentro do Roblox Studio nem aprovação de direitos autorais. Não divulgar auditoria de arquivos compactados como garantia de integridade sem ameaças.
