export type ArtifactType = "skill" | "agent" | "plugin";
export type Scope = "project" | "user";
export type PlatformId = "codex" | "claude-code" | "vscode-copilot" | "gemini-cli" | "opencode";
type Adapter = { id: PlatformId; label: string; docsUrl: string; verifiedOn: string; skill?: { project: string; user: string }; agent?: { project: string; user: string }; markers: string[] };
export const PLATFORM_ADAPTERS: Adapter[] = [
 { id:"codex",label:"OpenAI Codex",docsUrl:"https://developers.openai.com/codex/skills/",verifiedOn:"2026-12-09",skill:{project:".agents/skills",user:"~/.agents/skills"},markers:["openai codex","codex cli","codex app"] },
 { id:"claude-code",label:"Claude Code",docsUrl:"https://code.claude.com/docs/en/skills",verifiedOn:"2026-12-09",skill:{project:".claude/skills",user:"~/.claude/skills"},agent:{project:".claude/agents",user:"~/.claude/agents"},markers:["claude code","claude-code"] },
 { id:"vscode-copilot",label:"VS Code / GitHub Copilot",docsUrl:"https://code.visualstudio.com/docs/agents/reference/agent-skills-reference",verifiedOn:"2026-12-09",skill:{project:".github/skills",user:"~/.copilot/skills"},agent:{project:".github/agents",user:"~/.copilot/agents"},markers:["vscode","visual studio code","github copilot","copilot chat"] },
 { id:"gemini-cli",label:"Gemini CLI",docsUrl:"https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/creating-skills.md",verifiedOn:"2026-12-09",skill:{project:".gemini/skills",user:"~/.gemini/skills"},markers:["gemini cli","gemini-cli"] },
 { id:"opencode",label:"OpenCode",docsUrl:"https://opencode.ai/docs/skills",verifiedOn:"2026-12-09",skill:{project:".opencode/skills",user:"~/.config/opencode/skills"},markers:["opencode",".opencode"] }
];
export function getDestination(platformId:PlatformId,artifactType:ArtifactType,scope:Scope,name:string){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)||name.length>64)return null;
 const p=PLATFORM_ADAPTERS.find(x=>x.id===platformId); const adapter=artifactType==="skill"?p?.skill:p?.agent;
 if(!p||!adapter||artifactType==="plugin")return null; const root=scope==="project"?adapter.project:adapter.user;
 const file=artifactType==="skill"?"SKILL.md":platformId==="vscode-copilot"?name+".agent.md":name+".md";
 const directory=artifactType==="skill"?root+"/"+name:root;
 return {platform:p.id,label:p.label,directory,filePath:directory+"/"+file,docsUrl:p.docsUrl,verifiedOn:p.verifiedOn};
}
export function detectPlatform(evidence:string[]){
 const value=evidence.join(" ").toLowerCase();
 const matches=PLATFORM_ADAPTERS.map(p=>({id:p.id,label:p.label,score:p.markers.reduce((n,m)=>n+(value.includes(m)?(m.length>7?3:1):0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 if(!matches.length)return {detected:null,confidence:"unknown" as const,candidates:[]};
 if(matches.length>1&&matches[0].score===matches[1].score)return {detected:null,confidence:"ambiguous" as const,candidates:matches.filter(x=>x.score===matches[0].score)};
 return {detected:matches[0].id,confidence:matches[0].score>=4?"high" as const:"medium" as const,candidates:matches.slice(0,3)};
}
