# Persistência

Guia original de revisão para projetos Roblox. Adapte os critérios ao projeto.

## Revisão prática

- [ ] Defina um esquema versionado e valores iniciais. Diferencie falha de leitura de ausência de dados.
- [ ] Use operações protegidas e retentativas limitadas. Avalie UpdateAsync para alterações concorrentes.
- [ ] Valide em uma experiência de teste. Simule falha de gravação e confira se dados existentes permanecem intactos.

## Fonte técnica

[Roblox Creator Hub](https://create.roblox.com/docs/cloud-services/data-stores/best-practices)
