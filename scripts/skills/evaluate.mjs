#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"../..");
const configs=[
 {name:"anime-panels",corpusFiles:["SKILL.md","references/visual-language.md","references/roblox-implementation.md","references/panel-recipes.md","checklist.md","SOURCES.md"],trigger:/(anime|trapezoid|banner|geometric|halftone|angular|diagonal)/i},
 {name:"anime-ui-systems",corpusFiles:["SKILL.md","references/system-architecture.md","references/visual-language.md","references/roblox-implementation.md","references/asset-research.md","references/screen-patterns.md","checklist.md","SOURCES.md"],trigger:/(complete|entire|full|redesign|screen map|design system|anime game ui)/i},
 {name:"3d-interactive-ui",corpusFiles:["SKILL.md","references/container-selection.md","references/interaction-and-input.md","references/viewportframe-workflows.md","references/security-and-networking.md","references/animation-performance.md"],trigger:/(surfacegui|billboardgui|hologram|holograf|diegetic|dieg[eé]tic|world[- ]space|terminal|floating ui|interface espacial|painel espacial|espaço do jogo|3d hub|hub station|kiosk|cockpit display)/i},
 {name:"ui-motion-engine",corpusFiles:["SKILL.md","references/motion-principles.md","references/tweenservice-deep-dive.md","references/spring-motion.md","references/orchestration-lifecycle.md","references/accessibility-performance.md","references/studio-workflow-assets.md"],trigger:/(ui motion|motion design|microinteraction|tweenservice|tween(s|ing)?|easing|spring motion|ui animation|ui transition|animation choreography|staggered (ui|reward)|menu transition)/i},
 {name:"responsive-ui-engineer",corpusFiles:["SKILL.md","references/responsive-principles.md","references/layout-primitives.md","references/stylequery-and-styling.md","references/safe-areas-and-screen-containers.md","references/input-and-accessibility.md","references/testing-and-device-matrix.md","references/libraries-assets-inspiration.md","checklist.md","SOURCES.md"],trigger:/(responsive ui|responsive layout|adaptive ui|adaptive layout|stylequery|style query|viewportdisplaysize|screeninsets|safe area|safe-area|preferredinput|preferredtextsize|device emulator|mobile ui|phone portrait|landscape layout|cross[- ]platform ui|ui breakpoints|ui overflow audit)/i},
 {name:"game-inventory-architect",corpusFiles:["SKILL.md","references/domain-model.md","references/persistence-and-session-ownership.md","references/secure-mutations-and-transactions.md","references/creature-collection-and-eggs.md","references/equipment-tools-and-loadouts.md","references/ui-data-contracts-and-performance.md","references/economy-trading-and-monetization.md","references/libraries-assets-and-inspiration.md","checklist.md","SOURCES.md"],trigger:/(inventory|backpack|item stack|stacking|equip(?:ment)?|creature collection|storage boxes|party slots|creature roster|egg hatch|datastore|item duplication|item trad(?:e|ing)|loadout|hotbar)/i},
 {name:"3d-item-creature-viewer",corpusFiles:["SKILL.md","references/viewer-architecture.md","references/viewportframe-worldmodel.md","references/camera-framing-orbit-input.md","references/rigs-animation-materials.md","references/lifecycle-performance.md","references/asset-pipeline-and-compatibility.md","references/libraries-assets-and-inspiration.md","checklist.md","SOURCES.md"],trigger:/(viewportframe|worldmodel|3d (?:item|creature) viewer|3d model viewer|model inspection|camera orbit|orbit camera|3d preview|creature viewer|item viewer)/i},
 {name:"ui-reverse-engineering",corpusFiles:["SKILL.md","references/reconstruction-workflow.md","references/measurement-and-coordinate-model.md","references/hierarchy-and-layout-inference.md","references/roblox-rendering-mapping.md","references/typography-color-and-assets.md","references/visual-validation-and-diagnostics.md","references/tools-and-inspiration.md","checklist.md","SOURCES.md"],trigger:/(ui reverse engineering|reverse engineer(?:ing)? (?:a |the )?(?:roblox )?ui|reconstruct(?:ion)? (?:this |a |the )?(?:roblox )?(?:ui|interface)|rebuild (?:this |the )?(?:roblox )?interface from (?:a |the )?(?:screenshot|reference)|reference (?:screenshot|video)|screenshot reconstruction|analyze this (?:ui )?(?:screenshot|mockup)|screenshot|mockup)/i}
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
