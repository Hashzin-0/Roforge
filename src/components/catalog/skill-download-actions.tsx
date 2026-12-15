import React from "react";
import {Download,FileText} from "lucide-react";
import type {Availability} from "@/lib/resource-lifecycle";
type Props={kind:"skill"|"agent";slug:string;markdownUrl?:string;hasCompletePackage:boolean;availability?:Availability};
/** Four adjacent organic segments are ONE anchor, not cards nested in another card. */
export function SkillDownloadActions({kind,slug,markdownUrl,hasCompletePackage,availability="available"}:Props){
 if(availability!=="available")return null;
 return <div className="skill-download-actions" aria-label="Opções de download">
  {hasCompletePackage&&<a className="organic-download-button" href={"/api/v3/catalog/"+kind+"/"+encodeURIComponent(slug)+"/archive"}>
   <span className="organic-download-word">Baixar</span>
   <span className="organic-download-ext">.zip</span>
   <span className="organic-download-icon"><Download aria-hidden="true" size={34}/></span>
   <span className="organic-download-label">Completo</span>
  </a>}
  {markdownUrl&&<a className="skill-download-option" href={markdownUrl} download={markdownUrl.startsWith("/")} target={markdownUrl.startsWith("http")?"_blank":undefined} rel="noreferrer"><FileText size={17}/>{kind==="skill"?"Baixar SKILL.md":"Baixar agente .md"}</a>}
 </div>;
}
