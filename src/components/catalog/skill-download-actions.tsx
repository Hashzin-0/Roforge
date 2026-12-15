import {Download,FileText} from "lucide-react";
import type {Availability} from "@/lib/resource-lifecycle";
type Props={kind:"skill"|"agent";slug:string;markdownUrl?:string;hasCompletePackage:boolean;availability?:Availability};
export function SkillDownloadActions({kind,slug,markdownUrl,hasCompletePackage,availability="available"}:Props){
 if(availability!=="available")return null;
 return <div className="skill-download-actions" aria-label="Opções de download">
  {markdownUrl&&<a className="skill-download-option" href={markdownUrl} download={markdownUrl.startsWith("/")} target={markdownUrl.startsWith("http")?"_blank":undefined} rel="noreferrer"><span className="skill-download-option-main"><FileText size={16}/>{kind==="skill"?"Baixar SKILL.md":"Baixar agente .md"}</span><span className="skill-download-format">.md</span></a>}
  {hasCompletePackage&&<a className="skill-download-option skill-download-complete" href={"/api/v3/catalog/"+kind+"/"+encodeURIComponent(slug)+"/archive"}><span className="skill-download-option-main"><Download size={17}/>Baixar completo</span><span className="skill-download-format">.zip</span></a>}
 </div>;
}
