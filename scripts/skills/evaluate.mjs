#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"../..");
const configs=[
 {name:"anime-panels",corpusFiles:["SKILL.md","references/visual-language.md","references/roblox-implementation.md","references/panel-recipes.md","checklist.md","SOURCES.md"],trigger:/(anime|trapezoid|banner|geometric|halftone|angular|diagonal)/i},
 {name:"3d-interactive-ui",corpusFiles:["SKILL.md","references/container-selection.md","references/interaction-and-input.md","references/camera-and-character-control.md","references/viewportframe-workflows.md","references/security-and-networking.md","references/animation-performance.md","checklist.md","SOURCES.md"],trigger:/(surfacegui|billboardgui|viewportframe|3d|hologram|holograf|diegetic|dieg[eé]tic|world[- ]space|terminal|floating ui|interface espacial|painel espacial|espaço do jogo)/i}
];
const failures=[];
for(const config of configs){
 const base=join(root,"skills",config.name);
 const cases=JSON.parse(await readFile(join(base,"evals/cases.json"),"utf8"));
 const corpus=(await Promise.all(config.corpusFiles.map(p=>readFile(join(base,p),"utf8")))).join("\n").toLowerCase();
 for(const test of cases.positive){
  if(!config.trigger.test(test.prompt))failures.push(config.name+" positive "+test.id+": trigger did not activate");
  for(const term of test.mustContain??[])if(!corpus.includes(term.toLowerCase()))failures.push(config.name+" positive "+test.id+": missing concept "+term);
 }
 for(const test of cases.negative)if(test.mustNotContainSkill&&config.trigger.test(test.prompt))failures.push(config.name+" negative "+test.id+": false-positive trigger");
 for(const term of cases.requiredConcepts??[])if(!corpus.includes(term.toLowerCase()))failures.push(config.name+": corpus missing concept "+term);
 console.log(config.name+": "+cases.positive.length+" positive, "+cases.negative.length+" negative, "+(cases.requiredConcepts??[]).length+" concept checks");
}
if(failures.length){console.error(failures.map(x=>"- "+x).join("\n"));process.exitCode=1;}else console.log("Skill evaluation fixtures passed. These heuristics do not replace model evals or Roblox Studio tests.");
