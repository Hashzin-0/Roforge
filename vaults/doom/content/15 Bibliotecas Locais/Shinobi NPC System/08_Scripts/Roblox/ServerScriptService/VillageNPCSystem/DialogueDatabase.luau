--!strict
local questions = table.freeze({
    table.freeze({id="DLG-001", title="Quem é o líder da vila?", answer="O líder de Hanabira protege os habitantes, toma as principais decisões e trabalha para manter a paz."}),
    table.freeze({id="DLG-002", title="O que é Hanabira?", answer="Hanabira é uma vila shinobi, onde habitantes treinam, realizam missões e cuidam uns dos outros."}),
    table.freeze({id="DLG-003", title="Como posso me tornar um ninja?", answer="Você precisa se registrar na Academia Ninja, treinar e provar suas habilidades durante as missões."}),
})
local byId: {[string]: string} = {}
local public = {}
for _,q in questions do
    byId[q.id]=q.answer
    table.insert(public,table.freeze({id=q.id,title=q.title}))
end
return table.freeze({
    Greeting="Hm... O que você quer saber sobre esta vila?",
    Farewell="Boa sorte na sua jornada, jovem shinobi.",
    Questions=table.freeze(public), Answers=table.freeze(byId),
})
