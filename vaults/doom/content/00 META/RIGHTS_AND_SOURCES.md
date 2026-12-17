# Licenças, fontes e segurança

| Fonte | Link | Política de inclusão |
|---|---|---|
| Top G Showcase | https://github.com/AkitoDevs/top-g-vault | Direitos reservados sobre notas/plugin originais; somente metadados e links. |
| Poly Haven | https://polyhaven.com/ | CC0; baixar modelos e texturas da fonte oficial. |
| Kenney | https://kenney.nl/assets | CC0; verificar LICENSE por kit. |
| 100STYLE | https://zenodo.org/records/8127870 | CC BY 4.0; autores Ian Mason, Sebastian Starke e Taku Komura. |
| 100STYLE FBX | https://github.com/orangeduck/100style-retarget | Derivado; verificar licença do rig e do arquivo. |
| KayKit | https://kaylousberg.itch.io/ | Catálogo com itens pagos e gratuitos; licença por item. |
| NASA | https://nasa3d.arc.nasa.gov/ | Exceções de terceiros, crédito e não endosso. |
| Smithsonian | https://www.si.edu/openaccess | CC0 apenas por item aprovado. |
| OpenGameArt | https://opengameart.org/ | Licença individual (não presumir CC0). |
| ambientCG | https://ambientcg.com/ | CC0. |
| Khronos | https://github.com/KhronosGroup/glTF-Sample-Assets | Licença por asset. |
| VFXmith | https://github.com/Frxctured/roblox-vfxmith | Cards e catálogo MIT; efeitos do pack/galeria têm outros autores. |
| Isaiah | https://github.com/isaiahagi/roblox-ai | Código e documentação MIT, mídia externa por autor. |
| Cinematic UI skill | https://github.com/nipanop/Cinematic-UI-skill | Sem licença explícita verificada, link-only. |
| UI Resources | https://ui-resources.com/ | Diretório de terceiros, não licença de redistribuição. |
| LihFolk Vault V2 | https://github.com/lihfolk-cy/v2-vault/tree/43ba05dbad93e9ff4e4b06633d10260ca59f0602/LihFolk%20Vault%20V2 | Notas, renders e scripts CC BY 4.0 com crédito “LihFolk Vault V2”; links externos mantêm direitos próprios. Manifesto: `vaults/doom/ingest/lihfolk-v2-merge.json`. |
| Roblox recursos oficiais | https://github.com/Roblox/resources | MIT, exemplos e experiências completas. |
| Roblox docs | https://github.com/Roblox/creator-docs | CC BY 4.0 prosa / MIT exemplos. |

Outras Skills especializadas a comparar contra Vanta: https://github.com/MSayib/roblox-dev-skill, https://github.com/TabooHarmony/roblox-brain, https://github.com/EL4CTEO/roblox-skills, https://github.com/andrian-syh/roblox-optimum, https://github.com/WojciechJelen/roblox-dev-kit, https://github.com/officialmmt/OpenRoblox, https://github.com/0CE4NS/claude-roblox-gamedev-kit, https://github.com/Taneelkins/claude-brain-starter, https://github.com/Filhao2019/Roblox-Obsidian-Vault.

**Auditoria:** somente texto/metadados analisados; nenhum binário de terceiros foi executado, convertido ou testado no Studio. Não instalar automaticamente SKILLs, pacotes ZIP ou RBXM; revisar require(assetId), loadstring, HttpService, scripts ocultos, obfuscação, ZIP traversal e licenças antes de importar. Um scan estático não garante ausência de malware. **Dedup:** o merge Vanta foi comparado por SHA-256 contra os arquivos Doom e Shinju. Reutilizações byte a byte e caminhos alternativos estão registrados em `vaults/doom/ingest/vanta-merge.json`; isso não substitui revisão semântica ou de licenças por item.

| 0CE4NS claude-roblox-gamedev-kit (Skills) | https://github.com/0CE4NS/claude-roblox-gamedev-kit | MIT; 38 arquivos LICENSE/skills preservados com Git SHA idêntico; complementos externos seguem suas próprias licenças. |
| roblox-optimum (Skills) | https://github.com/andrian-syh/roblox-optimum | MIT; 56 arquivos LICENSE/skills preservados com Git SHA idêntico; complementos externos seguem suas próprias licenças. |

| EL4CTEO roblox-skills (Skills) | https://github.com/EL4CTEO/roblox-skills | MIT; 49 arquivos LICENSE/skills originais com Git SHA idêntico. Recursos externos mantêm licenças próprias. |

| WojciechJelen roblox-dev-kit (Skills e fontes) | https://github.com/WojciechJelen/roblox-dev-kit | MIT; 57 arquivos de código, configuração e documentação `LICENSE`/`skills`, SHA Git de origem preservado; não executados. Elementos externos mantêm licenças próprias. |

| Filhao2019 Roblox-Obsidian-Vault (plugin manifests/skills) | https://github.com/Filhao2019/Roblox-Obsidian-Vault | MIT para conteúdo próprio do projeto; 23 arquivos originais (11 SKILL.md, 11 manifests, LICENSE) preservados com hash Git. Notas e mídias derivadas de terceiros exigem direitos próprios, não importadas neste lote. |

| Taneelkins Claude Brain Starter | https://github.com/Taneelkins/claude-brain-starter | MIT para arquivos originais; 10 documentos/commands registrados com SHA Git. Bibliotecas Vendor e dependências terceirizadas não incluídas neste lote. |

**Espelho Kenney CC0 (importacao binaria separada):** https://github.com/shorepine/kenney, commit `3694c6879e487c108f55677be7dd2ca75b07cc3b`, atribuido a Kenney, CC0 1.0. O espelho declara 53.098 arquivos de fonte no GitHub, mas deliberadamente omite alguns pacotes e formatos oficiais; indices/ZIPs somente devem ser marcados presentes depois da conclusao do Actions e verificacao do manifesto. Nao equivale ao pacote privado Top G.

**Importacao Kenney validada:** 53.097 arquivos, 264.533.204 bytes originais e 7 partes ZIP armazenadas com SHA-256 e manifesto Git SHA por arquivo em `vaults/doom/archives/kenney-cc0/`. Arquivos do espelho sao CC0; ele nao inclui todos os pacotes originais do autor.

| Ropilot / Pinevex | https://github.com/whutdev/pinevex-renderer | Código Pinevex Apache 2.0 com avisos; mídia Ropilot e cliente sem licença confirmada apenas por links. Consulte a pasta Ropilot no Doom. |


| Magnus Vault Free | https://aimaxing.netlify.app/vault/free/ | AI Maxing é o autor. O responsável pelo Roforge informou autorização especial de parceria para uso no site. A licença Free geral restringe redistribuição; a autorização informada é específica ao Roforge. Materiais de terceiros mantêm suas próprias licenças. |
