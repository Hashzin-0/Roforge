# Eventos remotos

Guia original de revisão para projetos Roblox. Adapte os critérios ao projeto.

## Revisão prática

- [ ] Use RemoteEvent para notificações assíncronas. Reserve RemoteFunction para respostas necessárias ao fluxo.
- [ ] Documente quem envia, quem recebe e quais campos são aceitos. Evite depender de respostas do cliente para decisões do servidor.
- [ ] Teste dois clientes e simule atrasos. Confirme que a interface reconcilia o resultado autorizado.

## Fonte técnica

[Roblox Creator Hub](https://create.roblox.com/docs/scripting/events/remote)
