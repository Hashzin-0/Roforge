import React from "react";
import {Download,FileText} from "lucide-react";
import {ConnectedDownload} from "./connected-download";
import type {Availability} from "@/lib/resource-lifecycle";
type Props={kind:"skill"|"agent";slug:string;markdownUrl?:string;hasCompletePackage:boolean;availability?:Availability};
/** Four adjacent organic segments are ONE anchor, not cards nested in another card. */
export function SkillDownloadActions({kind,slug,markdownUrl,hasCompletePackage,availability="available"}:Props){
 if(availability!=="available")return null;
 return <div className="skill-download-actions" aria-label="Opções de download">
  {hasCompletePackage&&<ConnectedDownload href={"/api/v3/catalog/"+kind+"/"+encodeURIComponent(slug)+"/archive"} icon={<Download aria-hidden="true" size={34}/>}/>}
  {markdownUrl&&<a className="skill-download-option" href={markdownUrl} download={markdownUrl.startsWith("/")} target={markdownUrl.startsWith("http")?"_blank":undefined} rel="noreferrer"><FileText size={17}/>{kind==="skill"?"Baixar SKILL.md":"Baixar agente .md"}</a>}
 </div>;
}
